# ADR-000: Atrybuty jakości i karta kata

Status: zaakceptowana

## 3 najważniejsze atrybuty jakości (z Lab 1)
| Atrybut | Liczba | Źródło |
|---|---|---|
| Spójność danych | 0 podwójnych rezerwacji tej samej sali w tym samym czasie, także przy równoczesnych żądaniach | R-02, kryterium współbieżności |
| Wydajność | potwierdzenie rezerwacji < 2 s dla 95% żądań przy 200 równoczesnych użytkownikach; wyszukiwanie < 1 s przy 500 salach | NF-01, NF-02 |
| Koszt i prostota utrzymania | hosting ≤ 200 zł/mies. przy 5 000 aktywnych użytkowników | NF-07 |

Dostępność 99,5% (NF-03) jest ważna, ale przy jednym serwerze uczelni realizujemy ją automatycznym restartem procesu i monitoringiem, a nie redundancją.

## Karta kata (wylosowana)
> **Zespół: nikt w zespole nie zna Javy ani .NET; macie 4 tygodnie do wersji 1.0.**

Wpływ na decyzje: odpada Spring/ASP.NET; liczy się najkrótsza droga do działającego systemu – jeden język, mało infrastruktury, brak rzeczy do nauki „przy okazji” (Docker, broker kolejek). Uwzględnione w ADR-001 i ADR-002.
