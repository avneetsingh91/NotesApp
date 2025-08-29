const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    authProvider: { type: String, enum: ["email", "google"], required: true },
    otp: { code: String, expiresAt: Date }, // OTP for email login
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
