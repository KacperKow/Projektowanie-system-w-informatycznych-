# AGENTS.md – instrukcje dla agentów AI

## Projekt
RezSala – system rezerwacji sal i sprzętu na uczelni. Modularny monolit (ADR-001), Node.js + Express + SQLite `node:sqlite` (ADR-002).
Wymagania: `docs/wymagania.md` · Model: `docs/architektura.md` · Decyzje: `docs/decyzje/`.

## Polecenia
- `npm ci` – instalacja zależności
- `npm start` – uruchomienie (http://localhost:3000/health)
- `npm test` – testy jednostkowe/integracyjne + test architektury
- `npm run arch` – tylko test granic modułów (dependency-cruiser)

## Struktura
- `src/modules/<modul>/index.js` – **publiczne API modułu**; inne pliki modułu są wewnętrzne.
- Moduły: `sale` (sal_), `rezerwacje` (rez_), `uzytkownicy` (uzy_), `powiadomienia` (pow_), `synchronizacja` (syn_).
- `src/app.js` składa aplikację, `src/db.js` otwiera jedną bazę, `tests/` – testy `node:test`.

## Zasady
- Moduły rozmawiają tylko przez swoje publiczne API (`index.js`); nie czytaj cudzych tabel – każdy moduł używa wyłącznie tabel ze swoim prefiksem.
- Zależność `synchronizacja → rezerwacje` jest dozwolona, odwrotna nie (brak cykli).
- Nie dodawaj nowych zależności bez pytania.
- Nie zmieniaj testów w `tests/` bez wyraźnej zgody.
- Najpierw przedstaw plan, potem pisz kod.
- Sekrety tylko w zmiennych środowiskowych (`.env`, wzór w `.env.example`), nigdy w kodzie.
- Daty zapisuj w UTC (ISO 8601); konwersja na czas lokalny tylko w interfejsie.
- Nie usuwaj triggera `rez_brak_nakladania` – to on gwarantuje brak podwójnych rezerwacji.
- Nazwy w kodzie i komunikaty po polsku, zgodnie z językiem klienta z `docs/zdarzenia.md`.

## Definicja „gotowe”
`npm test` zielone lokalnie i w CI; nowa funkcja ma test odpowiadający kryterium akceptacji z `docs/wymagania.md`.
