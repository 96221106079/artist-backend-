const Booking = require('../models/booking-model');
const Event = require('../models/event');
const Venue = require('../models/venue-model');

const bookingCltr = {};

// POST /api/bookings  — create a booking
bookingCltr.create = async (req, res) => {
    try {
        if (!req.userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        const { eventId, venueId } = req.body;

        if (!eventId || !venueId) {
            return res.status(400).json({ error: 'eventId and venueId are required' });
        }

        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ error: 'Event not found' });

        const venue = await Venue.findById(venueId);
        if (!venue) return res.status(404).json({ error: 'Venue not found' });

        // totalPrice = event price + venue pricePerHour (simplified)
        const totalPrice = event.price + venue.pricePerHour;

        const booking = new Booking({
            user: req.userId,
            event: eventId,
            venue: venueId,
            totalPrice,
        });

        await booking.save();
        await booking.populate(['event', 'venue']);

        res.status(201).json(booking);
    } catch (err) {
        console.error('Create Booking Error:', err);
        res.status(500).json({ error: 'Something went wrong' });
    }
};

// GET /api/bookings/my  — logged-in user's bookings
bookingCltr.myBookings = async (req, res) => {
    try {
        if (!req.userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        // Hide cancelled bookings from "my bookings" list (remove = cancel)
        const bookings = await Booking.find({ user: req.userId, status: { $ne: 'cancelled' } })
            .populate('event', 'eventName startDate endDate price')
            .populate('venue', 'venueName location capacity pricePerHour contactEmail contactPhone amenities description')
            .sort({ bookedAt: -1 });
        res.json(bookings);
    } catch (err) {
        console.error('My Bookings Error:', err);
        res.status(500).json({ error: 'Something went wrong' });
    }
};

// GET /api/bookings  — all bookings (admin)
bookingCltr.list = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('user', 'username email')
            .populate('event', 'eventName')
            .populate('venue', 'venueName')
            .sort({ bookedAt: -1 });
        res.json(bookings);
    } catch (err) {
        console.error('List Bookings Error:', err);
        res.status(500).json({ error: 'Something went wrong' });
        console.log(err)
    }
};

// DELETE /api/bookings/:id  — cancel a booking
bookingCltr.cancel = async (req, res) => {
    try {
        if (!req.userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        const booking = await Booking.findOne({ _id: req.params.id, user: req.userId });
        if (!booking) return res.status(404).json({ error: 'Booking not found' });

        booking.status = 'cancelled';
        await booking.save();
        res.json({ message: 'Booking cancelled', booking });
    } catch (err) {
        console.error('Cancel Booking Error:', err);
        res.status(500).json({ error: 'Something went wrong' });
    }
};

module.exports = bookingCltr;
