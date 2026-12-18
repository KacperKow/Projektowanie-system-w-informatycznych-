'use strict';
// Plik wewnętrzny modułu "sale" – inne moduły NIE mogą go importować (pilnuje test architektury).

function migrate(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS sal_sale (
    id TEXT PRIMARY KEY,
    pojemnosc INTEGER NOT NULL,
    wylaczona INTEGER NOT NULL DEFAULT 0
  )`);
}

function dodaj(db, { id, pojemnosc }) {
  db.prepare('INSERT INTO sal_sale (id, pojemnosc) VALUES (?, ?)').run(id, pojemnosc);
  return pobierz(db, id);
}

function pobierz(db, id) {
  return db.prepare('SELECT id, pojemnosc, wylaczona FROM sal_sale WHERE id = ?').get(id);
}

function wszystkie(db) {
  return db.prepare('SELECT id, pojemnosc, wylaczona FROM sal_sale ORDER BY id').all();
}

module.exports = { migrate, dodaj, pobierz, wszystkie };
