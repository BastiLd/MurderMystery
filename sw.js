/* Aktenzeichen — Service Worker
   WICHTIG: network-first für Seite, Skript und Daten.
   Der Cache ist nur das Offline-Netz, nie die Quelle der Wahrheit. */
const CACHE = "aktenzeichen-v4";
const SHELL = ["./","./index.html","./cases.js","./manifest.json","./icon.svg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", e => { if (e.data === "skipWaiting") self.skipWaiting(); });

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("supabase.co")) return;      // Raum-Sync nie anfassen

  const live = req.mode === "navigate"
            || /\.(html|js|json)$/.test(url.pathname)
            || url.pathname.endsWith("/");

  if (live) {
    // Netz zuerst — Cache nur, wenn kein Netz da ist
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req).then(hit => hit || caches.match("./index.html")))
    );
  } else {
    // Bilder, Icons: Cache zuerst, das ändert sich praktisch nie
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      }))
    );
  }
});
