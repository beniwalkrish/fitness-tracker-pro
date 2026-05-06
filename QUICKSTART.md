  # FitTrack Pro - Quick Start Guide

## ⚡ Start Here - 3 Simple Steps

### Step 1: Install Dependencies
```bash
npm install
```
Wait for installation to complete. This downloads Node.js packages needed for the app.

### Step 2: Start the Server
```bash
npm start
```
You should see:
```
✓ Database initialized successfully
🚀 FitTrack Pro Server Started
📱 Application: http://localhost:3000
```

### Step 3: Open in Browser
Go to: **http://localhost:3000**

---

## 👤 Create Your Account

1. Click "Create Account" on signup page
2. Fill in:
   - **Username:** Any name (e.g., john_doe)
   - **Email:** Any email (e.g., user@example.com)
   - **Password:** At least 6 characters
   - **Age, Height, Gender:** Optional (but needed for BMI)
3. Click "Create Account"
4. Login with your email and password

---

## 📱 Using the App

### Dashboard
- See your total workouts, calories, BMI
- View charts of your workout frequency and calorie trends
- See today's activity

### Add Workout
1. Go to "Workouts" → Click "+ Add Workout"
2. Enter:
   - Exercise name (e.g., "Bench Press")
   - Sets (e.g., 3)
   - Reps (e.g., 10)
   - Weight in kg (optional)
   - Date
3. Click "Save Workout"

### Log Meal
1. Go to "Meals" → Click "+ Add Meal"
2. Enter:
   - Meal name (e.g., "Chicken Salad")
   - Calories (e.g., 500)
   - Meal type (optional)
   - Date
3. Click "Save Meal"

### Record Weight
1. Go to "Weight" → Click "+ Log Weight"
2. Enter:
   - Weight in kg (e.g., 75)
   - Date
3. Click "Save Weight"
4. See weight progress chart

### View Profile
1. Go to "Profile"
2. Update age, height, gender for BMI calculation
3. See BMI and other metrics
4. Click "Logout" to sign out

---

## 🐛 Troubleshooting

### "Cannot find module" error
```bash
npm install
```

### "Port 3000 already in use"
The app is already running or another app uses port 3000. Try:
```bash
# Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Or just wait and start after closing the other app
```

### Database not created
Check if folder is writable. Database file (fittrack.db) should appear in the fittrack-pro folder.

### Charts not showing
Refresh browser (Ctrl+R or Cmd+R)

---

## 🎯 Test Workflow

Try this to see all features:

```
1. Signup → Create account
2. Update Profile → Add height, age
3. Add Workout → Log an exercise
4. Add Meal → Log breakfast, lunch, dinner
5. Add Weight → Log your current weight
6. View Dashboard → See charts and stats
7. Edit Items → Change a workout
8. Delete Items → Remove a meal
9. Check Charts → Visualizations update
10. Logout → Test login again
```

---

## 📚 Project Structure

```
src/                    - Backend code (server, database, routes)
public/                 - Frontend code (HTML, CSS, JavaScript)
fittrack.db            - Database file (created automatically)
package.json           - Project dependencies
README.md              - Full documentation
VIVA_GUIDE.md         - Interview preparation guide
```

---

## 🔒 Demo Credentials

After signup, use those credentials to login anytime.

---

## 📖 Learn More

- **README.md** - Complete documentation
- **VIVA_GUIDE.md** - How to explain your project to professors

---

## ✨ That's It!

You're ready to use FitTrack Pro. Have fun tracking your fitness journey! 💪

