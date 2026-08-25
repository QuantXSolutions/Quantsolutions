const kycModel = require('../models/kycModel');
const { failure } = require('../utils/apiResponse');

/**
 * Gates investment actions (plan selection, tokenized asset purchase)
 * behind two requirements: a verified email, and an approved KYC
 * submission. Deposits/withdrawals themselves are NOT gated by this,
 * only the act of investing.
 */
async function requireInvestmentEligibility(req, res, next) {
  try {
    if (!req.user.email_verified) {
      return failure(res, 403, 'Please verify your email before investing.', {
        reason: 'email_not_verified'
      });
    }

    const kyc = await kycModel.findByUser(req.user.id);
    if (!kyc || kyc.status !== 'approved') {
      return failure(
        res,
        403,
        kyc?.status === 'pending'
          ? 'Your identity verification is still under review.'
          : kyc?.status === 'rejected'
          ? 'Your identity verification was rejected. Please resubmit your documents.'
          : 'Please complete identity verification before investing.',
        { reason: 'kyc_not_approved', kycStatus: kyc?.status || 'not_submitted' }
      );
    }

    return next();
  } catch (error) {
    return next(error);
  }
}

module.exports = requireInvestmentEligibility;
