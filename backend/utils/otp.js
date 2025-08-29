// utils/otp.js

// Generate a 6-digit OTP as a string
function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Returns expiration timestamp (5 minutes from now)
function otpExpiresAt() {
  return Date.now() + 5 * 60 * 1000;
}

// Check if OTP is valid
function isOtpValid(userOtp, enteredOtp) {
  if (!userOtp || !userOtp.code || !userOtp.expiresAt) return false;
  return userOtp.code === enteredOtp && Date.now() < userOtp.expiresAt;
}

module.exports = { generateOtp, otpExpiresAt, isOtpValid };
