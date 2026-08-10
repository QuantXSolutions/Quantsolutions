const tokenizedAssetModel = require('../models/tokenizedAssetModel');
const purchaseModel = require('../models/tokenizedAssetPurchaseModel');
const transactionModel = require('../models/transactionModel');
const depositModel = require('../models/depositModel');
const { success, failure } = require('../utils/apiResponse');

async function createPurchase(req, res, next) {
  try {
    const { assetId, amount, fundingSource } = req.body;

    const asset = await tokenizedAssetModel.findById(assetId);
    if (!asset) return failure(res, 404, 'Tokenized asset not found.');

    const numericAmount = Number(amount);
    if (numericAmount < Number(asset.minInvestment)) {
      return failure(
        res,
        422,
        `Minimum investment for this asset is $${Number(asset.minInvestment).toLocaleString()}.`
      );
    }

    let linkedDepositId = null;

    if (fundingSource === 'balance') {
      // Available balance: approved deposits minus approved withdrawals minus
      // amount already committed to other approved balance-funded purchases.
      // This is a simplification, not a full ledger, if the platform later
      // tracks committed-to-investment-plan funds separately, this check
      // should be reconciled against that too.
      const summary = await transactionModel.getAccountSummaryByUser(req.user.id);
      const priorPurchases = await purchaseModel.findByUser(req.user.id);
      const committedFromBalance = priorPurchases
        .filter((p) => p.fundingSource === 'balance' && p.status !== 'rejected')
        .reduce((sum, p) => sum + Number(p.amountInvested), 0);

      const availableBalance =
        summary.totalApprovedDeposits - summary.totalApprovedWithdrawals - committedFromBalance;

      if (numericAmount > availableBalance) {
        return failure(
          res,
          422,
          `Insufficient available balance. You have $${availableBalance.toFixed(2)} available.`
        );
      }
    } else if (fundingSource === 'new_deposit') {
      const deposit = await depositModel.create({
        userId: req.user.id,
        amount: numericAmount,
        method: req.body.depositMethod || 'bank_transfer',
        notes: `Funding for tokenized asset purchase: ${asset.name}`,
        reference: `TAP-DEP-${Date.now()}`,
        walletAddress: req.body.walletAddress,
        txHash: req.body.txHash
      });
      linkedDepositId = deposit.id;
    } else {
      return failure(res, 422, 'fundingSource must be either "balance" or "new_deposit".');
    }

    const tokensPurchased = Number((numericAmount / Number(asset.tokenPrice)).toFixed(4));

    const purchase = await purchaseModel.create({
      userId: req.user.id,
      assetId,
      amountInvested: numericAmount,
      tokensPurchased,
      fundingSource,
      linkedDepositId
    });

    return success(res, 201, 'Purchase request submitted for review.', { purchase });
  } catch (error) {
    return next(error);
  }
}

async function getMyPurchases(req, res, next) {
  try {
    const purchases = await purchaseModel.findByUser(req.user.id);
    return success(res, 200, 'Purchases retrieved successfully.', { purchases });
  } catch (error) {
    return next(error);
  }
}

async function listAdminPurchases(req, res, next) {
  try {
    const purchases = await purchaseModel.findAll();
    return success(res, 200, 'Purchases retrieved successfully.', { purchases });
  } catch (error) {
    return next(error);
  }
}

async function approvePurchase(req, res, next) {
  try {
    const purchase = await purchaseModel.findById(req.params.id);
    if (!purchase) return failure(res, 404, 'Purchase request not found.');

    const updated = await purchaseModel.updateStatus(req.params.id, 'approved');
    await tokenizedAssetModel.addToAmountRaised(purchase.assetId, purchase.amountInvested);

    return success(res, 200, 'Purchase approved.', { purchase: updated });
  } catch (error) {
    return next(error);
  }
}

async function rejectPurchase(req, res, next) {
  try {
    const updated = await purchaseModel.updateStatus(req.params.id, 'rejected');
    if (!updated) return failure(res, 404, 'Purchase request not found.');
    return success(res, 200, 'Purchase rejected.', { purchase: updated });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createPurchase,
  getMyPurchases,
  listAdminPurchases,
  approvePurchase,
  rejectPurchase
};
