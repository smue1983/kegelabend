# Kegelabend

Eine kleine Web-App, mit der man am Kegelabend Getränke, Essen und Strafen pro Spieler bucht und am Ende abrechnet.
Sie läuft auf dem Handy ohne Internet und ohne Konto. Ohne weitere Einrichtung bleiben alle Daten auf dem Gerät.
Mit einem gemeinsamen Club (ab Version 1.1.0) buchen mehrere Handys gleichzeitig und sehen live dieselben Daten.

## Bedienung

1. Spieler antippen.
2. **Getränk**, **Essen**, **Strafe** oder **Übersicht** wählen.
3. Artikel antippen: Er ist gebucht. Ein Fehltipp lässt sich mit „Rückgängig“ oder in der Übersicht mit „−“ zurücknehmen.
4. Die **Abendübersicht** zeigt den Betrag pro Spieler und kopiert die Abrechnung als Text, z. B. für WhatsApp.

Spieler, Preisliste und Strafenkatalog pflegt man unter **Einstellungen**.

Alle Anforderungen stehen in [`docs/ANFORDERUNGEN.md`](docs/ANFORDERUNGEN.md).

## Aufs Handy bringen

Die App wird über GitHub Pages veröffentlicht (siehe `.github/workflows/pages.yml`). Danach:

- **iPhone (Safari):** Seite öffnen → Teilen → „Zum Home-Bildschirm“.
- **Android (Chrome):** Seite öffnen → Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.

Ab dann startet sie wie eine normale App und funktioniert auch ohne Netz.

## Gemeinsam buchen (mehrere Handys)

Dafür braucht die App einen kostenlosen Firebase-Speicher. Einrichtung einmalig nach [`docs/FIREBASE-EINRICHTUNG.md`](docs/FIREBASE-EINRICHTUNG.md),
danach in der App *Einstellungen → Gemeinsam*: eine Person legt den Club an, die anderen treten mit dem Club-Code bei.
Solange `firebase-config.js` keine Zugangsdaten enthält, arbeitet jedes Handy für sich.

## Datensicherung

Ohne Club liegen die Daten nur im Speicher des Browsers auf dem Handy. Unter *Einstellungen → Abend → Sicherung herunterladen*
lässt sich eine Sicherungsdatei speichern. Mit „Sicherung einspielen“ zieht man auf ein neues Gerät um.

## Versionen

- Änderungen stehen in `CHANGELOG.md`.
- Jede Version bekommt ein Git-Tag (`v1.0.0`, `v1.1.0`, …).
- Bei einer neuen Version die Nummer an **zwei** Stellen erhöhen: `APP_VERSION` in `index.html` und `VERSION` in `sw.js`.
  Nur so laden installierte Handys die neue Fassung.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | die ganze App (Oberfläche, Logik, Speicher) |
| `sw.js` | Service Worker für den Offline-Betrieb |
| `firebase-config.js` | Zugangsdaten für „Gemeinsam buchen“ (`null` = aus) |
| `firestore.rules` | Zugriffsregeln für die Firebase-Datenbank |
| `vendor/firebase.js` | gebündeltes Firebase-SDK, wird nur im Club-Modus geladen; neu bauen mit `npm install && npm run build:firebase` |
| `tools/`, `package.json` | Bauwerkzeug für `vendor/firebase.js` |
| `firebase.json` | Einstellungen für den Firebase-Emulator (Tests) |
| `manifest.webmanifest` | Name, Farben und Icons für den Startbildschirm |
| `icons/` | App-Icons |
