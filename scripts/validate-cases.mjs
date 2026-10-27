import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cases = JSON.parse(fs.readFileSync(path.join(root, 'cases.json'), 'utf8'));
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'cases.js'), 'utf8'), context, { timeout: 2000 });
const errors = [], warnings = [], seen = new Set();
const categories = new Set(['tatort', 'forensik', 'zeuge', 'dokument', 'motiv', 'verhoer', 'prozess', 'digital', 'alibi']);
const http = value => { try { return ['https:', 'http:'].includes(new URL(value).protocol); } catch { return false; } };
if (JSON.stringify(cases) !== JSON.stringify(context.window.CASES)) errors.push('cases.js und cases.json unterscheiden sich');
for (const c of cases) {
  const fail = message => errors.push(`${c.id}: ${message}`);
  const warn = message => warnings.push(`${c.id}: ${message}`);
  if (!c.id || seen.has(c.id)) fail('fehlende oder doppelte Fall-ID');
  seen.add(c.id);
  for (const key of ['land', 'title', 'subtitle', 'file', 'place', 'date', 'court', 'teaser']) if (!c[key]) fail(`${key} fehlt`);
  if (![1, 2, 3, 4].includes(c.difficulty)) fail('Schwierigkeit ungültig');
  if (!['kurz', 'mittel', 'lang'].includes(c.duration)) fail('Länge ungültig');
  for (const key of ['dossier', 'lastDay', 'name']) if (!c.victim?.[key]) fail(`victim.${key} fehlt`);
  if (c.intro?.length !== 3) fail('Einleitung benötigt drei Absätze');
  const suspects = new Set((c.suspects || []).map(s => s.id));
  if (suspects.size !== c.suspects?.length) fail('doppelte Verdächtigen-ID');
  const truth = [...(c.truth?.taeter || []), ...(c.truth?.helfer || [])];
  if (!c.truth?.taeter?.length) fail('keine Täterzuordnung');
  if (new Set(truth).size !== truth.length) fail('widersprüchliche Rollen');
  for (const id of truth) if (!suspects.has(id)) fail(`unbekannte Rollen-ID ${id}`);
  const expected = { kurz: 6, mittel: 10, lang: 14 }[c.duration];
  if (c.clues?.length !== expected) warn(`${c.duration}: ${c.clues?.length} Hinweise statt ${expected}`);
  for (const [i, clue] of (c.clues || []).entries()) {
    if (!categories.has(clue.cat)) fail(`Hinweis ${i + 1}: unbekannte Kategorie`);
    if (!clue.title || !clue.text || !clue.src || !http(clue.url)) fail(`Hinweis ${i + 1}: Text oder Quellenangabe fehlt/ungültig`);
  }
  if (new Set(c.clues.map(x => x.cat)).size < 5) warn('weniger als fünf Hinweis-Kategorien');
  for (const d of c.docs || []) if (!Number.isInteger(d.afterClue) || d.afterClue < 0 || d.afterClue > c.clues.length) fail('Dokument-Freigabe außerhalb der Hinweise');
  for (const t of c.policeTrack || []) if (!Number.isInteger(t.after) || t.after < 0 || t.after > c.clues.length) fail('Verdachtsverlauf außerhalb der Hinweise');
  for (const l of [...(c.links || []), ...(c.pdfs || [])]) if (!http(l.u) && !/^docs\/[^/]+\.pdf$/.test(l.u)) fail(`ungültiger Quellenlink: ${l.u}`);
  if (!c.solution?.text || !c.solution?.verdict || !c.solution?.status) fail('Auflösung/Urteilsstatus fehlt');
  if (new Set((c.links || []).map(l => l.u)).size < 3) warn('weniger als drei weiterführende Quellen');
}
const result = { checkedAt: new Date().toISOString(), cases: cases.length, countries: new Set(cases.map(c => c.land)).size, clues: cases.reduce((n, c) => n + c.clues.length, 0), errors, warnings };
console.log(JSON.stringify(result, null, 2));
if (process.argv.includes('--report')) {
  fs.mkdirSync(path.join(root, '_work'), { recursive: true });
  fs.writeFileSync(path.join(root, '_work', 'validation.json'), JSON.stringify(result, null, 2) + '\n');
}
process.exitCode = errors.length ? 1 : 0;
