// Caches only the static app shell. /api/* (chat + voice) always goes straight to the network.
const CACHE = "tutor-shell-v2";
const SHELL = ["/", "/style.css", "/app.js", "/lessons.js", "/lessons-c.js", "/grammar.js", "/avatars/sofia.webp", "/avatars/valentina.webp", "/avatars/mateo.webp", "/avatars/diego.webp", "/pwa.js", "/manifest.json", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return; // never touch API/TTS
  // Network first (so updates arrive), cached copy as offline fallback.
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === "navigate" ? caches.match("/") : Response.error()))));
});
