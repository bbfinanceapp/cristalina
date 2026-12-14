// Cache somente dos arquivos públicos desta página de entrada.
const BASE = new URL('./', self.location.href);
const PREFIX = 'cristalina-launcher:' + BASE.pathname + ':';
const CACHE = PREFIX + '1.3.0-release1';
const ASSETS = ['', 'index.html', 'style.css', 'app.js', 'manifest.json', 'cristalina-32.png', 'cristalina-180.png', 'cristalina-192.png', 'cristalina-512.png', 'cristalina-logo.png'].map(p => new URL(p, BASE).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  // Não intercepta Google, login, API, nem dados financeiros.
  if (event.request.method !== 'GET' || !ASSETS.includes(event.request.url)) return;
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {}));
    }
    return response;
  }).catch(async () => (await caches.match(event.request, {cacheName:CACHE})) || Response.error()));
});
