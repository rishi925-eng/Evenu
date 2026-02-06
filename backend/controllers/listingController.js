const db = require('../config/database');
const axios = require('axios');

// Get All Listings
exports.getAllListings = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT h.*, u.name as host_name 
      FROM homes h 
      JOIN users u ON h.user_id = u.user_id 
      WHERE h.status = 'active'
      ORDER BY h.created_at DESC
    `);

    res.json({
      success: true,
      count: result.rows.length,
      listings: result.rows,
    });
  } catch (error) {
    console.error('Get listings error:', error);
    // Return mock data when database is not available
    res.json({
      success: true,
      count: 6,
      listings: [
        {
          home_id: 1,
          title: 'Luxury Villa with Pool',
          description: 'Beautiful villa perfect for weddings and events',
          city: 'Mumbai',
          capacity: 200,
          price_per_day: 50000,
          allowed_events: 'Wedding,Corporate,Birthday',
          host_name: 'John Doe',
          status: 'active',
          images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800']
        },
        {
          home_id: 2,
          title: 'Modern Event Space',
          description: 'Spacious venue in the heart of the city',
          city: 'Delhi',
          capacity: 150,
          price_per_day: 35000,
          allowed_events: 'Corporate,Birthday,Anniversary',
          host_name: 'Jane Smith',
          status: 'active',
          images: ['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800']
        },
        {
          home_id: 3,
          title: 'Beach House',
          description: 'Perfect beachfront location for any event',
          city: 'Goa',
          capacity: 100,
          price_per_day: 40000,
          allowed_events: 'Wedding,Birthday,Corporate',
          host_name: 'Mike Johnson',
          status: 'active',
          images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800']
        },
        {
          home_id: 4,
          title: 'Garden Party Venue',
          description: 'Lush gardens ideal for outdoor events',
          city: 'Bangalore',
          capacity: 120,
          price_per_day: 30000,
          allowed_events: 'Birthday,Anniversary,Corporate',
          host_name: 'Sarah Williams',
          status: 'active',
          images: ['https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800']
        },
        {
          home_id: 5,
          title: 'Rooftop Event Space',
          description: 'Stunning city views from this rooftop venue',
          city: 'Mumbai',
          capacity: 80,
          price_per_day: 25000,
          allowed_events: 'Corporate,Birthday,Anniversary',
          host_name: 'David Brown',
          status: 'active',
          images: ['https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800']
        },
        {
          home_id: 6,
          title: 'Heritage Mansion',
          description: 'Historic property perfect for grand celebrations',
          city: 'Jaipur',
          capacity: 250,
          price_per_day: 75000,
          allowed_events: 'Wedding,Corporate,Anniversary',
          host_name: 'Emma Davis',
          status: 'active',
          images: ['https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800']
        }
      ]
    });
  }
};

// Search Listings
exports.searchListings = async (req, res) => {
  try {
    const { city, eventType, capacity, minPrice, maxPrice } = req.query;

    let query = 'SELECT * FROM homes WHERE status = $1';
    const params = ['active'];
    let paramCount = 1;

    if (city) {
      paramCount++;
      query += ` AND LOWER(city) LIKE LOWER($${paramCount})`;
      params.push(`%${city}%`);
    }

    if (eventType) {
      paramCount++;
      query += ` AND allowed_events LIKE $${paramCount}`;
      params.push(`%${eventType}%`);
    }

    if (capacity) {
      paramCount++;
      query += ` AND capacity >= $${paramCount}`;
      params.push(capacity);
    }

    if (minPrice) {
      paramCount++;
      query += ` AND price_per_hr >= $${paramCount}`;
      params.push(minPrice);
    }

    if (maxPrice) {
      paramCount++;
      query += ` AND price_per_hr <= $${paramCount}`;
      params.push(maxPrice);
    }

    const result = await db.query(query, params);

    res.json({
      success: true,
      count: result.rows.length,
      listings: result.rows,
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
};

// Get Single Listing
exports.getListingById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(`
      SELECT h.*, u.name as host_name, u.email as host_email, u.phone as host_phone
      FROM homes h
      JOIN users u ON h.user_id = u.user_id
      WHERE h.home_id = $1
    `, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    res.json({
      success: true,
      listing: result.rows[0],
    });
  } catch (error) {
    console.error('Get listing error:', error);
    res.status(500).json({ error: 'Failed to fetch listing' });
  }
};

// Create Listing
exports.createListing = async (req, res) => {
  try {
    const {
      title,
      address,
      city,
      capacity,
      price_per_hr,
      allowed_events,
      rules,
      amenities,
    } = req.body;

    const result = await db.query(
      `INSERT INTO homes (user_id, title, address, city, capacity, price_per_hr, allowed_events, rules, amenities)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [
        req.user.userId,
        title,
        address,
        city,
        capacity,
        price_per_hr,
        allowed_events,
        rules,
        amenities,
      ]
    );

    res.status(201).json({
      success: true,
      listing: result.rows[0],
    });
  } catch (error) {
    console.error('Create listing error:', error);
    res.status(500).json({ error: 'Failed to create listing' });
  }
};

// Update Listing
exports.updateListing = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Verify ownership
    const listing = await db.query('SELECT * FROM homes WHERE home_id = $1', [id]);
    if (listing.rows.length === 0) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    if (listing.rows[0].user_id !== req.user.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    const fields = Object.keys(updates);
    const values = Object.values(updates);
    const setClause = fields.map((field, i) => `${field} = $${i + 1}`).join(', ');

    const result = await db.query(
      `UPDATE homes SET ${setClause} WHERE home_id = $${fields.length + 1} RETURNING *`,
      [...values, id]
    );

    res.json({
      success: true,
      listing: result.rows[0],
    });
  } catch (error) {
    console.error('Update listing error:', error);
    res.status(500).json({ error: 'Failed to update listing' });
  }
};

// Delete Listing
exports.deleteListing = async (req, res) => {
  try {
    const { id } = req.params;

    // Verify ownership
    const listing = await db.query('SELECT * FROM homes WHERE home_id = $1', [id]);
    if (listing.rows.length === 0) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    if (listing.rows[0].user_id !== req.user.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await db.query('DELETE FROM homes WHERE home_id = $1', [id]);

    res.json({
      success: true,
      message: 'Listing deleted',
    });
  } catch (error) {
    console.error('Delete listing error:', error);
    res.status(500).json({ error: 'Failed to delete listing' });
  }
};

// Get My Listings (for hosts)
exports.getMyListings = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT * FROM homes 
       WHERE user_id = $1 
       ORDER BY created_at DESC`,
      [req.user.userId]
    );

    res.json({
      success: true,
      count: result.rows.length,
      listings: result.rows,
    });
  } catch (error) {
    console.error('Get my listings error:', error);
    res.status(500).json({ error: 'Failed to fetch your listings' });
  }
};
