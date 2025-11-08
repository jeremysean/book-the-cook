# Restaurant Booking Manager

A mobile application built with React Native for managing restaurant reservations across multiple dining establishments. This system enables users to browse available restaurants, view detailed information, and make table reservations with zone selection capabilities.

## Features

### Authentication System
User registration and login functionality with validation and session management using AsyncStorage for persistent authentication state.

### Service Discovery
Browse through a curated list of restaurants with comprehensive information including cuisine type, pricing, ratings, and customer reviews. Search and filter capabilities allow users to find their preferred dining establishments quickly.

### Detailed Service Information
Each restaurant provides extensive details including operating hours, location, available features, customer testimonials, and rating statistics to help users make informed decisions.

### Reservation Management
Interactive booking system with date and time selection, party size configuration, and zone preference options including Indoor, Outdoor, Bar Area, and Window Seats. Users can add special notes for dietary restrictions or special occasions.

### Booking History
Comprehensive view of all reservations with status tracking for Upcoming, Completed, and Cancelled bookings. Visual progress indicators provide clear status representation.

## Technical Architecture

### State Management
Context API implementation for global state handling across authentication, booking management, and user session persistence.

### Navigation
Stack Navigator for hierarchical screen flow and Bottom Tab Navigator for primary application sections, providing intuitive navigation patterns.

### Data Persistence
AsyncStorage integration for maintaining user credentials and session data across application restarts.

### Component Structure
Modular component architecture with reusable ServiceCard, BookingCard, and BookingModal components ensuring maintainable and scalable codebase.

## Technology Stack

**Framework:** React Native with Expo SDK  
**Navigation:** React Navigation v6 with Stack and Bottom Tab navigators  
**Storage:** AsyncStorage for local data persistence  
**UI Components:** React Native Modal for form interactions  
**Date Handling:** React Native DateTimePicker for calendar integration  
**Animation:** React Native Reanimated for smooth transitions

## Project Structure

```
restaurant-booking-app/
├── App.js
├── src/
│   ├── navigation/
│   │   └── AppNavigator.js
│   ├── screens/
│   │   ├── AuthScreen.js
│   │   ├── ServiceListScreen.js
│   │   ├── ServiceDetailScreen.js
│   │   └── MyBookingsScreen.js
│   ├── components/
│   │   ├── ServiceCard.js
│   │   ├── BookingModal.js
│   │   └── BookingCard.js
│   ├── context/
│   │   └── AppContext.js
│   └── data/
│       └── dummyData.js
```

## Application Flow

1. Users authenticate through registration or login
2. Browse available restaurants on the main services screen
3. Select a restaurant to view detailed information
4. Initiate booking through the reservation modal
5. Configure reservation parameters including date, time, party size, and zone
6. Confirm booking to receive reservation details
7. View and manage all bookings in the My Bookings section

## Data Models

### Service Entity
Restaurant information including name, cuisine type, pricing range, operating hours, location, features, and customer testimonials.

### Booking Entity
Reservation details containing service reference, date, time, party size, zone selection, status indicator, special notes, and booking timestamp.

### User Entity
Authentication credentials with name, email, password hash, and account creation timestamp.

## Validation Rules

Email format validation using standard email regex pattern. Password minimum length requirement of 6 characters. Required field validation for all booking parameters. Date selection restricted to future dates only.

## Status Management

Bookings maintain one of three states: Upcoming for confirmed future reservations, Completed for past dining experiences, and Cancelled for voided reservations.

## Design Principles

Clean and intuitive interface with consistent color scheme and typography. Responsive layout adapting to various screen sizes. Smooth animations enhancing user experience. Clear visual hierarchy for information presentation. Accessibility considerations for inclusive user experience.

## Future Enhancements

Backend API integration with RESTful endpoints. Real-time seat availability with WebSocket connections. Payment gateway integration for deposit handling. Push notification system for booking reminders. Interactive seat map with SVG-based floor plans. Multi-language support for international users. Social features including review submission and favorite restaurants.

## License

This project is developed for educational purposes as part of the Hybrid Application Development course at BINUS University.