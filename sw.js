// keeps the whole app on the device so it opens with no network
const C='toeic-f59b78d262',F=["./", "manifest.webmanifest", "icon-180.png", "icon-512.png", "fonts/ibm-plex-sans-thai-thai-400-normal.woff2", "fonts/ibm-plex-sans-thai-latin-400-normal.woff2", "fonts/ibm-plex-sans-thai-thai-500-normal.woff2", "fonts/ibm-plex-sans-thai-latin-500-normal.woff2", "fonts/ibm-plex-sans-thai-thai-700-normal.woff2", "fonts/ibm-plex-sans-thai-latin-700-normal.woff2"];
// the host may still hand out the previous page for some minutes: refuse it, and the browser tries again on the next open
async function fill(){
  const got=await Promise.all(F.map(async f=>{
    const r=await fetch(f+'?v=f59b78d262',{cache:'reload'});if(!r.ok)throw Error(f);
    if(f==='./'&&!(await r.clone().text()).includes('<!--build f59b78d262-->'))throw Error('old page');
    return[f,r];
  }));
  const c=await caches.open(C);for(const[f,r]of got)await c.put(f,r);
}
addEventListener('install',e=>e.waitUntil(fill().then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('toeic-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||fetch(e.request)));
});
