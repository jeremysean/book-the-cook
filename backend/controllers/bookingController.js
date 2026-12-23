const db = require("../config/database");
const parseJson = require("../config/parseJson");

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res, next) => {
  try {
    const {
      serviceId,
      date,
      time,
      partySize,
      zone,
      seatNumber,
      menuOrders,
      notes,
    } = req.body;

    const userId = req.userId;

    // Verify service exists
    const [services] = await db.query(
      "SELECT id, short_name FROM services WHERE id = ?",
      [serviceId],
    );

    if (services.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Service not found",
      });
    }

    // Insert booking
    const [result] = await db.query(
      `INSERT INTO bookings 
      (user_id, service_id, booking_date, booking_time, party_size, zone, 
       seat_number, menu_orders, notes, status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'upcoming')`,
      [
        userId,
        serviceId,
        date,
        time,
        partySize,
        zone || null,
        seatNumber || null,
        JSON.stringify(menuOrders || []),
        notes || null,
      ],
    );

    // Get created booking with service details
    const [newBooking] = await db.query(
      `SELECT b.*, s.short_name as service_name, s.image as service_image 
       FROM bookings b
       JOIN services s ON b.service_id = s.id
       WHERE b.id = ?`,
      [result.insertId],
    );

    const booking = {
      ...newBooking[0],
      menu_orders: parseJson(newBooking[0].menu_orders),
    };

    res.status(201).json({
      success: true,
      data: booking,
      message: "Booking created successfully",
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all bookings for current user
// @route   GET /api/bookings
// @access  Private
const getUserBookings = async (req, res, next) => {
  try {
    const userId = req.userId;
    const { status } = req.query;

    let query = `
      SELECT b.*, s.short_name as service_name, s.image as service_image 
      FROM bookings b
      JOIN services s ON b.service_id = s.id
      WHERE b.user_id = ?
    `;
    const params = [userId];

    // Add status filter if provided
    if (status && ["upcoming", "completed", "cancelled"].includes(status)) {
      query += " AND b.status = ?";
      params.push(status);
    }

    query += " ORDER BY b.booking_date DESC, b.booking_time DESC";

    const [bookings] = await db.query(query, params);

    // Parse JSON fields
    const parsedBookings = bookings.map((booking) => ({
      ...booking,
      menu_orders: parseJson(booking.menu_orders),
    }));

    res.json({
      success: true,
      count: parsedBookings.length,
      data: parsedBookings,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const [bookings] = await db.query(
      `SELECT b.*, s.short_name as service_name, s.image as service_image,
              s.address, s.operating_hours, s.cuisine
       FROM bookings b
       JOIN services s ON b.service_id = s.id
       WHERE b.id = ? AND b.user_id = ?`,
      [id, userId],
    );

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Booking not found",
      });
    }

    const booking = {
      ...bookings[0],
      menu_orders: parseJson(bookings[0].menu_orders),
    };

    res.json({
      success: true,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id
// @access  Private
const updateBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    const userId = req.userId;

    // Verify booking exists and belongs to user
    const [bookings] = await db.query(
      "SELECT id, status FROM bookings WHERE id = ? AND user_id = ?",
      [id, userId],
    );

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Booking not found",
      });
    }

    // Prepare update fields
    let query = "UPDATE bookings SET ";
    const params = [];
    const updates = [];

    if (status) {
      updates.push("status = ?");
      params.push(status);
    }

    if (notes !== undefined) {
      updates.push("notes = ?");
      params.push(notes);
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        error: "No fields to update",
      });
    }

    query += updates.join(", ");
    query += " WHERE id = ? AND user_id = ?";
    params.push(id, userId);

    await db.query(query, params);

    // Get updated booking
    const [updatedBooking] = await db.query(
      `SELECT b.*, s.short_name as service_name, s.image as service_image 
       FROM bookings b
       JOIN services s ON b.service_id = s.id
       WHERE b.id = ?`,
      [id],
    );

    res.json({
      success: true,
      data: {
        ...updatedBooking[0],
        menu_orders: parseJson(updatedBooking[0].menu_orders),
      },
      message: "Booking updated successfully",
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete booking
// @route   DELETE /api/bookings/:id
// @access  Private
const deleteBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    // Verify booking exists and belongs to user
    const [bookings] = await db.query(
      "SELECT id FROM bookings WHERE id = ? AND user_id = ?",
      [id, userId],
    );

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Booking not found",
      });
    }

    // Delete booking
    await db.query("DELETE FROM bookings WHERE id = ?", [id]);

    res.json({
      success: true,
      message: "Booking deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel booking (soft delete - sets status to cancelled)
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    // Verify booking exists and belongs to user
    const [bookings] = await db.query(
      "SELECT id, status FROM bookings WHERE id = ? AND user_id = ?",
      [id, userId],
    );

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Booking not found",
      });
    }

    if (bookings[0].status === "cancelled") {
      return res.status(400).json({
        success: false,
        error: "Booking is already cancelled",
      });
    }

    // Update status to cancelled
    await db.query("UPDATE bookings SET status = ? WHERE id = ?", [
      "cancelled",
      id,
    ]);

    // Get updated booking
    const [updatedBooking] = await db.query(
      `SELECT b.*, s.short_name as service_name, s.image as service_image 
       FROM bookings b
       JOIN services s ON b.service_id = s.id
       WHERE b.id = ?`,
      [id],
    );

    res.json({
      success: true,
      data: {
        ...updatedBooking[0],
        menu_orders: parseJson(updatedBooking[0].menu_orders),
      },
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getUserBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
  cancelBooking,
};
