const C='octopath-v3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  const isPage=e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/sw.js');
  e.respondWith(fetch(e.request,isPage?{cache:'no-store'}:undefined).then(r=>{
    const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;
  }).catch(()=>caches.match(e.request)));
});
