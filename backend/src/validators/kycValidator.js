const { body } = require('express-validator');

const submitKycValidator = [
  body('idType')
    .isIn(['passport', 'national_id', 'drivers_license'])
    .withMessage('idType must be passport, national_id, or drivers_license.'),
  body('idNumber').trim().notEmpty().withMessage('ID number is required.').isLength({ max: 100 })
];

module.exports = { submitKycValidator };
