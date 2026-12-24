// MiSueldo + Vigía · service worker
// - Páginas (HTML): red primero; si no hay conexión, usa la copia guardada.
// - Archivos estáticos (js, imágenes, manifest): copia guardada y se actualiza en segundo plano.
// - No toca peticiones a otros sitios ni POST (por ejemplo la IA de Vigía con tu propia clave).
// - Funciona con hosts que redirigen /vigia.html a /vigia (Cloudflare Pages, Netlify, etc.).
const CACHE_NAME = 'misueldo-v7';
const PRECACHE = [
  '/',
  '/vigia.html',
  '/misueldo-liquidacion.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

// /vigia.html y /vigia comparten la misma entrada; /index.html y / también.
function key(url) {
  const u = new URL(url, self.location.origin);
  let p = u.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
  if (!p) p = '/';
  return new Request(u.origin + p);
}

// Una respuesta que vino de una redirección no se puede devolver a una navegación
// (el navegador la rechaza con ERR_FAILED). Se reconstruye limpia antes de guardarla.
async function clean(res) {
  if (!res.redirected) return res;
  const body = await res.blob();
  return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(PRECACHE.map(async (path) => {
      const res = await fetch(path, { redirect: 'follow', cache: 'reload' });
      if (res.ok) await cache.put(key(path), await clean(res));
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const res = await fetch(req);
        if (res.type === 'opaqueredirect') return res; // el navegador sigue la redirección y vuelve a pasar por aquí
        if (res.ok) cache.put(key(req.url), (await clean(res.clone())).clone());
        return res;
      } catch (e) {
        return (await cache.match(key(req.url))) || (await cache.match(key('/'))) ||
          new Response('Sin conexión', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const k = key(req.url);
    const cached = await cache.match(k);
    const update = fetch(req).then(async (res) => {
      if (res.ok && res.type === 'basic') await cache.put(k, await clean(res.clone()));
      return res;
    }).catch(() => null);
    return cached || (await update) || new Response('', { status: 504 });
  })());
});
