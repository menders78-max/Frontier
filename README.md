# Frontier – Exiles & Saga

*The old world has fallen. Your story begins.*

**Playable Browser Prototype – Version 0.1** · Deutsch · Einzelspieler · Desktop

## Start

1. **Frontier-0.1.html** direkt in Chrome oder Edge öffnen. Diese eine Datei enthält alle Laufzeitressourcen. Alternativ das Quellarchiv entpacken und **index.html** im Projektordner öffnen. Beide Varianten enthalten dasselbe Spiel.
2. **Neues Spiel** wählen. Körper, Frisur, Farben, Name und Überlebensprofil einstellen. Die Pfeile unter der Figur drehen die 3D-Vorschau.
3. **Reise beginnen** wählen. Die Steuerungsübersicht mit **Welt betreten** schließen. Der Browser bindet die Maus an die Kamera. Falls der Zeiger sichtbar bleibt, ins Spiel klicken.

Vorausgesetzt sind WebGL 2, aktivierte Hardwarebeschleunigung, Maus und Tastatur. Das Spiel funktioniert offline ohne Konto, Server oder Installation. Für den Einstieg empfiehlt sich das Profil **Ausgewogen**.

## Erste Schritte

Am Wanderpfad erreichst du gleich zu Beginn Pflanzenfasern und Stein. Drücke zweimal **E**, fertige mit **Tab** ein Steinbeil und rüste es mit **1** aus. Gehe ein paar Schritte in Richtung der Tanne links am Weg und sammle Holz. Die Spitzhacke öffnet den Zugang zu Kupfer und Eisen.

Mit **M** setzt du ein Ziel auf der Karte. Der Kompass zeigt die Entfernung und am Rand die Drehrichtung. Ohne Wegpunkt weist er nach Grenzwacht. Dort kannst du handeln, Aufträge annehmen und in der Ortsmitte die Rezepte für Werkbank und Schmiede nutzen.

- **Jagd** · Ein Speer hat mehr Reichweite als das Beil. Erlegte Tiere liefern sofort Fleisch und Leder. Errichte ein Lagerfeuer, wähle in dessen Nähe unter Tab den Braten und iss ihn im Inventar.
- **Hütte** · Die Sonnenwiese südwestlich des Starts ist eben. Für ein Fundament mit zwei Wänden, Fensterwand, Türrahmen, Tür, Treppe, Dach und Schlafplatz brauchst du zusammen 26 Holz, 3 Stein und 7 Pflanzenfasern. Baue zuerst das Fundament, dann Türrahmen, Tür und Treppe. Öffne die Tür mit E. Richte auf dem Fundament den Blick zur gewünschten Außenkante. Mit R wechselst du die Kante. Stelle das Bett von der gegenüberliegenden Seite aus und raste mit E, um den Rückkehrpunkt zu setzen.
- **Ereignisse** · Die Karte zeigt die nächste Aktivierung und laufende Fristen. Verteidige Grenzwacht, suche den Aschengrauen im Düsterhain oder tritt beim Erwachen in den inneren Ruinenkreis. Ein Herzsplitter verbessert über das Inventar die Qualität eines Ausrüstungsteils um bis zu 25 Punkte.
- **Überleben** · Bei niedriger Sättigung, Wasserversorgung oder Temperatur stockt die Heilung. Erschöpfung bremst den Sprint. Iss, schöpfe Wasser am Spiegelsee oder wärme dich am Feuer. Der Tod kostet keine Gegenstände.

## Bedienung

| Eingabe | Aktion |
|---|---|
| WASD, Maus, Mausrad | Laufen, freie Kamera, Abstand |
| Umschalt, Leertaste, Strg | Sprinten, springen, ausweichen |
| E | Sammeln, ansprechen, öffnen, rasten, Station nutzen |
| Linke Maustaste | Leichter Angriff, im Baumodus platzieren |
| Links über 0,4 s halten und loslassen | Schwerer Angriff |
| Rechts halten | Blocken oder mit dem Bogen zielen |
| 1–8 | Schnellzugriff, im Inventar neu belegbar |
| I, C, K | Inventar, Charakter, Fertigkeiten |
| Tab, B | Handwerk, Bauen |
| R, X | Vorschau drehen bzw. Kante wechseln, Bauteil abbauen |
| M | Karte, Wegpunkt und Ereignisse |
| Esc | Zurück, Bauen beenden oder Pause |

Im Baumodus entfernt X das nächste Teil des ausgewählten Typs. Außerhalb des Baumodus hilft die Blickrichtung bei der Auswahl. Leere Truhen vor dem Abbau und entferne aufgesetzte Teile vor ihrem Fundament. Die Rückgewinnung hängt von der Baukunst ab.

## Spielstände

Eine lokale Speicherung erfolgt beim Spielstart, alle 25 aktiven Spielsekunden und beim Verlassen der Seite. Manuell geht es über **Esc → Spiel speichern**. **Fortsetzen** führt zunächst in die Pause. **Weiterspielen** bindet die Maus wieder.

**Vor dem Wechsel der Datei, des Ordners, des Browsers oder vor einem neuen Spiel** über **Esc → Spielstände → Aktuelles Spiel exportieren** eine JSON-Datei sichern. Über **Spiel laden → Spielstand importieren** wieder einlesen. Neues Spiel und gültiger Import ersetzen den lokalen Stand. Der lokale Speicher kann bei file-URLs, im privaten Modus oder nach Löschen der Browserdaten getrennt oder flüchtig sein.

## Entwicklung

Nur für Änderungen am Quellcode sind Node.js und npm erforderlich. Die Tests verwenden Playwright mit installiertem Chrome. Geprüft mit Node 26 unter Windows. Im entpackten Projektordner mit PowerShell ausführen.

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd test
Start-Process -FilePath (Resolve-Path .\index.html).Path
```

Der erste Paketabruf benötigt Internet. Details zu Modulen, Testgrenzen und Fortsetzung stehen in [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md), [TEST_RESULTS.md](TEST_RESULTS.md), [KNOWN_ISSUES.md](KNOWN_ISSUES.md) und [CONTINUE_HERE.md](CONTINUE_HERE.md). Änderungen und weitere Ideen stehen im [Changelog](CHANGELOG.md) und in der [Roadmap](ROADMAP.md).

Das Titelpanorama stammt aus dem bereitgestellten Bild Gemini_Generated_Image_awbn9xawbn9xawbn.jpeg. Spielumgebung, Figuren, Gegenstände und Ton entstehen im Code. Die beigefügten [Lizenzen](assets/licenses.txt) betreffen Three.js, Lucide, Cinzel, EB Garamond und Source Sans 3.
