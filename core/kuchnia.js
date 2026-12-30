/* Gotowanie głosem. Bez DOM i bez sieci.
   garnek(zdanie): „gotuję dwa filety i cztery bułki na cztery osoby” to garnek dla wszystkich, a do dziennika idzie jedna porcja.
     Zwraca {na: ile osób albo porcji (0: nie wiadomo), moje: ile z tych porcji jem, got: ktoś powiedział, że gotuje, txt: zdanie bez słów o porcjach} albo null.
   podziel(rzeczy, na, moje): dzieli tylko to, co ma podaną ilość („cztery bułki”); „sałata” bez ilości i tak jest zwykłą porcją dla jednej osoby.
   notatki(tekst): to, co skrót „Szlif” na iPhonie zapisał przez dzień („2026-12-23 17:40 dwa filety…”), z dniem i posiłkiem według godziny. */
const nz=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0142/g,'l');
const ILU={jedn:1,dwie:2,dwa:2,dwoch:2,dwojga:2,dwojk:2,trzy:3,trzech:3,trojga:3,trojk:3,cztery:4,czterech:4,czworga:4,dwoje:2,troje:3,czworo:4,piecioro:5,szescioro:6,siedmioro:7,osmioro:8,czwork:4,piec:5,pieciu:5,pieciorga:5,piatk:5,szesc:6,szesciu:6,szesciorga:6,szostk:6,siedem:7,siedmiu:7,siedmiorga:7,osiem:8,osmiu:8,osmiorga:8,dziesiec:10,dziesieciu:10,dwanascie:12,dwunastu:12},
  L='(\\d{1,2}|jedn[aąeo][jg]?o?|dwie|dwa|dwoch|dwojga|trzy|trzech|trojga|cztery|czterech|czworga|piec|pieciu|pieciorga|szesc|szesciu|szesciorga|siedem|siedmiu|siedmiorga|osiem|osmiu|osmiorga|dziesieciu|dziesiec|dwunastu|dwanascie)',
  ile=t=>/^\d/.test(t)?+t:ILU[t]||(/^jedn/.test(t)?1:0);
const B='(^|[^a-z\\d])',K='(?![a-z\\d])';
const KTO='zon[yae]|maz|meza|syn(?:a|ka|ek)?|cor(?:ki|ka|eczki|eczka)|dziewczyn[ya]|chlopaka?|partner(?:ki|ka|a)?|mam[ya]|tat[ya]|brata?|siostr[ya]|koleg[ia]|kolezank[ia]|narzeczon(?:ej|ego|a|y)|babci[a]?|dziad(?:ka|ek)|tesciow(?:ej|a)|tesci(?:a|u)?|dzieck[ao]|kumpl[ae]|wnuk[a]?|wnuczk[ia]';
// na ile to jest: „na cztery osoby”, „dla czworga”, „dla naszej trójki”, „wyszły cztery porcje”, „dla mnie i żony”
const NA=[[new RegExp(`${B}(?:(?:to |tego )?(?:jest |bedzie |starczy |wystarczy |wyszl[yo] |wyjdzie |wychodz[ia] )?)(?:na|dla|po dzieleniu na) (?:nas )?${L} (?:osob[yae]?|osobach|ludzi|porcj[eiai]|porcji|domownikow|gosci|talerz[ye]|czesci)${K}`),m=>ile(m[2])],
  [new RegExp(`${B}(?:wyszl[yo]|wyjdzie|wyjda|wychodz[ia]|mam z tego|bedzie z tego|jest z tego|to(?: jest)?) (?:mi |nam |z tego )?${L} porcj[eiai]+${K}`),m=>ile(m[2])],
  [new RegExp(`${B}(?:dla|na) (?:nas )?(dwojga|trojga|czworga|pieciorga|szesciorga|siedmiorga|osmiorga|dwoch|trzech|czterech|pieciu|szesciu)${K}(?! (?:kaw|lyz|kost|plast|sztuk|jaj))(?!(?: [a-z]+){0,2} [a-z]+ach(?![a-z]))`),m=>ile(m[2])], // „dwa jajka na trzech kromkach chleba” to nie trzy osoby
  [new RegExp(`${B}(?:dla|na) (?:nas |naszej |calej )*(dwojk|trojk|czwork|piatk|szostk)[iea]${K}`),m=>ile(m[2])],
  [new RegExp(`${B}(?:dla )?(?:mnie|siebie|ja)((?:(?: ?,| i| oraz|) (?:dla )?(?:mojej |mojego |moich |moja |moj )?(?:${KTO}|(?:${L}|dwojk[iaeu]|trojk[iaeu]|czwork[iaeu]) (?:dzieci|dzieciakow|gosci|znajomych|synow|corek|rodzicow)))+)${K}`),m=>1+(m[2].match(new RegExp(`(?:${L}|dwojk|trojk|czwork)[a-z]* (?:dzieci|gosci|znaj|syn|cor|rodz)|(?:^|[ ,])(?:${KTO})${K}`,'g'))||[]).reduce((a,t)=>{const w=t.trim().replace(/^,/,'').split(' ')[0],n=/^(dwojk|trojk|czwork)/.exec(w);return a+(n?ILU[n[0]]:/^\d/.test(w)||ILU[w]?ile(w):1)},0)],
  [new RegExp(`${B}dla ((?:(?:mojej |mojego )?(?:${KTO})(?: ?,|) (?:dla )?)+(?:i|oraz) (?:dla )?)(?:mnie|siebie)${K}`),m=>1+m[2].match(new RegExp(`(?:^|[ ,])(?:${KTO})${K}`,'g')).length],
  [new RegExp(`${B}dla (?:mnie|siebie) (?:i|oraz) (?:dla )?(?:mojej |mojego |moich )?(?:zony|meza|syna|corki|dziewczyny|chlopaka|partnerki|partnera|mamy|taty|brata|siostry|kolegi|kolezanki|narzeczonej|narzeczonego|babci|dziadka|dziecka)${K}`),()=>2],
  [new RegExp(`${B}(?:(?:jest(?:esmy)? |jemy |bylo |bedzie )?nas (?:jest |bylo |bedzie )?|(?:jemy |jedlismy |zjedlismy )?we )(dwoje|troje|czworo|piecioro|szescioro|siedmioro|osmioro)${K}`),m=>ile(m[2])],
  // ile osób, nie wiadomo: aplikacja pyta albo bierze to, co ostatnio
  [new RegExp(`${B}dla (?:(?:calej |mojej |naszej )*(?:rodziny|rodzinki|ekipy)|nas(?: wszystkich)?|wszystkich|domownikow|gosci|(?:mnie|siebie) i (?:dla )?(?:dzieci|rodziny|rodzicow|znajomych|dzieciakow))${K}`),()=>0]];
// ile z tego jem: „zjadłem jedną porcję”, „ja zjem dwie”, „dla mnie jedna”, „zjadłem ćwiartkę”
const JEM='(?:(?:ja |z tego |sam |sama )*(?:zjadl[ae]m|zjem|jem|biore|wzial[ea]m|wzielam|nalozyl[ae]m|bede jadl[a]?|moj[ae]?(?: jest| to)?)(?: z tego| sobie| tylko)*|dla mnie|ja(?: tylko)?)',
  MOJE=[[new RegExp(`${B}${JEM} (?:${L}|(pol|poltorej)|(swoja|swoje|normalna|zwykla))? ?porcj[aeią]+${K}`),m=>m[2]?ile(m[2]):m[3]?m[3]==='pol'?.5:1.5:1],
  [new RegExp(`${B}${JEM} (?:tylko )?(jedna|dwie)(?= *(?:$|[,.;]))`),m=>ile(m[2])],
  [new RegExp(`${B}${JEM} (?:(polowe|polowa|pol(?= (?:tego|z tego|garnka|blachy|patelni)))|(cwiartk[ea]|cwierc|jedna czwart[ae])|(jedna trzeci[ae]|trzecia czesc)|(jedna piat[ae])|(jedna szost[ae])|(dwie trzecie)|(trzy czwarte)|jedna (siodm|osm|dziewiat|dziesiat|dwunast)[ae])(?: (?:z tego|tego|calosci|garnka|blachy|patelni))?${K}`),m=>m[7]?{cz:3,ile:2}:m[8]?{cz:4,ile:3}:{cz:m[2]?2:m[3]?4:m[4]?3:m[5]?5:m[6]?6:{siodm:7,osm:8,dziewiat:9,dziesiat:10,dwunast:12}[m[9]]}]];
/* Z wagi kuchennej: „całość wyszła półtora kilo, zjadłem 500 gramów” to trzecia część garnka. Liczy się tylko para: waga całości i moja waga na końcu myśli („zjadłem 500 gramów truskawek” to zwykły wpis). */
const LG={jeden:1,jedna:1,jedno:1,dwa:2,dwie:2,trzy:3,cztery:4,piec:5,szesc:6,siedem:7,osiem:8,dziewiec:9,dziesiec:10,dwadziescia:20,trzydziesci:30,czterdziesci:40,piecdziesiat:50,szescdziesiat:60,siedemdziesiat:70,osiemdziesiat:80,dziewiecdziesiat:90,sto:100,dwiescie:200,trzysta:300,czterysta:400,piecset:500,szescset:600,siedemset:700,osiemset:800,dziewiecset:900,tysiac:1000,pol:.5,poltora:1.5,cwierc:.25},
  LW=`(?:\\d+(?:[.,]\\d+)?|i|${Object.keys(LG).sort((a,b)=>b.length-a.length).join('|')})`,JW='(?:kilogram(?:a|y|ow)?|kil[oa]|kg|gram(?:a|y|ow)?|gr|g|dag|dkg|dek[ao]?)',
  WG=`((?:${LW} ?)*${JW}(?: (?:i )?(?:${LW} )*${LW}(?: ?(?:gram(?:a|y|ow)?|gr|g))?)?)(?![a-z\\d])`,
  liczb=t=>(t.match(/\d+(?:[.,]\d+)?|[a-z]+/g)||[]).reduce((a,w)=>a+(LG[w]||+w.replace(',','.')||0),0),
  gramy=t=>{const m=new RegExp(`(?:^|[\\d ])(${JW})(?![a-z])`).exec(t),j=m[1],a=liczb(t.slice(0,m.index+m[0].length-j.length)),b=liczb(t.slice(m.index+m[0].length));return(a||1)*(/^k/.test(j)?1000:/^d/.test(j)?10:1)+b},
  CALA=new RegExp(`${B}(?:po (?:ugotowaniu|upieczeniu|usmazeniu|uduszeniu|zrobieniu|wszystkim) )?(?:(?:to )?(?:calosc|calego|wszystko|razem|w sumie|garnek|caly garnek|gotowe)(?: (?:wyszl[aoy]|wychodzi|wazy|wazyl[aoy]?|ma|mialo|to|jest))*|wyszl[aoy](?: (?:z tego|tego|mi|razem))*|wazy|wazyl[aoy]|po (?:ugotowaniu|upieczeniu|usmazeniu|uduszeniu) (?:zostal[aoy]|jest|bylo)(?: z tego)?) ${WG}`),MOJA=new RegExp(`${B}${JEM} (?:tylko )?${WG}(?: z tego| tego)?(?= *(?:$|[,.;]))`),
  MOJA2=new RegExp(`${B}${WG} (?:z tego )?(?:dla mnie|ja zjadl[ae]m|zjadl[ae]m|zjem|nalozyl[ae]m|wzial[ea]m|wzielam|moje)(?= *(?:$|[,.;]))`),MOJAZ=new RegExp(`${B}${JEM} (?:tylko )?${WG} z ${WG}`),MOJA3=new RegExp(`${B}${JEM} (?:tylko )?(\\d{2,4})(?= *(?:$|[,.;]))`);
/* „Wyszło N, zjadłem K”: K z N, obojętnie czy to talerze, kotlety, pudełka czy kawałki. Rzecz po „zjadłem” musi być ta sama co po „wyszło” albo być naczyniem lub kawałkiem („wyszło osiem talerzy, zjadłem dwa jabłka” to osobny owoc). */
const NN='(\\d{1,3}|sto|piecdziesiat|piecdziesieciu|szescdziesiat|siedemdziesiat|osiemdziesiat|dziewiecdziesiat|trzynascie|siedemnascie|dziewietnascie|jed(?:en|na|no|nego|nej)|dw(?:a|ie|och)|trzy|trzech|cztery|czterech|piec|pieciu|szesc|szesciu|siedem|siedmiu|osiem|osmiu|dziewiec|dziewieciu|dziesiec|dziesieciu|jedenascie|dwanascie|dwunastu|czternascie|pietnascie|szesnascie|szesnastu|osiemnascie|dwadziescia|dwudziestu|trzydziesci|czterdziesci)( jeden| dwa| dwie| trzy| cztery| piec| szesc| osiem)?',
  NW={sto:100,piecdziesiat:50,piecdziesieciu:50,szescdziesiat:60,siedemdziesiat:70,osiemdziesiat:80,dziewiecdziesiat:90,trzynascie:13,siedemnascie:17,dziewietnascie:19,dziewiec:9,dziewieciu:9,jedenascie:11,czternascie:14,pietnascie:15,szesnascie:16,szesnastu:16,osiemnascie:18,dwadziescia:20,dwudziestu:20,trzydziesci:30,czterdziesci:40,poltora:1.5,poltorej:1.5,pol:.5},
  licz=(t,d='')=>(NW[t]||ile(t)||0)+(d?ile(d.trim()):0),
  NACZ='talerz|mis[ek]|miseczk|porcj|pudel|pojemnik|sloi|kub[ek]|kawal|sztuk|czes[cz]|plast|krom|lunch|zestaw',NACZ_R=new RegExp(`^(?:${NACZ})`),OSOB=/^(?:talerz|mis[ek]|porcj|pudel|pojemnik|sloi|lunch|zestaw)/,
  WYSZ=new RegExp(`${B}(?:(?:z tego |razem |w sumie |lacznie )*(?:mi |nam )?(?:wyszl[aoy]|wyjdzie|wyjda|wychodz[ia]|powstal[aoy]|nalal[ae]m|starczylo)(?: (?:mi|na|nam|z tego|razem|w sumie|jakies|okolo|z))*|(?:podzielil[ae]m|rozdzielil[ae]m|rozlozyl[ae]m|rozlal[ae]m|pokroil[ae]m|pocial[ea]m|pocielam|podzielone|pokrojone)(?: (?:to|ja|go|je|wszystko|calosc|ciasto))*(?: (?:na|do|w))) ${NN}(?: ([a-z]{3,}))?${K}`),
  KZ=new RegExp(`${B}${JEM} (?:tylko )?${NN}(?: ([a-z]{3,}))? z ${NN}(?: ([a-z]{3,}))?${K}`),
  // „dwanaście placków wyszło”, „sześć kawałków, zjadłem dwa”, „zamroziłem trzy porcje, zjadłem jedną” (wtedy razem cztery)
  WYSZ2=new RegExp(`${B}${NN} ([a-z]{3,}) (?:z tego |mi )?(?:wyszl[aoy]|wyjdzie)${K}`),WYSZ3=new RegExp(`${B}(?:na )?${NN} ((?:${NACZ})[a-z]*)(?=[ ,.;]+(?:ja )?(?:zjadl[ae]m|zjem|moj[ae])${K})`),
  RESZTA=new RegExp(`${B}(?:zamrozil[ae]m|schowal[ae]m|zostal[aoy]|zostaly|odlozyl[ae]m|do zamrazarki(?: poszl[oy])?)(?: (?:na jutro|na pozniej|jeszcze|mi|do lodowki))* ${NN} ((?:${NACZ})[a-z]*)${K}`),
  JA=new RegExp(`${B}${JEM} (?:tylko )?${NN.replace('(\\d','(poltora|poltorej|pol|\\d')}(?: ([a-z]{3,}))?${K}`),
  JA2=new RegExp(`${B}${NN}(?: ([a-z]{3,}))? (?:z tego |z nich )?(?:(?:ja )?zjadl[ae]m|zjem|dla mnie|(?:jest |sa )?moj[ae]?|wzial[ea]m|wzielam)(?= *(?:$|[,.;])| (?:z|ze|i|reszt[aey]) )`),
  INNI=new RegExp(`${B}(?:(?:moj[a-z]* )?(?:${KTO}|dzieci|dzieciaki|reszta rodziny) (?:z(?:jadl|je|jedl|jedz)[a-z]* )?${NN}(?: [a-z]+)??[ ,]+(?:a |i )?)+(?=ja${K})`),
  RESZTE=new RegExp(`${B}(?:a )?(?:reszt[ae]|pozostale) (?:zjadl[a-z]*|zjedl[a-z]*|dla|wzi[ae]l[a-z]*|dostal[a-z]*) (?:${KTO}|dzieci|dzieciaki|rodzina)${K}`),
  DWA_RAZY=new RegExp(`${B}${JEM} ${NN.replace('( jeden','(?: jeden')}(?: porcj[a-z]*)? (?:teraz|dzis|na obiad|w poludnie)[ ,]+(?:a |i |oraz )?${NN.replace('( jeden','(?: jeden')}(?: porcj[a-z]*)? (?:wieczorem|pozniej|potem|na kolacje|po poludniu)${K}`),
  rdzen=w=>w.slice(0,4);
const GOT=new RegExp(`${B}(?:(?:dzis |dzisiaj |teraz |wlasnie |ja |sobie )*(?:u?gotuj[ea](?:my)?|(?:u)?gotowal[ae]m|robi[ea](?: sobie)?|robimy|zrobil[ae]m|s?maz[ea](?:my)?|smazymy|usmazyl[ae]m|(?:u|na)lepil[ae]m|piek[ea]|pieczemy|upiekl[ae]m|dus[zi][ea]|przygotowuj[ea](?:my)?|przygotowal[ae]m|wrzuc(?:am|ilem|ilam)|dorzuc(?:am|ilem|ilam)|dolewam|dosypuj[ea]|kroj[ea]|wbijam|siekam|obieram)(?: (?:sobie|teraz|dzis|dzisiaj|do tego|jeszcze|z tego|to))*(?: (?:do garnka|na patelnie|do miski|do piekarnika|do zupy|do sosu))?|do garnka(?: (?:idzie|ida|leci|leca))?|na patelnie(?: (?:idzie|ida|leci|leca))|do tego (?:idzie|ida|leci|leca)|(?:idzie|ida|leci|leca) (?:do tego|do garnka|na patelnie)) *[:–-]?${K}`,'g');
/* „Robię kanapki, osiem kromek chleba, szynka 200 g”: pierwsze słowo to nazwa tego, co powstaje, a nie jeszcze jedna rzecz, gdy po nim są co najmniej dwa składniki z ilością. */
const DANIE=/^(krupnik|kuti|kapusniak|grochow|ogorkow|pomidorow|flak|kompot|strogon|boeuf|paprykarz|makowiec|keks|brownie|muffin|babecz|szakszuk|hummus|guacamol|paella|pilaw|ratatouil|musak|tart[ay]|quiche|pasztet|past[ay] |galaret|bitk|zraz|rolad|ramen|kluski|knedl|granol|chlodnik|kanapk|burger|hamburger|zup|rosol|zurek|barszcz|bigos|leczo|gulasz|spaghetti|makaron z|lasagn|pizz|zapiekank|risotto|curry|chili|salatk|surowk|omlet|jajecznic|nalesnik|placki|placek|racuch|pancake|pierog|kopytka|golabk|kotlet|klops|pulpet|kurczak w|kurczak z|kurczak curry|gofry|ciasto|szarlotk|sernik|babk|piernik|chleb|sos|krokiet|tortill|wrap|burrito|quesadill|tacos|fasolk|potrawk|owsiank|frytk)/;
const CYF=/\d|(^|[^a-z])(jed[ne]|dw[aoiu]|trz[ye]|czter|piec|szes[cz]|siedem|osiem|dziewi|dziesi|dwana|pol |pol$|poltor|kil[oa]|litr|gars|lyz|szklan|pusz|worecz)/,ZJE=/(^|[^a-z])(?:(?:ja|a|z tego|sam|sama) )*(?:zjadl[ae]m|zjem|nalozyl[ae]m|wzial[ea]m|wzielam|biore)(?: (?:z tego|sobie|tylko|sam|sama))*(?![a-z])/;
/* „Sześć udek…, zjem dwa udka”: po „zjem” stoi to samo jedzenie, co w garnku. Porównuje same spółgłoski, więc „udek” to „udka”, a „jajek” to „jajko”; patrzy tylko na pierwszą rzecz, bo „zjadłem dwa z ziemniakami” mówi o kotletach. Udko i skrzydełko są z upieczonego kurczaka. */
const LICZ='\\d{1,2}|jeden|jedna|jedno|jednego|dwa|dwie|trzy|cztery|piec|szesc|siedem|osiem|dziewiec|dziesiec|jedenascie|dwanascie|kilka|pare',
  ILE_Z=new RegExp(`^\\s*(${LICZ})( (?:kawal\\w+|sztuk\\w*))?(?=\\s*(?:$|[,.;])| (?:z|ze|i)(?![a-z]))`),ILOSC=new RegExp(`(?:^|\\s)(?:${LICZ}|\\d+|pietnascie|dwadziescia|trzydziesci|czterdziesci|(?:pol |poltora )?(?:kilo|kilogram\\w*))(?![a-z])`),
  szk=w=>w[0]+w.slice(1).replace(/[aeiouy]/g,''),rzeczy=t=>(t.match(/[a-z]{3,}/g)||[]).filter(w=>!CYF.test(' '+w+' ')&&!/^(kawal|sztuk|porcj|talerz|misk|plast|krom|jeszcze|tylko|sobie|tego|troch|reszt|oraz)/.test(w)),
  toSamo=(przed,po)=>{const glowa=rzeczy(po.split(/[,;.]| (?:z|ze|i|oraz|do|na|w|od) /)[0]).map(w=>[w,szk(w)]);return rzeczy(przed.replace(GOT,' ')).some(w=>{const s=szk(w);return glowa.some(([v,x])=>x===s?s.length>2||v.slice(0,2)===w.slice(0,2):Math.min(x.length,s.length)>2&&(x.startsWith(s)||s.startsWith(x)))})||/(^|[^a-z])(kurcza|kaczk|indyk|ges)/.test(przed)&&glowa.some(([v])=>/^(ud(o|k)|skrzyd|piers|nozk|noge)/.test(v))};
const pop=s=>s.replace(/\s{2,}/g,' ').replace(/\s+([,.;:])/g,'$1').replace(/([,;:.])(?:\s*[,;:.])+/g,'$1').replace(/^[\s,.;:–-]+|[\s,;:–-]+$/g,'').replace(/^(?:i|a|oraz|to|no)\s+/i,'').replace(/[\s,]+(?:i|a|oraz|to|z tego|no)$/i,'').trim();
/* „Makaron z tuńczykiem, pół kilo makaronu, dwie puszki tuńczyka”, „sałatka grecka z dwóch ogórków, czterech pomidorów i kostki fety”: w garnku liczą się składniki, a nazwa dania tylko mówi, co powstaje. Zostaje, gdy składniki to samo nadzienie („kanapki z 4 plastrów szynki i dwóch jajek” mają jeszcze chleb). */
const MIARA=/^(?:\d+|kil[oa]|kilogram[a-z]*|pol|poltora|cwierc|dw(?:a|ie|och)|trzy|trzech|cztery|czterech|piec|pieciu|szesc|szesciu|siedem|siedmiu|osiem|osmiu|dziewiec|dziesiec|dziesieciu|dwanascie|dwunastu|sto|dwiescie|trzysta|czterysta|piecset|osiemset|puszk[aie]|sloik[a]?|szklank[aie]|kostk[aie]|tabliczk[aie]|opakowani[ae]|paczk[aie]|kulk[aie]|garsc|garsci)$/,
  BAZA_W=[[/^(?:kanapk|tost|zapiekank)/,/chleb|bul(?:k|ek)|bagiet|tost|krom/],[/^(?:burger|hamburger)/,/bul(?:k|ek)/],[/^pizz/,/mak[ai]|ciast/],[/^(?:tortill|wrap|burrito|quesadill|tacos)/,/tortill|plack/],[/^(?:makaron|spaghetti|lasagn)/,/makaron|spaghetti|plat/],[/^(?:nalesnik|pierog|gofr)/,/mak[ai]|ciast/],[/^risotto/,/ryz/],[/^kaszotto/,/kasz|peczak/]];
function bezDania(t){const kto=new RegExp(`^(?:moj[a-z]* )?(?:${KTO}) (?:zrobil|ugotowal|upiekl|usmazyl|ulepil)a? `).exec(nz(t));if(kto)t=t.slice(kto[0].length);const n=nz(t),W=[...n.matchAll(/[a-z\d]+/g)],i=W.findIndex(w=>MIARA.test(w[0]));if(i<1||i>5||!DANIE.test(n+' ')&&!/^(kaszotto|pulled pork|szarpan)/.test(n)||/^(rosol|bulion|jajecznic|omlet|chleb|babk)/.test(n))return t;
  const glowa=W.slice(0,i).map(w=>w[0]).filter(w=>w!=='garnek'),re=n.slice(W[i].index);if(glowa.length>4||glowa.some(w=>/^(i|oraz|do|bylo)$/.test(w))||W.slice(i).filter((w,j,L)=>MIARA.test(w[0])&&!(j&&MIARA.test(L[j-1][0]))).length<(/^(pulled|szarpan)/.test(n)?1:2))return t;
  // „zupa ziemniaki pół kilo, marchewka dwie sztuki”: ilość stoi po rzeczy, więc przed nią jest składnik, a nie nazwa dania
  const JM=/^(?:g|gr|gram[a-z]*|dag|dkg|dek[ao]?|kg|ml|litr[a-z]*|sztuk[a-z]*|i)$/,jm=w=>MIARA.test(w)||JM.test(w);let j=i;while(j<W.length&&jm(W[j][0]))j++;
  if(j===W.length||jm(W[W.length-1][0])||/^\s*[,.;]/.test(n.slice(W[j-1].index+W[j-1][0].length))||glowa.some((w,k)=>k&&!/^(z|ze|na|po|w|con|carne|pork)$/.test(w)&&!/^(z|ze|na|po|w)$/.test(glowa[k-1])&&!/(sk|ck|ow|czn|[dt]n)[aey]$/.test(w)))return t;
  const b=BAZA_W.find(b=>b[0].test(n));return b&&!b[1].test(re)?t:t.slice(W[i].index)}
export function garnek(tekst){
  let src=String(tekst??'').normalize('NFC');if(nz(src).length!==src.length)src=nz(src);
  let na=null,moje=null,got=0,wag=null,czesc=0;const zdejmij=(m,od=m[1].length)=>{const a=m.index+od;src=src.slice(0,a)+' , '+src.slice(m.index+m[0].length)};
  {const n=nz(src),a=CALA.exec(n),b=a&&(MOJA.exec(n)||MOJA2.exec(n)||MOJA3.exec(n));if(a&&b){const c=gramy(a[2]),j=/^\d+$/.test(b[2])?+b[2]:gramy(b[2]);if(j>0&&j<=c){wag=[j,c];for(const m of a.index>b.index?[a,b]:[b,a])zdejmij(m)}}}
  if(!wag){const m=MOJAZ.exec(nz(src)),j=m&&gramy(m[2]),c=m&&gramy(m[3]);if(j>0&&j<=c){wag=[j,c];zdejmij(m)}}
  if(wag&&CYF.test(nz(src))){na=wag[1]/wag[0];moje=1}
  {const m=WYSZ.test(nz(src))&&INNI.exec(nz(src));if(m)zdejmij(m)}{const m=RESZTE.exec(nz(src));if(m)zdejmij(m)}
  {const m=DWA_RAZY.exec(nz(src));if(m){const a=m[2],i=m.index+m[1].length;src=src.slice(0,i)+' zjadłem '+(licz(a)+licz(m[3]))+' '+(/porcj/.test(nz(src))?'porcje':'')+' , '+src.slice(m.index+m[0].length)}} // „zjem jedną teraz, jedną wieczorem”
  if(na===null){const s0=src,n=nz(src),z=KZ.exec(n);let k=0,c=0;
    if(z&&(!z[4]||NACZ_R.test(z[4]))&&(!z[7]||NACZ_R.test(z[7])||z[4]&&rdzen(z[4])===rdzen(z[7]))){k=licz(z[2],z[3]);c=licz(z[5],z[6]);zdejmij(z)}
    else{const w=WYSZ.exec(n)||WYSZ2.exec(n)||RESZTA.exec(n)||WYSZ3.exec(n);if(w){const reszta=!WYSZ.test(n)&&!WYSZ2.test(n)&&RESZTA.test(n);c=licz(w[2],w[3]);const co=w[4]||'',m2=co&&!/^(?:zjadl|zjem|dla|nalozyl|moj|wzial|wziel|jedn|dwa|dwie|trzy)/.test(co)?co:'';zdejmij({index:w.index,0:co&&!m2?w[0].slice(0,-co.length-1):w[0],1:w[1]});
      const n2=nz(src),j=[JA,JA2].map(re=>re.exec(n2)).find(j=>j&&(!j[4]||/^(?:z|ze|reszt|i|a|ale|oraz)$/.test(j[4])||NACZ_R.test(j[4])||m2&&rdzen(j[4])===rdzen(m2)||/^(?:reszt|potem|teraz|dzis|wczor|sobie|zostal)/.test(j[4])));
      if(j){k=licz(j[2],j[3]);const ob=j[4]&&!NACZ_R.test(j[4])&&!(m2&&rdzen(j[4])===rdzen(m2));zdejmij({index:j.index,0:ob?j[0].slice(0,-j[4].length-1):j[0],1:j[1]})}
      else if(OSOB.test(m2)&&!reszta)k=1;if(reszta)c+=k}}
    if(k>0&&k<=c&&(CYF.test(nz(src))||/pizz/.test(nz(src)))){na=c;moje=k;czesc=1}else if(!(c>0&&!k&&!RESZTA.test(nz(s0))&&CYF.test(nz(src))))src=s0} // „wyszło dziesięć kotletów” bez „zjadłem” nie jest następnym jedzeniem
  const src0=src;if(na===null)for(const[re,f]of MOJE){const m=re.exec(nz(src));if(m){moje=f(m);zdejmij(m);break}}
  for(const[re,f]of NA){const m=re.exec(nz(src));if(m){na??=f(m);zdejmij(m);break}}
  if(na>0){const m=/(^|[^a-z])dla (?:(?:calej |mojej |naszej )*rodziny|wszystkich)(?![a-z])/.exec(nz(src));if(m)zdejmij(m)}
  if(na>1&&moje===null){const n=nz(src),j=[JA,JA2].map(re=>re.exec(n)).find(j=>j&&j[4]&&OSOB.test(j[4]));if(j){moje=licz(j[2],j[3]);zdejmij(j)}} // „na osiem talerzy, zjadłem dwa talerze”
  if(na===null&&(moje===1||moje===2)&&!/porcj/.test(nz(src0))){src=src0;moje=null} // „zrobiłem kanapki z serem, zjadłem dwie”: dwie kanapki, a nie dwie porcje
  if(moje&&moje.cz){if(CYF.test(nz(src))){na=moje.cz;moje=moje.ile||1;czesc=1}else{src=src0;moje=null}} // „zjadłem ćwiartkę arbuza” bez żadnej wagi w garnku liczy zwykłe zdanie: zna wagę całego arbuza i całej pizzy
  if(moje===null){const m=ZJE.exec(nz(src)),r=m&&src.slice(m.index+m[0].length),przed=m?nz(src).slice(0,m.index):'',g=[...przed.matchAll(GOT)].pop();if(g){const po=nz(r),n=ILE_Z.exec(po);
    if(/^\s*(wszystko|calosc|sam|sama)(?![a-z])/.test(po)){src=src.slice(0,m.index);na=1}
    else if(toSamo(przed,po))return{na:1,moje:1,got:1,wie:true,txt:pop(r)}; // „wrzucam sześć udek i kilo ziemniaków, zjem dwa udka”: wiadomo wprost, co jest moje
    else if(n){na=1;const b=g.index+g[0].length,rz=src.slice(b,m.index).replace(/^[\s:–-]+|(?:[\s,]+(?:i|a|ale|potem|z tego))?[\s,]*$/gi,''),l=ILOSC.exec(nz(rz)); // „zrobiłam osiem naleśników, zjadłam trzy”: do dnia idą trzy naleśniki
      if(rz&&!/[,;]| i /.test(rz)&&(l?!l.index:!n[2]))src=src.slice(0,b)+' '+n[1]+(n[2]||'')+' '+(l?rz.slice(l[0].length):rz)+r.slice(n[0].length)}}} // cała reszta („zjadłem z chlebem”, „i zjadłam batona”) to dalszy ciąg tego samego posiłku
  {const N=nz(src),m=[...N.matchAll(GOT)].pop();if(m&&CYF.test(N.slice(0,m.index))){const r=N.slice(m.index+m[0].length).trim();if(!CYF.test(r)&&!/[,;]/.test(r)&&DANIE.test(r))src=src.slice(0,m.index+m[0].length)}} // „trzy jajka, dwa plastry boczku, robię jajecznicę”: na końcu nazwa dania, a nie następna rzecz
  const G=[...nz(src).matchAll(GOT)].reverse();for(const m of G){got=1;const a=m.index+m[1].length;src=src.slice(0,a)+', '+src.slice(m.index+m[0].length)}
  if(got||na!==null)src=src.replace(/(^|[\s,])(?:ca[łl]y |du[żz]y |wielki )?(?:gar|garnek|garnka|gara|blach[eę]|blaszk[eę]|patelni[eę]|brytfann[eę])(?=[\s,.]|$)/gi,'$1');
  if(na===null&&!got&&moje===null)return null;
  if(na===null&&moje!==null&&!got)return null; // „zjadłem jedną porcję lodów”: zwykły wpis
  src=bezDania(pop(src));if(got)src=src.replace(/^(?:shake|szejk|koktajl)[’'a-z]*\s*[,:]\s*/i,''); // „robię szejka, banan, mleko, miarka odżywki”
  return{na:na||0,moje:moje||1,got,wie:na!==null,txt:src,...wag&&na===wag[1]/wag[0]?{wag}:{},...czesc?{czesc}:{}}}

/* Samo „dwa filety” w polskiej kuchni to pierś z kurczaka; „filet z dorsza”, „filet rybny” i „filet śledziowy” zostają sobą. */
const DALEJ='(?=\\s*(?:$|[,.;+\\d])|\\s+(?:i|oraz|plus|na|dla|do|dwa|dwie|trzy|cztery|pięć|sześć|osiem|pół|kilo|kilogram)(?:\\s|$))',FILET=new RegExp('(^|\\s)(filet(?:y|ów|a|em|ami|ka|ki|ków)?)'+DALEJ,'giu');
// słowa, które przy gotowaniu wpadają same i nie są jedzeniem
const WTRACE=/(^|[\s,.])(?:kurw[aeyoę]+|kurde|kurczę|cholera|jeba[nć]\S*|w chuj|wiesz|no wiesz|nie wiem|tam|yyy+|eee+|hmm+)(?=$|[\s,.])/giu;
// „cztery burgery, cztery bułki”: skoro bułki są osobno, burger to sam kotlet
const kotlet=t=>/bu[łl](?:k|ek)/i.test(t)?t.replace(/(dwa|trzy|cztery|pięć|sześć|osiem|\d+) (?:ham)?burger(?:y|ów)(?=$|[\s,.])/gi,'$1 kotlety wołowe'):t;
/* Nazwy kaw z kawiarni: „americano” to czarna kawa, a nie amerykański sos, „kawa flat white” to jedna kawa, „kawa z pianką” ma spienione mleko, a nie cukierki. „Bawarka” to herbata z mlekiem. */
const KAWY=[[/(^|[\s,.])(?:kaw[aęyi] )?ameri[ck]ano(?=$|[\s,.])/giu,'$1kawa czarna'],[/(^|[\s,.])kaw[aęyi] (?=(?:[ck]app?uc+h?ino|flat ?white|espresso|cortado)(?:$|[\s,.]))/giu,'$1'],[/(^|[\s,.])cortado(?=$|[\s,.])/giu,'$1mała kawa z mlekiem'],
  [/(^|[\s,.])flat ?white (?=na (?:napoju )?(?:owsian|sojow|migdałow|kokosow))/giu,'$1latte '],[/(^|[\s,.])(kaw[aęyi]) z piank[ąa](?=$|[\s,.])/giu,'$1$2 z mlekiem'],[/(^|[\s,.])bawark[aęi](?=$|[\s,.])/giu,'$1herbata z mlekiem']];
export const potoczne=t=>KAWY.reduce((t,[w,na])=>t.replace(w,na),kotlet(String(t??''))).replace(WTRACE,'$1').replace(/(^|[\s,])do (?:g[łl][ęe]bokiego )?sma[żz]enia(?=$|[\s,.])/giu,'$1').replace(FILET,'$1piersi z kurczaka').replace(/(^|\s)(dwie|trzy|cztery|\d) (pietruszk[ai])(?=$|[\s,.])/giu,'$1$2 korzeń pietruszki');

/* W garnku waży się przed gotowaniem: „pół kilo makaronu” to suchy makaron, a „kilogram piersi” surowa. Zamienia tylko to, co podano na wagę. */
const RODZ=[[/^makaron pelno.*ugot/,'makaron pelnoziarnisty suchy'],[/^makaron ugot/,'makaron suchy'],[/^ryz brazowy ugot/,'ryz brazowy suchy'],[/^ryz bialy ugot/,'ryz bialy suchy'],[/^kasza gryczana ugot/,'kasza gryczana sucha'],[/^kasza jaglana ugot/,'kasza jaglana sucha'],[/^bulgur ugot/,'bulgur suchy'],[/^kuskus ugot/,'kuskus suchy'],[/^kasza jeczmienna \(peczak\) ugot/,'kasza jeczmienna (peczak) sucha'],[/^komosa ryzowa \(quinoa\) ugot/,'komosa ryzowa (quinoa) sucha'],[/^soczewica ugot/,'soczewica sucha'],[/^fasola (biala|czarna|czerwona) ugot/,'fasola $1 sucha'],[/^groch luskany ugot/,'groch luskany suchy'],[/^makaron ryzowy ugot/,'makaron ryzowy suchy'],[/^piers z kurczaka pieczona/,'piers z kurczaka surowa']],
  WAGA=/(^|[^a-z])(\d+ ?(g|gr|kg|dag|dkg)|gram\w*|kil[oa]\w*|dek[ao]\w*|dekagram\w*|opakowan\w+|paczk\w+|szklan\w+|worecz\w+)(?![a-z])/;
export function surowe(x,baza){if(x.brak||!WAGA.test(nz(x.txt)))return x;const n=nz(x.name),r=RODZ.find(r=>r[0].test(n))||!/kotlet/.test(nz(x.txt))&&/^kotlet mielony/.test(n)&&[/^kotlet mielony/,'mieso mielone wieprzowe surowe'],s=r&&r[1].replace('$1',(r[0].exec(n)||[])[1]),f=r&&baza.find(f=>nz(f.name)===s);return f?{...x,name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c,sure:true,inne:[]}:x}

// z: z ilu porcji liczono dotąd (po poprawce palcem zostaje proporcja), k: moja część całości
export function podziel(L,na,moje=1,z=1){const k=moje/(na||1);return L.map(x=>{if(x.brak||x.kc||!x.il||k===z)return x;const g=(x.g0??x.g/z)*k;return{...x,g0:x.g0??x.g/z,g:g<10?Math.round(g*10)/10:Math.round(g),n:1}})}

// „placki z kilograma ziemniaków”: placki to nazwa, a waga mówi, co jest w środku; „kanapka z 50 g szynki” ma jeszcze chleb
const Z_WAGI=/^[a-z]+(?: [a-z]+)? ze? (?:\d|kil|pol |poltor|dw|trz|czter|piec|szes|siedm|osm|dziewie|dziesie|sto |dwiescie)/;
export const bezNazwy=(L,t='')=>L.length>1&&!L[0].brak&&!L[0].il&&!L[0].kc&&L[1].il&&!L[1].brak&&Z_WAGI.test(nz(t))&&/^(plac|kotlet|klops|pulpet|zup|krem|gulasz|leczo|rosol|bigos|barszcz|krupnik|kapusniak|risotto|curry|chili|potrawk|golabk|pasztet|kopytk|kluski|frytk|babk|pierog)/.test(nz(L[0].name))?L.slice(1):L.length>2&&!L[0].brak&&!L[0].il&&!L[0].kc&&DANIE.test(nz(L[0].name))&&(L.slice(1).filter(x=>x.il).length>1||/^kanapk/.test(nz(L[0].name))&&L.slice(1).some(x=>x.il&&/^(chleb|bulk|bagiet|tost)/.test(nz(x.name))))?L.slice(1):L;

/* ---------- notatki ze skrótu „Szlif” ----------
   Każde uruchomienie skrótu dopisuje „RRRR-MM-DD GG:MM to, co ktoś powiedział”. Pole tekstowe i schowek potrafią zgubić końce wierszy, więc dzieli się po datach, a nie po wierszach.
   Notatki z tego samego dnia i posiłku, między którymi minęło mniej niż 45 minut, to jedno gotowanie: „na cztery osoby” albo „nie, trzy jajka” z drugiej dotyczy też pierwszej. */
const NOT=/(\d{4})-(\d{2})-(\d{2})[ T]+(\d{1,2})[:.](\d{2})(?::\d{2})?[ \t]*[:|–-]?/g;
// skrót złożony ręcznie wstawia datę tak, jak pokazuje ją iPhone: „23 gru 2026, 17:40”, „23.12.2026 17:40”, „23 grudnia 2026 o 17:40”
const MIES=['sty','lut','mar','kwi','maj','cze','lip','sie','wrz','paz','lis','gru'],
  iso=t=>String(t??'').replace(/[\u00a0\u202f]/g,' ').replace(/(\d{1,2})(?:\.(\d{1,2})\.| ([a-ząćęłńóśźż]{3,12})\.? )(\d{4})(?: ?r\.)?,?(?: o| at)? (\d{1,2}[:.]\d{2})(?!\d)/gi,(c,d,m,n,r,g)=>{const k=m?+m:MIES.indexOf(n.toLowerCase()==='maja'?'maj':nz(n).slice(0,3))+1;return k>0?`${r}-${String(k).padStart(2,'0')}-${d.padStart(2,'0')} ${g}`:c});
export const saNotatki=t=>new RegExp(NOT.source).test(iso(t));
// pomin(txt, notatka): prawda dla notatki, która nie jest o jedzeniu (np. o treningu); taka wraca osobno, z t: 1, i nie łączy się z sąsiednimi
export function notatki(tekst,od='',dzis='',pomin=()=>false){
  const t=iso(tekst),M=[...t.matchAll(NOT)],S=[],O=[];
  M.forEach((m,i)=>{const h=+m[4],mi=+m[5],k=`${m[1]}-${m[2]}-${m[3]}`,ts=`${k} ${String(h).padStart(2,'0')}:${m[5]}`,txt=t.slice(m.index+m[0].length,M[i+1]?.index??t.length).replace(/\s+/g,' ').trim().replace(/[\s.;,]+$/,'');
    if(!txt||h>23||mi>59||+m[2]<1||+m[2]>12||+m[3]<1||+m[3]>31||ts<=od||dzis&&k>dzis)return;S.push({k,ts,min:h*60+mi,m:h<4?3:h<11?0:h<17?1:2,txt})});
  S.sort((a,b)=>a.ts<b.ts?-1:a.ts>b.ts?1:0);
  for(const s of S){if(pomin(s.txt,s)){O.push({...s,do:s.min,t:1});continue}const p=O.filter(x=>!x.t).pop();if(p&&p.txt.split(', ').includes(s.txt)&&p.ts===s.ts)continue;if(p&&p.k===s.k&&s.min-p.do<45){p.txt+=', '+s.txt;p.do=s.min;p.ts=s.ts}else O.push({...s,do:s.min})}
  return O}

/* Dokładka i resztki: „resztki z obiadu”, „wczorajsze leczo”, „połowa wczorajszego obiadu”, „gulasz z wczoraj i kromka chleba”, „dokładka leczo”. Zapisana była już jedna porcja, więc „na cztery osoby” nic tu nie dzieli.
   → {dni: 0 dziś, 1 wczoraj, 2 przedwczoraj, pos: z którego posiłku (-1: nie powiedziano), co: słowa z nazwy dania, na: posiłek, do którego idzie (-1: otwarty), razy, kon: dalszy ciąg zdania, roz: ten ciąg mówi, co się różni („bez cebuli”), op: stoi po samym przecinku, więc może mówić, co zostało („resztki z obiadu, kurczak i ryż”)} albo null. Co to było, wie dziennik (zGarn w ui/app.js). */
const PS='drugi(?:e|ego) sniadani[ea]|sniadani[ea]|obiad(?:u|ek|ku)?|kolacj[aeięi]',NRP=w=>/^drug/.test(w)?4:/^s/.test(w)?0:/^o/.test(w)?1:2,
  RSZ=new RegExp('^(?:(?:z|do|od)?(?:jadl[ae]m|jem|jadam|grzal[ae]m|grzewam)[ ,]+|odgrzan[aey] |(?:byl[aoy]?|mial[ea]m|dzis|dzisiaj|znowu|znow|jeszcze|tylko|potem|a) )*(?:na ('+PS+') )?(?:(?:zjadl[ae]m|byl[aoy]?|dzis|znowu|jeszcze) )*'
    +'(?:(pol|polow[aeky]) |(jedn[aey]|dwie|trzy|\\d) (?=porcj)|(podwojn[aey]) (?:porcj[aei] )?)?(?:(to samo co|tyle samo co|reszt\\w+|dokladk\\w+|porcj\\w+)(?: z[e]?)? )?'
    +'(?:(przed)?wczorajsz[a-z]+(?: ('+PS+')| ((?:[a-z]{3,}(?: (?!i |na |oraz |plus |z |ze |bez |do |ale |tylko |zamiast )|$|(?=[ ,]))){1,3}))|('+PS+') z[e]? (przed)?wczoraj|(?:((?:[a-z]{3,} ){1,3}))?z[e]? (przed)?wczoraj|((?:[a-z]{3,} ){1,3})?(?:z[e]? |(na )|)(?:dzisiejsz[a-z]+ )?('+PS+')|((?:(?!wczoraj)[a-z]{3,} ?){1,3}))'
    +'(?: (?:na|dla) (?:\\d+|[a-z]+) (?:osob[yae]?|porcj[eai]))?(?:(?: *, *| )(?:(?:i|oraz|plus|a do tego|do tego|z) )?(.+))?$');
const ROZK=/^(bez|tylko|ale|zamiast|oprocz|z tym)(?![a-z])/,TOJEST=/^(czyli|to znaczy|tzn|to jest|tj)(?![a-z])/;
export function resztki(tekst){const s=String(tekst??'').trim().replace(/[.!]+$/,''),n=nz(s).replace(/ę/g,'e');if(n.length!==s.length)return null;if(/^(?:(?:z|do)?jadl[ae]m )?(?:na (?:sniadanie|obiad|kolacje) )?(?:resztk[ia]|reszte)$/.test(n))return{dni:0,pos:-1,co:[],na:-1,razy:1,kon:'',gole:1};
  const m=RSZ.exec(n);if(!m)return null; // gole: samo „resztki”, najbliższy garnek z dziś albo z wczoraj
  const[,na,pol,ile,podw,slowo='',p1,pos1,d1,pos2,p2,d2,p3,d3,coNa,pos4,d5,kon]=m,wcz=/wczoraj/.test(n.slice(0,n.length-(kon||'').length)),dok=/^dokl/.test(slowo),pos=pos1||pos2||pos4;
  if(d5&&!dok||coNa&&!/samo/.test(slowo)||!wcz&&!d5&&!slowo&&!d3)return null; // samo „leczo” albo „na obiad” to zwykły wpis
  if(kon&&pos&&!slowo&&!pol&&!ile&&!ROZK.test(kon)&&/(, *| z )$/.test(n.slice(0,n.length-kon.length)))return null; // „wczorajszy obiad, schabowy”: opis tamtego obiadu
  if(kon&&(TOJEST.test(kon)||!/[ ,](i|oraz|plus|do tego|z) $|, *$/.test(n.slice(0,n.length-kon.length))&&!ROZK.test(kon)))return null; // „resztki z wczoraj, czyli gulasz i kasza”: opis
  const co=(d1||d2||d3||d5||'').split(' ').filter(w=>w.length>2&&!/^(jeszcze|tego|tej|sobie)$/.test(w));
  return{dni:wcz?p1||p2||p3?2:1:0,pos:pos?NRP(pos):-1,co,na:na?NRP(na):-1,razy:pol?.5:podw?2:ile?{jedna:1,dwie:2,trzy:3}[ile]||+ile||1:1,kon:kon?s.slice(-kon.length):'',roz:ROZK.test(kon||''),op:!!kon&&!/[ ,](i|oraz|plus|do tego) $/.test(n.slice(0,n.length-kon.length))}}
/* Jak się nazywa to, co stoi w garnku: „gotuję leczo, kilogram papryki…” → „leczo”. Po tym słowie jutro da się o nim powiedzieć „wczorajsze leczo”. */
export const nazwaGarnka=t=>{const n=nz(t);GOT.lastIndex=0;const m=GOT.exec(n);GOT.lastIndex=0;const x=/^[ ,]*(?:(?:duz[yae]|wielk[ia]|caly?|gar|garnek|blach[ea]|patelni[ea]) )*((?:[a-z]{3,}(?: |$|(?=[,:.;]))){1,3})/.exec(m?n.slice(m.index+m[0].length):n.split('\n')[0]+' ');
  const w=x?x[1].trim().split(' '):[],k=w.findIndex(y=>/^(na|dla|dwa|dwie|trzy|cztery|piec|szesc|pol|kil|litr|gram|deko|duz|mal|wielk|gar|caly)/.test(y));return(k<0?w:w.slice(0,k)).join(' ')};
/* Ten sam garnek, te same gramy: rzeczy z dziennika dla resztki(). Danie po nazwie tylko wtedy, gdy garnek tak nazwano; sp: bez zdania w środku. dzien(d): wpisy sprzed d dni; dalej(t): w dalszym ciągu jest inny posiłek albo dzień („na obiad resztki z wczoraj, na kolację kanapka”), więc zdanie dzieli się najpierw na posiłki; danie(nazwa): to samo w sobie jest obiadem, a nie dodatkiem jak chleb czy jabłko */
export function resztkiZ(s,meal,sp,{dzien,stem,MEALS,zCz,rozZ,dalej,danie}){let R=resztki(s);if(R&&R.kon&&dalej&&dalej(R.kon))return null;if(!R){const m=!sp&&/^(.+?)(?:,| i| oraz| plus)(?: (?:do tego|potem))? ((?:reszt|wczorajsz|dokładk|połow)\S* .+)$/iu.exec(s),L=m&&resztkiZ(m[2],meal,0,{dzien,stem,MEALS,zCz,rozZ,dalej,danie});return L?[...zCz(m[1],meal),...L]:null}
  const D=d=>dzien(d).filter(i=>i.kcal>=0),w=R.co.map(stem),ma=i=>typeof i.gar==='string'&&w.every(x=>nz(i.gar).split(' ').some(y=>stem(y)===x));let L=D(R.dni),nic=0;const M=m=>MEALS[m]?m:3;if(R.na>=0)meal=M(R.na);if(R.pos>=0)R.pos=M(R.pos);
  if(R.pos>=0){L=L.filter(i=>i.meal===R.pos);if(!L.length&&!R.dni)L=D(1).filter(i=>i.meal===R.pos)}
  if(R.gole&&!L.some(i=>i.gar))L=D(1);
  if(w.length)L=L.filter(ma);else if(R.pos<0||!R.dni&&L.some(i=>i.gar)){const g=L.filter(i=>i.gar).pop();L=g?L.filter(i=>i.gar===g.gar&&i.meal===g.meal):[]}
  if(!L.length){if(R.gole&&!sp)return[{brak:1,meal,txt:s}];if(w.length||R.pos<0||!R.dni||R.kon)return null;nic=1}
  if(w.length){const g=L[L.length-1];L=L.filter(i=>i.meal===g.meal)}
  if(nic&&R.roz)return null;
  /* „resztki z obiadu, kurczak i ryż”: rzecz, która była na obiad, znaczy opis tego, co zostało, więc liczy się samo to, co powiedziano, a nie obiad drugi raz. Tak samo inne danie („resztki z wczoraj, kurczak z ryżem”, a w garnku było leczo): garnka nikt nie powiedział. Nazwa garnka („resztki z wczoraj, leczo i chleb”) nie dochodzi obok garnka */
  let K=R.kon&&!R.roz?zCz(R.kon,meal):[];if(R.op&&!R.roz&&!w.length){const p=t=>stem(nz(t).split(/[^a-z]+/)[0]),gar=L.flatMap(i=>typeof i.gar==='string'?nz(i.gar).split(' ').map(stem):[]);if(K.some(x=>x.name&&L.some(i=>p(i.name)===p(x.name))))return null;const n=K.length;K=K.filter(x=>!x.name||!gar.includes(p(x.name)));if(danie&&K.length===n&&K.some(x=>x.name&&danie(x.name)))return null}
  const o=[];for(const i of L){const g=i.g>0?i.g:100,u=q=>(+i[q]||0)*100/g,y=o.find(x=>x.name===i.name&&x.i.g===i.g&&!x.kc);if(y&&R.razy>=1){y.g+=g*R.razy;y.n+=R.razy}else o.push({i,meal,name:i.name,g:g*R.razy,n:R.razy>1?R.razy:1,kc:i.g>0?0:1,kcal:u('kcal'),p:u('p'),f:u('f'),c:u('c'),sure:true})}
  if(R.roz)return rozZ(o,R.kon,meal,R.dni?'Wczoraj':MEALS[R.pos]||'Dziś');
  return[...nic?[{brak:1,nic:1,meal,txt:R.dni>1?'Przedwczoraj':'Wczoraj'}]:o,...K]}
