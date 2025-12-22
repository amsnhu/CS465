const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const hbs = require('hbs');

// Connect to MongoDB and register app_server models (Trips)
require('./app_server/models/db');

// Register User model for Module 7 auth
require('./app_api/models/users');

// Routers
const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');
// Module 7 auth router (will be mounted below)
const apiAuthRouter = require('./app_api/routes/index');

const app = express();

// ---------------------
// View engine setup
// ---------------------
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// ---------------------
// Middleware
// ---------------------
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ---------------------
// Routes
// ---------------------
app.use('/', indexRouter);        // customer-facing pages
app.use('/api', apiAuthRouter);   // /api/auth/...
app.use('/api', travelRouter);    // /api/trips (and later protected routes)

// ---------------------
// Error handling
// ---------------------
app.use((req, res, next) => {
    next(createError(404));
});

app.use((err, req, res, next) => {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    res.status(err.status || 500);
    res.render('error');
});

module.exports = app;