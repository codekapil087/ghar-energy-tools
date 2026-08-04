const CACHE_NAME = "ghar-energy-tools-v4";
const APP_SHELL = [
  "/",
  "/calculators/",
  "/faqs/",
  "/download/",
  "/offline/",
  "/privacy/",
  "/disclaimer/",
  "/methodology/",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/tools/electricity-bill/",
  "/tools/appliance-cost/",
  "/tools/ceiling-fan-cost/",
  "/tools/refrigerator-cost/",
  "/tools/water-pump-cost/",
  "/tools/lighting-cost/",
  "/tools/air-cooler-cost/",
  "/tools/induction-cooktop-cost/",
  "/tools/washing-machine-cost/",
  "/tools/standby-power-cost/",
  "/tools/solar-system-size/",
  "/tools/solar-generation/",
  "/tools/solar-payback/",
  "/tools/rooftop-solar-area/",
  "/tools/solar-subsidy/",
  "/tools/inverter-va/",
  "/tools/battery-capacity/",
  "/tools/battery-backup/",
  "/tools/ac-tonnage/",
  "/tools/ac-running-cost/",
  "/tools/ev-charging-cost/",
  "/tools/geyser-cost/",
  "/tools/solar-inverter-generator/"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          APP_SHELL.map((path) =>
            cache.add(new Request(path, { cache: "reload" }))
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          return (
            (await caches.match(request)) ||
            (await caches.match("/offline/")) ||
            Response.error()
          );
        })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const fetched = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached || Response.error());

      return cached || fetched;
    })
  );
});
