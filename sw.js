const CACHE_NAME = 'tararide-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Always let API calls go to network
  if (
  event.request.url.includes('script.google.com') ||
  event.request.url.includes('open-meteo.com') ||
  event.request.url.includes('cdn.tailwindcss.com') ||
  event.request.url.includes('cdnjs.cloudflare.com') ||
  event.request.url.includes('cdn.jsdelivr.net')
) {
  return;
}
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).catch(() => caches.match('./index.html')))
  );
});
