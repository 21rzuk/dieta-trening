/* Rdzeń: „Podaj”, czyli plan albo posiłek z telefonu na telefon, bez konta i bez serwera.
   Całość mieści się w adresie za znakiem #, a tego kawałka przeglądarka nigdzie nie wysyła. W kodzie QR idzie #P= (wielkie litery i cyfry, kod wychodzi mniejszy),
   w wysłanym linku #p= (base64url, bo komunikatory gubią znaki $ + . na końcu). Po znaku = stoi numer formatu, potem dane, na końcu zawsze Z albo z (ucięty link da się poznać).
   Rzeczy: {t:'plan',dni:[{name,d?,ex:[{name,sets,reps}]}]}, {t:'jedz',m,it:[{name,g,kcal,p,f,c}]} (kcal i makro na całą porcję). Kto podaje, w kodzie nie stoi.
   Wszystko, co przychodzi, jest obce: rozbierz() przepisuje tylko znane pola, przycina teksty i nie puszcza liczb spoza granic. */
import {CW} from './cwiczenia.js?v=1.66.0';
const ADR='https://21rzuk.github.io/dieta-trening/',FMT=1,MAX=60000,A41='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$+-./';
const NOWSZA='Ten kod jest z nowszej wersji. Zamknij i otwórz Szlif, potem spróbuj jeszcze raz.';
export class Zly extends Error{} // message: co pokazać
/* Znane ćwiczenia idą jako stały numer (core/cwiczenia.js), przez co kod planu jest o ponad połowę mniejszy i łatwiej go zeskanować. */
const doNr=n=>{const i=CW.indexOf(n);return i<0?n:i},zNr=x=>{if(!Number.isInteger(x))return x;if(x>=CW.length)throw new Zly(NOWSZA);return CW[x]};
const te=new TextEncoder,td=new TextDecoder;
const suma=b=>{let x=1,y=0;for(const c of b){x=(x+c)%251;y=(y+x)%251}return[x,y]};
async function rura(b,s,maks){const r=new Blob([b]).stream().pipeThrough(s).getReader(),l=[];let n=0;for(;;){const{done,value}=await r.read();if(done)break;n+=value.length;if(n>maks){r.cancel().catch(()=>{});throw new Zly('Za dużo danych w tym kodzie')}l.push(value)}
  const o=new Uint8Array(n);let p=0;for(const c of l){o.set(c,p);p+=c.length}return o}
const w41=b=>{let s='';for(let i=0;i<b.length;i+=2){let x=i+1<b.length?b[i]<<8|b[i+1]:b[i];for(let k=i+1<b.length?3:2;k--;){s+=A41[x%41];x=Math.floor(x/41)}}return s}; // 2 bajty = 3 znaki
const z41=s=>{const o=[];for(let i=0;i<s.length;i+=3){const t=s.slice(i,i+3);if(t.length<2)throw 0;let x=0;for(let k=t.length;k--;){const v=A41.indexOf(t[k]);if(v<0)throw 0;x=x*41+v}if(x>(t.length===3?65535:255))throw 0;if(t.length===3)o.push(x>>8);o.push(x&255)}return Uint8Array.from(o)};
const w64=b=>{let s='';for(const c of b)s+=String.fromCharCode(c);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},z64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));

/* ---------- pakowanie ---------- */
const r1=x=>Math.round(x*10)/10;
const kr={plan:o=>[0,...o.dni.map(d=>[d.name,d.d??-1,...d.ex.map(e=>[doNr(e.name),e.sets,String(e.reps)])])],
  jedz:o=>[1,o.m,...o.it.map(i=>[i.name,r1(i.g),Math.round(i.kcal),r1(i.p),r1(i.f),r1(i.c)])]};
async function bajty(o){const j=te.encode(JSON.stringify(kr[o.t](o)));let b=j,f=0;try{const d=await rura(j,new CompressionStream('deflate-raw'),MAX);if(d.length<j.length){b=d;f=1}}catch(e){} // starsza przeglądarka: bez ściskania
  return Uint8Array.from([f,...suma([f,...b]),...b])}
export async function spakuj(o){const b=await bajty(o);return{qr:[ADR+'#',`P=${FMT}${w41(b)}Z`],link:`${ADR}#p=${FMT}${w64(b)}z`}}

/* ---------- odbieranie ---------- */
const JEST=/#([Pp])=([^\s#]+)/;
export const jestPodaj=s=>JEST.test(String(s||''));
export const slad=s=>{const m=JEST.exec(String(s||''));if(!m)return'';let h=0;for(const c of m[2])h=h*31+c.charCodeAt(0)|0;return(h>>>0).toString(36)}; // żeby nie pytać drugi raz o to samo
const tx=(s,n)=>typeof s==='string'?s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g,' ').replace(/\s+/g,' ').trim().slice(0,n):'';
const li=(x,a,b)=>typeof x==='number'&&x>=a&&x<=b?x:null;
const POWT=/^[A-Za-zÀ-ÖØ-ỹ\d\s\-–+./]{1,12}$/u;
const dz={
  0:a=>{const dni=a.slice(1,15).map(d=>{if(!Array.isArray(d))return;const name=tx(d[0],60),w=li(d[1],0,6),ex=d.slice(2,42).map(e=>{if(!Array.isArray(e))return;const n=tx(zNr(e[0]),80),s=li(e[1],1,30),p=tx(e[2],12);return n&&s&&{name:n,sets:Math.round(s),reps:POWT.test(p)?p:'10'}}).filter(Boolean);
      return name&&ex.length&&{name,...(w===null?{}:{d:Math.round(w)}),ex}}).filter(Boolean);return dni.length&&{t:'plan',dni}},
  1:a=>{const it=a.slice(2,62).map(i=>{if(!Array.isArray(i))return;const name=tx(i[0],90),[g,kcal,p,f,c]=[5000,10000,1000,1000,1000].map((m,k)=>li(i[k+1],0,m));return name&&[g,kcal,p,f,c].every(x=>x!==null)&&{name,g,kcal,p,f,c}}).filter(Boolean);
    return it.length&&{t:'jedz',m:Math.round(li(a[1],0,4)??0),it}}};
export async function rozbierz(tekst){const m=JEST.exec(String(tekst||''));if(!m)throw new Zly('To nie jest kod ze Szlifu');
  let d=m[2];if(d.length>20000)throw new Zly('Za dużo danych w tym kodzie');if(d[0]!=='1')throw new Zly(/^[2-9A-Z]/i.test(d)?NOWSZA:'Ten kod jest uszkodzony. Poproś o niego jeszcze raz.');
  if(m[1]==='p')try{d=decodeURIComponent(d)}catch(e){}
  const k=d.lastIndexOf(m[1]==='P'?'Z':'z');if(m[1]==='P'&&!d.endsWith('Z')||m[1]==='p'&&!/z[.,;:!?)\]"'”>*_~]*$/.test(d))throw new Zly('Link jest ucięty. Poproś o niego jeszcze raz.');
  let o;try{const b=(m[1]==='P'?z41:z64)(d.slice(1,k)),c=b.subarray(3),s=suma([b[0],...c]);if(b[0]>1||s[0]!==b[1]||s[1]!==b[2])throw 0;
    const j=b[0]?await rura(c,new DecompressionStream('deflate-raw'),MAX):c,a=JSON.parse(td.decode(j));o=Array.isArray(a)&&dz[a[0]]&&dz[a[0]](a)}catch(e){if(e instanceof Zly)throw e;throw new Zly(typeof DecompressionStream==='undefined'?'Ten telefon ma za starą przeglądarkę na odbieranie':'Ten kod jest uszkodzony. Poproś o niego jeszcze raz.')}
  if(!o)throw new Zly('Ten kod jest uszkodzony. Poproś o niego jeszcze raz.');return o}
