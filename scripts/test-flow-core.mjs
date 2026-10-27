import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const flow = require('../flow-core.js');
const cases = JSON.parse(fs.readFileSync(new URL('../cases.json', import.meta.url), 'utf8'));
const baseline = JSON.stringify(cases);
const stages = ['scene', 'evidence', 'resolution'];
let investigation = 0, reconstruction = 0;

for (const c of cases) {
  const kind = flow.classify(c);
  if (kind === 'investigation') investigation++; else reconstruction++;
  const alias = flow.aliases(c);
  assert.equal(new Set(alias.map(a => a.label)).size, c.suspects.length, c.id + ': unique aliases');
  assert.deepEqual(alias, flow.aliases({ ...c, truth: { taeter: [], helfer: [] } }), c.id + ': truth-independent aliases');
  assert.deepEqual(alias, flow.aliases({ ...c, suspects: c.suspects.slice().reverse() }), c.id + ': stable source order');
  const ordered = flow.orderedClues(c);
  assert.equal(ordered.length, c.clues.length);
  assert.equal(new Set(ordered.map(clue => clue.index)).size, c.clues.length);
  assert.deepEqual(ordered.map(clue => clue.index).sort((a, b) => a - b), c.clues.map((_, i) => i));
  assert.ok(ordered.every((clue, i) => !i || stages.indexOf(clue.stage) >= stages.indexOf(ordered[i - 1].stage)));
  assert.ok(ordered.every(clue => clue.text === c.clues[clue.index].text), c.id + ': preserve original evidence');
  assert.equal(flow.evidenceGate(c), Math.min(3, ordered.filter(clue => clue.stage !== 'resolution').length));
  const opened = [];
  while (opened.length < c.clues.length) {
    const choices = flow.nextChoices(c, opened);
    assert.ok(choices.length > 0 && choices.length <= 3, c.id + ': no starvation');
    assert.ok(choices.every(clue => !opened.includes(clue.index)));
    assert.equal(new Set(choices.map(clue => clue.stage)).size, 1, c.id + ': stage boundary');
    const earliest = ordered.find(clue => !opened.includes(clue.index)).stage;
    assert.ok(choices.every(clue => clue.stage === earliest));
    opened.push(choices[0].index);
  }
  assert.deepEqual(flow.nextChoices(c, opened), []);
  const questions = flow.reconstructionQuestions(c, opened);
  assert.ok(questions.length <= 2);
  assert.ok(questions.length > 0, c.id + ': usable question');
  for (const question of questions) {
    assert.ok(opened.includes(question.clueIndex));
    assert.equal(question.answer, c.clues[question.clueIndex].cat);
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options.map(option => option.id)).size, 4);
    assert.equal(question.options.filter(option => option.id === question.answer).length, 1);
  }
  assert.deepEqual(flow.reconstructionQuestions(c, []), []);
  const safe = flow.safeBrief({ ...c, intro: ['SPOILER'], teaser: 'SPOILER', title: 'SPOILER', file: 'SPOILER' });
  assert.ok(!safe.includes('SPOILER'));
}
assert.equal(JSON.stringify(cases), baseline, 'Falldaten bleiben unverändert');
const fixture = {
  id: 'name-test', suspects: [
    { id: 'a', name: 'Ronald Janssen (36)', role: 'Täter' },
    { id: 'b', name: 'Rolle: unbekannter Autofahrer', role: 'wurde später verurteilt' },
    { id: 'c', name: 'Jos de G. (öffentlich als Jos de G. bezeichnet)', role: 'Nachbar' }
  ], truth: { taeter: ['a'], helfer: [] }, clues: []
};
const labels = Object.fromEntries(flow.aliases(fixture).map(a => [a.id, a.label]));
assert.equal(flow.maskText('Ronald Janssen (36), Ronald Janssen und JANSSEN.', fixture), `${labels.a}, ${labels.a} und ${labels.a}.`);
assert.equal(flow.maskText('Janssenhausen', fixture), 'Janssenhausen', 'Keine Teilwort-Ersetzungen');
assert.equal(flow.maskText('Jos de G. und unbekannter Autofahrer', fixture), `${labels.c} und ${labels.b}`);
assert.equal(flow.safeRole(fixture.suspects[0], fixture), 'Person im Aktenkreis');
assert.equal(flow.safeRole(fixture.suspects[1], fixture), 'Person im Aktenkreis');
assert.equal(flow.safeRole(fixture.suspects[2], fixture), 'Nachbar');
const resolutionOnly = { ...fixture, clues: [{ cat: 'dokument', text: 'Das Geständnis wurde vorgelegt.', title: 'Ergebnis' }] };
assert.equal(flow.evidenceGate(resolutionOnly), 0);
assert.equal(flow.nextChoices(resolutionOnly, [])[0].stage, 'resolution');
const sourceSpoiler = { ...fixture, clues: [{ cat: 'tatort', text: 'Ein Fahrzeug am Ort.', src: 'BBC: Man sentenced for murder' }] };
assert.equal(flow.orderedClues(sourceSpoiler)[0].stage, 'resolution', 'Auch Quellenüberschriften können spoilern');
const browser = { window: {} };
vm.runInNewContext(fs.readFileSync(new URL('../flow-core.js', import.meta.url), 'utf8'), browser);
assert.equal(browser.window.Investigation.version, flow.version, 'Direkt im Browser nutzbar');
console.log(`${cases.length} Fälle geprüft: ${investigation} Ermittlungen, ${reconstruction} Rekonstruktionen. Flow-Reihenfolge, Kennungen, Freigaben und Aktenfragen bestanden.`);
