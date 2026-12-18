# ADR-002: Stos technologiczny i baza danych

Status: zaakceptowana

## Kontekst
Karta kata: brak znajomości Javy i .NET, 4 tygodnie. Terminy w jednej sali nie mogą się nakładać (ADR-000). Prowadzący ma uruchomić szkielet według README bez pomocy, jednym poleceniem. Koszt ≤ 200 zł/mies. (NF-07).

## Decyzja
- **Node.js (LTS, ≥ 22.13) + Express, JavaScript** – jeden język dla frontu i backendu.
- **SQLite przez wbudowany moduł `node:sqlite`**, jeden plik bazy (`DB_PATH`), tabele z prefiksem modułu (`sal_`, `rez_`, `uzy_`, `pow_`, `syn_`).
- **Brak nakładania się rezerwacji wymusza baza** – trigger `rez_brak_nakladania` (styk końców dozwolony); tryb WAL i `busy_timeout`.
- Testy: `node:test`; granice modułów: `dependency-cruiser`; start: `npm start`, bez Dockera.

## Rozważane opcje
- **Node.js + TypeScript + PostgreSQL** (Docker Compose) – `EXCLUDE USING gist` na zakresach czasu, typy dat, wiele instancji; koszt: 2–3 dni więcej, nauka Dockera i Postgresa.
- **Python + Django (+ SQLite → PostgreSQL)** – panel administracyjny i uwierzytelnianie „za darmo”; ryzyko: nieznany framework przy 4 tygodniach.
- **MongoDB** – brak transakcyjnej gwarancji braku nakładania się bez dodatkowej logiki; odrzucone.

## Konsekwencje
+ start jednym poleceniem, zero instalacji bazy – spełnia warunek „prowadzący uruchamia bez pomocy”
+ spójność wymuszona przez bazę (trigger), nie tylko przez kod
+ koszt hostingu bliski zeru (jeden proces, jeden plik)
− SQLite ma jednego piszącego i nie da się go współdzielić między instancjami
− `node:sqlite` jest synchroniczny i wciąż oznaczony jako rozwijany
− brak typów daty – daty trzymamy jako tekst ISO 8601 w UTC

### Krytyka AI (adwokat diabła) i nasze odpowiedzi
| # | Argument AI | Odpowiedź |
|---|---|---|
| 1 | `node:sqlite` jest niedojrzały i synchroniczny, blokuje pętlę zdarzeń. | **Częściowo przyjęte.** Wymagamy Node ≥ 22.13 (moduł bez flagi) i Node 24 w CI. Zapytania są krótkie (indeksy na sali i czasie); jeśli test obciążeniowy na Lab 4 pokaże > 2 s, zamiana na `better-sqlite3` to zmiana tylko w `src/db.js`. |
| 2 | Brak kolizji pilnuje tylko kod – jedno pominięcie = podwójna rezerwacja; bez WAL i `busy_timeout` błędy `SQLITE_BUSY`. | **Przyjęte i wdrożone.** Dodaliśmy trigger `rez_brak_nakladania` w bazie (działa dla każdego zapisu: API, synchronizacja, administrator) oraz `journal_mode = WAL` i `busy_timeout = 5000`. Test w CI sprawdza kolizję i dozwolony styk. |
| 3 | SQLite nie ma typu daty ani stref – błędy przy zmianie czasu. | **Przyjęte.** Zapis zawsze w UTC (ISO 8601), konwersja na czas lokalny tylko w interfejsie; przypadki z marca 2027 (zmiana czasu) dopiszemy do testów na Lab 4. |
| 4 | Jeden plik bez replikacji – awaria dysku = utrata danych. | **Przyjęte jako ryzyko.** Nocna kopia pliku (`VACUUM INTO`) na serwerze uczelni; przy 100× ruchu – migracja do PostgreSQL. |
| 5 | Prefiksy tabel to konwencja, a dependency-cruiser nie widzi SQL; JS bez typów. | **Częściowo przyjęte.** Test w CI sprawdza, że każdy moduł tworzy tylko tabele ze swoim prefiksem; SQL do cudzych tabel zakazuje AGENTS.md. TypeScript odrzucamy – karta kata (4 tygodnie) i jedna osoba; statusy trzymamy w stałych. |

**Przy 100× większej liczbie użytkowników** argumenty 1, 2 i 4 są blokujące: SQLite (jeden piszący, brak współdzielenia) trzeba zastąpić PostgreSQL z ograniczeniem wykluczającym, a wdrożenie – kontenerami i replikacją. Node.js + Express zostaje.
