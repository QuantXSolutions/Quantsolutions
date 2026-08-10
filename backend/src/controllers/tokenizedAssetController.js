const multer = require('multer');
const tokenizedAssetModel = require('../models/tokenizedAssetModel');
const { uploadImage, uploadDoc, getSignedDocUrl } = require('../services/supabaseStorage');
const { success, failure } = require('../utils/apiResponse');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 20 * 1024 * 1024 } });
const uploadFields = upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'pdf', maxCount: 1 }
]);

async function listPublic(req, res, next) {
  try {
    const assets = await tokenizedAssetModel.listPublic();
    return success(res, 200, 'Tokenized assets retrieved successfully.', { assets });
  } catch (error) {
    return next(error);
  }
}

async function getPublicBySlug(req, res, next) {
  try {
    const asset = await tokenizedAssetModel.findPublicBySlug(req.params.slug);
    if (!asset) return failure(res, 404, 'Tokenized asset not found.');

    let pdfUrl = null;
    if (asset.pdfStoragePath) {
      try {
        pdfUrl = await getSignedDocUrl(asset.pdfStoragePath);
      } catch (err) {
        pdfUrl = null;
      }
    }
    const { pdfStoragePath, ...publicAsset } = asset;
    return success(res, 200, 'Tokenized asset retrieved successfully.', {
      asset: { ...publicAsset, pdfUrl }
    });
  } catch (error) {
    return next(error);
  }
}

async function listAdmin(req, res, next) {
  try {
    const assets = await tokenizedAssetModel.listAdmin();
    return success(res, 200, 'Tokenized assets retrieved successfully.', { assets });
  } catch (error) {
    return next(error);
  }
}

async function createAsset(req, res, next) {
  try {
    const body = req.body;
    const slug = tokenizedAssetModel.slugify(body.name);

    let imageUrl = null;
    let pdfStoragePath = null;

    if (req.files?.image?.[0]) {
      const file = req.files.image[0];
      imageUrl = await uploadImage(file.buffer, file.originalname, slug);
    }
    if (req.files?.pdf?.[0]) {
      const file = req.files.pdf[0];
      pdfStoragePath = await uploadDoc(file.buffer, file.originalname, slug);
    }

    const highlights = body.highlights ? JSON.parse(body.highlights) : [];

    const asset = await tokenizedAssetModel.create({
      name: body.name,
      category: body.category,
      location: body.location,
      tagline: body.tagline,
      description: body.description,
      highlights,
      imageUrl,
      pdfStoragePath,
      tokenPrice: body.tokenPrice,
      minInvestment: body.minInvestment,
      totalRaiseTarget: body.totalRaiseTarget,
      expectedRoi: body.expectedRoi,
      projectLaunched: body.projectLaunched || null,
      developmentStatus: body.developmentStatus
    });

    return success(res, 201, 'Tokenized asset created.', { asset });
  } catch (error) {
    return next(error);
  }
}

async function updateAsset(req, res, next) {
  try {
    const existing = await tokenizedAssetModel.findById(req.params.id);
    if (!existing) return failure(res, 404, 'Tokenized asset not found.');

    const body = req.body;
    const updates = { ...body };

    if (body.highlights) updates.highlights = JSON.parse(body.highlights);

    if (req.files?.image?.[0]) {
      const file = req.files.image[0];
      updates.imageUrl = await uploadImage(file.buffer, file.originalname, existing.slug);
    }
    if (req.files?.pdf?.[0]) {
      const file = req.files.pdf[0];
      updates.pdfStoragePath = await uploadDoc(file.buffer, file.originalname, existing.slug);
    }

    const asset = await tokenizedAssetModel.update(req.params.id, updates);
    return success(res, 200, 'Tokenized asset updated.', { asset });
  } catch (error) {
    return next(error);
  }
}

async function removeAsset(req, res, next) {
  try {
    await tokenizedAssetModel.remove(req.params.id);
    return success(res, 200, 'Tokenized asset deleted.');
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  uploadFields,
  listPublic,
  getPublicBySlug,
  listAdmin,
  createAsset,
  updateAsset,
  removeAsset
};
