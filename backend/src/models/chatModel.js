const { query } = require('../config/db');

const CONVERSATION_COLUMNS = `
  id, user_id AS "userId", status, last_message_at AS "lastMessageAt",
  created_at AS "createdAt", updated_at AS "updatedAt"
`;

const MESSAGE_COLUMNS = `
  id, conversation_id AS "conversationId", sender_id AS "senderId", sender_role AS "senderRole",
  body, read_by_user_at AS "readByUserAt", read_by_admin_at AS "readByAdminAt",
  created_at AS "createdAt"
`;

async function getOrCreateConversationForUser(userId) {
  const existing = await query(
    `SELECT ${CONVERSATION_COLUMNS} FROM chat_conversations WHERE user_id = $1`,
    [userId]
  );
  if (existing.rows[0]) return existing.rows[0];

  const created = await query(
    `INSERT INTO chat_conversations (user_id) VALUES ($1)
     RETURNING ${CONVERSATION_COLUMNS}`,
    [userId]
  );
  return created.rows[0];
}

async function findConversationById(id) {
  const result = await query(
    `SELECT ${CONVERSATION_COLUMNS} FROM chat_conversations WHERE id = $1`,
    [id]
  );
  return result.rows[0] || null;
}

async function listConversationsForAdmin(limit = 100) {
  const result = await query(
    `SELECT
       c.id, c.user_id AS "userId", c.status, c.last_message_at AS "lastMessageAt",
       c.created_at AS "createdAt", c.updated_at AS "updatedAt",
       u.first_name AS "clientFirstName", u.last_name AS "clientLastName", u.email AS "clientEmail",
       COUNT(m.id) FILTER (WHERE m.sender_role = 'user' AND m.read_by_admin_at IS NULL) AS "unreadCount"
     FROM chat_conversations c
     JOIN users u ON u.id = c.user_id
     LEFT JOIN chat_messages m ON m.conversation_id = c.id
     GROUP BY c.id, u.first_name, u.last_name, u.email
     ORDER BY c.last_message_at DESC NULLS LAST, c.created_at DESC
     LIMIT $1`,
    [limit]
  );
  return result.rows;
}

async function addMessage({ conversationId, senderId, senderRole, body }) {
  const result = await query(
    `INSERT INTO chat_messages (conversation_id, sender_id, sender_role, body)
     VALUES ($1, $2, $3, $4)
     RETURNING ${MESSAGE_COLUMNS}`,
    [conversationId, senderId, senderRole, body]
  );

  await query(
    `UPDATE chat_conversations SET last_message_at = NOW(), updated_at = NOW() WHERE id = $1`,
    [conversationId]
  );

  return result.rows[0];
}

async function listMessages(conversationId, limit = 100) {
  const result = await query(
    `SELECT ${MESSAGE_COLUMNS} FROM chat_messages
     WHERE conversation_id = $1
     ORDER BY created_at ASC
     LIMIT $2`,
    [conversationId, limit]
  );
  return result.rows;
}

async function markReadByUser(conversationId) {
  await query(
    `UPDATE chat_messages SET read_by_user_at = NOW()
     WHERE conversation_id = $1 AND sender_role = 'admin' AND read_by_user_at IS NULL`,
    [conversationId]
  );
}

async function markReadByAdmin(conversationId) {
  await query(
    `UPDATE chat_messages SET read_by_admin_at = NOW()
     WHERE conversation_id = $1 AND sender_role = 'user' AND read_by_admin_at IS NULL`,
    [conversationId]
  );
}

module.exports = {
  getOrCreateConversationForUser,
  findConversationById,
  listConversationsForAdmin,
  addMessage,
  listMessages,
  markReadByUser,
  markReadByAdmin
};
