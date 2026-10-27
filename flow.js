/* Self-paced solo investigation. No network calls, no changes to the case database. */
(function () {
  'use strict';
  const core = window.Investigation;
  if (!core || !CASES.length) return;
  const KEY = 'az_flow_v1', HISTORY = 'az_flow_history_v1';
  const labels = { investigation: 'Ermittlung', reconstruction: 'Rekonstruktion' };
  const marks = { supports: 'Belastend', contradicts: 'Entlastend', open: 'Noch offen' };
  const html = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mask = (value, c) => html(core.maskText(value, c));
  const short = (value, n = 170) => String(value || '').length > n ? String(value).slice(0, n).replace(/\s+\S*$/, '') + ' …' : String(value || '');
  const find = id => CASES.find(c => c.id === id);
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
  let storageOK = true, state = null, library = { type: '', search: '', difficulty: '', page: 0 };
  const screen = document.createElement('section');
  screen.id = 's-flow'; screen.className = 'screen flow-screen';
  document.querySelector('main').append(screen);

  function save() {
    if (!state) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); storageOK = true; }
    catch { storageOK = false; }
    const label = screen.querySelector('.flow-save');
    if (label) { label.textContent = storageOK ? 'Auf diesem Gerät gespeichert' : 'Speichern nicht möglich — Tab offen lassen'; label.classList.toggle('failed', !storageOK); }
    renderEntry();
  }
  function load() {
    const saved = read(KEY, null), c = saved && find(saved.caseId);
    if (!c || saved.version !== 1 || !['brief', 'investigate', 'conclusion', 'closed'].includes(saved.phase)) return null;
    const valid = values => [...new Set((Array.isArray(values) ? values : []).filter(n => Number.isInteger(n) && n >= 0 && n < c.clues.length))];
    const opened = valid(saved.opened), reviewed = valid(saved.reviewed).filter(n => opened.includes(n));
    return { ...saved, opened, reviewed, evidence: valid(saved.evidence).filter(n => reviewed.includes(n)),
      activeIndex: opened.includes(saved.activeIndex) ? saved.activeIndex : opened.at(-1),
      notes: String(saved.notes || '').slice(0, 4000), reflection: String(saved.reflection || '').slice(0, 2000),
      roles: saved.roles && typeof saved.roles === 'object' ? saved.roles : {},
      annotations: saved.annotations && typeof saved.annotations === 'object' ? saved.annotations : {},
      answers: saved.answers && typeof saved.answers === 'object' ? saved.answers : {},
      attempts: Math.min(2, Math.max(0, Number(saved.attempts) || 0)) };
  }
  function history() { const value = read(HISTORY, []); return Array.isArray(value) ? value : []; }
  function caseNumber(c) { return String(CASES.indexOf(c) + 1).padStart(3, '0'); }
  function kind(c) { return core.classify(c); }
  function unfinished() { const current = state || load(); return current && current.phase !== 'closed' ? current : null; }
  function renderEntry() {
    const current = unfinished(), done = history().length;
    const entry = document.querySelector('#flowEntry');
    if (!entry) return;
    entry.innerHTML = `<div class="flow-eyebrow">Neu · Spurenmodus · Solo</div>
      <h2>${current ? 'Deine Spur wartet auf dich.' : 'Übernimm die nächste Akte.'}</h2>
      <p>${current ? `${html(find(current.caseId).land)} · Akte ${caseNumber(find(current.caseId))} · ${current.reviewed.length} Spuren ausgewertet. Mach dort weiter, wo du aufgehört hast.` : 'Starte mit einer kurzen Lageübersicht. Wähle deine Spuren, prüfe deine Vermutung und begründe deinen Abschluss.'}</p>
      <div class="row"><button class="btn btn-p btn-lg" data-flow-home="${current ? 'resume' : 'new'}">${current ? 'Ermittlung fortsetzen' : 'Ermittlung beginnen'} <span aria-hidden="true">→</span></button>
      <button class="btn btn-g" data-flow-home="library">Fall selbst wählen</button></div>
      <p class="flow-small">Dein Tempo · Fortschritt auf diesem Gerät${done ? ` · ${done} Akten abgeschlossen` : ' · Keine Stoppuhr'}</p>`;
    entry.querySelectorAll('[data-flow-home]').forEach(button => button.addEventListener('click', () => {
      if (button.dataset.flowHome === 'resume') resume();
      else if (button.dataset.flowHome === 'library') showLibrary();
      else start();
    }));
  }
  function recommendation() {
    const played = new Set(history().map(item => item.caseId));
    const available = CASES.filter(c => !played.has(c.id) && c.id !== state?.caseId);
    const pool = available.length ? available : CASES.filter(c => c.id !== state?.caseId);
    const good = pool.filter(c => kind(c) === 'investigation' && core.evidenceGate(c) >= 3 && !c.famous && c.difficulty <= 3);
    return (good.length ? good : pool)[Math.floor(Math.random() * (good.length || pool.length))] || CASES[0];
  }
  function stopClassic() {
    clearInterval(S.tick); clearInterval(S.briefT); clearInterval(S.poll);
    S.running = false; S.paused = false; S.phase = 'flow'; S.accPending = null;
    document.querySelectorAll('.ov,.veil').forEach(node => node.classList.remove('on'));
    document.body.classList.remove('noscroll');
  }
  function start(id) {
    const c = id ? find(id) : recommendation();
    if (!c) return;
    const previous = unfinished();
    if (previous?.caseId === c.id) { resume(); return; }
    if (previous && !confirm('Die laufende Akte ist noch offen. Mit dieser neuen Akte wird ihr gespeicherter Fortschritt ersetzt. Neue Akte beginnen?')) return;
    stopClassic();
    state = { version: 1, run: `${Date.now()}-${Math.random().toString(36).slice(2)}`, caseId: c.id,
      phase: 'brief', opened: [], reviewed: [], evidence: [], annotations: {}, roles: {}, answers: {},
      notes: '', reflection: '', attempts: 0, failedAt: -1, assisted: false, activeIndex: null, result: null };
    save(); render(true);
  }
  function resume() { state = state || load(); if (!state) { start(); return; } stopClassic(); render(true); }
  function header() {
    return `<header class="flow-top"><span class="flow-brand">Aktenzeichen / Spurenmodus</span><div class="row">
      ${state ? `<span class="flow-save${storageOK ? '' : ' failed'}">${storageOK ? 'Auf diesem Gerät gespeichert' : 'Speichern nicht möglich — Tab offen lassen'}</span>` : ''}
      <button class="btn btn-g btn-s" data-action="home">${state && state.phase !== 'closed' ? 'Pause & Startseite' : 'Startseite'}</button></div></header>`;
  }
  function render(focus) {
    if (!state) return;
    const c = find(state.caseId);
    screen.innerHTML = `<div class="flow-shell">${header()}${state.phase === 'brief' ? brief(c) : state.phase === 'closed' ? result(c) : state.phase === 'conclusion' ? conclusion(c) : investigation(c)}</div>`;
    go('flow');
    if (focus) { const heading = screen.querySelector('h1'); if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); } }
  }
  function brief(c) {
    const reconstruct = kind(c) === 'reconstruction';
    const firstReport = core.nextChoices(c, [])[0]?.stage === 'resolution';
    return `<div class="flow-intake"><div class="flow-eyebrow">Akte ${caseNumber(c)} · ${html(c.land)} · ${html(c.year)}</div>
      <h1 class="flow-title">${reconstruct ? 'Wie wurde es bewiesen?' : 'Wo beginnt deine Spur?'}</h1>
      <p class="flow-subtitle">${reconstruct ? 'Der dokumentierte Personenkreis bietet keine echte Täterauswahl. Dein Auftrag: die Spuren verstehen und eine nachvollziehbare Beweiskette aufbauen.' : 'Eine Fallakte, mehrere mögliche Personen. Arbeite dich von der ersten Beobachtung zu einer begründeten Zuordnung vor.'}</p>
      <div class="flow-panel"><div class="flow-eyebrow">Die Ausgangslage</div>
      <dl class="flow-facts"><dt>Ort</dt><dd>${html(c.place)}</dd><dt>Zeitpunkt</dt><dd>${html(c.date)}</dd><dt>Betroffen</dt><dd>${html(c.victim.name)}</dd><dt>Auftrag</dt><dd>${reconstruct ? 'Befunde einordnen und mit Belegen verbinden.' : 'Prüfen, welche Person durch die Belege belastet wird.'}</dd></dl>
      <p class="flow-small">${c.clues.length} Spuren · ${labels[kind(c)]} · Originale nach dem Abschluss. Personen werden im Spiel mit Kennungen bezeichnet; die historischen Angaben bleiben in der Originalakte erhalten.</p></div>
      <ol class="flow-steps"><li><b>1</b>Spuren sichten</li><li><b>2</b>Vermutung prüfen</li><li><b>3</b>Abschluss begründen</li></ol>
      ${firstReport ? '<p class="flow-message" style="margin-bottom:20px">Diese Akte besteht aus rückblickenden Berichten, die den Ausgang bereits verraten können. Du startest deshalb einen begleiteten Durchgang und rekonstruierst die Belege.</p>' : ''}
      <button class="btn btn-p btn-lg" data-action="first">${firstReport ? 'Ersten Bericht öffnen (begleitet)' : 'Erste Spur öffnen'} →</button>
      <p class="flow-small" style="margin-top:14px">Du bestimmst das Tempo. Deine Akte wird nach jedem Schritt auf diesem Gerät gespeichert.</p></div>`;
  }
  function ready(c) { return state.reviewed.length >= Math.max(2, core.evidenceGate(c)); }
  function pendingReview() { return state.opened.some(index => !state.reviewed.includes(index)); }
  function investigation(c) {
    const cl = c.clues[state.activeIndex], marked = state.annotations[state.activeIndex];
    const choices = core.nextChoices(c, state.opened);
    const nextIsResolution = choices[0]?.stage === 'resolution';
    const progress = Math.round(state.reviewed.length / c.clues.length * 100);
    return `<div class="flow-step-label"><span class="current">01 Spuren</span><span> / </span><span>02 Beweismappe</span><span> / </span><span>03 Auflösung</span></div>
      <h1 class="flow-title">${html(c.land)}. ${html(c.year)}. Offene Fragen.</h1>
      <p class="flow-subtitle">Akte ${caseNumber(c)} · ${labels[kind(c)]} · ${html(c.victim.name)}</p>
      <div class="flow-progress" role="progressbar" aria-label="Ausgewertete Spuren" aria-valuenow="${state.reviewed.length}" aria-valuemin="0" aria-valuemax="${c.clues.length}"><i style="width:${progress}%"></i></div>
      <div class="flow-progress-label"><span>${state.reviewed.length} von ${c.clues.length} Spuren ausgewertet</span><span>${ready(c) ? 'Beweismappe verfügbar' : `Noch ${Math.max(2, core.evidenceGate(c)) - state.reviewed.length} bis zur Beweismappe`}</span></div>
      <div class="flow-grid"><div>
      ${state.feedback ? `<div class="flow-message" role="status">${html(state.feedback)}</div>` : ''}
      ${cl ? `<article class="flow-evidence"><div class="flow-eyebrow">Spur ${state.opened.indexOf(state.activeIndex) + 1} · ${html(core.categoryLabels[cl.cat] || 'Aktenauszug')}</div>
      <h2>Was sagt dir dieser Befund?</h2><p>${mask(cl.text, c)}</p>
      ${cl.quote ? `<details><summary>Zusätzlicher Aktenauszug</summary><blockquote>${mask(cl.quote, c)}</blockquote></details>` : ''}
      <div class="flow-source-note">Quellenbasierter Aktenauszug · Namen durch Personenkennungen ersetzt. Originalwortlaut und Quellen stehen im Abschluss.</div></article>
      <div class="flow-review"><p class="flow-review-label">Deine Einordnung — bezogen auf deine aktuelle Vermutung</p>
      <div class="flow-markers">${Object.entries(marks).map(([key, value]) => `<button data-action="mark" data-value="${key}" aria-pressed="${marked === key}">${value}</button>`).join('')}</div>
      <p class="flow-small" style="margin-top:10px">${marked ? 'Einordnung gespeichert. Du kannst sie später ändern.' : 'Wähle eine Einordnung, um die nächste Spur zu öffnen. „Noch offen“ ist eine gültige Beobachtung.'}</p></div>` : ''}
      <section class="flow-next"><h3>${nextIsResolution ? 'Die abschließenden Berichte' : choices.length ? 'Welcher Spur gehst du nach?' : 'Alle Spuren liegen auf dem Tisch.'}</h3>
      <p>${nextIsResolution ? 'Diese Berichte können Geständnisse oder Urteile enthalten. Du kannst zuerst deinen eigenen Abschluss versuchen. Beim Öffnen zählt die Akte als begleitet.' : choices.length ? 'Jede Route bleibt zugänglich. Wähle den Blickwinkel, der deine offene Frage weiterbringt.' : 'Vergleiche deine Belege und formuliere deine Schlussfolgerung.'}</p>
      <div class="flow-choices">${choices.map(item => `<button class="flow-choice" data-action="open" data-index="${item.index}" ${pendingReview() ? 'disabled' : ''}>
      <span>${item.stage === 'resolution' ? 'ABSCHLUSSBERICHT · MIT AUFLÖSUNG' : item.stage === 'scene' ? 'AUSGANGSLAGE PRÜFEN' : 'ERMITTLUNGSANSATZ'}</span><b>${html(core.categoryLabels[item.category] || 'Dokument')}</b><small>Spur öffnen →</small></button>`).join('')}</div></section>
      <div class="flow-cta"><p>${ready(c) ? 'Ein Verdacht braucht Belege. Stelle deine Mappe zusammen, bevor du abschließt.' : 'Sichte und bewerte zunächst mehrere Spuren. Die Mappe sammelt später deine wichtigsten Belege.'}</p>
      <button class="btn btn-p" data-action="conclusion" ${ready(c) && !pendingReview() ? '' : 'disabled'}>Beweismappe öffnen →</button></div>
      <details class="flow-log"><summary>Bisherige Spuren (${state.opened.length})</summary><div class="flow-log-list">${state.opened.map((index, position) => `<button data-action="revisit" data-index="${index}" aria-current="${index === state.activeIndex}"><span>${String(position + 1).padStart(2, '0')} · ${html(core.categoryLabels[c.clues[index].cat])}</span><small>${marks[state.annotations[index]] || 'Ungelesen'}</small></button>`).join('')}</div></details>
      </div><aside class="flow-sidebar"><section class="flow-panel"><h2>Dein Notizbuch</h2><p>Welche Verbindung fällt dir auf? Was spricht dagegen?</p>
      <label class="sr" for="flowNotes">Eigene Ermittlungsnotizen</label><textarea id="flowNotes" class="flow-notes" maxlength="4000" placeholder="Meine Vermutung … / Noch unklar …">${html(state.notes)}</textarea>
      <p class="flow-small">Bleibt auf diesem Gerät.</p></section>
      <section class="flow-panel"><h2>${kind(c) === 'investigation' ? 'Personenkreis' : 'Personen in der Akte'}</h2>
      <p style="margin-bottom:14px">Kennungen dienen der Übersicht. Die Reihenfolge gibt keinen Hinweis auf die Lösung.</p>
      ${core.aliases(c).map(alias => { const person = c.suspects.find(p => p.id === alias.id); return `<div class="flow-person"><span class="flow-avatar">${alias.init}</span><div><b>${html(alias.label)}</b><small>${html(core.safeRole(person, c))}</small></div></div>`; }).join('')}</section>
      </aside></div>`;
  }
  function openClue(index) {
    if (!state || state.phase === 'closed' || !core.nextChoices(find(state.caseId), state.opened).some(clue => clue.index === index) || pendingReview()) return;
    const item = core.orderedClues(find(state.caseId)).find(clue => clue.index === index);
    if (item.stage === 'resolution') state.assisted = true;
    state.opened.push(index); state.activeIndex = index; state.phase = 'investigate';
    save(); render(true);
  }
  function conclusion(c) {
    const recon = kind(c) === 'reconstruction';
    const questions = core.reconstructionQuestions(c, state.reviewed);
    return `<div class="flow-intake" style="max-width:820px"><div class="flow-eyebrow">02 / Beweismappe · Akte ${caseNumber(c)}</div>
      <h1 class="flow-title">Was trägt deinen Schluss?</h1><p class="flow-subtitle">Wähle deine stärksten Belege und halte fest, wie sie zusammenhängen. ${recon ? 'Die Aktenfragen prüfen die Einordnung gelesener Befunde.' : 'Ordne erst dann den Personen ihre vermutete Rolle zu.'}</p>
      ${state.assisted ? '<div class="flow-message" style="margin-top:20px">Du hast einen Abschlussbericht geöffnet. Dieser Durchgang zählt als begleitet; dein eigener Gedankengang bleibt Teil der Mappe.</div>' : ''}
      <form id="flowConclusion" class="flow-forms">
      ${!recon ? `<fieldset><legend>Deine Zuordnung</legend><p class="flow-small">Die Rollen sind deine Hypothese. Mehrere Beteiligte und unterschiedliche Rollen sind möglich.</p>
      ${core.aliases(c).map((person, n) => `<div class="flow-role-row"><label for="flow-role-${n}">${html(person.label)}<small>${html(core.safeRole(c.suspects.find(p => p.id === person.id), c))}</small></label>
      <select id="flow-role-${n}" class="flow-select" data-role="${html(person.id)}"><option value="">Nicht beschuldigen</option><option value="taeter" ${state.roles[person.id] === 'taeter' ? 'selected' : ''}>Täter / Mittäter</option><option value="helfer" ${state.roles[person.id] === 'helfer' ? 'selected' : ''}>Helfer</option></select></div>`).join('')}</fieldset>` : `<fieldset><legend>Deine Rekonstruktion</legend><p class="flow-small">Ordne die bereits gelesenen Befunde ihrem Bereich in der Akte zu. Die Fragen beziehen sich ausschließlich auf diese Akte.</p>
      ${questions.map((question, n) => `<div class="flow-question"><p>${n + 1}. ${html(question.prompt)}</p><blockquote>${html(question.excerpt)}</blockquote>
      ${question.options.map(option => `<label class="flow-check"><input type="radio" name="${question.id}" data-question="${question.id}" value="${option.id}" ${state.answers[question.id] === option.id ? 'checked' : ''}><span>${html(option.label)}</span></label>`).join('')}</div>`).join('')}</fieldset>`}
      <fieldset><legend>Zwei tragende Belege</legend><p class="flow-small">Welche Spuren stützen deine Schlussfolgerung — oder prüfen eine Alternative? Wähle mindestens zwei.</p>
      ${state.reviewed.map(index => `<label class="flow-check"><input type="checkbox" data-evidence="${index}" ${state.evidence.includes(index) ? 'checked' : ''}><span>Spur ${state.opened.indexOf(index) + 1} · ${html(core.categoryLabels[c.clues[index].cat])}<small>${mask(short(c.clues[index].text), c)}</small></span></label>`).join('')}</fieldset>
      <fieldset><legend>Dein Gedankengang</legend><label for="flowReflection" class="flow-small">Was verbinden deine Belege? Welche Frage bleibt offen?</label>
      <textarea id="flowReflection" class="flow-notes" maxlength="2000" placeholder="Diese Spuren passen zusammen, weil …">${html(state.reflection)}</textarea>
      <p class="flow-small">Dieser Text ist deine eigene Reflexion. Er wird gespeichert, aber nicht automatisch auf Richtigkeit bewertet.</p></fieldset>
      <div class="flow-cta"><button type="button" class="btn btn-g" data-action="back">← Weiter ermitteln</button><button id="flowSubmit" class="btn btn-p" type="submit" ${canSubmit(c) ? '' : 'disabled'}>Abschluss prüfen →</button></div>
      <p class="flow-small" id="flowRequirements" aria-live="polite">${requirements(c)}</p></form></div>`;
  }
  function requirements(c) {
    const missing = [];
    if (state.evidence.length < 2) missing.push('mindestens zwei Belege');
    if (state.reflection.trim().length < 20) missing.push('ein kurzer Gedankengang (mindestens 20 Zeichen)');
    if (kind(c) === 'investigation' && !Object.values(state.roles).includes('taeter')) missing.push('eine Täter-Zuordnung');
    if (kind(c) === 'reconstruction') {
      const questions = core.reconstructionQuestions(c, state.reviewed);
      if (!questions.length || questions.some(q => !state.answers[q.id])) missing.push('alle Aktenfragen');
    }
    const available = core.orderedClues(c).filter(clue => clue.stage !== 'resolution' && !state.reviewed.includes(clue.index));
    if (state.attempts && state.reviewed.length <= state.failedAt && available.length) missing.push('eine weitere ausgewertete Spur nach dem ersten Versuch');
    return missing.length ? `Für den Abschluss fehlen: ${missing.join(' · ')}.` : 'Deine Beweismappe ist bereit. Die Zuordnung bzw. Aktenfragen werden mit dem Datensatz verglichen.';
  }
  function canSubmit(c) { return ready(c) && !requirements(c).startsWith('Für den Abschluss fehlen:'); }
  function refreshForm() { const c = find(state.caseId), button = screen.querySelector('#flowSubmit'); if (button) button.disabled = !canSubmit(c); const note = screen.querySelector('#flowRequirements'); if (note) note.textContent = requirements(c); }
  function submit() {
    const c = find(state?.caseId);
    if (!c || state.phase !== 'conclusion' || !canSubmit(c)) return;
    const recon = kind(c) === 'reconstruction';
    let correct;
    if (recon) correct = core.reconstructionQuestions(c, state.reviewed).every(question => state.answers[question.id] === question.answer);
    else {
      const expected = Object.fromEntries([...(c.truth.taeter || []).map(id => [id, 'taeter']), ...(c.truth.helfer || []).map(id => [id, 'helfer'])]);
      correct = c.suspects.every(person => (state.roles[person.id] || '') === (expected[person.id] || ''));
    }
    state.attempts++;
    if (!correct && state.attempts < 2) {
      state.failedAt = state.reviewed.length;
      state.feedback = recon ? 'Deine Einordnung passt noch nicht vollständig zur Akte. Vergleiche die Befunde erneut und prüfe eine weitere Spur. Ein zweiter Abschluss ist möglich.' : 'Deine Zuordnung passt noch nicht vollständig zu den belegten Rollen. Prüfe auch entlastende Spuren und mögliche Helfer. Du hast einen weiteren Abschlussversuch.';
      state.phase = 'investigate'; save(); render(true); return;
    }
    state.result = correct ? 'solved' : 'reviewed'; state.phase = 'closed'; state.feedback = '';
    save();
    const entries = history();
    if (!entries.some(entry => entry.run === state.run)) {
      entries.push({ run: state.run, caseId: c.id, kind: kind(c), result: state.result, assisted: state.assisted,
        evidence: state.evidence.length, clues: state.reviewed.length, at: new Date().toISOString() });
      try { localStorage.setItem(HISTORY, JSON.stringify(entries.slice(-500))); } catch { storageOK = false; }
    }
    renderEntry(); render(true);
  }
  function result(c) {
    const solved = state.result === 'solved', recon = kind(c) === 'reconstruction';
    const actualNames = new Map(c.suspects.map(person => [person.id, person.name]));
    const safeLinks = (c.links || []).filter(link => /^https?:\/\//i.test(link.u));
    return `<div class="flow-result"><div class="flow-eyebrow">03 / Abschluss · ${state.assisted ? 'Begleiteter Durchgang' : 'Eigene Auswertung'}</div>
      <h1 class="flow-title">${solved ? recon ? 'Die Belege eingeordnet.' : 'Deine Zuordnung trägt.' : 'Ein anderer Blick auf die Akte.'}</h1>
      <p class="flow-subtitle">${solved ? recon ? 'Deine Antworten stimmen mit den Kategorien der Akte überein. Vergleiche jetzt deinen Gedankengang mit dem dokumentierten Ausgang.' : 'Die Personen und Rollen stimmen mit dem dokumentierten Ausgang überein. Hier siehst du die vollständige Einordnung.' : 'Nach zwei Versuchen ist der Abgleich abgeschlossen. Die Originalakte zeigt, wie der Fall eingeordnet wurde.'}</p>
      <div class="flow-meta"><span>${state.reviewed.length} Spuren ausgewertet</span><span>${state.evidence.length} Belege ausgewählt</span><span>${state.attempts} ${state.attempts === 1 ? 'Abschlussversuch' : 'Abschlussversuche'}</span></div>
      <section class="flow-panel"><div class="flow-eyebrow">Die dokumentierte Auflösung</div><h2 style="margin-top:10px">${html(c.title)}</h2><p>${html(c.solution.text)}</p>
      <div class="flow-verdict">${html(c.solution.verdict)}<br><strong>${html(c.solution.status || '')}</strong></div>
      <details><summary>Personenkennungen und dokumentierte Rollen</summary><div style="margin-top:15px">${core.aliases(c).map(person => `<div class="flow-person"><span class="flow-avatar">${person.init}</span><div><b>${html(actualNames.get(person.id))}</b><small>${c.truth.taeter.includes(person.id) ? 'Täter / Mittäter laut Fallakte' : (c.truth.helfer || []).includes(person.id) ? 'Helfer laut Fallakte' : 'Nicht als Täter oder Helfer in der Falllösung geführt'}</small></div></div>`).join('')}</div></details></section>
      <section class="flow-panel"><h2>Deine Beweismappe</h2><blockquote>${html(state.reflection)}</blockquote><p class="flow-small" style="margin-top:13px">Deine Reflexion wurde nicht automatisch bewertet. Vergleiche sie selbst mit dem Ausgang des Verfahrens.</p>
      ${state.evidence.map(index => `<details><summary>Beleg ${state.opened.indexOf(index) + 1} · ${html(core.categoryLabels[c.clues[index].cat])}</summary><p style="margin-top:12px">${html(c.clues[index].text)}</p></details>`).join('')}
      ${state.notes ? `<details><summary>Deine Ermittlungsnotizen</summary><blockquote>${html(state.notes)}</blockquote></details>` : ''}
      ${recon ? `<details><summary>Abgleich der Aktenfragen</summary>${core.reconstructionQuestions(c, state.reviewed).map(question => `<p style="margin-top:12px">Spur ${state.opened.indexOf(question.clueIndex) + 1}: ${html(core.categoryLabels[question.answer])} · Deine Antwort: ${html(core.categoryLabels[state.answers[question.id]] || 'offen')}</p>`).join('')}</details>` : ''}</section>
      <div class="flow-cta"><button class="btn btn-p btn-lg" data-action="next">Nächste offene Akte →</button><button class="btn btn-g" data-action="library">Fall selbst wählen</button></div>
      <section class="flow-panel"><h2>Originale & Quellen</h2><p class="flow-small" style="margin-bottom:15px">Die Fallakte bleibt unverändert. Externe Quellen benötigen Internet und können ausführliche Gewaltschilderungen enthalten.</p>
      <ul>${safeLinks.map(link => `<li><a href="${html(link.u)}" target="_blank" rel="noopener noreferrer">${html(link.t)} ↗</a></li>`).join('')}</ul>
      <button class="btn btn-g btn-s" style="margin-top:20px" data-action="archive">Vollständige Originalakte öffnen</button></section></div>`;
  }
  function showLibrary() {
    screen.innerHTML = `<div class="flow-shell">${header()}<div class="flow-eyebrow">Das Ermittlungsarchiv · ${CASES.length} Akten</div><h1 class="flow-title">Wähle deinen Blickwinkel.</h1>
      <p class="flow-subtitle">Ermittlung: mögliche Personen gegeneinander prüfen. Rekonstruktion: nachvollziehen, welche Belege den Fall tragen. Titel und Auflösungen bleiben bis zum Abschluss zurückgestellt.</p>
      <div class="flow-case-filters"><label>Ort, Land oder Jahr<input id="flowSearch" class="inp" type="search" value="${html(library.search)}" placeholder="z. B. Belgien, Wien, 2012"></label>
      <label>Spielart<select id="flowType" class="flow-select"><option value="">Alle Spielarten</option><option value="investigation" ${library.type === 'investigation' ? 'selected' : ''}>Ermittlung</option><option value="reconstruction" ${library.type === 'reconstruction' ? 'selected' : ''}>Rekonstruktion</option></select></label>
      <label>Schwierigkeit<select id="flowDifficulty" class="flow-select"><option value="">Alle Stufen</option>${[1, 2, 3, 4].map(n => `<option value="${n}" ${library.difficulty === String(n) ? 'selected' : ''}>${html(DIFFLBL[n])}</option>`).join('')}</select></label></div>
      <p class="flow-small" id="flowLibraryCount" aria-live="polite"></p><div class="flow-library" id="flowLibrary"></div><div class="flow-pagination" id="flowPages"></div></div>`;
    renderLibrary(); go('flow');
  }
  function renderLibrary() {
    const query = library.search.toLocaleLowerCase('de').trim();
    const list = CASES.filter(c => (!library.type || kind(c) === library.type) && (!library.difficulty || c.difficulty === +library.difficulty) && `${c.place} ${c.land} ${c.year}`.toLocaleLowerCase('de').includes(query));
    const played = new Set(history().map(entry => entry.caseId));
    const size = 18, pages = Math.max(1, Math.ceil(list.length / size));
    library.page = Math.min(library.page, pages - 1);
    screen.querySelector('#flowLibraryCount').textContent = `${list.length} passende Akten`;
    screen.querySelector('#flowLibrary').innerHTML = list.slice(library.page * size, (library.page + 1) * size).map(c => `<button class="flow-case" data-action="start-case" data-case="${html(c.id)}">
      <div class="flow-eyebrow">Akte ${caseNumber(c)} · ${labels[kind(c)]}</div><h3>${html(c.land)} · ${c.year}</h3><p>${html(c.place)}</p><span class="flow-small">${html(DIFFLBL[c.difficulty])} · ${c.clues.length} Spuren${played.has(c.id) ? ' · Bereits abgeschlossen' : ''}</span></button>`).join('') || '<p class="flow-small">Keine Akte passt zu dieser Auswahl. Ändere Ort oder Filter.</p>';
    screen.querySelector('#flowPages').innerHTML = `<button class="btn btn-g btn-s" data-action="previous-page" ${library.page ? '' : 'disabled'}>← Zurück</button><p>Seite ${library.page + 1} von ${pages}</p><button class="btn btn-g btn-s" data-action="next-page" ${library.page < pages - 1 ? '' : 'disabled'}>Weiter →</button>`;
  }
  screen.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button || button.disabled) return;
    const action = button.dataset.action;
    if (action === 'home') { save(); go('home'); renderEntry(); return; }
    if (action === 'library') { showLibrary(); return; }
    if (action === 'start-case') { start(button.dataset.case); return; }
    if (action === 'next-page' || action === 'previous-page') { library.page += action === 'next-page' ? 1 : -1; renderLibrary(); screen.querySelector('#flowLibraryCount').scrollIntoView({ block: 'start' }); return; }
    if (!state) return;
    const c = find(state.caseId);
    if (action === 'first' && state.phase === 'brief') { openClue(core.nextChoices(c, [])[0]?.index); return; }
    if (action === 'open') { openClue(Number(button.dataset.index)); return; }
    if (action === 'revisit' && state.opened.includes(Number(button.dataset.index))) { state.activeIndex = Number(button.dataset.index); state.phase = 'investigate'; save(); render(true); return; }
    if (action === 'mark' && state.phase === 'investigate' && marks[button.dataset.value] && state.opened.includes(state.activeIndex)) {
      state.annotations[state.activeIndex] = button.dataset.value;
      if (!state.reviewed.includes(state.activeIndex)) state.reviewed.push(state.activeIndex);
      save(); const y = window.scrollY; render(false); window.scrollTo(0, y);
      screen.querySelector(`[data-action="mark"][data-value="${button.dataset.value}"]`)?.focus({ preventScroll: true }); return;
    }
    if (action === 'conclusion' && ready(c) && !pendingReview()) { state.phase = 'conclusion'; save(); render(true); return; }
    if (action === 'back') { state.phase = 'investigate'; save(); render(true); return; }
    if (action === 'next' && state.phase === 'closed') { start(); return; }
    if (action === 'archive' && state.phase === 'closed') { openDetail(c.id); return; }
  });
  screen.addEventListener('input', event => {
    if (event.target.id === 'flowSearch') { library.search = event.target.value; library.page = 0; renderLibrary(); return; }
    if (!state) return;
    if (event.target.id === 'flowNotes') state.notes = event.target.value;
    else if (event.target.id === 'flowReflection') state.reflection = event.target.value;
    else return;
    save(); refreshForm();
  });
  screen.addEventListener('change', event => {
    const target = event.target;
    if (target.id === 'flowType' || target.id === 'flowDifficulty') { library[target.id === 'flowType' ? 'type' : 'difficulty'] = target.value; library.page = 0; renderLibrary(); return; }
    if (!state || state.phase !== 'conclusion') return;
    if (target.dataset.role) state.roles[target.dataset.role] = target.value;
    else if (target.dataset.question) state.answers[target.dataset.question] = target.value;
    else if (target.dataset.evidence !== undefined) {
      const index = Number(target.dataset.evidence);
      if (!state.reviewed.includes(index)) return;
      state.evidence = state.evidence.filter(value => value !== index);
      if (target.checked) state.evidence.push(index);
    } else return;
    save(); refreshForm();
  });
  screen.addEventListener('submit', event => { if (event.target.id === 'flowConclusion') { event.preventDefault(); submit(); } });
  function statsHTML() {
    const entries = history();
    const unique = new Set(entries.map(entry => entry.caseId)).size;
    const independent = entries.filter(entry => entry.result === 'solved' && !entry.assisted).length;
    const supported = entries.filter(entry => entry.assisted).length;
    return `<section class="flow-panel" style="margin-bottom:26px"><div class="flow-eyebrow">Dein Spurenmodus</div><h2 style="margin-top:10px">${unique} von ${CASES.length} Akten erkundet</h2>
      <div class="flow-meta"><span>${entries.length} Abschlüsse</span><span>${independent} selbständig richtig</span><span>${supported} begleitet</span></div>
      <p class="flow-small">Ermittlungen und Rekonstruktionen zählen hier separat vom Zeitspiel. „Richtig“ bezieht sich auf die Zuordnung bzw. die Aktenfragen, nicht auf die Freitext-Begründung.</p></section><h2 style="margin-bottom:14px">Klassisches Zeitspiel & Turnier</h2>`;
  }
  window.FlowGame = Object.freeze({ start, resume, showLibrary, statsHTML, active: () => screen.classList.contains('on') });
  renderEntry();
})();
