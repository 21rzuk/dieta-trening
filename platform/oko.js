/* Rozpoznaje danie na zdjęciu w całości w telefonie: zdjęcie nigdzie nie jest wysyłane ani zapisywane.
   Model TinyCLIP (Microsoft, MIT) działa przez ten sam onnxruntime-web i ten sam wątek co czytnik paragonów (paragon-watek.js).
   Pliki (27 MB i 15 MB silnika, jeśli nie ma go już z paragonów) pobierają się przy pierwszym zdjęciu, potem działa bez internetu.
   wektor(plik, postep) → 512 liczb dla core/oko.js; opisy() → {W, nazwy}. */
import {DANIA} from '../core/oko-dania.js?v=1.68.0';
const PV='m1',OV='o1',DV='d2',V=n=>new URL('../vendor/'+n,import.meta.url).href,url=n=>V('paragon/'+n)+'?v='+PV; // PV takie jak w paragon-zdjecie.js; zmień OV po podmianie oko.onnx (27 MB pobierze się od nowa), DV po zmianie dania.bin
const PLIKI={ort:url('ort.wasm.min.mjs'),mjs:url('ort-wasm-simd-threaded.mjs'),wasm:[url('ort-wasm-simd-threaded.wasm'),14848852],modele:{oko:[V('oko/oko.onnx')+'?v='+OV,26906112]}};
const S=224,SR=[.48145466,.4578275,.40821073],OD=[.26862954,.26130258,.27577711];
export const wPamieci=async()=>{try{return(await Promise.all([PLIKI.wasm[0],PLIKI.modele.oko[0]].map(u=>caches.match(u)))).every(Boolean)}catch(e){return false}};
let wt=null,nr=0,cisza=0,liczy=0,slucha=null,op=null;
function zamknij(e){const o=wt;wt=null;if(o){o.w.terminate();for(const c of o.cz.values())c.nie(e||new Error('zamknięty'))}}
const pytaj=(o,q,dane)=>new Promise((tak,nie)=>{const id=++nr;o.cz.set(id,{tak,nie});o.w.postMessage({...q,id,dane},dane?[dane.buffer]:[])});
const naCzas=ms=>{const c=new AbortController;setTimeout(()=>c.abort(),ms);return c.signal}; // sieć, która przyjęła pytanie i milczy, też się kończy
export const opisy=()=>op??=fetch(V('oko/dania.bin')+'?v='+DV,{signal:naCzas(2e4)}).then(r=>{if(!r.ok)throw new Error('dania '+r.status);return r.arrayBuffer()}).then(b=>({W:new Int8Array(b),nazwy:DANIA})).catch(e=>{op=null;throw e});
/* Model trzyma ponad 200 MB pamięci, a iPhone zamyka strony, które biorą jej za dużo. Oddaje ją więc zaraz po odpowiedzi: ponowne wczytanie z telefonu
   trwa ok. pół sekundy i mieści się w czasie celowania. Gdy zdjęcia nie było (aparat zamknięty bez zdjęcia), oddaje po zwolnij() albo sam po półtorej minuty. */
export const zwolnij=()=>{clearTimeout(cisza);if(!liczy)zamknij()};
export function przygotuj(maks=16384){
  clearTimeout(cisza);if(!liczy)cisza=setTimeout(zwolnij,9e4);if(wt)return wt.gotowy;
  const o=wt={w:new Worker(new URL('./paragon-watek.js?v=1.68.0',import.meta.url),{type:'module'}),cz:new Map};
  o.w.onmessage=({data:d})=>{if(d.ile!=null)return slucha&&slucha(d.ile/1048576,d.z/1048576);const c=o.cz.get(d.id);o.cz.delete(d.id);if(c)d.ok?c.tak(d):c.nie(new Error(d.blad))};
  o.w.onerror=e=>{if(wt===o)zamknij(new Error(e.message||'wątek'))};
  o.gotowy=Promise.all([opisy(),pytaj(o,{typ:'start',pliki:PLIKI,maks})]).then(()=>o).catch(e=>{if(wt===o)zamknij(e);throw e});
  return o.gotowy}
async function kwadrat(plik){ // środek zdjęcia 224 × 224, tak jak przy uczeniu modelu; <img> sam obraca je zgodnie z zapisem aparatu
  const u=URL.createObjectURL(plik),i=new Image;try{i.src=u;await i.decode()}finally{URL.revokeObjectURL(u)}
  let z=i,w=i.naturalWidth,h=i.naturalHeight,b=Math.min(w,h),x0=(w-b)/2,y0=(h-b)/2;
  for(let n=S;;){let k=n;while(k*2<b&&k<1792)k*=2;const c=document.createElement('canvas');c.width=c.height=k;const x=c.getContext('2d',{willReadFrequently:k===S});x.imageSmoothingQuality='high';x.drawImage(z,x0,y0,b,b,0,0,k,k); // zmniejszanie po połowie, żeby drobne rzeczy się nie poszarpały
    if(k===S){const d=x.getImageData(0,0,S,S).data,n=S*S,f=new Float32Array(3*n);c.width=c.height=0;if(z!==i)z.width=z.height=0;for(let j=0;j<n;j++)for(let q=0;q<3;q++)f[q*n+j]=(d[j*4+q]/255-SR[q])/OD[q];return f}
    if(z!==i)z.width=z.height=0;z=c;b=k;x0=y0=0}}
export async function wektor(plik,postep){
  slucha=postep;liczy++;try{const f=await kwadrat(plik),o=await przygotuj();postep&&postep(null);return(await pytaj(o,{typ:'oko',dims:[1,3,S,S]},f)).dane}
  finally{slucha=null;liczy--;zwolnij()}}
