const express = require('express');
const {
  getMyConversation,
  sendMyMessage,
  listConversations,
  getConversationForAdmin,
  sendAdminMessage
} = require('../controllers/chatController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

router.use(authMiddleware);

// Client's own conversation.
router.get('/conversation', getMyConversation);
router.post('/conversation/messages', sendMyMessage);

// Admin inbox across every conversation.
router.get('/admin/conversations', adminMiddleware, listConversations);
router.get('/admin/conversations/:conversationId', adminMiddleware, getConversationForAdmin);
router.post('/admin/conversations/:conversationId/messages', adminMiddleware, sendAdminMessage);

module.exports = router;
