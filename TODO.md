# Selfcare Studio – Merkliste

Offene Wünsche für die nächsten Versionen. Erledigtes steht unten mit Version.

## Bei jedem Update
- Versionsnummer erhöhen (Profil unten, steuert auch den Cache in `sw.js`).
- **„Was ist neu“ (`NEWS` in `index.html`) auf die neue Version setzen** und die Änderungen in 3–6 kurzen Punkten beschreiben. Das Fenster erscheint dann bei jeder Nutzerin einmal beim nächsten Öffnen.
- Erledigtes unten in dieser Liste abhaken, `docs/trainingslogik.md` und Tests nachziehen.

## Offen
- [ ] **Auf dem echten iPhone prüfen** (ging hier nur in der Simulation):
  - Gong und Pieptöne mit laufender Musik (ohne Musik auf dem iPhone bestätigt, 28.10.).
  - Abstand oben (Inhalt nicht unter Uhrzeit/Akku), besonders im Vollbild-Training und bei der App-Tour.
  - Update-Hinweis „Neue Version ist da – Jetzt laden“ nach dem Hochladen.
- [ ] **Auf Android prüfen** (bisher nur iPhone).
- [ ] **Arbeitsweise:** Das Repo direkt in die Claude-Sitzung einbinden (wie bei Ringzeit; claude.ai → Einstellungen → Konnektoren → GitHub). Dann kann Claude `TODO.md`, Doku und Code im Repo lesen und mit Schreibrechten direkt committen, statt dass jede Datei per Handy hochgeladen werden muss. Quellcode dann wie bei Ringzeit unter `src/`, `index.html` wird daraus gebaut.

## 5.0 auf dem iPhone prüfen
- [ ] Spotify an, „Musik weiterlaufen lassen“ an, App frisch geöffnet: Training mit Satzpause – Gong, Countdown und Ansage („Weiter: Satz 2 …“) über der Musik, Spotify läuft weiter.
- [ ] Ton & Musik → „Ansage testen“ mit weiblicher und männlicher Stimme; Zustand „Bereit (610 Bausteine)“.
- [ ] Seitstütz mit Stoppuhr: links, Seitenwechsel, rechts; Eintrag im Verlauf.
- [ ] Form halten eintragen, kurze Einheit zu Hause starten; Leichter/Schwerer an Liegestütz.
- [ ] „Nach Update suchen“ nach dem Hochladen.

## Ideen (besprochen, noch nicht beauftragt)
- **Aus Ringzeit, noch nicht übernommen:** Fastenzeit-/Ramadan-Modus (leichtere Einheiten); Englisch; Release-Werkzeug mit Dev- und stabiler App (erst sinnvoll mit Code im Repo statt Einzeldatei).

## 5.1 auf dem iPhone prüfen
- [ ] Profil → Selfcare Balance → „Abgleichen“: iOS fragt beim ersten Mal nach dem Einsetzen aus der Zwischenablage – erlauben. Danach in Selfcare Balance abgleichen, Einheiten und Figur kommen an.
- [ ] In Selfcare Balance ein Gewicht eintragen, dort abgleichen, hier noch einmal: Gewicht steht unter Verlauf → Maße.
- [ ] Nach dem ersten Abgleich beim nächsten Öffnen oben „Mit Selfcare Balance abgleichen?“ – „×“ blendet es aus.

## Aus Ringzeit bewusst nicht übernommen (5.0)
- **Plyo-Teil in jeder Krafteinheit** (Sprungkniebeugen, Klatsch-Liegestütz): Mit Rücken- und Gelenkrücksicht ab 40 kein Standard. Halten zum Abschluss ebenfalls nicht gewählt.
- **Profil-Unterseiten eine Ebene tiefer:** Das Selfcare-Profil ist schon nach Themen aufgeteilt.

## Bewusst nicht umgesetzt
- **Unhörbarer Dauerton** gegen das Einschlafen der Audioausgabe (Ringzeit-Idee): Er würde laufende Musik auf dem iPhone dauerhaft leiser stellen. Stattdessen Gong als echte Tondatei und Freischalten beim ersten Antippen.

## Erledigt in Version 5.1
- [x] Abgleich mit Selfcare Balance über die Zwischenablage (Paket `selfcare-sync`, beide Richtungen, nur auf Knopfdruck), Profilseite „Selfcare Balance“, Frage beim Öffnen nach dem ersten Abgleich, Tests in `tests/balance.test.cjs`.

## Erledigt in Version 5.0
- [x] Ton im Musik-Modus nur über Web Audio, aufgenommene Stimme (Kerstin/Thorsten, CC0), große 3 · 2 · 1, Gong bei verspätetem Takt.
- [x] Stoppuhr für Halteübungen mit Seiten; Stufen Leichter/Schwerer; 15 Haus-Übungen.
- [x] Form halten, Bewegung eintragen, Entlastungswoche selbst steuern.
- [x] Figur: Statur, Geschlecht, Hautfarbe, Bart.
- [x] Ruhigere Startseite mit ausblendbaren Hinweisen, Nach Update suchen, Backup-Laden mit Rückgängig, Balken im Verlauf.

## Erledigt in Version 4.3
- [x] Zeitbudget vor Krafttraining und Kürzen der verbleibenden Einheit mit Vorschau; geschaffte Sätze bleiben erhalten.
- [x] Gespeicherte Einheiten bearbeiten, Validierung, Abbrechen, Neuberechnung der Rekorde und Rollback bei Speicherfehler.
- [x] Mehrere Studio-Profile mit getrennter Geräteauswahl, Notizen, Gerätezeiten und Gewichtshistorie; Migration und Backup.
- [x] Rückblick über 28 Tage mit konkreten Satzvergleichen je Übung/Studio.
- [x] Zusätzliche Logik- und DOM-Ereignistests für die Erweiterungen.
- [ ] Auf echtem iPhone/Android testen: schmale Eingabemasken, mehrere Profile, Abbrechen/Speichern, laufende Einheit kürzen und Musik.

## Erledigt in Version 4.7
- [x] Erklärvideos auf YouTube (deutsche Suche je Übung) im Training, bei Pilates/Mobility und in der Übungsansicht.
- [x] 4.7.1: Feste deutsche Videos für 163 von 179 Übungen (`VIDEOS`), Suche als Rückfall und „Andere Videos suchen“.
- [ ] Für die 16 Übungen ohne festes Video nachziehen: Frog Pumps, Hip Thrust mit Band, Rumpfrotation an der Maschine, TRX-Brustpresse, Bridge mit Fersen weit vorn, Y-Heben in Bauchlage, Enge Liegestütz, Offenes Buch, Fahrrad-Ergometer, Laufband, Marschieren auf der Stelle, Wandrutschen, Säge, Faden einfädeln, Beine an der Wand, Fuß-Uhr.
- [ ] Ab und zu prüfen, ob die Videos noch online sind (YouTube entfernt manchmal Videos).

## Erledigt in Version 4.6.2 (Sicherheitsprüfung)
- [x] Schriften lokal, Content-Security-Policy, Backup-/Link-Prüfung verschärft (siehe docs/sicherheit.md).
- [ ] GitHub-Konto mit Zwei-Faktor-Anmeldung absichern (falls noch nicht).
- [ ] Später überlegen: eigene Adresse für Selfcare Studio, getrennt von Ringzeit.

## Erledigt in Version 4.6.1
- [x] Musik wird mit „Musik weiterlaufen lassen“ nicht mehr durch Ansagen angehalten.
- [x] Alternativen als Kacheln mit Animation zur Auswahl.
- [x] Gestrichene Übungen bleiben durchgestrichen und lassen sich wieder aufnehmen.
- [ ] Am iPhone mit laufender Musik testen.

## Erledigt in Version 4.6 (Dranbleiben)
- [x] Lieber kurz als gar nicht, Perlenkette, Wieder da, Gefühl danach, Botschaften, Kalorienrechner.
- [ ] Texte in `botschaften.js` eintragen (Dennis).
- [ ] Am iPhone ansehen: Perle rollt ein, Brief öffnet sich, Abendhinweis ab 17 Uhr.

## Erledigt in Version 4.5 (aus Ringzeit übertragen)
- [x] Hilfe & Fragen mit Suche und „Hinführen“ (41 Fragen, 36 Ziele, alle im Browser geprüft).
- [x] Beschwerden (Knie, Schulter, Handgelenk) als bewusste Antwort in der Einrichtung; einmalige Frage für bestehende Profile.
- [x] Sprachansagen über eine Stelle ausgeschrieben.
- [x] Veralteten Hinweis im Trainingsplan korrigiert („gilt ab nächster Woche“).
- Bewusst nicht übernommen: Absicherung der unteren Leiste auf dem iPhone (in Selfcare bisher nicht aufgetreten) und die automatische Seitenprüfung als Repo-Test.
- [ ] Hilfe-Fragen ergänzen, wenn deine Frau etwas nicht findet.

## Erledigt in Version 4.4
- [x] Jahresrückblick „Dein Trainingsjahr“ (Startseite ab Dezember, Verlauf → Rückblick).
- [x] Mobility-Thema „Balance & Füße“ und Pilates-Thema „Beckenboden & Mitte“ mit zehn neuen Positionen.
- [x] Artikel „Beckenboden“ und „Gleichgewicht“ mit Quellen, zwei neue Starttipps.
- [x] Kurzer Ton beim Start der Satzpause (abschaltbar).
- [ ] Auf dem echten iPhone prüfen: Ton beim Pausenstart mit laufender Musik; Jahresrückblick im Dezember.

## Erledigt in Version 4.3.3
- Startfehler aus 4.3.2 behoben: Mit schon vorhandenen Daten blieb die App beim Öffnen hängen (Wochenabgleich lief beim Speichern während des Starts zu früh). Neuer Test `tests/start-existing.test.cjs` startet die App mit gespeicherten 4.3.1-Daten.

## Erledigt in Version 4.3.2
- Änderungen am Trainingsplan (Wochentag, Tag hinzufügen/löschen) gelten für die aktuelle und alle zukünftigen Wochen; erledigte, ausgelassene, verschobene Einheiten und zusammengelegte Wochen bleiben geschützt.
- Geprüft und mit Tests abgesichert: abgewählte Geräte werden nie verwendet; selbst gewählte Übungen werden genau so trainiert.

## Erledigt in Version 4.3.1 (Prüfung von 4.3)
- [x] Zeitbudget: zwei Sätze an weniger Übungen statt einzelner Sätze; kürzeres Aufwärmen bei bis zu 45 Min; Tipp zur Satzpause.
- [x] Zukünftige Wochen werden beim Ansehen nicht mehr festgeschrieben; Einheiten gelöschter Trainingstage verschwinden.
- [x] Studio-Auswahl nur ab zwei Studios; „1 Satz“ statt „1 Sätze“; „× Entfernen“ beim Bearbeiten.
- [ ] **Aufräumen im Repo:** `docs/architecture.md`, `docs/implementation-status.md`, `docs/data-load-concept.md` und `docs/technik-fitness-test.md` gehören zu Ringzeit Dev und können hier gelöscht werden; `UPDATE_4.3.txt` ebenso.

## Erledigt in Version 4.2.1
- [x] Audio-Modus aus Ringzeit übernommen: ambient für weiterlaufende Musik (Standard), auto optional unter Ton & Musik. Vor jeder Audioausgabe anwenden; keine stumme Sprachfreischaltung bei ausgeschalteter Stimme.
- [ ] Auf echtem iPhone mit Musik prüfen: Gong, Countdown, Pausenende, Pilates/Mobility und Sprachansage an/aus; zusätzlich Lautlos-Schalter und beide Modi.

## Erledigt in Version 4.2
- [x] **Pilates & Mobility mit je vier Themen** (Pilates: Klassisch, Bauch & Mitte, Po & Beine, Rücken & Haltung · Mobility: Ganzkörper, Hüfte & Rücken, Schultern & Nacken, Abends runterfahren), 15 neue Positionen mit Animation, Themen wechseln sich ab, 15 oder 30 Minuten.
- [x] **Ruhige Phase:** sanfte Einheiten statt Kraft, keine verpassten Einheiten, Serie bleibt; **geführte Atemübung** (2/4/6 Min, 4 s ein, 6 s aus) von der Startseite.
- [x] **Eigene Animationen** für Rückenstrecker-Maschine, Rumpfrotation, TRX-Rudern und TRX-Brustpresse.
- [x] **Aus Ringzeit:** Tipp beim Start (überspringbar, abschaltbar) und Ansicht „Einfach“ oder „Ausführlich“ (neue Nutzerinnen starten mit Einfach).

## Erledigt in Version 4.1 (erster Eindruck, Suche)
- [x] **Freitextsuche** ganz oben unter „Übungen“ und in der Übungsauswahl des Trainingsplans (Name, Muskelgruppe, Gerät, Art; Umlaute egal, mehrere Wörter).
- [x] **Einrichtung kürzer:** Geburtstag gleich im ersten Schritt; Satzpause und Körperdaten aus der Einrichtung genommen (Standard 3:00, später im Profil); Trainingstage kompakt mit „Anpassen“.
- [x] **Willkommens-Moment** nach der Einrichtung statt zweier Fenster nacheinander (Sicherheit + Tour-Angebot), mit Konfetti.
- [x] **Start mitten in der Woche:** Bereits vergangene Tage gelten nicht als „verpasst“, sondern stehen als „offen“ in der Woche.
- [x] **Startseite ruhiger:** „Erste Schritte“ zeigt nur den nächsten Schritt; die Wochenfrage kommt erst nach dem ersten Training.
- [x] **Erstes Training:** Einstiegshinweise in der Vorbereitung, die ersten zwei Krafteinheiten 15 % leichter, eigener Abschluss mit Konfetti.
- [x] Tour bleibt auf kleinen iPhones bedienbar (Blase passt immer auf den Bildschirm; 4.0-Korrektur).

## Erledigt in Version 4.0 (Erfahrungen aus Ringzeit)
- [x] **Jahreszeiten-Kleidung** der Figur (lange Ärmel, T-Shirt, Top und kurze Hose), Mützen und Hüte, fallende Teilchen auf der Startseite.
- [x] **Feste** mit Gruß und Motiv, auch anderer Kulturen (Kalender über Intl); **Geburtstag** mit echtem Datum, Konfetti, Partyhut, Abzeichen; Alter jetzt taggenau.
- [x] Schalter **„Jahreszeiten & Feste“** unter Darstellung; „Bewegung reduzieren“ wird beachtet.
- [x] **Anstrengung mit Gesichtern**; nach „zu viel“ wird die nächste Einheit leichter.
- [x] **Cache-Fehler behoben:** Ein Update löschte bisher auch die Offline-Daten (Cache) von Ringzeit, weil beide Apps unter `dnsmaur1992.github.io` liegen. Jetzt nur eigene Caches.
- [x] **„&“ in Namen** wurde seit 3.8 entfernt („Po Beine“) – behoben, Vorlagennamen werden repariert.
- [x] Neue Prüfungen nach Ringzeit-Vorbild: Gesamtprüfung (132 Einheiten bis zum Abschluss), Altdaten-Stand, jeder Knopf hat einen Handler, Cache-Aufräumen.

## Erledigt in Version 3.9.1 (Restpunkte aus dem Review zu 3.9, Commit 360a305)
- [x] **Anstrengung (rpe) ging bei der Datenprüfung verloren** – jetzt bleibt sie bei Start, Speichern und Backup erhalten; ungültige Werte werden gemeldet. Die Prüfung nimmt grundsätzlich alle übrigen gültigen Felder mit, statt nur bekannte neu aufzubauen.
- [x] **Mini-Training: harte Grenze 30 Min** – auch bei 2:00 Pause und vielen einseitigen Übungen; Test über 11 960 Kombinationen.
- [x] 7 neue Regressionstests (insgesamt 135) und 3 Browser-Prüfungen (RPE über den echten Knopf, Neustart, Backup).

## Erledigt in Version 3.9 (offene Punkte aus dem Review zu 3.8, Commit db6ee3d)
- [x] **Backup- und Zustandsprüfung vollständig:** Einheiten, Übungen, Sätze und Einstellungen (u. a. Wiederholungsziel) werden geprüft; Backups erst in einer Kopie repariert und probeweise aufgebaut, dann übernommen. Reparaturen werden angezeigt, bei Fehlern bleibt alles beim Alten. Start-Reparatur hebt das Original auf.
- [x] **Rettung ohne Datenverlust:** Pilates/Mobility über `finishFlow`; scheitert das Speichern, bleibt die laufende Einheit erhalten, mit Fehlermeldung und Backup-Knopf. Keine Doppelspeicherung.
- [x] **0 kg Hilfe bei Assistenzgeräten** gilt als Wert: Rekord 10 → 0 kg, im Verlauf sichtbar, zu wenige Wdh. bei 0 kg → mehr Hilfe.
- [x] **Mini-Training mit echtem 30-Minuten-Budget** inkl. Aufwärmen, Pausen, Seiten, Cool-down; überall dieselbe geschätzte Dauer, Training = Vorschau.
- [x] **Steigerungsvorschlag zwischen Einheiten** vor dem ersten Arbeitssatz (Gewicht, Assist umgekehrt, Körpergewicht/Zeit), nur nach vollständigen Einheiten; Artikel „Wann die App steigert“, Tour ergänzt.
- [x] 37 neue Regressionstests (insgesamt 128) und 20 Browser-Prüfungen über die echten Knöpfe (Import-Datei-Feld, Rettung, Steigerung, Mini).

## Erledigt in Version 3.8 (externes Review vom 29.10.)
**Hohe Priorität**
- [x] Einschränkungen gelten auch in eigenen Plänen, für eigene Übungen (über die Vorlage) und bei Ersatz.
- [x] Klimmzug-/Dip-Assist: Unterstützung wird umgekehrt bewertet (Nachsteuerung, Rekorde, Fortschritt, Steigerungen, Gesamtlast), keine Fremd-Schätzung, keine Aufwärmfrage.
- [x] HTML-Einschleusung über geteilte Pläne geschlossen (Escaping in der Vorschau, Bereinigung aller importierten Texte). Im Browser mit präpariertem Code geprüft.
- [x] Geteilte Pläne und Backups werden vollständig geprüft, bevor etwas übernommen wird; beschädigte Daten werden beim Start repariert; Rettungsansicht statt weißem Bildschirm.
- [x] Löschen einer eigenen Übung während einer laufenden Einheit bricht nichts mehr.
**Mittlere Priorität**
- [x] Erledigte Aufwärmsätze bleiben beim Gerätewechsel erhalten und werden gespeichert.
- [x] Mini-Training: Zeit aus echten Sätzen und Pausen; 2 statt 3 Runden bei langer Pause.
- [x] Eigene Pläne: höchstens 6 Sätze, wie in der Ausführung.
- [x] Volumengrenze 22 effektive Sätze wird nach der Planung durchgesetzt.
- [x] Pilates/Mobility speichern nur gehaltene Positionen mit echter Zeit.
- [x] Tagesschlüssel nach lokalem Datum statt UTC.
**Weitere Punkte**
- [x] „Gleicher Reiz“ → „möglichst gleicher Reiz“ (ehrlichere Formulierung).
- [x] Gewichtsangaben erklärt (je Hantel, nur Scheiben, Steckgewicht, Unterstützung); Testsatz-Text vereinheitlicht (obere Wdh.-Zahl, 1–2 übrig).
- [x] Bandübungen im Aufwärmen nur bei eingeblendetem Band, sonst Körpergewicht.
- [x] Erholungswarnung: auch am selben Tag und über den Wochenwechsel, nach tatsächlicher Muskelbeteiligung.
- [x] „Zoomen erlauben“ unter Darstellung (Standard aus, wie gewünscht).
- [x] Platzhalter-Animationen gekennzeichnet („Animation zeigt eine ähnliche Bewegung“).
- [x] Warnung bei fehlgeschlagenem Speichern; Service Worker speichert nur erfolgreiche Seiten.
- [x] 21 neue Regressionstests (91 insgesamt).

## Erledigt in Version 3.7
- [x] Eigene Übungen: Name, „ähnlich wie“-Vorlage (übernimmt Animation, Muskeln, Muster), Gerät aus der Liste oder eigenes Gerät, eigene Tipps. Im Katalog („Eigene“), in „Übung hinzufügen“ (auch direkt dort anlegen), als Ersatz, beim Teilen eines Trainingstags. Löschen bewahrt den Verlauf.
- [x] Notizfeld für jede Übung (z. B. Sitzhöhe), sichtbar im Training, in der Vorbereitung und im Katalog.
- [x] Tour-Station „Übungen“ erwähnt Notizen und eigene Übungen.

## Erledigt in Version 3.6
- [x] Pause nach Aufwärmsätzen und Satzpause im Mini-Training einstellbar (0:30–2:00, Standard 0:45): Profil → Satzpause, im Satz und in der laufenden Pause.

## Erledigt in Version 3.5
- [x] Akzentfarbe wählbar: Pink, Koralle, Lavendel, Petrol, Blau, Graphit (Hell und Dunkel, Kontrast geprüft), unter Profil → Darstellung & Kalender.

## Erledigt in Version 3.4
- [x] Geräte-Einweisung: für alle 33 Maschinen „Einstellen · So gelingt's · Stolpersteine“, beim ersten Mal an einem Gerät im Training aufklappbar, immer unter „Tipps“. Hilft besonders Anfängerinnen.

## Erledigt in Version 3.3 (Abschlussprüfung 29.10.)
- [x] Automatische Prüfung aller 154 Übungen: IDs in allen Listen vorhanden, Geräte zugeordnet, Animationen ohne Rechenfehler, keine doppelten Namen.
- [x] Mini-Training: Oberkörper-Tage bekamen mangels Übungen ohne Gerät nur Beinübungen. Neu: Y-Heben in Bauchlage (Schultern), enge Liegestütz (Trizeps), Bridge mit Fersen weit vorn (Beinrückseite); Seitliches Beinheben zählt jetzt für die Abduktoren.
- [x] Kleine iPhones (320 px): Reiter im Verlauf und Kalenderzeile liefen über den Rand – behoben. Alle Ansichten bei 320 und 390 px, hell und dunkel ohne Überlauf und ohne Fehler.
- [x] Backup laden: neue Geräte werden ergänzt, alte Pausen-Voreinstellung angehoben (wie beim normalen Start).
- [x] Daten aus einer alten Version (vor 2.2) in 3.3 geöffnet: alles übernommen, keine Fehler.
- [x] „1 Sätze“ → „1 Satz“ im Abschluss; „Was ist neu“ auf die aktuellen Punkte gekürzt, Rest im Verlauf.

## Erledigt in Version 3.2
- [x] Fehler: Ausgeblendete Geräte (z. B. Hackenschmidt) tauchten in eigenen Trainingstagen weiter auf („Statt …“, „… ist jetzt frei“). Jetzt dauerhafter Ersatz mit gleichem Bewegungsmuster, Hinweis und „Dauerhaft ersetzen“ im Trainingsplan.
- [x] Geräteliste nach Bereichen gruppiert, „Alle an/aus“, Zahl der Übungen je Gerät.
- [x] Neue Geräte: Pendel-Kniebeuge, Rückenstrecker-Maschine, Rotations-Maschine, TRX, Mini-Band, Treppensteiger. Neue Übungen: Pendel-Kniebeuge, Rückenstrecker an der Maschine, Rumpfrotation, TRX-Rudern, TRX-Kniebeuge, TRX-Brustpresse, Seitwärtsgehen mit Mini-Band, Glute Bridge mit Mini-Band, Cardio Treppensteiger.

## Erledigt in Version 3.1
- [x] Töne auf dem iPhone: feste, bei Berührung freigeschaltete Ton-Elemente statt neuer Elemente je Ton. Signalton und Countdown kamen bei Pilates/Mobility nicht (Ansage schon). In Chromium mit „Ton nur nach Berührung“ nachgestellt: vorher 4 Töne blockiert, jetzt 0. Auf dem iPhone bestätigt (28.10.).

## Erledigt in Version 3.0
- [x] Profil aufgeräumt: Übersicht mit Gruppen (Du & deine Figur · Training: Plan, Ziel & Belastung, Satzpause, Ton & Musik, Geräte · App: Darstellung & Kalender, Daten & Backup, Hilfe & Infos), jede Zeile zeigt den aktuellen Stand, Details auf eigenen Seiten.
- [x] Tour, Hinweistexte („Profil → …“), „Erste Schritte“ (springt direkt zu Daten & Backup) und „Was ist neu“ an die neue Struktur angepasst.

## Erledigt in Version 2.9
- [x] Signalton wählbar (Gong, Klangschale, Sanfter Dreiklang, Küchentimer, Wecker, Ringglocke, Kein Ton) und Countdown (Piep, Ticken, aus), mit Anhören beim Antippen.
- [x] Pilates & Mobility: Sprachansagen, Signalton bei Start und Ende jeder Position, Countdown, „Noch 10 Sekunden“.

## Erledigt in Version 2.8
- [x] Werte vom letzten Mal: Arbeitssätze und Aufwärmsätze starten mit Gewicht und Wiederholungen vom letzten Training; ohne Vorlage übernimmt der nächste Aufwärmsatz den vorigen.

## Erledigt in Version 2.7
- [x] Satzpause standardmäßig 3 Minuten (bestehende Voreinstellung einmalig angehoben), gut sichtbar einstellbar: Einrichtung, Profil, Training vorbereiten, im Satz und in der Pause.
- [x] Gewicht und Wiederholungen werden in den nächsten Satz übernommen, nur noch bestätigen.

## Erledigt in Version 2.6
- [x] Körperdaten (freiwillig): Geburtsjahr, Größe, Gewicht in Einrichtung und Profil; Gewicht mit Verlauf bei den Maßen.
- [x] Daraus: Alter, Maximalpuls und Pulsbereiche beim Cardio, BMI, Taille-zu-Größe, Kraft im Verhältnis zum Körpergewicht, Körperdaten im Physio-Auszug.

## Erledigt in Version 2.5
- [x] Rückwege beim Aufwärmen: im Aufwärmsatz „Doch kein Aufwärmsatz“, beim ersten Arbeitssatz „Stattdessen erst einen Aufwärmsatz“.

## Erledigt in Version 2.4
- [x] Springen über die Übersicht hakt nichts mehr ab: Ausgelassenes gilt als „übersprungen“, Stand je Übung (✓, 1/3, übersprungen), × zum Entfernen, am Ende Nachholen anbieten.

## Erledigt in Version 2.3
- [x] Aufwärmsätze auf Nachfrage bei jeder großen Übung („Möchtest du einen Aufwärmsatz machen?“, danach „Noch ein Aufwärmsatz?“), mit Gewichtsvorschlag.
- [x] Aufwärmsätze werden gespeichert, im Verlauf angezeigt und in der Gesamtlast (kg pro Training) mitgezählt; Sätze, Rekorde und Fortschritt zählen nur Arbeitssätze.
- [x] Fokus-Block „Körperfett verlieren“: Muskeln halten, kürzere Pausen, 12 Min Ausdauer zum Schluss, Vergleich der Maße.
- [x] „Übung hinzufügen“ scrollt wieder und ist nach Muskelgruppen gruppiert.
- [x] App-Tour ohne Wischen und Scrollen.

## Erledigt in Version 2.2
**Neu**
- [x] „Was ist neu“ mit aufklappbaren früheren Versionen.
- [x] „Deine Figur“: Frisur (Zopf, Dutt, Kurz, Lang offen, Cap, Ohne) und Haarfarbe, in Einrichtung und Profil, in allen Animationen. Voreinstellung Zopf.
- [x] App-Tour mit Spotlight in 8 Stationen, Training als Beispiel ohne echte Einheit; einmal angeboten, jederzeit im Profil.
- [x] Zum Lesen: 6 Themen (Mythen-Check, Krafttraining ab 40, Rücken, Schlaf, Entlastungswochen, Ersatzübungen) mit Quellen, im Profil und in längeren Pausen.

**Aus Ringzeit gelernt, Teil 2**
- [x] Gong als in der App erzeugte WAV-Datei über `<audio>`, Ton und Sprache beim ersten Antippen freigeschaltet, erst Gong, dann Ansage.
- [x] Letzte 3 Sekunden mit Pieptönen (Bereit machen und Pause).
- [x] Erfolgsmomente: Häkchen, hochzählende Zahlen, Wochenring, goldene Karte bei kompletter Woche, Abzeichen mit Lichtschimmer, Gesamtbilanz, Funken. Rücksicht auf „Bewegung reduzieren“.
- [x] Pause lebendiger: Ring pulsiert und färbt sich in den letzten 10 Sekunden, Blitz bei Satzbeginn, „Letzter Satz!“.
- [x] Lebendige Startseite: Farbstimmung nach Tageszeit, sanfte Übergänge zwischen den Tabs.
- [x] Fokus-Blöcke (6 Wochen: Po aufbauen, Rücken stärken, Stärker werden) mit Vorher-nachher-Vergleich.

**Aus Ringzeit gelernt, Teil 1**
- [x] „Erst installieren, dann einrichten“ – Hinweis im ersten Einrichtungsschritt und in `installieren.html`.
- [x] `navigator.storage.persist()` und Backup-Erinnerung alle 30 Tage.
- [x] Hinweis zum Lautlos-Schalter und „Ton testen“ im Profil.
- [x] Pausen (krank / verletzt / Urlaub): Plan ruht, Serie bleibt, sanfter Wiedereinstieg.
- [x] Verpasste Einheiten: Nachholen / Auslassen mit Rückgängig.
- [x] Warnung bei gleichen Muskeln an zwei Tagen hintereinander.
- [x] „Kurz zur Sicherheit“ einmal nach der Einrichtung bzw. nach dem Update.
- [x] Seite „Hinweise & Datenschutz“.
- [x] Update-Hinweis „Neue Version ist da – Jetzt laden“.
- [x] Feedback senden (WhatsApp, Mail, Kopieren) mit Version und Gerät.
- [x] Auszug für Physio oder Trainerin (letzte 4 Wochen).
- [x] 6-Wochen-Check.
- [x] README: Hochladen vom iPhone und „Actions“ erklärt.
- [x] Tests erweitert (21 Prüfungen, mit 2.3: 28, mit 2.4: 33, mit 2.5: 36, mit 2.6: 41, mit 2.7: 45, mit 2.8: 47, mit 2.9: 49, mit 3.3: 56, mit 3.4: 58, mit 3.5: 59, mit 3.6: 62, mit 3.7: 70, mit 3.8: 91).

## Erledigt in Version 2.1
- [x] Zoomen mit zwei Fingern und per Doppeltipp verhindert (Viewport, `touch-action: manipulation`, `gesturestart` abgefangen, Eingabefelder ≥ 16 px).
- [x] Keine „Frei?“-Frage bei Matte, Band und Gymnastikball. Ist eine solche Übung Ersatz für eine Maschine, steht nur „… ist jetzt frei“ für die ursprüngliche Maschine da.
- [x] Mini-Training ganz ohne Gerätefrage.
- [x] Mini-Aufwärmen: 5 Min Mobilisation und Andehnen nach Tagesart (viel gesessen / gestanden / gehoben & gebückt / gemischt), Voreinstellung im Profil unter „Dein Alltag“.
- [x] Darstellung Automatisch / Hell / Dunkel.
- [x] Gerätezeiten lernen: „Frei“/„Besetzt“ wird mit Wochentag und Uhrzeit gemerkt, oft besetzte Geräte kommen später dran. Übersicht unter Profil → Geräte.
- [x] Musik-Knopf ♪ im Training (Playlist-Link im Profil).
- [x] Erfolge: Wochenserie, Rekorde, 15 Abzeichen, Trainingskalender der letzten 12 Wochen.
- [x] Trainingstage als wiederkehrende Termine in den iPhone-Kalender (nur in der installierten App).
- [x] Körpermaße (Taille, Hüfte, Po, Oberschenkel) mit Verlauf.
- [x] Eigenes Outfit mit freier Farbwahl.
- [x] Trainingstag per Link teilen und übernehmen.
