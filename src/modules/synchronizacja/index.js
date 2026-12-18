'use strict';
// Publiczne API modułu "synchronizacja" (Kopia planu zajęć z USOS). Szkielet – logika na Lab 4.

function migrate(db) {
  db.exec('CREATE TABLE IF NOT EXISTS syn_plan (sala_id TEXT NOT NULL, poczatek TEXT NOT NULL, koniec TEXT NOT NULL)');
}

module.exports = { migrate };
