// server.js
require("dotenv").config(); // ✅ Load env first

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const passport = require("passport");

require("./config/passport"); // Configure Google strategy

const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(passport.initialize()); // ✅ Only this (no sessions, stateless API)

// Routes


app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

const PORT = process.env.PORT || 5000;

// Connect DB and Start Server
mongoose.connect(process.env.MONGO_URI)

  .then(() => {
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  })
  .catch((err) => console.error("❌ DB Connection Error:", err));
