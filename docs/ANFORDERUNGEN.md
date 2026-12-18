# Anforderungsdokument: Kegelabend-App

| | |
|---|---|
| Stand | 18.12.2026 |
| Bezieht sich auf | Version 1.1.0, mit Planung für 1.2.0 (Abschnitt 5.9) |
| Entstehung | Nachträglich erstellt (Reverse Engineering) aus dem Entwicklungs-Chat und dem Quellcode |

## 1. Zweck

Die App protokolliert einen Kegelabend so einfach wie möglich. Pro Spieler werden **Strafen**, **Getränke** und **Speisen** gebucht. Am Ende zeigt sie, was jeder Spieler zahlen muss.

**Oberste Priorität ist eine einfache und robuste Bedienung** (Vorgabe des Auftraggebers). Bei jeder Abwägung geht sie vor Funktionsumfang und Optik.

## 2. Herkunft der Anforderungen

Die Anforderungen stammen aus drei Quellen. In den Tabellen steht die Quelle in der Spalte **Q**:

- **A**: ausdrücklich vom Auftraggeber verlangt
- **E**: bei der Umsetzung ergänzt, um die Vorgabe „einfach und robust“ zu erfüllen
- **P**: Änderung beim Wechsel auf die eigenständige Handy-App (Version 1.0.0)

Die ursprüngliche Vorgabe des Auftraggebers, sinngemäß:

> Ein Tool zur möglichst einfachen Protokollierung eines Kegelabends. Strafen, Getränke und Speisen sollen robust und aufwandsarm dokumentiert werden. Es gibt eine Datenbank mit den Preisen der Lokalität, die per Foto der Speisekarte eingelesen oder manuell eingegeben werden kann. Eingabe über ein Menü mit Buttons der Spielernamen. Nach Auswahl des Namens wählt man zwischen Strafe, Essen und Getränk hinzufügen, und ein Button führt zur Übersicht aller Ausgaben des Spielers an diesem Abend. Im nächsten Bildschirm erscheinen die passenden Buttons bzw. die Übersicht. Außerdem eine Gesamtübersicht des Abends mit dem Gesamtbetrag pro Spieler.

Spätere Vorgaben:

- Die App bekommt ein eigenes Projekt und wird versioniert.
- Sie soll **auf dem Handy ohne Claude** laufen.
- Mehrere Handys sollen dieselben Daten sehen; umgesetzt mit einem kostenlosen Online-Dienst (Firebase), Version 1.1.0.

Gefragt wurde außerdem, ob sich Daten aus einer „Clubmanager“-App auslesen lassen. Das ist offen (siehe Abschnitt 11).

## 3. Begriffe

| Begriff | Bedeutung |
|---|---|
| Abend | Ein Kegeltermin mit Datum und optionalem Namen. Es ist immer höchstens ein Abend aktiv. |
| Spieler | Teilnehmer, für den gebucht wird. |
| Artikel | Eintrag der Preisliste mit Bezeichnung, Preis und Kategorie. |
| Kategorie | Getränk, Essen oder Strafe. |
| Buchung | Ein gebuchter Artikel für einen Spieler an einem Abend, mit Zeitstempel. |
| Strafenkasse | Summe aller Strafen eines Abends. |

## 4. Nutzer und Einsatzumgebung

- **Nutzer:** Mitglieder eines Kegelclubs, meist eine Person, die für alle bucht. Keine technischen Vorkenntnisse.
- **Umgebung:** Kegelbahn bzw. Gaststätte, oft schlechtes oder kein Netz, wenig Aufmerksamkeit, eventuell nach ein paar Bier.
- **Gerät:** Smartphone im Hochformat (iPhone und Android), Bedienung mit dem Daumen.

## 5. Funktionale Anforderungen

Status: ✅ umgesetzt (Version in Klammern, sonst 1.0.0) · ⚠️ teilweise · ❌ entfallen · ⏳ offen

### 5.1 Spieler

| ID | Anforderung | Q | Status |
|---|---|---|---|
| F-01 | Spieler anlegen (Name), umbenennen und entfernen. | A | ✅ |
| F-02 | Doppelte Namen werden abgelehnt (ohne Groß-/Kleinschreibung). | E | ✅ |
| F-03 | Die Reihenfolge der Spieler lässt sich mit Hoch/Runter-Knöpfen ändern. | E | ✅ |
| F-04 | Entfernen ist ein „weiches“ Löschen: Der Spieler verschwindet aus der Auswahl, bleibt in früheren Abrechnungen aber mit Namen erhalten. | E | ✅ |

### 5.2 Preisliste

| ID | Anforderung | Q | Status |
|---|---|---|---|
| F-10 | Preisliste mit den Kategorien Getränke, Essen und Strafen. | A | ✅ |
| F-11 | Artikel von Hand anlegen, Bezeichnung und Preis ändern, löschen. | A | ✅ |
| F-12 | Preise lassen sich mit Komma oder Punkt eingeben („2,40“ oder „2.40“). Ungültige oder negative Werte werden abgelehnt. | E | ✅ |
| F-13 | Wird ein Artikel mit gleichem Namen in derselben Kategorie erneut angelegt, wird nur der Preis aktualisiert (kein Duplikat). | E | ✅ |
| F-14 | Speisekarte per Foto einlesen: Getränke und Speisen mit Preisen werden erkannt, vor dem Übernehmen geprüft und korrigiert. | A | ✅ ab 1.6.0 über die Claude-App: Auftrag kopieren, Foto in Claude auswerten, Antwort einfügen, prüfen, übernehmen |
| F-15 | Vorschlag typischer Strafen per Knopf, solange die Strafenliste leer ist. | E | ✅ |

Die vorgeschlagenen Strafen sind Annahmen und sollen an den Katalog des Clubs angepasst werden: Pudel (in die Rinne) 0,20 €, Kugel fallen gelassen 0,50 €, Übertreten 0,20 €, Zu spät gekommen 1,00 €, Handy am Tisch 0,50 €, Ohne Vereinskleidung 1,00 €.

### 5.3 Abend

| ID | Anforderung | Q | Status |
|---|---|---|---|
| F-20 | Einen Abend starten, mit heutigem Datum und optionalem Namen. | E | ✅ |
| F-21 | Ohne aktiven Abend ist kein Buchen möglich; die Startseite bietet dann „Abend starten“ an. | E | ✅ |
| F-22 | Name und Datum des aktiven Abends lassen sich ändern. | E | ✅ |
| F-23 | Abend abschließen und neuen beginnen; der alte bleibt erhalten. | E | ✅ |
| F-24 | Frühere Abende mit Gesamtbetrag auflisten und ihre Abendübersicht öffnen. | E | ✅ |

### 5.4 Buchen

| ID | Anforderung | Q | Status |
|---|---|---|---|
| F-30 | Die Startseite zeigt für jeden Spieler einen großen Knopf mit Namen und bisherigem Betrag des Abends. | A | ✅ |
| F-31 | Nach Auswahl eines Spielers: vier große Flächen **Getränk**, **Essen**, **Strafe**, **Übersicht**. | A | ✅ |
| F-32 | Nach Auswahl der Kategorie: Knöpfe aller Artikel dieser Kategorie mit Preis. Ein Tipp bucht den Artikel. | A | ✅ |
| F-33 | Jeder Artikelknopf zeigt, wie oft der Spieler ihn an diesem Abend schon gebucht hat (z. B. „2×“). | E | ✅ |
| F-34 | Man bleibt nach dem Buchen in der Liste (mehrere Artikel nacheinander). „Fertig“ führt direkt zurück zur Spielerauswahl. | E | ✅ |
| F-35 | Freier Eintrag mit eigener Bezeichnung und eigenem Betrag (z. B. Sonderstrafe, Artikel nicht auf der Karte). | E | ✅ |
| F-36 | Ist eine Kategorie leer, weist die Liste darauf hin und verlinkt zur Preisliste. | E | ✅ |
| F-37 | Jede Buchung speichert Bezeichnung und Preis zum Zeitpunkt der Buchung. Spätere Preisänderungen ändern alte Buchungen nicht. | E | ✅ |

### 5.5 Korrekturen

| ID | Anforderung | Q | Status |
|---|---|---|---|
| F-40 | Nach jeder Buchung erscheint 5 Sekunden lang eine Meldung mit „Rückgängig“. | E | ✅ |
| F-41 | Der Spielerbildschirm zeigt die letzte Buchung mit „Rückgängig“. | E | ✅ |
| F-42 | In der Spielerübersicht entfernt „−“ je einen Eintrag einer Position; auch das lässt sich rückgängig machen. | E | ✅ |
| F-43 | Löschen (Spieler, Artikel, Abend abschließen, Sicherung einspielen) erfordert zweimaliges Tippen. | E | ✅ |

### 5.6 Übersichten

| ID | Anforderung | Q | Status |
|---|---|---|---|
| F-50 | Spielerübersicht: alle Ausgaben des Abends, gruppiert nach Kategorie und nach Artikel („3× Pils, je 2,40 €, 7,20 €“), mit Zwischensummen und Gesamtbetrag. | A | ✅ |
| F-51 | Abendübersicht: Tabelle mit Getränken, Essen, Strafen und Gesamtbetrag pro Spieler, Summenzeile, Gesamtbetrag des Abends und Strafenkasse. | A | ✅ |
| F-52 | Ein Tipp auf eine Zeile der Abendübersicht öffnet die Übersicht dieses Spielers. | E | ✅ |
| F-53 | Spieler pro Abend als „bezahlt“ markieren und wieder öffnen; in der Abendübersicht durch ✓ gekennzeichnet. | E | ✅ |
| F-54 | Abrechnung als Text kopieren (zum Teilen per Messenger). Ist Kopieren nicht erlaubt, wird der Text zum Markieren angezeigt. | E | ✅ |

### 5.7 Datensicherung

| ID | Anforderung | Q | Status |
|---|---|---|---|
| F-60 | Sicherung aller Daten als JSON-Datei herunterladen. | P | ✅ |
| F-61 | Sicherung einspielen; ersetzt alle Daten. Ungültige Dateien werden abgelehnt. Im Club-Modus ausgeblendet. | P | ✅ |
| F-62 | Alle Daten als Text in die Zwischenablage kopieren. | E | ✅ |

### 5.8 Gemeinsam buchen (Club)

| ID | Anforderung | Q | Status |
|---|---|---|---|
| F-70 | Mehrere Handys sehen und bearbeiten live dieselben Spieler, Preise, Abende und Buchungen. | A | ✅ (1.1.0) |
| F-71 | Eine Person legt einen Club an; dabei werden die vorhandenen Daten ihres Handys übernommen. Die App erzeugt einen zufälligen 12-stelligen Club-Code. | E | ✅ (1.1.0) |
| F-72 | Andere treten mit dem Code bei. Groß-/Kleinschreibung und Bindestriche sind egal; ungültige Codes werden sofort abgelehnt. Vorhandene Daten des Handys werden dabei durch die Club-Daten ersetzt (Bestätigung durch zweimaliges Tippen, Sicherung vorher möglich). | E | ✅ (1.1.0) |
| F-73 | Einladung (App-Adresse, Weg zum Beitreten, Code) bzw. nur den Code kopieren. | E | ✅ (1.1.0) |
| F-74 | Vom Club trennen; das Handy behält die Daten und bucht wieder nur für sich. | E | ✅ (1.1.0) |
| F-75 | Ohne eingetragene Firebase-Zugangsdaten bleibt der Club-Bereich mit Hinweis auf die Einrichtung gesperrt; die App verhält sich wie 1.0.0. | E | ✅ (1.1.0) |

### 5.9 Konten und Rollen

Festgelegt am 18.12.2026 vom Auftraggeber, umgesetzt in 1.2.0. F-71 bis F-73 (Beitritt per Club-Code) gelten seitdem nicht mehr; an ihre Stelle treten F-81 und F-89.

**Grundsatz:** Jedes Mitglied meldet sich nach Einladung mit einem eigenen Konto an. Der Zugang per reinem Club-Code entfällt.

| ID | Anforderung | Q | Status |
|---|---|---|---|
| F-80 | Anmeldung mit eigenem Konto (E-Mail und Passwort), inkl. „Passwort vergessen“. Man bleibt angemeldet, auch offline. | A | ✅ (1.2.0) |
| F-81 | Beitritt nur per Einladung. Einladungen erzeugt der Admin; sie sind befristet (Vorschlag: 7 Tage) und lassen sich zurückziehen. | A | ✅ (1.2.0) |
| F-82 | Rollen: **Admin**, **Kassenwart**, **Schriftführer**, **Mitglied**. Jedes Konto hat genau eine Rolle. | A | ✅ (1.2.0) |
| F-83 | Jedes Konto ist mit genau einem Spieler verknüpft („das bin ich“). | E | ✅ (1.2.0) |
| F-84 | **Mitglied** bucht nur für den eigenen Spieler und kann keine Buchungen löschen. Ausnahme: die eigene Buchung direkt danach mit „Rückgängig“ (5 Sekunden). | A | ✅ (1.2.0) |
| F-85 | **Schriftführer** bucht und löscht Buchungen für alle Spieler. | A | ✅ (1.2.0) |
| F-86 | Jede Buchung speichert, wer sie eingetragen hat. | E | ✅ (1.2.0) |
| F-87 | Admin verwaltet Mitglieder: Liste, Rolle ändern, entfernen. Entfernte verlieren sofort den Zugriff, auch auf bereits angemeldeten Handys. | E | ✅ (1.2.0) |
| F-88 | Die Rechte prüft die Datenbank selbst (`firestore.rules`), nicht nur die App. Ohne kostenpflichtige Server-Funktionen (kostenloser Firebase-Tarif). | E | ✅ (1.2.0) |
| F-89 | Umstieg vom Club-Code: Wer den Club angelegt hat, wird erster Admin und lädt die anderen ein. Bestehende Daten bleiben erhalten. | E | ✅ (1.2.0) |

**Rechte je Rolle** (festgelegt am 18.12.2026). ✔ = darf, – = darf nicht.

| Recht | Mitglied | Kassenwart | Schriftführer | Admin |
|---|---|---|---|---|
| Alles ansehen (Abende, Übersichten, Preisliste) | ✔ | ✔ | ✔ | ✔ |
| Für sich selbst buchen | ✔ | ✔ | ✔ | ✔ |
| Eigene Buchung innerhalb von 5 Sekunden mit „Rückgängig“ zurücknehmen | ✔ | ✔ | ✔ | ✔ |
| Für andere buchen (auch Gäste und Mitglieder ohne Handy) | – | – | ✔ | ✔ |
| Buchungen löschen / korrigieren (danach) | – | – | ✔ (alle) | ✔ (alle) |
| Abend starten, umbenennen, abschließen | – | – | ✔ | ✔ |
| Spieler anlegen, umbenennen, entfernen | – | – | ✔ | ✔ |
| Preisliste und Strafenkatalog pflegen | – | ✔ | – | ✔ |
| „Bezahlt“ markieren | – | ✔ | – | ✔ |
| Abrechnung kopieren | ✔ | ✔ | ✔ | ✔ |
| Mitglieder einladen, Rollen ändern, entfernen | – | – | – | ✔ |

Der Admin hat alle Rechte. Der Kassenwart hat zusätzlich zu den Mitgliederrechten Preise und „bezahlt“, ab 1.4.0 auch Kasse und Abrechnung (5.10).

**Umsetzungshinweis zu „Rückgängig“:** Die App bietet „Rückgängig“ 5 Sekunden lang an. Die Datenbankregel lässt das Entfernen einer eigenen Buchung durch Mitglied oder Kassenwart nur zu, wenn sie von diesem Konto stammt und höchstens 15 Sekunden alt ist (Zeit des Servers) (Puffer für langsames Netz). Danach kann nur noch der Schriftführer oder Admin korrigieren.

### 5.10 Clubverwaltung (ab 1.4.0)

Übernommen aus dem Claude-Artefakt „Kegelclub“ (16.12.2026), das Funktionen der Clubmanager-App nachbildet (O-03). Auftrag vom 18.12.2026: „Die möchte ich wieder haben.“

| ID | Anforderung | Q | Status |
|---|---|---|---|
| F-90 | Kasse: Kassenstand, offene Beträge gesamt und je Mitglied, Einnahmen und Ausgaben des Jahres, Kassenbuch. Jedes Mitglied sieht seinen eigenen Stand. | A | ✅ (1.4.0) |
| F-91 | Kassenbuchungen: Zahlung, Gutschrift, Belastung (je Mitglied), Einnahme und Ausgabe (Kasse); löschen mit Rückgängig. | A | ✅ (1.4.0) |
| F-92 | Abend abrechnen: Beträge je Mitglied (wählbar Getränke/Essen/Strafen) als offene Posten ins Kassenbuch, Fehlstrafe für Abwesende; wieder öffnen ersetzt die Buchungen. Gäste bleiben außen vor. | A | ✅ (1.4.0) |
| F-93 | Monatsbeitrag für alle aktiven Mitglieder mit einem Tipp, höchstens einmal pro Monat angeboten. | E | ✅ (1.4.0) |
| F-94 | Gäste am Abend, Runde für mehrere, Anwesenheit, Punkte, Tagessieger (automatisch meiste Punkte oder von Hand), Notiz. | E | ✅ (1.4.0) |
| F-95 | Termine (auch als Serie) mit Zusage/Vielleicht/Absage; nächster Termin auf der Startseite. | E | ✅ (1.4.0) |
| F-96 | Geburtstage je Spieler; Hinweis auf die nächsten 14/60 Tage und auf Geburtstage seit dem letzten Abend. | W | ✅ (1.4.0) |
| F-97 | Statistik pro Jahr oder gesamt. | W | ✅ (1.4.0) |
| F-98 | Umfragen mit einer Stimme pro Konto. | W | ✅ (1.4.0) |
| F-99 | Club-Einstellungen: Name, Monatsbeitrag, Fehlstrafe, Anfangsbestand, Umfang der Abrechnung. Anleitung in der App. | E | ✅ (1.4.0) |

**Rechte** (Ergänzung zu 5.9): Kasse, Abrechnung und Club-Einstellungen – Kassenwart und Admin. Gäste, Runde für mehrere, Anwesenheit, Punkte, Termine, Umfragen – Schriftführer und Admin. Zu-/Absagen und Abstimmen – jedes Mitglied für sich, Schriftführer und Admin auch für andere. Alle sehen alles.

## 6. Nicht-funktionale Anforderungen

### 6.1 Bedienbarkeit (höchste Priorität)

| ID | Anforderung | Q | Status |
|---|---|---|---|
| N-01 | Buchen in höchstens drei Tipps: Spieler → Kategorie → Artikel. | A | ✅ |
| N-02 | Große Bedienflächen: Spielerknöpfe mindestens 96 px hoch, Kategorien mindestens 104 px, alle Bedienelemente mindestens 44 px. | E | ✅ |
| N-03 | Kategorien sind farblich unterscheidbar und haben ein Symbol: Getränk Orange 🍺, Essen Türkis 🍽️, Strafe Rot ⚠️. | E | ✅ |
| N-04 | Helles, freundliches Design in Blau (Vorbild: Claude-Artefakt „Kegelclub“), Dunkelmodus nach Systemeinstellung. Eine Navigationsleiste unten führt zu Buchen, Abend und Einstellungen. | A | ✅ (1.3.0) |
| N-04 | Jede Buchung wird sofort bestätigt (Meldung, kurze Vibration, sofern das Gerät sie unterstützt). | E | ✅ |
| N-05 | Oben ist immer zu sehen, welcher Spieler bzw. Bildschirm gerade aktiv ist; ein Zurück-Knopf führt einen Schritt zurück. | E | ✅ |
| N-06 | Eingaben lassen sich mit der Eingabetaste abschließen (Spieler, Artikel, freier Eintrag, Abendname). | E | ✅ |
| N-07 | Bedienoberfläche komplett auf Deutsch, Beträge im deutschen Format („2,40 €“). | E | ✅ |
| N-08 | Lesbar in hellem und dunklem Modus des Handys. | E | ✅ |

### 6.2 Robustheit

| ID | Anforderung | Q | Status |
|---|---|---|---|
| N-10 | Jede Änderung wird sofort gespeichert; Schließen der App oder ein leerer Akku kosten keine Buchung. | A | ✅ |
| N-11 | Schutz gegen Doppeltipp: Derselbe Artikel für denselben Spieler wird innerhalb von 0,3 s nur einmal gebucht. | E | ✅ |
| N-12 | Die App funktioniert vollständig ohne Internet. Im Club-Modus wird offline weiter gebucht; Buchungen werden auf dem Handy vorgehalten (auch über einen Neustart der App) und automatisch abgeglichen, sobald wieder Netz besteht. | P | ✅ |
| N-15 | Gleichzeitiges Buchen auf mehreren Handys verliert keine Buchung: Jedes Handy schreibt seine Buchungen in eigene Dokumente. | E | ✅ (1.1.0) |
| N-16 | Der Abgleichsstatus ist jederzeit sichtbar (abgeglichen, gleicht ab, offline mit Anzahl wartender Änderungen, Fehler). | E | ✅ (1.1.0) |
| N-13 | Speicherstatus oben rechts: grün „gespeichert“, rot bei Speicherfehler. | E | ✅ |
| N-14 | Beträge werden auf Cent gerundet, damit keine Rundungsfehler entstehen. | E | ✅ |

### 6.3 Plattform und Betrieb

| ID | Anforderung | Q | Status |
|---|---|---|---|
| N-20 | Läuft auf dem Handy **ohne Claude** und ohne Konto. Ein Server wird nur für den Club-Modus gebraucht (Firebase, kostenloser Tarif, einmalig eingerichtet von einer Person). | A | ✅ |
| N-21 | Installierbar auf dem Startbildschirm (iPhone und Android) mit eigenem Icon und Vollbild. | A | ✅ |
| N-22 | Eine neue Version kommt beim nächsten Öffnen mit Netz automatisch auf installierte Handys. | P | ✅ |
| N-23 | Kostenloser Betrieb über GitHub Pages. | P | ⏳ (Repository fehlt noch) |

### 6.4 Datenschutz

| ID | Anforderung | Q | Status |
|---|---|---|---|
| N-30 | Ohne Club bleiben alle Daten auf dem Gerät. Im Club-Modus liegen Spielernamen, Abende und Beträge bei Google Firebase (empfohlener Standort Frankfurt); sonst sendet die App nichts an Dritte. | P | ✅ |
| N-32 | Zugriff auf Club-Daten nur für angemeldete App-Nutzer (anonyme Anmeldung) mit gültigem Club-Code; die Liste aller Clubs ist nicht abrufbar (`firestore.rules`). | E | ✅ (1.1.0) |
| N-31 | Der Programmcode enthält keine personenbezogenen Daten; das Repository darf daher öffentlich sein. | P | ✅ |

## 7. Bildschirme und Ablauf

```
Navigationsleiste unten (immer sichtbar):  Abend │ Kasse │ Termine │ Statistik │ Mehr

Buchen ──► Spieler ──► Getränk / Essen / Strafe ──► Artikel antippen (bucht) ──► „Fertig“ ──► Buchen
                └──► Übersicht (Spieler)
Abend  ──► Abendübersicht ──► Zeile antippen ──► Übersicht (Spieler)
       ──► Runde / für mehrere, Anwesenheit & Punkte, Gast dazu
Kasse  ──► Mitglied ──► Kassenstand │ Zahlung / Gutschrift / Belastung / Einnahme / Ausgabe
Termine ──► Neuer Termin │ Zu-/Absage
Mehr: Anleitung │ Umfragen │ Spieler & Geburtstage │ Preisliste │ Frühere Abende │ Abend & Datensicherung │ Club-Einstellungen │ Konto & Mitglieder
```

| Bildschirm | Inhalt |
|---|---|
| Startseite ohne Abend | Mein Kassenstand, Kegel-Grafik, „Gut Holz!“, Feld für den Abendnamen, „Abend vom TT.MM.JJJJ starten“, nächster Termin, Geburtstage, Anleitung, frühere Abende |
| Startseite mit Abend | „Wer bestellt?“, Spieler- und Gastknöpfe mit Initialen, Betrag und Punkten; Runde / für mehrere, Anwesenheit & Punkte, Abendübersicht mit Gesamtbetrag, Gast dazu |
| Spieler | Leiste „Buchen für …“ mit bisherigem Betrag, vier Kategorieflächen mit Anzahl der Buchungen, letzte Buchung mit Rückgängig |
| Artikelliste | Leiste „… buchen für“, Artikelknöpfe mit Preis und Zähler, freier Eintrag, „Fertig“ |
| Spielerübersicht | Gruppierte Positionen mit „−“, Gesamtbetrag, „bezahlt“ |
| Abendübersicht | Tabelle, Strafenkasse, Text kopieren |
| Einstellungen | Reiter Spieler, Preisliste, Abend, Gemeinsam/Club |

## 8. Datenmodell

Gespeichert wird im Browser-Speicher (`localStorage`, Schlüssel `kegelabend.v1`) als Sammlung von Dokumenten unter Pfaden. Das Format stammt aus der Claude-Version und ist zu ihr kompatibel.

Im Club-Modus liegen dieselben Dokumente zusätzlich in Firestore unter `clubs/{Club-Code}/…` (z. B. `clubs/ABCDEFGHJKLM/players/{id}`). Im lokalen Speicher stehen außerdem `club` (Code) und `pend` (Änderungen, die der Server noch nicht bestätigt hat).

| Pfad | Felder | Bedeutung |
|---|---|---|
| `players/{id}` | `name`, `o` (Reihenfolge), `off` (entfernt) | Spieler |
| `menu/{id}` | `n` (Bezeichnung), `p` (Preis), `c` (`g`/`e`/`s`), `o` | Artikel der Preisliste |
| `evs/{eid}` | `date` (JJJJ-MM-TT), `name`, `t` (Zeitstempel) | Abend |
| `meta/cur` | `eid` | Aktiver Abend (leer = keiner) |
| `evs/{eid}/b/{id}` | `pid`, `n`, `p`, `c`, `t`, `by` (Konto), `bn` (Name des Kontos), `ts` (Serverzeit) | Eine Buchung (ab 1.2.0) |
| `evs/{eid}/p/{spielerId}__{geräteId}` | `pid`, `nm` (Name zum Zeitpunkt), `items[]` | Buchungen eines Spielers von einem Gerät (bis 1.1.0, weiter lesbar) |
| `evs/{eid}/pay/{spielerId}` | `paid` | Bezahlt-Markierung |
| `evs/{eid}` (ab 1.4.0 zusätzlich) | `guests[]`, `att`, `pts`, `win`, `note`, `closed`, `sum` | Gäste, Anwesenheit, Punkte, Tagessieger, Notiz, abgerechnet mit Summen |
| `cfg/club` | `name`, `fee`, `absent`, `start`, `cats` | Club-Einstellungen |
| `fin/{id}` | `k` (`pay`/`cr`/`ch`/`in`/`out`), `pid`, `a`, `d`, `txt`, `src`, `eid`, `ym` | Kassenbuch |
| `dates/{id}` | `d`, `time`, `title`, `place` | Termin |
| `rsvp/{terminId}__{spielerId}` | `did`, `pid`, `s` (`y`/`m`/`n`) | Zu-/Absage |
| `polls/{id}`, `votes/{konto}` | `q`, `opts[]`, `closed` · `v` {Umfrage: Antwort} | Umfragen und Stimmen |
| `members/{konto}` (nur Club) | `name`, `email`, `role`, `pid`, `inv` | Mitglied mit Rolle und Spieler |
| `invl/{code}` (nur Club) | wie Einladung | Liste offener Einladungen für den Admin |

Außerhalb der Clubs: `users/{konto}` → `club` (zu welchem Club ein Konto gehört) und `invites/{code}` → `club`, `role`, `pid`, `exp`, `by`, `usedBy` (einmalige Einladung).

Eine Buchung in `items[]` hat: `id`, `n` (Bezeichnung), `p` (Preis), `c` (Kategorie), `t` (Zeitstempel).

Die Aufteilung der Buchungen nach Gerät stammt aus der Claude-Version mit Abgleich zwischen mehreren Handys: Jedes Gerät schreibt nur seine eigenen Dokumente, so überschreiben sich Geräte nicht. Sie bleibt erhalten, damit ein späterer Mehrgeräte-Betrieb (Abschnitt 11) ohne Datenumbau möglich ist.

## 9. Geschäftsregeln

- **Betrag eines Spielers** = Summe der Preise seiner Buchungen am Abend.
- **Gesamtbetrag des Abends** = Summe über alle Spieler; **Strafenkasse** = Summe aller Strafen.
- Die Abendübersicht des aktiven Abends zeigt alle aktiven Spieler, auch ohne Buchung. Frühere Abende zeigen nur Spieler mit Buchungen.
- Gruppiert wird in der Spielerübersicht nach Bezeichnung **und** Preis: Gleicher Artikel zu unterschiedlichem Preis ergibt zwei Zeilen.
- Ein freier Eintrag ohne Bezeichnung heißt wie seine Kategorie („Strafe“, „Getränk“, „Essen“).

## 10. Entfallene oder geänderte Anforderungen

| Thema | Claude-Version | Version 1.0.0 | Grund |
|---|---|---|---|
| Speisekarte per Foto (F-14) | Claude las Fotos aus und schlug Einträge zur Prüfung vor | ab 1.6.0 als Umweg: Die App erzeugt den Auftrag, die Claude-App liest das Foto, die App liest die eingefügte Antwort ein | Die App selbst läuft weiter ohne Claude (N-20); Claude wird nur zum Einlesen gebraucht |
| Mehrere Handys | Abgleich über die Claude-Datenbank, mehrere Personen buchen gleichzeitig | 1.0.0: ein Handy pro Abend; ab 1.1.0 wieder Abgleich, über Firebase | in 1.0.0 gab es keinen Server |
| Datensicherung | Daten lagen zusätzlich in der Claude-Datenbank | Sicherungsdatei (F-60, F-61) | Ausgleich für den fehlenden Server |
| Schriftart | Google Font „Archivo“ | Systemschrift | Offline-Betrieb ohne externe Quellen |

## 11. Offene Punkte und Ideen

| ID | Thema | Notiz |
|---|---|---|
| O-01 | GitHub-Repository und Veröffentlichung | Braucht ein mit Claude verbundenes GitHub-Konto. Für kostenloses GitHub Pages muss das Repository öffentlich sein. |
| O-02 | Test auf echten Geräten | 1.0.0 ist nur in einem Desktop-Browser getestet (Buchen, Neuladen, Offline, Sicherung). Ausstehend: Installation und Betrieb auf iPhone und Android. |
| O-03 | Daten aus der „Clubmanager“-App | Direktes Auslesen ist nicht möglich. Die wichtigsten Funktionen sind seit 1.4.0 nachgebaut (5.10). Bestehende Daten (Mitglieder, Kassenstand) müssen von Hand übernommen werden; Export (CSV/Excel) oder Screenshots könnten helfen. |
| O-04 | Speisekarte per Foto ohne Claude | Möglich z. B. mit Texterkennung auf dem Gerät, aber Preise und Bezeichnungen zuverlässig zuzuordnen ist aufwendig. |
| O-05 | ~~Firebase-Projekt einrichten~~ | Erledigt am 18.12.2026: Projekt `kegelabend-b5271`, Firestore in `europe-west3` (Frankfurt), Regeln aus `firestore.rules` aktiv, anonyme Anmeldung an, kostenloser Spark-Tarif. Gegen das echte Projekt geprüft: Anmeldung, Lesen/Schreiben im Club sowie Ablehnung bei ungültigem Code, fremder Sammlung, fehlender Anmeldung und Abruf der Club-Liste. |
| O-06 | Alte Abende löschen | Gibt es noch nicht. |
| O-07 | Sicherungserinnerung | Die App erinnert nicht von selbst an eine Sicherung. |
| O-08 | ~~Rechte offen (5.9)~~ | Erledigt am 18.12.2026: Vorschläge übernommen, „Rückgängig“ für Mitglieder erlaubt. |
| O-09 | Datenschutz Konten | Mit Konten liegen zusätzlich die E-Mail-Adressen bei Google Firebase. Kurzer Hinweis an die Mitglieder nötig. |
| O-10 | Konto löschen | Ein Mitglied kann sein Konto noch nicht selbst löschen; der Admin entfernt es aus dem Club, das Login bleibt in Firebase bestehen (in der Konsole löschbar). |

## 12. Versionierung und Auslieferung

- Git-Repository mit Hauptzweig `main`. Jede Version bekommt ein Tag (`v1.0.0`, `v1.1.0`, …) und einen Eintrag in `CHANGELOG.md`.
- Versionsnummern nach dem Schema Haupt.Neben.Fehlerbehebung.
- Bei jeder Version muss die Nummer an zwei Stellen gleich erhöht werden: `APP_VERSION` in `index.html` und `VERSION` in `sw.js`. Nur dann laden installierte Handys die neue Fassung.
- Ein Push auf `main` veröffentlicht die App automatisch über GitHub Pages (`.github/workflows/pages.yml`).
- Das Datenformat (Abschnitt 8) darf sich nur so ändern, dass vorhandene Daten und Sicherungsdateien weiter geladen werden.

## 13. Abnahmekriterien

1. Ein neuer Nutzer kann ohne Anleitung Spieler anlegen, einen Abend starten und einem Spieler ein Getränk buchen.
2. Buchen dauert höchstens drei Tipps ab der Startseite.
3. Eine Fehlbuchung lässt sich innerhalb von 5 Sekunden mit einem Tipp zurücknehmen und danach in der Spielerübersicht korrigieren.
4. Nach Schließen und erneutem Öffnen der App sind alle Buchungen vorhanden.
5. Im Flugmodus startet die installierte App und bucht weiter.
6. Die Abendübersicht stimmt mit der Summe der Spielerübersichten überein.
7. Eine heruntergeladene Sicherung stellt auf einem anderen Gerät denselben Stand her.
