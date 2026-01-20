const express = require("express");
const router = express.Router();
const { register, login, getMe } = require("../controllers/authController");
const {
  validateRegistration,
  validateLogin,
} = require("../middleware/validation");
const { protect } = require("../middleware/auth");

// Public routes
router.post("/register", validateRegistration, register);
router.post("/login", validateLogin, login);

// Protected routes
router.get("/me", protect, getMe);

module.exports = router;
