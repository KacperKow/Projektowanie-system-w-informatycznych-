'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

// Jedna baza dla całej aplikacji; każdy moduł zakłada tylko tabele z własnym prefiksem.
function otworzBaze(sciezka = process.env.DB_PATH || 'data/rezsala.db') {
  if (sciezka !== ':memory:') fs.mkdirSync(path.dirname(sciezka), { recursive: true });
  const db = new DatabaseSync(sciezka);
  db.exec('PRAGMA foreign_keys = ON;');
  // ADR-002, odpowiedź na krytykę AI: współbieżne odczyty i czekanie zamiast błędu SQLITE_BUSY.
  if (sciezka !== ':memory:') db.exec('PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;');
  return db;
}

module.exports = { otworzBaze };
