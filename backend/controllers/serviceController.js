const db = require("../config/database");
const parseJson = require("../config/parseJson");

// @desc    Get all services
// @route   GET /api/services
// @access  Public
const getServices = async (req, res, next) => {
  try {
    const { search, cuisine } = req.query;

    let query = "SELECT * FROM services WHERE 1=1";
    const params = [];

    // Add search filter
    if (search) {
      query += " AND (short_name LIKE ? OR cuisine LIKE ?)";
      params.push(`%${search}%`, `%${search}%`);
    }

    // Add cuisine filter
    if (cuisine) {
      query += " AND cuisine = ?";
      params.push(cuisine);
    }

    query += " ORDER BY rating DESC";

    const [services] = await db.query(query, params);

    // Parse JSON fields
    const parsedServices = services.map((service) => ({
      ...service,
      features: parseJson(service.features),
    }));

    res.json({
      success: true,
      count: parsedServices.length,
      data: parsedServices,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single service by ID
// @route   GET /api/services/:id
// @access  Public
const getServiceById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Get service details
    const [services] = await db.query("SELECT * FROM services WHERE id = ?", [
      id,
    ]);

    if (services.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Service not found",
      });
    }

    // Get testimonials for this service
    const [testimonials] = await db.query(
      "SELECT id, customer_name, rating, comment, review_date FROM testimonials WHERE service_id = ? ORDER BY review_date DESC",
      [id],
    );

    const service = {
      ...services[0],
      features: parseJson(services[0].features),
      testimonials,
    };

    res.json({
      success: true,
      data: service,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new service (Admin only - optional)
// @route   POST /api/services
// @access  Private/Admin
const createService = async (req, res, next) => {
  try {
    const {
      name,
      short_name,
      description,
      cuisine,
      image,
      duration,
      base_price,
      display_price,
      rating,
      total_reviews,
      address,
      operating_hours,
      features,
    } = req.body;

    const [result] = await db.query(
      `INSERT INTO services 
      (name, short_name, description, cuisine, image, duration, base_price, 
       display_price, rating, total_reviews, address, operating_hours, features) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        short_name,
        description,
        cuisine,
        image,
        duration,
        base_price,
        display_price,
        rating || 0,
        total_reviews || 0,
        address,
        operating_hours,
        JSON.stringify(features || []),
      ],
    );

    // Get created service
    const [newService] = await db.query("SELECT * FROM services WHERE id = ?", [
      result.insertId,
    ]);

    res.status(201).json({
      success: true,
      data: {
        ...newService[0],
        features: parseJson(newService[0].features),
      },
      message: "Service created successfully",
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all cuisines (for filters)
// @route   GET /api/services/cuisines
// @access  Public
const getCuisines = async (req, res, next) => {
  try {
    const [cuisines] = await db.query(
      "SELECT DISTINCT cuisine FROM services ORDER BY cuisine",
    );

    res.json({
      success: true,
      data: cuisines.map((c) => c.cuisine),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getServices,
  getServiceById,
  createService,
  getCuisines,
};
