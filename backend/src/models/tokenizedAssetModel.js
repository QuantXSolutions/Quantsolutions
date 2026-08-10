const { query } = require('../config/db');

const PUBLIC_COLUMNS = `
  id, name, slug, category, location, tagline, description, highlights,
  image_url AS "imageUrl", token_price AS "tokenPrice", min_investment AS "minInvestment",
  total_raise_target AS "totalRaiseTarget", amount_raised AS "amountRaised",
  expected_roi AS "expectedRoi", project_launched AS "projectLaunched",
  development_status AS "developmentStatus", created_at AS "createdAt", updated_at AS "updatedAt"
`;

const ADMIN_COLUMNS = `${PUBLIC_COLUMNS}, pdf_storage_path AS "pdfStoragePath"`;

function slugify(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

async function listPublic() {
  const result = await query(
    `SELECT ${PUBLIC_COLUMNS} FROM tokenized_assets ORDER BY created_at DESC`
  );
  return result.rows;
}

async function findPublicBySlug(slug) {
  const result = await query(`SELECT ${ADMIN_COLUMNS} FROM tokenized_assets WHERE slug = $1`, [
    slug
  ]);
  return result.rows[0] || null;
}

async function listAdmin() {
  const result = await query(`SELECT ${ADMIN_COLUMNS} FROM tokenized_assets ORDER BY created_at DESC`);
  return result.rows;
}

async function findById(id) {
  const result = await query(`SELECT ${ADMIN_COLUMNS} FROM tokenized_assets WHERE id = $1`, [id]);
  return result.rows[0] || null;
}

async function create(data) {
  const slug = slugify(data.name);
  const result = await query(
    `INSERT INTO tokenized_assets
       (name, slug, category, location, tagline, description, highlights, image_url,
        pdf_storage_path, token_price, min_investment, total_raise_target, expected_roi,
        project_launched, development_status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
     RETURNING ${ADMIN_COLUMNS}`,
    [
      data.name,
      slug,
      data.category,
      data.location || null,
      data.tagline || null,
      data.description || null,
      JSON.stringify(data.highlights || []),
      data.imageUrl || null,
      data.pdfStoragePath || null,
      data.tokenPrice,
      data.minInvestment || 0,
      data.totalRaiseTarget || 0,
      data.expectedRoi || null,
      data.projectLaunched || null,
      data.developmentStatus || 'open'
    ]
  );
  return result.rows[0];
}

async function update(id, data) {
  const existing = await findById(id);
  if (!existing) return null;

  const result = await query(
    `UPDATE tokenized_assets SET
       name = $1, category = $2, location = $3, tagline = $4, description = $5,
       highlights = $6, image_url = $7, pdf_storage_path = $8, token_price = $9,
       min_investment = $10, total_raise_target = $11, expected_roi = $12,
       project_launched = $13, development_status = $14, updated_at = NOW()
     WHERE id = $15
     RETURNING ${ADMIN_COLUMNS}`,
    [
      data.name ?? existing.name,
      data.category ?? existing.category,
      data.location ?? existing.location,
      data.tagline ?? existing.tagline,
      data.description ?? existing.description,
      JSON.stringify(data.highlights ?? existing.highlights),
      data.imageUrl ?? existing.imageUrl,
      data.pdfStoragePath ?? existing.pdfStoragePath,
      data.tokenPrice ?? existing.tokenPrice,
      data.minInvestment ?? existing.minInvestment,
      data.totalRaiseTarget ?? existing.totalRaiseTarget,
      data.expectedRoi ?? existing.expectedRoi,
      data.projectLaunched ?? existing.projectLaunched,
      data.developmentStatus ?? existing.developmentStatus,
      id
    ]
  );
  return result.rows[0];
}

async function remove(id) {
  await query('DELETE FROM tokenized_assets WHERE id = $1', [id]);
}

async function addToAmountRaised(id, amount) {
  await query('UPDATE tokenized_assets SET amount_raised = amount_raised + $1 WHERE id = $2', [
    amount,
    id
  ]);
}

module.exports = {
  slugify,
  listPublic,
  findPublicBySlug,
  listAdmin,
  findById,
  create,
  update,
  remove,
  addToAmountRaised
};
