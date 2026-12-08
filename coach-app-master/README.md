# GymLeague Coach-App

App für Coaches: Athleten finden und aufnehmen, Trainingspläne erstellen, Events organisieren und posten.

Gebaut mit **Angular**. Die Daten kommen vom [GymLeague Backend](https://github.com/offrNo/TheBackend)
(Login als Konto mit der Rolle **2 (Coach)**).

## Voraussetzungen

| Name | Version | Hinweis |
|---|---|---|
| Node.js | mindestens 22.22.3 (oder 24.15+) | Pflicht für Angular 22. Version prüfen: `node -v` |
| npm | 8 oder neuer (empfohlen: 11.15.0) | kommt mit Node.js. Prüfen: `npm -v` |
| Git | aktuelle Version | zum Klonen des Repositorys |
| Browser | aktueller Chrome, Firefox, Safari oder Edge |  |
| GymLeague Backend | erreichbar (Render oder lokal) | siehe [TheBackend](https://github.com/offrNo/TheBackend) |
| Konto | Coach (Rolle 2) | mit Login im Backend (Testdaten: Passwort `testpassword`) |

Die Angular CLI muss **nicht** global installiert werden – `npm start` und
`npm run build` benutzen die Version aus dem Projekt (`npx ng ...`).

### Abhängigkeiten

Werden mit `npm install` automatisch installiert (Versionen aus `package.json`):

| Paket | Version | Zweck |
|---|---|---|
| `@angular/core` | ^22.2.1 | Angular-Framework (auch common, compiler, forms, router, platform-browser) |
| `@angular/ssr` | ^22.2.1 | Server-Rendering-Unterstützung von Angular |
| `rxjs` | ~7.8.0 | Asynchrone Datenströme (HTTP-Anfragen) |
| `tslib` | ^2.3.0 | TypeScript-Hilfsfunktionen |

Nur für die Entwicklung:

| Paket | Version | Zweck |
|---|---|---|
| `@angular/cli` | ^22.2.1 | Befehle `ng serve`, `ng build` |
| `@angular/build` | ^22.2.1 | Build-System |
| `typescript` | ~6.0.3 | TypeScript-Compiler |
| `vitest` | ^4.0.8 | Unit-Tests (`npm test`) |
| `jsdom` | ^28.0.0 | Browser-Umgebung für Tests |
| `prettier` | ^3.8.1 | Code-Formatierung |

## Installation & Start

```bash
npm install
npm start            # Entwicklungsserver auf http://localhost:4201
```

Weitere Befehle:

| Befehl | Beschreibung |
|---|---|
| `npm run build` | Produktions-Build nach `dist/` |
| `npm test` | Unit-Tests |

## Backend-Adresse

Die Adresse des Backends steht an **einer** Stelle: `src/app/services/apiservice.ts`

```ts
export const API_CONFIG = {
  baseurl: `https://thebackend-kbpx.onrender.com/api`
};
```

Für ein lokales Backend auf `http://localhost:5000/api` ändern.

> Der kostenlose Render-Server schläft nach einiger Zeit ein. Die erste Anfrage
> (meist der Login) kann deshalb bis zu einer Minute dauern.

## Login

Nach dem Login wird das Token im `sessionStorage` gespeichert. Der
`auth.interceptor.ts` hängt es automatisch an jede Anfrage an, und der `auth.guard.ts`
schützt alle Seiten außer dem Login.

Testkonto (nach `testdata_db.py` im Backend): siehe unten, Passwort `testpassword`.

## Seiten

| Route | Inhalt |
|---|---|
| `/` | Login |
| `/home` | Startseite mit Profilen |
| `/feed` | Feed, Posts erstellen und liken |
| `/authent` | User suchen und ins eigene Gym aufnehmen |
| `/plans` | Trainingspläne ansehen und erstellen |
| `/ranking` | Eigene Team-Punkte und Platz, Coach-Liga und Gym-Liga |
| `/events` | Übersicht der eigenen Events mit Teilnehmern, neues Event erstellen |
| `/profile` | Eigenes Profil |
| `/profilesettings` | Profil bearbeiten |
| `/chats` | Freundschaftsanfragen und Chats |
| `/notifications` | Benachrichtigungen |
| `/about` | Über die App |

## Projektstruktur

```
src/app/
  services/      Ein Service pro Backend-Bereich (Posts, Events, Profile, ...)
  model/         TypeScript-Typen der Daten vom Backend
  components/    Wiederverwendbare Bausteine (Footer, Header, ...)
  <seite>/       Je ein Ordner pro Seite
  app.routes.ts  Alle Routen
```

## Hinweise

- Testkonto: `testappcoach`, testpasswort: testpassword
- Ein Coach muss im Backend einem Gym zugeordnet sein (Feld `auth` im User-Dokument),
  um User über `/authent` aufnehmen zu können.
- Training eintragen und an Events teilnehmen ist nur in der User-App möglich.

  
## KI-Deklaration
Aufbau, Seiten und Logik der App habe ich selbst erstellt. Claude (Anthropic) und Gemini habe ich zum Debuggen benutzt. Claude hat die Services an die Backend-Pfade angepasst, das Layout der User-App auf diese App übertragen (eigene Akzentfarbe, Header/Footer, Gestaltung aller Seiten), die Seiten für Events-Übersicht, Rangliste und die Athleten-Suche gestaltet bzw. ergänzt, sowie Kommentare, README und die Capacitor-Einrichtung für Android/iOS erstellt. Copilot wurde nur zum Vervollständigen von Befehlen genutzt.

## Design

Gleiches Design wie die User-App (`src/styles.scss`), nur die Akzentfarbe ist pro App anders
(User: Petrol-Türkis, Coach: Amber, Gym: Violett, Producer: Hellblau).
