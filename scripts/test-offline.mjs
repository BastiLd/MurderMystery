import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const handlers = {}, removed = [], writes = [], installed = [];
const cached = new Map([['./index.html', new Response('<html>offline</html>')]]);
let online = true, responseStatus = 200, responseBody = 'network', activeCache, checks = 0;
const context = {
  URL, Response, Promise,
  self: {
    location: { origin: 'https://example.test' },
    addEventListener: (type, handler) => { handlers[type] = handler; },
    clients: { claim: async () => {} },
    skipWaiting: async () => {},
  },
  caches: {
    keys: async () => ['aktenzeichen-previous-release', activeCache, 'unrelated-app-cache'],
    delete: async key => { removed.push(key); },
    open: async () => ({ addAll: async urls => { installed.push(...urls); }, put: async (req, value) => { writes.push(req.url); cached.set(req.url, value); } }),
    match: async req => cached.get(typeof req === 'string' ? req : req.url)?.clone(),
  },
  fetch: async () => { if (!online) throw new Error('offline'); return new Response(responseBody, { status: responseStatus }); },
};
vm.createContext(context);
vm.runInContext(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8'), context);
activeCache = vm.runInContext('CACHE', context);
let installation;
handlers.install({ waitUntil: promise => { installation = promise; } });
await installation;
for (const asset of ['./index.html', './cases.js', './flow-core.js', './flow.js', './flow.css', './manifest.json', './icon.svg']) {
  assert.ok(installed.includes(asset), `${asset} muss bei der Installation offline gespeichert werden`);
  assert.ok(fs.existsSync(new URL(`../${asset}`, import.meta.url)), `${asset} muss im Release existieren`);
}
checks++;
let activation;
handlers.activate({ waitUntil: promise => { activation = promise; } });
await activation;
assert.deepEqual(removed, ['aktenzeichen-previous-release'], 'Aktueller Cache und fremde App-Caches bleiben erhalten');
checks++;
const request = (url, mode = 'cors', method = 'GET') => {
  let result;
  handlers.fetch({ request: { url, mode, method }, respondWith: promise => { result = Promise.resolve(promise); } });
  return result;
};
assert.equal(request('https://external.example/script.js'), undefined, 'Externe Seiten bleiben außerhalb des Caches');
checks++;
assert.equal(request('https://example.test/api', 'cors', 'POST'), undefined, 'Schreibanfragen bleiben außerhalb des Caches');
checks++;
responseStatus = 404;
await request('https://example.test/missing.js');
assert.equal(writes.length, 0, 'Fehlerantworten werden nicht gespeichert');
checks++;
online = false;
const navigation = await request('https://example.test/?case=abc', 'navigate');
assert.equal(await navigation.text(), '<html>offline</html>', 'Offline-Falldirektlink bekommt die App');
checks++;
const script = await request('https://example.test/missing.js');
assert.equal(script.type, 'error', 'Fehlende Skripte bekommen niemals HTML');
checks++;
online = true; responseStatus = 200;
await request('https://example.test/cases.js');
assert.deepEqual(writes, ['https://example.test/cases.js']);
online = false;
assert.equal(await (await request('https://example.test/cases.js')).text(), 'network', 'Falldaten bleiben offline verfügbar');
checks++;
for (const asset of ['flow-core.js', 'flow.js']) {
  online = true; responseBody = `/* ${asset} */`;
  await request(`https://example.test/${asset}`);
  online = false;
  assert.equal(await (await request(`https://example.test/${asset}`)).text(), responseBody, `${asset} bleibt offline verfügbar`);
}
checks++;
cached.set('https://example.test/flow.css', new Response('/* old CSS */'));
online = true; responseBody = '/* new CSS */';
assert.equal(await (await request('https://example.test/flow.css')).text(), responseBody, 'Styles werden online aktualisiert');
online = false;
assert.equal(await (await request('https://example.test/flow.css')).text(), responseBody, 'Aktualisierte Styles bleiben offline verfügbar');
assert.equal((await request('https://example.test/missing.css')).type, 'error', 'Fehlende Styles bekommen niemals HTML');
checks++;
console.log(`${checks} Offline- und Cacheprüfungen bestanden.`);
