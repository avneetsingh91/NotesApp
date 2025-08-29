const express = require("express");
const passport = require("passport");
const { requestOtp, verifyOtp } = require("../controllers/authController");
const { signToken } = require("../utils/jwt");

const router = express.Router();

// --- Email OTP routes ---
router.post("/request-otp", requestOtp);
router.post("/verify-otp", verifyOtp);

// --- Google OAuth routes ---
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/login" }),
  (req, res) => {
    const user = req.user;
    const token = signToken({ id: user._id, email: user.email });
    res.redirect(`${process.env.FRONTEND_URL}/welcome?token=${token}`);
  }
);

module.exports = router;
