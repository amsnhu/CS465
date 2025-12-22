// app_api/config/passport.js
const { expressjwt: jwt } = require('express-jwt');

const JWT_SECRET = process.env.JWT_SECRET || 'travlr_secret_key';

const auth = jwt({
    secret: JWT_SECRET,
    algorithms: ['HS256'],
    requestProperty: 'payload' // puts decoded token on req.payload
});

module.exports = { auth };