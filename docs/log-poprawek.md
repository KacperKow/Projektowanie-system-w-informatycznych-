# Log poprawek – Lab 2

Źródło szkiców: Claude (osobna instancja), prompt „diagram z jawnymi założeniami” z instrukcji, wejście: `docs/wymagania.md`.

## A. Poprawki diagramów od AI

| # | Diagram | Co zmieniliśmy | Dlaczego |
|---|---|---|---|
| 1 | C4 poziom 1 | Składnię `C4Context` zamieniliśmy na `flowchart LR` jak w szablonie z instrukcji. | `C4Context` jest w Mermaid eksperymentalny i układa elementy nieczytelnie; flowchart renderuje się pewnie na GitHubie. |
| 2 | C4 poziom 1 | Usunęliśmy z opisów strzałek technologie (HTTPS, SAML/OIDC, SMTP, „API”). | Instrukcja: technologie wybieramy dopiero w ADR na Lab 3; poziom 1 ma być zrozumiały dla klienta. |
| 3 | C4 poziom 2 | Usunęliśmy technologie kontenerów (React, Spring Boot / Node.js, PostgreSQL) i nazwę „SPA”. | Jak wyżej – AI samo wybrało technologie, choć wymagania tego nie mówią. |
| 4 | C4 poziom 2 | Opisaliśmy strzałki tym, co przepływa („zlecenie e-maila”, „żądania: wyszukaj, zarezerwuj, zatwierdź”) zamiast „Używa”, „Wywołuje”. | Kryterium „Gotowe, gdy”: strzałki mówią, co przepływa. |
| 5 | Sekwencja R-02 | Usunęliśmy kroki SQL (`BEGIN`, `SELECT … FOR UPDATE`, `ROLLBACK`, `COMMIT`) i kody HTTP; jeden krok „sprawdź kolizję i limit, zapisz jednym krokiem”. | Nazwy z kodu zamiast języka klienta (pytanie recenzji 2); szczegóły bazy to decyzja Lab 3. |
| 6 | Sekwencja R-02 | Rozdzieliliśmy błąd „przekroczony limit 3 h dziennie” od „sala zajęta”; przy limicie system **nie** proponuje innych sal. | AI wrzuciło oba błędy do jednej gałęzi z propozycjami – inne sale też przekroczyłyby limit, więc propozycje byłyby mylące (kryteria R-02). |
| 7 | Sekwencja R-02 | Usunęliśmy e-mail „przyjęto rezerwację” przy złożeniu. | Założenie AI niezgodne z R-07 – e-mail z potwierdzeniem wysyłamy dopiero po zatwierdzeniu (R-14). |
| 8 | Sekwencja – nowy diagram | Dodaliśmy drugi diagram: R-03 synchronizacja planu z błędami (USOS nie odpowiada, kolizja, brak sali zastępczej, jeden e-mail). | AI narysowało tylko jeden diagram sekwencji; instrukcja wymaga dwóch, a kryteria R-03 opisują te błędy. |
| 9 | Maszyna stanów | Z przejścia Oczekuje → Anulowana usunęliśmy „prowadzący ma pierwszeństwo”; połączyliśmy przyczyny anulowania w jedną etykietę. | Pierwszeństwo prowadzącego to nierozstrzygnięte pytanie otwarte (zdarzenia.md, pyt. 3); AI przyjęło je jako fakt. |
| 10 | Maszyna stanów | „W trakcie” kończy się „minął koniec terminu” zamiast „koniec rezerwacji / zwrot klucza”; dodaliśmy tabelę „co można / czego nie”. | Zwrot klucza nie jest w wymaganiach (pytanie 13 dopisane do listy); instrukcja każe dla każdego stanu określić dozwolone akcje. |

## B. Poprawki po recenzji krzyżowej (docs/recenzja.md)

| # | Diagram | Co zmieniliśmy | Dlaczego |
|---|---|---|---|
| 11 | Sekwencja R-02 | Dodana gałąź „inna osoba zarezerwowała salę chwilę wcześniej”; kolizja obejmuje salę wyłączoną. | Uwaga 2 – kryterium współbieżności R-02 i R-09. |
| 12 | C4 poziom 1 | Dziekanat „ustala terminy sesji”. | Uwaga 2 – skąd system zna sesję egzaminacyjną (R-02). |
| 13 | Wymagania R-02 | Kryterium współbieżności: „przyjęta (oczekuje na zatwierdzenie)” zamiast „potwierdzona”. | Uwaga 2 – sprzeczność z R-14. |
| 14 | Sekwencja R-03 | Dodany uczestnik „Poczta uczelniana”, odpowiedź bazy z wynikiem szukania sali, krok „odblokuj usunięte”. | Uwaga 3 – jawne systemy zewnętrzne, kryterium R-03. |
| 15 | C4 poziom 2 | API „odczytuje czas ostatniej synchronizacji”. | Uwaga 3 – ostrzeżenie o planie starszym niż 24 h (R-01, NF-08). |
| 16 | Maszyna stanów | Nagłówek „Rezerwacja sali” i notka o osobnej maszynie stanów sprzętu. Stanu „Niezwrócony” nie dodaliśmy. | Uwaga 1 odrzucona: sprzęt to osobny obiekt. |