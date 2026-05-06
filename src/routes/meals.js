/**
 * Meals/Calories routes
 * Handles CRUD operations for meals and calorie tracking
 */

const express = require('express');
const router = express.Router();
const { getDatabase } = require('../db/init');
const { runQuery, getRow, getAllRows } = require('../db/helpers');
const { isAuthenticated } = require('./auth');

// GET all meals for user
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    const meals = await getAllRows(
      db,
      'SELECT * FROM meals WHERE user_id = ? ORDER BY meal_date DESC',
      [req.session.userId]
    );
    db.close();
    res.json(meals);
  } catch (error) {
    console.error('Error fetching meals:', error);
    res.status(500).json({ error: 'Failed to fetch meals' });
  }
});

// GET calories for today
router.get('/today', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    const today = new Date().toISOString().split('T')[0];
    
    const meals = await getAllRows(
      db,
      'SELECT * FROM meals WHERE user_id = ? AND meal_date = ? ORDER BY created_at DESC',
      [req.session.userId, today]
    );

    // Sum total calories
    const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);

    db.close();
    
    res.json({
      meals,
      totalCalories
    });
  } catch (error) {
    console.error('Error fetching today meals:', error);
    res.status(500).json({ error: 'Failed to fetch meals' });
  }
});

// GET calorie statistics
router.get('/stats', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    
    // Average daily calories this month
    const avgCalories = await getRow(
      db,
      `SELECT AVG(daily_total) as avg FROM (
        SELECT SUM(calories) as daily_total FROM meals 
        WHERE user_id = ? AND strftime('%Y-%m', meal_date) = strftime('%Y-%m', 'now')
        GROUP BY meal_date
      )`,
      [req.session.userId]
    );

    // Total meals this month
    const totalMeals = await getRow(
      db,
      `SELECT COUNT(*) as count FROM meals 
       WHERE user_id = ? AND strftime('%Y-%m', meal_date) = strftime('%Y-%m', 'now')`,
      [req.session.userId]
    );

    db.close();

    res.json({
      avgDailyCalories: Math.round(avgCalories.avg || 0),
      totalMeals: totalMeals.count
    });
  } catch (error) {
    console.error('Error fetching calorie stats:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// GET calorie trend data (for charts)
router.get('/trend', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    
    // Get last 30 days of calorie data
    const trendData = await getAllRows(
      db,
      `SELECT meal_date, SUM(calories) as total_calories 
       FROM meals 
       WHERE user_id = ? AND meal_date >= date('now', '-30 days')
       GROUP BY meal_date
       ORDER BY meal_date ASC`,
      [req.session.userId]
    );

    db.close();
    
    res.json(trendData);
  } catch (error) {
    console.error('Error fetching calorie trend:', error);
    res.status(500).json({ error: 'Failed to fetch trend data' });
  }
});

// POST new meal
router.post('/', isAuthenticated, async (req, res) => {
  try {
    const { mealName, calories, mealDate, mealType } = req.body;

    // Validation
    if (!mealName || !calories || !mealDate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const db = await getDatabase();
    const result = await runQuery(
      db,
      `INSERT INTO meals (user_id, meal_name, calories, meal_date, meal_type)
       VALUES (?, ?, ?, ?, ?)`,
      [req.session.userId, mealName, calories, mealDate, mealType || null]
    );

    db.close();

    res.status(201).json({ 
      message: 'Meal added successfully',
      id: result.id
    });
  } catch (error) {
    console.error('Error adding meal:', error);
    res.status(500).json({ error: 'Failed to add meal' });
  }
});

// PUT update meal
router.put('/:id', isAuthenticated, async (req, res) => {
  try {
    const { mealName, calories, mealDate, mealType } = req.body;
    const mealId = req.params.id;

    // Validation
    if (!mealName || !calories || !mealDate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const db = await getDatabase();

    // Check if meal belongs to user
    const meal = await getRow(
      db,
      'SELECT id FROM meals WHERE id = ? AND user_id = ?',
      [mealId, req.session.userId]
    );

    if (!meal) {
      db.close();
      return res.status(404).json({ error: 'Meal not found' });
    }

    // Update meal
    await runQuery(
      db,
      `UPDATE meals SET meal_name = ?, calories = ?, meal_date = ?, meal_type = ?
       WHERE id = ?`,
      [mealName, calories, mealDate, mealType || null, mealId]
    );

    db.close();

    res.json({ message: 'Meal updated successfully' });
  } catch (error) {
    console.error('Error updating meal:', error);
    res.status(500).json({ error: 'Failed to update meal' });
  }
});

// DELETE meal
router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    const mealId = req.params.id;
    const db = await getDatabase();

    // Check if meal belongs to user
    const meal = await getRow(
      db,
      'SELECT id FROM meals WHERE id = ? AND user_id = ?',
      [mealId, req.session.userId]
    );

    if (!meal) {
      db.close();
      return res.status(404).json({ error: 'Meal not found' });
    }

    // Delete meal
    await runQuery(db, 'DELETE FROM meals WHERE id = ?', [mealId]);

    db.close();

    res.json({ message: 'Meal deleted successfully' });
  } catch (error) {
    console.error('Error deleting meal:', error);
    res.status(500).json({ error: 'Failed to delete meal' });
  }
});

module.exports = router;
