const CACHE_NAME = "dhikr-jump-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png"
];
const THREE_URL = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    // Warm the Three.js CDN response while online. It is an opaque response,
    // which can still be stored and replayed for this classic script request.
    try {
      const response = await fetch(THREE_URL, { mode: "no-cors", cache: "reload" });
      await cache.put(THREE_URL, response);
    } catch (error) {
      // The app shell can still install; Three.js will need internet until cached.
      console.warn("Three.js could not be cached during install", error);
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("dhikr-jump-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET") return;

  if (url.href === THREE_URL) {
    event.respondWith((async () => {
      const cached = await caches.match(THREE_URL);
      if (cached) return cached;
      return fetch(request);
    })());
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        if (request.mode === "navigate") return caches.match("./index.html");
        throw error;
      }
    })());
  }
});
