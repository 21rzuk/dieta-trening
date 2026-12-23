/* Niedojedzone i dokładka: „schabowy z ziemniakami, zostawiłem połowę ziemniaków”, „nie dojadłem zupy”, „rosół z dokładką”. Bez DOM.
   Taki kawałek zdania znika, zanim zdanie rozpozna produkty, a potem zmienia ilość tego, o czym mówi. Gdy nie nazywa rzeczy, chodzi o cały talerz bez picia, a zupa, owoc i deser to osobne talerze (talerz).
   „Nie dojadłem” bez liczby to trzy czwarte, a dokładka pół porcji: to przyjęte, nie zmierzone, więc na liście jest dopisek i gramy do przesunięcia. */
import {nz} from './util.js?v=1.44.0';
import {stem,sztWazy} from './zdanie.js?v=1.44.0';
const P='(?:^|[\\s,;.]+)(?:(?:ale|a|i|oraz|tylko|no|bo|przy czym|z czego|jednak|niestety) )*',K='(?: (?:na talerzu|w misce|w miseczce|na pozniej|na jutro|psu))?(?=$|[\\s,;.])',
  KN='(?: (?:na talerzu|w misce|w miseczce|na pozniej|na jutro))?(?=$|[,;.]| (?:i|a|oraz|potem|bo|ale|reszt[aey]|na|do tego|plus) )', // gdy rzecz nie jest nazwana, za spacją nie może stać jej nazwa: „zjadłem pół paczki orzeszków”
  ILE='(polow[aeky]|polowke|pol|cwiartk[eia]|cwierc|jedna trzecia|trzecia czesc|jedna czwarta|troche|troszke|troszeczke|kawalek|kawaleczek|odrobine|resztke|wiekszosc)',
  CO='((?!(?:ale|ani|bez|dla|ledwo|moze|jakies|jedynie|chyba|oraz|potem|jednak|tylko|niestety|bylo|byla|byl|nie|polow|troch|reszt|zjad|zjes|dojad|dojes|skoncz|zostaw|wszyst|jeszcze|talerz|misk)[a-z]*)[a-z]{3,}(?: [a-z]+(?:ej|ego|ych|ich)(?![a-z]))?)',
  ZOST='(?:zostawil[a-z]*|zostal[aoy]?(?: mi)?|nie (?:dojadl|dopil|zjadl|wypil|skonczyl|dokonczyl|zmogl|zmiescil|dal[a-z]* rady (?:zjesc|skonczyc))[a-z]*)',
  NIED='(?:nie (?:dojadl|dopil|skonczyl|dokonczyl|domeczyl)[a-z]*|nie (?:zjadl|wypil|zmogl)[a-z]* (?:do konca|calego|calej|calych|calosci|wszystkiego)|nie dal[a-z]* rady(?: (?:zjesc|skonczyc|dojesc|dopic))?(?: (?:do konca|calego|calej|calosci|wszystkiego))?)',
  OS='(?:(?:moj[a-z]*|nasz[a-z]*) )?(?:cor(?:ka|ce|eczka|eczce)|syn(?:owi|ek|kowi)?|zon(?:a|ie)|maz|mezowi|pies|psu|kot(?:u|owi)?|brat(?:u)?|siostr(?:a|ze)|dzieck[ou]|dzieci(?:om|aki|akom)?|mam(?:a|ie)|tat(?:a|o|cie)|koleg(?:a|dze)|koledze|kolezan(?:ka|ce)|dziewczyn(?:a|ie)|chlopak(?:owi)?|mal[aey](?:mu|j)?|mlod[aey](?:mu|j)?|babci?a?|dziad(?:ek|kowi)|wnu(?:k|kowi|czka|czce)|ktos|komus)',
  OSN='(?:(?:moj[a-z]*|nasz[a-z]*) )?(?:cor(?:ka|eczka)|syn(?:em|kiem)|zona|mezem|psem|kotem|bratem|siostra|dzieckiem|dziecmi|dzieciakami|mama|tata|kolega|kolezanka|kims|dziewczyna|chlopakiem|babcia|dziadkiem|wnukiem|wnuczka)',
  LUDZIE='po (?:dziecku|dzieciach|dzieciakach|synu|synku|corce|coreczce|mezu|zonie|malym|mlodym|malej|siostrze|bracie|wnuku|wnuczce)';
const zjadl=u=>/^(polow|pol)/.test(u)?.5:/trzeci/.test(u)?1/3:/^wieksz/.test(u)?.75:/^(cw|jedna czw)/.test(u)?.25:1/3; // „zjadłem tylko pół”, na odwrót niż przy „zostawiłem”
const zjedz=u=>/^(polow|pol)/.test(u)?.5:/^(cw|jedna czw)/.test(u)?.75:/trzeci/.test(u)?2/3:/^wieksz/.test(u)?.25:.8;
// [wzór, m => {co, k}]: k to część, która została zjedzona; 0 znaczy „w ogóle nie”; tylko: z tego, co przed nim, zostaje samo to; szt: chodzi o jedną z kilku sztuk; tu: liczy się tylko, gdy ta rzecz już padła
const RAZY='(jed(?:en|na|no|nego|nej)|dwa|dwie|dwoch|trzy|trzech)',ileRazy=u=>u[0]==='j'?1:u[0]==='d'?2:3,MOZE='(?:tylko |jedynie |ledwo |moze |jakies |mniej wiecej )*';
const W=[
  [`${P}(?:(?:juz )?(?:bez|nie (?:bral|wzial|wziel|chcial|bylo|mial|dostal)[a-z]*) (?:zadnej |juz )?dokladk[a-z]*|dokladk[a-z]* (?:juz )?nie (?:bral|wzial|wziel|chcial|bylo|mial)[a-z]*)${K}`,()=>({})],
  [`${P}(?:zjadl[a-z]* )?(?:wszystko|calosc) (?:oprocz|procz|poza|bez) ${CO}${K}`,m=>({k:0,co:m[1],tu:1,lista:1})],
  [`${P}(?:tylko |chyba )?${OS}(?: mi)? (?:zjadl|dojadl|wypil|wzial|wziel|podjadl|podkradl|zabral)[a-z]*(?: mi)? (?:z |ze |jakies |chyba |prawie )?${ILE}(?: ${CO})?${K}`,m=>({k:zjedz(m[1]),co:m[2],tu:1})],
  [`${P}(?:${CO} )?${ILE}(?: ${CO})? (?:oddal|dal|odstapil)[a-z]* ${OS}${K}`,m=>({k:zjedz(m[2]),co:m[1]||m[3],tu:1})],
  [`${P}(?:oddal|dal|odstapil)[a-z]* ${OS} ${ILE}(?: ${CO})?${K}`,m=>({k:zjedz(m[1]),co:m[2],tu:1})],
  [`${P}(?:oddal|dal|odstapil)[a-z]* ${ILE}(?: ${CO})? ${OS}${K}`,m=>({k:zjedz(m[1]),co:m[2],tu:1})],
  [`${P}${CO} (?:oddal|dal|wyrzucil)[a-z]*(?: ${OS})?${K}`,m=>({k:0,co:m[1],tu:1})],
  [`${P}(?:oddal|dal|wyrzucil)[a-z]* ${CO}(?: ${OS})?${K}`,m=>({k:0,co:m[1],tu:1,lista:1})],
  [`${P}${ILE} dla (?:corki|coreczki|syna|synka|zony|meza|dzieci|dziecka|dzieciakow|psa|kota|mamy|taty|brata|siostry|kolegi|kolezanki|dziewczyny|chlopaka|babci|dziadka)(?:,?(?: a| i)? ${ILE} dla mnie)?${K}`,m=>({k:zjedz(m[1])})],
  [`${P}${CO} podzielil[a-z]* sie(?: na pol| po polowie)? z ${OSN}${K}`,m=>({k:.5,co:m[1],tu:1})],
  [`${P}podzielil[a-z]* sie(?: ${CO})?(?: na pol| po polowie)? z ${OSN}${K}`,m=>({k:.5,co:m[1],tu:1})],
  [`${P}(?:zjadl|wypil)[a-z]* (?:to |wszystko )?(?:na pol|na spolke|po polowie) z ${OSN}${K}`,()=>({k:.5})],
  [`${P}(?:zjadl|wypil)[a-z]* (?:tylko |to )?do polowy${K}`,()=>({k:.5})],
  [`${P}(?:zjadl[a-z]* (tylko |jedynie |samo )?mieso|(samo|tylko) mieso zjadl[a-z]*)${K}`,m=>({mieso:1,...m[1]||m[2]?{tylko:1,k:1}:{}})],
  [`${P}(?:zjadl[a-z]* (?:tylko|jedynie|sam(?:ego|a|o|e|ych)?)|(?:tylko|jedynie) zjadl[a-z]*) ${CO}${K}`,m=>({tylko:1,k:1,co:m[1],tu:1})],
  [`${P}${CO} (?:zjadl|wypil)[a-z]* (?:tylko |jedynie |moze )?${ILE}${K}`,m=>({k:zjadl(m[2]),co:m[1],tu:1})],
  [`${P}(?:zjadl|wypil)[a-z]* (?:tylko|jedynie) ${ILE} ${CO}${K}`,m=>({k:zjadl(m[1]),co:m[2],tu:1})],
  [`${P}${CO} ${MOZE}${ILE} (?:zjadl|wypil)[a-z]*${K}`,m=>({k:zjadl(m[2]),co:m[1],tu:1})],
  [`${P}(?:zjadl|wypil)[a-z]* ${MOZE}${ILE}${KN}`,m=>({k:zjadl(m[1]),zj:1})],
  [`(?:[,;.] *| (?:i|a|ale|no) )(?:ale |a |no )?${MOZE}${ILE} (?:zjadl|wypil)[a-z]*${KN}`,m=>({k:zjadl(m[1]),zj:1})],
  [`${P}${CO} nie (?:ruszyl|tkn[ae]l|jadl)[a-z]*${K}`,m=>({k:0,co:m[1],tu:1})],
  [`${P}nie (?:ruszyl|tkn[ae]l)[a-z]* ${CO}${K}`,m=>({k:0,co:m[1],tu:1,lista:1})],
  [`(?:[,;.] *|[,;.]? ale )(?:tylko )?bez ${CO}${K}`,m=>({k:0,co:m[1],tu:1,lista:1,bez:1})],
  [`${P}${RAZY}(?: ${CO})? (?:zostawil|oddal|dal|odstapil|odlozyl|schowal)[a-z]*(?: ${OS})?${K}`,m=>({k:.5,minus:ileRazy(m[1]),co:m[2],tu:1})],
  [`${P}${RAZY}(?: ${CO})? (?:zjadl|wzial|wypil|porwal)[a-z]* (?:mi )?${OS}${K}`,m=>({k:.5,minus:ileRazy(m[1]),co:m[2],tu:1})],
  [`${P}(?:to )?(?:byla |bylo )?(?:pol|polowa) porcji${KN}`,()=>({k:.5})],
  [`${P}(?:drugi|trzeci|czwart|ostatni|jedn)(?:ego|iego|iej|ej) ${NIED}${K}`,()=>({k:.75,szt:1})],
  [`${P}zostawil[a-z]* (?:troche |resztke )?na dnie${K}`,()=>({k:.9})],
  [`${P}${CO} ${ZOST} ${ILE}${K}`,m=>({k:zjedz(m[2]),co:m[1]})],
  [`${P}${CO} ${ILE} ${ZOST}${K}`,m=>({k:zjedz(m[2]),co:m[1]})],
  [`${P}${ZOST} ${ILE}(?: ${CO})?${K}`,m=>({k:zjedz(m[1]),co:m[2]})],
  [`${P}${ILE}(?: ${CO})? ${ZOST}${K}`,m=>({k:zjedz(m[1]),co:m[2]})],
  [`${P}(?:reszt[eya](?: ${CO})? (?:zostawil[a-z]*|zostal[ao]?)|zostawil[a-z]* reszt[eya](?: ${CO})?)${K}`,()=>({})],
  [`${P}${NIED} ${CO}${K}`,m=>({k:.75,co:m[1]})],
  [`${P}${CO} ${NIED}${K}`,m=>({k:.75,co:m[1]})],
  [`${P}${NIED}${K}`,()=>({k:.75})],
  [`${P}zostawil[a-z]* ${CO}${K}`,m=>({k:0,co:m[1],lista:1})],
  [`${P}${CO} zostawil[a-z]*${K}`,m=>({k:0,co:m[1]})],
  [`${P}(?:zjadl[a-z]* |wypil[a-z]* )?wiekszosc ${CO}${K}`,m=>({k:.75,co:m[1]})],
  [`(?:^|[\\s,;.]+)(?:(?:z|i|oraz|plus|a|potem|jeszcze|do tego|byla|wzial[a-z]*|wziel[a-z]*|zjadl[a-z]*|bral[a-z]*) )*(?:(dwie|dwiema|dwoma|trzy) )?dokladk[a-z]*(?: ${CO})?(?=$|[\\s,;.])`,m=>({n:m[1]?m[1]==='trzy'?3:2:1,co:m[2]})]].map(([w,f])=>[new RegExp(w),f]);
const ZJEDZONE=/(^|[^a-z])(pol|polow[aey]|polowke|cwierc|trzy czwarte)( [a-z]+)? (zjadl|wypil)|(zjadl|wypil)[a-z]* (tylko |moze |jakies )?(pol|polow|cwierc|trzy czwarte)/,PICIE=/^(kawa|herbat|sok|kompot|woda|cola|piwo|wino|mleko|napoj|kefir|maslanka)/;
const slowa=s=>nz(s).split(/[^a-z]+/).filter(w=>w.length>2),taSama=(a,b)=>{if(stem(a)===stem(b))return true;let p=0;while(p<a.length&&a[p]===b[p])p++;return p>2&&p>=Math.min(a.length,b.length)-2&&Math.max(a.length,b.length)-p<4}, // surówka i surówki, frytki i frytek
  ten=(x,co)=>slowa(x.txt+' '+x.name).some(w=>taSama(w,slowa(co)[0]))
/* Bez nazwy rzeczy: „nie dopiłem” to ostatnie picie, reszta to talerz. Zupa, owoc i deser stoją osobno, więc gdy padły na końcu, chodzi tylko o nie, a gdy wcześniej, zostają w całości. */
const OSOBNO=/^(zupa|rosol|zur|barszcz|krupnik|grochow|kapusniak|flak|chlodnik|krem z|ramen|pho|sernik|szarlot|ciast|tort|lody|banan|jabl|grusz|pomaran|mandaryn|truskaw|winogron|arbuz|czekolad|baton|jogurt|paczek|pacz|drozdz|budyn|kisiel|galaret|makow|piernik|brownie|tiramisu|deser)/;
const talerz=(L,dokl,pij)=>{const p=L.filter(x=>PICIE.test(nz(x.name))),j=L.filter(x=>!p.includes(x)),o=x=>OSOBNO.test(nz(x.name));if(pij&&p.length)return p.slice(-1);if(dokl)return j;return!j.length?p.slice(-1):o(j.at(-1))?j.slice(-1):j.filter(x=>!o(x))};
/* „Resztę zostawiłem na jutro” i „ugotowałem też na jutro” nie zapisują jedzenia na jutro, a „wczoraj zostało pół pizzy, zjadłem ją dzisiaj” to pół pizzy dziś. Woła to także podział na dni w ui/app.js. */
const DOSC=/[ ,]+(?:(?:i|a|bo) )*(?:(?:już|juz) )?(?:mia[łl][ea]m (?:już |juz )?do[śs][ćc]|(?:by[łl][ea]m |jestem )?(?:ju[żz] )?(?:pe[łl]n[yae]|najedzon[yae])|najad[łl][ea]m się)(?=$|[\s,.;])/giu;
const KU='(?:jutro|pojutrze|pozniej|potem|(?:nastepny|drugi) dzien)',LEWO='(?:zostawil|odlozyl|schowal|zamrozil)[a-z]*';
export function naPotem(tekst){let t=String(tekst??'').replace(DOSC,'');
  const w=(re,f)=>{const m=new RegExp(re).exec(nz(t));if(!m)return;const na=f(m);if(na===undefined)return;const n=t.slice(0,m.index)+na+t.slice(m.index+m[0].length);if(/[a-z]{3}/.test(nz(n)))t=n.trim()},z=(m,g)=>{const i=m.index+m[0].lastIndexOf(m[g]);return t.slice(i,i+m[g].length)};
  w(`(?:^|[\\s,;.])(?:wczoraj |z wczoraj |od wczoraj )?zostal[aoy]?(?: mi)?(?: (?:wczoraj|z wczoraj|z obiadu))? ((?:(?:pol|cwierc|kawalek|dwa kawalki|trzy kawalki|troche) )?(?!w |tylko)[a-z]{3,})(?: (?:z|od) (?:wczoraj|obiadu|kolacji))?[ ,]+(?:i |to |wiec )*(?:(?:zjadl|dojadl)[a-z]* (?:ja|je|go|to)|(?:ja|je|go|to) (?:zjadl|dojadl)[a-z]*)(?: (?:dzisiaj|dzis|teraz|rano))?`,m=>' '+z(m,1));
  w(`(^|[,;.]| i| a)\\s*${LEWO}(?: sobie)?(?: ${ILE})? ((?!polow|reszt|troch|na )[a-z]{4,})[a-z ]{0,20}? na ${KU}(?![a-z])`,m=>slowa(t.slice(0,m.index)).some(x=>taSama(x,slowa(m[3])[0]))?undefined:' ');
  w(`(?:[,;.]| i| a|^)\\s*(?:(?:ugotowal|zrobil|usmazyl|upiekl)[a-z]*|(?:wy)?starczy|bedzie|mam|reszt[aey])(?: (?:tez|jeszcze|od razu|wiecej|reszta|troche|cos|obiad))* na (?:${KU}|dwa dni)(?![a-z])`,()=>' ');
  w(`((?:${LEWO}|zostal[aoy]?(?![a-z])|reszt[aeyi])[^,;.]{0,40}?) na ${KU}(?![a-z])`,m=>t.slice(m.index,m.index+m[1].length));
  w(`(${LEWO}[^,;.]{0,40}?) na (?:kolacje|obiad|sniadanie|wieczor)(?![a-z])`,m=>t.slice(m.index,m.index+m[1].length));
  w(`na ${KU} (${LEWO}|zostal[aoy]?(?![a-z]))`,m=>z(m,1));
  return t}
// „nie zjadłem całej pizzy, tylko połowę”: ile, mówi dopiero druga część
const odLiczby=t=>{const m=/(^|[\s,])nie (?:zjadl|dojadl|wypil|skonczyl)[a-z]* cal(?:ego|ej|ych)((?: (?!tylko|moze|jakies)[a-z]+)?[, ]+)(?:(?:ale|a|lecz) )?(?:tylko|moze|jakies)(?= )/.exec(nz(t));if(!m)return t;const i=m.index+m[0].lastIndexOf(m[2]);return(t.slice(0,m.index)+m[1]+t.slice(i).trimStart()).replace(/,\s*,/,',')};
// „warzywa zostawiłem” przy daniu „Kurczak z ryżem i warzywami”: zostaje danie, tylko mniejsze o ćwiartkę
const czolo=s=>slowa(nz(s).split(/ (?:z|ze|i|w|na) /)[0]),glowna=(x,co)=>[x.txt||'',x.name].some(s=>{const C=czolo(s);return C.some(w=>taSama(w,slowa(co)[0]))||/^(filet|piers|udk|udzi|noga|skrzydel|krem|zupa|sok)/.test(C[0]||'')});
/* tekst → {txt: bez tych kawałków, zmien(L): lista po odjęciu i dołożeniu} */
export function czastki(tekst){let t=odLiczby(naPotem(tekst)),op=[];
  const wytnij=(m,na='')=>{t=(t.slice(0,m.index)+(na&&m.index?', ':'')+na+t.slice(m.index+m[0].length)).trim()};
  for(const[a,b]of[[/(^|\s)(podw[óo]jn\p{L}+|podwojn\p{L}+) porcj\p{L}+/iu,'$1dwie porcje'],[/s[łl]odzon\p{L}+ (\p{L}+ [łl]y[żz]eczk\p{L}+)(?! cukru)/iu,'z $1 cukru'],[/(^|\s)potr[óo]jn\p{L}+ porcj\p{L}+/iu,'$1trzy porcje']])t=t.replace(a,b);
  {const m=new RegExp(`(^|[\\s,])${LUDZIE}(?=$|[\\s,.])`).exec(nz(t));if(m&&/(^|\s)(dojad|zjad|skonczyl|dokonczyl|podjad)/.test(nz(t)))wytnij({0:m[0],index:m.index})}
  for(let i=0;i<4;i++){let bylo=0;for(const[re,f]of W){const m=re.exec(nz(t));if(!m)continue;const o={...f(m)},przed=slowa(t.slice(0,m.index)),co=o.co&&t.slice(m.index,m.index+m[0].length),reszta=nz(t.slice(0,m.index)+' '+t.slice(m.index+m[0].length)),
      jest=o.co&&slowa(reszta).some(w=>taSama(w,slowa(o.co)[0])),nazwa=o.co&&co.slice(nz(co).lastIndexOf(o.co),nz(co).lastIndexOf(o.co)+o.co.length);
      if(o.tu&&o.co&&!przed.some(w=>taSama(w,slowa(o.co)[0]))||(!o.co||o.tu)&&!przed.some(w=>!/^(zjadl|wypil|jadl|pil|bylo|dzis|nie$)/.test(w))||o.bez&&przed.at(-1)==='nie')continue; // samo „nie dojadłem” albo „córka zjadła pół pizzy”: nie ma czego odjąć
      if(o.zj&&/pizz/.test(nz(t.slice(0,m.index)).split(/[,;.]/).pop()))continue; // „pizza, zjadłem połowę” to pół całej pizzy, liczy to samo zdanie
      if(!o.co&&!o.zj&&!o.n&&o.k<1&&ZJEDZONE.test(nz(t.slice(0,m.index))))o.k=undefined; // „pół zjadłem, pół zostawiłem”: to jedna i ta sama połowa
      if(o.n)o.k=o.co&&!jest?o.n:1+o.n/2; // „dokładka sałatki” po czymś innym to zwykła porcja sałatki
      wytnij(m,o.co&&!jest&&o.k?nazwa:'');if(o.k!==undefined)op.push({...o,przed,pij:/(dopi|wypi)/.test(m[0])});
      if(o.lista)for(let x;x=new RegExp(`^ ?(?:i|ani|oraz) (?:${ILE} )?${CO}(?=$|[\\s,;.])`).exec(nz(t).slice(m.index).replace(/^\s+/,' '));){if(!przed.some(w=>taSama(w,slowa(x[2])[0])))break;const g=t.slice(m.index),b=g.length-g.replace(/^\s+/,' ').length;t=(t.slice(0,m.index)+g.slice(b+x[0].length)).trim();op.push({k:x[1]?zjedz(x[1]):o.k,co:x[2],przed})}
      bylo=1;break}if(!bylo)break}
  return{txt:t.replace(/^[\s,;.]+|[\s,;]+$/g,''),zmien(L){const{siec,zest}=L;for(const{k,co,przed,tylko,szt,minus,pij,mieso}of op){
    if(mieso){const J=L.filter(x=>!x.brak&&slowa(x.txt||'').some(w=>przed.includes(w))),b=x=>x.p*x.g,w=J.reduce((a,x)=>!a||b(x)>b(a)?x:a,null);L=L.filter(x=>x===w||!J.includes(x)||PICIE.test(nz(x.name)));continue} // „zjadłem samo mięso”: zostaje to, co ma najwięcej białka
    if(tylko){if(L.some(x=>!x.brak&&ten(x,co)))L=L.filter(x=>x.brak||PICIE.test(nz(x.name))||ten(x,co)||!slowa(x.txt||'').some(w=>przed.includes(w)));continue}
    const ja=L.filter(x=>!x.brak&&!x.nic&&(co||!x.txt||slowa(x.txt).some(w=>przed.includes(w)))),c=co?ja.filter(x=>ten(x,co)).slice(-1):minus?ja.slice(-1):talerz(ja,k>1,pij);
    if(!c.length)continue;L=L.flatMap(x=>{if(!c.includes(x))return[x];const obok=co&&k<1&&!glowna(x,co);if(!k&&!obok)return[];
      const N=Math.max(...c.map(y=>y.n||1)),waga=sztWazy(x.name),u=szt?1-(1-k)/Math.max(N,2):minus?x.n>minus?1-minus/x.n:waga&&waga*minus<x.g?1-waga*minus/x.g:.5:obok?1-(1-k)/4:k,g=x.g*u;return[{...x,g:g<10?Math.round(g*10)/10:Math.round(g),n:1,jed:'',...k===1?{}:{cs:k<1?1:2}}]})}L.siec=siec;L.zest=zest;return L}}} // sieć i zestaw jadą razem z listą (core/foods.js: nazwySieci)
