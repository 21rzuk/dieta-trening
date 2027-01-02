/* Poprawka powiedziana już po zapisie: „nie, trzy jajka”, „kurczaka było 200”, „nie ser, tylko twaróg”, „kawy nie było”. Zmienia to, co stoi na liście dnia, zamiast dopisywać drugi raz.
   poprawkaZ(tekst, pozycje dnia, czytaj) → null, gdy to nie poprawka albo gdy takiej rzeczy na liście nie ma: wtedy zdanie wpisuje się zwyczajnie.
   Wynik: {ids: pozycje, które znikają, na: pozycja, która wchodzi na miejsce pierwszej, albo null, stara, nowa: do pokazania}. czytaj(tekst) to zwykłe rozumienie zdania. */
import {nz} from './util.js?v=1.66.0';
import {stem} from './zdanie.js?v=1.66.0';
const L='(?:\\d+(?:[.,]\\d+)?|pół|półtora|półtorej|jed(?:en|na|no|ną)|dwa|dwie|trzy|cztery|pięć|sześć|siedem|osiem|dziewięć|dziesięć|sto|dwieście|trzysta|czterysta|pięćset|ćwierć)',
  LICZBA=new RegExp('(?:^|\\s)'+L+'(?![a-zà-ỹ])','iu'),BYL='(?:był[aoy]?|byli|miał[aoy]?|ważył[aoy]?)',
  NR=new RegExp('^'+L+'(?:\\s[a-zà-ỹ]+)?$','iu'),
  // „przepraszam, trzy jajka”, „źle, …”: samo przyznanie się do pomyłki znaczy to samo co „nie, …”
  POMYLKA=/^(?:(?:a|o|oj|ej|hej)[, ]+)*(?:przepraszam|sorry|sorki|źle powiedział[ea]m|źle|błąd|pomyłka|pomylił[ea]m się|chwila|czekaj)(?:[, ]+(?:bo )?)(?=\S)/iu,
  NIE_TO=/^(?:to )?nie tylko |^na (?:śniadanie|drugie|obiad|kolację|deser|przekąskę) |(?:^|\s)(?:nic|niczego|nikt)(?:$|\s)|oprócz|poza tym/iu, // „nie tylko kawa, ale też banan”, „nie jadłem nic oprócz banana” to zwykłe wpisy
  JADL='(?:'+BYL+'|jadł[ea]m|zjadł[ea]m|pił[ea]m|wypił[ea]m)',
  USUN=[/^(?:usuń|skasuj|wykreśl|wywal|wyrzuć|odejmij|zdejmij|zabierz) (.+)$/iu,/^(\S+) (?:zjadł|wypił)[ao]? (?!tylko|cał|poł|pół|też)[a-zà-ỹ]+$/iu,new RegExp('^(.+?),? (?:to )?(?:jednak )?nie '+JADL+'(?: jednak)?$','iu'),/^(?:jednak )?nie (?:było|jadł[ea]m|zjadł[ea]m|pił[ea]m|wypił[ea]m)(?: jednak)? ((?!cał|wszystk|do końca).+)$/iu],
  // [wzorzec, które miejsce to stara rzecz, które nowa]; nowa stoi na końcu albo do przecinka, bo dalej zaczyna się zwykłe zdanie
  ZA=[[/^(?:to )?nie (?:był[aoy]? )?([^,]+?),? (?:tylko|lecz|a) ([^,]+)$/iu,1,2],[/^(?:to )?(?:był[aoy]? )?([^,]+?),? a nie ([^,]+)$/iu,2,1],[new RegExp('^zamiast (\\S+) (?:'+BYL+' )?([^,]+)$','iu'),1,2],[/^(?:zmień|zamień|popraw) (.+?) na ([^,]+)$/iu,1,2],
    [/^nie (\S+(?: \S+)?), ?(?:to )?(?:był[aoy]? )?([^,]+)$/iu,1,2],[new RegExp('^(.+?) nie '+JADL+',? (?:tylko|za to|był[aoy]?) ([^,]+)$','iu'),1,2]],
  OK='(?:(?:jednak|tylko|aż|w sumie|chyba|mniej|więcej|trochę|jakieś|około|koło|z|ze|tak|gdzieś|mniejsz[a-zà-ỹ]+|większ[a-zà-ỹ]+)[, ]+)*',
  RYZU=/^([a-zà-ỹ]+[uaiy]) (\d{2,4}(?: ?g| gram[a-zà-ỹ]*)?)$/iu, // „ryżu 250” to dopowiedziana ilość, a „frytki 250” zwykły wpis
  // „pół”, „dwie trzecie”, „połowa miski”, „wielka micha”
  ILOSC='(?:'+L+'|połow[aęy]|(?:wielk|duż|mał|spor|pełn)[a-zà-ỹ]+(?= (?:mich|misk|talerz|porcj|kub|szklan|kawał|garś)))',
  UL=[[/^połow[aęy]$/iu,.5],[/^(?:jedn[aąę] )?trzeci[aąe]$/iu,1/3],[/^dwie trzecie$/iu,2/3],[/^(?:jedn[aąę] )?(?:czwart[aąe]|ćwiartk[aęi]|ćwierć)$/iu,.25],[/^trzy czwarte$/iu,.75]],
  LEDWO=/^(.+?) (?:to )?(?:prawie|ledwo|ledwie) (?:w ogóle )?(?:nie )?(?:ruszył|zjadł|tknął|tknęł|wypił|jadł|pił)[ea]m$|^(.+?) (?:to )?(?:tylko|ledwo) (?:spróbował|skubnął|skubnęł|posmakował|ugryzł)[ea]m$/iu, // „mizerii prawie nie ruszyłem”: kilka kęsów, czyli jedna piąta
  // [wzorzec, miejsce rzeczy, miejsce ilości (0: ilość stoi przy rzeczy)]
  ILE=[[new RegExp('^(?:zmień|popraw) (.+?) na ('+L+'(?:\\s.*)?)$','iu'),1,2],[new RegExp('^([^,]+?),? '+L+'(?:\\s[a-zà-ỹ]+)?,? (?:a )?nie '+L+'(?:\\s[a-zà-ỹ]+)?$','iu'),1,-1],[new RegExp('^('+L+' [^,]+?),? (?:a )?nie '+L+'(?:\\s[a-zà-ỹ]+)?$','iu'),1,0],
    [new RegExp('^('+L+' [^,]+?) '+BYL+'$','iu'),1,0],[new RegExp('^'+JADL+' tylko ('+L+' [^,]+)$','iu'),1,0],[new RegExp('^z (\\S+) przesadził[ea]m,? (?:bo |a )?(?:(?:było|tylko) )*('+L+'(?:\\s.*)?)$','iu'),1,2],[RYZU,1,2],
    [new RegExp('^nie '+L+' (?:g |gram[a-zà-ỹ]* |sztuk[a-zà-ỹ]* )?([^,]+?),? (?:tylko|lecz|a) ('+L+'(?:\\s[a-zà-ỹ]+)?)$','iu'),1,2],[new RegExp('^([^,]+?),? (?:to )?(?:jednak )?(?:(?:'+BYL+'|zjadł[ea]m|wypił[ea]m) '+OK+'|tylko )('+ILOSC+'(?:\\s.*)?)$','iu'),1,2],[/^(?:o )?(?:nie|jednak|znaczy|wróć)(?: nie)?[, ]+(?:to )?(?:był[aoy]? )?(?:jednak |tylko )?(.+)$/iu,1,0]],
  // „kurczaka było dwa razy mniej”, „o połowę więcej”
  RAZY=new RegExp('^([^,]+?) (?:to )?(?:'+BYL+' )?(?:jednak )?(?:(?:o |z )?(poł)ow[ęy]|(?:ze )?('+L+') razy|(dwu|trzy)krotnie) (mniej|więcej)$','iu'),
  // „o jedno jajko mniej”, „jeszcze jedno jajko mniej, czyli jedno”, „odejmij jedno jajko”
  O_ILE=[new RegExp('^(?:jeszcze )?(?:było )?(?:o )?((?:jednego|jednej|'+L+') [^,]+?) (mniej|więcej|za dużo|za mało)(?:, .+)?$','iu'),new RegExp('^(odejmij|zabierz|zdejmij) ('+L+' [^,]+)$','iu')],
  // „bez masła”, „chleb jednak bez masła”, „wszystko dobrze, tylko bez banana”
  BEZ=/^(?:(?:wszystko|reszta)(?: się)? (?:dobrze|ok|okej|gra|zgadza|tak samo)[, ]+(?:tylko |ale )?|(?:to|nie|jednak|tylko|ale|aha)[, ]+|\S+ (?:to )?jednak )*bez (\S+)$/iu,
  ROZMIAR=new RegExp('^([^, ]+(?: [^, ]+)?) (?:to )?'+BYL+' (?:jednak )?((duż|wielk|spor|większ)|mał|mniejsz|niewielk|nieduż)[a-zà-ỹ]*(?:, ('+L+'.*))?$','iu'),
  POL=[new RegExp('^(.+?) (?:zjadł[ea]m|wypił[ea]m) (?:jednak )?(?:tylko )?(?:pół|połowę)$','iu'),/^(?:połowa|pół) (.+?) został[aoy]?$/iu,/^został[aoy]? (?:połowa|pół) (.+)$/iu],
  CECHA=new RegExp('^(?:t[ea]n? )?([^, ]+(?: (?!to )[^, ]+)?) (?:to '+BYL+'|to|'+BYL+') (?:jednak )?([^,]+)$','iu');
const PRZEKL=/^(?:kurde|kurczę|kurcze|cholera|ups|ojej|aha)[, ]+/iu;
const slowa=t=>(nz(t).match(/[a-z]{3,}/g)||[]).map(stem);
/* ostatnia rzecz z listy, o której mowa; ta sama rzecz wpisana na sztuki to jedna grupa */
function znajdz(txt,items,czytaj){const W=slowa(txt.replace(new RegExp(L+'(?![a-zà-ỹ])','giu'),' '));if(!W.length)return null;
  if(/(^|\s)ani\s|[a-z]l[ea]m(\s|$)/.test(nz(txt).replace(/^(jadl|zjadl|pil|wypil|mial)[ea]m /,'')))return null; // „ani masła”, „nie dojadłem ziemniaków”: to opowiadanie
  const w=czytaj(txt).filter(x=>!x.brak),pasuje=i=>slowa(i.name),R=[...items].reverse(),i=w.length===1&&R.find(i=>i.name===w[0].name)||R.find(i=>W.includes(pasuje(i)[0]))||R.find(i=>pasuje(i).slice(0,3).some(s=>s.length>3&&W[0]===s));
  return i?items.filter(x=>x.name===i.name&&x.meal===i.meal):null}
const razem=G=>G.reduce((s,i)=>({g:s.g+(i.g||0),kcal:s.kcal+i.kcal,p:s.p+i.p,f:s.f+i.f,c:s.c+i.c}),{g:0,kcal:0,p:0,f:0,c:0});
function wynik(G,na){const s=razem(G);return{ids:G.map(i=>i.id),stara:{name:G[0].name,g:s.g,kcal:s.kcal},na:na?{meal:G[0].meal,name:G[0].name,...na}:null}}
const naG=(x,g)=>{const q=k=>x[k]*g/100;return{name:x.name,g,kcal:q('kcal'),p:q('p'),f:q('f'),c:q('c')}};
const liczba=(t,czytaj)=>{t=t.replace(',','.');if(+t)return+t;const x=czytaj(t+' banany')[0],y=czytaj('jeden banan')[0];return x&&y&&x.g/y.g};
/* „mleka nie było” przy kawie z mlekiem zmienia kawę, a nie usuwa jej; „kurczaka nie było” usuwa pierś z kurczaka */
const bezCzego=(co,G,czytaj)=>{const W=slowa(co),N=slowa(G[0].name),x=czytaj(co)[0];if(W.includes(N[0])||x&&x.name===G[0].name)return wynik(G,null);
  const y=czytaj(nz(G[0].name).split(' ')[0]+' bez '+co),g=razem(G).g;return y.length===1&&!y[0].brak&&g&&y[0].name!==G[0].name&&slowa(y[0].name)[0]===N[0]?wynik(G,naG(y[0],g)):null};
const razy=(G,k)=>{const s=razem(G);return wynik(G,{...s.g?{g:s.g*k}:{},kcal:s.kcal*k,p:s.p*k,f:s.f*k,c:s.c*k})};
export function poprawkaZ(tekst,items,czytaj){let t=tekst.trim().replace(/\s+/g,' ').replace(/[.!]+$/,'');if(!items.length||t.length<6||NIE_TO.test(t))return null;let m,G;
  if(POMYLKA.test(t)){t=t.replace(POMYLKA,'');if(!/^(nie|jednak) /iu.test(t)&&LICZBA.test(t)&&!new RegExp('\\s'+BYL+'\\s','iu').test(t))t='nie, '+t;const z=/^([^,]+) zamiast (\S+)$/iu.exec(t);if(z)t='zamiast '+z[2]+' '+z[1]}t=t.replace(PRZEKL,'').replace(/^a (?=nie[, ])/iu,'');
  if((m=RAZY.exec(t))&&(G=znajdz(m[1],items,czytaj))){const k=m[2]?(m[5]==='mniej'?2:1.5):m[4]?(m[4]==='dwu'?2:3):liczba(m[3],czytaj);return k>0?razy(G,/mniej/i.test(m[5])?1/k:k):null}
  for(const[j,re]of O_ILE.entries())if((m=re.exec(t))&&(G=znajdz(m[1+j],items,czytaj))){const x=czytaj(m[1+j]).filter(x=>!x.brak),s=razem(G),g=x.length===1&&x[0].g*(j||/mniej|dużo/i.test(m[2])?-1:1);if(!g||!s.g)return null;return s.g+g<s.g*.1?wynik(G,null):razy(G,(s.g+g)/s.g)}
  if((m=BEZ.exec(t))&&(G=znajdz(m[1],items,czytaj)))return bezCzego(m[1],G,czytaj);
  if((m=ROZMIAR.exec(t))&&(G=znajdz(m[1],items,czytaj))){const s=razem(G),y=czytaj(m[1])[0],x=czytaj(m[4]?m[4]+(/^\d,\d$/.test(m[4])?' l ':' ')+m[1]:(m[3]?'duża ':'mała ')+m[1])[0];if(!s.g||!y||y.brak)return null;if(m[4])return x&&x.g>0?razy(G,x.g/s.g):null;
    const k=x&&!x.brak&&x.g/y.g;return razy(G,k&&(m[3]?k>1.05:k<.95)?k:m[3]?1.3:.7)}
  if((m=new RegExp('^to '+BYL+' ([^,]+)$','iu').exec(t))&&!/ a nie /i.test(t)&&!LICZBA.test(m[1])){const x=czytaj(m[1]);G=x.length===1&&!x[0].brak&&[...items].reverse().filter(i=>slowa(i.name)[0]===slowa(x[0].name)[0]);if(G&&G.length&&!G.some(i=>i.name===x[0].name)){G=G.filter(i=>i.name===G[0].name&&i.meal===G[0].meal);const g=razem(G).g;if(g)return wynik(G,naG(x[0],g))}} // „to było piwo bezalkoholowe”
  if((m=LEDWO.exec(t))&&(G=znajdz(m[1]||m[2],items,czytaj)))return razy(G,.2);
  if((m=/^(\S+)(?: był[aoy]?)? ((?:na|z|ze) [a-zà-ỹ]+(?: [a-zà-ỹ]+)?),? (?:a )?nie (?:na|z|ze) [a-zà-ỹ]+$/iu.exec(t)))t=m[1]+' była '+m[2]; // „owsianka na wodzie, nie na mleku”
  for(const re of USUN)if((m=re.exec(t))&&!/,| i /.test(m[1])&&!LICZBA.test(m[1])&&(G=znajdz(m[1],items,czytaj)))return bezCzego(m[1],G,czytaj)||wynik(G,null);
  for(const re of POL)if((m=re.exec(t))&&(G=znajdz(m[1],items,czytaj)))return razy(G,.5);
  for(const[re,a,b]of ZA)if((m=re.exec(t))&&!LICZBA.test(m[a])&&!NR.test(m[b])&&slowa(m[a]).length&&(G=znajdz(m[a],items,czytaj))){
    const x=czytaj(m[b]);if(x.length!==1||x[0].brak||!(x[0].g>0))return null;if(x[0].name===G[0].name)break; // „nie jajka, trzy jajka”
    return wynik(G,naG(x[0],x[0].g))}
  if((m=CECHA.exec(t))&&!LICZBA.test(m[2])&&(G=znajdz(m[1],items,czytaj))){
    if(/^cał[aey]$/iu.test(m[2])){const x=czytaj(m[2]+' '+m[1]),s=razem(G);return x.length===1&&x[0].g>0&&s.g?razy(G,x[0].g/s.g):null}
    const x=czytaj(m[1]+' '+m[2]),y=czytaj(m[1])[0],n=x[0]&&!x[0].brak&&nz(x[0].name),g=razem(G).g; // „chleb był razowy”, „kawa była bez mleka”: ta sama rzecz, inny rodzaj, więc gramy zostają
    if(x.length===1&&n&&g&&x[0].name!==G[0].name&&(x[0].name!==y?.name||/^bez /i.test(m[2])||slowa(m[2]).some(w=>slowa(n).includes(w))))return wynik(G,naG(x[0],g))}
  m=/^nie [^,]+?,? (?:tylko|lecz|ale) (.+)$/iu.exec(t);const z=m&&/[A-Za-zÀ-ÖØ-ỹ]{3,}/u.test(m[1].replace(new RegExp(L+'(?![a-zà-ỹ])|(?:gram|sztuk|deka|kromk|plast|szklan)[a-zà-ỹ]*','giu'),''))?'nie, '+m[1]:t; // „nie dwa, tylko trzy jajka”
  for(const[re,co_,il]of ILE)if(m=re.exec(z)){const co=m[co_];let ile=il>0?m[il]:'';if(il<0)ile=(new RegExp(L+'(?:\\s[a-zà-ỹ]+)?(?=,? (?:a )?nie )','iu').exec(z.slice(co.length))||[''])[0].replace(/ a$/,'');
    if(!ile&&!LICZBA.test(co)||/,| i( |$)| oraz /.test(co)||ile&&LICZBA.test(co)||!(G=znajdz(co,items,czytaj))||re===RYZU&&nz(G[0].name).startsWith(nz(co)))continue;
    const u=il>0&&UL.find(u=>u[0].test(ile));if(u)return razy(G,u[1]);ile=ile.replace(/^połow[aęy] /iu,'pół ');
    const s=razem(G),kc=/(\d{2,4})\s*(?:kcal|kalori)/i.exec(ile||co);if(kc)return s.kcal>0?razy(G,kc[1]/s.kcal):null;if(!s.g)return null;
    if(/^\d{2,4}$/.test(ile)&&+ile>=20)return razy(G,ile/s.g);
    const x=czytaj(ile?ile+' '+co:co).filter(x=>!x.brak);if(x.length!==1||!(x[0].g>0))return null;return Math.abs(x[0].g-s.g)<.5?{...razy(G,1),tak:1}:razy(G,x[0].g/s.g)} // tak: tyle już stoi na liście
  return null}
