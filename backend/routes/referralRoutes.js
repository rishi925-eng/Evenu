const express = require('express');
const router = express.Router();
const { Referral, LoyaltyPoints } = require('../models/Referral');
const { authMiddleware } = require('../middleware/authMiddleware');
const { v4: uuidv4 } = require('uuid');
const { sendNotification } = require('../services/notificationService');

// Get or create referral code
router.get('/code', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    
    let referral = await Referral.findOne({ referrerId: userId });
    
    if (!referral) {
      // Create new referral code
      const code = `EVENUO${userId.toString().substring(0, 8).toUpperCase()}`;
      referral = new Referral({
        referrerId: userId,
        referralCode: code
      });
      await referral.save();
    }

    res.json({ success: true, code: referral.referralCode });
  } catch (error) {
    console.error('Get referral code error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get my referrals
router.get('/my-referrals', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const referrals = await Referral.find({ referrerId: userId })
      .populate('referredUserId', 'name email')
      .sort({ createdAt: -1 });

    res.json({ success: true, referrals });
  } catch (error) {
    console.error('Get referrals error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Apply referral code (during signup)
router.post('/apply', authMiddleware, async (req, res) => {
  try {
    const { referralCode } = req.body;
    const userId = req.user.userId;

    const referral = await Referral.findOne({ referralCode });
    
    if (!referral) {
      return res.status(404).json({ success: false, message: 'Invalid referral code' });
    }

    if (referral.referrerId.toString() === userId.toString()) {
      return res.status(400).json({ success: false, message: 'Cannot use your own referral code' });
    }

    // Update referral
    referral.referredUserId = userId;
    referral.status = 'completed';
    referral.completedAt = new Date();
    await referral.save();

    // Add loyalty points for both users
    await addLoyaltyPoints(referral.referrerId, 500, 'referral_reward', userId);
    await addLoyaltyPoints(userId, 500, 'referral_signup', referral.referrerId);

    // Send notifications
    await sendNotification({
      userId: referral.referrerId,
      type: 'referral_reward',
      title: 'Referral Reward!',
      message: 'You earned 500 points from your referral!',
      metadata: { points: 500 }
    });

    res.json({ success: true, message: 'Referral applied successfully', reward: 500 });
  } catch (error) {
    console.error('Apply referral error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Helper function to add loyalty points
const addLoyaltyPoints = async (userId, points, reason, referenceId) => {
  try {
    let loyaltyAccount = await LoyaltyPoints.findOne({ userId });
    
    if (!loyaltyAccount) {
      loyaltyAccount = new LoyaltyPoints({ userId });
    }

    loyaltyAccount.points += points;
    loyaltyAccount.lifetimePoints += points;
    
    loyaltyAccount.transactions.push({
      type: 'earned',
      points,
      reason,
      referenceId
    });

    // Update tier
    if (loyaltyAccount.lifetimePoints >= 10000) {
      loyaltyAccount.tier = 'platinum';
    } else if (loyaltyAccount.lifetimePoints >= 5000) {
      loyaltyAccount.tier = 'gold';
    } else if (loyaltyAccount.lifetimePoints >= 2000) {
      loyaltyAccount.tier = 'silver';
    }

    await loyaltyAccount.save();
    return loyaltyAccount;
  } catch (error) {
    console.error('Add loyalty points error:', error);
  }
};

module.exports = router;
