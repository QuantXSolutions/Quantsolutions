const chatModel = require('../models/chatModel');
const { success, failure } = require('../utils/apiResponse');
const { getIo } = require('../realtime/io');

async function getMyConversation(req, res, next) {
  try {
    const conversation = await chatModel.getOrCreateConversationForUser(req.user.id);
    const messages = await chatModel.listMessages(conversation.id);
    await chatModel.markReadByUser(conversation.id);
    return success(res, 200, 'Conversation retrieved successfully.', { conversation, messages });
  } catch (error) {
    return next(error);
  }
}

async function sendMyMessage(req, res, next) {
  try {
    const { body } = req.body;
    if (!body || !body.trim()) {
      return failure(res, 422, 'Message cannot be empty.');
    }

    const conversation = await chatModel.getOrCreateConversationForUser(req.user.id);
    const message = await chatModel.addMessage({
      conversationId: conversation.id,
      senderId: req.user.id,
      senderRole: 'user',
      body: body.trim()
    });

    const io = getIo();
    if (io) {
      io.to(`conversation:${conversation.id}`).emit('message:new', message);
      io.to('admin-room').emit('message:new', message);
    }

    return success(res, 201, 'Message sent.', { message });
  } catch (error) {
    return next(error);
  }
}

async function listConversations(req, res, next) {
  try {
    const conversations = await chatModel.listConversationsForAdmin();
    return success(res, 200, 'Conversations retrieved successfully.', { conversations });
  } catch (error) {
    return next(error);
  }
}

async function getConversationForAdmin(req, res, next) {
  try {
    const conversation = await chatModel.findConversationById(req.params.conversationId);
    if (!conversation) {
      return failure(res, 404, 'Conversation not found.');
    }
    const messages = await chatModel.listMessages(conversation.id);
    await chatModel.markReadByAdmin(conversation.id);
    return success(res, 200, 'Conversation retrieved successfully.', { conversation, messages });
  } catch (error) {
    return next(error);
  }
}

async function sendAdminMessage(req, res, next) {
  try {
    const { body } = req.body;
    if (!body || !body.trim()) {
      return failure(res, 422, 'Message cannot be empty.');
    }

    const conversation = await chatModel.findConversationById(req.params.conversationId);
    if (!conversation) {
      return failure(res, 404, 'Conversation not found.');
    }

    const message = await chatModel.addMessage({
      conversationId: conversation.id,
      senderId: req.user.id,
      senderRole: 'admin',
      body: body.trim()
    });

    const io = getIo();
    if (io) {
      io.to(`conversation:${conversation.id}`).emit('message:new', message);
      io.to('admin-room').emit('message:new', message);
    }

    return success(res, 201, 'Message sent.', { message });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getMyConversation,
  sendMyMessage,
  listConversations,
  getConversationForAdmin,
  sendAdminMessage
};
