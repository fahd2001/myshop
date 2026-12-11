const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const DB_FILE = process.env.DB_FILE || path.join(__dirname, 'database.sqlite');

const db = new sqlite3.Database(DB_FILE);

function init() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price REAL NOT NULL CHECK(price > 0),
      description TEXT,
      stock INTEGER NOT NULL CHECK(stock >= 0),
      category TEXT
    );`);
  });
}

module.exports = { db, init };
