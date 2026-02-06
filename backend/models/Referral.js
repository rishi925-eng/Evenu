const mongoose = require('mongoose');

const referralSchema = new mongoose.Schema({
  referrerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  referredUserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  referralCode: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'rewarded'],
    default: 'pending'
  },
  rewardAmount: {
    type: Number,
    default: 0
  },
  rewardType: {
    type: String,
    enum: ['credits', 'discount', 'cash'],
    default: 'credits'
  },
  completedAt: Date,
  rewardedAt: Date
}, {
  timestamps: true
});

const loyaltyPointsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  points: {
    type: Number,
    default: 0
  },
  tier: {
    type: String,
    enum: ['bronze', 'silver', 'gold', 'platinum'],
    default: 'bronze'
  },
  lifetimePoints: {
    type: Number,
    default: 0
  },
  transactions: [{
    type: {
      type: String,
      enum: ['earned', 'redeemed', 'expired']
    },
    points: Number,
    reason: String,
    referenceId: mongoose.Schema.Types.ObjectId,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

const Referral = mongoose.model('Referral', referralSchema);
const LoyaltyPoints = mongoose.model('LoyaltyPoints', loyaltyPointsSchema);

module.exports = { Referral, LoyaltyPoints };
