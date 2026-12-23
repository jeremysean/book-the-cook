<div align="center">

<img src="assets/icon.png" alt="BookTheCook logo, a red chef hat" width="96">

# BookTheCook

**Find a restaurant in Jakarta and book a table from your phone.**

![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-54-000020?logo=expo&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)

</div>

<table>
  <tr>
    <td><img src="docs/images/home.png" alt="Restaurant list with a search box, ratings and prices"></td>
    <td><img src="docs/images/detail.png" alt="Restaurant page with rating, duration, price, opening hours and a Book a Table button"></td>
    <td><img src="docs/images/booking.png" alt="First step of the booking form with date, time and party size"></td>
    <td><img src="docs/images/my-bookings.png" alt="My Bookings with one upcoming booking and a cancel button"></td>
  </tr>
  <tr>
    <td align="center">Restaurants</td>
    <td align="center">Details</td>
    <td align="center">Booking</td>
    <td align="center">My Bookings</td>
  </tr>
</table>

The images are captures of the app running in a browser at 390 x 844, connected to the API and the sample data.

## Features

- **Accounts:** register, log in and stay logged in after a restart.
- **Search:** find restaurants by name or cuisine.
- **Restaurant page:** hours, price, address, amenities and reviews.
- **Three-step booking:** date and time, then seating, then menu and notes. The app rejects past times and times outside opening hours.
- **My Bookings:** upcoming, completed and cancelled lists. Cancel or delete a booking.

## How it works

```mermaid
flowchart LR
    APP[Expo app] -- REST and JWT --> API[Express API]
    API -- mysql2 --> DB[(MySQL)]
    APP -- token and user --> AS[AsyncStorage]
```

The API hashes passwords with bcrypt and signs a JWT that lasts 30 days. Every booking query also filters by the logged-in user, so one user cannot read or change another user's bookings.

## Quick start

You need Node.js 20.19.4 or newer and MySQL 8. MariaDB 10.4 also works.

```bash
git clone https://github.com/jeremysean/book-the-cook.git
cd book-the-cook/backend
npm ci
mysql -u root -p < database/schema.sql
cp .env.example .env    # set DB_PASSWORD and JWT_SECRET
npm start
```

In a second terminal, from the project root:

```bash
npm ci
npx expo start
```

| Variable | Where | Purpose |
|---|---|---|
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | `backend/.env` | MySQL connection |
| `JWT_SECRET` | `backend/.env` | Signs the login tokens. The server does not start without it |
| `PORT` | `backend/.env` | API port, 5000 by default |
| `EXPO_PUBLIC_API_URL` | app environment | API address, `http://localhost:5000/api` by default. On a phone, use your computer's address |

## API

| Method and path | Login | Purpose |
|---|---|---|
| `GET /health` | No | Server status |
| `POST /api/auth/register` | No | Create an account |
| `POST /api/auth/login` | No | Get a token |
| `GET /api/auth/me` | Yes | Current user |
| `GET /api/services` | No | Restaurants, with `search` and `cuisine` filters |
| `GET /api/services/cuisines` | No | Cuisine list |
| `GET /api/services/:id` | No | One restaurant with its reviews |
| `POST /api/services` | Yes | Add a restaurant |
| `POST /api/bookings` | Yes | Create a booking |
| `GET /api/bookings` | Yes | Own bookings, with a `status` filter |
| `GET /api/bookings/:id` | Yes | One booking |
| `PUT /api/bookings/:id` | Yes | Change the status and notes |
| `PUT /api/bookings/:id/cancel` | Yes | Cancel a booking |
| `DELETE /api/bookings/:id` | Yes | Delete a booking |

Send the token as `Authorization: Bearer <token>`.

## Project structure

```
App.js                Entry point
src/screens/          Login, restaurants, details, bookings
src/components/       Cards, booking form, dialogs
src/context/          Shared state and API calls
src/services/api.js   API client
backend/routes/       API routes
backend/controllers/  Request handlers
backend/middleware/   Login check, validation, errors
backend/database/     Schema and sample data
```

## Limitations

- **Sample data.** The restaurant names are real places. The prices, ratings and reviews are invented. The project has no link to these restaurants.
- **No availability check.** Two people can book the same seat at the same time.
- **No admin role.** Any logged-in user can add a restaurant through the API.
- **No rate limit,** and CORS accepts every origin.
- **No automated tests** and no public deployment.
- **Unused components.** The calendar, time picker and table map in `src/components/` belong to an earlier booking form. The current form uses text fields.

## License

Copyright (c) 2025-2026 Jeremy Sean Sitranata. All rights reserved. The source is published for viewing only. See [LICENSE](LICENSE).
