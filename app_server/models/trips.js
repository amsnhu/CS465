// app_server/models/trips.js
const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
    code: { type: String, required: true },
    name: { type: String, required: true },
    length: { type: String, required: true },  // e.g., "4 days"
    price: { type: Number, required: true },
    description: { type: String, required: true }
}, { collection: 'trips' });

// Register the model and export it
module.exports = mongoose.model('Trip', tripSchema);