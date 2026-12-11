const CACHE_NAME = "malligence-v2";
const SHELL = ["/", "/manifest.json", "/images/logo.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key =>
    key.startsWith("malligence-") && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  if (request.mode === "navigate") {
    // Never prefer an old cached HTML shell over a new deployed bundle.
    event.respondWith(fetch(request).catch(async () => (await (await caches.open(CACHE_NAME)).match("/")) ||
      new Response("Offline", { status: 503 })));
    return;
  }
  if (!/^\/(assets|images)\//.test(url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok && response.type === "basic") await cache.put(request, response.clone()).catch(() => {});
    return response;
  })());
});
