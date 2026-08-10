const CACHE_NAME = 'bethelis-inventory-v2';

const urlsToCache = [
  './',
  './index.html',
  './favicon.svg'
];

// Evento de instalación: Guarda los archivos esenciales en la memoria del navegador
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Evento fetch: Permite que la aplicación cargue rápido interceptando peticiones
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Devuelve el archivo si está en caché, si no, lo busca en la red
        return response || fetch(event.request);
      })
  );
});

// Evento activate: Limpia cachés antiguos si llegas a actualizar la versión (v3, v4, etc.)
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (!cacheWhitelist.includes(cacheName)) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});