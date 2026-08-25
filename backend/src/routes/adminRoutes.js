const express = require('express');
const {
  listAllDeposits,
  listAllWithdrawals,
  updateDepositStatus,
  updateWithdrawalStatus
} = require('../controllers/adminController');
const {
  createInvestment,
  updateInvestment,
  deleteInvestment
} = require('../controllers/investmentController');
const { investmentWriteValidator } = require('../validators/investmentValidator');
const userInvestmentModel = require('../models/userInvestmentModel');
const { updateValueValidator } = require('../validators/userInvestmentValidator');
const planPerformanceModel = require('../models/planPerformanceModel');
const { applyPeriodReturnValidator } = require('../validators/planPerformanceValidator');
const userModel = require('../models/userModel');
const allocationModel = require('../models/allocationModel');
const {
  uploadFields,
  listAdmin: listAdminAssets,
  createAsset,
  updateAsset,
  removeAsset
} = require('../controllers/tokenizedAssetController');
const {
  listAdminPurchases,
  approvePurchase,
  rejectPurchase
} = require('../controllers/tokenizedAssetPurchaseController');
const { assetValidator } = require('../validators/tokenizedAssetValidator');
const { listAdminKyc, getAdminKycDetail, approveKyc, rejectKyc } = require('../controllers/kycController');
const { success, failure } = require('../utils/apiResponse');
const validateRequest = require('../middleware/validateRequest');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

router.use(authMiddleware, adminMiddleware);

router.get('/deposits', listAllDeposits);
router.get('/withdrawals', listAllWithdrawals);
router.put('/deposits/:id/status', updateDepositStatus);
router.put('/withdrawals/:id/status', updateWithdrawalStatus);

router.post('/investments', investmentWriteValidator, validateRequest, createInvestment);
router.put('/investments/:id', investmentWriteValidator, validateRequest, updateInvestment);
router.delete('/investments/:id', deleteInvestment);

// Client plan selections: approve/reject, and manually update each client's
// current portfolio value to reflect real, admin-tracked performance.
router.get('/plan-selections', async (req, res, next) => {
  try {
    const selections = await userInvestmentModel.findAll();
    return success(res, 200, 'Plan selections retrieved successfully.', { selections });
  } catch (error) {
    return next(error);
  }
});

router.put('/plan-selections/:id/approve', async (req, res, next) => {
  try {
    const updated = await userInvestmentModel.updateStatus(req.params.id, 'active');
    if (!updated) return failure(res, 404, 'Plan selection not found.');
    return success(res, 200, 'Plan selection approved.', { selection: updated });
  } catch (error) {
    return next(error);
  }
});

router.put('/plan-selections/:id/reject', async (req, res, next) => {
  try {
    const updated = await userInvestmentModel.updateStatus(req.params.id, 'rejected');
    if (!updated) return failure(res, 404, 'Plan selection not found.');
    return success(res, 200, 'Plan selection rejected.', { selection: updated });
  } catch (error) {
    return next(error);
  }
});

router.put(
  '/plan-selections/:id/value',
  updateValueValidator,
  validateRequest,
  async (req, res, next) => {
    try {
      const { currentValue, notes } = req.body;
      const updated = await userInvestmentModel.updateValue(req.params.id, currentValue, notes);
      if (!updated) return failure(res, 404, 'Plan selection not found.');
      return success(res, 200, "Client's portfolio value updated.", { selection: updated });
    } catch (error) {
      return next(error);
    }
  }
);

// Plan performance: admin reports a real, actual period return for a plan
// tier, and it is applied in bulk to every active client in that tier.
// This only ever runs when an admin explicitly submits a reported result —
// nothing here accrues automatically or on a schedule.
router.get('/plan-performance', async (req, res, next) => {
  try {
    const entries = await planPerformanceModel.findAll();
    return success(res, 200, 'Plan performance history retrieved successfully.', { entries });
  } catch (error) {
    return next(error);
  }
});

router.post(
  '/plan-performance',
  applyPeriodReturnValidator,
  validateRequest,
  async (req, res, next) => {
    try {
      const { investmentId, periodLabel, returnPercent, notes } = req.body;
      const entry = await planPerformanceModel.applyPeriodReturn({
        investmentId,
        periodLabel,
        returnPercent,
        notes
      });
      return success(
        res,
        201,
        `Applied ${returnPercent}% to ${entry.accountsApplied} active account(s).`,
        { entry }
      );
    } catch (error) {
      return next(error);
    }
  }
);

// Clients: list, and manually set the AI briefing sentence shown on a
// client's dashboard. Left blank, the dashboard falls back to a computed
// sentence from real ROI data instead.
router.get('/users', async (req, res, next) => {
  try {
    const users = await userModel.findAll();
    return success(res, 200, 'Users retrieved successfully.', { users });
  } catch (error) {
    return next(error);
  }
});

router.put('/users/:userId/briefing', async (req, res, next) => {
  try {
    const { text } = req.body;
    const updated = await userModel.updateAiBriefing(req.params.userId, text);
    if (!updated) return failure(res, 404, 'User not found.');
    return success(res, 200, 'AI briefing updated.', { user: updated });
  } catch (error) {
    return next(error);
  }
});

router.get('/users/:userId/allocation', async (req, res, next) => {
  try {
    const allocations = await allocationModel.getForUser(req.params.userId);
    return success(res, 200, 'Allocation retrieved successfully.', {
      allocations,
      categories: allocationModel.CATEGORIES
    });
  } catch (error) {
    return next(error);
  }
});

router.put('/users/:userId/allocation', async (req, res, next) => {
  try {
    const { allocations } = req.body;
    if (!Array.isArray(allocations)) {
      return failure(res, 422, 'allocations must be an array of { category, percentage }.');
    }
    const updated = await allocationModel.setForUser(req.params.userId, allocations);
    return success(res, 200, 'Allocation updated.', { allocations: updated });
  } catch (error) {
    return next(error);
  }
});

router.delete('/users/:userId/allocation', async (req, res, next) => {
  try {
    await allocationModel.clearForUser(req.params.userId);
    return success(res, 200, 'Allocation override cleared. Dashboard will show computed values again.');
  } catch (error) {
    return next(error);
  }
});

// Tokenized asset listings — admin CRUD with image + PDF upload.
router.get('/tokenized-assets', listAdminAssets);
router.post(
  '/tokenized-assets',
  uploadFields,
  assetValidator,
  validateRequest,
  createAsset
);
router.put(
  '/tokenized-assets/:id',
  uploadFields,
  assetValidator,
  validateRequest,
  updateAsset
);
router.delete('/tokenized-assets/:id', removeAsset);

// Tokenized asset purchase requests — same manual-approval pattern as
// deposits/withdrawals.
router.get('/tokenized-asset-purchases', listAdminPurchases);
router.put('/tokenized-asset-purchases/:id/approve', approvePurchase);
router.put('/tokenized-asset-purchases/:id/reject', rejectPurchase);

// KYC review.
router.get('/kyc', listAdminKyc);
router.get('/kyc/:id', getAdminKycDetail);
router.put('/kyc/:id/approve', approveKyc);
router.put('/kyc/:id/reject', rejectKyc);

module.exports = router;
