const socketIO = require('socket.io');
const jwt = require('jsonwebtoken');
const Message = require('../models/Message');
const Notification = require('../models/Notification');

let io;
const userSockets = new Map(); // userId -> socketId mapping

const initializeSocket = (server) => {
  io = socketIO(server, {
    cors: {
      origin: process.env.FRONTEND_URL || 'http://localhost:3000',
      credentials: true
    }
  });

  // Authentication middleware
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) {
      return next(new Error('Authentication error'));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.userId;
      next();
    } catch (err) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.userId}`);
    userSockets.set(socket.userId, socket.id);

    // Join user's personal room
    socket.join(`user:${socket.userId}`);

    // Send user online status
    socket.broadcast.emit('user_online', { userId: socket.userId });

    // Handle new message
    socket.on('send_message', async (data) => {
      try {
        const { receiverId, message, messageType, attachments, metadata } = data;
        
        const conversationId = [socket.userId, receiverId].sort().join('_');
        
        const newMessage = new Message({
          conversationId,
          senderId: socket.userId,
          receiverId,
          message,
          messageType: messageType || 'text',
          attachments: attachments || [],
          metadata: metadata || {}
        });

        await newMessage.save();
        
        // Emit to sender
        socket.emit('message_sent', newMessage);
        
        // Emit to receiver if online
        io.to(`user:${receiverId}`).emit('new_message', newMessage);
        
        // Create notification for receiver
        await createNotification({
          userId: receiverId,
          type: 'message_received',
          title: 'New Message',
          message: `You have a new message`,
          metadata: { userId: socket.userId }
        });

      } catch (error) {
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Mark messages as read
    socket.on('mark_read', async (data) => {
      try {
        const { conversationId } = data;
        await Message.updateMany(
          { conversationId, receiverId: socket.userId, isRead: false },
          { isRead: true, readAt: new Date() }
        );
        socket.emit('messages_read', { conversationId });
      } catch (error) {
        console.error('Mark read error:', error);
      }
    });

    // Typing indicator
    socket.on('typing_start', (data) => {
      io.to(`user:${data.receiverId}`).emit('user_typing', {
        userId: socket.userId,
        conversationId: data.conversationId
      });
    });

    socket.on('typing_stop', (data) => {
      io.to(`user:${data.receiverId}`).emit('user_stopped_typing', {
        userId: socket.userId,
        conversationId: data.conversationId
      });
    });

    // Disconnect
    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.userId}`);
      userSockets.delete(socket.userId);
      socket.broadcast.emit('user_offline', { userId: socket.userId });
    });
  });

  return io;
};

const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized');
  }
  return io;
};

const emitToUser = (userId, event, data) => {
  if (io) {
    io.to(`user:${userId}`).emit(event, data);
  }
};

const createNotification = async (notificationData) => {
  try {
    const notification = new Notification(notificationData);
    await notification.save();
    
    // Emit real-time notification
    emitToUser(notificationData.userId, 'new_notification', notification);
    
    return notification;
  } catch (error) {
    console.error('Create notification error:', error);
  }
};

module.exports = {
  initializeSocket,
  getIO,
  emitToUser,
  createNotification
};
