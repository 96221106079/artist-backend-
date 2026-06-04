const express = require('express');
const router = express.Router();
const bookingCltr = require('../controllers/booking-controller');
const authenticateUser = require('../middleware/authenticate');
const authorizeUser = require('../middleware/authorize');

// All booking routes require login
router.use(authenticateUser);

// User routes
router.post('/', bookingCltr.create);       // book a venue for an event
router.get('/my', bookingCltr.myBookings);   // my bookings
router.delete('/:id', bookingCltr.cancel);     // cancel my booking

// Admin-only
router.get('/',
    authorizeUser(['admin', 'moderator']),
    bookingCltr.list
);

module.exports = router;
