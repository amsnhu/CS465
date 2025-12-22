// app_api/controllers/authentication.js
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const User = mongoose.model('User');

// Keep secret in env in production
const JWT_SECRET = process.env.JWT_SECRET || 'travlr_secret_key';
const JWT_EXPIRES_IN = '1h';

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    // Try to find user in DB
    const user = await User.findOne({ email: email.toLowerCase() }).exec();

    // If user found verify password
    if (user && user.validPassword(password)) {
      const payload = { _id: user._id, email: user.email, name: user.name };
      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
      return res.status(200).json({ token, user: { email: user.email, name: user.name } });
    }

    // Fallback test admin credentials for local testing (Module 7 quick test)
    if (email.toLowerCase() === 'admin@travlr.com' && password === 'password') {
      const payload = { email: 'admin@travlr.com', name: 'Admin' };
      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
      return res.status(200).json({ token, user: { email: 'admin@travlr.com', name: 'Admin' } });
    }

    // Invalid credentials
    return res.status(401).json({ message: 'Invalid email or password.' });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Server error during login.' });
  }
};

const register = async (req, res) => {
  try {
    const { email, name, password } = req.body;
    if (!email || !name || !password) {
      return res.status(400).json({ message: 'Email, name and password are required.' });
    }

    const existing = await User.findOne({ email: email.toLowerCase() }).exec();
    if (existing) {
      return res.status(409).json({ message: 'Email already registered.' });
    }

    const newUser = new User({
      email: email.toLowerCase(),
      name,
    });
    newUser.setPassword(password);
    await newUser.save();

    return res.status(201).json({ email: newUser.email, name: newUser.name });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ message: 'Server error during registration.' });
  }
};

module.exports = {
  login,
  register
};