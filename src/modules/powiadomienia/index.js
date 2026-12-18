'use strict';
// Publiczne API modułu "powiadomienia" (Kolejka e-maili). Szkielet – logika na Lab 4.

function migrate(db) {
  db.exec('CREATE TABLE IF NOT EXISTS pow_kolejka (id INTEGER PRIMARY KEY AUTOINCREMENT, adresat TEXT NOT NULL, tresc TEXT NOT NULL, wyslano INTEGER NOT NULL DEFAULT 0)');
}

module.exports = { migrate };
