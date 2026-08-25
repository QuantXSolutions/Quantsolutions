const crypto = require('crypto');

function generateOtpCode() {
  return String(crypto.randomInt(100000, 1000000));
}

function hashOtp(code) {
  return crypto.createHash('sha256').update(code).digest('hex');
}

function compareOtp(code, hash) {
  return hashOtp(code) === hash;
}

module.exports = { generateOtpCode, hashOtp, compareOtp };
