// public/service-worker.js

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// IMPORTANT: fetch listener MUST accept the event parameter
self.addEventListener("fetch", (event) => {
  // pass-through
});
