/**
 * Seed script: inserts 100 realistic venue documents into MongoDB.
 * Run once: node scripts/seedVenues.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Venue = require('../app/models/venue-model');

const cityData = [
    { city: 'Mumbai', lng: 72.8777, lat: 19.0760, state: 'Maharashtra' },
    { city: 'Delhi', lng: 77.1025, lat: 28.7041, state: 'Delhi' },
    { city: 'Bengaluru', lng: 77.5946, lat: 12.9716, state: 'Karnataka' },
    { city: 'Hyderabad', lng: 78.4867, lat: 17.3850, state: 'Telangana' },
    { city: 'Chennai', lng: 80.2707, lat: 13.0827, state: 'Tamil Nadu' },
    { city: 'Kolkata', lng: 88.3639, lat: 22.5726, state: 'West Bengal' },
    { city: 'Pune', lng: 73.8567, lat: 18.5204, state: 'Maharashtra' },
    { city: 'Jaipur', lng: 75.7873, lat: 26.9124, state: 'Rajasthan' },
    { city: 'Ahmedabad', lng: 72.5714, lat: 23.0225, state: 'Gujarat' },
    { city: 'Surat', lng: 72.8311, lat: 21.1702, state: 'Gujarat' },
];

const venueTypes = [
    'Grand Ballroom', 'The Heritage Hall', 'Skyline Terrace', 'Crystal Pavilion',
    'Royal Court', 'The Amphitheatre', 'Open Air Arena', 'Garden Gala Space',
    'Rooftop Lounge', 'Convention Centre',
];

const amenitiesList = [
    ['WiFi', 'Parking', 'AC', 'Stage', 'Catering'],
    ['WiFi', 'Projector', 'AC', 'Security'],
    ['Parking', 'Stage', 'Lighting', 'Sound System'],
    ['WiFi', 'AC', 'Catering', 'Green Room'],
    ['Parking', 'Outdoor Space', 'Restrooms'],
    ['WiFi', 'Projector', 'Whiteboard', 'AC'],
    ['Stage', 'Sound System', 'Lighting', 'Dressing Room'],
    ['Parking', 'Catering', 'AC', 'Green Room', 'Security'],
];

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const jitter = () => (Math.random() - 0.5) * 0.15; // small coordinate offset

const venues = Array.from({ length: 100 }, (_, i) => {
    const city = cityData[i % cityData.length];
    const type = venueTypes[i % venueTypes.length];
    const amen = amenitiesList[i % amenitiesList.length];

    return {
        venueName: `${city.city} ${type} ${i + 1}`,
        location: {
            type: 'Point',
            coordinates: [
                parseFloat((city.lng + jitter()).toFixed(4)),
                parseFloat((city.lat + jitter()).toFixed(4)),
            ],
            address: `${rand(1, 999)}, ${type} Road, ${city.city}, ${city.state}`,
        },
        capacity: rand(50, 5000),
        pricePerHour: rand(500, 25000),
        contactEmail: `venue${i + 1}@artist.com`,
        contactPhone: `9${rand(100000000, 999999999)}`,
        amenities: amen,
        description: `A premium ${type.toLowerCase()} in the heart of ${city.city}, perfect for concerts, corporate events, and weddings.`,
    };
});

(async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to DB');

        await Venue.deleteMany({});
        console.log('Cleared existing venues');

        await Venue.insertMany(venues);
        console.log(`✅ Inserted 100 venues successfully`);
    } catch (err) {
        console.error('Seed error:', err);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from DB');
    }
})();
