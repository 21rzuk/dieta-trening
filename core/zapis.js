/* Zapis dziennika: całość i dopiski. Bez DOM, bez localStorage. Trzyma to platform/store.js, opis: docs/zapis-danych.md. Test: tests/dopiski.js
   Całość to cały stan S jako jeden tekst (fit.v1). Dopiski (fit.z) to same zmiany od ostatniej całości: jeden trening, jeden dzień, ustawienia.
   Stuknięcie zapisuje same dopiski, 1–3 KB, więc po pięciu latach trwa tyle samo co pierwszego dnia, a całość powstaje przy wyjściu z aplikacji.
   Kształt: {savedAt, settings, days:{dzień:{…} albo godzina usunięcia}, workouts:{…}, …, '*':{lista:{…}}}; pod „*” leży coś podmienionego w całości.
   Każdy wpis ma godzinę zmiany (u) i wygrywa późniejsza, dlatego dopiski nałożone drugi raz albo na nowszą całość niczego nie psują.
   Litery spoza ASCII idą jako \uXXXX. Safari i Chrome trzymają taki tekst po jednym bajcie na znak zamiast po dwóch, więc w limicie strony (5 MB na iPhonie) mieści się dwa razy więcej. Czyta to zwykłe JSON.parse, także starsze wersje. */
const isO=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const KO=typeof TextEncoder==='function'?new TextEncoder:null,DE=typeof TextDecoder==='function'?new TextDecoder('latin1'):null;
const zwarty=t=>KO&&DE?DE.decode(KO.encode(t)):t; // ten sam tekst (samo ASCII), ale po bajcie na znak
export const ascii=t=>zwarty(t.replace(/[\u0080-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0')));
export const zapis=S=>ascii(JSON.stringify(S));
export const kiedy=t=>+((/^"savedAt":(\d+)/.exec(t.slice(Math.max(0,t.lastIndexOf('"savedAt":'))))||[])[1]||0); // godzina całości bez czytania jej w środku

/* Co się zmieniło od ostatniej całości: rodzaj → wpisy (każdy z godziną usunięcia, gdyby go już nie było) albo 1, gdy podmieniony jest w całości */
const Z=new Map;
export const zmiana=(k,id,t)=>{if(id==null)Z.set(k,1);else{let m=Z.get(k);if(!m)Z.set(k,m=new Map);if(m!==1)m.set(id,t)}};
export const zmianaWszystkiego=S=>{for(const k of Object.keys(S))if(k==='settings'||!isO(S[k]))zmiana(k);else for(const id of Object.keys(S[k]))zmiana(k,id)};
export const bezZmian=()=>!Z.size;
export const spisane=()=>Z.clear(); // całość jest zapisana
export function dopiski(S){const o={savedAt:S.savedAt};
  for(const[k,m]of Z){if(k==='savedAt')continue;if(k==='settings')o[k]=S[k];else if(m===1)(o['*']=o['*']||{})[k]=S[k];else{const w=o[k]={};for(const[id,t]of m)w[id]=S[k]&&S[k][id]||t||S.savedAt}}
  return ascii(JSON.stringify(o))}
/* Nakłada dopiski na stan w miejscu. Oddaje to, co weszło: [[rodzaj, wpis, godzina usunięcia], …]. Usunięcie czegoś, czego tu nie ma, też wchodzi: nowsza całość w IndexedDB może to jeszcze mieć. usun: same usunięcia. */
export function naloz(S,z,usun){const o=[];if(!isO(z))return o;const pozniej=!usun&&z.savedAt>(S.savedAt||0);
  for(const k of Object.keys(z)){const v=z[k];if(!isO(v))continue;
    if(k==='settings'){if(!usun&&(!isO(S[k])||!(S[k].u>=v.u))){S[k]=v;o.push([k])}}
    else if(k==='*'){if(pozniej)for(const r of Object.keys(v)){S[r]=v[r];o.push([r])}}
    else{const T=isO(S[k])?S[k]:S[k]={};
      for(const id of Object.keys(v)){const x=v[id],a=T[id];
        if(typeof x==='number'){if(!a||!(a.u>x)){delete T[id];o.push([k,id,x])}}else if(!usun&&(!a||!(a.u>=x.u))){T[id]=x;o.push([k,id])}}}}
  if(pozniej)S.savedAt=z.savedAt;return o}
/* Wpisy, którymi różnią się dwa stany. Testy porównują tym po każdym zapisie to, co leży w telefonie, z tym, co widać. Dzień, w którym nic nie ma, znaczy tyle co brak dnia. */
export function roznice(A,B){const o=[],t=x=>x&&Array.isArray(x.items)&&!x.items.length&&Object.keys(x).length<3?undefined:JSON.stringify(x);
  for(const k of new Set([...Object.keys(A),...Object.keys(B)])){const a=A[k],b=B[k];if(k==='savedAt'||t(a)===t(b))continue;
    if(k==='settings'||!isO(a)||!isO(b))o.push(k);else for(const id of new Set([...Object.keys(a),...Object.keys(b)]))if(t(a[id])!==t(b[id]))o.push(k+' '+id)}
  return o}
