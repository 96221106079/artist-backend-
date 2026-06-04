require('dotenv').config();
const express = require('express');
const cors = require('cors');
const configureDB = require('./config/db');
const usersCltr = require('./app/controllers/user-controllers');
const authenticateUser = require('./app/middleware/authenticate');
const authorizeUser = require('./app/middleware/authorize');

const app = express();

// ---------------- MIDDLEWARE ----------------
app.use(cors());
app.use(express.json()); // Must be before routes

// ---------------- DATABASE ----------------
configureDB();

const port = process.env.PORT || 3000;

// ---------------- ROUTES ----------------
const eventRoutes = require('./app/routes/event-routes');

// Public routes
app.post('/api/users/register', usersCltr.register);
app.post('/api/users/login', usersCltr.login);

// Protected routes
app.get(
  '/api/users/account',
  authenticateUser,
  usersCltr.account
);

app.get(
  '/api/users/all',
  authenticateUser,
  authorizeUser(['admin', 'moderator', 'user']), // must return a function
  usersCltr.list
);

app.delete(
  '/api/users/:id',
  authenticateUser,
  authorizeUser(['admin']),
  usersCltr.remove
);

// Event routes
app.use('/api/events', eventRoutes);

// Venue routes
const venueRoutes = require('./app/routes/venue-routes');
app.use('/api/venues', venueRoutes);

// Booking routes
const bookingRoutes = require('./app/routes/booking-routes');
app.use('/api/bookings', bookingRoutes);


// ---------------- SERVER ----------------
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});