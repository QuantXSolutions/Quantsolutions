const express = require('express');
const {
  listPublic,
  getPublicBySlug
} = require('../controllers/tokenizedAssetController');
const {
  createPurchase,
  getMyPurchases
} = require('../controllers/tokenizedAssetPurchaseController');
const { purchaseValidator } = require('../validators/tokenizedAssetValidator');
const validateRequest = require('../middleware/validateRequest');
const authMiddleware = require('../middleware/authMiddleware');
const requireInvestmentEligibility = require('../middleware/requireInvestmentEligibility');

const router = express.Router();

// Public browsing - no auth required, matches the marketing site's
// investment-solutions pages.
router.get('/', listPublic);

// Purchasing requires an authenticated client. Registered before the
// wildcard :slug route below so "purchases" is never mistaken for a slug.
router.post('/purchases', authMiddleware, requireInvestmentEligibility, purchaseValidator, validateRequest, createPurchase);
router.get('/purchases/mine', authMiddleware, getMyPurchases);

router.get('/:slug', getPublicBySlug);

module.exports = router;
