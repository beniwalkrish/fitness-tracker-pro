/**
 * Weight tracking routes
 * Handles CRUD operations for weight logs
 */

const express = require('express');
const router = express.Router();
const { getDatabase } = require('../db/init');
const { runQuery, getRow, getAllRows } = require('../db/helpers');
const { isAuthenticated } = require('./auth');

// GET all weight logs for user
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    const weightLogs = await getAllRows(
      db,
      'SELECT * FROM weight_logs WHERE user_id = ? ORDER BY log_date DESC',
      [req.session.userId]
    );
    db.close();
    res.json(weightLogs);
  } catch (error) {
    console.error('Error fetching weight logs:', error);
    res.status(500).json({ error: 'Failed to fetch weight logs' });
  }
});

// GET weight progress (last 30 days)
router.get('/progress', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    
    const progressData = await getAllRows(
      db,
      `SELECT * FROM weight_logs 
       WHERE user_id = ? AND log_date >= date('now', '-30 days')
       ORDER BY log_date ASC`,
      [req.session.userId]
    );

    db.close();
    
    res.json(progressData);
  } catch (error) {
    console.error('Error fetching weight progress:', error);
    res.status(500).json({ error: 'Failed to fetch progress data' });
  }
});

// GET current weight stats
router.get('/stats', isAuthenticated, async (req, res) => {
  try {
    const db = await getDatabase();
    
    // Current weight (latest entry)
    const currentWeight = await getRow(
      db,
      'SELECT weight_kg FROM weight_logs WHERE user_id = ? ORDER BY log_date DESC LIMIT 1',
      [req.session.userId]
    );

    // First recorded weight
    const firstWeight = await getRow(
      db,
      'SELECT weight_kg FROM weight_logs WHERE user_id = ? ORDER BY log_date ASC LIMIT 1',
      [req.session.userId]
    );

    // Average weight
    const avgWeight = await getRow(
      db,
      'SELECT AVG(weight_kg) as avg FROM weight_logs WHERE user_id = ?',
      [req.session.userId]
    );

    db.close();

    const current = currentWeight?.weight_kg || 0;
    const first = firstWeight?.weight_kg || 0;
    const weightChange = (current - first).toFixed(2);

    res.json({
      currentWeight: current,
      firstWeight: first,
      avgWeight: Math.round(avgWeight.avg || 0),
      weightChange
    });
  } catch (error) {
    console.error('Error fetching weight stats:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// POST new weight log
router.post('/', isAuthenticated, async (req, res) => {
  try {
    const { weight, logDate } = req.body;

    // Validation
    if (!weight || !logDate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const db = await getDatabase();
    const result = await runQuery(
      db,
      `INSERT INTO weight_logs (user_id, weight_kg, log_date)
       VALUES (?, ?, ?)`,
      [req.session.userId, weight, logDate]
    );

    db.close();

    res.status(201).json({ 
      message: 'Weight logged successfully',
      id: result.id
    });
  } catch (error) {
    console.error('Error logging weight:', error);
    res.status(500).json({ error: 'Failed to log weight' });
  }
});

// PUT update weight log
router.put('/:id', isAuthenticated, async (req, res) => {
  try {
    const { weight, logDate } = req.body;
    const logId = req.params.id;

    // Validation
    if (!weight || !logDate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const db = await getDatabase();

    // Check if log belongs to user
    const log = await getRow(
      db,
      'SELECT id FROM weight_logs WHERE id = ? AND user_id = ?',
      [logId, req.session.userId]
    );

    if (!log) {
      db.close();
      return res.status(404).json({ error: 'Weight log not found' });
    }

    // Update log
    await runQuery(
      db,
      'UPDATE weight_logs SET weight_kg = ?, log_date = ? WHERE id = ?',
      [weight, logDate, logId]
    );

    db.close();

    res.json({ message: 'Weight log updated successfully' });
  } catch (error) {
    console.error('Error updating weight log:', error);
    res.status(500).json({ error: 'Failed to update weight log' });
  }
});

// DELETE weight log
router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    const logId = req.params.id;
    const db = await getDatabase();

    // Check if log belongs to user
    const log = await getRow(
      db,
      'SELECT id FROM weight_logs WHERE id = ? AND user_id = ?',
      [logId, req.session.userId]
    );

    if (!log) {
      db.close();
      return res.status(404).json({ error: 'Weight log not found' });
    }

    // Delete log
    await runQuery(db, 'DELETE FROM weight_logs WHERE id = ?', [logId]);

    db.close();

    res.json({ message: 'Weight log deleted successfully' });
  } catch (error) {
    console.error('Error deleting weight log:', error);
    res.status(500).json({ error: 'Failed to delete weight log' });
  }
});

module.exports = router;
