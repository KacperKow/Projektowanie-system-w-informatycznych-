'use strict';
// Publiczne API modułu "sale".
const express = require('express');
const repo = require('./repozytorium');

function router(db) {
  const r = express.Router();
  r.get('/', (req, res) => res.json(repo.wszystkie(db)));
  r.post('/', (req, res) => res.status(201).json(repo.dodaj(db, req.body)));
  return r;
}

/** Czy sala istnieje i nie jest wyłączona – używane przez moduł rezerwacje. */
function czyDostepna(db, idSali) {
  const sala = repo.pobierz(db, idSali);
  return Boolean(sala) && !sala.wylaczona;
}

module.exports = { migrate: repo.migrate, router, czyDostepna, dodajSale: repo.dodaj };
