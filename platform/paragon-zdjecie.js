/* Czyta tekst ze zdjęcia paragonu w całości w telefonie: zdjęcie nigdzie nie jest wysyłane ani zapisywane.
   Modele PaddleOCR (Apache 2.0) działają przez onnxruntime-web (MIT) w osobnym wątku (paragon-watek.js).
   Pliki (ok. 25 MB, mniej po kompresji) pobierają się przy pierwszym zdjęciu, potem są w pamięci i czytnik działa bez internetu.
   czytajZdjecie(plik, postep) oddaje tekst linia po linii, taki sam jak wklejony, do sprawdz(tekst).
   uklad(kawałki) może oddać własny tekst, gdy to nie paragon (zrzut z core/paragon.js: lista zamówienia). */
const PV='m1',VP=new URL('../vendor/paragon/',import.meta.url).href,url=n=>VP+n+'?v='+PV; // zmień PV po podmianie plików w vendor/paragon
const PLIKI={ort:url('ort.wasm.min.mjs'),mjs:url('ort-wasm-simd-threaded.mjs'),wasm:[url('ort-wasm-simd-threaded.wasm'),14848852],modele:{linie:[url('linie.onnx'),1780590],litery:[url('litery.onnx'),8066518]}};
export const MB=25;
export const wPamieci=async()=>{try{return(await Promise.all([PLIKI.wasm[0],PLIKI.modele.linie[0],PLIKI.modele.litery[0]].map(u=>caches.match(u)))).every(Boolean)}catch(e){return false}}; // czy pliki są już pobrane
let wt=null,nr=0,cisza=0; // wt: {w: Worker, cz: czekający, gotowy, znaki, ile}
function zamknij(e){const o=wt;wt=null;if(o){o.w.terminate();for(const c of o.cz.values())c.nie(e||new Error('zamknięty'))}}
function pytaj(o,q,dane){return new Promise((tak,nie)=>{const id=++nr;o.cz.set(id,{tak,nie});o.w.postMessage({...q,id,dane},dane?[dane.buffer]:[])})}
let slucha=null;
const naCzas=ms=>{const c=new AbortController;setTimeout(()=>c.abort(),ms);return c.signal}; // sieć, która przyjęła pytanie i milczy, też się kończy
export function przygotuj(maks=16384){ // maks: limit pamięci czytnika w stronach po 64 KB (16384 = 1 GB)
  if(wt)return wt.gotowy;
  const o=wt={w:new Worker(new URL('./paragon-watek.js?v=1.67.0',import.meta.url),{type:'module'}),cz:new Map};
  o.w.onmessage=({data:d})=>{if(d.ile!=null)return slucha&&slucha(d.ile,d.z);const c=o.cz.get(d.id);o.cz.delete(d.id);if(c)d.ok?c.tak(d):c.nie(new Error(d.blad))};
  o.w.onerror=e=>{if(wt===o)zamknij(new Error(e.message||'wątek'))};
  o.gotowy=Promise.all([fetch(url('litery.txt'),{signal:naCzas(2e4)}).then(r=>{if(!r.ok)throw new Error('litery '+r.status);return r.text()}),pytaj(o,{typ:'start',pliki:PLIKI,maks})])
    .then(([s])=>{o.znaki=[...s.replace(/\r/g,'').replace(/\n$/,'').split('\n'),' '];return o}).catch(e=>{if(wt===o)zamknij(e);throw e});
  return o.gotowy;
}

const plotno=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
async function otworz(plik){ // <img> sam obraca zdjęcie zgodnie z zapisem aparatu
  const u=URL.createObjectURL(plik);try{const i=new Image();i.src=u;await i.decode();return i}finally{URL.revokeObjectURL(u)}}
function obraz(i,q){ // q: wycinek {x, y, w, h, obr: obróć o 180°} w ułamkach zdjęcia; bez niego całe
  const W=i.naturalWidth,H=i.naturalHeight,k={x:0,y:0,w:1,h:1,...q},w=k.w*W,h=k.h*H,s=Math.min(q?1.6:1,2600/Math.max(w,h)),c=plotno(Math.round(w*s),Math.round(h*s)),x=c.getContext('2d');
  x.imageSmoothingQuality='high';if(k.obr){x.translate(c.width,c.height);x.rotate(Math.PI)}x.drawImage(i,k.x*W,k.y*H,w,h,0,0,c.width,c.height);return c}
function tensor(c,sr,od){ // kolejność kolorów BGR, tak jak przy uczeniu modelu
  const {width:w,height:h}=c,d=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,n=w*h,f=new Float32Array(3*n);
  for(let i=0;i<n;i++)for(let k=0;k<3;k++)f[k*n+i]=(d[i*4+2-k]/255-sr[k])/od[k];
  return{dane:f,dims:[1,3,h,w]};
}
// mapa „tu jest tekst” → pochylone prostokąty: spójne plamy, kierunek z rozrzutu punktów
function ramki(m,W,H,luki){ // luki: długie albo wygięte linie (puszka, butelka) dostają krzywą środka, po której potem je prostuję
  const byl=new Uint8Array(W*H),stos=new Int32Array(W*H),out=[];
  for(let s=0;s<W*H;s++){
    if(byl[s]||m[s]<=.3)continue;
    let n=0,k=0,sx=0,sy=0,xx=0,yy=0,xy=0,pewn=0;stos[n++]=s;byl[s]=1;
    while(k<n){const p=stos[k++],x=p%W,y=(p-x)/W;sx+=x;sy+=y;xx+=x*x;yy+=y*y;xy+=x*y;pewn+=m[p];
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const a=x+dx,b=y+dy,q=b*W+a;if(a>=0&&b>=0&&a<W&&b<H&&!byl[q]&&m[q]>.3){byl[q]=1;stos[n++]=q}}}
    if(n<12||pewn/n<.5)continue;
    const mx=sx/n,my=sy/n,vx=xx/n-mx*mx,vy=yy/n-my*my,c=xy/n-mx*my;
    let kat=.5*Math.atan2(2*c,vx-vy);
    out.push({n,mx,my,kat,vx,vy,p:stos.slice(0,n)});
  }
  // krótkie plamy mają niepewny kierunek: biorą go od długich
  const dl=out.filter(r=>r.vx>12*r.vy||r.n>400&&r.vx>6*r.vy).map(r=>r.kat).sort((a,b)=>a-b),wsp=dl.length?dl[dl.length>>1]:0;
  return out.map(r=>{
    const kat=Math.abs(r.kat-wsp)>.12?wsp:r.kat,u=Math.cos(kat),v=Math.sin(kat);let a=1e9,b=-1e9,c=1e9,d=-1e9;
    for(const p of r.p){const x=p%W,y=(p-x)/W,s=x*u+y*v,t=y*u-x*v;if(s<a)a=s;if(s>b)b=s;if(t<c)c=t;if(t>d)d=t}
    let w=b-a+1,h=d-c+1,s=(a+b)/2,t=(c+d)/2,luk=null;
    if(luki&&w>5*h){const n=Math.round(w/4),g=Array(n).fill(1e9),l=Array(n).fill(-1e9); // paski po ok. 4 piksele: góra i dół linii w każdym
      for(const p of r.p){const x=p%W,y=(p-x)/W,i=Math.min(n-1,Math.floor((x*u+y*v-a)/w*n)),q=y*u-x*v;if(q<g[i])g[i]=q;if(q>l[i])l[i]=q}
      const ma=g.map((q,i)=>i).filter(i=>l[i]>=g[i]),hl=ma.map(i=>l[i]-g[i]+1).sort((x,y)=>x-y)[ma.length>>1];
      if(h>1.3*hl){const sr=Math.max(3,Math.round(hl/2)),o=[]; // średnia krocząca z sąsiednich pasków
        for(let i=0;i<n;i++){let q=0,k=0;for(const j of ma)if(Math.abs(j-i)<=sr){q+=(g[j]+l[j])/2;k++}o.push(k?q/k-t:i?o[i-1]:0)}luk=o;h=hl}}
    const z=w*h*1.6/(2*(w+h));
    return {x:s*u-t*v,y:s*v+t*u,w:w+2*z,h:h+2*z,kat,luk,z,krotka:Math.min(w,h)<3};
  }).filter(r=>!r.krotka);
}
function wytnij(c,r){
  if(r.luk){const l=r.luk,mn=Math.min(...l),mx=Math.max(...l),k=48/r.h,H=Math.ceil(r.h+mx-mn),p=wytnij(c,{...r,luk:null,x:r.x-(mn+mx)/2*Math.sin(r.kat),y:r.y+(mn+mx)/2*Math.cos(r.kat),h:H,k}),o=plotno(p.width,48),x=o.getContext('2d',{willReadFrequently:true});
    for(let i=0;i<p.width;i+=4){const q=(i+2)/k-r.z,j=Math.max(0,Math.min(l.length-1,Math.floor(q/(r.w-2*r.z)*l.length)));x.drawImage(p,i,Math.max(0,(l[j]-mn)*k),4,48,i,0,4,48)}p.width=0;return o}
  const k=r.k||48/r.h,o=plotno(Math.max(16,Math.round(r.w*k)),r.k?Math.ceil(r.h*k):48),x=o.getContext('2d',{willReadFrequently:true});
  x.imageSmoothingQuality='high';x.scale(k,k);x.translate(r.w/2,r.h/2);x.rotate(-r.kat);x.drawImage(c,-r.x,-r.y);return o;
}
function napis(t,znaki){ // {t: tekst, p: średnia pewność liter}
  const [,T,K]=t.dims,y=t.dane;let s='',pop=0,p=0,n=0;
  for(let i=0;i<T;i++){let m=0,v=-1;for(let j=0;j<K;j++){const q=y[i*K+j];if(q>v){v=q;m=j}}if(m&&m!==pop){s+=znaki[m]??' ';p+=v;n++}pop=m}
  return{t:s.trim(),p:n?p/n:0};
}
const szerzej=(l,k)=>{const o=plotno(Math.round(l.width*k),48),x=o.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(l,0,0,o.width,48);return o};
function wiersze(l){ // kawałki tej samej linii paragonu w jeden wiersz, z poprawką na przekrzywione zdjęcie
  const med=a=>a.sort((x,y)=>x-y)[a.length>>1],a=Math.tan(med(l.map(r=>r.kat))),H=med(l.map(r=>r.h)),out=[];
  for(const r of l.map(r=>({...r,yy:r.y-a*r.x})).sort((p,q)=>p.yy-q.yy)){
    const o=out[out.length-1];if(o&&r.yy-o.y<H*.45){o.y=(o.y*o.r.length+r.yy)/(o.r.length+1);o.r.push(r)}else out.push({y:r.yy,r:[r]})}
  return out.map(o=>o.r.sort((p,q)=>p.x-q.x).map(r=>r.t).join(' ')).join('\n');
}
export async function czytajZdjecie(plik,postep,maks,uklad){const l=await kawalki(plik,postep,maks);return l.length?uklad&&uklad(l)||wiersze(l):''}
/* Kawałki tekstu z położeniem na zdjęciu: [{t, x, y, w, h, kat, p, inne: drugi odczyt}] (środek, szerokość wzdłuż tekstu, wysokość, kąt). Tabela z etykiety ma kolumny, więc sam tekst linia po linii nie wystarcza.
   dalej(l, W, H) po przeczytaniu całości może oddać wycinek (ułamki zdjęcia), wtedy czytam jeszcze raz sam wycinek, z bliska.
   widok(l) wskazuje na koniec prostokąt {x, y, w, h, kat}: jego wycinek trafia do l.widok (płótno), żeby pokazać tabelę obok odczytanych liczb.
   postep({mb, z}) przy pobieraniu, potem postep({cz}) od 0 do 1 */
export async function kawalki(plik,postep=()=>{},maks,dalej,widok){
  clearTimeout(cisza);slucha=(i,z)=>postep({mb:i/1e6,z:z/1e6});let c,m;
  try{
    const im=await otworz(plik),o=await przygotuj(maks).catch(()=>przygotuj(maks)), // zerwane pobieranie: druga próba sama, gotowe pliki są już w pamięci
      licz=(typ,t)=>pytaj(o,{typ,dims:t.dims},t.dane);
    const raz=async(q,od,cz)=>{ // od, cz: od którego miejsca i jaką częścią paska postępu jest to czytanie
      postep({cz:od});c=obraz(im,q);
      const k=Math.min(q?1.6:1,1280/Math.max(c.width,c.height)),W=Math.max(32,Math.round(c.width*k/32)*32),H=Math.max(32,Math.round(c.height*k/32)*32);
      m=plotno(W,H);const x=m.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(c,0,0,W,H);
      const w=await licz('linie',tensor(m,[.485,.456,.406],[.229,.224,.225]));
      const sx=c.width/W,sy=c.height/H,r=ramki(w.dane,W,H,!!dalej).map(q=>({kat:q.kat,x:q.x*sx,y:q.y*sy,w:q.w*sx,h:q.h*sy,z:q.z*sx,luk:q.luk&&q.luk.map(t=>t*sy)}));
      for(let i=0;i<r.length;i++){
        const l=wytnij(c,r[i]),czyt=async q=>napis(await licz('litery',tensor(q,[.5,.5,.5],[.5,.5,.5])),o.znaki);let t=await czyt(l);
        // etykiety mają wąskie litery i czytnik gubi co drugą („11 g” → „1 g”), więc liczby i niepewne kawałki czyta drugi raz, rozciągnięte
        if(dalej&&(t.p<.93||/\d/.test(t.t)&&t.t.length<9)){const s=szerzej(l,1.5),d=await czyt(s);s.width=0;if(d.t&&d.t!==t.t){t=d.p>t.p?{...d,inne:t.t}:{...t,inne:d.t}}}
        l.width=0;Object.assign(r[i],t);postep({cz:od+(i+1)/r.length*cz})}
      return r.filter(q=>q.t)};
    let l=await raz(null,0,dalej?.65:1);const q=dalej&&dalej(l,c.width,c.height);if(q){c.width=m.width=0;l=await raz(q,.65,.35)}
    const v=widok&&widok(l);if(v)l.widok=wytnij(c,{...v,k:Math.min(1.5,1080/v.w)});postep({cz:1});return l;
  }catch(e){zamknij(e);throw e} // po błędzie następne zdjęcie dostaje nowy wątek
  finally{slucha=null;if(c)c.width=0;if(m)m.width=0;cisza=setTimeout(zamknij,6e4)} // płótna i wątek zwalniają pamięć, iPhone ma jej mało
}
