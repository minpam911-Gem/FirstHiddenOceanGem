// FirstGem offline: everything Gem needs is saved on the iPad/iPhone the first time, then works in Airplane Mode
const CACHE = 'fg-2026-12-31-gia1999';
const FILES = ['./', './index.html', './gem_sheet_v1.jpg', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (e.request.url.includes('/clips/')) return;   // Daddy 12/23: videos stream straight from the web (iPhone needs range requests)
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
    if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); }   // fonts etc. saved for offline too
    return res;
  }).catch(() => caches.match('./index.html'))));
});
