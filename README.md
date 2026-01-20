<div align="center">

<img src="./assets/icon.png" alt="BookTheCook Logo" width="200" height="200">

# BookTheCook

### Restaurant Booking Made Simple

*A full-stack React Native mobile application with ExpressJS backend for restaurant table reservations*

[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-54.0.0-black.svg)](https://expo.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-16.x-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.21.2-lightgrey.svg)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-blue.svg)](https://www.mysql.com/)
[![License](https://img.shields.io/badge/License-Academic-green.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android-lightgrey.svg)](https://reactnative.dev/)

[Features](#key-features) • [Installation](#installation--setup) • [Architecture](#architecture) • [API Documentation](#api-documentation) • [Screenshots](#screenshots)

---

</div>

## Project Overview

BookTheCook is a **full-stack restaurant booking system** that demonstrates advanced React Native development skills with complete backend integration. The application evolved from a frontend-only prototype (UTS) to a production-ready full-stack solution (UAS) with ExpressJS backend, MySQL database, JWT authentication, and RESTful API architecture.

**UAS Upgrade Highlights:**
- ✅ Complete backend infrastructure with ExpressJS
- ✅ MySQL database with proper relationships
- ✅ Secure JWT authentication
- ✅ Password hashing with bcrypt
- ✅ RESTful API design
- ✅ Input validation middleware
- ✅ Global error handling
- ✅ Production-ready architecture

## Key Features

### 1. User Authentication & Security
- **Secure Registration System**
  - Password hashing with bcrypt (10 salt rounds)
  - Email format validation
  - Password strength requirements (min 6 characters)
  - Duplicate email prevention
  
- **JWT-Based Authentication**
  - Token generation on login
  - 30-day token expiration
  - Protected route middleware
  - Automatic token storage in AsyncStorage
  - Session persistence across app restarts

- **User Profile Management**
  - Get current user information
  - Profile display in app
  - Secure logout functionality

### 2. Restaurant Discovery
- **Browse Restaurants**
  - Real-time data from MySQL database
  - 6 premium restaurants pre-loaded
  - Search by name or cuisine
  - Pull-to-refresh for latest data
  - High-quality restaurant images

- **Advanced Search & Filtering**
  - Search by restaurant name
  - Filter by cuisine type
  - Real-time search results
  - Clear search functionality

### 3. Detailed Restaurant Views
- **Comprehensive Information**
  - Restaurant name and cuisine
  - Rating and total reviews
  - Operating hours and duration
  - Price range display
  - Full address with location card
  - Features and amenities (parsed from JSON)
  - Customer testimonials from database
  
- **Safe Data Handling**
  - Null/undefined checks for all fields
  - Default values for missing data
  - Image placeholders for broken links
  - Graceful error handling

### 4. Advanced Booking System

#### Multi-Step Booking Flow
- **Step 1: Basic Information**
  - Date selection (YYYY-MM-DD format)
  - Time selection (HH:MM format)
  - Party size (1-20 people)
  - Date validation (no past dates)
  
- **Step 2: Seating Preferences**
  - Indoor/Outdoor zone selection
  - Optional seat number input
  - Zone preference storage

- **Step 3: Additional Details**
  - Optional menu pre-orders
  - Special notes and dietary requirements
  - Custom requests input

- **Backend Integration**
  - Real-time booking creation via API
  - Automatic status assignment (upcoming)
  - Foreign key relationships (user_id, service_id)
  - JSON storage for menu orders

### 5. Booking Management
- **My Bookings Dashboard**
  - View all bookings from database
  - Real-time sync with backend
  - Filter by status (upcoming/completed/cancelled)
  - Status count badges
  - Pull-to-refresh capability

- **Booking Operations**
  - View detailed booking information
  - Cancel upcoming bookings (soft delete)
  - Delete completed/cancelled bookings (hard delete)
  - Confirmation dialogs for destructive actions
  - Automatic UI updates after operations

- **Status Tracking**
  - Color-coded status badges
  - Status icons (upcoming/completed/cancelled)
  - Progress indicators
  - Date and time display
  - Party size information

### 6. Professional UI/UX
- **Visual Components**
  - Ionicons vector graphics
  - Smooth animations and transitions
  - Custom modal implementations
  - Loading states with spinners
  - Empty state designs
  - Error message displays

- **Responsive Design**
  - Adaptive layouts for all screen sizes
  - Proper spacing and padding (16px standard)
  - Safe area handling
  - Platform-specific adjustments
  - BackHandler for Android navigation

## Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    React Native Frontend                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Screens     │  │  Components  │  │   Context    │      │
│  │              │  │              │  │   (State)    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                            │                                 │
│                   ┌────────▼────────┐                        │
│                   │   API Service   │                        │
│                   │  (fetch calls)  │                        │
│                   └────────┬────────┘                        │
└────────────────────────────┼──────────────────────────────────┘
                             │
                    HTTP/HTTPS (REST API)
                             │
┌────────────────────────────▼──────────────────────────────────┐
│                    ExpressJS Backend                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   Routes     │  │ Controllers  │  │  Middleware  │       │
│  │ (Endpoints)  │  │   (Logic)    │  │ (Auth/Valid) │       │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘       │
│         └──────────────────┴──────────────────┘               │
│                            │                                  │
│                   ┌────────▼────────┐                         │
│                   │  Database Layer │                         │
│                   │  (mysql2 pool)  │                         │
│                   └────────┬────────┘                         │
└────────────────────────────┼───────────────────────────────────┘
                             │
                    MySQL Connection Pool
                             │
┌────────────────────────────▼───────────────────────────────────┐
│                      MySQL Database                            │
│  ┌──────────┐  ┌───────────┐  ┌──────────┐  ┌──────────────┐ │
│  │  users   │  │ services  │  │ bookings │  │testimonials  │ │
│  │  table   │  │   table   │  │   table  │  │    table     │ │
│  └────┬─────┘  └─────┬─────┘  └────┬─────┘  └──────┬───────┘ │
│       │              │              │                │         │
│       └──────────────┴──────────────┴────────────────┘         │
│              Foreign Key Relationships                         │
└────────────────────────────────────────────────────────────────┘
```

### Technology Stack

**Frontend**
- React Native 0.81.5
- Expo SDK 54
- React 19.1.0
- React Navigation 6.x
- AsyncStorage for token persistence
- Native fetch API for HTTP requests

**Backend**
- Node.js 16.x
- Express 4.21.2
- MySQL2 (promise-based)
- bcryptjs 2.4.3 (password hashing)
- jsonwebtoken 9.0.2 (JWT auth)
- cors 2.8.5
- dotenv 16.4.7
- body-parser 1.20.3

**Database**
- MySQL 8.0
- XAMPP (recommended for Windows)
- phpMyAdmin (database management)

**Development Tools**
- nodemon 3.1.9 (auto-restart)
- Thunder Client / Postman (API testing)
- VS Code (recommended IDE)

### Project Structure

```
BookTheCook/
├── backend/                        # Backend server (NEW)
│   ├── config/
│   │   └── database.js            # MySQL connection pool
│   ├── controllers/
│   │   ├── authController.js      # Authentication logic
│   │   ├── bookingController.js   # Booking operations
│   │   └── serviceController.js   # Restaurant queries
│   ├── middleware/
│   │   ├── auth.js                # JWT verification
│   │   ├── errorHandler.js        # Error handling
│   │   └── validation.js          # Input validation
│   ├── routes/
│   │   ├── auth.js                # Auth endpoints
│   │   ├── bookings.js            # Booking endpoints
│   │   └── services.js            # Service endpoints
│   ├── database/
│   │   └── schema.sql             # Database schema + data
│   ├── .env                       # Environment variables
│   ├── server.js                  # Express app entry
│   ├── package.json               # Backend dependencies
│   └── README.md                  # Backend documentation
│
├── src/                           # Frontend application
│   ├── components/
│   │   ├── BookingCard.js        # Booking display card
│   │   ├── ConfirmationModal.js  # Success confirmations
│   │   ├── MultiStepBookingModal.js # Booking wizard
│   │   └── ServiceCard.js        # Restaurant card
│   ├── context/
│   │   └── AppContext.js         # Global state + API calls
│   ├── navigation/
│   │   └── AppNavigator.js       # Navigation setup
│   ├── screens/
│   │   ├── AuthScreen.js         # Login/Register
│   │   ├── MyBookingsScreen.js   # Booking list
│   │   ├── ServiceDetailScreen.js # Restaurant detail
│   │   └── ServiceListScreen.js  # Restaurant list
│   └── services/
│       └── api.js                # HTTP client (NEW)
│
├── App.js                         # App entry point
├── app.json                       # Expo configuration
└── package.json                   # Frontend dependencies
```

### Database Schema

**Users Table**
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,    -- bcrypt hashed
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Services Table**
```sql
CREATE TABLE services (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  short_name VARCHAR(100),
  description TEXT,
  cuisine VARCHAR(100),
  image TEXT,
  duration VARCHAR(50),
  prices TEXT,                       -- JSON string
  display_price VARCHAR(50),
  rating DECIMAL(2,1) DEFAULT 0,
  total_reviews INT DEFAULT 0,
  address TEXT,
  operating_hours VARCHAR(100),
  features JSON,                     -- JSON array
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Bookings Table**
```sql
CREATE TABLE bookings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  service_id INT NOT NULL,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  party_size INT NOT NULL,
  zone VARCHAR(50),
  seat_number VARCHAR(20),
  menu_orders JSON,                  -- JSON array
  notes TEXT,
  status ENUM('upcoming', 'completed', 'cancelled') DEFAULT 'upcoming',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
  INDEX idx_user_bookings (user_id, status),
  INDEX idx_service_bookings (service_id, booking_date)
);
```

**Testimonials Table**
```sql
CREATE TABLE testimonials (
  id INT PRIMARY KEY AUTO_INCREMENT,
  service_id INT NOT NULL,
  customer_name VARCHAR(100) NOT NULL,
  rating INT NOT NULL,
  comment TEXT,
  review_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);
```

## API Documentation

### Base URL
```
Development: http://localhost:5000/api
Production: https://your-domain.com/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

Request Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response (201):
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "User registered successfully"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

Request Body:
{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Login successful"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2025-01-20T10:30:00.000Z"
  }
}
```

### Service Endpoints

#### Get All Services
```http
GET /api/services?search=sushi&cuisine=Japanese
Authorization: Bearer <token> (optional)

Query Parameters:
- search: string (restaurant name)
- cuisine: string (cuisine type)

Response (200):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Saung Bambu Nusantara",
      "short_name": "Saung Bambu",
      "cuisine": "Indonesian",
      "rating": 4.8,
      "total_reviews": 24,
      "display_price": "Rp 150,000 - 350,000",
      "duration": "2 hours",
      "features": ["WiFi", "Parking", "Live Music"],
      ...
    }
  ],
  "count": 6
}
```

#### Get Service by ID
```http
GET /api/services/:id
Authorization: Bearer <token> (optional)

Response (200):
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Saung Bambu Nusantara",
    "description": "Experience authentic Indonesian cuisine...",
    "rating": 4.8,
    "testimonials": [
      {
        "id": 1,
        "customer_name": "Sarah Johnson",
        "rating": 5,
        "comment": "Amazing authentic Indonesian food!",
        "review_date": "2024-10-15"
      }
    ],
    ...
  }
}
```

### Booking Endpoints

#### Create Booking
```http
POST /api/bookings
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "serviceId": 1,
  "date": "2025-01-25",
  "time": "19:00",
  "partySize": 4,
  "zone": "indoor",
  "seatNumber": "A12",
  "menuOrders": "2x Nasi Goreng, 1x Sate Ayam",
  "notes": "Window seat preferred"
}

Response (201):
{
  "success": true,
  "data": {
    "id": 15,
    "user_id": 1,
    "service_id": 1,
    "booking_date": "2025-01-25",
    "booking_time": "19:00:00",
    "party_size": 4,
    "status": "upcoming",
    ...
  },
  "message": "Booking created successfully"
}
```

#### Get User Bookings
```http
GET /api/bookings?status=upcoming
Authorization: Bearer <token>

Query Parameters:
- status: string (upcoming|completed|cancelled)

Response (200):
{
  "success": true,
  "data": [
    {
      "id": 15,
      "service_name": "Saung Bambu",
      "booking_date": "2025-01-25",
      "booking_time": "19:00",
      "party_size": 4,
      "status": "upcoming",
      ...
    }
  ],
  "count": 3
}
```

#### Cancel Booking
```http
PUT /api/bookings/:id/cancel
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "message": "Booking cancelled successfully"
}
```

#### Delete Booking
```http
DELETE /api/bookings/:id
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "message": "Booking deleted successfully"
}
```

### Error Responses

```http
400 Bad Request:
{
  "success": false,
  "error": "Validation error message"
}

401 Unauthorized:
{
  "success": false,
  "error": "Invalid token or token expired"
}

404 Not Found:
{
  "success": false,
  "error": "Resource not found"
}

500 Internal Server Error:
{
  "success": false,
  "error": "Server error message"
}
```

## Installation & Setup

### Prerequisites
- Node.js 16.x or higher
- npm or yarn
- MySQL 8.0 or XAMPP
- Expo Go app (for mobile testing)
- Android Studio / Xcode (optional, for emulators)

### Backend Setup

1. **Install MySQL (XAMPP Recommended)**
   ```bash
   # Download XAMPP from apachefriends.org
   # Install and start MySQL service
   ```

2. **Create Database**
   ```bash
   # Open phpMyAdmin: http://localhost/phpmyadmin
   # Create database: restaurant_booking
   # Import: backend/database/schema.sql
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

4. **Configure Environment Variables**
   ```bash
   # Create .env file in backend folder
   cp .env.example .env
   
   # Edit .env:
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=              # Empty for XAMPP default
   DB_NAME=restaurant_booking
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   ```

5. **Start Backend Server**
   ```bash
   npm run dev
   
   # Should see:
   # ✅ Successfully connected to MySQL database
   # 🍽️  Restaurant Booking API Server
   # Status: Running
   # Port: 5000
   ```

6. **Test Backend**
   ```bash
   # Open browser: http://localhost:5000/health
   # Should return: {"success":true,"message":"Server is running"}
   ```

### Frontend Setup

1. **Install Frontend Dependencies**
   ```bash
   # From project root
   npm install
   ```

2. **Configure API URL**
   ```javascript
   // Edit: src/services/api.js (line 5)
   
   // For iOS Simulator:
   const API_URL = 'http://localhost:5000/api';
   
   // For Android Emulator:
   const API_URL = 'http://10.0.2.2:5000/api';
   
   // For Physical Device (find your laptop's IP):
   // Windows: CMD → ipconfig → IPv4 Address
   // Mac: System Preferences → Network → IP Address
   const API_URL = 'http://192.168.1.100:5000/api';
   ```

3. **Start Frontend**
   ```bash
   npm start
   
   # Options:
   # - Press 'a' for Android emulator
   # - Press 'i' for iOS simulator
   # - Scan QR code with Expo Go app
   ```

### Complete Setup Verification

```bash
# Terminal 1 - Backend
cd backend
npm run dev
# ✅ Status: Running, Port: 5000

# Terminal 2 - Frontend  
npm start
# ✅ Metro bundler running
# ✅ QR code displayed

# Mobile Device
# ✅ Scan QR with Expo Go
# ✅ App loads successfully
# ✅ Can register new user
# ✅ Can login
# ✅ Can view restaurants
# ✅ Can create booking
```

## Development Guide

### Running the App

**Start Backend (Terminal 1)**
```bash
cd backend
npm run dev
```

**Start Frontend (Terminal 2)**
```bash
npm start
```

**Test on Device/Emulator**
```bash
# Android Emulator
npm run android

# iOS Simulator (Mac only)
npm run ios

# Physical Device
# Scan QR code with Expo Go app
```

### Making Code Changes

**Backend Changes:**
- Edit files in `backend/` folder
- Server auto-restarts (nodemon)
- Test with Thunder Client/Postman

**Frontend Changes:**
- Edit files in `src/` folder
- Expo hot-reloads automatically
- Shake device for dev menu

### Database Changes

```sql
-- Connect to MySQL
mysql -u root -p

-- Use database
USE restaurant_booking;

-- View tables
SHOW TABLES;

-- Query data
SELECT * FROM users;
SELECT * FROM bookings WHERE user_id = 1;

-- Add sample data
INSERT INTO services (name, cuisine, rating) VALUES ('New Restaurant', 'Italian', 4.5);
```

### API Testing

**Using Thunder Client (VS Code Extension)**
```
1. Install Thunder Client extension
2. Create new request
3. Set method (GET/POST/PUT/DELETE)
4. Set URL: http://localhost:5000/api/...
5. Add headers: Authorization: Bearer <token>
6. Add body (for POST/PUT)
7. Send request
8. View response
```

## Troubleshooting

### Backend Issues

**Error: Cannot connect to MySQL**
```bash
# Check MySQL is running
# XAMPP: Start MySQL in control panel
# Standalone: sudo service mysql start

# Check credentials in .env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
```

**Error: ER_BAD_DB_ERROR**
```bash
# Database doesn't exist
# Create database: CREATE DATABASE restaurant_booking;
# Import schema: Import schema.sql in phpMyAdmin
```

**Error: Port 5000 already in use**
```bash
# Change port in .env
PORT=5001

# Or kill process on port 5000
# Windows: netstat -ano | findstr :5000
#          taskkill /PID <PID> /F
# Mac/Linux: lsof -i :5000
#            kill -9 <PID>
```

### Frontend Issues

**Error: Network request failed**
```bash
# Check backend is running
# Check API_URL in api.js matches your setup
# For physical device: Use laptop's IP address
# Check firewall: Allow Node.js through firewall
```

**Error: Cannot read property 'map' of undefined**
```bash
# Use fixed components provided:
# - ServiceDetailScreen_FIXED_v2.js
# - ServiceCard_FIXED.js
# - BookingCard_FIXED.js
# - MyBookingsScreen_FIXED.js
```

**Error: BackHandler.removeEventListener is not a function**
```bash
# Use fixed components:
# - MultiStepBookingModal_FIXED.js
# - ConfirmationModal_FIXED.js
```

**Error: rating.toFixed is not a function**
```bash
# Use ServiceDetailScreen_FIXED_v2.js
# Includes getNumericValue() helper for safe number conversion
```

### Common Fixes

**Clear All Caches**
```bash
# Frontend
npx expo start -c
rm -rf node_modules
rm -rf .expo
npm install

# Backend
cd backend
rm -rf node_modules
npm install
```

**Reset Database**
```bash
# phpMyAdmin
# Drop database: restaurant_booking
# Create database: restaurant_booking
# Import: schema.sql
```

**Check Firewall (Windows)**
```bash
# Allow Node.js
# Windows Defender Firewall → Allow an app
# Find Node.js → Check Private and Public
```

## Security Best Practices

### Implemented Security Features

✅ **Password Security**
- bcrypt hashing with 10 salt rounds
- Passwords never stored in plain text
- Password strength validation

✅ **Authentication**
- JWT tokens with 30-day expiration
- Token stored securely in AsyncStorage
- Protected API routes require valid token

✅ **Input Validation**
- Email format validation
- Required field checks
- SQL injection prevention (prepared statements)
- XSS protection (input sanitization)

✅ **Error Handling**
- No sensitive data in error messages
- Generic error responses to clients
- Detailed logging server-side only

✅ **Database Security**
- Foreign key constraints
- Cascade delete protection
- Indexed queries for performance

### Production Recommendations

🔒 **Environment Variables**
```bash
# Never commit .env to git
# Use strong, random JWT_SECRET
# Use environment-specific configs
```

🔒 **HTTPS**
```bash
# Use HTTPS in production
# Redirect HTTP to HTTPS
# Use SSL/TLS certificates
```

🔒 **Rate Limiting**
```javascript
// Implement rate limiting
npm install express-rate-limit
// Prevent brute force attacks
```

🔒 **CORS Configuration**
```javascript
// Restrict CORS to specific origins
app.use(cors({
  origin: 'https://your-app-domain.com'
}));
```

## Testing

### Manual Testing Checklist

**Authentication Flow**
- [ ] Register new user with valid data
- [ ] Register fails with invalid email
- [ ] Register fails with short password
- [ ] Register fails with duplicate email
- [ ] Login with correct credentials
- [ ] Login fails with wrong password
- [ ] Token persists after app restart
- [ ] Logout clears token

**Restaurant Discovery**
- [ ] Load restaurant list from database
- [ ] Search restaurants by name
- [ ] Filter by cuisine type
- [ ] Pull-to-refresh updates data
- [ ] Click restaurant opens detail page
- [ ] Detail page shows all information
- [ ] Testimonials display correctly
- [ ] Features display correctly

**Booking Flow**
- [ ] Open booking modal
- [ ] Fill step 1 (date/time/party size)
- [ ] Validation prevents past dates
- [ ] Fill step 2 (zone/seat)
- [ ] Fill step 3 (menu/notes)
- [ ] Submit creates booking in database
- [ ] Confirmation modal appears
- [ ] Booking appears in My Bookings

**Booking Management**
- [ ] View all bookings
- [ ] Filter by upcoming status
- [ ] Filter by completed status
- [ ] Filter by cancelled status
- [ ] Cancel upcoming booking
- [ ] Delete completed booking
- [ ] Refresh updates from database

### API Testing

**Using Thunder Client**
```http
# Test sequence:
1. POST /api/auth/register → Get token
2. POST /api/auth/login → Verify token
3. GET /api/auth/me → Check user data
4. GET /api/services → List restaurants
5. GET /api/services/1 → Get details
6. POST /api/bookings → Create booking
7. GET /api/bookings → List bookings
8. PUT /api/bookings/1/cancel → Cancel
9. DELETE /api/bookings/1 → Delete
```

### Test User Credentials

**Create via app or API:**
```json
{
  "name": "Test User",
  "email": "test@test.com",
  "password": "test123"
}
```

## Building for Production

### Backend Deployment

**Prepare for Production**
```bash
# Update .env for production
NODE_ENV=production
DB_HOST=your-production-db-host
JWT_SECRET=super-long-random-production-secret

# Install production dependencies only
npm install --production

# Use PM2 for process management
npm install -g pm2
pm2 start server.js --name restaurant-api
pm2 save
pm2 startup
```

**Deploy to Cloud**
```bash
# Heroku
heroku create your-app-name
git push heroku main

# DigitalOcean / AWS / Google Cloud
# Follow platform-specific deployment guides
```

### Frontend Build

**Build Android APK**
```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Configure
eas build:configure

# Build
eas build --platform android --profile preview
```

**Build iOS App**
```bash
# Requires Mac + Apple Developer account
eas build --platform ios --profile production
```

## Academic Requirements

### BINUS University Course: COMP6923051
**Term:** Odd Semester 2025/2026  
**Assignment:** Final Project (UAS)  
**Submission Date:** January 2026

### Learning Outcomes Demonstrated

**LO1:** Full-stack mobile application development
- React Native frontend with Expo
- ExpressJS REST API backend
- MySQL relational database
- Complete CRUD operations

**LO2:** Advanced backend integration
- JWT authentication implementation
- Password hashing with bcrypt
- Input validation middleware
- Error handling middleware
- RESTful API design

**LO3:** Database design and management
- Normalized schema design
- Foreign key relationships
- Index optimization
- Data integrity constraints

**LO4:** Production-ready architecture
- Separation of concerns
- Middleware pattern
- MVC architecture
- Environment configuration
- Security best practices

### UAS Requirements Fulfilled

**Backend (NEW):**
- ✅ ExpressJS server with REST API
- ✅ MySQL database with 3+ tables
- ✅ Table relationships with foreign keys
- ✅ Password hashing (bcrypt, 10 rounds)
- ✅ JWT authentication (30-day expiration)
- ✅ Input validation middleware
- ✅ Error handling middleware
- ✅ Services API (list, detail)
- ✅ Bookings API (CRUD operations)

**Frontend:**
- ✅ Authentication (register & login)
- ✅ Service list with search
- ✅ Service detail page
- ✅ Booking form in modal
- ✅ My Bookings page with filters
- ✅ AsyncStorage for session
- ✅ Input validation
- ✅ Professional UI/UX

**Integration:**
- ✅ Complete API integration
- ✅ Real-time data sync
- ✅ Error handling
- ✅ Loading states
- ✅ Token management

## Project Evolution

### UTS (Mid-Term) - Frontend Only
- React Native with dummy data
- AsyncStorage for local storage
- Visual table selection
- Multi-step booking wizard
- Static restaurant list

### UAS (Final) - Full-Stack
- ExpressJS backend added
- MySQL database integration
- JWT authentication system
- RESTful API architecture
- Password hashing
- Real-time data sync
- Production-ready code

## Credits & Acknowledgments

### Developer
**Student Name:** Jeremy Sean Sitranata  
**Student ID:** 2702362763  
**University:** BINUS University  
**Program:** Computer Science  
**Course:** COMP6923051 - Hybrid Application Development  
**Campus:** Semarang  
**Instructor:** Dimas Elang Setyoko S.Kom., M.Cs.

### Technologies Used
- **Frontend:** React Native, Expo, React Navigation
- **Backend:** Node.js, Express, MySQL
- **Authentication:** JWT, bcrypt
- **Database:** MySQL 8.0
- **Development:** nodemon, Thunder Client
- **UI:** Ionicons, Custom Components

### Learning Resources
- React Native Documentation
- Express.js Documentation
- MySQL Documentation
- JWT.io
- Stack Overflow Community

## License

This project is created for academic purposes as part of the COMP6923051 course at BINUS University. All rights reserved.

**Academic Use Only** - Not for commercial distribution.

## Contact

For questions or feedback regarding this project:
- **Email:** jeremy.sitranata@binus.ac.id
- **GitHub:** github.com/jeremysean
- **LinkedIn:** linkedin.com/in/jeremyseans

## Changelog

### Version 2.0.0 (UAS - January 2026)
- ✅ Added complete backend infrastructure
- ✅ Implemented MySQL database
- ✅ Added JWT authentication
- ✅ Implemented password hashing
- ✅ Created RESTful API
- ✅ Added input validation
- ✅ Implemented error handling
- ✅ Integrated frontend with backend
- ✅ Fixed all critical bugs

### Version 1.0.0 (UTS - November 2025)
- ✅ Initial React Native app
- ✅ Multi-step booking wizard
- ✅ Visual table selection
- ✅ Dummy data implementation
- ✅ AsyncStorage integration

---

**BookTheCook** - Full-Stack Restaurant Reservations  
*Developed with ❤️ for BINUS University*

**Last Updated:** January 2026  
**Version:** 2.0.0 (Full-Stack)