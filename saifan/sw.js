'use strict';
const CACHE_NAME = 'math-sprout-shell-v4';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './pwa.js',
  './games/raindrops.html',
  './games/chalkboard-challenge.html',
  './games/lost-in-migration.html',
  './games/memory-matrix.html',
  './assets/icons/app-icon-192.png',
  './assets/icons/app-icon-512.png',
  './assets/images/chalkboard-challenge-card.png',
  './assets/images/lost-in-migration-card.png',
  './assets/images/memory-matrix-card.png',
  './assets/images/chalkboard-challenge-hero.webp',
  './assets/images/lost-in-migration-hero.webp',
  './assets/images/memory-matrix-hero.webp',
  './assets/audio/start.wav',
  './assets/audio/correct.wav',
  './assets/audio/wrong.wav',
  './assets/audio/miss.wav',
  './assets/audio/level-up.wav',
  './assets/audio/game-over.wav',
  './assets/audio/click.wav'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(request).then(cached => {
    if (cached) return cached;
    return fetch(request).then(response => {
      if (response && response.ok && (request.destination === 'document' || request.destination === 'image' || request.destination === 'script' || request.destination === 'style' || request.destination === 'audio')) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(() => {
      if (request.mode === 'navigate') return caches.match('./index.html');
      throw new Error('This resource is not available offline.');
    });
  }));
});
