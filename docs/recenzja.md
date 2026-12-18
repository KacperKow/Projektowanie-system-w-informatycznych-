# Recenzja krzyżowa – Lab 2

Projekt jest indywidualny, więc nie było sąsiedniego zespołu. Rolę recenzenta pełniła osobna instancja Claude, która przeczytała `docs/wymagania.md` i `docs/architektura.md` (wersję sprzed poprawek z recenzji).

## Odpowiedzi recenzenta na 6 pytań

| # | Pytanie | Odpowiedź (skrót) |
|---|---|---|
| 1 | Czy każda strzałka ma nazwaną akcję? | Prawie: w sekwencji R-03 brak odpowiedzi bazy po „Znajdź salę zastępczą”. |
| 2 | Czy nazwy pochodzą z języka klienta? | W większości tak; wyciekają „API”, „token”, „kolejka”. |
| 3 | Czy granica systemu i systemy zewnętrzne są jawne? | W C4 tak; w sekwencji R-03 e-mail omija Pocztę uczelnianą. |
| 4 | Czy diagramy zgadzają się z kryteriami? | Częściowo – rozjazdy przy R-06, R-01, R-02. |
| 5 | Czy pokazane są ścieżki błędów? | Tak dla R-02 i R-03; brak dla R-05, awarii poczty, niezwróconego sprzętu. |
| 6 | Czy nowa osoba zrozumie diagram? | Raczej tak; niejasne, czy maszyna stanów obejmuje sprzęt i skąd system zna termin sesji. |

## Uwagi z recenzji i odpowiedzi

### Uwaga 1 – Maszyna stanów nie obsługuje zwrotu sprzętu ani stanu „niezwrócony”
- **Gdzie:** architektura.md §5, `WTrakcie --> Zakonczona`.
- **Co:** rezerwacja kończy się bez odnotowania zwrotu; brak stanu „niezwrócony”.
- **Dlaczego:** kryterium R-06 (niezwrócony rzutnik → status i e-mail).
- **Propozycja:** dodać stan „Niezwrócony” do maszyny stanów rezerwacji.
- **Odpowiedź: ODRZUCONA (częściowo przyjęta).** Maszyna stanów opisuje rezerwację **sali**; R-06 dotyczy wypożyczenia **sprzętu**, które ma własny cykl życia. Dodanie stanów sprzętu do rezerwacji sali pomieszałoby dwa obiekty. Przyjęliśmy tylko doprecyzowanie: nagłówek „Rezerwacja sali” i notka, że maszyna stanów wypożyczenia sprzętu powstanie na Lab 3.

### Uwaga 2 – Sekwencja R-02 nie pokazuje współbieżności, sali wyłączonej ani źródła sesji
- **Gdzie:** architektura.md §3, krok „zapisz jednym krokiem”; §1.
- **Co:** brak gałęzi dla równoczesnej rezerwacji, brak warunku „sala wyłączona” (R-09), nie wiadomo, kto ustala sesję; kryterium współbieżności w R-02 mówi „potwierdzona” wbrew R-14.
- **Odpowiedź: PRZYJĘTA.** Dodana gałąź „inna osoba zarezerwowała salę chwilę wcześniej”, kolizja obejmuje salę wyłączoną, w C4 L1 dziekanat „ustala terminy sesji”, kryterium R-02 poprawione na „przyjęta (oczekuje na zatwierdzenie)”.

### Uwaga 3 – Sekwencja R-03 omija Pocztę uczelnianą i pomija „zajęcia usunięte” oraz „plan nieaktualny”
- **Gdzie:** architektura.md §4 i §2.
- **Co:** `P->>S` z pominięciem poczty; brak odblokowania sal po usunięciu zajęć; czas synchronizacji nigdzie nie jest odczytywany.
- **Dlaczego:** R-03 (sala znów dostępna), R-01 (ostrzeżenie > 24 h), NF-08.
- **Odpowiedź: PRZYJĘTA.** Dodany uczestnik „Poczta uczelniana”, krok „zablokuj nowe zajęcia, odblokuj usunięte”, odpowiedź bazy z wynikiem szukania sali, w C4 L2 API „odczytuje czas ostatniej synchronizacji”.

## Recenzja dla sąsiadów
Brak sąsiedniego zespołu (projekt indywidualny) – tej części nie dało się wykonać.
