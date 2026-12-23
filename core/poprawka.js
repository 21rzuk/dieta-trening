/* Poprawka powiedziana już po zapisie: „nie, trzy jajka”, „kurczaka było 200”, „nie ser, tylko twaróg”, „kawy nie było”. Zmienia to, co stoi na liście dnia, zamiast dopisywać drugi raz.
   poprawkaZ(tekst, pozycje dnia, czytaj) → null, gdy to nie poprawka albo gdy takiej rzeczy na liście nie ma: wtedy zdanie wpisuje się zwyczajnie.
   Wynik: {ids: pozycje, które znikają, na: pozycja, która wchodzi na miejsce pierwszej, albo null, stara, nowa: do pokazania}. czytaj(tekst) to zwykłe rozumienie zdania. */
import {nz} from './util.js?v=1.44.0';
import {stem} from './zdanie.js?v=1.44.0';
const L='(?:\\d+(?:[.,]\\d+)?|pół|półtora|półtorej|jed(?:en|na|no|ną)|dwa|dwie|trzy|cztery|pięć|sześć|siedem|osiem|dziewięć|dziesięć|sto|dwieście|trzysta|czterysta|pięćset|ćwierć)',
  LICZBA=new RegExp('(?:^|\\s)'+L+'(?![\\p{L}])','iu'),BYL='(?:był[aoy]?|byli|miał[aoy]?)',
  NR=new RegExp('^'+L+'(?:\\s\\p{L}+)?$','iu'),
  // „przepraszam, trzy jajka”, „źle, …”: samo przyznanie się do pomyłki znaczy to samo co „nie, …”
  POMYLKA=/^(?:(?:a|o|oj|ej|hej)[, ]+)*(?:przepraszam|sorry|sorki|źle|błąd|pomyłka|pomylił[ea]m się|chwila|czekaj)[, ]+(?:bo )?/iu,
  NIE_TO=/^(?:to )?nie tylko |^na (?:śniadanie|drugie|obiad|kolację|deser|przekąskę) |(?:^|\s)(?:nic|niczego|nikt)(?:$|\s)|oprócz|poza tym/iu, // „nie tylko kawa, ale też banan”, „nie jadłem nic oprócz banana” to zwykłe wpisy
  JADL='(?:'+BYL+'|jadł[ea]m|zjadł[ea]m|pił[ea]m|wypił[ea]m)',
  USUN=[/^(?:usuń|skasuj|wykreśl|wywal|wyrzuć) (.+)$/iu,new RegExp('^(.+?),? (?:to )?(?:jednak )?nie '+JADL+'(?: jednak)?$','iu'),/^(?:jednak )?nie (?:było|jadł[ea]m|zjadł[ea]m|pił[ea]m|wypił[ea]m)(?: jednak)? ((?!cał|wszystk|do końca).+)$/iu],
  // [wzorzec, które miejsce to stara rzecz, które nowa]; nowa stoi na końcu albo do przecinka, bo dalej zaczyna się zwykłe zdanie
  ZA=[[/^(?:to )?nie (?:był[aoy]? )?([^,]+?),? (?:tylko|lecz|a) ([^,]+)$/iu,1,2],[/^(?:to )?(?:był[aoy]? )?([^,]+?),? a nie ([^,]+)$/iu,2,1],[new RegExp('^zamiast (\\S+) (?:'+BYL+' )?([^,]+)$','iu'),1,2],[/^(?:zmień|zamień|popraw) (.+?) na ([^,]+)$/iu,1,2],
    [/^nie (\S+(?: \S+)?), ?(?:to )?(?:był[aoy]? )?([^,]+)$/iu,1,2],[new RegExp('^(.+?) nie '+JADL+',? (?:tylko|za to|był[aoy]?) ([^,]+)$','iu'),1,2]],
  OK='(?:(?:jednak|tylko|aż|w sumie|chyba|mniej|więcej|trochę|jakieś|około|koło|z)[, ]+)*',
  // [wzorzec, miejsce rzeczy, miejsce ilości (0: ilość stoi przy rzeczy)]
  ILE=[[new RegExp('^(?:zmień|popraw) (.+?) na ('+L+'(?:\\s.*)?)$','iu'),1,2],[new RegExp('^([^,]+?),? '+L+'(?:\\s\\p{L}+)?,? (?:a )?nie '+L+'(?:\\s\\p{L}+)?$','iu'),1,-1],[new RegExp('^('+L+' [^,]+?),? (?:a )?nie '+L+'(?:\\s\\p{L}+)?$','iu'),1,0],
    [new RegExp('^nie '+L+' (?:g |gram\\p{L}* |sztuk\\p{L}* )?([^,]+?),? (?:tylko|lecz|a) ('+L+'(?:\\s\\p{L}+)?)$','iu'),1,2],[new RegExp('^([^,]+?),? (?:to )?(?:jednak )?(?:'+BYL+' '+OK+'|tylko )('+L+'(?:\\s.*)?)$','iu'),1,2],[/^(?:o )?(?:nie|jednak|znaczy|wróć)(?: nie)?[, ]+(?:to )?(?:był[aoy]? )?(?:jednak |tylko )?(.+)$/iu,1,0]],
  POL=[new RegExp('^(.+?) (?:zjadł[ea]m|wypił[ea]m) (?:jednak )?(?:tylko )?(?:pół|połowę)$','iu'),/^(?:połowa|pół) (.+?) został[aoy]?$/iu,/^został[aoy]? (?:połowa|pół) (.+)$/iu],
  CECHA=new RegExp('^([^, ]+(?: [^, ]+)?) (?:to )?'+BYL+' (?:jednak )?([^,]+)$','iu');
const slowa=t=>(nz(t).match(/[a-z]{3,}/g)||[]).map(stem);
/* ostatnia rzecz z listy, o której mowa; ta sama rzecz wpisana na sztuki to jedna grupa */
function znajdz(txt,items,czytaj){const W=slowa(txt.replace(new RegExp(L+'(?![\\p{L}])','giu'),' '));if(!W.length)return null;
  if(/(^|\s)ani\s|[a-z]l[ea]m(\s|$)/.test(nz(txt).replace(/^(jadl|zjadl|pil|wypil|mial)[ea]m /,'')))return null; // „ani masła”, „nie dojadłem ziemniaków”: to opowiadanie
  const w=czytaj(txt).filter(x=>!x.brak),pasuje=i=>slowa(i.name),R=[...items].reverse(),i=w.length===1&&R.find(i=>i.name===w[0].name)||R.find(i=>W.includes(pasuje(i)[0]))||R.find(i=>pasuje(i).slice(0,3).some(s=>s.length>3&&W[0]===s));
  return i?items.filter(x=>x.name===i.name&&x.meal===i.meal):null}
const razem=G=>G.reduce((s,i)=>({g:s.g+(i.g||0),kcal:s.kcal+i.kcal,p:s.p+i.p,f:s.f+i.f,c:s.c+i.c}),{g:0,kcal:0,p:0,f:0,c:0});
function wynik(G,na){const s=razem(G);return{ids:G.map(i=>i.id),stara:{name:G[0].name,g:s.g,kcal:s.kcal},na:na?{meal:G[0].meal,name:G[0].name,...na}:null}}
const naG=(x,g)=>{const q=k=>x[k]*g/100;return{name:x.name,g,kcal:q('kcal'),p:q('p'),f:q('f'),c:q('c')}};
const razy=(G,k)=>{const s=razem(G);return wynik(G,{...s.g?{g:s.g*k}:{},kcal:s.kcal*k,p:s.p*k,f:s.f*k,c:s.c*k})};
export function poprawkaZ(tekst,items,czytaj){let t=tekst.trim().replace(/\s+/g,' ').replace(/[.!]+$/,'');if(!items.length||t.length<6||NIE_TO.test(t))return null;let m,G;
  if(POMYLKA.test(t)){t=t.replace(POMYLKA,'');if(!/^(nie|jednak) /iu.test(t)&&LICZBA.test(t)&&!new RegExp('\\s'+BYL+'\\s','iu').test(t))t='nie, '+t}t=t.replace(/^a (?=nie[, ])/iu,'');
  for(const re of USUN)if((m=re.exec(t))&&!/,| i /.test(m[1])&&!LICZBA.test(m[1])&&(G=znajdz(m[1],items,czytaj)))return wynik(G,null);
  for(const re of POL)if((m=re.exec(t))&&(G=znajdz(m[1],items,czytaj)))return razy(G,.5);
  for(const[re,a,b]of ZA)if((m=re.exec(t))&&!LICZBA.test(m[a])&&!NR.test(m[b])&&slowa(m[a]).length&&(G=znajdz(m[a],items,czytaj))){
    const x=czytaj(m[b]);if(x.length!==1||x[0].brak||!(x[0].g>0))return null;if(x[0].name===G[0].name)break; // „nie jajka, trzy jajka”
    return wynik(G,naG(x[0],x[0].g))}
  if((m=CECHA.exec(t))&&!LICZBA.test(m[2])&&(G=znajdz(m[1],items,czytaj))){
    if(/^cał[aey]$/iu.test(m[2])){const x=czytaj(m[2]+' '+m[1]),s=razem(G);return x.length===1&&x[0].g>0&&s.g?razy(G,x[0].g/s.g):null}
    const x=czytaj(m[1]+' '+m[2]),y=czytaj(m[1])[0],n=x[0]&&!x[0].brak&&nz(x[0].name),g=razem(G).g; // „chleb był razowy”, „kawa była bez mleka”: ta sama rzecz, inny rodzaj, więc gramy zostają
    if(x.length===1&&n&&g&&x[0].name!==G[0].name&&(x[0].name!==y?.name||/^bez /i.test(m[2])||slowa(m[2]).some(w=>slowa(n).includes(w))))return wynik(G,naG(x[0],g))}
  m=/^nie [^,]+?,? (?:tylko|lecz|ale) (.+)$/iu.exec(t);const z=m&&/\p{L}{3,}/u.test(m[1].replace(new RegExp(L+'(?![\\p{L}])|(?:gram|sztuk|deka|kromk|plast|szklan)\\p{L}*','giu'),''))?'nie, '+m[1]:t; // „nie dwa, tylko trzy jajka”
  for(const[re,co_,il]of ILE)if(m=re.exec(z)){const co=m[co_];let ile=il>0?m[il]:'';if(il<0)ile=(new RegExp(L+'(?:\\s\\p{L}+)?(?=,? (?:a )?nie )','iu').exec(z.slice(co.length))||[''])[0].replace(/ a$/,'');
    if(!ile&&!LICZBA.test(co)||/,| i | oraz /.test(co)||ile&&LICZBA.test(co)||!(G=znajdz(co,items,czytaj)))continue;
    const s=razem(G),kc=/(\d{2,4})\s*(?:kcal|kalori)/i.exec(ile||co);if(kc)return s.kcal>0?razy(G,kc[1]/s.kcal):null;if(!s.g)return null;
    if(/^\d{2,4}$/.test(ile)&&+ile>=20)return razy(G,ile/s.g);
    const x=czytaj(ile?ile+' '+co:co).filter(x=>!x.brak);if(x.length!==1||!(x[0].g>0)||Math.abs(x[0].g-s.g)<.5)return null;return razy(G,x[0].g/s.g)}
  return null}
