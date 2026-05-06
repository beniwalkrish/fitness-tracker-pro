/**
 * User profile routes
 * Handles user profile data and BMI calculations
 */

const express = require('express');
const router = express.Router();
const { getDatabase } = require('../db/init');
const { runQuery, getRow, getAllRows } = require('../db/helpers');
const { isAuthenticated } = require('./auth');

// GET current user profile
router.get('/me', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    const user = await getRow(
      db,
      'SELECT id, username, email, age, height_cm, gender, created_at FROM users WHERE id = ?',
      [req.session.userId]
    );

    db.close();

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// GET BMI and health metrics
router.get('/metrics', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    
    // Get user info
    const user = await getRow(
      db,
      'SELECT height_cm FROM users WHERE id = ?',
      [req.session.userId]
    );

    // Get current weight
    const currentWeight = await getRow(
      db,
      'SELECT weight_kg FROM weight_logs WHERE user_id = ? ORDER BY log_date DESC LIMIT 1',
      [req.session.userId]
    );

    // Get today's calories
    const today = new Date().toISOString().split('T')[0];
    const caloriesResult = await getRow(
      db,
      'SELECT SUM(calories) as total FROM meals WHERE user_id = ? AND meal_date = ?',
      [req.session.userId, today]
    );

    // Get today's workouts count
    const workoutsResult = await getRow(
      db,
      'SELECT COUNT(*) as count FROM workouts WHERE user_id = ? AND workout_date = ?',
      [req.session.userId, today]
    );

    db.close();

    // Calculate BMI
    let bmi = 0;
    if (user && user.height_cm && currentWeight && currentWeight.weight_kg) {
      const heightInMeters = user.height_cm / 100;
      bmi = (currentWeight.weight_kg / (heightInMeters * heightInMeters)).toFixed(1);
    }

    res.json({
      bmi: bmi || 'N/A',
      currentWeight: currentWeight?.weight_kg || 0,
      height: user?.height_cm || 0,
      todayCalories: caloriesResult?.total || 0,
      todayWorkouts: workoutsResult?.count || 0
    });
  } catch (error) {
    console.error('Error fetching metrics:', error);
    res.status(500).json({ error: 'Failed to fetch metrics' });
  }
});

// PUT update user profile
router.put('/me', isAuthenticated, async (req, res) => {
  try {
    const { age, height, gender } = req.body;
    
    const db = await getDatabase();
    
    await runQuery(
      db,
      'UPDATE users SET age = ?, height_cm = ?, gender = ? WHERE id = ?',
      [age || null, height || null, gender || null, req.session.userId]
    );

    db.close();

    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// GET dashboard summary
router.get('/dashboard/summary', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    
    // Total workouts
    const totalWorkouts = await getRow(
      db,
      'SELECT COUNT(*) as count FROM workouts WHERE user_id = ?',
      [req.session.userId]
    );

    // Total calories logged
    const totalCalories = await getRow(
      db,
      'SELECT SUM(calories) as total FROM meals WHERE user_id = ?',
      [req.session.userId]
    );

    // Get user metrics
    const user = await getRow(
      db,
      'SELECT height_cm FROM users WHERE id = ?',
      [req.session.userId]
    );

    const currentWeight = await getRow(
      db,
      'SELECT weight_kg FROM weight_logs WHERE user_id = ? ORDER BY log_date DESC LIMIT 1',
      [req.session.userId]
    );

    // Today's data
    const today = new Date().toISOString().split('T')[0];
    const todayMeals = await getRow(
      db,
      'SELECT SUM(calories) as total FROM meals WHERE user_id = ? AND meal_date = ?',
      [req.session.userId, today]
    );

    const todayWorkouts = await getRow(
      db,
      'SELECT COUNT(*) as count FROM workouts WHERE user_id = ? AND workout_date = ?',
      [req.session.userId, today]
    );

    db.close();

    // Calculate BMI
    let bmi = 'N/A';
    if (user && user.height_cm && currentWeight && currentWeight.weight_kg) {
      const heightInMeters = user.height_cm / 100;
      bmi = (currentWeight.weight_kg / (heightInMeters * heightInMeters)).toFixed(1);
    }

    res.json({
      totalWorkouts: totalWorkouts.count || 0,
      totalCalories: totalCalories.total || 0,
      bmi,
      currentWeight: currentWeight?.weight_kg || 'N/A',
      todayCalories: todayMeals?.total || 0,
      todayWorkouts: todayWorkouts?.count || 0
    });
  } catch (error) {
    console.error('Error fetching dashboard summary:', error);
    res.status(500).json({ error: 'Failed to fetch summary' });
  }
});

module.exports = router;
