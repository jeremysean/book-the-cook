const express = require("express");
const router = express.Router();
const {
  getServices,
  getServiceById,
  createService,
  getCuisines,
} = require("../controllers/serviceController");
const { protect } = require("../middleware/auth");

// Public routes
router.get("/", getServices);
router.get("/cuisines", getCuisines);
router.get("/:id", getServiceById);

// Signed-in users only. There is no admin role.
router.post("/", protect, createService);

module.exports = router;
