/* The production build injects every local asset, including lazy experiment chunks. */
const CACHE_NAME = 'physicsmind-cache-__BUILD_VERSION__';
const ASSETS = /*__PRECACHE__*/[];
const base = new URL('./', self.location.href);
const shell = new URL('index.html', base).href;
const urls = ASSETS.map(path => new URL(path, base).href);
self.addEventListener('install', event => {
  // Atomic install: a failed download never replaces the working offline version.
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try { await cache.addAll(urls.map(url => new Request(url, {cache:'reload'}))); }
    catch(error) { await caches.delete(CACHE_NAME); throw error; }
  })());
  // Wait for old tabs to close, preserving running experiments and their chunks.
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for(const key of await caches.keys())
      if(key.startsWith('physicsmind-cache-') && key !== CACHE_NAME) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if(request.method !== 'GET' || url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return;
  if(request.mode === 'navigate') {
    // Serve the versioned shell together with its matching cached modules.
    event.respondWith((async () => (await (await caches.open(CACHE_NAME)).match(shell)) || fetch(request))());
  } else if(urls.includes(url.href)) {
    event.respondWith((async () => (await (await caches.open(CACHE_NAME)).match(url.href, {ignoreVary:true})) || fetch(request))());
  }
});
