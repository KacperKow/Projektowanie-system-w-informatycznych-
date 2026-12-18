# ADR-001: Styl architektury – modularny monolit

Status: zaakceptowana

## Kontekst
Jedna osoba, 4 tygodnie do v1.0 (karta kata). Spójność rezerwacji wymaga jednej bazy (ADR-000). C4 poziom 2 wyróżnia: aplikację web, API, synchronizację planu, harmonogram zadań i wysyłkę powiadomień.

## Decyzja
Modularny monolit: jedna aplikacja, jedno wdrożenie, jedno polecenie startu. Moduły = katalogi `src/modules/{sale, rezerwacje, uzytkownicy, powiadomienia, synchronizacja}`; każdy wystawia publiczne API w `index.js`, ma własne tabele z prefiksem, a granice pilnuje test architektury (dependency-cruiser) w CI. Synchronizacja, harmonogram i wysyłka działają jako zadania w tle w tym samym procesie.

## Rozważane opcje
- **Mikroserwisy** – odrzucone od razu: 1 osoba, 4 tygodnie, a spójność rezerwacji wymaga jednej bazy.
- **Monolit warstwowy bez granic modułów** (routes → services → repo) – najtańszy (ok. 2–3 dni mniej), ale logika rezerwacji „rozlewa się” po serwisach; brak kontroli zależności, gdy kod pisze agent AI.
- **Monolit + osobny proces workera** (2 procesy, jedna baza) – zadania w tle nie dzielą pętli zdarzeń z API; koszt 2–4 dni więcej i drugi proces do utrzymania.

## Konsekwencje
+ jedno wdrożenie i jedna baza – proste uruchomienie i spójność danych
+ granice modułów sprawdzane automatycznie – agent nie „przetnie” modułów bez czerwonego CI
+ łatwe późniejsze wydzielenie modułu (np. powiadomień) do osobnej usługi
− zadania w tle w procesie API wymuszają jedną instancję
− fasady modułów to dodatkowa ceremonia przy jednej osobie

### Krytyka AI (adwokat diabła) i nasze odpowiedzi
| # | Argument AI | Odpowiedź |
|---|---|---|
| 1 | Zadania w tle wymuszają jedną instancję = pojedynczy punkt awarii; druga instancja zdubluje e-maile. | **Przyjmujemy ryzyko.** Przy 200 równoczesnych użytkownikach jedna instancja wystarcza; NF-03 realizujemy restartem procesu przez menedżer usług. Gdy potrzebne będą 2 instancje – wydzielamy worker (opcja 3), granice modułów to ułatwiają. |
| 2 | Synchronizacja USOS blokuje pętlę zdarzeń i zagraża NF-01. | **Częściowo przyjęte.** Synchronizacja działa nocą i przetwarza plan porcjami; na Lab 4 zmierzymy czas testem obciążeniowym. Jeśli przekroczy 2 s – worker. |
| 3 | Kolejka e-maili w pamięci ginie przy restarcie. | **Przyjęte.** Kolejka jest w bazie (tabela `pow_kolejka`, wzorzec outbox) – już w szkielecie. |
| 4 | Podział na moduły tworzy cykl rezerwacje ↔ synchronizacja. | **Przyjęte.** Zależność tylko w jedną stronę: `synchronizacja` woła publiczne API `rezerwacje` (blokady z planu, anulowanie); `rezerwacje` nie zna `synchronizacji`. Cykle wykrywa reguła `brak-cykli` w CI. |
| 5 | Dla jednej osoby granice to ceremonia bez odbiorcy. | **Odrzucone.** „Drugim członkiem zespołu” jest agent AI, który pisze kod na Lab 4–5; test granic chroni przed jego skrótami. Koszt to kilka plików `index.js`. |

**Przy 100× większej liczbie użytkowników** argumenty 1–3 stają się rozstrzygające: konieczny osobny worker i trwała kolejka/broker, wiele instancji API. Granice modułów zamieniają się wtedy z kosztu w zaletę.
