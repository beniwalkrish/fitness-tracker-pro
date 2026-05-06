# FitTrack Pro - Complete Setup & Usage Guide

## 📦 Installation (One Time Only)

### On Mac/Linux:

```bash
# Navigate to project
cd "/Users/krishbeniwal/Desktop/dbms project/fittrack-pro"

# Install all dependencies
npm install

# This downloads required packages and may take 1-2 minutes
```

### Expected Output:
```
added 198 packages in 10s
```

---

## 🚀 Running the Application

### Start Server:
```bash
npm start
```

### Expected Output:
```
🚀 Initializing database...
✓ Database initialized successfully

╔════════════════════════════════════════╗
║     FitTrack Pro Server Started        ║
╚════════════════════════════════════════╝

📱 Application: http://localhost:3000
🗄️  Database: SQLite (fittrack.db)
🔧 Environment: Development

Ready to accept connections...
```

### Open in Browser:
```
http://localhost:3000
```

---

## 👤 First Time Setup

### 1. Sign Up

Navigate to signup page. Fill in:

**Required:**
- Username: `demo_user` (or any name)
- Email: `demo@example.com` (use unique email)
- Password: `password123` (min 6 characters)
- Confirm Password: `password123` (must match)

**Optional (but recommended for BMI):**
- Age: `25`
- Height: `175` (in cm)
- Gender: `Male/Female/Other`

Click "Create Account"

### 2. Login

After signup, you're redirected to login. Use credentials:
- Email: `demo@example.com`
- Password: `password123`

Click "Sign In"

### 3. Explore Dashboard

You're now logged in! You see:
- Dashboard with stats
- Sidebar with navigation
- User profile section

---

## 📊 Using Features

### Add a Workout

1. Click "🏋️ Workouts" in sidebar
2. Click "+ Add Workout"
3. Fill form:
   - Exercise Name: `Bench Press`
   - Sets: `3`
   - Reps: `10`
   - Weight: `80` (optional)
   - Workout Date: Today's date
4. Click "Save Workout"

### Log a Meal

1. Click "🍎 Meals" in sidebar
2. Click "+ Add Meal"
3. Fill form:
   - Meal Name: `Grilled Chicken`
   - Calories: `500`
   - Meal Type: `Lunch` (optional)
   - Date: Today's date
4. Click "Save Meal"

### Record Weight

1. Click "⚖️ Weight" in sidebar
2. Click "+ Log Weight"
3. Fill form:
   - Weight: `75` (in kg)
   - Date: Today's date
4. Click "Save Weight"

### View Profile

1. Click "👤 Profile" in sidebar
2. Update your profile information
3. See calculated BMI and metrics

---

## 📈 Dashboard Features

### What You See:

1. **Stats Cards**
   - Total Workouts: All time
   - Total Calories: All time
   - BMI: Calculated from weight and height
   - Current Weight: Latest logged weight

2. **Charts**
   - Workout Frequency: Bar chart (last 7 days)
   - Calorie Trend: Line chart (last 30 days)

3. **Today's Activity**
   - Workouts done today
   - Calories eaten today

4. **Recent Workouts**
   - Last 5 workouts logged

---

## 🔐 Security Features

### Your Data is Protected

- ✓ Only you can see your data
- ✓ Each page checks if you're logged in
- ✓ Database filters by your user ID
- ✓ Sessions expire after 24 hours
- ✓ Passwords are hashed

### Logout

Click "Logout" button in sidebar. You'll return to login page.

---

## 💾 Database

### SQLite Database File

Location: `fittrack.db` (in project root)

This file contains:
- User accounts
- Workouts
- Meals
- Weight logs

**Important:**
- Database is created automatically when you start the server
- Never commit `fittrack.db` to git (it's in .gitignore)
- Backup this file if you want to save data

---

## 📱 Mobile Usage

The app works on mobile devices!

1. Start server as normal
2. On mobile, visit: `http://YOUR_COMPUTER_IP:3000`
   - Find your computer IP: `ifconfig | grep inet`
   - Example: `http://192.168.1.5:3000`

---

## 🐛 Troubleshooting

### Problem: "Signup Failed"

**Try:**
1. Ensure email is unique (haven't used before)
2. Check passwords match exactly
3. Make sure all required fields are filled

### Problem: "Can't reach http://localhost:3000"

**Try:**
1. Check if server is running (look at terminal)
2. Start server: `npm start`
3. Wait for "Ready to accept connections"
4. Refresh browser

### Problem: "Port 3000 already in use"

**Try:**
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Then start server again
npm start
```

### Problem: "Cannot find module"

**Try:**
```bash
# Reinstall dependencies
npm install
```

See **TROUBLESHOOTING.md** for more help.

---

## 📚 Project Structure

```
fittrack-pro/
├── src/                  ← Server code
│   ├── server.js        ← Starts application
│   ├── db/
│   │   ├── init.js      ← Database setup
│   │   └── helpers.js   ← Database helpers
│   └── routes/          ← API endpoints
│
├── public/              ← Website code
│   ├── *.html          ← Web pages
│   ├── css/style.css   ← Styling
│   └── js/sidebar.js   ← Sidebar logic
│
├── fittrack.db         ← Data file (auto-created)
├── package.json        ← Dependencies list
└── README.md           ← Full documentation
```

---

## 🎯 Learning Outcomes

Using this project, you learn:

- ✓ Full-stack development (frontend + backend)
- ✓ REST APIs and HTTP requests
- ✓ SQLite database design
- ✓ User authentication
- ✓ Session management
- ✓ CRUD operations
- ✓ Data visualization with charts
- ✓ Responsive web design

---

## 📖 Additional Documentation

- **README.md** - Complete project documentation
- **VIVA_GUIDE.md** - How to explain project to professors
- **QUICKSTART.md** - 3-step quick start
- **TROUBLESHOOTING.md** - Fix common issues

---

## ✨ Tips & Best Practices

### Backup Your Data
```bash
# Keep a backup of your data
cp fittrack.db fittrack.db.backup
```

### Test with Sample Data
```
Suggested test data:
- 5-7 workouts
- 3 meals per day (for 2-3 days)
- 3-5 weight entries (different dates)
```

### Explore All Features
- Add and edit workouts
- Delete a meal
- Update weight multiple times (see chart)
- Check charts on dashboard
- Update profile information

---

## 🔄 Daily Usage Workflow

### Morning
1. Open browser: `http://localhost:3000`
2. Login with credentials
3. View dashboard
4. Check BMI and today's stats

### Throughout Day
1. Log workouts after exercise
2. Log meals as you eat
3. View calories for the day

### Evening
1. Log weight before bed
2. Check progress charts
3. Plan next day's workouts

---

## 🛑 Stopping the Server

### In Terminal
```bash
# Press Ctrl+C to stop the server
```

### Restarting
```bash
# Simply run again
npm start
```

---

## 🚀 Next Steps

1. **Start server**: `npm start`
2. **Visit**: http://localhost:3000
3. **Sign up** with an email and password
4. **Login** with credentials
5. **Add sample data** (workouts, meals, weight)
6. **Explore** all features
7. **Check charts** on dashboard

---

## 📞 Quick Reference Commands

```bash
# Install (one time)
npm install

# Start server
npm start

# Stop server (in terminal)
Ctrl+C

# Check Node version
node --version

# Check npm version
npm --version

# Delete database (fresh start)
rm fittrack.db
```

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Server starts without errors
- [ ] Can access http://localhost:3000
- [ ] Can create new account
- [ ] Can login successfully
- [ ] Can see dashboard
- [ ] Can add workout
- [ ] Can add meal
- [ ] Can log weight
- [ ] Charts display data
- [ ] Can logout

---

## 🎉 You're Ready!

You now have a fully functional fitness tracking application!

**Start tracking your fitness journey with FitTrack Pro! 💪**

---

**Questions? Check TROUBLESHOOTING.md or README.md**

