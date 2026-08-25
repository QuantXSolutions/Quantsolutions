const authService = require('../services/authService');
const { success, failure } = require('../utils/apiResponse');

async function register(req, res, next) {
  try {
    const { firstName, lastName, email, phone, password } = req.body;
    const { user } = await authService.registerUser({
      firstName,
      lastName,
      email,
      phone,
      password
    });

    return success(res, 201, 'Account created. Check your email for a verification code.', {
      email: user.email
    });
  } catch (error) {
    if (error.statusCode) {
      return failure(res, error.statusCode, error.message, error.data);
    }
    return next(error);
  }
}

async function verifyEmail(req, res, next) {
  try {
    const { email, code } = req.body;
    const { user, token } = await authService.verifyEmail({ email, code });

    return success(res, 200, 'Email verified successfully.', { token, user });
  } catch (error) {
    if (error.statusCode) {
      return failure(res, error.statusCode, error.message, error.data);
    }
    return next(error);
  }
}

async function resendOtp(req, res, next) {
  try {
    const { email } = req.body;
    await authService.resendOtp({ email });

    // Always a generic success message, regardless of whether the email
    // exists or was already verified, so this endpoint can't be used to
    // enumerate registered accounts.
    return success(res, 200, 'If that email needs verification, a new code has been sent.');
  } catch (error) {
    if (error.statusCode) {
      return failure(res, error.statusCode, error.message, error.data);
    }
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.loginUser({ email, password });

    return success(res, 200, 'Login successful.', { token, user });
  } catch (error) {
    if (error.statusCode) {
      return failure(res, error.statusCode, error.message, error.data);
    }
    return next(error);
  }
}

module.exports = { register, verifyEmail, resendOtp, login };
