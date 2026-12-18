# Event storming – RezSala

Oś zdarzeń od lewej do prawej (czas). 🟧 zdarzenie (czas przeszły) · 🟦 polecenie · 🟨 kto wydaje.

| # | 🟨 Aktor | 🟦 Polecenie | 🟧 Zdarzenie |
|---|---|---|---|
| 1 | System (harmonogram) | Pobierz plan z USOS | Plan zajęć zsynchronizowany |
| 2 | System | Zablokuj sale z planu | Sala zablokowana przez zajęcia |
| 3 | Student / prowadzący | Zaloguj się | Użytkownik zalogowany |
| 4 | Student | Wyszukaj wolne sale | Wolne sale wyszukane |
| 5 | Student | Zarezerwuj salę | Rezerwacja złożona |
| 6 | System | Odrzuć kolizję | Rezerwacja odrzucona z powodu kolizji |
| 7 | Prowadzący | Zarezerwuj salę dydaktyczną | Rezerwacja potwierdzona automatycznie |
| 8 | Pracownik dziekanatu | Zatwierdź rezerwację | Rezerwacja zatwierdzona |
| 9 | Pracownik dziekanatu | Odrzuć rezerwację | Rezerwacja odrzucona przez dziekanat |
| 10 | System | Wyślij potwierdzenie | Potwierdzenie wysłane |
| 11 | System (harmonogram) | Wyślij przypomnienie | Przypomnienie wysłane |
| 12 | Portier | Wydaj klucz | Klucz wydany |
| 13 | System (harmonogram) | Zwolnij nieodebraną salę | Rezerwacja wygasła |
| 14 | Użytkownik | Anuluj rezerwację | Rezerwacja anulowana |
| 15 | System | Anuluj kolidującą rezerwację | Rezerwacja anulowana przez plan zajęć |
| 16 | Portier | Wydaj sprzęt | Sprzęt wydany |
| 17 | Portier | Przyjmij zwrot | Sprzęt zwrócony |
| 18 | System (harmonogram) | Sprawdź zwroty | Sprzęt oznaczony jako niezwrócony |
| 19 | Administrator sal | Wyłącz salę | Sala wyłączona z użytku |
| 20 | System | Zakończ termin | Rezerwacja zakończona |

## 🟥 Pytania otwarte i miejsca sporne
1. Kto zatwierdza rezerwacje w weekend, gdy dziekanat nie pracuje?
2. Czy „Klucz wydany” to to samo co potwierdzenie obecności, czy portier odnotowuje obecność osobno?
3. Czy prowadzący może „przejąć” salę z niezatwierdzoną rezerwacją studenta bez decyzji dziekanatu?
4. Co dzieje się z rezerwacją oczekującą, gdy dziekanat jej nie rozpatrzy do terminu – wygasa czy zostaje zatwierdzona automatycznie?
5. Czy anulowanie rezerwacji przez plan zajęć dotyczy też obron i egzaminów komisyjnych?
6. Czy wyłączenie sali (awaria) anuluje rezerwacje od razu, czy dopiero po decyzji administratora?
7. Kto wprowadza kalendarz sesji egzaminacyjnej i dni wolnych?

### Pytania dopisane z diagramów AI (krok 3)
8. Czy RezSala ma zgłaszać rezerwacje z powrotem do USOS?
9. Czy USOS udostępnia powiadomienia o zmianach planu, czy trzeba cyklicznie pobierać cały plan – i jak często?
10. Gdzie system ma być hostowany i czy dane osobowe z USOS mogą opuścić infrastrukturę uczelni?
11. Co znaczy „3 najbliższe wolne sale”: położeniem, terminem czy podobieństwem wyposażenia?
12. Czy limit 3 h dziennie liczy rezerwacje oczekujące, czy tylko potwierdzone?
13. Co, gdy klucz nie zostanie zwrócony po zakończeniu rezerwacji?
14. Czy dziekanat może cofnąć decyzję (zatwierdzić wcześniej odrzuconą rezerwację)?
