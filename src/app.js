'use strict';
const express = require('express');
const sale = require('./modules/sale');
const rezerwacje = require('./modules/rezerwacje');
const uzytkownicy = require('./modules/uzytkownicy');
const powiadomienia = require('./modules/powiadomienia');
const synchronizacja = require('./modules/synchronizacja');

const MODULY = { sale, rezerwacje, uzytkownicy, powiadomienia, synchronizacja };

function utworzAplikacje(db) {
  for (const modul of Object.values(MODULY)) modul.migrate(db);

  const app = express();
  app.use(express.json());

  app.get('/health', (req, res) => {
    db.prepare('SELECT 1').get();
    res.json({ status: 'ok', moduly: Object.keys(MODULY) });
  });

  app.use('/api/sale', sale.router(db));
  app.use('/api/rezerwacje', rezerwacje.router(db));

  return app;
}

module.exports = { utworzAplikacje, MODULY };
