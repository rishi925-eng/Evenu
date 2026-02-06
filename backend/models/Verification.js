const mongoose = require('mongoose');

const verificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  verificationType: {
    type: String,
    enum: ['email', 'phone', 'identity', 'address', 'background_check'],
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'verified', 'rejected', 'expired'],
    default: 'pending'
  },
  verificationMethod: String,
  documents: [{
    type: String,
    url: String,
    uploadedAt: Date
  }],
  verificationData: {
    documentNumber: String,
    documentType: String,
    issuingCountry: String,
    expiryDate: Date
  },
  verifiedAt: Date,
  verifiedBy: mongoose.Schema.Types.ObjectId,
  rejectionReason: String,
  score: {
    type: Number,
    min: 0,
    max: 100
  },
  badges: [{
    type: String,
    earnedAt: Date
  }]
}, {
  timestamps: true
});

const Verification = mongoose.model('Verification', verificationSchema);

module.exports = Verification;
