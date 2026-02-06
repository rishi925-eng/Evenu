const Stripe = require('stripe');
const Razorpay = require('razorpay');
const Payout = require('../models/Payout');
const Booking = require('../models/Booking');
const { sendNotification } = require('./notificationService');

// Initialize payment providers
const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

const razorpay = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
  ? new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    })
  : null;

// Create payout for host
const createPayout = async (bookingId, hostId) => {
  try {
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      throw new Error('Booking not found');
    }

    const platformFeePercent = 0.15; // 15% platform fee
    const platformFee = booking.totalPrice * platformFeePercent;
    const netAmount = booking.totalPrice - platformFee;

    const payout = new Payout({
      hostId,
      bookingId,
      amount: booking.totalPrice,
      platformFee,
      netAmount,
      currency: booking.currency || 'INR',
      status: 'pending',
      payoutMethod: 'bank_transfer',
      scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days after booking
    });

    await payout.save();

    await sendNotification({
      userId: hostId,
      type: 'payout_processed',
      title: 'Payout Scheduled',
      message: `Your payout of ${netAmount} ${payout.currency} has been scheduled`,
      metadata: { payoutId: payout._id, amount: netAmount }
    });

    return payout;
  } catch (error) {
    console.error('Create payout error:', error);
    throw error;
  }
};

// Process payout
const processPayout = async (payoutId) => {
  try {
    const payout = await Payout.findById(payoutId).populate('hostId');
    if (!payout) {
      throw new Error('Payout not found');
    }

    if (payout.status !== 'pending') {
      throw new Error('Payout already processed');
    }

    payout.status = 'processing';
    await payout.save();

    let result;
    
    switch (payout.payoutMethod) {
      case 'stripe':
        result = await processStripePayouts(payout);
        break;
      case 'bank_transfer':
        result = await processBankTransfer(payout);
        break;
      case 'paypal':
        result = await processPayPalPayout(payout);
        break;
      default:
        throw new Error('Unsupported payout method');
    }

    if (result.success) {
      payout.status = 'completed';
      payout.processedDate = new Date();
      payout.transactionId = result.transactionId;
      
      await sendNotification({
        userId: payout.hostId,
        type: 'payout_processed',
        title: 'Payout Completed',
        message: `Your payout of ${payout.netAmount} ${payout.currency} has been processed`,
        metadata: { payoutId: payout._id, amount: payout.netAmount }
      });
    } else {
      payout.status = 'failed';
      payout.failureReason = result.error;
      payout.retryCount += 1;
    }

    await payout.save();
    return payout;
  } catch (error) {
    console.error('Process payout error:', error);
    throw error;
  }
};

// Stripe payout
const processStripePayouts = async (payout) => {
  if (!stripe) {
    return { success: false, error: 'Stripe not configured' };
  }

  try {
    const transfer = await stripe.transfers.create({
      amount: Math.round(payout.netAmount * 100), // Convert to cents
      currency: payout.currency.toLowerCase(),
      destination: payout.payoutDetails.stripeAccountId,
      transfer_group: `payout_${payout._id}`
    });

    return { success: true, transactionId: transfer.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Bank transfer (placeholder - integrate with actual banking API)
const processBankTransfer = async (payout) => {
  // In production, integrate with banking API like Razorpay Payouts, Stripe Payouts, etc.
  try {
    // Simulate API call
    const transactionId = `TXN${Date.now()}`;
    
    return { success: true, transactionId };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// PayPal payout (placeholder)
const processPayPalPayout = async (payout) => {
  // Integrate with PayPal Payouts API
  try {
    const transactionId = `PP${Date.now()}`;
    return { success: true, transactionId };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get host payouts
const getHostPayouts = async (hostId, filters = {}) => {
  try {
    const query = { hostId };
    
    if (filters.status) {
      query.status = filters.status;
    }
    
    if (filters.fromDate) {
      query.createdAt = { $gte: new Date(filters.fromDate) };
    }
    
    if (filters.toDate) {
      query.createdAt = { ...query.createdAt, $lte: new Date(filters.toDate) };
    }

    const payouts = await Payout.find(query)
      .populate('bookingId')
      .sort({ createdAt: -1 });

    return payouts;
  } catch (error) {
    console.error('Get host payouts error:', error);
    throw error;
  }
};

// Update payout details
const updatePayoutDetails = async (hostId, payoutDetails) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(hostId);
    
    if (!user) {
      throw new Error('User not found');
    }

    user.payoutDetails = payoutDetails;
    await user.save();

    return user;
  } catch (error) {
    console.error('Update payout details error:', error);
    throw error;
  }
};

// Calculate host earnings
const calculateHostEarnings = async (hostId, period = 'month') => {
  try {
    const now = new Date();
    let startDate;

    switch (period) {
      case 'week':
        startDate = new Date(now.setDate(now.getDate() - 7));
        break;
      case 'month':
        startDate = new Date(now.setMonth(now.getMonth() - 1));
        break;
      case 'year':
        startDate = new Date(now.setFullYear(now.getFullYear() - 1));
        break;
      default:
        startDate = new Date(now.setMonth(now.getMonth() - 1));
    }

    const payouts = await Payout.find({
      hostId,
      status: { $in: ['completed', 'processing'] },
      createdAt: { $gte: startDate }
    });

    const totalEarnings = payouts.reduce((sum, p) => sum + p.netAmount, 0);
    const totalPlatformFees = payouts.reduce((sum, p) => sum + p.platformFee, 0);

    return {
      period,
      totalEarnings,
      totalPlatformFees,
      payoutCount: payouts.length,
      averagePayout: payouts.length > 0 ? totalEarnings / payouts.length : 0
    };
  } catch (error) {
    console.error('Calculate host earnings error:', error);
    throw error;
  }
};

module.exports = {
  createPayout,
  processPayout,
  getHostPayouts,
  updatePayoutDetails,
  calculateHostEarnings,
  processStripePayouts,
  processBankTransfer,
  processPayPalPayout
};
