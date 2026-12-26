/* Rdzeń: co jest na zdjęciu. Model (platform/oko.js) zamienia zdjęcie w wektor 512 liczb, a tu wygrywa danie, którego opis leży najbliżej (vendor/oko/dania.bin, nazwy w core/oko-dania.js).
   wybierz(v, W, nazwy, {jadl, znane}): {nic: 'nic' | 'paragon' | 'etykieta' albo null, L: nazwy od najbardziej prawdopodobnej}
     jadl(nazwa): czy to danie było już w dzienniku; takie dostaje małą premię
     znane: [{v: wektor, n: nazwa}] ze zdjęć, przy których człowiek sam wskazał danie; podobne zdjęcie od razu podpowiada to samo, także własny produkt spoza listy
   Pomiar na 760 zdjęciach 76 dań z internetu (Food500Cap), 200 możliwych odpowiedzi, dobre danie na pierwszym miejscu, w trójce i w piątce:
   samo zdjęcie 66, 87 i 91%; gdy danie jest w dzienniku 78, 93 i 95%; po trzech wskazanych zdjęciach takiego dania 87, 96 i 98%. Bez DOM. Test: tests/oko.js. */
export const DL=512;
const PREMIA=.02,OD=.55,PEWNE=.9,WAGA=.25; // OD: od tego podobieństwa zapamiętane zdjęcie się liczy, PEWNE: od tego jest prawie takie samo
const norm=v=>{let s=0;for(const x of v)s+=x*x;s=Math.sqrt(s)||1;return Float32Array.from(v,x=>x/s)};
const ilo=(a,b,p=0)=>{let s=0;for(let i=0;i<DL;i++)s+=a[i]*b[p+i];return s};
const dlug=new WeakMap; // długości wektorów opisów liczą się raz
function dl(W){let d=dlug.get(W);if(!d){d=new Float32Array(W.length/DL);for(let i=0;i<d.length;i++){let s=0;for(let j=i*DL;j<(i+1)*DL;j++)s+=W[j]*W[j];d[i]=Math.sqrt(s)||1}dlug.set(W,d)}return d}
export function wybierz(v,W,nazwy,{jadl=()=>false,znane=[]}={}){
  const q=norm(v),D=dl(W),m=new Map;let nic=null,ns=-1,js=-1;
  nazwy.forEach((n,i)=>{const s=ilo(q,W,i*DL)/D[i];if(n[0]==='-'){if(s>ns){ns=s;nic=n.slice(1)}}else{js=Math.max(js,s);m.set(n,s+(jadl(n)?PREMIA:0))}});
  const naj=new Map;for(const z of znane){const s=ilo(q,norm(z.v));if(!(naj.get(z.n)>=s))naj.set(z.n,s)}
  /* Zdjęcia robione przy tym samym stole są podobne same z siebie (różne talerze 0,77, ten sam 0,97), więc przy trzech i więcej liczy się tylko to, co ponad środek.
     Bez tego po 20 zapamiętanych daniach nowe danie mieściło się w piątce 51 razy na 100 zamiast 87. Przy zdjęciach z różnych miejsc (środek ok. 0,56) próg zostaje na OD,
     a między 0,6 i 0,7 przesuwa się płynnie: podnoszony zawsze, na 760 zdjęciach z sieci zabierał z piątki ok. 2 na 100 dań już raz wskazanych. */
  const A=[...new Set([...naj.values()].map(s=>s.toFixed(4)))].map(Number).sort((a,b)=>a-b),med=A.length>2?A[A.length>>1]:0,tlo=OD+Math.min(1,Math.max(0,(med-.6)/.1))*Math.max(0,med+.03-OD);
  for(const[n,s]of naj)if(s>PEWNE||s>tlo)m.set(n,(m.get(n)??js-.02)+WAGA*(s-(s>PEWNE?OD:tlo))); // własny produkt nie ma opisu, więc startuje tuż pod najlepszym
  return{nic:ns>js&&!([...naj.values()].some(s=>s>.8))?nic:null,L:[...m].sort((a,b)=>b[1]-a[1]).map(x=>x[0])}}
/* Pamięć wskazanych zdjęć: same wektory (po 512 bajtów), bez zdjęć. Tekst, bo leży w localStorage. */
export const zapisz=(L,v,n,ile=120)=>{const q=norm(v);let m=0;for(const x of q)m=Math.max(m,Math.abs(x));return[...L.filter(z=>!(z.n===n&&ilo(q,norm(z.v))>.97)),{n,v:Int8Array.from(q,x=>Math.round(x/m*127))}].slice(-ile)};
export const naTekst=L=>JSON.stringify(L.map(z=>[z.n,btoa(String.fromCharCode(...new Uint8Array(z.v.buffer,z.v.byteOffset,DL)))]));
export const zTekstu=t=>{try{return JSON.parse(t||'[]').map(([n,b])=>({n,v:Int8Array.from(atob(b),c=>c.charCodeAt(0)<<24>>24)})).filter(z=>typeof z.n==='string'&&z.v.length===DL)}catch(e){return[]}};
