# FitTrack Pro - Comprehensive Fitness Tracking Application

## 📋 Project Overview

FitTrack Pro is a full-stack fitness tracking web application built as a semester-long Database Management System (DBMS) project. The application allows users to track workouts, meals, calories, and weight progress with an intuitive dark-themed interface.

**Built by:** Two Computer Science Students  
**Duration:** One Semester Project  
**Tech Stack:** Node.js, Express.js, SQLite, Vanilla JavaScript, HTML/CSS

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation & Execution

```bash
# Navigate to project directory
cd fittrack-pro

# Install dependencies
npm install

# Start the application
npm start
```

The application will automatically:
1. Initialize the SQLite database
2. Create all necessary tables with proper schema
3. Start the server on `http://localhost:3000`

**That's it! No configuration needed.**

---

## 📁 Project Structure

```
fittrack-pro/
├── src/
│   ├── server.js              # Main Express server
│   ├── db/
│   │   ├── init.js            # Database initialization & schema
│   │   └── helpers.js         # Database query helper functions
│   └── routes/
│       ├── auth.js            # Authentication routes
│       ├── workouts.js        # Workout CRUD routes
│       ├── meals.js           # Meals/Calories CRUD routes
│       ├── weight.js          # Weight tracking CRUD routes
│       └── users.js           # User profile & metrics routes
├── public/
│   ├── index.html             # Main entry point
│   ├── login.html             # Login page
│   ├── signup.html            # Registration page
│   ├── dashboard.html         # Main dashboard with charts
│   ├── workouts.html          # Workouts management page
│   ├── meals.html             # Calories/Meals tracking page
│   ├── weight.html            # Weight tracking page
│   ├── profile.html           # User profile page
│   ├── sidebar.html           # Reusable sidebar component
│   ├── 404.html               # Error page
│   ├── css/
│   │   └── style.css          # Global styles (dark theme)
│   └── js/
│       └── sidebar.js         # Sidebar loader
├── fittrack.db                # SQLite database (auto-created)
├── package.json               # Project dependencies
└── README.md                  # This file
```

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  age INTEGER,
  height_cm REAL,
  gender TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Workouts Table
```sql
CREATE TABLE workouts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  exercise_name TEXT NOT NULL,
  sets INTEGER NOT NULL,
  reps INTEGER NOT NULL,
  weight_kg REAL,
  workout_date DATE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)
```

### Meals Table
```sql
CREATE TABLE meals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  meal_name TEXT NOT NULL,
  calories INTEGER NOT NULL,
  meal_date DATE NOT NULL,
  meal_type TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)
```

### Weight Logs Table
```sql
CREATE TABLE weight_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  weight_kg REAL NOT NULL,
  log_date DATE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)
```

**Key Database Features:**
- Foreign keys with CASCADE delete for data integrity
- Indexes on user_id and dates for query optimization
- PRAGMA foreign_keys enabled
- Date-based filtering support

---

## 📡 API Routes

### Authentication Routes (`/auth`)
- `GET /auth/login` - Login page
- `GET /auth/signup` - Signup page
- `POST /auth/signup` - Create new user
- `POST /auth/login` - Login user
- `GET /auth/logout` - Logout user

### Workout Routes (`/api/workouts`)
- `GET /api/workouts` - Get all workouts
- `GET /api/workouts/today` - Get today's workouts
- `GET /api/workouts/stats` - Get workout statistics
- `POST /api/workouts` - Add new workout
- `PUT /api/workouts/:id` - Update workout
- `DELETE /api/workouts/:id` - Delete workout

### Meals Routes (`/api/meals`)
- `GET /api/meals` - Get all meals
- `GET /api/meals/today` - Get today's meals & total calories
- `GET /api/meals/stats` - Get calorie statistics
- `GET /api/meals/trend` - Get 30-day calorie trend
- `POST /api/meals` - Add new meal
- `PUT /api/meals/:id` - Update meal
- `DELETE /api/meals/:id` - Delete meal

### Weight Routes (`/api/weight`)
- `GET /api/weight` - Get all weight logs
- `GET /api/weight/progress` - Get 30-day progress
- `GET /api/weight/stats` - Get weight statistics
- `POST /api/weight` - Add weight log
- `PUT /api/weight/:id` - Update weight log
- `DELETE /api/weight/:id` - Delete weight log

### User Routes (`/api/users`)
- `GET /api/users/me` - Get current user profile
- `GET /api/users/metrics` - Get BMI and health metrics
- `PUT /api/users/me` - Update user profile
- `GET /api/users/dashboard/summary` - Get dashboard summary

---

## 🎨 UI/UX Features

### Design Principles
- **Dark Theme:** Reduced eye strain, modern aesthetic
- **Glassmorphism:** Frosted glass effect with backdrop blur
- **Responsive:** Works on desktop, tablet, and mobile
- **Smooth Animations:** Subtle transitions and hover effects
- **Color Scheme:**
  - Primary: Indigo (#6366f1)
  - Secondary: Purple (#8b5cf6)
  - Accent: Pink (#ec4899)
  - Success: Green (#10b981)
  - Danger: Red (#ef4444)

### Key Pages
1. **Login/Signup** - Clean authentication interface
2. **Dashboard** - Overview with charts and today's activity
3. **Workouts** - Manage exercises with CRUD operations
4. **Meals** - Track daily calorie intake
5. **Weight** - Monitor weight progress with charts
6. **Profile** - User settings and health metrics

---

## 🔐 Authentication & Security

- Session-based authentication using express-session
- Password hashing (Base64 for simplicity - use bcrypt in production)
- Secure cookie configuration (httpOnly, maxAge)
- Protected routes with middleware
- SQL injection prevention through parameterized queries

---

## 📊 CRUD Operations

### Create (POST)
```javascript
// Example: Add workout
POST /api/workouts
{
  "exerciseName": "Bench Press",
  "sets": 3,
  "reps": 10,
  "weight": 80,
  "workoutDate": "2024-05-06"
}
```

### Read (GET)
```javascript
// Get all workouts
GET /api/workouts

// Get specific stats
GET /api/workouts/stats
```

### Update (PUT)
```javascript
// Update workout by ID
PUT /api/workouts/1
{
  "exerciseName": "Bench Press",
  "sets": 4,
  "reps": 8,
  "weight": 85,
  "workoutDate": "2024-05-06"
}
```

### Delete (DELETE)
```javascript
// Delete workout
DELETE /api/workouts/1
```

---

## 🏗️ Architecture

### Frontend
- Vanilla JavaScript (no frameworks)
- Fetch API for HTTP requests
- Chart.js for visualizations
- CSS Grid and Flexbox for layouts
- Modal dialogs for forms

### Backend
- Express.js server
- RESTful API design
- Middleware for authentication
- Error handling & validation
- Asynchronous operations with Promises

### Database
- SQLite for local persistence
- No external database server needed
- Automatic schema initialization
- Data integrity with foreign keys

---

## 🔄 Data Flow

1. **User Registration** → Data stored in users table → Session created
2. **Workout Entry** → User adds exercise → Stored in workouts table → Chart updated
3. **Meal Logging** → User logs meal → Calories summed → Dashboard updated
4. **Weight Tracking** → User logs weight → Stored in weight_logs → Progress chart shows trend

---

## 💡 Key Functions & Modules

### Database Helpers (`src/db/helpers.js`)
```javascript
runQuery(db, sql, params)     // Execute INSERT/UPDATE/DELETE
getRow(db, sql, params)       // Fetch single record
getAllRows(db, sql, params)   // Fetch multiple records
```

### Authentication Middleware
```javascript
isAuthenticated(req, res, next)  // Protect routes
isNotAuthenticated(req, res, next) // Redirect if logged in
```

### Calculation Functions
- **BMI Calculation:** `weight_kg / (height_m * height_m)`
- **Calorie Summation:** Sum of daily meal calories
- **Weight Change:** Current - Initial weight

---

## 📈 Features Implemented

✅ User Authentication (Signup/Login)
✅ Workout Tracking (Add, Edit, Delete)
✅ Meal/Calorie Tracking
✅ Weight Monitoring with Charts
✅ BMI Calculation
✅ Dashboard with Statistics
✅ Dark Theme with Glassmorphism
✅ Responsive Design
✅ Session Management
✅ Data Validation
✅ Error Handling
✅ 30-day Progress Charts
✅ Date Filtering
✅ User Profiles

---

## 🚨 Common Issues & Solutions

### Issue: "Cannot find module 'sqlite3'"
**Solution:** Run `npm install` again

### Issue: Database file not created
**Solution:** Check if /fittrack-pro directory has write permissions

### Issue: Session not persisting
**Solution:** Ensure cookies are enabled in browser

### Issue: Charts not loading
**Solution:** Check if Chart.js CDN is accessible

---

## 📝 Testing

### Test User Credentials
```
Email: test@example.com
Password: password123
```

### Test Workflow
1. Sign up with new account
2. Add profile information (height, age, gender)
3. Log a workout
4. Log a meal
5. Log weight
6. View dashboard and charts
7. Check calculations (BMI, calories)

---

## 🔧 Production Considerations

For deployment, consider:
- Use bcrypt for password hashing
- Move session secret to environment variables
- Enable HTTPS/SSL
- Use connection pooling for database
- Implement rate limiting
- Add comprehensive logging
- Use environment-specific configurations
- Add input sanitization

---

## 👥 Contributing

This is a semester project. For modifications:
1. Test all CRUD operations
2. Update database schema if needed
3. Document API changes
4. Test on different browsers

---

## 📞 Support

For issues or questions:
- Check error messages in browser console
- Verify all dependencies are installed
- Ensure Node.js version compatibility
- Check database file permissions

---

## 📄 License

MIT License - Feel free to use for educational purposes.

---

## 🎓 Learning Outcomes

Students will learn:
- Full-stack web development
- REST API design
- SQLite database management
- Session-based authentication
- Frontend-backend integration
- Data visualization with charts
- Responsive web design
- Error handling and validation
- Project structure and organization

---

**Last Updated:** May 2026  
**Version:** 1.0.0
