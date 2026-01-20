const mysql = require("mysql2");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "restaurant_booking",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Convert to promise-based API
const promisePool = pool.promise();

// Test connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error("Error connecting to MySQL database:", err);
    return;
  }
  console.log("✅ Successfully connected to MySQL database");
  connection.release();
});

module.exports = promisePool;
