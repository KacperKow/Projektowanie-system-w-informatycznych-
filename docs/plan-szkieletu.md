# Plan agenta – szkielet (Lab 3)

Plan przedstawiony przez agenta (Claude Code) **przed** napisaniem kodu, przeczytany i zaakceptowany.

1. `package.json`: Node.js ≥ 22, zależność `express`, dev: `dependency-cruiser`. Skrypty: `start` (jedno polecenie), `test` (testy + test architektury), `arch`.
2. `src/server.js` – start serwera; `src/app.js` – składa aplikację z modułów i wystawia `GET /health`.
3. `src/db.js` – jedna baza SQLite (`node:sqlite`), ścieżka z `DB_PATH` (domyślnie `data/rezsala.db`, w testach `:memory:`); każdy moduł tworzy tylko swoje tabele z własnym prefiksem.
4. Moduły = katalogi w `src/modules/` zgodnie z C4 poziom 2: `sale`, `rezerwacje`, `uzytkownicy`, `powiadomienia`, `synchronizacja`. Każdy ma `index.js` = publiczne API (`migrate(db)`, opcjonalnie `router(db)` i funkcje dla innych modułów); reszta plików jest wewnętrzna.
5. `.dependency-cruiser.cjs` – reguła: moduł może importować z innego modułu **tylko** jego `index.js`; zakaz cykli.
6. Testy (`node:test`): `/health` zwraca 200, moduły tworzą tabele wyłącznie z własnym prefiksem, `rezerwacje` korzysta z `sale` przez publiczne API.
7. `.github/workflows/ci.yml` – `npm ci` + `npm test` przy każdym pushu i PR.
8. `.env.example` (PORT, DB_PATH), `.gitignore` (`node_modules`, `data/`, `.env`); żadnych sekretów w kodzie.
9. README: wymagania i uruchomienie jednym poleceniem; `AGENTS.md` z zasadami.

**Uwagi do planu przed akceptacją:** pkt 4 – moduł `synchronizacja` na razie tylko z `migrate` (integracja USOS na Lab 4); pkt 6 – test granic musi też udowodnić, że łamanie granicy czerwieni CI (sprawdzone ręcznie, opis w sprawozdaniu).
