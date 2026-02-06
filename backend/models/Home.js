const mongoose = require('mongoose');

const HomeSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  capacity: {
    type: Number,
    required: true,
  },
  price_per_hr: {
    type: Number,
    required: true,
  },
  allowed_events: [String],
  rules: String,
  amenities: [String],
  images: [String],
  rating: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active',
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Home', HomeSchema);
