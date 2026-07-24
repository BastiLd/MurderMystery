# AKTENZEICHEN UNGELÖST — Mord-Mystery-Turnier

Ein Zwei-Spieler-Ermittlungsspiel auf Basis von zwei **realen, gerichtlich abgeschlossenen**
deutschen Kriminalfällen. Läuft komplett im Browser, ohne Installation, ohne Server, offline.

---

## Sofort spielen

Doppelklick auf **`index.html`**. Fertig. Kein Node, kein npm, kein Build.

---

## Spielprinzip

Zwei Spieler sitzen vor einem Bildschirm und bearbeiten **je eine eigene Akte**.
Nach der gemeinsamen Lesezeit fällt in festen Intervallen ein neuer Hinweis.
Wer den Täter zuerst korrekt benennt, gewinnt den Punkt — wer falsch anklagt, ist raus.

| Ausgang | Folge |
|---|---|
| Richtige Anklage | 1 Punkt, Fall geschlossen |
| Halber Treffer (Fall II: Mitverurteilter) | 0,5 Punkte, Fall bleibt offen |
| Falsche Anklage | 0 Punkte, Ermittlung beendet, Gegner spielt weiter |

Bei Punktgleichstand gewinnt, wer mit **weniger Hinweisen** ausgekommen ist.

**Empfohlene Einstellung:** 6 Hinweise · 4 Min Briefing · 4 Min Takt → rund 24 Minuten bis zum letzten Hinweis.
Vor Hinweis 6 sind beide Fälle noch echt offen, danach wird es eindeutig.

**Tastenkürzel:** `Leertaste` Pause · `1` / `2` Anklage erheben · `T` Optik · `F` Vollbild · `Esc` Dialog schließen

---

## Die Fälle

**Akte I — „Die geschützte Wohnung“** · Berlin-Zehlendorf, 28.08.2024
Femizid an einer 36-jährigen Mutter von vier Kindern vor ihrer geheim gehaltenen Schutzwohnung.
LG Berlin I, 26.02.2025 (535 Ks 9/24): lebenslang, besondere Schwere der Schuld.
BGH 5 StR 368/25 vom 26.08.2025: Revision verworfen — seit 09.09.2025 rechtskräftig.

**Akte II — „Die tägliche Runde“** · Klipphausen-Ullendorf, 27.09.2024
Ein 76-jähriger Rechtsanwalt und Ex-Insolvenzverwalter wird auf seiner Joggingrunde von einem
SUV ohne Kennzeichen überfahren. LG Dresden, 13.05.2026 nach 44 Verhandlungstagen:
lebenslange Freiheitsstrafe für die Ehefrau und den früheren Hausmeister.

### Umgang mit den Namen
Namen erscheinen **exakt so, wie sie in der deutschen Presse veröffentlicht wurden** —
in Fall II als Vorname plus Initiale (Ramona B., Claus T., Peter B.), in Fall I gar nicht,
weil die Presse dort keine Namen genannt hat. Dort stehen ausschließlich Rollen
(„Der geschiedene Ehemann, 50"). Keine Adressen, keine Angehörigen-Namen, keine Fotos.

### Quellen
- Bundesgerichtshof, PM Nr. 165/2025 vom 09.09.2025 (Beschluss 5 StR 368/25)
- Legal Tribune Online, 09.09.2025
- Der Tagesspiegel, 27.01.2025 (dpa)
- Radio Dresden, 02.06.2025 und 13.05.2026

---

## Auf GitHub Pages veröffentlichen

### Variante A — mit dem beiliegenden Skript (PowerShell)

```powershell
cd C:\Users\basti\Documents\MurderRateSpielWeb
.\deploy.ps1 -RepoUrl "https://github.com/BastiLd/MurderMystery.git"
```

Danach einmalig auf GitHub: **Settings → Pages → Source: „Deploy from a branch" → Branch `main` / `(root)`**.
Nach ein bis zwei Minuten ist die Seite unter `https://bastild.github.io/MurderMystery/` erreichbar.

### Variante B — von Hand

```powershell
cd C:\Users\basti\Documents\MurderRateSpielWeb
git init
git add .
git commit -m "Aktenzeichen Ungelöst"
git branch -M main
git remote add origin https://github.com/BastiLd/MurderMystery.git
git push -u origin main
```

### Spätere Änderungen

```powershell
git add . ; git commit -m "Update" ; git push
```

---

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Das komplette Spiel — Struktur, Design, Logik und Falldaten in einer Datei |
| `manifest.json` | Macht die Seite als App installierbar |
| `sw.js` | Service Worker: Offline-Betrieb nach dem ersten Aufruf |
| `icon.svg` | App-Icon |
| `.nojekyll` | Verhindert, dass GitHub Pages die Dateien umbaut |
| `deploy.ps1` | Ein-Befehl-Deployment nach GitHub Pages |

## Inhalte ändern

Alle Fälle, Hinweise und Verdächtigen stehen als JavaScript-Objekt `CASES` in `index.html`
(zu finden über die Suche nach `const CASES`). Ein Hinweis sieht so aus:

```js
{ cat:"forensik", label:"Rechtsmedizin", title:"Überschrift",
  text:"Fließtext des Hinweises.",
  quote:"Optionales wörtliches Zitat",
  src:"Quellenangabe" }
```

Verfügbare Kategorien (`cat`) mit eigener Farbe: `tatort`, `forensik`, `zeuge`,
`dokument`, `motiv`, `verhoer`, `prozess`.
