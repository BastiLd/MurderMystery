# AKTENZEICHEN UNGELÖST — Mord-Mystery-Turnier

Ein Zwei-Spieler-Ermittlungsspiel auf Basis **realer, gerichtlich entschiedener** Kriminalfälle aus Europa.
Läuft komplett im Browser — ohne Installation, ohne Build, auf Wunsch offline.

**Live:** https://bastild.github.io/MurderMystery/

---

## Sofort spielen

Doppelklick auf **`index.html`**. Kein Node, kein npm.

---

## Zwei Spielmodi

**🖥️ Ein Gerät** — ihr sitzt vor einem Bildschirm, links die eine Akte, rechts die andere. Funktioniert komplett offline.

**📱 Zwei Handys** — einer eröffnet einen Raum und bekommt einen vierstelligen Code, der andere tritt bei.
Jeder sieht **nur seine eigene Akte**, Punktestand und Spielstand laufen synchron über einen Supabase-Raum.
Braucht Internet auf beiden Geräten. Der Code gilt 12 Stunden, alte Räume löschen sich selbst.

---

## Spielablauf

1. **Fallauswahl** — Kartenmenü mit Kurzbeschreibung, Schwierigkeit, Land und Anzahl der Beteiligten. Jeder wählt einen eigenen Fall.
2. **Aktenstudium** — ausführliches Opfer-Dossier, der letzte gesicherte Tag, und die vollständige Liste aller Personen, die als Verdächtige infrage kommen — jede mit Rolle, Verhältnis zum Opfer und dem, was für und gegen sie spricht.
3. **Ermittlung** — in festen Abständen fällt ein neuer Hinweis. Über der Akte steht durchgehend, **wen die Polizei zu diesem Zeitpunkt tatsächlich verdächtigte**. Drei Reiter: Hinweise, Verdächtige, Opfer. Dazu ein Notizblock.
4. **Anklage** — jederzeit möglich.

### Wertung

| Ergebnis | Punkte |
|---|---|
| Alle Beteiligten **und ihre Rollen** korrekt | 1,0 · Fall gelöst |
| Täter richtig, Rollen der Helfer daneben | 0,7 · Fall gelöst |
| Nur einen Mitverurteilten erwischt | 0,4 · Fall bleibt offen, weitersuchen erlaubt |
| Unschuldigen beschuldigt | 0 · Ermittlung beendet |

Bei Punktgleichstand gewinnt, wer mit **weniger Hinweisen** ausgekommen ist.

### Skip

Standardmäßig **unbegrenzt und ohne Strafe** — wer nicht warten will, holt den nächsten Hinweis sofort.
Umstellbar auf „kostet 0,1 Punkte je Skip" (wird erst vom Gewinn abgezogen, nie negativ) oder „kein Skip".

**Tastenkürzel:** `Leertaste` Pause · `S` Skip · `1`/`2` Anklage · `T` Optik · `F` Vollbild · `Esc` schließen

**Empfohlene Einstellung:** 7 Hinweise · 5 Min Aktenstudium · 4 Min Takt → rund 29 Minuten.

---

## Die Fälle

| Fall | Ort | Jahr | Besonderheit |
|---|---|---|---|
| Die geschützte Wohnung | Berlin-Zehlendorf 🇩🇪 | 2024 | Femizid trotz Gewaltschutz — BGH-bestätigt |
| Der Unfallfahrer, der keiner war | Klipphausen 🇩🇪 | 2024 | Aus Fahrerflucht wird Auftragsmord — **zwei Verurteilte, Rollen zuordnen** |
| Der Nachbar, der schwieg | 🇩🇪 | 2003 | Cold Case, spät aufgeklärt |
| Ignoto 1 | Bergamo 🇮🇹 | 2010 | Größtes DNA-Massenscreening Europas |
| Der Brunnen von Rianxo | Galicien 🇪🇸 | 2016 | 500 Tage Suche, Zufallsfestnahme |

### Umgang mit Namen
Verurteilte erscheinen **exakt so, wie die Presse des jeweiligen Landes sie nennt** — in Deutschland als Vorname plus Initiale, in Fällen ohne Namensnennung (Berlin) ausschließlich als Rolle.
**Zu Unrecht Verdächtigte werden nie namentlich genannt**, nur mit ihrer Funktion. Keine Adressen, keine Fotos, keine Angehörigen-Namen.
Jeder einzelne Hinweis nennt und **verlinkt** seine Quelle; am Ende jeder Runde steht die vollständige Linkliste mit Urteilen, PDFs und Presseartikeln.

---

## Auf GitHub Pages aktualisieren

```powershell
cd C:\Users\basti\Documents\MurderRateSpielWeb
git add .
git commit -m "Neue Engine: Fallmenue, Handymodus, Rollenanklage, Skip"
git push
```

Nach etwa einer Minute ist die Änderung unter https://bastild.github.io/MurderMystery/ live.
Falls der Browser die alte Version zeigt: `Strg + F5`.

---

## Fälle ergänzen

Alle Falldaten stehen in **`cases.json`** (Quelle) und **`cases.js`** (was das Spiel lädt).
Nach dem Bearbeiten von `cases.json` neu erzeugen:

```powershell
cd C:\Users\basti\Documents\MurderRateSpielWeb
python -c "import json,io; d=json.load(io.open('cases.json',encoding='utf-8')); io.open('cases.js','w',encoding='utf-8').write('window.CASES = '+json.dumps(d,ensure_ascii=False,indent=1)+';')"
```

Ein Fall braucht: `id, land, title, subtitle, file, place, date, year, court, difficulty (1–4), teaser, tags[],
victim{name,dossier,lastDay}, intro[3], suspects[{id,name,init,role,bio}], truth{taeter[],helfer[]},
policeTrack[{after,focus,note}], clues[{cat,label,title,text,quote?,src,url,sketch?}], links[{t,u,kind}],
solution{who,text,quote,verdict,status}`.

Kategorien mit eigener Farbe: `tatort`, `forensik`, `zeuge`, `dokument`, `motiv`, `verhoer`, `prozess`, `digital`, `alibi`.

---

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Spiel: Struktur, Design, Logik |
| `cases.js` | Falldaten (wird geladen) |
| `cases.json` | Falldaten zum Bearbeiten |
| `manifest.json`, `sw.js`, `icon.svg` | App-Installation und Offline-Betrieb |
| `deploy.ps1` | Ein-Befehl-Deployment |
