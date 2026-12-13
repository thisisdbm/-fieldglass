"use strict";

const shellCache = "fieldglass-shell-v4";
const imageCache = "fieldglass-images-v1";
const scope = new URL(self.registration.scope);
const imageIds = ["dunes", "himalaya", "tokyo", "aurora", "cobalt", "forest", "courtyard", "crescent", "sage", "freiburg", "tidal", "nebula", "beech", "platform", "silk", "tea-hills", "pink-arches", "jellyfish"];
const shellFiles = [
  "./", "index.html", "style.css?v=2", "app.js?v=4", "fieldglass.css?v=4", "commons.js?v=4", "patterns.js?v=2", "studio.js", "icon.svg", "icon.png", "manifest.webmanifest",
  ...imageIds.map((id) => `art/${id}-thumb.webp`),
].map((path) => new URL(path, scope).href);

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(shellCache).then((cache) => cache.addAll(shellFiles)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) =>
    key.startsWith("fieldglass-") && key !== shellCache && key !== imageCache
  ).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

async function cacheImage(request) {
  const cache = await caches.open(imageCache);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok && response.headers.get("content-type")?.startsWith("image/")) {
    try { await cache.put(request, response.clone()); }
    catch { /* A storage limit must not prevent download. */ }
  }
  return response;
}

self.addEventListener("message", (event) => {
  const save = event.data?.save;
  if (typeof save !== "string") return;
  const target = new URL(save);
  if (target.origin === scope.origin && target.href.startsWith(scope.href + "art/") && target.pathname.endsWith(".jpg")) {
    event.waitUntil(cacheImage(target.href).catch(() => {}));
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || !url.href.startsWith(scope.href)) return;
  if (url.href.startsWith(scope.href + "art/") && url.pathname.endsWith(".jpg")) {
    event.respondWith(cacheImage(request));
  } else if (shellFiles.includes(url.href) || request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(shellCache);
      if (request.mode === "navigate") {
        try { return await fetch(request); }
        catch {
          if (url.pathname === scope.pathname || url.pathname === scope.pathname + "index.html") {
            return cache.match(scope.href);
          }
          return Response.error();
        }
      }
      return (await cache.match(request)) || fetch(request);
    })());
  }
});
