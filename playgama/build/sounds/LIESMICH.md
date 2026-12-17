# Sounds für die Playgama-Fassung

Hier liegen die 12 Sounddateien der Playgama-Fassung (alle CC0 von OpenGameArt.org, Quellen in `playgama/CREDITS.md`):

rotor.mp3, turbine.mp3, wind.mp3, music.mp3, click.mp3, start.mp3, success.mp3, blip.mp3, boom.mp3, rocket.mp3, hit.mp3, water.mp3

`loops.json` enthält für die Schleifen (Rotor, Turbine, Wind, Musik) die Start- und Endzeit in Sekunden, damit sie ohne Knacken durchlaufen.
Wer eine Schleife durch eine eigene Datei ersetzt, löscht ihren Eintrag in `loops.json` (dann wird die ganze Datei geloopt).

Danach das Paket neu bauen:

```bash
python3 playgama/build/mkpg.py Heli-Einsatz-3D.html playgama/upload playgama/heli-missions-3d-playgama.zip
```
