const express = require('express');
const router = express.Router();
const { LoyaltyPoints } = require('../models/Referral');
const { authMiddleware } = require('../middleware/authMiddleware');

// Get loyalty points
router.get('/points', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    
    let loyaltyAccount = await LoyaltyPoints.findOne({ userId });
    
    if (!loyaltyAccount) {
      loyaltyAccount = new LoyaltyPoints({ userId });
      await loyaltyAccount.save();
    }

    res.json({
      success: true,
      points: loyaltyAccount.points,
      lifetimePoints: loyaltyAccount.lifetimePoints,
      tier: loyaltyAccount.tier
    });
  } catch (error) {
    console.error('Get loyalty points error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get transactions
router.get('/transactions', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { page = 1, limit = 20 } = req.query;

    const loyaltyAccount = await LoyaltyPoints.findOne({ userId });
    
    if (!loyaltyAccount) {
      return res.json({ success: true, transactions: [], total: 0 });
    }

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    
    const transactions = loyaltyAccount.transactions
      .slice()
      .reverse()
      .slice(startIndex, endIndex);

    res.json({
      success: true,
      transactions,
      total: loyaltyAccount.transactions.length,
      currentPage: parseInt(page),
      totalPages: Math.ceil(loyaltyAccount.transactions.length / limit)
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Redeem points
router.post('/redeem', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { points, reason } = req.body;

    if (!points || points <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid points amount' });
    }

    const loyaltyAccount = await LoyaltyPoints.findOne({ userId });
    
    if (!loyaltyAccount || loyaltyAccount.points < points) {
      return res.status(400).json({ success: false, message: 'Insufficient points' });
    }

    loyaltyAccount.points -= points;
    loyaltyAccount.transactions.push({
      type: 'redeemed',
      points: -points,
      reason: reason || 'Points redemption'
    });

    await loyaltyAccount.save();

    res.json({
      success: true,
      message: 'Points redeemed successfully',
      remainingPoints: loyaltyAccount.points
    });
  } catch (error) {
    console.error('Redeem points error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
