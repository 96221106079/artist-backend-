const express = require('express');
const router = express.Router();
const {
    createVenue,
    getVenues,
    getVenueById,
    updateVenue,
    deleteVenue,
    getNearbyVenues
} = require('../controllers/Venue-controller');

// GET /api/venues/near?lng=...&lat=...&radius=... (must come before /:id)
router.get('/near', getNearbyVenues);

// CRUD
router.post('/', createVenue);
router.get('/', getVenues);
router.get('/:id', getVenueById);
router.put('/:id', updateVenue);
router.delete('/:id', deleteVenue);

module.exports = router;
