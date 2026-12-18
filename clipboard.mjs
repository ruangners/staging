// Transport only. Caller must enforce the QA/staging clinical gate.
// Preserve both MIME types on objective copy or report failure; never silently downgrade.
export async function writeClipboard({plain,html},{clipboard=globalThis.navigator?.clipboard,ClipboardItemClass=globalThis.ClipboardItem,BlobClass=globalThis.Blob,doc=globalThis.document}={}){
 if(typeof plain!=='string'||!plain)return false;
 const rich=typeof html==='string'&&html.length>0;
 try{
  if(rich){await clipboard.write([new ClipboardItemClass({'text/plain':new BlobClass([plain],{type:'text/plain'}),'text/html':new BlobClass([html],{type:'text/html'})})]);}
  else await clipboard.writeText(plain);
  return true;
 }catch{}
 // Legacy path: select a real temporary textarea so the copy event can fire.
 // For rich data, success requires the event to write BOTH MIME types and execCommand to succeed.
 if(!doc?.body||typeof doc.execCommand!=='function')return false;
 const prior=doc.activeElement;let area,written=false,handler;
 try{
  area=doc.createElement('textarea');
  area.value=plain;area.style.cssText='position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  area.setAttribute('aria-label','Salin teks sementara');doc.body.append(area);area.focus();area.select();
  if(rich){
   handler=e=>{
    if(!e.clipboardData)return;
    e.preventDefault();
    try{e.clipboardData.setData('text/plain',plain);e.clipboardData.setData('text/html',html);written=true;}
    catch{written=false;}
   };
   doc.addEventListener('copy',handler,{once:true});
  }
  const accepted=doc.execCommand('copy')===true;
  return accepted&&(!rich||written);
 }catch{return false;}
 finally{
  if(handler)doc.removeEventListener('copy',handler);
  area?.remove();prior?.focus?.({preventScroll:true});
 }
}
