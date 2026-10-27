import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let playwright;
try { playwright = require('playwright'); }
catch { playwright = require(process.env.PLAYWRIGHT_MODULE || path.join(process.env.USERPROFILE || os.homedir(), '.cache', 'codex-runtimes', 'codex-primary-runtime', 'dependencies', 'node', 'node_modules', 'playwright')); }
const core = require('../flow-core.js');
const cases = JSON.parse(fs.readFileSync(path.join(root, 'cases.json'), 'utf8'));
const allowed = new Set(['index.html', 'cases.js', 'flow-core.js', 'flow.js', 'flow.css', 'manifest.json', 'sw.js', 'icon.svg']);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer((request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const file = pathname === '/' ? 'index.html' : pathname.slice(1);
  if (!allowed.has(file)) { response.writeHead(404); response.end(); return; }
  response.writeHead(200, { 'Content-Type': (types[path.extname(file)] || 'text/plain') + '; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(fs.readFileSync(path.join(root, file)));
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const screenshots = path.join(root, '_work');
fs.mkdirSync(screenshots, { recursive: true });
let browser;
let checks = 0;
const check = (condition, message) => { assert.ok(condition, message); checks++; console.log('PASS ' + message); };
const saved = page => page.evaluate(() => JSON.parse(localStorage.getItem('az_flow_v1')));
const visibleFlow = page => page.locator('#s-flow.on');
const click = (page, action) => visibleFlow(page).locator(`[data-action="${action}"]`).click();
async function mark(page, value = 'open') {
  await visibleFlow(page).locator(`[data-action="mark"][data-value="${value}"]`).click();
}
async function reviewUntil(page, count) {
  while ((await saved(page)).reviewed.length < count) {
    const state = await saved(page);
    if (state.phase === 'brief') await click(page, 'first');
    else if (state.reviewed.includes(state.activeIndex)) {
      await visibleFlow(page).locator('[data-action="open"]').first().click();
    }
    await mark(page);
  }
}
async function selectEvidence(page) {
  const inputs = visibleFlow(page).locator('[data-evidence]');
  await inputs.nth(0).check();
  await inputs.nth(1).check();
  await page.locator('#flowReflection').fill('Diese beiden Belege ergänzen sich. Ich prüfe dabei auch, welche alternative Erklärung möglich bleibt.');
}
async function newFixture(page, c) {
  await page.evaluate(id => window.FlowGame.start(id), c.id);
  await page.waitForSelector('#s-flow.on [data-action="first"]');
}
try {
  const systemChrome = path.join(process.env.ProgramFiles || 'C:/Program Files', 'Google', 'Chrome', 'Application', 'chrome.exe');
  const executablePath = process.env.CHROME_PATH || (fs.existsSync(systemChrome) ? systemChrome : playwright.chromium.executablePath());
  browser = await playwright.chromium.launch({ executablePath, headless: true, args: ['--no-first-run'] });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [], external = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('dialog', dialog => dialog.accept());
  await context.route('**/*', route => {
    if (route.request().url().startsWith(origin + '/')) return route.continue();
    external.push(route.request().url()); return route.abort();
  });
  await page.goto(origin);
  await page.locator('[data-flow-home="new"]').waitFor();
  await page.screenshot({ path: path.join(screenshots, 'flow-home-desktop.png'), fullPage: true });
  check(await page.locator('#flowEntry').isVisible(), 'Spurenmodus is the primary homepage entry');
  await page.locator('[data-flow-home="new"]').click();
  const quick = await saved(page);
  check(quick.phase === 'brief' && quick.opened.length === 0, 'Quick start opens the concise briefing directly');
  const intake = await visibleFlow(page).innerText();
  check(intake.split(/\s+/).length < 190, 'Briefing stays below 190 words');
  const quickCase = cases.find(c => c.id === quick.caseId);
  check(!intake.includes(quickCase.intro[0]), 'Briefing does not leak the original opening narrative');
  await click(page, 'first');
  check(await visibleFlow(page).locator('[data-action="open"]').first().isDisabled(), 'A new clue requires an observation before another clue');
  check(await visibleFlow(page).locator('[data-action="conclusion"]').isDisabled(), 'Instant accusation is blocked');
  await mark(page);
  await page.locator('#flowNotes').fill('Testnotiz: Alibi und Spur gemeinsam prüfen.');
  const checkpoint = await saved(page);
  await page.reload();
  await page.locator('[data-flow-home="resume"]').click();
  const restored = await saved(page);
  check(restored.caseId === checkpoint.caseId && JSON.stringify(restored.reviewed) === JSON.stringify(checkpoint.reviewed), 'Refresh restores the same case and reviewed evidence');
  check(await page.locator('#flowNotes').inputValue() === checkpoint.notes, 'Notes survive refresh');
  await page.keyboard.press('1'); await page.keyboard.press('s'); await page.keyboard.press('Space');
  check(await page.locator('.ov.on').count() === 0 && !(await page.evaluate(() => S.paused)), 'Classic shortcuts cannot alter the flow session');
  await page.screenshot({ path: path.join(screenshots, 'flow-investigation-desktop.png'), fullPage: true });

  const investigation = cases.find(c => core.classify(c) === 'investigation' && core.orderedClues(c).filter(clue => clue.stage !== 'resolution').length >= 5);
  assert.ok(investigation, 'Fixture with enough non-resolution clues');
  await newFixture(page, investigation);
  await reviewUntil(page, Math.max(3, core.evidenceGate(investigation)));
  await click(page, 'conclusion');
  check(await page.locator('#flowSubmit').isDisabled(), 'Conclusion requires selected evidence and reflection');
  await selectEvidence(page);
  check(await page.locator('#flowSubmit').isDisabled(), 'Investigation also requires an actual person assignment');
  const innocent = investigation.suspects.find(person => !investigation.truth.taeter.includes(person.id) && !(investigation.truth.helfer || []).includes(person.id));
  await page.locator(`[data-role="${innocent.id}"]`).selectOption('taeter');
  await page.locator('#flowSubmit').click();
  check((await saved(page)).attempts === 1 && (await saved(page)).phase === 'investigate', 'First wrong assignment returns to the investigation');
  check(!(await visibleFlow(page).innerText()).includes(investigation.solution.text), 'Retry does not reveal the solution');
  await click(page, 'conclusion');
  check(await page.locator('#flowSubmit').isDisabled(), 'A retry needs new evidence while unopened evidence remains');
  await click(page, 'back');
  await reviewUntil(page, 4);
  await click(page, 'conclusion');
  for (const person of investigation.suspects) {
    const role = investigation.truth.taeter.includes(person.id) ? 'taeter' : (investigation.truth.helfer || []).includes(person.id) ? 'helfer' : '';
    await page.locator(`[data-role="${person.id}"]`).selectOption(role);
  }
  await page.locator('#flowSubmit').click();
  const completed = await saved(page);
  check(completed.result === 'solved' && completed.attempts === 2, 'A corrected second assignment completes the case');
  check((await visibleFlow(page).innerText()).includes(investigation.solution.text), 'Completion reveals the preserved original case resolution');
  const historyLength = await page.evaluate(() => JSON.parse(localStorage.getItem('az_flow_history_v1')).length);
  await page.reload(); await page.evaluate(() => window.FlowGame.resume());
  check(await page.evaluate(() => JSON.parse(localStorage.getItem('az_flow_history_v1')).length) === historyLength, 'Refreshing a completed case does not double-record it');
  await click(page, 'next');
  check((await saved(page)).caseId !== investigation.id && (await saved(page)).opened.length === 0, 'Next case resets state and chooses a different case');

  const reconstruction = cases.find(c => core.classify(c) === 'reconstruction' && core.evidenceGate(c) >= 3);
  await newFixture(page, reconstruction);
  await reviewUntil(page, 3);
  await click(page, 'conclusion');
  check(await visibleFlow(page).locator('[data-role]').count() === 0, 'Reconstruction never invents an identity guessing game');
  check(await visibleFlow(page).locator('[data-question]').count() >= 4, 'Reconstruction presents grounded evidence questions');
  await selectEvidence(page);
  const reconState = await saved(page);
  const questions = core.reconstructionQuestions(reconstruction, reconState.reviewed);
  for (const question of questions) await page.locator(`[data-question="${question.id}"][value="${question.answer}"]`).check();
  await page.locator('#flowSubmit').click();
  check((await saved(page)).result === 'solved', 'Evidence reconstruction can be completed');
  await page.evaluate(() => openStats());
  check((await page.locator('#statsBox').innerText()).includes('2 Abschlüsse') && (await page.locator('#statsBox').innerText()).includes('Klassisches Zeitspiel & Turnier'), 'Flow history appears separately from competitive game statistics');

  await page.evaluate(() => window.FlowGame.showLibrary());
  await page.locator('#flowType').selectOption('investigation');
  check((await page.locator('#flowLibraryCount').innerText()).startsWith('57 '), 'Library filters the 57 genuine investigation cases');
  await page.locator('#flowSearch').fill('Belgien');
  check(await page.locator('.flow-case').count() > 0 && (await page.locator('#flowLibrary').innerText()).includes('Belgien'), 'Library text filter finds matching cases');
  await page.locator('#flowSearch').fill('NoSuchPlace');
  check(await page.locator('.flow-case').count() === 0 && (await page.locator('#flowLibrary').innerText()).includes('Keine Akte'), 'Empty library search has an understandable state');
  await page.locator('#flowSearch').fill('');
  await page.locator('#flowType').selectOption('');

  await page.setViewportSize({ width: 390, height: 844 });
  check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Case library fits a 390px mobile screen');
  await page.locator('.flow-case').first().click();
  await click(page, 'first');
  await mark(page);
  check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Investigation fits a 390px mobile screen');
  await page.screenshot({ path: path.join(screenshots, 'flow-investigation-mobile.png'), fullPage: true });
  await page.setViewportSize({ width: 320, height: 780 });
  await page.evaluate(() => setSize('xl'));
  check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Investigation fits 320px with XL text');
  await page.screenshot({ path: path.join(screenshots, 'flow-investigation-mobile-xl.png') });
  await click(page, 'home');
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) console.log('OVERFLOW', await page.evaluate(() => [...document.querySelectorAll('#s-home *')].filter(n => n.getBoundingClientRect().right > innerWidth + 1).map(n => ({ tag: n.tagName, className: n.className, right: n.getBoundingClientRect().right, text: n.textContent.slice(0, 60) })).slice(0, 15)));
  const mobileHomeFits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
  const checkpointBeforeReset = await saved(page);
  await page.evaluate(() => resetStats());
  check((await saved(page)).caseId === checkpointBeforeReset.caseId && (await saved(page)).opened.length === checkpointBeforeReset.opened.length && await page.evaluate(() => !localStorage.getItem('az_flow_history_v1')), 'Resetting statistics preserves the unfinished case checkpoint');

  // Exercise the legacy two-lane path and the immutable pending submission.
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(ids => {
    setSize('m'); pickMode('solo2');
    S.players[0].caseId = ids[0]; S.players[1].caseId = ids[1];
    toSetup(); startBrief(); beginPlay();
  }, [investigation.id, reconstruction.id]);
  check(await page.locator('#board .lane').count() === 2, 'Classic local two-player board still renders two independent lanes');
  const before = await page.evaluate(() => S.lanes[0].revealed);
  await page.evaluate(() => {
    openAcc(0);
    const c = byId(S.players[0].caseId);
    S.acc.roles = Object.fromEntries([...c.truth.taeter.map(id => [id, 'taeter']), ...(c.truth.helfer || []).map(id => [id, 'helfer'])]);
    fireAcc();
    openAcc(1); fireAcc();
  });
  await page.waitForSelector('#ovRes.on');
  const classic = await page.evaluate(() => ({ score: S.players[0].score, score2: S.players[1].score, used: S.lanes[0].used, closed: S.lanes[0].closed, otherClosed: S.lanes[1].closed }));
  check(classic.score === 1 && classic.score2 === 0 && classic.closed && !classic.otherClosed && classic.used === before, 'Double submission and reopening cannot change or double-score the pending lane');
  check(errors.length === 0, 'No browser JavaScript errors: ' + errors.join('; '));
  check(external.length === 0, 'Spurenmodus makes no external network requests');
  await context.close();

  const offlineContext = await browser.newContext({ viewport: { width: 1100, height: 850 }, reducedMotion: 'reduce' });
  const offlinePage = await offlineContext.newPage();
  const offlineErrors = [];
  offlinePage.on('pageerror', error => offlineErrors.push(error.message));
  await offlinePage.goto(origin);
  await offlinePage.evaluate(() => navigator.serviceWorker.ready);
  await offlinePage.reload();
  await offlinePage.waitForFunction(() => Boolean(navigator.serviceWorker.controller && window.FlowGame));
  await offlinePage.locator('[data-flow-home="new"]').click();
  await click(offlinePage, 'first'); await mark(offlinePage);
  await offlinePage.locator('#flowNotes').fill('Offline gespeichert und fortgesetzt.');
  const offlineCheckpoint = await saved(offlinePage);
  await offlineContext.setOffline(true);
  await offlinePage.reload();
  await offlinePage.locator('[data-flow-home="resume"]').click();
  check((await saved(offlinePage)).caseId === offlineCheckpoint.caseId && await offlinePage.locator('#flowNotes').inputValue() === offlineCheckpoint.notes, 'Real Service Worker reloads the full game and resumes saved notes offline');
  const offlineStyles = await offlinePage.locator('.flow-evidence').evaluate(node => getComputedStyle(node).paddingTop);
  check(offlineStyles === '28px', 'Offline reload retains the new flow stylesheet');
  check(offlineErrors.length === 0, 'Offline session has no JavaScript errors');
  await offlineContext.close();

  // A quota/security failure must not replace newer in-memory work with an old checkpoint.
  for (const hasCheckpoint of [true, false]) {
    const quotaContext = await browser.newContext({ serviceWorkers: 'block', reducedMotion: 'reduce' });
    const quotaPage = await quotaContext.newPage();
    await quotaPage.addInitScript(({ failImmediately }) => {
      window.__failFlowSave = failImmediately;
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key === 'az_flow_v1' && window.__failFlowSave) throw new DOMException('Simulated storage quota exhaustion', 'QuotaExceededError');
        return original.call(this, key, value);
      };
    }, { failImmediately: !hasCheckpoint });
    await quotaPage.goto(origin);
    await newFixture(quotaPage, investigation);
    await click(quotaPage, 'first'); await mark(quotaPage);
    if (hasCheckpoint) {
      await quotaPage.locator('#flowNotes').fill('Alter gespeicherter Stand.');
      await quotaPage.evaluate(() => { window.__failFlowSave = true; });
    }
    await quotaPage.locator('#flowNotes').fill('Neueste Notiz trotz fehlendem Speicher.');
    await visibleFlow(quotaPage).locator('[data-action="open"]').first().click();
    await mark(quotaPage);
    const old = await saved(quotaPage);
    check(hasCheckpoint ? old.notes === 'Alter gespeicherter Stand.' && old.opened.length === 1 : old === null, `Storage failure fixture preserves ${hasCheckpoint ? 'the older checkpoint' : 'an empty persistent store'}`);
    await click(quotaPage, 'home');
    await quotaPage.locator('[data-flow-home="resume"]').click();
    check(await quotaPage.locator('#flowNotes').inputValue() === 'Neueste Notiz trotz fehlendem Speicher.' && (await quotaPage.locator('.flow-progress-label').innerText()).includes('2 von'), `Home/resume retains latest in-memory notes and phase ${hasCheckpoint ? 'over an old checkpoint' : 'without any checkpoint'}`);
    check(await quotaPage.locator('.flow-save.failed').isVisible() && (await quotaPage.locator('.flow-save').innerText()).includes('Speichern nicht möglich'), `Failed-storage warning remains visible ${hasCheckpoint ? 'with' : 'without'} an earlier checkpoint`);
    await quotaContext.close();
  }

  const resolutionOnly = cases.find(c => core.nextChoices(c, [])[0]?.stage === 'resolution');
  assert.ok(resolutionOnly, 'A resolution-only fixture is available');
  const guidedContext = await browser.newContext({ serviceWorkers: 'block', reducedMotion: 'reduce' });
  const guidedPage = await guidedContext.newPage();
  await guidedPage.goto(origin);
  await newFixture(guidedPage, resolutionOnly);
  const warning = await visibleFlow(guidedPage).locator('.flow-message').textContent();
  const firstReportLabel = await visibleFlow(guidedPage).locator('[data-action="first"]').textContent();
  check(/Ausgang\s+bereits\s+verraten/i.test(warning) && /begleitet/i.test(firstReportLabel), 'Resolution-only case warns about outcome reports before its first clue');
  await guidedContext.close();
  check(mobileHomeFits, 'Homepage fits 320px with XL text');
  console.log(`${checks} browser checks passed. Screenshots: _work/flow-*.png`);
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
