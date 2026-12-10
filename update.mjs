// Display guidance only. No automatic refresh, no skipWaiting and no access to patient data.
export async function setupUpdates({navigatorObject=globalThis.navigator,windowObject=globalThis.window,documentObject=globalThis.document,notify=()=>{}}={}){
 const sw=navigatorObject?.serviceWorker;if(!sw)return null;
 let shown=false;
 const announce=()=>{if(shown)return;shown=true;const notice=documentObject?.getElementById?.('update-notice');if(notice)notice.hidden=false;else notify('Pembaruan tersedia. Selesaikan pekerjaan, akhiri sesi, lalu tutup seluruh tab Ruang Ners sebelum membuka kembali.');};
 if(sw.controller&&sw.controller.scriptURL!==new URL('./sw.js',documentObject.baseURI).href)notify('Service worker produksi lama terdeteksi. Gunakan profil browser khusus staging untuk pengujian offline.');
 const registration=await sw.register('./sw.js',{type:'module',scope:'./',updateViaCache:'none'});
 const checkWaiting=()=>{if(registration.waiting&&sw.controller)announce();};
 checkWaiting();
 const watch=()=>{const worker=registration.installing;if(!worker)return;worker.addEventListener('statechange',()=>{if(worker.state==='installed'&&sw.controller)announce();});};
 registration.addEventListener('updatefound',watch);watch();
 const check=()=>{if(navigatorObject.onLine!==false)Promise.resolve(registration.update()).then(checkWaiting).catch(()=>{});};
 windowObject?.addEventListener?.('online',check);
 documentObject?.addEventListener?.('visibilitychange',()=>{if(documentObject.visibilityState==='visible')check();});
 check();return registration;
}
