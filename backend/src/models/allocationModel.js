const { query } = require('../config/db');

// Matches the 5 categories AllocationDonut.jsx maps colors to (case-insensitive).
const CATEGORIES = ['Real Estate', 'Crypto', 'Stocks', 'Renewable Energy', 'Private Credit'];

async function getForUser(userId) {
  const result = await query(
    'SELECT category, percentage FROM client_allocations WHERE user_id = $1 ORDER BY category',
    [userId]
  );
  return result.rows;
}

async function setForUser(userId, allocations) {
  // allocations: [{ category, percentage }, ...] — upsert each, ignore any
  // category not in the known set to avoid junk rows from a bad payload.
  const valid = allocations.filter((a) => CATEGORIES.includes(a.category));

  for (const { category, percentage } of valid) {
    await query(
      `INSERT INTO client_allocations (user_id, category, percentage)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, category)
       DO UPDATE SET percentage = EXCLUDED.percentage, updated_at = NOW()`,
      [userId, category, percentage]
    );
  }

  return getForUser(userId);
}

async function clearForUser(userId) {
  await query('DELETE FROM client_allocations WHERE user_id = $1', [userId]);
}

module.exports = { CATEGORIES, getForUser, setForUser, clearForUser };
