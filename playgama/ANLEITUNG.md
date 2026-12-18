# Heli Missions 3D für Playgama

## Was hochladen?

- **`heli-missions-3d-playgama.zip`** ist das Paket für den Upload. Darin liegen direkt (ohne Unterordner):
  - `index.html` – das komplette Spiel (3D-Bibliothek und Schriften eingebettet)
  - `playgama-bridge-config.json` – Einstellungen für das Playgama SDK (Pflicht, liegt neben `index.html`)
  - `sounds/` – 12 Sounddateien (mp3), siehe unten
- Der Ordner `upload/` enthält dieselben Dateien noch einmal ungepackt.
- Im Ordner `store/` liegt alles für die Spielseite:
  - `icon_512.png` – Icon 512 × 512
  - `cover_1920x1080.png` und `cover_1280x720.png` – Cover im Querformat
  - `cover_square_1024.png` – Cover quadratisch
  - `cover_vertical_1080x1920.png` – Cover im Hochformat
  - `screenshots/` – 6 Screenshots in 1920 × 1080
  - `description_en.md` – Titel, Beschreibung, „How to play“, Kategorien, Tags und technische Angaben (auf Englisch, zum Hineinkopieren)
- Im Ordner `build/` liegt das Skript, das die Playgama-Fassung aus `Heli-Einsatz-3D.html` baut, und im Unterordner `build/sounds/` liegen die Sounddateien.
- `CREDITS.md` nennt die Quellen und Urheber der Sounds.

## Sounds (eingebaut)

Playgama verlangt Musik und Soundeffekte als **echte Audiodateien** (Regel 3.3.2). Die Playgama-Fassung bringt deshalb 12 mp3-Dateien mit (zusammen etwa 750 KB, im Zip im Ordner `sounds/`). Im Code erzeugte Töne spielt sie nicht mehr ab.

- Alle Dateien stammen von **OpenGameArt.org** und stehen unter **CC0** (Public Domain). Man darf sie frei benutzen, auch kommerziell und ohne Namensnennung.
- Quellen und Urheber stehen in **`CREDITS.md`**. Dort steht auch ein kurzer englischer Credit-Satz, den du in die Spielbeschreibung kopieren kannst (freiwillig, aber nett – vor allem Kenney freut sich darüber).
- Die Dateien wurden geschnitten, nahtlos geloopt und in der Lautstärke an die alten Töne angeglichen (gemessen, höchstens etwa 2 dB Unterschied).
- **Bitte einmal selbst anhören.** Ich kann die Sounds nicht hören, sondern habe sie nur nach Messwerten (Lautstärke, Tonhöhe, Übergänge der Schleifen) ausgesucht und eingestellt. Wenn dir ein Sound nicht gefällt, sag mir welcher – ich tausche ihn aus.

| Datei | Wofür im Spiel |
|---|---|
| `rotor.mp3` | Hubschrauber-Rotor, Schleife (wird je nach Drehzahl schneller oder langsamer abgespielt) |
| `turbine.mp3` | Turbine, Schleife |
| `wind.mp3` | Fahrtwind, Schleife (lauter, je schneller man fliegt) |
| `music.mp3` | Menümusik, Schleife |
| `click.mp3` | Menü-Knöpfe |
| `start.mp3` | Start einer Mission |
| `success.mp3` | Erfolgs-Melodie (Mission geschafft, Kauf) |
| `blip.mp3` | Piepton (Countdown, Warnungen, Tore), in verschiedenen Tonhöhen |
| `boom.mp3` | Explosion |
| `rocket.mp3` | Raketenstart |
| `hit.mp3` | Treffer oder Aufprall |
| `water.mp3` | Wasser aus dem Löscheimer |

Einen Sound selbst austauschen: neue mp3 mit genau demselben Namen in `playgama/build/sounds/` legen (für Schleifen den Eintrag in `loops.json` löschen) und das Paket neu bauen – entweder mich darum bitten oder selbst im Ordner `helicopter`:

```bash
python3 playgama/build/mkpg.py Heli-Einsatz-3D.html playgama/upload playgama/heli-missions-3d-playgama.zip
```

Die normale Fassung (GitHub Pages und `Heli-Einsatz-3D.html`) bleibt eine einzelne Datei und nutzt weiter die im Code erzeugten Töne.

## Das musst du noch selbst erledigen: im Playgama-Testwerkzeug prüfen

Nach dem Hochladen auf **„Test Game“** klicken. Das QA-Werkzeug von Playgama prüft die Regeln. Einmal kurz durchspielen: Startet das Spiel? Hört man Rotor und Musik? Kommt nach einer Mission Werbung? Funktioniert der Bonus?

## Was ist eingebaut?

Alles nach den Pflichtschritten aus der Playgama-Dokumentation (wiki.playgama.com, Stand Dezember 2026):

- **Start-Reihenfolge:** Das SDK ist das erste Skript im `<head>`. Erst nach `bridge.initialize()` wird etwas vom Spiel geladen oder angezeigt (Menü, 3D-Bibliothek, Spiel). Der Ladefortschritt wird mit `bridge.setGameLoadingProgress()` gemeldet.
- **`game_ready`** wird gesendet, sobald das Hauptmenü bereit und der Ladebildschirm weg ist.
- **`gameplay_started` / `gameplay_stopped`** beim Starten, Pausieren und Beenden einer Mission.
- **Speichern nur über `bridge.storage`:** Die Playgama-Fassung benutzt kein `localStorage` mehr. Beim Start werden alle Spielstände mit einem einzigen `storage.get` geladen. Änderungen werden gesammelt und höchstens alle 2 Sekunden in einem Aufruf gespeichert (sofort bei Missionsende, bei Werbung und wenn der Tab verlassen wird).
- **Pause und Ton:** Bei Werbung, wenn die Plattform pausiert oder wenn der Tab verlassen wird, wird das Spiel pausiert und der Ton gestoppt. Schaltet die Plattform den Ton aus (`isAudioEnabled`), bleibt das Spiel stumm. Im Spiel gibt es außerdem einen Stumm-Knopf (Lautsprecher oben im Menü und „Sound: On / Off“ im Pausemenü, Regel 3.3.3), der alle Töne ausschaltet und gespeichert wird.
- **Keine Esc-Taste:** Pause liegt auf **P**. Esc macht in der Playgama-Fassung nichts, weil der Browser die Taste für das Vollbild braucht.
- **Zwischenwerbung (Interstitial):** Nach jeder Mission, wenn man auf „Try again“ oder „Main menu“ klickt. Wie oft wirklich Werbung kommt, entscheidet das SDK selbst (so verlangt es Playgama). Das Spiel geht erst nach der Werbung weiter. Klappt die Werbung nicht, geht es sofort weiter.
- **Belohnungswerbung (Rewarded):** Auf dem Ergebnisbildschirm erscheint „Watch an ad: +€… bonus“, wenn man Geld verdient hat (höchstens 5.000 €). Den Bonus gibt es nur, wenn die Werbung bis zum Ende angesehen wurde. Unterstützt die Plattform keine Belohnungswerbung, wird der Knopf nicht angezeigt.
- **Keine Emoji als Icons** (Regel 4.3.2). Anzeigen und Meldungen überdecken auch in kleinen und quadratischen Fenstern keine anderen Elemente (Regel 1.6.4 und 1.6.8): Kompass und Zeitanzeige passen sich der freien Lücke an, Meldungen weichen unter die Auftragsbox aus.
- **Steuerung nach Gerätetyp** (Regel 1.5.4): Das Spiel liest `device.type` aus dem SDK. Desktop zeigt nie Touch-Knöpfe, Handy und Tablet starten mit Touch-Steuerung. Auf dem Handy nennen alle Tipps und Hilfen Knöpfe und Sticks, keine Tasten oder Maus (Regel 1.4.7).
- **Langes Drücken** öffnet kein Kontextmenü und markiert keinen Text (Regel 1.4.5).
- **Sprache:** `platform.language` wird einmal gelesen; das Spiel gibt es nur auf Englisch, das ist Standard und Rückfall (Regel 3.4).
- **Echte Sounddateien** statt erzeugter Töne (Regel 3.3.1 und 3.3.2), siehe oben.
- **Touch-Steuerung für Handy und Tablet:** zwei Sticks (links fliegen, rechts steigen/sinken und drehen), Knöpfe je nach Einsatz (Fire/Drop, Hook, Hover, Cam, Light, IR) und ein Pause-Knopf. Die Sticks lassen sich tauschen (Options → Fly stick oder Pausemenü). Auf kleinen Bildschirmen werden Menüs und Anzeigen verkleinert, damit alles hineinpasst. Im Hochformat erscheint ein Hinweis zum Drehen.
- **Keine externen Dateien** außer dem SDK: 3D-Bibliothek und Schriften sind eingebettet, die Sounds liegen im Paket.

## Getestet

- Mit dem **echten Playgama SDK** (v2.5.3, außerhalb von Playgama im Testmodus): Das Spiel startet, das SDK zeigt seinen Ladebildschirm, danach kommt das Menü.
- Mit einem nachgebauten SDK:
  - Start-Reihenfolge: Vor `initialize` gibt es kein Canvas und nichts ist sichtbar.
  - Ladefortschritt, `game_ready`, Spielstart und Spielende.
  - Zwischenwerbung nach Missionen.
  - Belohnung: Geld gibt es nur nach `rewarded`.
  - Pause und Ton bei Plattform-Pause und wenn die Plattform den Ton ausschaltet.
  - Esc hat keine Wirkung, P pausiert.
  - Ein Spielstand aus der „Cloud“ wird geladen (z. B. 12.345 €).
  - Das Spiel greift kein einziges Mal auf `localStorage` zu.
- Mit den echten Sounddateien: Alle 12 Sounds werden geladen, Rotor, Turbine, Wind und Musik laufen als Schleife, die erzeugten Töne sind stumm. Das Spiel lädt nur `index.html`, das SDK und die Dateien aus `sounds/`.
- Lautstärke: Jeder Sound wurde mit dem alten, erzeugten Ton verglichen (im Browser berechnet) und angeglichen.
- Fenstergrößen 1280 × 760, 1024 × 600, 760 × 760 (quadratisch) und 900 × 1100: kein Scrollen, nichts abgeschnitten.
- Touch (nachgestellte Berührungen mit mehreren Fingern, Handy 844 × 390 und 667 × 375, iPad 1180 × 820):
  - Steigen mit dem rechten Stick, Loslassen hält die Höhe, Fliegen und Drehen gleichzeitig mit zwei Fingern.
  - Knöpfe: Kamera, Pause, Dauerfeuer mit Raketen, passende Knöpfe je Einsatz (z. B. „Drop“ beim Löschen, „Hook“ beim Container).
  - Listen (Missionen, Hangar) lassen sich mit dem Finger scrollen.
  - Hochformat: Hinweis zum Drehen, das Spiel pausiert.
  - Sticks tauschen: Danach fliegt der rechte Stick und der linke steigt/sinkt; die Einstellung bleibt nach dem Neuladen erhalten.
  - Playgama-Fassung auf dem Handy: SDK, Sounds, Touch und Werbung nach der Mission laufen zusammen ohne Fehler.
- Checkliste (Stand 17.12.2026, mit nachgebautem SDK): Desktop mit Touchscreen zeigt keine Touch-Knöpfe; Handy startet mit Touch; auf keinem Bildschirm (Titel, Menü, Missionen, Hangar, Optionen, Flug, Pause, Ergebnis) stehen Tasten- oder Maushinweise; Stumm-Knopf schaltet alles stumm und wird gespeichert; Kontextmenü gesperrt.
- Überlappungen im Flug automatisch gemessen: Handy 568 × 320, 640 × 360, 667 × 375, 844 × 390, quadratisch 500 × 500 und 768 × 768, Tablet 1024 × 768, Desktop 600 × 600, 800 × 800, 1024 × 768 und 1280 × 720, jeweils in sechs Einsätzen – keine Überdeckungen.
- Playgama-QA-Tool (18.12.2026): Einzige Pflicht-Beanstandung war bei 640 × 640 mit Hilfe „Beginner“ die Tastenhilfe über der Schwebe-Anzeige. Behoben: Fehlt der Platz, rückt die Schwebe-Anzeige rechts über die Tastenhilfe (sonst wird die Tastenhilfe ausgeblendet), und der Hinweis weicht über alle unteren Anzeigen und die Touch-Sticks aus. Nachgemessen mit „Beginner“ und „Standard“ auf Desktop (600 × 600 bis 1920 × 1080, 844 × 390, 960 × 540) und Handy (500 × 500 bis 1180 × 820) – keine Überdeckungen.

## Beim Hochladen angeben

- **Title:** Heli Missions 3D (genau so heißt das Spiel auch im Spiel)
- **Game Engine:** Three.js (oder „HTML5 / JavaScript“, falls Three.js nicht in der Liste steht)
- **Description / How to play:** aus `store/description_en.md`
- **Supported Devices:** Desktop, Mobile und Tablet (Touch-Steuerung ist eingebaut)
- **Orientation:** Landscape (Querformat). Im Hochformat zeigt das Spiel einen Hinweis zum Drehen und pausiert.
- **Game Features:** nichts ankreuzen, was das Spiel nicht hat (keine Bestenlisten, keine In-App-Käufe, kein Mehrspieler)
- **Game Languages:** Englisch
- **Media:** Icon, Cover und Screenshots aus `store/`

## Was Playgama trotzdem ablehnen könnte

- **Komplett mit KI gebaut:** Laut Playgama können Spiele abgelehnt werden, die zu 100 % mit KI erstellt wurden und deren Grafik kein Mensch überarbeitet hat (Regel 4.3.1). Die Grafik besteht zwar aus programmierten 3D-Formen und nicht aus KI-Bildern. Eigene Ideen und Änderungen von dir an Farben, Karte oder Menü helfen trotzdem.
- **Anleitung für Neulinge** (Regel 3.1.3): Die Flugschule erklärt die Steuerung Schritt für Schritt, aber man muss sie nicht als Erstes spielen.
