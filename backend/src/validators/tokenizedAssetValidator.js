const { body } = require('express-validator');

const assetValidator = [
  body('name').trim().notEmpty().withMessage('Project name is required.').isLength({ max: 200 }),
  body('category')
    .isIn(['real_estate', 'ai_mining', 'data_center'])
    .withMessage('Category must be real_estate, ai_mining, or data_center.'),
  body('tokenPrice').isFloat({ gt: 0 }).withMessage('Token price must be a positive number.'),
  body('minInvestment').optional().isFloat({ min: 0 }),
  body('totalRaiseTarget').optional().isFloat({ min: 0 }),
  body('expectedRoi').optional().isFloat(),
  body('developmentStatus').optional().isIn(['open', 'funded', 'closed']),
  body('tagline').optional({ checkFalsy: true }).trim().isLength({ max: 300 }),
  body('description').optional({ checkFalsy: true }).trim().isLength({ max: 2000 })
];

const purchaseValidator = [
  body('assetId').isUUID().withMessage('A valid assetId is required.'),
  body('amount').isFloat({ gt: 0 }).withMessage('Amount must be a positive number.'),
  body('fundingSource')
    .isIn(['balance', 'new_deposit'])
    .withMessage('fundingSource must be either balance or new_deposit.')
];

module.exports = { assetValidator, purchaseValidator };
