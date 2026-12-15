# Testergebnisse · 15. Dezember 2026

**Ergebnis** · Der gesamte Durchlauf mit `npm.cmd test` ist bestanden. Die Datei index.html wurde in Chrome und die portable Datei Frontier-0.1.html zusätzlich in Edge geprüft. Auch der direkte Start der Einzeldatei in Chrome war erfolgreich. Alle Browserläufe waren lokale Playwright-Sitzungen ohne sichtbares Fenster.

## Reproduzieren

Bei einer frischen Quellkopie zuerst `npm.cmd ci` im Projektordner ausführen. Für die Browserprüfungen wird ein installiertes Chrome benötigt. Die folgenden Einzeltests sind im Befehl `npm.cmd test` enthalten.

| Test | Geprüft | Ergebnis |
|---|---|---|
| node build.mjs | Paket, Schriften, Lizenzen und eigenständige HTML-Datei | Bestanden |
| node tests/inventory.mjs | Alle Rezeptkosten, nicht ausreichende Materialien, Mengenmittel, zwei Qualitätsstufen, Schaden, Schutz, Haltbarkeit, Ablegen bei Bruch, acht Stufengrenzen und ungültige Speicherfelder | Bestanden |
| node tests/build.mjs | Zwölf Bauteile, überlappende Platzierung, Hang, Einrasten, Öffnen und Durchqueren, Abbauabhängigkeiten, Bett, gefüllte Truhe und JSON-Rundlauf | Bestanden |
| node tests/events.mjs | Drei Siege mit direkt zugefügtem Testschaden, Zeitablauf, Neustart, NPC-Gegenwehr, Erkundung des Kreises, Blocken, Ausweichen und Sichtkontakt | Bestanden |
| node tests/browser.mjs | Unveränderte Spielfassung mit Tastatur, Maus, Dateidialog und Download. Charakter mit Sonderzeichen, Auswahl und Rotation, Profil, Hilfe, Sammeln, Steinbeil, Ausrüstung, Menüs, Zielwahl, Bewegung, Kameradrehung, Sprungtaste, Verbrauch, lokaler Stand nach Neuladen, ungültiger und gültiger Import, Feuer drehen, platzieren und entfernen, schwerer Angriff | Bestanden |
| node tests/loop.mjs | Beschleunigter 3D-Spieldurchlauf und erneutes Laden mit Prüfung von Position, Erfahrung und Bauzahl | Bestanden |

Im Browser-Eingabetest wird nach dem Platzieren fünfmal schnell das Baumenü geöffnet und geschlossen. Dieser Test sichert die Korrektur eines verspäteten Browserereignisses zur Mausfreigabe ab. Während des Tests wurden keine unbehandelten Seitenfehler erfasst.

## Was der zusammenhängende Durchlauf zeigt

Für diesen Test lädt Chrome eine separat gebündelte Fassung mit Zugriff auf die laufende Simulation. Das Skript führt die Spielzeit in kleinen Schritten fort, richtet die Kamera aus und steuert Laufwege über den Bewegungscode. Es verwendet die Produktionsfunktionen für Angriffe, Treffer, Beute, Herstellung und Menüaktionen. Der Lauf erhält keine zusätzlichen Rohstoffe, künstlichen Siege oder Ortswechsel.

1. Figur am Wanderpfad angelegt, Fasern und Stein gesammelt, Steinbeil und Spitzhacke gefertigt und benutzt.
2. Speer hergestellt, Hirsch verfolgt und mit schwerem Angriff erlegt, Fleisch über dem Lagerfeuer gegart und gegessen.
3. Kupfer und Eisen abgebaut, Hütte mit Treppe, aufklappbarer Tür, Wänden, Fenster und Dach errichtet. Nachwachsende Ressourcen erneut gesammelt. Kupfer in der Truhe gelagert und zurückgenommen.
4. Zu Fuß nach Grenzwacht, Überfall abgewehrt, Maras Beerenauftrag erledigt, gekauft und verkauft, Schwert und Rüstung gefertigt und angelegt.
5. Am Bett gerastet, Werkbank aufgestellt, Bogen und Pfeile gefertigt. Wildnisgefahr besiegt, Runenkreis betreten, Hüter besiegt und Schwert mit Herzsplitter veredelt.
6. Nach rund 294 simulierten Sekunden standen drei Siege, zwölf gebaute Objekte und positive EP in allen acht Bereichen im Spielstand. Seite neu geladen und Stand wiederhergestellt.

Erst **nach** diesem Lauf verwenden getrennte Zusatzszenarien gesetzte Startpositionen, Uhrzeiten oder Schaden. Geprüft wurden Pfeilverbrauch und Treffer auf einen Hirsch, Reparatur des Bogens, Wasser am See, Mitternacht, Wetterwechsel, Verbrauch der beiden Extremprofile und Rückkehr nach Tod zum gespeicherten Bett.

## Darstellung und Bildrate

- `node tests/preview.mjs` erzeugt Bildschirmfotos unter tests für die Sichtkontrolle von Menü, Charakter, Hilfe, Spielwelt, Inventar, Handwerk und Karte.
- `node tests/terrain.mjs` rendert die Landschaft getrennt an mehreren Orten, bei Nacht und bei Regen. Der letzte Lauf meldete eine NVIDIA GeForce RTX 4070 über ANGLE D3D11, 1.180 Ressourcenpositionen und rund 275 ms zum Aufbau der Landschaft. Ruinenkreis, Höhleninneres und Nachtansicht wurden per Bildschirmfoto geprüft.
- Während des regulären Spiels zählte der Eingabetest bei 1440 × 900 im Startgebiet über 3,2 Sekunden rund 119–120 Browser-Bildaufrufe pro Sekunde. Das misst die Aufruffrequenz von requestAnimationFrame und enthält weder eine Langzeitmessung noch eine Garantie für alle Szenen. Tonqualität und Bediengefühl wurden nicht von menschlichen Testpersonen bewertet.

## Test der portablen Datei mit Edge

```powershell
$env:BROWSER = 'msedge'
$env:ENTRY = 'Frontier-0.1.html'
node tests/browser.mjs
Remove-Item Env:BROWSER, Env:ENTRY
```

Der vollständige Lauf nutzt absichtlich index.html, damit der Testbuild eingebunden werden kann. Die Simulationstests und die Browser-Eingabetests ergänzen einander.
