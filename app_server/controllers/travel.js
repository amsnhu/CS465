// app_server/controllers/travel.js
const mongoose = require('mongoose');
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

// Return all trips as JSON via the API
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find().exec();
    res.status(200).json(trips);
  } catch (err) {
    console.error('Error fetching trips for API:', err);
    res.status(500).json(err);
  }
};

// Return a single trip by code or by MongoDB _id
const tripsFindByCode = async (req, res) => {
  const idOrCode = req.params.tripCode;
  try {
    let trip;
    if (mongoose.isValidObjectId(idOrCode)) {
      trip = await Trip.findById(idOrCode).exec();
    } else {
      trip = await Trip.findOne({ code: idOrCode }).exec();
    }

    if (!trip) {
      return res.status(404).json({ message: `Trip ${idOrCode} not found` });
    }
    res.status(200).json(trip);
  } catch (err) {
    console.error('Error fetching trip:', err);
    res.status(500).json(err);
  }
};

// POST add new trip (ADMIN)
const tripsAddTrip = async (req, res) => {
  try {
    // DEBUG: log incoming body to server console
    console.log('DEBUG POST /api/trips body =>', JSON.stringify(req.body));

    const { code, name, length, price, description } = req.body;

    if (!code || !name || !length || price === undefined || !description) {
      return res.status(400).json({ message: 'Missing required trip fields' });
    }

    const created = await Trip.create({ code, name, length, price, description });
    res.status(201).json(created);
  } catch (err) {
    console.error('Error creating trip:', err);
    res.status(500).json(err);
  }
};

// PUT update existing trip by code or _id
const tripsUpdateTrip = async (req, res) => {
  const idOrCode = req.params.tripCode;
  const update = req.body;

  try {
    let updated;
    if (mongoose.isValidObjectId(idOrCode)) {
      updated = await Trip.findByIdAndUpdate(idOrCode, update, { new: true, runValidators: true }).exec();
    } else {
      updated = await Trip.findOneAndUpdate({ code: idOrCode }, update, { new: true, runValidators: true }).exec();
    }

    if (!updated) {
      return res.status(404).json({ message: `Trip ${idOrCode} not found` });
    }
    res.status(200).json(updated);
  } catch (err) {
    console.error('Error updating trip:', err);
    res.status(500).json(err);
  }
};

// DELETE a trip by code or _id
const tripsDeleteTrip = async (req, res) => {
  const idOrCode = req.params.tripCode;

  try {
    let deleted;
    if (mongoose.isValidObjectId(idOrCode)) {
      deleted = await Trip.findByIdAndDelete(idOrCode).exec();
    } else {
      deleted = await Trip.findOneAndDelete({ code: idOrCode }).exec();
    }

    if (!deleted) {
      return res.status(404).json({ message: `Trip ${idOrCode} not found` });
    }
    res.status(200).json({ message: `Trip ${idOrCode} deleted` });
  } catch (err) {
    console.error('Error deleting trip:', err);
    res.status(500).json(err);
  }
};

module.exports = {
  travelList,
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};