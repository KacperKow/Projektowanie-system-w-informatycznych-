'use strict';
// Publiczne API modułu "rezerwacje". Z innymi modułami rozmawia tylko przez ich index.js.
const express = require('express');
const sale = require('../sale');

function migrate(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS rez_rezerwacje (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sala_id TEXT NOT NULL,
    poczatek TEXT NOT NULL,
    koniec TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'oczekuje'
  )`);
  // ADR-002: brak nakładania się rezerwacji wymusza baza, a nie tylko kod (styk końców dozwolony).
  db.exec(`CREATE TRIGGER IF NOT EXISTS rez_brak_nakladania
    BEFORE INSERT ON rez_rezerwacje
    WHEN EXISTS (SELECT 1 FROM rez_rezerwacje
      WHERE sala_id = NEW.sala_id
        AND status IN ('oczekuje', 'potwierdzona', 'w_trakcie')
        AND poczatek < NEW.koniec AND NEW.poczatek < koniec)
    BEGIN SELECT RAISE(ABORT, 'kolizja'); END`);
}

// Szkielet: dostępność sali przez API modułu "sale" + kolizje z triggera.
// Pozostałe reguły R-02 (limity, propozycje sal) – Lab 4.
function zloz(db, { salaId, poczatek, koniec }) {
  if (!sale.czyDostepna(db, salaId)) return { blad: 'Sala nie istnieje lub jest wyłączona', kod: 422 };
  let wynik;
  try {
    wynik = db
      .prepare('INSERT INTO rez_rezerwacje (sala_id, poczatek, koniec) VALUES (?, ?, ?)')
      .run(salaId, poczatek, koniec);
  } catch (e) {
    if (String(e.message).includes('kolizja')) return { blad: 'Sala zajęta w tym czasie', kod: 409 };
    throw e;
  }
  return { id: Number(wynik.lastInsertRowid), salaId, poczatek, koniec, status: 'oczekuje' };
}

function router(db) {
  const r = express.Router();
  r.post('/', (req, res) => {
    const wynik = zloz(db, req.body);
    if (wynik.blad) return res.status(wynik.kod).json({ blad: wynik.blad });
    res.status(201).json(wynik);
  });
  return r;
}

module.exports = { migrate, router, zloz };
