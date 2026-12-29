/* Cały stan S jako jeden tekst JSON do zapisu w telefonie.
   Dzień i trening zamieniają się w tekst raz i czekają gotowe, a zapis tylko składa je z tym, co się zmieniło. Dzięki temu po roku wpisów stuknięcie zapisuje się tak samo szybko jak pierwszego dnia.
   Litery spoza ASCII idą jako \uXXXX. Safari i Chrome trzymają taki tekst po jednym bajcie na znak zamiast po dwóch, więc w limicie strony (5 MB na iPhonie) mieści się dwa razy więcej. Czyta to zwykłe JSON.parse, także starsze wersje.
   Kto zmienia dzień albo trening, woła put (platform/store.js), a ono zmien(). Tekst rzeczy zmienionej po cichu zostałby stary, dlatego niezgodne() porównuje gotowe teksty z prawdą: na komputerze po każdym zapisie, w telefonie przy wyjściu w tło.
   Bez DOM, bez localStorage. node tests/zapis-kawalki.js */
const DUZE=['days','workouts'];
const gotowe=new Map(DUZE.map(k=>[k,new WeakMap])); // wpis -> [id, tekst], tekst razem z kluczem: "id":{…}
const KO=typeof TextEncoder==='function'?new TextEncoder:null,DE=typeof TextDecoder==='function'?new TextDecoder('latin1'):null;
const zwarty=t=>KO&&DE?DE.decode(KO.encode(t)):t; // ten sam tekst (samo ASCII), ale po bajcie na znak
export const ascii=t=>zwarty(t.replace(/[\u0080-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0')));
const txt=x=>{const t=JSON.stringify(x);return t===undefined?t:ascii(t)};
const trwa=(k,x)=>k==='workouts'&&!(x&&x.end); // trening w toku zmienia się przy każdym stuknięciu
const para=(id,x)=>{const t=txt(x);return t===undefined?'':txt(id)+':'+t};
const zPamieci=(k,id,x)=>{if(!x||typeof x!=='object'||trwa(k,x))return para(id,x);const M=gotowe.get(k),q=M.get(x);if(q&&q[0]===id)return q[1];const t=para(id,x);M.set(x,[id,t]);return t};
export const zmien=(k,x)=>{const M=gotowe.get(k);if(M&&x&&typeof x==='object')M.delete(x)};
export function zapis(S){const o=[];
  for(const k of Object.keys(S)){let t;
    if(gotowe.has(k)&&S[k]&&typeof S[k]==='object'&&!Array.isArray(S[k])){const c=[];for(const id of Object.keys(S[k])){const x=zPamieci(k,id,S[k][id]);if(x)c.push(x)}t='{'+c.join(',')+'}'}else t=txt(S[k]);
    if(t!==undefined)o.push(txt(k)+':'+t)}
  return'{'+o.join(',')+'}'}
/* po otwarciu aplikacji: teksty robią się w wolnych chwilach, po kilka milisekund, żeby pierwszy zapis na nie nie czekał; true: zostało coś jeszcze */
export function przygotuj(S,ms=6){const a=Date.now();for(const k of DUZE)for(const id of Object.keys(S[k]||{})){const x=S[k][id];if(!x||typeof x!=='object'||trwa(k,x)||gotowe.get(k).has(x))continue;zPamieci(k,id,x);if(Date.now()-a>=ms)return true}return false}
/* wpisy, których gotowy tekst nie zgadza się z prawdą; od razu je zapomina, więc następny zapis jest dobry */
export function niezgodne(S){const z=[];for(const k of DUZE)for(const id of Object.keys(S[k]||{})){const x=S[k][id],M=gotowe.get(k);if(x&&typeof x==='object'&&M.has(x)&&M.get(x)[1]!==para(id,x)){M.delete(x);z.push(k+' '+id)}}return z}
