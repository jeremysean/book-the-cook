const express = require("express");
const router = express.Router();
const {
  createBooking,
  getUserBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
  cancelBooking,
} = require("../controllers/bookingController");
const {
  validateBooking,
  validateBookingUpdate,
} = require("../middleware/validation");
const { protect } = require("../middleware/auth");

// All booking routes require authentication
router.use(protect);

// Booking CRUD operations
router.post("/", validateBooking, createBooking);
router.get("/", getUserBookings);
router.get("/:id", getBookingById);
router.put("/:id", validateBookingUpdate, updateBooking);
router.delete("/:id", deleteBooking);

// Special route for cancelling bookings
router.put("/:id/cancel", cancelBooking);

module.exports = router;
