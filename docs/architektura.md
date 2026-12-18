# Architektura – RezSala

Szkice wygenerowało AI (Claude) promptem „diagram z jawnymi założeniami” z instrukcji; każdy diagram został przeczytany i poprawiony – zmiany w [log-poprawek.md](log-poprawek.md). Technologie w C4 poziom 2 dopisane na Lab 3 zgodnie z [ADR-001](decyzje/ADR-001-styl-architektury.md) i [ADR-002](decyzje/ADR-002-stos-i-baza.md); wszystkie kontenery poza przeglądarką działają w jednym procesie (modularny monolit).

## 1. C4 poziom 1 – kontekst

```mermaid
flowchart LR
    student(["Student"])
    prowadzacy(["Prowadzący"])
    dziekanat(["Pracownik dziekanatu"])
    admin(["Administrator sal"])
    portier(["Portier"])

    sys["RezSala<br/>system rezerwacji sal i sprzętu"]

    usos[["USOS · system zewnętrzny"]]
    sso[["Logowanie uczelniane SSO · system zewnętrzny"]]
    poczta[["Poczta uczelniana · system zewnętrzny"]]

    student -->|"wyszukuje sale, rezerwuje, anuluje"| sys
    prowadzacy -->|"rezerwuje sale i sprzęt, odwołuje"| sys
    dziekanat -->|"zatwierdza i odrzuca rezerwacje, ustala terminy sesji, pobiera raporty"| sys
    admin -->|"dodaje, edytuje i wyłącza sale oraz sprzęt"| sys
    portier -->|"sprawdza listę dnia, odnotowuje wydanie i zwrot"| sys

    sys -->|"pobiera plan zajęć i dane osób"| usos
    sys -->|"uwierzytelnia użytkownika i pobiera rolę"| sso
    sys -->|"wysyła potwierdzenia, przypomnienia, powiadomienia"| poczta
```

**Założenia AI (zaakceptowane):** RezSala tylko czyta z USOS; wszyscy aktorzy, także portier, logują się przez SSO; USOS, SSO i poczta są poza granicą systemu.

## 2. C4 poziom 2 – kontenery

```mermaid
flowchart LR
    uzytkownicy(["Student, prowadzący, dziekanat, administrator, portier"])

    subgraph rezsala ["RezSala – granica systemu"]
        web["Aplikacja web<br/>interfejs dla wszystkich ról<br/><i>HTML + JS w przeglądarce</i>"]
        api["API<br/>reguły rezerwacji, kolizje, zatwierdzanie, raporty<br/><i>Node.js + Express</i>"]
        sync["Synchronizacja planu<br/>pobiera plan, wykrywa kolizje, ponawia co 15 min<br/><i>moduł Node.js, zadanie w tle</i>"]
        harm["Harmonogram zadań<br/>wygaszanie, przypomnienia, niezwrócony sprzęt, anonimizacja<br/><i>zadanie w tle w procesie Node.js</i>"]
        powiad["Wysyłka powiadomień<br/>kolejka e-maili bez duplikatów<br/><i>moduł Node.js, outbox w tabeli pow_kolejka</i>"]
        db[("Baza danych<br/>sale, sprzęt, rezerwacje, kopia planu<br/><i>SQLite, tabele z prefiksem modułu</i>")]
    end

    usos[["USOS · zewn."]]
    sso[["SSO · zewn."]]
    poczta[["Poczta uczelniana · zewn."]]

    uzytkownicy -->|"korzysta przez przeglądarkę"| web
    web -->|"żądania: wyszukaj, zarezerwuj, zatwierdź"| api
    web -->|"przekierowuje do logowania"| sso
    api -->|"sprawdza token i rolę"| sso
    api -->|"czyta i zapisuje rezerwacje, odczytuje czas ostatniej synchronizacji"| db
    sync -->|"pobiera plan zajęć"| usos
    sync -->|"zapisuje plan, anuluje kolidujące rezerwacje"| db
    harm -->|"zmienia statusy rezerwacji i sprzętu"| db
    api -->|"zlecenie e-maila"| powiad
    sync -->|"zlecenie e-maila o anulowaniu"| powiad
    harm -->|"zlecenie przypomnienia"| powiad
    powiad -->|"wysyła e-maile"| poczta
```

**Założenia AI (zaakceptowane):** jedna aplikacja web dla wszystkich ról (uprawnienia z roli SSO); synchronizacja, harmonogram i wysyłka działają w tle, więc awaria USOS lub poczty nie blokuje rezerwowania; jedna baza chroni przed podwójną rezerwacją.

## 3. Diagram sekwencji 1 – R-02 Rezerwacja sali (ścieżka główna i błędy reguł)

```mermaid
sequenceDiagram
    actor S as Student
    participant W as Aplikacja web
    participant A as API
    participant B as Baza danych

    S->>W: Wybiera salę 2.15, dzień i godziny 11–13
    W->>A: Złóż rezerwację (sala, początek, koniec)
    A->>A: Sprawdź reguły: przyszły termin, ≤ 3 h, ≤ 14 dni, poza sesją
    alt reguła naruszona
        A-->>W: Odrzucono + powód
        W-->>S: Komunikat z powodem
    else reguły spełnione
        A->>B: Sprawdź kolizję (zajęcia, rezerwacje, sala wyłączona) i limit 3 h dziennie, zapisz jednym krokiem
        alt sala zajęta lub wyłączona
            B-->>A: Kolizja
            A->>B: Znajdź do 3 wolnych sal w tym samym czasie
            B-->>A: 0–3 sale
            A-->>W: Odrzucono + propozycje sal
            W-->>S: Komunikat i propozycje
        else inna osoba zarezerwowała salę chwilę wcześniej
            B-->>A: Konflikt – przyjęta została tylko pierwsza prośba
            A-->>W: Odrzucono + propozycje sal
            W-->>S: Komunikat i propozycje
        else przekroczony limit 3 h dziennie
            B-->>A: Limit przekroczony
            A-->>W: Odrzucono – limit dzienny
            W-->>S: Komunikat o limicie
        else sala wolna
            B-->>A: Zapisano „oczekuje na zatwierdzenie”
            A-->>W: Przyjęto do zatwierdzenia
            W-->>S: Rezerwacja w „Moje rezerwacje”
        end
    end
```

## 4. Diagram sekwencji 2 – R-03 Synchronizacja planu (ścieżki błędów)

```mermaid
sequenceDiagram
    participant H as Synchronizacja planu
    participant U as USOS
    participant B as Baza danych
    participant P as Wysyłka powiadomień
    participant M as Poczta uczelniana
    actor S as Student

    H->>U: Pobierz plan zajęć
    alt USOS nie odpowiada
        U--xH: Brak odpowiedzi
        H->>B: Zachowaj ostatni plan, zapisz czas próby
        Note over H: Ponowienie za 15 min
    else plan pobrany
        U-->>H: Plan zajęć
        H->>B: Zapisz plan: zablokuj nowe zajęcia, odblokuj usunięte
        H->>B: Znajdź rezerwacje kolidujące z planem (także częściowo i oczekujące)
        alt brak kolizji
            B-->>H: Brak
        else jest kolizja
            B-->>H: Lista kolidujących rezerwacji
            H->>B: Anuluj rezerwacje z przyczyną „plan zajęć”
            H->>B: Znajdź salę zastępczą
            B-->>H: Wynik szukania sali zastępczej
            alt sala zastępcza istnieje
                H->>P: Zleć e-mail: anulowano + propozycja sali
            else brak wolnej sali
                H->>P: Zleć e-mail: anulowano, brak sali zastępczej
            end
            P->>M: Wyślij e-mail (najwyżej jeden na rezerwację)
            M->>S: E-mail
        end
    end
```

## 5. Maszyna stanów – Rezerwacja sali

Diagram dotyczy rezerwacji **sali**. Wypożyczenie sprzętu (R-06: wydany, zwrócony, niezwrócony) to osobny obiekt – jego maszyna stanów powstanie na Lab 3.

```mermaid
stateDiagram-v2
    state "Oczekuje na zatwierdzenie" as Oczekuje
    state "Potwierdzona" as Potwierdzona
    state "Odrzucona" as Odrzucona
    state "Anulowana" as Anulowana
    state "Wygasła" as Wygasla
    state "W trakcie" as WTrakcie
    state "Zakończona" as Zakonczona

    [*] --> Oczekuje: złożona przez studenta lub na aulę, laboratorium, wieczór, weekend
    [*] --> Potwierdzona: złożona przez prowadzącego na zwykłą salę 8–18

    Oczekuje --> Potwierdzona: dziekanat zatwierdza
    Oczekuje --> Odrzucona: dziekanat odrzuca
    Oczekuje --> Anulowana: użytkownik anuluje / kolizja z planem / sala wyłączona
    Oczekuje --> Wygasla: nadszedł początek bez zatwierdzenia

    Potwierdzona --> Anulowana: użytkownik anuluje / kolizja z planem / sala wyłączona
    Potwierdzona --> WTrakcie: portier wydał klucz
    Potwierdzona --> Wygasla: 15 min po początku bez wydania klucza

    WTrakcie --> Zakonczona: minął koniec terminu

    Odrzucona --> [*]
    Anulowana --> [*]
    Wygasla --> [*]
    Zakonczona --> [*]
```

| Stan | Użytkownik może | Nie może |
|---|---|---|
| Oczekuje na zatwierdzenie | anulować | zmienić terminu (musi złożyć nową) |
| Potwierdzona | anulować | przedłużyć ponad limit |
| W trakcie | – | anulować (sala jest już używana) |
| Odrzucona, Anulowana, Wygasła, Zakończona | – | nic – stany końcowe, ponowna próba = nowa rezerwacja |

**Przejście zabronione (przykład):** *Zakończona → Anulowana* – rezerwacja, która się odbyła, nie może zostać anulowana, bo zafałszowałoby to raport wykorzystania sal (R-12) i historię wydania klucza.
