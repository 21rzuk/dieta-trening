/* Rdzeń: ile czego zwykle się je na raz i czym się to mierzy. Oliwa na łyżeczki i łyżki, chleb na kromki, ser na plastry, orzechy na garście.
   Połowa produktów z bazy sklepowej nie ma wpisanej porcji i wchodziła jako 100 g: oliwy wychodziło z tego 820 kcal. Stąd ta tabela.
   regula(nazwa, kcal): wiersz tabeli POR. Liczy się rzeczownik z początku nazwy, czyli to, czym produkt jest („Paluszki z solą” to paluszki, „Śledź w oleju”
   to śledź), dlatego wygrywa wzorzec, który stoi w nazwie najwcześniej, a słowa po „z”, „w”, „o” i nawiasy się nie liczą. Czego nie ma w tabeli, bierze porcję swojej grupy (ZWYKLE).
   miary(f): miary domowe produktu w gramach, z nich core/kesy.js bierze wagę części rysunku. typG(f): porcja na start.
   Bez DOM. Test: tests/porcje.js. */
import {nz,r,raz} from './util.js?v=1.68.0';
import {grpAt,unitsOf} from './foods.js?v=1.68.0';

const nzp=n=>nz(n); // w angielskiej wersji: polski odpowiednik nazwy
const M={sz:'szczypta',lc:'łyżeczka',l:'łyżka',zab:'ząbek',pl:'plaster',kr:'kromka',szt:'szt.',ko:'kostka',ga:'garść',mi:'miarka',gal:'gałka',wor:'woreczek',szk:'szklanka',k5:'kieliszek 50 ml',k15:'kieliszek 150 ml',b5:'butelka 0,5 l'};
// przyprawy, zioła i nasiona tylko z początku nazwy, najwyżej po przymiotniku („Czarny pieprz”, „Sól morska”), bo dalej to zwykle smak
const PRZYM=/^(?:(?:swiez|such|suszon|mielon|mrozon|czarn|bial|czerwon|zielon|kolorow|morsk|himalajsk|rozow|kamienn|bio|eko|organiczn|naturaln|prawdziw|polsk|lniane)\w* )?/.source,na=re=>new RegExp(PRZYM+re.source);
/* [wzorzec na nz(nazwa), zwykła porcja g, miary w g, kcal od, kcal do]. Wiersz wyżej wygrywa przy tym samym miejscu w nazwie. Miary: tabele USDA
   (jak w podstawowe.js), a plastry, kromki i sztuki według polskich opakowań. Kalorie odróżniają proszek od gotowego napoju i sos do mięsa od sosu do makaronu. */
const POR=[
  [/\bactimel\b/,100,{}],
  [/\bdanonki\b/,50,{}],
  // tłuszcze i słodkie smarowidła
  [/\b(oliw|olej|oil)\w*\b.*spray/,2,{}],
  [/\b(oliwa|olej|oliwy|olive oil)\b/,10,{lc:4.5,l:14},500],
  [/\bmaslo\b.*(orzech|orzesz|migdal|nerkow|slonecz|pistac|arachid|sezam)|\bpast[ay]\b.*(orzech|orzesz|sezam|pistac|migdal|nerkow)|\bkrem\b.*(orzech|orzesz|arachid|migdal|nerkow|pistac)|\btahini|\bpeanut butter\b(?!.*(bar|cookie|cup|protein|puff|crunch))/,20,{lc:5,l:16},420],
  [/\bkrem\b|\bnutella|\bnutlove/,20,{lc:6,l:18},380],
  [/\b(maslo|margaryn\w*|smalec|smalczyk|ghee|oselka|miks tluszcz\w*|mix tluszcz\w*|tluszcz\w*)\b/,10,{lc:5,l:14},250],
  [/\bmiod\b(?! (pitn|dwoj|trojn|poltor))/,20,{lc:7,l:21},200],
  [/\b(dzem|konfitur\w*|powidl\w*|marmolad\w*|fruzelin\w*)\b/,20,{lc:7,l:20}],
  [/\b(syrop|melas\w*)\b/,20,{lc:7,l:20}],
  [/\b(kajmak\w*|masa (kajmak|krowk)\w*|polew[ay])\b|\bsos\w*\b.*(karmel|toff|czekol)/,20,{lc:6,l:19},180],
  [/\bmleko\b.*(zageszcz|skondens)/,20,{lc:6,l:19},100],
  [/\bmleko\b.*(proszk|granul)/,25,{lc:3,l:8},300],
  [/\bzabielacz|\bsmietank\w*.*proszk/,5,{lc:3,l:8},300],
  // cukier, proszki i napoje do zrobienia
  [/\b(stewi\w*|slodzik\w*)\b/,1,{}],
  [/\b(cukier|fruktoza|glukoza|dekstroza)\b/,5,{lc:4,l:12},200],
  [/\b(erytr\w+|erytrol|ksylitol)\b/,5,{lc:4,l:12}],
  [/\bkakao\b.*(rozpuszcz|instant|granul)|\bnapoj\b.*(kakao|czekol)/,15,{lc:5,l:10},300],
  [na(/kakao\b(?!.*(napoj|mlek|owsian))/),10,{lc:2,l:5},200,420],
  [/\bkawa\b.*zboz(?!.*(mlek|latte|cappuc|dodat))/,3,{lc:3},200],
  [/\bcappuccino|\blatte\b|\bkawa\b.*([23] ?(w|in) ?1|smak|latte|cappuc|mlek|dodat)/,15,{},300],
  [na(/(kawa|espresso|matcha|herbat[ay])\b(?!.*(lat+e|snack|mini|brownie|roll|spread|fudge|cream|bar\b))/),2,{lc:2},150,420],
  [/\bbudyn\w*|\bkisiel\w*|\bgalaretk\w*/,30,{},250],
  [/\b(zelatyn\w*|agar)\b/,10,{lc:2.5,l:7}],
  [/^proszek\b|\bsoda\b.*(oczyszcz|spozyw)/,5,{lc:4.5}],
  [/\bdrozdze\b/,10,{}],
  [/\bbulk\w* tart\w*|\bpanko\b|\bpanierk[ai]\b/,15,{l:10}],
  [/\bskrobi\w*|\bmak[ai] ziemniacz/,10,{lc:3.5,l:10}],
  [/\bmak[ai]\b/,50,{l:10,szk:130}],
  [/\bplatki drozdz\w*/,10,{l:5}],
  [/\b(otreb\w*|blonnik\w*|zarodki|babka (plesz|jajow)\w*)\b/,10,{l:5}],
  [/\b(spirulin\w*|chlorell\w*|maca|moringa|ml?ody jeczmien)\b/,5,{lc:3}],
  // przyprawy
  [/\bcebul\w*.*(praz|suszon)|\bprazon\w* cebul/,10,{l:6},200],
  [na(/sol\b(?! (jablk|pomaran))/),2,{sz:.5,lc:6}],
  [na(/((przypraw\w*|pieprz|oregano|bazyli[ai]|tymianek|rozmaryn|majeranek|kmin\w*|kumin|kurkum[ay]|cynamon|galka muszk\w*|kardamon|gozdziki|ziele ang\w*|lisc\w* laur\w*|ziola|kolendra|estragon|szalwia|lubczyk|czaber|anyz|vegeta|kucharek|ziarenka smaku)\b|(papryka|imbir|czosnek|chili|cebula|miet[ay]|kop(er|erek)|natka|pietruszk[ai]|szczypior\w*)\b.*(mielon|wedzon|proszk|granul|suszon|platk))/),2,{sz:.3,lc:2.5},100],
  [na(/przypraw\w*|\bmaggi\b/),5,{lc:5}],
  [/\bkostk\w* (rosol|bulion|warzyw)\w*|\b(bulion\w*|rosol\w*)\b.*kost/,10,{ko:10},100],
  [/\b(bulion\w*|rosol|rosolki?)\b/,5,{lc:4},100],
  [/\bbulion\w*/,250,{szk:250}],
  // sosy: do makaronu i mięsa na talerz, reszta na łyżki
  [/\b(ocet|krem balsam\w*|krem z octu|glazura)\b/,10,{lc:5,l:15}],
  [/\bsos\w*\b.*(sojow|rybny|ostryg|worcest|teriy|tabasco|tamari|hoisin|ponzu)|\btabasco/,10,{lc:5,l:16}],
  [/\bsos\w*\b.*(bolon|spaghet|pomidorow|makaron|neapol|napol|meksyk|wegier|do pizzy|arrab|pieczen|mysliw|grzyb|pieczark|tandoor|do woka|stir|beszam|con carne|lasag|bazyli|marinar|curry|tikka|korma|carbonar|smietan|do kurczak|gulasz|ser[oy]w|wlosk|toskan|cygan|potraw|kurkow|koperk|szal?[ks]szuk)/,125,{l:16,szk:260},0,165],
  [/\bsos\w*\b.*slodko/,125,{l:16},0,130],
  [/\b(sosy?|dip|dressing|winegret|vinaigret\w*|salsa|chutney|ajvar|aioli|allioli|adzika|harissa|remulad\w*|sriracha)\b/,20,{lc:5,l:15}],
  [/\bketchup\w*|\bkeczup\w*/,20,{lc:6,l:17}],
  [/\bmajonez\w*/,15,{lc:5,l:14}],
  [/\bmusztard\w*/,10,{lc:5,l:15}],
  [/\bchrzan\b|\bwasabi\b/,10,{lc:5,l:15}],
  [/\bpesto\b/,30,{lc:5,l:16}],
  [/\bkoncentrat\w*/,20,{lc:5,l:16}],
  [/\bsok (z )?(cytryn\w*|limon\w*)\b(?!.*(jabl|pomar|mandar|miod))/,15,{lc:5,l:15}],
  // nabiał
  [/\bbita smietan\w*|\bsmietan\w*.*spray/,15,{l:3}],
  [/\bsmietank\w* do kawy/,10,{lc:5,l:15}],
  [/\b(smietan(a|ka|ki|y)|creme fraiche)\b/,30,{lc:5,l:15},60],
  [/\b(serek|ser) (wiejski|grani)\w*|\bcottage/,200,{l:20},0,165],
  [/\b(ser\w*|krem) topion\w*/,20,{pl:20}],
  [/\bserek\b.*(wanil|truskaw|homog|owoc|czekol|straciat|brzoskw|malin|jagod|kakao|toffi)|\bdanio\b/,150,{},0,240],
  [/\bser(ek|ki)\b|\bser (kremow|smarown|smietank|twarogow)\w*/,25,{lc:5,l:15},165],
  [/\b(philadelphia|almette)\b|\bserek (twarogow|smietank|kanapk|kremow)\w*.*(light|lekk)/,25,{lc:5,l:15},90],
  [/\bserek\b/,150,{}],
  [na(/(ser )?(mascarpone|ricott\w*)\b/),30,{lc:5,l:15}],
  [na(/(ser )?(parmezan\w*|parmigian\w*|grana padano|pecorino)\b/),10,{l:5}],
  [/\bmozz?arell\w*.*(tart|wiork|grattug)|\bser\b.*(tart|wiork)/,30,{}],
  [na(/(ser )?mozz?arell\w*(?!.*(plast|sandwich|blok))/),60,{pl:20,szt:125}],
  [/\bser\b.*grill/,80,{}],
  [/\b(ser (typu )?(feta|salatk\w*|greck\w*|balkan\w*)|feta|halloumi)\b/,50,{}],
  [/\b(camembert|brie|gorgonzol\w*|roquefort|ser plesn\w*)\b/,30,{}],
  [/\b(ser|gouda|edam\w*|cheddar|emm?ental\w*|maasdam\w*|radamer|parmez\w*)\b/,30,{pl:20},200],
  // wędliny, jajka, ryby z puszki
  [/\b(kabanos\w*|metka|chorizo|salami|pepperoni|salceson\w*)\b/,40,{}],
  [/\b(parowk\w*|frankfurter\w*|berlink\w*)\b/,50,{szt:50}],
  [/\bkaszank\w*/,120,{}],
  [/\bkielbas\w*.*(krakow|zywiec|such|szynk|mysliw|jalow|plast)|\bkrakowska\b|\bzywiecka\b/,30,{}],
  [/\bkielbas\w*/,100,{}],
  [/\b(pasztet\w*|paprykarz\w*)\b/,40,{lc:4.5,l:13}],
  [/\bbocz(ek|ku)\b(?!.*(surow|swiez))|\bbekon|\bbacon/,30,{pl:15}],
  [/\b(szynk[ai]|poledwic[ay]|wedlin[ay]|baleron|mortadel\w*|ogonowka|bresaola)\b(?!.*(surow|swiez|wolow|pieczen|do ))/,30,{pl:15}],
  [na(/(prosciutto|jamon)\b/),30,{pl:15}],
  [/\bjaj(ko|ka|a)\b(?!.*(przepior|faszer))/,56,{szt:56}],
  // orzechy, pestki, suszone
  [/\b(orzech(y|ow)?|orzeszki|migdaly?|nerkowce?|pistacje|pekany?|makadamia|bakalie)\b|\bmieszanka (student|orzech|bakal)\w*/,30,{ga:30},350],
  [/\bpestki\b|\bslonecznik\b/,20,{l:10,ga:30},300],
  [na(/(sezam|siemie|chia|mak|konopi[ae]|nasiona|czarnuszka|ostropest)\b/),10,{lc:3,l:10},250],
  [/\bwiork\w* kokos\w*|\bkokos\b.*(wiork|platk)/,10,{l:6}],
  [/\bdaktyle\b/,30,{szt:8}],
  [/\bpomidor\w* suszon\w*|\bsuszon\w* pomidor\w*/,30,{}],
  [/\b(grzyb|borowik|podgrzyb)\w*\b.*suszon|\bsuszon\w* (grzyb|borowik|podgrzyb)/,5,{}],
  [/\brodzynk[iy]\b|\bzurawin\w*.*susz|\bsuszon\w* zurawin|\bjagod\w* goji|\bgoji\b/,30,{l:10,ga:30},200],
  [/\bmorel\w*.*susz|\bsuszon\w* morel|\bsliwk\w*.*susz|\bsuszon\w* sliwk/,30,{szt:8},200],
  [/\bsuszon[aey]\b(?!.*(wolow|mies|ryb|kielbas))|\b(mango|jablk|grusz|fig|banan|ananas|brzoskwin|zurawin)\w*.*suszon/,30,{},200],
  // warzywa i zioła po trochu
  [na(/czosnek\b/),5,{zab:4},0,200],
  [na(/imbir\b(?!.*(shot|napoj|sok))/),5,{lc:2},0,100],
  [na(/(koper(ek|ku)?(?! wlosk)|natka|szczypior\w*|miet[ay]|kolendr[ay]|bazyli[ai]|tymianek|rozmaryn|oregano|melisa|rzezucha|ziola)\b/),5,{l:3},0,100],
  [/\b(rukol[ai]|roszponk?a|salat[ay]|mix salat|mieszanka salat)\b|\bszpinak\b.*(swiez|baby|mlod)/,50,{ga:25},0,60],
  [/\bkielki\b/,30,{ga:20}],
  [/\boliwki\b/,30,{szt:3}],
  [/\bkapary\b/,10,{lc:3,l:9}],
  [na(/(jalape|papryczk|pep+eron)\w*/),15,{},0,100],
  [/\bogork\w* (kisz|konserw|korn|malos)\w*|\bkorniszon\w*/,60,{szt:60}],
  [/\b(cebul[aie]|cebulka|szalotk[ai])\b/,50,{},0,120],
  // pieczywo i zboża
  [/\b(tortilla (chip|rolls)\w*|nachos)/,30,{}],
  [/^(bajgiel|bagietk\w*|kanapk\w*|ciabatt\w*|tortill\w*|wraps?|rollo?|pit[ay]|panini) (z|ze) (?!.*(sezam|ziarn|nasion|mak|masl|czosn))/,180,{},0,300],
  [/^tost\w* (z|ze) /,120,{},0,400],
  [/\b(chleb\w* tost\w*|tosty?|tostow[aey]\w*|pieczywo tost\w*)\b/,25,{kr:25},200],
  [/\bpieczywo (chrup|lekk)\w*|\bchrupkie pieczywo/,10,{szt:10}],
  [/\bwafle\b.*(czekol|polew|jogurt|karmel|kakao|krem)/,16,{szt:16}],
  [/\bwafle\b.*(ryz|kukuryd|zboz|zbozow|ziarn|pszen|orkisz|gryczan|rys)/,9,{szt:9},300],
  [/\brogal\w* .*marcin/,150,{szt:150}],
  [/\b(chleb|chleby|chlebek|pumpernikiel|pieczywo)\b/,35,{kr:35},150],
  [/\b(bulk[ai]|buleczk[ai]|kajzerk[ai]|grahamk[ai]|ciabatt[ay]|rogale?|rogaliki?|croissant\w*|pit[ay])\b/,60,{szt:60},200],
  [/\btortill[ae]\b(?!.*(kurcz|mies|sos))|\bwraps?\b/,60,{szt:60},240],
  [/\bplatki\b.*(owsian|jagl|gryczan|zytni|jeczm|orkisz)/,50,{l:10,szk:90},300],
  [/\b(musli|muesli|granol[ai]|crunchy)\b(?!.*(baton|\bbar\b|krem|ciastk))/,50,{l:12},300],
  [/\bplatki\b/,40,{szk:30},300],
  [/\bowsiank\w*/,60,{},300],
  [/\b(ryz|kasza)\b/,50,{l:15,wor:100},300],
  [/\b(makaron\w*|spaghetti|linguin\w*|penne|fusilli|tagliatell\w*|rigatoni|farfalle|pappardelle|fettucc?in\w*|risoni|orzo)\b/,80,{},300],
  [/\b(tortellin\w*|tortellon\w*|ravioli|cappellett\w*)\b/,125,{},180],
  // odżywki, słodycze, przekąski
  [/\b(kreatyn\w*|creatine|bcaa|eaa|glutamin\w*|cytrulin\w*|kolagen\w*|collagen)\b(?!.*(drink|napoj|wod[ay]|water|\bbar\b|baton|shot|jogurt|skyr))/,5,{lc:5}],
  [/\b(whey|wpc ?\d*|wpi ?\d*|odzywk[ai]|izolat\w*|isolate|kazein\w*|casein\w*|gainer|bialko (serwatk|sojow|roslin|konop|groch)\w*)\b/,30,{mi:30},300],
  [/\bczekolad[ay]\b(?!.*(napoj|pitn|proszk|platk|lod))/,20,{ko:6},400],
  [/\bptasie ml/,10,{szt:10}],
  [/\bgum[ay]\b.*(zuc)|\bguma\b/,3,{}],
  [/\b(cukierk?i|landrynki|draze|lentilki)\b/,20,{}],
  [/\bchalw[ay]\b/,30,{}],
  [/\blody\b/,100,{gal:50}],
  // na kanapkę i do maczania
  [/\bhummus\w*|\bguacamole|\btzatzyk\w*|\btzatziki/,40,{lc:5,l:15}],
  [/\bpast[ay]\b/,40,{lc:5,l:15},0,320],
  [/\bpast[ay]\b.*(jaj|losos|tunczyk|lososi|makrel|kanapk|do chleba)/,40,{lc:5,l:15}],
  // napoje
  [/\b(napoj|woda|drink)\b.*izoton\w*|\bizoton\w*/,500,{b5:500},0,60],
  [/\bpiwo\b/,500,{b5:500}],
  [/\bwino\b/,150,{k15:150}],
  [/\b(wodka|whisky|whiskey|rum|gin|tequila|likier|nalewka|brandy|koniak)\b/,50,{k5:50}],
  [/\b(sok|nektar|napoj|woda|mleko|kefir|maslanka|lemoniada|cola|herbata|smoothie|kompot)\b/,250,{szk:250},0,130]];
/* Zwykła porcja grupy (grp w foods.js), gdy tabela milczy: [kcal poniżej, g, kcal od]. Gdy i grupa nie pasuje, zostaje kaloryczność (GEST):
   im więcej kalorii w 100 g, tym mniej się tego je. Liczby to mediany z 18 tysięcy produktów z bazy, które porcję mają wpisaną. */
const ZWYKLE={sery:[[1e3,30]],wedliny:[[1e3,50]],pieczywo:[[1e3,50]],tluszcze:[[1e3,10]],orzechy:[[1e3,30,350]],pestki:[[1e3,20]],suszone:[[1e3,30]],pasty:[[1e3,20]],sosy:[[1e3,20]],dodatki:[[350,20,150]],smietana:[[1e3,30]],
  slodycze:[[200,150],[300,90],[1e3,35]],slone:[[1e3,30,300]],platki:[[200,250],[1e3,50]],odzywki:[[200,200],[1e3,40]],jajka:[[250,60]],mleko:[[150,250]],napoje:[[150,250]],jogurty:[[200,150]],twarogi:[[250,150]],owoce:[[200,150]],warzywa:[[200,150]],
  mieso:[[400,150]],drob:[[400,150]],ryby:[[400,150],[700,50]],dania:[[160,300],[250,200],[330,150]],kasze:[[200,200],[1e3,100]],straczkowe:[[250,120],[1e3,60]]};
const GEST=[[60,250],[120,200],[300,100],[350,50],[550,30],[1e9,20]];
const PAM=new Map,bezNaw=n=>nzp(n).replace(/\([^)]*\)?/g,' ').trim();
/* Wszystkie wzorce w jednym: przeglądarka układa go raz zamiast 130, a sam znajduje ten, który stoi najwcześniej, i przy remisie ten z wyższego wiersza. O: numer nawiasu każdego wiersza. */
const PORR=raz(()=>{let n=1;const O=[];return{R:new RegExp(POR.map(([re])=>{O.push(n);n+=1+(re.source.match(/\((?!\?)/g)||[]).length;return'('+re.source+')'}).join('|')),O}}),pasK=(x,kcal)=>kcal==null||kcal>=(x[3]||0)&&kcal<=(x[4]||1e9);
export function regula(n,kcal){ // {g: gramy, u: miary, t: wiersz tabeli, s: słowa przed rzeczownikiem}
  const key=n+'|'+kcal;if(PAM.has(key))return PAM.get(key);
  const s=bezNaw(n),kon=s.search(/ (z|ze|w|we|o|na|bez|a la|typu) /),H=kon>0?kon:s.length,[g,gi]=grpAt(n);let w=null,bi=1e9;
  const{R,O}=PORR(),m1=R.exec(s),x1=m1&&m1.index<H?POR[O.findIndex(i=>m1[i]!==undefined)]:null;if(x1&&pasK(x1,kcal)){bi=m1.index;w=x1}
  else if(x1)for(const x of POR){if(!pasK(x,kcal))continue;const m=x[0].exec(s);if(m&&m.index<H&&m.index<bi){bi=m.index;w=x;if(!bi)break}} // najwcześniejszy odpadł przez kalorie, więc liczy się następny
  const k=kcal??150,z=gi<H&&(ZWYKLE[g]||[]).find(x=>k<x[0]&&k>=(x[2]||0));
  const slow=i=>s.slice(0,i).split(' ').length-1; // ile słów stoi przed rzeczownikiem; bez wzorca (sama kaloryczność) dużo
  const o=w&&bi<=gi?{g:w[1],u:Object.entries(w[2]).map(([k,v])=>[M[k],v]),t:w,s:slow(bi)}:{g:(z||GEST.find(x=>k<x[0]))[1],u:[],s:z?slow(gi):9};
  if(PAM.size>4000)PAM.clear();PAM.set(key,o);return o}
/* Porcja na start. W bazie bywa pusta, równe 100 g „bo tak” albo całe opakowanie (dżem 280 g, parówki 250 g): wtedy zwykła porcja z tabeli.
   Opakowanie musi być dużo większe od zwykłej porcji, a nazwa pewna (rzeczownik na początku) albo rzecz tak kaloryczna, że całego opakowania nikt na raz nie zje. */
export const typG=f=>{if(f.cala||!(f.n||f.src==='online'))return f.g||100; // cala: waga całej sztuki podana przez piekarnię albo sieć
  const{g,s,t}=regula(f.name,f.kcal);
  // cała paczka na raz to nie porcja: od 600 g zawsze, a niżej, gdy ma dwa razy tyle, co zwykła porcja, i ponad 700 kcal (400, gdy nazwa zaczyna się od tego, co to jest); pizzę i gotowe danie je się w całości
  return!f.g||r(f.g)===100||f.g>=600||f.g>=2*g&&f.g*f.kcal>(t&&s<2?4e4:7e4)&&!/pizz|calzone|\bbowl\b| z (makaron|ryz)/.test(nzp(f.name))||g<=60&&f.g>3*g&&f.g>g+20&&(s<2||f.kcal>=300&&f.g*f.kcal>4e4)?g:f.g};
/* Kostka masła albo pół kilo cukru zapisane raz do ciasta to nie porcja na kanapkę ani do kawy: następne zdanie dostaje zwykłą, a nie tę z ostatniego razu.
   Tylko dla tego, czego zwykle jest najwyżej 15 g, i dopiero od czterech takich porcji, bo trochę więcej niż zwykle to już czyjś zwyczaj. */
const PO15=POR.filter(x=>x[1]<=15); // tylko te wiersze mogą zmniejszyć porcję, więc zwykle wystarcza o nie zapytać
export const naRaz=f=>{if(!(f.g>50))return f;const n=bezNaw(f.name);if(!PO15.some(x=>f.g>4*x[1]&&x[0].test(n)))return f;const{g,t}=regula(f.name,f.kcal);return t&&g<=15&&f.g>50&&f.g>4*g?{...f,g}:f};
export function miary(f){ // miara zapisana przy tym produkcie (UNITS) ma pierwszeństwo, ale szklanka oliwy albo miodu nikomu się nie przyda
  const w=regula(f.name,f.kcal),dom=unitsOf(f.name),D=Object.fromEntries(dom),malo=w.t&&w.g<=40,lz=M.lc,ly=M.l;
  const o=w.u.map(([l,g])=>[l,D[l]||(l===lz&&D[ly]?D[ly]/3:l===ly&&D[lz]?D[lz]*3:g)]); // łyżka to trzy łyżeczki, więc jedna znana wystarcza na obie
  for(const x of dom)if(!o.some(y=>y[0]===x[0])&&!(malo&&(x[0]===M.szk||x[1]>3*w.g)))o.push(x);
  return(o.some(x=>x[0]==='szt.')?o:o.sort((a,b)=>a[1]-b[1])).slice(0,4)} // sztuka przed małą i dużą sztuką, reszta od najmniejszej
