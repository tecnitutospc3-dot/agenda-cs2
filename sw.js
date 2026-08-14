// Service worker mínimo — su único propósito es habilitar la instalación de la app.
// No hace caché agresivo: cada carga pide los archivos frescos al servidor local.
self.addEventListener('install', () => {
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => new Response('Sin conexión al servidor local.', { status: 503 }))
  );
});
