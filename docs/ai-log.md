# Log pracy z AI – Lab 1

Narzędzie: Claude (Anthropic). Data: 2026-12-17.

## 1. Wywiad z AI-klientem (krok 4)

**Prompt:**
> Jesteś kierowniczką dziekanatu dużej uczelni. Chcemy zbudować dla Ciebie system rezerwacji sal i sprzętu. Nie podawaj wszystkich wymagań od razu. Odpowiadaj tylko na pytania, które zadamy. Czasem bądź niekonsekwentna, jak prawdziwy klient. Nie wymyślaj technologii. Po 10 pytaniach wyjdź z roli i oceń: o co nie zapytaliśmy, a powinniśmy?

**Notatki z rozmowy** (P – pytanie, O – odpowiedź w skrócie, → nowe wymaganie):

Wywiad przeprowadzony z osobną instancją Claude (świeży kontekst, prompt jak wyżej), w 3 turach – kolejne pytania dobierane do odpowiedzi.

| # | Pytanie | Odpowiedź klienta (skrót) | Nowe wymaganie (źródło: klient-AI) |
|---|---|---|---|
| 1 | Jak dziś wygląda rezerwacja sali, krok po kroku? | Mail/wizyta w dziekanacie → sprawdzenie w Excelu na dysku wspólnym → odpowiedź mailem. Studenci: papierowy wniosek z podpisem opiekuna (w praktyce telefon). Sprzęt wydaje portiernia wg zeszytu. | nowy aktor: **portier** |
| 2 | Co jest najbardziej uciążliwe? | Podwójne rezerwacje (dwie osoby wpisują jednocześnie), dziesiątki maili „czy sala jest wolna?”, nikt nie odwołuje rezerwacji. | potwierdza R-01, R-02 (kryterium równoczesności), R-08 |
| 3 | Skąd wiadomo, kiedy sala ma zajęcia planowe? | Plan jest w systemie dziekanatowym, przepisywany ręcznie i nie w całości; o zmianach dowiadują się przypadkiem. | **R-03** blokada sal z USOS |
| 4 | Co z rezerwacją, gdy plan zmieni się w trakcie semestru? | Zajęcia planowe wygrywają: anulować rezerwację, powiadomić, zaproponować inną salę. *Ale* obrony i egzaminy komisyjne – rozstrzyga ręcznie. | kryterium błędu R-03; wyjątek → pytanie otwarte |
| 5 | Kto ma pierwszeństwo przy konflikcie? | Prowadzący… ale „kto pierwszy, ten lepszy”… może prowadzący wygrywa tylko z niezatwierdzoną rezerwacją studenta. **Sprzeczność.** | pytanie otwarte |
| 6 | Co, gdy ktoś zarezerwuje i nie przyjdzie? | Sala zwalnia się po 15 min, odnotowuje portier (wydaje klucze). Notorycznie nieobecni – blokada, ale nie prowadzący. | **R-08** wygasanie po 15 min (portier) |
| 7 | Limity rezerwacji studenta? | Maks. 3 h, maks. 2 tygodnie naprzód, w sesji egzaminacyjnej wcale. Prowadzący bez limitów, poza aulami. | kryteria w R-02 |
| 8 | Które rezerwacje wymagają zatwierdzenia? | Studenci – zawsze; aule, laboratoria, wieczory i weekendy – zawsze; prowadzący w zwykłych salach – od razu. Potem: „laboratoria też prowadzących”. **Sprzeczność.** | **R-14** zatwierdzanie przez dziekanat |
| 9 | Jak wygląda wydawanie sprzętu i co z niezwróconym? | Zeszyt bez godzin zwrotu, szukanie telefonicznie, uszkodzenia mailem do IT. Chciałaby blokować wypożyczenia, ale nie wie, czy regulamin pozwala. | kryterium zwrotu w R-06 |
| 10 | Kto ma się dowiadywać o rezerwacjach i zmianach? | Rezerwujący – mail o potwierdzeniu i każdej zmianie. Portiernia – lista na dany dzień. Kierowniczka – tylko o rezerwacjach do zatwierdzenia i konfliktach. | R-07; **R-15** lista dla portierni |

**Ocena AI (po wyjściu z roli) – o co nie zapytaliśmy (skrót):**
> Role i uprawnienia (doktoranci, goście, IT); skala (liczba sal, rezerwacji, jeden wydział czy uczelnia); logowanie i tożsamość; czy plan da się pobierać automatycznie; atrybuty sal i sprzętu (pojemność, dostępność dla osób z niepełnosprawnościami); rezerwacje cykliczne; nierozstrzygnięte sprzeczności (pyt. 4, 5, 6, 8, 9); regulamin i RODO; raporty obłożenia; kryteria sukcesu i priorytety; budżet i termin; migracja danych z Excela; procedura awaryjna; kalendarz akademicki i dni wolne.

Wykorzystanie oceny: skala → NF-01/NF-02; logowanie → R-05; atrybuty sal → R-10, NF-05; cykliczne → R-13 (Won't); RODO → NF-06; raporty → R-12; awaria/plan → NF-08; sprzeczności → sekcja „Pytania otwarte” w `wymagania.md`. Odrzucone: budżet i termin – *poza zakresem* (projekt studencki), migracja z Excela – *poza zakresem*, kalendarz akademicki – *Lab 2*.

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
| Nowe dzięki AI – historyjki | 6 (R-03, R-08, R-12, R-13, R-14, R-15) |
| Nowe dzięki AI – kryteria | 10 |
| Nowe dzięki AI – wymagania niefunkcjonalne | 4 (NF-02, NF-05, NF-06, NF-08) |
| Zmyślone przez AI (odrzucone) | 2 (blokada „notorycznie nieobecnych” – sam klient nie wie, czy regulamin na to pozwala; „przedział przez północ” z łowcy luk) |

## 4. Refleksja (3 zdania)
AI-klient wniósł reguły, o których w Wersji 0 nie pomyśleliśmy: zatwierdzanie rezerwacji przez dziekanat, pierwszeństwo zajęć planowych z USOS, zwalnianie nieodebranych sal po 15 minutach i rolę portierni. AI zmyśliło część reguł bez oparcia w realnych potrzebach (blokady nieobecnych „może regulamin nie pozwala”) i samo sobie zaprzeczało w sprawie pierwszeństwa i zatwierdzania laboratoriów – zapisaliśmy to jako pytania otwarte. AI nie zauważyło, że student może mieć dwie nakładające się rezerwacje w różnych salach, a jego ocena wywiadu mieszała rzeczy istotne (role, skala) z nieistotnymi dla nas (budżet, migracja z Excela).
