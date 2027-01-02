/* Zapis dziennika: całość i dopiski. Bez DOM, bez localStorage. Trzyma to platform/store.js, opis: docs/zapis-danych.md. Test: tests/dopiski.js
   Całość to cały stan S jako jeden tekst (fit.v1). Dopiski (fit.z) to same zmiany od ostatniej całości: jeden trening, jeden dzień, ustawienia.
   Stuknięcie zapisuje same dopiski, 1–3 KB, więc po pięciu latach trwa tyle samo co pierwszego dnia, a całość powstaje przy wyjściu z aplikacji.
   Kształt: {savedAt, settings, days:{dzień:{…} albo godzina usunięcia}, workouts:{…}, …, '*':{lista:{…}}, '?':{days:{…}, …}}; pod „*” leży coś podmienionego w całości,
   a pod „?” to, co ktoś wpisał, zanim było widać dziennik (całość jest tylko w IndexedDB, a ona jeszcze nie odpowiedziała). Taki dzień ma samą nową rzecz, bez reszty dnia.
   Każdy wpis ma godzinę zmiany (u) i wygrywa późniejsza, dlatego dopiski nałożone drugi raz albo na nowszą całość niczego nie psują.
   Litery spoza ASCII idą jako \uXXXX. Safari i Chrome trzymają taki tekst po jednym bajcie na znak zamiast po dwóch, więc w limicie strony (5 MB na iPhonie) mieści się dwa razy więcej. Czyta to zwykłe JSON.parse, także starsze wersje. */
const isO=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const KO=typeof TextEncoder==='function'?new TextEncoder:null,DE=typeof TextDecoder==='function'?new TextDecoder('latin1'):null;
const zwarty=t=>KO&&DE?DE.decode(KO.encode(t)):t; // ten sam tekst (samo ASCII), ale po bajcie na znak
export const ascii=t=>zwarty(t.replace(/[\u0080-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0')));
export const zapis=S=>ascii(JSON.stringify(S));
export const kiedy=t=>+((/^"savedAt":(\d+)/.exec(t.slice(Math.max(0,t.lastIndexOf('"savedAt":'))))||[])[1]||0); // godzina całości bez czytania jej w środku

/* Co się zmieniło od ostatniej całości: rodzaj → wpisy (każdy z godziną usunięcia, gdyby go już nie było) albo 1, gdy podmieniony jest w całości.
   slepa: zmiana zrobiona, zanim było widać dziennik. Wpis, który już tu jest z pełnego dziennika, pełny zostaje. */
const Z=new Map,SLEPE=new Set,nr=(k,id)=>id==null?k:k+' '+id;
export const zmiana=(k,id,t,slepa)=>{let m=Z.get(k);if(!slepa)SLEPE.delete(nr(k,id));else if(m!==1&&!(m&&id!=null&&m.has(id)))SLEPE.add(nr(k,id));
  if(id==null)Z.set(k,1);else{if(!m)Z.set(k,m=new Map);if(m!==1)m.set(id,t)}};
export const zmianaWszystkiego=(S,slepa)=>{for(const k of Object.keys(S))if(k==='settings'||!isO(S[k]))zmiana(k,null,0,slepa);else for(const id of Object.keys(S[k]))zmiana(k,id,0,slepa)};
export const bezZmian=()=>!Z.size;
export const spisane=()=>{Z.clear();SLEPE.clear()}; // całość jest zapisana
export function dopiski(S){const o={savedAt:S.savedAt},czesc=(k,id)=>SLEPE.has(nr(k,id))?o['?']=o['?']||{}:o;
  for(const[k,m]of Z){if(k==='savedAt')continue;if(k==='settings')czesc(k)[k]=S[k];else if(m===1){const c=czesc(k);(c['*']=c['*']||{})[k]=S[k]}
    else for(const[id,t]of m){const c=czesc(k,id);(c[k]=c[k]||{})[id]=S[k]&&S[k][id]||t||S.savedAt}}
  return ascii(JSON.stringify(o))}
/* Nakłada dopiski na stan w miejscu. Oddaje to, co weszło: [[rodzaj, wpis, godzina usunięcia, czy spod „?”], …]. Usunięcie czegoś, czego tu nie ma, też wchodzi: nowsza całość w IndexedDB może to jeszcze mieć.
   Część spod „?” wchodzi tylko, gdy dalej nie widać dziennika (slepe). Na cały dziennik nie wolno jej nałożyć, bo jedno jabłko przykryłoby całe śniadanie: łączy ją doloz w platform/store.js. */
export function naloz(S,z,slepe){const o=[];if(!isO(z))return o;const pozniej=z.savedAt>(S.savedAt||0);
  for(const[c,sl]of[[z],[slepe&&z['?'],1]])for(const k of isO(c)?Object.keys(c):[]){const v=c[k];if(k==='?'||!isO(v))continue;
    if(k==='settings'){if(!isO(S[k])||!(S[k].u>=v.u)){S[k]=v;o.push([k,null,0,sl])}}
    else if(k==='*'){if(pozniej)for(const r of Object.keys(v)){S[r]=v[r];o.push([r,null,0,sl])}}
    else{const T=isO(S[k])?S[k]:S[k]={};
      for(const id of Object.keys(v)){const x=v[id],a=T[id];
        if(typeof x==='number'){if(!a||!(a.u>x)){delete T[id];o.push([k,id,x,sl])}}else if(!a||!(a.u>=x.u)){T[id]=x;o.push([k,id,0,sl])}}}}
  if(pozniej)S.savedAt=z.savedAt;return o}
/* Wpisy, którymi różnią się dwa stany. Testy porównują tym po każdym zapisie to, co leży w telefonie, z tym, co widać. Dzień, w którym nic nie ma, znaczy tyle co brak dnia. */
export function roznice(A,B){const o=[],t=x=>x&&Array.isArray(x.items)&&!x.items.length&&Object.keys(x).length<3?undefined:JSON.stringify(x);
  for(const k of new Set([...Object.keys(A),...Object.keys(B)])){const a=A[k],b=B[k];if(k==='savedAt'||t(a)===t(b))continue;
    if(k==='settings'||!isO(a)||!isO(b))o.push(k);else for(const id of new Set([...Object.keys(a),...Object.keys(b)]))if(t(a[id])!==t(b[id]))o.push(k+' '+id)}
  return o}
