const { query } = require('../config/db');

const COLUMNS = `
  id, user_id AS "userId", id_type AS "idType", id_number AS "idNumber",
  document_front_path AS "documentFrontPath", document_back_path AS "documentBackPath",
  selfie_path AS "selfiePath", status, admin_notes AS "adminNotes",
  reviewed_at AS "reviewedAt", created_at AS "createdAt", updated_at AS "updatedAt"
`;

async function upsertForUser(userId, data) {
  const result = await query(
    `INSERT INTO kyc_submissions
       (user_id, id_type, id_number, document_front_path, document_back_path, selfie_path, status)
     VALUES ($1, $2, $3, $4, $5, $6, 'pending')
     ON CONFLICT (user_id) DO UPDATE SET
       id_type = EXCLUDED.id_type,
       id_number = EXCLUDED.id_number,
       document_front_path = EXCLUDED.document_front_path,
       document_back_path = COALESCE(EXCLUDED.document_back_path, kyc_submissions.document_back_path),
       selfie_path = COALESCE(EXCLUDED.selfie_path, kyc_submissions.selfie_path),
       status = 'pending',
       admin_notes = NULL,
       reviewed_at = NULL,
       updated_at = NOW()
     RETURNING ${COLUMNS}`,
    [userId, data.idType, data.idNumber, data.documentFrontPath, data.documentBackPath || null, data.selfiePath || null]
  );
  return result.rows[0];
}

async function findByUser(userId) {
  const result = await query(`SELECT ${COLUMNS} FROM kyc_submissions WHERE user_id = $1`, [userId]);
  return result.rows[0] || null;
}

async function findById(id) {
  const result = await query(`SELECT ${COLUMNS} FROM kyc_submissions WHERE id = $1`, [id]);
  return result.rows[0] || null;
}

async function findAll() {
  const result = await query(
    `SELECT k.*, u.first_name AS "clientFirstName", u.last_name AS "clientLastName", u.email AS "clientEmail"
     FROM (SELECT ${COLUMNS} FROM kyc_submissions) k
     JOIN users u ON u.id = k."userId"
     ORDER BY k."createdAt" DESC`
  );
  return result.rows;
}

async function updateStatus(id, status, adminNotes) {
  const result = await query(
    `UPDATE kyc_submissions
     SET status = $1, admin_notes = $2, reviewed_at = NOW(), updated_at = NOW()
     WHERE id = $3
     RETURNING ${COLUMNS}`,
    [status, adminNotes || null, id]
  );
  return result.rows[0];
}

module.exports = { upsertForUser, findByUser, findById, findAll, updateStatus };
