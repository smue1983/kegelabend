# Gemeinsam buchen einrichten (Firebase)

Damit mehrere Handys live dieselben Daten sehen, braucht die App einen kostenlosen Online-Speicher bei Google Firebase.
Das richtet **eine Person einmal** ein. Es dauert etwa 10 Minuten und braucht nur ein Google-Konto, keine Kreditkarte
(kostenloser „Spark“-Tarif; ein Kegelclub bleibt weit unter dessen Grenzen).

## 1. Projekt anlegen

1. [console.firebase.google.com](https://console.firebase.google.com) öffnen und mit dem Google-Konto anmelden.
2. **Projekt erstellen** → Name z. B. `kegelabend` → Google Analytics **ausschalten** → Projekt erstellen.

## 2. Anmeldung mit E-Mail und Passwort einschalten

Ab Version 1.2.0 hat jedes Mitglied ein eigenes Konto.

1. Links **Erstellen → Authentication** → **Jetzt starten** (falls noch nicht geschehen).
2. Reiter **Anmeldemethode** → **E-Mail-Adresse/Passwort** → den ersten Schalter aktivieren (den für „E-Mail-Link“ nicht) → Speichern.
3. Die Anmeldung **Anonym** aus Version 1.1.0 wird nicht mehr gebraucht und kann ausgeschaltet werden.

## 3. Datenbank anlegen

1. Links **Erstellen → Firestore Database** → **Datenbank erstellen**.
2. Standort: **`europe-west3 (Frankfurt)`**. Die Daten liegen dann in Deutschland. Der Standort lässt sich später nicht ändern.
3. **Im Produktionsmodus starten** → Erstellen.
4. Reiter **Regeln**: den ganzen Inhalt durch den Inhalt der Datei [`firestore.rules`](../firestore.rules) aus diesem Projekt ersetzen → **Veröffentlichen**.

## 4. Zugangsdaten für die App holen

1. Links oben auf das Zahnrad → **Projekteinstellungen**.
2. Unten bei „Meine Apps“ auf das Web-Symbol **`</>`** → App-Name `Kegelabend` → Firebase Hosting **nicht** anhaken → App registrieren.
3. Es erscheint ein Code-Block mit `const firebaseConfig = { apiKey: …, authDomain: …, projectId: …, … }`.
   Diesen Block an Claude schicken oder selbst in [`firebase-config.js`](../firebase-config.js) eintragen:

```js
window.KEGEL_FIREBASE = {
  apiKey: "…",
  authDomain: "….firebaseapp.com",
  projectId: "…",
  storageBucket: "…",
  messagingSenderId: "…",
  appId: "…"
};
```

Diese Werte sind **nicht geheim**: Sie stehen in jeder Firebase-Web-App öffentlich im Code. Geschützt werden die Daten durch die Regeln aus Schritt 3.

## 5. In der App verwenden

Nachdem die neue `firebase-config.js` veröffentlicht ist:

1. **Eine Person** öffnet *Einstellungen → Gemeinsam → Club gründen*, gibt Name, E-Mail und Passwort ein und tippt **Konto anlegen und Club gründen**.
   Sie ist damit Admin; ihre bisherigen Spieler, Preise und Abende werden übernommen. Darunter wählt sie, welcher Spieler sie selbst ist.
   (Hatte das Handy schon einen Club aus Version 1.1.0, heißt der Knopf **Konto anlegen und Club übernehmen**.)
2. Unter **Mitglied einladen** Spieler und Rolle wählen → **Einladen** → **Einladung kopieren** und per WhatsApp schicken.
   Jede Einladung gilt einmal und 7 Tage.
3. Die anderen öffnen *Einstellungen → Gemeinsam → Mit Einladung registrieren*, geben den Einladungscode, Name, E-Mail und Passwort ein und tippen **Konto anlegen und beitreten**.
4. Auf einem weiteren Handy reicht später *Anmelden* mit E-Mail und Passwort.

Ab dann sehen alle Handys dieselben Daten. Ohne Netz bucht jedes Handy weiter und gleicht ab, sobald es wieder online ist.
Der Punkt oben rechts zeigt den Stand: grün „abgeglichen“, gelb „offline · n wartet“ bzw. „gleicht ab“, rot „Abgleich-Fehler“ oder „kein Zugriff“.

## Sicherheit und Datenschutz

- Lesen und schreiben kann nur, wer mit eigenem Konto angemeldet **und** Mitglied des Clubs ist. Mitglied wird man nur per Einladung des Admins oder als Gründer.
- Was jede Rolle darf, prüft die Datenbank selbst anhand von `firestore.rules` – auch wer die App umgeht, kann nicht mehr.
- Wer nicht mehr dabei sein soll: Admin → *Mitglieder* → **Entfernen**. Der Zugriff endet sofort, auch auf angemeldeten Handys.
- Gespeichert werden Spielernamen, Abende, Beträge sowie Name und E-Mail-Adresse der Konten, bei Google in Frankfurt. Die Mitglieder sollten das wissen.
- Konten lassen sich in der Firebase-Konsole unter *Authentication → Nutzer* löschen. Firebase-Projekt löschen (Projekteinstellungen → Projekt löschen) entfernt alle Daten.
