/* Rdzeń: jedzenie. Baza wbudowana (BASE), grupy do podmiany składnika, sztuki, przygotowanie (PREP), ostatnio jedzone, ulubione,
   Open Food Facts (przeliczenie produktu). Bez DOM. */
import {abc,dshort,mala,num,nz,nzWiele,pd,r,r1,raz,same,shift,today,zPamiecia} from './util.js?v=1.68.0';
import {S} from './state.js?v=1.68.0';
import {BASE,UNITS} from './wbudowane.js?v=1.68.0';
export {BASE,UNITS};
/* ---------- baza produktów: nazwa|kcal|B|T|W na 100 g|typowa porcja g ---------- */
export const unitsOf=name=>UNITS.get(nz(name))||[];
/* te same produkty w posiłku: jeden wiersz ze sztukami; 2–4 sztuki jak stos kart, od 5 jeszcze liczba.
   W danych zostają osobne pozycje, więc sumy, kopie i „Jak wczoraj” działają jak dotąd. */
export const gkey=i=>i.meal+'|'+nz(i.name)+'|'+r(i.g)+'|'+r(i.kcal);
export const grpd=it=>{const m=new Map;for(const i of it){const k=gkey(i);m.has(k)?m.get(k).push(i):m.set(k,[i])}return[...m.values()]};
export const names=it=>{const m=new Map;for(const x of it){const s=short(x.name);m.set(s,(m.get(s)||0)+1)}return[...m].map(([s,n])=>(n>1?n+'× ':'')+s).join(' · ')};
/* Jedzenie z piekarni i sieci (tools/miejsca.txt) ma na końcu nazwy firmę w nawiasie. Nie kupuje się go w markecie,
   więc nie łączy się z listą zakupów ani z paragonem. */
export const SIECI=['Lubaszka',"McDonald's",'KFC','Stop Cafe Orlen','Green Caffè Nero','Piekarnia Putka','Gorąco Polecam','Caffe MOYA','MAX Premium Burgers','Berlin Döner Kebap','Biedronka wypieki','Good Lood','Thai Wok','Cukiernia Sowa','Taco Bell','Żabka Cafe'];
export const zSieci=name=>SIECI.some(s=>String(name).endsWith('('+s+')'));

/* ---------- duża baza produktów ----------
   produkty.txt to wyciąg z Open Food Facts (licencja ODbL): produkty sprzedawane w Polsce i z polskim kodem kreskowym (590), z pełnymi wartościami.
   Telefon dostaje z niego gotową do szukania baza.txt (node tools/baza.mjs, czyta ją core/baza.js) przy pierwszym otwarciu wyszukiwarki, potem działa bez internetu. Format linii w produkty.txt: kod|nazwa|kcal|B|T|W|porcja|słowa do szukania|firma (1: porcja to cała sztuka, 0: bez wagi).
   Na początku pliku produkty z piekarni i sieci (tools/miejsca.txt), bez kodu. */
export const DBV='2026-12-29'; // zmień po każdej zmianie baza.txt, żeby telefony pobrały nową wersję
/* ulubione: S.favs[id] = {name, kcal, p, f, c na 100 g, g porcja, code?, off?}. Id z nazwy, więc jeden produkt to zawsze jeden wpis.
   Odznaczenie zostawia wpis z off:1 i nowszym u, żeby wczytanie starszej kopii nie przywróciło gwiazdki. */
export const favId=name=>'f:'+nz(name).replace(/\s+/g,' ').trim();
export const favOn=()=>Object.values(S.favs).filter(x=>x&&x.name&&!x.off);
export const isFav=name=>{const x=S.favs[favId(name)];return!!(x&&!x.off)};
export function favList(rc,f=y=>y){ // kolejność jak w ostatnio jedzonych (najczęstsze w tym posiłku na górze), porcja z ostatniego razu albo ta zapisana przy gwiazdce
  const M=new Map;rc.forEach((y,i)=>{const k=mala(y.name);if(!M.has(k))M.set(k,i)});const ix=n=>M.get(mala(n))??1e9;
  return favOn().map(x=>{const y=rc[ix(x.name)];return{...x,src:'ulubione',fav:1,...(y?{g:f(y).g,rc:1}:{})}}).sort((a,b)=>ix(a.name)-ix(b.name)||abc(a.name,b.name))}
/* ---------- posiłek jak ostatnio i podmiana składnika ----------
   Szablon posiłku: najnowszy wcześniejszy dzień, w którym ten posiłek coś miał, oraz najczęstszy inny skład z 14 dni (min. 2 razy).
   Podmiana: produkty z tej samej grupy (GRP, wzorce na nz(nazwa); wygrywa grupa, której słowo stoi w nazwie najwcześniej,
   przy remisie ta wyżej na liście), z tą samą gramaturą. Najpierw to, co jedzone w tym posiłku, potem ulubione i wbudowana baza.
   „do czegoś” w nazwie się pomija (sos do pizzy to sos). MIX: gotowe danie, nawet gdy nazwa zaczyna się od mięsa (kurczak z ryżem).
   Przyprawy i kostki rosołowe są bez grupy. Suszone owoce idą do suszonych, nie do świeżych.
   Stan produktu (stt): suchy (kasze, makaron) łączy się tylko z suchym, ugotowany z ugotowanym, wędzony, z puszki albo kiszony
   tylko z takim samym, surowy z nieopisanym. */
export const GRP=[
  ['pasty',/maslo orzech|krem.*orzech|pasta orzech|nutell/],
  ['dania',/pizza|pinsa|kebab|pierog|kotlet|klops|pulpet|bigos|(^| )zupa|^krem ze? |rosol|barszcz|zurek|sushi|burger|golabk|placki|nalesnik|gulasz|spaghetti|lazani|zapiekank|risotto|curry|salatka|krokiet|racuch|^uszka/],
  ['napoje',/^(sok|woda|wino|kawa|piwo)( |$)|(^|[^a-z])cola([^a-z]|$)|^napoj(?! (owsian|sojow|migdal|ryzow|kokos))|lemoniad|^herbat(?!ni)|energetyk|izoton|wodka/],
  ['orzechy',/orzech|orzeszk|migdal|nerkow|pistacj|makadami|pekan/],
  ['pestki',/pestk|slonecznik|siemie|(^| )chia|sezam|nasiona/],
  ['suszone',/suszon|rodzynk|daktyl|zurawin/],
  ['owoce',/banan|jablk|grusz|pomarancz|mandaryn|winogron|truskaw|borowk|malin|arbuz|kiwi|ananas|mango|sliwk|brzoskwin|grejpfrut|cytryn|wisni|czeresn|nektaryn|morel|granat|jagod|porzeczk|melon|awokado/],
  ['mleko',/^mleko|napoj (owsian|sojow|migdal|ryzow|kokos)/],
  ['jogurty',/jogurt|skyr|kefir|maslank/],
  ['smietana',/^smietan|creme fraiche/],
  ['twarogi',/twarog|serek|cottage|ricotta|mascarpone/],
  ['sery',/(^| )ser( |$)|mozzarel|feta|parmezan|gouda|camembert|edam|cheddar|brie|halloumi|gorgonzol|burrat/],
  ['wedliny',/szynk|poledwica (sopock|drobiow|lososiow|z )|filet wedz|^krakowsk|kindziuk|chorizo|konserwa|kabanos|kielbas|parowk|salam|pasztet|wedlin|mortadel|frankfurter|salceson|(^| )metka( |$)|kaszank|baleron/],
  ['ryby',/losos|dorsz|mintaj|tunczyk|makrel|pstrag|(^| )karp( |$)|tilapi|sledz|krewetk|morszczuk|sandacz|halibut|panga|sardyn|szprot|(^| )ryba|krabow|paluszki ryb|rolmops/],
  ['drob',/kurczak|indyk|drobiow|piers z|udk|udz|skrzydel/],
  ['mieso',/wolow|wieprz|schab|karkowk|(^| )stek|antrykot|rostbef|mielon|ciele|jagniec|boczek|watrob/],
  ['jajka',/(^| )jaj(k|a|o)|bialko jaj|jajeczn|omlet/],
  ['pieczywo',/chleb|bulk|bajgiel|tortill|grahamk|kajzerk|pieczyw|(^| )tost|wafle ryz|bagietk|rogal|(^| )pita|ciabatt|croissant|focacc/],
  ['platki',/platki|musli|granola|owsiank|otreby/],
  ['slone',/chips|paluszki(?! (krab|ryb))|krakers|precel|popcorn|nachos|prazynk|chrupk/],
  ['kasze',/kasz|(^| )ryz|makaron|kuskus|bulgur|komosa|quinoa|gnocchi|ziemniak|batat|frytk|kopytk|pyzy|kluski/],
  ['straczkowe',/ciecierzyc|fasola|soczewic|tofu|hummus|edamame/],
  ['warzywa',/pomidor|ogor|papryk|brokul|kalafior|marchew|szpinak|salat|cebul|cukini|pieczark|fasolk|rukol|kapust|bura[ck]|^mieszanka (chin|meksyk)|rzodkiew|seler|(^| )por( |$)|brukselk|szparag|groszek|kukurydz|warzyw|dyni|baklazan|jarmuz/],
  ['tluszcze',/oliwa|olej|(^| )maslo|ghee|smalec|margaryn/],
  ['slodycze',/czekolad|baton|ciast|wafel|wafle|zelk|(^| )lody|sernik|makowiec|piernik|cukierk|draze|pralin|mleczko|krowk|chalw|biszkopt|paczek|drozdzowk|deser|budyn|^rurk/],
  ['dodatki',/dzem|miod|konfitur|syrop|powidl/],
  ['sosy',/ketchup|majonez|musztard|chrzan|(^| )sos( |$)/],
  ['odzywki',/odzywk|wpc|wpi|kazein|izolat|protein/]];
/* Grupa, której słowo stoi w nazwie najwcześniej. Wszystkie wzorce są sklejone w jeden: wyrażenie szuka od lewej, a w tym samym miejscu wygrywa to, co stoi wcześniej, więc wynik jest ten sam co po pytaniu każdego z osobna, cztery razy szybciej. */
const GRPR=raz(()=>{let n=1;const O=[];return{R:new RegExp(GRP.map(([,re])=>{O.push(n);n+=1+(re.source.match(/\((?!\?)/g)||[]).length;return'('+re.source+')'}).join('|')),O}}); // O: numer nawiasu każdej grupy
const pierwszaG=s=>{const{R,O}=GRPR(),m=R.exec(s);return m?[GRP[O.findIndex(i=>m[i]!==undefined)][0],m.index]:['',1e9]};
export const MIX=/nugget|panier|po grecku|gyros|kanapk(?!ow)|(^| )wrap|hot ?dog|zapiekank|lunchbox|(^| )danie|curry|tikka|korma|teriyaki|slodko-kwasn|pad thai| z (ryzem|makaronem|ziemniak|warzyw|kasza|frytk|puree)| w sosie(?! (wlasn|pomidor))/;
export const NOGRP=/przypraw|bulion|kostk|(^| )sol( |$)|pieprz|ocet|^(cynamon|kurkum|majeranek|oregano|kmin)|^(imbir|papryka|czosnek|chili).*(mielon|granul)/;
export const grpAt=zPamiecia(n=>{const s=nz(n).replace(/(^|[ (])do \S+/g,' ');if(NOGRP.test(s))return['',1e9];if(MIX.test(s))return['dania',0]; // [grupa, miejsce w nazwie]
  const[g,bi]=pierwszaG(s);return[g==='owoce'&&/suszon/.test(s)?'suszone':g,bi]});
export const grp=n=>grpAt(n)[0];
export const stt=n=>{const s=nz(n);return/such/.test(s)?1:/ugotow|gotowan|pieczon|smazon|grillow|duszon|owsiank|jajeczn|omlet/.test(s)?2:/surow/.test(s)?3
  :/wedzon|w oleju|w sosie (wlasn|pomidor)|z puszki|w puszce|konserw|w zalewie|marynow|kiszon/.test(s)?4:0};
export const sttOk=(a,b)=>{const x=stt(a),y=stt(b);return x===y||x*y===0&&x+y===3};
export const short=n=>String(n).replace(/\s*\([^)]*\)\s*$/,'').trim()||String(n);
export const WLOC=['w niedzielę','w poniedziałek','we wtorek','w środę','w czwartek','w piątek','w sobotę'];
export const jak=k=>k===shift(today(),-1)?'jak wczoraj':k===shift(today(),-2)?'jak przedwczoraj':k<today()&&k>=shift(today(),-6)?'jak '+WLOC[pd(k).getDay()]:'jak '+dshort(k);
/* Rodzaj dania: zamiast zupy proponujemy zupę, a nie pizzę. Liczy się wzorzec stojący w nazwie najwcześniej. */
const DANIE=[/\b(zup\w*|rosol|barszcz|zurek|krupnik|kapusniak|flaki|chlodnik|krem z|grochowka|fasolowka|ogorkowa|pomidorowa)\b/,/\b(kotlet\w*|schabow\w*|pulpet\w*|klops\w*|zrazy|pieczen|golonka|zeberka|karkowka|gulasz|strogonow)\b/,
  /\b(pierog\w*|uszka|kopytka|kluski|pyzy|knedle|gnocchi|nalesnik\w*|racuch\w*|placki|krokiet\w*)\b/,/\b(pizz\w*|kebab|burger|hamburger|cheeseburger|hot dog|zapiekanka|tost|kanapka|wrap|tortilla|rollo)\b/,
  /\b(spaghetti|lasagne|makaron|risotto|ryz|chili|curry)\b/,/\b(salatka|surowka|mizeria)\b/,/\b(jajecznica|omlet|szakszuka|owsianka|jajka)\b/];
const danie=n=>{const s=nz(n);let b=1e9,k=-1;DANIE.forEach((re,j)=>{const m=re.exec(s);if(m&&m.index<b){b=m.index;k=j}});return k};
/* „Makaron carbonara”, „Ryż z jabłkami”, „Fasolka po bretońsku” to danie, choć nazwa zaczyna się od kaszy albo warzywa: zamiast niego inny makaron, a nie ziemniaki. */
const potrawa=n=>{const s=nz(n);return/^(makaron|ryz) (ze?|na|carbonara) |^makaron carbonara$|^(lasagn|leczo|fasolka po )/.test(s)},pol=n=>potrawa(n)?'dania':grp(n);
const slodkie=n=>{const s=nz(n);return/ (z|na) .*(cukr|slodk|truskaw|jablk|jagod|dzem)|deser/.test(s)}; // zamiast makaronu ze szpinakiem najpierw inny obiadowy, a potem ten z truskawkami
export function foodAlts(i){ // do 6 produktów z tej samej grupy co pozycja i, na 100 g; przy daniach najpierw to samo słowo na początku, potem ten sam rodzaj
  const k=pol(i.name);if(!k)return[];const seen=new Set([nz(i.name)]),out=[];
  const add=f=>{const n=nz(f.name);if(seen.has(n)||!(f.kcal>=0)||pol(f.name)!==k||k!=='dania'&&!sttOk(f.name,i.name))return;seen.add(n);out.push({name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c})};
  recents(i.meal).forEach(add);favOn().forEach(add);BASE.forEach(add);
  const d=danie(i.name),w=nz(i.name).split(' ')[0];if(k!=='dania'&&(d<0||d===4))return out.slice(0,6); // suchy ryż i makaron to składnik, a nie danie: tam zostają też kasze
  const st=f=>(nz(f.name).split(' ')[0]===w?0:d>=0&&danie(f.name)===d?1:2)+(slodkie(f.name)!==slodkie(i.name)?1.2:0);return out.map((f,j)=>[st(f),j,f]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,6).map(x=>x[2])}
/* ---------- przygotowanie: typowy czas i temperatura (orientacyjnie, na opakowaniu może być inaczej) ----------
   Wzorce sprawdzane na nazwie bez polskich znaków (nz), pierwszy pasujący wygrywa. Sposób to 'Rodzaj|ustawienie|czas'.
   Własny sposób przepisany z opakowania: settings.prep[nz(nazwa)] = {m, s, d, x}; ma pierwszeństwo przed tabelą. */
export const NOPREP=/wedzon|w puszce|z puszki|konserw|w oleju|w sosie wlasnym|w zalewie|galaret|wedzarn|morlinsk|tinned|losos ustka|stripsy|bagietka z|(^| )wrap|salat|marynow|kiszon|^szynk|wedlin|sopock|poledwica (drobiow|z (piersi )?(indyka|kurczaka)|lososiow)|pasztet|kabanos|salam|krabow|chips|chrup|wafl|preparowan|baton|ciastk|salatk|lunchbox|napoj|^mleko|jogurt|skyr|serek|^ser( |$)|twarog|kefir|surowe?k|drozdz|^kawa|herbat|kakao|ogork|musli|granola|kebab|sushi|curry|po grecku| z ryzem i|przypraw|bulion|kostk|^sos|(^| )pasta |^maka|ketchup|nachos|(^| )rolls|bake rolls|cheetos|flavou?r|o smaku|prazynk|krakers|kanapk|sandwich|kawior|paprykarz|w tluszczu|wlasnym|oselk|^pure |(losos|sledz|makrel|szprot|tunczyk|sardyn|filety? z|ryba).*w (sosie|pomidor)/;
export const COOKED=/pieczon|gotowan|z grilla|grillowan|sous vide|suszon|w plastrach|plastry|krojon|parzon|dojrzewaj/; // gotowe wyroby z marką w nawiasie, np. pieczona pierś z indyka w plastrach
export const PO='W środku min. 74°C, bez różowego.',MI='W środku min. 71°C.',WP='W środku min. 63°C, odpocząć 3 min.',RY='W środku 63°C, mięso się rozwarstwia.',MZ='Prosto z zamrażarki.';
export const PREP=[
  [/^zupka|zupa.*(instant|blyskawiczn|chinsk|w kubku)|nudle|noodle|ramen|(zupa|makaron|danie).*instant|instant.*(zupa|nudel|nudle|noodle)/,['Zalać wrzątkiem||3–5 min pod przykryciem']],
  [/^(zupa|krem ze? (pomidor|dyni|brokul|marchew|pieczar|ziemniak|warzyw|bialych warzyw|cukini|kalafior|soczew|grosz|zielonego grosz|papryk|burak|seler|por|szpinak|szparag|kukuryd|batat)|barszcz|zurek|rosol|pomidorowa|ogorkowa|grochowka|kapusniak|flaki)/,['Garnek|średni ogień|5–8 min, mieszając','Mikrofala|800 W|3–4 min, zamieszać w połowie']],
  [/^(bigos|golabk|gulasz|klopsik|pulpet|fasolka po bretonsku|leczo)/,['Garnek|mały ogień|8–10 min, mieszając','Mikrofala|800 W|3–5 min, zamieszać w połowie']],
  [/lasagn/,['Piekarnik|180°C|35–45 min z zamrażarki, 25–30 min z lodówki','Mikrofala|800 W|5–7 min, nakłuć folię']],
  [/^(danie|dania)|(gotowe|mrozone) danie|danie gotowe/,['Mikrofala|800 W|4–6 min, nakłuć folię, zamieszać w połowie','Piekarnik|180°C|25–35 min'],'Ma być gorące w środku.'],
  [/mieszanka (warzyw|chinsk|meksyk|wlosk|orient|azjat|jarzyn|kompot)|warzywa (na patelni|mrozon)|mrozon.*warzyw|bukiet warzyw/,['Patelnia|średni ogień|8–10 min, bez rozmrażania','Gotowanie|osolony wrzątek|6–8 min','Mikrofala|800 W|5–6 min, przykryć']],
  [/kurczakiem|indykiem|korma|pad thai|tikka|teriyaki|gyros|w sosie|potrawk|w bulce|hot ?dog|^lazanki z|sweet chili|slodko-kwasn|po (chinsku|tajsku|meksykansku|azjatycku)| z (puree|pure|ziemniak|ryzem|kasza|makaronem|warzywami|buraczk|frytkami)/,['Mikrofala|800 W|3–4 min, zamieszać w połowie','Patelnia|średni ogień|5–7 min, mieszając'],'Gotowe danie: ma być gorące w środku.'],
  [/nugget/,['Piekarnik|200°C|15–20 min, obrócić w połowie','Airfryer|200°C|10–12 min'],MZ],
  [/paluszki rybne|fish ?finger/,['Piekarnik|220°C|13–18 min','Patelnia|średni ogień|3–4 min na stronę','Airfryer|200°C|10 min'],MZ],
  [/frytki smazone/,['Frytownica|175°C|3–4 min']],
  [/frytk|fries/,['Piekarnik|220°C|15–20 min, obrócić w połowie','Airfryer|200°C|12–15 min'],MZ],
  [/pizz/,['Piekarnik|220°C|12–15 min, rozgrzany, środkowa półka'],'Mrożona prosto z zamrażarki; grube ciasto zwykle dłużej.'],
  [/zapiekank|bagietk.*(czosn|zapiek)/,['Piekarnik|220°C|10–14 min']],
  [/gnocchi/,['Gotowanie|osolony wrzątek|2–3 min, aż wypłyną','Patelnia|średni ogień|5–6 min']],
  [/pierog|pierozk|(^| )uszka|kopytk|pyzy|kluski (slaskie|leniwe)|knedl|kolduny|tortellini|ravioli/,['Gotowanie|osolony wrzątek|3–5 min od wypłynięcia, mrożone 5–7 min','Patelnia|średni ogień|3–4 min, podsmażyć ugotowane']],
  [/^placki|placki ziemniacz/,['Patelnia|średni ogień|3–4 min na stronę','Piekarnik|200°C|12–15 min, mrożone']],
  [/krokiet/,['Patelnia|średni ogień|4–5 min na stronę','Piekarnik|200°C|20 min']],
  [/nalesnik/,['Patelnia|średni ogień|2–3 min na stronę','Mikrofala|800 W|1–2 min']],
  [/popcorn.*mikrofal|mikrofal.*popcorn/,['Mikrofala|800 W|2–3 min, wyłączyć, gdy strzela co 2 s']],
  [/kotlety? sojow/,['Gotowanie|osolony wrzątek albo bulion|10–15 min, potem odcisnąć']],
  [/^(platki owsiane|owsianka)/,['Gotowanie|na mleku albo wodzie|3–5 min, błyskawiczne 1–2 min','Mikrofala|800 W|2–3 min, zamieszać w połowie']],
  [/^kasza manna/,['Gotowanie|na mleku|2–3 min, mieszając']],
  [/^ryz (brazow|dziki|pelnoziarn|czerwon|czarn)/,['Gotowanie|1 : 2 wody|30–35 min pod przykryciem']],
  [/^(ryz|basmati)/,['Gotowanie|1 : 2 wody|12–15 min pod przykryciem, w woreczku 12–15 min','Mikrofala|800 W|2 min, gotowy ryż w saszetce']],
  [/^kasza gryczana/,['Gotowanie|1 : 2 wody|15–18 min, w woreczku 15–20 min']],
  [/^kasza jaglana/,['Gotowanie|1 : 2,5 wody|15–20 min, wcześniej przelać wrzątkiem']],
  [/^(kasza )?bulgur/,['Gotowanie|1 : 2 wody|10–15 min']],
  [/^(kasza )?(kuskus|couscous)/,['Zalać wrzątkiem|1 : 1,5|5 min pod przykryciem, potem spulchnić widelcem']],
  [/^(kasza )?(jeczmienna|peczak)/,['Gotowanie|1 : 2,5 wody|20–30 min, pęczak najdłużej']],
  [/^(komosa|quinoa)/,['Gotowanie|1 : 2 wody|15 min, wcześniej przepłukać']],
  [/^makaron (pelnoziarn|razow)/,['Gotowanie|osolony wrzątek|10–12 min']],
  [/^(makaron|spaghetti|penne|fusilli|tagliatelle|farfalle|rigatoni|swiderki|kolanka|nitki|muszelki|lazanki|kokardki)/,['Gotowanie|osolony wrzątek|8–11 min al dente, świeży 2–4 min']],
  [/^soczewica (czerwon|zolt)/,['Gotowanie|1 : 2 wody|15–20 min']],
  [/^soczewica/,['Gotowanie|1 : 3 wody|25–30 min']],
  [/^ziemniak.*(z pieca|pieczon|opiekan|cwiartk|w ziol|mrozon)/,['Piekarnik|220°C|20–25 min, obrócić w połowie','Airfryer|200°C|15–18 min'],MZ],
  [/^ziemniak/,['Gotowanie|osolona woda|20–25 min całe, 15 min w kawałkach','Piekarnik|200°C|35–45 min w cząstkach','Mikrofala|800 W|6–8 min cały, nakłuty']],
  [/^batat/,['Piekarnik|200°C|25–30 min w kostce, całe 45–60 min','Gotowanie|osolona woda|15–20 min w kawałkach']],
  [/jajeczni/,['Patelnia|mały ogień|3–4 min, mieszając']],
  [/^jaj(ko|ka|a|o)\b/,['Gotowanie|od wrzenia|na miękko 4–5 min, na twardo 9–10 min','Patelnia|średni ogień|sadzone 3–4 min']],
  [/krewet/,['Patelnia|mocny ogień|2–3 min, aż zróżowieją','Gotowanie|wrzątek|2–3 min'],'Gotowane mrożone wystarczy podgrzać 1–2 min.'],
  [/(ryba|rybn|dorsz|mintaj|(^| )karp|pstrag).*smazon|smazon.*(ryba|karp|dorsz|mintaj)/,['Patelnia|olej, średni ogień|3–4 min na stronę'],RY],
  [/losos/,['Piekarnik|200°C|12–15 min','Patelnia|średni ogień|4 min skórą w dół, 2–3 min z drugiej','Airfryer|200°C|8–10 min'],RY],
  [/dorsz|mintaj|morszczuk|tilapia|pstrag|(^| )karp( |$)|halibut|panga|miruna|filet rybn|^ryba/,['Piekarnik|200°C|12–15 min','Patelnia|średni ogień|3–4 min na stronę','Para||8–10 min'],RY],
  [/parowk|frankfurter|serdel|winerk|wiener|newyorker/,['Gotowanie|gorąca woda, bez wrzenia|3–4 min','Mikrofala|800 W|1 min, nakłute']],
  [/kielbasa biala|kielbas.*(surow|na grill)|kielbaski na grill/,['Gotowanie|gorąca woda, bez wrzenia|15–20 min','Grill|średni ogień|10–12 min'],MI],
  [/kotlet mielony|na kotlety|(mieso|wolowina|wieprzowina|indyk|kurczak|drob).*mielon|mielon.*(mieso|wolow|wieprz|drob|indyk|kurcz)/,['Patelnia|średni ogień|8–10 min, aż zniknie różowy kolor'],MI],
  [/^(ham)?burger|burger (wolow|wieprz|drob|z kurczaka|z indyka|wegan|roslin)/,['Patelnia|mocny ogień|4–5 min na stronę','Grill|mocny ogień|4–5 min na stronę'],MI],
  [/boczek|bekon/,['Patelnia|średni ogień|6–8 min','Piekarnik|200°C|15–20 min, plastry']],
  [/watrob/,['Patelnia|średni ogień|3–4 min na stronę'],'W środku bez różowego.'],
  [/skrzyd.*(kurcz|indyk|drob)|(kurcz|indyk).*skrzyd/,['Piekarnik|200°C|35–40 min','Airfryer|190°C|20–25 min'],PO],
  [/(udk|udek|(^| )uda |podudz|cwiartk).*(kurcz|indyk|drob)|(kurcz|indyk).*(udk|udek|podudz)/,['Piekarnik|200°C|35–45 min','Airfryer|190°C|22–25 min','Patelnia|średni ogień|bez kości 6–7 min na stronę'],PO],
  [/indyk/,['Piekarnik|190°C|25–30 min','Patelnia|średni ogień|7–8 min na stronę, plastry 3–4 min'],PO],
  [/kurcz|drobiow/,['Piekarnik|200°C|20–25 min','Patelnia|średni ogień|6–8 min na stronę, plastry 3–4 min','Airfryer|190°C|15–18 min'],PO],
  [/(^| )stek|antrykot|rostbef wolow|poledwica wolow|ribeye|entrecote/,['Patelnia|mocno rozgrzana|2–4 min na stronę, przy grubości 2,5 cm'],'W środku: krwisty 52°C, średnio 57–60°C, dobrze 70°C. Odpocząć 5 min.'],
  [/schabowy|schab.*panier/,['Patelnia|olej, średni ogień|3–4 min na stronę'],WP],
  [/schab|poledwiczk.*wieprz/,['Piekarnik|180°C|60–75 min na 1 kg','Patelnia|średni ogień|kotlety 4–5 min na stronę'],WP],
  [/karkow/,['Grill|średni ogień|5–6 min na stronę, plastry 1,5 cm','Piekarnik|180°C|ok. 90 min na 1 kg'],WP],
  [/zeberk/,['Piekarnik|160°C|1,5–2 godz. pod przykryciem, potem 15 min w 200°C'],WP],
  [/^(brokul|kalafior|bukiet|rozyczki)/,['Gotowanie|osolony wrzątek|5–7 min','Para||6–8 min','Mikrofala|800 W|4–5 min, łyżka wody, przykryć']],
  [/^fasolka/,['Gotowanie|osolony wrzątek|6–8 min, mrożona 8–10 min','Para||8–10 min']],
  [/^szpinak.*mrozon|mrozon.*szpinak|^szpinak (rozdrobn|w brykiet|liscie mrozon)/,['Patelnia|średni ogień|5–7 min, bez rozmrażania','Garnek|łyżka wody|5–7 min']],
  [/^brukselk/,['Gotowanie|osolony wrzątek|8–10 min']],
  [/^szparag/,['Gotowanie|osolony wrzątek|zielone 4–6 min, białe 10–12 min','Piekarnik|200°C|10–12 min, zielone']],
  [/^groszek/,['Gotowanie|wrzątek|3–4 min']],
  [/^burak/,['Gotowanie|woda|40–60 min w całości','Piekarnik|200°C|50–60 min w folii']],
  [/^kukurydza.*kolb/,['Gotowanie|osolona woda|15–20 min']],
  [/do (pieczenia|odpiekania)|bulk.*mrozon|mrozon.*(bulk|bagiet|croissant|rogal)/,['Piekarnik|200°C|8–12 min']],
  [/^tortill/,['Patelnia|na sucho|20–30 s na stronę','Mikrofala|800 W|15–20 s']],
];
export const PMETH=['Piekarnik','Airfryer','Patelnia','Gotowanie','Mikrofala','Para','Grill'];
export function prepFor(n){const o=(S.settings.prep||{})[nz(n)];if(o&&o.m)return{own:1,ls:[o]};const s=nz(n);if(NOPREP.test(s)||(n.includes('(')&&COOKED.test(s)))return null;
  for(const[re,ls,x]of PREP)if(re.test(s))return{ls:ls.map(l=>{const[m,st,d]=l.split('|');return{m,s:st,d}}),x};return null}
export const prepLine=l=>[l.m,l.s,l.d,l.x].filter(Boolean).join(' · ');
export const prepShort=l=>l.m+(/°C|W$/.test(l.s||'')?' '+l.s:'')+(l.d?' · '+String(l.d).split(', ')[0]:'');
/* ile waży cała sztuka, gdy to rzecz na sztuki: z miar domowych i ze zwykłej porcji na liście (bułka 57 i 60 g) */
let porcje=null;const calaSzt=name=>{const s=unitsOf(name).find(u=>u[0]==='szt.');if(!s)return[];if(!porcje){const N=nzWiele(BASE.map(f=>f.name));porcje=new Map(BASE.map((f,i)=>[N[i],f.g]))}return[s[1],porcje.get(nz(name))].filter(s=>s>=40&&s<=300)};
/* Ostatnio jedzone: najpierw to, co zwykle trafia do tego posiłku, potem reszta. Porcja z ostatniego razu, także gdy była w sztukach: trzy jajka, osiem pierogów
   i dwie kromki leżą w dniu jako osobne pozycje, a g to wszystkie razem (gs: jedna, raz: ile), jeśli weszły naraz. Trzy kawy w ciągu dnia to trzy porcje, a nie jedna duża. Pół jabłka zjedzone raz nie robi z jabłka połówki; zjedzone tak drugi raz jest już zwyczajem. */
const NAPOJ=/^(kawa|herbata|woda|wodka|piwo|wino|cola|sok|napoj|mleko|kefir|maslanka|kakao|koktajl|shake|lemoniada|oranzada|kompot|ice tea|espresso|cydr|yerba)( |$)/,naraz=(a,b)=>!(Math.abs(parseInt(String(a).slice(0,8),36)-parseInt(String(b).slice(0,8),36))>12e4); // id zaczyna się od chwili wpisu (uid)
/* k: dzień, w którym ktoś dopisuje do zaczętego posiłku. Wtedy na górze jest to, co zwykle było razem z tym, a rzeczy już wpisane schodzą niżej. Pomiar na 240 zmyślonych osobach (rynek, posiłki, których
   nie trafiły karty): następna rzecz jest pierwsza w 32% zamiast 20%, w trójce w 64% zamiast 46%. Gotowy wiersz „reszta tego posiłku” odpadł: w 7 na 10 razy miał w sobie coś, czego ktoś nie zjadł. */
const ostDni=()=>Object.keys(S.days).sort().slice(-45).reverse();
export function recents(meal,nie,k0){ // nie(pozycja): czego nie brać pod uwagę
  const m=new Map,po=new Map,ks=ostDni(); // nazwa małymi literami -> {x: to, co oddajemy, P: porcje od najnowszej, D i dz: co dziś już było w tym posiłku}; po: to samo po nazwie z dnia, bo te same wracają codziennie
  for(let di=0;di<ks.length;di++)for(const i of S.days[ks[di]].items){if(!(i.g>0)||nie&&nie(i))continue;let w=po.get(i.name);
    if(!w){const n=i.name.toLowerCase();w=m.get(n);if(!w)m.set(n,w={n,x:{name:i.name,kcal:i.kcal/i.g*100,p:i.p/i.g*100,f:i.f/i.g*100,c:i.c/i.g*100,g:i.g,src:'ostatnio',rc:1,cnt:0,cm:0,last:di,gs:0,raz:0},P:[],D:-1,dz:null});po.set(i.name,w)}
    if(w.D!==di){w.D=di;w.dz={}}const y=w.dz[i.meal];
    if(y&&Math.abs(y.g-i.g)<.5&&!NAPOJ.test(nz(w.n))&&naraz(y.id,i.id)){y.n++;y.id=i.id;continue}
    const tu=i.meal===meal,p=w.dz[i.meal]={g:i.g,n:1,di,tu,id:i.id};if(y){w.P[w.P.indexOf(y)]=p;continue} // dwa razy jednego dnia: liczy się ta późniejsza
    w.P.push(p);w.x.cnt++;if(tu)w.x.cm++}
  for(const{x,P}of m.values()){const L=x.cm?P.filter(p=>p.tu):P,ost=L.filter(p=>p.di===L[0].di).pop(),W=calaSzt(x.name),
      czesc=p=>p.n<2&&W.find(s=>[.25,1/3,.5,.75].some(u=>Math.abs(p.g-u*s)<=.6)),cala=czesc(ost),p=cala&&L.filter(p=>Math.abs(p.g-ost.g)<=.6).length<2?L.find(p=>!czesc(p))||{g:cala,n:1}:ost;
    x.gs=p.g;x.raz=p.n;x.g=p.n>1?r1(p.g*p.n):p.g}
  return zZaczetym([...m.values()].map(w=>w.x).sort((a,b)=>b.cm-a.cm||b.cnt-a.cnt||a.last-b.last),meal,k0)}
export function zZaczetym(L,meal,k0){ // ta sama lista, a na górze to, co zwykle jest razem z rzeczami wpisanymi już w dniu k0
  const w=new Set(((S.days[k0]||{}).items||[]).filter(i=>i.meal===meal).map(i=>i.name.toLowerCase())),R=new Map;if(!w.size)return L;
  ostDni().forEach((k,di)=>{if(k===k0)return;const N=new Set(S.days[k].items.filter(i=>i.meal===meal&&i.g>0).map(i=>i.name.toLowerCase())),ile=[...w].filter(n=>N.has(n)).length;for(const n of N)R.set(n,(R.get(n)||0)+Math.exp(-di/30)*(.1+ile-w.has(n)))});
  return L.map(x=>[x,R.get(x.name.toLowerCase())||0]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}

/* ---------- baza online: Open Food Facts (darmowa, bez klucza) ----------
   Limit serwera: około 10 wyszukiwań na minutę, dlatego szukamy dopiero po kliknięciu.
   Uwaga: szukanie po nazwie (cgi/search.pl) serwer czasem udostępnia tylko zalogowanym; odczyt po kodzie kreskowym (api/v2/product) jest otwarty. */
export const OFF_FIELDS='code,product_name,product_name_pl,brands,quantity,serving_quantity,nutriments';
export function offFood(p){
  const n=p.nutriments||{},name=String(p.product_name_pl||p.product_name||'').trim(),pr=num(n.proteins_100g),ft=num(n.fat_100g),cb=num(n.carbohydrates_100g);
  const kcal=num(n['energy-kcal_100g'])||num(n.energy_100g)/4.184||pr*4+cb*4+ft*9;
  if(!name||!kcal)return null;
  const brand=String(Array.isArray(p.brands)?p.brands[0]||'':p.brands||'').split(',')[0].trim();
  return{name:(name+(brand&&!name.toLowerCase().includes(brand.toLowerCase())?' ('+brand+')':'')).slice(0,90),kcal,p:pr,f:ft,c:cb,g:num(p.serving_quantity)||100,code:String(p.code||''),src:'online'};
}
export const FORMATS=['ean_13','ean_8','upc_a','upc_e','qr_code'];

/* ---------- literówki w szukaniu: działa dopiero, gdy zwykłe szukanie nic nie znajdzie ----------
   near(w, v): czy w to początek słowa v z najwyżej jedną pomyłką (zła, brakująca, zbędna albo przestawiona litera). 2 = całe słowo (do 2 liter końcówki), 1 = sam początek, 0 = nie. */
export function near(w,v){
  let i=0;while(i<w.length&&w[i]===v[i])i++;
  const n=w.length,end=i===n?n
    :v.startsWith(w.slice(i+1),i+1)&&v.length>i?n
    :v.startsWith(w.slice(i),i+1)?n+1
    :v.startsWith(w.slice(i+1),i)?n-1
    :w[i]===v[i+1]&&w[i+1]===v[i]&&v.startsWith(w.slice(i+2),i+2)?n:0;
  return!end?0:v.length-end<=2?2:1;
}
export const vocab=names=>{const s=new Set;for(const n of names)for(const w of n.split(/[^a-z]+/))if(w.length>3)s.add(w);return[...s]};
export function typoAlts(w,words){ // słowa, o które mogło chodzić; krótkich (do 3 liter) i liczb nie zgadujemy
  if(w.length<4||!/^[a-z]+$/.test(w))return[];
  const a=[],b=[];for(const v of words){const k=near(w,v);if(k===2)a.push(v);else if(k)b.push(v)}
  return a.length?a:b;
}
