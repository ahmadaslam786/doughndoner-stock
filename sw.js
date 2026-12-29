/* Dough and Doner — offline cache (bump VERSION when this file changes).
   Pages/scripts/styles: network first (updates show up right away), cache only when offline.
   Images: cache first. */
const VERSION = 'v3';
const CORE = ['index.html', 'order.html', 'orders.html', 'sales.html', 'streets.html', 'menu.html', 'stock-inventory.html', 'dough-recipe-card.html', 'dd.js', 'dd.css'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const networkFirst = req => fetch(req).then(r => { if (r.ok) caches.open(VERSION).then(c => c.put(req, r.clone())); return r; }).catch(() => caches.match(req).then(h => h || caches.match('index.html')));
const cacheFirst = req => caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) caches.open(VERSION).then(c => c.put(req, r.clone())); return r; }));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  const isDoc = e.request.mode === 'navigate' || (e.request.headers.get('accept') || '').includes('text/html');
  e.respondWith(isDoc || /\.(html|js|css)$/.test(e.request.url) ? networkFirst(e.request) : cacheFirst(e.request));
});
