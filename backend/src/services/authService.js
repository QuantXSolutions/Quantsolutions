const userModel = require('../models/userModel');
const otpModel = require('../models/otpModel');
const { hashPassword, comparePassword } = require('../utils/hashPassword');
const { generateToken } = require('../utils/generateToken');
const { generateOtpCode, hashOtp, compareOtp } = require('../utils/otp');
const emailService = require('./emailService');

const OTP_PURPOSE = 'email_verification';
const RESEND_COOLDOWN_SECONDS = 60;

class AuthError extends Error {
  constructor(message, statusCode, data) {
    super(message);
    this.statusCode = statusCode;
    this.data = data;
  }
}

async function issueAndSendOtp(user) {
  const code = generateOtpCode();
  await otpModel.create(user.id, hashOtp(code), OTP_PURPOSE);
  await emailService.sendOtpEmail(user, code);
}

async function registerUser({ firstName, lastName, email, phone, password }) {
  const existingUser = await userModel.findByEmail(email);
  if (existingUser) {
    throw new AuthError('An account with this email already exists.', 409);
  }

  const passwordHash = await hashPassword(password);
  const user = await userModel.create({ firstName, lastName, email, phone, passwordHash });

  await issueAndSendOtp(user);
  emailService.sendWelcomeEmail(user).catch(() => {});

  // No token yet — the account exists but can't be used until the email
  // is verified with the code just sent.
  return { user };
}

async function verifyEmail({ email, code }) {
  const user = await userModel.findByEmail(email);
  if (!user) {
    throw new AuthError('Invalid email or verification code.', 400);
  }
  if (user.email_verified) {
    const token = generateToken({ id: user.id, role: user.role });
    const publicUser = await userModel.findPublicById(user.id);
    return { user: publicUser, token, alreadyVerified: true };
  }

  const otp = await otpModel.findLatest(user.id, OTP_PURPOSE);
  if (!otp) {
    throw new AuthError('No verification code found. Please request a new one.', 400);
  }
  if (new Date(otp.expiresAt) < new Date()) {
    throw new AuthError('This code has expired. Please request a new one.', 400);
  }
  if (otp.attempts >= otpModel.MAX_ATTEMPTS) {
    throw new AuthError('Too many incorrect attempts. Please request a new code.', 429);
  }
  if (!compareOtp(code, otp.codeHash)) {
    await otpModel.incrementAttempts(otp.id);
    throw new AuthError('Incorrect verification code.', 400);
  }

  await userModel.markEmailVerified(user.id);
  await otpModel.deleteForUser(user.id, OTP_PURPOSE);

  const token = generateToken({ id: user.id, role: user.role });
  const publicUser = await userModel.findPublicById(user.id);

  return { user: publicUser, token };
}

async function resendOtp({ email }) {
  const user = await userModel.findByEmail(email);
  if (!user) {
    // Don't reveal whether an email exists.
    return;
  }
  if (user.email_verified) {
    return;
  }

  const latest = await otpModel.findLatest(user.id, OTP_PURPOSE);
  if (latest) {
    const secondsSinceLastSend = (Date.now() - new Date(latest.createdAt).getTime()) / 1000;
    if (secondsSinceLastSend < RESEND_COOLDOWN_SECONDS) {
      throw new AuthError(
        `Please wait ${Math.ceil(RESEND_COOLDOWN_SECONDS - secondsSinceLastSend)}s before requesting another code.`,
        429
      );
    }
  }

  await issueAndSendOtp(user);
}

async function loginUser({ email, password }) {
  const user = await userModel.findByEmail(email);
  if (!user) {
    throw new AuthError('Invalid email or password.', 401);
  }

  if (!user.is_active) {
    throw new AuthError('This account has been deactivated. Please contact support.', 403);
  }

  const isMatch = await comparePassword(password, user.password_hash);
  if (!isMatch) {
    throw new AuthError('Invalid email or password.', 401);
  }

  if (!user.email_verified) {
    throw new AuthError('Please verify your email before logging in.', 403, {
      requiresVerification: true,
      email: user.email
    });
  }

  const token = generateToken({ id: user.id, role: user.role });
  const publicUser = await userModel.findPublicById(user.id);

  return { user: publicUser, token };
}

async function changePassword(userId, { currentPassword, newPassword }) {
  const user = await userModel.findById(userId);
  if (!user) {
    throw new AuthError('User not found.', 404);
  }

  const isMatch = await comparePassword(currentPassword, user.password_hash);
  if (!isMatch) {
    throw new AuthError('Current password is incorrect.', 401);
  }

  const newHash = await hashPassword(newPassword);
  await userModel.updatePassword(userId, newHash);

  emailService.sendPasswordChangedEmail(user).catch(() => {});
}

module.exports = { registerUser, verifyEmail, resendOtp, loginUser, changePassword, AuthError };
