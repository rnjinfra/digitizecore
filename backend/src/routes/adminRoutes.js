const express = require("express");
const { rateLimit } = require("express-rate-limit");

const router = express.Router();

const { adminLogin } = require("../controllers/adminController");

// Admin login rate limiter
const adminLoginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again after 15 minutes.",
  },
});

// Admin login
router.post("/login", adminLoginLimiter, adminLogin);

module.exports = router;