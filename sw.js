const CACHE_NAME = 'noor-quran-v1';
const SURAH_FILES = Array.from({ length: 114 }, (_, i) => `./surah_${i + 1}.json`);

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './surah.json',
  ...SURAH_FILES
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});

