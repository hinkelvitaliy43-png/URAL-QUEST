const CACHE = 'uralquest-v3-offline';
const FILES = ['./', './index.html', './manifest.json', './icon-512.png', './custom_updates.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
