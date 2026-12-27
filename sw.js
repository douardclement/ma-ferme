// Hors connexion : la page vient du réseau quand il répond, sinon de la copie gardée sur le téléphone.
// no-cache : GitHub fait garder la page 10 minutes, on redemande donc toujours la dernière version.
const C='ferme-1',F=['./','manifest.webmanifest','icons/icone-192.png','icons/icone-512.png','fonts/baloo-600.woff2','fonts/baloo-800.woff2','fonts/nunito-400.woff2','fonts/nunito-700.woff2','fonts/nunito-800.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ferme-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
 if(q.mode=='navigate'){e.respondWith((async()=>{const c=await caches.open(C),t=new AbortController(),m=setTimeout(()=>t.abort(),4000);try{const r=await fetch(q.url,{cache:'no-cache',signal:t.signal,credentials:'same-origin'});if(r.ok&&!r.redirected&&(r.headers.get('content-type')||'').includes('text/html'))await c.put('./',r.clone());return r}catch{return await c.match('./')||Response.error()}finally{clearTimeout(m)}})());return}
 e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
