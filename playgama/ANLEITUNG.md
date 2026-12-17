# Heli Missions 3D für Playgama

## Was hochladen?

- **`heli-missions-3d-playgama.zip`** ist das fertige Paket für den Upload. Darin liegen direkt (ohne Unterordner):
  - `index.html` – das komplette Spiel in einer Datei (3D-Bibliothek und Schriften eingebettet)
  - `playgama-bridge-config.json` – Einstellungen für das Playgama SDK
- Der Ordner `upload/` enthält dieselben zwei Dateien noch einmal ungepackt.
- Im Ordner `store/` liegt alles für die Spielseite:
  - `icon_512.png` – Icon 512 × 512
  - `cover_1920x1080.png` und `cover_1280x720.png` – Cover im Querformat
  - `cover_square_1024.png` – Cover quadratisch
  - `cover_vertical_1080x1920.png` – Cover im Hochformat
  - `screenshots/` – 6 Screenshots in 1920 × 1080
  - `description_en.md` – Titel, Kurz- und Langbeschreibung, Steuerung, Kategorien, Tags und technische Angaben (auf Englisch, zum Hineinkopieren)

## Was ist eingebaut?

- **Playgama Bridge SDK** (`https://bridge.playgama.com/v2/stable/playgama-bridge.js`), das Spiel startet erst nach `bridge.initialize()`.
- **`game_ready`** wird gemeldet, sobald das Hauptmenü bereit ist.
- **`gameplay_started` / `gameplay_stopped`** beim Starten und Beenden einer Mission, bei Pause und Ergebnis.
- **Pause und Ton:** Bei Werbung und wenn die Plattform pausiert, wird das Spiel pausiert und der Ton stummgeschaltet. Schaltet die Plattform den Ton aus, bleibt das Spiel stumm.
- **Zwischenwerbung (Interstitial):** Wenn man nach einem Ergebnis auf „Try again“ oder „Main menu“ klickt – nicht nach der allerersten Mission, frühestens 60 Sekunden nach dem Start und höchstens alle 90 Sekunden. Das Spiel geht erst nach der Werbung weiter.
- **Belohnungswerbung (Rewarded):** Auf dem Ergebnisbildschirm erscheint „📺 Watch an ad: +€… bonus“, wenn man Geld verdient hat. Nach dem Ansehen gibt es den Betrag noch einmal (höchstens 5.000 €).
- **Speicherstände:** Fortschritt, Geld, Hubschrauber, Tastenbelegung und Rekorde werden zusätzlich über `bridge.storage` gespeichert und beim Start von dort geladen.
- **Ohne SDK:** Lädt das SDK nicht (z. B. beim Testen ohne Internet), startet das Spiel nach höchstens 10 Sekunden trotzdem ganz normal.

## Getestet

- Mit einem nachgebauten SDK im Browser: Start, `game_ready`, Spielstart/-ende, Pause und Ton bei Werbung und Plattform-Pause, Zwischenwerbung mit Weiterleitung, Belohnung, Laden und Speichern der Spielstände, Start ohne SDK.
- Die echte Playgama-Seite und das echte SDK waren aus meiner Umgebung nicht erreichbar. Bitte nach dem Hochladen im **Playgama-Entwicklerbereich mit dem Testlink (Sandbox)** einmal durchspielen: Startet das Spiel? Kommt die Werbung? Funktioniert die Belohnung?

## Beim Hochladen angeben

- **Sprache:** Englisch
- **Geräte:** nur Desktop (Tastatur oder Gamepad nötig, es gibt noch keine Touch-Steuerung)
- **Ausrichtung:** Querformat
- **Kategorie:** Simulation / Action / Arcade

Die genauen Bildgrößen und Pflichtfelder von Playgama konnte ich nicht nachlesen (Seite gesperrt). Die Bilder haben übliche Größen. Falls Playgama andere Maße verlangt, kann ich sie schnell neu erzeugen.
