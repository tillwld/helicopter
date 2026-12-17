# Heli Missions 3D

(früher „Heli-Einsatz 3D“)

**Spielsprache: Englisch.** Alle Texte im Spiel (Menüs, Einsätze, Meldungen, Hilfe) sind auf Englisch, damit das Spiel auch international gespielt werden kann. Die Namen in dieser Beschreibung sind deshalb die englischen Namen aus dem Spiel.

Ein 3D-Hubschrauberspiel im Browser im schlichten Low-Poly-Stil – mit einer Flugphysik, die sich an echten Hubschraubern orientiert. Du fliegst 16 Einsätze, Rennen gegen die Uhr und deinen eigenen Geist, endlose Bereitschaftsschichten mit zufälligen Notrufen und einen Freiflug auf der Insel Falkenau. Dabei verdienst du Geld, sammelst Sterne und Medaillen, steigst im Rang auf, kaufst neue Hubschrauber nach echten Vorbildern und rüstest sie in der Werkstatt auf.

## Spielen

- **Online spielen:** https://tillwld.github.io/helicopter/ – den Link kannst du einfach weiterschicken. Läuft auch auf Handy und Tablet (im Querformat, mit Touch-Steuerung) und auf dem iPad mit Tastatur.
- **`Heli-Einsatz-3D.html`** herunterladen und per Doppelklick im Browser öffnen. Alles steckt in dieser einen Datei (3D-Bibliothek und Schriften eingebettet), sie läuft auch ohne Internet und lässt sich einfach weitergeben.
- `index.html` ist die Entwicklerfassung: Sie lädt Three.js r149 und die Schriften aus dem Internet.
- Auf iPad und iPhone startet die Datei nicht aus der Dateien-App – dort den Online-Link nehmen.

## Playgama-Version

Im Ordner [`playgama/`](playgama/) liegt eine Fassung für die Spieleplattform Playgama:

- `playgama/heli-missions-3d-playgama.zip` – Upload-Paket (`index.html`, `playgama-bridge-config.json` und 12 Sounddateien in `sounds/`)
- `playgama/store/` – Icon, Cover, Screenshots und englische Store-Texte
- `playgama/build/` – Skript, das die Playgama-Fassung aus `Heli-Einsatz-3D.html` baut, und der Ordner `sounds/` mit den Sounddateien
- `playgama/ANLEITUNG.md` – was eingebaut ist, wie man Sounds austauscht und was man beim Hochladen angibt
- `playgama/CREDITS.md` – Quellen und Urheber der Sounds (alle CC0 von OpenGameArt.org)

Eingebaut nach den Playgama-Pflichtschritten: Das SDK lädt vor dem Spiel, Ladefortschritt und `game_ready` werden gemeldet, Spielstart/-ende-Meldungen, Pause und Stummschaltung bei Werbung und Tab-Wechsel, Zwischenwerbung nach Missionen, eine freiwillige Belohnungswerbung für einen Geldbonus, Speicherstände nur über `bridge.storage`, keine Esc-Taste (Pause auf P) und echte Sounddateien statt im Code erzeugter Töne (die normale Fassung hier nutzt weiter die erzeugten Töne).

## Look

- Low-Poly-Look wie ein kleines Diorama: Gelände, Bäume und Wolken aus sichtbaren Dreiecksflächen, jede Fläche in einer eigenen, leicht variierten Farbe
- Sanfte Pastellfarben und weiches Licht statt Comic-Umrissen; Fels, Schnee, Felder und der Rote Canyon klar voneinander abgesetzt
- Wasser aus kleinen, schaukelnden Dreiecken mit sanftem Tiefenverlauf und einer schmalen Schaumkante, glatter Himmelsverlauf
- Ruhige Oberfläche mit runder Schrift (Fredoka) und weichen, halbtransparenten Panels
- Tag, Dämmerung und Nacht (mit beleuchteten Fenstern, Pistenlichtern, Scheinwerfern der Autos und Suchscheinwerfer)
- Wolken ziehen langsam über die Insel und werfen weiche Schatten auf Gelände, Häuser und Wasser
- Bäume und Palmen wiegen sich leicht im Wind
- Miniatur-Effekt (Tilt-Shift) auf der Inselkarte: oben und unten leicht unscharf, wie ein Modell
- Wärmebildkamera (Thermal) als eigener Bildfilter
- Grafikoptionen: Umrisse (standardmäßig aus) und Schatten an/aus, Auflösung in drei Stufen

## Hauptmenü

- **Titelbild:** Die Kamera fliegt einem Hubschrauber im Rundflug über die Insel hinterher, dazu läuft Chiptune-Musik.
- **Hubschrauber anklicken:** Er zeigt ein Kunststück – Pirouette, Fassrolle, Looping oder Wackeln.
- **Inselfunk (Island radio):** Unten rechts laufen Live-Meldungen aus dem Inselleben (Starts am Flugplatz, Fähre, Tore im Stadion, Ballone …). Mit „Watch live“ fliegt die Kamera zum Geschehen.
- **On Call** (Bereitschaft) und **Racing** (Rennen): Zwei eigene Spielmodi direkt im Hauptmenü (siehe unten), mit Rekordverdienst bzw. Zahl der Goldmedaillen auf dem Knopf. In der Rennliste zeigt die Insel im Hintergrund schon die Tore und die Ideallinie der gewählten Strecke.
- **Missions:** Wahlweise als Liste oder als **Island map**: Die ganze Insel von oben mit Pins für alle Einsatzorte. Ziehen dreht die Karte, das Mausrad zoomt, ein Klick auf einen Pin wählt den Einsatz, ein Doppelklick startet ihn (Taste M schaltet um). In der Liste fliegt die 3D-Kamera zum Einsatzort, Tageszeit und Licht wechseln passend zum Einsatz.
- **Hangar:** Hubschrauber auf dem Drehteller (mit der Maus drehbar, Mausrad zoomt) mit drei Reitern: **Helicopters** (sieben Typen kaufen und auswählen), **Workshop** (Aufrüstungen) und **Paint** (Lackierung). Mit „Start engine“ läuft der Rotor hoch und der Hubschrauber hebt kurz ab.
- **Options:** Steuerhilfe, Musik, Soundeffekte, Grafik und Tastenbelegung.
- **Ton aus:** Der Lautsprecher-Knopf oben im Menü und „Sound: On / Off“ im Pausemenü schalten alle Töne (Musik, Effekte, Motor) stumm. Die Einstellung wird gespeichert.
- Oben: Kontostand, Rang, Sterne, Medaillen und ein Schalter für die Tageszeit im Menü (Tag, Abend, Nacht). Die Kamera folgt leicht der Maus. Mit Pfeiltasten, Enter und Esc lässt sich das Menü auch per Tastatur bedienen.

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
| Training | Flight School | Schweben, durch 6 Ringe fliegen, punktgenau landen |
| Training | Engine Failure | Autorotation: ohne Motor auf dem Flugplatz landen |
| Police | Car Chase | Fluchtwagen in der Dämmerung 75 s im Blick behalten |
| Police | Missing in the Woods | Nachts mit der Wärmebildkamera suchen – Rehe sind auch warm |
| Rescue | Mountain Rescue | Kletterer mit der Rettungswinde aus der Nordwand holen (Böen!) |
| Rescue | Sea Rescue | Segler bei starkem Wind aus dem Meer winschen |
| Rescue | Crash on the Country Road | Neben einer Stromleitung landen, Patient in die Klinik |
| Transport | Construction Delivery | Container zur Baustelle, Klimagerät punktgenau aufs Hochhaus |
| Transport | Hut Supply Run | 650-kg-Netz in dünner Bergluft zur Hütte bringen |
| Fire | Wildfire at Falcon Lake | Löschbehälter im See füllen, Brände löschen, bevor sie sich ausbreiten |
| Military | Battle at Red Canyon | Flak und Lastwagen auf dem Tafelberg ausschalten, Spähtrupp absetzen |
| Military | Canyon Target Practice | Zielscheiben, fahrende Zielfahrzeuge und Klappziele, die nur 14 s stehen – niemand schießt zurück |
| Military | Under the Radar | In der Dämmerung tief durch den Canyon, drei Stellungen fotografieren, ohne vom Radar erfasst zu werden |
| Military | Medevac Under Fire | Zwei heiße Landezonen mit rotem Rauch, MG-Nester auf dem Canyonrand, 8 Minuten bis ins Lazarett |
| Military | Convoy Escort | Drei Lastwagen vom Stadion zum Vorposten begleiten und Hinterhalte an der Straße ausschalten |
| Military | Supply Drop | Kisten am Fallschirm auf vier Bergposten abwerfen – mit Wind und Abwurfrechner |
| Free Flight | Free Flight | 12 goldene Medaillen an den Wahrzeichen sammeln (z. B. unter der Brücke durch) |

Jeder Einsatz gibt bis zu drei Sterne (geschafft plus zwei Zusatzziele) und Geld: 500 € plus 300 € pro Stern, für jeden neuen Stern zusätzlich 1.000 €. Fortschritt, Medaillen, Geld und Hubschrauber werden im Browser gespeichert.

**Waffen in Militäreinsätzen:** Raketen mit **Zielhilfe** – wird das Fadenkreuz rot, lenkt die Rakete selbst ins Ziel. Gegner zeigen sich auf der Karte als rote Punkte, Deckung hinter Felsen schützt vor Beschuss. Der Einsatz „Battle at Red Canyon“ ist leichter geworden: 50 Raketen, schwächere und langsamer schießende Flak.

## Rennen

Vier Strecken mit leuchtenden Toren, die in der richtigen Reihenfolge durchflogen werden müssen. Das nächste Tor leuchtet orange, die folgenden sind schon als weiße Ringe zu sehen, das Ziel ist ein goldenes Tor mit Zielflagge.

| Strecke | Schwierigkeit | Worum es geht |
|---|---|---|
| Harbour Sprint | Easy | Unter den Auslegern der Containerkräne durch, am Riesenrad vorbei, über die Stromleitung, hinab ins Stadion und über die Dächer der Stadt |
| Fjord Slalom | Medium | In der Abenddämmerung im Zickzack knapp über dem Wasser den Fjord hinunter und unter der roten Hängebrücke hindurch |
| Canyon Run | Hard | Im Tiefflug durch die Windungen des Roten Canyons |
| Summit Rush | Hard | Vom Falkensee in Serpentinen die Bergflanke hinauf bis auf das Falkenhorn |

- 3-2-1-Countdown, Stoppuhr oben in der Mitte, Torzähler und Zwischenzeiten an jedem Tor (grün = schneller als deine Bestzeit, rot = langsamer)
- **Geist:** Deine Bestzeit fliegt als durchsichtiger Hubschrauber mit – so siehst du genau, wo du Zeit verlierst
- Gold-, Silber- und Bronzezeit für jede Strecke. Wer ein Tor verpasst, bekommt einen Hinweis und muss zurück.
- Bestzeiten, Zwischenzeiten und Geister werden im Browser gespeichert
- Gestartet wird im rot-gelben Rennhubschrauber, eine im Hangar gewählte Lackierung fliegt mit
- **Preisgeld:** 300 € fürs Ankommen, 700 € für Bronze, 1.000 € für Silber, 1.500 € für Gold – und für jede neue, bessere Medaille 1.200 € extra

## Bereitschaftsdienst (On-Call Duty)

Eine Endlos-Schicht ohne Schichtuhr: Die Leitstelle schickt einen zufälligen Notruf nach dem anderen, jeder erledigte Einsatz bringt sofort Geld aufs Konto. Du hast so lange Dienst, wie du willst – Feierabend machst du im Pausemenü.

| Notruf | Lohn | Aufgabe |
|---|---|---|
| Patient transport | 900 € | Am Einsatzort landen, Patient einsteigen lassen, in die Klinik fliegen |
| Cargo delivery | 1.300 € | Kiste am Hafen, an der Baustelle oder am Flugplatz einhaken und sanft am Ziel absetzen |
| Pursuit | 800 € | Ein Auto aus dem Verkehr 18 s lang aus der Nähe (unter 100 m) verfolgen |
| Missing person | 1.100 € | Im Suchgebiet die Person finden – oranger Rauch zeigt die grobe Richtung |
| Aerial photo | 600 € | Über einem Wahrzeichen langsam schweben, bis das Foto im Kasten ist |
| Sea rescue | 1.600 € | Schiffbrüchigen mit der Winde aus dem Meer holen und in die Klinik bringen |

- **Zeitbonus:** Jeder Notruf hat ein Zeitziel (Countdown oben in der Mitte). Wer es schafft, bekommt zusätzlich die Hälfte des Lohns plus 12 € für jede gesparte Sekunde. Wer länger braucht, bekommt einfach den normalen Lohn – die Schicht geht ganz normal weiter.
- **F** lehnt einen Notruf ab, ohne Strafe
- **Werkstatt am Flugplatz:** Ist der Hubschrauber beschädigt, landest du im blauen Ring vor dem Hangar mit dem Schild „WORKSHOP“ (auf der Karte ein blaues Quadrat). Die Mechaniker reparieren automatisch, solange du stehst: 20 € pro Prozent Zustand, das Geld wird vom Konto abgebucht. Reicht das Geld nicht, wird nur so weit repariert, wie es geht. Bei 75 %, 50 % und 25 % Zustand erinnert dich eine Meldung an die Werkstatt.
- **Day Shift** und **Night Shift** (nachts mit Suchscheinwerfer und 1,5-fachem Lohn)
- Am Ende gibt es bis zu drei Sterne (ab 5.000 €, 15.000 € und 30.000 € in einer Schicht), der Rekord wird gespeichert

## Geld, Hangar und Werkstatt

Alle sieben Hubschrauber sind echten Maschinen nachempfunden und fliegen sich spürbar unterschiedlich. Der gewählte Hubschrauber fliegt in allen Einsätzen mit (in den Farben der jeweiligen Staffel).

| Hubschrauber | Vorbild | Preis | Charakter |
|---|---|---|---|
| Sparrow | Robinson R22 | 9.000 € | Winziger Zweisitzer mit Glaskuppel – billig und quirlig, aber kaum Kraft für Lasten |
| Dragonfly | Bell 206 JetRanger | im Besitz | Leicht und flink, wenig Reserve für schwere Lasten |
| Falcon | MBB BO 105 | im Besitz | Der Allrounder |
| Hummingbird | MD 500 „Little Bird“ | 24.000 € | Kurz, eiförmig, fünf Rotorblätter – blitzschnell in der Kurve, ideal für Rennen |
| Buffalo | Sikorsky UH-60 Black Hawk | 42.000 € | Schwer, kräftig und robust, fährt auf Rädern |
| Eagle | Airbus H145 | 58.000 € | Zweimotorig mit ummanteltem Heckrotor – schnell, stark und robust |
| Crane | Sikorsky S-64 Skycrane | 90.000 € | Fliegender Kran mit sechs Rotorblättern: riesige Kraft, aber langsam und behäbig |

**Werkstatt (Workshop):** Jeder Hubschrauber lässt sich in vier Bereichen je dreimal aufrüsten:

- **Engine:** +8 % Leistung pro Stufe
- **Rotor blades:** weniger Widerstand, direktere Steuerung, mehr Tempo
- **Lightweight:** −5 % Masse pro Stufe
- **Armour:** −20 % Schaden pro Stufe

Geld gibt es für Einsätze, Rennen, Bereitschaftsschichten und jede im Freiflug gefundene Medaille (500 €). Spielstände aus älteren Versionen behalten ihre Hubschrauber und bekommen ein Startguthaben passend zu ihren Sternen und Medaillen.

## Ränge und Lackierungen

| Rang | ab Sternen |
|---|---|
| Student Pilot | 0 |
| Pilot | 4 |
| Mission Pilot | 10 |
| Squadron Leader | 17 |
| Flying Ace | 24 |
| Legend | 30 |

- Lackierungen: Classic, Fire Red, Ocean, Lime, Candy, Midnight, Tiger (ab 15 Sternen), Gold (ab 8 Medaillen), Checkered Flag (ab 2 Gold-Rennmedaillen), Blue Lights (ab 10.000 € Verdienst in einer Bereitschaftsschicht)

Die Lackierung fliegt in der Flugschule, im Freiflug und bei Rennen mit. Polizei, Rettung, Feuerwehr, Transport und Militär fliegen in den Farben ihrer Staffel.

## Steuerhilfe

Im Menü (oder mit H im Flug) wählbar:

- **Beginner:** Der Hubschrauber hält Lage, Position und Höhe von selbst. Shift/Ctrl steuern die Steig- und Sinkrate, nach einem Triebwerksausfall fängt er automatisch ab.
- **Standard:** Der Steuerknüppel gibt die Lage vor, Kurs und Drehmoment werden ausgeglichen. Kollektiv und Geschwindigkeit regelst du selbst.
- **Realistic:** Direkte Steuerung ohne Hilfe. Mit T trimmst du die aktuelle Knüppel- und Pedalstellung.

## Steuerung

Alle Tasten lassen sich im Menü unter **Options → Change keys** (auch im Pausemenü) frei belegen, zwei Tasten pro Aktion. Die Belegung wird im Browser gespeichert. Standard:

| Taste | Funktion |
|---|---|
| Shift | Kollektiv erhöhen (steigen) |
| Ctrl / Space | Kollektiv senken (sinken) |
| W / S | Nase senken / heben |
| A / D | Rollen links / rechts |
| J / K | Gieren links / rechts (Pedale) |
| X | Kollektiv auf Schwebeflug |
| G | Last ein- / ausklinken, Winde |
| F | Raketen feuern / Wasser oder Kiste abwerfen / Notruf ablehnen (Bereitschaft) |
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

### Touch-Steuerung (Handy und Tablet)

Sobald man den Bildschirm berührt, erscheinen im Flug zwei Sticks und Knöpfe. Drückt man eine Taste auf einer Tastatur, verschwinden sie wieder (praktisch fürs iPad mit Tastatur). In der Playgama-Fassung entscheidet der Gerätetyp, den Playgama meldet: Handy und Tablet starten mit Touch-Steuerung, am Computer erscheinen nie Touch-Knöpfe. Im Touch-Modus nennen alle Tipps und Hilfetexte Knöpfe und Sticks statt Tasten.

| Bedienelement | Funktion |
|---|---|
| Linker Stick (unten links) | Steuerknüppel: fliegen (vor, zurück, seitlich) |
| Rechter Stick (unten rechts) | hoch / runter = steigen / sinken (Kollektiv), links / rechts = drehen (Pedale) |
| Knöpfe neben dem rechten Stick | Fire / Drop (Raketen, Wasser, Kiste; gedrückt halten = Dauerfeuer), Hook (Last), Hover (Schwebeflug) – je nach Einsatz |
| Knöpfe neben dem linken Stick | Cam (Kamera), Light (Scheinwerfer), IR (Wärmebild), Engine (Triebwerk im Freiflug) – je nach Einsatz |
| Knopf oben rechts | Pause |
| Wischen in der oberen Bildschirmhälfte | Kamera drehen |

- Die Sticks „schwimmen“: Wo der Daumen im unteren Bereich aufsetzt, ist die Mitte des Sticks.
- **Sticks tauschen:** Unter **Options → Fly stick** oder im Pausemenü („Fly stick: Left / Right“) wählst du, welcher Daumen fliegt. Die Einstellung wird gespeichert.
- Auf Touch-Geräten startet das Spiel mit der Steuerhilfe **Beginner**: Lässt man den rechten Stick los, hält der Hubschrauber die Höhe.
- Die Knöpfe suchen sich automatisch freie Plätze neben den Sticks, damit sie nie die Instrumente verdecken. Die Schwebeanzeige der Flugschule sitzt im Touch-Modus unter der Karte.
- Auf kleinen Bildschirmen werden Menüs und Anzeigen automatisch verkleinert. Auf dem Handy sind Meldungen, Hinweise und die Aufgabenkarte zusätzlich kompakter, damit mehr vom Spiel zu sehen ist. Im Hochformat erscheint der Hinweis, das Gerät zu drehen, und das Spiel pausiert.

## Physik

- Hauptrotor nach Blattelement- und Strahltheorie mit dynamischem Abwind, Rotordrehzahl mit Trägheit, Triebwerk mit Drehzahlregler und Leistungsgrenze (sinkt mit der Höhe)
- Blattschlagen: Rotorscheibe kippt mit Steuereingabe und Fahrt, Querflug-Effekt beim Übergang in den Vorwärtsflug
- Bodeneffekt, Auftriebsgewinn im Vorwärtsflug, Wirbelringstadium beim steilen Sinken mit Leistung, Strömungsabriss am rücklaufenden Blatt bei hoher Fahrt
- Drehmoment des Hauptrotors, Heckrotor mit eigener Leistungsaufnahme, Höhen- und Seitenleitwerk, Rumpfwiderstand, Kreiseleffekte
- Autorotation: ohne Triebwerk treibt der Fahrtwind den Rotor, Abfangen baut Drehzahl auf, Kollektiv ziehen verbraucht sie
- Wind und Böen (in den Bergen stärker), dünnere Luft in der Höhe
- Gefederte Kufen mit Haftreibung, harte Landungen kosten Zustand, Umkippen und Rotorschläge möglich
- Pendelnde Außenlast und Rettungswinde mit Seilkraft auf den Rumpf
- Echte Seilphysik für Lastseil und Windenseil (Kette aus Seilgliedern): Das Seil hängt durch, wenn es locker ist, und spannt sich gerade unter Last. Der Haken schwingt frei, wird vom Rotorabwind leicht verwirbelt, liegt auf dem Boden auf, wenn man tief schwebt, und rutscht über die Kiste. Ein schwerer Lasthaken mit Schäkel zeigt die Zugrichtung an.
- Die sieben Hubschraubertypen unterscheiden sich in Masse, Trägheit, Leistung, Rotor, Rumpfwiderstand und Robustheit; Aufrüstungen verändern diese Werte
- Versorgungskisten fallen frei, öffnen dann den Fallschirm und treiben mit dem Wind
- Hindernisse: Gebäude, Bäume, Masten, Stromleitungen, Brückenseile, Windräder, Wasser
