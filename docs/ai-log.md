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

Uruchomione w osobnej instancji Claude (świeży kontekst) dla 3 historyjek Must, z kryteriami bez dopisków z łowcy luk.

**Prompt (osobno dla R-01, R-02, R-03):**
> Oto historyjka z kryteriami akceptacji: [wklejona historyjka]. Wypisz 15 przypadków brzegowych i sytuacji błędnych, których kryteria nie obejmują. Dla każdego napisz jedno zdanie, dlaczego może się zdarzyć. Nie proponuj rozwiązań, tylko sytuacje.

Decyzje: **K** – nowe kryterium, **H** – przypisane do innej/nowej historyjki, **X** – odrzucone (uzasadnienie jednym słowem).

### R-01 Wyszukiwanie wolnej sali
| # | Przypadek wskazany przez AI | Decyzja |
|---|---|---|
| 1 | Początek równy końcowi (11–11) | K |
| 2 | Data z przeszłości | K |
| 3 | Dzień zamknięcia budynku (święto, dni rektorskie) | X – Lab 2 (kalendarz) |
| 4 | Sala zajęta tylko w części przedziału | K |
| 5 | Przedziały stykające się na granicy (do 11 / od 11) | K |
| 6 | Żadna sala nie jest wolna | X – oczywiste |
| 7 | Godziny poza otwarciem budynku | X – Lab 2 |
| 8 | Przedział przez północ | X – nierealny |
| 9 | Puste pole daty/godziny | X – UI |
| 10 | Zły format godziny („25:00”) | X – UI |
| 11 | Ktoś rezerwuje salę między wyszukaniem a kliknięciem | H – R-02 (współbieżność) |
| 12 | Nieaktualne dane z USOS | K |
| 13 | Sala wyłączona (remont) bez rezerwacji | H – R-09 |
| 14 | Sala z rezerwacją „oczekującą” | K |
| 15 | Strefy czasowe / zmiana czasu | X – nierealny |

### R-02 Rezerwacja sali
| # | Przypadek wskazany przez AI | Decyzja |
|---|---|---|
| 1 | Dwie rezerwacje w tej samej sekundzie | K |
| 2 | Dokładnie 3 h / dokładnie 14 dni – czy granica dozwolona | K |
| 3 | Rezerwacja na czas, który minął | K |
| 4 | Obejście limitu kilkoma rezerwacjami po 3 h | K |
| 5 | Wiele sal naraz na ten sam czas | X – pokryte #4 |
| 6 | Rezerwacja zaczyna się przed sesją, kończy w sesji | X – rzadkie |
| 7 | Sesja ogłoszona po złożeniu rezerwacji | X – rzadkie |
| 8 | Rezerwacja „oczekująca” niezatwierdzona do terminu | K |
| 9 | Blokada zostaje po odrzuceniu/anulowaniu | K |
| 10 | Mniej niż 3 wolne sale do zaproponowania | K |
| 11 | Proponowane sale zajęte, zanim student wybierze | X – pokryte #1 |
| 12 | Sala za mała dla zespołu | H – R-10 |
| 13 | Odwołanie rezerwacji „oczekującej” | H – R-04 |
| 14 | Wygaśnięcie sesji logowania w trakcie | X – techniczne |
| 15 | Rezerwacja przez północ / zmiana czasu | X – nierealny |

### R-03 Blokada sal przez zajęcia planowe
| # | Przypadek wskazany przez AI | Decyzja |
|---|---|---|
| 1 | USOS niedostępny | K |
| 2 | Plan pobrany niekompletnie | X – Lab 3 (architektura) |
| 3 | Inne identyfikatory sal w USOS | X – Lab 2 (model danych) |
| 4 | Sala w USOS, której nie ma w systemie | X – Lab 2 |
| 5 | Zajęcia usunięte/przeniesione – blokada zostaje | K |
| 6 | Zajęcia co 2 tygodnie / część semestru | X – pokryte (konkretne terminy) |
| 7 | Jednorazowe odwołanie zajęć | X – pokryte #5 |
| 8 | Częściowa kolizja z rezerwacją | K |
| 9 | Kolizja z rezerwacją „oczekującą” | K (razem z #8) |
| 10 | Kolidująca rezerwacja właśnie trwa | X – rzadkie |
| 11 | E-mail nie dochodzi | X – zakres |
| 12 | Brak wolnej sali do zaproponowania | K |
| 13 | Ta sama sala zaproponowana kilku osobom | X – rzadkie |
| 14 | Ponowna synchronizacja → drugi e-mail | K |
| 15 | Rezerwacja w trakcie synchronizacji | X – pokryte R-02 #1 |

**Podsumowanie:** 45 przypadków → 19 decyzji K (18 kryteriów; R-03 #8 i #9 połączone), 4 H, 22 X.

## 3. Porównanie (krok 8)

| Miara | Wartość |
|---|---|
| Wymagania z Wersji 0, które przetrwały | 10 / 10 (V0-4 połączone z kryterium błędu R-02) |
| Nowe dzięki AI – historyjki | 6 (R-03, R-08, R-12, R-13, R-14, R-15) |
| Nowe dzięki AI – kryteria | 24 (6 z wywiadu, 18 z łowcy luk) |
| Nowe dzięki AI – wymagania niefunkcjonalne | 4 (NF-02, NF-05, NF-06, NF-08) |
| Zmyślone przez AI (odrzucone) | 2 (blokada „notorycznie nieobecnych” – sam klient nie wie, czy regulamin na to pozwala; „przedział przez północ” i strefy czasowe z łowcy luk – nierealne) |

## 4. Refleksja (3 zdania)
AI-klient wniósł reguły, o których w Wersji 0 nie pomyśleliśmy: zatwierdzanie rezerwacji przez dziekanat, pierwszeństwo zajęć planowych z USOS, zwalnianie nieodebranych sal po 15 minutach i rolę portierni. AI zmyśliło część reguł bez oparcia w realnych potrzebach (blokady nieobecnych „może regulamin nie pozwala”) i samo sobie zaprzeczało w sprawie pierwszeństwa i zatwierdzania laboratoriów – zapisaliśmy to jako pytania otwarte. AI nie zauważyło, że student może mieć dwie nakładające się rezerwacje w różnych salach, a jego ocena wywiadu mieszała rzeczy istotne (role, skala) z nieistotnymi dla nas (budżet, migracja z Excela).
