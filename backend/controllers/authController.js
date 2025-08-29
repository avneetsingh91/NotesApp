const User = require("../models/User");
const { generateOtp, otpExpiresAt, isOtpValid } = require("../utils/otp");
const { signToken } = require("../utils/jwt");
const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false, // true if using port 465
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS, // use Gmail App Password
  },
});


// =======================
// Request OTP (Signup/Login)
// =======================
exports.requestOtp = async (req, res) => {
  try {
    const { email, name } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });

    let user = await User.findOne({ email });

    if (!user) {
      if (!name || name.trim().length < 2) {
        return res.status(400).json({ message: "Full name required for signup" });
      }
      user = new User({ email, name, authProvider: "email" });
    }

    const code = generateOtp();
    user.otp = { code, expiresAt: otpExpiresAt() };
    await user.save();

    await transporter.sendMail({
      from: "no-reply@example.com",
      to: email,
      subject: "Your OTP Code",
      text: `Your OTP code is ${code}. It expires in 5 minutes.`,
    });

    return res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to send OTP" });
  }
};

// =======================
// Verify OTP
// =======================
exports.verifyOtp = async (req, res) => {
  try {
    let { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }

    otp = otp.toString().trim(); // remove extra spaces and ensure string
    const user = await User.findOne({ email });

    if (!user || !user.otp) {
      console.log("No OTP found for user:", email);
      return res.status(400).json({ message: "No OTP found. Request a new one." });
    }

    console.log("Stored OTP:", user.otp.code, "Expires at:", new Date(user.otp.expiresAt));
    console.log("Received OTP:", otp);

    if (!isOtpValid(user.otp, otp)) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.otp = undefined; // clear OTP
    await user.save();

    const token = signToken({ id: user._id, email: user.email });
    return res.json({ token, user });
  } catch (err) {
    console.error("verifyOtp error:", err);
    return res.status(500).json({ message: "OTP verification failed" });
  }
};

