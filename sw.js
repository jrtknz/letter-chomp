/* Keeps a copy of the game on the device so it runs with no internet.
   When you replace index.html with a newer version, change the name below (v8 -> v9) so devices fetch it. */
const CACHE='letter-chomp-v9';
const FILES=['./','index.html','clips.js','hand.js','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(
    caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html')))
  );
});
