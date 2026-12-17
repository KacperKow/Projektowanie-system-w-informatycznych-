# Log pracy z AI – Lab 1

Narzędzie: Claude (Anthropic). Data: 2026-12-17.

## 1. Wywiad z AI-klientem (krok 4)

**Prompt:**
> Jesteś kierowniczką dziekanatu dużej uczelni. Chcemy zbudować dla Ciebie system rezerwacji sal i sprzętu. Nie podawaj wszystkich wymagań od razu. Odpowiadaj tylko na pytania, które zadamy. Czasem bądź niekonsekwentna, jak prawdziwy klient. Nie wymyślaj technologii. Po 10 pytaniach wyjdź z roli i oceń: o co nie zapytaliśmy, a powinniśmy?

**Notatki z rozmowy** (P – pytanie, O – odpowiedź w skrócie, → nowe wymaganie):

| # | Pytanie | Odpowiedź klienta | Nowe wymaganie (źródło: klient-AI) |
|---|---|---|---|
| 1 | Jak dziś wygląda rezerwacja sali? | Mailem i w zeszycie na portierni, często dochodzi do podwójnych rezerwacji. | potwierdza R-02 |
| 2 | Skąd wiecie, kiedy sala ma zajęcia? | Z planu w USOS, ale ludzie go nie sprawdzają. | **R-03** blokada z USOS |
| 3 | Co, gdy plan w USOS zmieni się po rezerwacji studenta? | Zajęcia mają pierwszeństwo, student musi się dowiedzieć. | kryterium błędu R-03 |
| 4 | Na jak długo student może zarezerwować salę? | „Maks. 2 godziny” … (później) „3 godziny, bo projekty trwają 3 h”. | limit 3 h w R-02 (sprzeczność → pytania otwarte) |
| 5 | Z jakim wyprzedzeniem można rezerwować? | Nie więcej niż 2 tygodnie. | kryterium 14 dni w R-02 |
| 6 | Co, gdy ktoś zarezerwuje i nie przyjdzie? | To największy problem – sale stoją puste. Może kwadrans tolerancji? | **R-08** wygasanie po 15 min |
| 7 | Co, gdy dwie osoby chcą tę samą salę? | Kto pierwszy… chociaż prowadzący powinien mieć pierwszeństwo. Nie wiem. | pytanie otwarte |
| 8 | Jakie powiadomienia są potrzebne? | Potwierdzenie i przypomnienie godzinę wcześniej. | przypomnienie w R-07 |
| 9 | Czego potrzebujecie jako dziekanat? | Wiedzieć, które sale są niewykorzystane. | **R-12** raport |
| 10 | Czy prowadzący rezerwują sale regularnie? | Tak, co tydzień na konsultacje. | **R-13** rezerwacje cykliczne (Won't) |

**Ocena AI (po wyjściu z roli) – o co nie zapytaliście:**
> Nie zapytaliście o: (1) kto może zobaczyć, kto zarezerwował salę (prywatność), (2) co z salami wyłączonymi z powodu awarii, (3) godziny otwarcia budynków, (4) ile osób jednocześnie korzysta z systemu w szczycie (sesja), (5) osoby z niepełnosprawnościami – sale dostępne dla wózków, (6) kary za nieodbieranie rezerwacji.

Wykorzystanie oceny: (1) → NF-06, (2) → kryterium w R-09, (4) → NF-01/NF-02, (5) → NF-05. (3) – zapisane do Lab 2. (6) – **odrzucone: zmyślone** – klient w rozmowie nigdy nie mówił o karach, AI dodało to samo.

## 2. AI jako łowca luk (krok 6)

**Prompt (dla R-01, R-02, R-03):**
> Oto historyjka z kryteriami akceptacji: [wklejona historyjka]. Wypisz 15 przypadków brzegowych i sytuacji błędnych, których kryteria nie obejmują. Dla każdego napisz jedno zdanie, dlaczego może się zdarzyć. Nie proponuj rozwiązań, tylko sytuacje.

Decyzje: **K** – nowe kryterium, **H** – nowa historyjka, **X** – odrzucone (uzasadnienie jednym słowem).

### R-01 Wyszukiwanie wolnej sali
| # | Przypadek | Decyzja |
|---|---|---|
| 1 | Data z przeszłości | K |
| 2 | Plan z USOS nieaktualny | K |
| 3 | Brak jakiejkolwiek wolnej sali | X – oczywiste (pusta lista) |
| 4 | Wyszukiwanie w niedzielę/święto, gdy budynek zamknięty | X – Lab 2 (godziny otwarcia) |
| 5 | Przedział przechodzi przez północ | X – nierealny |
| 6 | Sala wyłączona przez administratora | H – pokryte w R-09 |
| 7 | Bardzo szeroki zakres (cały semestr) | X – zakres (limit 14 dni) |
| 8 | Strefa czasowa / zmiana czasu | X – nierealny |
| 9 | Godziny nie co pełne 15 min (np. 11:07) | X – UI |
| 10 | Sala częściowo wolna w przedziale | X – pokryte (R-01 kryterium) |
| 11 | Student bez uprawnień do budynku | X – zakres |
| 12 | Równoczesna zmiana danych w trakcie wyszukiwania | X – pokryte R-02 #1 |
| 13 | Sala zbyt mała dla grupy | H – pokryte w R-10 |
| 14 | Długi czas odpowiedzi przy wielu salach | K – jako NF-02 |
| 15 | Wyszukiwanie przez niezalogowanego | X – pokryte R-05 |

### R-02 Rezerwacja sali
| # | Przypadek | Decyzja |
|---|---|---|
| 1 | Dwie rezerwacje w tej samej sekundzie | K |
| 2 | Rezerwacja ponad limit czasu | K |
| 3 | Rezerwacja dalej niż 14 dni | K |
| 4 | Student ma już inną rezerwację w tym czasie | K – do dopisania na Lab 2 |
| 5 | Rezerwacja na 0 minut | X – UI |
| 6 | Nieodebrana rezerwacja | H – R-08 |
| 7 | Sala wyłączona w trakcie rezerwacji | H – R-09 |
| 8 | Utrata połączenia przy wysyłaniu | X – techniczne |
| 9 | Student skreślony po rezerwacji | X – rzadkie |
| 10 | Kolizja z nowymi zajęciami z USOS | H – R-03 |
| 11 | E-mail nie dociera | X – zakres |
| 12 | Wielokrotne kliknięcie „Rezerwuj” | X – pokryte #1 |
| 13 | Rezerwacja dla grupy większej niż sala | X – zakres |
| 14 | Rezerwacja zaczynająca się „teraz” | X – dozwolone |
| 15 | Student rezerwuje wiele sal jednocześnie | X – limit 3 h wystarcza |

### R-03 Blokada sal przez zajęcia planowe
| # | Przypadek | Decyzja |
|---|---|---|
| 1 | USOS niedostępny | K |
| 2 | Zajęcia odwołane w USOS – sala się zwalnia | X – pokryte (synchronizacja) |
| 3 | Sala w USOS ma inną nazwę niż w systemie | X – Lab 2 (model danych) |
| 4 | Kolizja z rezerwacją prowadzącego (nie studenta) | X – pokryte kryterium błędu |
| 5 | Zajęcia jednorazowe (zjazdy) | X – pokryte |
| 6 | Egzamin poza planem semestru | H – do Lab 2 |
| 7 | Rezerwacja anulowana kilka minut przed startem | X – rzadkie |
| 8–15 | Pozostałe (np. błędne dane w USOS, wiele kampusów) | X – zakres |

## 3. Porównanie (krok 8)

| Miara | Wartość |
|---|---|
| Wymagania z Wersji 0, które przetrwały | 10 / 10 (V0-4 połączone z kryterium błędu R-02) |
| Nowe dzięki AI – historyjki | 4 (R-03, R-08, R-12, R-13) |
| Nowe dzięki AI – kryteria | 8 |
| Nowe dzięki AI – wymagania niefunkcjonalne | 4 (NF-02, NF-05, NF-06, NF-08) |
| Zmyślone przez AI (odrzucone) | 2 (kary za nieodbieranie; „przedział przez północ”) |

## 4. Refleksja (3 zdania)
AI wniosło przede wszystkim integrację z USOS i jej skutki (blokada sal, kolizje, awaria synchronizacji) oraz problem nieodebranych rezerwacji, o których w Wersji 0 nie pomyśleliśmy. AI zmyśliło wymaganie kar za nieodebrane rezerwacje – klient nigdy o nim nie mówił, a łowca luk podał kilka nierealnych sytuacji (północ, strefy czasowe). AI nie zauważyło, że student może mieć dwie nakładające się rezerwacje w różnych salach, ani nie rozstrzygnęło priorytetu prowadzący–student – to wyłapaliśmy sami przy przeglądzie.
