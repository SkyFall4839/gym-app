# GymLeague Producer-App

App für Producer (z. B. Veranstalter, Marken): Events organisieren, Posts veröffentlichen, die eigene Reichweite auswerten und die Ranglisten aller Ligen verfolgen.

Gebaut mit **Angular**. Die Daten kommen vom [GymLeague Backend](https://github.com/offrNo/TheBackend)
(Login als Konto mit der Rolle **4 (Producer)**).

## Voraussetzungen

| Name | Version | Hinweis |
|---|---|---|
| Node.js | mindestens 22.22.3 (oder 24.15+) | Pflicht für Angular 22. Version prüfen: `node -v` |
| npm | 8 oder neuer (empfohlen: 11.15.0) | kommt mit Node.js. Prüfen: `npm -v` |
| Git | aktuelle Version | zum Klonen des Repositorys |
| Browser | aktueller Chrome, Firefox, Safari oder Edge |  |
| GymLeague Backend | erreichbar (Render oder lokal) | siehe [TheBackend](https://github.com/offrNo/TheBackend) |
| Konto | Producer (Rolle 4) | mit Login im Backend (siehe Hinweise) |

Die Angular CLI muss **nicht** global installiert werden – `npm start` und
`npm run build` benutzen die Version aus dem Projekt (`npx ng ...`).

### Abhängigkeiten

Werden mit `npm install` automatisch installiert (Versionen aus `package.json`):

| Paket | Version | Zweck |
|---|---|---|
| `@angular/core` | ^22.2.2 | Angular-Framework (auch common, compiler, forms, router, platform-browser) |
| `@angular/ssr` | ^22.2.2 | Server-Rendering-Unterstützung von Angular |
| `@angular/platform-server` | ^22.2.2 | Server-Rendering |
| `express` | ^5.1.0 | Server für das Server-Rendering |
| `rxjs` | ~7.8.0 | Asynchrone Datenströme (HTTP-Anfragen) |
| `tslib` | ^2.3.0 | TypeScript-Hilfsfunktionen |

Nur für die Entwicklung:

| Paket | Version | Zweck |
|---|---|---|
| `@angular/cli` | ^22.2.2 | Befehle `ng serve`, `ng build` |
| `@angular/build` | ^22.2.2 | Build-System |
| `typescript` | ~6.0.3 | TypeScript-Compiler |
| `vitest` | ^4.0.8 | Unit-Tests (`npm test`) |
| `jsdom` | ^28.0.0 | Browser-Umgebung für Tests |
| `prettier` | ^3.8.1 | Code-Formatierung |

## Installation & Start

```bash
npm install
npm start            # Entwicklungsserver auf http://localhost:4203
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
Testkonto siehe Hinweise.

## Seiten

| Route | Inhalt |
|---|---|
| `/` | Login |
| `/stats` | Kennzahlen: Follower, Events, Publikum (Teilnehmer der eigenen Events), Posts |
| `/ranking` | Ranglisten: Gyms, Coaches (Team-Punkte) und Athleten |
| `/feed` | Feed, Posts liken |
| `/creating` | Post oder Event erstellen |
| `/events` | Übersicht der eigenen Events mit Teilnehmern |
| `/profile` | Eigenes Profil |
| `/profilesettings` | Profil und Profilbild bearbeiten |
| `/chats` | Freundschaftsanfragen und Chats |
| `/notifications` | Benachrichtigungen |
| `/about` | Über die App |

## Projektstruktur

```
src/app/
  services/      Ein Service pro Backend-Bereich (Posts, Events, Profile, ...)
  model/         TypeScript-Typen der Daten vom Backend
  components/    Wiederverwendbare Bausteine (Footer, Header, ...)
  <seite>/       Ein Ordner pro Seite
  app.routes.ts  Alle Routen
```

## Hinweise

- Testkonto: `testappproducer`, passwort: password
- Im Unterschied zur Gym-App gibt es **keine Authentifizierung** von Mitgliedern:
  Producer haben keine Mitglieder und bekommen keine Team-Punkte.
- Die Seiten werden im Browser gerendert (`RenderMode.Client` in `app.routes.server.ts`),
  weil alle Seiten ein Login brauchen.
  
## KI-Deklaration
Das Konzept der Producer-Rolle und der Funktionsumfang stammen von mir. Die App wurde auf meine Anweisung von Claude (Anthropic) als Kopie meiner Gym-App erstellt und angepasst (ohne Mitglieder-Authentifizierung, mit eigener Statistik- und Ranglisten-Seite). Die zugrunde liegenden Seiten und Komponenten stammen aus meiner Gym- bzw. User-App. Claude hat außerdem das README und die Capacitor-Einrichtung für Android/iOS erstellt.

## Design

Gleiches Design wie die User-App (`src/styles.scss`), nur die Akzentfarbe ist pro App anders
(User: Petrol-Türkis, Coach: Amber, Gym: Violett, Producer: Hellblau).
