const CACHE_NAME = "box-cricket-v1";
const FILES_TO_CACHE = [
  "/Box-Cricket-Live/",
  "/Box-Cricket-Live/manifest.json",
  "/Box-Cricket-Live/icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method === "GET") {
    event.respondWith(
      fetch(event.request).catch(() =>
        caches.match(event.request).then(
          (response) => response || caches.match("/Box-Cricket-Live/")
        )
      )
    );
  }
});
