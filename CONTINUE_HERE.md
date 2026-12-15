# Fortsetzung · Frontier 0.1 · 15. Dezember 2026

## Stand
**Spielbare Version 0.1.** Der vorhandene Stand vom 14. Dezember wurde vor der Weiterarbeit unter backups/Frontier-0.1-Stand-20261214.zip gesichert. Die Sicherung bleibt lokal im Arbeitsordner. Die aktuelle Fassung ist im Projekt und im Archiv Frontier-0.1-Quellcode.zip enthalten.

## Zuletzt abgeschlossen
- Bestehendes Design und Three.js-Welt weiterverwendet. Kamera, Hindernisprüfung, Bauvorschau, Nachwuchs, Linksklick, Mausfreigabe, Import und NPC-Ereignisse integriert und nachgetestet.
- npm.cmd test erfolgreich. Automatisierter Durchlauf mit drei Siegen und Wiedereinstieg am Ruinenkreis. Browser-Bedienung mit Chrome und Edge einschließlich fünf schneller Baumenüwechsel geprüft.
- Portable Offline-Datei, Lizenzen, README, Statusmatrix, Tests, Einschränkungen, Changelog und Roadmap erstellt.

## Aktuelle Aufgabe
Version 0.1 ist für die lokale Nutzung bereit. Keine offene Blockade im getesteten Hauptablauf. Bei Änderungen zuerst den bestehenden Stand ausführen und sichern. Niemals den Spielstand eines Nutzers für automatisierte Tests verwenden. Die Playwright-Tests nutzen eigene Browserkontexte.

## Offene Aufgaben und bekannte Fehler
Siehe KNOWN_ISSUES.md und ROADMAP.md. Besonders zu beachten sind vereinfachte Kollisionsflächen, Gegner an Engstellen, offene Türflügel ohne eigene Kollision, vereinzelte Lichtspalten in der Höhle und nur ein Speicherstand pro Browserbereich. Die Leistung ist bislang kurz gemessen. Weitere Regionen und Unity bleiben Zukunftsarbeit.

## Relevante Projektdateien
- src/main.js, interface.js, style.css für Eingabe, Menüs und Kameraübergänge
- src/game.js, inventory.js, inhabitants.js für Spielregeln und Ereignisse
- src/world.js, landmarks.js, sky.js, models.js und audio.js für die Darstellung
- src/build.js und build-models.js für Bauanschlüsse und Modelle
- src/save.js für das Speicherformat. Die Kompatibilität der Version 1 erhalten.
- tests/browser.mjs für echte Eingabeereignisse und tests/loop.mjs für den beschleunigten Durchlauf
- build.mjs erzeugt frontier.js und Frontier-0.1.html. Änderungen immer in den Quellmodulen durchführen.

## Nächster konkreter Schritt
Für 0.2 zuerst einen längeren Leistungs- und Navigationstest in Grenzwacht unter Last ergänzen. Die kurze Startgebietsmessung in tests/browser.mjs als Basis nutzen. Danach einen blockierten Weg in tests/events.mjs reproduzieren und die lokale Umgehung verbessern.

## Start und Prüfung
Doppelklick auf Frontier-0.1.html oder index.html. Für die Quellfassung unter Windows im Projektordner mit installiertem Node.js und Chrome arbeiten.

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd test
node tests/preview.mjs
node tests/terrain.mjs
```

Der erste Befehl ist nur zur Einrichtung erforderlich. Für weitere Browserprüfungen siehe TEST_RESULTS.md. Bei Änderungen die sieben Projekttexte und das Quellarchiv gemeinsam mit dem Build aktualisieren.
