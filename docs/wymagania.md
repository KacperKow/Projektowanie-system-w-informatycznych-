# Wymagania – RezSala (rezerwacja sal i sprzętu)

## 1. Aktorzy i systemy zewnętrzne

| Aktor / system | Typ | Czego potrzebuje od systemu |
|---|---|---|
| Student | ludzki | Znaleźć i zarezerwować wolną salę do nauki lub wypożyczyć sprzęt. |
| Prowadzący | ludzki | Zarezerwować salę/sprzęt na zajęcia dodatkowe i odwołać rezerwację. |
| Pracownik dziekanatu | ludzki | Blokować sale na zajęcia planowe i egzaminy, rozstrzygać konflikty. |
| Administrator sal | ludzki | Zarządzać salami, sprzętem i ich stanem. |
| Portier | ludzki | Wiedzieć, komu wydać klucz i sprzęt, odnotować obecność i zwrot. |
| USOS | system zewnętrzny | Dostarcza plan zajęć (zajętość sal) i dane o studentach/prowadzących. |
| Logowanie uczelniane (SSO) | system zewnętrzny | Uwierzytelnia użytkowników i podaje ich rolę. |
| Poczta uczelniana | system zewnętrzny | Wysyła potwierdzenia, przypomnienia i powiadomienia o odwołaniu. |

## 2. Wersja 0 – bez AI

> Zapis stanu „przed”. Nie poprawiać.

1. Student widzi, które sale są wolne w wybranym dniu i godzinie.
2. Student może zarezerwować wolną salę na wybrany przedział czasu.
3. Użytkownik może anulować własną rezerwację.
4. System nie pozwala zarezerwować sali zajętej w tym samym czasie.
5. Prowadzący może zarezerwować sprzęt (rzutnik, laptop, mikrofon).
6. Administrator może dodawać, edytować i wyłączać sale oraz sprzęt.
7. Użytkownik dostaje e-mail z potwierdzeniem rezerwacji.
8. Użytkownik loguje się kontem uczelnianym.
9. Użytkownik widzi listę swoich rezerwacji.
10. Można filtrować sale po pojemności i wyposażeniu.

## 3. Historyjki użytkownika

Źródło: **V0** – wersja 0, **klient-AI** – wywiad, **łowca-luk** – krok 6.

### R-01 Wyszukiwanie wolnej sali (Must) · V0
Jako student chcę zobaczyć wolne sale w wybranym dniu i godzinach, aby szybko znaleźć miejsce do nauki.
- Zakładając, że sala 2.14 jest zajęta 10–12, a sala 2.15 wolna cały dzień
- Gdy student szuka sal na 11–12 dnia 2027-03-10
- Wtedy lista zawiera 2.15 i nie zawiera 2.14
- **Błąd:** Zakładając, że student podał godzinę końca wcześniejszą niż początku, Gdy wysyła wyszukiwanie, Wtedy system nie wykonuje wyszukiwania i pokazuje komunikat „Godzina końca musi być późniejsza niż początku”.
- *(łowca-luk)* Zakładając, że student wybiera datę z przeszłości, Gdy wysyła wyszukiwanie, Wtedy system odrzuca je z komunikatem.
- *(łowca-luk)* Zakładając, że dane z USOS są starsze niż 24 h, Gdy student wyszukuje sale, Wtedy wynik zawiera ostrzeżenie o nieaktualnym planie.
- *(łowca-luk)* Zakładając, że godzina początku równa się godzinie końca, Gdy student wysyła wyszukiwanie, Wtedy system je odrzuca z komunikatem.
- *(łowca-luk)* Zakładając, że sala 2.16 jest zajęta 11:30–12:00, Gdy student szuka sal na 11–12, Wtedy wynik nie zawiera 2.16.
- *(łowca-luk)* Zakładając, że sala 2.17 jest zajęta do 11:00, Gdy student szuka sal na 11–12, Wtedy wynik zawiera 2.17 (przedziały stykające się nie kolidują).
- *(łowca-luk)* Zakładając, że sala 2.18 ma rezerwację „oczekuje na zatwierdzenie” na 11–12, Gdy student szuka sal na 11–12, Wtedy wynik nie zawiera 2.18.

### R-02 Rezerwacja sali (Must) · V0
Jako student chcę zarezerwować wolną salę na wybrany czas, aby przygotować się z zespołem.
- Zakładając, że sala 2.15 jest wolna 11–13
- Gdy student rezerwuje ją na 11–13
- Wtedy rezerwacja ma status „oczekuje na zatwierdzenie” (R-14), sala jest wstępnie zablokowana i rezerwacja pojawia się na liście „Moje rezerwacje”
- **Błąd:** Zakładając, że sala 2.14 jest zajęta 10–12, Gdy student wybiera 11–12, Wtedy system odrzuca rezerwację i proponuje 3 najbliższe wolne sale.
- *(łowca-luk)* Zakładając, że dwóch studentów w tej samej sekundzie rezerwuje 2.15 na 11–13, Gdy obie prośby dotrą do systemu, Wtedy dokładnie jedna zostaje przyjęta („oczekuje na zatwierdzenie”), a druga odrzucona.
- *(klient-AI)* Zakładając, że student rezerwuje na dłużej niż 3 h, Gdy wysyła rezerwację, Wtedy system ją odrzuca.
- *(klient-AI)* Zakładając, że rezerwacja ma się zacząć za więcej niż 14 dni, Gdy student ją wysyła, Wtedy system ją odrzuca.
- *(łowca-luk)* Zakładając, że rezerwacja trwa dokładnie 3 h i zaczyna się dokładnie za 14 dni, Gdy student ją wysyła, Wtedy system ją przyjmuje (granice są dozwolone).
- *(łowca-luk)* Zakładając, że student ma już rezerwację 8–11 tego dnia, Gdy rezerwuje 11–13, Wtedy system odrzuca rezerwację (limit 3 h łącznie na dzień).
- *(łowca-luk)* Zakładając, że wybrany początek rezerwacji już minął, Gdy student ją wysyła, Wtedy system ją odrzuca.
- *(łowca-luk)* Zakładając, że rezerwacja „oczekuje na zatwierdzenie”, Gdy nadejdzie jej godzina rozpoczęcia bez zatwierdzenia, Wtedy ma status „wygasła”, a sala jest wolna.
- *(łowca-luk)* Zakładając, że rezerwacja została odrzucona przez dziekanat, Gdy student szuka sal na ten czas, Wtedy sala jest wolna.
- *(łowca-luk)* Zakładając, że w danym czasie wolna jest tylko 1 inna sala, Gdy rezerwacja zostaje odrzucona z powodu kolizji, Wtedy system proponuje tę 1 salę.
- *(klient-AI)* Zakładając, że trwa sesja egzaminacyjna, Gdy student próbuje zarezerwować salę, Wtedy system odrzuca rezerwację z komunikatem.

### R-03 Blokada sal przez zajęcia planowe (Must) · klient-AI
Jako pracownik dziekanatu chcę, aby zajęcia z USOS automatycznie blokowały sale, aby nikt nie zarezerwował sali w czasie zajęć.
- Zakładając, że w USOS sala 1.01 ma wykład w poniedziałek 8–10
- Gdy system pobierze plan z USOS
- Wtedy sala 1.01 jest niedostępna do rezerwacji w poniedziałki 8–10
- **Błąd:** Zakładając, że nowy plan z USOS koliduje z istniejącą rezerwacją studenta, Gdy system pobierze plan, Wtedy rezerwacja studenta zostaje anulowana, a student dostaje e-mail z informacją i propozycją innej sali.
- *(łowca-luk)* Zakładając, że USOS jest niedostępny, Gdy mija czas synchronizacji, Wtedy system zachowuje ostatni plan i ponawia próbę co 15 min.
- *(łowca-luk)* Zakładając, że zajęcia w sali 1.01 zostały usunięte z USOS, Gdy system pobierze plan, Wtedy sala 1.01 jest znów dostępna w tym terminie.
- *(łowca-luk)* Zakładając, że rezerwacja studenta 9–11 (także „oczekująca”) częściowo pokrywa się z nowym wykładem 10–12, Gdy system pobierze plan, Wtedy rezerwacja zostaje anulowana i student dostaje e-mail.
- *(łowca-luk)* Zakładając, że nie ma żadnej wolnej sali w tym czasie, Gdy rezerwacja zostaje anulowana przez plan, Wtedy e-mail informuje o braku sali zastępczej.
- *(łowca-luk)* Zakładając, że ten sam plan zostaje pobrany drugi raz, Gdy synchronizacja się kończy, Wtedy student nie dostaje drugiego e-maila.

### R-04 Anulowanie rezerwacji (Must) · V0
Jako użytkownik chcę anulować własną rezerwację, aby zwolnić salę dla innych.
- Zakładając, że student ma rezerwację 2.15 jutro 11–13
- Gdy anuluje ją
- Wtedy sala 2.15 jest wolna jutro 11–13, a rezerwacja ma status „anulowana”
- **Błąd:** Zakładając, że rezerwacja należy do innego użytkownika, Gdy student próbuje ją anulować, Wtedy system odmawia i nie zmienia rezerwacji.

### R-05 Logowanie przez SSO (Must) · V0
Jako użytkownik chcę logować się kontem uczelnianym, aby nie zakładać nowego konta.
- Zakładając, że użytkownik ma aktywne konto uczelniane z rolą „student”
- Gdy loguje się przez SSO
- Wtedy widzi ekran wyszukiwania z uprawnieniami studenta
- **Błąd:** Zakładając, że konto uczelniane jest nieaktywne (np. skreślony student), Gdy użytkownik się loguje, Wtedy system odmawia dostępu z komunikatem.

### R-06 Rezerwacja sprzętu (Should) · V0
Jako prowadzący chcę zarezerwować sprzęt (rzutnik, laptop, mikrofon), aby mieć go na zajęciach dodatkowych.
- Zakładając, że są 2 rzutniki i 1 jest zarezerwowany 12–14
- Gdy prowadzący rezerwuje rzutnik na 13–14
- Wtedy rezerwacja jest potwierdzona, a liczba dostępnych rzutników 13–14 wynosi 0
- *(klient-AI)* Zakładając, że rzutnik miał być zwrócony o 14:00, Gdy portier nie odnotował zwrotu do 15:00, Wtedy system oznacza rzutnik jako „niezwrócony” i wysyła e-mail do wypożyczającego

### R-07 Potwierdzenie i przypomnienie e-mail (Should) · V0, klient-AI
Jako użytkownik chcę dostać e-mail z potwierdzeniem i przypomnienie przed rezerwacją, aby o niej nie zapomnieć.
- Zakładając, że rezerwacja zaczyna się o 11:00
- Gdy rezerwacja zostaje potwierdzona oraz gdy jest 10:00 tego dnia
- Wtedy użytkownik dostaje 2 e-maile: potwierdzenie i przypomnienie

### R-08 Automatyczne zwolnienie niepotwierdzonej sali (Should) · klient-AI
Jako student chcę, aby nieodebrane rezerwacje wygasały, aby sale „na zapas” nie blokowały innych.
- Zakładając, że rezerwacja zaczęła się o 11:00, a portier nie odnotował wydania klucza
- Gdy jest 11:15
- Wtedy rezerwacja ma status „wygasła”, a sala jest wolna

### R-09 Zarządzanie salami i sprzętem (Should) · V0
Jako administrator sal chcę dodawać, edytować i wyłączać sale oraz sprzęt, aby oferta była aktualna.
- Zakładając, że sala 3.02 ma awarię
- Gdy administrator wyłącza ją z rezerwacji na 7 dni
- Wtedy sala 3.02 nie pojawia się w wynikach wyszukiwania przez 7 dni, a właściciele jej rezerwacji dostają e-mail

### R-10 Filtrowanie sal (Could) · V0
Jako student chcę filtrować sale po pojemności i wyposażeniu, aby znaleźć salę dla 8 osób z tablicą.
- Zakładając, że sala 2.15 ma 10 miejsc i tablicę, a 2.16 ma 6 miejsc
- Gdy student filtruje „min. 8 osób, tablica”
- Wtedy wynik zawiera 2.15 i nie zawiera 2.16

### R-11 Moje rezerwacje (Could) · V0
Jako użytkownik chcę widzieć listę moich rezerwacji, aby wiedzieć, gdzie i kiedy mam salę.
- Zakładając, że student ma 2 przyszłe i 1 przeszłą rezerwację
- Gdy otwiera „Moje rezerwacje”
- Wtedy widzi 2 przyszłe rezerwacje posortowane od najbliższej

### R-12 Raport wykorzystania sal (Could) · klient-AI
Jako pracownik dziekanatu chcę raport wykorzystania sal za miesiąc, aby planować przydział sal.
- Zakładając, że w marcu sala 2.15 była zarezerwowana 40 h z 160 h dostępnych
- Gdy pracownik generuje raport za marzec
- Wtedy raport pokazuje dla 2.15 wykorzystanie 25%

### R-13 Rezerwacje cykliczne (Won't – w tej wersji) · klient-AI
Jako prowadzący chcę zarezerwować salę co tydzień przez semestr, aby nie robić tego ręcznie.
- Zakładając, że sala 2.15 jest wolna we wtorki 16–18
- Gdy prowadzący tworzy rezerwację cykliczną na 15 tygodni
- Wtedy powstaje 15 rezerwacji

### R-14 Zatwierdzanie rezerwacji przez dziekanat (Should) · klient-AI
Jako pracownik dziekanatu chcę zatwierdzać rezerwacje studentów, auli, laboratoriów oraz wieczorne i weekendowe, aby kontrolować wykorzystanie drogich sal.
- Zakładając, że student złożył rezerwację sali 2.15 ze statusem „oczekuje na zatwierdzenie”
- Gdy pracownik dziekanatu ją zatwierdza
- Wtedy status zmienia się na „potwierdzona”, a student dostaje e-mail
- Zakładając, że prowadzący rezerwuje zwykłą salę dydaktyczną w dzień roboczy 8–18, Gdy wysyła rezerwację, Wtedy jest ona od razu „potwierdzona”

### R-15 Lista dla portierni (Could) · klient-AI
Jako portier chcę widzieć listę rezerwacji na dany dzień, aby wiedzieć, komu wydać klucz i sprzęt.
- Zakładając, że na 2027-03-10 są 3 potwierdzone i 1 oczekująca rezerwacja
- Gdy portier otwiera listę na ten dzień
- Wtedy widzi 3 potwierdzone rezerwacje posortowane według godziny

**Must: 5 (R-01…R-05) – limit spełniony.** Test INVEST: każda historyjka dotyczy jednej funkcji, ma wartość dla wskazanego aktora, da się ją oszacować i sprawdzić testem (konkretne dane w kryteriach). R-03 zależy od integracji z USOS – świadomie zaakceptowane.

## 4. Wymagania niefunkcjonalne

| ID | Obszar | Wymaganie (liczba i warunek) | Sposób sprawdzenia |
|---|---|---|---|
| NF-01 | Wydajność | Potwierdzenie rezerwacji < 2 s dla 95% żądań przy 200 równoczesnych użytkownikach | test obciążeniowy (k6/JMeter) |
| NF-02 | Wydajność | Wyszukiwanie wolnych sal < 1 s dla 95% żądań przy 500 salach w bazie | test obciążeniowy |
| NF-03 | Dostępność (czas działania) | ≥ 99,5% w miesiącu w godz. 7–22 w dni robocze | monitoring (uptime) |
| NF-04 | Bezpieczeństwo | 100% żądań przez HTTPS; 0 podatności krytycznych/wysokich w skanie | skan OWASP ZAP przed wydaniem |
| NF-05 | Dostępność WCAG | Zgodność z WCAG 2.1 poziom AA, 0 błędów krytycznych | audyt WCAG (axe + test ręczny) |
| NF-06 | Prywatność | Historia rezerwacji usuwana/anonimizowana po 12 miesiącach | przegląd bazy, test zadania czyszczącego |
| NF-07 | Koszt | Koszt hostingu ≤ 200 zł/mies. przy 5 000 aktywnych użytkowników | miesięczny przegląd kosztów |
| NF-08 | Synchronizacja | Plan z USOS nie starszy niż 24 h w 99% czasu | monitoring czasu ostatniej synchronizacji |

## 5. Pytania otwarte (sprzeczności klienta)
- **Pierwszeństwo prowadzący vs student:** klient podał „prowadzący”, potem „kto pierwszy, ten lepszy”, potem „prowadzący wygrywa tylko z niezatwierdzoną rezerwacją”. **Przyjęto ostatnią wersję** – godzi obie zasady i pasuje do R-14.
- **Laboratoria:** najpierw „prowadzący w zwykłych salach od razu”, potem „laboratoria też prowadzących do zatwierdzenia”. **Przyjęto: wszystkie laboratoria do zatwierdzenia** (drogi sprzęt).
- **Obrony i egzaminy komisyjne** a zasada „plan zawsze wygrywa” – rozstrzyga ręcznie dziekanat; poza zakresem automatyzacji.
- **Blokady za nieobecność / niezwrócony sprzęt** – klient nie wie, czy regulamin pozwala. Odłożone do sprawdzenia regulaminu.
