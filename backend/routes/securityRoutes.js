const express = require('express');
const router = express.Router();
const {
  generate2FASecret,
  enable2FA,
  disable2FA,
  verify2FAToken,
  getBackupCodes,
  regenerateBackupCodes
} = require('../services/securityService');
const { authMiddleware } = require('../middleware/authMiddleware');

// Generate 2FA secret
router.post('/2fa/generate', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const result = await generate2FASecret(userId);
    
    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error('Generate 2FA secret error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Enable 2FA
router.post('/2fa/enable', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ success: false, message: 'Token required' });
    }

    const result = await enable2FA(userId, token);
    
    res.json({
      success: true,
      message: '2FA enabled successfully',
      backupCodes: result.backupCodes
    });
  } catch (error) {
    console.error('Enable 2FA error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Disable 2FA
router.post('/2fa/disable', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ success: false, message: 'Password required' });
    }

    await disable2FA(userId, password);
    
    res.json({
      success: true,
      message: '2FA disabled successfully'
    });
  } catch (error) {
    console.error('Disable 2FA error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Verify 2FA token
router.post('/2fa/verify', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ success: false, message: 'Token required' });
    }

    const isValid = await verify2FAToken(userId, token);
    
    res.json({
      success: true,
      valid: isValid
    });
  } catch (error) {
    console.error('Verify 2FA token error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get backup codes
router.get('/2fa/backup-codes', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const codes = await getBackupCodes(userId);
    
    res.json({
      success: true,
      backupCodes: codes
    });
  } catch (error) {
    console.error('Get backup codes error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Regenerate backup codes
router.post('/2fa/regenerate-codes', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ success: false, message: 'Password required' });
    }

    const codes = await regenerateBackupCodes(userId, password);
    
    res.json({
      success: true,
      backupCodes: codes
    });
  } catch (error) {
    console.error('Regenerate backup codes error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
