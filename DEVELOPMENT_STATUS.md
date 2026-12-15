# Frontier 0.1 · Stand vom 15. Dezember 2026

Der spielbare Ausschnitt umfasst rund 270 × 270 Meter Grenzland. Die Spielfigur ist klassenlos, es gibt keine vorgeschriebene Reihenfolge. Die Werte, Personen und Ortsnamen sind vorläufige Demo-Inhalte.

**Getestet** bezeichnet die im Testbericht beschriebenen Stichproben. **Implementiert** kennzeichnet vorhandenen Code ohne gesonderte praktische Prüfung dieses Details. **Teilweise** kennzeichnet bewusst vereinfachte Funktionen. **Offen** bezeichnet noch ausstehende Arbeiten.

| Phase | Funktion | Stand und Umfang |
|---|---|---|
| P01 | Desktop, Three.js, Offline-Start | Getestet mit lokalem HTML in Chrome und Edge |
| P01 | Wanderpfad, Düsterhain, Sonnenwiese, Grenzwacht, Tor der Alten | Getestet durch zusammenhängende Wege und Begegnungen |
| P01 | Spiegelsee, Erzkluft, Krähenlager, Gebirgsrand | Wasseraufnahme am See getestet. Umgebung, Höhlengang, Lager und Randgebirge implementiert. Durchgängige Erkundung aller Zugänge offen |
| P01 | Materialien, Licht, Nebel, Tag, Nacht, Wind und Regen | Tageswechsel und Wetterauslösung getestet. Wetterdarstellung und Licht implementiert. Detailgrad teilweise, synthetische Geräusche ohne Hörtest |
| P02 | Hauptmenü, Name, zwei Körper, vier Frisuren, Farbwahl, drehbare Vorschau | Getestet mit ausgewählten Kombinationen |
| P02 | Bewegung, Sprint, freie Kamera und Tastatur | Getestet. Kamerakollision vereinfacht, Mausrad implementiert |
| P03 | Alle zehn Ressourcen, Stapel, Qualität, Nachwuchs | Getestet im Spiel und in Logiktests. Kräuter als Fundort implementiert, Ernte dieses Typs nicht gesondert geprüft |
| P03 | Inventar, Gegenstandsdaten, Hand und Körper, Schnellzugriff | Getestet. Individuelle Neubelegung implementiert |
| P04 | Gesundheit, Ausdauer, Sättigung, Wasser, Temperatur und drei Profile | Getestet für Verbrauch, Essen, Wasser, Schaden, Ausdauer und Profilunterschiede. Temperaturfolgen implementiert |
| P04 | Steinbeil, Spitzhacke, Speer, Bogen, Pfeile, Schwert, Rüstung, Fackel und Braten | Rezeptkosten und Qualität getestet. Verschleiß, Reparatur und Veredelung getestet. Fackelbeleuchtung implementiert |
| P05 | Fundament, Wand, Türrahmen, Tür, Fensterwand, Dach, Treppe, Feuer, Werkbank, Schmiede, Truhe, Bett | Alle zwölf Teile isoliert getestet. Gemeinsamer Spieltest mit Hütte, funktionierender Tür, Bett, Truhe und Werkbank. Gebäude werden direkt aus dem Baumenü gefertigt |
| P05 | Vorschau, Drehung, Einrasten, Kollision, Abbau, Lagerung und Laden | Getestet. Einstöckige Bauweise |
| P06 | Leichte und schwere Angriffe, Block, Rolle, Pfeile, Schaden, Beute, Tod und Rückkehr | Getestet. Vereinfachte Reichweiten-, Richtungs- und Sichtprüfungen |
| P06 | Hirsche, Wölfe, Räuber und Hüter | Getestet. Patrouille, Flucht, Verfolgung, Angriff und Rückkehr. Hindernisnavigation teilweise |
| P07 | Kampf, Holzfällerei, Bergbau, Jagen, Sammeln, Handwerk, Baukunst, Erkundung | Alle acht Bereiche gewinnen im zusammenhängenden Test EP. Stufen und mehrere Wirkungen getestet |
| P08 | Händler, Schmied, Jägerin, Wache und Reisender | Fünf Rollen mit Dialog und je einem Auftrag implementiert. Handel und Maras Auftrag getestet. Tagesabläufe teilweise |
| P09 | Überfall am Dorf, Gefahr in der Wildnis, Erwachen der Alten | Alle drei Siege getestet. Fristablauf, Neustart, Verteidigung, Runen und Belohnungen geprüft |
| P10 | Deutsche Menüs, HUD, Kompass, Karte, Wegpunkt, Einstellungen, Pause | Getestet für zentrale Bedienwege. Vollbild und alle Tonregler implementiert |
| P10 | Lokaler Stand, automatische Speicherung, JSON-Import und -Export | Getestet inklusive Neuladen und fehlerhafter Eingaben |
| P10 | Bildrate | Kurzmessung im Startgebiet. Dauerlast in allen Szenen offen |
| Spätere Versionen | Vier weitere Großregionen und Unity-Umsetzung | Offen, außerhalb des spielbaren Demoausschnitts |

## Technischer Aufbau

- **index.html**, **src/style.css** und **src/main.js** verbinden WebGL-Canvas, Ereignisbehandlung, Hauptmenü, Einstellungen und Vorschau. Die Oberfläche wird aus **src/interface.js** erzeugt. Menüs halten die Simulationszeit an.
- **src/game.js** koordiniert Bewegungs- und Kamerarechnung, Interaktion, Überleben, Ausweichen, Treffer und Ressourcen. Der Browser liefert Frames, die Simulation zerlegt sie in Schritte bis etwa 33 ms. Größere Unterbrechungen zählen pro Frame maximal 100 ms. Ein Raster mit 8 m großen Zellen begrenzt Kollisionsabfragen.
- **src/world.js** stellt für die Region die Funktionen createWorld, height, lakeDistance und trail sowie die Ortsliste places bereit. Norden ist die negative Z-Achse, Y zeigt nach oben. **landmarks.js** erstellt Gebäude und Ruinen, **sky.js** Himmel, Wetter und See. Instanzierte Geometrie reduziert Zeichenaufrufe. Weitere Regionen können eigene Geländefunktionen, Objektgruppen und Ortslisten liefern. Vor der ersten Erweiterung eine Regionskennung und stabile Fundortschlüssel im Speicherformat ergänzen.
- **src/models.js** erzeugt gegliederte Figuren und Ausrüstungsmodelle aus wiederverwendbaren Geometrien. **src/audio.js** nutzt Web Audio nach einer Benutzeraktion.
- **src/inventory.js** enthält Stammdaten, Rezepte, Profile, Fortschritt und Gegenstandstransaktionen. Rohstoffe eines Typs werden mit mengen­gewichteter Qualität zusammengelegt. Die Rezeptqualität ergibt sich aus dem gewichteten Mittel plus zwei Punkte pro Handwerksstufe über eins, höchstens 100. Der Faktor für Ausrüstungswerte beträgt 0,65 + 0,007 × Qualität. Je 50 EP steigt die zugehörige Fertigkeit um eine Stufe.
- **src/build.js** verwaltet Vorschau, Anschlüsse, Kollisionsflächen, Möbel, Türzustand und Truheninhalte. **build-models.js** enthält die Geometrie. Ein Fundament ist 4 × 4 m groß. Abbau gewinnt ab 60 Prozent der Stückzahl, abgerundet, mindestens eine Einheit pro Material zurück. Baukunst erhöht diese Quote.
- **src/inhabitants.js** kapselt Rollen, Gegnerdaten und drei Ereigniszustände. Beim ersten Durchlauf beginnen die Ereignisse nach 48, 160 und 280 aktiven Sekunden. Jedes hat 210 Sekunden Laufzeit und 240 Sekunden bis zur Wiederkehr. Der Spieler muss die Gegner selbst besiegen.
- **src/save.js** verwaltet das JSON-Format mit Versionsfeld 1. Der Schlüssel im lokalen Browserspeicher lautet frontier-saga-0.1. Die Einstellungen liegen separat. Der Stand speichert unter anderem Figur, Fortschritt, Weltzeit, Fundortfristen, Gegner, Ereignisse, Bauwerke, Bett und Truhen. Laufende Bewegungen, Geschosse, Kamerazoom und Angriffsphasen sind flüchtig.
- **build.mjs** nutzt esbuild, kopiert benötigte Schriften und Lizenzen und erzeugt frontier.js sowie die portable HTML-Datei. Der separate Testbuild unter tests/game.js stellt Testzugriffe bereit. Sie fehlen im ausgelieferten Spiel.
