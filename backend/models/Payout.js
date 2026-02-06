const mongoose = require('mongoose');

const payoutSchema = new mongoose.Schema({
  hostId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'INR'
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'cancelled'],
    default: 'pending'
  },
  payoutMethod: {
    type: String,
    enum: ['bank_transfer', 'stripe', 'paypal', 'upi'],
    required: true
  },
  payoutDetails: {
    accountNumber: String,
    ifscCode: String,
    accountHolderName: String,
    bankName: String,
    upiId: String,
    stripeAccountId: String,
    paypalEmail: String
  },
  scheduledDate: Date,
  processedDate: Date,
  transactionId: String,
  platformFee: Number,
  netAmount: Number,
  taxDeducted: Number,
  failureReason: String,
  retryCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

payoutSchema.index({ hostId: 1, status: 1 });
payoutSchema.index({ scheduledDate: 1 });

const Payout = mongoose.model('Payout', payoutSchema);

module.exports = Payout;
