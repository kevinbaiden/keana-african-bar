const CACHE_NAME = 'keana-african-bar-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './images/sobolo.jpg',
  './images/asana.jpg',
  './images/lamugin.jpg',
  './images/tigernut.jpg',
  './images/fruit-juice.jpg',
  './images/plantain-chips.jpg',
  './images/coated-groundnuts.jpg',
  './images/kpoolo.jpg',
  './images/egg-pepper.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});