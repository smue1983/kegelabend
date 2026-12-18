// Offline-Cache. Bei jeder neuen Version VERSION erhöhen (gleich wie APP_VERSION in index.html).
const VERSION = '1.1.0';
const CACHE = 'kegelabend-' + VERSION;
const FILES = ['./', 'index.html', 'firebase-config.js', 'vendor/firebase.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Seite und firebase-config.js: erst Netz (für Updates), sonst Cache. Übrige Dateien: erst Cache.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const fresh = req.mode === 'navigate' ? 'index.html' : new URL(req.url).pathname.endsWith('/firebase-config.js') ? 'firebase-config.js' : '';
  if (fresh) {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      if (res.ok) caches.open(CACHE).then(c => c.put(fresh, copy));
      return res;
    }).catch(() => caches.match(fresh)));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
