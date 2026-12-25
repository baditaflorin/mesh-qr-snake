// Keeps one copy of the app on the phone, so that it also opens in flight mode.
// With internet the page always comes from the network, never from this copy.
const CACHE = "mesh-qr-snake";
const PAGE = self.registration.scope;

/** Save the page and the files it names, and forget the files of older versions. */
async function keepCopy() {
  const cache = await caches.open(CACHE);
  const page = await fetch(PAGE, { cache: "no-cache" });
  if (!page.ok) return;
  const html = await page.clone().text();
  const files = [...html.matchAll(/(?:src|href)="([^"]*\/assets\/[^"]+)"/g)].map(
    (match) => new URL(match[1], PAGE).href,
  );
  await cache.addAll(files);
  await cache.put(PAGE, page);
  for (const { url } of await cache.keys()) {
    if (url !== PAGE && !files.includes(url)) await cache.delete(url);
  }
}

async function fromCopy(url) {
  return (await caches.match(url, { cacheName: CACHE })) ?? Response.error();
}

self.addEventListener("install", (event) => event.waitUntil(keepCopy()));

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(PAGE)) return;
  const online = fetch(request);
  if (request.mode === "navigate") {
    event.waitUntil(online.then(keepCopy).catch(() => undefined));
    event.respondWith(online.catch(() => fromCopy(PAGE)));
  } else {
    event.respondWith(online.catch(() => fromCopy(request.url)));
  }
});
