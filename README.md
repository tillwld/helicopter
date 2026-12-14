# Heli-Einsatz 3D

Ein 3D-Arcade-Hubschrauberspiel im Browser im Klötzchen-Look (Steine mit Noppen) und mit realistischer Flugphysik. Du fliegst Einsätze über einer offenen Insel mit Stadt, Hafen, Gebirge, See, Militärbasis und Baustelle.

## Spielen

`index.html` im Browser öffnen. Die 3D-Bibliothek (Three.js r149) wird von jsDelivr geladen, eine Internetverbindung ist also nötig.

## Einsätze

- **Polizei – Verfolgungsjagd:** Fluchtwagen 60 Sekunden lang im Blick behalten (Dämmerung, Suchscheinwerfer).
- **Transport – Baustellenlieferung:** 1,5-t-Container an der 18-m-Leine zur Baustelle fliegen und sanft absetzen.
- **Rettung – Bergrettung:** Auf einem Felsvorsprung landen, Patienten aufnehmen, auf dem Klinikdach landen.
- **Militär – Feindliche Stellungen:** Zwei Flakgeschütze und drei Lastwagen mit Raketen zerstören.
- **Feuerwehr – Waldbrand:** Löschbehälter im See füllen und drei Brandherde löschen.
- **Freiflug:** Ohne Auftrag die Insel erkunden.

## Steuerung

Alle Tasten lassen sich im Menü unter **Tasten ändern** (auch im Pausemenü) frei belegen, zwei Tasten pro Aktion. Die Belegung wird im Browser gespeichert. Standard:

| Taste | Funktion |
|---|---|
| Shift | Kollektiv erhöhen (steigen) |
| Strg / Leertaste | Kollektiv senken (sinken) |
| W / S | Nase senken / heben |
| A / D | Rollen links / rechts |
| J / K | Gieren links / rechts (Heckrotor) |
| X | Kollektiv auf Schwebeflug |
| G | Last ein- / ausklinken |
| F | Raketen feuern / Wasser abwerfen |
| L | Suchscheinwerfer |
| C | Kamera wechseln (Maus ziehen zum Umschauen, Mausrad zoomt) |
| H | Stabilisierung an / aus |
| M | Ton an / aus |
| P / Esc | Pause |

Hinweis: Strg + W schließt im Browser den Tab und lässt sich nicht abfangen. Wer Strg zum Sinken nutzt, lässt beim Vorwärtsfliegen besser kurz los oder nimmt die Leertaste.

Gamepad: linker Stick = Steuerknüppel, rechter Stick = Heckrotor und Kollektiv, A = Last, RT = Feuer, X = Schwebeflug.

## Physik

- Schub entlang der Rotorachse, Bewegung durch Neigen
- Bodeneffekt, Auftriebsgewinn im Vorwärtsflug, Wirbelringstadium beim steilen Sinken
- Wind mit Böen, Windfahnen-Effekt am Heck
- Gefederte Kufen, harte Landungen kosten Zustand, Umkippen und Rotorschläge möglich
- Pendelnde Außenlast mit Seilkraft auf den Rumpf
- Ohne Stabilisierung muss das Rotordrehmoment selbst ausgeglichen werden
