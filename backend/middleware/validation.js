// Validation middleware for different endpoints

const validateRegistration = (req, res, next) => {
  const { name, email, password } = req.body;

  // Check required fields
  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      error: "Please provide name, email, and password",
    });
  }

  // Validate name
  if (name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      error: "Name must be at least 2 characters long",
    });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: "Please provide a valid email address",
    });
  }

  // Validate password strength
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      error: "Password must be at least 6 characters long",
    });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      error: "Please provide email and password",
    });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: "Please provide a valid email address",
    });
  }

  next();
};

const validateBooking = (req, res, next) => {
  const { serviceId, date, time, partySize } = req.body;

  if (!serviceId || !date || !time || !partySize) {
    return res.status(400).json({
      success: false,
      error: "Please provide all required booking details",
    });
  }

  // Validate party size
  if (partySize < 1 || partySize > 20) {
    return res.status(400).json({
      success: false,
      error: "Party size must be between 1 and 20",
    });
  }

  // Validate date format (YYYY-MM-DD)
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) {
    return res.status(400).json({
      success: false,
      error: "Invalid date format. Use YYYY-MM-DD",
    });
  }

  // Validate date is not in the past
  const bookingDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (bookingDate < today) {
    return res.status(400).json({
      success: false,
      error: "Cannot book for past dates",
    });
  }

  next();
};

const validateBookingUpdate = (req, res, next) => {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({
      success: false,
      error: "Please provide booking status",
    });
  }

  const validStatuses = ["upcoming", "completed", "cancelled"];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      error: "Invalid status. Must be: upcoming, completed, or cancelled",
    });
  }

  next();
};

module.exports = {
  validateRegistration,
  validateLogin,
  validateBooking,
  validateBookingUpdate,
};
