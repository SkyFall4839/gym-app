# GymLeague User-App

Die App für Sportler: Trainingspläne erstellen und Trainings eintragen, Punkte sammeln, Freunde finden, chatten, posten und an Events teilnehmen.

Gebaut mit **Angular**. Die Daten kommen vom [GymLeague Backend](https://github.com/offrNo/TheBackend)
(Login als Konto mit der Rolle **1 (User)**).

## Voraussetzungen

- Node.js 20 oder neuer
- npm

## Installation & Start

```bash
npm install
npm start            # Entwicklungsserver auf http://localhost:4200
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
| `/profiles` | Andere Profile entdecken |
| `/feed` | Feed, Posts erstellen, liken, kommentieren |
| `/game` | Punkte, Ranglisten (global, Freunde) sowie Coach- und Gym-Liga |
| `/planer` | Trainingspläne |
| `/training/:planid` | Training durchführen und Sätze eintragen |
| `/events` | Events ansehen, teilnehmen, absagen |
| `/chats, /chattemplate/:subject` | Freunde und Chats |
| `/notifications` | Benachrichtigungen |
| `/profile` | Eigenes Profil |
| `/settings` | Profil bearbeiten |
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

## Punkte

| Aktion | Punkte |
|---|---|
| Freundschaftsanfrage senden | +5 |
| Post erstellen | +10 |
| Training eintragen | +15 |
| Neuer persönlicher Rekord | +20 |
| An Event teilnehmen | +25 |
| Event absagen | −3 |

Die Punkte zählen auch fürs Team: Coaches bekommen die Summe der Punkte ihrer Athleten,
Gyms die Punkte ihrer Coaches plus die der Mitglieder ohne Coach.

## Hinweise
- Testkonto: `testappuser`, testpasswort: testpassword

  
## KI-Deklaration
Die App, ihre Seiten, Komponenten und die Anbindung an das Backend habe ich selbst entworfen und programmiert. Claude (Anthropic) und Gemini habe ich zum Debuggen benutzt. Mit Claude erstellt wurden das Layout (Design-System in `styles.scss`), die Kommentare und das README. Außerdem hat Claude Fehler korrigiert (z. B. falsche Backend-Pfade, Anzeige des letzten Trainingseintrags, Fehlermeldung beim Login, Vorauswahl beim Training, vorausgefülltes Profilformular), die Coach- und Gym-Ranglisten auf der Game-Seite ergänzt und die Capacitor-Einrichtung für Android/iOS erstellt. Copilot wurde nur zum Vervollständigen von Befehlen genutzt.
