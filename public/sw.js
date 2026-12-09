// The service worker: it makes Read The Globe installable, and opens it without a connection.
// It keeps only the app itself (the pages, their scripts and styles, the map, the icons). The reader's books come
// from Supabase on every visit and are never cached here, so offline the app opens but can't load them.

// a new name drops every older cache once this worker takes over; change it when the caching below changes
const CACHE = 'rtg-v1';

// the page every route can be drawn from: offline, an address never visited opens it
const SHELL = '/';

// files with a hash in their name never change, so a cached copy is always right
const HASHED = /^\/assets\//;

// files that keep their name: the cached copy shows at once, and a fresh one is fetched for next time
const KEPT =
  /^\/(countries-50m\.json|theme\.js|static-page\.js|favicon\.(svg|ico)|site\.webmanifest|(apple-touch-)?icon[\w-]*\.png)$/;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.add(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => name !== CACHE)
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

// a page: from the network, so a new version shows at once; when the network fails, the copy kept from the last
// visit to that address (public pages are rendered at build time, each with its own HTML), else the shell
const page = async (request) => {
  const cache = await caches.open(CACHE);

  try {
    const response = await fetch(request);

    if (response.ok) await cache.put(request, response.clone());

    return response;
  } catch {
    return (
      (await cache.match(request, { ignoreSearch: true })) ??
      (await cache.match(SHELL)) ??
      Response.error()
    );
  }
};

// a hashed file: from the cache when it's there, else fetched once and kept
const hashed = async (request) => {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);

  if (cached) return cached;
  const response = await fetch(request);

  if (response.ok) await cache.put(request, response.clone());

  return response;
};

// a named file: the cached copy at once, while a fresh one replaces it in the background
const kept = async (request, event) => {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);

  const fresh = fetch(request).then(async (response) => {
    if (response.ok) await cache.put(request, response.clone());

    return response;
  });

  if (cached) {
    event.waitUntil(fresh.catch(() => undefined));

    return cached;
  }

  return fresh;
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // other sites (Supabase, Google Fonts) and anything but a read go straight to the network
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') event.respondWith(page(request));
  else if (HASHED.test(url.pathname)) event.respondWith(hashed(request));
  else if (KEPT.test(url.pathname)) event.respondWith(kept(request, event));
});
