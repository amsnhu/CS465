// app_server/routes/travel.js
const express = require('express');
const router = express.Router();
const ctrlTravel = require('../controllers/travel');

// Public trip API (CRUD)
router.get('/trips', ctrlTravel.tripsList);
router.get('/trips/:tripCode', ctrlTravel.tripsFindByCode);
router.post('/trips', ctrlTravel.tripsAddTrip);
router.put('/trips/:tripCode', ctrlTravel.tripsUpdateTrip);
router.delete('/trips/:tripCode', ctrlTravel.tripsDeleteTrip);

module.exports = router;