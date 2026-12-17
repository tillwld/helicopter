# Heli Missions 3D für Playgama

## Was hochladen?

- **`heli-missions-3d-playgama.zip`** ist das Paket für den Upload. Darin liegen direkt (ohne Unterordner):
  - `index.html` – das komplette Spiel (3D-Bibliothek und Schriften eingebettet)
  - `playgama-bridge-config.json` – Einstellungen für das Playgama SDK (Pflicht, liegt neben `index.html`)
- Der Ordner `upload/` enthält dieselben Dateien noch einmal ungepackt.
- Im Ordner `store/` liegt alles für die Spielseite:
  - `icon_512.png` – Icon 512 × 512
  - `cover_1920x1080.png` und `cover_1280x720.png` – Cover im Querformat
  - `cover_square_1024.png` – Cover quadratisch
  - `cover_vertical_1080x1920.png` – Cover im Hochformat
  - `screenshots/` – 6 Screenshots in 1920 × 1080
  - `description_en.md` – Titel, Beschreibung, „How to play“, Kategorien, Tags und technische Angaben (auf Englisch, zum Hineinkopieren)
- Im Ordner `build/` liegt das Skript, das die Playgama-Fassung aus `Heli-Einsatz-3D.html` baut (siehe unten bei den Sounds).

## Wichtig: Diese Punkte musst du noch selbst erledigen

### 1. Echte Sounddateien (Pflicht bei Playgama)

Playgama verlangt Musik und Soundeffekte als **echte Audiodateien (mp3 oder ogg)**. Im Code erzeugte Töne – so wie das Spiel sie jetzt macht – werden abgelehnt (Regel 3.3.2). Das Spiel ist schon vorbereitet: Liegen mp3-Dateien mit den folgenden Namen in `playgama/build/sounds/`, werden sie benutzt. Fehlt eine Datei, bleibt für diesen Ton der alte, erzeugte Klang.

| Datei | Was sie sein soll |
|---|---|
| `rotor.mp3` | Hubschrauber-Rotor, nahtlose Schleife (wird je nach Drehzahl schneller oder langsamer abgespielt) |
| `turbine.mp3` | Turbinen-Pfeifen, nahtlose Schleife |
| `wind.mp3` | Fahrtwind, nahtlose Schleife |
| `music.mp3` | Hintergrundmusik, nahtlose Schleife |
| `click.mp3` | Klick für Menü-Knöpfe |
| `start.mp3` | kurzer Ton beim Start einer Mission |
| `success.mp3` | kurze Erfolgs-Melodie (Mission geschafft, Kauf) |
| `blip.mp3` | kurzer Piepton (Countdown, Warnungen, Tore) – wird in verschiedenen Tonhöhen abgespielt |
| `boom.mp3` | Explosion |
| `rocket.mp3` | Raketenstart |
| `hit.mp3` | Treffer oder Aufprall |
| `water.mp3` | Wasser fällt aus dem Löscheimer |

Kostenlose Quellen, die man in Spielen benutzen darf (Lizenz bei jeder Datei prüfen): **Kenney.nl** (Audio-Pakete, CC0), **Pixabay** (Soundeffekte und Musik), **Freesound.org** (Filter „Creative Commons 0“), **OpenGameArt.org** (Filter CC0).

Danach die Dateien in `playgama/build/sounds/` legen und das Paket neu bauen – entweder mich darum bitten oder selbst im Ordner `helicopter`:

```bash
python3 playgama/build/mkpg.py Heli-Einsatz-3D.html playgama/upload playgama/heli-missions-3d-playgama.zip
```

Die Sounds landen dann im Zip im Unterordner `sounds/`.

### 2. Im Playgama-Testwerkzeug prüfen

Nach dem Hochladen auf **„Test Game“** klicken. Das QA-Werkzeug von Playgama prüft die Regeln. Einmal kurz durchspielen: Startet das Spiel? Kommt nach einer Mission Werbung? Funktioniert der Bonus?

## Was ist eingebaut?

Alles nach den Pflichtschritten aus der Playgama-Dokumentation (wiki.playgama.com, Stand Dezember 2026):

- **Start-Reihenfolge:** Das SDK ist das erste Skript im `<head>`. Erst nach `bridge.initialize()` wird etwas vom Spiel geladen oder angezeigt (Menü, 3D-Bibliothek, Spiel). Der Ladefortschritt wird mit `bridge.setGameLoadingProgress()` gemeldet.
- **`game_ready`** wird gesendet, sobald das Hauptmenü bereit und der Ladebildschirm weg ist.
- **`gameplay_started` / `gameplay_stopped`** beim Starten, Pausieren und Beenden einer Mission.
- **Speichern nur über `bridge.storage`:** Die Playgama-Fassung benutzt kein `localStorage` mehr. Beim Start werden alle Spielstände mit einem einzigen `storage.get` geladen. Änderungen werden gesammelt und höchstens alle 2 Sekunden in einem Aufruf gespeichert (sofort bei Missionsende, bei Werbung und wenn der Tab verlassen wird).
- **Pause und Ton:** Bei Werbung, wenn die Plattform pausiert oder wenn der Tab verlassen wird, wird das Spiel pausiert und der Ton gestoppt. Schaltet die Plattform den Ton aus (`isAudioEnabled`), bleibt das Spiel stumm. Im Spiel gibt es außerdem einen eigenen Ton-Schalter (Taste M und Optionen).
- **Keine Esc-Taste:** Pause liegt auf **P**. Esc macht in der Playgama-Fassung nichts, weil der Browser die Taste für das Vollbild braucht.
- **Zwischenwerbung (Interstitial):** Nach jeder Mission, wenn man auf „Try again“ oder „Main menu“ klickt. Wie oft wirklich Werbung kommt, entscheidet das SDK selbst (so verlangt es Playgama). Das Spiel geht erst nach der Werbung weiter. Klappt die Werbung nicht, geht es sofort weiter.
- **Belohnungswerbung (Rewarded):** Auf dem Ergebnisbildschirm erscheint „Watch an ad: +€… bonus“, wenn man Geld verdient hat (höchstens 5.000 €). Den Bonus gibt es nur, wenn die Werbung bis zum Ende angesehen wurde. Unterstützt die Plattform keine Belohnungswerbung, wird der Knopf nicht angezeigt.
- **Keine Emoji als Icons** (Regel 4.3.2). Meldungen überdecken auch in kleinen und quadratischen Fenstern keine anderen Elemente.
- **Keine externen Dateien** außer dem SDK: 3D-Bibliothek und Schriften sind eingebettet.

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
- Mit Test-Sounddateien: Alle 12 Sounds werden geladen, Rotor und Musik laufen als Schleife, die erzeugten Töne verstummen.
- Fenstergrößen 1280 × 760, 1024 × 600, 760 × 760 (quadratisch) und 900 × 1100: kein Scrollen, nichts abgeschnitten.

## Beim Hochladen angeben

- **Title:** Heli Missions 3D (genau so heißt das Spiel auch im Spiel)
- **Game Engine:** Three.js (oder „HTML5 / JavaScript“, falls Three.js nicht in der Liste steht)
- **Description / How to play:** aus `store/description_en.md`
- **Supported Devices:** nur Desktop (es gibt noch keine Touch-Steuerung)
- **Game Features:** nichts ankreuzen, was das Spiel nicht hat (keine Bestenlisten, keine In-App-Käufe, kein Mehrspieler)
- **Game Languages:** Englisch
- **Media:** Icon, Cover und Screenshots aus `store/`

## Was Playgama trotzdem ablehnen könnte

- **Sounds**, solange keine echten Audiodateien drin sind (siehe oben).
- **Komplett mit KI gebaut:** Laut Playgama können Spiele abgelehnt werden, die zu 100 % mit KI erstellt wurden und deren Grafik kein Mensch überarbeitet hat (Regel 4.3.1). Die Grafik besteht zwar aus programmierten 3D-Formen und nicht aus KI-Bildern. Eigene Ideen und Änderungen von dir an Farben, Karte oder Menü helfen trotzdem.
- **Anleitung für Neulinge** (Regel 3.1.3): Die Flugschule erklärt die Steuerung Schritt für Schritt, aber man muss sie nicht als Erstes spielen.
