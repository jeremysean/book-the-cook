# Restaurant Booking Backend API

Backend server for the Restaurant Booking System - Built with ExpressJS and MySQL for UAS COMP6923051.

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Installation Steps

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup MySQL Database**
   
   Open MySQL command line or MySQL Workbench and run:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
   
   Or manually:
   - Create database: `CREATE DATABASE restaurant_booking;`
   - Import schema: Copy and execute contents of `database/schema.sql`

4. **Configure Environment Variables**
   
   Update `.env` file with your MySQL credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=restaurant_booking
   JWT_SECRET=change-this-to-a-secure-secret
   ```

5. **Start the server**
   
   Development mode (with auto-reload):
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm start
   ```

6. **Verify installation**
   
   Visit: http://localhost:5000/health
   
   You should see:
   ```json
   {
     "success": true,
     "message": "Server is running"
   }
   ```

## 📁 Project Structure

```
backend/
├── config/
│   └── database.js          # MySQL connection configuration
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── bookingController.js # Booking CRUD operations
│   └── serviceController.js # Restaurant/service operations
├── middleware/
│   ├── auth.js              # JWT authentication middleware
│   ├── errorHandler.js      # Global error handling
│   └── validation.js        # Input validation middleware
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── bookings.js          # Booking routes
│   └── services.js          # Service/restaurant routes
├── database/
│   └── schema.sql           # Database schema and sample data
├── .env                     # Environment variables
├── server.js                # Main server file
└── package.json             # Dependencies
```

## 🔌 API Endpoints

### Authentication

#### Register User
```
POST /api/auth/register
Content-Type: application/json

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
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "data": {
    "user": { ... },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Services/Restaurants

#### Get All Services
```
GET /api/services?search=akira&cuisine=Japanese

Response (200):
{
  "success": true,
  "count": 6,
  "data": [
    {
      "id": 1,
      "name": "Akira Back Jakarta",
      "cuisine": "Japanese Fusion",
      "rating": 4.8,
      ...
    }
  ]
}
```

#### Get Service by ID
```
GET /api/services/1

Response (200):
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Akira Back Jakarta",
    "testimonials": [ ... ],
    ...
  }
}
```

### Bookings

#### Create Booking
```
POST /api/bookings
Authorization: Bearer <token>
Content-Type: application/json

{
  "serviceId": 1,
  "date": "2024-12-01",
  "time": "19:00 PM",
  "partySize": 4,
  "zone": "Indoor",
  "seatNumber": "A4",
  "menuOrders": [
    { "id": 1, "name": "Wagyu", "quantity": 2 }
  ],
  "notes": "Anniversary dinner"
}

Response (201):
{
  "success": true,
  "data": {
    "id": 1,
    "service_name": "Akira Back Jakarta",
    "status": "upcoming",
    ...
  }
}
```

#### Get User Bookings
```
GET /api/bookings?status=upcoming
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "count": 2,
  "data": [ ... ]
}
```

#### Get Booking by ID
```
GET /api/bookings/1
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "data": { ... }
}
```

#### Update Booking
```
PUT /api/bookings/1
Authorization: Bearer <token>

{
  "status": "completed",
  "notes": "Updated notes"
}

Response (200):
{
  "success": true,
  "data": { ... }
}
```

#### Cancel Booking
```
PUT /api/bookings/1/cancel
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "message": "Booking cancelled successfully"
}
```

#### Delete Booking
```
DELETE /api/bookings/1
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "message": "Booking deleted successfully"
}
```

## 🗄️ Database Schema

### Users Table
```sql
- id (INT, PK, AUTO_INCREMENT)
- name (VARCHAR)
- email (VARCHAR, UNIQUE)
- password (VARCHAR, HASHED)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Services Table
```sql
- id (INT, PK, AUTO_INCREMENT)
- name (VARCHAR)
- short_name (VARCHAR)
- description (TEXT)
- cuisine (VARCHAR)
- image (VARCHAR)
- duration (VARCHAR)
- base_price (INT)
- display_price (VARCHAR)
- rating (DECIMAL)
- total_reviews (INT)
- address (TEXT)
- operating_hours (VARCHAR)
- features (JSON)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Bookings Table
```sql
- id (INT, PK, AUTO_INCREMENT)
- user_id (INT, FK → users.id)
- service_id (INT, FK → services.id)
- booking_date (DATE)
- booking_time (VARCHAR)
- party_size (INT)
- zone (VARCHAR)
- seat_number (VARCHAR)
- menu_orders (JSON)
- notes (TEXT)
- status (ENUM: 'upcoming', 'completed', 'cancelled')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## 🔒 Security Features

1. **Password Hashing**: Passwords are hashed using bcryptjs with salt rounds
2. **JWT Authentication**: Secure token-based authentication
3. **Input Validation**: All inputs are validated before processing
4. **SQL Injection Prevention**: Using prepared statements with mysql2
5. **CORS Protection**: Configured for specific origins
6. **Error Handling**: Comprehensive error handling middleware

## 🛠️ Middleware

### Authentication Middleware
Protects routes that require user authentication. Validates JWT tokens.

### Validation Middleware
Validates request body data:
- Registration: name, email format, password strength
- Login: email format, required fields
- Booking: date format, party size, required fields

### Error Handler
Global error handling with appropriate HTTP status codes and messages.

## 📝 Testing with Postman/Thunder Client

1. **Register a user** → Save the token
2. **Login** → Verify token is returned
3. **Get services** (no auth required)
4. **Create booking** (requires auth token)
5. **Get user bookings** (requires auth token)

## 🚨 Common Issues & Solutions

### Issue: "Error connecting to MySQL"
**Solution**: 
- Check MySQL is running: `sudo service mysql status`
- Verify credentials in `.env` file
- Ensure database exists: `SHOW DATABASES;`

### Issue: "ER_ACCESS_DENIED_ERROR"
**Solution**:
- Update MySQL root password in `.env`
- Grant privileges: `GRANT ALL ON restaurant_booking.* TO 'root'@'localhost';`

### Issue: "Port 5000 already in use"
**Solution**:
- Change PORT in `.env` to different number (e.g., 5001)
- Or kill process: `lsof -ti:5000 | xargs kill`

### Issue: "Cannot find module 'express'"
**Solution**:
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## 📦 Dependencies

- **express**: Web framework
- **mysql2**: MySQL client with promise support
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **body-parser**: Request body parsing

## 🔄 Development Workflow

1. Make changes to controllers/routes
2. Server auto-reloads with nodemon
3. Test endpoints with Postman/Thunder Client
4. Check MySQL database for data changes

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MySQL2 Documentation](https://github.com/sidorares/node-mysql2)
- [JWT.io](https://jwt.io/)
- [Bcrypt Documentation](https://github.com/kelektiv/node.bcrypt.js)

## 👨‍💻 Author

**Jeremy Sean Sitranata**  
Student ID: 2702362763  
Course: COMP6923051 - Hybrid Application Development  
University: BINUS Semarang

---

**Last Updated**: December 2024