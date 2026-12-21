// YAHYA GENIUS 3D — Service Worker (Phase 3: offline play)
// - Game code (html/mjs): network first, so your edits show up right away; cache is the offline fallback.
// - Three.js from the CDN and files in assets/: cache first (they never change), saved the first time they load.
// Bump CACHE_VERSION when you want every player to drop the old cache.
const CACHE_VERSION = 'yg3d-v20';
const CORE_CACHE = `${CACHE_VERSION}-core`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const CORE_FILES = [
  './',
  './index.html',
  './manifest.json',
  './fixed-step.mjs',
  './focus-room.mjs',
  './rival-ai.mjs',
  './lan-race.mjs',
  './race-results.mjs',
  './race-commentator.mjs',
  './driving-physics.mjs',
  './flight-physics.mjs',
  './victory-celebration.mjs',
  './ads.mjs',
  './privacy.html',
  './assets/cars-optimized/ferrari-sf90.glb',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './assets/audio/engines/loop_0.wav',
  './assets/audio/engines/loop_1.wav',
  './assets/audio/engines/loop_2.wav',
  './assets/audio/engines/loop_3.wav',
  './assets/audio/engines/loop_4.wav',
  './assets/audio/engines/loop_5.wav'
];

const CDN_FILES = [
  './vendor/three/build/three.module.js',
  './vendor/three/examples/jsm/loaders/DRACOLoader.js',
  './vendor/three/examples/jsm/loaders/GLTFLoader.js',
  './vendor/three/examples/jsm/utils/BufferGeometryUtils.js',
  './vendor/three/examples/jsm/libs/meshopt_decoder.module.js',
  // Draco decoder: the Ferrari (default car) is Draco-compressed, so these are needed to load it offline.
  './vendor/three/examples/jsm/libs/draco/draco_wasm_wrapper.js',
  './vendor/three/examples/jsm/libs/draco/draco_decoder.wasm',
  './vendor/three/examples/jsm/libs/draco/draco_decoder.js'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const core = await caches.open(CORE_CACHE);
    // One missing file must not break the install, so each file is added on its own.
    await Promise.all(CORE_FILES.map(url => core.add(url).catch(() => {})));
    const runtime = await caches.open(RUNTIME_CACHE);
    await Promise.all(CDN_FILES.map(url => runtime.add(url).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => !name.startsWith(CACHE_VERSION)).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

function isCacheFirst(url) {
  if (url.hostname === 'cdn.jsdelivr.net') return true;
  return url.origin === self.location.origin && url.pathname.includes('/assets/');
}

async function cacheFirst(request) {
  const cached = await caches.match(request, { ignoreSearch: false });
  if (cached) return cached;
  const response = await fetch(request);
  if (response && (response.ok || response.type === 'opaque')) {
    const cache = await caches.open(RUNTIME_CACHE);
    cache.put(request, response.clone()).catch(() => {});
  }
  return response;
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      const cache = await caches.open(CORE_CACHE);
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch (error) {
    // Offline: same file, with or without the ?v= version tag.
    const cached = await caches.match(request) || await caches.match(request, { ignoreSearch: true });
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const page = await caches.match('./index.html');
      if (page) return page;
    }
    throw error;
  }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // LAN race and voice chat use live sockets/APIs: never cache them.
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.origin === self.location.origin && /^\/(health|race|voice)\b/.test(url.pathname)) return;
  if (request.headers.has('range')) return; // audio/video range requests go straight to the network
  if (isCacheFirst(url)) {
    event.respondWith(cacheFirst(request));
  } else if (url.origin === self.location.origin) {
    event.respondWith(networkFirst(request));
  }
});
