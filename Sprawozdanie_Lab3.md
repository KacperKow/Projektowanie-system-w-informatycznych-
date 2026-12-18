# Sprawozdanie – PSI, Laboratorium 3: Architektura i szkielet

**Zespół:** projekt indywidualny · **Skład:** Kacper Kowalczyk (KacperKow) · **Data:** 2026-12-18
**Temat:** System rezerwacji sal i sprzętu na uczelni (RezSala) · **Wynik:** tag `v0.3-szkielet`
**Repozytorium:** https://github.com/KacperKow/Projektowanie-system-w-informatycznych-

## 1. Cel
Zapisanie decyzji architektonicznych w ADR-ach i uruchomienie szkieletu modularnego monolitu z CI, gotowego na pracę z agentem.

## 2. Przebieg
| Etap | Co zrobiono | Wynik |
|---|---|---|
| Atrybuty jakości i karta kata | 3 atrybuty z liczbami: spójność (0 podwójnych rezerwacji), wydajność (< 2 s / 200 użytkowników, < 1 s / 500 sal), koszt (≤ 200 zł/mies.). Wylosowana karta: „nikt nie zna Javy ani .NET, 4 tygodnie do v1.0” | `docs/decyzje/ADR-000-atrybuty-jakosci.md` |
| ADR-y | ADR-001 modularny monolit; ADR-002 Node.js + Express + SQLite (`node:sqlite`). Każdy ma rozważane opcje, konsekwencje i odpowiedzi na 5 argumentów AI (adwokat diabła – osobna instancja Claude) | `docs/decyzje/` |
| Szkielet | Plan agenta przeczytany przed kodem (`docs/plan-szkieletu.md`). 5 modułów w `src/modules/` zgodnie z C4 poziom 2, publiczne API w `index.js`, jedna baza z prefiksem tabel na moduł, `GET /health`, start: `npm start` | `src/`, `README.md` |
| CI i test granic | GitHub Actions: `npm ci` + `npm test` przy każdym pushu; dependency-cruiser zakazuje importu wnętrza cudzego modułu i cykli | `.github/workflows/ci.yml`, `.dependency-cruiser.cjs` |
| AGENTS.md i tag | Zasady dla agenta, polecenia, struktura; technologie dopisane do C4 poziom 2 | `AGENTS.md`, `docs/architektura.md` |

## 3. Weryfikacja
- `npm test` lokalnie: 3/3 testy zielone (health, prefiksy tabel modułów, rezerwacja przez API modułu `sale` + kolizja odrzucana przez bazę), test architektury: brak naruszeń.
- **Test granic czerwienieje:** po celowym dodaniu `require('../sale/repozytorium')` w module `rezerwacje` dependency-cruiser zgłosił `error granica-modulu` i zakończył się kodem 1; po cofnięciu – zielono.
- `npm start` → `GET /health` zwraca `{"status":"ok","moduly":[…5 modułów…]}`.
- CI na GitHubie dla commita z tagiem: **success**.

## 4. Co zmieniła krytyka AI
| Argument adwokata diabła | Reakcja |
|---|---|
| Brak kolizji pilnuje tylko kod aplikacji | Dodany trigger `rez_brak_nakladania` w bazie – działa dla każdego zapisu; pokryty testem |
| SQLite bez WAL zwróci `SQLITE_BUSY` przy 200 użytkownikach | Włączone `journal_mode = WAL` i `busy_timeout = 5000` |
| Kolejka e-maili w pamięci ginie przy restarcie | Kolejka jako tabela `pow_kolejka` (outbox) |
| Cykl rezerwacje ↔ synchronizacja | Zależność tylko `synchronizacja → rezerwacje`; reguła `brak-cykli` w CI |
| Granice modułów to ceremonia dla 1 osoby | Odrzucone – granice chronią przed skrótami agenta AI na Lab 4–5 |
| Brak TypeScript | Odrzucone – karta kata (4 tygodnie) |

## 5. Wnioski
Modularny monolit z jedną bazą daje spójność rezerwacji i start jednym poleceniem, co przy wylosowanym ograniczeniu (4 tygodnie, brak Javy/.NET) jest ważniejsze niż skalowalność. Najbardziej wartościowy argument AI dotyczył wymuszania braku kolizji w bazie – zmienił kod szkieletu. Przy 100× większym ruchu trzeba będzie zastąpić SQLite PostgreSQL-em i wydzielić worker – granice modułów to ułatwią.
