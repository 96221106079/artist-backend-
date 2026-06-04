const mongoose = require('mongoose');

const venueSchema = new mongoose.Schema({
    venueName: {
        type: String,
        required: [true, "Venue name is required"],
        trim: true,
    },
    location: {
        type: {
            type: String, // Must be "Point"
            enum: ['Point'],
            required: true,
            default: 'Point'
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            required: true
        },
        address: {
            type: String, // optional human-readable address
            trim: true
        }
    },
    capacity: {
        type: Number,
        required: [true, "Capacity is required"],
        min: [1, "Capacity must be at least 1"],
    },
    pricePerHour: {
        type: Number,
        required: [true, "Price per hour is required"],
        min: [0, "Price cannot be negative"],
    },
    contactEmail: {
        type: String,
        required: [true, "Contact email is required"],
        lowercase: true,
        match: [/.+\@.+\..+/, "Please fill a valid email address"],
    },
    contactPhone: {
        type: String,
        required: [true, "Contact phone is required"],
    },
    amenities: {
        type: [String],
        default: [],
    },
    description: {
        type: String,
        trim: true,
    }
}, {
    timestamps: true
});

// Create 2dsphere index for geo queries
venueSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Venue', venueSchema);