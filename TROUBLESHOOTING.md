# FitTrack Pro - Troubleshooting Guide

## 🚨 Signup Failed - Common Issues & Solutions

### Issue 1: "Email or username already exists"

**Cause:** You're trying to sign up with an email or username that's already registered.

**Solution:**
- Use a different email address
- Use a different username
- If this is a fresh project, delete `fittrack.db` and restart the server

```bash
# Delete database (fresh start)
rm fittrack.db

# Restart server
npm start
```

---

### Issue 2: "Passwords do not match"

**Cause:** The password and confirm password fields don't match exactly.

**Solution:**
- Ensure both passwords are identical
- Check for extra spaces or typos
- Passwords are case-sensitive

---

### Issue 3: "Password must be at least 6 characters"

**Cause:** Your password is too short.

**Solution:**
- Use at least 6 characters
- Example: `password123` ✓

---

### Issue 4: "All fields are required"

**Cause:** You didn't fill in all mandatory fields.

**Required Fields:**
- ✓ Username
- ✓ Email
- ✓ Password
- ✓ Confirm Password

**Optional Fields:**
- Age
- Height
- Gender

---

### Issue 5: "Network error" or "Signup failed"

**Causes:**
1. Server is not running
2. Wrong port
3. Browser console shows different error

**Solutions:**

Check if server is running:
```bash
# Look for this output:
# 📱 Application: http://localhost:3000
# Ready to accept connections...
```

If not running:
```bash
cd "/Users/krishbeniwal/Desktop/dbms project/fittrack-pro"
npm start
```

Check browser console for real error:
- Open Developer Tools: Press `F12` or `Cmd+Option+I` (Mac)
- Go to Console tab
- Look for red error messages
- Share that error message

---

## 🔍 Debug Checklist

Before trying anything else, verify:

- [ ] Server is running (check terminal output)
- [ ] You can access http://localhost:3000 in browser
- [ ] Browser shows signup page (not error page)
- [ ] All required fields are filled
- [ ] No typos in email
- [ ] Passwords match
- [ ] Email hasn't been used before

---

## 🛠️ Advanced Troubleshooting

### Check Server Logs

When you sign up, watch the server terminal. You should see activity:

```
Good signs:
- No errors
- Queries completing

Bad signs:
- "SQLITE_ERROR"
- "Error in signup"
- "Cannot read property"
```

### Test with Fresh Database

```bash
# 1. Stop server (Ctrl+C)
# 2. Delete database
rm fittrack.db

# 3. Start server
npm start

# 4. Try signup again
```

### Check if Database Exists

```bash
# List files in project folder
ls -la

# You should see fittrack.db after server starts
```

### Verify Database Tables

```bash
# Check if tables were created
sqlite3 fittrack.db ".tables"

# Should show:
# meals  users  weight_logs  workouts
```

---

## 📱 Browser-Specific Issues

### Chrome/Edge
- Clear cache: Settings → Privacy → Clear Browsing Data
- Try incognito mode

### Firefox
- Check console (F12)
- Try private window

### Safari
- Check Develop menu → Web Inspector
- Clear website data: Preferences → Privacy

---

## 🆘 Still Having Issues?

### Step-by-step diagnostic:

**1. Check Server is Running**
```bash
# Terminal should show:
🚀 Initializing database...
✓ Database initialized successfully
📱 Application: http://localhost:3000
```

**2. Test with curl (Mac/Linux)**
```bash
# Test signup
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"password123","confirmPassword":"password123"}'

# Expected response:
# {"message":"Signup successful. Please login."}
```

**3. Check Browser Network Tab**
- Open Developer Tools (F12)
- Go to Network tab
- Try signup
- Click on `/auth/signup` request
- Check Response tab
- You should see the error message

---

## 🔄 Reset Everything

If nothing works, start fresh:

```bash
# 1. Stop server (Ctrl+C in terminal)

# 2. Delete everything
rm fittrack.db
rm -rf node_modules
rm package-lock.json

# 3. Reinstall
npm install

# 4. Start fresh
npm start

# 5. Try signup
```

---

## 📋 Common Error Messages Explained

| Error | Meaning | Fix |
|-------|---------|-----|
| "Email or username already exists" | That email/username is taken | Use different email |
| "Passwords do not match" | You entered different passwords | Make sure both match |
| "Password must be at least 6 characters" | Password too short | Use longer password |
| "All fields are required" | Missing mandatory field | Fill username, email, password |
| "Signup failed: ..." | Database error | Check database exists |
| "Cannot find module" | Missing dependency | Run `npm install` |
| "EADDRINUSE: address already in use :::3000" | Port 3000 occupied | Kill process or use different port |

---

## 🎯 After Successful Signup

Once signup works:
1. You should see "Account created! Redirecting to login..."
2. After 2 seconds, you'll go to login page
3. Use the email and password you just created
4. Login should take you to dashboard

If this doesn't happen, check console for errors.

---

## ✅ Validation Rules

Ensure your input meets these rules:

### Username
- ✓ Any text, minimum 1 character
- ✓ Cannot be duplicate

### Email
- ✓ Valid email format (contain @)
- ✓ Cannot be duplicate

### Password
- ✓ Minimum 6 characters
- ✓ Must match confirm password field

### Age (Optional)
- ✓ Number between 1-120

### Height (Optional)
- ✓ Number in cm (e.g., 170)

### Gender (Optional)
- ✓ Male, Female, or Other

---

## 🆘 Still Stuck?

Try these in order:

1. **Restart Everything**
   - Stop server: Ctrl+C
   - Start again: npm start
   - Wait for "Ready to accept connections"

2. **Clear Browser Data**
   - History/Cache/Cookies for localhost:3000

3. **Check Permissions**
   - Can the project folder write files?
   - Try running from different folder

4. **Update Node.js**
   - Check version: `node --version`
   - Should be 14+
   - Update if needed

5. **Check Internet**
   - Is localhost working?
   - Try: http://localhost:3000

---

## 💾 Database Issues

### Database Won't Initialize

```bash
# Check if fittrack.db exists
ls -la fittrack.db

# If it's corrupted, delete it
rm fittrack.db

# Restart server
npm start

# New database will be created
```

### Lost Data

SQLite stores data in `fittrack.db` file. If you delete it, all data is lost.

**Backup your data:**
```bash
cp fittrack.db fittrack.db.backup
```

---

## 📞 Need More Help?

Check:
1. Browser Developer Console (F12 → Console tab)
2. Server terminal output
3. This troubleshooting guide
4. README.md and VIVA_GUIDE.md

---

**Remember:** Most signup issues are due to:
1. Server not running
2. Email already exists
3. Passwords don't match
4. Network/browser cache issues

Try a fresh database and restart!

