const express = require('express');
const { uploadFields, submitKyc, getMyKycStatus } = require('../controllers/kycController');
const { submitKycValidator } = require('../validators/kycValidator');
const validateRequest = require('../middleware/validateRequest');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/me', getMyKycStatus);
router.post('/', uploadFields, submitKycValidator, validateRequest, submitKyc);

module.exports = router;
