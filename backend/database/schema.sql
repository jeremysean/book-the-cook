-- Create Database
CREATE DATABASE IF NOT EXISTS restaurant_booking;
USE restaurant_booking;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Services/Restaurants Table
CREATE TABLE IF NOT EXISTS services (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    short_name VARCHAR(255) NOT NULL,
    description TEXT,
    cuisine VARCHAR(100),
    image VARCHAR(500),
    duration VARCHAR(50),
    base_price INT,
    display_price VARCHAR(100),
    rating DECIMAL(2,1) DEFAULT 0,
    total_reviews INT DEFAULT 0,
    address TEXT,
    operating_hours VARCHAR(100),
    features JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    service_id INT NOT NULL,
    booking_date DATE NOT NULL,
    booking_time VARCHAR(20) NOT NULL,
    party_size INT NOT NULL,
    zone VARCHAR(100),
    seat_number VARCHAR(50),
    menu_orders JSON,
    notes TEXT,
    status ENUM('upcoming', 'completed', 'cancelled') DEFAULT 'upcoming',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

-- Testimonials Table (for service reviews)
CREATE TABLE IF NOT EXISTS testimonials (
    id INT PRIMARY KEY AUTO_INCREMENT,
    service_id INT NOT NULL,
    customer_name VARCHAR(255),
    rating INT NOT NULL,
    comment TEXT,
    review_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

-- Insert Sample Services
INSERT INTO services (name, short_name, description, cuisine, image, duration, base_price, display_price, rating, total_reviews, address, operating_hours, features) VALUES
('Akira Back Jakarta - Table Reservation', 'Akira Back Jakarta', 'Experience exceptional Japanese Fusion dining at Akira Back Jakarta. Our restaurant offers a perfect blend of ambiance, culinary excellence, and impeccable service. Whether you''re celebrating a special occasion or enjoying a casual meal, we ensure every visit is memorable.', 'Japanese Fusion', 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800', '2 hours', 500000, 'Rp 500.000', 4.8, 324, 'SCBD, South Jakarta', '11:00 - 23:00', '["Air Conditioned", "Free WiFi", "Parking Available", "Wheelchair Accessible", "Outdoor Seating"]'),
('Union Brasserie - Table Reservation', 'Union Brasserie', 'Experience exceptional French dining at Union Brasserie. Our restaurant offers a perfect blend of ambiance, culinary excellence, and impeccable service. Whether you''re celebrating a special occasion or enjoying a casual meal, we ensure every visit is memorable.', 'French', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800', '2 hours', 300000, 'Rp 300.000', 4.7, 267, 'Plaza Indonesia, Central Jakarta', '10:00 - 22:00', '["Air Conditioned", "Free WiFi", "Parking Available", "Live Music"]'),
('Nara Thai Cuisine - Table Reservation', 'Nara Thai Cuisine', 'Experience exceptional Thai dining at Nara Thai Cuisine. Our restaurant offers a perfect blend of ambiance, culinary excellence, and impeccable service. Whether you''re celebrating a special occasion or enjoying a casual meal, we ensure every visit is memorable.', 'Thai', 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800', '2 hours', 200000, 'Rp 200.000', 4.6, 189, 'PIK Avenue, North Jakarta', '11:00 - 22:00', '["Air Conditioned", "Free WiFi", "Parking Available", "Outdoor Seating"]'),
('Plataran Menteng - Table Reservation', 'Plataran Menteng', 'Experience exceptional Indonesian Fine Dining at Plataran Menteng. Our restaurant offers a perfect blend of ambiance, culinary excellence, and impeccable service. Whether you''re celebrating a special occasion or enjoying a casual meal, we ensure every visit is memorable.', 'Indonesian Fine Dining', 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800', '2 hours', 400000, 'Rp 400.000', 4.9, 412, 'Menteng, Central Jakarta', '12:00 - 23:00', '["Air Conditioned", "Free WiFi", "Parking Available", "Wheelchair Accessible", "Live Music"]'),
('Cork & Screw - Table Reservation', 'Cork & Screw', 'Experience exceptional Wine Bar & Grill dining at Cork & Screw. Our restaurant offers a perfect blend of ambiance, culinary excellence, and impeccable service. Whether you''re celebrating a special occasion or enjoying a casual meal, we ensure every visit is memorable.', 'Wine Bar & Grill', 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800', '2 hours', 250000, 'Rp 250.000', 4.5, 156, 'Senopati, South Jakarta', '17:00 - 01:00', '["Air Conditioned", "Free WiFi", "Parking Available"]'),
('The Garden - Table Reservation', 'The Garden', 'Experience exceptional International dining at The Garden. Our restaurant offers a perfect blend of ambiance, culinary excellence, and impeccable service. Whether you''re celebrating a special occasion or enjoying a casual meal, we ensure every visit is memorable.', 'International', 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800', '2 hours', 150000, 'Rp 150.000', 4.4, 203, 'Kemang, South Jakarta', '09:00 - 22:00', '["Air Conditioned", "Free WiFi", "Outdoor Seating", "Wheelchair Accessible"]');

-- Insert Sample Testimonials
INSERT INTO testimonials (service_id, customer_name, rating, comment, review_date) VALUES
(1, 'Sarah Johnson', 5, 'Absolutely wonderful experience! The ambiance is perfect and the food is exceptional.', '2024-10-15'),
(1, 'Michael Chen', 5, 'Best dining experience in Jakarta. Highly recommended for special occasions.', '2024-10-20'),
(1, 'Amanda Williams', 4, 'Great food and service. The reservation system made it very convenient.', '2024-10-25'),
(2, 'David Brown', 5, 'Fantastic French cuisine! The wine selection is impressive.', '2024-10-18'),
(2, 'Lisa Anderson', 4, 'Lovely atmosphere and attentive staff.', '2024-10-22'),
(3, 'James Wilson', 5, 'Authentic Thai flavors! Highly recommend the Tom Yum.', '2024-10-16'),
(3, 'Maria Garcia', 5, 'Best Thai restaurant in Jakarta. Always consistent quality.', '2024-10-24'),
(4, 'Robert Taylor', 5, 'Outstanding Indonesian cuisine in an elegant setting.', '2024-10-19'),
(4, 'Jennifer Lee', 5, 'Perfect for business dinners. The rijsttafel is amazing!', '2024-10-26'),
(5, 'Christopher Martin', 4, 'Great wine bar with excellent steaks.', '2024-10-17'),
(6, 'Patricia White', 4, 'Nice garden atmosphere, perfect for weekend brunch.', '2024-10-21');