const CACHE = "selfcare-studio-5.0";
// 5.0: Die eingebaute Stimme hat einen eigenen Speicher, benannt nach ihrem Inhalt – er übersteht App-Updates und wird nur
// ersetzt, wenn sich die Aufnahmen ändern (aus Ringzeit Teil 111). Der Name passt zu VOICE_V in index.html.
const VCACHE = "selfcare-studio-voice-f247f6b858";
const CORE = ["./", "./index.html", "./installieren.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./fonts/outfit.woff2", "./fonts/bodoni-moda.woff2", "./fonts/bodoni-moda-italic.woff2"];
// Die Dateien einer neuen Version direkt vom Server, nicht aus dem HTTP-Speicher des Browsers (GitHub Pages hält Seiten 10 Minuten).
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((f) => new Request(f, { cache: "no-cache" }))))); });
self.addEventListener("message", (e) => { if (e.data && e.data.type === "skip") self.skipWaiting(); });
// Nur eigene Caches aufräumen: Auf dnsmaur1992.github.io liegen auch Ringzeit und Ringzeit Dev (gleiche Herkunft, gemeinsamer Cache-Speicher).
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => (k.startsWith("selfcare-studio-") || k.startsWith("satzwerk")) && k !== CACHE && k !== VCACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return;
  const url = new URL(r.url);
  if (url.origin !== location.origin) return;
  if (r.mode === "navigate") {
    const key = url.pathname.endsWith("installieren.html") ? "./installieren.html" : "./index.html";
    // Am HTTP-Speicher des Browsers vorbei: Ein Update ist gleich nach dem Neuladen da; offline die gespeicherte Fassung.
    e.respondWith(fetch(url.href, { cache: "no-cache", credentials: "same-origin" }).then((res) => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then((x) => x.put(key, c)); return res; } return caches.match(key).then((hit) => hit || res); }).catch(() => caches.match(key)));
    return;
  }
  // Eingebaute Stimme (voice/<Stimme>.json|bin?v=<Prüfsumme>): aus ihrem eigenen Speicher.
  if (url.pathname.includes("/voice/")) {
    e.respondWith(caches.open(VCACHE).then((c) => c.match(r).then((hit) => hit || fetch(r).then((res) => { if (res && res.ok) c.put(r, res.clone()); return res; }))));
    return;
  }
  // Botschaften: immer zuerst frisch holen, damit neue Texte ankommen; offline aus dem Speicher.
  if (url.pathname.endsWith("/botschaften.js")) {
    e.respondWith(fetch(r).then((res) => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then((x) => x.put(r, c)); } return res; }).catch(() => caches.match(r)));
    return;
  }
  e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then((res) => { if (res.ok || res.type === "opaque") { const c = res.clone(); caches.open(CACHE).then((x) => x.put(r, c)); } return res; })));
});
