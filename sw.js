/* Dough and Doner — offline cache (bump VERSION when files change) */
const VERSION = 'v1';
const CORE = ['index.html', 'order.html', 'orders.html', 'sales.html', 'streets.html', 'menu.html', 'stock-inventory.html', 'supply-checklist.html', 'dough-recipe-card.html', 'credits.html', 'dd.js', 'dd.css'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok && /\.(html|js|css|jpg|png|svg)$/.test(e.request.url)) { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match('index.html'))));
});
