const { createClient } = require('@supabase/supabase-js');

const IMAGE_BUCKET = 'tokenized-asset-images';
const DOC_BUCKET = 'tokenized-asset-docs';
const KYC_BUCKET = 'kyc-documents';

let client = null;

function getClient() {
  if (client) return client;
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    throw new Error(
      'SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set to upload tokenized asset files.'
    );
  }
  client = createClient(url, serviceRoleKey);
  return client;
}

function extensionFor(originalName) {
  const parts = originalName.split('.');
  return parts.length > 1 ? parts.pop().toLowerCase() : 'bin';
}

async function uploadImage(fileBuffer, originalName, slug) {
  const supabase = getClient();
  const path = `${slug}/${Date.now()}.${extensionFor(originalName)}`;

  const { error } = await supabase.storage
    .from(IMAGE_BUCKET)
    .upload(path, fileBuffer, { upsert: true });
  if (error) throw new Error(`Image upload failed: ${error.message}`);

  const { data } = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

async function uploadDoc(fileBuffer, originalName, slug) {
  const supabase = getClient();
  const path = `${slug}/${Date.now()}.${extensionFor(originalName)}`;

  const { error } = await supabase.storage
    .from(DOC_BUCKET)
    .upload(path, fileBuffer, { upsert: true, contentType: 'application/pdf' });
  if (error) throw new Error(`PDF upload failed: ${error.message}`);

  return path;
}

async function getSignedDocUrl(storagePath, expiresInSeconds = 60 * 10) {
  const supabase = getClient();
  const { data, error } = await supabase.storage
    .from(DOC_BUCKET)
    .createSignedUrl(storagePath, expiresInSeconds);
  if (error) throw new Error(`Unable to sign document URL: ${error.message}`);
  return data.signedUrl;
}

module.exports = { uploadImage, uploadDoc, getSignedDocUrl, uploadKycDocument, getSignedKycUrl };

async function uploadKycDocument(fileBuffer, originalName, userId, label) {
  const supabase = getClient();
  const path = `${userId}/${label}-${Date.now()}.${extensionFor(originalName)}`;

  const { error } = await supabase.storage
    .from(KYC_BUCKET)
    .upload(path, fileBuffer, { upsert: true });
  if (error) throw new Error(`KYC document upload failed: ${error.message}`);

  return path;
}

async function getSignedKycUrl(storagePath, expiresInSeconds = 60 * 10) {
  const supabase = getClient();
  const { data, error } = await supabase.storage
    .from(KYC_BUCKET)
    .createSignedUrl(storagePath, expiresInSeconds);
  if (error) throw new Error(`Unable to sign KYC document URL: ${error.message}`);
  return data.signedUrl;
}
