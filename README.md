# Heli-Einsatz 3D

Ein 3D-Hubschrauberspiel im Browser: Arcade-Spielgefühl im schlichten Low-Poly-Look, aber mit einer Flugphysik, die sich an echten Hubschraubern orientiert. Du fliegst zwölf Einsätze auf der Insel Falkenau.

## Spielen

`index.html` im Browser öffnen. Die 3D-Bibliothek (Three.js r149) wird von jsDelivr geladen, eine Internetverbindung ist also nötig.

## Die Insel Falkenau

- Hafenstadt mit Hochhäusern, Klinik- und Polizeidach, Containerhafen
- Flugplatz mit Piste und fünf Hubschrauber-Landeplätzen
- Dorf mit Bauernhöfen und Feldern im Tal
- Falkensee mit Feuerwehrstation, darüber die Falkenhütte
- Hochgebirge mit Schneegipfeln und der Nordwand des Falkenhorns
- Windpark, Leuchtturm, Hochspannungsleitungen, Baustelle, Militär-Vorposten im Nordtal
- Straßennetz mit Verkehr, kleine Inseln vor der Küste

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
| Militär | Gefecht im Nordtal | Flak und Lastwagen ausschalten, Spähtrupp absetzen |
| Freiflug | Freier Flug | Insel erkunden, Autorotation üben (Triebwerk mit N aus/an) |

Jeder Einsatz gibt bis zu drei Sterne (geschafft plus zwei Zusatzziele). Die Sterne werden im Browser gespeichert.

## Steuerhilfe

Im Menü (oder mit H im Flug) wählbar:

- **Einsteiger:** Hubschrauber hält Lage, Position und Höhe von selbst. Shift/Strg steuern die Steig- und Sinkrate, nach einem Triebwerksausfall fängt er automatisch ab.
- **Standard:** Der Steuerknüppel gibt die Lage vor, Kurs und Drehmoment werden ausgeglichen. Kollektiv und Geschwindigkeit regelst du selbst.
- **Realistisch:** Direkte Steuerung ohne Hilfe. Mit T trimmst du die aktuelle Knüppel- und Pedalstellung.

## Steuerung

Alle Tasten lassen sich im Menü unter **Tasten ändern** (auch im Pausemenü) frei belegen, zwei Tasten pro Aktion. Die Belegung wird im Browser gespeichert. Standard:

| Taste | Funktion |
|---|---|
| Shift | Kollektiv erhöhen (steigen) |
| Strg / Leertaste | Kollektiv senken (sinken) |
| W / S | Nase senken / heben |
| A / D | Rollen links / rechts |
| J / K | Gieren links / rechts (Pedale) |
| X | Kollektiv auf Schwebeflug |
| G | Last ein- / ausklinken |
| F | Raketen feuern / Wasser abwerfen |
| V | Wärmebildkamera |
| L | Suchscheinwerfer |
| T | Trimmen (Realistisch) |
| N | Triebwerk aus / an (Freiflug) |
| C | Kamera wechseln (Maus ziehen zum Umschauen, Mausrad zoomt) |
| H | Steuerhilfe wechseln |
| M | Ton an / aus |
| P / Esc | Pause |

Hinweis: Strg + W schließt im Browser den Tab und lässt sich nicht abfangen. Wer Strg zum Sinken nutzt, lässt beim Vorwärtsfliegen besser kurz los oder nimmt die Leertaste.

Gamepad: linker Stick = Steuerknüppel, rechter Stick = Pedale und Kollektiv, A = Last, X = Schwebeflug, Y = Kamera, RT = Feuer, Start = Pause.

## Physik

- Hauptrotor nach Blattelement- und Strahltheorie mit dynamischem Abwind, Rotordrehzahl mit Trägheit, Triebwerk mit Drehzahlregler und Leistungsgrenze (sinkt mit der Höhe)
- Blattschlagen: Rotorscheibe kippt mit Steuereingabe und Fahrt, Querflug-Effekt beim Übergang in den Vorwärtsflug
- Bodeneffekt, Auftriebsgewinn im Vorwärtsflug, Wirbelringstadium beim steilen Sinken mit Leistung, Strömungsabriss am rücklaufenden Blatt bei hoher Fahrt
- Drehmoment des Hauptrotors, Heckrotor mit eigener Leistungsaufnahme, Höhen- und Seitenleitwerk, Rumpfwiderstand, Kreiseleffekte
- Autorotation: ohne Triebwerk treibt der Fahrtwind den Rotor, Abfangen baut Drehzahl auf, Kollektiv ziehen verbraucht sie
- Wind und Böen (in den Bergen stärker), dünnere Luft in der Höhe
- Gefederte Kufen mit Haftreibung, harte Landungen kosten Zustand, Umkippen und Rotorschläge möglich
- Pendelnde Außenlast und Rettungswinde mit Seilkraft auf den Rumpf
- Hindernisse: Gebäude, Bäume, Masten, Stromleitungen, Windräder, Wasser
