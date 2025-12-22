// app_api/routes/index.js
console.log('DEBUG: app_api/routes/index loaded');
const express = require('express');
const router = express.Router();

// mount auth router at /auth so endpoint becomes /api/auth/login
router.use('/auth', require('./auth'));

module.exports = router;