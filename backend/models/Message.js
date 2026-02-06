const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  conversationId: {
    type: String,
    required: true,
    index: true
  },
  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  receiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  message: {
    type: String,
    required: true
  },
  messageType: {
    type: String,
    enum: ['text', 'image', 'file', 'booking_request', 'system'],
    default: 'text'
  },
  attachments: [{
    url: String,
    type: String,
    size: Number,
    name: String
  }],
  isRead: {
    type: Boolean,
    default: false
  },
  readAt: Date,
  metadata: {
    bookingId: mongoose.Schema.Types.ObjectId,
    listingId: mongoose.Schema.Types.ObjectId
  }
}, {
  timestamps: true
});

messageSchema.index({ conversationId: 1, createdAt: -1 });
messageSchema.index({ senderId: 1, receiverId: 1 });

const Message = mongoose.model('Message', messageSchema);

module.exports = Message;
