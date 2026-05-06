/**
 * Workout routes
 * Handles CRUD operations for workouts
 */

const express = require('express');
const router = express.Router();
const { getDatabase } = require('../db/init');
const { runQuery, getRow, getAllRows } = require('../db/helpers');
const { isAuthenticated } = require('./auth');

// GET all workouts for user
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    const workouts = await getAllRows(
      db,
      'SELECT * FROM workouts WHERE user_id = ? ORDER BY workout_date DESC',
      [req.session.userId]
    );
    db.close();
    res.json(workouts);
  } catch (error) {
    console.error('Error fetching workouts:', error);
    res.status(500).json({ error: 'Failed to fetch workouts' });
  }
});

// GET workouts for current date (for dashboard)
router.get('/today', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    const today = new Date().toISOString().split('T')[0];
    
    const workouts = await getAllRows(
      db,
      'SELECT * FROM workouts WHERE user_id = ? AND workout_date = ? ORDER BY created_at DESC',
      [req.session.userId, today]
    );
    db.close();
    res.json(workouts);
  } catch (error) {
    console.error('Error fetching today workouts:', error);
    res.status(500).json({ error: 'Failed to fetch workouts' });
  }
});

// GET workout statistics
router.get('/stats', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    
    // Total workouts
    const totalWorkouts = await getRow(
      db,
      'SELECT COUNT(*) as count FROM workouts WHERE user_id = ?',
      [req.session.userId]
    );

    // Workouts this month
    const monthWorkouts = await getRow(
      db,
      `SELECT COUNT(*) as count FROM workouts 
       WHERE user_id = ? AND strftime('%Y-%m', workout_date) = strftime('%Y-%m', 'now')`,
      [req.session.userId]
    );

    // Most frequent exercise
    const frequentExercise = await getRow(
      db,
      `SELECT exercise_name, COUNT(*) as count FROM workouts 
       WHERE user_id = ? GROUP BY exercise_name ORDER BY count DESC LIMIT 1`,
      [req.session.userId]
    );

    db.close();

    res.json({
      totalWorkouts: totalWorkouts.count,
      monthWorkouts: monthWorkouts.count,
      frequentExercise: frequentExercise ? frequentExercise.exercise_name : 'N/A'
    });
  } catch (error) {
    console.error('Error fetching workout stats:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// POST new workout
router.post('/', isAuthenticated, async (req, res) => {
  try {
    const { exerciseName, sets, reps, weight, workoutDate } = req.body;

    // Validation
    if (!exerciseName || !sets || !reps || !workoutDate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const db = await getDatabase();
    const result = await runQuery(
      db,
      `INSERT INTO workouts (user_id, exercise_name, sets, reps, weight_kg, workout_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.session.userId, exerciseName, sets, reps, weight || null, workoutDate]
    );

    db.close();

    res.status(201).json({ 
      message: 'Workout added successfully',
      id: result.id
    });
  } catch (error) {
    console.error('Error adding workout:', error);
    res.status(500).json({ error: 'Failed to add workout' });
  }
});

// PUT update workout
router.put('/:id', isAuthenticated, async (req, res) => {
  try {
    const { exerciseName, sets, reps, weight, workoutDate } = req.body;
    const workoutId = req.params.id;

    // Validation
    if (!exerciseName || !sets || !reps || !workoutDate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const db = await getDatabase();

    // Check if workout belongs to user
    const workout = await getRow(
      db,
      'SELECT id FROM workouts WHERE id = ? AND user_id = ?',
      [workoutId, req.session.userId]
    );

    if (!workout) {
      db.close();
      return res.status(404).json({ error: 'Workout not found' });
    }

    // Update workout
    await runQuery(
      db,
      `UPDATE workouts SET exercise_name = ?, sets = ?, reps = ?, weight_kg = ?, workout_date = ?
       WHERE id = ?`,
      [exerciseName, sets, reps, weight || null, workoutDate, workoutId]
    );

    db.close();

    res.json({ message: 'Workout updated successfully' });
  } catch (error) {
    console.error('Error updating workout:', error);
    res.status(500).json({ error: 'Failed to update workout' });
  }
});

// DELETE workout
router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    const workoutId = req.params.id;
    const db = await getDatabase();

    // Check if workout belongs to user
    const workout = await getRow(
      db,
      'SELECT id FROM workouts WHERE id = ? AND user_id = ?',
      [workoutId, req.session.userId]
    );

    if (!workout) {
      db.close();
      return res.status(404).json({ error: 'Workout not found' });
    }

    // Delete workout
    await runQuery(db, 'DELETE FROM workouts WHERE id = ?', [workoutId]);

    db.close();

    res.json({ message: 'Workout deleted successfully' });
  } catch (error) {
    console.error('Error deleting workout:', error);
    res.status(500).json({ error: 'Failed to delete workout' });
  }
});

module.exports = router;
