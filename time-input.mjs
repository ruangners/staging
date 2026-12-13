export const validTime=s=>typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s);
export function normalizeTime(s){s=String(s??'').trim();if(!s)return '';if(validTime(s))return s;const separated=s.match(/^(\d{1,2})[.:](\d{1,2})$/);if(separated){const h=Number(separated[1]),m=Number(separated[2]);return h<=23&&m<=59?`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`:null;}if(!/^\d{1,4}$/.test(s))return null;const h=Number(s.length<=2?s:s.slice(0,-2)),m=Number(s.length<=2?'0':s.slice(-2));return h<=23&&m<=59?`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`:null;}
export const minutes=s=>validTime(s)?Number(s.slice(0,2))*60+Number(s.slice(3)):NaN;
export function period(start,end,next=false){if(!validTime(start)||!validTime(end))return null;const a=minutes(start),b=minutes(end),overnight=next||b<a,d=b-a+(overnight?1440:0);return d>0&&d<=1440?{minutes:d,hours:d/60,overnight}:null;}
export function chronological(rows,mode='day',start=''){if(mode==='manual'||mode==='night'&&!validTime(start))return [...rows];const base=mode==='night'?minutes(start):0;const key=r=>validTime(r.time)?(minutes(r.time)-base+1440)%1440:Infinity;return [...rows].sort((a,b)=>key(a)-key(b));}

const escapeAttr=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// The separator is markup, never part of either editable segment. Canonical input
// preserves existing state/transfer APIs without duplicating clock parsing.
export function clockSegments(value){const raw=String(value??''),v=normalizeTime(raw);if(v!==null)return v?v.split(':'):['',''];const parts=raw.split(/[.:]/);return parts.length===2?parts:[raw,''];}
export function clockValue(h,m,commit=false){h=String(h);m=String(m);if(!h&&!m)return '';if(!/^\d{0,2}$/.test(h)||!/^\d{0,2}$/.test(m)||!h)return null;if(!m)return commit?normalizeTime(h):null;return normalizeTime(h+':'+m);}
export function timeMarkup(value,attrs,label='Jam'){
 const raw=String(value??''),[h,m]=clockSegments(raw),invalid=normalizeTime(raw)===null;
 return `<span class="rn-clock" data-clock role="group" aria-label="${escapeAttr(label)}"><input type="hidden" data-clock-value ${attrs} value="${escapeAttr(normalizeTime(raw)??raw)}"><input type="text" data-time-part="h" inputmode="numeric" autocomplete="off" aria-label="${escapeAttr(label)} — jam" aria-invalid="${invalid}" placeholder="JJ" value="${escapeAttr(h)}"><span class="rn-clock-colon" aria-hidden="true">:</span><input type="text" data-time-part="m" inputmode="numeric" autocomplete="off" aria-label="${escapeAttr(label)} — menit" aria-invalid="${invalid}" placeholder="MM" value="${escapeAttr(m)}"><small class="rn-clock-error" role="status" ${invalid?'':'hidden'}>Jam tidak valid (00:00–23:59).</small></span>`;
}
export function bindTimeInputs(root){
 const parts=w=>[w.querySelector('[data-time-part=h]'),w.querySelector('[data-time-part=m]')];
 function update(w,commit=false){const [h,m]=parts(w),raw=w.querySelector('[data-clock-value]'),error=w.querySelector('.rn-clock-error');const v=clockValue(h.value,m.value,commit),bad=v===null,complete=!!h.value&&!!m.value;const invalid=bad&&(commit||complete||!/^\d{0,2}$/.test(h.value)||!/^\d{0,2}$/.test(m.value)||Number(h.value)>23||Number(m.value)>59);error.hidden=!invalid;h.setAttribute('aria-invalid',String(invalid));m.setAttribute('aria-invalid',String(invalid));if(commit&&v){[h.value,m.value]=v.split(':');}const next=bad?h.value+':'+m.value:v;if(raw.value!==next){raw.value=next;raw.dispatchEvent(new Event('input',{bubbles:true}));raw.dispatchEvent(new Event('change',{bubbles:true}));}}
 function fullValue(v){return /^\d{3,4}$/.test(v)||/^\d{1,2}[.:]\d{1,2}$/.test(v);}
 function distribute(w,v){const [h,m]=parts(w),n=normalizeTime(v),p=n?n.split(':'):v.includes(':')||v.includes('.')?v.split(/[.:]/):[v.slice(0,-2),v.slice(-2)];[h.value,m.value]=p;m.focus();update(w);}
 root.addEventListener('input',e=>{const t=e.target;if(!t.dataset?.timePart)return;const w=t.closest('[data-clock]'),[h,m]=parts(w),v=t.value;if(fullValue(v)&&(t===h||/[.:]/.test(v))){distribute(w,v);return;}if(t===h&&/^\d{2}$/.test(v)&&Number(v)<=23){m.focus();m.select?.();}update(w);});
 root.addEventListener('keydown',e=>{const t=e.target;if(!t.dataset?.timePart)return;const w=t.closest('[data-clock]'),[h,m]=parts(w);if([':', '.'].includes(e.key)){e.preventDefault();m.focus();}else if(t===m&&e.key==='Backspace'&&!t.value){e.preventDefault();h.focus();}});
 root.addEventListener('paste',e=>{const t=e.target;if(!t.dataset?.timePart)return;const v=e.clipboardData?.getData('text')?.trim();if(!v||!fullValue(v))return;e.preventDefault();distribute(t.closest('[data-clock]'),v);});
 root.addEventListener('focusout',e=>{const w=e.target.closest?.('[data-clock]');if(w&&e.target.dataset?.timePart&&!w.contains(e.relatedTarget))update(w,true);});
}
