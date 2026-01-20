const express = require("express");
const router = express.Router();
const {
  getServices,
  getServiceById,
  createService,
  getCuisines,
} = require("../controllers/serviceController");

// Public routes
router.get("/", getServices);
router.get("/cuisines", getCuisines);
router.get("/:id", getServiceById);

// Admin routes (optional - for adding new restaurants)
router.post("/", createService);

module.exports = router;
