// app_server/controllers/travel.js
const Trip = require('../models/trips');

// Render the Travel page using data from MongoDB
const travelList = async (req, res) => {
    try {
        const trips = await Trip.find().exec();
        res.render('travel', {
            title: 'Travlr Getaways - Travel',
            trips: trips
        });
    } catch (err) {
        console.error('Error fetching trips for view:', err);
        res.render('error', {
            message: 'Error loading travel data'
        });
    }
};

// Return trips as JSON via the API
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find().exec();
        res.status(200).json(trips);
    } catch (err) {
        console.error('Error fetching trips for API:', err);
        res.status(500).json(err);
    }
};

module.exports = {
    travelList,
    tripsList
};