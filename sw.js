import {APP_CONFIG} from './config.mjs';
// RC15 R7 — revalidate the shell and clinical modules together.
const scope=new URL(self.registration.scope);
if(scope.pathname!==APP_CONFIG.basePath)throw Error('Invalid staging worker scope');
const prefix='rn-staging::'+encodeURIComponent(scope.href)+'::';
const CACHE=prefix+APP_CONFIG.buildId;
const CORE=['./mmt-learn.mjs','./assets/images/mmt/ankle.webp','./assets/images/mmt/elbow.webp','./assets/images/mmt/hip.webp','./assets/images/mmt/knee.webp','./assets/images/mmt/shoulder.webp','./assets/images/mmt/wrist.webp','./assets/audio/ATTRIBUTION.txt','./assets/audio/coarse-crackles.mp3','./assets/audio/fine-crackles.mp3','./assets/audio/normal.mp3','./assets/audio/pleural-rub.mp3','./assets/audio/rhonchi.mp3','./assets/audio/stridor.mp3','./assets/audio/wheezing.mp3','./','./index.html','./style.css','./polish.css','./app.mjs','./config.mjs','./storage.mjs','./core.mjs','./clinical-review.mjs','./clipboard.mjs','./time-input.mjs','./enhancement-data.mjs','./enhancement-engine.mjs','./audio-data.mjs','./assessment.mjs','./manifest.webmanifest','./data/catalog.json','./assets/rn-mark.png','./assets/rn-logo.png','./assets/icon-192.png','./assets/icon-512.png','./assets/mascot-main.webp','./assets/rsud-mark.png','./update.mjs','./calculator.mjs','./calculator-engine.mjs','./calculator-data.mjs','./calculator.css','./professional.css','./professional.mjs','./professional-data.mjs','./reminder-data.mjs','./reminders.mjs','./pwa-install.mjs','./pwa-install.css','./r3.css','./library-ui.mjs','./accreditation.mjs','./accreditation.css','./data/accreditation-data.mjs','./assets/images/posters/v6/5-momen-kebersihan-tangan.webp','./assets/images/posters/v6/6-langkah-kebersihan-tangan.webp','./assets/images/posters/v6/7-benar-pemberian-obat.webp','./assets/images/posters/v6/apar-metode-pass.webp','./assets/images/posters/v6/bhd-dewasa.webp','./assets/images/posters/v6/cara-menggunakan-apar.webp','./assets/images/posters/v6/code-red-pembagian-helm.webp','./assets/images/posters/v6/high-alert-lasa-elektrolit.webp','./assets/images/posters/v6/identifikasi-dua-identitas.webp','./assets/images/posters/v6/memakai-dan-melepas-apd.webp','./assets/images/posters/v6/pemilahan-limbah-rs.webp','./assets/images/posters/v6/pencegahan-pasien-jatuh.webp','./assets/images/posters/v6/sbar-tulis-baca-konfirmasi.webp','./assets/images/posters/v6/spill-kit-cairan-tubuh.webp','./assets/images/posters/v6/tertusuk-jarum-pajanan-darah.webp','./assets/images/posters/v6/thumb/5-momen-kebersihan-tangan.webp','./assets/images/posters/v6/thumb/6-langkah-kebersihan-tangan.webp','./assets/images/posters/v6/thumb/7-benar-pemberian-obat.webp','./assets/images/posters/v6/thumb/apar-metode-pass.webp','./assets/images/posters/v6/thumb/bhd-dewasa.webp','./assets/images/posters/v6/thumb/cara-menggunakan-apar.webp','./assets/images/posters/v6/thumb/code-red-pembagian-helm.webp','./assets/images/posters/v6/thumb/high-alert-lasa-elektrolit.webp','./assets/images/posters/v6/thumb/identifikasi-dua-identitas.webp','./assets/images/posters/v6/thumb/memakai-dan-melepas-apd.webp','./assets/images/posters/v6/thumb/pemilahan-limbah-rs.webp','./assets/images/posters/v6/thumb/pencegahan-pasien-jatuh.webp','./assets/images/posters/v6/thumb/sbar-tulis-baca-konfirmasi.webp','./assets/images/posters/v6/thumb/spill-kit-cairan-tubuh.webp','./assets/images/posters/v6/thumb/tertusuk-jarum-pajanan-darah.webp','./assets/images/posters/v6/thumb/transfusi-darah-aman.webp','./assets/images/posters/v6/transfusi-darah-aman.webp'];
const url=x=>new URL(x,scope).href;
const core=new Set(CORE.map(url));
// Atomic cache population. Never skipWaiting: a new build must not take over a
// live documentation session, or serve a mixture of old and new modules.
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(CORE.map(x=>new Request(url(x),{cache:'reload'})));
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys()){
  if(k===CACHE)continue;
  if(k.startsWith(prefix)){await caches.delete(k);continue;}
 }
 // First install may control the already-loaded new page; activation occurs only
 // once previous controlled clients are gone (no forced activation messages).
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);if(u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 const key=e.request.mode==='navigate'?url('./index.html'):u.href;
 if(e.request.mode!=='navigate'&&!core.has(key))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);const r=await c.match(key);if(r&&u.pathname.endsWith('.mp3')&&e.request.headers.get('range')){
 const data=await r.arrayBuffer(),size=data.byteLength,m=/^bytes=(\d*)-(\d*)$/.exec(e.request.headers.get('range'));let a,b;
 if(m&&(m[1]||m[2])){a=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));b=m[1]&&m[2]?Math.min(size-1,Number(m[2])):size-1;}
 if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<0||a>=size||a>b)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${size}`}});
 return new Response(data.slice(a,b+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(b-a+1),'Content-Range':`bytes ${a}-${b}/${size}`}});
 }return r||new Response('Cache staging tidak lengkap. Selesaikan sesi dan buka ulang secara online.',{status:503});})());
});
