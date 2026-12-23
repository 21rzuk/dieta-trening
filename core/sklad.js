/* Danie i to, z czego jest, liczy się raz: „omlet z dwóch białek i jajka”, „pulpety z kurczaka i kaszy”, „kanapki z chleba razowego”, „sałata, pomidor, feta, taka sałatka grecka”. Bez DOM.
   sklad(lista, tekst) dostaje to, co oddało zdanie(), i zdejmuje wiersze policzone drugi raz. „Z” mówi dwie rzeczy: z czego coś jest („z kurczaka”, dopełniacz) i co leży obok („z ryżem”, narzędnik),
   więc składnik w dopełniaczu znika w daniu, a dodatek zostaje, chyba że to danie zawsze go ma (PRZEPIS).
   Nazwane danie („sałatka grecka”) wygrywa ze składnikami, a samo „sałatka” albo „koktajl” przegrywa, bo składniki mówią więcej. Rzeczy podane w gramach zostają. */
import {nz} from './util.js?v=1.45.0';
import {unitsOf} from './foods.js?v=1.45.0';
import {DANIE,wDaniu} from './zdanie.js?v=1.45.0';
const PIECZ=/^(\S+ )?(kromk\S* )?(chleb|bul|bagiet|tost)/; // „chleb żytni chleb pszenny” i „kromka chleba bułka kajzerka” to dwie rzeczy, choć dyktowanie nie postawiło przecinka
const CHLEB=/^(chleb|bulk|bajg|tost|grzank|ciabat|bagiet|pumpern|chalk|pita|pieczywo|kajzer|[a-z ]*pieczywo chrup|wasa)/,
  MIESO=/^(piers|filet|udk|udzi|noga|kurcz|indyk|wolow|wieprz|schab|karkow|kaczk|krolik|cielec|boczek|szynk|poledw|mieso|kielbas|mostek)/,RYBA=/^(losos|dorsz|pstrag|makrel|tunczyk|sledz|mintaj|karp( |$)|halibut|sandacz|tilap|sola|morszczuk|fladra|szprot|sardyn)/,SER=/^(ser |fet|mozz|parmez|camem|brie|cheddar|goud|halloumi|ricott|mascarp|gorgonz|oscyp)/,
  WARZYWO=/^(marchew|pietrusz|seler|por( |$)|cebul|czosn|cukin|kapust|natk|koper|brokul|kalaf|papryk|pomidor|groszek|fasolk|szpinak|dyni|batat|ziemniak|burak|pasternak|dymk)/,
  JAJKO=/^(jajk|bialk[oa] jaj|zoltk)/,BAZA=/^(maka( |$)|platki|kasza|otreby|odzywk|twarog|serek|banan|jajk|jogurt|skorobi|soczewic|ciecierz)/;
/* co danie zawsze ma w sobie, także po „z” z narzędnikiem: „leczo z cukinią i papryką”, „mizeria ze śmietaną” */
const PRZEPIS=[[/^salatka grecka/,/^(salat|pomidor|ogor|fet|ser salatk|oliw|cebul|papryk|oregano|sos (winegret|vinegr))/],[/^salatka cezar/,/^(piers|kurcz|salat|parmez|grzank|sos (cezar|czosn))/],[/^(salatka )?caprese/,/^(pomidor|mozz|bazyl|oliw|pesto)/],
  [/^salatka jarzynowa/,/^(majonez|marchew|grosz|jajk|ogor|ziemniak|kukuryd|jabl|seler|por( |$)|pietrusz|musztard)/],[/^salatka z tunczyk/,/^(tunczyk|kukuryd|majonez|jajk|cebul|ogor)/],[/^salatka z kurczak/,/^(piers|kurcz|salat|pomidor|ogor|kukuryd|sos (winegr|vinegr))/],
  [/^leczo/,/^(cukin|papryk|pomidor|cebul|kielbas|pieczark)/],[/^ratatouille/,WARZYWO],[/^mizeria/,/^(ogor|smietan|jogurt)/],[/^(baton|musli|granola)/,/^(zuraw|orzech|rodzyn|migdal|platki|miod|suszon|czekolad|kokos|sliwk)/],
  [/^gulasz/,/^(wolow|wieprz|cebul|marchew|papryk|pieczark|sos)/],[/^burrito/,/^(ryz|fasol|kukuryd)/],[/^chili con/,/^(fasol|wolow|mies|kukuryd|papryk|pomidor|cebul)/],[/^(spaghetti (bolog|z mies)|lasagn)/,/^(mies|wolow|sos (pomid|bolon|besz)|pomidor|makaron)/],[/carbonara/,/^(boczek|jajk|parmez|smietan)/],
  [/^szakszuk/,/^(jajk|pomidor|papryk|cebul)/],[/^(rosol|zup|krem z|krupnik|barszcz|zurek|kapusniak|grochow|ogorkow|flak|chlodnik)/,/^(marchew|pietrusz|seler|por( |$)|cebul|czosn|cukin|natk|kapust|bulion)/],[/^rosol z makaronem/,/^makaron/],[/^(krupnik|kapusniak|grochow|fasolow|zupa (ogorkow|jarzyn|warzyw|ziemn))/,/^(ziemniak|kasza jecz|groch|fasol|ogor)/],
  [/^owsianka/,/^(platki ows|woda)/],[/^owsianka na mleku/,/^mleko/],[/^kasza jaglana na mleku/,/^(kasza jaglana|mleko)/],[/^kasza manna na mleku/,/^(kasza manna|mleko)/],[/^(nalesnik|gofr|racuch)/,/^(maka( |$)|jajk|mleko)/],[/^(placki ziem|kopytk|kluski)/,/^(ziemniak|maka( |$)|jajk|cebul)/],[/^pizza/,/^(maka( |$)|ciasto)/],[/^placki/,/^(maka( |$)|jajk|cebul)/],[/^placek po weg/,/^(gulasz|sos)/],[/^gofr z bita/,/^(truskaw|malin|borow|jagod|owoc|bita|smietan)/],[/^sernik/,/^(ser |twarog|rodzyn)/],[/^szarlot/,/^(jabl|cynam)/],
  [/^guacamole/,/^(awokad|limon|cebul|pomidor)/],[/^hummus/,/^(ciecierz|tahin|pasta sezam)/],[/^pesto/,/^(bazyl|parmez|orzesz)/],[/^(burger|hamburger|cheeseburger)/,/^(bulk|wolow|salat|pomidor|ogor|cebul)/],[/^(ramen|pho)/,/^(makaron|jajk|boczek)/],[/^hot dog/,/^(bulk|parowk)/],[/^pasta jajeczna/,/^(jajk|majonez|szczyp|musztard)/],[/^pasta (z )?(tunczyk|rybn|makrel)/,/^(tunczyk|makrel|majonez|cebul|jajk)/],[/^twarozek/,/^(smietan|jogurt|rzodkiew|szczyp|twarog)/],[/^jajecznica na masle/,/^maslo( |$)/],[/^koktajl bananowy na mleku/,/^(banan|mleko)/],[/^tost z serem/,/^(ser|chleb tost)/]];
const wPrzepisie=(d,x)=>{const a=nz(d.name),b=nz(x.name);return PRZEPIS.some(([p,q])=>p.test(a)&&q.test(b))||DANIE.test(a)&&!/^pizza/.test(a)&&d.g>=50&&!/^sos/.test(b)&&wDaniu(a,b)}; // pizzę z dodatkami składa core/pizza.js
/* „Schabowy z 200 g ziemniaków”: po gramach zawsze stoi dopełniacz, więc końcówka nie powie, czy to dodatek. Mówi to rzecz: ziemniaki, ryż i surówka leżą obok,
   a danie znika tylko przy tym, co jest w nim główne („pulpety z 500 g mięsa”). W zupie dopiero przy dwóch podanych wagach albo przy tym, co ma w nazwie („krem z 300 g dyni”). */
const DODATEK=/^(ziemniak|puree|frytk|ryz|kasz|kuskus|makaron|spaghetti|klusk|kopytk|chleb|bulk|surowk|salat|mizeri|coleslaw|warzyw|buracz|kapust|brokul|kalafior|fasolk|marchew|szpinak|ogor|pomidor|papryk|sos)/,
  GLOWNE=/^(mies|mielon|maka( |$)|twarog|soczewic|ciecierz|fasola)/,ZUPA=/^(zup|krem z|krupnik|rosol|barszcz|zurek|kapusniak|grochow|flak|chlodnik)/;
const LICZEBNIK=/^(\d|pol$|pol |polow|poltor|jed|dw|trz(?!u)|czter|piec(?!z)|szes|siedem|osiem|kilk|par[ey]|troch|lyz|garsc|szklan|plast|kawal|duz|mal[aey]|sredni|cal(?!z))/;
// „serem”, „szynką”, „ciemnym chlebem” to dodatek obok, a „sera”, „szynki”, „mąki” mówi, z czego jest danie
const slowo=t=>(t.toLowerCase().match(/[\p{L}\d]+/gu)||[]).filter(w=>!LICZEBNIK.test(nz(w)))[0]||'';
const obok=(t,poZ)=>{const w=slowo(t);return/(ą|em|ami|[iy]mi|ym|im)$/.test(w)&&!/^(krem|dżem)$/.test(w)||poZ&&/^(puree|awokado|guacamole|feta|kakao|tofu|mango|kiwi|salami|pesto|curry|chili|kimchi|musli|tahini|avocado|bekon|mascarpone|brie|papryka|cieciorka|szynka|marchewka|salatka|surowka|bulka|kielbasa|smietana|cebula|cebulka|kapusta|fasola|fasolka|oliwa|kukurydza|mozzarella|rukola|ricotta|salata)$/.test(w)}; // „z puree”, „z awokado” nie odmieniają się, a „z papryka” to „papryką” bez ogonka; poZ: tylko zaraz po „z”, bo „burger, awokado” to dwie rzeczy
/* Dalszy ciąg „z jajek i mleka” to tylko składnik w dopełniaczu z tej listy. Wszystko inne po przecinku albo „i” („kromka chleba”, „ryba”, „tortilla z kurczakiem”, „łyżka śmietany”) to już następna rzecz:
   lepiej policzyć cebulę dwa razy, niż zgubić drugie danie. */
const DOPEL=/^(kurczaka|indyka|krolika|sera|twarogu|twarozku|serka|mleka|masla|miesa|jaj|jajka|jajek|bialka|bialek|zoltka|zoltek|banana|bananow|jablka|jablek|ogorka|ogorkow|pomidora|pomidorow|selera|pora|porow|kalafiora|brokula|brokulow|buraka|burakow|buraczkow|batata|batatow|czosnku|szpinaku|jarmuzu|koperku|szczypiorku|boczku|schabu|lososia|tunczyka|dorsza|sledzia|groszku|grochu|bobu|ryzu|makaronu|kuskusu|jogurtu|kefiru|majonezu|miodu|cukru|oleju|imbiru|ananasa|maki|wody|smietany|smietanki|oliwy|cebuli|cebulki|marchwi|marchewki|marchewek|pietruszki|papryki|cukinii|dyni|kapusty|soczewicy|ciecierzycy|cieciorki|fasoli|fasolki|kukurydzy|kaszy|szynki|kielbasy|wolowiny|wieprzowiny|cieleciny|baraniny|karkowki|lopatki|salaty|rukoli|bazylii|natki|mozzarelli|fety|ricotty|czekolady|odzywki|skrobi|platkow|otrebow|orzechow|migdalow|pestek|nasion|pieczarek|grzybow|kurek|ziemniakow|warzyw|owocow|malin|truskawek|borowek|jagod|sliwek|gruszki|gruszek|pomaranczy|rodzynek|daktyli|krewetek|oliwek|parmezanu|topinamburu|rabarbaru)$/,
  BEZ_ODM=/^(kiwi|mango|awokado|kakao|tofu)$/,MIARA_D=/^(\d+|g|dag|kg|ml|jedn(ego|ej)|(dw|trz|czter)[a-z]*ch|(piec|szesc|siedm|osmi|dziewiec|dziesiec)iu|kilku|lyz(ki|eczki)|szklanki|garsci|odrobiny)$/;
// ostatnie: danie, którego i tak nie liczymy („koktajl z banana i kiwi”), może mieć w ciągu słowa nieodmienne
const nowa=(t,luzno)=>{const w=(nz(t).match(/[a-z]+|\d+/g)||[]).filter((x,i)=>!MIARA_D.test(x)&&!/(ego|ej|ych|ich)$/.test(x));return!DOPEL.test(w[0]||'')&&!(luzno&&BEZ_ODM.test(w[0]||''))};
// bez przecinków („z mleka banana i masła”) tak samo, a przy „z kurczakiem ogórkiem pomidorem” liczy się ta sama końcówka
const ciag=(t,typ,luzno)=>typ==='o'?obok(t):!nowa(t,luzno);
const RAZEM=/(^|[^a-z])(taka|taki|takie|czyli|razem|wszystko|z tego|jako|w formie|w postaci|zmiksowan[a-z]*|zmieszan[a-z]*|wymieszan[a-z]*|zblendowan[a-z]*|wrzucil[a-z]*|to (byl[aoy]?|jest|taka|taki)|wysz(la|edl|lo)|zrobil[a-z]*)([^a-z]|$)/,
  LACZNIK=/^[\s,+]*((i|a|oraz|plus|do tego|z|ze)\s+)*[\s,+]*$/,OGOLNE=/^(salatk|surowk|koktajl|smoothie|shake|szejk|miks|mix|misk|bowl)[a-z]*$/;
export function sklad(L,tekst){if(!L||L.length<2)return L;const T=nz(tekst),{siec,zest}=L;let od=0;
  const W=L.map(x=>{const t=nz(x.txt||''),i=t?T.indexOf(t,od):-1;if(i>=0)od=i+t.length;return{x,nie:i<0,a:i<0?od:i,b:od,n:nz(x.name||''),t}}),oryg=String(tekst),precz=new Set;
  const luka=i=>W[i-1].nie||W[i].nie?'|':T.slice(W[i-1].b,W[i].a),gramy=w=>w.x.il&&!w.x.szt&&!w.x.jed&&/\d|gram|dag|dek|litr|kilo|(^| )(ml|kg|g)( |$)/.test(w.t),tx=i=>oryg.slice(W[i].a,W[i].b),dop=i=>!obok(tx(i),/(^|\s)ze?\s*$/.test(luka(i))),ost=w=>oryg.slice(w.a,w.b).split(/\s/).at(-1),zostaw=(d,x)=>{Object.assign(W[d].x,x)};
  /* rzeczy po daniu: {typ: 'z' z czego jest, 'o' co obok, '(' w nawiasie, ':' po dwukropku, i: które} */
  const po=d=>{const o=[],luzno=OGOLNE.test(W[d].t.split(' ')[0]);let typ='',naw=0,kropka=0;for(let i=d+1;i<W.length;i++){const l=luka(i);
      if(i===d+1){const m=(/^zupa (warzyw|jarzyn)/.test(W[d].n||W[d].t)?/^\s*([(:.]|-\s|–)?\s*(z|ze)?\s*$/:/^\s*([(:]|-\s|–)?\s*(z|ze)?\s*$/).exec(l);if(m&&(m[1]||m[2])){kropka=m[1]==='.';naw=m[1]==='(';typ=m[1]?m[1]==='('?'(':':':dop(i)?'z':'o'}else if(/^\s*ze? [a-z ]+$/.test(l)&&dop(i)&&!nowa(tx(i),luzno)&&l.trim().split(/ +/).slice(1).every(w=>DOPEL.test(w)||MIARA_D.test(w)))typ='z'; // „gulasz z wołowiny marchewki i cebuli”, gdy „z wołowiny” siedzi już w gulaszu
        else if((/ ze? /.test(W[d].t)?/^\s*((,|i|oraz|\+)\s*(z|ze)?|ze?)\s*$/:/^\s*ze? [a-z ,]*((,| i| oraz|\+)\s*(z|ze)?|\sze?)\s*$/).test(l)&&!(dop(i)&&nowa(tx(i),luzno)))typ=dop(i)?'z':'o';else if(/^\s+$/.test(l)&&/ ze? /.test(W[d].t)&&ciag(tx(i),obok(ost(W[d]))?'o':'z',luzno))typ=obok(ost(W[d]))?'o':'z';else break}
      else if(naw){if(l.includes(')'))break}
      else if(/^\s*\(\s*((z|ze)\s+)?$/.test(l)){naw=1;typ='('}
      else if(/[.;:\n(]/.test(l)||/(^|[^a-z])(do tego|do picia|potem|jeszcze|osobno)([^a-z]|$)/.test(l))break;
      else if(typ===':'){if(!/^[\s,+]*((i|oraz|z|ze|plus)\s+)*$/.test(l))break}
      else{const m=/^\s*(?:,|\+|i|oraz)?\s*(z|ze|na|w)?\s*$/.exec(l);if(!m)break;if(!m[1]&&!/\S/.test(l)){if(!ciag(tx(i),typ,luzno))break;o.push({i,typ});continue}if(m[1]){if(!/^ze?$/.test(m[1]))break;typ=dop(i)?'z':'o'}else if(typ==='z'&&(!dop(i)||nowa(tx(i),luzno)))break;else if(typ==='o'&&dop(i))break}
      if(kropka&&!WARZYWO.test(W[i].n))break; // „zupa warzywna. marchew, por, cukinia” to skład, a „zupa warzywna. ryba” już nie
      o.push({i,typ})}
    if(kropka&&o.length<3)return[];let wg=0;return o.map(p=>{const w=W[p.i];wg||=gramy(w);return wg&&p.typ==='z'&&!w.x.brak&&DODATEK.test(w.n)&&!wPrzepisie(W[d].x,w.x)?{...p,typ:'o'}:p})};
  for(let d=0;d<W.length;d++){const D=W[d];if(precz.has(d)||D.nie)continue;const P=po(d).filter(p=>!precz.has(p.i)),z=P.filter(p=>p.typ!=='o'),zn=P.filter(p=>!W[p.i].x.brak),usun=f=>P.forEach(p=>{if(!W[p.i].x.brak&&f(W[p.i],p))precz.add(p.i)});
    // „zupa warzywna (marchew, por, cukinia)”, gdy „warzywna” trafiło do marchwi
    if(/^zup[aeyę]$/.test(D.t)&&d+3<W.length&&/^(warzywn|jarzynow)/.test(W[d+1].t)&&[1,2,3].every(i=>WARZYWO.test(W[d+i].n))){precz.add(d);continue}
    // nieznane danie, ale wiadomo, z czego jest: „frittata z trzech jajek z ziemniakami”
    if(D.x.brak){if(/^(miks|mix|mieszank[ai])$/.test(D.t)&&d+1<W.length&&/^\s*$/.test(luka(d+1)))precz.add(d); // „miks sałat”
      if(zn.length>1&&!D.x.gr&&!D.x.il&&(P.some(p=>p.typ!=='o')||/^(zup|salat|surow|koktajl|smoothie|krem|miks|mix|misk)/.test(D.t)))precz.add(d);continue}
    // chleb nazwany dwa razy: „dwie kanapki z chleba razowego”, „chlebkiem razowym wasa”
    const chl=d+1<W.length&&CHLEB.test(W[d+1].n)&&(/^\s*[(:]?\s*((z|ze|na|w)\s+((ciemn|jasn|bial|swiez|dobr|mal|duz)\S*\s+)?)?$/.test(luka(d+1))||W[d+1].nie&&/^\s*(z|ze|na)\s+(\S+\s+)?(chleb|pieczyw)/.test(T.slice(D.b)))?d+1:/^(\S+ )?(kanap|sandw)/.test(D.t)?(P.find(p=>/[(:]/.test(p.typ)&&CHLEB.test(W[p.i].n))||{}).i:0;
    if(CHLEB.test(D.n)&&chl&&!(/^\s*$/.test(luka(chl))&&PIECZ.test(D.t)&&(PIECZ.test(W[chl].t)||/^(graham|kajzer)k/.test(W[chl].t))&&!(/^chleb tost/.test(W[chl].n)&&/tost/.test(D.t)))&&(/^(\S+ )?(kanap|krom|sandw|chleb|pieczyw|tost|pajd|grzank)/.test(D.t)||D.x.jed==='kromka'||/^(\S+ )?bul/.test(D.t)&&/^(graham|kajzer|ciabat|bajg)/.test(W[chl].t))){const y=W[chl];if(/^bul/.test(y.n)&&/chleb/.test(D.t)&&!/bul/.test(y.t)){precz.add(chl);continue} // „chleba gryczanego”, a w bazie jest tylko bułka
      if(!y.x.il||y.nie||!/\d/.test(y.t)&&y.x.jed==='szt.'){const bb=/^(\S+ )?bul/.test(D.t),n=D.x.jed==='kromka'?D.x.n:Math.max(1,Math.round(D.x.g/35)),bulka=/^(bulk|kajzer|bajg|ciabat)/.test(y.n)&&/bul|graham|kajzer|bajg|ciabat/.test(y.t),kr=unitsOf(y.x.name).find(u=>u[0]==='kromka')?.[1]||(/chrup|wasa/.test(y.n)?10:35),g=gramy(D)||bb?D.x.g:bulka?Math.max(1,Math.round(n/2))*60:n*kr;
        y.x={...y.x,g,n:bulka||gramy(D)?1:n,jed:bulka||gramy(D)?'':'kromka',il:D.x.il}}
      precz.add(d);continue}
    // „ziemniaki puree”, „ryba łosoś”, „mięso (kurczak)”, „owoce: jabłko i banan”: słowo ogólne i zaraz to, o co chodzi
    if(d+1<W.length){const y=W[d+1],l=luka(d+1),tuz=/^\s*$/.test(l),t=D.t.replace(/^\S+ (?=\S)/,m=>LICZEBNIK.test(m)?'':m);
      if((tuz&&!(obok(tx(d))&&!obok(tx(d+1),1))||/^\s*[(:]\s*$/.test(l))&&!y.x.brak&&(/^ryb[aey]/.test(t)&&RYBA.test(y.n)||/^mies[aoe][a-z]*( |$)/.test(t)&&MIESO.test(y.n)||/^wedlin/.test(t)&&MIESO.test(y.n)||/^ser[aey]?m?$/.test(t)&&SER.test(y.n)||/^ziemniak/.test(t)&&/^puree(?! z (?!ziem))/.test(y.n)||/^sos[a-z]*$/.test(t)&&/^(mojo|srirach|teriyak|pesto|tzatz|ketchup|majonez|sos )/.test(y.n)||/^salatk[a-z]*$/.test(t)&&/salat/.test(y.n))||/^\s*[(:]\s*$/.test(l)&&/^(owoc|warzyw|orzech|przekask|wedlin)[a-z]*$/.test(t)&&zn.length){
        if(gramy(D)&&!y.x.il)y.x={...y.x,g:D.x.g,n:1,jed:''};precz.add(d);continue}
      if(/^makaron/.test(D.n)&&!gramy(D)&&/^(spaghetti|makaron|lasagn)/.test(y.n)&&/^\s*(ze?\s+)?(sosem\s+)?$/.test(l)){precz.add(d);continue} // „makaron spaghetti z sosem bolońskim”
      if(tuz&&/^przypraw/.test(D.n)&&/gyros|curry|kebab|taco/.test(y.t))precz.add(d+1); // „przyprawą gyros”
      if(/^\s*ze?\s*$/.test(l)&&/^(poledw|filet|stek)/.test(D.n)&&dop(d+1)&&(MIESO.test(y.n)||RYBA.test(y.n))&&!y.x.il){y.x={...y.x,...D.x.il?{g:D.x.g,n:D.x.n,jed:D.x.jed,il:D.x.il}:{}};precz.add(d);continue} // „polędwica z indyka”
      if(/^\s*\/\s*$/.test(l)&&!y.x.brak){D.x={...D.x,sure:false,inne:[y.x,...D.x.inne||[]].slice(0,3).map(({name,g,kcal,p,f,c})=>({name,g,kcal,p,f,c}))};precz.add(d+1)} // „jabłko/pomarańcza”: jedno albo drugie
      if(/^\s*z\s*$/.test(l)&&/^(rosol|zup)[a-z]*u?y?$/.test(y.t)&&(MIESO.test(D.n)||WARZYWO.test(D.n)||/^makaron/.test(D.n))&&!/^zup[aą]$/.test(y.t)&&dop(d+1)){precz.add(d+1);
        if(d+2<W.length&&/^\s*\(\s*$/.test(luka(d+2))&&/^mies/.test(D.n)&&MIESO.test(W[d+2].n))precz.add(d)} // „mięso z rosołu (kurczak)”
    }
    // jajka w omlecie: „omlet z dwóch białek i jednego jajka” waży tyle, co one
    if(/^(omlet|jajecznic|frittat|jajka sadz|szakszuk)/.test(D.n)){const j=P.filter(p=>JAJKO.test(W[p.i].n)&&(p.typ!=='o'));if(j.length&&j.every(p=>/^bialk/.test(W[p.i].n))&&!/jaj/.test(T.slice(D.a,W[j[0].i].a))){precz.add(d);continue} // „omlet z samych białek”: białka mają trzy razy mniej kalorii niż omlet
      if(j.length){const g=j.reduce((s,p)=>s+(W[p.i].x.il?W[p.i].x.g:0),0),ma=/(\d|jedn|dwo|dwu|trz|czter|piec|szes)[a-z]* (cal[a-z]+ |duz[a-z]+ )?jaj/.test(T.slice(D.a,W[j[0].i].a));if(g)zostaw(d,{g:Math.round(ma?D.x.g+g:Math.max(g,50)),n:1,jed:''});j.forEach(p=>precz.add(p.i))}
      usun((w,p)=>p.typ!=='o'&&/^(maka( |$)|mleko)/.test(w.n));if(d+1<W.length){const k=W.findIndex((w,i)=>i>d&&i<=(P.at(-1)?.i??d)+1&&/^maslo( |$)/.test(w.n)&&/na\s*$/.test(luka(i)));if(k>0&&/na masle/.test(D.n))precz.add(k)}continue}
    // samo „sałatka”, „koktajl”, „surówka”: liczą się składniki
    if(OGOLNE.test(D.t)&&!wPrzepisieTxt(D)&&zn.length>1){precz.add(d);continue}
    // „owsianka z 50 g płatków”, „jaglanka (50 g kaszy, jabłko)”: podana waga suchego mówi więcej niż zwykła miska
    if(/^(owsianka|kasza (jaglana|manna) na)/.test(D.n)&&P.some(p=>gramy(W[p.i])&&/^(platki|kasza)/.test(W[p.i].n))){precz.add(d);const N=P.map(p=>W[p.i].x.name);P.forEach((p,i)=>{if(N.indexOf(W[p.i].x.name,i+1)>0&&!W[p.i].x.il)precz.add(p.i)});continue}
    // placuszki, racuchy, muffiny z podanej mąki albo z banana i płatków: liczą się składniki, a „naleśniki z mleka i mąki” to zwykłe naleśniki
    if(/^(racuch|placki|nalesnik|pancake|gofr|muffin|ciast)/.test(D.n)&&z.filter(p=>!W[p.i].x.brak).length>1&&z.some(p=>BAZA.test(W[p.i].n))&&(!z.some(p=>gramy(W[p.i]))||z.some(p=>/^(maka( |$)|platki|kasza|otreby|odzywk|skrobi|soczewic|ciecierz|jajk)/.test(W[p.i].n)))){if(z.some(p=>W[p.i].x.il||/^(platki|otreby|odzywk|twarog|serek|banan|soczewic|ciecierz)/.test(W[p.i].n)))precz.add(d);else usun((w,p)=>p.typ!=='o'&&/^(maka( |$)|mleko|jajk|cukier|woda|drozdz|maslo|olej)/.test(w.n));continue}
    // mielone, faszerowane i sosy: składniki są w środku
    if(/^(pulpet|klops|kotlet|mielon|burger|nugget|golabk|pierog|krokiet|zraz|pasztet|kielbas|falafel|szaszlyk|gulasz|sos|zup|krem z|farsz|krupnik|kopytk|kluski|rosol|barszcz|zurek|kapusniak|grochow|flak|chlodnik|pieczen|risotto)/.test(D.n)){const wz=z.map(p=>W[p.i]).filter(gramy);if(!/^(sos|kielbas|risotto)/.test(D.n)&&(ZUPA.test(D.n)?wz.length>1||wz.some(w=>WARZYWO.test(w.n)&&D.n.includes(w.n.slice(0,4))):wz.some(w=>MIESO.test(w.n)||RYBA.test(w.n)||GLOWNE.test(w.n)||wPrzepisie(D.x,w.x)))){precz.add(d);continue} // „pulpety z 500 g mięsa”: podana waga mówi więcej
      usun((w,p)=>p.typ!=='o'&&(p.typ!==':'||/^sos|^zup/.test(D.n))&&(!gramy(w)||/^risotto/.test(D.n)&&wPrzepisie(D.x,w.x)))}
    // „olej z pestek dyni”, „ser z orzechów nerkowca”, „makaron z mąki orkiszowej”
    if(/^(olej|ser|maslo|mleko|napoj|pasta|krem|mus|sok|chipsy|syrop|ocet|dzem|powidl|konfitur|tofu|hummus|maka( |$)|guacamole)/.test(D.n)&&z[0]?.typ==='z'&&z[0].i===d+1&&!W[d+1].x.il&&/^\s*ze?\s*$/.test(luka(d+1)))precz.add(d+1);
    if(/ w sosie/.test(D.n)&&d+1<W.length&&/^sos/.test(W[d+1].n)&&/^\s*w\s*$/.test(luka(d+1)))precz.add(d+1); // „pulpety w sosie koperkowym”, a w bazie są już z sosem
    const obce=/^(musli|granola)/.test(D.n)?P.findIndex(p=>!wPrzepisie(D.x,W[p.i].x)):-1; // „musli z jogurtem i śliwkami”: śliwki dołożone po jogurcie
    usun((w,p)=>!gramy(w)&&wPrzepisie(D.x,w.x)&&(obce<0||P.indexOf(p)<obce));
  }
  // „pizza na cieście z mąki pełnoziarnistej”, „chleb z mąki żytniej”: mąki nikt nie je osobno
  for(let i=1;i<W.length;i++)if(/^maka( |$)/.test(W[i].n)&&!W[i].x.il&&/(^|\s)ze?\s*$/.test(luka(i)))precz.add(i);
  // nazwa po składnikach: „sałata, pomidor, feta, taka sałatka grecka”, „banan i mleko zmiksowane na koktajl”
  for(let d=1;d<W.length;d++){const D=W[d];if(precz.has(d)||D.nie||D.x.brak||D.x.il&&!/^(jedn|jed)/.test(D.t))continue;const raz=RAZEM.test(W[d-1].t+luka(d)+D.t+' ');if(!raz&&!/^(salatka (grecka|cezar)|(salatka )?caprese)/.test(D.n))continue;
    const kokt=/^(koktajl|smoothie|shake)/.test(D.n),ogolne=kokt||OGOLNE.test(D.t);if(!ogolne&&!PRZEPIS.some(([p])=>p.test(D.n)))continue;
    const S=[];for(let i=d-1;i>=0;i--){if(i<d-1&&!LACZNIK.test(luka(i+1))&&!RAZEM.test(luka(i+1)+' '))break;if(W[i].x.brak){if(/^(wszystk|zmiksowan|zblendowan|zmieszan)/.test(W[i].t))precz.add(i);continue}if(precz.has(i))continue;if(!ogolne&&!wPrzepisie(D.x,W[i].x))break;if(/^(kawa|herbat|cola|piwo|wino)/.test(W[i].n))break;S.push(i)}
    if(S.length<(raz?2:3))continue;if(ogolne||S.some(i=>gramy(W[i])))precz.add(d);else S.forEach(i=>precz.add(i))}
  if(!precz.size&&W.every((w,i)=>w.x===L[i]))return L;
  const o=W.filter((w,i)=>!precz.has(i)).map(w=>w.x);o.siec=siec;o.zest=zest;return o}
// „sałatka gyros” i „sałatka cezar” to nazwane dania, nawet gdy lista dała zwykłą sałatkę
function wPrzepisieTxt(D){return/(greck|cezar|caesar|jarzyn|caprese|gyros|nicej|ziemniacz)/.test(D.t)}
