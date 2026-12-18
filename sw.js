const CACHE_NAME = 'nyc-xmas-2026-v1';
const PRECACHE_URLS = ['./', './index.html', './styles.css?v=7', './data.js?v=7', './app.js?v=8', './manifest.json'];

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

  event.respondWith(
    fetch(event.request).then(response => {
      if (response.ok) {
        return caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, response.clone());
          return response;
        });
      } else {
        return response;
      }
    }).catch(() => {
      if (event.request.mode === 'navigate') {
        return caches.match('./index.html');
      } else {
        return caches.match(event.request);
      }
    })
  );
});
