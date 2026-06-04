/**
 * Seed script: inserts 300 event documents into MongoDB.
 * Run once: node scripts/seedEvents.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Event = require('../app/models/event');

const eventNames = [
    'Classical Music Night', 'Jazz & Blues Festival', 'Rock Unplugged',
    'Sufi Evening', 'EDM Rave Night', 'Folk Heritage Show', 'Indie Music Fest',
    'Bollywood Night', 'Hip-Hop Cypher', 'Open Mic Night',
    'Contemporary Dance Showcase', 'Classical Bharatanatyam', 'Street Dance Battle',
    'Ballet Evening', 'Salsa & Bachata Night', 'Kathak Festival',
    'Stand-Up Comedy Gala', 'Improv Theatre Night', 'Drama Festival',
    'Short Film Screening', 'Poetry Slam', 'Storytelling Evening',
    'Art Exhibition Opening', 'Sculpture Walk', 'Photography Expo',
    'Digital Art Fair', 'Graffiti Live Show', 'Canvas & Wine Night',
    'Corporate Awards Night', 'Tech Summit 2025', 'Startup Pitch Battle',
    'Product Launch Event', 'Annual Gala Dinner', 'Networking Mixer',
    'Cultural Heritage Fair', 'Food & Music Festival', 'Carnival Night',
    'New Year Bash', 'Diwali Celebration', 'Holi Color Fest',
    'Book Launch Evening', 'Author Talk Series', 'Literary Festival',
    'Wellness & Yoga Retreat', 'Meditation Workshop', 'Fitness Rave',
    'Fashion Week Finale', 'Designer Showcase', 'Streetwear Expo',
    'Comedy Roast Night', 'Karaoke Championship', 'DJ Battle Night',
    'Acoustic Brunch', 'Sunset Lounge Session', 'Midnight Jazz Hour',
    'Children\'s Theatre', 'Kids Art Workshop', 'Science Fair Live',
    'Gaming Tournament', 'Esports Championship', 'Board Games Fest',
    'Charity Auction Gala', 'Fundraiser Concert', 'Bake Sale Fest',
    'Wedding Expo', 'Bridal Showcase', 'Anniversary Celebration',
    'Graduation Party', 'Farewell Fest', 'Reunion Concert',
    'Film Premiere Night', 'Anime Fest', 'Cosplay Championship',
    'Magic & Illusion Show', 'Puppet Theatre', 'Circus Arts Night',
    'Wine Tasting Evening', 'Craft Beer Fest', 'Cocktail Masterclass',
];

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate a random future/past date around today ± 200 days
const randDate = () => {
    const now = new Date();
    const offset = rand(-100, 200); // days offset
    const d = new Date(now);
    d.setDate(d.getDate() + offset);
    return d;
};

const events = Array.from({ length: 300 }, (_, i) => {
    const name = eventNames[i % eventNames.length];
    const instance = Math.floor(i / eventNames.length) + 1;
    const startDate = randDate();
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + rand(1, 5)); // 1 to 5 days long

    return {
        eventName: instance > 1 ? `${name} (Vol. ${instance})` : name,
        startDate,
        endDate,
        price: rand(0, 5000) * 10, // multiples of 10: 0 to 50000
    };
});

(async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to DB');

        await Event.deleteMany({});
        console.log('Cleared existing events');

        await Event.insertMany(events);
        console.log('✅ Inserted 300 events successfully');
    } catch (err) {
        console.error('Seed error:', err);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from DB');
    }
})();
