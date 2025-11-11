# Restaurant Booking Manager - React Native Application

A modern, cross-platform mobile application built with React Native for managing restaurant table reservations. This application provides a seamless booking experience with visual table selection, menu pre-ordering, and booking management.

## Features

### Authentication System
- User registration with validation
- Secure login functionality
- Session management using AsyncStorage
- Form validation for email and password

### Restaurant Service Management
- Browse available restaurants with detailed information
- View restaurant details including cuisine type, ratings, and operating hours
- Search functionality by restaurant name or cuisine type
- Pull-to-refresh for updated restaurant listings

### Advanced Booking System
- Multi-step booking process with progress indicator
- Interactive calendar for date selection
- Flexible time slot selection with compact grid layout
- Dynamic party size selection
- Visual table map with scrollable interface
- Real-time table availability checking
- Zone-based seating arrangements
- Pre-order menu functionality with quantity controls
- Special notes and requests handling

### Booking Management
- View all bookings with status filtering
- Filter by status: All, Upcoming, Completed, Cancelled
- Visual status indicators with progress bars
- Booking cancellation functionality
- Detailed booking information display

## Technical Architecture

### State Management
- Context API for global state management
- AsyncStorage for data persistence
- Real-time state updates across components

### Navigation
- Stack Navigation for detailed views
- Bottom Tab Navigation for main sections
- Smooth transitions between screens

### UI/UX Design
- Professional, sleek interface
- Fully responsive layouts
- Touch-optimized components
- Loading states and error handling
- Confirmation modals for user actions

## Component Structure

### Core Components

**AppContext**
- Manages global application state
- Handles user authentication
- Manages booking operations
- Provides data to all components

**AppNavigator**
- Bottom tab navigation setup
- Stack navigation for services
- Icon-based navigation tabs

**AuthScreen**
- Registration and login forms
- Input validation
- Toggle between login/register modes

**ServiceListScreen**
- Restaurant listing with cards
- Search functionality
- Pull-to-refresh capability

**ServiceDetailScreen**
- Detailed restaurant information
- Customer reviews and ratings
- Feature highlights
- Location information

**MyBookingsScreen**
- Booking list with filtering
- Status-based organization
- Empty state handling

### Booking Components

**MultiStepBookingModal**
- 4-step booking process
- Date selection with custom calendar
- Compact time slot grid
- Party size counter
- Table map integration
- Menu pre-ordering
- Booking summary

**VisualTableMap**
- Scrollable floor plan
- Multiple floor support
- Visual table and chair representation
- Zone-based color coding
- Real-time availability display
- Interactive table selection

**CustomCalendar**
- Month navigation
- Date selection with restrictions
- Visual indicators for today and selected dates
- Past date disabling

**BookingCard**
- Comprehensive booking display
- Status visualization with progress bars
- Menu order details
- Cancellation functionality

**ConfirmationModal**
- Success confirmation
- Action buttons
- Animated presentation

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI

### Installation Steps

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on specific platform:
```bash
npm run android  # For Android
npm run ios      # For iOS
npm run web      # For Web
```

## Dependencies

### Core Dependencies
- react-native: Cross-platform mobile development
- expo: Development framework and tools
- @react-navigation/native: Navigation framework
- @react-navigation/stack: Stack navigation
- @react-navigation/bottom-tabs: Tab navigation

### UI & Interaction
- react-native-modal: Enhanced modal components
- react-native-gesture-handler: Touch gesture handling
- react-native-reanimated: Smooth animations
- react-native-screens: Native screen optimization
- react-native-safe-area-context: Safe area handling

### Data & Storage
- @react-native-async-storage/async-storage: Local data persistence
- @react-native-community/datetimepicker: Date and time selection

## Key Improvements in Latest Version

### Visual Enhancements
- Replaced emoji icons with text-based icons for consistent rendering
- Fixed text alignment issues in booking modal
- Improved label and content spacing

### Table Map Enhancements
- Replaced dot-style chairs with rectangular chairs for better visibility
- Chairs are now proportional to table sizes
- Implemented scrollable map container for large floor plans
- Added horizontal and vertical scrolling support
- Fixed table overflow issues with proper container sizing

### Time Selection Optimization
- Compact grid layout replacing vertical scrolling list
- Better space utilization
- Improved visual hierarchy
- Faster time selection experience

### Responsive Design
- All components adapt to different screen sizes
- Proper spacing and padding throughout
- Touch-friendly interactive elements
- Optimized for both small and large devices

## Data Structure

### User Object
```javascript
{
  id: number,
  name: string,
  email: string
}
```

### Booking Object
```javascript
{
  id: number,
  serviceId: number,
  serviceName: string,
  date: string,
  time: string,
  partySize: number,
  zone: string,
  seatNumber: string,
  menuOrders: Array,
  status: string,
  notes: string,
  bookingDate: string,
  image: string
}
```

### Service Object
```javascript
{
  id: number,
  name: string,
  shortName: string,
  description: string,
  duration: string,
  basePrice: number,
  displayPrice: string,
  image: string,
  rating: number,
  totalReviews: number,
  address: string,
  cuisine: string,
  operatingHours: string,
  features: Array,
  testimonials: Array
}
```

## Application Flow

1. User launches application
2. Authentication screen displayed (if not logged in)
3. User registers or logs in
4. Main screen shows restaurant listings
5. User searches or browses restaurants
6. User selects a restaurant for details
7. User initiates booking process
8. Multi-step booking:
   - Step 1: Select date, time, and party size
   - Step 2: Choose table from visual map
   - Step 3: Optional menu pre-ordering
   - Step 4: Review and confirm booking
9. Booking confirmed with success modal
10. User can view all bookings in My Bookings tab
11. User can filter bookings by status
12. User can cancel upcoming bookings

## Security Features

- Password-based authentication
- Email validation
- Session management
- Secure data storage with AsyncStorage
- Input sanitization and validation

## Performance Optimizations

- Lazy loading of components
- Optimized re-renders with proper state management
- Efficient list rendering with FlatList
- Image optimization with proper sizing
- Minimal prop drilling using Context API

## Future Enhancement Possibilities

- Real-time booking synchronization
- Payment gateway integration
- Push notifications for booking reminders
- Social media authentication
- Restaurant rating and review submission
- Favorite restaurants feature
- Booking history export
- Multi-language support
- Dark mode theme
- Accessibility improvements

## License

This project is developed as an educational assignment for BINUS University - Hybrid Application Development course (COMP6923051).

## Author

Developed for Mid-Term Examination
Academic Year: 2025/2026
Course: Hybrid Application Development
Institution: BINUS University - Semarang Campus