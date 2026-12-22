/* Cache simples para uso offline. Aumente a versão ao publicar mudanças. */
const CACHE = "calculadora-studio-v14";
const FILES = [
  "./",
  "index.html",
  "guia.html",
  "css/guide.css",
  "manifest.webmanifest",
  "css/tokens.css",
  "css/base.css",
  "css/layout.css",
  "css/calculator.css",
  "css/tools.css",
  "css/history.css",
  "css/responsive.css",
  "js/core/engine.js",
  "js/core/tools.js",
  "js/ui/state.js",
  "js/ui/display.js",
  "js/ui/calculator.js",
  "js/ui/keys.js",
  "js/ui/modes.js",
  "js/ui/history.js",
  "js/ui/tools-panel.js",
  "js/ui/theme.js",
  "js/ui/menu.js",
  "js/app.js",
  "assets/fonts/ibm-plex-mono-latin-400-normal.woff2",
  "assets/fonts/ibm-plex-mono-latin-500-normal.woff2",
  "assets/fonts/ibm-plex-sans-latin-400-normal.woff2",
  "assets/fonts/ibm-plex-sans-latin-600-normal.woff2",
  "assets/icons/apple-touch-icon.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/logo.svg",
  "assets/icons/maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then((hit) => hit || fetch(event.request)));
});
