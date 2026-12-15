# Heli-Einsatz 3D

Ein 3D-Hubschrauberspiel im Browser im schlichten Low-Poly-Stil – mit einer Flugphysik, die sich an echten Hubschraubern orientiert. Du fliegst elf Einsätze und einen Freiflug auf der Insel Falkenau, sammelst Sterne und Medaillen, steigst im Rang auf und schaltest neue Hubschrauber und Lackierungen frei.

## Spielen

- **Online spielen:** https://tillwld.github.io/helicopter/ – den Link kannst du einfach weiterschicken. Läuft auch auf dem iPad (mit Tastatur).
- **`Heli-Einsatz-3D.html`** herunterladen und per Doppelklick im Browser öffnen. Alles steckt in dieser einen Datei (3D-Bibliothek und Schriften eingebettet), sie läuft auch ohne Internet und lässt sich einfach weitergeben.
- `index.html` ist die Entwicklerfassung: Sie lädt Three.js r149 und die Schriften aus dem Internet.
- Auf iPad und iPhone startet die Datei nicht aus der Dateien-App – dort den Online-Link nehmen.

## Look

- Low-Poly-Look wie ein kleines Diorama: Gelände, Bäume und Wolken aus sichtbaren Dreiecksflächen, jede Fläche in einer eigenen, leicht variierten Farbe
- Sanfte Pastellfarben und weiches Licht statt Comic-Umrissen; Fels, Schnee, Felder und der Rote Canyon klar voneinander abgesetzt
- Wasser aus kleinen, schaukelnden Dreiecken mit sanftem Tiefenverlauf und einer schmalen Schaumkante, glatter Himmelsverlauf
- Ruhige Oberfläche mit runder Schrift (Fredoka) und weichen, halbtransparenten Panels
- Tag, Dämmerung und Nacht (mit beleuchteten Fenstern, Pistenlichtern, Scheinwerfern der Autos und Suchscheinwerfer)
- Wolken ziehen langsam über die Insel und werfen weiche Schatten auf Gelände, Häuser und Wasser
- Bäume und Palmen wiegen sich leicht im Wind
- Miniatur-Effekt (Tilt-Shift) auf der Inselkarte: oben und unten leicht unscharf, wie ein Modell
- Wärmebildkamera als eigener Bildfilter
- Grafikoptionen: Umrisse (standardmäßig aus) und Schatten an/aus, Auflösung in drei Stufen

## Hauptmenü

- **Titelbild:** Die Kamera fliegt einem Hubschrauber im Rundflug über die Insel hinterher, dazu läuft Chiptune-Musik.
- **Hubschrauber anklicken:** Er zeigt ein Kunststück – Pirouette, Fassrolle, Looping oder Wackeln.
- **Inselfunk:** Unten rechts laufen Live-Meldungen aus dem Inselleben (Starts am Flugplatz, Fähre, Tore im Stadion, Ballone …). Mit „Live ansehen“ fliegt die Kamera zum Geschehen.
- **Einsätze:** Wahlweise als Liste oder als **Inselkarte**: Die ganze Insel von oben mit Pins für alle Einsatzorte. Ziehen dreht die Karte, das Mausrad zoomt, ein Klick auf einen Pin wählt den Einsatz, ein Doppelklick startet ihn (Taste M schaltet um). In der Liste fliegt die 3D-Kamera zum Einsatzort, Tageszeit und Licht wechseln passend zum Einsatz.
- **Hangar:** Hubschrauber auf dem Drehteller (mit der Maus drehbar, Mausrad zoomt), drei Typen und acht Lackierungen. Mit „Triebwerk starten“ läuft der Rotor hoch und der Hubschrauber hebt kurz ab.
- **Optionen:** Steuerhilfe, Musik, Soundeffekte, Grafik und Tastenbelegung.
- Oben: Rang, Sterne, Medaillen und ein Schalter für die Tageszeit im Menü (Tag, Abend, Nacht). Die Kamera folgt leicht der Maus. Mit Pfeiltasten, Enter und Esc lässt sich das Menü auch per Tastatur bedienen.

## Die Insel Falkenau

- Falkenhorn: Berg mit Schneegipfel und steiler Nordwand
- Falkensee mit Wasserfall, darüber die Falkenhütte im Bergwald
- Roter Canyon mit gestreiften Tafelbergen, dort liegt das Militärlager
- Fjord mit roter Hängebrücke
- Hafenstadt mit Hochhäusern, Klinik- und Polizeidach, Containerhafen mit Kränen, Frachter und Riesenrad
- Stadion, Ölbohrinsel vor der Küste, Leuchtturm, Windpark
- Flugplatz mit Piste, Hangars und fünf Landeplätzen
- Dorf mit Windmühle, Kirche und bunten Feldern
- Riesiger Schriftzug „FALKENAU“ am Hang, Palmeninseln vor der Küste
- Straßennetz mit Verkehr, Stromleitungen und Baustelle

## Leben auf der Insel

- **Straßenverkehr:** Autos, Stadtbusse und Lieferwagen, die hintereinander herfahren und bremsen; nachts mit Scheinwerfern und Rücklichtern
- **Flugplatz:** Das Inselflugzeug D-EFAL rollt zur Piste, startet, fliegt eine Platzrunde und landet wieder. Steht ein Hubschrauber auf der Piste, wartet es oder startet durch. Ein zweimotoriges Rundflugzeug umkreist die Insel.
- **Wasser:** Fähre „Möwe“ zwischen Hafen und Möweninsel, Ausflugsboot im Fjord unter der Hängebrücke, Segel- und Motorboote mit Bugwelle
- **Luft:** Drei Heißluftballone mit flackerndem Brenner, Möwenschwärme
- **Land:** Schafe und Kühe auf eingezäunten Weiden, Passanten in der Stadt, ein Fußballspiel im Stadion (mit Toren und Spielstand) und ein Hafenkran, der Container verlädt

## Einsätze

| Bereich | Einsatz | Worum es geht |
|---|---|---|
| Ausbildung | Flugschule | Schweben, durch 6 Ringe fliegen, punktgenau landen |
| Ausbildung | Triebwerksausfall | Autorotation: ohne Motor auf dem Flugplatz landen |
| Polizei | Verfolgungsjagd | Fluchtwagen in der Dämmerung 75 s im Blick behalten |
| Polizei | Vermisst im Wald | Nachts mit der Wärmebildkamera suchen – Rehe sind auch warm |
| Rettung | Bergrettung | Kletterer mit der Rettungswinde aus der Nordwand holen (Böen!) |
| Rettung | Seenotrettung | Segler bei starkem Wind aus dem Meer winschen |
| Rettung | Unfall an der Landstraße | Neben einer Stromleitung landen, Patient in die Klinik |
| Transport | Baustellenlieferung | Container zur Baustelle, Klimagerät punktgenau aufs Hochhaus |
| Transport | Hüttenversorgung | 650-kg-Netz in dünner Bergluft zur Hütte bringen |
| Feuerwehr | Waldbrand am Falkensee | Löschbehälter im See füllen, Brände löschen, bevor sie sich ausbreiten |
| Militär | Gefecht am Roten Canyon | Flak und Lastwagen auf dem Tafelberg ausschalten, Spähtrupp absetzen |
| Freiflug | Freier Flug | 12 goldene Medaillen an den Wahrzeichen sammeln (z. B. unter der Brücke durch) |

Jeder Einsatz gibt bis zu drei Sterne (geschafft plus zwei Zusatzziele). Fortschritt, Medaillen und Auswahl werden im Browser gespeichert.

## Freischalten

| Rang | ab Sternen |
|---|---|
| Flugschüler | 0 |
| Pilot | 4 |
| Einsatzpilot | 10 |
| Staffelführer | 17 |
| Fliegerass | 24 |
| Legende | 30 |

- **Libelle:** leicht und wendig, aber wenig Leistungsreserve
- **Falke:** der Allrounder
- **Büffel:** schwer, träge und sehr stark – ab 12 Sternen
- Lackierungen: Klassik, Feuerrot, Ozean, Limette, Bonbon, Mitternacht, Tiger (ab 15 Sternen), Gold (ab 8 Medaillen)

Die Lackierung fliegt in der Flugschule und im Freiflug mit. Polizei, Rettung, Feuerwehr, Transport und Militär fliegen in den Farben ihrer Staffel.

## Steuerhilfe

Im Menü (oder mit H im Flug) wählbar:

- **Einsteiger:** Der Hubschrauber hält Lage, Position und Höhe von selbst. Shift/Strg steuern die Steig- und Sinkrate, nach einem Triebwerksausfall fängt er automatisch ab.
- **Standard:** Der Steuerknüppel gibt die Lage vor, Kurs und Drehmoment werden ausgeglichen. Kollektiv und Geschwindigkeit regelst du selbst.
- **Realistisch:** Direkte Steuerung ohne Hilfe. Mit T trimmst du die aktuelle Knüppel- und Pedalstellung.

## Steuerung

Alle Tasten lassen sich im Menü unter **Optionen → Tasten ändern** (auch im Pausemenü) frei belegen, zwei Tasten pro Aktion. Die Belegung wird im Browser gespeichert. Standard:

| Taste | Funktion |
|---|---|
| Shift | Kollektiv erhöhen (steigen) |
| Strg / Leertaste | Kollektiv senken (sinken) |
| W / S | Nase senken / heben |
| A / D | Rollen links / rechts |
| J / K | Gieren links / rechts (Pedale) |
| X | Kollektiv auf Schwebeflug |
| G | Last ein- / ausklinken, Winde |
| F | Raketen feuern / Wasser abwerfen |
| V | Wärmebildkamera |
| L | Suchscheinwerfer |
| T | Trimmen (Realistisch) |
| N | Triebwerk aus / an (Freiflug) |
| C | Kamera: Verfolger, Cockpit, Blick nach unten (Maus ziehen zum Umschauen, Mausrad zoomt) |
| H | Steuerhilfe wechseln |
| M | Ton an / aus |
| P / Esc | Pause |

Hinweis: Strg + W schließt im Browser den Tab und lässt sich nicht abfangen. Wer Strg zum Sinken nutzt, lässt beim Vorwärtsfliegen besser kurz los oder nimmt die Leertaste.

Gamepad: linker Stick = Steuerknüppel, rechter Stick = Pedale und Kollektiv, A = Last/Winde, X = Schwebeflug, Y = Kamera, RT = Feuer, Start = Pause.

## Physik

- Hauptrotor nach Blattelement- und Strahltheorie mit dynamischem Abwind, Rotordrehzahl mit Trägheit, Triebwerk mit Drehzahlregler und Leistungsgrenze (sinkt mit der Höhe)
- Blattschlagen: Rotorscheibe kippt mit Steuereingabe und Fahrt, Querflug-Effekt beim Übergang in den Vorwärtsflug
- Bodeneffekt, Auftriebsgewinn im Vorwärtsflug, Wirbelringstadium beim steilen Sinken mit Leistung, Strömungsabriss am rücklaufenden Blatt bei hoher Fahrt
- Drehmoment des Hauptrotors, Heckrotor mit eigener Leistungsaufnahme, Höhen- und Seitenleitwerk, Rumpfwiderstand, Kreiseleffekte
- Autorotation: ohne Triebwerk treibt der Fahrtwind den Rotor, Abfangen baut Drehzahl auf, Kollektiv ziehen verbraucht sie
- Wind und Böen (in den Bergen stärker), dünnere Luft in der Höhe
- Gefederte Kufen mit Haftreibung, harte Landungen kosten Zustand, Umkippen und Rotorschläge möglich
- Pendelnde Außenlast und Rettungswinde mit Seilkraft auf den Rumpf
- Die drei Hubschraubertypen unterscheiden sich in Masse, Trägheit, Leistung, Rotor und Widerstand
- Hindernisse: Gebäude, Bäume, Masten, Stromleitungen, Brückenseile, Windräder, Wasser
