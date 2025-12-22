console.log('DEBUG: app_api/routes/auth loaded');
const express = require('express');
const router = express.Router();
const ctrlAuth = require('../controllers/authentication');

router.post('/login', ctrlAuth.login);
router.post('/register', ctrlAuth.register);

module.exports = router;