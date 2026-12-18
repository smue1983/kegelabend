# Gemeinsam buchen einrichten (Firebase)

Damit mehrere Handys live dieselben Daten sehen, braucht die App einen kostenlosen Online-Speicher bei Google Firebase.
Das richtet **eine Person einmal** ein. Es dauert etwa 10 Minuten und braucht nur ein Google-Konto, keine Kreditkarte
(kostenloser „Spark“-Tarif; ein Kegelclub bleibt weit unter dessen Grenzen).

## 1. Projekt anlegen

1. [console.firebase.google.com](https://console.firebase.google.com) öffnen und mit dem Google-Konto anmelden.
2. **Projekt erstellen** → Name z. B. `kegelabend` → Google Analytics **ausschalten** → Projekt erstellen.

## 2. Anonyme Anmeldung einschalten

Die App meldet jedes Handy automatisch und ohne Namen an. Ohne diese Anmeldung lässt Firebase keinen Zugriff zu.

1. Links **Erstellen → Authentication** → **Jetzt starten**.
2. Reiter **Anmeldemethode** → **Anonym** → aktivieren → Speichern.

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

1. **Eine Person** öffnet in der App *Einstellungen → Gemeinsam → Neuen Club anlegen*. Ihre bisherigen Spieler, Preise und Abende werden in den Club übernommen.
2. Mit **Einladung kopieren** den Club-Code per WhatsApp an die anderen schicken.
3. Die anderen öffnen *Einstellungen → Gemeinsam*, geben den Code ein und tippen **Beitreten**.

Ab dann sehen alle Handys dieselben Daten. Ohne Netz bucht jedes Handy weiter und gleicht ab, sobald es wieder online ist.
Der Punkt oben rechts zeigt den Stand: grün „abgeglichen“, gelb „offline · n wartet“ bzw. „gleicht ab“, rot „Abgleich-Fehler“.

## Sicherheit und Datenschutz

- Lesen und schreiben kann nur, wer die App benutzt **und** den 12-stelligen Club-Code kennt. Eine Liste aller Clubs kann niemand abrufen.
- Den Code nur an Clubmitglieder geben. Wer ihn kennt, kann alles sehen und ändern. Wer ihn nicht mehr haben soll: neuen Club anlegen und den neuen Code nur an die anderen verteilen.
- Gespeichert werden Vornamen bzw. Spielernamen, Abende und Beträge, bei Google in Frankfurt. Die Mitglieder sollten wissen, dass ihre Namen und Beträge dort liegen.
- Firebase-Projekt löschen (Projekteinstellungen → Projekt löschen) entfernt alle Club-Daten.
