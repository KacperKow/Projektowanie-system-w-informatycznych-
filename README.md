# PSI – projekt zespołowy

**Zespół:** projekt indywidualny (1 osoba)

| Osoba | Login GitHub |
|---|---|
| Kacper Kowalczyk | [KacperKow](https://github.com/KacperKow) |

**Temat roboczy:** System rezerwacji sal i sprzętu na uczelni (RezSala)

## Uruchomienie

Wymagany **Node.js ≥ 22.13** (zalecany 24 LTS) – sprawdź: `node -v`.

```bash
npm ci        # instalacja zależności (raz)
npm start     # start aplikacji
```

Aplikacja działa pod http://localhost:3000/health (odpowiedź `{"status":"ok", ...}`).
Baza SQLite tworzy się sama w `data/rezsala.db`. Opcjonalnie skopiuj `.env.example` do `.env`, by zmienić port lub ścieżkę bazy.

Testy (w tym test granic modułów): `npm test`.

## Dokumentacja
- [docs/decyzje/](docs/decyzje/) – ADR-y (atrybuty jakości, styl architektury, stos i baza)
- [AGENTS.md](AGENTS.md) – zasady dla agentów AI
- [docs/wymagania.md](docs/wymagania.md) – aktorzy, wersja 0, historyjki, wymagania niefunkcjonalne
- [docs/ai-log.md](docs/ai-log.md) – log pracy z AI i refleksja

## Etapy
- `v0.1-wymagania` – Lab 1: wymagania
- `v0.2-model` – Lab 2: model (C4, sekwencje, stany)
- `v0.3-szkielet` – Lab 3: ADR-y, szkielet, CI
