const transactionModel = require('../models/transactionModel');
const { success } = require('../utils/apiResponse');

async function getMyTransactions(req, res, next) {
  try {
    const limit = Math.min(parseInt(req.query.limit, 10) || 50, 100);
    const offset = parseInt(req.query.offset, 10) || 0;

    const [transactions, totalCount] = await Promise.all([
      transactionModel.findByUser(req.user.id, limit, offset),
      transactionModel.countByUser(req.user.id)
    ]);

    return success(res, 200, 'Transactions retrieved successfully.', {
      transactions,
      totalCount
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = { getMyTransactions };
