'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { otworzBaze } = require('../src/db');
const { utworzAplikacje } = require('../src/app');

async function uruchom() {
  const db = otworzBaze(':memory:');
  const app = utworzAplikacje(db);
  const serwer = await new Promise((ok) => { const s = app.listen(0, () => ok(s)); });
  const url = `http://localhost:${serwer.address().port}`;
  return { db, url, zamknij: () => new Promise((ok) => serwer.close(ok)) };
}

test('GET /health zwraca 200 i status ok', async () => {
  const s = await uruchom();
  try {
    const odp = await fetch(`${s.url}/health`);
    assert.equal(odp.status, 200);
    const body = await odp.json();
    assert.equal(body.status, 'ok');
    assert.deepEqual(body.moduly.sort(), ['powiadomienia', 'rezerwacje', 'sale', 'synchronizacja', 'uzytkownicy']);
  } finally { await s.zamknij(); }
});

test('każdy moduł ma w bazie tylko tabele z własnym prefiksem', async () => {
  const s = await uruchom();
  try {
    const tabele = s.db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all().map((t) => t.name);
    const prefiksy = ['sal_', 'rez_', 'uzy_', 'pow_', 'syn_'];
    for (const t of tabele) assert.ok(prefiksy.some((p) => t.startsWith(p)), `tabela bez prefiksu modułu: ${t}`);
    for (const p of prefiksy) assert.ok(tabele.some((t) => t.startsWith(p)), `brak tabel modułu ${p}`);
  } finally { await s.zamknij(); }
});

test('rezerwacje korzystają z modułu sale przez jego publiczne API', async () => {
  const s = await uruchom();
  try {
    await fetch(`${s.url}/api/sale`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: '2.15', pojemnosc: 10 }) });
    const ok = await fetch(`${s.url}/api/rezerwacje`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ salaId: '2.15', poczatek: '2027-03-10T11:00', koniec: '2027-03-10T13:00' }) });
    assert.equal(ok.status, 201);
    assert.equal((await ok.json()).status, 'oczekuje');
    const brak = await fetch(`${s.url}/api/rezerwacje`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ salaId: '9.99', poczatek: '2027-03-10T11:00', koniec: '2027-03-10T13:00' }) });
    assert.equal(brak.status, 422);
    // Baza odrzuca nakładającą się rezerwację (trigger), styk końców jest dozwolony.
    const kolizja = await fetch(`${s.url}/api/rezerwacje`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ salaId: '2.15', poczatek: '2027-03-10T12:00', koniec: '2027-03-10T14:00' }) });
    assert.equal(kolizja.status, 409);
    const styk = await fetch(`${s.url}/api/rezerwacje`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ salaId: '2.15', poczatek: '2027-03-10T13:00', koniec: '2027-03-10T14:00' }) });
    assert.equal(styk.status, 201);
  } finally { await s.zamknij(); }
});
