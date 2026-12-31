// Nejdřív síť (aby se projevily úpravy), bez signálu uložená kopie.
const PREFIX='bang-udalosti-',CACHE=PREFIX+'1';
const FILES=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "fonts/sancreek-latin-400-normal.woff2", "fonts/sancreek-latin-ext-400-normal.woff2", "fonts/vollkorn-latin-500-normal.woff2", "fonts/vollkorn-latin-ext-500-normal.woff2", "fonts/vollkorn-latin-700-normal.woff2", "fonts/vollkorn-latin-ext-700-normal.woff2", "fonts/vollkorn-latin-500-italic.woff2", "fonts/vollkorn-latin-ext-500-italic.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PREFIX)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const hit=()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}));
  if(e.request.url.includes('/fonts/')){e.respondWith(hit().then(r=>r||fetch(e.request)));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,k)))}return r}).catch(()=>hit().then(r=>r||Response.error())));
});
