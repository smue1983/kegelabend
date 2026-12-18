# Änderungen

## 1.2.0 – 2026-12-18

Eigene Konten und Rollen.

- Anmeldung mit E-Mail und Passwort, „Passwort vergessen“, man bleibt angemeldet (auch offline). Auf einem neuen Handy einfach anmelden: Club und Rolle werden gefunden.
- Beitritt nur noch per Einladung: Der Admin erzeugt einen einmaligen, 7 Tage gültigen Code (z. B. `ABCD-EFGH`) mit Rolle und Spieler; Einladungen lassen sich zurückziehen.
- Rollen Admin, Kassenwart, Schriftführer, Mitglied (Rechte siehe `docs/ANFORDERUNGEN.md`, Abschnitt 5.9). Die Datenbank prüft die Rechte selbst.
- Mitglieder buchen nur für sich; die eigene Buchung lässt sich 5 Sekunden lang mit „Rückgängig“ zurücknehmen. Schriftführer und Admin buchen und korrigieren für alle.
- Jede Buchung speichert, wer sie eingetragen hat. Buchungen liegen jetzt einzeln in der Datenbank; Buchungen aus 1.1.0 bleiben lesbar.
- Admin verwaltet Mitglieder (Spieler zuordnen, Rolle ändern, entfernen). Entfernte verlieren sofort den Zugriff.
- Umstieg: Wer einen Club aus 1.1.0 auf dem Handy hat, übernimmt ihn mit „Konto anlegen und Club übernehmen“ und wird Admin. Ohne Club: „Club gründen“ übernimmt die Daten des Handys.
- Der Zugang per reinem Club-Code entfällt. Ohne Club arbeitet die App weiter wie 1.0.0 (ohne Konto).

## 1.1.0 – 2026-12-18

Gemeinsam buchen mit mehreren Handys.

- Neuer Reiter *Einstellungen → Gemeinsam*: Club anlegen oder mit 12-stelligem Club-Code beitreten.
- Alle Handys eines Clubs sehen Spieler, Preise, Abende und Buchungen live.
- Ohne Netz wird weiter gebucht; der Abgleich folgt automatisch, sobald wieder Verbindung besteht.
- Anzeige oben rechts: abgeglichen / gleicht ab / offline mit wartenden Buchungen / Abgleich-Fehler.
- Einladung mit App-Adresse und Code zum Kopieren, Trennen vom Club.
- Speicher: Google Firebase (Firestore, Standort nach Wahl, empfohlen Frankfurt); Zugriffsregeln in `firestore.rules`.
- Ohne eingetragene Firebase-Zugangsdaten verhält sich die App wie 1.0.0.
- Im Club-Modus ist „Sicherung einspielen“ ausgeblendet, damit nicht versehentlich die Club-Daten überschrieben werden.

## 1.0.0 – 2026-12-18

Erste eigenständige Version, die ohne Claude läuft.

- Spieler, Getränke, Essen und Strafen mit großen Knöpfen buchen, mit Rückgängig und Korrektur.
- Übersicht pro Spieler und Abendübersicht mit Gesamtbetrag, Strafenkasse und „bezahlt“-Markierung.
- Abrechnung als Text kopieren.
- Mehrere Abende; frühere Abende bleiben einsehbar.
- Funktioniert offline und lässt sich auf dem Startbildschirm installieren.
- Sicherung als Datei herunterladen und wieder einspielen.
- Entfallen gegenüber der Claude-Version: Abgleich zwischen mehreren Handys und Einlesen der Speisekarte per Foto (beides brauchte Claude).
