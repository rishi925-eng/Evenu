const Razorpay = require('razorpay');
const db = require('../config/database');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create Payment Order
exports.createOrder = async (req, res) => {
  try {
    const { booking_id, amount } = req.body;

    const options = {
      amount: amount * 100, // Convert to paise
      currency: 'INR',
      receipt: `booking_${booking_id}`,
    };

    const order = await razorpay.orders.create(options);

    res.json({
      success: true,
      order,
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Failed to create payment order' });
  }
};

// Verify Payment
exports.verifyPayment = async (req, res) => {
  try {
    const { booking_id, payment_id, order_id, signature } = req.body;

    // Verify signature (add crypto verification here)

    // Get booking details
    const bookingResult = await db.query('SELECT total_price FROM bookings WHERE booking_id = $1', [booking_id]);
    
    if (bookingResult.rows.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    // Create payment record
    const result = await db.query(
      `INSERT INTO payments (booking_id, amount, payment_mode, payment_status, transaction_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [booking_id, bookingResult.rows[0].total_price, 'razorpay', 'completed', payment_id]
    );

    // Update booking status
    await db.query(
      'UPDATE bookings SET status = $1 WHERE booking_id = $2',
      ['confirmed', booking_id]
    );

    res.json({
      success: true,
      payment: result.rows[0],
    });
  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({ error: 'Payment verification failed' });
  }
};

// Get Payment History
exports.getPayments = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT p.*, b.date, h.title
       FROM payments p
       JOIN bookings b ON p.booking_id = b.booking_id
       JOIN homes h ON b.home_id = h.home_id
       WHERE b.guest_id = $1
       ORDER BY p.created_at DESC`,
      [req.user.userId]
    );

    res.json({
      success: true,
      payments: result.rows,
    });
  } catch (error) {
    console.error('Get payments error:', error);
    res.status(500).json({ error: 'Failed to fetch payments' });
  }
};
