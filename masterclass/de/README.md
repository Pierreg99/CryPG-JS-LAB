# JavaScript Masterclass — erste Lektion
Node.js ab 22 installieren. `npm run check`, `npm test`, `npm run cli -- runtime` und `npm start` ausführen. http://127.0.0.1:3000 öffnen. Übung: Werkzeug registrieren, Duplikat ablehnen und Unit-Test ergänzen. Weiter: [100 Phasen](../../ROADMAP.md).


## Vertiefung

### 2. Kern und Laufzeiten
Runtime-Vertrag ausführen; Kennungen vergleichen und ESM/CJS erklären.

### 3. HTTP und Studio
Loopback-Smoke-Test ausführen; 404, CSP und Allowlist prüfen.

### 4. Bots und MCP
Erweiterungstests ausführen; erklären, warum Signaturprüfung Replay nicht allein verhindert und stdio noch kein vollständiges MCP ist.

### 5. Daten und SDK
SQLite-Tests um Upsert erweitern; ungültiges Manifest erstellen und Ablehnung prüfen.

### 6. Workflows und Budget
Zwei Aufgaben abbrechen und Budgetgrenze ohne Provider-Aufrufe testen.

### 7. Spiele und Plattformen
Bewegung testen, echten Renderer und Geräte-Abnahme entwerfen.

### 8. CI und Sicherheit
Nachweismatrix prüfen und reale von simulierten Tests unterscheiden.

Weitere Framework-, native und GPU-Lektionen bleiben offen.


## Wave 03 – Framework- und Sicherheitsübungen
1. Studio bauen; jeden der vier Counter testen und Komponenten-Lifecycle vergleichen.
2. Monaco-JSON validieren; Syntaxfehler ausprobieren, keine Codeausführung.
3. Three.js-Szene drehen, Wechsel zurück zu React und Canvas-Freigabe prüfen.
4. MCP 2026-07-28 mit offizieller SDK-v2-Roundtrip-Prüfung testen; Legacy abgrenzen.
5. Replay-Guard mit doppelter Signatur testen; Cache-Grenze und Mehrinstanzrisiko erläutern.
6. Desktop/Mobile-Abnahmeplan schreiben; keine ungetestete Plattform als fertig markieren.



## Wave 04 — Native Engineering
1. Studio-Lock reproduzieren und npm ci ausführen; direkte und transitive Pins erklären.
2. Electron-Bundle prüfen, Renderer-Isolation und lokale Asset-URL untersuchen.
3. SDK-Worker mit erlaubter Summe und abgelehntem Befehl testen.
4. Einen nativen Build-Gate wählen; Build, Installation und Geräteabnahme unterscheiden.
5. GPU-Nachweis durchführen und Software-Renderer ablehnen.

