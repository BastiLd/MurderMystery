/* Investigation flow v1. Pure display helpers; the sourced case records stay unchanged. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.Investigation = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const categoryLabels = Object.freeze({
    tatort: 'Tatort & Ausgangslage', forensik: 'Forensik', zeuge: 'Zeugenaussagen',
    dokument: 'Dokumente', motiv: 'Motiv', verhoer: 'Befragung',
    prozess: 'Verfahren & Urteil', digital: 'Digitale Spuren', alibi: 'Alibi'
  });
  const stages = ['scene', 'evidence', 'resolution'];
  // These are presentation heuristics, not assertions about guilt or legal status.
  const outcome = /verurteil|geständnis|gestaendnis|\bgestand\b|\bgesteht\b|schuldbekenntnis|schuldspruch|schuldig|freispruch|freigesprochen|lebenslang|todesstrafe|strafmaß|strafmass|haftstrafe|mindestverbüß|mindestverbüss|\burteil\b|\burteils\w*|\bverdict\b|\bconvict\w*|\bsentenc\w*|\bconfess\w*|\bacquitt\w*|bekannte sich|bekennt sich|räumte.*(?:tat|mord)|räumt.*(?:tat|mord)/iu;
  const roleSpoiler = /täter|taeter|mörder|moerder|verurteilt|geständ|gestand|gesteht|schuldig|freispruch|freigesproch|lebenslang|urteil|schuld|erschossen|gestorben|verstorben|killer/iu;
  const genericName = /^(?:rolle\s*:|unbekannt|ein(?:e|er)?\s|der\s|die\s|das\s|weiter|ander|früher|ehemalig|bekannt|nachbar|freund|partner|kolleg|angehörig|familie|person|polizei|zeug|verdächtig|rivale|vermieter)/iu;

  function hash(text) {
    let value = 2166136261;
    for (const char of String(text)) {
      value ^= char.codePointAt(0);
      value = Math.imul(value, 16777619);
    }
    return value >>> 0;
  }
  function shuffle(items, seed) {
    const result = items.slice();
    let state = hash(seed) || 1;
    for (let index = result.length - 1; index > 0; index--) {
      state ^= state << 13; state ^= state >>> 17; state ^= state << 5;
      const swap = (state >>> 0) % (index + 1);
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
  }
  function classify(c) {
    const people = c.suspects || [];
    const involved = new Set([...(c.truth?.taeter || []), ...(c.truth?.helfer || [])]);
    return people.length >= 2 && people.some(person => !involved.has(person.id))
      ? 'investigation' : 'reconstruction';
  }
  function aliases(c) {
    // IDs determine the starting order; truth never participates in alias assignment.
    const people = (c.suspects || []).slice().sort((a, b) => String(a.id).localeCompare(String(b.id), 'en'));
    return shuffle(people, c.id || 'case').map((person, index) => {
      const init = index < 26 ? String.fromCharCode(65 + index) : String(index + 1);
      return { id: person.id, label: 'Person ' + init, init };
    });
  }
  function escapeRegExp(value) { return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function maskText(text, c) {
    const labels = new Map(aliases(c).map(person => [person.id, person.label]));
    const terms = new Map();
    const add = (term, label) => {
      term = String(term || '').trim();
      if (term.length < 2) return;
      const key = term.toLocaleLowerCase('de');
      if (!terms.has(key)) terms.set(key, { term, label });
      else if (terms.get(key).label !== label) terms.get(key).label = null;
    };
    for (const person of c.suspects || []) {
      const name = String(person.name || '').trim(), label = labels.get(person.id);
      add(name, label);
      const bare = name.replace(/\s*\([^)]*\)/g, '').trim();
      add(bare, label);
      if (/^rolle\s*:/iu.test(bare)) add(bare.replace(/^rolle\s*:\s*/iu, ''), label);
      if (!genericName.test(bare)) {
        const words = bare.split(/\s+/);
        const surname = words[words.length - 1];
        // Never replace initials, particles or generic role fragments as surnames.
        if (words.length > 1 && /^[\p{L}][\p{L}'’\-]{3,}$/u.test(surname)) add(surname, label);
      }
    }
    const usable = [...terms.values()].filter(term => term.label).sort((a, b) => b.term.length - a.term.length);
    if (!usable.length) return String(text || '');
    const byTerm = new Map(usable.map(term => [term.term.toLocaleLowerCase('de'), term.label]));
    const pattern = new RegExp('(?<![\\p{L}\\p{N}])(?:' + usable.map(term => escapeRegExp(term.term)).join('|') + ')(?![\\p{L}\\p{N}])', 'giu');
    return String(text || '').replace(pattern, match => byTerm.get(match.toLocaleLowerCase('de')) || match);
  }
  function safeRole(person, c) {
    const role = String(person.role || '').trim();
    return !role || roleSpoiler.test(role) || outcome.test(role)
      ? 'Person im Aktenkreis' : maskText(role, c);
  }
  function safeBrief(c) {
    // Intro, teaser, title and file number can all already disclose the outcome.
    return [c.place && 'Ort: ' + c.place, c.date && 'Zeitpunkt: ' + c.date,
      c.victim?.name && 'Betroffene Person: ' + c.victim.name].filter(Boolean).join(' · ');
  }
  function orderedClues(c) {
    return (c.clues || []).map((clue, index) => {
      const allText = [clue.title, clue.label, clue.text, clue.quote, clue.src].filter(Boolean).join(' ');
      const stage = clue.cat === 'prozess' || outcome.test(allText) ? 'resolution'
        : clue.cat === 'tatort' ? 'scene' : 'evidence';
      return { ...clue, index, stage, category: clue.cat || 'dokument' };
    }).sort((a, b) => stages.indexOf(a.stage) - stages.indexOf(b.stage) || a.index - b.index);
  }
  function evidenceGate(c) {
    return Math.min(3, orderedClues(c).filter(clue => clue.stage !== 'resolution').length);
  }
  function nextChoices(c, opened) {
    const seen = new Set(opened || []);
    const available = orderedClues(c).filter(clue => !seen.has(clue.index));
    if (!available.length) return [];
    const pool = available.filter(clue => clue.stage === available[0].stage);
    // Offer different available approaches first, keeping all original indexes intact.
    const selected = [], categories = new Set();
    for (const clue of pool) {
      if (!categories.has(clue.category)) { selected.push(clue); categories.add(clue.category); }
      if (selected.length === 3) return selected;
    }
    for (const clue of pool) {
      if (!selected.includes(clue)) selected.push(clue);
      if (selected.length === 3) break;
    }
    return selected;
  }
  function excerpt(text, limit = 380) {
    const compact = String(text || '').replace(/\s+/g, ' ').trim();
    if (compact.length <= limit) return compact;
    const prefix = compact.slice(0, limit);
    const boundary = Math.max(prefix.lastIndexOf('. '), prefix.lastIndexOf('! '), prefix.lastIndexOf('? '));
    return boundary >= 100 ? prefix.slice(0, boundary + 1) : prefix.slice(0, prefix.lastIndexOf(' ')) + ' …';
  }
  function reconstructionQuestions(c, opened) {
    const seen = new Set(opened || []);
    const pool = orderedClues(c).filter(clue => seen.has(clue.index) && String(clue.text || '').trim());
    // Prefer substantive, already-read evidence; use context if a dossier is sparse.
    pool.sort((a, b) => (a.stage === 'evidence' ? 0 : a.stage === 'scene' ? 1 : 2)
      - (b.stage === 'evidence' ? 0 : b.stage === 'scene' ? 1 : 2) || b.text.length - a.text.length || a.index - b.index);
    const selected = [], usedCategories = new Set();
    for (const clue of pool) {
      if (!categoryLabels[clue.category] || usedCategories.has(clue.category)) continue;
      selected.push(clue); usedCategories.add(clue.category);
      if (selected.length === 2) break;
    }
    return selected.map(clue => {
      const seed = (c.id || 'case') + ':' + clue.index;
      const others = shuffle(Object.keys(categoryLabels).filter(category => category !== clue.category), seed).slice(0, 3);
      return {
        id: 'evidence-' + clue.index, clueIndex: clue.index,
        prompt: 'Welchem Ermittlungsbereich ist dieser bereits gesichtete Aktenauszug zugeordnet?',
        excerpt: excerpt(maskText(clue.text, c)),
        options: shuffle([clue.category, ...others], seed + ':options').map(id => ({ id, label: categoryLabels[id] })),
        answer: clue.category
      };
    });
  }
  return Object.freeze({ version: 1, categoryLabels, classify, aliases, maskText, safeRole,
    safeBrief, orderedClues, evidenceGate, nextChoices, reconstructionQuestions });
});
