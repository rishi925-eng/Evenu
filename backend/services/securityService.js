const speakeasy = require('speakeasy');
const QRCode = require('qrcode');
const User = require('../models/User');
const { cacheService } = require('./cacheService');

// Generate 2FA secret
const generate2FASecret = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const secret = speakeasy.generateSecret({
      name: `Evenuo (${user.email})`,
      issuer: 'Evenuo'
    });

    // Generate QR code
    const qrCodeUrl = await QRCode.toDataURL(secret.otpauth_url);

    // Store secret temporarily (not confirmed yet)
    await cacheService.set(`2fa_secret:${userId}`, secret.base32, 600); // 10 minutes

    return {
      secret: secret.base32,
      qrCode: qrCodeUrl,
      otpauth_url: secret.otpauth_url
    };
  } catch (error) {
    console.error('Generate 2FA secret error:', error);
    throw error;
  }
};

// Enable 2FA
const enable2FA = async (userId, token) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Get temporary secret
    const secret = await cacheService.get(`2fa_secret:${userId}`);
    if (!secret) {
      throw new Error('2FA setup session expired. Please generate a new QR code.');
    }

    // Verify token
    const verified = speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token,
      window: 2
    });

    if (!verified) {
      throw new Error('Invalid verification code');
    }

    // Save secret to user
    user.twoFactorSecret = secret;
    user.twoFactorEnabled = true;
    await user.save();

    // Generate backup codes
    const backupCodes = generateBackupCodes();
    await cacheService.set(`backup_codes:${userId}`, backupCodes, 86400 * 365); // 1 year

    // Clear temporary secret
    await cacheService.del(`2fa_secret:${userId}`);

    return {
      success: true,
      backupCodes
    };
  } catch (error) {
    console.error('Enable 2FA error:', error);
    throw error;
  }
};

// Disable 2FA
const disable2FA = async (userId, password) => {
  try {
    const user = await User.findById(userId).select('+password');
    if (!user) {
      throw new Error('User not found');
    }

    // Verify password
    const bcrypt = require('bcryptjs');
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new Error('Invalid password');
    }

    user.twoFactorEnabled = false;
    user.twoFactorSecret = undefined;
    await user.save();

    // Clear backup codes
    await cacheService.del(`backup_codes:${userId}`);

    return { success: true };
  } catch (error) {
    console.error('Disable 2FA error:', error);
    throw error;
  }
};

// Verify 2FA token
const verify2FAToken = async (userId, token) => {
  try {
    const user = await User.findById(userId);
    if (!user || !user.twoFactorEnabled) {
      return false;
    }

    // Check if it's a backup code
    const backupCodes = await cacheService.get(`backup_codes:${userId}`);
    if (backupCodes && backupCodes.includes(token)) {
      // Remove used backup code
      const updatedCodes = backupCodes.filter(code => code !== token);
      await cacheService.set(`backup_codes:${userId}`, updatedCodes, 86400 * 365);
      return true;
    }

    // Verify TOTP token
    const verified = speakeasy.totp.verify({
      secret: user.twoFactorSecret,
      encoding: 'base32',
      token,
      window: 2
    });

    return verified;
  } catch (error) {
    console.error('Verify 2FA token error:', error);
    return false;
  }
};

// Generate backup codes
const generateBackupCodes = (count = 10) => {
  const codes = [];
  for (let i = 0; i < count; i++) {
    const code = Math.random().toString(36).substring(2, 10).toUpperCase();
    codes.push(code);
  }
  return codes;
};

// Get backup codes
const getBackupCodes = async (userId) => {
  try {
    const codes = await cacheService.get(`backup_codes:${userId}`);
    return codes || [];
  } catch (error) {
    console.error('Get backup codes error:', error);
    return [];
  }
};

// Regenerate backup codes
const regenerateBackupCodes = async (userId, password) => {
  try {
    const user = await User.findById(userId).select('+password');
    if (!user) {
      throw new Error('User not found');
    }

    // Verify password
    const bcrypt = require('bcryptjs');
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new Error('Invalid password');
    }

    const backupCodes = generateBackupCodes();
    await cacheService.set(`backup_codes:${userId}`, backupCodes, 86400 * 365);

    return backupCodes;
  } catch (error) {
    console.error('Regenerate backup codes error:', error);
    throw error;
  }
};

// Device fingerprinting and tracking
const trackDevice = async (userId, deviceInfo) => {
  try {
    const deviceKey = `devices:${userId}`;
    const devices = await cacheService.get(deviceKey) || [];
    
    const deviceFingerprint = {
      id: require('crypto').createHash('md5').update(JSON.stringify(deviceInfo)).digest('hex'),
      userAgent: deviceInfo.userAgent,
      ip: deviceInfo.ip,
      lastSeen: new Date(),
      trusted: false
    };

    // Check if device exists
    const existingIndex = devices.findIndex(d => d.id === deviceFingerprint.id);
    if (existingIndex >= 0) {
      devices[existingIndex] = { ...devices[existingIndex], lastSeen: new Date() };
    } else {
      devices.push(deviceFingerprint);
    }

    await cacheService.set(deviceKey, devices, 86400 * 90); // 90 days

    return deviceFingerprint;
  } catch (error) {
    console.error('Track device error:', error);
    throw error;
  }
};

// Check if device is trusted
const isDeviceTrusted = async (userId, deviceId) => {
  try {
    const devices = await cacheService.get(`devices:${userId}`) || [];
    const device = devices.find(d => d.id === deviceId);
    return device && device.trusted;
  } catch (error) {
    console.error('Check device trust error:', error);
    return false;
  }
};

module.exports = {
  generate2FASecret,
  enable2FA,
  disable2FA,
  verify2FAToken,
  getBackupCodes,
  regenerateBackupCodes,
  trackDevice,
  isDeviceTrusted
};
