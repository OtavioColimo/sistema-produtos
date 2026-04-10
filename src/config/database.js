const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const dbPath = process.env.DB_PATH || path.join(__dirname, '../../data.db');

const db = new DatabaseSync(dbPath);

// Habilita WAL mode para melhor performance
db.exec('PRAGMA journal_mode = WAL;');

module.exports = db;
