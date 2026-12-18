import {balance,strength} from './enhancement-engine.mjs';
import {nortonRisk} from './assessment.mjs';
import {byTool} from './calculator-data.mjs';
export const visibleFields=(t,v)=>t.fields.filter(f=>!f.when||v[f.when[0]]===f.when[1]);
const fail=error=>({ok:false,error});
const fmt=(n,p=2)=>Number(n.toFixed(p)).toString().replace('.',',');
const docNum=(n,p=2)=>Number(n.toFixed(p)).toLocaleString('id-ID',{maximumFractionDigits:p});
const inputNum=n=>n.toLocaleString('id-ID',{maximumFractionDigits:20});
const result=(value,detail,text,extra={})=>({ok:true,value,detail,text,...extra});
function decimalFraction(input){
 const [whole, fraction='']=String(input).trim().replace(',','.').split('.');
 return [BigInt((whole+fraction)||'0'),10n**BigInt(fraction.length)];
}
function bmiCategory(weight,height){
 const [w,ws]=decimalFraction(weight),[h,hs]=decimalFraction(height);
 const numerator=w*100000n*hs*hs, denominator=ws*h*h;
 for(const [threshold,label] of [[185n,'Berat badan kurang'],[230n,'Normal'],[250n,'Overweight'],[300n,'Obesitas I']]){
  if(numerator<threshold*denominator)return label;
 }
 return 'Obesitas II';
}
const total=(v,keys)=>keys.reduce((s,k)=>s+Number(v[k]),0);
export const ABG_CO2_SOLUBILITY=0.03; // mmol/L/mmHg, Henderson–Hasselbalch
export const ABG_PH_QA_TOLERANCE=0.06; // pH units; app input consistency only, not a Merck clinical threshold
export const calculatedPH=(co2,hco3)=>6.1+Math.log10(hco3/(ABG_CO2_SOLUBILITY*co2));
export function calculate(id,raw={}){
 if(id==='balance')return balance(raw);if(id==='strength')return strength(raw);
 const t=byTool(id);if(!t||t.status!=='qa')return fail('Instrumen belum tersedia.');
 const v={};for(const f of visibleFields(t,raw)){const x=raw[f.key];if(x===undefined||x===null||String(x).trim()===''){if(f.optional)continue;return fail('Lengkapi '+f.label+'.');}if(f.type==='select'){if(!f.options.some(o=>o[0]===String(x)))return fail('Pilihan tidak valid: '+f.label);v[f.key]=String(x);}else if(f.type==='text'){const text=String(x).trim();if(text.length>120||/[\r\n]/.test(text))return fail('Nama cairan tidak valid.');v[f.key]=text;}else{const s=String(x).trim().replace(',','.');if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(s))return fail('Angka tidak valid: '+f.label);const a=Number(s);if(!Number.isFinite(a)||a<f.min||a>f.max||(f.step===1&&!Number.isInteger(a)))return fail('Nilai di luar batas input: '+f.label);v[f.key]=a;}}
 const {volume,hours,minutes,drops,factor}=v, duration=(hours||0)*60+(minutes||0);let a,b,detail;const fluid=v.fluid==='Lainnya'?v.fluidOther:v.fluid;const prefix=fluid?fluid+'; ':'';const durText=n=>{const m=Math.round(n);return [Math.floor(m/60)?Math.floor(m/60)+' jam':'',m%60?m%60+' menit':''].filter(Boolean).join(' ')||'0 menit'};
 if(['drip','volume','pump'].includes(id)&&duration<=0)return fail('Durasi harus lebih dari nol.');
 switch(id){
 case 'drip':a=volume*Number(factor)/duration;return result(Math.round(a)+' tpm','Nilai teoritis: '+fmt(a,3)+' tpm. Laju teoritis '+fmt(volume*60/duration)+' mL/jam. Periksa bila pembulatan menjadi 0.',`Hasil perhitungan infus: ${Math.round(a)} tpm (teoritis ${fmt(a,3)} tpm; volume ${volume} mL; durasi ${durText(duration)}; faktor ${factor} tetes/mL)`,{number:a,note:'B2/infusion',documentationText:`${prefix}volume ${inputNum(volume)} cc, ${Math.round(a)} tpm, ${docNum(volume*60/duration)} cc/jam`});
 case 'volume':a=drops*duration/Number(factor);return result(fmt(a)+' mL','Volume hasil perhitungan, bukan volume terukur.',`Hasil perhitungan volume infus: ${fmt(a)} mL`,{number:a,note:'B2/infusion',documentationText:`${prefix}volume hitung ${docNum(a)} cc, ${inputNum(drops)} tpm, ${docNum(a*60/duration)} cc/jam; durasi ${durText(duration)}`});
 case 'duration':a=volume*Number(factor)/drops;return result(Math.floor(Math.round(a)/60)+' jam '+Math.round(a)%60+' menit',fmt(a)+' menit sebelum pembulatan durasi.',`Hasil perhitungan durasi infus: ${fmt(a)} menit`,{number:a,note:'B2/infusion',documentationText:`${prefix}volume ${inputNum(volume)} cc, ${inputNum(drops)} tpm, ${docNum(drops*60/Number(factor))} cc/jam; durasi hitung ${durText(a)}`});
 case 'pump':a=volume*60/duration;return result(fmt(a)+' mL/jam','Laju volumetrik teoritis.',`Hasil perhitungan laju infus: ${fmt(a)} mL/jam`,{number:a,note:'B2/infusion',documentationText:`${prefix}volume ${inputNum(volume)} cc, ${docNum(a)} cc/jam; durasi ${durText(duration)}`});
 case 'norton':a=total(v,t.fields.map(f=>f.key));return result(`${a}/20`,a<=14?'Berisiko menurut ambang AHRQ ≤14.':'Di atas ambang AHRQ; tidak menyingkirkan risiko.',`Hasil skor Norton: ${a}/20 — ${nortonRisk(a)}`,{number:a,patch:{'INST/norton-score':String(a),'INST/norton-risk':nortonRisk(a)}});
 case 'douglas':a=[[17,27,36],[14,15,30],[7,10,20]].map(([m,p,t])=>(m*v.minimal+p*v.partial+t*v.total)/100);const low=v.minimal+3*v.partial+5*v.total,high=2*v.minimal+4*v.partial+6*v.total;detail=`${v.minimal+v.partial+v.total} pasien. Beban berdasarkan perhitungan ${low}–${high} jam per 24 jam. Simulasi pembulatan ke atas per shift: ${a.map(Math.ceil).join(" / ")}. Bukan standar staffing.`;return result(`Pagi ${fmt(a[0])} · Sore ${fmt(a[1])} · Malam ${fmt(a[2])}`,detail,`Douglas: minimal ${v.minimal}, partial ${v.partial}, total ${v.total} pasien; hasil perhitungan kebutuhan perawat: pagi ${fmt(a[0])}, sore ${fmt(a[1])}, malam ${fmt(a[2])}; beban ${low}–${high} jam/24 jam. Simulasi pembulatan ke atas: ${a.map(Math.ceil).join(" / ")}; bukan standar staffing.`,{numbers:a,workload:[low,high],rounded:a.map(Math.ceil)});
 case 'gcs':{const nt=[v.e,v.v,v.motor].includes('NT'),s=`E${v.e}V${v.v}M${v.motor}`;a=nt?null:total(v,['e','v','motor']);const val=s+(nt?'':` (${a})`);return result(val,nt?'Komponen tidak dapat dinilai; total tidak dihitung.':'Laporkan setiap komponen, bukan hanya total.',`Hasil GCS: ${val}`,{number:a,patch:{'B3/gcs':val}});}
 case 'rass':a=Number(v.score);return result((a>0?'+':'')+a,t.fields[0].options.find(o=>o[0]===v.score)[1],`Hasil RASS: ${t.fields[0].options.find(o=>o[0]===v.score)[1]}`,{number:a,patch:{'B3/sedation':String(a)}});
 case 'map':if(v.sbp<v.dbp)return fail('Sistolik tidak boleh kurang dari diastolik.');a=(v.sbp+2*v.dbp)/3;return result(fmt(a,1)+' mmHg','Dihitung berdasarkan TD '+v.sbp+'/'+v.dbp+' mmHg.',`MAP hitung: ${fmt(a,1)} mmHg (TD ${v.sbp}/${v.dbp} mmHg)`,{number:a,patch:{'B2/map':`TD ${inputNum(v.sbp)}/${inputNum(v.dbp)} mmHg; MAP hitung ${docNum(a,1)} mmHg`}});
 case 'bmi':a=v.weight/(v.height/100)**2;b=bmiCategory(raw.weight,raw.height);return result(fmt(a,2)+' kg/m²',b+' — kategori menggunakan nilai sebelum pembulatan.',`Hasil perhitungan IMT: ${fmt(a,2)} kg/m² (${b}; BB ${inputNum(v.weight)} kg, TB ${inputNum(v.height)} cm)`,{number:a,category:b,patch:{'B5/bmi':`BB ${inputNum(v.weight)} kg; TB ${inputNum(v.height)} cm; IMT hitung ${fmt(a,2)} kg/m² (${b})`}});
 case 'osm':a=2*v.na+v.glucose/18;b=a+v.nitrogen/(v.kind==='bun'?2.8:6);detail=v.measured!==undefined?`Osmolalitas terukur ${fmt(v.measured,1)} mOsm/kg; gap ${fmt(v.measured-b,1)} mOsm/kg.`:'Osmolalitas total serum hitung; bukan hasil pengukuran laboratorium.';return result(fmt(b,1)+' mOsm/kg (total hitung)',detail,`Na ${inputNum(v.na)} mmol/L; glukosa ${inputNum(v.glucose)} mg/dL; ${v.kind==='bun'?'BUN':'ureum'} ${inputNum(v.nitrogen)} mg/dL\nOsmolalitas total hitung ${fmt(b,1)} mOsm/kg${v.measured!==undefined?'; osmolalitas terukur '+inputNum(v.measured)+' mOsm/kg; gap '+docNum(v.measured-b,1)+' mOsm/kg':''}`,{number:b,support:true,bloodKind:'osm'});
 case 'abg':{
 const {ph,co2,hco3,na,cl,serumHco3,albumin,normalGap}=v;
 // Data consistency check, separate from the Merck compensation algorithm; tolerance is an engineering QA rule.
 const expected=calculatedPH(co2,hco3);if(Math.abs(expected-ph)>ABG_PH_QA_TOLERANCE+1e-10)return fail(`Nilai AGD tidak konsisten: pH terhitung ${fmt(expected,3)}. Periksa satuan dan sampel (koefisien CO₂ 0,03; toleransi selisih pH ${fmt(ABG_PH_QA_TOLERANCE)}).`);
 const advanced=[na,cl,serumHco3,albumin,normalGap].some(x=>x!==undefined);if(advanced&&[na,cl,serumHco3].some(x=>x===undefined))return fail('Analisis lanjutan memerlukan Na, Cl dan HCO₃ serum (kimia).');
 const acid=ph<7.35,alk=ph>7.45;let pattern='Ketiga parameter dalam kisaran acuan',notes=[],comp=[],mixedHints=[];
 const range=(name,actual,lo,hi,unit,below,above)=>{const status=actual<lo-.000001?below:actual>hi+.000001?above:'sesuai kisaran kompensasi';comp.push({name,actual,lo,hi,unit,status});notes.push(`${name}: ${fmt(lo,1)}–${fmt(hi,1)} ${unit}; aktual ${fmt(actual,1)} — ${status}.`);};
 const winter=(h=hco3,label='Winter · HCO₃ AGD '+fmt(h)+' mmol/L')=>{const w=1.5*h+8;range(label,co2,w-2,w+2,'mmHg','komponen alkalosis respiratorik mungkin','komponen asidosis respiratorik mungkin');};
 const metalk=()=>{const d=hco3-24;range('PaCO₂ harapan',co2,Math.min(55,40+.6*d),Math.min(55,40+.75*d),'mmHg','komponen alkalosis respiratorik mungkin','komponen asidosis respiratorik mungkin');if(co2>55)notes.push('PaCO₂ melebihi batas kompensasi 55 mmHg.');};
 const resp=(isAcid)=>{const d=Math.abs(co2-40)/10;const bands=isAcid?[[24+d,24+2*d],[24+3*d,24+4*d]]:[[24-2*d,24-d],[24-5*d,24-4*d]];for(let i=0;i<2;i++)range('HCO₃ harapan '+(i?'kronis':'akut'),hco3,...bands[i].map(x=>Math.max(0,x)),'mmol/L','komponen asidosis metabolik mungkin','komponen alkalosis metabolik mungkin');notes.push('Akut/kronis memerlukan konteks waktu; ketidaksesuaian satu rentang saja tidak menetapkan gangguan campuran.');};
 if(acid){if(co2>45&&hco3<22){pattern='Pola asidosis campuran';winter();}else if(hco3<22){pattern='Pola asidosis metabolik';winter();}else if(co2>45){pattern='Pola asidosis respiratorik';resp(true);}else pattern='Asidemia; pola primer belum dapat dipastikan dari parameter ini';}
 else if(alk){if(co2<35&&hco3>26){pattern='Pola alkalosis campuran';metalk();}else if(hco3>26){pattern='Pola alkalosis metabolik';metalk();}else if(co2<35){pattern='Pola alkalosis respiratorik';resp(false);}else pattern='Alkalemia; pola primer belum dapat dipastikan dari parameter ini';}
 else if(co2<35||co2>45||hco3<22||hco3>26){pattern='pH dalam kisaran acuan; kemungkinan kompensasi atau gangguan campuran';if(hco3<24&&co2<40){winter();resp(false);}else if(hco3>24&&co2>40){metalk();resp(true);}else if(hco3<24&&co2>40){pattern='Kemungkinan asidosis campuran';winter();}else if(hco3>24&&co2<40){pattern='Kemungkinan alkalosis campuran';metalk();}}
 if(advanced){const ag=na-cl-serumHco3,correction=albumin===undefined?0:2.5*Math.max(0,4-albumin),corrected=ag+correction,base=normalGap??12,delta=corrected-base;notes.push(`Elektrolit: Na ${na}, Cl ${cl}, HCO₃ serum ${serumHco3} mmol/L. AG ${fmt(ag,1)} mmol/L; ${albumin===undefined?'albumin tidak diisi':`albumin ${albumin} g/dL; AG ekuivalen terkoreksi ${fmt(corrected,1)}`} (acuan albumin 4 g/dL). AG normal acuan ${base} mmol/L${normalGap===undefined?' (default; sesuaikan laboratorium)':''}.`);if(corrected>base){const adjusted=serumHco3+delta;if(adjusted>29)mixedHints.push('asidosis metabolik dengan AG meningkat dan kemungkinan alkalosis metabolik tambahan');notes.push(`AG meningkat; delta gap ${fmt(delta,1)}; HCO₃ + delta gap ${fmt(adjusted,1)} mmol/L. ${adjusted>29?'Kemungkinan alkalosis metabolik tambahan.':adjusted<22?'Kemungkinan asidosis metabolik non-gap tambahan.':'Dalam rentang HCO₃ 22–29 untuk evaluasi delta gap.'}`);if(!acid||!pattern.includes('metabolik')){pattern+='; AG meningkat — evaluasi asidosis metabolik';if(!comp.some(x=>x.name.includes('Winter')))winter(serumHco3,'Winter · HCO₃ serum '+fmt(serumHco3)+' mmol/L');}}else if(serumHco3<24){notes.push('HCO₃ serum rendah tanpa kenaikan AG; evaluasi asidosis metabolik non-gap dan klorida dalam konteks klinis.');}if(Math.abs(serumHco3-hco3)>3)notes.push('HCO₃ serum dan AGD berbeda; tinjau waktu sampel dan hasil kimia sebelum menyimpulkan.');}
 else notes.push('Anion gap belum dinilai; tambahkan elektrolit untuk analisis lebih lengkap.');
 notes.push('pH normal tidak menyingkirkan gangguan campuran. Interpretasikan bersama kondisi klinis; bukan keputusan terapi.');
 const gasWinter=comp.find(row=>row.name.startsWith('Winter · HCO₃ AGD'));
 if(gasWinter&&serumHco3!==undefined&&serumHco3!==hco3)
  winter(serumHco3,'Winter · HCO₃ serum '+fmt(serumHco3)+' mmol/L');
 const winters=comp.filter(row=>row.name.startsWith('Winter'));
 const conflict=new Set(winters.map(row=>row.status)).size>1;
 // The >3 flag is an existing application QA guard, not a Merck clinical cutoff.
 // Also flag different bicarbonate bands even when no Winter comparison exists.
 const band=h=>h<22?'low':h>26?'high':'reference';
 const discordant=serumHco3!==undefined&&(Math.abs(serumHco3-hco3)>3||band(serumHco3)!==band(hco3));
 if(conflict||discordant){
  pattern='Kesimpulan kompensasi tertunda — verifikasi waktu sampel AGD dan kimia serum';
  notes.unshift(`${conflict?'Kedua sumber HCO₃ memberi interpretasi Winter berbeda.':'HCO₃ AGD dan kimia serum tidak selaras; pola dari AGD saja belum cukup.'} HCO₃ AGD ${fmt(hco3)} mmol/L; HCO₃ serum ${fmt(serumHco3)} mmol/L. Periksa kesesuaian waktu dan sampel sebelum menyimpulkan. Jika dapat dibandingkan, utamakan nilai kimia serum yang diukur langsung.`);
  if(mixedHints.length)notes.push('Temuan yang masih perlu diklarifikasi: '+mixedHints.join('; ')+'.');
 }else{
  const mismatch=winters.find(row=>!row.status.startsWith('sesuai'));
  if(mismatch)mixedHints.push(mismatch.status);
  if(pattern==='Pola alkalosis metabolik'&&comp[0]&&!comp[0].status.startsWith('sesuai'))mixedHints.push(comp[0].status);
  if((pattern==='Pola asidosis respiratorik'||pattern==='Pola alkalosis respiratorik')&&comp.length>=2
     &&comp[0].status===comp[1].status&&!comp[0].status.startsWith('sesuai'))mixedHints.push(comp[0].status);
  if(mixedHints.length)pattern=(mixedHints[0].startsWith('asidosis metabolik dengan AG')?'Pola campuran':pattern)+' — '+mixedHints.join('; ');
 }
 const info=notes.join(' ');return result(pattern,info,`AGD (Merck Manual): pH ${ph}; PaCO₂ ${co2} mmHg; HCO₃ ${hco3} mmol/L\nInterpretasi AGD: ${pattern}. ${info}`,{documentationText:`pH ${inputNum(ph)}; PaCO₂ ${inputNum(co2)} mmHg; HCO₃ AGD ${inputNum(hco3)} mmol/L${advanced?`; Na ${inputNum(na)} mmol/L; Cl ${inputNum(cl)} mmol/L; HCO₃ serum ${inputNum(serumHco3)} mmol/L${albumin!==undefined?`; albumin ${inputNum(albumin)} g/dL`:''}; AG ${fmt(na-cl-serumHco3,1)} mmol/L${albumin!==undefined?`; AG terkoreksi ${fmt(na-cl-serumHco3+2.5*Math.max(0,4-albumin),1)} mmol/L`:''}${normalGap!==undefined?`; AG acuan ${inputNum(normalGap)} mmol/L`:''}`:''}\nInterpretasi AGD: ${pattern}.`,support:true,bloodKind:'abg',calculatedPH:expected,compensation:comp,interpretation:notes.filter(line=>!comp.some(row=>line.startsWith(row.name+':'))).join(' ')});}
 default:return fail('Belum diimplementasikan.');}
}
// Explicit, scoped transfer plan: never touches diagnosis state or creates clinical evidence.
export function transferPlan(r){if(!r?.ok)return null;if(r.patch)return {patch:{...r.patch}};if(r.note)return {note:r.note,text:r.documentationText??r.text};if(r.support)return {support:true,bloodKind:r.bloodKind,text:r.documentationText??r.text};return null;}
export function applyTransfer(a,plan,{confirmed=false,date='',id=''}={}){if(!confirmed||!plan||!a)return false;if(plan.patch){Object.assign(a.objective,plan.patch);return true;}if(plan.note){const current=a.objective[plan.note]||'';if(!current.split('\n').includes(plan.text))a.objective[plan.note]=[current,plan.text].filter(Boolean).join('\n');return true;}if(plan.support){if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date+'T00:00:00Z'))||new Date(date+'T00:00:00Z').toISOString().slice(0,10)!==date||!id)return false;if(a.support.some(r=>r.id===id))return false;a.support.push({id,type:'Laboratorium',date,time:'',result:plan.text,...(['abg','osm'].includes(plan.bloodKind)?{bloodKind:plan.bloodKind}:{})});return true;}return false;}
