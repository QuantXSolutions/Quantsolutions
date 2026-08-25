const { query } = require('../config/db');

const OTP_TTL_MINUTES = 10;
const MAX_ATTEMPTS = 5;

async function create(userId, codeHash, purpose) {
  const result = await query(
    `INSERT INTO otp_codes (user_id, code_hash, purpose, expires_at)
     VALUES ($1, $2, $3, NOW() + INTERVAL '${OTP_TTL_MINUTES} minutes')
     RETURNING id, user_id AS "userId", purpose, expires_at AS "expiresAt", created_at AS "createdAt"`,
    [userId, codeHash, purpose]
  );
  return result.rows[0];
}

async function findLatest(userId, purpose) {
  const result = await query(
    `SELECT id, user_id AS "userId", code_hash AS "codeHash", purpose,
            expires_at AS "expiresAt", attempts, created_at AS "createdAt"
     FROM otp_codes
     WHERE user_id = $1 AND purpose = $2
     ORDER BY created_at DESC
     LIMIT 1`,
    [userId, purpose]
  );
  return result.rows[0] || null;
}

async function incrementAttempts(id) {
  await query('UPDATE otp_codes SET attempts = attempts + 1 WHERE id = $1', [id]);
}

async function deleteForUser(userId, purpose) {
  await query('DELETE FROM otp_codes WHERE user_id = $1 AND purpose = $2', [userId, purpose]);
}

module.exports = { create, findLatest, incrementAttempts, deleteForUser, MAX_ATTEMPTS };
