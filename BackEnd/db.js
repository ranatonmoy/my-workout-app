const Database = require("better-sqlite3");

const db = new Database("workout.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS workout_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    day TEXT NOT NULL,
    exercise TEXT NOT NULL
  )
`);

module.exports = db;