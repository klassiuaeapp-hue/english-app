/* Offline support: app files are cached; the page itself is fetched fresh when online. AI calls are never cached. */
const CACHE = "eng15-v9";
// The github.io address is shared with other apps, so only caches that start with "eng15-" are ours to delete.
// Lesson pictures and recordings: kept once used, and kept when the app updates.
const MEDIA = "eng15-media-v1";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png",
  "./learn/learn.css?v=1", "./layout.css?v=1", "./app.js?v=3", "./layout.js?v=1", "./qrcode.js?v=2.0.4", "./learn/learn.js?v=3", "./learn/data-tenses.js?v=2", "./learn/data-tags.js?v=1", "./learn/data-words.js?v=2", "./learn/data-sounds.js?v=2", "./learn/data-stories.js?v=2", "./learn/data-timing.js?v=1", "./learn/data-kids.js?v=2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("eng15-") && k !== CACHE && k !== MEDIA).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const isFont = url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com";
  if (url.origin !== location.origin && !isFont) return;

  // The page: network first so updates arrive, cache when offline. Only the app page itself, loaded without error, may replace the offline copy.
  if (req.mode === "navigate") {
    const isApp = [new URL("./", location).pathname, new URL("./index.html", location).pathname].includes(url.pathname);
    e.respondWith(fetch(req).then(res => {
      if (isApp && res.ok && !res.redirected) { const copy = res.clone(); caches.open(CACHE).then(c => c.put("./index.html", copy)); }
      return res;
    }).catch(() => caches.match("./index.html")));
    return;
  }

  if (/\/learn\/(audio|pics|stories)\//.test(url.pathname)) {
    e.respondWith(caches.open(MEDIA).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }))));
    return;
  }

  // Icons, manifest, fonts: cache first, then refresh in the background.
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
