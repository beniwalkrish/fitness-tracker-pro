/**
 * Database initialization module
 * This file creates the SQLite database and initializes the schema
 * Tables: users, workouts, meals, weight_logs
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// Database path - created in the root of the project
const dbPath = path.join(__dirname, '../../fittrack.db');

// Function to initialize database
function initializeDatabase() {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        reject(err);
      } else {
        console.log('Connected to SQLite database');
        createTables(db, resolve, reject);
      }
    });
  });
}

// Function to create database tables
function createTables(db, resolve, reject) {
  // Enable foreign keys
  db.run('PRAGMA foreign_keys = ON', (err) => {
    if (err) {
      reject(err);
      return;
    }

    // Create users table
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        age INTEGER,
        height_cm REAL,
        gender TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `, (err) => {
      if (err) {
        reject(err);
        return;
      }
      console.log('✓ Users table created');

      // Create workouts table
      db.run(`
        CREATE TABLE IF NOT EXISTS workouts (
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
      `, (err) => {
        if (err) {
          reject(err);
          return;
        }
        console.log('✓ Workouts table created');

        // Create meals table
        db.run(`
          CREATE TABLE IF NOT EXISTS meals (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            meal_name TEXT NOT NULL,
            calories INTEGER NOT NULL,
            meal_date DATE NOT NULL,
            meal_type TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
          )
        `, (err) => {
          if (err) {
            reject(err);
            return;
          }
          console.log('✓ Meals table created');

          // Create weight logs table
          db.run(`
            CREATE TABLE IF NOT EXISTS weight_logs (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              user_id INTEGER NOT NULL,
              weight_kg REAL NOT NULL,
              log_date DATE NOT NULL,
              created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
              FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
          `, (err) => {
            if (err) {
              reject(err);
              return;
            }
            console.log('✓ Weight logs table created');

            // Create index for better query performance
            db.run(`CREATE INDEX IF NOT EXISTS idx_workouts_user_date 
                    ON workouts(user_id, workout_date)`, (err) => {
              if (err) {
                reject(err);
                return;
              }
              console.log('✓ Workouts index created');

              db.run(`CREATE INDEX IF NOT EXISTS idx_meals_user_date 
                      ON meals(user_id, meal_date)`, (err) => {
                if (err) {
                  reject(err);
                  return;
                }
                console.log('✓ Meals index created');

                db.run(`CREATE INDEX IF NOT EXISTS idx_weight_user_date 
                        ON weight_logs(user_id, log_date)`, (err) => {
                  if (err) {
                    reject(err);
                    return;
                  }
                  console.log('✓ Weight logs index created');
                  db.close();
                  resolve();
                });
              });
            });
          });
        });
      });
    });
  });
}

// Function to get database connection
function getDatabase() {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        reject(err);
      } else {
        db.run('PRAGMA foreign_keys = ON');
        resolve(db);
      }
    });
  });
}

module.exports = {
  initializeDatabase,
  getDatabase
};
