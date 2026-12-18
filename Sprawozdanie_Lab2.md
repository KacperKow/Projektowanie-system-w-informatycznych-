# Sprawozdanie – PSI, Laboratorium 2: Modelowanie jako kod

**Zespół:** projekt indywidualny · **Skład:** Kacper Kowalczyk (KacperKow) · **Data:** 2026-12-18
**Temat:** System rezerwacji sal i sprzętu na uczelni (RezSala) · **Wynik:** tag `v0.2-model`
**Repozytorium:** https://github.com/KacperKow/Projektowanie-system-w-informatycznych-

## 1. Cel
Zamiana wymagań z Lab 1 w model systemu zapisany w Mermaid w repozytorium i poprawiony po recenzji.

## 2. Przebieg
| Krok | Co zrobiono | Wynik |
|---|---|---|
| 1. Event storming | 20 zdarzeń w czasie przeszłym z poleceniami i aktorami, 7 pytań otwartych (+7 dopisanych z diagramów AI) | `docs/zdarzenia.md` |
| 2. C4 poziom 1 | Szkic AI → poprawiony: 5 aktorów, 3 systemy zewnętrzne oznaczone jako zewnętrzne, opisane strzałki | `docs/architektura.md` §1 |
| 3. C4 poziom 2 | Szkic AI → poprawiony: 6 kontenerów z rolami, granica systemu, strzałki opisują przepływ, bez technologii | `docs/architektura.md` §2 |
| 4. Diagramy sekwencji | R-02 (ścieżka główna + błędy: reguły, kolizja, równoczesna rezerwacja, limit) oraz R-03 (USOS nie odpowiada, kolizja z planem, brak sali zastępczej) | `docs/architektura.md` §3–4 |
| 5. Maszyna stanów | Rezerwacja sali: 7 stanów, 4 stany końcowe, tabela „co można / czego nie” | `docs/architektura.md` §5 |
| 6. Recenzja krzyżowa | Recenzent (osobna instancja AI – brak sąsiedniego zespołu): odpowiedzi na 6 pytań, 3 uwagi; 2 przyjęte, 1 odrzucona z uzasadnieniem | `docs/recenzja.md` |
| 7. Poprawki, log, tag | 16 wpisów w logu (10 poprawek szkiców AI, 6 po recenzji), tag `v0.2-model` | `docs/log-poprawek.md` |

Wszystkie 5 diagramów renderuje się na GitHubie (sprawdzone w podglądzie pliku).

## 3. Najważniejsze poprawki diagramów od AI
- AI samo dobrało technologie (React, Spring Boot, PostgreSQL, SAML/OIDC, SMTP) – usunięte, wybór w ADR na Lab 3.
- W sekwencji R-02 AI użyło kroków SQL i kodów HTTP – zastąpione językiem klienta.
- AI połączyło błąd „limit 3 h” z „sala zajęta” i proponowało inne sale także przy limicie – rozdzielone.
- AI założyło e-mail przy złożeniu rezerwacji, niezgodnie z R-07 – usunięty.
- AI narysowało jeden diagram sekwencji – dodany drugi (R-03) ze ścieżkami błędów.
- AI przyjęło „pierwszeństwo prowadzącego” jako fakt, choć to pytanie otwarte – usunięte z maszyny stanów.

## 4. Odpowiedzi na pytania kontrolne
1. **Kontener a komponent w C4.** Kontener to coś, co się osobno uruchamia albo przechowuje dane (aplikacja web, API, baza danych, wysyłka powiadomień) – poziom 2. Komponent to część wewnątrz kontenera, np. moduł zatwierdzania rezerwacji w API – poziom 3, nie uruchamia się samodzielnie.
2. **Najtrudniejsze zdarzenie do nazwania.** „Rezerwacja wygasła”. Najpierw zapisaliśmy „Sala zwolniona”, ale to opisuje salę, a nie rezerwację, i myliło się z anulowaniem przez użytkownika. Spór dotyczył też tego, czy „Klucz wydany” jest tym samym co potwierdzenie obecności – zostało to pytaniem otwartym.
3. **Przejście zabronione.** *Zakończona → Anulowana*: rezerwacja, która się odbyła, nie może zostać anulowana, bo zafałszowałoby to raport wykorzystania sal (R-12) i historię wydania klucza. Podobnie *W trakcie → Anulowana* – sala jest już używana.
4. **Odrzucona uwaga z recenzji.** Uwaga 1: dodać stan „Niezwrócony” do maszyny stanów rezerwacji. Odrzuciliśmy ją, bo maszyna opisuje rezerwację sali, a zwrot sprzętu (R-06) dotyczy osobnego obiektu – wypożyczenia sprzętu – z własnym cyklem życia. Przyjęliśmy tylko doprecyzowanie nagłówka i notkę o osobnej maszynie stanów sprzętu na Lab 3.

## 5. Wnioski
Szkice AI były dobrym punktem startu, ale wymagały kilkunastu poprawek: AI wprowadzało technologie i szczegóły kodu, przyjmowało nierozstrzygnięte decyzje jako fakty i pomijało część ścieżek błędów. Recenzja wychwyciła niezgodności diagramów z kryteriami akceptacji, których nie zauważyliśmy sami.
