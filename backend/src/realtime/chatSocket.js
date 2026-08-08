const { Server } = require('socket.io');
const { verifyToken } = require('../utils/generateToken');
const userModel = require('../models/userModel');
const chatModel = require('../models/chatModel');
const { env } = require('../config/env');
const { setIo } = require('./io');
const logger = require('../utils/logger');

function initChatSocket(httpServer) {
  const allowedOrigins = env.clientUrl.split(',').map((origin) => origin.trim());

  const io = new Server(httpServer, {
    cors: {
      origin: allowedOrigins,
      credentials: true
    }
  });

  // Authenticate every socket connection with the same JWT used for REST
  // requests, so the live-chat widget reuses the client's existing session.
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error('Authentication required.'));

      const decoded = verifyToken(token);
      const user = await userModel.findById(decoded.id);
      if (!user || !user.is_active) return next(new Error('Invalid or inactive account.'));

      socket.user = user;
      return next();
    } catch (error) {
      return next(new Error('Invalid or expired session.'));
    }
  });

  io.on('connection', async (socket) => {
    const { user } = socket;

    if (user.role === 'admin') {
      socket.join('admin-room');
    } else {
      const conversation = await chatModel.getOrCreateConversationForUser(user.id);
      socket.join(`conversation:${conversation.id}`);
      socket.conversationId = conversation.id;
    }

    // Admin joins a specific client's conversation room to receive/send
    // messages for that thread while it's open in their inbox.
    socket.on('conversation:join', async (conversationId) => {
      if (user.role !== 'admin') return;
      const conversation = await chatModel.findConversationById(conversationId);
      if (!conversation) return;
      socket.join(`conversation:${conversationId}`);
    });

    socket.on('message:send', async ({ conversationId, body }, callback) => {
      try {
        if (!body || !body.trim()) return;

        const targetConversationId =
          user.role === 'admin' ? conversationId : socket.conversationId;
        if (!targetConversationId) return;

        const message = await chatModel.addMessage({
          conversationId: targetConversationId,
          senderId: user.id,
          senderRole: user.role === 'admin' ? 'admin' : 'user',
          body: body.trim()
        });

        io.to(`conversation:${targetConversationId}`).emit('message:new', message);
        io.to('admin-room').emit('message:new', message);

        if (typeof callback === 'function') callback({ success: true, message });
      } catch (error) {
        logger.error(`Chat message send failed: ${error.message}`);
        if (typeof callback === 'function') {
          callback({ success: false, error: 'Unable to send message.' });
        }
      }
    });

    socket.on('typing', ({ conversationId, isTyping }) => {
      const targetConversationId = user.role === 'admin' ? conversationId : socket.conversationId;
      if (!targetConversationId) return;
      socket.to(`conversation:${targetConversationId}`).emit('typing', {
        senderRole: user.role === 'admin' ? 'admin' : 'user',
        isTyping: Boolean(isTyping)
      });
    });

    socket.on('disconnect', () => {
      // No presence tracking for now — sockets simply leave their rooms.
    });
  });

  setIo(io);
  logger.info('Chat socket server initialized.');
  return io;
}

module.exports = { initChatSocket };
