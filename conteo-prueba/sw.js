// Conteo Armor: guarda la página en el teléfono para que abra sin señal.
// No guarda conteos ni existencias (eso lo hace la página) y no toca lo que va a Google.
const PREFIJO='conteoprueba-', CACHE=PREFIJO+'1';
const BASE=['./','html5-qrcode.min.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PREFIJO)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url), base=new URL('./',self.location);
  if(e.request.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname)) return;
  const nav=e.request.mode==='navigate', clave=nav?base.href:u.origin+u.pathname;
  if(nav&&u.pathname!==base.pathname&&u.pathname!==base.pathname+'index.html') return;
  const guardada=()=>caches.open(CACHE).then(c=>c.match(clave));
  const red=fetch(e.request,nav?{cache:'no-cache'}:{}).then(async r=>{ if(r.ok&&!r.redirected&&r.type==='basic') await (await caches.open(CACHE)).put(clave,r.clone()); return r });
  e.waitUntil(red.catch(()=>{}));
  // Con señal, siempre la versión nueva. Si no responde en 5 segundos, la guardada.
  e.respondWith(new Promise((ok,no)=>{
    const t=setTimeout(()=>guardada().then(r=>r&&ok(r)),5000);
    red.then(async r=>{ clearTimeout(t); ok(r.ok?r:(await guardada())||r) },async x=>{ clearTimeout(t); const r=await guardada(); r?ok(r):no(x) });
  }));
});
