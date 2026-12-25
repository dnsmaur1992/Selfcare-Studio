# Selfcare Studio – Trainingslogik

Stand: Version 5.0. Diese Datei beschreibt, wie die App rechnet. Sie ist die Grundlage für spätere Änderungen, auch in einem neuen Chat.

## Plan
- **Muskelgruppen** haben eine Größe (Po 6, Beine vorne 5, Rücken 5 …). Daraus entsteht das Volumen eines Tages in „effektiven Sätzen“ (Arbeitssätze × Wirkung auf die Zielgruppe), **höchstens 22 pro Einheit** – nach der Planung wird nachgeprüft und notfalls bei den Übungen mit den meisten Sätzen gekürzt (erst bis 2, dann bis 1 Satz).
- Pro Muskelgruppe 1–2 Übungen. Bei zwei Übungen wird ein anderes **Bewegungsmuster** bevorzugt (z. B. Hip Thrust + Kickback statt zweimal Hip Thrust).
- Jede Übung hat eine **Wirkung pro Muskel** `m` (1 = ideal). Sätze = Volumen ÷ Wirkung, gerundet, 2–5 Sätze (eigene Pläne 1–6).
- **Wiederholungen** nach Ziel: Aufbau 8–12/10–15, Aufbau+ 10–15/12–20 (Standard), Kraftausdauer 15–20/15–25 (Grund-/Isolationsübung).
  - „Rücken schonen“: Übungen mit Rückenlast (`back: mid`) +2 Wdh. und leicht abgewertet.
  - Körpergewicht/Band: +3/+5 Wdh., aber **höchstens 20**. Darüber gibt es stattdessen langsames Tempo (3 Sek. runter).
  - Option „Schwerere Sätze“: die erste rückenfreundliche Grundübung mit 6–10 Wdh.

## Ausweichen (möglichst gleicher Reiz)
Die Umrechnung ist eine Faustregel aus Muskelwirkung und Bewegungsmuster – „möglichst gleicher Reiz“, keine exakte Gleichwertigkeit.
- Reihenfolge der Alternativen: zuerst **gleiches Bewegungsmuster** (wenn höchstens 0,3 schwächer), dann nach Wirkung auf den Muskel. Hantel vor Körpergewicht.
- Volumen wird immer vom **ursprünglich geplanten** Ersatz-Ziel aus gerechnet, nie von Ersatz zu Ersatz.
- **Restvolumen:** Wurden schon Sätze gemacht, zählen sie mit: Rest = Ziel − geschaffte Sätze × Wirkung der alten Übung. Ist der Rest < 0,45, gilt die Übung als geschafft.
- „Besetzt“ gilt 10 Minuten, danach wird das Gerät wieder vorgeschlagen.
- „Später nochmal fragen“ schiebt die Übung hinter die letzte offene Kraftübung.
- „Gibt's hier nicht“ blendet das Hauptgerät dauerhaft aus (Profil → Geräte).
- **Ausgeblendete Geräte in eigenen Trainingstagen** (`buildCustom`, `sameAlt`): Die Übung wird dauerhaft durch die beste vorhandene Übung ersetzt, gleiches Bewegungsmuster bevorzugt. Sie gilt dann als Original – kein „Statt …“, kein „… ist jetzt frei“. Im Trainingsplan steht der Hinweis mit „Dauerhaft ersetzen“. Im Training wird „Original ist jetzt frei“ nur angeboten, wenn das Originalgerät eingeblendet ist.
- **Geräteliste** (`EQ_GROUPS`) nach Bereichen mit „Alle an/aus“ und Zahl der Übungen je Gerät. Neu in 3.2: Pendel-Kniebeuge, Rückenstrecker-Maschine, Rotations-Maschine, TRX, Mini-Band, Treppensteiger. TRX und Mini-Band zählen als Körpergewicht (kein Gewichtsfeld), Mini-Band ohne „Frei?“-Frage.
- Einschränkungen (Knie, Schulter, Handgelenk) schließen belastende Übungen aus (Liste `LIMITS`) – im automatischen Plan, in eigenen Trainingstagen (dauerhafter Ersatz mit Hinweis), bei Ersatzübungen und für eigene Übungen über ihre Vorlage.

## Gewichte
- **Bedeutung:** Kurzhantel/Kettlebell = Gewicht je Hantel, Smith-Maschine = nur Scheiben, Kabel = Steckgewicht. Hinweis steht im Satz.
- **Assistenzgeräte** (`isAssist`): eingetragen wird die Unterstützung. **0 kg ist ein gültiger Wert** (ganz ohne Hilfe), ein leeres Feld bedeutet „nichts eingetragen“ (`validW`). Weniger ist besser: Nachsteuerung, Rekorde, Fortschritt und „Steigerungen“ rechnen umgekehrt; keine Schätzung aus anderen Übungen, keine Aufwärmfrage; Gesamtlast = (Körpergewicht − Hilfe) × Wdh., ohne Körpergewicht 0.
- **Testsatz:** Gewicht so, dass die obere Wiederholungszahl geht und noch 1–2 übrig wären.
- Bekannte Übung: Gewicht **und Wiederholungen** vom letzten Mal, Satz für Satz (`makeLog`).
- Neue Übung: Schätzung aus der letzten Übung mit gleichem Muster. 1RM nach Epley `w × (1 + r/30)`, umgerechnet mit groben Gerätefaktoren (Maschine 1, Smith 0,9, Kabel 0,62, Kurzhantel/Kettlebell 0,42, einseitig × 0,55). Arbeitsgewicht = 1RM ÷ (1 + (Ziel-Wdh. + 2)/30), also 2 Wdh. im Tank. Angezeigt als „ca.“ mit Testsatz.
- **Nachsteuern** nach jedem Satz: 2+ Wdh. über dem Bereich → schwerer, unter dem Bereich → leichter (über Epley, mindestens eine Gewichtsstufe). Stufen: Kurzhantel 1 kg (ab 10 kg 2 kg), Kettlebell 4 kg, sonst 2,5 kg. Assist umgekehrt, auch von 0 kg aus (zu wenige Wdh. ohne Hilfe → eine Stufe Hilfe).
- **Anstrengung** (`rpe`, mit Gesichtern 😌 🙂 😤 🥵 😵): War die letzte Krafteinheit „zu viel“ (10) und ist höchstens 4 Tage her, wird die nächste um 15 % leichter (`loadFactor`). Vier sehr harte Einheiten in Folge lösen weiterhin die Entlastungswoche aus.
- **Steigerung zwischen Einheiten** (`progressInfo`): Die App protokolliert und schlägt vor, ändert aber nichts ohne Antippen. Vorschlag nur, wenn beim letzten Mal **alle geplanten Arbeitssätze** (gespeichert als `sets`) gemacht wurden und **jeder** das obere Wiederholungsziel erreichte. Kein Vorschlag bei reinen Aufwärmprotokollen, fehlenden Gewichten, getauschten/abgebrochenen Übungen (`part`) oder geschätztem Testsatz. Vorschlag: Gewicht + eine Stufe; Assist − eine Stufe Hilfe (bei 0 kg: langsamer/mehr Wdh.); Körpergewicht: 3 Sek. absenken oder 2 Wdh. mehr; Halteübungen: 5–10 Sek. länger. Angezeigt vor dem ersten Arbeitssatz („Auf X kg erhöhen“ / „Beim Alten bleiben“) und als Markierung in der Vorbereitung.

## Ablauf im Training
Ein Bildschirm, ein Schritt: Cardio (Gerät wählen) → Aktivierung mit Timer → Kraftübungen (Gerät frei? → Sätze → Pause) → Cool-down → Abschluss.
- **Aufwärmen 10–15 Min** (Mini 8–10): Cardio 6 Min (Kurz 5, Mini 4,5), 4–5 Aktivierungsübungen à 40 s passend zu den Muskelgruppen.
- **Aufwärmsätze auf Nachfrage:** Bei jeder großen Übung mit Gewicht (Grundübung, nicht Mini-Training) fragt die App vor dem ersten Arbeitssatz „Möchtest du einen Aufwärmsatz machen?“ und nach jedem Aufwärmsatz „Noch ein Aufwärmsatz?“. Vorschlag (`warmSuggest`): der n-te Aufwärmsatz vom letzten Training dieser Übung; gibt es ihn nicht, wird der vorige Aufwärmsatz dieser Einheit übernommen, sonst 50 % des Arbeitsgewichts × 10. Pause nach Aufwärmsätzen einstellbar (Standard 45 s). Nach einem Tausch wird erneut gefragt, solange noch kein Arbeitssatz gemacht ist. **Rückwege:** Im Aufwärmsatz „Doch kein Aufwärmsatz – direkt loslegen“ (Satz wird entfernt, keine weitere Frage). Beim ersten Arbeitssatz jeder Übung mit Gewicht (auch Isolation, nicht Mini) „Stattdessen erst einen Aufwärmsatz“ – danach fragt die App wie gewohnt „Noch ein Aufwärmsatz?“.
- **Speichern:** Aufwärmsätze werden mit der Einheit gespeichert (`warm: true`). Sie zählen **nicht** für Sätze, Wochenvolumen, Rekorde, Fortschritt und Gewichtsvorschläge, aber **für die Gesamtlast** (kg × Wdh. aller Sätze). Verlauf und Abschluss zeigen „davon … kg Aufwärmen“.
- **Cool-down ca. 5 Min:** eine Dehnung pro trainierter Muskelgruppe, 35 s je Seite.
- Zeitübungen: 10 s „Bereit machen“, Gong, Ansage, weiter von selbst.
- **Status jedes Schritts** (`stepStatus`): erledigt (alle Arbeitssätze bzw. Zeit abgelaufen), teilweise (z. B. 1/3), übersprungen, offen. Abgehakt wird nur, was wirklich geschafft ist.
- **Springen über die Übersicht:** Alles zwischen der aktuellen Position und dem Ziel, das noch offen ist, wird als „übersprungen“ markiert. Springt man zu einem übersprungenen Schritt zurück, ist er wieder offen. „Weiter“ überspringt erledigte und übersprungene Schritte.
- **Entfernen:** × in der Übersicht nimmt eine offene oder übersprungene Übung aus der Einheit (mit geschafften Sätzen wird sie nur abgeschlossen).
- **Ende:** Sind noch Übungen offen, teilweise oder übersprungen, zeigt die App sie zum Nachholen, statt sofort zu speichern. Gespeichert werden nur geschaffte Sätze.
- **Satzpause** (`S.restC` große Übungen, `S.restI` kleine Übungen): Voreinstellung je **3:00 Min**, wählbar 1:00–4:00. Einstellbar bei der Einrichtung, im Profil, in „Training vorbereiten“, im Satz („Danach … Pause · ändern“) und während der Pause (läuft mit der neuen Länge weiter). Bestehende Nutzerinnen mit den alten Voreinstellungen (90/60 s) werden einmalig auf 3:00 gesetzt (`restMig`). Schwere Sätze mind. 2:00, Fokus „Körperfett verlieren“ × 0,75, **Pause nach Aufwärmsätzen** (`S.restW`) und **im Mini-Training** (`S.restM`) einstellbar 0:30–2:00, Standard je 0:45.
- **Satz übernimmt Satz:** Nach einem Arbeitssatz stehen dessen Gewicht und Wiederholungen in allen folgenden offenen Arbeitssätzen. Ausnahme: Die Nachsteuerung ändert das Gewicht (2+ Wdh. über bzw. unter dem Bereich) – dann neues Gewicht und Ziel-Wiederholungen.
- Ton: Audio-Modus aus Ringzeit: `ambient` bei `S.mixMusic !== false` (Standard), sonst `auto`. Vor Freischalten, Signaltönen, WebAudio-Fallback und Sprachansagen erneut anwenden. Der Mischmodus benötigt auf dem iPhone einen ausgeschalteten Lautlos-Schalter; Sprachsynthese kann geräteabhängig dennoch unterbrechen. Kein unhörbarer Dauerton.

## Pilates & Mobility (`buildFlow`, `flowGoto`, `flowTick`, `flowMark`)
- **Protokoll:** Gespeichert wird nur, was gehalten wurde, mit der echten Zeit. Eine vorzeitig verlassene Position zählt ab der Hälfte der Zeit, sonst gilt sie als übersprungen (Anzahl in `skipped`). Ganz ohne gehaltene Position wird nichts gespeichert.
- Pilates: 10 Positionen in 2 Runden, Mobility: 11 Positionen in 1 Runde, Positionen mit Seiten je links/rechts. Zeit pro Position so, dass es ca. 30 Min sind (40–90 s), 10 s Bereitmachen.
- Ton und Ansage wie im Krafttraining: „Gleich: …“ bzw. „Seitenwechsel: …“ beim Bereitmachen, Signalton bei Start und Ende jeder Position, Countdown in den letzten 3 Sekunden, „Noch 10 Sekunden“ ab 30 s Haltezeit.

## Geräte-Einweisung (`MACHINES`)
- Für jede Maschine (alles außer Kurzhantel, Kettlebell, Bank, Step-Box, Ball, Bändern, Matte): **Einstellen**, **So gelingt's**, **Stolpersteine** – je 1–3 kurze Punkte.
- **Erstes Mal** (`usedMachineBefore`: noch kein geschaffter Satz an einer Übung mit diesem Gerät): aufklappbare Karte „Erstes Mal an der …?“ bei der Frage „Ist … frei?“ bzw. vor dem ersten Aufwärmsatz.
- **Immer** unter „Tipps“ der Übung; dort beim ersten Mal schon aufgeklappt.

## Gerätefrage und Gerätezeiten
- Keine „Frei?“-Frage bei Übungen nur mit Matte, Band oder Gymnastikball (`noAsk`). Ist so eine Übung Ersatz, wird nur angeboten: „Original ist jetzt frei“.
- Jede Antwort „Frei“/„Besetzt“/„Später“ wird mit Gerät, Wochentag und Stunde gespeichert (`eqLog`, max. 400). Gilt ein Gerät zur gleichen Zeit (±1 Std., gleicher Wochentag, mind. 3 Antworten) zu ≥ 60 % als besetzt, rückt die Übung beim Start ans Ende.

## Mini-Training
**Harte Grenze: höchstens 30 geschätzte Minuten inklusive Aufwärmen und Cool-down** (`MINI_BUDGET`, `miniTotal`). Runden: 3 je Übung, bei Mini-Pause über 1:00 nur 2. Gerechnet wie in der Vorschau (`estMin`: je Satz 0,75 Min, einseitig 1,4 Min, plus Mini-Pause). Passt es nicht, fallen zuerst Füllübungen weg (bis 3 Übungen), dann gibt es 2 Runden, dann fällt jeweils die aufwendigste Übung weg (im ungünstigsten Fall bleiben 2). Ein Test prüft alle Kombinationen aus 0–3 Muskelgruppen, allen Mini-Pausen (0:30–2:00), allen Tagesformen und Rücken an/aus. Die Grenze gilt für den erzeugten Plan; tauschst du im Training auf eine einseitige Übung, kann es etwas länger werden. Startseite, Auswahl „Mini“ und Vorbereitung zeigen dieselbe geschätzte Dauer; das Training nutzt genau die Sätze der Vorschau (auch beim Tausch).
Nur Übungen ohne Gerät (Matte). Pro Muskelgruppe des Tages die beste Übung, aufgefüllt aus `MINI_FILL`. Für alle großen Gruppen außer Bizeps gibt es eine Körpergewichtsübung (u. a. Y-Heben, enge Liegestütz, Bridge mit Fersen weit vorn).

## Mini-Aufwärmen
Kein Cardio, keine Aufwärmsätze. 5 Mobilisations- und Dehnübungen nach Tagesart (`DAYMOB`), Zeit pro Übung so, dass es ca. 5 Min sind.

## Belastung
- Nach jeder Einheit Anstrengung: Locker 3, Gut machbar 5, Fordernd 7, Sehr hart 9, Zu viel 10.
- **Entlastungswoche** (−40 % Sätze, gleiche Gewichte): nach 7 Trainingswochen oder wenn der Schnitt der letzten 3–4 Einheiten ≥ 8,5 ist. Lässt sich pro Woche abschalten.
- **Wiedereinstieg** nach ≥ 14 Tagen ohne Kraft: −25 % Sätze.
- **Wochen-Check-in:** stressig −20 %, entspannt +10 %.
- **Tagesform** (Schlaf + Energie, je 0–2): Summe ≤ 1 → −30 %, = 2 → −15 %.
- Alle Faktoren multipliziert, begrenzt auf 50–110 %.
- **Wochenvolumen:** effektive Sätze pro Muskelgruppe (Satz × Wirkung ab 0,3), Zielbereiche in `TARGET` (z. B. Po 10–16).

## Pausen, verpasste Einheiten, Fokus
- **Pause** (krank / verletzt / Urlaub): Der Plan ruht, verpasste Einheiten werden nicht angemahnt. Wochen, die ganz oder teilweise in einer Pause liegen, unterbrechen die Wochenserie nicht.
- **Nach der Pause** sanfter Wiedereinstieg über einige Tage (`S.ramp`, Faktor 0,75), unabhängig von der 14-Tage-Regel.
- **Verpasste Einheiten** der laufenden Woche: „Nachholen“ (heute) oder „Auslassen“ mit Rückgängig. Ausgelassene Einheiten zählen nicht als offen.
- **48-Stunden-Warnung:** Am selben Tag, am Vor- oder Folgetag und über den Wochenwechsel (Sonntag ↔ Montag) prüft die App, ob große Muskelgruppen (Zielbereich ab 6 Sätzen) doppelt belastet werden – nach den tatsächlich geplanten Übungen (Wirkung ≥ 0,5), nicht nur nach den gewählten Gruppen.
- **Fokus-Block** (6 Wochen): Po aufbauen, Rücken stärken, Stärker werden oder Körperfett verlieren. Fokus-Muskeln × 1,3, übrige × 0,9; „Stärker werden“ schaltet die schwereren Sätze ein. Am Ende Vergleich der besten Gewichte vorher/nachher.
- **Körperfett verlieren:** Volumen unverändert (Muskeln halten), Pausen × 0,75 (mind. 45 s), nach den Kraftübungen 12 Min zügiges Cardio (Gerät nach Wahl, in „Training vorbereiten“ abschaltbar, im Training „Ausdauer heute auslassen“). Keine Ernährungs- oder Kalorienangaben. Vergleich am Ende über die Körpermaße (Stand beim Start → letzter Stand).
- **6-Wochen-Check:** ab 8 Krafteinheiten und 42 Tagen seit dem letzten Check: Gewichtsentwicklung pro Übung und Körpermaße.

## Ton (5.0, aus Ringzeit Teil 69–84, 111, 134)
- **Musik-Modus** (`S.mixMusic !== false`, Standard): `audioSession.type = "ambient"`, jeder Ton aus Web Audio (`webPlay`: Puffer aus denselben Teiltönen wie die WAVs, `synthSamples`). Kein `<audio>`-Element, keine Freischaltung von `<audio>`, keine iPhone-Stimme (`musicGuard`). Beim Umschalten wird der Audio-Baustein neu erzeugt (`resetAudioCtx`) – iOS merkt sich die Sitzungsart, unter der er entstand. Hat in diesem App-Lauf schon ein `<audio>`-Ton oder die iPhone-Stimme gespielt (`audioTaken`), sagt die App einmal: App schließen und neu öffnen.
- **Ohne Musik-Modus:** wie bisher feste `<audio>`-Elemente je Ton (`POOL`, `primeAudio`), Sitzung „auto“.
- **Eingebaute Stimme** (`voiceSay`): Ansagetext → `spokenText` → an Satzzeichen in Teile zerlegt (`voiceSegs`) → je Teil ein MP3-Baustein aus `voice/<de-f|de-m>.bin` (Verzeichnis `.json`), nacheinander über Web Audio (0,1 s Abstand). Hat jeder Teil eine Aufnahme, spricht immer die eingebaute Stimme. Fehlt ein Teil: ohne Musik-Modus spricht die iPhone-Stimme den ganzen Satz, im Musik-Modus auf dem iPhone nur die vorderen aufgenommenen Teile. Geladen 8 s nach dem Start (mit Internet) bzw. beim ersten Tipp; Service Worker hält sie in `selfcare-studio-voice-<Prüfsumme>` (bleibt bei App-Updates). Aufnahme: `tools/voice/inventory.cjs` sammelt jedes `say("…")`, `SAY_EXTRA`, alle Übungsnamen, Sätze 1–12, Gewichte (1–150 kg, halbe bis 80,5, Viertel bis 40,75), Sekunden 5–180 und Minuten; `build_voice.py` nimmt mit Piper auf (Tempo 0,9, Stille weg, Hochpass 120 Hz, +4 dB bei 3 kHz, +12 dB mit Begrenzer, MP3 22 050 Hz mono).
- **Große Anzeigen** (`bigFx`, `countFx`): 3 · 2 · 1 vor dem Ende von Bereitmachen, Pause und Zeitübungen (> 5 s), „Los!“ beim Start, „Satz n“ nach der Pause. Bei „Bewegung reduzieren“ ohne Animation.
- **Verspäteter Takt** (`LATE_GONG = 5`): Wechsel, die höchstens 5 s zu spät bemerkt werden, bekommen Gong und Ansage; ältere (gesperrter Bildschirm) bleiben still. Countdown-Piep nur, wenn er rechtzeitig kommt (< 0,1 s nach der Sekunde).
- Signaltöne wählbar wie bisher (`SOUNDS`), dazu `goal` (Doppelton „Haltezeit erreicht“).

## Stoppuhr für Halteübungen (5.0)
- Gilt für Kraftübungen mit `unit: "s"` (Unterarmstütz, Seitstütz, Wandsitzen, …), nicht für Aufwärmsätze. `A.hold = { t0, side, got, goal, hit, sw }`.
- Zählt hoch; Ziel = eingetragener Wert oder untere Grenze. Beim Ziel einmal Doppelton und Ansage, die Uhr läuft weiter bis „Stopp“.
- `x.side`: links → 10 s Seitenwechsel (Countdown, Gong) → rechts automatisch; gespeichert `rL`, `rR`, `r` = schwächere Seite.
- Obergrenze `holdCap` = 3 × Ziel, mindestens 2, höchstens 5 Minuten: danach wird nichts eingetragen, Hinweis zum Selbsteintragen. Eintippen und „✓ Fertig“ gehen immer.

## Stufen für Körpergewicht (5.0)
- `LADDERS`: Liegestütz (`wall_push` → `chair_push` → `pushup_incline` → `pushup`), Kniebeuge (`chair_squat` → `bwsquat` → `lunge_bw` → `chair_split`), Brücke (`bridge` → `couch_ht` → `ht_single`). Nicht verfügbare Stufen (Ausstattung, Einschränkung) werden übersprungen.
- „Leichter/Schwerer“ tauscht die Übung im Training (`swapTo`, geschaffte Sätze zählen) und merkt die Stufe (`S.ladder`); `applyLadder` setzt sie bei künftigen Plänen ein.
- Vorschlag, wenn die letzten zwei Einheiten mit der Übung alle Arbeitssätze bis zum oberen Ziel hatten (`topTwice`).

## Form halten, Bewegung, Entlastung (5.0)
- `S.keep` (höchstens 8): `{ why, from, to, n: 2|3, min: 20|30, where: bw|band|studio }`, höchstens 62 Tage, keine Überschneidung. Während eines Zeitraums: keine verpassten Einheiten, Wochen zählen für die Serie wie Pausen, keine Rampe danach.
- „Kurze Einheit starten“: zu Hause ein Mini-Training mit Zeitgrenze `min` und Hausausstattung (`U.setup.home` → `S.active.home`; `inStudio` prüft dann nur diese, Hausübungen zuerst über `MINI_HOME`); im Studio eine Krafteinheit „kurz“ mit 30 Minuten und den Muskelgruppen des nächsten Krafttags.
- Hausübungen (`home: true`, Ausstattung `stuhl`, `flasche`) gibt es im Studio nicht; sie erscheinen nicht in der Geräteliste.
- `S.moves` (höchstens 400): `{ k, d, min }` – zählt in der Wochenübersicht (Chips) und auf der Form-halten-Karte, nicht als Einheit.
- Entlastung selbst: „jetzt starten“ → `wk.deload = "man"`, `S.lastDeload` = diese Woche (alter Wert in `wk.prevLast`); „beenden“ stellt den alten Zyklus wieder her bzw. setzt bei geplanter Entlastung `skipDeload`.

## Startseite und Hinweise (5.0)
- Oben: Einschränkungsfrage (falls offen), die Einheit, dann `hintStack`: höchstens zwei Hinweise nach Wichtigkeit (verpasste Einheit, Entlastung/Wiedereinstieg, Feiertage, Backup, 6-Wochen-Check, Fokus, Botschaften, Jahresrückblick, Wochenfrage, Erste Schritte, Installieren), der Rest unter „Weitere Hinweise (n)“.
- Ausblendbar (`S.hide`): alle außer verpasster Einheit und Entlastung; Profil → Darstellung → „Hinweise & Extras“.

## Figur (5.0)
- `S.fig = { body, sex, skin, beard, shape, tone }`. Statur = Strichstärken (`--limbw`, `--topw`, `--legw`) plus Rundungen (`BUILDS[...].sh`, je 0–3 für Oberkörper o, Brust c, Arme a, Po p, Bauch b; `shape` überschreibt einzeln, `tone` weich/muskulös). `drawShape` hängt Ellipsen bzw. vorn einen Rumpf (Schultern → Taille → Hüfte) an das Skelett: weich = Brust, Bauch, runder Po, Kurven; muskulös = Brustmuskel, Bizeps, fester Po, V-Form. Geschlecht = Schulter-/Hüftbreite vorn (`FIGW`) und vorgeschlagene Frisur, Hautfarbe = `--skin` (Kopf und unbedeckte Arme/Beine, feine Kontur), Bart am Kopf.

## Erfolge
- Wochenserie: Wochen mit mindestens 2 Einheiten am Stück (die laufende Woche zählt, sobald sie 2 hat).
- Rekord: höheres Arbeitsgewicht als je zuvor bei dieser Übung.
- 15 Abzeichen (`BADGES`), einmal vergeben mit Datum.
- **Abschluss-Bildschirm:** Häkchen, hochzählende Zahlen, Wochenring „x von y“ (alle nicht ausgelassenen Einheiten der Woche), goldene Karte bei kompletter Woche mit Serie, Gesamtbilanz (Einheiten, Stunden). Bei „Bewegung reduzieren“ ohne Animation.

## Figur
- Outfit (5 Vorlagen oder eigene Farben) und Frisur (`HAIRS`: Zopf, Dutt, Kurz, Lang offen, Cap, Ohne) mit Haarfarbe (`--hair`, Standard = Figurfarbe). Die Frisur wird in Kopf-Koordinaten gezeichnet und mit dem Oberkörper gedreht; nur der Zopf schwingt eigenständig.

## Hilfe in der App
- **App-Tour** (`TOUR`, 8 Stationen) mit Spotlight; einmal nach der Einrichtung bzw. nach „Was ist neu“ angeboten, sonst Profil → App-Tour.
- **Zum Lesen** (`READS`): 6 Themen, Abschnitte mit höchstens 3 Sätzen, jede Seite mit Quellen. Erreichbar über das Profil und in Pausen über 40 Sekunden.
- **Was ist neu** (`NEWS`) mit aufklappbaren früheren Versionen (`NEWS.old`).

## Körperdaten (freiwillig)
- **Geburtstag und Größe** im Profil (`S.body.birth` als `JJJJ-MM-TT`, daraus `S.body.year`; ältere Stände mit nur `year` bleiben gültig). Das Alter wird taggenau aus dem Geburtstag gerechnet (`ageNow`).
- Früher nur **Geburtsjahr**, **Gewicht** als Messwert mit Verlauf bei den Maßen (`gewicht` in `S.measures`; Eingabe im Profil schreibt den heutigen Eintrag).
- **Maximalpuls** nach Tanaka: 208 − 0,7 × Alter. Pulsbereiche: Aufwärm-Cardio 50–65 %, Ausdauer im Fokus „Körperfett verlieren“ 65–75 %. Angezeigt nur, wenn ein Geburtsjahr eingetragen ist.
- **BMI** = Gewicht ÷ Größe² (Hinweis: unterscheidet nicht zwischen Muskeln und Fett). **Taille zu Größe** = Taille ÷ Größe, unter 0,5 gilt als günstig.
- **Kraft im Verhältnis:** Im Fortschritt bei Grundübungen bestes Gewicht ÷ Körpergewicht zum jeweiligen Datum.
- Gewicht und Größe beeinflussen **nicht** Sätze, Wiederholungen oder Startgewichte: Die App rechnet mit dem, was tatsächlich geschafft wird.

## Pilates & Mobility, ruhige Phase, Atemübung (4.2)
- **Themen** (`FLOW_THEMES`): je vier Varianten. Vorgeschlagen wird das Thema nach dem zuletzt gemachten (`nextTheme`); Thema und Dauer (15/30 Min, gemerkt je Art) wählt man vor dem Start. 30 Min: Pilates zwei Runden; Mobility eine Runde, außer die Positionen reichen bei höchstens 90 Sek. nicht – dann zwei. 15 Min: eine Runde, mindestens 30 Sek. je Position. Gespeichert wird das Thema an der Einheit (`theme`).
- **Ruhige Phase** (`S.calm`, Verlauf `S.calms`): Krafttage starten eine sanfte Einheit (Vorschlag Mobility „Abends runterfahren“ oder Pilates „Bauch & Mitte“, 15 Min) und zählen damit als erledigt. Keine „verpasst“-Hinweise; die Wochen zählen wie Pausen nicht gegen die Serie. Start unter „Pause“, Ende auf der Startseite.
- **Atemübung** (`vBreathe`): 4 Sek. ein, 6 Sek. aus (etwa 6 Atemzüge pro Minute), 2/4/6 Min, Kreis wächst und schrumpft im Takt, Ansage in den ersten zwei Zügen, Signalton am Anfang und Ende. Bei „Bewegung reduzieren“ ohne Animation.
- **Ansicht „Einfach“** (`S.simple`): ohne Tagesform-Fragen, Wochenfrage, Wochenbelastung (Abschluss und Verlauf) und letzte Einheit auf der Startseite. Die Trainingslogik ist gleich (Tagesform zählt dann einfach nicht).
- **Tipp beim Start** (`TIPS`): höchstens 6 Sek., Tippen überspringt, nie während eines Trainings, abschaltbar (`S.tips`).

## Erster Start (4.1)
- **Einrichtung** in fünf Schritten: Name, Geburtstag (freiwillig) und Figur · Ziel, Rücken, Einschränkungen · Häufigkeit · Wochentage (kompakt, Details mit „Anpassen“) · So läuft's. Satzpause 3:00 und Körperdaten kommen später im Profil.
- **Willkommens-Moment** (`vWelcome`): Plan in einem Satz, kurzer Sicherheitshinweis (ersetzt das Sicherheitsfenster), Tour freiwillig.
- **Einstieg mitten in der Woche:** Krafttage, deren Wochentag schon vorbei ist, werden „offen, ohne Tag“ (`late`). `S.since` (Einrichtungstag) verhindert „verpasst“ für Tage davor.
- **Die ersten zwei Krafteinheiten** sind 15 % leichter (`loadFactor`), die Vorbereitung zeigt Einstiegshinweise, das erste Training hat einen eigenen Abschluss (`isFirstKraft`).
- **Suche** (`exMatch`): alle Wörter müssen in Name, Muskelgruppen (Wirkung ≥ 0,3), Geräten oder Art vorkommen; Groß-/Kleinschreibung und Umlaute (ä = ae) egal. Mit Suchbegriff wird immer in allen Übungen gesucht, die Filter-Chips treten zurück.

## Jahreszeiten, Feste & Geburtstag (aus Ringzeit übernommen, 4.0)
- Alles aus dem Datum berechnet, offline (`seasonNow`, `feastsOn`). Islamischer und hebräischer Kalender kommen über `Intl` vom Handy, Ostern per Osterformel, Advent = 4. Sonntag vor dem 25.12., Diwali aus einer Liste (bis 2030, rechtzeitig verlängern).
- **Kleidung der Figur** (überall, auch in den Übungsanimationen): Winter und Herbst lange Ärmel, Frühling T-Shirt, Sommer Top und kurze Hose. Umsetzung über `data-sz` am Dokument und CSS, Hervorhebungen der Muskeln haben Vorrang.
- **Kopfbedeckung** (`hatSVG`): Geburtstag Partyhut; Karneval Narrenkappe; Halloween Hexenhut; Ostern Hasenohren; Valentinstag Herz; 1.12.–6.1. Weihnachtsmütze (nicht an Festtagen anderer Religionen); sonst im Winter Wollmütze.
- **Startseite:** Gruß mit Motiv im Kopfbereich und fallende Teilchen (Blüten, Sonnenfunkeln, Blätter, Schnee, Herzen, Konfetti). Anlässe: Geburtstag, Neujahr/Silvester, Karneval, Valentinstag, Weltfrauentag, Frühlings- und Sommeranfang, Ostern, Halloween, Sankt Martin, Nikolaus, Adventssonntage, Wintersonnenwende, Weihnachten, Ramadan, Zuckerfest, Opferfest, Nouruz, Chanukka, Diwali.
- **Geburtstag:** eigene Karte mit „Nochmal Konfetti“, Konfetti einmal am Tag beim Öffnen, Konfetti nach dem Abschluss einer Einheit, Abzeichen „Geburtstagstraining“. Am 29.2. Geborene feiern in Nicht-Schaltjahren am 28.2.
- **Abschaltbar** unter Profil → Darstellung („Jahreszeiten & Feste“, `S.design`). Bei „Bewegung reduzieren“ fallen keine Teilchen und kein Konfetti.

## Darstellung
- Hell, Dunkel oder Automatisch (`S.theme`).
- **Akzentfarbe** (`S.accent`, `ACCENTS`): Pink (Standard), Koralle, Lavendel, Petrol, Blau, Graphit – je eigene Werte für Hell und Dunkel (Akzent, Schrift auf Akzent, zarter Hintergrund, Leuchten). Kontrast der Knopfschrift mindestens 4,3 : 1 (Test). Pastellflächen und Outfits bleiben unverändert.

## Eigene Übungen & Notizen
- **Eigene Übung** (`S.customEx`: Name, Vorlage `base`, Gerät, Tipps): übernimmt von der Vorlage Animation, Muskelwirkung `m`, Bewegungsmuster, Übungsart, Last- und Rückenkennzeichen. Wird beim Start und nach jeder Änderung in `EX`/`EXM` eingehängt (`registerCustom`) und verhält sich danach wie eine eingebaute Übung: Planung, Ersatz bei „besetzt“, Satzberechnung, Gewichtsschätzung, Wochenvolumen.
- **Eigenes Gerät** (`S.customEq`): erscheint unter Profil → Geräte bei „Eigene Geräte“ und lässt sich ausblenden.
- **Löschen:** Wurde die Übung schon trainiert, bleibt sie unsichtbar erhalten (`hidden`), damit alte Einheiten lesbar bleiben; aus eigenen Trainingstagen wird sie entfernt.
- **Teilen:** Ein geteilter Trainingstag enthält die Definition seiner eigenen Übungen und Geräte; beim Übernehmen werden sie ergänzt.
- **Notizen** (`S.notes`, je Übung, max. 300 Zeichen): unter „Tipps“ bearbeiten; erscheinen im Training unter dem Übungsnamen, in „Training vorbereiten“ und im Übungskatalog.

## Daten
- **Robustheit:** Geteilte Codes werden vor dem Übernehmen geprüft (Trainingstyp, Wochentag, Muskelgruppen, Übungen, Sätze 1–6, Wiederholungen); Freitext wird von HTML-Zeichen befreit (`cleanTxt`).
- **Backup laden** (`checkBackup` → `applyBackup`): 1. Format prüfen (sonst Ablehnung). 2. In einer Kopie reparieren (`normalizeState`, `normalizeDays`): Einheiten, Übungen und einzelne Sätze, unbekannte Übungen, Zahlenwerte, Einstellungen (Wiederholungsziel, Pausen, Ton, Farbe, Darstellung, Fokus, Pause …). 3. Probeaufbau von Woche, Planung, Mini, Verlauf und Fortschritt ohne Speichern. Erst dann Bestätigung mit Liste der Reparaturen. Scheitert etwas – auch das Speichern –, bleibt der bisherige Stand unverändert.
- **Prüfung im Test (seit 4.0, Lehre aus Ringzeit):** Jede Einheit aller Vorlagen (2–5 Tage, Normal/Kurz/Mini, Rücken an/aus, Pilates, Mobility) wird bis zum Abschluss durchgespielt; was die App dabei speichert, muss die eigene Datenprüfung unverändert bestehen. Dazu ein Altdaten-Stand im Format älterer Versionen, der ohne Verlust durchkommen muss, und ein Test, dass jeder Knopf einen Handler hat.
- **„&“ in Namen:** 3.8–3.9.1 haben „&“ aus Namen entfernt („Po & Beine“ → „Po Beine“). Seit 4.0 bleibt es erhalten; bekannte Vorlagennamen werden beim Start repariert (`fixName`).
- **Was erhalten bleibt:** Die Prüfung entfernt nur Ungültiges. Alle übrigen Felder einer Einheit, Übung oder Messung bleiben unverändert, z. B. die Anstrengung `rpe` (ganze Zahl 1–10; fehlt sie, bleibt sie fehlend; ungültige Werte werden entfernt und gemeldet). Darauf baut die Entlastungswoche nach sehr harten Einheiten auf.
- **Beim Start** läuft dieselbe Reparatur. Wurde etwas geändert, liegt die Originalfassung unter `satzwerk.v1.vorReparatur` und die Startseite zeigt, was repariert wurde. Eine nicht fortsetzbare laufende Einheit wird nicht gelöscht, sondern als `rescued` beiseitegelegt (im Backup enthalten).
- **Rettungsansicht:** Scheitert eine Ansicht, erscheint sie statt eines weißen Bildschirms. „Einheit speichern und beenden“ nutzt bei Pilates/Mobility `finishFlow`, sonst `finishSession`. Scheitert das Speichern, wird die laufende Einheit unverändert wiederhergestellt, der Fehler angezeigt und ein Backup angeboten. Eine schon gespeicherte Einheit (gleiche ID) wird nie doppelt angelegt.
- **Tage** werden nach lokalem Kalendertag geführt (`dayKey`), nicht nach UTC.
- Schlägt das Speichern fehl, erscheint oben eine Warnung.
Alles in `localStorage` unter `satzwerk.v1`. Backup als JSON-Datei über das Profil.


## Version 4.3: Zeit, Studios und Verlauf
- `setupRawItems()` erzeugt den ursprünglichen Plan, `setupTimePlan()`/`setupItems()` den für das Zeitbudget gekürzten. Zuerst werden Sätze reduziert, anschließend bei Bedarf Übungen entfernt; eine Grundübung und unterschiedliche Zielgruppen haben Vorrang. Die geänderte effektive Zieldosis wird bei späterem Gerätetausch berücksichtigt.
- Die Zeitberechnung enthält geplante Pausen (auch Fokus-/Schwer-Anpassungen) und die gewählten Vorbereitung-/Abschlussblöcke. Optional hinzugefügte Aufwärmsätze sind nicht im Budget fest begrenzt. Ein unmögliches Budget wird angezeigt und der Start gesperrt.
- `remainingTimePlan()` kürzt offene Arbeitssätze. `applyRemainingTime()` behält erledigte Sätze einschließlich Aufwärmen und entfernt nur offene zukünftige Schritte. Der aktuelle Timer bleibt nach Möglichkeit erhalten. Änderungen werden erst nach Bestätigung übernommen.
- `studios` enthält Profile mit ID, Name, `equip`, `notes`, `eqLog`; `studioId` wählt das Profil. Die bisherigen Top-Level-Felder spiegeln das aktive Profil und werden beim Speichern synchronisiert. Die erste Migration übernimmt die vorhandenen Werte. Backups enthalten alle Profile. Profilwechsel ist während laufender Einheiten gesperrt.
- Neue Einheiten tragen Studio-ID und Namen. Gewichtshistorie, Schätzungen, Progression und Rekorde verwenden dasselbe Studio. Einheiten ohne Studio-ID gehören zum ersten Profil. Beim Entfernen eines Profils bleiben die Einheiten und ihre Ortszuordnung erhalten.
- Der Editor arbeitet auf einer Kopie und prüft Werte vor dem Speichern. Gleichzeitige Änderungen werden erkannt, Speicherfehler rollen die Korrektur zurück. Die chronologisch sortierten Einheiten und ihre Rekorde werden nach Korrektur oder Löschung neu berechnet. Geplante, aber nicht absolvierte Sätze werden nicht nachträglich als geschafft ausgegeben.
- `progressReview()` betrachtet 28 lokale Kalendertage. Verglichen werden je Studio und Übung die letzten zwei Einheiten: Gewicht bei gleicher Wiederholungszahl, Wiederholungen bei gleichem Gewicht, Assist umgekehrt. Körpergewichts-/Halteübungen verwenden Wiederholungen/Sekunden. Die Zusammenfassung ist keine individuelle Leistungsdiagnostik.

### Wochen blättern (4.3)

Die Wochenansicht reicht von fünf Wochen vor bis fünf Wochen nach der aktuellen Woche. Kalenderarithmetik erhält Montage auch über Zeitumstellungen und Jahreswechsel. Zukünftige Wochen haben eigene Slot-IDs und werden erst bei Eintritt auf Belastungssteuerung geprüft. Alte Wochenpläne werden beim Anlegen einer Woche nicht mehr gelöscht. Fehlt ein vergangener Plan, werden vorhandene Trainings aus dem Verlauf angezeigt; es werden keine vergangenen Soll-Einheiten erfunden. Die obere Trainingskarte und Nachholen beziehen sich weiterhin auf die aktuelle Woche.

Zusammenlegen ist in der aktuellen und in allen fünf erreichbaren zukünftigen Wochen möglich. Der Dialog bindet die Änderung an den angezeigten Wochenschlüssel. Erledigte, ausgelassene und laufende Einheiten sowie andere Trainingsarten bleiben erhalten.

### Neu in 4.6.1
- **Sprache und Musik:** `musicGuard()` = „Musik weiterlaufen lassen“ an und `navigator.audioSession` vorhanden (Safari/iPhone). Dann `speechOn()` = falsch: `say()` und die stumme Vorab-Ansage in `unlockAudio()` entfallen, weil `speechSynthesis` auf iOS die Tonausgabe exklusiv belegt und Musik-Apps anhält. Töne laufen weiter über `audioSession.type = "ambient"`.
- **Alternativen:** `autoSwap()` tauscht nicht mehr selbst, sondern öffnet `swapSheet(id, "busy" | "noequip")`: alle `altsFor()`-Kandidaten als Kacheln, freie zuerst, die erste freie als Empfehlung.
- **Streichen:** `removeStep()` setzt `step.struck`; `stepStatus()` = "struck" wird in `advance()`, `tr-prev`, Restzeit und Nachholen übersprungen. `restoreStep()` hebt es auf. Gespeichert wird wie bisher nur, was Sätze hat.

### Neu in 4.6: Dranbleiben
**Warum so:** Sofortige Belohnung sagt Durchhalten besser voraus als der langfristige Nutzen (Woolley & Fishbach, Chicago Booth 2016). In der Megastudie mit über 60 000 Fitnessstudio-Mitgliedern wirkte am stärksten eine kleine Belohnung fürs Wiederkommen nach einer verpassten Einheit (+27 % Besuche; Milkman u. a., Nature 2021). Einmal Auslassen bremst die Gewohnheitsbildung kaum, große Unregelmäßigkeit schon (Lally u. a. 2010). Wie angenehm sich Training anfühlt, sagt voraus, ob man wiederkommt (Rhodes & Kates 2015). „Temptation bundling“ (Hörbuch nur im Studio) erhöhte Besuche (Milkman u. a. 2014).
- **Ersatz** (`shortOpts`, `shortGo`): Kraft → Mini / Pilates 15 / Mobility 15; Pilates/Mobility → eigene 15-Minuten-Fassung oder die andere. Läuft über die Einheit (`slotId`), gilt also als erledigt; eine verpasste Einheit wandert dafür auf heute (`moved`). `sess.instead` markiert den Ersatz.
- **Wieder da** (`markSession`): vorherige Einheit ≥ 6 Tage her (außer Pausenwochen) oder seit ihr eine Einheit dieser Woche ausgelassen/verpasst → `sess.comeback`.
- **Gefühl danach** (`sess.feel` 1/0/−1), `feelLine()` ab 5 Antworten und ≥ 60 % „besser“.
- **Perlenkette** (`pearlString`): Einheiten des Kalendermonats, 12 je Reihe.
- **Botschaften** (`window.SC_BOTSCHAFTEN` aus `botschaften.js`): Meilensteine nur beim Überschreiten (`msgBefore` → `msgAfter`), höchstens eine pro Einheit, weitere warten in `S.msgQueue`; Wieder da höchstens alle 30 Tage; zwischendurch frühestens 6 Einheiten nach der letzten, jede nur einmal. Gelesen in `S.msgs`. Startseite: Willkommen (einmal), Geburtstag (jährlich).
- **Kalorien** (`kcalCalc`): 10 × kg + 6,25 × cm − 5 × Jahre − 161 (Frau) bzw. + 5 (Mann); × PAL 1,3/1,5/1,7/1,9/2,2, Sport + 0,3 (DGE); Ergebnis ± 10 % auf 50 gerundet. Nur `U.kcal`.

### Neu in 4.5
- **Einschränkungen:** `S.limitsAsked` (beantwortet), `S.limitsNone` („Keine“). Einrichtung Schritt 2 („Ziel“) verlangt eine Antwort; `limitAskCard()` fragt bestehende Profile einmal, nicht wenn schon eine Einschränkung eingetragen ist. Die Wirkung auf die Übungsauswahl ist unverändert (`limited()`).
- **Trainingsplan „Diese Woche ganz neu planen“** (`applyweek`): baut die offenen Einheiten der aktuellen Woche aus dem Plan neu, setzt `daysSig` und hebt eine Zusammenlegung auf. Erledigtes bleibt.
- **Ansagen:** `spokenText()` (idempotent) über `makeUtterance()`; einzige Stelle, an der `SpeechSynthesisUtterance` erzeugt wird.

### Neu in 4.4
- **Themen:** Mobility „Balance & Füße“ (`balance`: m_shift, m_rock, m_tandem, m_oneleg, m_clock, m_stork, m_calf, m_side) und Pilates „Beckenboden & Mitte“ (`beckenboden`: p_pfbreath, p_pfquick, p_pfbridge, p_toetap, p_clam, p_birddog, p_pfsit, m_child). Einseitige Positionen laufen links und rechts. Der Themenwechsel geht der Reihe nach, also nach „Abends runterfahren“ jetzt „Balance & Füße“, nach „Rücken & Haltung“ „Beckenboden & Mitte“.
- **Jahresrückblick** (`yearReview(y)`): Einheiten, Trainingstage, Minuten, Arbeitssätze (ohne Aufwärmsätze), bewegte Last (`volOf`, wie die Gesamtlast inkl. Aufwärmsätze), Einheiten je Monat, Lieblingsübung (meiste Arbeitssätze), größte Steigerung (erstes gegen bestes Gewicht derselben Übung im selben Studio, mind. 3 Einheiten, relativ; Assist: weniger Hilfe), beste Serie (Wochen mit ≥ 2 Einheiten, Pausenwochen unterbrechen nicht), Rekorde (`prs`). Startseite: `yearDue()` = Dezember dieses Jahr, 1.–15. Januar das Vorjahr; ab 4 Einheiten; `S.flags.yearJJJJ` nach Ansehen/„Später“.
- **Ton beim Pausenstart** (`restTone`): „low“-Ton beim Wechsel in die Satzpause, `S.restTone === false` schaltet ab, bei Signalton „aus“ still.

### Planänderungen gelten für alle Wochen (4.3.2)
- Jede Woche merkt sich, zu welchem Stand des Trainingsplans sie passt (`daysSig`: Tag-ID, Art, Wochentag). Weicht der Plan ab, gleicht `syncWeekDays` die aktuelle Woche und alle schon festgelegten zukünftigen Wochen an (`syncAllWeeks` beim Speichern, zusätzlich beim Anzeigen). Vergangene Wochen bleiben unverändert.
- Gelöschter Trainingstag: seine Einheit verschwindet. Neuer Trainingstag: bekommt eine Einheit. Geänderter Wochentag oder Art: wird übernommen.
- Unangetastet bleiben erledigte, ausgelassene und gerade laufende Einheiten, von Hand verschobene oder nachgeholte Einheiten (`moved`) sowie zusammengelegte Wochen (`merged`, dort kommen keine Tage hinzu).
- In der aktuellen Woche wird ein Tag, dessen neuer Wochentag schon vorbei ist, zu „offen“ (`late`) statt „verpasst“.
- Wochen aus älteren Versionen ohne Kennung: Beim ersten Abgleich wird nur der Stand gemerkt; Einheiten, deren Wochentag vom Plan abweicht, gelten als von Hand verschoben.
- Muskelgruppen und eigene Übungen eines Tags gelten ohnehin sofort, weil Wochen nur auf den Trainingstag verweisen.
- Tests: X1 (abgewählte Geräte tauchen nirgends auf, alle Geräte × 2/3/4 Tage × normal/kurz/mini × Zeitbudget), X2 (eigene Übungen genau in Reihenfolge und Satzzahl), X3 (Planänderungen in aktueller und zukünftigen Wochen samt Schutzfällen).

### Nachbesserungen 4.3.1
- **Zeitbudget:** Gekürzt wird erst auf 2 Sätze je Übung, dann fallen Übungen weg (bis 2 bleiben), erst danach geht es auf 1 Satz. Bei einem Budget bis 45 Min ist das Aufwärmen kürzer (4 Min Cardio, 3 Aktivierungen; Vorschau und Training rechnen gleich). Bei Satzpause ab 2:30 und gekürztem Plan schlägt die Karte eine kürzere Pause vor.
- **Zukünftige Wochen:** Ansehen speichert nichts (Entwurf je Wochenschlüssel, folgt Änderungen am Trainingsplan). Erst Hinzufügen, Verschieben, Entfernen oder Zusammenlegen legt die Woche fest (`materializeWeek`). Wird eine festgelegte Woche aktuell, entfallen Einheiten von inzwischen gelöschten Trainingstagen.
- **Studio-Auswahl** erscheint auf Startseite, Vorbereitung und Verlauf erst ab zwei Studios; angelegt wird unter Profil → Studio-Profile. Unter „Maße“ gibt es keine Studio-Auswahl (Maße gelten überall).
