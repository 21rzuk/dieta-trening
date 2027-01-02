/* Niedojedzone i dokładka: „schabowy z ziemniakami, zostawiłem połowę ziemniaków”, „nie dojadłem zupy”, „rosół z dokładką”. Bez DOM.
   Taki kawałek zdania znika, zanim zdanie rozpozna produkty, a potem zmienia ilość tego, o czym mówi. Gdy nie nazywa rzeczy, chodzi o cały talerz bez picia, a zupa, owoc i deser to osobne talerze (talerz).
   „Nie dojadłem” bez liczby to trzy czwarte, a dokładka pół porcji: to przyjęte, nie zmierzone, więc na liście jest dopisek i gramy do przesunięcia. */
import {nz} from './util.js?v=1.65.0';
import {stem,sztWazy} from './zdanie.js?v=1.65.0';
const P='(?:^|[\\s,;.]+)(?:(?:ale|a|i|oraz|tylko|no|bo|przy czym|z czego|jednak|niestety) )*',K='(?: (?:na talerzu|w misce|w miseczce|na pozniej|na jutro|psu))?(?=$|[\\s,;.])',
  KN='(?: (?:na talerzu|w misce|w miseczce|na pozniej|na jutro))?(?=$|[,;.]| (?:i|a|oraz|potem|bo|ale|reszt[aey]|na|do tego|plus) )', // gdy rzecz nie jest nazwana, za spacją nie może stać jej nazwa: „zjadłem pół paczki orzeszków”
  ILE='(polow[aeky]|polowke|pol|cwiartk[eia]|cwierc|jedna trzecia|trzecia czesc|jedna czwarta|troche|troszke|troszeczke|kawalek|kawaleczek|odrobine|resztke|wiekszosc)',
  CO='((?!(?:ale|ani|bez|dla|ledwo|moze|jakies|jedynie|chyba|oraz|potem|jednak|tylko|niestety|bylo|byla|byl|nie|polow|troch|reszt|zjad|zjes|dojad|dojes|skoncz|zostaw|wszyst|jeszcze|talerz|misk|cal[aey]|calosc|jedn|jeden|dwa|dwie|trzy|cztery|drugi|trzeci|ostatni)[a-z]*)[a-z]{3,}(?: [a-z]+(?:ej|ego|ych|ich)(?![a-z]))?)',
  ZOST='(?:(?:zostawil|wyrzucil|odlozyl|schowal)[a-z]*|zostal[aoy]?(?: mi)?|nie (?:dojadl|dopil|zjadl|wypil|skonczyl|dokonczyl|zmogl|zmiescil|dal[a-z]* rady (?:zjesc|skonczyc))[a-z]*)',
  NIED='(?:nie (?:dojadl|dopil|skonczyl|dokonczyl|domeczyl)[a-z]*|nie (?:zjadl|wypil|zmogl)[a-z]* (?:do konca|calego|calej|calych|calosci|wszystkiego)|nie dal[a-z]* rady(?: (?:zjesc|skonczyc|dojesc|dopic))?(?: (?:do konca|calego|calej|calosci|wszystkiego))?)',
  OS='(?:(?:moj[a-z]*|nasz[a-z]*) )?(?:cor(?:ka|ce|eczka|eczce)|syn(?:owi|ek|kowi)?|zon(?:a|ie)|maz|mezowi|pies|psu|kot(?:u|owi)?|brat(?:u)?|siostr(?:a|ze)|dzieck[ou]|dzieci(?:om|aki|akom)?|mam(?:a|ie)|ta(?:ta|to|cie)|kole(?:ga|dze)|kump(?:el|lowi|ela)|kolezan(?:ka|ce)|dziewczyn(?:a|ie)|chlopak(?:owi)?|mal[aey](?:mu|j)?|mlod[aey](?:mu|j)?|babci?a?|dziad(?:ek|kowi)|wnu(?:k|kowi|czka|czce)|ktos|komus)',
  OSN='(?:(?:moj[a-z]*|nasz[a-z]*) )?(?:cor(?:ka|eczka)|syn(?:em|kiem)|zona|mezem|psem|kotem|bratem|siostra|dzieckiem|dziecmi|dzieciakami|mama|tata|kolega|kumplem|kolezanka|kims|dziewczyna|chlopakiem|babcia|dziadkiem|wnukiem|wnuczka)',
  // „frytki zostały”, „surówka nietknięta”: liczy się tylko, gdy ta rzecz już padła, bo „zostały mi pierogi z wczoraj” to zwykły wpis
  LEZY='(?:zostal[aoy]?|zostawion[aey]|nie ?(?:tkniet|ruszon|zjedzon|wypit)[aey])',WCZ='(?: (?:z|ze|od|po) (?:wczoraj[a-z]*|obiadu|kolacji|sniadania|soboty|niedzieli|wigilii|swiat|swietach))',
  LUDZIE='po (?:dziecku|dzieciach|dzieciakach|synu|synku|corce|coreczce|mezu|zonie|malym|mlodym|malej|siostrze|bracie|wnuku|wnuczce)';
const zjadl=u=>/^(polow|pol)/.test(u)?.5:/trzeci/.test(u)?1/3:/^wieksz/.test(u)?.75:/^(cw|jedna czw)/.test(u)?.25:1/3; // „zjadłem tylko pół”, na odwrót niż przy „zostawiłem”
const zjedz=u=>/^(polow|pol)/.test(u)?.5:/^(cw|jedna czw)/.test(u)?.75:/trzeci/.test(u)?2/3:/^wieksz/.test(u)?.25:.8;
// [wzór, m => {co, k}]: k to część, która została zjedzona; 0 znaczy „w ogóle nie”; tylko: z tego, co przed nim, zostaje samo to; szt: chodzi o jedną z kilku sztuk; tu: liczy się tylko, gdy ta rzecz już padła
const RAZY='(jed(?:en|na|no|nego|nej)|dwa|dwie|dwoch|trzy|trzech|cztery|piec|szesc)',ileRazy=u=>u[0]==='j'?1:u[0]==='d'?2:u[0]==='c'?4:u[0]==='p'?5:u[0]==='s'?6:3,MOZE='(?:tylko |jedynie |ledwo |moze |jakies |jakas |chyba |prawie |z |mniej wiecej )*',KTORY='(drugi|trzeci|czwart|ostatni|jedn)(?:ego|iego|iej|ej)',NR={drugi:2,trzeci:3,czwart:4};
const W=[
  [`${P}(?:(?:zostal[aoy]?|zostawil[a-z]*)(?: mi)? (?:jeszcze )?(jeden|dwa|trzy|cztery) kawal[a-z]*|(jeden|dwa|trzy|cztery) kawal[a-z]* (?:mi )?(?:zostal[aoy]?|zostawil[a-z]*)|(?:wszystko |cala )?(?:oprocz|procz|poza|bez) (jedn|dw|trz|czter)[a-z]+ kawal[a-z]*)${K}`,m=>({kaw:ileRazy(m[1]||m[2]||m[3]),k:1,co:'pizza',tu:1})],
  [`${P}${KTORY}(?: ${CO})? (?:juz )?nie (?:(?:wcisn[ae]l|ruszyl|tkn[ae]l|zjadl|jadl|wypil|pil|zmiescil|chcial|napocz[ae]l)[a-z]*)(?: (?:juz|wcale))?${KN}`,m=>({k:.5,minus:1,nr:NR[m[1]]||0,co:m[2],tu:1})], // „dwa kotlety, drugiego już nie wcisnąłem”
  [`${P}(?:(?:juz )?(?:bez|nie (?:bral|wzial|wziel|chcial|bylo|mial|dostal)[a-z]*) (?:zadnej |juz )?dokladk[a-z]*|dokladk[a-z]* (?:juz )?nie (?:bral|wzial|wziel|chcial|bylo|mial)[a-z]*)${K}`,()=>({})],
  [`${P}(?:zjadl[a-z]* )?(?:wszystko|calosc) (?:oprocz|procz|poza|bez) ${CO}${K}`,m=>({k:0,co:m[1],tu:1,lista:1})],
  [`${P}(?:tylko |chyba )?${OS}(?: mi)? (?:zjadl|dojadl|wypil|wzial|wziel|podjadl|podkradl|zabral)[a-z]*(?: mi)? (?:z |ze |jakies |chyba |prawie )?${ILE}(?: ${CO})?${K}`,m=>({k:zjedz(m[1]),co:m[2],tu:1})],
  [`${P}(?:${CO} )?${ILE}(?: ${CO})? (?:oddal|dal|odstapil)[a-z]* ${OS}${K}`,m=>({k:zjedz(m[2]),co:m[1]||m[3],tu:1})],
  [`${P}(?:oddal|dal|odstapil)[a-z]* ${OS} ${ILE}(?: ${CO})?${K}`,m=>({k:zjedz(m[1]),co:m[2],tu:1})],
  [`${P}(?:oddal|dal|odstapil)[a-z]* ${ILE}(?: ${CO})? ${OS}${K}`,m=>({k:zjedz(m[1]),co:m[2],tu:1})],
  [`${P}${CO} (?:zjadl|dojadl|wypil|wzial|wziel|porwal|podkradl)[a-z]* (?:mi )?${OS}${K}`,m=>({k:0,co:m[1],tu:1})],
  [`${P}${CO} (?:oddal|dal|wyrzucil)[a-z]*(?: ${OS})?${K}`,m=>({k:0,co:m[1],tu:1})],
  [`${P}(?:oddal|dal|wyrzucil)[a-z]* ${CO}(?: ${OS})?${K}`,m=>({k:0,co:m[1],tu:1,lista:1})],
  [`${P}${ILE} dla (?:corki|coreczki|syna|synka|zony|meza|dzieci|dziecka|dzieciakow|psa|kota|mamy|taty|brata|siostry|kolegi|kolezanki|dziewczyny|chlopaka|babci|dziadka)(?:,?(?: a| i)? ${ILE} dla mnie)?${K}`,m=>({k:zjedz(m[1])})],
  [`${P}${CO} podzielil[a-z]* sie(?: na pol| po polowie)? z ${OSN}${K}`,m=>({k:.5,co:m[1],tu:1})],
  [`${P}podzielil[a-z]* sie(?: ${CO})?(?: na pol| po polowie)? z ${OSN}${K}`,m=>({k:.5,co:m[1],tu:1})],
  [`${P}(?:zjadl|wypil)[a-z]* (?:to |wszystko )?(?:na pol|na spolke|po polowie) z ${OSN}${K}`,()=>({k:.5})],
  [`${P}${CO} (?:zjadl|wypil)[a-z]* (?:tylko |to )?do polowy${K}`,m=>({k:.5,co:m[1],tu:1})],
  [`${P}(?:zjadl[a-z]*|wypil[a-z]*|zjedzon[a-z]*|wypit[a-z]*) (?:tylko |to )?do polowy${K}`,()=>({k:.5})],
  [`${P}(?:zjadl[a-z]* )?(?:to )?(?:wszystk[a-z]+|calosc|kazde(?:go)?|wszedzie) (?:zjadl[a-z]* |tylko )*(?:po|do|na) pol(?:owie|owy)?${KN}`,()=>({k:.5})], // „wszystko po połowie”
  [`${P}${RAZY}(?: ${CO})? (?:mi |nam )*(?:spadl|upadl|wypadl|wylecial)[a-z]*(?: mi)?${K}`,m=>({k:.5,minus:ileRazy(m[1]),co:m[2],tu:1})],
  [`${P}(?:zjadl[a-z]* (tylko |jedynie |samo )?mieso|(samo|tylko) mieso zjadl[a-z]*)${K}`,m=>({mieso:1,...m[1]||m[2]?{tylko:1,k:1}:{}})],
  [`${P}(?:(?:zjadl[a-z]*|zjedzon[aey]) (?:tylko|jedynie|sam(?:ego|a|o|e|ych)?)|(?:tylko|jedynie) (?:zjadl[a-z]*|zjedzon[aey])) ${CO}${K}`,m=>({tylko:1,k:1,co:m[1],tu:1})],
  [`(?:^|[\\s,;.]+)(?:tylko|jedynie|sam(?:ego|a|o|e|ych)?) ${CO} (?:zjadl[a-z]*|zjedzon[aey])${K}`,m=>({tylko:1,k:1,co:m[1],tu:1})], // „burger z frytkami, sam burger zjedzony”
  [`${P}(?:${CO} (?:zostal[aoy]?|byl[aoy]?)${WCZ}|zostal[aoy]? ${CO}${WCZ}|${CO} (?:zjedzon|wypit)[aey](?: (?:cal[aey]|w calosci))?)${K}`,m=>({co:m[1]||m[2]||m[3],tu:1})],
  [`${P}ktor[aey] (?:mi )?(?:zostal[aoy]?|byl[aoy]?)(?: mi)?${WCZ}${K}`,()=>({})], // „…, ziemniaki zostały z wczoraj” tylko mówi, skąd są
  [`${P}${CO} (?:zjadl|wypil)[a-z]* (?:tylko |jedynie |moze )?${ILE}${K}`,m=>({k:zjadl(m[2]),co:m[1],tu:1})],
  [`${P}(?:zjadl|wypil)[a-z]* (?:tylko |jedynie |moze )?${ILE} ${CO}${K}`,m=>({k:zjadl(m[1]),co:m[2],tu:1})],
  [`${P}${CO} ${MOZE}${ILE} (?:zjadl|wypil)[a-z]*${K}`,m=>({k:zjadl(m[2]),co:m[1],tu:1})],
  [`${P}(?:zjadl|wypil)[a-z]* ${MOZE}${ILE}${KN}`,m=>({k:zjadl(m[1]),zj:1})],
  [`(?:[,;.] *| (?:i|a|ale|no) )(?:ale |a |no )?${MOZE}${ILE} (?:zjadl|wypil)[a-z]*${KN}`,m=>({k:zjadl(m[1]),zj:1})],
  [`${P}(?:${CO} (?:zjadl|wypil)[a-z]* (?:cal[aey]|w calosci|do konca|wszystk[a-z]+)|(?:zjadl|wypil)[a-z]* cal[aey] ${CO})${K}`,m=>({co:m[1]||m[2],tu:1})], // „kaszy zostawiłem połowę, a gulasz zjadłem cały”: gulasz już jest
  [`${P}${CO} zostawil[a-z]* (prawie )?(?:cal[aey]|wszystk[a-z]+)${K}`,m=>({k:m[2]?.15:0,co:m[1],tu:1})],
  [`${P}${CO} (prawie |ledwo )?nie (?:ruszyl|tkn[ae]l|jadl)[a-z]*${K}`,m=>({k:m[2]?.15:0,co:m[1],tu:1})],
  [`${P}nie (?:ruszyl|tkn[ae]l)[a-z]* ${CO}${K}`,m=>({k:0,co:m[1],tu:1,lista:1})],
  [`(?:[,;.] *|[,;.]? ale )(?:tylko )?bez ${CO}${K}`,m=>({k:0,co:m[1],tu:1,lista:1,bez:1})],
  [`${P}${RAZY}(?: ${CO})? (?:mi )?(?:(?:zostawil|oddal|dal|odstapil|odlozyl|schowal)[a-z]*|zostal[aoy]?)(?: ${OS}| mi)?(?!${WCZ})${K}`,m=>({k:.5,minus:ileRazy(m[1]),co:m[2],tu:1})],
  [`${P}(?:(?:zostawil|oddal|dal|odstapil|odlozyl|schowal)[a-z]*|zostal[aoy]?)(?: mi)?(?: ${OS})? ${RAZY}(?! (?:trzeci|czwart|piat|lyz|lyk|kes|gryz|wid|godz|min|dni|osob))(?: ${CO})?${K}`,m=>({k:.5,minus:ileRazy(m[1]),co:m[2],tu:1})],
  [`${P}${CO} (?:tylko|jedynie) ${ILE}${KN}`,m=>({k:zjadl(m[2]),co:m[1],tu:1})],
  [`${P}${RAZY}(?: ${CO})? (?:zjadl|wzial|wypil|porwal)[a-z]* (?:mi )?${OS}${K}`,m=>({k:.5,minus:ileRazy(m[1]),co:m[2],tu:1})],
  [`${P}(?:to )?(?:byla |bylo )?(?:pol|polowa) porcji${KN}`,()=>({k:.5,pp:1})], // pp: „łosoś ryż, ryżu było pół porcji” mówi o samym ryżu i poprawia go zdanie.js
  [`${P}(?:drugi|trzeci|czwart|ostatni|jedn)(?:ego|iego|iej|ej) ${NIED}${K}`,()=>({k:.75,szt:1})],
  [`${P}(?:zostawil[a-z]*|zostal[aoy]?)(?: mi)? (?:(?:troche |resztke )?na dnie|(?:${RAZY}|kilka|pare) (?:lyz|lyk|kes|gryz|wid)[a-z]*)${K}`,()=>({k:.9})],
  [`(?:[,;.] *| )(?:a |ale )${CO} (?:tylko )?${ILE}(?=$|[,;.])`,m=>({k:zjadl(m[2]),co:m[1],tu:1})], // „ryż zjadłem cały, a kurczaka połowę”
  [`${P}${CO} ${ZOST} ${ILE}${K}`,m=>({k:zjedz(m[2]),co:m[1]})],
  [`${P}${CO} ${ILE} ${ZOST}${K}`,m=>({k:zjedz(m[2]),co:m[1]})],
  [`${P}${ZOST} ${ILE} (?:miesa|sosu|skorki|ciasta|brzegow|panierki|farszu|nadzienia|srodka|warzyw)${K}`,m=>({k:1-(1-zjedz(m[1]))/4})], // „kebab, zostało trochę mięsa”
  [`${P}${ZOST} ${ILE}(?: ${CO})?${K}`,m=>({k:zjedz(m[1]),co:m[2]})],
  [`${P}${MOZE}${ILE}(?: ${CO})? ${ZOST}${K}`,m=>({k:zjedz(m[1]),co:m[2]})],
  [`${P}(?:reszt[eya](?: ${CO})? (?:(?:zostawil|wyrzucil|schowal|oddal|dal)[a-z]*(?: ${OS})?|zostal[ao]?)|(?:zostawil|wyrzucil|schowal|oddal|dal)[a-z]*(?: ${OS})? reszt[eya](?: ${CO})?)${K}`,()=>({})],
  [`${P}${NIED} ${CO}${K}`,m=>({k:.75,co:m[1],dom:1})],
  [`${P}${CO} ${NIED}${K}`,m=>({k:.75,co:m[1],dom:1})],
  [`${P}${NIED}${K}`,()=>({k:.75,dom:1})],
  [`${P}nie (?:do konca|cal(?:ego|ej|ych|y|a|e))${KN}`,()=>({k:.75,dom:1})],
  [`${P}zostawil[a-z]* ${CO}${K}`,m=>({k:0,co:m[1],lista:1})],
  [`${P}${CO} zostawil[a-z]*${K}`,m=>({k:0,co:m[1],wstecz:1})],
  [`${P}(?:cal[aey] )?${CO}(?: (?:mi|cal[aey]|niestety|jednak))* ${LEZY}(?: (?:mi|cal[aey]))*${K}`,m=>({k:0,co:m[1],tu:1,wstecz:1})],
  [`${P}${LEZY}(?: (?:mi|cal[aey]|sam[aey]?|tylko))* ${CO}${K}`,m=>({k:0,co:m[1],tu:1,lista:1})],
  [`${P}(?:zjadl[a-z]* |wypil[a-z]* )?wiekszosc ${CO}${K}`,m=>({k:.75,co:m[1]})],
  [`(?:^|[\\s,;.]+)(?:(?:z|i|oraz|plus|a|potem|jeszcze|do tego|byla|wzial[a-z]*|wziel[a-z]*|zjadl[a-z]*|bral[a-z]*) )*(?:(dwie|dwiema|dwoma|trzy) )?dokladk[a-z]*(?: ${CO})?(?=$|[\\s,;.])`,m=>({n:m[1]?m[1]==='trzy'?3:2:1,co:m[2]})]].map(([w,f])=>[new RegExp(w),f]);
const ZJEDZONE=/(^|[^a-z])(pol|polow[aey]|polowke|cwierc|trzy czwarte)( [a-z]+)? (zjadl|wypil)|(zjadl|wypil)[a-z]* (tylko |moze |jakies )?(pol|polow|cwierc|trzy czwarte)/,PICIE=/^(kawa|herbat|sok|kompot|woda|cola|piwo|wino|mleko|napoj|kefir|maslanka)/;
const slowa=s=>nz(s).split(/[^a-z]+/).filter(w=>w.length>2),taSama=(a,b)=>{if(stem(a)===stem(b))return true;let p=0;while(p<a.length&&a[p]===b[p])p++;return p>2&&p>=Math.min(a.length,b.length)-2&&Math.max(a.length,b.length)-p<4}, // surówka i surówki, frytki i frytek
  ten=(x,co)=>slowa(x.txt+' '+x.name).some(w=>taSama(w,slowa(co)[0]))
/* Bez nazwy rzeczy: „nie dopiłem” to ostatnie picie, reszta to talerz. Zupa, owoc i deser stoją osobno, więc gdy padły na końcu, chodzi tylko o nie, a gdy wcześniej, zostają w całości. */
const OSOBNO=/^(zupa|rosol|zur|barszcz|krupnik|grochow|kapusniak|flak|chlodnik|krem z|ramen|pho|sernik|szarlot|ciast|tort|lody|banan|jabl|grusz|pomaran|mandaryn|truskaw|winogron|arbuz|czekolad|baton|jogurt|paczek|pacz|drozdz|budyn|kisiel|galaret|makow|piernik|brownie|tiramisu|deser)/;
const sztuk=x=>x.n>1?x.n:({dwa:2,dwie:2,trzy:3,cztery:4,piec:5,szesc:6})[nz(x.txt||'').split(' ')[0]]||x.n||1;
const talerz=(L,dokl,pij)=>{const p=L.filter(x=>PICIE.test(nz(x.name))),j=L.filter(x=>!p.includes(x)),o=x=>OSOBNO.test(nz(x.name));if(pij&&p.length)return p.slice(-1);if(dokl)return j;return!j.length?p.slice(-1):o(j.at(-1))?j.slice(-1):j.filter(x=>!o(x))};
/* „Resztę zostawiłem na jutro” i „ugotowałem też na jutro” nie zapisują jedzenia na jutro, a „wczoraj zostało pół pizzy, zjadłem ją dzisiaj” to pół pizzy dziś. Woła to także podział na dni w ui/app.js. */
const DOSC=/[ ,]+(?:(?:i|a|bo) )*(?:(?:już|juz) )?(?:mia[łl][ea]m (?:już |juz )?do[śs][ćc]|(?:by[łl][ea]m |jestem )?(?:ju[żz] )?(?:pe[łl]n[yae]|najedzon[yae])|najad[łl][ea]m się)(?=$|[\s,.;])/giu;
const KU='(?:jutro|pojutrze|pozniej|potem|(?:nastepny|drugi) dzien)',LEWO='(?:zostawil|odlozyl|schowal|zamrozil)[a-z]*';
const zOw=w=>w.replace(/([kg])[óo]w$/i,'$1i').replace(/[óo]w$/i,'y'); // „nie dokończyłem pierogów”: to pierogi, cała porcja, a nie jeden
export function naPotem(tekst){let t=String(tekst??'').replace(DOSC,'');
  const w=(re,f)=>{const m=new RegExp(re).exec(nz(t));if(!m)return;const na=f(m);if(na===undefined)return;const n=t.slice(0,m.index)+na+t.slice(m.index+m[0].length);if(/[a-z]{3}/.test(nz(n)))t=n.trim()},z=(m,g)=>{const i=m.index+m[0].lastIndexOf(m[g]);return t.slice(i,i+m[g].length)};
  w(`(?:^|[\\s,;.])(?:wczoraj |z wczoraj |od wczoraj )?zostal[aoy]?(?: mi)?(?: (?:wczoraj|z wczoraj|z obiadu))? ((?:(?:pol|polowa|cwierc|kawalek|dwa kawalki|trzy kawalki|troche|jedna trzecia|resztka) )?(?!w |tylko)[a-z]{3,})(?: (?:z|od) (?:wczoraj|obiadu|kolacji))?[ ,]+(?:i |to |wiec )*(?:(?:zjadl|dojadl)[a-z]* (?:ja|je|go|to)|(?:ja|je|go|to) (?:zjadl|dojadl)[a-z]*)(?: (?:dzisiaj|dzis|teraz|rano))?`,m=>' '+z(m,1));
  {const n=nz(t),m=new RegExp(`^(?:dzisiaj |dzis )?(?:(?:zjadl|wypil)[a-z]* )?(?:tylko |moze |jakies )*(?:${ILE} (?:(?:swojego |calego )?(?:obiadu|sniadania|kolacji|posilku|talerza)|z tego)|(?:wszystko|wszystkiego) po (?:polowie|pol))[ ,:]+(?:(?:byl[aoy]?|czyli|to|a byl[aoy]?|mialem|mialam) )*(?=[a-z]{3})`).exec(n); // „zjadłem połowę obiadu: schabowy, ziemniaki i mizeria”
    if(m&&!/^(w|z|ze|na|do|bo|i|a|ale|reszt|zostaw|potem)( |[a-z]*$)/.test(n.slice(m[0].length))){const r=t.slice(m[0].length),k=nz(r).search(/[ ,]+(?:(?:a|i|potem|potem na|na|do tego) )+(?:obiad|sniadanie|kolacj|podwieczor|przekask)/),i=k<0?r.length:k,p=(/(obiadu|sniadania|kolacji)/.exec(m[0])||[''])[0];
      t=(p?{obiadu:'na obiad ',sniadania:'na śniadanie ',kolacji:'na kolację '}[p]:'')+r.slice(0,i).replace(/[\s,;.]+$/,'')+', zjadłem '+(/^(cw|troch|jedna|kawal|odrob|reszt)/.test(m[1]||'')?t.slice(m[0].indexOf(m[1]),m[0].indexOf(m[1])+m[1].length):/^wieksz/.test(m[1]||'')?'większość':'połowę')+r.slice(i)}}
  {const m=new RegExp(`^(${NIED}) (?:(obiadu|sniadania|kolacji)[ ,:]+(?!(?:w|z|na|do|bo|i|a|ale)(?: |$))(?=[a-z]{3})|(?=[a-z]{3,} (?:z|ze) [^,;.]+$))`).exec(nz(t)); // „nie dokończyłem kurczaka z ryżem”: całego dania
    if(m&&!/zosta|zostaw|reszt|zjad|odda| obiad| sniadan| kolacj| podwiecz| potem/.test(nz(t.slice(m[0].length))))t=({obiadu:'na obiad ',sniadania:'na śniadanie ',kolacji:'na kolację '}[m[2]]||'')+t.slice(m[0].length).replace(/^[A-Za-zÀ-ÖØ-ỹ]+/u,zOw).replace(/[\s,;.]+$/,'')+', '+t.slice(0,m[1].length).toLowerCase()}
  {const n=nz(t),tekst0=t,m=new RegExp(`^(?:dzisiaj |dzis )?(na (?:obiad|sniadanie|kolacje) )?(?:zjadl[a-z]* )?(?:wszystko|calosc) (?:oprocz|procz|poza|bez) (${CO}(?: (?:i|oraz) ${CO})?)[ ,:]+(?:a |to )?(?:(?:byl[aoy]?|czyli|na obiad|mialem|mialam) )*(?=[a-z]{3})`).exec(n);
    if(m&&slowa(n.slice(m[0].length)).some(x=>taSama(x,slowa(m[3])[0]))){const i=m[0].lastIndexOf(m[2],m[0].length-m[2].length);t=t.slice(0,(m[1]||'').length)+t.slice(m[0].length).replace(/[\s,;.]+$/,'')+', zjadłem wszystko oprócz '+tekst0.slice(i,i+m[2].length)}} // „zjadłem wszystko oprócz ziemniaków, był schabowy, ziemniaki i kapusta”
  w(`[ ,]+najpierw (?:pol|polowe|polowa)(?: [a-z]+)?[ ,]+(?:(?:a|i) )?(?:potem|pozniej) (?:(?:drugie |drugie tyle|druga )?(?:pol|polowe|polowa)|reszt[aey])(?: [a-z]+)?(?=$|[,;.])`,()=>''); // „leczo, najpierw pół miski, a potem drugie pół” to jedna porcja
  w(`^(?:zamowil|wzi[ae]l|kupil|zrobil)[a-z]* (?:sobie )?((?:cala |duza |wielka )?pizz[aey])(?: [a-z]+)? (?:na|dla) (?:dwoch|dwoje|dwie|dwojga|troje|trzech|trojga|czworo|czterech|nas)(?: osob[a-z]*)?[ ,]+(?:(?:i|a|z tego|ja) )*(?:zjadl[a-z]* )?((?:jeden|dwa|trzy|cztery|piec|szesc) kawal[a-z]+)(?=$|[,;.])`,m=>z(m,2)+' pizzy');
  w(`(^|[,;.]| i| a)\\s*${LEWO}(?: sobie)?(?: ${ILE})? ((?!polow|reszt|troch|na )[a-z]{4,})[a-z ]{0,20}? na ${KU}(?![a-z])`,m=>slowa(t.slice(0,m.index)).some(x=>taSama(x,slowa(m[3])[0]))?undefined:' ');
  w(`(?:(?:[,;.]| i| a|^)\\s*(?:bedzie|mam)|(?:[,;.]| i| a|^|\\s)\\s*(?:(?:ugotowal|zrobil|usmazyl|upiekl)[a-z]*|(?:wy)?starczy|reszt[aey]))(?: (?:tez|jeszcze|od razu|wiecej|reszta|troche|cos|obiad))* na (?:${KU}|dwa dni)(?![a-z])`,()=>' ');
  w(`((?:${LEWO}|zostal[aoy]?(?![a-z])|reszt[aeyi])[^,;.]{0,40}?) na ${KU}(?![a-z])`,m=>t.slice(m.index,m.index+m[1].length));
  w(`(${LEWO}[^,;.]{0,40}?) na (?:kolacje|obiad|sniadanie|wieczor)(?=$|[,;.]| (?:i|a|ale|oraz|bo) | ${ILE}(?![a-z]))`,m=>t.slice(m.index,m.index+m[1].length));
  w(`na ${KU} (${LEWO}|zostal[aoy]?(?![a-z]))`,m=>z(m,1));
  return t}
// „nie zjadłem całej pizzy, tylko połowę”, „pizza, nie cała, tylko dwa kawałki”: ile, mówi dopiero druga część
const odLiczby=t=>{const m=/(^|[\s,])(?:ale |no )?nie (?:(?:zjadl|dojadl|wypil|skonczyl)[a-z]* )?cal(?:ego|ej|ych|y|a|e)((?: (?!tylko|moze|jakies)[a-z]+)?[, ]+)(?:(?:ale|a|lecz) )?(?:tylko|moze|jakies)(?= )/.exec(nz(t));if(!m)return t;const i=m.index+m[0].lastIndexOf(m[2]);return(t.slice(0,m.index)+m[1]+t.slice(i).trimStart()).replace(/,\s*,/,',')};
// „warzywa zostawiłem” przy daniu „Kurczak z ryżem i warzywami”: zostaje danie, tylko mniejsze o ćwiartkę
const czolo=s=>slowa(nz(s).split(/ (?:z|ze|i|w|na) /)[0]),glowna=(x,co)=>[x.txt||'',x.name].some(s=>{const C=czolo(s);return C.some(w=>taSama(w,slowa(co)[0]))||/^(filet|piers|udk|udzi|noga|skrzydel|krem|zupa|sok)/.test(C[0]||'')});
/* „Stek z frytkami” to w bazie jedno danie, a człowiek potrafi zjeść sam stek albo same frytki. Ile było dodatku, mówią węglowodany: przyjęte 85% węglowodanów takiego dania, a przy kurczaku w sosie 75%.
   dodatek(danie, co) → {bok: sam dodatek, bez(ile): danie bez tej części dodatku} albo null */
const BOKI=[['fryt','Frytki smażone',312,3.4,15,41],['ryz','Ryż biały ugotowany',130,2.7,.3,28],['ziemn','Ziemniaki opiekane',136,2.5,5,21.3],['makaron','Makaron ugotowany',150,5.5,.9,30]];
const BEZ_BOKU=/^(ryz|fryt|makaron)/; // „kurczak tikka masala bez ryżu”: ryż jest dopiero w nazwie dania z bazy
const dodatek=(x,co)=>{const n=nz(x.name),m=/^([a-z -]+?) z (fryt|ryz|ziemn|makaron)[a-z]*/.exec(n);if(!m||!x.g||!x.c||/^(salat|zapiek|zupa mlecz|czekol|golab)/.test(n)||co&&!nz(co).startsWith(m[2]))return null;
  const[,name,kcal,p,f,c]=BOKI.find(b=>b[0]===m[2]),bg=Math.min(.7*x.g,(/^kurczak/.test(n)?.75:.85)*x.c*x.g/c),w={kcal,p,f,c};
  return{bok:{...x,name,kcal,p,f,c,g:Math.round(bg),n:1,jed:'',cs:1},bez:u=>{const d=bg*u,g=x.g-d,o={...x,name:u===1?x.name.slice(0,m[1].length):x.name,g:Math.round(g),n:1,jed:'',cs:u<0?2:1};for(const k in w)o[k]=Math.max(0,Math.round(10*(x[k]*x.g-w[k]*d)/g)/10);o.kcal=Math.round(o.kcal);return o}}};
/* Dyktowanie po polsku zwykle nie stawia przecinków, a „schabowy z ziemniakami zostawiłem połowę” to nie to samo co „ziemniaki zostawiłem”. Przecinek staje przed słowami o resztkach,
   chyba że tuż przed nimi rzecz pada drugi raz („…z ziemniakami ziemniaków nie dojadłem”): wtedy przed nią. */
const LACZY=/^(i|a|ale|oraz|no|bo|tylko|nie|na|do|w|z|ze|o|po|co|to|juz|chyba|jednak|niestety|prawie|potem|zjadl.*|wypil.*|jadl.*|mi|ja|troche|polow.*|pol|jeszcze|tez|przy|czym|czego|moze|jakies|ledwo|jedynie|zamowil.*|kawal.*|jed(en|na|no)|dwa|dwie|trzy|cztery|piec|szesc|(drugi|trzeci|czwart|ostatni|jedn)(ego|iego|iej|ej))$/,
  KTOREGO='(?:drugi|trzeci|czwart|ostatni|jedn)(?:ego|iego|iej|ej)',RESZTKI=[`${KTOREGO}(?: ${CO})? (?:${NIED}|(?:juz )?nie [a-z]+|(?:zostawil|oddal|schowal|odlozyl)[a-z]*)`,`${ZOST} (?:jeszcze )?${ILE}`,NIED,`${ILE}(?: ${CO})? (?:${ZOST}|(?:oddal|dal|odstapil)[a-z]* ${OS})`,`${MOZE}${ILE} (?:zjadl|wypil)[a-z]*`,`${RAZY}(?: ${CO})? (?:zostawil|oddal|dal|odstapil|odlozyl|schowal|zjadl[a-z]* (?:mi )?${OS})[a-z]*`,`(?:zostal[aoy]?(?: mi)?|zostawil[a-z]*) (?:jeszcze )?(?:${RAZY}|cztery|kilka|pare|na dnie)`,`(?:jeden|dwa|trzy|cztery) kawal[a-z]* (?:zostal|zostawil)[a-z]*`,'reszt[eya] (?:zostawil|zostal|wyrzucil|oddal|schowal)[a-z]*',`(?:tylko|jedynie) ${ILE}(?= (?:i|a|oraz|potem) |$|[,;.])`,'(?:zjadl|wypil)[a-z]* (?:tylko )?do polowy','(?:zjadl[a-z]* )?(?:to )?wszystk[a-z]+ (?:zjadl[a-z]* |tylko )*(?:po|do|na) pol(?:owie|owy)?','(?:oprocz|procz|poza) (?:jedn|dw|trz|czter)[a-z]+ kawal[a-z]*','zostawil[a-z]*'].map(w=>new RegExp(`([a-z]+) (${w})(?=$|[\\s,;.])`,'g'));
function przecinki(t){const n=nz(t),G=new Set();
  for(const re of RESZTKI)for(const m of n.matchAll(re)){const przed=slowa(n.slice(0,m.index)),w=m[1],pop=n.slice(0,m.index),g=t.slice(m.index,m.index+w.length);
    if(/^zostawil[a-z]*$/.test(m[2])&&new RegExp(`(^|\\s)(${ILE}|${RAZY}|${KTOREGO})\\s$`).test(pop))continue; // „pół omleta zostawiłem”: przecinek stanie przed „pół”
    if(LACZY.test(w)||/ę$/i.test(g)&&/^zostaw/.test(m[2])||!pop.trim()&&!/^(pol|cw|troch|jed|dw|trz)/.test(m[2]))continue; // „surówkę zostawiłem” i samo „zupy nie dojadłem”: ta rzecz jest nazwana
    if(/[,;.]\s*$/.test(pop)||/(^|\s)(a|ale)\s$/.test(pop)||/(^|\s)(i|oraz)\s$/.test(pop)&&/(ow|u|ej|ego|ych|frytek)$/.test(w))continue; // „…, ryżu nie dojadłem”
    const osobno=/(ow|frytek|u)$/.test(w)&&!/(^|\s)(z|ze|w|na|do|od|po|bez|nie [a-z]+|\d+|(dw|trz|czter|piec|szes|siedem|osiem|dziewi|dziesi|kilk|par[ea]|porcj|talerz|misk|misecz|kawal|szklan|kub[ek]|filizan|lyz|gars|pacz|puszk|sloi|butel|krom|plast|sztuk|duz|mal|cal|spor|troch|pol)[a-z]*)\s$/.test(pop); // „schabowy ziemniaków zostawiłem połowę”
    G.add(przed.some(x=>taSama(x,w))||osobno||/^zostawil[a-z]*$/.test(m[2])&&/^\s*($|[,;.])/.test(n.slice(m.index+m[0].length))?m.index:m.index+w.length)}
  for(const m of n.matchAll(new RegExp(`(?:^|\\s)(?:cal[aey] )?([a-z]+)(?: (?:mi|cal[aey]|niestety|jednak))* (?:${LEZY}|(?:zjedzon|wypit)[aey])(?=$|[\\s,;.])`,'g'))){const i=m.index+(m[0][0]===' '?1:0),pop=n.slice(0,i);if(slowa(pop).some(x=>taSama(x,m[1]))&&!/(^|\s)(i|oraz|a|ale|tylko|sam[aey]?|jedynie|polow[aey]|troche|jed(en|na|no)|dwa|dwie|trzy)\s$/.test(pop))G.add(i)} // „stek z frytkami frytki zostały”
  for(const m of n.matchAll(new RegExp(`[a-z]( )(?:${LEZY}(?: (?:mi|cal[aey]|sam[aey]?|tylko))* |zjedzon[aey] (?:tylko|jedynie|sam[aey]?) |(?:tylko|jedynie|sam[aey]?) (?=[a-z]+ zjedzon))${CO}(?=$|[\\s,;.])`,'g')))if(!slowa(n.slice(0,m.index+1)).slice(0,-1).some(x=>taSama(x,slowa(n.slice(0,m.index+1)).at(-1)))&&slowa(n.slice(0,m.index+1)).some(x=>taSama(x,slowa(m[2])[0]))&&!/(^|\s)(i|oraz|a|ale)$/.test(n.slice(0,m.index+1)))G.add(m.index+1);
  for(const m of n.matchAll(new RegExp(`[a-z]( )bez ${CO}(?=$|[\\s,;.])`,'g')))if(!/(^|\s)(nie|ale|tylko|by[lł][a-z]*|jest|sa|i|a|oraz)$/.test(n.slice(0,m.index+1))&&(BEZ_BOKU.test(m[2])||slowa(n.slice(0,m.index+1)).some(x=>taSama(x,slowa(m[2])[0]))))G.add(m.index+1);
  for(const m of n.matchAll(/nie dojadl[a-z]*(?= (?:kawa|herbat|sok|kompot|woda|cola|piwo|wino))/g))G.add(m.index+m[0].length); // „nie dojadłam kawa z mlekiem”: kawa to już następna rzecz
  for(const i of[...G].sort((a,b)=>b-a))if(!/[,;.]\s*$/.test(t.slice(0,i)))t=t.slice(0,i).trimEnd()+', '+t.slice(i).trimStart();return t}
/* tekst → {txt: bez tych kawałków, zmien(L): lista po odjęciu i dołożeniu} */
export function czastki(tekst){let t=przecinki(odLiczby(naPotem(tekst))),op=[];
  if(new RegExp(`^(?:zjadl[a-z]* )?(?:wszystko|calosc) (?:oprocz|procz|poza) ${CO}(?: (?:i|oraz) ${CO})?[.]?$`).test(nz(t)))t=''; // samo „zjadłem wszystko oprócz surówki” nie mówi, co było na talerzu, a surówki na pewno nie zjadł
  const wytnij=(m,na='')=>{t=(t.slice(0,m.index)+(na&&m.index?', ':'')+na+t.slice(m.index+m[0].length)).trim()};
  for(const[a,b]of[[/((?:^|[^a-zà-ỹ])(?:zostawi[łl][a-zà-ỹ]*|zosta[łl][aoy]?|odda[łl][a-zà-ỹ]*))((?: mi)?)(?: (?:jakie[śs]|jak[ąa][śs]|chyba|mo[żz]e|ze|z|prawie|gdzie[śs]|mniej wi[ęe]cej))+(?= (?:po[łl]|[ćc]wier|jedn|dw|trz|troch|kawa[łl]|wi[ęe]ksz))/iu,'$1$2'],[/(^|\s)(podw[óo]jn[a-zà-ỹ]+|podwojn[a-zà-ỹ]+) porcj[a-zà-ỹ]+/iu,'$1dwie porcje'],[/s[łl]odzon[a-zà-ỹ]+ ([a-zà-ỹ]+ [łl]y[żz]eczk[a-zà-ỹ]+)(?! cukru)/iu,'z $1 cukru'],[/(^|\s)potr[óo]jn[a-zà-ỹ]+ porcj[a-zà-ỹ]+/iu,'$1trzy porcje']])t=t.replace(a,b);
  {const m=new RegExp(`(^|[\\s,])${LUDZIE}(?=$|[\\s,.])`).exec(nz(t));if(m&&/(^|\s)(dojad|zjad|skonczyl|dokonczyl|podjad)/.test(nz(t)))wytnij({0:m[0],index:m.index})}
  for(let i=0;i<4;i++){let bylo=0;for(const[re,f]of W){const m=re.exec(nz(t));if(!m)continue;const o={...f(m)},przed=slowa(t.slice(0,m.index)),co=o.co&&t.slice(m.index,m.index+m[0].length),reszta=nz(t.slice(0,m.index)+' '+t.slice(m.index+m[0].length)),
      jest=o.co&&slowa(reszta).some(w=>taSama(w,slowa(o.co)[0])),nazwa=o.co&&co.slice(nz(co).lastIndexOf(o.co),nz(co).lastIndexOf(o.co)+o.co.length);
      if(o.tu&&o.co&&!przed.some(w=>taSama(w,slowa(o.co)[0]))&&!(o.bez&&BEZ_BOKU.test(o.co))||(!o.co||o.tu)&&!przed.some(w=>!/^(zjadl|wypil|jadl|pil|bylo|dzis|nie$)/.test(w))||o.bez&&/^(nie|jednak|znaczy|sorry|przepraszam)$/.test(przed.at(-1))||o.pp&&przed.slice(0,-1).some(w=>taSama(w,przed.at(-1))))continue; // samo „nie dojadłem” albo „córka zjadła pół pizzy”: nie ma czego odjąć
      if(o.zj&&/pizz/.test(nz(t.slice(0,m.index)).split(/[,;.]/).pop()))continue; // „pizza, zjadłem połowę” to pół całej pizzy, liczy to samo zdanie
      if(!o.co&&!o.zj&&!o.n&&o.k<1&&ZJEDZONE.test(nz(t.slice(0,m.index))))o.k=undefined; // „pół zjadłem, pół zostawiłem”: to jedna i ta sama połowa
      if(o.n&&/dwie porcje/.test(nz(t.slice(0,m.index))))o.k=undefined;else if(o.n)o.k=o.co&&!jest?o.n:1+o.n/2; // „dokładka sałatki” po czymś innym to zwykła porcja sałatki
      wytnij(m,o.co&&!jest&&o.k?o.dom?zOw(nazwa):nazwa:'');if(o.k!==undefined)op.push({...o,przed,pij:/(dopi|wypi)/.test(m[0])});
      if(o.wstecz&&/(^|\s)(i|oraz)[\s,]+$/.test(nz(t.slice(0,m.index)+' '+(/^[\s,;.]*((i|oraz) )?/.exec(nz(m[0]))||[''])[0])))for(let x;x=new RegExp(`(?:^|[\\s,;.])(?:(?:i|oraz) )?${CO}(?: (?:i|oraz))?[\\s,]*$`).exec(nz(t.slice(0,m.index)));){const p=slowa(t.slice(0,x.index));if(!p.some(w=>taSama(w,slowa(x[1])[0])))break;t=t.slice(0,x.index)+t.slice(m.index);m.index=x.index;op.push({k:0,co:x[1],przed:p})} // „surówka i ziemniaki zostały”
      if(o.lista)for(let x;x=new RegExp(`^ ?(?:i|ani|oraz) (?:${ILE} )?${CO}(?=$|[\\s,;.])`).exec(nz(t).slice(m.index).replace(/^\s+/,' '));){if(!przed.some(w=>taSama(w,slowa(x[2])[0])))break;const g=t.slice(m.index),b=g.length-g.replace(/^\s+/,' ').length;t=(t.slice(0,m.index)+g.slice(b+x[0].length)).trim();op.push({k:x[1]?zjedz(x[1]):o.k,co:x[2],przed})}
      bylo=1;break}if(!bylo)break}
  if(op.length)t=t.replace(/[ ,]+bo (?:(?:ju[żz]|mi|si[ęe]|nie|by[łl][a-zà-ỹ]*|za|jaki[śs][a-zà-ỹ]*|troch[ęe]) )+[a-zà-ỹ]+(?=$|[,.;]| (?:a|i|potem) )/giu,''); // „bo była sucha”, „bo się spieszyłam”
  // „nie dałem rady wszystkiego, została jedna czwarta” mówi o tym samym dwa razy: liczy się podana ilość
  for(const d of op.filter(o=>o.dom)){const o=op.find(o=>!o.dom&&!o.szt&&o.k<1&&[o.przed,d.przed].every((A,i,R)=>A.every(w=>R[1-i].includes(w)||/^(nie|dal.*|rady|juz|ale|zje.*|zjad.*|doja.*|dopi.*|wypi.*|(do|s)koncz.*|zmog.*|wszystk.*|cal.*|konca|jakas|jakies|tylko|polow.*|jedna|trzecia|czwarta|zosta.*)$/.test(w)||(d.co||o.co)&&taSama(w,slowa(d.co||o.co)[0])))&&(!o.co||!d.co||taSama(slowa(o.co)[0],slowa(d.co)[0])));if(o){o.co=o.co||d.co;op.splice(op.indexOf(d),1)}}
  return{txt:t.replace(/^[\s,;.]+|[\s,;]+$/g,''),zmien(L){const{siec,zest}=L;for(const{k,co,przed,tylko,szt,minus,nr,pij,mieso,kaw,dom}of op){
    if(kaw){L=L.map(x=>/^pizza/.test(nz(x.name))&&!(x.n>1)?{...x,g:Math.round((480-60*kaw)*(x.g<200?1:x.g<480?x.g/300:x.g/480)),n:1,jed:'',cs:1}:x);continue} // „pizza, zostały dwa kawałki”: z ośmiu, a cała ma 480 g (SZT w core/zdanie.js)
    if(mieso){const J=L.filter(x=>!x.brak&&slowa(x.txt||'').some(w=>przed.includes(w))),b=x=>x.p*x.g,w=J.reduce((a,x)=>!a||b(x)>b(a)?x:a,null);L=L.filter(x=>x===w||!J.includes(x)||PICIE.test(nz(x.name))).map(x=>x===w&&dodatek(x)?.bez(1)||x);continue} // „zjadłem samo mięso”: zostaje to, co ma najwięcej białka
    if(tylko){if(L.some(x=>!x.brak&&ten(x,co)))L=L.filter(x=>x.brak||PICIE.test(nz(x.name))||ten(x,co)||!slowa(x.txt||'').some(w=>przed.includes(w))).map(x=>{const d=ten(x,co)&&dodatek(x);return!d?x:glowna(x,co)?d.bez(1):dodatek(x,co)?.bok||x});continue} // „zjadłem tylko stek” przy „stek z frytkami”
    const ja=L.filter(x=>!x.nic&&(!x.brak||x.txt&&!x.gr)&&(co||!x.txt||slowa(x.txt).some(w=>przed.includes(w)))),c=co?ja.filter(x=>ten(x,co)).slice(-1):minus?[ja.filter(x=>x.n>minus).at(-1)||ja.at(-1)].filter(Boolean):talerz(ja,k>1,pij);
    if(!c.length||nr&&!(sztuk(c[0])>=nr))continue;L=L.flatMap(x=>{if(!c.includes(x))return[x];const bezD=co&&k!==1&&!szt&&!minus&&dodatek(x,co),obok=co&&k<1&&(bezD||!glowna(x,co));if(!k&&!obok)return[];if(bezD)return[bezD.bez(1-k)];
      {const d=co&&k<1&&!szt&&!minus&&!dom&&glowna(x,co)&&dodatek(x);if(d){const b=d.bez(1);return[{...b,g:Math.round(b.g*k)},d.bok]}} // „stek z frytkami, zjadłem pół steka”: frytki zostają w całości
      const N=Math.max(...c.map(y=>y.n||1)),waga=sztWazy(x.name),u=szt?1-(1-k)/Math.max(N,2):minus?sztuk(x)>minus?1-minus/sztuk(x):waga&&waga*minus<x.g?1-waga*minus/x.g:.5:obok?1-(1-k)/4:k,g=x.g*u;if(x.brak)return[{...x,pl:(x.pl||1)*u,cs:k<1?1:2}];return[{...x,pl:(x.pl||1)*u,g:g<10?Math.round(g*10)/10:Math.round(g),n:1,jed:'',...k===1?{}:{cs:k<1?1:2}}]})}L.siec=siec;L.zest=zest;return L}}} // sieć i zestaw jadą razem z listą (core/foods.js: nazwySieci)
