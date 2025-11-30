const express = require('express');
const router = express.Router();

// Controllers
const mainController = require('../controllers/main');
const travelController = require('../controllers/travel');

// Routes
router.get('/', mainController.index);
router.get('/travel', travelController.travelList);

module.exports = router;