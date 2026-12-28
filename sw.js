/**
 * CARTOGRAFFECT : Service Worker (PWA & Offline Scientific Archive)
 * version_modele    : 3.0.0 (noyau théorique & compendium formel Lean 4 — data/site-payload.json)
 * version_interface : 3.16.0-sober (release d'interface web & cache PWA, indépendante de version_modele)
 * License: AGPL-3.0-or-later
 */

const SW_VERSION = Object.freeze({
  version_modele: '3.0.0',
  version_interface: '3.16.0-sober'
});

const CACHE_NAME = `cartograffect-v${SW_VERSION.version_interface}`;

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './syntheses.html',
  './moteur-predictif.html',
  './noyau-affectif.html',
  './matrice-affective.html',
  './taxonomie-affective.html',
  './mentions-legales.html',
  './voyage.html',
  './assets/styles.min.css',
  './style.css',
  './css/editorial-sober.css',
  './css/syntheses.css',
  './css/origines.css',
  './css/parcours.css',
  './script.js',
  './js/origines/originesData.js',
  './js/origines/AuthorPortraitCard.js',
  './js/origines/StoneThoughtExperiment.js',
  './js/origines/CoffeeLoopSimulator.js',
  './js/origines/CartesianBayesianCards.js',
  './js/origines/OriginsSection.js',
  './js/encyclopedia_home.js',
  './assets/diagrams/scene-01-sursaut.svg',
  './assets/diagrams/scene-02-elan.svg',
  './assets/diagrams/scene-03-apaisement.svg',
  './assets/diagrams/scene-04-cafe-amer.svg',
  './js/syntheses.js',
  './js/compendium_payload.js',
  './js/i18n.js',
  './cartograffect_model.js',
  './cartograffect_theory.js',
  './js/tableau1b_data.js',
  './js/taxonomy_unified_explorer.js',
  './voyage.css',
  './voyage.js',
  './command_palette.js',
  './corpus_system.js',
  './data/site-payload.json',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        PRECACHE_ASSETS.map((url) =>
          cache.add(url).catch(() => null)
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => name.startsWith('cartograffect-') && name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never serve cached assets in local preview environments
  if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') {
    return;
  }

  const isFreshAsset =
    req.mode === 'navigate' ||
    /\.(?:html|js|css|json|pdf)$/i.test(url.pathname);

  if (isFreshAsset) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true }).then((cached) => {
            if (cached) return cached;
            if (req.mode === 'navigate') {
              return caches.match('./index.html', { ignoreSearch: true }).then((home) => home || Response.error());
            }
            return Response.error();
          })
        )
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => Response.error());
    })
  );
});
