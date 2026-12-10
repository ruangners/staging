const kinds=['askep','accreditation','calculator','professional'];
const valid=(x,validate)=>x&&kinds.includes(x.kind)&&typeof x.id==='string'&&validate(x.kind,x.id);
export function normalizeRecent(input,validate){const seen=new Set();return (Array.isArray(input)?input:[]).filter(x=>valid(x,validate)).filter(x=>{const key=x.kind+':'+x.id;if(seen.has(key))return false;seen.add(key);return true}).map(({kind,id})=>({kind,id})).slice(0,36)}
// Pre-R3 lists have no cross-module timestamps. Interleave without inventing dates.
export function migrateRecent(existing,lists,validate){if(Array.isArray(existing))return normalizeRecent(existing,validate);const out=[];for(let i=0;i<12;i++)for(const kind of kinds){const id=lists[kind]?.[i];if(id)out.push({kind,id})}return normalizeRecent(out,validate)}
export function touchRecent(entries,kind,id,validate){return normalizeRecent([{kind,id},...entries],validate)}
export function filterOrder(items,filter,favorites,recent,key){if(filter==='all')return items;const map=new Map(items.map(x=>[key(x),x]));return [...(filter==='favorites'?favorites:recent)].map(x=>map.get(x)).filter(Boolean)}
export function libraryTabs(filter,cmd){return `<div class="ac-tabs ac-filters library-filters" role="group" aria-label="Filter katalog">${[['all','Semua'],['favorites','Favorit'],['recent','Terakhir dibuka']].map(([v,n])=>`<button type="button" data-cmd="${cmd}" data-value="${v}" aria-pressed="${filter===v}" class="${filter===v?'primary':''}">${n}</button>`).join('')}</div>`}
