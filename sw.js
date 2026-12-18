const CACHE_NAME = 'nyc-xmas-2026-v12';
const PRECACHE_URLS = ['./', './index.html', './styles.css?v=14', './data.js?v=12', './app.js?v=17', './manifest.json'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(PRECACHE_URLS);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith('http')) {
    return;
  }

  const url = new URL(event.request.url);
  const isMapOrCdn =
    url.hostname === 'unpkg.com' ||
    url.hostname.endsWith('tile.openstreetmap.org');

  event.respondWith(
    fetch(event.request).then(response => {
      if (response.ok || (isMapOrCdn && response.type === 'opaque')) {
        return caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, response.clone());
          return response;
        });
      }
      return response;
    }).catch(() => {
      if (event.request.mode === 'navigate') {
        return caches.match('./index.html');
      }
      return caches.match(event.request);
    })
  );
});
