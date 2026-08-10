const { query } = require('../config/db');

const PUBLIC_COLUMNS = `
  id, user_id AS "userId", asset_id AS "assetId", amount_invested AS "amountInvested",
  tokens_purchased AS "tokensPurchased", funding_source AS "fundingSource",
  linked_deposit_id AS "linkedDepositId", status,
  requested_at AS "requestedAt", approved_at AS "approvedAt"
`;

async function create({ userId, assetId, amountInvested, tokensPurchased, fundingSource, linkedDepositId }) {
  const result = await query(
    `INSERT INTO tokenized_asset_purchases
       (user_id, asset_id, amount_invested, tokens_purchased, funding_source, linked_deposit_id)
     VALUES ($1,$2,$3,$4,$5,$6)
     RETURNING ${PUBLIC_COLUMNS}`,
    [userId, assetId, amountInvested, tokensPurchased, fundingSource, linkedDepositId || null]
  );
  return result.rows[0];
}

async function findByUser(userId) {
  const result = await query(
    `SELECT p.*, a.name AS "assetName", a.slug AS "assetSlug"
     FROM (SELECT ${PUBLIC_COLUMNS} FROM tokenized_asset_purchases WHERE user_id = $1) p
     JOIN tokenized_assets a ON a.id = p."assetId"
     ORDER BY p."requestedAt" DESC`,
    [userId]
  );
  return result.rows;
}

async function findAll() {
  const result = await query(
    `SELECT
       p.id, p.user_id AS "userId", p.asset_id AS "assetId", p.amount_invested AS "amountInvested",
       p.tokens_purchased AS "tokensPurchased", p.funding_source AS "fundingSource",
       p.linked_deposit_id AS "linkedDepositId", p.status,
       p.requested_at AS "requestedAt", p.approved_at AS "approvedAt",
       a.name AS "assetName", a.slug AS "assetSlug",
       u.first_name AS "clientFirstName", u.last_name AS "clientLastName", u.email AS "clientEmail"
     FROM tokenized_asset_purchases p
     JOIN tokenized_assets a ON a.id = p.asset_id
     JOIN users u ON u.id = p.user_id
     ORDER BY p.requested_at DESC`
  );
  return result.rows;
}

async function findById(id) {
  const result = await query(
    `SELECT ${PUBLIC_COLUMNS} FROM tokenized_asset_purchases WHERE id = $1`,
    [id]
  );
  return result.rows[0] || null;
}

async function updateStatus(id, status) {
  const result = await query(
    `UPDATE tokenized_asset_purchases
     SET status = $1, approved_at = ${status === 'approved' ? 'NOW()' : 'approved_at'}
     WHERE id = $2
     RETURNING ${PUBLIC_COLUMNS}`,
    [status, id]
  );
  return result.rows[0];
}

module.exports = { create, findByUser, findAll, findById, updateStatus };
