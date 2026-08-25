const multer = require('multer');
const kycModel = require('../models/kycModel');
const { uploadKycDocument, getSignedKycUrl } = require('../services/supabaseStorage');
const { success, failure } = require('../utils/apiResponse');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 15 * 1024 * 1024 } });
const uploadFields = upload.fields([
  { name: 'documentFront', maxCount: 1 },
  { name: 'documentBack', maxCount: 1 },
  { name: 'selfie', maxCount: 1 }
]);

async function submitKyc(req, res, next) {
  try {
    const { idType, idNumber } = req.body;

    if (!req.files?.documentFront?.[0]) {
      return failure(res, 422, 'A front-of-ID document image is required.');
    }

    const frontFile = req.files.documentFront[0];
    const documentFrontPath = await uploadKycDocument(
      frontFile.buffer,
      frontFile.originalname,
      req.user.id,
      'front'
    );

    let documentBackPath = null;
    if (req.files?.documentBack?.[0]) {
      const backFile = req.files.documentBack[0];
      documentBackPath = await uploadKycDocument(backFile.buffer, backFile.originalname, req.user.id, 'back');
    }

    let selfiePath = null;
    if (req.files?.selfie?.[0]) {
      const selfieFile = req.files.selfie[0];
      selfiePath = await uploadKycDocument(selfieFile.buffer, selfieFile.originalname, req.user.id, 'selfie');
    }

    const submission = await kycModel.upsertForUser(req.user.id, {
      idType,
      idNumber,
      documentFrontPath,
      documentBackPath,
      selfiePath
    });

    return success(res, 201, 'KYC submission received. Our team will review it shortly.', {
      submission: { ...submission, documentFrontPath: undefined, documentBackPath: undefined, selfiePath: undefined }
    });
  } catch (error) {
    return next(error);
  }
}

async function getMyKycStatus(req, res, next) {
  try {
    const submission = await kycModel.findByUser(req.user.id);
    if (!submission) {
      return success(res, 200, 'No KYC submission yet.', { submission: null, status: 'not_submitted' });
    }
    const { documentFrontPath, documentBackPath, selfiePath, ...safeSubmission } = submission;
    return success(res, 200, 'KYC status retrieved.', { submission: safeSubmission, status: submission.status });
  } catch (error) {
    return next(error);
  }
}

async function listAdminKyc(req, res, next) {
  try {
    const submissions = await kycModel.findAll();
    const safeSubmissions = submissions.map(
      ({ documentFrontPath, documentBackPath, selfiePath, ...rest }) => rest
    );
    return success(res, 200, 'KYC submissions retrieved.', { submissions: safeSubmissions });
  } catch (error) {
    return next(error);
  }
}

async function getAdminKycDetail(req, res, next) {
  try {
    const submission = await kycModel.findById(req.params.id);
    if (!submission) return failure(res, 404, 'KYC submission not found.');

    const documentFrontUrl = await getSignedKycUrl(submission.documentFrontPath);
    const documentBackUrl = submission.documentBackPath
      ? await getSignedKycUrl(submission.documentBackPath)
      : null;
    const selfieUrl = submission.selfiePath ? await getSignedKycUrl(submission.selfiePath) : null;

    const { documentFrontPath, documentBackPath, selfiePath, ...rest } = submission;
    return success(res, 200, 'KYC submission retrieved.', {
      submission: { ...rest, documentFrontUrl, documentBackUrl, selfieUrl }
    });
  } catch (error) {
    return next(error);
  }
}

async function approveKyc(req, res, next) {
  try {
    const submission = await kycModel.updateStatus(req.params.id, 'approved', req.body.notes);
    if (!submission) return failure(res, 404, 'KYC submission not found.');
    return success(res, 200, 'KYC approved.', {
      submission: { ...submission, documentFrontPath: undefined, documentBackPath: undefined, selfiePath: undefined }
    });
  } catch (error) {
    return next(error);
  }
}

async function rejectKyc(req, res, next) {
  try {
    const submission = await kycModel.updateStatus(req.params.id, 'rejected', req.body.notes);
    if (!submission) return failure(res, 404, 'KYC submission not found.');
    return success(res, 200, 'KYC rejected.', {
      submission: { ...submission, documentFrontPath: undefined, documentBackPath: undefined, selfiePath: undefined }
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  uploadFields,
  submitKyc,
  getMyKycStatus,
  listAdminKyc,
  getAdminKycDetail,
  approveKyc,
  rejectKyc
};
