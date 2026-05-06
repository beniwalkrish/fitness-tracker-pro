/**
 * FitTrack Pro - Main Server File
 * Express.js server setup with routes and middleware
 */

const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const { initializeDatabase } = require('./db/init');
const { router: authRouter } = require('./routes/auth');
const workoutsRouter = require('./routes/workouts');
const mealsRouter = require('./routes/meals');
const weightRouter = require('./routes/weight');
const usersRouter = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// Session configuration
app.use(session({
  secret: 'fittrack-pro-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false, 
    httpOnly: true, 
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Static files
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/auth', authRouter);
app.use('/api/workouts', workoutsRouter);
app.use('/api/meals', mealsRouter);
app.use('/api/weight', weightRouter);
app.use('/api/users', usersRouter);

// Home route
app.get('/', (req, res) => {
  if (req.session && req.session.userId) {
    res.redirect('/dashboard');
  } else {
    res.redirect('/auth/login');
  }
});

// Dashboard route
app.get('/dashboard', (req, res) => {
  if (req.session && req.session.userId) {
    res.sendFile(path.join(__dirname, '../public/dashboard.html'));
  } else {
    res.redirect('/auth/login');
  }
});

// Workouts page
app.get('/workouts', (req, res) => {
  if (req.session && req.session.userId) {
    res.sendFile(path.join(__dirname, '../public/workouts.html'));
  } else {
    res.redirect('/auth/login');
  }
});

// Meals page
app.get('/meals', (req, res) => {
  if (req.session && req.session.userId) {
    res.sendFile(path.join(__dirname, '../public/meals.html'));
  } else {
    res.redirect('/auth/login');
  }
});

// Weight page
app.get('/weight', (req, res) => {
  if (req.session && req.session.userId) {
    res.sendFile(path.join(__dirname, '../public/weight.html'));
  } else {
    res.redirect('/auth/login');
  }
});

// Profile page
app.get('/profile', (req, res) => {
  if (req.session && req.session.userId) {
    res.sendFile(path.join(__dirname, '../public/profile.html'));
  } else {
    res.redirect('/auth/login');
  }
});

// Error handler for 404
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '../public/404.html'));
});

// Initialize database and start server
async function startServer() {
  try {
    console.log('🚀 Initializing database...');
    await initializeDatabase();
    console.log('✓ Database initialized successfully\n');
    
    app.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════╗
║     FitTrack Pro Server Started        ║
╚════════════════════════════════════════╝

📱 Application: http://localhost:${PORT}
🗄️  Database: SQLite (fittrack.db)
🔧 Environment: Development

Ready to accept connections...
      `);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

module.exports = app;
