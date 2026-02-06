const db = require('../config/database');
const axios = require('axios');

// Create Booking
exports.createBooking = async (req, res) => {
  try {
    const { home_id, date, start_time, end_time, event_type, guests } = req.body;

    // Check if space is available
    const conflictCheck = await db.query(
      `SELECT * FROM bookings 
       WHERE home_id = $1 AND date = $2 
       AND status != 'cancelled'
       AND (
         (start_time <= $3 AND end_time > $3) OR
         (start_time < $4 AND end_time >= $4) OR
         (start_time >= $3 AND end_time <= $4)
       )`,
      [home_id, date, start_time, end_time]
    );

    if (conflictCheck.rows.length > 0) {
      return res.status(400).json({ error: 'Space not available for selected time' });
    }

    // Get space details for pricing
    const space = await db.query('SELECT * FROM homes WHERE home_id = $1', [home_id]);
    if (space.rows.length === 0) {
      return res.status(404).json({ error: 'Space not found' });
    }

    // Calculate total price
    const startHour = parseInt(start_time.split(':')[0]);
    const endHour = parseInt(end_time.split(':')[0]);
    const hours = endHour - startHour;
    const total_price = hours * space.rows[0].price_per_hr;

    // Create booking
    const result = await db.query(
      `INSERT INTO bookings (home_id, guest_id, date, start_time, end_time, event_type, guests, total_price, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [home_id, req.user.userId, date, start_time, end_time, event_type, guests, total_price, 'pending']
    );

    // Call AI Risk Detection
    try {
      const riskResponse = await axios.post(`${process.env.AI_SERVICE_URL}/risk/detect`, {
        booking_id: result.rows[0].booking_id,
        event_type,
        guest_id: req.user.userId,
      });

      await db.query(
        'INSERT INTO ai_risk_log (booking_id, risk_score, risk_level, flagged) VALUES ($1, $2, $3, $4)',
        [
          result.rows[0].booking_id,
          riskResponse.data.risk_score,
          riskResponse.data.risk_level,
          riskResponse.data.flagged,
        ]
      );
    } catch (aiError) {
      console.error('AI Risk detection error:', aiError);
    }

    res.status(201).json({
      success: true,
      booking: result.rows[0],
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ error: 'Failed to create booking' });
  }
};

// Get User Bookings
exports.getUserBookings = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT b.*, h.title, h.address, h.city
       FROM bookings b
       JOIN homes h ON b.home_id = h.home_id
       WHERE b.guest_id = $1
       ORDER BY b.date DESC`,
      [req.user.userId]
    );

    res.json({
      success: true,
      count: result.rows.length,
      bookings: result.rows,
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

// Get Host Bookings
exports.getHostBookings = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT b.*, h.title, u.name as guest_name, u.phone as guest_phone
       FROM bookings b
       JOIN homes h ON b.home_id = h.home_id
       JOIN users u ON b.guest_id = u.user_id
       WHERE h.user_id = $1
       ORDER BY b.date DESC`,
      [req.user.userId]
    );

    res.json({
      success: true,
      count: result.rows.length,
      bookings: result.rows,
    });
  } catch (error) {
    console.error('Get host bookings error:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

// Update Booking Status
exports.updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const result = await db.query(
      'UPDATE bookings SET status = $1 WHERE booking_id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({
      success: true,
      booking: result.rows[0],
    });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ error: 'Failed to update booking' });
  }
};

// Cancel Booking
exports.cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      'UPDATE bookings SET status = $1 WHERE booking_id = $2 AND guest_id = $3 RETURNING *',
      ['cancelled', id, req.user.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({
      success: true,
      message: 'Booking cancelled',
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ error: 'Failed to cancel booking' });
  }
};
