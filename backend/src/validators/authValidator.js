const { body } = require('express-validator');

const registerValidator = [
  body('firstName').trim().notEmpty().withMessage('First name is required.'),
  body('lastName').trim().notEmpty().withMessage('Last name is required.'),
  body('email').trim().isEmail().withMessage('A valid email address is required.').normalizeEmail(),
  body('phone').trim().notEmpty().withMessage('Phone number is required.'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long.')
];

const loginValidator = [
  body('email').trim().isEmail().withMessage('A valid email address is required.').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required.')
];

const changePasswordValidator = [
  body('currentPassword').notEmpty().withMessage('Current password is required.'),
  body('newPassword')
    .isLength({ min: 8 })
    .withMessage('New password must be at least 8 characters long.')
];

const verifyEmailValidator = [
  body('email').trim().isEmail().withMessage('A valid email address is required.').normalizeEmail(),
  body('code')
    .trim()
    .isLength({ min: 6, max: 6 })
    .withMessage('Verification code must be 6 digits.')
    .isNumeric()
    .withMessage('Verification code must be 6 digits.')
];

const resendOtpValidator = [
  body('email').trim().isEmail().withMessage('A valid email address is required.').normalizeEmail()
];

module.exports = {
  registerValidator,
  loginValidator,
  changePasswordValidator,
  verifyEmailValidator,
  resendOtpValidator
};
