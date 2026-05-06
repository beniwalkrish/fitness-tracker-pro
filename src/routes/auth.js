/**
 * Authentication routes
 * Handles user signup, login, logout, and session management
 */

const express = require('express');
const router = express.Router();
const { getDatabase } = require('../db/init');
const { runQuery, getRow } = require('../db/helpers');

// Middleware to check if user is authenticated
function isAuthenticated(req, res, next) {
  if (req.session && req.session.userId) {
    next();
  } else {
    res.redirect('/auth/login');
  }
}

// Middleware to redirect if already logged in (for GET requests only)
function isNotAuthenticated(req, res, next) {
  if (req.session && req.session.userId) {
    // For GET requests, redirect to dashboard
    if (req.method === 'GET') {
      res.redirect('/dashboard');
    } else {
      // For POST requests, allow to proceed (will fail if already has session)
      next();
    }
  } else {
    next();
  }
}

// GET login page
router.get('/login', isNotAuthenticated, (req, res) => {
  res.sendFile(require('path').join(__dirname, '../../public/login.html'));
});

// GET signup page
router.get('/signup', isNotAuthenticated, (req, res) => {
  res.sendFile(require('path').join(__dirname, '../../public/signup.html'));
});

// POST signup
router.post('/signup', async (req, res) => {
  try {
    const { username, email, password, confirmPassword, age, height, gender } = req.body;

    // Validation
    if (!username || !email || !password || !confirmPassword) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    const db = await getDatabase();

    // Check if user already exists
    const existingUser = await getRow(db, 'SELECT id FROM users WHERE email = ? OR username = ?', [email, username]);
    if (existingUser) {
      db.close();
      return res.status(400).json({ error: 'Email or username already exists' });
    }

    // Simple password hashing (in production, use bcrypt)
    const hashedPassword = Buffer.from(password).toString('base64');

    // Create user
    await runQuery(db, `
      INSERT INTO users (username, email, password, age, height_cm, gender)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [username, email, hashedPassword, age || null, height || null, gender || null]);

    db.close();

    res.status(201).json({ message: 'Signup successful. Please login.' });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Signup failed: ' + error.message });
  }
});

// POST login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const db = await getDatabase();

    // Get user by email
    const user = await getRow(db, 'SELECT id, username, password FROM users WHERE email = ?', [email]);

    db.close();

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check password
    const hashedPassword = Buffer.from(password).toString('base64');
    if (user.password !== hashedPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Create session
    req.session.userId = user.id;
    req.session.username = user.username;

    res.json({ message: 'Login successful', userId: user.id });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed: ' + error.message });
  }
});

// GET logout
router.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    res.redirect('/auth/login');
  });
});

// Export router and middleware
module.exports = {
  router,
  isAuthenticated
};
