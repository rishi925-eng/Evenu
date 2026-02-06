const nodemailer = require('nodemailer');
const Queue = require('bull');
const admin = require('firebase-admin');
const twilio = require('twilio');
const Notification = require('../models/Notification');
const { emitToUser } = require('./chatService');

// Initialize Firebase Admin (for push notifications)
if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

// Initialize Twilio (for SMS)
const twilioClient = process.env.TWILIO_ACCOUNT_SID 
  ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
  : null;

// Email transporter
const emailTransporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// Create notification queues
const emailQueue = new Queue('email-notifications', process.env.REDIS_URL || 'redis://127.0.0.1:6379');
const pushQueue = new Queue('push-notifications', process.env.REDIS_URL || 'redis://127.0.0.1:6379');
const smsQueue = new Queue('sms-notifications', process.env.REDIS_URL || 'redis://127.0.0.1:6379');

// Process email queue
emailQueue.process(async (job) => {
  const { to, subject, html, text } = job.data;
  
  try {
    await emailTransporter.sendMail({
      from: process.env.SMTP_FROM || '"Evenuo" <noreply@evenuo.com>',
      to,
      subject,
      html,
      text
    });
    console.log(`Email sent to ${to}`);
    return { success: true };
  } catch (error) {
    console.error('Email sending error:', error);
    throw error;
  }
});

// Process push notification queue
pushQueue.process(async (job) => {
  const { token, title, body, data } = job.data;
  
  if (!admin.apps.length) {
    console.warn('Firebase not initialized');
    return { success: false };
  }

  try {
    const message = {
      notification: { title, body },
      data: data || {},
      token
    };
    
    await admin.messaging().send(message);
    console.log(`Push notification sent to ${token}`);
    return { success: true };
  } catch (error) {
    console.error('Push notification error:', error);
    throw error;
  }
});

// Process SMS queue
smsQueue.process(async (job) => {
  const { to, message } = job.data;
  
  if (!twilioClient) {
    console.warn('Twilio not configured');
    return { success: false };
  }

  try {
    await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to
    });
    console.log(`SMS sent to ${to}`);
    return { success: true };
  } catch (error) {
    console.error('SMS sending error:', error);
    throw error;
  }
});

// Notification service functions
const sendNotification = async ({
  userId,
  type,
  title,
  message,
  actionUrl,
  metadata,
  priority = 'medium',
  channels = ['in-app', 'email']
}) => {
  try {
    // Create in-app notification
    const notification = new Notification({
      userId,
      type,
      title,
      message,
      actionUrl,
      metadata,
      priority
    });
    await notification.save();

    // Emit real-time notification
    emitToUser(userId, 'new_notification', notification);

    // Send through other channels
    if (channels.includes('email')) {
      await sendEmailNotification(userId, { title, message, actionUrl });
    }

    if (channels.includes('push')) {
      await sendPushNotification(userId, { title, message, actionUrl });
    }

    if (channels.includes('sms')) {
      await sendSMSNotification(userId, message);
    }

    return notification;
  } catch (error) {
    console.error('Send notification error:', error);
    throw error;
  }
};

const sendEmailNotification = async (userId, { title, message, actionUrl }) => {
  // Get user email from database
  const User = require('../models/User');
  const user = await User.findById(userId);
  
  if (!user || !user.email) return;

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #4F46E5; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9f9f9; }
          .button { 
            display: inline-block; 
            padding: 12px 24px; 
            background: #4F46E5; 
            color: white; 
            text-decoration: none; 
            border-radius: 5px;
            margin-top: 20px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>${title}</h1>
          </div>
          <div class="content">
            <p>${message}</p>
            ${actionUrl ? `<a href="${actionUrl}" class="button">View Details</a>` : ''}
          </div>
        </div>
      </body>
    </html>
  `;

  await emailQueue.add({
    to: user.email,
    subject: title,
    html,
    text: message
  });
};

const sendPushNotification = async (userId, { title, message, actionUrl }) => {
  const User = require('../models/User');
  const user = await User.findById(userId);
  
  if (!user || !user.fcmToken) return;

  await pushQueue.add({
    token: user.fcmToken,
    title,
    body: message,
    data: { actionUrl: actionUrl || '' }
  });
};

const sendSMSNotification = async (userId, message) => {
  const User = require('../models/User');
  const user = await User.findById(userId);
  
  if (!user || !user.phone) return;

  await smsQueue.add({
    to: user.phone,
    message
  });
};

const sendBulkNotifications = async (userIds, notificationData) => {
  const promises = userIds.map(userId => 
    sendNotification({ ...notificationData, userId })
  );
  return Promise.allSettled(promises);
};

module.exports = {
  sendNotification,
  sendEmailNotification,
  sendPushNotification,
  sendSMSNotification,
  sendBulkNotifications,
  emailQueue,
  pushQueue,
  smsQueue
};
