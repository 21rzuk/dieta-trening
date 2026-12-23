/* Poprawka powiedziana już po zapisie: „nie, trzy jajka”, „kurczaka było 200”, „nie ser, tylko twaróg”, „kawy nie było”. Zmienia to, co stoi na liście dnia, zamiast dopisywać drugi raz.
   poprawkaZ(tekst, pozycje dnia, czytaj) → null, gdy to nie poprawka albo gdy takiej rzeczy na liście nie ma: wtedy zdanie wpisuje się zwyczajnie.
   Wynik: {ids: pozycje, które znikają, na: pozycja, która wchodzi na miejsce pierwszej, albo null, stara, nowa: do pokazania}. czytaj(tekst) to zwykłe rozumienie zdania. */
import {nz} from './util.js?v=1.44.0';
import {stem} from './zdanie.js?v=1.44.0';
const L='(?:\\d+(?:[.,]\\d+)?|pół|półtora|półtorej|jed(?:en|na|no|ną)|dwa|dwie|trzy|cztery|pięć|sześć|siedem|osiem|dziewięć|dziesięć|sto|dwieście|trzysta|czterysta|pięćset|ćwierć)',
  LICZBA=new RegExp('(?:^|\\s)'+L+'(?![\\p{L}])','iu'),BYL='(?:był[aoy]?|byli|miał[aoy]?)',
  USUN=[/^(?:usuń|skasuj|wykreśl|wywal|wyrzuć) (.+)$/iu,new RegExp('^(.+?),? (?:to )?(?:jednak )?nie (?:'+BYL+'|jadł[ea]m|zjadł[ea]m|pił[ea]m|wypił[ea]m)$','iu'),/^(?:jednak )?nie (?:było|jadł[ea]m|zjadł[ea]m|pił[ea]m|wypił[ea]m) ((?!cał|wszystk|do końca).+)$/iu],
  ZA=[/^(?:to )?nie (.+?),? (?:tylko|lecz|ale) (.+)$/iu,/^(?:to )?(?:był[aoy]? )?(.+?), a nie (.+)$/iu,new RegExp('^zamiast (\\S+) (?:'+BYL+' )?(.+)$','iu')],
  ILE=[[new RegExp('^(?:zmień|popraw) (.+?) na ('+L+'(?:\\s.*)?)$','iu'),1],[new RegExp('^(.+?),? (?:to )?(?:jednak )?'+BYL+' (?:jednak |tylko |aż |w sumie |chyba )*('+L+'(?:\\s.*)?)$','iu'),1],[/^(?:o )?(?:nie|jednak|znaczy|wróć)(?: nie)?[, ]+(?:to )?(?:był[aoy]? )?(?:jednak |tylko )?(.+)$/iu,0]];
const slowa=t=>(nz(t).match(/[a-z]{3,}/g)||[]).map(stem);
/* ostatnia rzecz z listy, o której mowa; ta sama rzecz wpisana na sztuki to jedna grupa */
function znajdz(txt,items,czytaj){const W=slowa(txt.replace(new RegExp(L+'(?![\\p{L}])','giu'),' '));if(!W.length)return null;
  const w=czytaj(txt).filter(x=>!x.brak),pasuje=i=>slowa(i.name),R=[...items].reverse(),i=w.length===1&&R.find(i=>i.name===w[0].name)||R.find(i=>W.includes(pasuje(i)[0]))||R.find(i=>pasuje(i).slice(0,3).some(s=>s.length>3&&W[0]===s));
  return i?items.filter(x=>x.name===i.name&&x.meal===i.meal):null}
const razem=G=>G.reduce((s,i)=>({g:s.g+(i.g||0),kcal:s.kcal+i.kcal,p:s.p+i.p,f:s.f+i.f,c:s.c+i.c}),{g:0,kcal:0,p:0,f:0,c:0});
function wynik(G,na){const s=razem(G);return{ids:G.map(i=>i.id),stara:{name:G[0].name,g:s.g,kcal:s.kcal},na:na?{meal:G[0].meal,name:G[0].name,...na}:null}}
const razy=(G,k,kc)=>{const s=razem(G);return wynik(G,{...s.g?{g:s.g*k}:{},kcal:s.kcal*k,p:s.p*k,f:s.f*k,c:s.c*k})};
export function poprawkaZ(tekst,items,czytaj){const t=tekst.trim().replace(/\s+/g,' ').replace(/[.!]+$/,'');if(!items.length||t.length<6)return null;let m,G;
  for(const re of USUN)if((m=re.exec(t))&&!/,| i /.test(m[1])&&!LICZBA.test(m[1])&&(G=znajdz(m[1],items,czytaj)))return wynik(G,null);
  for(const[j,re]of ZA.entries())if(m=re.exec(t)){const[a,b]=j===1?[m[2],m[1]]:[m[1],m[2]];if(slowa(a.replace(new RegExp(L+'(?![\\p{L}])','giu'),' ')).length&&(G=znajdz(a,items,czytaj))){
    const x=czytaj(b);if(x.length!==1||x[0].brak||!(x[0].g>0))return null;const s=razem(G);if(x[0].name===G[0].name&&!LICZBA.test(b))return null;
    const g=x[0].g,q=k=>x[0][k]*g/100;return wynik(G,{name:x[0].name,g,kcal:q('kcal'),p:q('p'),f:q('f'),c:q('c')})}}
  m=/^nie .+?,? (?:tylko|lecz|ale) (.+)$/iu.exec(t);const z=m?'nie, '+m[1]:t; // „nie dwa, tylko trzy jajka”
  for(const[re,odwr]of ILE)if(m=re.exec(z)){const co=odwr?m[1]:m[1],ile=odwr?m[2]:'';
    if(!odwr&&!LICZBA.test(m[1])||/,| i | oraz /.test(co))continue;if(!(G=znajdz(co,items,czytaj)))continue;
    const s=razem(G),kc=/(\d{2,4})\s*(?:kcal|kalori)/i.exec(odwr?ile:m[1]);if(kc)return s.kcal>0?razy(G,kc[1]/s.kcal):null;if(!s.g)return null;
    if(odwr&&/^\d{2,4}$/.test(ile)&&+ile>=20)return razy(G,ile/s.g);
    const x=czytaj(odwr?ile+' '+co:m[1]).filter(x=>!x.brak);if(x.length!==1||!(x[0].g>0))return null;return razy(G,x[0].g/s.g)}
  return null}
