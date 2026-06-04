const Venue = require('../models/venue-model');

// ---------------- CREATE VENUE ----------------
const createVenue = async (req, res) => {
    try {
        const {
            venueName,
            coordinates, // [longitude, latitude]
            address,
            capacity,
            pricePerHour,
            contactEmail,
            contactPhone,
        
            description
        } = req.body;

        // Validate coordinates
        if (!coordinates || coordinates.length !== 2) {
            return res.status(400).json({ error: "Coordinates must be an array [longitude, latitude]" });
        }

        const venue = new Venue({
            venueName,
            location: { type: 'Point', coordinates, address },
            capacity,
            pricePerHour,
            contactEmail,
            contactPhone,
            amenities,
            description
        });

        await venue.save();
        res.status(201).json(venue);
    } catch (err) {
        console.error("Create Venue Error:", err);
        res.status(500).json({ error: 'Something went wrong' });
    }
};

// ---------------- GET ALL VENUES ----------------
const getVenues = async (req, res) => {
    try {
        const venues = await Venue.find();
        res.json(venues);
    } catch (err) {
        console.error("Get Venues Error:", err);
        res.status(500).json({ error: 'Something went wrong' });
    }
};

// ---------------- GET VENUE BY ID ----------------
const getVenueById = async (req, res) => {
    try {
        const venue = await Venue.findById(req.params.id);
        if (!venue) return res.status(404).json({ error: 'Venue not found' });
        res.json(venue);
    } catch (err) {
        console.error("Get Venue Error:", err);
        res.status(500).json({ error: 'Something went wrong' });
    }
};

// ---------------- UPDATE VENUE ----------------
const updateVenue = async (req, res) => {
    try {
        const venue = await Venue.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!venue) return res.status(404).json({ error: 'Venue not found' });
        res.json(venue);
    } catch (err) {
        console.error("Update Venue Error:", err);
        res.status(500).json({ error: 'Something went wrong' });
    }
};

// ---------------- DELETE VENUE ----------------
const deleteVenue = async (req, res) => {
    try {
        const venue = await Venue.findByIdAndDelete(req.params.id);
        if (!venue) return res.status(404).json({ error: 'Venue not found' });
        res.json({ message: 'Venue deleted successfully' });
    } catch (err) {
        console.error("Delete Venue Error:", err);
        res.status(500).json({ error: 'Something went wrong' });
    }
};

// ---------------- FIND NEARBY VENUES ----------------
// Example: /api/venues/near?lng=77.5946&lat=12.9716&radius=5
const getNearbyVenues = async (req, res) => {
    try {
        const { lng, lat, radius } = req.query;
        if (!lng || !lat) return res.status(400).json({ error: 'Longitude and latitude required' });

        const venues = await Venue.find({
            location: {
                $geoWithin: {
                    $centerSphere: [
                        [parseFloat(lng), parseFloat(lat)],
                        (parseFloat(radius) || 5) / 6378.1 // radius in km / Earth radius
                    ]
                }
            }
        });

        res.json(venues);
    } catch (err) {
        console.error("Nearby Venues Error:", err);
        res.status(500).json({ error: 'Something went wrong' });
    }
};

module.exports = {
    createVenue,
    getVenues,
    getVenueById,
    updateVenue,
    deleteVenue,
    getNearbyVenues
};