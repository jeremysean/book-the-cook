<div align="center">

<img src="./assets/icon.png" alt="BookTheCook Logo" width="200" height="200">

# BookTheCook

### Restaurant Booking Made Simple

*A comprehensive React Native mobile application for restaurant table reservations*

[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-54.0.0-black.svg)](https://expo.dev/)
[![License](https://img.shields.io/badge/License-Academic-green.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android-lightgrey.svg)](https://reactnative.dev/)

[Features](#key-features) • [Installation](#installation--setup) • [Usage](#usage-guide) • [Screenshots](#screenshots) • [Tech Stack](#technology-stack)

---

</div>


A comprehensive React Native mobile application for restaurant table reservations, developed as part of the COMP6923051 Hybrid Application Development course at BINUS University.

## Project Overview

BookTheCook is a full-featured restaurant booking system that demonstrates advanced React Native development skills including navigation, state management, multi-step forms, visual table selection, and real-time booking management. The application simulates real-world booking systems used by platforms like OpenTable and Resy.

## Key Features

### 1. User Authentication
- Secure registration and login system
- Form validation with email format checking
- Password requirements (minimum 6 characters)
- Persistent session management using AsyncStorage
- User profile display

### 2. Restaurant Discovery
- Browse curated list of premium restaurants
- Search functionality by restaurant name or cuisine type
- Pull-to-refresh for updated listings
- Detailed restaurant information cards with images
- Rating and review system

### 3. Detailed Restaurant Views
- Comprehensive restaurant profiles
- High-quality imagery
- Cuisine type and price range information
- Operating hours display
- Customer ratings and testimonials
- Available features and amenities
- Direct booking capability

### 4. Advanced Booking System

#### Multi-Step Booking Flow
- **Step 1: Date & Time Selection**
  - Custom calendar component with date restrictions
  - iOS-style time picker with 15-minute intervals
  - Party size counter (1-10+ guests)
  
- **Step 2: Visual Table Selection**
  - Interactive 2D table maps with unique layouts per restaurant
  - Multiple floor/zone support (Indoor, Outdoor, Bar, Window Seats)
  - Real-time availability status
  - Table capacity indicators
  - Visual seat representations with chairs
  - Dual-axis scrolling for large floor plans
  - Color-coded zones and status indicators

- **Step 3: Pre-order Menu**
  - Browse restaurant menu items
  - Add quantities per guest
  - Category-based menu organization
  - Price display per item
  - Optional pre-ordering

- **Step 4: Booking Review & Confirmation**
  - Complete booking summary
  - Special notes and dietary restrictions
  - Final confirmation with success animation

### 5. Booking Management
- View all bookings in one place
- Filter by status: All, Upcoming, Completed, Cancelled
- Detailed booking cards with all information
- Progress indicators for booking status
- Cancel booking functionality with confirmation dialog
- Pre-order menu display in booking details

### 6. Visual Components
- Professional Ionicons vector graphics throughout
- Smooth animations and transitions
- Custom modal implementations
- Responsive design for various screen sizes
- Progress bars and status badges
- Interactive buttons with visual feedback

## Technical Specifications

### Technology Stack

**Framework & Runtime**
- React Native 0.81.5
- Expo SDK 54
- React 19.1.0

**Navigation**
- React Navigation 6.x
- Stack Navigator for hierarchical screens
- Bottom Tab Navigator for main navigation

**State Management**
- React Context API for global state
- AsyncStorage for data persistence
- Custom hooks for state logic

**UI Components**
- React Native core components
- Expo Vector Icons (Ionicons)
- Custom reusable components
- React Native Modal for dialogs

**Key Libraries**
- @react-native-async-storage/async-storage: Data persistence
- @react-native-community/datetimepicker: Native date/time pickers
- @react-navigation/native: Navigation infrastructure
- @react-navigation/stack: Stack-based navigation
- @react-navigation/bottom-tabs: Tab-based navigation
- react-native-gesture-handler: Touch gesture handling
- react-native-reanimated: Animation library
- react-native-safe-area-context: Safe area management
- react-native-screens: Native screen optimization

### Project Structure

```
BookTheCook/
├── App.js                          # Application entry point
├── app.json                        # Expo configuration
├── package.json                    # Dependencies and scripts
├── assets/                         # Static assets
│   ├── icon.png                   # App icon (1024x1024)
│   ├── adaptive-icon.png          # Android adaptive icon
│   └── splash.png                 # Splash screen
├── src/
│   ├── components/                # Reusable components
│   │   ├── BookingCard.js        # Booking list item
│   │   ├── BookingModal.js       # Booking form (legacy)
│   │   ├── CancelBookingModal.js # Cancellation dialog
│   │   ├── ConfirmationModal.js  # Success confirmations
│   │   ├── CustomCalendar.js     # Date picker component
│   │   ├── CustomDateTimePicker.js # Combined date/time picker
│   │   ├── IOSTimePicker.js      # iOS-style time selector
│   │   ├── MultiStepBookingModal.js # Main booking wizard
│   │   ├── ServiceCard.js        # Restaurant card component
│   │   └── VisualTableMap.js     # Interactive floor plan
│   ├── context/
│   │   └── AppContext.js         # Global state management
│   ├── data/
│   │   └── dummyData.js          # Mock data (restaurants, bookings)
│   ├── navigation/
│   │   └── AppNavigator.js       # Navigation configuration
│   └── screens/                   # Main application screens
│       ├── AuthScreen.js         # Login/Registration
│       ├── MyBookingsScreen.js   # Booking management
│       ├── ServiceDetailScreen.js # Restaurant details
│       └── ServiceListScreen.js  # Restaurant listing
```

### Data Models

#### User
```javascript
{
  id: number,
  name: string,
  email: string,
  password: string,
  createdAt: ISO string
}
```

#### Restaurant/Service
```javascript
{
  id: number,
  name: string,
  shortName: string,
  description: string,
  image: URL string,
  cuisine: string,
  rating: number,
  totalReviews: number,
  address: string,
  operatingHours: string,
  priceRange: string,
  features: array,
  testimonials: array
}
```

#### Booking
```javascript
{
  id: number,
  serviceId: number,
  serviceName: string,
  date: string (YYYY-MM-DD),
  time: string (HH:MM AM/PM),
  partySize: number,
  zone: string,
  seatNumber: string,
  menuOrders: array,
  status: enum (upcoming|completed|cancelled),
  notes: string,
  bookingDate: string,
  image: URL string
}
```

#### Table/Seat
```javascript
{
  id: number,
  number: string,
  zone: string,
  capacity: number,
  available: boolean,
  x: number (position),
  y: number (position),
  zoneColor: string
}
```

## Design System

### Color Palette
- **Primary:** #e74c3c (Brand Red)
- **Text Primary:** #1a1a1a (Dark)
- **Text Secondary:** #666666 (Gray)
- **Background:** #ffffff (White)
- **Surface:** #f8f9fa (Light Gray)
- **Border:** #e0e0e0 (Light Border)
- **Success:** #27ae60 (Green)
- **Warning:** #FFB800 (Amber)
- **Error:** #e74c3c (Red)

### Typography
- **Headings:** Bold, 20-28px
- **Body:** Regular, 14-16px
- **Labels:** Semi-bold, 12-14px
- **Buttons:** Semi-bold, 16px

### Spacing System
- **Small:** 8px
- **Medium:** 16px
- **Large:** 24px
- **XLarge:** 32px

## Installation & Setup

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager
- Expo Go app (for mobile testing)
- Android Studio or Xcode (for building native apps)

### Installation Steps

1. **Clone or extract the project**
   ```bash
   cd BookTheCook
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/emulator**
   - Scan QR code with Expo Go app (iOS/Android)
   - Press 'a' for Android emulator
   - Press 'i' for iOS simulator (Mac only)
   - Press 'w' for web browser

### Clearing Cache

If you encounter issues, clear the cache:
```bash
# Using npm
npm start -- --clear

# Or using npx
npx expo start -c

# Or manually
rm -rf .expo
rm -rf node_modules/.cache
npm start
```

## Usage Guide

### Getting Started

1. **Registration**
   - Launch the app
   - Tap "Register" on the auth screen
   - Enter name, email, and password
   - Tap "Register" to create account

2. **Login**
   - Enter registered email and password
   - Tap "Login"

3. **Browse Restaurants**
   - View featured restaurants on home screen
   - Use search bar to filter by name or cuisine
   - Pull down to refresh listing

4. **View Restaurant Details**
   - Tap any restaurant card
   - View full details, reviews, and features
   - Tap "Book a Table" to start reservation

5. **Make a Booking**
   - **Step 1:** Select date, time, and party size
   - **Step 2:** Choose table from visual floor plan
   - **Step 3:** Pre-order menu items (optional)
   - **Step 4:** Review and confirm booking
   - Receive confirmation message

6. **Manage Bookings**
   - Navigate to "My Bookings" tab
   - Filter by status (All/Upcoming/Completed/Cancelled)
   - View booking details
   - Cancel upcoming bookings if needed

## Key Features Implementation

### Multi-Step Booking Wizard
- Progressive disclosure of booking options
- Validation at each step
- Visual progress indicator
- Back navigation support
- Form state persistence

### Visual Table Selection
- Unique floor plans per restaurant
- Multiple floors/zones per location
- Real-time availability status
- Capacity-based filtering
- Interactive table selection
- Visual chair representations
- Proportional table sizing
- Dual-axis scrolling for large layouts

### Smart Booking Logic
- Date restrictions (no past dates)
- Party size validation
- Table capacity matching
- Availability checking
- Conflict prevention

### Professional UI/UX
- Consistent design language
- Smooth animations
- Loading states
- Error handling
- Empty states
- Success confirmations
- Intuitive navigation

## Development Notes

### Component Architecture
- Functional components with hooks
- Context API for state management
- Reusable UI components
- Separation of concerns
- Clean code principles

### State Management Strategy
- Global state via Context API
- Local component state for UI
- AsyncStorage for persistence
- Controlled form inputs

### Navigation Flow
```
Auth Screen
    ↓ (after login)
Bottom Tab Navigator
    ├── Services Stack
    │   ├── Service List
    │   └── Service Detail → Booking Modal
    └── My Bookings
```

### Data Persistence
- User authentication data
- User profile information
- Booking history
- No server backend (local storage only)

## Building for Production

### Build Android APK
```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build APK (for testing/distribution)
eas build --platform android --profile preview

# Build AAB (for Google Play Store)
eas build --platform android --profile production
```

### Build iOS App
```bash
# Requires Mac and Apple Developer account
eas build --platform ios --profile production
```

### Deploy Web Version
```bash
# Build for web
npx expo export:web

# Deploy to Vercel
npm i -g vercel
cd web-build
vercel --prod
```

## Testing

### Manual Testing Checklist
- [ ] User registration with validation
- [ ] User login with error handling
- [ ] Restaurant list display
- [ ] Search functionality
- [ ] Restaurant detail view
- [ ] Multi-step booking flow
- [ ] Table selection on all floors
- [ ] Menu pre-ordering
- [ ] Booking confirmation
- [ ] Booking list display
- [ ] Status filtering
- [ ] Booking cancellation
- [ ] Logout functionality

### Test Credentials
No pre-existing accounts. Register new account through the app.

### Sample Test Flow
1. Register: name@email.com / password123
2. Browse restaurants
3. Select "Akira Back Jakarta"
4. Book table for tomorrow, 7:00 PM, 4 people
5. Choose Table A4 in Indoor zone
6. Pre-order 2x Chef Special Wagyu
7. Confirm booking
8. View in My Bookings
9. Cancel booking

## Troubleshooting

### Common Issues

**Issue:** App won't start
```bash
# Clear cache and reinstall
rm -rf node_modules
rm -rf .expo
npm install
npm start -- --clear
```

**Issue:** Icon doesn't update
```bash
# Clear Expo cache
npx expo start -c

# On device: Force close Expo Go and reopen
```

**Issue:** Navigation error
```bash
# Ensure all navigation dependencies are installed
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context
```

**Issue:** Modal not showing
- Check that Modal component is properly imported
- Verify visible prop is set to true
- Ensure Modal is rendered in component tree

**Issue:** AsyncStorage error
```bash
# Reinstall AsyncStorage
npm install @react-native-async-storage/async-storage
```

## Performance Optimization

### Implemented Optimizations
- Lazy loading of images
- Memoized components where appropriate
- Optimized FlatList rendering
- Efficient state updates
- Minimal re-renders

### Best Practices Followed
- Component composition over inheritance
- Controlled component patterns
- Proper key props in lists
- Avoided inline function definitions in renders
- Used proper navigation patterns

## Accessibility

### Features Implemented
- Readable text sizes
- High contrast color combinations
- Touchable areas sized appropriately
- Clear visual feedback
- Logical tab order

### Future Accessibility Improvements
- Screen reader support
- Voice navigation
- Adjustable font sizes
- Enhanced keyboard navigation

## Security Considerations

### Current Implementation
- Password length validation
- Email format validation
- No plain-text password storage
- Input sanitization

### Production Requirements
- Implement proper password hashing (bcrypt)
- Use secure authentication tokens (JWT)
- Implement HTTPS for API calls
- Add rate limiting
- Implement proper session management
- Add two-factor authentication

## Academic Requirements

### BINUS University Course: COMP6923051
**Term:** Odd Semester 2025/2026
**Assignment:** Mid-term Project
**Submission Date:** November 5-12, 2025

### Learning Outcomes Demonstrated

**LO1:** Explain fundamental concepts and advantages of React Native
- Cross-platform development
- Component-based architecture
- Native performance with JavaScript
- Hot reloading and fast development

**LO2:** Apply cross-platform mobile applications using React Native
- Multi-screen navigation
- Complex state management
- Form handling and validation
- Data persistence
- Custom components

**LO3:** Analyze user requirements and technical specifications
- User flow analysis
- Feature prioritization
- Technical architecture decisions
- Best practice implementation

### Requirements Fulfilled

✅ Authentication (register & login with validation) <br>
✅ Service/Restaurant listing with search <br>
✅ Detailed service views with complete information<br>
✅ Booking system with multi-step flow<br>
✅ Date and time selection components<br>
✅ Party size selection<br>
✅ Zone/table selection with visual maps<br>
✅ Optional menu pre-ordering<br>
✅ Special notes input<br>
✅ Booking status management<br>
✅ My Bookings screen with filtering<br>
✅ Status tracking (upcoming/completed/cancelled)<br>
✅ Professional UI with animations<br>
✅ Responsive design<br>
✅ Clean code architecture<br>

## Credits & Acknowledgments

### Developer
**Student Name:** Jeremy Sean Sitranata<br>
**Student ID:** 2702362763<br>
**University:** BINUS University<br>
**Program:** Computer Science<br>
**Course:** COMP6923051 - Hybrid Application Development<br>
**Campus:** Semarang<br>

### Technologies Used
- React Native - Mobile framework
- Expo - Development platform
- React Navigation - Navigation library
- AsyncStorage - Data persistence
- Ionicons - Icon library

### Inspiration
- OpenTable - Restaurant booking platform
- Resy - Fine dining reservations
- Modern UI/UX design principles
- Material Design guidelines

### Assets
- Restaurant images: Unsplash
- Icon design: Custom created
- Color scheme: Custom brand palette

## License

This project is created for academic purposes as part of the COMP6923051 course at BINUS University. All rights reserved.

## Contact

For questions or feedback regarding this project:
- Email: jremysie@gmail.com
- GitHub: github.com/jeremysean
- LinkedIn: linkedin.com/in/jeremyseans

---

**BookTheCook** - Bringing restaurant reservations to your fingertips
*Developed with ❤️ for BINUS University*

Last Updated: November 2025