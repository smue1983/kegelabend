# Änderungen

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
