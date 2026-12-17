# Sprawozdanie – PSI, Laboratorium 1: Wymagania z AI

**Zespół:** projekt indywidualny · **Skład:** Kacper Kowalczyk (KacperKow) · **Data:** 2026-12-17
**Temat:** System rezerwacji sal i sprzętu na uczelni (RezSala) · **Wynik:** tag `v0.1-wymagania`

## 1. Cel
Wybór tematu, założenie repozytorium i przygotowanie pierwszej wersji wymagań sprawdzonej przez AI pod kątem luk.

## 2. Przebieg
| Krok | Co zrobiono | Wynik |
|---|---|---|
| 1. Repozytorium | Repozytorium na GitHubie (KacperKow/Projektowanie-system-w-informatycznych-), struktura `docs/` jak w szablonie (plik `psi-szablon-repozytorium.zip` był niedostępny), README ze składem i tematem. Projekt wykonany indywidualnie – role z wywiadu (prowadzący rozmowę, notujący, pilnujący czasu) pełniła jedna osoba | `README.md` |
| 2. Temat i aktorzy | 5 aktorów ludzkich (student, prowadzący, dziekanat, administrator sal, portier), 3 systemy zewnętrzne (USOS, SSO, poczta) | tabela w `docs/wymagania.md` |
| 3. Wersja 0 | 10 wymagań spisanych bez AI | sekcja „Wersja 0 – bez AI” |
| 4. Wywiad z AI-klientem | Osobna instancja Claude w roli kierowniczki dziekanatu, 10 pytań w 3 turach (otwarte → wyjątki), ocena AI; sprzeczności klienta zapisane jako pytania otwarte | `docs/ai-log.md` §1 |
| 5. Historyjki | 15 historyjek R-01…R-15, MoSCoW: 5 Must, 5 Should, 4 Could, 1 Won't; kryteria Zakładając/Gdy/Wtedy, każda Must ma kryterium błędu | `docs/wymagania.md` §3 |
| 6. Łowca luk | Osobna instancja Claude: po 15 przypadków dla R-01, R-02, R-03 (45), decyzje: 19 K, 4 H, 22 X | `docs/ai-log.md` §2 |
| 7. Niefunkcjonalne | 8 wymagań NF-01…NF-08 z liczbą i sposobem sprawdzenia | `docs/wymagania.md` §4 |
| 8. Porównanie i tag | Zestawienie liczbowe, refleksja, commit i tag | `docs/ai-log.md` §3–4 |

## 3. Wyniki liczbowe
- Wersja 0: 10 wymagań, przetrwało 10.
- Dzięki AI: +6 historyjek, +24 kryteria, +4 wymagania niefunkcjonalne.
- Zmyślone przez AI i odrzucone: 2.

## 4. Odpowiedzi na pytania kontrolne
1. **Aktor ludzki a system zewnętrzny.** Aktor ludzki to osoba, która korzysta z systemu i ma własne cele (np. student). System zewnętrzny to inny system, z którym nasz wymienia dane (np. USOS). Oba wyznaczają granicę systemu: aktorzy dają wymagania funkcjonalne, a systemy zewnętrzne interfejsy, zależności i ryzyka (np. awaria USOS).
2. **Historyjka nietestowalna i poprawka.** „Jako student chcę, żeby wyszukiwanie sal było wygodne” – nie da się tego sprawdzić. Poprawiona: R-10 – „Zakładając, że 2.15 ma 10 miejsc i tablicę, a 2.16 ma 6, gdy student filtruje ‚min. 8 osób, tablica’, wtedy wynik zawiera 2.15 i nie zawiera 2.16”.
3. **Wymaganie zmyślone przez AI.** Blokada rezerwacji dla „notorycznie nieobecnych” – AI-klient sam przyznał, że nie wie, czy regulamin na to pozwala, i nie umiał wskazać, kto miałby to egzekwować. Poznaliśmy to po braku uzasadnienia i niepewności klienta, a także po sprzecznych odpowiedziach w sprawie pierwszeństwa i zatwierdzania laboratoriów.
4. **NF o największym wpływie na architekturę.** NF-08 (plan z USOS nie starszy niż 24 h) razem z R-03 – wymusza moduł integracji z USOS, synchronizację w tle, kolejkę ponowień i lokalną kopię planu. NF-01 (200 równoczesnych użytkowników, < 2 s) wymusza obsługę współbieżnych rezerwacji (blokady/transakcje).

## 5. Wnioski
AI dobrze uzupełnia wymagania o wyjątki i przypadki brzegowe, ale część jego propozycji jest zmyślona lub poza zakresem, więc każdą trzeba zweryfikować pytaniem „kto tego naprawdę chce?”. Wersja 0 bez AI była potrzebna jako punkt odniesienia do porównania.
