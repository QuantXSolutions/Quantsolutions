const express = require('express');
const { register, verifyEmail, resendOtp, login } = require('../controllers/authController');
const { registerValidator, loginValidator, verifyEmailValidator, resendOtpValidator } = require('../validators/authValidator');
const validateRequest = require('../middleware/validateRequest');
const { authRateLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/register', authRateLimiter, registerValidator, validateRequest, register);
router.post('/verify-email', authRateLimiter, verifyEmailValidator, validateRequest, verifyEmail);
router.post('/resend-otp', authRateLimiter, resendOtpValidator, validateRequest, resendOtp);
router.post('/login', authRateLimiter, loginValidator, validateRequest, login);

module.exports = router;
