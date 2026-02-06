const express = require('express');
const router = express.Router();
const { getHostAnalytics, getPlatformAnalytics } = require('../services/analyticsService');
const { authMiddleware } = require('../middleware/authMiddleware');
const { cacheMiddleware } = require('../services/cacheService');

// Get host analytics
router.get('/host', authMiddleware, cacheMiddleware(300), async (req, res) => {
  try {
    const hostId = req.user.userId;
    const { period = 'month' } = req.query;

    const analytics = await getHostAnalytics(hostId, period);

    res.json({ success: true, analytics });
  } catch (error) {
    console.error('Get host analytics error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get platform analytics (admin only)
router.get('/platform', authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    if (!req.user.isAdmin) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    const { period = 'month' } = req.query;
    const analytics = await getPlatformAnalytics(period);

    res.json({ success: true, analytics });
  } catch (error) {
    console.error('Get platform analytics error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
