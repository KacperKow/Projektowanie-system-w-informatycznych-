'use strict';
// Publiczne API modułu "uzytkownicy" (Użytkownicy i role z SSO). Szkielet – logika na Lab 4.

function migrate(db) {
  db.exec('CREATE TABLE IF NOT EXISTS uzy_uzytkownicy (login TEXT PRIMARY KEY, rola TEXT NOT NULL)');
}

module.exports = { migrate };
