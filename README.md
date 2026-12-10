# Tavola – Restaurant-Website mit Online-Reservierung

Website für ein (fiktives) Restaurant mit drei Standorten: Speisekarte mit Filtern, Standortseiten und eine Tischreservierung mit echten Geschäftsregeln.

**Live-Demo:** https://tavola-restaurant-psi.vercel.app

![Startseite](docs/startseite.jpg)

## Funktionen

- **Speisekarte** nach Kategorie und Ernährung (vegetarisch, vegan, glutenfrei) filtern
- **Reservierung** mit typisiertem Reactive Form
  - Uhrzeiten werden aus den Öffnungszeiten berechnet (montags Ruhetag, am Wochenende durchgehend)
  - keine Termine in der Vergangenheit, mind. 1 Stunde Vorlauf, höchstens 60 Tage im Voraus
  - Kapazitätsprüfung pro Standort und Uhrzeit
- **Meine Reservierungen**: kommende und vergangene Reservierungen, Stornierung bis 2 Stunden vorher
- **Anmeldung** mit Supabase Auth (nur wenn ein Supabase-Projekt konfiguriert ist)
- **Barrierefreiheit**: Skip-Link, sichtbarer Fokus, `aria-pressed` an Filtern, Fehlermeldungen mit `aria-describedby`, mobiles Menü mit `aria-expanded` und Escape

| Speisekarte | Reservierung |
| --- | --- |
| ![Speisekarte](docs/speisekarte.jpg) | ![Reservierung](docs/reservierung.jpg) |

## Technik

- **Angular 22**: Standalone Components, Signals, zoneless Change Detection, neue Control-Flow-Syntax (`@if`, `@for`), Lazy Loading pro Route, `withComponentInputBinding` für Query-Parameter
- **Supabase**: Postgres, Auth und Row Level Security
- **Vitest** über `@angular/build:unit-test`
- **GitHub Actions**: Tests und Build bei jedem Push

## Sicherheit und Datenhaltung

Reservierungen werden nicht direkt in die Tabelle geschrieben, sondern über die Postgres-Funktionen `create_reservation` und `cancel_reservation` ([Migration](supabase/migrations/20261210180000_reservations.sql)):

- Öffnungszeiten, Vorlauf und Kapazität werden **in der Datenbank** geprüft, nicht nur im Browser
- ein Advisory Lock pro Standort/Datum/Uhrzeit verhindert, dass zwei gleichzeitige Buchungen die letzten Plätze doppelt vergeben
- Row Level Security: jede Person sieht nur ihre eigenen Reservierungen
- der Supabase-Client wird erst bei Bedarf geladen, im Demo-Modus gar nicht (Initial-Bundle ca. 80 kB komprimiert)

## Demo-Modus

Ohne Supabase-Konfiguration läuft die App vollständig im Browser: Reservierungen landen in `localStorage`, die Geschäftsregeln sind dieselben.

## Lokal starten

Voraussetzung: Node.js 24

```bash
npm install
npm start          # http://localhost:4200
npm test           # Unit-Tests
npm run build
```

Mit eigenem Supabase-Projekt: Migration aus `supabase/migrations` ausführen und URL sowie Anon-Key in `src/environments/environment.ts` eintragen.

## Projektstruktur

```
src/app/
  core/       Modelle, Daten, Geschäftsregeln, Services, Guard
  layout/     Header und Footer
  features/   Seiten (lazy geladen)
supabase/migrations/   Tabellen, RLS und Funktionen
```

---

Fiktives Restaurant – Portfolio-Projekt. Fotos von [Pexels](https://www.pexels.com).
