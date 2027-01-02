/* Zdanie o posiłku (dyktowane albo pisane) -> produkty z gramami. W całości lokalnie, bez DOM i bez sieci.
   zdanie(tekst, spis z kandydaci()) dzieli tekst na produkty programowaniem dynamicznym po słowach, bo dyktowanie iOS nie stawia przecinków:
   każdy ciąg słów dostaje najlepszego kandydata i punkty, liczba idzie do produktu przed nią albo po niej, a wygrywa podział z największą sumą.
   Słowo bez kandydata lepiej oddać jako {brak} niż zgadywać; sure:false znaczy „pokaż, ale daj poprawić”. */
import {nz,zPamiecia} from './util.js?v=1.66.0';
import {Nazwy,bezOgonkow} from './nazwy.js?v=1.66.0';
import {zPaczki} from './paczka.js?v=1.66.0';
import {ZNAK,dniOd} from './data.js?v=1.66.0';
import {WZ} from './wzor.js?v=1.66.0';

/* ---------- odmiana ----------
   Rdzeń słowa: jedna końcówka mniej i bez ruchomego e (bułek = bułka, ogórek = ogórka). Po obu stronach ten sam, więc nie musi być ładny. */
const KON=/(iego|iemu|iami|iach|owie|ego|emu|ymi|imi|ami|ach|iow|iom|iem|iej|ych|ich|ow|om|em|ej|ym|im|ia|ie|iu|io|ii|a|e|i|o|u|y)$/;
const SYN={piw:'piw',kaw:'kaw',zup:'zup',jaj:'jajk',jajeczk:'jajk',marchewk:'marchew',marchw:'marchew',cukr:'cukier',kopr:'koperk',koper:'koperk',jogurc:'jogurt',salac:'salat',omlec:'omlet',bulc:'bulk',
  ugotowan:'gotowan',skir:'skyr',scyr:'skyr',lazani:'lasagn',lasagna:'lasagn',mozarell:'mozzarell',hamburger:'burger',grahamek:'grahamk',cieciork:'ciecierzyc',kartofl:'ziemniak',kur:'kurczak',kielbask:'kielbas',klops:'klopsik',bajgiel:'bajgl',siemien:'siem',
  shak:'szejk',oct:'ocet',pudr:'puder',smooth:'koktajl',whey:'odzywk',whe:'odzywk',czips:'chips',keczup:'ketchup',batonik:'baton',pomidorowk:'pomidorow',col:'cola',kol:'cola',peps:'cola',
  schaboszczak:'schabow',jajow:'jajecznic',jajowk:'jajecznic',pyr:'ziemniak',fryt:'frytk',kebs:'kebab',ogorkowk:'ogorkow',jarzynowk:'jarzynow',szczawiowk:'szczawiow',spaget:'spaghett',spagett:'spaghett',lazan:'lasagn',kapuczin:'cappuccin',kapucin:'cappuccin',ekspress:'espress',avocad:'awokad',kakalk:'kaka',smalc:'smalec',paczus:'paczk',parow:'parowk',chlebus:'chleb',kawus:'kaw',cynamonk:'drozdzowk',kurczk:'kurczak',
  zur:'zurk',lod:'lod',zapieks:'zapiekank',koleslaw:'coleslaw',frytas:'frytk',kluch:'klusk',szagowk:'kopytk',kielbach:'kielbas',kielb:'kielbas',ogoras:'ogork',grul:'ziemniak',kurak:'kurczak',cyck:'piers',gzik:'twarozk',cheesburger:'cheeseburger',cieszburger:'cheeseburger',czisburger:'cheeseburger'};
export const stem=zPamiecia(w=>{if(/%$/.test(w))return w;let s=w,m=KON.exec(w);if(m&&w.length-m[0].length>=3)s=w.slice(0,-m[0].length);else if(m&&w.length-1>=3&&/[aeiouy]$/.test(w))s=w.slice(0,-1);
  if(s.length>=5||s==='udek')s=s.replace(/([^aeiouy])ek$/,'$1k');s=s.replace(/^wafel$/,'wafl').replace(/([^aeiouy])iec$/,'$1c');return SYN[s]||s},16000);
/* „kawka”, „kotlecik”, „ziemniaczki”, „soczek”: rdzenie słów, od których mogło powstać zdrobnienie, od najpewniejszego. Pyta o nie tylko ten, kto samego słowa nie znalazł na początku żadnej nazwy,
   więc „serek” i „paluszki” z listy zostają sobą. „Kremówka” i „wiśniówka” to nie „kremowy” i „wiśniowy”, dlatego -ówka się nie liczy; „pork” i „pink” to nie po polsku. */
const NIEZDR=/^(mis(ecz)?|kol(ecz)?|mac|mas(ecz)?|okrusz|cynamon|czarnusz|kasztan|kokos|bit|lod(ecz)?|kulecz)k$/; // miska to nie miso, a kółka to nie cola
export function zdrob(w){const s=stem(w),o=[];if(/[^aeiouy]k$|^makaronik(i|ow)$/.test(w)||NIEZDR.test(s))return o; // makaroniki to nie makaron, choć „makaronik z serem” już tak
  const d=x=>{x=SYN[x]||x;if(x.length>2&&x!==s&&!o.includes(x))o.push(x)};let m;
  if(m=/^(.+)[ue]([cs])zk$/.exec(s)){d(m[1]+'k');if(/[^aeiouy]k$/.test(m[1]+'k'))d(m[1])} // paróweczka, jabłuszko, piweczko
  if(m=/^(.+)czk$/.exec(s))d(m[1]+'k'),d(m[1]+'c'),d(m[1]+'cz'); // ziemniaczki, jajeczniczka, pomarańczka
  if(m=/^(.+)szk$/.exec(s))d(m[1]+'ch');else if(m=/^(.+)zk$/.exec(s))d(m[1]+'g'); // racuszki, pierożki
  if(m=/^(.+)[iy]k$/.exec(s)){const b=m[1];if(/sc$/.test(b))d(b.slice(0,-1)+'t');if(/c$/.test(b))d(b.slice(0,-1)+'t');if(/cz$/.test(b))d(b),d(b.slice(0,-1));if(/dz$/.test(b))d(b),d(b.slice(0,-1));d(b)} // tościk, kotlecik, barszczyk, smalczyk, śledzik, miodzik, sosik
  if((m=/^(.+)k$/.exec(s))&&!/ow$/.test(m[1])){d(m[1]);if(/[^aeiouy]el$/.test(m[1]))d(m[1].slice(0,-2)+'l')} // kawka, chlebek, masełko
  return o}

/* ---------- liczby i jednostki ---------- */
const LICZ={jeden:1,jedna:1,jedno:1,jednego:1,jednej:1,jednym:1,dwa:2,dwie:2,dwoch:2,dwoma:2,dwiema:2,trzy:3,trzech:3,trzema:3,cztery:4,czterech:4,piec:5,pieciu:5,szesc:6,szesciu:6,siedem:7,siedmiu:7,osiem:8,osmiu:8,dziewiec:9,dziesiec:10,dziesieciu:10,
  jedenascie:11,dwanascie:12,trzynascie:13,czternascie:14,pietnascie:15,szesnascie:16,siedemnascie:17,osiemnascie:18,dziewietnascie:19,dwadziescia:20,trzydziesci:30,czterdziesci:40,piecdziesiat:50,szescdziesiat:60,siedemdziesiat:70,osiemdziesiat:80,dziewiecdziesiat:90,
  dwunastu:12,pietnastu:15,dwudziestu:20,trzydziestu:30,czterdziestu:40,piecdziesieciu:50,szescdziesieciu:60,siedemdziesieciu:70,osiemdziesieciu:80,dziewiecdziesieciu:90,
  sto:100,stu:100,dwiescie:200,dwustu:200,trzysta:300,trzystu:300,czterysta:400,czterystu:400,pieciuset:500,piecset:500,szescset:600,siedemset:700,osiemset:800,dziewiecset:900,tysiac:1000,pol:.5,polowa:.5,polowe:.5,polowka:.5,polowke:.5,cwierc:.25,cwiartka:.25,cwiartke:.25,cwiartki:.25,poltora:1.5,poltorej:1.5,kilka:4,kilku:4,pare:3,paru:3,kilkanascie:15,oba:2,obie:2,obu:2,obydwa:2,obydwie:2,obydwu:2};
const PRZYBL=/^(kilk|par[eu]$)/; // „parę” to nie liczba, więc wynik zostaje z pytajnikiem
const MASA=[[/^(g|gr|gram(y|a|ow|ami)?)$/,1],[/^(ml|mililitr\w*)$/,1],[/^(dag|dkg|dek[ao]|dekagram\w*)$/,10],[/^setk[aei]$/,100],[/^(kg|kil[oa]|kilogram\w*)$/,1000],[/^(l|litr\w*)$/,1000]];
/* „piwo 0,5” i „cola 0,33” to litry, a „mleko 1,5” i „śmietana 18” to tłuszcz z etykiety */
const LITRY=/^(ale|piw|cola|wod|wodk|win|sok|napoj|sprit|fant|tonik|lemoniad|oranzad|kompot|cydr|radler|energetyk|szampan|prosecc)$/,TLUSZCZ={mlek:[.5,1.5,2,3.2,3.5,3.8],smietan:[12,18],smietank:[10,12,18,30,36]};
const JEDN=[['łyżeczka',/^lyzecz(k\w+|ek)$/],['łyżka',/^(lyz(k\w+|ek|ce)|lych[aeyi]|lycho?m?)$/],['szklanka',/^szklan(k\w+|ek|ce)$/],['kubek',/^kub(ek|k[iae]|kow|kiem|kami|eczek|eczk\w+)$/],['garść',/^gars(c|ci|cia|cie|ciami|tk\w+|teczk\w+)$/],
  ['kromka',/^(krom(k\w+|ek|eczk\w+)|skibk\w+|pajd\w*|pietk\w+)$/],['plaster',/^plast(er|ry|ra|row|rem|rami|erek|erk\w+)$/],['miska',/^mi(sk[aie]|sek|seczk\w+|ch[aeyi])$/],['talerz',/^talerz\w*$/],['porcja',/^porcj\w+$/],
  ['opak.',/^(opakowan\w+|paczk[aie]|paczuszk\w+|saszet\w+|kartonik\w*)$/],['woreczek',/^(worecz\w+|torebk\w+)$/],['puszka',/^pusz(k[aie]|ek)$/],['szt.',/^(szt(uk[aie]?|uk)?|pet(ko|ka|ek|o|a))$/],['kostka',/^kost(k[aie]|ek)$/],['główka',/^glow(k[aie]|ek)$/],['ząbek',/^zab(ek|k[iae]|kow)$/],
  ['butelka',/^butel(k[aie]|ek)$/],['kieliszek',/^(kielisz\w+|lampk[aie])$/],['filiżanka',/^filizan\w+$/],['kufel',/^kuf(el|l[ae])$/],['gałka',/^(gal(k[aie]|ek)|kul(k[aie]|ek))$/],['miarka',/^(miar(k[aie]|ek)|scoop\w*)$/],
  ['kawałek',/^(kawal(|y|ow|ek|k[iae]|kow|kiem|eczek|eczkiem)|dzwon(ek|k[oai]|kiem)|trojka(t|ty|tow|cik\w*)|slajs\w*)$/],['rządek',/^(rzad(ek|k[iu]|kow)?|rzed(y|ow))$/],['pasek',/^pas(ek|k[iu]|kow)$/],['kęs',/^(kes(y|ow|ek|k[ia])?|gryz(y|ow|a|ek|k[ia])?)$/],['chochla',/^choch(l[aeio]?|el|elk\w+)$/],['pudełko',/^(pudel(ko|ka|ek)|wiader(ko|ka))$/],['kapka',/^(kapk[aei]|kropelk\w+)$/],['kolba',/^kolb[aeyi]?$/],['słoik',/^sloi(k|ki|czek)$/],['tabliczka',/^tablicz(k[aie]|ek)$/],['szczypta',/^szczypt[aye]$/],['liść',/^lisc(ie|i)?$/],['trochę',/^(troch[ey]|troszk[ey]|troszeczk[ey]|odrobin\w+|ciut)$/]];
/* gramy jednostki, gdy produkt nie ma własnej: pierwszy pasujący wzorzec na nz(nazwa), '' = domyślnie, 0 = porcja produktu */
const WAGA={'łyżeczka':[[/oliw|olej/,4.5],['',5]],'łyżka':[[/platki|otreb|nasion|siemi|pestk|slonecz|sezam|kakao|odzywk|maka|bulka tarta|wiork|rodzyn|parmezan/,10],[/^(ryz|kasza|makaron)/,30],[/^(ziemniak|puree|kopytk)/,45],[/^(surowk|salatk|mizeri|groszek|kukuryd|fasol|ciecierz|soczewic|buraczk|kapusta|marchew|warzyw)/,30],['',15]],
  'szklanka':[[/platki|musli|granol/,90],[/borow|malin|truskaw|winogr|jagod/,150],['',250]],'kubek':[[/skyr|jogurt|serek|smietan|^zupka/,0],['',250]],'garść':[[/borow|malin|truskaw|winogr|jagod|czeresn|wisni/,60],[/szpinak|salat|rukol|roszpon/,25],['',30]],
  'kromka':[[/tost/,25],[/chrupk/,10],['',35]],'plaster':[[/^ser|gouda|edam|cheddar|mozzar/,20],[/^(arbuz|melon)/,250],[/^ogorek/,6],[/szynk|poledw|wedlin|kielb|salam|filet wedz|krakowsk|baleron/,15],[/boczek/,15],[/chleb/,35],[/karkow/,100],[/schab|piecz/,60],['',20]],
  'miska':[[/^kutia/,150],[/^zupka/,0],[/platki|musli|granol/,60],[/popcorn|chips|paluszk|krakers|chrupk|precelk/,40],[/salat[ay]|rukol/,80],['',300]],'talerz':[[/zupa|rosol|barszcz|zurek|krem|flaki/,350],['',0]],'porcja':[['',0]],'opak.':[[/feta|camemb|brie|plesn/,150],[/mozzar/,125],[/^twarog/,250],[/^serek wiej/,200],[/^(skyr|jogurt)/,150],[/^kabanos/,120],[/^parowk/,250],[/^tofu/,180],[/hummus/,200],[/^chips/,140],[/^paluszki sl/,200],[/^(orzech|migdal|pestk|rodzyn)/,150],[/^(szynka|ser zol)/,150],[/^zelk/,100],[/^orzesz|^pistac/,140],[/^(ciastk|herbatn|markiz|biszkopt)/,150],[/^(krakers|chrupk|precel|popcorn|wafle ryz|nachos)/,100],['',0]],'woreczek':[[/^(ryz|kasza)/,100],['',0]],
  'puszka':[[/cola|napoj/,330],[/piwo/,500],[/fasol|cieciez|ciecierz|kukur|grosz/,240],[/pomidor|mleko kokos/,400],['',0]],'kostka':[[/czekol/,6],[/^(ser )?feta/,200],[/^twarog/,250],[/^tofu/,180],[/maslo|margar/,200],[/cukier/,4],['',0]],'kolba':[['',90]],'słoik':[[/^(dzem|powid|konfit)/,280],[/^(maslo orz|krem|pesto|hummus)/,300],[/ogork|papryk|oliwk/,350],['',500]],'ząbek':[['',4]],'główka':[[/brokul/,300],[/kapust/,1000],[/czosn/,40],['',400]],
  'butelka':[[/wino|prosec/,750],['',500]],'kieliszek':[[/wodk|whisk|rum|gin/,50],['',150]],'filiżanka':[[/espresso/,40],['',150]],'kufel':[['',500]],'gałka':[[/odzywk/,30],[/mozzar/,125],['',50]],'miarka':[['',30]],
  'kawałek':[[/pizz/,100],[/sushi/,25],['',0]],'rządek':[[/czekol/,20],['',0]],'pasek':[[/czekol/,20],[/bocz|bekon/,10],[/kurcz|piers|indyk/,35],['',0]],'kęs':[['',20]],'chochla':[[/^sos/,60],['',150]],'pudełko':[[/^lody/,300],[/^(truskaw|malin|borow|jagod)/,250],['',0]],'kapka':[['',5]],'tabliczka':[['',100]],'szczypta':[['',.5]],'liść':[['',8]],jajko:[['',55]]};
/* sztuka tam, gdzie domowa porcja z tabel USDA myli (pomidor 17 g to koktajlowy) albo jej brakuje */
const SZT=[[/^tortilla pszen/,62],[/^pomidor(y|ki)? (kokt|cherry)/,15],[/^pomidory susz/,7],[/^pomidor/,150],[/^ogorek( obrany| ze sk|$)/,180],[/^parowk/,50],[/^nalesniki ze? /,100],[/^nalesnik/,75],[/^pierog/,28],[/^uszka/,8],[/^kluski slas/,28],[/^(kopytka|kluski)/,12],[/^(pyzy|knedl)/,65],[/^zraz/,110],[/^golabk/,150],[/^placki/,50],[/^racuch/,40],[/^krokiet/,100],
  [/^kabanos/,30],[/^paluszki ryb/,28],[/^(paluszki krab|surimi)/,17],[/^paluszki slone/,1.5],[/^chips/,2],[/^frytki/,6],[/^rodzynk/,.5],[/^(chrupki|precelki)/,3],[/^zelk/,3],[/^pianki/,6],[/^ptasie/,12],[/^biszkopty z gal/,12],[/^biszkopt/,5],[/^herbatnik/,7],[/^sucharek|^sucharki/,10],[/krewet/,10],[/^migdal/,1.2],[/^orzechy wlos/,5],[/^pistac/,.7],[/^orzech/,1.5],[/^orzesz/,.8],[/^winogr/,5],[/^borow/,1.5],[/^malin/,4],[/^jezyn/,5],[/^agrest/,4],[/^wisni/,6],[/^morela$/,40],[/^morele susz/,7],[/^(sliwki susz|suszone sliw)/,8],[/^kasztan/,10],[/^szparag/,18],[/^brukselk/,17],[/^rzodkiewk/,10],[/^arbuz/,2800],[/^melon/,800],[/^(mozzarella( swi| light|$)|ser camem|camem)/,125],[/^twarog/,250],[/^bagietka czos/,175],[/^bagietk/,250],[/^sledz (maryn|w oleju$)/,80],[/^(pulpet|klops)/,45],[/nugget/,18],[/^sushi/,25],[/^jajka sadz/,50],[/^skrzyd/,45],[/^kurczak pieczony \(cal/,600],[/^awokado/,140],[/^kielbasa slas/,120],[/^kielbasa (bial|gril|smaz|wieprz)/,100],[/^ananas$/,900],[/^kajzerk/,60],[/^grzanki$/,25],
  [/^bulk/,60],[/^paczek/,70],[/^piernik \(/,70],[/^piernik/,15],[/^paszteci/,50],[/^pizza/,480],[/^gyoza/,25],[/^sajgonk/,50],[/^ciastk/,12],[/^mandaryn/,70],[/^pomaran/,200],[/^(papryka|cukinia|baklazan) fasz/,300],[/^pieczarki fasz/,25],[/^pancakes|^syrnik|^oponk/,50],[/^beza$/,20],[/^(napoleonk|wuzetk|karpatk)/,120],[/^jagodziank/,110],[/^obwarzan|^tacos/,100],[/^brokul|^kalaf|^ziemniaki got/,0],[/^ziemniak/,100],[/^cukini/,250],[/^sliwk/,45],[/^chleb tost/,25],[/^chleb/,35],[/^croissant z szynk/,100],[/^croiss/,60],[/^maslo/,10]];
/* porcja bez podanej ilości, gdy w tabelach stoi 100 g „bo tak” albo pojedyncza sztuka */
const PORC=[[/^drozdzowk/,90],[/^kapusta zasm/,150],[/^(szczypior|koper|natka|kolendr|bazylia sw|mieta)/,8],[/^(omlet|jajecznica$)/,120],[/^frytki m|^frytki z p/,150],[/^(smietank|serek smiet|bita)/,30],[/^(pesto|margar|syrop|maslo n)/,15],[/^(chalw|chips|krakers|czekolad|orzesz|slonecz)/,30],[/^croissant z szynk/,100],[/^croiss/,60],[/^ciasto/,100],[/^(kakao r|kakao$|otreby)/,10],[/^paczek/,70],[/^brokul|^kalaf/,200],[/^odzyw/,30],[/^(pieczark|marchew)/,80]];

/* ---------- słowa, które nie są jedzeniem ---------- */
const WYP=/^(t(?:en|a|e|ej|ych|emu|ymi)|wszystk(?:ie|ich|im|iego|iemu)|ktor(?:ys|as|es)|nasz(?:a|e|ego|ej|ych|ymi)?|ostatni(?:a|e|ego|ej|ch)?|(?:pierwsz|czwart|piat)(?:y|a|e|ego|ej)|drug(?:i|a|ie|iego|iej)|trzeci(?:a|e|ego|ej)?|zamiast|ani|za|przepraszam|sorry|sory|sorki|pardon|wroc|poprawka|pomylka|tzn|lecz|jednak|jedynie|byc|kolejn\w+|nastepn\w+|spacer(u|em)?|silownia|trening|basen|rower|bieganie|joga|spotkanie|impreza|drzemka|kino|mecz|zakupy|weekend|poniedzial\w+|wtor(ek|ku)|srod[aey]|czwart(ek|ku)|piat(ek|ku)|sobot[aey]|niedziel[aeio]|z?jem|z?jesc|z?jedzon[aeyi]|mial[ea]m|mam|byl[aoy]?|jest|sa|bedzie|sie|dzis|dzisiaj|rano|wczoraj|wieczorem|poludnie|potem|najpierw|pozniej|wczesniej|nastepnie|jeszcze|tez|takze|rowniez|razem|okolo|ok|gdzies|minus|rowno|dokladnie|lacznie|jak(is|ies|as|iegos|iejs|ims|ichs)|tak(a|i|ie|iego|iej|im|ich)?|moze|chyba|no|wiec|sobie|dodaj|wpisz|zapisz|tego|tym|to|a|o|x|kolo|mniej|wiecej|prawie|ponad|niecal[aeyi]|tylko|juz|tyle|wszystko|koniec|cos|tam|prosto|ale|pale|sporo|duzo|malo|niewiele|kazd[aeyi]|niz|ponizej|powyzej|samo|ja|my|reszt(k?[aeiy]|ek)|wczorajsz\w+|dzisiejsz\w+|normaln\w+|dopiero|wcale|niestety|czyli|co|jak|nie|licze|nic|brak|bo|zostal[aoy]?|ochot[aey]|apetytu|czasu|zawsze|codziennie|ostatnio|od|dzien|dnia|miedzy|posilkami|wigili[aei]|sniadani(e|a|u|em)|sniadank(o|a|u)|obiad(u|em|ek|ku)?|obiedzie|kolacj[aeio]|kolacyjk[aei]|podwieczor(ek|ku|kiem)|lunch(u|em)?|deser(u|em|ek|ku)?|przekask[aeio]|drug(ie|i|iego|im)|pierwsz(y|ego|ym)|swiat|swieta(mi)?|swietach|sylwest(er|ra|rze)|firmow\w+|klasow\w+|treningu?|treningiem|miekko|razy?|po|przed|plus|oraz|do|swoj\w*|moj(a|e|ego|ej|emu|im|imi|ich)?|kisc(ie)?|zwykl[aeyi]\w*|coca|bardzo|raczej|wlasciwie|generalnie|ogolnie|doslownie|naprawde|serio|oczywiscie|pewnie|standardowo|klasycznie|tradycyjnie|wyjatkowo|przypadkiem|dodatkowo|znowu|znow|teraz|niedawno|pozno|poznym|wczesnie|tuz|zaraz|powiedzmy|jakos|nieduzo|poza|oprocz|jako|wiem|pamietam|znaczy|przez|podczas|sam[aei]?|mi|ma|ile|bede|chce|chcial(bym|abym)|planuje|prosze|poprosze|dopisz|dopisac|wpisac|dodac|zapisac|zanotuj|policz|temu|chwil[eaiy]|godzin\w*|minut\w*|urodzin(y|ach)?|imienin(y|ach)?|poludnia|polnoc[ay]?|wieczor(u|owi)?|dodatek|dodatkiem|okej|wydaje|zdaje|jesli|czym|powrotnej|pracy|godz|dziennie|biegania|nocy|noca|(po)?jutr(o|ze)|tydzien|tygodni\w*|(kupion|zrobion|przygotowan|zamowion|odgrzan|odgrzewan|przywiezion|zostawion)[aeyi]|grill|randk[ai]|wyjazd|wspolnie|domowka|parapetowka|osiemnastka|rocznica|chrzciny|komunia|wesele)$/;
/* słowa z opowiadania, a nie z nazwy produktu: po nich nawet jeden produkt to posiłek („potem banan”, „tylko kawa”), bo szukanie takiej nazwy nic nie znajdzie */
const OPOW=/^(t(?:en|a|e|ej|ych|emu|ymi)|wszystk(?:ie|ich|im|iego|iemu)|ktor(?:ys|as|es)|nasz(?:a|e|ego|ej|ych|ymi)?|ostatni(?:a|e|ego|ej|ch)?|(?:pierwsz|czwart|piat)(?:y|a|e|ego|ej)|drug(?:i|a|ie|iego|iej)|trzeci(?:a|e|ego|ej)?|dzis|dzisiaj|rano|wczoraj|wieczorem|poludnie|potem|najpierw|pozniej|wczesniej|nastepnie|jeszcze|tylko|sobie|tego|jak(is|ies|as)|tak(a|i|ie)|wczorajsz\w+|dzisiejsz\w+|normaln\w+|zwykl\w+|niecal\w|reszt\w+|sniadani\w+|obiad\w*|kolacj\w|podwieczor\w+|lunch\w*|deser\w*|przekask\w|treningu|treningiem)$/;
/* słowa, za którymi dalej jest mowa o tym samym: „ryż około 100 g”, „pierogów zjadłem osiem”, „kurczaka było jakieś 200 g” */
const KLEI=/^(t(?:en|a|e|ej|ych|emu|ymi)|wszystk(?:ie|ich|im|iego|iemu)|ktor(?:ys|as|es)|nasz(?:a|e|ego|ej|ych|ymi)?|ostatni(?:a|e|ego|ej|ch)?|(?:pierwsz|czwart|piat)(?:y|a|e|ego|ej)|drug(?:i|a|ie|iego|iej)|trzeci(?:a|e|ego|ej)?|nie|za|okolo|ok|kolo|gdzies|jak(is|ies|as|iegos|iejs|ims|ichs)|tak(a|i|ie|iego|iej|im|ich)?|mniej|wiecej|prawie|ponad|niecal[aeyi]|sporo|duzo|malo|niewiele|kazd[aeyi]|niz|ponizej|powyzej|samo|minus|rowno|dokladnie|lacznie|razem|moze|chyba|to|byl[aoy]?|mial[ea]m|mam|jest|sa|tylko|tyle|tam|no|z?jem|z?jedzon[aeyi]|sobie|ale|pale|raczej|pewnie|powiedzmy|jakos|wlasciwie|znaczy|sam[aei]?|nieduzo)$/;
/* „zjadłem”, „wypiłam”, „zamówiliśmy”, „wpadł batonik”: ktoś opowiada, więc to na pewno posiłek. Bez ogonków tylko z listy, bo „karmelem” i „masłem” kończą się tak samo. */
const JADL=/^((z|do|pod)?j[ae]d(l[ae]?m|l[aoiy]?|lismy|lysmy|am)|(wy|po|na|do)?pi(l[ae]m|l[ao]?|lismy|lysmy|je)|(mia|doda)l[ea]m|(zrob|kup|zamow|dorzuc)il([ae]m|ismy|ysmy)|wzi(al|el)[ae]m|(w|do|po)szedl|(we|do|po)szl[aoy]|wpadl[aoy]?|wlecial[aoy]?|wjechal[aoy]?|trafil[aoy]?|zdarzyl[aoy]?|udalo|pozarl[ea]m)$/,CZAS=/([aiyuąeę]|[dzkgt])ł([ea]m|yśmy)$|liśmy$/;
const CZYJE=WZ(/^(babci|babuni|mam(?:y|usi)|taty|tatusia|cioci|ciotki|wuj(?:k)?a|dziadka|tesciow(?:ej|ych)|tescia|siostry|brata|zony|meza|partnerki|partnera|kolezanki|kolegi|przyjaciolki|sasiadki|sasiada|pani|pana|rodzicow|dziadkow|kuzyn(?:a|ki)|szwagr(?:a|owej)|szwagierki|wnuk(?:a|ow)|wnuczki|narzeczon(?:ej|ego)|syna|corki|dzieci|szefa|szefowej)$/);
const OD_SWIETA=/^(swiateczn|wigilijn|noworoczn|sylwestrow|wielkanocn|tradycyjn|staropolsk)(y|a|e|i|ego|ej|ym|im|ych|ich|ymi|imi)$/;
const GDZIE=/^(kolegami|kolezankami|kumplem|kumplami|przyjacielem|przyjaciolka|partnerem|partnerka|ekipa|pracy|robocie|domu|biurze|szkole|szkoly|kinie|kina|restauracji|knajpie|barze|stolowce|pizzerii|kawiarni|hotelu|samochodzie|aucie|pociagu|drodze|trasie|biegu|miescie|szybko|wynos|uczelni|silowni|imprezie|stacji|poczatek|babci|mamy|taty|cioci|tesciow\w*|rodzicow|znajomych|dziadkow|picia|popicia|jedzenia|towarzystwa|smaku|znajomymi|rodzina|zona|mezem|dziecmi|corka|synem|mama|tata|bratem|siostra|babcia|dziewczyna|chlopakiem|kolega|kolezanka|przyjaciolmi|rana|poludniu|snem|spaniem|praca|bieganiu|basenie|nich|nim|niej|niego|nimi|talerzu|misce|kubku|srodku|wierzchu|gorze|spodzie|oko|sypko|zimno|cieplo|basenem|basenu|spotkani[aeu]\w*|spacer\w*|rower\w*|jodze|joga|jogi|zajeci\w+|zajec|mecz\w*|film\w*|serial\w*|plazy|gorach|morzem|morza|jeziorem|dzialce|dzialki|ognisku|weekend\w*|swietach|lotnisku|dworcu|samolocie|szpitalu|sklepie|galerii|urodzinach|imieninach|weselu|wesela|wycieczce|wycieczki|podrozy|wyjezdzie|szkoleniu|konferencji|delegacji|egzaminie|egzaminem|drzemce|drzemka|kanapie|lozku|lozka|balkonie|ogrodzie|tarasie|parku|lesie|klubie|przerwie|lekarza|fryzjera|bieganiem|bieganie|cwiczeniach|cwiczeniami|gimnastyce|sumie|razie|razu|noc[ay]?|wieczor|zab|zdrowi[ae]|cukierni|piekarni|kantynie|akademiku|autobusie|tramwaju|metrze|gosciach|kacu|glodzie|glodu|czczo|wakacjach|zakupach|wykladzie|wykladach|ciagu|trakcie|miedzyczasie|nagrode|stresu|nudow|szef(em|a)|klient(em|ami|ow)|rodzicami|dziec(kiem|iakami)|kosciele|mszy|polnocy|poludnia|koncu|zasadzie|szczescie|przystawke|zagryche|telewizor(em|ze)|komputer(em|ze)|seriami|teraz|pierwsze|okazji|targu|ranem|wieczora|kolezanki|kolegi|sasiadki|sasiada|dziewczyny|chlopaka|komunii|chrzcinach|osiemnastce|parapetowce|domowce|studniowce|rocznicy|grillu|dwoje|dwojke|troje|trojke|czworo|czworke)$/; // po „w”, „na”, „u”, „do”, „po”, „przed”
/* „kawa z Anią i Tomkiem”, „obiad u Kasi”, „mama zrobiła bigos”: ludzie, a nie jedzenie. Najczęstsze imiona w przypadkach, które tu padają, bez tych, które są też jedzeniem albo marką (Malina, Inka, Milka, Grześki, Lech).
   Imię liczy się tylko po „z”, „u”, „od” i „dla” albo przed „zrobiła”, „przyniósł”, bo samo „Kasia” to margaryna. */
const IMIE=/^(?:(?:an|kas|bas|gos|zos|as|tos|zuz|krys|marys|han|jul|jadz|lus|mar|natal|emil|amel|klaud|dar|wiktor|lid|cecyl|danus|stas|oliw|sylw)(?:ia|ii?)|(?:ol|al|ul|jol|el|hel|pol|monik|dominik|weronik|angelik|agnieszk|kask|bask|ask|olk|ank|gosk|zosk|jolk|elk|ewk|iwonk|julk|hank|lidk|king|olg|jadwig|ag|ig)[ai]|(?:ew|iwon|iz|nin|len|ann|joann|hann|anet|agat|beat|renat|dorot|mart|magd|danut|justyn|karolin|paulin|krystyn|katarzyn|martyn|malgorzat|barbar|grazyn|halin|helen|iren|ilon|edyt|laur|marlen|milen|teres|urszul|zuzann|zuz|bozen|elzbiet|gabriel|tamar|wand|ad|lucyn|marzen|sabin|kub)[ay]|maja|mai|(?:alicj|patrycj)[ai]|(?:tom|mar|bart|wojt|piotr|jac|jar|dar|ar|mir|rad|slaw|przem|fran|ant|ol|jur|jan|jas|krzys|lesz|mac|stasz|stas|tad|tym|wit|zbysz|zen|rom|wies|czar|patry|domini|henry|kazi|ludwi|francisz|rys)k(?:iem|a)|(?:adam|adrian|artur|damian|daniel|dawid|filip|hubert|igor|jakub|jan|kamil|karol|konrad|krzysztof|lukasz|marcin|mariusz|mateusz|michal|mikolaj|norbert|oskar|pawl|piotr|rafal|robert|roman|sebastian|stefan|szymon|tomasz|tadeusz|tymon|wiktor|witold|zbigniew|andrzej|maciej|blazej|kacpr|grzegorz|bartosz|bartlomiej|aleksandr|leon|jozef|stanislaw|ryszard|waldemar|wieslaw|jaroslaw|miroslaw|przemyslaw|radoslaw|slawomir|dariusz|arkadiusz|albert|maks|nikodem|fabian|grzesi|jasi|stasi)(?:em|a)|(?:jerz|ignac|cezar)(?:ym|ego)|antoni(?:m|ego))$/;
const KTO=/^(?:mama|mamusia|tata|tatus|babcia|babunia|dziadek|zona|maz|corka|syn|siostra|brat|tesciow[aei]|tesc|cioci?a|ciotka|wuj(?:ek)?|dziewczyna|chlopak|partner(?:ka)?|koleg(?:a|ow)|kolezank[ai]|koledzy|sasiad(?:ka)?|dzieci|dzieciaki|rodzice|dziadkowie|znajom[iaye]|przyjaciel|przyjaciolka|szef(?:owa)?|ktos|kumpel|kumple|kuzyn(?:ka)?|gospodyni|klien(?:t|tka|ci))$/;
const IMIE_M=/^(?:(?:tom|mar|bart|wojt|piotr|jac|jar|dar|ar|mir|rad|slaw|przem|fran|ant|ol|jur|jan|jas|krzys|lesz|mac|stasz|stas|tad|tym|wit|zbysz|zen|rom|wies|czar|grzes)[ie]?ek|patryk|dominik|henryk|adam|adrian|artur|damian|daniel|dawid|filip|hubert|igor|jakub|jan|kamil|karol|konrad|krzysztof|lukasz|marcin|mariusz|mateusz|michal|mikolaj|norbert|oskar|pawel|piotr|rafal|robert|roman|sebastian|stefan|szymon|tomasz|wiktor|andrzej|maciej|blazej|kacper|grzegorz|bartosz|jerzy|antoni)$/;
const ROBI=/^(?:(?:z|na|przy|u)?(?:robi|gotowa|smazy|sypa|rzadzi|szykowa)l|(?:u|na|przy)?piek?l|(?:przy|wy)ni[oe]sl|(?:do|przy|po)?wi[oe]zl|przywi[oe]zl|(?:za|pod)?kupil|zamawial|zamowil|(?:po|za)?czestowal|(?:po)?stawil|(?:po|na|u)?dal|podrzucil|przyslal|zostawil|zaprosil|namowil|polecil|ugotowal|usmazyl|przyrzadzil|przygotowal|przyniosl|upiekl)(?:[aioy])?$/,MNIE=/^(?:mi|mnie|nam|nas|mu|jej|im|sobie)$/,WPADL=/^(?:przyszedl|przyszl[aioy]|przyjechal[aioy]?|wpadl[aioy]?|zadzwonil[aioy]?|odwiedzil[aioy]?|byl[aioy]?)$/,
  PRZEZ=/^(?:mame|mamusie|tate|babcie|dziadka|ciocie|wujka|zone|meza|corke|syna|siostre|brata|tesciowa|dziewczyne|chlopaka|partnerke|partnera|kolezanke|kolege|sasiadke|sasiada|mnie|niego|nia|nas|szefa|dzieci|znajomych)$/,SWIETUJE=/^(?:urodzin|imienin|osiemnast|slub|wesel|imprez|domowk|parapet|grill|rocznic|komuni|chrzcin)/;
/* „dwa jajka, nie, trzy”, „kawa, znaczy herbata”, „nie piłem kawy, tylko herbatę”, „frytki zamiast ziemniaków”: po tych słowach widać, że ktoś się poprawia albo mówi, czego nie było (popraw niżej) */
const WROC=/^(przepraszam|sorry|sory|sorki|pardon|wroc|poprawka|pomylka|znaczy|tzn|czyli)$/,CZYLI=/^(znaczy|tzn|czyli)$/,ALE=/^(tylko|ale|lecz|a|jednak|jedynie)$/,TEZ=/^(tez|takze|rowniez|jeszcze|potem|pozniej|dodatkowo|do)$/,
  NIEJ=/^(?:(?:z|na)?j[ae]d(?:l[ae]?m|l[aiy]?|lismy|lysmy|am|amy)|z?j(?:em|emy|esc)|(?:wy)?pi(?:l[ea]m|l[aioy]?|lismy|lysmy|je|jemy)|byl[aoy]?|ma(?:m|my)?|mial[ea]m|biore|bral[ea]m|wzi[ae]l[ea]m|(?:do)?da(?:l[ea]m|je|wal[ea]m)|chcial[ea]m|chce|lubie|zamawial[ea]m|zamowil[ea]m|kupil[ea]m|robil[ea]m|zrobil[ea]m|uzywam|uzywal[ea]m)$/,
  CALE=/^(cal|wszystk|koniec|konc|nic|wiel|duzo|zbyt|tyle|wiecej|oprocz|procz|poza|prawie|za$|do$|az$|taki?e?[jm]?$)/, // „nie zjadłem całej pizzy”, „nie za dużo”: było, tylko mniej
  UJETE=/^(mlek|cuk|soli$|mas(la|el)|smietan|sos|sera$|cebul|ogork|pomidor|salaty|majonez|ketchup|keczup|musztard|oliw|czosn|gluten|laktoz|tluszcz|olej|szynki|boczku|miodu|cytryn|panierk|skor|lodu|surowk|orzech|rodzyn|grzyb|pieczar|kukurydz|ananas|chleba|buleczk|bulki|mies|jajek|makaronu|przypraw|papryki|dzemu|syrop|alkohol)/; // co zostawia się po „bez”: „bez mleka i cukru”, ale „bez cukru i pączka” to kawa i pączek
const SKAD=/^(obiadu|sniadania|kolacji|wczoraj|przedwczoraj|lodowki|zamrazarki)$/; // „makaron z obiadu 200 g”, „zupa z lodówki”
const NIEODM=WZ(/^(awokado|tofu|mango|kiwi|salami|pesto|curry|chili|musli|muesli|kakao|brie|zucchini|puree|pure|piure|purre|kimchi|guacamole|tzatziki|tzatzyki|aioli|tahini|mascarpone|carpaccio|gnocchi|spaghetti|kuskus|bulgur|teriyaki|jalapeno|halloumi|haloumi)$/); // „z kurczakiem i awokado”: narzędnika nie widać po końcówce
/* „ziemniaki z wody”, „kurczak z piekarnika 200 g”, „ryż 100 g po ugotowaniu”: jak zrobione, czyli to samo co „gotowane” i „pieczony” */
const GOTOW=[[/^(z|ze) (wody|garnka)$|^na (parze|wodzie)$|^po (u|prze)?gotowaniu$/,'gotowan'],[/^(z|ze) (piekarnika|pieca|grilla|rusztu|airfryera)$|^po (upieczeniu|obrobce)$/,'pieczon'],[/^(z|ze) (patelni|frytkownicy)$|^po usmazeniu$/,'smazon'],[/^przed (u?gotowaniem|smazeniem|usmazeniem|pieczeniem|upieczeniem|obrobka)$|^na (sucho|surowo)$/,'surow']];
const GODZ=/^(pierwsz|drugi|trzeci|czwart|piat|szost|siodm|osm|dziewiat|dziesiat|jedenast|dwunast|trzynast|czternast|pietnast|szesnast|siedemnast|osiemnast|dziewietnast|dwudziest)ej$/;
const POSILEK=/^(sniad|obiad|kolac|lunch|deser|przekas|drugi|trening|poczat|koniec)/;
const OPC=/^(filet|domow|swiez|cal[aeyi]|czyst|(nie)?dobr|(prze)?pyszn|(nie)?smaczn|swietn|okropn|paskudn|spalon|przypalon|przesolon|rozgotowan|odgrzewan|wlasn|puszk|sloik|karton|gazowan|niegazow|mineraln)/; // bywa w nazwie, ale gdy jej nie ma, nic nie zmienia
const PRZYIM=/^(ze?|na|we?|bez|dla)$/;
const PRZYM=/(ow|sk|ck|n|zk|t|an|on)(y|a|e|i|ego|ej|ym|im|ych|ich)$|%$/;
const DUZY=/^(duz|wielk|wieksz|spor|ogromn|czubat|kopiast)[aeyi]/,MALY=/^(mal|malutk|mniejsz|niewielk)(a|e|y|i|ego|ej|ych|ym)$/,SREDNI=/^sredni/;
const zgoda=(p,r)=>(/a$/.test(p)?/a$/:/e$/.test(p)?/[oeiy]$|^(jabl|jaj|udk|skrzyd|ciast|zeber|warzyw|ziarn|serduszk)\w*a$/:/[bcdfghjklmnprstwz]$/).test(r); // przymiotnik pasuje rodzajem do rzeczownika: „duża cola”, „duże frytki”, „duży banan”

/* Dania mówione kilkoma słowami, z których każde ma swój produkt. „Spaghetti z pesto” to makaron, „barszcz biały” żurek, a „sałatka z fetą” grecka. */
const PO_Z=/^ze?$/,
  /* Miejsce po „z”, „w”, „na”: [słowo, sieć z dużej bazy albo '', drugie słowo]. „Bułka w maku” i „chleb z mąki” to nie McDonald. */
  LOKAL=[[/^(mcdonald|makdonald|macdonald)\w*$/,"McDonald's"],[/^ma[ck][au]$/,"McDonald's"],[/^mc$/,"McDonald's",/^donald/],[/^kfc\w{0,2}$/,'KFC'],[/^orlen(u|ie)?$/,'Stop Cafe Orlen'],[/^ma(x|ks)(a|ie|u)$/,'MAX Premium Burgers'],[/^zabkas$/,'Żabka Cafe'],[/^taco$/,'Taco Bell',/^bell/],
    [/^burger\w*$/,'',/^king/],[/^pizz[ay]$/,'',/^hut/],[/^da$/,'',/^grass?o/],[/^(uber|bolt|wolt)a?$/,'',/^(eats?|food)\w*$/],[/^pyszne$/,'',/^pl$/],
    [WZ(/^(lidl[au]|biedron(ki|ce)|dino|kauflan\w+|auchana?|carrefour\w*|netto|aldi\w*|subway\w{0,2}|starbucks\w*|domino\w*|telepizz\w+|ubera?|bolta|wolta|glovo|pyszne|bk|bp|shell\w{0,2}|pizzerii|piekarni|sklepu)$/),'']];
const SIEC=/^((mc|mak|mac)donald\w*|kfc|orlen|zabkas|lidl|biedronka|starbucks|subway)$/;
/* „mak royal”, „mc chicken”, „dwa big maki”, „wieśmak”: nazwy z McDonalda tak, jak pisze je dyktowanie i jak się je odmienia */
const mcN=t=>nz(t).replace(/\bbig ma[ck](i|a|ow|iem|em|u)?\b/g,'big mac').replace(/\bwies ?ma[ck](i|a|ow|iem|em|u)?\b/g,'wiesmac').replace(/\b(?:mc|ma[ck]i?|mek) ?(?=r[oa][jy]al|chi[ck]+en|czik[ae]n|w?rap|doub?l|dabl|fl[ua]r+[iy]|m[ua]f+in|nug+et)/g,'mc')
  .replace(/\bmcr[oa][jy]al/g,'mcroyal').replace(/\bmc(?:chi[ck]+en|czik[ae]n)/g,'mcchicken').replace(/\bmcrap/g,'mcwrap').replace(/\bmc(?:dabl|doub?l)/g,'mcdoubl').replace(/\bmcfl[ua]r+[iy]/g,'mcflurry').replace(/\bmcm[ua]f+in(k\w*)?/g,'mcmuffin').replace(/\bmcnug+et/g,'mcnugget');
const KREM=[[/^pomidor/,'pomidorowa'],[/^brokul/,'brokulowa'],[/^kalafior/,'kalafiorowa'],[/^(grzyb|pieczar)/,'grzybowa'],[/^(ziemniak|kartofl)/,'ziemniaczana'],[/^cebul/,'cebulowa'],[/^soczewic/,'soczewicowa']],
  KREM_Z=[[/^cukini[ao]/,'cukinii'],[/^porow[aey]/,'pora'],[/^marchewkow/,'marchewki'],[/^burac(z|zk)[ao]/,'burakow'],[/^szpinakow/,'szpinaku'],[/^szparagow/,'szparagow'],[/^kukurydzian/,'kukurydzy'],[/^selerow/,'selera'],[/^paprykow/,'papryki'],[/^batatow/,'batatow'],[/^groszkow/,'groszku']]; // „zupa porowa”, „krem marchewkowy” to „krem z pora” i „krem z marchewki”
const SOKI=[[/^pomarancz/,'pomaranczowy'],[/^jabl/,'jablkowy'],[/^grejpfrut/,'grejpfrutowy'],[/^pomidor/,'pomidorowy'],[/^ananas/,'ananasowy'],[/^winogron/,'winogronowy'],[/^zurawin/,'zurawinowy'],[/^march/,'marchwiowy']],NASOK=/^(marchew|marchwi|burak|malin|porzeczk|wisni|aroni|brzoskwin|grusz|seler|mango|truskaw|banan|jagod|borowk|kapust|ogork)/;
const PIWA=/^(tyski(e|ego|ch)|zubr(a|y|ow)?|lech(a|y|ow)?|harnas(ia|ie|iow)?|perl(a|y|e)|warki?|warke|tatr(a|y|e)|okocim(ia|y|ie)?|kasztelan(a|y)?|heineken(a|y)?|carlsberg(a|i)?|coron(a|y|e)|lomz(a|y|e)|specjal(a|e|y)?|wojak(a|i)?|guinness(a|y)?|zywiec|zywca|zywce|browar(a|y|ek|ki|ka|ow)?|pilsner(a|y)?|budweiser(a|y)?)$/;
const TRUNEK=/^(piw(o|a|ko|ka|em|kiem)|win(o|a|em|ko|ka|kiem)|prosecc\w*|szampan\w*|radler\w*|cydr\w*|drin(k\w*|ecz\w*)|gin(u|em)?|aperol\w*|mojito|whisky|rum(u|em)?|likier\w*|sangri\w*)$/,ZERO=/^0([.,]0+)?\s*%?$/;
/* „piwo zero”, „prosecco 0,0%”, „szampan dla dzieci”, „bezalkoholowe wino”: napój bez alkoholu, a nie zero litrów tego z alkoholem. Są takie na liście: piwo, wino i szampan (to samo co prosecco). „Drink bezalkoholowy” zostaje nieznany, bo z wódką nikt go nie pił. */
function bezAlk(R){for(let i=0;i<R.length;i++){const q=k=>R[k]?.r||'',r=q(i),zero=k=>/^(zero|free)$/.test(q(k))||ZERO.test(q(k)),na=(k,w,b)=>{R[k]={...R[k],o:w,r:w,b:b||R[k].b}};if(!TRUNEK.test(r)&&!PIWA.test(r))continue;
  if(/^drink/.test(r)&&/^ze?$/.test(q(i+1))&&/^(col|peps)/.test(q(i+2))&&/^(zero|light)$/.test(q(i+3))){na(i,'wodka');na(i+1,'i');continue} // „drink z colą zero”: wódka i cola zero, a nie sama cola
  let a=i,k=i+1,n=0;while(/^(jasn|ciemn|pszeni|czerwon|bial|rozow|musuj|spritz)/.test(q(k)))k++;const mus=/^musuj/.test(q(i+1)+q(k-1));
  if(q(k)==='zero'&&LICZ[q(k+1)]>=1){let v=LICZ[q(k+1)],e=k+2;if(v>19&&v%10===0&&LICZ[q(e)]<10)v+=LICZ[q(e++)];na(k,'0,'+v,R[e-1].b);R.splice(k+1,e-k-1);continue} // „piwo zero pięć” to pół litra, a nie piwo zero
  const m=k+(/^[1-9]|^0[.,]\d*[1-9]/.test(q(k))?/^(ml|l|litr\w*)$/.test(q(k+1))?2:1:0); // „piwo 0,5 bezalkoholowe”
  if(/^bezalk/.test(q(m))||zero(m)&&!/^cuk/.test(q(m+1))&&/^(piw|win|prosecc|szamp|radler|cydr)|^(?!gin|whisk|rum|likier|drin|mojit|aper|sangr)/.test(r))n=1;else if(q(m)==='bez'&&/^(alkohol|procent)/.test(q(m+1))||/^szamp/.test(r)&&q(m)==='dla'&&/^dziec/.test(q(m+1)))n=2;
  if(n)while(/^(zero|procent\w*|alkohol\w*)$/.test(q(m+n))||ZERO.test(q(m+n)))n++;else if(/^bezalk/.test(q(i-1)))a=i-1;else continue;
  const x={...R[i],a:R[a].a},b=n?R[m+n-1].b:R[i].b,w=/^(szamp|prosecc)/.test(r)||mus?'szampan':/^radler/.test(r)&&(a||m+n<R.length)?'piwo':/^(piw|win|radler)/.test(r)||PIWA.test(r)?r:'',bz='bezalkoholow'+(w==='szampan'?'y':'e'),N=w?[{...x,o:w,r:w},{...x,o:bz,r:bz,b}]:[{...x,o:r+'bezalk',r:r+'bezalk',b}],il=n?R.slice(k,m):[];
  R.splice(a,(n?m+n:i+1)-a,...N,...il);i=a+N.length-1}
  R.forEach((x,k)=>x.k=k)}
/* to, co się kładzie na ciasto albo wsypuje do środka, jest już w jego kaloriach */
const CIASTA=/^(kuti|makow|makiem|makielk|keks|sernik|ciast|piernik|babk|strucl|mazur|tort|szarlot|jablecz|drozdz|pacz)/,NA_CIASTO=/^(luk(r|ier)|polew|kruszonk|posypk|glazur|bakal)/;
/* z czego coś jest zrobione: „puree z ziemniaków”, „dżem z truskawek” i „drożdżówka z budyniem” to jedna rzecz, a nie dwie */
const OWOC=/^(trusk|malin|wisn|wisien|sliw|jabl|morel|brzoskw|porzecz|agrest|jagod|borow|pomarancz|czeresn|zurawin|aroni|owoc|rabarb|dyni|grusz|jezyn|ananas|mango)/,PRZED_OWOC=/^(czarn|czerwon|lesn|suszon|swiez|domow|dzik)/,
  NADZIENIE=/^(budyn|dzem|marmolad|powidl|konfitur|krem|czekolad|nutell|roz[aey]?$|adwokat|toffi|karmel|pistacj|nadzieni|bit[aey]?$)/;
const ZUPY=[[/^pomidor/,'pomidorowa'],[/^brokul/,'brokulowa'],[/^kalafior/,'kalafiorowa'],[/^(grzyb|pieczar)/,'grzybowa'],[/^(ziemniak|kartofl)/,'ziemniaczana'],[/^ogork/,'ogorkowa'],[/^cebul/,'cebulowa'],[/^(warzyw|jarzyn)/,'jarzynowa'],[/^szczaw/,'szczawiowa'],[/^ryb/,'rybna'],[/^owoc/,'owocowa'],[/^kop(er|r)/,'koperkowa'],[/^gulasz/,'gulaszowa'],[/^soczewic/,'soczewicowa']],
  ZUPY1=[[/^groch/,'grochowka'],[/^fasol/,'fasolowka'],[/^kapust/,'kapusniak'],[/^burak/,'barszcz']];
const ALKO=[[/^(shot|szot)(y|a|ow|em|ami)?$/,'wodka'],[/^(burbon|bourbon|jack|jacka)$/,'whisky'],[/^brand(y|ow)$/,'koniak'],[/^(jager|jagermeister|jegermajster|jagermajster)a?$/,'likier ziolowy'],[/^malib(u|em)$/,'likier kokosowy'],[/^bail+e?ys(a|em)?$/,'likier kawowy ze smietanka'],[/^somersby$/,'cydr'],[/^radler(a|y|ow)?$/,'piwo smakowe'],[/^(soplic|finlandi|zubrowk|zoladkow|smirnoff|absolwent)(a|e|y|i|ej|ka)?$/,'wodka']];
const SOSY=[[/^pieczar/,'pieczarkowy'],[/^(grzyb|kurk|kurek|borowik|podgrzyb)/,'grzybowy'],[/^(pieczen|mies)/,'pieczeniowy'],[/^kop(er|r)/,'koperkowy'],[/^pomidor/,'pomidorowy'],[/^smietan/,'smietanowy'],[/^czosn/,'czosnkowy'],[/^chrzan/,'chrzanowy']]; // „sos z pieczarek”
const DO_MIES=/^(kaczk|ges|indyk|pasztet|schab|mies|pieczen|karkow|szynk|poledwic|rolad|sarn|dzik|dziczyz|kotlet|stek|kurcz|camem|brie|oscyp|ser$|sera$|serem|sery$|serow|filet|piers|ud[koa])/,BIALA_RYBA=/^(dorsz|mintaj|morszczuk|mirun|fladr|halibut|ryb)/;
const SPOD=/^(cienk|cieniut|grub|puszyst|kruch|chrupi|czekoladow|biszkoptow|maslan|kakaow)/,NACZYM=/^(pizz|calzon|kebab|sernik|szarlotk|jablecznik|ciast|tart[aeyi]|tort|makow)/; // „na kruchym spodzie”: opis ciasta, a nie druga rzecz
const DO_ZEST=/^(powieksz|standard|klasyczn|regularn|lunchow|obiadow|sniadaniow|promocyjn|dnia$|mc$)/;
/* „kanapka jogurt banan”: tego nikt nie kładzie na chleb, więc to osobna rzecz powiedziana bez przecinka, a kanapka zostaje całą kanapką */
const R0=t=>t?.t==='w'?t.r:'';
const NIE_NA_CHLEB=/^(jogurt|skyr|kefir|maslank|platk|musli|granol|owsian|jaglank|omlet|jajeczn|zup|rosol|zurek|zurk|barszcz|krupnik|baton|ciast(o|a|k)|sernik|szarlot|drozdzow|paczek|paczk|pacze|frytk|jablk|banan|pomarancz|grusz|mandaryn|klementyn|winogron|arbuz|melon|kiwi|sliwk|brzoskw|nektaryn|ananas|truskaw|malin|borow|kaw|herbat|mlek|kakao|sok|wod|col[aei]|pepsi|piw|win[oa]$|kompot|lemoniad|lod(y|ow)$|budyn|kisiel|galaret|nalesnik|pierog|schabow|kanapk|burger|hamburger|cheeseburger|pizz|zapiekank|tost|makaron|spaghet|ryz|kasz|ziemniak|szejk|shake|koktajl|smoothie|wafel|wafl|chips|paluszk|precel|precl|rogal|croissant|bulk|bulecz|hot|salat(k|ecz)|surow|golabk|tortil|wrap|kebab|krem|gulasz|bigos|lasagn|risott|sushi|leczo|kopytk|klus|pyz|knedl|plack|kotlet|mielon|stek|zeber|karkow|golonk|kaczk|orzech|migdal|muffin|gofr|piernik|lemoniad|latte|espres|cappu)/;
/* To samo z resztą nagłówków: „surówka ryż kurczak” i „koktajl kanapka” to osobne rzeczy, a „sałatka pomidor ogórek feta” to jej składniki */
const NIE_W_SALATCE=/^(schabow|mielon|kotlet|stek|ziemniak|fryt|zup|rosol|zurek|zurk|barszcz|chleb|bulk|bulecz|tost|kasz|gulasz|bigos|golabk|pierog|nalesnik|plack|kanapk|burger|hamburger|pizz|kebab|jogurt|skyr|kefir|mlek|kaw|herbat|sok|kompot|wod|col[aei]|piw|win[oa]$|banan|ciast|sernik|baton|lody|jajeczn|omlet|owsian|platk|dorsz|ryb|udk|zeber|karkow|golonk|kaczk|deser|klusk|kopytk|spaghet|sushi|koktajl|szejk|shake|smoothie|graham|croiss|bajg|bagel|chalk|rogal|kajzer|bagiet|gofr|maslank|kakao|latte|cappu|espres|lemoniad|pepsi|fant|sprite|czekolad|piernik|ciastk|paczek|paczk|drozdz|szarlot|budyn|kisiel|galaret|chips|popcorn|wafel|wafl|muffin|lasagn|risott|kaszank|watrob|parow|hummus|masl[aoe]$|maselk)/,
  NIE_W_SUROWCE=/^(serek|serk|pure|ryz|makaron|kurcz|indyk|losos|tunczyk|jajk|mies|kielbas|parow|boczek|szynk|ser$|twarog|piers|filet|tortill)/,
  W_SZEJKU=/^(banan|trusk|malin|jagod|borow|mang|ananas|kiwi|jabl|grusz|pomarancz|brzoskw|szpinak|jarmuz|mlek|jogurt|skyr|kefir|maslank|odzyw|bialk|izolat|wpc|platk|owsi|masl|mas(la|el)|kakao|miod|orzech|migdal|nasion|siem|chia|lod|wod|twarog|awokado|daktyl|kreatyn|wisni|porzecz|jezyn|sliw|arbuz|melon|imbir|cynamon|kaw|espresso)/;
const Z_ZUPY=/^(makaron|ryz|szynk|kurczak|indyk|kielbas|mies)/;
/* ZUPNA mówi się bez słowa „zupa”, chyba że przed nią stoi coś, co naprawdę bywa pomidorowe. */
const MIANOW=/([aey]|[^t]i)$/, // „pieczone”, „żółty”, ale nie „owsianego” z „mleka owsianego”
  ZUPNA=WZ(/^(pomidorow|ogorkow|jarzynow|szczawiow|grzybow|pieczarkow|cebulow|koperkow|kalafiorow|brokulow|dyniow|grochow|fasolow|porow|selerow)a$/),BYWA=/^(zup|krem|kubek|salat|past[aey]|passat|pulp|metk|pesto|bruschet|papryk[aei]|przekask|tart|quiche|pizz|sals|focacc|fokacc|lemoniad|baz)/;
const wNazwie=(x,t,J)=>(J.post.get(t.s)||[]).some(y=>y.r===t.r&&J.post.get(x.s)?.some(z=>z.c===y.c)); // „kawa latte”, „ser fontina”, „tofu wędzone”: oba słowa stoją w nazwie jednego produktu
function dania(T,J){
  for(let i=0;i<T.length-1;i++){const r=R0(T[i]);if(/^bul(k|ecz)/.test(r)){const k=T[i+1].para?2:1;if(/^grahamk/.test(R0(T[i+k])))T.splice(i,k+1,{...T[i+k],a:T[i].a,nar:T[i].nar})} // „kanapki z bułki grahamki”: jedna bułka
    else if(/^warzywn/.test(r)&&/^zup/.test(R0(T[i-1]))&&T[i+1].t==='w')T.splice(i+1,0,{...T[i],t:'|',r:',',s:'',a:T[i].b})} // „zupa warzywna (marchew, por)”
  if(J)for(let i=0;i<T.length;i++)if(T[i].t==='w'&&/^(mielony|schabowy)$/.test(T[i].r)&&!T[i].cale)for(const k of[i+1,i-1]){const n=T[k];if(n?.t==='w'&&n.nar!==1&&J.rzecz.has(n.s)&&!zgoda(T[i].r,n.r)){T.splice(Math.max(i,k),0,{...n,t:'|',r:',',s:'',b:n.a});break}} // „papryka mielony”: papryka i kotlet, a nie papryka mielona
  if(J)for(let i=1;i<T.length;i++){const t=T[i];if(t.t!=='w'||T[i-1].t!=='w'||t.cale||t.bez||t.nar===1||T[i-1].opc)continue;const rz=t=>t?.t==='w'&&(J.rzecz.has(t.s)||SAMO.test(t.r)||!PRZYM.test(t.r)&&!!trafienia({...t,traf:undefined},J));
    let g=i-1;while(g>0&&T[g-1].t==='w'&&!rz(T[g]))g--;if(!rz(T[g]))continue;let h=g;while(h>1&&/^[wA]$/.test(T[h-1].t)&&!rz(T[h-1]))h--;if(T[h-1]?.t==='p')while(h>0&&!/^[|i]$/.test(T[h-1].t)&&!(rz(T[h])&&T[h-1].t!=='p'))h--; // g: rzecz tuż przed, h: danie, do którego należy („udko” w „udko z kurczaka”)
    if(ZUPNA.test(t.r)?!BYWA.test(T[g].r)&&!BYWA.test(R0(T[h])):PRZYM.test(t.r)&&MIANOW.test(t.r)&&!rz(t)&&T[i+1]?.t==='w'&&rz(T[i+1])&&T[i+1].nar!==1&&zgoda(t.r,T[i+1].r)&&!zgoda(t.r,T[g].r)&&!zgoda(t.r,R0(T[h]))&&!/^(kanap|salat|surow|kokta|szej|shak|smooth)/.test(R0(T[h]))&&(!wNazwie(T[g],t,J)||wNazwie(T[i+1],t,J)))T.splice(i++,0,{...t,t:'|',r:',',s:'',b:t.a})}
  for(let i=T.length-2;i>0;i--)if(T[i].opc&&!T[i].bez&&T[i-1].t==='w'&&/^(domow|swiez|pyszn|dobr|wlasn|cal)/.test(T[i].r)&&T[i+1].t==='p'&&/^ze?$/.test(T[i+1].r)&&!(T[i].r[0]==='w'&&T[i-1].s==='sos'))T.splice(i,1); // „ciasto domowe z jabłkami”, „pierogi domowe z mięsem”
  const mk=(i,r,ile=1)=>{const t=T[i],o=T[i+ile-1];T.splice(i,ile,{...t,t:'w',r,s:stem(r),b:o.b})},R=i=>T[i]?.t==='w'?T[i].r:'',z=i=>T[i]?.t==='p'&&PO_Z.test(T[i].r),t0=i=>T[i].nar,wczes=(i,re,cz)=>{while(--i>=0&&(T[i].t!=='|'||cz&&T[i].r===','))if(re.test(R(i)))return true;return false},osobna=t=>t?.t==='w'&&(t.nar!==1||J?.glowy.has(t.r))&&!t.bez&&(!!J?.rzecz.has(t.s)||/^(schabow|mielon|rusk|graham|kajzer)/.test(t.r)),sama=(i,zg)=>{const p=T[i-1];return p?.t!=='w'||p.opc||p.nar===1||osobna(p)||!zg.test(p.r)||osobna(T[i-2])}; // osobna(t): inna rzecz powiedziana bez przecinka; sama(i,zg): słowo przed i jej nie opisuje („czekoladowe ciasto”, ale „zupa pomidorowa ciasto”)
  for(let i=0;i<T.length-1;i++){const p=T[i],n=T[i+1];if(p.t==='w'||!/^(ze?|we?|na|od|do|u)$/.test(p.r||'')||n.t!=='w'||/ą/.test(n.o||'')||n.cale)continue; // „stripsy z kfc”, „w macu cheeseburger”
    const m=LOKAL.find(x=>x[0].test(n.r)&&(!x[2]||x[2].test(R(i+2))));if(!m||/^ma[ck][au]$/.test(n.r)&&(/u$/.test(n.r)?!/^(we?|na)$/.test(p.r)||T[i-1]?.t==='w':p.r[0]==='w'))continue;
    if(m[1])T.siec=m[1];const k=m[2]?3:2;if(/^zestaw/.test(R(i-1)))T[i-1].b=T[i+k-1].b;T.splice(i,k);if(T[i]?.t==='w'&&T[i].r==='s')T.splice(i,1);i--}
  // „kfc: longer i frytki”, „mcdonald's big mac”, „mak: dwa cheeseburgery”: sama nazwa miejsca obok jedzenia
  for(let i=0;i<T.length;i++){const r=R(i),x=T[i];if(!r||x.cale||!T.some(t=>t.t==='w'&&t!==x))continue;const q=T.slice(i+1).find(t=>t.t==='w'),k=/^ma?c$/.test(r)&&/^donald/.test(R(i+1))||r==='taco'&&/^bell/.test(R(i+1))?2:1;
    if(!(k>1||SIEC.test(r)||/^ma[ck]$/.test(r)&&!T.slice(0,i).some(t=>t.t==='w')&&q&&(q.mc||/^(cheeseb|czi[sz]b|hamburg|nug)/.test(q.r))))continue;
    const m=LOKAL.find(l=>l[1]&&l[0].test(/^ma[ck]$/.test(r)?'maka':k>1&&r!=='taco'?'mcdonald':r));if(m)T.siec=m[1];T.splice(i,k);if(T[i]?.t==='w'&&T[i].r==='s')T.splice(i,1);if(T[i]?.t==='|'&&(!i||T[i-1].t==='|'))T.splice(i,1);i--}
  for(let i=0;i<T.length-1;i++)if(T[i].t==='A'&&/^(kostka|tabliczka|rządek|pasek)$/.test(T[i].u||'')&&/^(milk[aię]|wed(el|la|lem)|wawel\w{0,2}|goplan\w|lindt\w{0,2}|ritter\w*|toblerone|studentsk\w+|alpen)$/.test(R(i+1)))T.splice(i+1,0,{...T[i+1],b:T[i+1].a,r:'czekolady',s:stem('czekolady')}); // „pięć kostek milki”
  // „zestaw big mac z colą”, „mcroyal w zestawie”: do burgera z sieci dochodzą frytki (T.zest: jak duże). „Zestaw surówek” to surówka, a „zestaw nuggetsów” nuggetsy; tylko z sushi jest osobnym daniem
  for(let i=0;i<T.length;i++){if(!/^zestaw(u|em|ie|y|ow|ik)?$/.test(R(i))||T[i].cale||/^(sushi|maki|nigiri)$/.test(R(i+1))||/^sushi/.test(R(i-1))||T[i+1]?.t==='A'&&!/^nug/.test(R(i+2)))continue;if(!T.some(t=>t.t==='w'&&t!==T[i]&&!DO_ZEST.test(t.r))){T[i]={...T[i],s:'#zestaw'};continue} // samo „zestaw z maka”: nie wiadomo jaki, więc pytanie o kalorie
    let a=i,b=i+1,w=T[i].wlk||1;if(DO_ZEST.test(R(a-1))){if(/^powiek/.test(R(a-1)))w=1.3;a--}while(DO_ZEST.test(R(b))){if(/^powiek/.test(R(b)))w=1.3;b++}if(T[a-1]?.t==='p'&&T[a-1].r==='w')a--;
    if(/^surow/.test(R(b)))T[b]={...T[b],r:'surowka',s:stem('surowka'),nar:T[i].nar};else T.zest=w;const nug=/^nug/.test(R(b))&&T[b+1]?.t!=='A',A=T[a-1]?.t==='A'&&!T[a-1].m&&T[a-1].n<5?T[a-1]:null;T.splice(a,b-a);if(nug&&A)T[a-1]={...A,n:6*A.n,u:'szt.',ap:1};else if(nug&&T[a-1]?.t!=='A')T.splice(a,0,{...T[a],b:T[a].a,t:'A',n:6,m:0,u:'szt.',ap:1,wlk:0,kaz:0});i=a-1} // nuggetsów w zestawie jest zwykle sześć
  for(let i=0;i<T.length;i++){const r=R(i);
    if(!r)continue;const n=R(i+1),w=z(i+1)?R(i+2):'',wW=T[i+1]?.t==='p'&&T[i+1].r==='w'?R(i+2):'';
    if(/^(kebab|doner|gyros)/.test(r)){let k=i+1;while(T[k]&&T[k].t!=='|'&&T[k].t!=='A'&&k<i+8&&!/^sos/.test(R(k)))k++;
      if(/^sos/.test(R(k))&&T[k-1]?.t!=='A'){const PS=/^(czosnk|ostr|lagodn|mieszan|pikantn|jogurt|majonez|koktajl|bial|czerwon|sredni|tysiac|wysp|barbec|bbq)/;let a=k,b=k+1;while(a>i+1&&(PS.test(R(a-1))||T[a-1].t==='i'&&PS.test(R(a-2))))a--;while(PS.test(R(b))||T[b]?.t==='i'&&PS.test(R(b+1)))b++;if(z(a-1)||T[a-1]?.t==='p'&&T[a-1].r==='w'||T[a-1]?.t==='i')a--;if(a>i)T.splice(a,b-a)}} // sos jest już w kebabie
    if(/^kurcz/.test(r)&&!T[i].cale&&!/^(skrzyd|udk|piers|filet)/.test(w||n)){const cal=/^cal(y|ego)$/.test(R(i-1))||T[i-1]?.t==='f'&&/^ca[łl](y|ego)$/i.test(T[i-1].o||'');if(cal)T[i-1]={...T[i-1],t:'A',n:1,m:0,u:'szt.',ap:1,wlk:0,kaz:0};const p=/^pieczon/.test(R(i-1))||T[i-1]?.t==='p'&&T[i-1].r==='z'?i-2:i-1,A=T[p]?.t==='A'&&!T[p].m&&(!T[p].u||T[p].u==='szt.')&&(T[p].n<1||cal); // „cały kurczak”, „pół kurczaka”, „ćwiartka pieczonego kurczaka”: z całego kurczaka, a nie z piersi
      if(A){if(p<i-1){T.splice(i-1,1);i--}if(/^pieczon/.test(R(i+1)))T.splice(i+1,1);if(!/^rozn/.test(w))T.splice(i+1,0,{...T[i],t:'p',r:'z'},{...T[i],r:'rozna',s:stem('rozna'),nar:0});i+=2;continue}}
    if(/^(penne|tagliatelle|fusilli|farfalle|rigatoni|fettuc+ine|linguine)$/.test(r))mk(i,'makaron');
    else if(/^dewolaj|^devolaj|^devolay/.test(r))mk(i,'volaille');
    else if(/^platk/.test(r)&&/^kokos/.test(n)&&!T[i].cale)mk(i,'wiorki'); // „płatki kokosowe” to wiórki, a nie owsiane
    else if(r==='maki'&&!/^mąk/.test(T[i].o||'')&&!T[i].mak){const A=T[i-1]?.t==='A'&&T[i-1];if(A&&(A.m||/^(łyż|szkl|garś|szczypt|kost)/.test(A.u||''))||/^(pszen|zytn|kukuryd|ziemniacz|ryzow|orkisz|tort|pelnoz)/.test(n))T[i].o='mąki';else if(!/^sushi/.test(R(i-1))&&!/^sushi/.test(n)){T[i].mak=1;T.splice(i,0,{...T[i],r:'sushi',s:stem('sushi')});i++}} // „8 maki” to sushi, a „łyżka maki” mąka
    else if(/^sos/.test(r)&&(/^chil+i$/.test(n)||/^(slodk|ostr|pikant|lagodn|sweet|tajsk|thai)/.test(n)&&/^chil+i$/.test(R(i+2)))){if(/^(ostr|pikant)/.test(R(i-1))){T.splice(--i,1);T[i].ost=1}const o=T[i].ost||/^(ostr|pikant)/.test(n+R(i+2)),k=/^chil/.test(R(i+1))?2:3,d=/^(slodk|ostr|pikant|lagodn|sweet|tajsk)/.test(R(i+k))?1:0;if(o||/^(ostr|pikant)/.test(R(i+k)))mk(i+1,'sriracha',k-1+d);else{mk(i+1,'slodki',k-1+d);T.splice(i+2,0,{...T[i+1],r:'chili',s:stem('chili')})}}
    else if(/^(sweet|slodk(i|ie|im|iego))$/.test(r)&&/^chil+i$/.test(n)&&!/^sos/.test(R(i-1))){const y=T[i+1];T[i]={...T[i],r:'slodki',s:stem('slodki')};T[i+1]={...y,r:'chili',s:stem('chili')};T.splice(i,0,{...T[i],r:'sos',s:'sos'});i+=2} // „nuggetsy ze słodkim chili”
    else if(/^sos(u|em|ie)?$/.test(r)&&T[i+1]?.t!=='w'&&T[i-1]?.t==='w'&&(i<2||T[i-2].t!=='w')&&/(y|i|ym|im|ego)$/.test(R(i-1))&&PRZ.test(R(i-1))&&!/^(schabow|mielon|rusk)/.test(R(i-1))&&!T[i].cale){[T[i-1],T[i]]=[{...T[i],a:T[i-1].a,b:T[i-1].b,nar:t0(i)},{...T[i-1],a:T[i].a,b:T[i].b,nar:t0(i)}];i-=2;continue} // „z białym sosem”
    else if(/^sok(u|iem|i)?$/.test(r)&&z(i-1)&&T[i].nar&&wczes(i,/^(herbat|kasz|budyn|kisiel|nalesnik|plac|racuch|gofr|lod|wod|piw|ryz|galaret|pancak|jogurt|deser|sernik)/)&&!wczes(i,/^wodk/)&&!T[i].cale&&(!n||/^(malin|wisn|owoc|truskaw|zurawin|czarn|aroni|bez|jezyn|jagod|porzeczk|klon)/.test(n))){const y=T[i];T.splice(i,/^czarn/.test(n)?3:n?2:1,{...y,r:'syrop',s:stem('syrop'),nar:1},{...y,r:'owocowy',s:stem('owocowy')});i++} // „herbata z sokiem malinowym”: to syrop, a nie szklanka soku
    else if(/^(spag|makaron)/.test(r)&&/^mies/.test(w)&&!T[i].cale){let k=i+3;if(/^(mielon|wolow|wieprz)/.test(R(k)))k++;mk(i,'spaghetti',k-i);T.splice(i+1,0,{...T[i],r:'bolognese',s:stem('bolognese')});if((z(i+2)||T[i+2]?.t==='i')&&/^sos/.test(R(i+3))&&/^(pomid|bolo)/.test(R(i+4)))T.splice(i+2,3)} // „makaron z mięsem i sosem pomidorowym”
    else if(/^(schabow|schabosz)/.test(r)&&T[i+1]?.r==='bez'&&/^panier/.test(R(i+2))){mk(i,'schab',3);T.splice(i+1,0,{...T[i],r:'smazony',s:stem('smazony')});if(/^kotlet/.test(R(i-1)))T.splice(--i,1)}
    else if(/^wrap/.test(r)&&w&&!T[i].cale&&!/^(kurcz|indyk|gyros|kebab|warzyw)/.test(w)&&!wczes(i,/^(kurcz)/)&&!T.slice(i+3,i+7).some(t=>/^kurcz/.test(t.r||'')))mk(i,'tortilla') // „wrap z hummusem”: tortilla i to, co w środku
    else if(/^kasz/.test(r)&&/^mann/.test(n)&&!T[i].cale&&!/^(such|ugot|na)/.test(R(i+2)||T[i+2]?.r||'')&&(T[i-1]?.t!=='A'||/^(misk|talerz|porcj)/.test(T[i-1].u||''))&&!T[i+2]?.m){const y=T[i+1];T.splice(i+2,0,{...y,t:'p',r:'na'},{...y,r:'mleku',s:stem('mleku'),nar:0});i+=3} // „kasza manna z cukrem”: ugotowana na mleku
    else if(ALKO.some(x=>x[0].test(r))&&!T[i].cale){const x=ALKO.find(x=>x[0].test(r))[1];if(r[0]==='s'&&(z(i+1)||/^(wod|whisk|tequil|rum|gin)/.test(n))){T.splice(i,z(i+1)?2:1);i--;continue}const y=T[i];T.splice(i,/^daniel/.test(n)||/^(wodk|likier)/.test(n)&&/^(wodk|likier)/.test(x)?2:1,...x.split(' ').map((q,k)=>({...y,t:/^ze?$/.test(q)?'p':'w',r:q,s:stem(q),opc:false,nar:k?0:y.nar})));i+=x.split(' ').length-1} // „shot”, „burbon”, „soplica”
    else if(/^margar(it|itt|et)[aeyi]?$/.test(r)&&!T[i].cale){const y=T[i];mk(i,'margherita');if(!/^pizz/.test(R(i-1))){T.splice(i,0,{...y,r:'pizza',s:stem('pizza')});i++}}
    else if(/^gin/.test(r)&&/^(tonic|and|n)$/.test(n))mk(i+1,'tonikiem',n==='tonic'?1:2);
    else if(/^wodk/.test(r)&&T[i-1]?.t==='A'&&T[i-1].n===.25&&!T[i-1].m&&!T[i-1].u)T[i-1]={...T[i-1],n:250,m:1}; // „ćwiartka wódki”
    else if(/^wsciekl/.test(r)&&/^ps(y|ow|a)$/.test(n)){mk(i,'wsciekly');mk(i+1,'pies')}
    else if(/^bochen(ek|ka|ki|kow)$/.test(r)||/^cal(y|ego)$/.test(r)&&/^chleb/.test(n)&&T[i+2]?.t!=='A'){const p=T[i-1],q=p?.t==='A'&&!p.m&&!p.u?p.n:1,y=T[i];if(!/^chleb/.test(n))T.splice(i+1,0,{...y,r:'chleb',s:'chleb'});T[i]={t:'A',n:500*q,m:1,u:'',ap:0,wlk:0,a:q===1&&p?.t!=='A'?y.a:p.a,b:y.b};if(p?.t==='A'&&!p.m&&!p.u)T.splice(--i,1)} // „pół bochenka chleba”
    else if(/^kanap(k[aie]|eczk[aie])$/.test(r)&&(!T[i+1]||/^[|iA]$/.test(T[i+1].t)||NIE_NA_CHLEB.test(n)&&T[i+1].nar!==1)&&T[i-1]?.t!=='A'&&!/^lod(y|ow)$/.test(R(i-1))&&sama(i,/[ae]$/)&&!T[i].cale&&!(T[i+1]?.r===':'))T.splice(i+1,0,{...T[i],t:'p',r:'z'},{...T[i],r:'szynka',s:stem('szynka'),nar:0,np:1},{...T[i],t:'i',r:'i'},{...T[i],r:'serem',s:stem('serem'),nar:1,np:1}),i+=4; // sama „kanapka”: najczęściej z szynką i serem, a obok pytanie
    else if(/^hotdog/.test(r)){const y=T[i];T.splice(i,1,{...y,r:'hot',s:stem('hot')},{...y,r:'dog',s:stem('dog')})}
    else if(/^sub(a|y|em|ow)?$/.test(r))mk(i,/^kurcz/.test(w)?'kanapka':'bagietka');
    else if(/^whop+er/.test(r)){mk(i,'burger');T.splice(i+1,0,{...T[i],r:'wolowy',s:stem('wolowy')})}
    else if(/^kurcz/.test(r)&&/^ciesc/.test(wW)&&!T[i].cale){mk(i+2,'panierce');T.splice(i+3,0,{...T[i+2],r:'smazony',s:stem('smazony')})} // „kurczak w cieście z ryżem”
    else if(/^sznyc(el|l)/.test(r)&&!T[i].cale&&!/^ciel/.test(n)){const k=/^(wieden|wieprz|schab)/.test(n)?2:1;if(/^(kurcz|indyk|drob)/.test(w)||/^drob/.test(n)){mk(i,'kurczak',w?3:2);T.splice(i+1,0,{...T[i],t:'p',r:'w'},{...T[i],r:'panierce',s:stem('panierce'),nar:0},{...T[i],r:'smazony',s:stem('smazony')})}else{mk(i,'kotlet',k);T.splice(i+1,0,{...T[i],r:'schabowy',s:stem('schabowy'),np:1},{...T[i],r:'panierowany',s:stem('panierowany')})}} // sznycel na talerzu jest panierowany, a na liście był tylko surowy
    else if(/^m[ua]f+in/.test(r)&&!T[i].cale&&!/^angiel/.test(n)&&(!w||/^(czekolad|jagod|borow|malin|banan|jabl|orzech|karmel|wisn|owoc|nutell)/.test(w))){const np=/^(jagod|borow)/.test(w||n)?0:1;mk(i,'muffinka',w?3:/ow(y|a|e|i|ym|ej|ych)$/.test(n)?2:1);T.splice(i+1,0,{...T[i],t:'p',r:'z'},{...T[i],r:'borowkami',s:stem('borowkami'),nar:1,np})} // słodka, do kawy; angielska to pieczywo
    else if(/^pierog|^pierozk/.test(r)&&/^(gyoz|chinsk|azjat|japon|korean|wietnam|wonton|jiaoz|dim$)/.test(n)&&!T[i].cale){mk(i,'gyoza',n==='dim'?3:2)}
    else if(/^(chleb|bul(k|ecz)|bagiet|makaron|nalesnik|placu|tortil|pierog|klus|ciast|pizz|gofr|racuch|rogal|tost)/.test(r)&&z(i+1)&&/^mak(i|a)$/.test(w)&&(/^mąk/.test(T[i+2].o||'')||/^(pszen|zytn|orkisz|razow|pelnoz|gryczan|kukuryd|ryzow|graham)/.test(R(i+3)))){const m=R(i+3),d=/^chleb/.test(r)?/^zytn/.test(m)?'zytni':/^(razow|pelnoz|graham)/.test(m)?'pelnoziarnisty':'':'';T.splice(i+1,/^(pszen|zytn|orkisz|razow|pelnoz|gryczan|kukuryd|ryzow|graham)/.test(m)?3:2);if(d)T.splice(i+1,0,{...T[i],r:d,s:stem(d)})} // „chleb z mąki żytniej”: mąka jest już w chlebie
    else if(/^drink(a|i|iem|ow|ami)?$/.test(r)&&w&&!T[i].cale)T.splice(i,2) // „drink z wódką i colą”
    else if(/^zup(a|e|y|ka|ke)$/.test(r)&&/^mleczn/.test(n)&&!T[i].cale){const w=z(i+2)?R(i+3):'',co=[[/^(plat|owsian)/,['owsianka']],[/^ryz/,['ryz']],[/^jagl/,['kasza','jaglana']],[/^(kasz|mann|gryz)/,['kasza','manna']]].find(x=>x[0].test(/^kasz/.test(w)&&R(i+4)||w)); // „zupa mleczna z płatkami” to owsianka na mleku
      if(co){let k=i+4;if(/^(owsian|jecz|orkisz|zytn|mann|jagl|bial)/.test(R(k)))k++;const y=T[i],o=T[k-1];T.splice(i,k-i,...co[1].map(r=>({...y,t:'w',r,s:stem(r),b:o.b})),{...o,t:'p',r:'na'},{...o,t:'w',r:'mleku',s:stem('mleku'),nar:0})}
      else if(/^(klus|zacier|lan|nitk|gwiazd|makaron)/.test(w)){mk(i+3,'makaronem',/^lan/.test(R(i+4))?2:1);T[i+3].nar=1}}
    else if(/^(koktajl|smoothie|shake|szejk)/.test(r)&&/^(trusk|malin|jagod|borow|owoc|wisn|mang)/.test(n)&&!T[i].cale){const nie=!/^trusk/.test(n);mk(i,'koktajl');mk(i+1,'truskawkowy');if(T[i+2]?.r==='na'&&/^(masl|kef|jogur|mlek|wod)/.test(R(i+3)))T.splice(i+2,2);if(nie)T[i+1].np=1} // „koktajl truskawkowy na maślance”
    else if(/^(groch|fasol)ow(a|e|ej)$/.test(r)&&!T[i].cale&&!/^(z|w)$/.test(T[i-1]?.r||'')&&!/^(mak|makar|past|kasz|chleb)/.test(R(i-1))){mk(i,r[0]==='g'?'grochowka':'fasolowka');if(/^zup/.test(R(i-1)))T.splice(--i,1);i--;continue} // „grochowa z kiełbasą”, „zupa fasolowa”
    else if(/^(fasolowk|grochowk|kapusniak)/.test(r)&&/^(kielb|bocz|wedz|mies|zeb)/.test(w)&&T[i+3]?.t!=='A')T.splice(i+1,2); // kiełbasa jest już w grochówce
    else if(/^mielon/.test(r)&&/^wieprzowin/.test(n)||/^wieprzowin/.test(r)&&/^mielon/.test(n)){const y=T[i],b=T[i+1].b;T.splice(i,2,...['mieso','mielone','wieprzowe'].map(r=>({...y,t:'w',r,s:stem(r),b})));i+=2} // „mielona wieprzowina” to mięso mielone, a nie mielony i pieczeń
    else if(/^mleczn/.test(r)&&/^kanapk/.test(n)||/^kanapk/.test(r)&&/^mleczn/.test(n))mk(i,'#mleczna',2);
    else if(/^cebul/.test(r)&&!T[i].cale&&(z(i-1)||T[i-1]?.t==='i')&&T[i-1]&&!/^(smaz|swiez|sur|czerw|mary|podsm|zes|karmel|praz)/.test(n+R(i-2))&&!n&&T[i].nar&&wczes(i,/^(pierog|watrob|kaszank|kopytk|klus|plac(ki|kami)$|pyz|ziemniak|pyr)/)&&!wczes(i,/^(salat|sledz|ryb|chleb|kanap|bul)/))T.splice(i+1,0,{...T[i],r:'smazona',s:stem('smazona')}); // do pierogów jest smażona
    else if(/^mies(o|a|em|ko)$/.test(r)&&/^sos/.test(wW)&&T[i+3]?.t!=='w')mk(i,'gulasz',3); // „mięso w sosie”
    else if(/^pulpet/.test(r)&&/^sos/.test(wW)&&/^kop(er|r)/.test(R(i+3)))mk(i,'klopsiki');
    else if(/^klops/.test(r)&&/^sos/.test(wW)&&/^pomid/.test(R(i+3)))mk(i,'pulpety');
    else if(/^salat/.test(r)&&/^tuncz/.test(w)&&T[i+3]?.r==='w'&&/^(sos|olej|oliw)/.test(R(i+4)))T.splice(i+3,/^wlasn/.test(R(i+5))?3:2); // tuńczyk z puszki w sałatce to dalej sałatka z tuńczykiem
    else if(/^nalesnik/.test(r)&&(/^twar/.test(w)||/^bial/.test(w)&&/^ser/.test(R(i+3))))mk(i+2,'serem',w[0]==='b'?2:1);
    else if(/^(golab|pulpet|klops)/.test(r)&&!T[i].cale){let k=i+1;while(T[k]?.t==='A'||/^(mies|golab)/.test(R(k)))k++;if(z(k)&&/^sos/.test(R(k+1))&&/^pomidor/.test(R(k+2)))T.splice(k,3)} // „gołąbki dwa z sosem pomidorowym”: sos jest w nazwie
    else if(/^sos(u|em|ie|ik|iku|ikiem|iki|ami)?$/.test(r)&&!T[i].cale){const ryba=wczes(i,/^(tuncz|makrel|sardyn|szprot|sledz|mintaj|dorsz)/);
      if(w&&SOSY.some(x=>x[0].test(w)))mk(i+1,SOSY.find(x=>x[0].test(w))[1],2);
      else if(/^(mysliw|wlasn|ciemn|brazow|miesn)/.test(n)){if(!ryba){mk(i+1,'pieczeniowy');T[i+1].opc=false}}
      else if(/^(borowik|kurkow|lesn|podgrzyb)/.test(n))mk(i+1,'grzybowy');
      else if(/^(smietank|bial|jasn|pieprz)/.test(n))mk(i+1,'smietanowy');
      else if((T[i+1]?.t!=='w'||osobna(T[i+1]))&&T[i-1]?.t!=='A'&&(!w||T[i+2].nar)&&!/^(pieczen|kurcz|golab|pulpet|klops|makaron|spag)/.test(R(i-2))&&!wczes(i,/^fasol/)&&wczes(i,/^(ziemniak|klus|kopytk|kasz|pyz|schab|pieczen|karkow|kotlet|mielon|mies|zraz|rolad|bitk|udk|indyk|pure|piur|kaczk|golonk|poledwic|knedl|zeber|wolow|wieprz)/,1)&&!wczes(i,/^(frytk|kebab|gyros|pizz|tortill|wrap|burger|nugget|strips|salat|makaron|spag|pierog)/,1))T.splice(i+1,0,{...T[i],r:'pieczeniowy',s:stem('pieczeniowy'),np:1})} // „ziemniaki z sosem”: ten z pieczeni, a nie czosnkowy
    else if(/^file[tc]/.test(r)&&!T[i].cale&&(/^kurcz/.test(w)||/^(kurcz|drobiow)/.test(n))&&T[i-1]?.u!=='plaster'&&!/^wedz/.test(T[i-1]?.r||'')&&(z(i-1)&&T[i].nar||!wczes(i,/^(chleb|bul[ek]|kanap|tost|grzank|pieczyw|masl)/))&&!T.slice(i+2,i+5).some(t=>/^(wedl|wedz|plast)/.test(t.r||''))){if(z(i-1)&&T[i].nar)mk(i,'kurczak',w?3:2);else{mk(i,'piers');if(/^drobiow/.test(n))mk(i+1,'kurczaka')}T[i].opc=false} // „filet z kurczaka z ryżem” to pierś na obiad, a nie plasterek wędliny
    else if(/^jaj/.test(r)&&/^(zerowk|jedynk|wolnowybieg|sciolk|kurze$)/.test(n))T.splice(i+1,1);
    else if(/^jaj/.test(r)&&T[i+1]?.r==='na'&&T[i+2]?.r==='miekko')T[i].b=T[i+2].b,T.splice(i+1,2); // „jajka na miękko, 3 sztuki”: ilość ma się czego trzymać
    else if(/^smazon/.test(r)&&!/y$/.test(r)&&/^jaj(k|ek|a)/.test(n)){const j=T[i+1];T.splice(i,2,{...j,a:T[i].a},{...T[i],r:'sadzone',s:stem('sadzone')})}
    else if(/^jaj(k|ek|a)/.test(r)&&/^smazon/.test(n)&&!/y$/.test(n)){if(r==='jajkiem')mk(i,'jajko');mk(i+1,'sadzone')} // „ryż z jajkiem (smażony)” to smażony ryż
    else if(r==='kremem'&&z(i-1)&&!z(i+1)&&T[i+1]?.t!=='w'&&/^(tort|biszkopt|babecz|rolad|muf)/.test(R(i-2))){T.splice(i-1,2);i-=2} // „tort z kremem” ma go już w środku
    else if(r==='kremem'&&z(i-1)&&!z(i+1)&&T[i+1]?.t!=='w'&&/^(bulk|bulecz|nalesnik|rogal|gofr|pancak|placusz|racuch|chleb|tost|kanapk|croiss|krois)/.test(R(i-2)))T.splice(i+1,0,{...T[i],r:'orzechowym',s:stem('orzechowym'),np:1}); // „naleśniki z kremem”: krem do smarowania z prośbą o sprawdzenie, a nie zupa z dyni
    else if(PIWA.test(r)&&!/^wod/.test(R(i-1))){const bez=/^(free|zero|bezalk)/.test(n);if(/^piw/.test(R(i-1)))T.splice(i--,1);else mk(i,'piwo');if(bez)mk(i+1,'bezalkoholowe')} // „pizza i dwa żubry”, „piwo lech”
    else if(/^(energetyk|izotonik)/.test(r)){const y=T[i];T.splice(i,1,{...y,r:'napoj',s:stem('napoj')},{...y,r:r[0]==='e'?'energetyczny':'izotoniczny',s:stem(r[0]==='e'?'energetyczny':'izotoniczny')})}
    else if(/^(sok|nektar|mus)(u|iem|em|i)?$/.test(r)&&z(i+1)){let k=i+2;while(/^(swiez|wycis|czarn|czerwon|domow|kiszon)/.test(R(k)))k++;const o=SOKI.find(x=>x[0].test(R(k)));
      if(o||NASOK.test(R(k))){let e=k+1;while(T[e]?.t==='i'&&/^(jablka|jablek|marchwi|marchewki|buraka|burakow|selera|imbiru|malin|pomaranczy|cytryny|truskawek|porzeczek|gruszki|ananasa)$/.test(R(e+1)))e+=2;
        if(o){if(r[0]==='n')mk(i,'sok');mk(i+1,o[1],e-i-1)}else mk(i,'#sok',e-i)}} // „sok z pomarańczy” to sok, a nie sok i pomarańcza; „sok z buraka” szuka się w dużej bazie całą nazwą
    else if(/^makaron/.test(r)&&/^spag/.test(n))mk(i,r,2);
    else if(/^(makaron|spag|penne)/.test(r)&&/^aglio/.test(n))T.splice(i,1); // „makaron aglio e olio”
    else if(/^(makaron|spag|penne|gnoc)/.test(r)&&/^(all|arab|arrab|napol|neapol|pomodor|marinar)/.test(n)&&!T[i].cale){let k=i+1;while(/^(all|arab|arrab|napol|neapol|pomodor|marinar)/.test(R(k)))k++;const y=T[i],o=T[k-1];T.splice(i+1,k-i-1,{...o,t:'p',r:'z'},{...o,t:'w',r:'sosem',s:stem('sosem'),nar:1},{...o,t:'w',r:'pomidorowym',s:stem('pomidorowym'),nar:0});if(!/^gnoc/.test(r))mk(i,'makaron')} // „penne arrabiata”
    else if(/^spag/.test(r)){if(/^sos/.test(w)&&/^bolo/.test(R(i+3)))mk(i,r,4);else if(/^bolo/.test(n))mk(i,r,2);else if(w&&!/^(mies|miel|bolo|ser|parmez|klops|pulp|sald)/.test(w))mk(i,'makaron')}
    else if(/^klus/.test(r)&&/^leniw/.test(n))mk(i,'pierogi');
    else if(/^zup(a|e|y)$/.test(r)&&(/^chinsk/.test(n)||/^chinsk/.test(R(i-1))))mk(i,'zupka');
    else if(/^lasagn|^lazan/.test(r)&&/^bolo/.test(n))mk(i,r,2);
    else if(/^ser(a|em)?$/.test(r)&&/^wiejsk/.test(n))mk(i,'serek');
    else if(/^plac(ek|ka|ki|kiem|kami|kow)$/.test(r)&&/^ziemniacz/.test(n)&&T[i+2]?.r==='po'&&/^wegiersk/.test(R(i+3)))T.splice(i+1,1);
    else if(r==='curry'&&/^kurcz/.test(w)&&T[i-1]?.t!=='w')[T[i],T[i+2]]=[{...T[i+2],nar:t0(i)},T[i]]; // „curry z kurczakiem i ryżem” to kurczak curry z ryżem, a nie przyprawa
    else if(/^platk/.test(r)&&/^chil+i$/.test(n)||/^chil+i$/.test(r)&&(/^(mielon|suszon)/.test(n)||T[i+1]?.r==='w'&&/^platk/.test(T[i+2]?.r||'')))T.splice(i,T[i+1].t==='w'?2:3,{...T[i],r:'chili',s:stem('chili')},{...T[i],t:'p',r:'w'},{...T[i],r:'proszku',s:stem('proszku'),nar:0}); // „płatki chili”, „chili mielone”: szczypta przyprawy
    else if(/^chil+i$/.test(r)&&!/^(con|sin)$/.test(n)&&!(T[i+1]?.r==='w'&&/^proszk/.test(T[i+2]?.r||''))&&T[i-2]?.t==='w'&&(T[i-1].t==='i'&&T[i-2].nar&&T.some((t,k)=>k<i&&t.t==='p'&&/^ze?$/.test(t.r))||T[i-1].t==='p'&&/^ze?$/.test(T[i-1].r)&&!/^(ryz|nach|ziemn|frytk|kasz|tortil|bulk|quesad|burrit|taco|hot|chleb)/.test(T[i-2].r)))T.splice(i,0,{...T[i],r:'papryczka',s:stem('papryczka')}),i++; // „makaron z krewetkami i chili”: papryczka, a nie miska chili con carne
    else if((/^barszcz/.test(r)&&/^czerwon/.test(n)||/^czerwon/.test(r)&&/^barszcz/.test(n))&&z(i+2)&&/^uszk/.test(R(i+3)))T.splice(/^czerwon/.test(r)?i:i+1,1); // „barszcz czerwony z uszkami” to nasze danie z uszkami
    else if(/^barszcz/.test(r)&&/^bial(y|ego|ym)$/.test(n)||/^bial(y|ego|ym)$/.test(r)&&/^barszcz/.test(n))mk(i,'zurek',2);
    else if(/^salatk/.test(r)&&w==='feta')mk(i+1,'grecka',2);
    else if(/^(ciast(o|a|em|u)|plac(ek|ka|kiem))$/.test(r)&&/^jabl/.test(w))mk(i,'szarlotka',3);
    else if(/^(ciast(o|a|em|u)|plac(ek|ka|kiem))$/.test(r)&&(/^(owoc|trusk|malin|rabarb|jagod|brzoskw|porzecz|morel|agrest|grusz|jezyn|czeresn)/.test(w)||/^sliw/.test(w)&&r[0]==='c')){mk(i,'ciasto');mk(i+2,'owocami')}
    else if(/^ciast(o|a|em|u)$/.test(r)&&/^czekolad/.test(n))mk(i,'murzynek',2);
    else if(/^plac(ek|ka|kiem)$/.test(r)&&/^gulasz/.test(w)){mk(i,'placek');mk(i+2,'wegiersku')}
    else if(/^plac(ek|ka|kiem)$/.test(r)&&!n&&(T[i-1]?.t!=='w'||/y$/.test(T[i-1].r))&&T[i+1]?.r!=='po'&&!/^(gulasz|mies|sos|smiet|losos|kurcz)/.test(w)){const y=T[i];T.splice(i+1,0,{...y,r:'drozdzowy',s:stem('drozdzowy')})} // „kawa i placek” to ciasto, a nie placek po węgiersku
    else if(/^bigos/.test(r)&&/^kielb/.test(w)&&T[i+3]?.t!=='A'&&!/^mies/.test(R(i+4)))mk(i+2,'miesem'); // „bigos z kiełbasą” to jedno danie: „Bigos z kiełbasą i mięsem”
    else if(/^tortil/.test(r)&&/^kurcz|^indyk/.test(w)&&!/^(warzyw|salat)/.test(R(i+3)||R(i+4)))mk(i,'wrap');
    else if(/^tart[aeyi]$/.test(r)&&T[i-1]?.t!=='w'&&!/^cytryn/.test(n)&&!/^orzech|^szpin/.test(w)){if(/^owoc/.test(n)||/^(owoc|trusk|malin|borow|jagod|wisn|sliw|jezyn|porzecz|rabarb)/.test(w)){if(w)mk(i+2,'owocami');else T.splice(i+1,1,{...T[i+1],t:'p',r:'z'},{...T[i+1],r:'owocami',s:stem('owocami')})}else T[i]={...T[i],s:'#tarta'}} // ciasto, a nie bułka tarta
    else if(r==='krem'&&!(z(i+3)&&/^pusz/.test(R(i+4)))&&KREM.some(k=>k[0].test(w))){mk(i+1,KREM.find(k=>k[0].test(w))[1],2);mk(i,'zupa');if(/^zup/.test(R(i-1)))T.splice(i--,1)}
    else if(/^pieczyw/.test(r)&&/^(ciemn|razow|zytni|pelno)/.test(n)||/^(ciemn|razow|zytni|pelno)/.test(r)&&/^pieczyw/.test(n)){mk(i,'chleb',2);T.splice(i+1,0,{...T[i],r:'zytni',s:stem('zytni')})}
    else if(/^pieczyw/.test(r)&&/^(jasn|bial|pszenn)/.test(n)||/^(jasn|bial|pszenn)/.test(r)&&/^pieczyw/.test(n))mk(i,'chleb',2);
    else if(/^kasz/.test(r)&&/^perlow/.test(n))mk(i+1,'peczak'); // to też jęczmień, a nie gryka
    else if(/^pizz/.test(r)&&z(i+1)&&(/^ananas/.test(w)||/^szynk/.test(w)&&T[i+3]?.t==='i'&&/^ananas/.test(R(i+4)))){mk(i+1,'hawajska',/^ananas/.test(w)?(T[i+3]?.t==='i'&&/^szynk/.test(R(i+4))?4:2):4)}
    else if(/^tart[aeyi]$/.test(r)&&/^(march|jabl|ser|sera|burak|ogor|rzod|seler|cukin|ziemn)/.test(R(i-1)))T.splice(i--,1); // „marchewka tarta z jabłkiem”
    else if(/^kaw/.test(r)&&/^frap/.test(n))T.splice(i,1);
    else if(/^kaw/.test(r)&&/^(bial(?!k)|mleczn)/.test(n)||/^(bial(?!k)|mleczn)/.test(r)&&/^kaw/.test(n)){mk(i,'kawa',2);T.splice(i+1,0,{...T[i],t:'p',r:'z'},{...T[i],r:'mlekiem',s:stem('mlekiem'),nar:1})} // „biała kawa”
    else if(r==='lodem'&&z(i-1)&&T.slice(0,i-1).some(t=>/^(col|peps|sprit|fant|wod|sok|whisk|gin|rum|drink|koktajl|kaw|herbat|lemoniad|aperol|tonik|napoj|mrozon|espress|latt)/.test(t.s||'')))T.splice(--i,2),i--; // „cola z lodem”: lód, a nie lody
    else if(/^czarna$/.test(r)&&!n&&T[i-1]?.t!=='w')mk(i,'kawa'); // „mała czarna”
    else if(/^kaszk[aie]$/.test(r)&&!n)mk(i,'kasza'),T.splice(i+1,0,{...T[i],r:'manna',s:stem('manna')});
    else if(/^slodk/.test(r)&&/^bul(k|ecz)/.test(n)||/^bul(k|ecz)/.test(r)&&/^slodk/.test(n))mk(i,'drozdzowka',2);
    else if(/^herbat/.test(r)&&/^slod(k|zon)/.test(n)||/^slod(k|zon)/.test(r)&&/^herbat/.test(n)){mk(i,'herbata',2);T.splice(i+1,0,{...T[i],t:'p',r:'z'},{...T[i],r:'cukrem',s:stem('cukrem'),nar:1})}
    else if(/^(koktajl|szejk|shake|smoothie)/.test(r)&&z(i+1)&&/^(truskaw|banan)/.test(w)&&!/^(i|p|w|A)$/.test(T[i+3]?.t||'')&&!(T[i+3]?.r===','))mk(i,'koktajl'),mk(i+1,/^t/.test(w)?'truskawkowy':'bananowy',2); // sam owoc w koktajlu: reszta to mleko albo jogurt
    else if(/^(zup|koktajl)/.test(r)&&T.slice(i,i+7).some(t=>/^puszk/.test(t.r||'')))continue;
    else if(/^zup/.test(r)&&z(i+1)&&/^(makaron|kluseczk)/.test(w))mk(i,'rosol',/^k/.test(w)?3:1);
    else if(/^zup/.test(r)&&z(i+1)&&/^kurcz/.test(w)&&(T[i+3]?.t!=='i'||/^(makaron|kluseczk)/.test(R(i+4))))mk(i,'rosol',T[i+3]?.t==='i'?5:3);
    else if(SPOD.test(r)&&/^(na|we?)$/.test(T[i-1]?.t==='p'?T[i-1].r:'')&&(/^(ciesc|spodz)/.test(n)&&wczes(i,NACZYM)||/^(pizz|calzon|kebab)/.test(R(i-2)))){let k=i-2;while(!NACZYM.test(R(k)))k--;const kb=/^k/.test(R(k))&&(/^c/.test(r)?'tortilli':'bulce');
      T.splice(i-1,/^(ciesc|spodz)/.test(n)?3:2,{...T[i],t:'f',r:'na'});if(kb)T.splice(k+1,0,{...T[k],t:'p',r:'w'},{...T[k],r:kb,s:stem(kb)});else i--;if(T[i]?.t==='f'&&T[i+1]?.t==='p')T.splice(i--,1)} // „pizza na cienkim”, „kebab w grubym cieście”, „sernik na kruchym spodzie”
    else if(/^kebab/.test(r)&&(T[i+1]?.u==='talerz'||T[i-1]?.u==='talerz')){const j=T[i+1]?.u==='talerz'?i+1:i-1;T.splice(j,1);if(j<i)i--;if(!(T[i+1]?.t==='p'&&/^frytk/.test(R(i+2))))T.splice(i+1,0,{...T[i],t:'p',r:'z'},{...T[i],r:'frytkami',s:stem('frytkami'),nar:1})}
    else if(/^warzyw/.test(r)&&/^(pieczon|grillowan)/.test(n))mk(i+1,'patelnie'); // „warzywa z piekarnika”: inaczej z „pieczone” i „warzywa” robił się łosoś pieczony z warzywami
    else if(/^(pieczon|grillowan)/.test(r)&&/^warzyw/.test(n)){mk(i,n,2);T.splice(i+1,0,{...T[i],r:'patelnie',s:stem('patelnie')})}
    else if(/^zsiadl/.test(r)&&/^mlek/.test(n)||/^mlek/.test(r)&&/^zsiadl/.test(n))mk(i,'zsiadle',2); // jedna rzecz z dużej bazy, a nie zsiadłe i mleko
    else if(/^(pampuch|parowanc)/.test(r)){mk(i,'kluski');T.splice(i+1,0,{...T[i],t:'p',r:'na'},{...T[i],r:'parze',s:stem('parze')})}
    else if(/^(papryk|cukini|baklaz|pieczark|pomidor|kabacz)/.test(r)&&/^(faszer|nadziew)/.test(n)){mk(i+1,'faszerowana');while(/^(miesem|farsz|ryzem|kasz|serem|grzyb|pieczark|warzyw|szpinak)/.test(R(i+2)))T.splice(i+2,T[i+3]?.t==='i'&&/^(miesem|farsz|ryzem|kasz|serem|grzyb|pieczark|warzyw|szpinak)/.test(R(i+4))?2:1)} // „papryka faszerowana mięsem i ryżem”
    else if(/^(puree|piure|purre|frytk|plac(ki|kow|kami)$|placuszk|klusk|kopytk|knedl|babk)/.test(r)&&/^(ziemniakow|ziemniaka|kartofli|pyr)$/.test(w))/^(plac|babk)/.test(r)?mk(i+1,'ziemniaczana',2):T.splice(i+1,2);
    else if(/^(dzem|konfitur|powidl|marmolad)/.test(r)&&w){let k=i+2;while(PRZED_OWOC.test(R(k)))k++;if(OWOC.test(R(k)))T.splice(i+1,k-i)}
    else if(/^syrop/.test(r)&&/^(malin|wisni|trusk|porzecz|zurawin|jagod|owoc)/.test(w||n)&&!/^zurawinow/.test(n))mk(i+1,'owocowy',w?2:1);
    else if(/^kompot/.test(r)&&w&&!/^jabl/.test(w)&&OWOC.test(w))T.splice(i+1,2);
    else if(/^past[aeyo]$/.test(r)&&/^jaj/.test(w))mk(i+1,'jajeczna',2);
    else if(/^past[aeyo]$/.test(r)&&/^awokad/.test(w))mk(i,'guacamole',3);
    else if(/^past[aeyo]$/.test(r)&&/^(ciecierz|cieciork)/.test(w))mk(i,'hummus',3);
    else if(/^past[aeyo]$/.test(r)&&/^twaro/.test(w))mk(i,'twarozek',3);
    else if(/^past[aeyo]$/.test(r)&&/^rybn/.test(n)&&!T[i].cale)T.splice(i+1,1,{...T[i+1],t:'p',r:'z'},{...T[i+1],r:'makreli',s:stem('makreli'),nar:0});
    else if(/^past[aeyo]$/.test(r)&&/^(wedzon|ryb)/.test(w)&&!/^(tuncz|losos)/.test(R(i+3)))mk(i+2,'makreli',/^(ryb|makrel)/.test(R(i+3))?2:1);
    else if(/^zup(a|e|y|ka|ke|ki)$/.test(r)&&w&&ZUPY.some(k=>k[0].test(w)))mk(i+1,ZUPY.find(k=>k[0].test(w))[1],2);
    else if(/^zup(a|e|y|ka|ke|ki)$/.test(r)&&w&&ZUPY1.some(k=>k[0].test(w)))mk(i,ZUPY1.find(k=>k[0].test(w))[1],3);
    else if(/^drozdzowk/.test(r)&&w&&!T[i].cale&&(NADZIENIE.test(w)||OWOC.test(w)||/^luk(r|ier)/.test(w)))T.splice(i+1,2);
    else if(/^pacz(ek|k)/.test(r)&&w&&!T[i].cale&&(NADZIENIE.test(w)||OWOC.test(w))){if(/^(krem|budyn|czekolad|nutell|adwokat|bit|pistacj|toffi|karmel)/.test(w))mk(i+2,'kremem');else T.splice(i+1,2)}
    else if(/^rogal/.test(r)&&/^mak(iem|u)?$/.test(w)){mk(i,'rogal');mk(i+1,'swietomarcinski',2)}
    else if(/^rogal/.test(r)&&w&&!T[i].cale&&NADZIENIE.test(w)){mk(i,'croissant');mk(i+2,/^(czekolad|nutell)/.test(w)?'czekolada':'nadzieniem')}
    else if(/^kurcz/.test(r)&&/^sos/.test(wW)&&/^(slodk|curry|teriyaki|tikka)/.test(R(i+3)))T.splice(i+1,2); // „kurczak w sosie słodko-kwaśnym z ryżem” to nazwa z listy
    else if(/^surow(k|ecz)/.test(r)&&w){let k=i+2;while(/^(bial|mlod|czerwon|swiez)/.test(R(k))||/^pekin/.test(R(k))&&/^kapust/.test(R(k+1)))T.splice(k,1);if(/^kapust/.test(R(k)))while(/^(bial|mlod|czerwon|pekin)/.test(R(k+1)))T.splice(k+1,1);else if(/^pekin/.test(R(k)))mk(k,'kapusty');else if(/^(seler|burak|buracz|por[aeoy]?$|porem|rzod|cykori|papryk|ogork|jarmuz|brukselk|brokul|kalafior)/.test(R(k)))mk(i,'#surowka',k-i+1)} // „surówka z selera” to nie sam seler
    else if(/^kielbas/.test(r)&&!/^bial/.test(R(i-1))&&(/^(grill|ognisk)/.test(w)||T[i+1]?.grl))mk(i+1,'slaska',w?2:1); // z grilla je się śląską, a białą na Wielkanoc
    else if(/^pizz/.test(r)&&/^pep+eron/.test(n))mk(i+1,'salami');
    else if(/^pit[aey]$/.test(r)&&/^kebab/.test(n||w)){const y=T[i];T.splice(i,w?3:2,{...y,r:'kebab',s:stem('kebab')},{...y,t:'p',r:'w'},{...y,r:'bulce',s:stem('bulce'),b:T[i+(w?2:1)].b})}
    else if(/^cal[aey]$/.test(r)&&/^czekolad[aey]?$/.test(/^(gorzk|mleczn|bial|deser)/.test(n)?R(i+2):n)&&T[i-1]?.t!=='A')T[i]={...T[i],t:'A',n:1,m:0,u:'tabliczka',ap:0,wlk:0,kaz:0};
    else if((/^czekolad[aey]?$/.test(r)||/^(gorzk|mleczn|bial|deser)/.test(r)&&/^czekolad[aey]?$/.test(n))&&T[i-1]?.t==='A'&&!T[i-1].u&&!T[i-1].m&&T[i-1].n<1)T[i-1].u='tabliczka'; // „pół czekolady”
    else if(/^kapust[aey]$/.test(r)&&!/^(kisz|kwas|bial|zasm|mlod|czerw|pekin|wlos|got|smaz|dusz|z$)/.test(n)&&!/^(kisz|kwas|bial|zasm|mlod|czerw|pekin|wlos|got|smaz|dusz)/.test(R(i-1))&&wczes(i,/^(schab|mielon|kotlet|golon|kielbas|zeberk|karkow|pieczen|ziemniak|mies|kaczk|ges)/,1)&&!wczes(i,/^(surow|salat|bigos|golab|zup|tortill|wrap|kebab|burger|gyros|kapust)/,1))T.splice(i+1,0,{...T[i],r:'zasmazana',s:stem('zasmazana')}); // do schabowego jest zasmażana, a nie surowa
    else if(/^czekolad[aey]?$/.test(r)&&/^cal[aey]$/.test(n)&&T[i-1]?.t!=='A')T[i+1]={...T[i+1],t:'A',n:1,m:0,u:'tabliczka',ap:0,wlk:0,kaz:0};
    else if(/^(ciast|plac)/.test(r)&&/^drozdz/.test(n)&&!/^sliw/.test(z(i+2)?R(i+3):''))mk(i,'drozdzowka',2);
    else if(/^ciast(o|a|em|u)$/.test(r)&&(!n&&T[i+1]?.t!=='p'||osobna(T[i+1])&&!CIASTA.test(n)&&!TO_SAMO.ciast.test(n)||T[i+1]?.opc&&(!/^[wp]$/.test(T[i+2]?.t)||osobna(T[i+2]))))if(sama(i,/e$/)&&!CIASTA.test(R(i-1)))T.splice(i+1,0,{...T[i],t:'p',r:'z'},{...T[i],r:'owocami',s:stem('owocami')});else if(CIASTA.test(R(i-1)))T.splice(i--,1);else;
    else if(/^bul(k|ecz)/.test(r)&&/^(jagod|borow)/.test(w))mk(i,'jagodzianka',3);
    else if(/^chleb/.test(r)&&/^(ziarn|nasion|pestk)/.test(w))mk(i+1,'wieloziarnisty',2);
    else if(/^graham(a|em)?$/.test(r)&&!T[i].cale&&!/^(krakers|ciast|herbatnik)/.test(R(i-1))){if(/^chleb/.test(R(i-1)))mk(i,'pelnoziarnisty');else if(T[i-1]?.u==='kromka'){mk(i,'pelnoziarnisty');T.splice(i,0,{...T[i],r:'chleb',s:stem('chleb')})}else mk(i,'grahamka')} // „chleb graham”, „kromka grahama”, a sam „graham” to bułka, nie krakersy
    else if(/^slodki/.test(r)&&T[i-1]?.r==='cos')T[i]={...T[i],s:'#cos'};
    else if(/^(zielon|czerwon|zolt)/.test(r)&&/^jabl/.test(n))T.splice(i,1);
    // wigilia, święta, Sylwester
    else if(/^(strucl|zawijan)/.test(r)&&(n||w))mk(i,/^jabl/.test(n||w)?'strudel':'makowiec',/^(mak|jabl)/.test(w)?3:/^(makow|jabl)/.test(n)?2:1);
    else if(/^(ciast|rolad)/.test(r)&&(/^mak(iem|u)?$/.test(w)||/^makow/.test(n)))mk(i,'makowiec',/^makow/.test(n)?2:3);
    else if(/^(strud|szarlot|jablecz)/.test(r)&&/^jabl/.test(w))T.splice(i+1,2);
    else if(/^sledz(?!iow)/.test(r)&&n==='pod'&&/^(szub|pierz|kozu)/.test(R(i+2))){mk(i,'salatka');mk(i+1,'sledziowa',2)}
    else if(/^sledz(?!iow)/.test(r)&&/^smietan/.test(wW)&&z(i+3)&&/^(jabl|cebul)/.test(R(i+4)))T.splice(i+3,2);
    else if(/^zimn/.test(r)&&/^nozk/.test(n))mk(i,'galareta',2);
    else if(/^galaret/.test(r)&&T[i-1]?.t==='w'&&wczes(i,/^nozk/))T.splice(i--,1);
    else if(/^galare/.test(wW)&&/^nozk/.test(r)||/^galaret/.test(r)&&/^noz/.test(w))mk(i,'galareta',3);
    else if(T[i+1]?.t==='w'&&WZ(/^(ud(k[oai]|kiem|ek|o|a|em)|podudzi\w*|skrzyde?l\w*|pal(k[aie]|ek|kami)|no(g[aie]|gami)|nozk\w*|watrobk\w*|zoladk\w*)$/).test(r)&&/^(kurczaka|kury|indyka)$/.test(n)){T.splice(i+1,0,{...T[i],t:'p',r:'z'});i--} // „udko kurczaka” to udko z kurczaka, a nie udko i pierś
    else if(/^(watrobk|zoladk)/.test(r)&&/^(kurcz|kury|indyk|drob)/.test(w))mk(i,r,3); // „wątróbka z kurczaka”: kurczaka już nie ma osobno
    else if(/^ud(o|a|em)$/.test(r)&&/^kurcz/.test(w))mk(i,'udko');
    else if(/^(nog|nozk|palk|palek)/.test(r)&&/^indyk/.test(w))mk(i,'podudzie');
    else if(/^skrzyd/.test(r)&&/^indyk/.test(w))mk(i,'skrzydlo');
    else if(/^nozk/.test(r)&&/^(kurcz|indyk)/.test(w||n))mk(i,'noga');
    else if(/^galare/.test(wW)&&/^ryb/.test(r))mk(i,'karp');
    else if(/^galare/.test(wW)&&/^(kurcz|indyk|drob)/.test(r))mk(i,'tymbalik',3);
    else if(/^(galaret|tymbal)/.test(r)&&(/^(kurcz|indyk|drob)/.test(w)||/^drobiow/.test(n)))mk(i,'tymbalik',w?3:2);
    else if(/^(ud[oka]|nog|nozk)/.test(r)&&/^(kacz|ges)/.test(w||n)){if((w||n)[0]==='g')mk(i,'ges',w?3:2);else{mk(i,'udko');mk(i+1,'kacze',w?2:1)}} // udko kacze, a nie udko i cała kaczka
    else if(/^ud(k[oai]|kiem|ek)$/.test(r)&&/^indy/.test(w||n))mk(i,'podudzie');
    else if(/^ud(k[oai]|kiem|ek)$/.test(r)&&!T[i].cale&&!T.slice(i+1,i+5).some(t=>/^(kurcz|kura|kury|indy|kacz|ges|drob)/.test(t.r||'')))T.splice(i+1,0,{...T[i],t:'p',r:'z'},{...T[i],r:'kurczaka',s:stem('kurczaka')}); // samo „udko” to kurczak, a nie kaczka
    else if(/^rolad/.test(r)&&/^(slask|wolow)/.test(n))mk(i,'zrazy',2);
    else if(/^rolad/.test(r)&&/^drobiow/.test(n))mk(i,'kurczak',2);
    else if(/^roladk/.test(r)&&/^tortil/.test(w))T.splice(i--,2); // „roladki z tortilli z łososiem”
    else if(/^rolad/.test(r)&&(/^(kurcz|indyk|drob)/.test(w)||/^(piers|filet)/.test(w)&&/^(kurcz|indyk|drob)/.test(R(i+3)))){const A=T[i-1];if(A?.t==='A'&&!A.u&&!A.m)T[i-1]={...A,m:100};T.splice(i,2)} // „roladki z indyka” to indyk, a nie zrazy wołowe
    else if(/^rolad/.test(r)&&!T[i].cale)mk(i,'zrazy');
    else if(/^sliw/.test(r)&&/^czekolad/.test(wW))mk(i,'czekoladki',3);
    else if(/^pieczen/.test(r)&&/^rzymsk/.test(n)&&z(i+2)&&/^jaj/.test(R(i+3)))T.splice(i+2,2); // jajko jest w środku
    else if(/^cwikl/.test(r)&&/^chrzan/.test(w))T.splice(i+1,2);
    else if(/^piernik(a|iem|u)?$/.test(r)&&!wW&&!/^(torun|serc|katarz)/.test(n)&&!(T[i-1]?.t==='A'&&!T[i-1].u&&!T[i-1].m)){T[i]={...T[i],s:'#piernik'};if(/^(powidl|marmolad|czekolad|orzech|sliw|dzem)/.test(w))T.splice(i+1,2)} // „kawałek piernika” to ciasto, a „trzy pierniki” to ciastka
    else if(/^kompot/.test(r)&&/^suszon/.test(w))mk(i+2,'suszu',/^(owoc|sliw|jabl|grusz)/.test(R(i+3))?2:1);
    else if(/^sos/.test(r)&&/^zurawin/.test(w))mk(i+1,'zurawinowy',2);
    else if(/^zup[aey]$/.test(r)&&/^krem(u|em)?$/.test(n)&&T[i+2]?.t==='w')T.splice(i--,1); // „zupa krem pomidorowa”
    else if(/^zup[aey]$/.test(r)&&z(i+1)&&/^(cukinii|pora|porow|marchewki|marchwi|szpinaku|szparagow|kukurydzy|selera|papryki|batat(a|ow)|groszku)$/.test(w))mk(i,'krem');
    else if(r==='porowa'&&T[i-1]?.t!=='w'){const y=T[i];T.splice(i,1,{...y,r:'krem',s:stem('krem')},{...y,t:'p',r:'z'},{...y,r:'pora',s:stem('pora')})} // „na obiad porowa”
    else if(/^(zup[aey]|krem(u|em)?)$/.test(r)&&T[i+1]?.t==='w'&&KREM_Z.some(k=>k[0].test(n))){const y=T[i+1],c=KREM_Z.find(k=>k[0].test(n))[1];mk(i,'krem');T.splice(i+1,1,{...y,t:'p',r:'z'},{...y,r:c,s:stem(c)})}
    else if(/^zup[aey]$/.test(r)&&!T[i].cale&&Z_ZUPY.test(n)&&osobna(T[i+1]))T.splice(i+1,0,{...T[i],t:'|',r:','});
    else if(/^zup[aey]$/.test(r)&&!T[i].cale&&Z_ZUPY.test(R(i-1))&&osobna(T[i-1]))T.splice(i++,0,{...T[i],t:'|',r:','}); // „zupa makaron z kurczakiem”: dwa dania, a nie mleczna z makaronem
    else if(/^zurawin[aeyo]?$/.test(r)&&!/^(swiez|susz|mroz)/.test(n)&&T[i-1]?.t!=='A'&&wczes(i,DO_MIES)){const y=T[i];T.splice(i,1,{...y,r:'sos',s:stem('sos')},{...y,r:'zurawinowy',s:stem('zurawinowy')})} // do mięsa i serów łyżka ze słoika, a do owsianki suszona
    else if(/^cukier(ek|k)/.test(r)&&/^czekoladow/.test(n))mk(i,'czekoladki',2);
    else if(/^(kotle[ct]|file[ct])/.test(r)&&/^rybn/.test(n)&&!T[i].cale){mk(i,'ryba',2);if(r[0]==='k')T.splice(i+1,0,{...T[i],r:'smazona',s:stem('smazona')})} // „kotlety rybne”, a nie zupa rybna
    else if(BIALA_RYBA.test(r)&&/^smazon/.test(n))mk(i,'ryba');
    else if(/^smazon/.test(r)&&BIALA_RYBA.test(n))mk(i+1,'ryba');
    else if(BIALA_RYBA.test(r)&&/^(panier|ciesc)/.test(wW)){mk(i,'ryba');mk(i+1,'smazona',2)}
    else if(/^kapusniaczk(i|ow|ami|ach|om)$|^kulebiak/.test(r))mk(i,'paszteciki'); // „kapuśniaczek” to dalej zupa, a kapuśniaczki je się z barszczem
    else if(NA_CIASTO.test(r)&&!T[i].cale&&/^[pi]$/.test(T[i-1]?.t)&&wczes(i,CIASTA)){T.splice(i-1,/^(czekolad|cukrow|owocow|karmelow)/.test(n)?3:2);i-=2}
    if(/^zur/.test(R(i))&&z(i+1))for(let k=i+2;k<T.length&&/^[wpi]$/.test(T[k].t);k++)if(/^bial/.test(R(k))&&/^kielb/.test(R(k+1)))T.splice(k,1)} // „żurek z jajkiem i białą kiełbasą”
  // „chleb z żółtym serem trzy kromki”, „tosty z dżemem dwa”: ilość na końcu należy do pieczywa, a nie do dodatku
  for(let i=0;i<T.length;i++)if(/^(chleb|tost|kanap|bulk|bulecz)/.test(R(i))&&!/^[AI]$/.test(T[i-1]?.t||'')){let k=i+1;while(T[k]?.t==='w')k++;if(T[k]?.t==='A'&&T[k].u!=='plaster'&&z(k+1)&&T[k+2]?.t==='w'){const A=T[k];T.splice(k,1);T.splice(i,0,A);i++}} // „chleb razowy 2 kromki z twarogiem”
  for(let i=0;i<T.length;i++)if(/^(chleb|tost|kanap|bulk|bulecz)/.test(R(i))&&z(i+1)&&!/^[AI]$/.test(T[i-1]?.t||'')){let k=i+2;while(T[k]&&(T[k].t==='w'||T[k].t==='i'&&T[k+1]?.t==='w'&&T[k+1].nar))k++;
    const A=T[k];if(A?.t==='A'&&!A.m&&k>i+2&&(A.u==='kromka'||!A.u&&A.n>=2&&A.n<=6&&A.n%1===0)&&(!T[k+1]||/^[|i]$/.test(T[k+1].t))){T.splice(k,1);T.splice(i,0,A);i++}}
  // „naleśniki z serem dwie sztuki”, „placki ziemniaczane ze śmietaną 4”: sztuki to naleśniki, a nie ser
  for(let i=0;i<T.length;i++)if(/^(nalesnik|pierog|golab|plac(ki|kow)$|placusz|racuch|krokiet|paszteci|gofr|kotlet|zapiek|omlet|knedl|pyz)/.test(R(i))&&!/^[AI]$/.test(T[i-1]?.t||'')){let k=i+1;while(T[k]?.t==='w')k++;if(!z(k)||T[k+1]?.t!=='w')continue;k++;while(T[k]&&(T[k].t==='w'||T[k].t==='i'&&T[k+1]?.t==='w'&&T[k+1].nar))k++;
    const A=T[k];if(A?.t==='A'&&!A.m&&(A.u==='szt.'||!A.u&&A.n>=2&&A.n<=20)&&A.n%1===0&&(!T[k+1]||/^[|i]$/.test(T[k+1].t))&&!/^(jaj|parow|kotlet|kielbas|pierog)/.test(R(k-1))){T.splice(k,1);T.splice(i,0,A);i++}}
  return T}

/* ---------- gdy ktoś poprawia się w trakcie mówienia ----------
   „dwa jajka, nie, trzy jajka”, „kawa, znaczy herbata”, „nie piłem kawy, tylko herbatę”, „frytki zamiast ziemniaków”, „kawa bez mleka i cukru”:
   to, co ktoś odwołał albo czego nie było, znika z kawałków, zanim zdanie podzieli je na produkty. Gdy nie widać, co zostaje, nic nie znika. */
const ZMARKA=/^(jogurt|skyr|sere[kc]|twaro|mlek|kefir|maslan|lod(y|ow)|chips|czips|piw|sok|wod|napoj|baton|czekolad|platk|ser|szynk|parow|maslo|kaw|herbat|cola|coli|energet|gum|ciast|wafe?l|palusz|krakers|ketchup|majonez|musztard|odzywk|izoton|chleb|bulk|pizz|makaron|ryz|tunczyk|hummus|pasztet|kabanos|kielbas|win)/; // przy nich obce słowo zaraz obok to raczej marka („jogurt activia”) niż następna rzecz („gołąbki twix”)
const JAKIE=/^(swiez|such|ostr|slodk|slon|kwasn|goracy?|goraca|gorace|ciepl|zimn|mrozon|wegansk|wegetar|cal|duz|mal|pol|wlasn|domow|kruch|miekk|tward|chrup)(y|a|e|i|ie|ego|ej|ych)?$/;
function popraw(T,J,src){
  if(!T.some(t=>t.r&&/^(nie|zamiast|ani|bez|zero|mial[aoy]?|mial[ea]m|jednak|raczej|wlasciwie|chcial[ea]m|planowal[ea]m)$/.test(t.r)||WROC.test(t.r)))return;
  const r=i=>T[i]?.r||'',f=i=>T[i]?.t==='f',sl=i=>T[i]?.t==='w',ale=i=>!!T[i]&&T[i].t!=='A'&&ALE.test(r(i)),
    zna=i=>sl(i)&&!T[i].bez&&!!trafienia({...T[i],traf:undefined},J),
    mian=i=>sl(i)&&(J.glowy.has(r(i))||/e$/.test(r(i))&&J.glowy.has(r(i).slice(0,-1)+'a')||!!T[i].zd&&/(k[aeio]|[eiy]k)$/.test(r(i))), // „frytki”, „kawę”: nowa rzecz, a nie ta odwołana
    prz=i=>sl(i)&&/(ego|ej|ych|ich)$/.test(r(i)),im=i=>sl(i)&&/([aei]n|[eoa]w|sk|ck|ow)(y|a|e|i|ego|ej)$/.test(r(i)),
    jest=(a,b)=>{for(;a<b&&a<T.length;a++)if(zna(a))return true;return false},obce=(a,b)=>{for(;a<b;a++)if(sl(a)&&!zna(a)&&!T[a].bez)return true;return false},ile=(a,b)=>{for(;a<b&&a<T.length;a++)if(T[a].t==='A')return a;return-1},
    granica=i=>!T[i]||/^[|i]$/.test(T[i].t)||f(i)&&(T[i].je||WROC.test(r(i))||r(i)==='nie'||r(i)==='zamiast'),
    prawa=a=>{let b=a;while(!granica(b)&&!ale(b))b++;return b},lewa=b=>{let a=b;while(a>0&&!granica(a-1))a--;while(a<b&&f(a))a++;return a},
    /* Bez przecinków w jednym kawałku stoi czasem cały obiad: „schabowy ziemniaki surówka nie jednak mizeria”. Dzieli go zdanie(), czyli tak, jak widać to na liście, a dodatki po „z” idą razem ze swoją rzeczą. */
    rzeczy=(l,a)=>{const o=[l];let n=0,x=1/0,y=0;for(let i=l;i<a;i++){if(sl(i)&&!T[i].bez)n++;x=Math.min(x,T[i].a);y=Math.max(y,T[i].b)}const t=n>1?src.slice(x,y):'';if(!t||dopow(t,J)!==t)return o;
      let p='',z=0;for(const w of zdanie(t,J)){const m=w.brak&&(w.ob===1||w.ob===2)&&ZMARKA.test(p);p=w.brak?'':w.kan;if(!z++||w.ob==='z'||m)continue;let i=a;while(i>l&&T[i-1].a>=x+w.od)i--;if(i>o[o.length-1]&&(jest(i,a)||obce(i,a)))o.push(i)}return o},
    /* Która z nich jest odwołana: ta sama, co pada zamiast („dwa jajka chleb nie trzy jajka”), jedyna z tego samego miejsca na talerzu („schabowy ryż kompot nie jednak ziemniaki”), a jak nie, to ostatnia. Przechodzi na koniec kawałka, bo tam szuka jej zamien. */
    ktora=(l,a,b,q1)=>{const F=rzeczy(l,a),n=F.length;if(n<2)return l;const kon=k=>k+1<n?F[k+1]:a,ma=w=>{const o=[];for(let k=0;k<n;k++)if(w(F[k],kon(k)))o.push(k);return o},glowa=(x,y)=>{while(x<y&&!zna(x))x++;return x<y?x:-1},N=[],q=glowa(b,q1);for(let k=b;k<q1;k++)if(zna(k))N.push(T[k].s);
      let k=n-1;if(q<0){if(ile(b,q1)>=0&&!obce(b,q1)){const A=ma((x,y)=>ile(x,y)>=0);if(A.length)k=A[A.length-1]}}
      else{const A=ma((x,y)=>{const g=glowa(x,y);return g>=0&&T[g].s===T[q].s}),g=MIEJSCA.find(g=>g.test(r(q))),B=g?ma((x,y)=>{const h=glowa(x,y);return h>=0&&g.test(r(h))}):[];if(A.length)k=A[A.length-1];else if(B.length===1)k=B[0]}
      if(k===n-1)return F[k];const R=T.splice(F[k],F[k+1]-F[k]);T.splice(a-R.length,0,...R);return a-R.length},
    // koniec tego, co stoi w dopełniaczu: „masła orzechowego”, „kawy z mlekiem”; pierwsze słowo na pewno, gdy tak każe początek
    dop=(k,na)=>{let n=k;if(T[n]?.t==='A'&&sl(n+1))n++;const n0=n;while(sl(n)&&(n===n0&&na||zna(n)&&!mian(n)||prz(n))||n>n0&&T[n]?.t==='p'&&/^ze?$/.test(r(n))&&T[n+1]?.nar===1)n+=T[n].t==='p'?2:1;return n>n0?n:k};
  const nowe=(x,y)=>T[x].t!=='p'&&!jest(x,y)&&obce(x,y)&&!T.slice(x,y).some(t=>t.t==='w'&&OPIS.test(t.r));
  /* [l0,l1) to, co ktoś odwołuje, [q0,q1) to, co mówi zamiast; pomiędzy stoi „nie”, „znaczy”. Ilość przechodzi, gdy pasuje („100 g ryżu, nie, kaszy”), a dodatek zostaje, gdy to osobna rzecz („schabowy z ziemniakami, nie, mielony”). */
  const zamien=(l0,l1,q0,q1,czyli)=>{const xi=ile(l0,l1),yi=ile(q0,q1),bez=r(q0)==='bez';if(nowe(q0,q1)&&!T.slice(q0,q1).every(t=>/^(ciemn|jasn|czarn|bial|zielon|czerwon)(y|a|e)$/.test(t.r))){let g=l0;while(g<l1&&!zna(g))g++;const co=g<l1&&sl(q0)?src.slice(T[g].a,T[g].b):'',w=co?zdanie(co+' '+src.slice(T[q0].a,T[q1-1].b),J):[];if(w.length===1&&!w[0].brak&&w[0].name!==zdanie(co,J)[0]?.name){T.splice(l0,q0-l0,...T.slice(l0,g).filter(t=>t.t==='A'),T[g]);return} // „pizza margherita, nie, pepperoni”
      for(let k=l0;k<l1;k++)T[k].odw=q0;for(let k=q0;k<q1;k++)T[k].za=q0;T.splice(l1,q0-l1,{t:'|',r:',',a:T[q0].a,b:T[q0].a});return} // „kawa, nie, jednak monster”: marki tu nie ma, więc decyduje aplikacja, gdy ją znajdzie w dużej bazie. „Kawa, przepraszam, telefon” zostaje kawą
    if(!bez&&yi>=0&&!jest(q0,q1)){const A=T[yi],s=T[xi];if(!s)T.splice(l1,q1-l1,A);else{if(!(czyli&&s.m&&!A.m&&(A.u||A.n<20)))T[xi]={...A,m:A.m||(A.u?0:s.m),u:A.u||(A.m?'':s.u)};T.splice(l1,q1-l1)}return}
    if(!jest(l0,l1)){T.splice(l0,q0-l0);return}
    let p1=-1,p2=-1;for(let k=l0;k<l1;k++)if(T[k].t==='p'&&r(k)!=='bez'){if(p1<0)p1=k;p2=k}
    if(p1>=0&&/^(mle|smiet)/.test(r(p1+1))&&T.slice(q0,q1).some(t=>/^czarn/.test(t.r))){T.splice(l0,q0-l0);return} // „kawa z mlekiem, nie, czarna kawa”
    const cecha=i=>sl(i)&&(/^((bial|czarn|czerwon|zielon|zolt|jasn|ciemn|chud|tlust|slodk)(y|a|e|i|ego|ej|ych|ym|im)|.*%)$/.test(r(i))||!mian(i)&&(im(i)||PRZYM.test(r(i))));
    const pr=/%$/.test(r(q0))&&q1===q0+1?T.slice(l0,l1).findIndex(t=>/%$/.test(t.r)):-1;if(pr>=0){T.splice(l0+pr,q1-l0-pr,T[q0]);return} // „mleko 2%, nie, 3,2%”
    let h=(T[q0].nar===1||/[yi]m$/.test(r(q0)))&&p2>=0?p2+1:l0;while(h<l1&&(cecha(h)||!zna(h)))h++;
    if(h<l1&&(p1<0||h>p2&&p2>=0)&&cecha(q0)&&T.slice(q0,q1).every((t,x)=>t.t==='A'||cecha(q0+x))){const Q=T.slice(q0,q1),a=Q.some(t=>t.t==='A'),L=(x,y)=>T.slice(x,y).filter((t,k)=>!cecha(x+k)&&!(a&&t.t==='A'));T.splice(l0,q1-l0,...L(l0,h),T[h],...Q,...L(h+1,l1));return} // „ryż, znaczy się biały”, „sok jabłkowy, nie, pomarańczowy”: sama cecha
    if(T[q0].t==='p'){const s=T[q0+1]?.s;let k=l1;if(bez){k=l0;while(k<l1&&T[k].s!==s)k++;if(k<l1&&T[k-1]?.t==='p')k--}else if(p2>=0)k=p2;T.splice(k,q0-k);return} // „kawa z mlekiem, nie, bez mleka”, „z szynką, nie, z serem”
    if(!jest(q0,q1))return;
    let y=q0;while(!zna(y))y++;if(/^(jajecznic|omlet)/.test(T[l0].s)&&T[y].s==='jajk'&&yi>=0){T.splice(l0+1,q0-l0-1,{...T[l0],t:'p',r:'z'});return} // „jajecznica z dwóch, nie, z trzech jajek”
    if(T[y].nar===1&&p2>=0){T.splice(p2+1,q0-p2-1);return} // „z frytkami, nie, ziemniakami”
    if(p1>=0&&!T.slice(q0,q1).some(t=>t.t==='p')&&/^(ziemniak|fryt|ryz|kasz|surow|salat|mizeri|warzyw|kapust|burak|buracz|pure)/.test(r(p1+1))){T.splice(l1,q0-l1,{...T[q0],t:'|',r:','});T.splice(l0,p1-l0);return}
    if(T.slice(q0,q1).every(t=>t.t==='w'&&JAKIE.test(t.r))){T.splice(l1,q0-l1);return} // „ziemniaki, nie, jednak świeże”: dalej są ziemniaki
    const A=yi<0&&xi>=0&&(T[xi].m||T[xi].u&&T[xi].u!=='kromka'||T[xi].n===1||!mian(y))?[T[xi]]:[];T.splice(l0,q0-l0,...A)};
  for(let i=0;i<T.length;i++){const w=r(i);if(T[i].t==='A'||T[i].t==='|')continue;
    if(w==='zamiast'||w==='ani'&&!T[i].kl){const k=i+1,n=f(k)?k:dop(k,w==='ani'||!mian(k)&&!mian(k+1+(T[k]?.t==='A')));if(n>k)T.splice(i--,n-i-1);continue}
    if(w==='bez'&&T[i].t==='p'&&sl(i+1)){let k=i+1;while(prz(k)&&sl(k+1)&&!mian(k+1))T[++k].bez=true;k++;while(prz(k)&&!mian(k))T[k++].bez=true; // „bez bitej śmietany”, „bez sosu czosnkowego”
      while(T[k]?.t==='i'&&sl(k+1)&&UJETE.test(r(k+1))&&!mian(k+1)&&T[k+2]?.t!=='A'){T.splice(k,2);while(prz(k)&&!mian(k))T.splice(k,1)} // „bez mleka i cukru”
      if(T[k]?.t==='|'&&T[k+1]?.t==='p'&&/^ze?$/.test(r(k+1))&&T[k+2]?.nar===1)T.splice(i,k+1-i);continue} // „kanapka bez masła, z szynką”
    if(w==='zero'&&sl(i)&&sl(i+1)&&UJETE.test(r(i+1))&&!mian(i+1)){if(/^(cola|pepsi|sprite|fanta)$/.test(T[i-1]?.s))T.splice(i+1,1);else T.splice(i--,2);continue}
    if(/^(mial[aoy]?|mial[ea]m|chcial[ea]m|planowal[ea]m)$/.test(w)){const byc=/^(byc|zjesc|jesc|zrobic|wypic|pic|wziac|zamowic|kupic|ochot[aey]|w)$/.test(r(i+1));let c=i+2; // „miał być kurczak, ale była ryba”
      if(byc||/^(chc|plan)/.test(w)){while(T[c]&&!(ale(c)&&r(c)!=='tylko'))c++;if(T[c]&&jest(i+1,c)&&jest(c+1,T.length)&&!TEZ.test(r(c+1)))T.splice(i,c-i)}continue}
    const nie=w==='nie'&&f(i);
    // „…, nie, …”, „przepraszam”, „znaczy”, „a raczej”, „jednak”: po tym stoi to, co ma być zamiast ostatniej rzeczy
    if(nie&&i>0&&(!T[i+1]||T[i+1].t==='|'||WROC.test(r(i+1))||r(i+1)==='jednak')||WROC.test(w)||/^(raczej|wlasciwie|jednak)$/.test(w)&&/^(a|albo|nie|czy)$/.test(r(i-1))||w==='jednak'&&T[i-1]?.t==='|'){
      let a=i,b=i+1;while(a>0&&(T[a-1].t==='|'||f(a-1)&&/^(a|o|oj|no|albo|ale|to|nie|chyba|czy)$/.test(r(a-1))))a--;while(T[b]&&(T[b].t==='|'||f(b)&&!TEZ.test(r(b))))b++;
      if(TEZ.test(r(b)))continue;const q1=prawa(b),l0=ktora(lewa(a),a,b,q1),sam=!jest(b,q1)&&!(r(b)==='bez'&&sl(b+1));
      if(b<q1&&l0<a&&(sam?nowe(b,q1)&&!T[b].za&&(!CZYLI.test(w)||r(i-1)==='nie'||obce(l0,a))||ile(b,q1)>=0&&!obce(b,q1):!T[b].bez&&!(T[b].t==='p'&&r(b)==='bez'&&w==='jednak'))&&(jest(l0,a)||ile(l0,a)>=0||obce(l0,a))){zamien(l0,a,b,q1,CZYLI.test(w));i=Math.max(-1,l0-1)}continue}
    if(!nie||r(i+1)==='tylko')continue; // „nie tylko kawa, ale też ciastko”
    const czas=NIEJ.test(r(i+1))&&!sl(i+1)||/^(dodawal|dodal|bral|uzywal)[ea]m$/.test(r(i+1));let k=czas?i+2:i+1;while(f(k)&&!ale(k)&&!CALE.test(r(k))&&!T[k].je&&(czas||/^(to|byl[aoy]?|jest|sa|t[aey]n?|zadn[aey])$/.test(r(k))))k++;if(f(k))continue; // „nie jadłem dziś mięsa”, „nie był to schabowy”, ale „nie wiem”
    if(CALE.test(r(k))||T[k]?.cal&&czas)continue;
    let e=k;while(T[e]&&T[e].t!=='|'&&!(f(e)&&(T[e].je||WROC.test(r(e))||/^(bo|wiec|nie)$/.test(r(e))))&&!ale(e))e++;
    let c=e;if(T[c]?.t==='|')c++;let y=c+1;while(f(y)&&!TEZ.test(r(y))&&!ale(y)&&r(y)!=='nie')y++;
    if(ale(c)&&!TEZ.test(r(y))&&e>k){const y1=prawa(y),yi=ile(y,y1),xi=ile(k,e); // „nie banan, tylko jabłko”
      if(!jest(y,y1)&&yi>=0&&!obce(y,y1)){const A=T[yi];if(jest(k,e)){if(xi>=0){const s=T[xi];T[xi]={...A,m:A.m||(A.u?0:s.m),u:A.u||(A.m?'':s.u)};T.splice(e,yi+1-e)}else T.splice(e,yi+1-e,A);T.splice(i,k-i)}continue} // „nie dwa jajka, tylko trzy”
      if(jest(y,y1)&&(jest(k,e)||xi>=0||im(k))&&!T[k].cal&&!(T[y].t==='p'&&T[k].t!=='p'&&jest(k,e)&&!im(k))){let q=y;while(!zna(q))q++;const A=xi>=0&&yi<0&&T[xi].m&&!mian(q)&&jest(k,e)?[T[xi]]:[],p=T[k].t==='p'&&T[y].t!=='p'&&T[q].nar?[T[k]]:[];let a=i;if(T[y].t==='p'&&T[k].t==='p'||p.length)while(a>0&&(T[a-1].t==='|'||f(a-1)&&/^(a|ale)$/.test(r(a-1))))a--;T.splice(a,y-a,...p,...A);i=a-1;continue}}
    if(czas){let n=k; // „nie jadłem chleba i masła”
      while(n<e){if(T[n].t==='i'&&zna(n+1)&&!mian(n+1)||T[n].t==='A'&&sl(n+1)&&!mian(n+1))n++;const m=dop(n,false);if(m===n)break;n=m}
      if(n>k&&jest(k,n)){T.splice(k,n-k);continue}
      let j=i;while(f(j-1)&&/^(juz|dzis|dzisiaj|wczoraj|wcale|jeszcze)$/.test(r(j-1)))j--;let l=j;while(l>0&&(l===j?zna(l-1)&&!mian(l-1)&&!T[l-1].nar||prz(l-1):prz(l)&&sl(l-1)&&!mian(l-1)||prz(l-1)))l--; // „ziemniaków nie jadłem”
      if(l<j&&jest(l,j)&&e===k&&!T.slice(Math.max(0,l-1),j).some(t=>CALE.test(t.r)))T.splice(l,j-l),i-=j-l;continue}
    const q1=Math.min(e,prawa(k));let a=i;while(a>0&&(T[a-1].t==='|'||f(a-1)&&/^(a|ale|oj|no)$/.test(r(a-1))))a--;const l0=lewa(a);if(q1<=k||l0>=a)continue; // „banan, a nie jabłko”
    if(!jest(k,q1)&&!obce(k,q1)&&ile(k,q1)>=0&&!T[k].cal){if(r(i-1)==='a')T.splice(a,q1-a),i=a-1;else if(ile(l0,a)>=0)zamien(ktora(l0,a,k,q1),a,k,q1);continue} // „dwie kawy, a nie jedna”, ale „skyr 150, nie 200”
    if(!jest(l0,a)&&ile(l0,a)<0)continue;
    const wsp=T.slice(l0,a).some((t,x)=>zna(l0+x)&&T.slice(k,q1).some((u,z)=>zna(k+z)&&u.s===t.s));if(wsp&&!im(k)){zamien(ktora(l0,a,k,q1),a,k,q1);i=Math.max(-1,l0-1);continue} // „dwa jajka nie trzy jajka”
    if(im(k)){if(/^u?gotowan/.test(r(k))){T[k]={...T[k],r:'surow',s:'surow',nar:0,got:1,traf:undefined};T.splice(i,k-i)}else T.splice(i,k+1-i);continue} // „ryż nie ugotowany 100 g”, „kawa nie słodzona”
    if(jest(k,q1)&&!T[k].cal&&(jest(l0,a)||ile(l0,a)>=0)){let q=k,x=l0,z=q1;while(!zna(q))q++;while(x<a&&!zna(x))x++;
      if(T[k].t!=='p'){if(a===i&&x<a&&mian(q))T[x].albo=T[q]; // bez przecinka mogło być i „kawa… nie, herbata” (zdanie niżej)
        if(!T.slice(l0,a).some(t=>t.t==='p'))for(let y=q+1;y<z;y++)if(T[y].t==='p'&&/^ze?$/.test(r(y)))z=y;
        if(z===q1&&T[z-1].m&&z-1>q&&ile(l0,a)<0)z--} // „makaron nie ryż z kurczakiem”, „ryż nie kasza 200 g”: kurczak i 200 g zostają
      T.splice(a,z-a);i=a-1}}
  for(let k=0;k<T.length;k++)if(T[k].t==='|'&&(!k||T[k-1].t==='|'))T.splice(k--,1)}
/* ---------- dopowiedzenie o rzeczy, która już padła ----------
   „dorsz z frytkami i kapusta, a nie, zamiast frytek były ziemniaki”, „…, ale kurczak był smażony, nie pieczony”, „…, ryżu było 200 g”, „…, kompotu nie było”.
   Zdanie jest pisane od nowa tak, jakby ktoś od razu powiedział dobrze: poprawiona rzecz stoi na swoim miejscu, a druga taka sama nie dochodzi. Gdy wcześniej jej nie było, nic się nie zmienia. */
const DOPOW=WZ(/(^|[^a-z])(zamiast|byl[aoy]?|nie|przepraszam|sorry|sory|sorki|pardon|wroc|poprawka|pomylka|znaczy|tzn|czyli|(w|na) (niej|nim|nich|srodku|wierzchu|ktor(ej|ym|ych)))(?![a-z])/),BYL=/^byl[aoy]?$/,PRZED=/^(a|ale|nie|oj|no|o|jednak|tylko|znaczy|tzn|czyli|przepraszam|sorry|sory|sorki|wroc|poprawka|pomylka|sumie|t(en|a|o|e))$/,
  STANY=[/^(pieczon|smazon|got|ugot|surow|duszon|grillow|wedzon|panier)/,/^(bial|czarn|zolt|razow|pszenn|zytn|tostow)/,/%$/],
  /* co zwykle stoi na tym samym miejscu talerza: „kurczak z ryżem i surówką, a nie, indyk” to indyk zamiast kurczaka, a nie zamiast surówki, która padła ostatnia */
  MIEJSCA=[/^(kurcza|indy|schab|kotlet|mielon|wolow|wieprz|stek|ryb|dorsz|losos|tunczyk|pstrag|karpi?(a|em|u)?$|sledz|krewet|kaczk|ges$|karkow|golonk|zeber|kielbas|parow|tofu|pulpet|klops|gulasz)/,/^(ryz|kasz|ziemnia|fryt|makaron|pure|klus|kopyt|pyz|batat|peczak|kuskus|bulgur|quino)/,/^(surow|salat|mizeri|kapust|burak|buracz|brokul|fasol|marchew|ogor|pomidor|kalafior|szpinak|warzyw|coleslaw)/,
    /^(kaw|herbat|sok|cola|coli|pepsi|wod|piw|win|kompot|lemoniad|kakao|sprit|fant)/,/^(chleb|bulk|bulec|bagiet|tost|kajzer|graham|rogal|pieczyw|chalk)/,/^(jabl|banan|grusz|pomarancz|mandaryn|truskaw|malin|borow|winogron|kiwi|arbuz|sliw|brzoskw)/,/^(szynk|poledwic|salam|wedlin|kabanos|pasztet|ser$|sera$|serem$|twarog|twaroz)/];
/* „kurczak był suchy”, „zupa była gorąca”: opis, choć to samo słowo stoi w czyjejś nazwie („Gorąca czekolada”, „Biały ser”) */
const OPIS=/^(prze|nie|nad)?(such|mokr|gorac|ciepl|cieplutk|zimn|chlodn|letn|tward|miekk|mieciutk|ostr|pikantn|chrup(iac|k)|kruch|lekk|ciezk|sycac|gest|rzadk|dobr|pyszn|smaczn|swietn|fajn|zl|wysmienit|rewelacyjn|wspanial|genialn|okropn|obrzydliw|paskudn|swiez|star|czerstw|soczyst|solon|slon|slodk|slodzon|kwasn|gorzk|mdl|tlust|chud|cal|grub|cien(k|iutk)|dlug|krotk|gladk|sypk|lepk|cierpk|blad|twardaw|(leciu|swiezu|slodziu)tk|(lej|pachn|ciagn|klej|paruj)ac|bial|mlod|dojrzal|prost|zlot|szar|spor|ogromn|palon|przypalon|spalon|przegotowan|rozgotowan|dogotowan|delikatn|normaln|zwykl|domow|udan)(y|i|a|e|ie)$|^najlepsz[yae]$/,
  /* przy nich nigdy nie chodzi o inny produkt, choć jest „Łosoś wędzony na zimno” i „Makaron suchy” */
  NIEPROD=/^(prze|nie|nad)?(such|mokr|gorac|ciepl|zimn|chlodn|letn|tward|miekk|mieciutk|swiez|star|dobr|pyszn|smaczn|spalon|przypalon|cal|lekk)/,
  SAMO=/^(schabow|mielon|rusk|pomidorow|ogorkow|jarzynow|grochow|fasolow|szczawiow|cebulow|grzybow|pieczarkow|brokulow|kalafiorow|porow|gulaszow|rybn)/, // „był schabowy”, „była pomidorowa”: to danie, a nie opis poprzedniej rzeczy
  OGOL=/^(ryb|mies|owoc|warzyw|napoj|deser|zup|sos|surow|salat|ciast|wedlin|kasz|drink|pieczyw|kotlet|ser$)/, // „ryba to był dorsz”
  RODZ={byl:/[^eo]$/,byla:/[ae]$/,bylo:/[oe]$/,byly:/[iyae]$/},
  OCENA=/^(super|git|gites|spoko|ekstra|extra|swietnie|dobrze|idealnie|pysznie|ok|okej)$/,STOPN=/^(mega|dosc|calkiem|strasznie|okropnie|wyjatkowo|lekko|mocno|niezbyt|raczej|naprawde|bardzo)$/,
  WIELK=/^\s*(?:(?:taki[a-zà-ỹ]*|dość|całkiem|bardzo|naprawdę)\s+)*((?:duż|mał|malutk|średni|wielk|ogromn)[a-zà-ỹ]*)(?=\s*(?:[,.;]|$)|\s+[a-zà-ỹ])/iu;
/* „ziemniaki” → „ziemniakami”: rzecz wstawiona po „z” musi wyglądać jak dodatek. Końcówka nie musi być ładna, bo tego tekstu nikt nie widzi. */
const zCzym=w=>NIEODM.test(nz(w))||/(ów|ej|ego|ych|ich|ą|em|mi)$/.test(w)?w:/[aę]$/.test(w)?w.slice(0,-1)+'ą':/[yie]$/.test(w)?w.slice(0,-1)+'ami':(/o$/.test(w)?w.slice(0,-1):/...ek$/.test(w)?w.slice(0,-2)+'k':w).replace(/([kg])$/,'$1i')+'em';
/* „w kanapce”, „w burgerze”, „w herbacie”: rdzeń kanapki, burgera i herbaty. Tylko po „w” i „na” i tylko, gdy taka rzecz już padła. */
const wCzym=w=>{const m=/^(.+?)(iescie|scie|dzie|rze|cie|ce)$/.exec(w);return m?stem(m[1]+{iescie:'iasto',scie:'sta',dzie:'da',rze:'ra',cie:'ta',ce:'ka'}[m[2]]):''};
const powt=t=>{for(const m of t.matchAll(/(?:^|[^a-z])(?:we?|na) ([a-z]{3})/g))if(new RegExp('(^|[^a-z])'+m[1]).test(t.slice(0,m.index)))return true;return false}; // „kawa, w kawie mleko”
/* „kurczak trochę suchy”, „zupa za słona”, „pizza, ale zimna”: opis bez „był” też nie jest ani połową porcji, ani osobną rzeczą („trochę zimnej wody” już tak) */
const NIEZA=/^(troche|odrobine|ciut|nieco|niezbyt|zbyt|za|dosc|calkiem|strasznie|okropnie)$/;
const bezOpisow=t=>{const W=[...t.matchAll(/[A-Za-zÀ-ÖØ-ỹ]+/gu)],r=W.map(w=>nz(w[0])),kon=i=>W[i].index+W[i][0].length,koniec=i=>/^\s*([,.;]|$)/.test(t.slice(kon(i)));let o='',od=0;
  for(let i=0;i<W.length-1;i++){if(!/^\s+$/.test(t.slice(kon(i),W[i+1].index)))continue;const w=r[i],n=r[i+1];let k=i;while(k&&(r[k-1]==='nie'||NIEZA.test(r[k-1])))k--;const p=r[k-1]||'';
    if(NIEZA.test(w)&&(OPIS.test(n)||/^(za|zbyt|niezbyt)$/.test(w)&&/^(duz|mal|wielk)[yaei]$/.test(n))&&!/^(byl[aoy]?|i|a|ale|to|jest|taki?e?)$/.test(p)||/^(ale|choc|chociaz|niestety)$/.test(w)&&NIEPROD.test(n)&&koniec(i+1)){o+=t.slice(od,W[k].index);od=kon(++i)}
    else if(w==='ale'&&p&&!/^ni/.test(p)&&(PRZYM.test(n)||/^(bial|czarn|zolt|chud|tlust|gorzk|slodk|mlod|ostr)(y|a|e|i|ym|im|ej|ego)$/.test(n))&&koniec(i+1)){o+=t.slice(od,kon(i-1));od=kon(i)}} // „czekolada, ale gorzka” to czekolada gorzka
  return od?(o+t.slice(od)).replace(/([,;])(\s*[,;])+/g,'$1'):t};
export function dopow(tekst,J){tekst=bezOpisow(String(tekst??''));const n=nz(tekst);if(!DOPOW.test(n)&&!powt(n))return tekst;
  for(let n=0;n<8;n++){const t=raz(tekst,J);if(t===null||t===tekst)break;tekst=t}return tekst}
function raz(s,J){
  const T=kawalki(s,J,1),r=i=>T[i]?.r||'',f=i=>T[i]?.t==='f',sl=i=>T[i]?.t==='w',ze=i=>T[i]?.t==='p'&&/^ze?$/.test(r(i)),
    zna=i=>sl(i)&&!T[i].bez&&!!trafienia({...T[i],traf:undefined},J),cecha=i=>sl(i)&&!T[i].bez&&!J.rzecz.has(T[i].s)&&(T[i].opc||STANY.some(x=>x.test(r(i)))||PRZYM.test(r(i))||/[sc]kie$/.test(r(i))), // „banana” wygląda jak przymiotnik, ale to rzecz
    glowna=i=>zna(i)&&(!cecha(i)||!sl(i-1)&&!sl(i+1)||SAMO.test(r(i))&&!wariant(i-1,i)&&!wariant(i+1,i)), // „mielony” sam to kotlet, a w „kotlet mielony” tylko cecha
    swoja=(h,b)=>cecha(b)&&!(SAMO.test(r(b))&&!wariant(h,b)), // „ryż biały”, „zupa pomidorowa”, ale „z surówką schabowy” to już następna rzecz
    rzecz=k=>{let h=k;while(cecha(h)&&sl(h+1)&&!(SAMO.test(r(h))&&glowna(h)))h++;if(!glowna(h))return null;let b=h+1;while(swoja(h,b))b++;return{a:k,h,b}}, // „kiszonej kapusty”, „ryż biały”
    faza=h=>{let a=h,b=h+1;while(swoja(h,a-1))a--;while(swoja(h,b))b++;return{a,h,b}}, // „schabowy ziemniaki”: schabowy to osobna rzecz, a nie jakie są ziemniaki
    cechy=(a,b,h)=>T.slice(a,b).filter((t,q)=>a+q!==h).map(t=>t.s), // „chleb wieloziarnisty, nie chleb pszenny, tylko…”: to nie ten sam chleb
    gdzie=(x,od)=>{const X=cechy(x.a??x.h,x.b,x.h);let e=null;for(let i=0;i<od;i++)if(sl(i)&&T[i].s===T[x.h].s&&glowna(i)){const E=faza(i),C=cechy(E.a,E.b,i),w=C.some(c=>X.includes(c));if(X.length&&!w&&(C.length||ze(E.b)))continue;if(w||!e)e=E;else if(!e.w)e=E;if(w)e.w=1}return e},
    prawa=k=>{while(T[k]&&!/^[|i]$/.test(T[k].t)&&!(f(k)&&(T[k].je||/^(nie|zamiast|a|ale|lecz|tylko|bo|potem|jeszcze)$/.test(r(k))||WROC.test(r(k)))))k++;return k},
    cof=k=>{while(k>0&&(/^[|i]$/.test(T[k-1].t)||f(k-1)&&PRZED.test(r(k-1))))k--;return k}, // gdzie zaczyna się dopowiedzenie
    tk=(a,b)=>s.slice(T[a].a,T[b-1].b),
    odW=a=>T[a].a-(/(?:duż|mał|średni|wielk|ogromn)[a-zà-ỹ]*\s+$/iu.exec(s.slice(a?T[a-1].b:0,T[a].a))?.[0].length||0), // początek razem ze słowem „duża”
    pisz=(c0,c1,...E)=>{let t=s.slice(0,T[c0-1].b)+s.slice(T[c1-1].b);for(const[a,b,x]of E.sort((x,y)=>y[0]-x[0]))t=t.slice(0,a)+x+t.slice(b);return t.replace(/([,;])(\s*[,;])+/g,'$1').replace(/^[\s,;]+/,'')},
    ile=E=>T[E.a-1]?.t==='A'?E.a-1:T[E.b]?.t==='A'&&!sl(E.b+1)?E.b:-1, // ilość przed rzeczą albo tuż za nią
    obok=a=>/^[wA]$/.test(T[a-1]?.t)?', ':'', // „mielony kasza”, kaszy było 100 g: bez przecinka w „mielony 100 g kasza” te 100 g wzięłoby mielony
    zam=(E,y0,y1,c0,c1)=>{let{a,b}=E;const A=ile(E);if(ze(y0)&&T[A===a-1?a-2:a-1]?.t==='p')y0++;const q=T[A],h=T.slice(y0,y1).findIndex((t,k)=>glowna(y0+k)),y=y0+Math.max(0,h);
      if(q&&(T.slice(y0,y1).some(t=>t.t==='A')||!(q.m||q.n===1||(!q.u||q.u==='szt.')&&/[yi]$/.test(r(y))))){a=Math.min(a,A);b=Math.max(b,A+1)}
      const nar=T[E.h].nar===1&&T[y0].t==='w',w=odW(y0);return pisz(c0,c1,[w<T[y0].a?odW(a):T[a].a,T[b-1].b,(T[y0].t==='A'?obok(a):'')+(nar?s.slice(w,T[y].a)+zCzym(T[y].o)+s.slice(T[y].b,T[y1-1].b):s.slice(w,T[y1-1].b))])},
    bezCzego=E=>{let{a,b}=E;const A=ile(E);if(A>=0){a=Math.min(a,A);b=Math.max(b,A+1)}if(T[a-1]?.t==='p'&&T[b]?.t==='i'&&T[b+1]?.nar===1)b++;else if(/^[ip]$/.test(T[a-1]?.t))a--;return[T[a].a,T[b-1].b,'']}, // „z ziemniakami i mizerią” bez ziemniaków to „z mizerią”
    sep=k=>!T[k]||/^[|i]$/.test(T[k].t),
    zgod=w=>w==='byl'?/[yi]$/:w==='byla'?/a$/:/e$/,
    wariant=(h,q)=>{if(!sl(h)||!sl(q)||NIEPROD.test(r(q)))return false;const A=trafienia({...T[h],traf:undefined},J),B=trafienia({...T[q],traf:undefined},J);if(A&&B)for(const[c,v]of B)if(!v.lit&&A.has(c)&&!A.get(c).lit)return true;return false}, // „ser biały”, „herbata zielona”, „pierogi ruskie”
    /* Gdzie kończy się opis rzeczy h zaczynający się w k: „suchy”, „trochę za słona”, „suchy jak wiór”, „chrupiące i słone”, „super”; 0, gdy to nie opis. Kto dyktuje, nie mówi przecinków, więc zaraz za opisem może stać następna rzecz. */
    przym=(i,zg,h,dal)=>sl(i)&&(T[i].got||(zg.test(r(i))||/%$/.test(r(i)))&&(OPIS.test(r(i))||(zna(i)?!dal&&cecha(i)&&(STANY[0].test(r(i))||h>=0&&(!SAMO.test(r(i))||wariant(h,i))):PRZYM.test(r(i))))), // „z grilla” i „z wody” nie mają końcówki
    opis1=(k,zg,h,dal)=>{let e=k,jest=0,st=0;for(;;e++){const w=r(e);
        if(T[e]?.t==='A'&&/^(tro(ch|sz)|odrobin|ciut)/i.test(tk(e,e+1))&&(f(e+1)||przym(e+1,zg,h)))continue;
        if(T[e]?.t==='p'&&w==='w'&&/^(porzadku|smaku)$/.test(r(e+1))){e++;jest=1;continue}
        if(sl(e)&&OCENA.test(w)){jest=1;continue}if(sl(e)&&STOPN.test(w)&&(sep(e+1)||f(e+1)||przym(e+1,zg,h))){st=1;continue}
        if(f(e)&&w==='nie'&&(r(e+1)==='za'||przym(e+1,zg,h)))continue;
        if(!f(e)||T[e].je||BYL.test(w)||WROC.test(w)||/^(nie|a|ale|lecz|tylko|zamiast|potem|jeszcze|tez|do|plus|oraz|na|niz)$/.test(w)||w==='w'&&!/sumie|miar/.test(tk(e,e+1)))break;
        if(/^(z|od|sobie|ok|okej)$/.test(w)||w==='za'&&/\s/.test(tk(e,e+1))||zg.test(w)&&(OPIS.test(w)||PRZYM.test(w)))jest=1}
      if(przym(e,zg,h,dal||jest)&&!(jest&&glowna(e+1))){e++;jest=1;while(przym(e,zg,h,1)&&!glowna(e+1))e++;if(f(e)&&r(e)==='jak'){e++;while(f(e)||T[e]?.t==='p')e++;if(sl(e))e++;while(sl(e)&&!zna(e))e++}} // „twardy jak kamień”, „miękki jak masło”
      return jest||st?e:0},
    opis=(k,zg,h)=>{let e=opis1(k,zg,h)||(sep(k)&&/^\s*[A-Za-zÀ-ÖØ-ỹ]/u.test(s.slice(T[k-1].b,T[k]?.a))&&!WIELK.test(s.slice(T[k-1].b))?k:0);for(let q=e,n;e;e=q=n){while(T[q]&&(/^[|i]$/.test(T[q].t)||f(q)&&/^(ale|lecz|choc|chociaz|a)$/.test(r(q))))q++;if(q===e||!(n=opis1(q,zg,h,1))||glowna(n))break}return e},
    /* z opisu zostaje przy rzeczy tylko to, co zmienia produkt: „smażony”, „zielona”, „ruskie”, „gorzka” */
    zOpisu=(E,k,e)=>{const L=[],D=T.slice(k,e).some(t=>t.t==='A'||t.t==='f'&&t.r==='za')?[]:T.slice(k,e).filter((t,q)=>t.t==='w'&&(STANY[0].test(t.r)||wariant(E.h,k+q)||cecha(k+q)&&zna(k+q)&&!OPIS.test(t.r)));
      if(D.length)L.push([T[E.b-1].b,T[E.b-1].b,' '+D.map(t=>t.got?s.slice(t.a,t.b):t.o).join(' ')]);for(let q=E.a;q<E.b;q++)if(q!==E.h&&STANY.some(g=>g.test(r(q))&&D.some(t=>g.test(t.r))))L.push([T[q].a,T[q].b,'']);return L},
    /* „frytki były duże”: rozmiar przechodzi przed rzecz. Bez przecinków może należeć do następnej: „kurczak była duża kawa”. */
    duzy=(E,b0,c0,zg)=>{const w0=T[b0].b,m=WIELK.exec(s.slice(w0));if(!m)return null;const k=w0+m[0].length;let n=b0+1,c=k;while(T[n]&&T[n].a<k)n++;
      if(sl(n)&&!/[,.;]/.test(s.slice(k,T[n].a))&&!RODZ[r(b0)].test(r(E.h)))return null;
      let q=n;while(T[q]&&(/^[|i]$/.test(T[q].t)||f(q)&&/^(ale|a)$/.test(r(q))))q++;if(q>n){const e=opis1(q,zg,E.h,1);if(e&&!glowna(e))c=T[e-1].b}
      return s.slice(0,T[E.a].a)+m[1]+' '+s.slice(T[E.a].a,T[c0-1].b)+s.slice(c)},
    /* „rosół, w rosole był makaron” to rosół z makaronem, „pizza, na niej szynka i pieczarki” to pizza z szynką i pieczarkami: rzeczy od k idą za E jako „z … i …” */
    NAPOJ=/^(kaw|herbat|sok|cola|coli|pepsi|wod|piw|win|kompot|lemoniad|kakao|sprit|fant|kefir|maslank)/,
    czesc=(k,n)=>{let h=k;if(T[h]?.t==='A')h++;const x=rzecz(h);if(!x||n&&(NAPOJ.test(r(x.h))||T[x.b]?.t==='p'))return null;let b=x.b;while(sl(b)&&!J.rzecz.has(T[b].s))b++;
      while(!n&&T[b]?.t==='p'&&/^(ze?|bez|na|w)$/.test(r(b))&&rzecz(b+1))b=rzecz(b+1).b;return{b,t:(h>k&&/^(tro(ch|sz)|odrobin|ciut)/i.test(tk(k,h))?'':s.slice(T[k].a,T[x.h].a))+(h>k&&T[k].u&&!/^szt/.test(T[k].u)?T[x.h].o:zCzym(T[x.h].o))+s.slice(T[x.h].b,T[b-1].b)}},
    doloz=(E,c0,k)=>{while(f(k)&&/^(byl[aoy]?|jest|sa|tez|takze|rowniez|jeszcze|tylko|sam|sama|same|glownie|mial[ea]m|mam|dal[ea]m)$/.test(r(k)))k++;
      let g=E.b,z=T[E.h].nar===1,e=k;const L=[];while(g<c0&&(T[g].t==='A'||sl(g)&&!J.rzecz.has(T[g].s)))g++;
      while(g<c0&&(ze(g)||z&&T[g].t==='i'&&T[g+1]?.nar===1)){z=true;g++;if(T[g]?.t==='A')g++;const x=rzecz(g);g=x?x.b:g+1}
      for(let q=k,n=0;;n++){const x=czesc(q,n);if(!x||n&&T[q-1].t==='|'&&T[q].t==='A')break;L.push(x.t);e=x.b;if(!/^[|i]$/.test(T[e]?.t))break;q=e+1}
      return L.length?pisz(c0,e,[T[g-1].b,T[g-1].b,(z?' i ':' z ')+L.join(' i ')]):null},
    /* ostatnia rzecz przed k, ta główna: w „kurczak z ryżem i surówką” kurczak */
    ostatnia=k=>{for(let h=k-1;h>=0;h--)if(glowna(h)&&T[h].nar!==1){let a=faza(h).a-1;if(T[a]?.t==='A')a--;if(T[a]?.t!=='p')return h}return-1};
  for(const t of T)if(t.t==='f'&&t.r==='za'){const m=/^\s*(?:duż|mał|wielk|ogromn|spor)[a-zà-ỹ]*/iu.exec(s.slice(t.b));if(m)t.b+=m[0].length} // „za duży” to jeden opis, a „duży” nie przechodzi na to, co dalej
  // „kurczaka było 200 g, a ryżu 150”, „cola była mała, a frytki duże”: drugie „było” domyślne
  for(let i=1;i<T.length;i++)if(f(i)&&BYL.test(r(i))){let q=prawa(i+1);if(T[i+1]?.t==='A'&&T[rzecz(i+2)?.b]?.t==='A')q=i+1;else{if(T[q]?.t==='|')q++;if(!f(q)||r(q)!=='a')continue}const x=rzecz(q+1),E=x&&gdzie({h:x.h,b:x.h+1},i),ce=x&&x.b>x.h+1,h=ce?x.h:x&&x.b-1,t=E&&s.slice(T[h].b);
    if(t&&(ce||T[x.b]?.t==='A'||/^\s*(duż|mał|średni|wielk|ogromn)/i.test(t)||/^\s+[A-Za-zÀ-ÖØ-ỹ]+\s*([,.;]|$)/u.test(t)&&!glowna(x.b)))return s.slice(0,T[h].b)+(/^\s+[A-Za-zÀ-ÖØ-ỹ]*[yi](?![A-Za-zÀ-ÖØ-ỹ])/u.test(t)?' był':/^\s+[A-Za-zÀ-ÖØ-ỹ]*a(?![A-Za-zÀ-ÖØ-ỹ])/u.test(t)?' była':/^\s+[A-Za-zÀ-ÖØ-ỹ]*e(?![A-Za-zÀ-ÖØ-ỹ])/u.test(t)?' były':' było')+t}
  for(let i=0;i<T.length;i++){
    // „dwa jajka i chleb, nie, trzy jajka”, „dorsz z frytkami i surówką, a nie, to były ziemniaki”: poprawka czegoś, co nie padło jako ostatnie (ostatnie poprawia popraw niżej)
    if(f(i)&&(r(i)==='nie'?!T[i+1]||T[i+1].t==='|'||WROC.test(r(i+1))||r(i+1)==='to'&&BYL.test(r(i+2))||T[i+1].t==='A'&&!/^a$/.test(r(i-1)):WROC.test(r(i))||r(i)==='to'&&BYL.test(r(i+1))&&T[i-1]?.t==='|')){
      let y=i+1;while(T[y]&&(T[y].t==='|'||f(y)&&(r(y)==='nie'?!sl(y+1):PRZED.test(r(y))||BYL.test(r(y)))))y++;const c0=cof(i),y1=prawa(y);let h=y;while(h<y1&&!glowna(h))h++;
      if(h<y1&&c0&&!(T[c0-1].t==='f')&&(T[i+1]?.t!=='A'||T[y].t==='A')){let E=gdzie({h,b:h+1},c0);const g=MIEJSCA.find(g=>g.test(r(h)));
        if(!E&&g){const L=[];for(let q=0;q<c0;q++)if(glowna(q)&&g.test(r(q)))L.push(q);if(L.length===1)E=faza(L[0])}
        let l=c0;while(l>0&&!/^[|ip]$/.test(T[l-1].t))l--;
        if(E&&E.h<l&&(r(i)!=='nie'||T[i+1]?.t!=='A'||ile(E)>=0&&T[E.h].s===T[h].s)){
          if(T.slice(h,y1).some(t=>t.t==='p')||T.slice(y,y1).some(t=>/^czarn/.test(t.r))&&ze(E.b)&&/^(mle|smiet)/.test(r(E.b+1))){while(T[E.b]?.t==='p'&&sl(E.b+1)&&E.b<c0){E.b+=2;while(cecha(E.b))E.b++}}
          if(E.b<=c0)return zam(E,y,y1,c0,y1)}}}
    if(r(i)==='zamiast'){let k=i+1;while(f(k)&&/^t(ych|ego|ej)$/.test(r(k)))k++;if(T[k]?.t==='A')k++;const x=rzecz(k),c0=cof(i),E=x&&gdzie(x,c0);if(!E||E.b>c0)continue;
      let y=x.b;while(f(y)&&!/^(potem|jeszcze|tez|a|ale|zamiast)$/.test(r(y)))y++;if(T[y]?.t==='|'&&zna(y+1))y++;const y1=prawa(y);
      if(y<y1&&T.slice(y,y1).some((t,q)=>zna(y+q)))return zam(E,y,y1,c0,y1);
      let l=i;while(l>0&&!/^[|i]$/.test(T[l-1].t)&&!f(l-1))l--;if(E.b<=l&&l<i&&T.slice(l,i).some((t,q)=>zna(l+q)))return pisz(i,x.b,bezCzego(E));continue} // „z ziemniakami i mizerią, ale frytki zamiast ziemniaków”
    if(r(i)==='nie'&&f(i)){let k=i+1;while(f(k)&&(BYL.test(r(k))||r(k)==='to'||NIEJ.test(r(k))))k++;const je=k>i+1&&NIEJ.test(r(k-1));if(ze(k))k++;const cale=je&&CALE.test(r(k));if(cale)while(f(k)||T[k]?.t==='A'||CALE.test(r(k)))k++;else if(CALE.test(r(k)))continue;const x=rzecz(k),c0=cof(i),E=x&&gdzie(x,c0);if(!E||E.b>c0)continue;if(cale){if(!T[x.b]||/^[|i]$/.test(T[x.b].t))return pisz(c0,x.b);continue} // „nie zjadłem całego chleba”: było go mniej, a nie jeszcze jeden
      
      let y=x.b;if(T[y]?.t==='|')y++;const ale=f(y)&&/^(tylko|ale|lecz|a)$/.test(r(y));if(ale){y++;while(f(y)&&(BYL.test(r(y))||r(y)==='to'))y++}const y1=prawa(y);
      if(ale&&y<y1&&T.slice(y,y1).some((t,q)=>zna(y+q)))return zam(E,y,y1,c0,y1); // „a nie frytki, tylko ziemniaki”
      if(!T[x.b]||/^[|i]$/.test(T[x.b].t)){if(je)return pisz(c0,x.b,bezCzego(E)); // „nie piłem kompotu”
        let l=c0;while(l>0&&T[l-1].t!=='|')l--;let y0=l;while(f(y0)&&(BYL.test(r(y0))||PRZED.test(r(y0))))y0++;const c=cof(l);if(l&&E.b<=c&&y0<c0&&zna(y0)&&T.slice(y0,c0).every(t=>t.t==='w'||t.t==='A'))return zam(E,y0,c0,c,x.b)}continue} // „…, to był indyk, nie kurczak”
    if(f(i)&&/^(w|na)$/.test(r(i))&&/ (niej|nim|nich|srodku|wierzchu)$/.test(nz(tk(i,i+1)))){let a=i;while(f(a-1)&&BYL.test(r(a-1)))a--;const c0=cof(a),h=ostatnia(c0),t=h<0?null:doloz(faza(h),c0,i+1);if(t)return t;continue} // „pizza, była na niej szynka”, „tortilla, a w środku kurczak”
    if(!sl(i))continue;
    if(T[i-1]?.t==='p'){const c0=cof(i-1);if(!/^(we?|na)$/.test(r(i-1))||T[c0-1]?.t==='f')continue;
      if(/^ktor(ej|ym|ych)$/.test(r(i))){const h=ostatnia(c0),t=h<0?null:doloz(faza(h),c0,i+1);if(t)return t;continue} // „pizza, na której była szynka”
      const was=t=>T.slice(0,c0).some(x=>x.t==='w'&&x.s===t),m=wCzym(r(i));if(m&&!was(T[i].s)&&was(m))T[i].s=m;
      const x=rzecz(i),E=x&&gdzie(x,c0);if(!E||E.b>c0)continue;const obok=c0<i-1||E.b===c0;let b=x.b;while(sl(b)&&sl(E.b)&&T[b].s===T[E.b].s&&E.b<c0){b++;E.b++} // „hot dog, w hot dogu była parówka”
      const byl=f(b)&&BYL.test(r(b)),t=(byl||obok&&czesc(b,0))&&doloz(E,c0,b);if(t)return t;if(byl&&obok&&T[b+1])return s.slice(0,T[i-1].a)+s.slice(T[b].b).trimStart();continue}
    const x=rzecz(i);if(!x)continue;let c0=cof(i);const nowa=T[c0-1]?.t==='f'||f(i-1)&&!PRZED.test(r(i-1)),E=nowa?null:gdzie(x,c0); // „na kolację jajka były na miękko”, „potem kawa była z mlekiem”: to już druga
    if(!E||E.b>c0){if(f(x.b)&&BYL.test(r(x.b))&&T[x.b+1]?.t==='p'&&(/^(ze?|bez)$/.test(r(x.b+1))||/^(w|na|po)$/.test(r(x.b+1))&&RODZ[r(x.b)].test(r(x.h)))&&sl(x.b+2))return s.slice(0,T[x.b-1].b)+s.slice(T[x.b].b); // „kawa była z mlekiem” to kawa z mlekiem
      const v=x.b+1,n=v+1;if(r(x.b)==='nie'&&f(v)&&NIEJ.test(r(v))&&!/^byl[ay]?$/.test(r(v))&&!J.glowy.has(r(x.h))&&(!T[i-1]||sep(i-1)||f(i-1))&&!CALE.test(r(n))&&(glowna(n)||f(n)&&r(n)==='tylko'&&T[n+1]))return s.slice(0,T[v].b)+','+s.slice(T[v].b); // „zupy nie zjadłem schabowy z ziemniakami”: bez przecinka to schabowego by nie było
      continue}
    let k=x.b;for(let q=k,y;T[q]?.t==='p'&&(y=rzecz(q+1))&&gdzie(y,c0);){q=y.b;if(f(q)&&BYL.test(r(q)))k=q}if(r(k)==='jednak')k++; // „kurczak z ryżem i kawa, a kurczak z ryżem był suchy”
    if(r(k)==='nie'&&f(k)&&f(k+1)&&/^byl[ay]?$/.test(r(k+1))){const e=opis(k+2,zgod(r(k+1)),E.h),m=WIELK.exec(s.slice(T[k+1].b)),y1=e||prawa(k+2);let q=y1;if(T[q]?.t==='|')q++; // „kurczak nie był duży”: opis, a nie brak kurczaka (o braku mówi się „kurczaka nie było”)
      if(f(q)&&/^(tylko|lecz|ale|a)$/.test(r(q))&&(cecha(q+1)||ze(q+1)))return s.slice(0,T[k].a)+tk(k+1,k+2)+' '+s.slice(T[q+1].a); // „nie był smażony, tylko pieczony”
      return m&&!e?s.slice(0,T[c0-1].b)+s.slice(T[k+1].b+m[0].length):pisz(c0,y1)}
    if(r(k)==='nie'&&f(k)&&f(k+1)&&NIEJ.test(r(k+1))){let y=k+2;if(CALE.test(r(y))){if(!T[y+1]||/^[|i]$/.test(T[y+1].t))return pisz(c0,y+1);continue} // „jajek nie zjadłem wszystkich”
      if(T[y]?.t==='|')y++;const ale=f(y)&&/^(tylko|ale|lecz)$/.test(r(y)),y0=y+1,y1=prawa(y0);
      if(ale&&y0<y1&&T.slice(y0,y1).some((t,q)=>zna(y0+q)))return zam(E,y0,y1,c0,y1); // „ziemniaków nie było, tylko frytki”
      if(sep(k+2)||f(k+2)||glowna(k+2))return pisz(c0,k+2,bezCzego(E));continue} // „kompotu nie było”
    const to=r(k)==='to';if(to)k++;if(!f(k)||!BYL.test(r(k)))continue;const zg=zgod(r(k)),b0=k++;
    {let q=k;while(f(q)&&r(q)!=='niz')q++;if(f(q)&&T[q])return pisz(c0,Math.max(q+1,prawa(q+1)))} // „ryżu było więcej niż warzyw”: porównanie
    {const t=duzy(E,b0,c0,zg);if(t)return t} // „frytki były duże”
    const c2=y=>{let q=y;if(T[q]?.t==='|')q++;if(f(q)&&r(q)==='a')q++;if(f(q)&&r(q)==='nie'){let z=q+1;while(cecha(z))z++;if(z>q+1&&sep(z))return z}return y}, // „…, nie pieczony”
      e=opis(k,zg,E.h);
    if(e&&!(to&&glowna(e)&&!sep(e-1)))return ze(e)||T[e]?.t==='p'&&r(e)==='bez'?pisz(k,e,...zOpisu(E,k,e)):pisz(c0,c2(e),...zOpisu(E,k,e)); // „kurczak był smażony”, „a chleb był świeży”, a „herbata była gorąca z cytryną” to zaraz „herbata była z cytryną”
    while(f(k)&&!/^(nie|a|ale|tylko|zamiast|potem|jeszcze|tez)$/.test(r(k)))k++;
    let y1=prawa(k);if(y1<=k)return pisz(c0,k);
    if(T[k].t==='A'&&sl(k+1)&&!MIEJSCA.some(g=>g.test(r(E.h))&&g.test(r(k+1))))y1=k+1;else if(glowna(k)){let b=rzecz(k)?.b||k+1;while(sl(b)&&!J.rzecz.has(T[b].s))b++;if(sl(b)&&b<y1)y1=b} // „ryżu było 200 g kawa z mlekiem”
    const Y=T.slice(k,y1),c1=c2(y1);
    if(Y[0].t==='A'&&Y.length===1||ze(k)&&Y[1]?.t==='A'&&Y.length===2){const A=ile(E),t=tk(y1-1,y1);return A>=0?pisz(c0,c1,[T[A].a,T[A].b,t]):pisz(c0,c1,[T[E.a].a,T[E.a].a,obok(E.a)+t+' '])} // „ryżu było 200 g”
    if(Y[0].t==='p'){while(r(k)==='bez'&&T[y1]?.t==='i'&&sl(y1+1)&&UJETE.test(r(y1+1))&&T[y1+2]?.t!=='A')y1+=2; // „kawa była bez mleka i cukru”
      const L=[];if(r(k)==='bez')for(let q=E.b;q<c0&&!/^[|A]$/.test(T[q].t)&&!f(q);q++)if(sl(q)&&T.slice(k,y1).some(t=>t.t==='w'&&t.s===T[q].s))L.push(bezCzego(faza(q)));
      if(L.length)return pisz(c0,Math.max(c1,y1),...L); // „kawa z mlekiem i cukrem, kawa była bez cukru”
      if(ze(k)){if(ze(E.b)&&sl(E.b+1)&&(T[k+1]?.nar!==1&&T[E.b+1].nar!==1||MIEJSCA[1].test(r(k+1))&&MIEJSCA[1].test(r(E.b+1))))return pisz(c0,c1,[T[E.b].a,T[E.b+1].b,tk(k,y1)]); // „surówka z kapusty, surówka była z marchewki”
        if(T[E.h].s!=='zup')for(let q=E.h+1;q<E.b;q++)if(!STANY.some(g=>g.test(r(q)))||/^czarn/.test(r(q))&&/^mlek/.test(r(k+1)))L.push([T[q].a,T[q].b,''])} // „pierogi ruskie, a nie, pierogi były z mięsem”
      let g=E.b;if(r(k)==='bez')while(ze(g)&&sl(g+1)&&g+1<c0){g+=2;while(cecha(g)&&g<c0)g++} // „kawa z mlekiem bez cukru”, a nie „kawa bez cukru z mlekiem”
      return pisz(c0,Math.max(c1,y1),[T[g-1].b,T[g-1].b,' '+tk(k,y1)],...L)}
    if(zna(k)&&!cecha(k))return zam(E,k,y1,c0,c1); // „ryba to był dorsz”
    if(!Y.some((t,q)=>zna(k+q)))return pisz(c0,c1)} // „kurczak był pyszny”: nic nowego, więc nie drugi kurczak
  /* to samo, gdy rzecz pada pierwszy raz („kebab był zimny”, „herbata była zielona”) albo gdy nikt jej nie powtarza („kurczak z ryżem, był suchy”) */
  for(let i=0;i<T.length;i++)if(f(i)&&BYL.test(r(i))){const zg=zgod(r(i));let z=i,to=0,nie=0;while(f(z-1)&&/^(to|tez|nie|jednak|nawet)$/.test(r(z-1))){z--;if(r(z)==='to')to=1;if(r(z)==='nie')nie=1}
    let h=z-1;while(h>0&&sl(h)&&!glowna(h)&&sl(h-1))h--;if(h>=0&&(!sl(h)||!glowna(h)))h=-1;if(h>=0&&T[h].nar===1)h=ostatnia(z); // w „kurczak z ryżem był suchy” suchy jest kurczak
    const E=h<0?null:faza(h);if(E&&!nie){const t=duzy(E,i,z,zg);if(t)return t}
    const e=E?opis(i+1,zg,h):opis1(i+1,zg,-1);if(to&&E&&!nie&&E.b===i-1&&OGOL.test(r(h))&&glowna(e||i+1))return s.slice(0,T[E.a].a)+s.slice(T[i].b).trimStart();if(!e)continue;
    if(nie&&E){let q=e;if(T[q]?.t==='|')q++;if(f(q)&&/^(tylko|lecz|ale|a)$/.test(r(q))&&(cecha(q+1)||ze(q+1)))return s.slice(0,T[z].a)+tk(i,i+1)+' '+s.slice(T[q+1].a)} // „zupa nie była pomidorowa, tylko ogórkowa”
    if(glowna(e)&&!sep(e-1)&&(E?to||wariant(e,e-1)&&!wariant(h,e-1):RODZ[r(i)].test(r(e))))continue; // „była świeża bułka”, „ryba to był smażony dorsz”
    if(E)return pisz(z,e,...nie?[]:zOpisu(E,i+1,e));
    if(sl(e)&&RODZ[r(i)].test(r(e)))continue;const c0=cof(z),o=ostatnia(c0);return c0?pisz(c0,e,...o<0||nie?[]:zOpisu(faza(o),i+1,e)):s.slice(T[e-1].b).replace(/^[\s,;]+/,'')}
  return null}
/* „piwo i jeszcze jedno”, „kawa, a potem druga”: to samo jeszcze raz */
function znowu(T){const kr=i=>!T[i]||/^[|i]$/.test(T[i].t);
  for(let i=2;i<T.length;i++){const t=T[i];if(!kr(i+1)||!(t.t==='f'&&/^(drug(a|i|ie)|trzeci[ae]?)$/.test(t.r)||t.t==='A'&&t.n===1&&!t.m&&!t.u&&T[i-1].t==='f'))continue;
    let a=i;while(a>0&&T[a-1].t==='f')a--;if(!a||!kr(a-1))continue;let e=a-1;while(e>0&&kr(e-1))e--;let l=e;while(l>0&&(!kr(l-1)||T[l-1].t==='i'&&T[l].nar===1))l--;const P=T.slice(l,e).filter(t=>t.t!=='f').map(t=>t.t!=='A'||t.m?t:{...t,n:1});
    if(P.some(t=>t.t==='w')){T.splice(a,i+1-a,...P);i=a+P.length-1}}}

/* „jajka i chleb”, „bułki z serem”, „banany”: kto mówi w liczbie mnogiej, zjadł co najmniej dwa, a bez liczby liczyło się jedno. Tylko tam, gdzie liczba mnoga nie jest nazwą dania
   („kotlety z ziemniakami”) ani dopełniaczem („napiłem się kawy”), i nie wtedy, gdy ktoś ma już swoją porcję. */
const PARA=WZ(/^(jajka|jaja|jajeczka|tosty|grzanki|bulki|buleczki|kajzerki|grahamki|rogale|rogaliki|croissanty|paczki|drozdzowki|batony|batoniki|wafelki|wafle|jablka|banany|mandarynki|gruszki|brzoskwinie|nektarynki|pomarancze)$/);
/* „kawa albo herbata”, „ryż lub kasza”: zostaje pierwsze, a drugie podsuwa się pod „sprawdź, czy o to chodzi” */
function albo(T,J){const zna=t=>t?.t==='w'&&!t.bez&&!!trafienia({...t,traf:undefined},J);
  for(let i=0;i<T.length;i++){if(!/^(albo|lub|czy|ewentualnie|wzglednie)$/.test(T[i].r||''))continue;let e=i+1;while(T[e]?.t==='f')e++;if(T[e]?.t==='A')e++;const y=e;while(T[e]?.t==='w')e++;
    if(e===y){if(!T[e]||/^[|i]$/.test(T[e].t))T.splice(i--,e-i-1);continue} // „pizza czy coś”, „2 kawy albo 3”
    if(!i){T.splice(i--,1);continue}let k=i-1;while(k>0&&T[k-1].t==='w')k--;if(!T.slice(k,i).some(zna)||!T.slice(y,e).some(zna))continue;
    T[i-1]={...T[i-1],albo:{r:T.slice(y,e).map(t=>t.r).join(' ')}};T.splice(i--,e-i-1)}}
/* ---------- słowa z opakowania ----------
   „Łosoś filet ze skórą”, „pieprz czarny mielony”, „mleko świeże 2%”, „ryż do sushi”, „jajka rozmiar M”: opis rzeczy, która już padła, a nie następna rzecz.
   Słowa z całej nazwy z listy (cale) zostają, a nazwa z historii wygrywa z zamianą. Zdania z oczekiwanym wynikiem: tests/etykiety.txt */
const RYBA=/^(losos|dorsz|mintaj|halibut|tilapi|pstrag|sandacz|morszczuk|mirun|sledz|makrel|fladr|okon|szczupak|karp|tunczyk|plamiak|pang[aei]|turbot|dorad|labraks|szprot|sardyn|ryb[aeyi])/,PTAK=/^(kurcza|kura$|kury$|indyk|drob)/,
  MIELE=/^(pieprz|kmin|siemi|lnian|len$|kaw[aey]$|orzech|migdal|papryk|kurkum|cynamon|imbir|galk|kolendr|kardamon|gozdzik|slonecznik|sezam|chia$|chil+i|ostropest|czarnuszk|gorczyc|pistacj)/,
  DO_CZEGO=[[/^ryz/,/^(sushi|risott|pael|mleka|deser|golab)/],[/^mak[aie]$/,/^(pizz|ciast|chleb|wypiek|nalesnik|pierog|makaron|pieczen)/],[/^(przypraw|marynat|panier)/,/^(?!smaku)/],[/^mieszank/,/^(zup|salat|wypiek|chleb|mies|pizz)/],[/^makaron/,/^(zup|rosol|spag|lasag|zapiek|salat)/],[/^(ser|mozzarel)/,/^(pizz|zapiek|grill|tost|sernik|smaz|posyp|burger|hamburg)/],[/^(mlek|mlecz|smiet)/,/^(kaw|zup|sos|ubij|salat|mizer|spien)/],[/^(sos|dressing|dip|olej)/,/^(pizz|salat|kebab|grill|kurcza|mies|spag|lod|deser|smaz|fryt|nachos|tortil|burger|hamburg)/]],
  OWOCOWE=WZ(/^(wisni|brzoskwini|malin|jagod|truskawk|morel|ananas|borowk|poziomk|gruszk|jablk|sliwk|porzeczk|zurawin|jezyn|czeresni|marakuj)ow|^(lesn|egzotyczn|tropikaln)/);
const WARZ_P=/^(fasol|socze|cukini|papryk|pomidor|baklaz|batat|dyni|march[ew]|brokul|szpinak|groch|grosz|burak|pieczar|grzyb|oliw|tofu|slonecz|warzyw)/,SMAK_1=WZ(/^(malina|truskawka|jagoda|wisnia|borowka|poziomka|porzeczka|jezyna|morela|marakuja|aronia|zurawina|wanilia|mieta|marchew(ka)?|burak|imbir|seler)$/),SMAK_L=/^(mango|brzoskwinia|ananas|banan|kiwi|jablko|gruszka|pomarancza|grejpfrut|cytryna|limonka|arbuz|melon|granat|sliwka|kokos|pigwa|rabarbar)$/, // pojedyncza „truskawka” to smak, bo je się truskawki; „banan” bywa osobno
  CHIPS_S=/^(papryk|cebul|zielon|fromage|serow|bekon|boczek$|smietan|solon|sol$|ocet$|chil|salsa|ketchup|kebab|grzyb|kurk|ostr|pikant|ser$|szynka$|pomidor|koper|jalap|barbecue|bbq|pieczon|zeberk|max$|strong|karbowan)/,
  SMAK_N=/^(mango|trusk|malin|jagod|brzoskw|wisni|borow|banan|ananas|maraku|poziom|czeres|grusz|jabl|kokos|wanili|czekolad|morel|sliw|grejp|pomarancz|cytryn|limonk|melon|arbuz|mieta|lesn|owoc)/;
function opakowanie(T,J,src){
  const r=i=>T[i]?.t==='w'&&!T[i].cale?T[i].r:'',z=i=>T[i]?.t==='p'&&PO_Z.test(T[i].r),slowo=(t,r,x)=>({...t,t:'w',r,o:r,s:stem(r),s2:'',traf:undefined,cale:undefined,opc:false,nar:0,...x}),
    do_=(i,k)=>{T[k].a=Math.min(T[k].a,T[i].a);T[k].b=Math.max(T[k].b,T[i].b);T.splice(i,1)}, // opis wchodzi do rzeczy, którą opisuje
    wyrzuc=(i,n)=>{if(T[i-1])T[i-1].b=Math.max(T[i-1].b,T[i+n-1].b);T.splice(i,n)},
    razem=(i,k,co=()=>true)=>{if(!T[i]?.s||!T[k]?.s)return false;const A=trafienia({...T[i],traf:undefined},J),B=A&&trafienia({...T[k],traf:undefined},J);if(B)for(const[c,x]of A){const y=B.get(c);if(y&&y.k!==x.k&&co(c))return true}return false},moje=c=>c.f.rc||c.f.fav,zSmakiem=g=>c=>moje(c)||(!/ greck/.test(c.n)||T.slice(g,g+4).some(t=>/^greck/.test(t.r)))&&c.n.startsWith(r(g).slice(0,5)),
    poczatek=i=>{while(i>0&&(T[i-1].t==='w'||T[i-1].t==='p'))i--;return i}; // pierwsze słowo tej samej rzeczy
  zPaczki(T,{slowo,razem,trafia:t=>!!trafienia({...t,traf:undefined},J)});
  for(let i=0;i<T.length;i++){const w=r(i),sm=k=>T[k]?.t==='w'&&T[k].nar!==1&&SMAK_N.test(T[k].r),smak=k=>{if(!sm(k))return false;if(!/^(banan|jabl|grusz|pomarancz)/.test(T[k].r))return true;while(sm(k))k++;return T[k]?.t==='A'&&T[k].n*T[k].m>=250}; // cały banan bywa osobno, ale nie waży 330 ml
    if(T[i].t==='w'&&/^(pitn|smakow)/.test(T[i].r)&&i&&smak(i+1)){const g=T[poczatek(i)].r;if(/^(jogurt|kefir|maslan|skyr|serek|wod(?!k))/.test(g)){while(smak(i+2))wyrzuc(i+2,1);
      if(g[0]==='j')T[i+1]=slowo(T[i+1],'owocowy');else{wyrzuc(i+1,1);if(/^[km]/.test(g))T[i]=slowo(T[i],'owocow'+T[i].r.slice(4))}continue}} // „skyr pitny mango 330 ml”, „woda smakowa cytryna”: smak, a nie owoc
    /* „tonik zero”, „oranżada bez cukru”, „energetyk zero”: napój bez cukru, a nie zwykły i do tego cola zero */
    if(/^(tonik|oranzad|mirind|lemoniad)/.test(T[i].r)&&!z(i-1)){const k=i+1,b=T[k]?.r==='bez'&&/^cukr/.test(r(k+1))?2:/^(zero|light)$/.test(r(k))?1:0;if(b){const e=T[k+b-1],y=T[i];T.splice(i,1+b,slowo(y,'napoj'),slowo(y,'gazowany'),{...e,t:'p',r:'bez',o:'bez'},slowo(e,'cukru',{bez:true}));i+=3;continue}}
    if(/^mrozon/.test(r(i-1))&&/^herbat/.test(w)||/^mrozon/.test(w)&&/^herbat/.test(r(i-1))){const k=i+1,b=T[k]?.r==='bez'&&/^cukr/.test(r(k+1))?2:/^(zero|light)$/.test(r(k))?1:0;if(b){T[i-1]=slowo(T[i-1],'ice');T[i]=slowo(T[i],'tea');T.splice(k,b,slowo(T[k+b-1],'zero',{bez:0}));i++;continue}}
    if(w==='zero'&&/^tonik/.test(T[i-1]?.r)&&z(i-2)){wyrzuc(i--,1);continue}
    if(/^(zero|light)$/.test(w)&&/^(energety|izoton|gazowan)/.test(r(i-1))){const e=T[i];T.splice(i,1,{...e,t:'p',r:'bez',o:'bez'},slowo(e,'cukru',{bez:true}));i++;continue}
    if(!w){
      if(T[i].t==='A'&&T[i].u==='kawałek'&&RYBA.test(r(i-1))&&T[i+1]?.r==='w'){T.splice(i--,1);continue} // „tuńczyk kawałki w oleju”
      if(T[i].t==='p'&&T[i].r==='bez'&&/^cukr/.test(r(i+1))&&i&&T[i-1].t==='w'&&!T[i-1].cale&&!/^(gazowan|energety|izoton)/.test(T[i-1].r)&&(T[i-1].r==='tea'||/^mrozon/.test(T[i-1].r)||!trafienia({...T[i-1],traf:undefined},J))){T.splice(i,2,slowo(T[i+1],'zero',{a:T[i].a,bez:0}));continue} // „red bull bez cukru” w bazie nazywa się „zero”
      if(z(i)&&i&&T[i-1].t==='w'&&(/^patelni/.test(T[i-1].r)&&/^ziemniak/.test(r(i+1))||/^surowk/.test(T[i-1].r)&&/^bura/.test(r(i+1))&&!/^(cebul|ogor|por[ay]?$|jabl|chrzan|kapust|seler|march|papryk|pomidor|rzodk|czosn|kukuryd|salat|ruk|ananas|fasol|grosz)/.test(/^[|i]$/.test(T[i+2]?.t)?T[i+3]?.r:T[i+2]?.r))){if(T[i-1].r[0]==='p')wyrzuc(i--,2);else{T.splice(i-1,3,slowo(T[i-1],'buraczki',{nar:T[i-1].nar}),slowo(T[i+1],'tarte'))}continue} // ziemniaki są już w „warzywach na patelnię z ziemniakami”
      if(z(i)&&i&&T[i-1].t==='w'&&/^sola$/.test(r(i+1))){let n=2;while(/^(morsk|himal|klodaw|rozow|grubo)/.test(r(i+n)))n++;wyrzuc(i--,n);continue} // „wafle ryżowe z solą morską 20 g”
      if(T[i].t==='f'&&T[i].r==='do'&&r(i+1)&&T[i-1]?.t==='w'){const g=r(poczatek(i-1)),d=DO_CZEGO.find(d=>d[0].test(g));if(d&&d[1].test(r(i+1))){let n=2;if(/(ych|ich|ej|ego)$/.test(r(i+n))&&PRZYM.test(r(i+n)))n++;while(T[i+n]?.t==='i'&&/^(przyp|maryn)/.test(g)&&/^(ryb|mies|drob|warzyw|salat|kurcza|ziemnia|zup|grill)/.test(r(i+n+1)))n+=2;wyrzuc(i--,n)}continue} // „ryż do sushi”, „przyprawa do mięs i ryb”
      if(T[i].t==='p'&&i&&(z(i)||T[i].r==='bez')&&/^(skor[ay]$|skork|osci$)/.test(r(i+1))&&T.slice(poczatek(i-1),i).some(t=>RYBA.test(t.r))){wyrzuc(i--,2);continue} // „łosoś filet ze skórą”
      if(T[i].t==='p'&&T[i].r==='w'&&i&&T[i-1].t==='w'&&!T[i-1].cale){const n=r(i+1),g=T.slice(poczatek(i-1),i);
        if(/^(pomidorach|pomidorze|tomacie)$/.test(n)&&g.some(t=>RYBA.test(t.r)))T.splice(i+1,1,slowo(T[i+1],'sosie'),slowo(T[i+1],'pomidorowym')); // „makrela w pomidorach”
        else if((n==='oleju'||/^gleboki/.test(n)&&r(i+2)==='oleju')&&g.some(t=>/^(smazon|frytk|frytow|pacz[ek])/.test(t.r)))wyrzuc(i--,n==='oleju'?2:3);
        else if(/^platk/.test(n)&&/^migdal/.test(r(i-1))){T.splice(i-1,3,slowo(T[i-1],'platki',{nar:T[i-1].nar}),slowo(T[i+1],'migdalowe'));i--}
        else if(/^(occie|zalewie)$/.test(n)&&g.some(t=>/^sledz/.test(t.r)))T.splice(i,/^octow/.test(r(i+2))?3:2,slowo(T[i+1],'marynowany')); // „śledź w occie”
        else if(/^(kawalkach|kawaleczkach|plastrach|platach|calosci)$/.test(n)&&g.some(t=>RYBA.test(t.r)))wyrzuc(i--,2); // „tuńczyk w kawałkach w sosie własnym”
        else if(n==='rosole'&&/^flak/.test(T[i-1].r)||/^kostc/.test(n)&&/^twarog/.test(T[i-1].r))wyrzuc(i--,2)}
      continue}
    // mielone bywa nie tylko mięso: „kawa mielona”, „łyżka mielonego siemienia”
    if(/^mielon(y|a|e|ego|ej|ych|ym|ymi)$/.test(w)){if(/^(mies|kotlet|wolowin|wieprzowin|szynk|klops|pulpet)/.test(T[i-1]?.r||'')){if(/^(szynk|lopatk|karkowk)a$/.test(r(i+1)))T.splice(i+1,0,{...T[i+1],t:'|',r:',',s:'',b:T[i+1].a});continue} // „100 g mięsa mielonego szynka”: dwie rzeczy
      let p=i-1;while(p&&!MIELE.test(r(p))&&PRZYM.test(r(p))&&r(p-1))p--;const k=MIELE.test(r(p))&&przyRzeczy(w,r(p))?p:MIELE.test(r(i+1))&&przyRzeczy(w,r(i+1))&&!(/ego$/.test(w)&&J.glowy.has(r(i+1)))?i+1:-1;
      if(k>=0){if(!razem(i,k,c=>!/^(mies|kotlet)/.test(c.n)))do_(i--,k);continue}
      const ptak=/^(indyk|kurcza|szynk|lopatk|karkow)/,q=ptak.test(r(i+1))&&przyRzeczy(w,r(i+1))?i+1:ptak.test(r(i-1))&&T[i-1].t==='w'&&przyRzeczy(w,r(i-1))?i-1:-1,g=k=>T[k]?.t==='A'&&!!T[k].m;
      if(q>=0){const a=Math.min(i,q),t=T[a],x=T[q];T.splice(a,2,slowo(t,'mieso',{nar:t.nar}),slowo(T[i],'mielone'),{...t,t:'p',r:'z'},slowo(x,/^indyk/.test(x.r)?'indyka':/^kurcz/.test(x.r)?'kurczaka':/^szynk/.test(x.r)?'szynki':/^lopatk/.test(x.r)?'lopatki':'karkowki'));i=a+3}
      else if(/^mielon(e|ego)$/.test(w)&&z(i+1)&&/^(indyk|kurcza|szynk|lopatk|karkow|wolowin|wieprz|cielec|drob)/.test(r(i+2))&&!/^mies/.test(r(i-1))&&(g(i-1)||g(i+3)||g(i+4))){T.splice(i,0,slowo(T[i],'mieso',{nar:T[i].nar}));i++} // „mielone z indyka 200 g” to mięso, a „mielone z indyka i ziemniaki” kotlety
      continue}
    if(/^wieprz/.test(w)&&/^(lopatk|szynk|karkow)/.test(T[i-1]?.r||'')&&/^mies/.test(T[poczatek(i-1)].r)){do_(i--,i);continue} // „mięso mielone z łopatki wieprzowej”
    if(/^(piers|filet|mies)/.test(w)&&z(i-1)&&i>1){let q=z(i+1)?i+2:i+1;if(PTAK.test(r(q))&&/^(filet|nugget|strips|parow|szaszl|kabanos|kebab|burger|szynk|pasztet|poledwic|polent|kielbas)/.test(r(poczatek(i-2)))){T[q].nar=T[i].nar;T.splice(i--,q-i-1);continue}} // „nuggetsy z piersi kurczaka”, „parówki z fileta z indyka”
    if(/^(filet|kawalk|rozdrobn|podwedz|plat(y|ow)$|tusz)/.test(w)&&i&&!(w[0]==='f'&&z(i+1)&&!/^sk/.test(r(i+2)))){let p=i-1;while(p&&!RYBA.test(r(p))&&PRZYM.test(r(p))&&r(p-1))p--;
      if(RYBA.test(r(p))&&!razem(i,p)||w[0]==='f'&&/^(kurczak|indyk)$/.test(r(i-1))&&T[i-2]?.t!=='p'){do_(i--,p);continue}} // „łosoś filet”, „tuńczyk kawałki w oleju”, „kurczak filet 150 g”
    if(/^(filet|plat)y$/.test(w)&&/^sledziow/.test(r(i+1))){T.splice(i,2,slowo(T[i],'sledz',{b:T[i+1].b,nar:T[i].nar}));continue}
    if(w==='uht'||/^(swiez|pasteryz|mikrofiltr)/.test(w)){const p=/%$/.test(r(i-1))?i-2:i-1,k=/^(mlek|smietan)/.test(r(p))?p:w!=='uht'&&/^mlek/.test(r(i+1))&&!/^kokos/.test(r(i+2))?i+1:-1;if(k>=0){do_(i--,k);continue}} // „mleko świeże 2%” to nie kokosowe
    if(/^(typu?|stylu)$/.test(w)&&/^greck/.test(r(i+1))){let a=i;if(T[a-1]?.t==='p')a--;if(/^naturaln/.test(r(a-1))&&/^jogurt/.test(r(a-2)))a--;T.splice(a,i+2-a,slowo(T[i+1],'grecki'));i=a;continue}
    if(/^typu?$/.test(w)&&i&&/^mak/.test(r(poczatek(i-1)))&&!(J.post.get('typ')||[]).some(x=>x.c.n.startsWith(T.slice(poczatek(i-1),i).map(t=>t.r).join(' ')+' typ '+T[i+1]?.n))){const n=T[i+1]?.t==='A'&&!T[i+1].m&&!T[i+1].u&&T[i+1].n>=400?2:1;wyrzuc(i--,n);continue} // „mąka pszenna typ 450 100 g”
    if(/^(typ|rozmiar|rozm|klas[ay]|wielkosc)$/.test(w)&&/^(xl|[sml])$/.test(r(i+1))&&T.slice(poczatek(i-1),i).some(t=>/^jaj/.test(t.r))){wyrzuc(i--,2);continue}
    if(/^jaj/.test(w)&&T[i+1]?.t==='A'&&T[i+1].m===1000&&T[i+1].n<=30)T[i+1]={...T[i+1],m:0}; // „jajka 3 L”: trzy duże, a nie trzy litry
    if(/^(xl|[sml])$/.test(w)&&T.slice(poczatek(i-1),i).some(t=>/^jaj/.test(t.r))){wyrzuc(i--,1);continue} // „dwa jajka L”
    if(/^ser(a|em|y)?$/.test(w)&&/^twarogow/.test(r(i+1))){T.splice(i,2,slowo(T[i],'twarog',{b:T[i+1].b,nar:T[i].nar}));continue}
    if(/^(klin(ek|ka)?|krajank[ai]|kostka)$/.test(w)&&/^twarog/.test(r(i-1))){do_(i--,i);continue}
    if(/^smak(u|iem)?$/.test(w)&&i>1&&T[i-1].r==='o'){const g=poczatek(i-2),k=i+1,s=r(k);let n=s?1:0;const wod=/^wod(a|e|y|ka mineralna)$/.test(T[i-2].r)&&!T[i-2].cale;if(s&&r(k+1)&&(/(ego|ej|ych)$/.test(s)||src[T[k].b]==='-'))n++; // „o smaku cola”, „o smaku słonego karmelu”
      if(s&&(PRZYM.test(s)&&razem(g,k,zSmakiem(g))||/^(jogurt|kefir|maslan)/.test(r(g))&&OWOCOWE.test(s))){T.splice(i-1,2);T[i-1].nar=0;i-=2}else if(wod){T[i-1]=slowo(T[i-1],'smakowa');wyrzuc(i,n+1);i--}else{wyrzuc(i-1,n+2);i-=2}continue}
    if(/^sok/.test(w)){let p=0,o=0;for(let k=i+1;k<i+4&&r(k);k++)if(r(k)==='100%')p=k;else o=o||k;if(p){do_(p,p-1);T[i].sto=1;if(o>p)o--;if(o&&!SMAK_1.test(r(o))&&!SMAK_L.test(r(o))&&/^(?!.*(ow|an)(y|ego|ym)$)/.test(r(o))&&(SOKI.some(x=>x[0].test(r(o)))||NASOK.test(r(o))))T.splice(o,0,{...T[o],t:'p',r:'z',b:T[o].a})}if(/^multiwit/.test(r(i+1)))T[i+1]=slowo(T[i+1],'wieloowocowy');else if(/^marchewkow/.test(r(i+1)))T[i+1]=slowo(T[i+1],'marchwiowy')} // „sok 100% jabłko” to sok z jabłek, a nie sok i jabłko
    if(/^(sok|napoj|lemoniad|smoothie|jogurt|skyr|kefir|maslank|serek)/.test(w)||w==='tea'&&r(i-1)==='ice'||/^mrozon/.test(w)&&/^herbat/.test(r(i-1))){const mlk=/^(jogurt|skyr|kefir|maslank|serek)/.test(w);let p=i+1;if(/^(homogen|niegaz|gazowan)/.test(r(p)))p++;let k=p,s1=0;while(T[k]?.t==='w'&&T[k].nar!==1&&!(mlk&&/^(marchew|burak|seler)/.test(r(k)))&&(SMAK_1.test(r(k))||SMAK_L.test(r(k)))){if(SMAK_1.test(r(k)))s1++;k++}
      const ml=!mlk&&T[k]?.t==='A'&&/\d\s*(ml|l|litr\S*)$/i.test(src.slice(T[k].a,T[k].b));
      if(k>p&&(s1||ml||T[i].sto)&&!(w==='serek'&&p===i+1)&&!razem(i,p,moje)){const W=T.slice(p,k).map(t=>t.r),x=T[p],sk=W.map(u=>SOKI.find(q=>q[0].test(u))).find(Boolean); // „skyr malina”, „sok jabłko mięta 250 ml”: smak, a nie jeszcze owoce
        const n=/^sok/.test(w)?W.some(u=>/^march/.test(u))?'marchwiowy':W.length>1?'wieloowocowy':sk&&sk[1]:/^nap/.test(w)?'owocowy':!mlk?'':/^wani/.test(W[0])&&!W[1]&&/^s/.test(w)?'waniliowy':w==='serek'?'':W[0]==='truskawka'&&!W[1]&&w[0]==='j'?'truskawkowy':/^masl/.test(w)?'owocowa':'owocowy';
        if(n){while(k-->p+1)wyrzuc(k,1);T[p]=slowo(x,n)}else if(/^sok/.test(w))T.splice(p,0,{...x,t:'p',r:'z',b:x.a});else while(k-->p)wyrzuc(k,1)}continue}
    if(/^napoj/.test(w)&&/^(wieloowoc|multiwit|multiowoc)/.test(r(i+1))){T[i+1]=slowo(T[i+1],'owocowy');continue}
    if(/^(lays?|pringles\w*|crunchips|doritos|cheetos|chipsletten|chio)$/.test(w)){let k=i+1;if(w==='lay'&&T[k]?.r==='s')k++;const p=k;if(T[k]?.t==='|')k++;while(T[k]?.t==='w'&&T[k].nar!==1&&CHIPS_S.test(T[k].r))k++;if(k>p&&T[k-1].t==='w'){const q=T[k-1].b;T.splice(p,k-p);T[p-1].b=q}continue} // „chipsy lay's zielona cebulka 140 g”: smak, a nie cebulka
    if(/^mix(u|em)?$/.test(w)&&/^(orzech|bakali)/.test(r(i+1))){T[i]=slowo(T[i],'mieszanka',{nar:T[i].nar});continue}
    if(/^kielk/.test(w)&&/^(brokul|rzodkiew|slonecz|jarmuz|pora?$|burak|gorczyc)/.test(r(i+1))&&!razem(i,i+1)){wyrzuc(i+1,1);continue}
    if(/^(bbq|barbecue)$/.test(w)&&i&&!/^sos/.test(r(i-1))&&/^(zeber|skrzyd|kurcza|indyk|udk|podudz|burger|kielbas|karkow|boczek|szynk|chips|czips|chrupk|orzeszk|stripsy|nugg)/.test(r(poczatek(i-1)))&&!razem(poczatek(i-1),i)){do_(i--,i);continue} // „żeberka bbq 300 g”: marynata, a nie 300 g sosu
    if(/^krewet/.test(w)&&/^(bial|tygrys|krolew|koktajl|argent|vannam|obran)/.test(r(i+1))&&!razem(i,i+1)){wyrzuc(i+1,1);i--;continue} // „krewetki białe” to nie biała kiełbasa
    if(/^topion/.test(w)&&/^ser/.test(r(i-1))&&/^(cheddar|gouda|ementaler|emmentaler|edamsk|smietank|kremow)/.test(r(i+1))&&!razem(i,i+1)){wyrzuc(i+1,1);continue}
    if(/^wysp/.test(w)&&T[i-1]?.t==='A'&&T[i-1].n===1000&&/^(sos|dressing)/.test(r(i-2))){T[i-1]=slowo(T[i-1],'tysiaca');continue}
    if(/^jednolit/.test(w)&&i&&RYBA.test(r(poczatek(i-1)))){do_(i--,i);continue}
    if(/^makaron/.test(w)&&r(i+1)==='ramen'){wyrzuc(i+1,1);continue}
    if(/^past/.test(w)&&r(i+1)==='miso'){do_(i--,i+1);continue}
    if(/owo$/.test(w)&&OWOCOWE.test(w)&&/^(jogurt|kefir|maslan)/.test(r(poczatek(i)))&&i){do_(i--,i);continue} // „malinowo-truskawkowy”
    if(OWOCOWE.test(w)&&/^(jogurt|kefir|maslan)/.test(r(poczatek(i)))&&!razem(poczatek(i),i,zSmakiem(poczatek(i)))){T[i]=slowo(T[i],'owocow'+/(ego|ej|ych|ymi?|imi?|y|a|e|i)$/.exec(w)[0]);continue}
    if(/^herbat/.test(r(i-1))&&PRZYM.test(w)&&!/^(herbat|slod)/.test(w)&&!SAMO.test(w)&&!J.rzecz.has(T[i].s)&&przyRzeczy(w,r(i-1))&&!razem(i-1,i)){do_(i--,i);continue} // „kubek herbaty owocowej” to nie zupa owocowa
    if(/^(wpc|wpi|whey)$/.test(w)&&/^protein$/.test(r(i+1)))do_(i+1,i); // „whey protein”
    if(/^(wpc|whey)$/.test(w)&&/^i[zs]olat/.test(r(i+1))){T[i]=slowo(T[i],'odzywka',{nar:T[i].nar});T[i+1]=slowo(T[i+1],'izolat');continue} // „wpc izolat”
    if(w==='whey')T[i]=slowo(T[i],'wpc');
    if(/^(wpc|wpi|whey)$/.test(w)&&!T.slice(poczatek(i),i).some(t=>/^(bialk|odzywk|szejk|shake)/.test(t.s))){if(/^bialk/.test(r(i+1)))[T[i],T[i+1]]=[T[i+1],T[i]];else{T.splice(i,0,slowo(T[i],'odzywka',{nar:T[i].nar}));i++}continue} // „miarka wpc” to odżywka, a „białko wpc” liczy się raz
    if(/^cielec/.test(w)&&/^parow/.test(r(i-1))&&przyRzeczy(w,r(i-1))){do_(i--,i);continue} // „parówki cielęce” to parówki, a nie jeszcze kotlet
    if(/^chleb/.test(w)&&/^chrupk(i|iego|im)$/.test(r(i+1))&&!/^kukur/.test(r(i+2))){T[i]=slowo(T[i],'pieczywo',{nar:T[i].nar});T[i+1]=slowo(T[i+1],'chrupkie');i++;continue}
    if(/^chrupk(ie|iego|im)$/.test(w)&&/^pieczyw/.test(r(i+1))){[T[i],T[i+1]]=[T[i+1],T[i]];i++;continue}
    if(/^warzywn(a|ej|y)$/.test(w)&&(/^(zup|krem)/.test(r(i-1))||w==='warzywna'&&T[i-1]?.t!=='w')){if(/^krem/.test(r(i-1))){if(/^zup/.test(r(i-2)))T.splice(--i,1);else T[i-1]=slowo(T[i-1],'zupa',{nar:T[i-1].nar})}T[i]=slowo(T[i],'jarzynowa',{nar:T[i].nar});continue} // „zupa warzywna” to jarzynowa
    if(/^kotlet/.test(w)&&/^(warzywn|roslinn|wegan|wege)/.test(r(i+1))){T[i]=slowo(T[i],'burger',{nar:T[i].nar});continue}
    if(/^wedzon(a|ej|e|ych)$/.test(w)){for(let k=poczatek(i);r(k);k++)if(/^piers/.test(r(k))&&[1,2].some(d=>PTAK.test(r(k+d)))){T[k]=slowo(T[k],'filet',{nar:T[k].nar});T[i]=slowo(T[i],'wedzony');break}continue} // „pierś z indyka wędzona” to wędlina
    if(/^budyn/.test(w)&&/^(protein|bialkow|wysokobialk)/.test(r(i+1))){T[i]=slowo(T[i],'pudding',{nar:T[i].nar});continue}
    if(/^(protein|bialkow|wysokobialk|wpc|wpi|whey|izolat)/.test(r(i-1))&&/^(czekolad|wanili|trusk|orzech|karmel|kokos|banan|malin|jagod|ciastecz|kaw|pistacj|cytryn|wisni)ow/.test(w)&&!razem(i-1,i)){do_(i--,i);continue} // „baton proteinowy czekoladowy”: smak, a nie jeszcze krążki czekoladowe
    if(w==='kinder'){if(/^czekolad/.test(T[i+1]?.r))do_(i--,i+2);else if(/^czekolad/.test(T[i-1]?.r))do_(i--,i);continue} // „kinder czekolada” to jedna czekolada
    if(/^smal(ec|cu|cem|ce)$/.test(w)&&z(i+1)&&/^(skwar|cebul|jabl)/.test(r(i+2))){let n=2;while(T[i+1+n]?.t==='i'&&/^(skwar|cebul|jabl)/.test(r(i+2+n)))n+=2;wyrzuc(i+1,n);continue}
    if(/^past[aeyo]$/.test(w)){const n=r(i+1);if(/^(carbonar|bolo|napol|alfred|aglio|arr?ab)/.test(n)){T[i]=slowo(T[i],/^bolo/.test(n)?'spaghetti':'makaron',{nar:T[i].nar});continue} // „pasta carbonara” to makaron, a nie pasta jajeczna
      if(z(i+1)&&T[i+2]?.nar!==1){let k=i+2;while(k<i+4&&r(k+1)&&PRZYM.test(r(k))&&!WARZ_P.test(r(k)))k++;if(WARZ_P.test(r(k))&&!razem(i,k)&&!razem(i,i+2))T.splice(i+1,k-i,slowo(T[k],'warzywna'))}continue} // „pasta z cukinii”
    if(/^(baton|pudding|napoj|deser|budyn)/.test(w)){let k=i+1;while(r(k)&&PRZYM.test(r(k)))k++;if(z(k))k++;if(T[k]?.t==='A'&&T[k].m===1&&/^(bialka|protein[uy]?)$/.test(r(k+1))){const q=z(k-1)?k-1:k;wyrzuc(q,k+2-q);if(!T.slice(i,q).some(t=>/^(protein|bialkow|wysokob)/.test(t.r)))T.splice(q,0,slowo(T[q-1],'proteinowy'));continue}} // „baton 20 g białka”: tyle białka ma baton
    {const ptak=/^(indy|kurcza)(k|czek)$/;let k=i+1;if(/^szynk/.test(w))while(r(k)&&(PRZYM.test(r(k))||/[cs]kiej$/.test(r(k))))k++;if(/^szynk/.test(w)&&ptak.test(r(k))||ptak.test(w)&&/^szynka$/.test(r(k))){T.splice(k,0,{...T[k],t:'|',r:',',s:'',b:T[k].a});i=k;continue}} // „szynka kurczak”: dwie rzeczy
    // z czego jest: „szynka z kurczaka” to szynka drobiowa, a „polędwica z łososia” łosoś
    if(z(i+1)&&r(i+2)&&T[i+2].nar!==1){const k=/^(piers|filet|mies)/.test(r(i+2))&&r(i+3)?i+3:i+2;
      if(/^poledwic/.test(w)&&RYBA.test(r(k))||/^poledwiczk/.test(w)&&/^kurcza/.test(r(k))){const n=T[i].nar;T.splice(i,k-i);T[i].nar=n;continue}
      if(/^szynk/.test(w)&&/^(indyk|kurcz)/.test(r(k))){if(k>i+2)wyrzuc(i+2,k-i-2);continue} // „szynka z piersi indyka” to szynka z indyka
      if(/^(kabanos|pasztet|kielbas|gulasz|mielonk|poledwic)/.test(w)&&PTAK.test(r(k))&&!STANS.test(T[k+1]?.s||'')&&!(T[k+1]?.t==='i'&&/^(wol|wieprz|ciel)/.test(r(k+2)))&&!razem(i,k,moje)){T.splice(i+1,k-i,slowo(T[k],/a$|ą$|[eo]$/.test(w)?'drobiowa':/y$/.test(w)?'drobiowe':'drobiowy'));continue}
      if(/^skrzydl(a|o|em|ami)$/.test(w)&&/^kurcza/.test(r(k)))T[i]=slowo(T[i],'skrzydelka',{nar:T[i].nar})}
    if(/^makaron/.test(w)&&z(i+1)&&T[i+2]?.nar===1&&/^(soczewic|cie[ck]i[eo]r|groszk)/.test(r(i+2)))T[i+1]={...T[i+1],t:'i',r:'i'}; // „makaron z soczewicą” to nie makaron z soczewicy
    if(w==='orzechy'&&/^(mleczn|czekolad)/.test(r(i-1))){T.splice(i,0,{...T[i],t:'|',r:',',s:'',b:T[i].a});i++;continue} // „tabliczka czekolady mlecznej orzechy”: dwie rzeczy
    if(/^energy$/.test(w)&&/^drink/.test(r(i+1)))T.splice(i,2,slowo(T[i],'energetyk',{b:T[i+1].b,nar:T[i].nar}));
    if(/^tortil/.test(w)&&r(i+1)==='chips'||/^chips/.test(w)&&/^tortil/.test(r(i+1)))T.splice(i,2,slowo(T[i],'nachosy',{b:T[i+1].b,nar:T[i].nar}))}}
function para(T,J){for(let i=0;i<T.length;i++){const t=T[i];if(t.t!=='w'||t.nar===1||!PARA.test(t.r)||T[i-1]&&(T[i-1].t==='p'||/^(oprocz|procz|poza|od|reszt\w*)$/.test(T[i-1].r)))continue;let a=i,b=i,k=i-2;if(T[i-1]?.t==='i'){while(T[k]?.t==='w'&&!T[k].nar)k--;if(k<i-2&&T[k]?.t==='p')continue} // „surówka z marchewki i jabłka”: to dopełniacz, a nie dwa jabłka
  while(a>0&&!/^[|i]$/.test(T[a-1].t))a--;while(T[b]&&!/^[|i]$/.test(T[b].t))b++;
  /* Bez przecinków obok stoją cudze ilości i cudze przymiotniki: „dwa tosty jajka na miękko” to dwa jajka, a w „piwo bezalkoholowe wafle ryżowe” piwo jest jedno. */
  if(/^jaj/.test(t.r)&&/^(bial|zolt)[tk]/.test(T[i-1]?.r||'')||/^suszon/.test(T[i+1]?.r||'')||/^(kajzer|graham)/.test(t.r)&&/^bul(k|ecz)/.test(T[i-1]?.r||''))continue;const rz=x=>x?.t==='w'&&!!J?.rzecz.has(x.s);let l=i-1,p=i+1;while(l>=a&&T[l].t!=='A'&&!rz(T[l]))l--;while(p<b&&T[p].t!=='A'&&!(rz(T[p])&&T[p-1].t!=='p'))p++;
  if(l>=a&&T[l].t==='A'||p<b&&T[p].t==='A'&&(T[p+1]?.t!=='w'||T[b-1].t==='A'&&T[a].t!=='A')||T[b]?.t==='|'&&T[b+1]?.t==='A'&&(!T[b+2]||/^[|i]$/.test(T[b+2].t))||[...trafienia({...t,traf:undefined},J)?.keys()||[]].some(c=>c.f.rc||c.f.fav))continue;if(l<a)while(i>a&&T[i-1].t==='w')i--;T.splice(i,0,{t:'A',n:2,m:0,u:'',ap:0,wlk:0,para:1,a:T[i].a,b:T[i].a});while(T[i]!==t)i++}}

/* Tekst -> kawałki: {t:'w'} słowo, {t:'A'} ilość, {t:'p'} przyimek, {t:'i'} spójnik, {t:'f'} wypełniacz, {t:'|'} przecinek. */
/* „kreatyna 5 g”, „dwie kapsułki omega 3”, „magnez i witamina D”: tabletki i kreatyna nie mają kalorii, więc nie pytamy o nie */
const SUPLE=WZ(/(^|[\s,;(+])((?:(?:\d+(?:[.,]\d+)?|jedn[a-zà-ỹ]+|dwie|dwa|trzy|cztery|pół|pol|g|gr|mg|gram[a-zà-ỹ]*|(?:łyżeczk|lyzeczk|miark|tabletk|kapsu[łl]k|saszetk|porcj)[a-zà-ỹ]*)\s+)*(?:kreatyn[a-zà-ỹ]*|witamin[yaęeąi]?(?:\s+[a-ek]\s?\d{0,2}(?![a-zà-ỹ\d]))?|magnez[a-zà-ỹ]{0,2}|omeg[aęeąi]?(?:[\s-]*3)?|cynk[a-zà-ỹ]{0,2}|probiotyk[a-zà-ỹ]{0,2}|elektrolit[a-zà-ỹ]{0,3}|melatonin[a-zà-ỹ]?|(?:tabletk|kapsu[łl]k)[aięeą])(?:\s+\d+(?:[.,]\d+)?\s*(?:g|gr|mg|µg|mcg|iu|jm|gram[a-zà-ỹ]*|(?:łyżeczk|lyzeczk|miark|tabletk|kapsu[łl]k|saszetk)[a-zà-ỹ]*))?)(?![a-zà-ỹ\d])/giu);
function kawalki(tekst,J,surowe){
  const src=String(tekst??'').slice(0,600).replace(WZ(/(^|\s)(?:(?:o\s+)?w\s?pół\s+do\s+[a-zóą]+|kwadrans\s+(?:po|przed)\s+[a-zóą]+|za\s+(?:pięć|dziesięć|piętnaście|kwadrans|dwadzieścia)\s+[a-zóą]+a|między\s+\d{1,2}(?:[:.]\d\d)?\s+a\s+\d{1,2}(?:[:.]\d\d)?|o\s+\d{1,2}(?:[:.]\d\d)?|\d{1,2}:\d\d)(?=[\s,;]|$)/gi),m=>' '.repeat(m.length)).replace(SUPLE,(m,p,x)=>p+' '.repeat(x.length)).replace(WZ(/ (?:od (?:[a-zà-ỹ]+ )?kur(?:y|ek|ki)?(?: z wolnego wybiegu)?|z (?:wolnego )?wybiegu)(?![a-zà-ỹ])/giu),m=>' '.repeat(m.length)).replace(/(kebab[a-zà-ỹ]*) na talerzu(?! z fryt)/giu,'$1 z frytkami').replace(WZ(/(kebab[a-zà-ỹ]*) na talerzu/giu),'$1           ').replace(/żywiec zdrój|zywiec zdroj/gi,m=>'woda'.padEnd(m.length)),R=[],re=/\d+(?:[.,]\d+)?\s*%|\d+\/\d+|\d+(?:[.,]\d+)?|[½¼¾]|[A-Za-zÀ-ÖØ-ỹ]+|[,;.\n+&:]/gu;let m;
  while(m=re.exec(src))R.push({o:m[0].toLowerCase(),r:nz(m[0]),a:m.index,b:re.lastIndex,k:R.length});
  R.forEach((x,i)=>{if(i&&/^kawal(ecz)?kami$/.test(x.r)&&(/^\d+$/.test(R[i-1].r)||LICZ[R[i-1].r]!==undefined))x.r='kawalki'}); // „z dwoma kawałkami sera” to ilość, a „z kawałkami czekolady” to nazwa
  if(!R.some(x=>/^czosn/.test(x.r)))for(const x of R)if(/^zab(k[aieo]|ce)$/.test(x.r))x.r='zabkas'; // Żabka, a nie ząbek czosnku
  for(let i=0;i<R.length-1;i++){const y=R[i].r+R[i+1].r.replace(/^bit(a|y|em|ow)$/,'bit');if(/^(7up|7days|4move|3bit)$/.test(y)){R.splice(i,2,{...R[i],o:y,r:y,b:R[i+1].b,mc:1});R.forEach((q,j)=>q.k=j)}} // „7 days i kawa”: to nazwa, a nie siedem sztuk
  for(let i=0;i<R.length;i++)if(/^(big|wies\w*|m[ae]c?k?i?|mc\w*)$/.test(R[i].r))for(const k of[2,1]){const x=R[i+k-1],y=x&&mcN(src.slice(R[i].a,x.b));if(y&&/^(big mac|wiesmac|mc(royal|chicken|wrap|doubl|flurry|muffin|nugget)\w*)$/.test(y)){R.splice(i,k,{...R[i],o:y,r:y.replace(' ',''),b:x.b,mc:1});R.forEach((q,j)=>q.k=j);break}}
  bezAlk(R);
  const ogonki=/[ąćęłńóśźż]/i.test(src),num=r=>/^\d+\/\d+$/.test(r)?r.split('/').reduce((x,y)=>x/y):/^\d/.test(r)&&!/%$/.test(r)?+r.replace(',','.'):{'½':.5,'¼':.25,'¾':.75}[r];
  const masa=r=>{const x=MASA.find(x=>x[0].test(r));return x&&x[1]},jedn=r=>{const x=JEDN.find(x=>x[1].test(r));return x&&x[0]};
  /* liczba od słowa k: cyfry, słowa składane („sto osiemdziesiąt”), „trzy czwarte”. Oddaje [ile, następne słowo, czy to tylko „kilka”]. */
  const liczba=k=>{const x=R[k];if(!x)return null;let n=num(x.o)??num(x.r);if(n!==undefined)return[n,k+1,0];if((n=LICZ[x.r])===undefined||x.o==='piec'&&x.b===src.length)return null; // „zapiekanka z piec…”: dopiero się pisze
    k++;
    while(n>=20&&LICZ[R[k]?.r]>=1&&(n%100===0?LICZ[R[k].r]<100:n%10===0&&LICZ[R[k].r]<10))n+=LICZ[R[k++].r];
    const u=n<=3&&/^(trzeci|czwart)(a|e|ie|ych|ich)$/.exec(R[k]?.r||'');return[u?n/(u[1]==='trzeci'?3:4):n,u?k+1:k,PRZYBL.test(x.r)]};
  const samaIlosc=k=>{for(let q;q=liczba(k);)k=q[1];if(R[k]&&(masa(R[k].r)||jedn(R[k].r)))k++;return!R[k]||/^([,;.\n+&:]|i|oraz)$/.test(R[k].r)||WYP.test(R[k].r)}; // liczba, za którą nie ma nazwy
  // „łosoś wędzony na zimno”, „frytki z piekarnika”, „deser z tapioki”: gdy stoi cała nazwa z listy, żadne jej słowo nie jest mową dookoła
  if(J)for(let i=0;i<R.length;i++)for(const N of J.cale.get(stem(R[i].r))||[])if(N.every((s,k)=>R[i+k]&&(R[i+k].r===s||stem(R[i+k].r)===s)))for(let k=0;k<N.length;k++)R[i+k].cale=1;
  /* rdzeń słowa; dla zdrobnienia nieznanego z nazw od razu rdzeń podstawowy, a dla takiego, które jest tylko dalszym słowem czyjejś nazwy („ptasie mleczko”, „ciasto na pierożki”), podstawowy jako drugi (s2) */
  const rdz=(r,k)=>{const s=stem(r),n=R[k+1]?.r||'',n2=R[k+2]?.r||'';if(R[k].cale)return{s};
    if(s==='zupk'&&!/^(chin|blysk|inst|vif)/.test(n)&&!(n==='z'&&/^(toreb|kub|prosz)/.test(n2)))return{s:'zup',zd:1};if(s==='kaszk'&&/^(mann|jaglan|grycz|kukuryd|jeczm|pecz)/.test(n))return{s:'kasz',zd:1};
    if(s==='orzeszk'&&/^(laskow|wlosk|nerkow|brazyl|makadam|pekan)/.test(n))return{s:'orzech',zd:1};
    if(s==='placuszk')return{s:/^(ziemniacz|cukini)/.test(n)||n==='z'&&/^(ziemn|cukini|kalafior|batat|marchew|dyni)/.test(n2)?'plack':'racuch',zd:1};
    const zna=J?.post.get(s);if(!J||zna?.some(x=>!x.k))return{s};const b=zdrob(r).find(z=>J.post.get(z)?.some(x=>!x.k));return!b?{s}:zna?{s,s2:b,zd:1}:{s:b,zd:1}};
  const T=[];let wlk=0,kaz=0;const slowo=x=>{const prev=T[T.length-1];T.push({...x,t:'w',...rdz(x.r,x.k),opc:OPC.test(x.r),bez:prev?.t==='p'&&prev.r==='bez',wlk,
    // „z masłem” dokłada produkt (narzędnik), „z kurczaka” mówi, z czego jest poprzedni; bez ogonków „z szynka” rozstrzyga potem lista nazw
    nar:/(ą|em|ami|mi|ym|im)$/.test(x.o)?1:!ogonki&&/a$/.test(x.o)?.7:0});wlk=0};
  /* „mleko 2”, „mleko 1,5 płatki”, „śmietana 18”: to tłuszcz. „Kawa z mlekiem pół bułki”, „mleko dwa pączki” i „mleko dwie szklanki”: liczba należy do tego, co po niej. */
  const tluszcz=(o,n,j)=>{const y=R[j],r=y?.r||'';return!(r==='i'&&R[j+1]?.r==='pol')&&(!y||/^([,;.\n+&:]|i|oraz|procent\w*|szklanka|kubek|lyzka|lyzeczka|karton|butelka)$/.test(r)||WYP.test(r)||/^\d/.test(o)&&(n%1!==0||n>9)&&!(J?.rzecz.has(stem(r))&&!J.glowy.has(r)))};
  const wczesniej=(re,j)=>{let k=T.length-1;while(T[k]?.kl)k--;if(T[k]?.t==='|'&&samaIlosc(j))k--;for(let n=0;n<4&&(T[k]?.t==='w'||T[k]?.kl);n++,k--)if(T[k].t==='w'&&re.test(T[k].s))return true;return false}; // „piwo bezalkoholowe 0,5”, „piwo, takie 0,5”
  for(let i=0;i<R.length;){
    const x=R[i],r=x.r,prev=T[T.length-1];
    if(/^[,;.\n+&:]$/.test(r)){T.push({...x,t:'|'});i++;continue}
    if(/%$/.test(r)){T.push({...x,t:'w',r:r.replace(/\s/g,'').replace(',','.')});i++;continue}
    if(/^(4|cztery)$/.test(r)&&/^ser(y|ow|ami)$/.test(R[i+1]?.r)&&/^pizz/.test(prev?.r)){T.push({...x,r:'cztery',s:stem('cztery'),t:'w',nar:0});i++;continue} // to nazwa, a nie cztery pizze
    if(r==='od'&&R[liczba(i+1)?.[1]]?.r==='do'){i++;continue} // „od 2 do 3 jajek”
    if((r==='x'||r==='razy')&&(prev?.t==='w'||prev?.r==='miekko')){const k=liczba(i+1);if(k&&(r==='x'||!R[k[1]]||/^([^a-z\d]|i|a|oraz|plus|do)$/.test(R[k[1]].r))){i++;continue}} // „tost x2”, „kawa razy dwa”: dwa tosty, dwie kawy
    // liczba: cyfry, słowa składane (sto osiemdziesiąt), „dwa i pół”
    if(/^pizz/.test(prev?.r||'')&&r==='pol'&&!x.cale){ // „pizza pół na pół margherita i hawajska”, „pizza pół margherita, pół hawajska”
      const na=R[i+1]?.r==='na'&&R[i+2]?.r==='pol';let j=i+(na?3:1);if(na&&/^ze?$/.test(R[j]?.r))j++;let m=j;while(R[m]&&m<j+3&&!/^([,/+]|i|a|oraz)$/.test(R[m].r)&&R[m].r!=='pol')m++;let d=m;while(/^([,/+]|i|a|oraz)$/.test(R[d]?.r))d++;const dr=R[d]?.r==='pol';if(dr)d++;
      if(m>j&&/^[a-z]/.test(R[d]?.r||'')&&(na||dr)&&/^[a-z]/.test(R[j].r)){const po={a:prev.a,b:prev.a,t:'A',n:.5,m:0,u:'',ap:0,wlk:0};T.splice(T.length-1,0,po);const y=R[d],nowe=[{...y,b:y.a,r:'i',o:'i'},{...y,b:y.a,r:'pol',o:'pół'},{...y,b:y.a,r:'pizza',o:'pizza'}];R.splice(m,d-m,...nowe);R.forEach((q,k)=>q.k=k);i=j;continue}
      if(na&&!R[j]){i=j;continue}}
    let[n,j,ap]=liczba(i)||[undefined,i,0];
    if(j===i+1&&prev?.t==='w'&&!/^(x|razy)$/.test(R[i-1]?.r||'')&&TLUSZCZ[prev.s]?.includes(n)&&!masa(R[j]?.r||'')&&tluszcz(x.o,n,j)){const k=/^procent/.test(R[j]?.r||'')?j:j-1;T.push({...x,b:R[k].b,t:'w',r:n+'%'});i=k+1;continue}
    if(j===i+1&&/^\d[.,]\d+$/.test(x.o)&&!(R[j]&&(masa(R[j].r)||jedn(R[j].r)))&&(n<=2&&wczesniej(LITRY,j)||n<1&&R[j]&&LITRY.test(stem(R[j].r)))){T.push({t:'A',n,m:1000,u:'',ap:0,wlk,kaz:prev?.t==='w'?1:kaz,a:x.a,b:x.b});wlk=kaz=0;i=j;continue} // „2 piwa 0,5”: razem litr
    if(j>i&&/^(cm|centymetr\w*|lat\w*|godzin\w*|h|minut\w*|min|dni|tygodni\w*)$/.test(R[j]?.r)){i=j+1;continue} // „pizza 32 cm”, „dwie godziny później”
    if(j>i&&R[j]){ // „2-3 kromki”, „150 do 200 g”, „dwie, trzy łyżki”: środek
      const kr=/^\s*[-–—]\s*$/.test(src.slice(R[j-1].b,R[j].a)),k=j+(!kr&&/^(do|albo|lub|czy|,)$/.test(R[j].r)?1:0),[v,k1]=liczba(k)||[];
      if(v>n&&(kr||R[j].r==='do'||v===n+1&&(R[j].r!==','||LICZ[r]!==undefined)&&(prev?.t!=='w'||samaIlosc(k)))){n=(n+v)/2;j=k1}}
    if(j>i){
      if(R[j]&&/^procent/.test(R[j].r)||/^\d/.test(x.o)&&!Number.isInteger(n*4)&&!(R[j]&&masa(R[j].r))){const k=/^procent/.test(R[j]?.r)?j:j-1;T.push({...x,b:R[k].b,t:'w',r:n+'%'});i=k+1;continue} // „mleko 3,2” to zawartość tłuszczu, nie ilość
      if(R[j]?.r==='i'&&/^pol$/.test(R[j+1]?.r)){n+=.5;j+=2}
      if(/^(x|razy)$/.test(R[j]?.r)){j+=R[j+1]?.r==='dziennie'?2:1;const k=liczba(R[j]?.r==='po'?j+1:j);if(k){n*=k[0];j=k[1]}} // „dwa razy po 30 g”
      const jaki=k=>R[k]&&(DUZY.test(R[k].r)||MALY.test(R[k].r)||SREDNI.test(R[k].r)||/^(grub|cienk|peln|solidn|porzadn|swiez|ciepl|ladn)/.test(R[k].r)&&R[k+1]&&!!jedn(R[k+1].r));
      while(jaki(j))wlk=DUZY.test(R[j].r)||/^grub/.test(R[j].r)?1.3:MALY.test(R[j].r)||/^cienk/.test(R[j].r)?.7:SREDNI.test(R[j].r)?1:wlk,j++; // „dwie grube kromki”
    }
    const u=R[j]&&R[j].r,mm=u&&masa(u),uu=!mm&&u&&!/^pą/.test(R[j].o)&&jedn(u); // pączka to nie paczka
    // sama jednostka to też ilość („garść migdałów”), ale po przyimku tylko w narzędniku: „z łyżką miodu”, nie „z puszki”
    if(n===0){i=j;continue}
    if(j>i||mm&&mm!==1&&u.length>2||uu&&!(prev?.t==='p'&&!/([ąa]|em|ami)$/.test(R[j].o))){
      if(!(j>i)&&uu==='trochę'&&/^(ponad|mniej|wiecej|powyzej|ponizej)$/.test(R[j+1]?.r)){i++;continue} // „trochę ponad 100 g”
      if(uu&&/^(pajd|lych|mich|kawal(y|ow)?$|pet[oa]$)/.test(u))wlk=(wlk||1)*(/^pe/.test(u)?2.5:/^p/.test(u)?1.6:1.3);if(/^paski$/.test(u||'')&&n==null)n=4;if(mm||uu)j++;if(/^ły/.test(uu)&&/^(stolow|plask)/.test(R[j]?.r||''))j++; // „łyżka stołowa”
      const gz=R[i-(R[i-1]?.r==='.'?2:1)]?.r;
      T.push({t:'A',n:n??1,m:mm||0,u:uu||'',ap,wlk,kaz,raz:/^(x|razy)$/.test(R[i-1]?.r||''),h:!mm&&!uu&&n>=5&&n<=24?/^(po|przed|od|godz\w*)$/.test(gz)?2:/^(kolo|okolo|ok)$/.test(gz)?1:0:0,a:x.a,b:R[j-1].b});wlk=kaz=0;i=j;continue}
    if(DUZY.test(r)||MALY.test(r)||SREDNI.test(r)){const nie=/^(nie|niezbyt)$/.test(R[i-1]?.r)||/^(za|zbyt)$/.test(R[i-1]?.r)&&R[i-2]?.r==='nie',v=nie?1:DUZY.test(r)?1.3:MALY.test(r)?.7:1,nx=R[i+1]?.r||'';
      if(prev?.t==='w'&&(!/^[a-z]/.test(nx)||/^(i|oraz|plus|a)$/.test(nx)||PRZYIM.test(nx)||zgoda(r,prev.r)&&!zgoda(r,nx)))prev.wlk=v;else wlk=v;i++;continue} // „frytki duże i jajko”: duże są frytki, a nie jajko
    if(/^(grub|cienk|peln|solidn|porzadn|ladn|plask)/.test(r)&&R[i+1]&&jedn(R[i+1].r)){wlk=/^grub/.test(r)?1.3:/^cienk/.test(r)?.7:wlk;i++;continue} // „gruba kromka chleba”, „pełna miska zupy”
    if(r==='mini'&&!x.cale&&/^[a-z]{3}/.test(R[i+1]?.r||'')&&!/^(i|oraz|z|ze|marchew\w*)$/.test(R[i+1].r)){wlk=.5;i++;continue} // „mini pizza” to nie marchewka mini
    if(/^gorac/.test(r)&&/^czekolad/.test(R[i+1]?.r)){T.push({...x,b:R[i+1].b,t:'w',r:'kakao',s:stem('kakao'),nar:0});i+=2;continue} // „gorąca czekolada” to napój
    if(r==='po'&&masa(R[liczba(i+1)?.[1]]?.r||'')){kaz=1;i++;continue} // „2 kotlety po 100 g”
    if(r==='po'&&/[sc]ku$/.test(R[i+1]?.r)){T.push({...x,t:'p'});i++;continue} // „fasolka po bretońsku”: to nazwa, a nie „po” jako wypełniacz
    // ludzie: „z Anią i Tomkiem”, „przez mamę”, „mama zrobiła”, „kolega z pracy przyniósł”, „wpadł Tomek”, „na urodzinach Kuby”
    if(/^(ze?|u|od|dla|przez)$/.test(r)&&(IMIE.test(R[i+1]?.r)||r==='przez'&&PRZEZ.test(R[i+1]?.r))&&!/^daniel/.test(R[i+2]?.r)){let k=i+2;while(/^(,|i|oraz)$/.test(R[k]?.r)&&IMIE.test(R[k+1]?.r)&&!ROBI.test(R[k+2]?.r))k+=2;T.push({...x,b:R[k-1].b,t:'f',op:r==='u'});i=k;continue}
    if(prev?.t!=='p'&&(KTO.test(r)||IMIE_M.test(r)||IMIE.test(r))){let k=i+1;if(/^ze?$/.test(R[k]?.r)&&GDZIE.test(R[k+1]?.r))k+=2;if(MNIE.test(R[k]?.r))k++;if(R[k]?.r==='nie'&&/ł[aiyo]?$|li$/.test(R[k+1]?.o)){T.push({...x,b:R[k+1].b,t:'f',kl:1});i=k+2;continue}if(ROBI.test(R[k]?.r)){k++;if(/^(mi|mnie|nam|nas)$/.test(R[k]?.r))k++;T.push({...x,b:R[k-1].b,t:'f',je:1,kl:1});i=k;continue}if(KTO.test(r)&&!(prev?.t==='w'&&/^(mama|tata|babcia|brat)$/.test(r))){T.push({...x,t:'f',kl:1});i++;continue}} // „zupka Mama” to marka
    if(ROBI.test(r)||WPADL.test(r)){let k=i+1;if(/^u$/.test(R[k]?.r)&&/^(mnie|nas)$/.test(R[k+1]?.r))k+=2;else if(MNIE.test(R[k]?.r))k++;if(KTO.test(R[k]?.r)||IMIE_M.test(R[k]?.r)||IMIE.test(R[k]?.r)&&!J?.naz.has(R[k].r)){T.push({...x,b:R[k].b,t:'f',kl:1});i=k+1;continue}
      if(ROBI.test(r)&&r!=='dal'){T.push({...x,t:'f',je:1,kl:1});i++;continue}} // „dal” to też indyjskie danie z soczewicy
    if(prev?.t==='f'&&prev.b<x.a&&(IMIE.test(r)||CZYJE.test(r))&&SWIETUJE.test(R[i-1]?.r)){T.push({...x,t:'f',kl:1});i++;continue}
    // „sernik babci Zosi”, „sałatka mamy”, „pierogi od Basi”: czyje, a nie osobny produkt; imię to słowo, którego nie ma żadna nazwa z listy
    if(prev?.t==='w'){const imie=k=>{const q=R[k];return q&&/^[a-z]{2,}$/.test(q.r)&&LICZ[q.r]===undefined&&!PRZYIM.test(q.r)&&!WYP.test(q.r)&&!CZYJE.test(q.r)&&!/^(i|oraz|a|plus|czy|lub)$/.test(q.r)&&!masa(q.r)&&!jedn(q.r)&&!J?.post.get(stem(q.r))};
      if(CZYJE.test(r)&&R[i+1]?.r!=='cotta'){i+=imie(i+1)?2:1;continue}
      if(/^(od|u|dla)$/.test(r)&&R[i+1]&&(CZYJE.test(R[i+1].r)||imie(i+1))){i+=CZYJE.test(R[i+1].r)&&imie(i+2)?3:2;continue}}
    // jedno danie powiedziane dwoma słowami, z których każde ma swój produkt: „spaghetti carbonara”, „kebab w bułce”, „jogurt skyr pitny”, „żurek z białą kiełbasą”
    if(/^(spag|makaron)/.test(r)){let k=1;if(/^(all?a|ze?|po)$/.test(R[i+1]?.r))k=2;else if(R[i+1]?.r==='a'&&R[i+2]?.r==='la')k=3;if(/^sos/.test(R[i+k]?.r))k++;const y=R[i+k];
      if(/^carbon/.test(y?.r)){i+=k;continue}
      if(/^bolo[gn]/.test(y?.r)){T.push({...x,t:'w',r:'spaghetti',s:stem('spaghetti'),nar:0},{...y,t:'w',r:'bolognese',s:stem('bolognese'),nar:0});i+=k+1;continue}} // „makaron z sosem carbonara”, „spaghetti po bolońsku”
    if(/^(carbon|bolo[gn])/.test(r)&&/^(pizz|gnocc)/.test(prev?.r||'')){i++;continue} // „pizza carbonara” to pizza, a nie pizza i makaron
    if(/^jogurt/.test(r)&&/^sk[iy]r/.test(R[i+1]?.r)){i++;continue}
    if(/^(w|na)$/.test(r)&&!x.cale&&/^(kebab|pizz)/.test(prev?.r||'')&&/^(cienk|grub|puszyst|chrup|wlosk|neapol|klasyczn|tradycyjn|razow|pelnoziarn)/.test(R[i+1]?.r||'')){if(prev.r[0]==='k'&&/^(grub|puszyst)/.test(R[i+1].r))T.push({...x,t:'p',r:'w'},{...R[i+1],t:'w',r:'bulce',s:stem('bulce'),nar:0});i+=/^ciesci/.test(R[i+2]?.r||'')?3:2;continue} // „kebab w cienkim cieście”, „pizza na grubym”
    if(r==='na'&&/^kebab/.test(prev?.r||'')&&/^talerz/.test(R[i+1]?.r||'')){const f=/^ze?$/.test(R[i+2]?.r||'');if(!f||/^fryt/.test(R[i+3]?.r||'')){T.push({...x,t:'p',r:'z'},{...R[i+1],t:'w',r:'frytkami',s:stem('frytkami'),nar:1});i+=f?4:2}else i+=2;continue} // „kebab na talerzu z frytkami”
    if(r==='w'&&/^bul/.test(R[i+1]?.r||'')&&!x.cale){let k=T.length-1;while(k>=0&&/^[wp]$/.test(T[k].t)&&!/^(hamburg|burger|chees|hotdog|dog$)/.test(T[k].r||''))k--;if(k>=0&&/^[wp]$/.test(T[k].t)){i+=2;continue}} // „burger w bułce”, „hot dog w bułce”
    if(r==='w'&&prev?.s==='kebab'&&/^(bul|pici|pit|ciesci|tortil|lawasz)/.test(R[i+1]?.r)){if(/^[bp]/.test(R[i+1].r))T.push({...x,t:'p'},{...R[i+1],t:'w',r:'bulce',s:stem('bulce'),nar:0});i+=2;continue} // „kebab w cieście” to ten z tortilli
    if(/^cal[aey]$/.test(r)&&!/^[a-z]/.test(R[i+1]?.r||'')&&T.slice(-3).some(t=>/^pizz/.test(t.r||''))||/^cal[aey]$/.test(r)&&/^(a|i|na|oraz)$/.test(R[i+1]?.r)&&T.slice(-3).some(t=>/^pizz/.test(t.r||''))){T.push({t:'A',n:1,m:0,u:'',ap:0,wlk:0,cal:1,a:x.a,b:x.b});i++;continue} // „pizza capricciosa cała”
    if(/^cal[aey]$/.test(r)&&/^pizz/.test(R[i+1]?.r)){T.push({t:'A',n:1,m:0,u:'',ap:0,wlk:0,cal:1,a:x.a,b:x.b});i++;continue}
    // „świąteczny sernik”, „kapusta wigilijna z grzybami”, „tradycyjny makowiec”: w nazwie produktu tego nie ma, chyba że właśnie w tej („opłatek wigilijny”)
    if(OD_SWIETA.test(r)&&!J?.post.get(stem(r))?.some(q=>{const g=stem(slowa(q.c.n)[0]);return g===prev?.s||g===stem(R[i+1]?.r||'')})){if(prev?.s==='kompot'&&/^wigil/.test(r))slowo({...x,r:'suszu'});i++;continue}
    if(r==='w'&&R[i+1]?.r==='sensie'){T.push({...x,b:R[i+1].b,r:'znaczy',t:'f',kl:1});i+=2;continue}
    if(r==='nowy'&&R[i+1]?.r==='rok'||r==='boze'&&/^narodz/.test(R[i+1]?.r)){i+=2;continue}
    if(x.cale){if(r==='i')T.push({...x,t:'i'});else if(PRZYIM.test(r)||/^(po|do|o)$/.test(r))T.push({...x,t:'p'});else slowo(x);i++;continue}
    const got=R[i+1]&&prev&&!/^(klusk|pampuch|bul[ek]|owsiank|kaszk|tunczyk)/.test(prev.s||'')&&GOTOW.find(g=>g[0].test(r+' '+R[i+1].r));
    if(got){T.push({...x,b:R[i+1].b,t:'w',r:got[1],s:got[1],nar:0,got:1,grl:/^(grill|ruszt)/.test(R[i+1].r)});i+=2;continue}
    if(R[i+1]&&/^ze?$/.test(r)&&(SKAD.test(R[i+1].r)||/^wczorajsz/.test(R[i+1].r)&&POSILEK.test(R[i+2]?.r))){const k=SKAD.test(R[i+1].r)?1:2;T.push({...x,b:R[i+k].b,t:'f',kl:1});i+=k+1;continue}
    if(r==='na'&&R[i+1]?.r==='pol'&&/^(tward|miek)/.test(R[i+2]?.r)){i+=3;continue} // „jajko na pół twardo”
    if(r==='na'&&/^[wA]$/.test(prev?.t)&&/^(pol|spolke|dw(och|oje|ie))$/.test(R[i+1]?.r)){ // „pizza na pół z żoną”, „butelka wina na dwoje”
      const k=i+(R[i+1].r==='dwie'&&/^osoby$/.test(R[i+2]?.r)?3:2),x1=R[k],x2=R[k+1],im=/^ze?$/.test(x1?.r)&&x2&&/\p{Lu}/u.test(src[x2.a]); // „na pół z Anią”
      if(!x1||/^([,;.\n+&]|i|a|oraz)$/.test(x1.r)||im||/^ze?$/.test(x1.r)&&(GDZIE.test(x2?.r)||IMIE.test(x2?.r))){T.push({t:'A',n:.5,m:0,u:'',ap:0,wlk:0,kaz:1,pol:/^dw/.test(R[i+1].r)?2:1,a:x.a,b:R[k-1].b});i=im?k+2:k;continue}}
    if(R[i+1]&&/^(we?|na|u|do|po|pod|nad|przed|przy|ze?|od|dla|podczas|miedzy)$/.test(r)&&(GDZIE.test(R[i+1].r)||/^(u|od|dla)$/.test(r)&&CZYJE.test(R[i+1].r)||r==='na'&&prev?.t!=='w'&&/^(pateln|grill|talerz$)/.test(R[i+1].r))){T.push({...x,b:R[i+1].b,t:'f',op:!/^(do|ze?|od)$/.test(r),kl:R[i+1].r==='oko'});i+=2;continue}
    if((GODZ.test(r)||prev?.r==='przed'&&GODZ.test(r.replace(/a$/,'ej')))&&prev?.t==='f'||/^ze?$/.test(r)&&(/^[f|]$/.test(prev?.t||'|')||samaIlosc(i+1))&&liczba(i+1)){i++;continue} // „o ósmej”, „tak z osiem sztuk”, „ryż ze 100 g”
    if(r==='tlusty'&&/^czwart/.test(R[i+1]?.r)){i+=2;continue}
    if(r==='na'&&/^pusty/.test(R[i+1]?.r)&&/^zolad/.test(R[i+2]?.r)){i+=3;continue}
    if(JADL.test(r)||prev?.t!=='p'&&CZAS.test(x.o)&&!/^(migdal|fenkul|brokul|powidl|skrzydl)/.test(r)){T.push({...x,t:'f',je:1,kl:1});i++;continue}
    if(PRZYIM.test(r)&&R[i+1]&&POSILEK.test(R[i+1].r)||WYP.test(r)&&!(r==='ale'&&prev?.r==='ginger'||/^m[ai]$/.test(r)&&x.b===src.length)){T.push({...x,t:'f',op:OPOW.test(r),kl:KLEI.test(r)||r==='plus'&&R[i+1]?.r==='minus'});i+=r==='ok'&&R[i+1]?.r==='.'?2:1;continue} // „ok. 200 g”: kropka nie kończy
    if(/^dani[aeu]$/.test(r)&&/^glown/.test(R[i+1]?.r)||r==='z'&&R[i+1]?.r==='rzedu'){i+=2;continue}
    if(R.length>2&&!x.cale&&/^des(k[aie]|ce|eczk\w)$/.test(r)&&/^(ser(ow|y)$|wedlin|mies|wedzon)/.test(R[i+1]?.r)){i++;continue} // „deska serów i wino”: deska nie jest osobną rzeczą do zjedzenia
    if(/^dani[aeu]$/.test(r)&&/^(pierwsz|drug|trzeci)/.test(R[i-1]?.r)){T.push({...x,t:'f',kl:1});i++;continue} // „na pierwsze danie rosół”
    if(r==='i'){T.push({...x,t:'i'});i++;continue}
    if(r==='bez'&&prev?.t==='w'&&/^(alkoholu|procentow)$/.test(R[i+1]?.r)){T.push({...x,b:R[i+1].b,t:'w',r:'bezalkoholowe',s:stem('bezalkoholowe'),nar:0});i+=2;continue} // „piwo bez alkoholu”
    if(prev?.s==='cola'&&(r==='bez'&&/^cuk(ru|ier)$/.test(R[i+1]?.r)||r==='light'||r==='max')){T.push({...x,b:R[r==='bez'?i+1:i].b,t:'w',r:'zero',s:stem('zero'),nar:0});i+=r==='bez'?2:1;continue} // „cola bez cukru”, „pepsi max”
    if(PRZYIM.test(r)){T.push({...x,t:'p'});i++;continue}
    slowo(x);i++}
  for(const x of T)if(x.t==='w'&&!x.s)x.s=x.r;
  if(surowe)return T;
  if(J)popraw(T,J,src),znowu(T),albo(T,J),para(T,J),opakowanie(T,J,src);
  for(let i=T.length-2;i>0;i--)if(T[i].opc&&T[i-1].t==='|'&&T[i+1].t==='|')T.splice(i,2); // „serek wiejski, cały, 200 g”
  // „jajecznica z trzech jajek”: jajka mówią, ile jest jajecznicy, nie są osobnym produktem
  for(let i=1;i+1<T.length;i++)if(T[i].t==='A'&&!T[i].m&&!T[i].u&&T[i-1].t==='p'&&T[i+1].s==='jajk'){let k=i-2;while(k>=0&&k>i-6&&(T[k].t==='w'||T[k].t==='p')&&!/^(jajecznic|omlet)/.test(T[k].s||''))k--;
    if(k>=0&&/^(jajecznic|omlet)/.test(T[k].s||'')){T[k].ile={...T[i],u:'jajko',b:T[i+1].b};T.splice(i-1,3)}}
  for(let i=0;i<T.length;i++)if(/^razow(iec|c)/.test(T[i].r)){const t=T[i];t.s='razow';if(T[i-1]?.s!=='chleb')T.splice(i++,0,{...t,r:'chleb',s:'chleb'})} // „razowiec”: chleb razowy
  // „dwie kromki z masłem”, „kromka razowego”: kromka bez chleba to chleb, chyba że był przed chwilą („chleb z serem, 2 kromki”)
  // Dyktowanie nie stawia przecinków, więc obok kromki może stać cokolwiek: „dwie kromki masło szynka” to nie 70 g masła, a „żurek dwie kromki” to nie 70 g żurku. Kromkami liczy się tylko pieczywo i ciasto.
  const przed=i=>{while(T[--i]?.t==='f');return T[i]?.s==='chleb'}, // „chleba były 2 kromki”
    kromy=t=>t?.t==='w'&&/^(chleb|chalk|bagiet|bulk|tost|grzan|kanap|graham|pieczyw|pumpern|ciabat|foca|fokac|wasa|piern|keks|strucl|makow(iec|c)|babk|ciasta$|sernika$)/.test(t.r),
    pieczywo=i=>{let j=i+1;while(T[j]?.t==='w'&&!kromy(T[j])&&(!J?.rzecz.has(T[j].s)||/^chrupk/.test(T[j].r)))j++;if(kromy(T[j])||/^(sera|szynki|pasztetu|mielonki|poledwicy)$/.test(T[i+1]?.r))return 1;for(j=i-1;T[j]&&!/^[|A]$/.test(T[j].t);j--){if(kromy(T[j])){const z=T.slice(j,i).some(t=>t.t==='p');while(kromy(T[j-1]))j--;if(z&&T[j-1]?.t!=='A'&&T[i-1].t==='w'){const[A]=T.splice(i,1);if(T[j-1]?.t==='w')T.splice(j++,0,{...A,t:'|',r:',',s:'',b:A.a});T.splice(j,0,A)}return 1}if(T[j].t==='w'&&!T[j].nar&&J?.rzecz.has(T[j].s)&&!(/^chrupk/.test(T[j].r)&&kromy(T[j-1]))){let q=j-1;while(T[q]?.t==='w'&&!J.rzecz.has(T[q].s))q--;if(T[q]?.t!=='p')return 0}}}; // pieczywo tuż po kromce albo tuż przed nią, a nie ciasto z początku zdania
  const poKl=i=>{while(T[++i]?.t==='f');return T[i]}; // „kromka takiego zwykłego chleba”: chleb już padł
  for(let i=0;i<T.length;i++)if(T[i].u==='kromka'&&!(T[i+1]?.t==='f'&&kromy(poKl(i)))&&!przed(i)&&!(T[i-1]?.t==='|'&&(!T[i+1]||T[i+1].t==='|')&&T.slice(0,i).some(t=>t.s==='chleb'))){const n=T[i+1];
    if(n?.t==='w'&&/^pieczyw/.test(n.r)&&!/^chrupk/.test(T[i+2]?.r||'')){n.r='chleba';n.s='chleb'}
    else if(/^chrupk/.test(n?.r||'')&&!/^pieczyw/.test(T[i+2]?.r||''))T.splice(i+2,0,{...n,r:'pieczywa',s:stem('pieczywa')}); // „trzy kromki chrupkiego”
    else if(n?.t!=='w'&&T[i-1]?.t!=='w'||/^(razow|zytn|pszenn|orkiszow|pelnoziarnist|wieloziarnist|tostow)$/.test(n?.s)&&T[i+2]?.s!=='chleb'||!pieczywo(i))T.splice(i+1,0,{t:'w',r:'chleba',s:'chleb',a:T[i].a,b:T[i].b,nar:0})}
  // „30 g białka” to odżywka, „trzy białka” i „białko jajka” to jajko
  T.forEach((t,i)=>{if(t.s==='bialk'&&T[i+1]?.s!=='jajk'&&!(T[i-1]?.t==='A'&&!T[i-1].m&&!T[i-1].u))t.s='odzywk'});
  return dania(T,J)}

/* ---------- indeks kandydatów ----------
   Kara za słowo nazwy, którego nie było w zdaniu: przymiotnik bez znaczenia prawie nic, reszta tyle, żeby „ser” wolał ser żółty od sera z kminkiem,
   a „masło” nigdy nie znaczyło orzechowego, nawet gdy to ono jest w ostatnio jedzonych. */
const LEKKIE=/^(such|gotowan|surow|pieczon|bial|naturaln|czarn|pszenn|drobiow|jasn|swiez|domow|kajzerk|smazon|wpc|\d.*%)$/;
const ZMIENIA=/^(orzechow|kokosow|migdalow|owsian|sojow|ryzow|proszk|light|lekk|topion|bezalkoholow|bezglutenow|suszon|wegetarian|wegansk|preparowan|slonecznikow|czekoladow|truskawkow|owocow|waniliow|tart|zapiekan|faszerowan|kandyzowan|bzu|karmelow|krabow|greck)$/;
const SMAK=/^(light|lekk|truskawkow|owocow|waniliow|czekoladow|tart)$/; // jedzony co dzień skyr waniliowy to dla tej osoby po prostu „skyr”
const GLOWA=/^(zup|kotlet|kasz|filet|piers|bulk)$/; // „pomidorowa”, „schabowy”, „gryczana”: rzeczownik w mowie wypada
const GOLE=/^(zup|filet|kotlet|sos|krem|napoj|ciast|stek)$/; // samo w sobie nie mówi, co to jest: „zupa krem z dyni”, „filet z łososia”
/* „zupa rosół”, „ciasto sernik”, „filet dorsz”: dopiero drugie słowo mówi, co to było. Ale kto dyktuje, nie mówi przecinków, więc „kotlet ziemniaki”, „zupa chleb” i „ciasto kawa” to dwie rzeczy. */
const TO_SAMO={zup:/^(zup|rosol|barszcz|zurek|krem|miso|chlodnik|kapusniak|grochowk|fasolowk|krupnik|flak|kwasnic|minestron|gazpacho|ramen|pho$|bulion|botwin)/,ciast:/^(ciast|sernik|szarlot|jablecznik|makow(iec|c)|piernik|keks|babk|brownie|tort|murzyn|karpatk|napoleonk|wuzetk|biszkopt|tiramisu|plac(ek|k)|mazur(ek|k)|strudel|pavlov|tart)/,
  kotlet:/^(kotlet|schab|mielon|sznycel|kurcz|indyk|drob|soj)/,filet:/^(filet|piers|kurcz|indyk|kaczk|ryb|losos|dorsz|mintaj|halibut|tilapi|pstrag|sandacz|morszczuk|mirun|sledz|makrel|fladr|okon|szczupak|karp|wegorz|tunczyk|plamiak|pang)/,stek:/^(stek|wolow|antrykot|rostbef|poledwic|ligaw|lopatk|karkowk|losos|tunczyk|kalafior)/,
  sos:/^(sos|ketchup|majonez|musztard|pesto|tzatziki|guacamol|salsa|curry)/,krem:/^(krem|nutell|mascarpon|budyn)/,napoj:/^(napoj|col[ai]|pepsi|sprit|fant|sok|wod|piw|lemoniad|oranzad|kompot|herbat|kaw|kefir|maslank|energ|izoton|tonik|mlek|jogurt)/};
const STAN=/(^| )(such|ugotowan|surow|pieczon)[a-z]*/,rodzaj=n=>n.replace(/\([^)]*\)/g,' ').replace(STAN,'').trim(),STANS=/^(such|gotowan|surow|pieczon|smazon|grillowan)$/;
/* co znaczy samo słowo: przy tych wzorcach nie szkodzi, że reszta nazwy nie padła */
const DOM=[['babk',/^babka marm/],['ramen',/^ramen z wiep/],['aglio',/^spaghetti aglio/],['quino',/^komosa ryzowa.*ugot/],['pho',/^pho /],['gyros',/^gyros w picie/],['burrit',/^burrito z kur/],['quesadill',/^quesadilla z kur/],['gyoz',/^gyoza smaz/],['carpacci',/^carpaccio wol/],['bibimbap',/^bibimbap/],['sajgonk',/^sajgonki smaz/],['carbonar',/^makaron carbonara$/],['chrzan',/^chrzan tarty$/],['matcha',/^matcha latte/],['tacos',/^tacos z wol/],['owoc',/^owoce miesz/],['pasztecik',/^paszteciki z kapusta/],['piernik',/^pierniki$/],['ocet',/^ocet spirytusowy$/],['zurawin',/^zurawina suszona$/],['kaczk',/^kaczka ze skora piecz/],['ges',/^ges ze skora piecz/],['latt',/^kawa latte$/],['capres',/^salatka caprese$/],['wieprzowin',/^wieprzowina pieczona$/],['kurczak',/^(piers|filet|poledwiczki).*kurczak(?!.*(panier|skora))/],['indyk',/^(piers|filet).*indyk/],['ryz',/^ryz bialy (such|ugot)/],['kasz',/^kasza gryczana/],['makaron',/^makaron (such|ugot)/],['orzech',/^orzechy wloskie$/],['platk',/^platki owsiane/],
  ['tunczyk',/^tunczyk w sosie wl/],['ser',/^ser zolty gouda/],['kaka',/^kakao na mleku/],['jajecznic',/^jajecznica na masle/],['ziemniak',/^ziemniaki$/],['mlek',/^mleko 2%/],['schabow',/^kotlet schabowy pan/],['mielon',/^kotlet mielony/],['cola',/^cola$/],['paluszk',/^paluszki slone/],['czekolad',/^czekolada mleczna/],['kielbas',/^kielbasa slaska/],['sledz',/^sledz w oleju$/],['daktyl',/^daktyle susz/],['frytk',/^frytki$/],['galaretk',/^galaretka owocowa z owocami/],['gulasz',/^gulasz wolowy$/],['chips',/^chipsy ziemniaczane$/],['uszk',/^uszka z grzybami$/],['poledwic',/^poledwica wolowa$/],['szarlotk',/^szarlotka$/]];
/* słowa, których nie ma w nazwie, a ludzie ich używają */
const INACZEJ=[[/^surowka z kapusty *$/,['coleslaw'],20,.5],[/^pizza z szynk/,['capriccios','capricios','vesuvi'],1,.05],[/^pizza salami/,['diavol'],1,.05],[/^sos winegret/,['vinaigrett']],[/^borowki$/,['jagod']],[/^boczek$/,['bekon']],[/^pieczarki$/,['grzyb'],20,.3],[/^chleb tostowy/,['tost']],[/^odzywka bialkowa/,['szejk']],[/^koktajl/,['szejk']],[/^szynka drobiowa/,['wedlin']],[/^dzem/,['konfitur']],[/^ciastka/,['ciasteczk']],[/^ciasteczka/,['ciastk']],[/^kotlet schabowy/,['schab']],[/^kotlet z piersi kurczaka/,['drobiow'],20,.32],[/^krem z dyni/,['dyniow']],[/^krem z /,['zup'],19,.03],[/^kurczak pieczony *$/,['rozn'],20,.16],[/^kasza jaglana na mleku/,['jaglank']],[/^croissant$/,['rogal','rogalik']],[/^krem czekoladowo-orz/,['nutell'],20,1.2],[/^biszkopty z gal/,['delicj']],[/^napoj (owsian|migdal|sojow|ryzow|kokos)/,['mlek']],[/^dorsz$/,['ryb'],20,.3],[/^makowiec$/,['strucl']],[/^nozki wieprzowe got/,['galaret']],[/^kluski z makiem/,['makielk','makowk']],[/^salatka sledziowa/,['szub']],[/^grzane wino/,['grzanc']],[/^prosecco/,['szampan']],[/^cukierki w czekoladzie/,['czekoladk','pralin','pralink']],[/^wodka smakowa/,['nalewk']],[/^mieszanka studencka$/,['bakal']],[/^piernik *$/,['#piernik']],[/^pancakes/,['pancak','pankejk']],[/^kurczak po chinsku/,['chinczyk']],[/^napoleonk/,['kremowk']],[/^placek po wegier/,['cygansk'],1,.16],[/^musaka$/,['moussak']],[/^kawa mrozona latte/,['frapp']],[/^risotto z grzyb/,['pieczark'],1,.1],[/^dal z socz/,['dahl']],[/^sos barbecue/,['bbq'],1,.1],[/^tacos/,['taco']],[/^fasola .*z puszki/,['konserwow'],2,.08],[/^napoj bialkowy/,['proteinow','protein'],1,.12,0],[/^(jogurt|chleb|baton|serek) proteinowy/,['bialkow','wysokobialkow','protein'],1,.12,0],[/^(mleko|ser) wysokobialkow/,['proteinow','bialkow','protein'],1,.12,0],[/^mleko skondensowane/,['zageszczon'],1,.12],[/^mieszanka warzyw mroz/,['warzywn'],1,.12],[/^kielbasa krakowska$/,['krakowsk'],1,.55],[/^ser edamski/,['edam'],1,.12],[/^krakowska sucha$/,['kielbas'],3,.01],[/^karkowka$/,['karczk']],[/^poledwica sopocka/,['miodow'],1,.12],[/^ser salatkowy/,['favit']],[/^napoj gazowany$/,['mirind']],[/^burger wegetarian/,['warzywn','roslinn','wegansk'],1,.05],[/^napoj izotoniczny$/,['powerad','isostar','gatorad','izotonik']],[/^podudzie z kurczaka ze skora piecz/,['palk']],[/^noga z kurczaka ze skora piecz/,['nozk']],[/^szampan bezalk/,['piccol','picol'],0,.8]];
const DANIA=/^(kurczak|indyk|ryz|makaron|kasz|ziemniak)$/; // „Kurczak z ryżem i warzywami” z wczoraj to danie, a nie to, co ktoś dziś nazywa kurczakiem
const DOMW=new Set(['chips','galaretk','gulasz','uszk','poledwic','szarlotk']);
const DOMS=new Set(DOM.map(x=>x[0])),zDom=(c,s,k)=>c.dom?.includes(s)?1:DOMS.has(s)&&!k&&(c.f.rc||c.f.fav)&&!(DANIA.test(s)&&/ (z|ze|w|na) /.test(c.n))?2:0; // z historii wystarczy, że słowo jest głową nazwy
const slowa=s=>s.replace(/(\d),(\d)/g,'$1.$2').match(/\d+(?:\.\d+)?%|[a-z]+/g)||[];
/* Lista do rozpoznawania: najpierw to, co ktoś je (lista), potem wbudowana (stala). Ta sama nazwa drugi raz zostawia przy pierwszej swoją porcję (dg): po niej widać, czy porcja z historii jest czyjaś, czy tylko zwykła z listy.
   moje: miary poprawione przez człowieka (core/moje-miary.js), wygrywają z tabelami.
   Rzeczy człowieka to kilkadziesiąt nazw, więc ich spis (Spis) układa się cały po każdym zapisie. Lista wbudowana się nie zmienia, a zdanie pyta o kilka słów z dwóch tysięcy, więc jej spis (Stala) układa się sam, słowo po słowie, gdy któreś padnie.
   Oba mają to samo: post (rdzeń -> w których nazwach stoi i ile kosztuje, gdy reszty nazwy brakuje), rody (ta sama rzecz sucha, surowa i ugotowana), naz (nazwa -> rzecz), glowy i rzecz (pierwsze słowa nazw i ich rdzenie), cale (nazwy ze spójnikiem), bezy („leczo bez kiełbasy”), voc (rdzenie do literówek). */
export function kandydaci(lista,miary,moje,stala){const M=new Spis(lista,miary,moje);if(!stala)return M;let B=stale.get(stala);if(!B)stale.set(stala,B=new Stala(stala,miary));return new Razem(M,B,miary,moje)}
const stale=new WeakMap,zMoimi=(f,u,mo)=>({...f,units:mo?[...Object.entries(mo),...(u||[]).filter(x=>!mo[x[0]])]:u,moje:mo});
/* czy słowo (bez ogonków) stoi w jakiejś nazwie z listy, także jako zdrobnienie */
export const znane=(n,J)=>J.post.has(stem(n))||zdrob(n).some(s=>J.post.has(s));
/* Wzory z INACZEJ i DOM zaczynają się od znanych liter, więc nazwa pyta tylko te, które mogą pasować: dwa albo trzy zamiast stu dwudziestu. poczatki: od czego zaczyna się nazwa, która pasuje do wzoru */
const poczatki=({source:z})=>{const m=/^\^\(([a-z| ]+)\)(?![?*{])/.exec(z);if(m)return m[1].split('|');const[,w,x]=/^\^([a-z ]+)([?*{])?/.exec(z);return[x?w.slice(0,-1):w]};
const wiadra=L=>{const W=new Map;L.forEach((x,i)=>{for(const t of new Set(poczatki(x.re).map(t=>t.slice(0,2)))){const a=W.get(t);if(a)a.push(x);else W.set(t,[x])}});return n=>{const a=W.get(n.slice(0,2)),o=[];if(a)for(const x of a)if(x.re.test(n))o.push(x.x);return o}};
const inaczej=wiadra(INACZEJ.map(x=>({re:x[0],x}))),doDom=wiadra(DOM.map(x=>({re:x[1],x:x[0]}))),INNE=new Map;for(const[re,ss]of INACZEJ)for(const s of ss)INNE.set(s,[...INNE.get(s)||[],...poczatki(re)]); // INNE: rdzeń, którego w nazwie nie ma -> od czego zaczynają się nazwy, które go znaczą
// słowo z nazwy: rdzeń i co znaczy; te same słowa wracają w nazwach po kilka razy
const slowoN=zPamiecia(r=>{const s=stem(r);return{s,lek:LEKKIE.test(s),zmi:ZMIENIA.test(s),smak:SMAK.test(s),gl:GLOWA.test(s),przy:PRZYIM.test(r)||r==='do',laczy:/^(we?|na|u|do|po|przed|przy|ze?|od)$/.test(r)||WYP.test(r)||JADL.test(r)}},16000);
const NIERZECZ=/^(czekoladowe|grzane|bita|czarne|czerwone|suszon[ae]|weganski|zrazowa|kruche|krwawa|mloda|modra|biala|ptasie|wsciekly)$/;
/* Jedna rzecz: f produkt, n nazwa, j miejsce na swojej liście, P kara za brak wszystkich słów, kg za brak pierwszego, kol0 i kol pierwszeństwo tego, co ktoś je; W: [rdzeń, wpis do post], gl: pierwsze słowo, N: słowa bez nawiasów */
function rzeczZ(f,n,j,st){const naw=n.includes('('),t=naw?n.replace(/\([^)]*\)/g,' '):n,N=slowa(t),dom=doDom(t),W=[],c={f,n,j,st,P:0,spoj:n.includes(' i '),kg:0,kol0:f.rc?-.2:f.fav?-.1:0,kol:0,dom:dom.length?dom:null,stan:STAN.test(t),W,N,gl:''};
  let k=0,po=0,bez=0;const add=(r,s,kara,rdzen)=>{c.P+=kara;W.push([s,{c,k:k++,r,kara,rdzen,bez}])};
  for(const r of N){if(r==='i'||r==='po'||r==='o')continue;const w=slowoN(r);if(w.przy){po=1;bez=r==='bez';continue}
    if(!k){c.gl=r;c.kg=w.gl?.12:.4}
    add(r,w.s,w.s==='drobiow'?.06:w.lek||r.length<2?.03:w.zmi&&!(f.rc&&w.smak)?.4:!k?c.kg:po?f.rc?.08:.16:.12,!po||w.lek?1:0);bez=false}
  if(naw)for(const p of n.match(/\([^)]*\)/g)||[])for(const r of slowa(p))if(r.length>2&&!PRZYIM.test(r))add(r,stem(r),.01,0);
  for(const[,ss,k=0,kara=c.kg,rdzen=1]of inaczej(t))for(const s of ss)W.push([s,{c,k,r:s,kara,rdzen}]);
  return c}
const zeSpojnikiem=c=>c.N.length>1&&c.N.length<9&&c.N.some(r=>slowoN(r).laczy)?c.N.map(r=>r.length<3?r:stem(r)):null,bezCzego=n=>n.includes(' bez ')&&/^(.+) bez ([a-z]+)$/.exec(n);
const dluzsze=V=>[...V].filter(s=>s.length>=4),rzeczy=G=>new Set([...G].filter(g=>!NIERZECZ.test(g)).map(stem)),doMapy=(M,k,x)=>{const a=M.get(k);if(a)a.push(x);else M.set(k,[x])};
class Spis{
  constructor(lista,miary,moje){const post=this.post=new Map,rody=this.rody=new Map,naz=this.naz=new Map,G=this.glowy=new Set,cale=this.cale=new Map,bezy=this.bezy=new Map,K=this.K=[];
    for(const f of lista){const n=nz(f.name),x=naz.get(n);if(x){x.f.dg=f.g;continue}if(!(f.g>0)||f.szuk)continue;
      const c=rzeczZ(zMoimi(f,miary(f.name),moje&&moje[n]),n,K.length,0),z=zeSpojnikiem(c),b=bezCzego(n);K.push(c);naz.set(n,c);G.add(c.gl);for(const[s,x]of c.W)doMapy(post,s,x);
      if(z)doMapy(cale,z[0],z);if(b)bezy.set(b[1],stem(b[2]));if(c.stan&&!f.rc)doMapy(rody,rodzaj(n),c)}
    for(const c of K)c.kol=.05*c.j/K.length+c.kol0}
  kol(c){return c.kol}
  get rzecz(){return this.rz??=rzeczy(this.glowy)}
  get voc(){return this.vo??=dluzsze(this.post.keys())}}
const zPyt=f=>{const M=new Map;return{get(s){let x=M.get(s);if(x===undefined)M.set(s,x=f(s)??null);return x??undefined},has(s){return this.get(s)!==undefined}}}; // odpowiedź układa się przy pierwszym pytaniu i zostaje
class Stala{
  constructor(B,miary){const N=[],F=this.F=[],nr=this.nr=new Map,ost=this.ost=new Map,dg=new Map;bezOgonkow(B).forEach((n,i)=>{const f=B[i];ost.set(n,f.g);if(nr.has(n))dg.set(nr.get(n),f.g);else if(f.g>0&&!f.szuk){nr.set(n,F.length);F.push(f);N.push(n)}}); // ost: porcja przy ostatnim wystąpieniu nazwy
    const T=this.T=new Nazwy(N),C=[],c=this.c=j=>C[j]??=rzeczZ({...F[j],units:miary(F[j].name),moje:undefined,...(dg.has(j)?{dg:dg.get(j)}:{})},N[j],j,1),
      gdzie=(w,f)=>/%$/.test(w)?T.gdzie(w.replace('.',','),f):T.gdzie(w,f,lit),po=I=>[...new Set(I)].sort((a,b)=>a-b).map(c),niepuste=a=>a.length?a:null;
    this.post=zPyt(s=>{const I=[],o=[];for(const w of this.formy.get(s)||[])gdzie(w,i=>{I.push(i)});for(const p of INNE.get(s)||[])T.od(p,i=>{I.push(i)});for(const x of po(I))for(const[r,w]of x.W)if(r===s)o.push(w);return niepuste(o)});
    this.cale=zPyt(s=>{const I=[];for(const w of this.formy.get(s)||[])gdzie(w,i=>{I.push(i)});return niepuste(po(I).filter(x=>x.N[0].length<3?x.N[0]===s:stem(x.N[0])===s).map(zeSpojnikiem).filter(Boolean))});
    this.naz={get:n=>nr.has(n)?c(nr.get(n)):undefined,has:n=>nr.has(n)};
    this.bezy=zPyt(n=>{let o=null;T.od(n+' bez ',i=>{const b=bezCzego(N[i]);if(b&&b[1]===n)o=stem(b[2])});return o});
    this.rody=zPyt(r=>{if(!this.ro){this.ro=new Map;N.forEach((n,i)=>{if(STAN.test(n))doMapy(this.ro,rodzaj(n),i)})}return niepuste((this.ro.get(r)||[]).map(c).filter(x=>x.stan))})}
  get formy(){if(!this.fo){const M=this.fo=new Map,W=new Set((/\d,\d/.test(this.T.J)?this.T.J.replace(/(\d),(\d)/g,'$1.$2'):this.T.J).match(/\d+(?:\.\d+)?%|[a-z]+/g));for(const w of W)doMapy(M,stem(w),w)}return this.fo} // rdzeń -> słowa, które go mają
  get glowy(){return this.gl??=new Set(this.T.N.map((n,i)=>{const w=/^[a-z]+/.exec(n)?.[0];return w&&!slowoN(w).przy&&!/^(i|po|o)$/.test(w)?w:this.c(i).gl}))}
  get rzecz(){return this.rz??=rzeczy(this.glowy)}
  get voc(){return this.vo??=dluzsze(new Set([...this.formy.keys(),...INNE.keys()]))}}
class Razem{
  constructor(M,B,miary,moje){const zm=new Map,ile=B.F.length,n=M.K.length,w=this.kolB=new Float64Array(ile); // zm: rzeczy z listy wbudowanej, które ktoś je sam (null) albo ma do nich własną miarę
    for(const[k,x]of M.naz){if(B.ost.has(k))x.f.dg=B.ost.get(k);if(B.nr.has(k))zm.set(B.nr.get(k),null)}
    for(const k in moje||{}){const j=B.nr.get(k);if(j>=0&&!zm.has(j)){const c=B.c(j);zm.set(j,{...c,f:zMoimi(c.f,miary(c.f.name),moje[k])})}}
    const L=n+ile-[...zm.values()].filter(x=>!x).length;let i=n;for(let j=0;j<ile;j++){w[j]=.05*i/L;if(zm.get(j)!==null)i++}for(const c of M.K)c.kol=.05*c.j/L+c.kol0;
    const moja=c=>{const x=c.st?zm.get(c.j):undefined;return x===undefined?c:x},zlacz=(m,b,f)=>{const y=b&&zm.size?b.map(f).filter(Boolean):b||[];return m?y.length?[...m,...y]:m:y.length?y:null},wpis=x=>{const c=moja(x.c);return c===x.c?x:c&&{...x,c}};
    this.post=zPyt(s=>zlacz(M.post.get(s),B.post.get(s),wpis));this.rody=zPyt(s=>zlacz(M.rody.get(s),B.rody.get(s),moja));this.cale=zPyt(s=>zlacz(M.cale.get(s),B.cale.get(s),x=>x));
    this.naz={get:s=>M.naz.get(s)||(x=>x&&moja(x))(B.naz.get(s)),has:s=>M.naz.has(s)||B.naz.has(s)};this.bezy={get:s=>B.bezy.get(s)??M.bezy.get(s)};this.M=M;this.B=B}
  kol(c){return c.st?this.kolB[c.j]:c.kol}
  get glowy(){return this.gl??={has:s=>this.M.glowy.has(s)||this.B.glowy.has(s)}}
  get rzecz(){return this.rz??={has:s=>this.M.rzecz.has(s)||this.B.rzecz.has(s)}}
  get voc(){return this.vo??=[...this.M.voc,...this.B.voc.filter(s=>!this.M.post.has(s))]}}
const lit=c=>c>96&&c<123;
// „kanapka z łososiem”, „bułka z kurczakiem i pomidorem”: na pieczywie leży trochę, a nie porcja obiadowa. Twaróg albo serek, który ktoś już wpisywał, zostaje w jego porcji, a „serek wiejski” do bułki to cały kubek
const PIECZYWO=/^(chleb|bulk|bajg|tost|grzank|ciabat|bagiet|pumpern|chalk|pita|rogal|croissant|tortilla p)/,NACHLEB=/^(losos|tunczyk|makrel|pstrag|piers|filet|schab|wieprzowina (pieczon|duszon)|indyk|kurczak \(|kurczak pieczon|poledwic|karkowk|twarog|serek|pomidor|ogorek|papryk|rzodkiew)/;
const PLASTRY=/^(ser (zolt|goud|edam|chedd|mozz|topiony w)|szynk|salami|poledwic|wedlin|baleron|filet wedzony|krakowska)/; // plasterki: jeden na kromkę, a na pierwszą półtora
const ZUPA=/^(zup|rosol|barszcz|zurek|krem z|kapusniak|grochowk|krupnik|flaki|chlodnik|bulion)/;

/* literówka o jeden znak (dyktowanie też je robi); dopiero gdy słowa nie ma w słowniku */
function blisko(a,b){const d=a.length-b.length;if(d>1||d<-1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;return d>0?a.slice(i+1)===b.slice(i):d<0?a.slice(i)===b.slice(i+1):a.slice(i+1)===b.slice(i+1)}
function trafienia(t,J){
  if(t.traf!==undefined)return t.traf;const m=new Map;
  const wez=(s,sila,lit)=>{for(const x of J.post.get(s)||[]){if(x.bez&&!t.bez)continue;
    const krotkie=t.r.length<=3&&s===stem(t.r)&&x.r!==t.r&&!SYN[t.r]&&!/%/.test(t.r);if(krotkie)continue; // trzy litery to za mało na zgadywanie odmiany
    const v=(x.r===t.r?1:sila)+x.kara,y=m.get(x.c);if(!y||y.v<v)m.set(x.c,{v,kara:x.kara,k:x.k,rdzen:x.rdzen,lit})}};
  if(t.s==='mak'){const mk=/^mąk/.test(t.o||'')||t.r==='maka'?/^maka$/:t.r==='maki'?/^maki$/:/^mak(?!a$|i$)/;for(const x of J.post.get('mak')||[])if(mk.test(x.r))m.set(x.c,{v:1+x.kara,kara:x.kara,k:x.k,rdzen:x.rdzen,lit:0});return t.traf=m.size?m:null} // mąka, mak i maki mają ten sam rdzeń
  wez(t.s,.97,0);if(t.s2)wez(t.s2,.9,0);
  if(!m.size&&t.s.length>=6&&!/%/.test(t.s))for(const s of J.voc)if(s[0]===t.s[0]&&blisko(t.s,s))wez(s,.75,1);
  return t.traf=m.size?m:null}

/* wszystkie produkty zaczynające się w kawałku s: [koniec, kandydat, punkty, ...] */
function odcinki(T,s,J){
  const out=[];let A=null,przy=0,ii=0,ile=0,op=0,pel=0; // pel: dokąd sięga cała nazwa z kilku słów
  for(let j=s;j<T.length&&ile<7;j++){const t=T[j];
    if(t.t==='p'){przy=1;continue}if(t.t==='i'){ii=1;continue}if(t.t!=='w')break;
    let m=trafienia(t,J),B=new Map;if(m&&t.bez)m=new Map([...m].filter(([c])=>/ bez /.test(c.n)));
    if(m)if(!A)for(const[c,x]of m)B.set(c,{v:x.v,kara:x.kara,b:1<<x.k,rdzen:x.rdzen,tr:!x.k||!LEKKIE.test(t.s),pz:!x.rdzen,lit:x.lit,dom:zDom(c,t.s,x.k)});
      else for(const[c,y]of A){const x=m.get(c);if(x&&!(y.b&1<<x.k)&&!(!x.k&&T[j-1].t==='p'&&!c.f.rc&&!c.f.fav&&!(J.rzecz.has(T[j-2]?.s)&&/ na | ze? \S+(ą|em|[ay]mi)( |$)/.test(c.f.name))))B.set(c,{v:y.v+x.v,kara:y.kara+x.kara,b:y.b|1<<x.k,rdzen:y.rdzen|x.rdzen,tr:y.tr||!x.k||!LEKKIE.test(t.s),pz:y.pz,lit:y.lit|x.lit,zw:x.rdzen?y.zw:1,dom:y.dom||zDom(c,t.s,x.k)})}
    if(!B.size){if(t.opc&&A){op+=.05;continue}break}
    A=B;ile++;let b=null,wl=0;const wsz=[];if(ile<2&&DOMW.has(t.s))for(const[c,y]of A)if(y.dom>1)wl=Math.max(wl,y.v-c.P-J.kol(c)); // kto je zawsze „Chipsy lekko solone”, dostaje je po samym „chipsy”
    for(const[c,y]of A){if(!y.tr||!y.rdzen&&!y.dom||ii&&!c.spoj||y.lit&&ile<2&&!(y.b&1))continue;
      if(ile>1&&(c.n==='kurczak z ryzem i warzywami'&&!(y.b&2)&&!c.f.rc&&!c.f.fav||/^(koktajl owocowy|zupa z kurczakiem i makaronem) z puszki$/.test(c.n)&&!/^puszk/.test(t.s)))continue; // „kurczak z warzywami”: o ryżu nikt nie mówił
      // samo „kurczak” to pierś z kurczaka, więc nieobecna głowa nazwy nic nie kosztuje
      const dom=y.dom===1&&wl>y.v-c.P-J.kol(c)?0:y.dom,p=y.v-(dom===1&&ile<2?y.kara:c.P)-J.kol(c)-op+(dom?.25+(y.b&1||ile<2?0:c.kg):0)-(y.rdzen&&y.zw&&!przy?.3:0)-(y.pz&&y.rdzen&&!dom?.4:0),w={c,p,y};wsz.push(w);if(ile>1&&c.P-y.kara<.011)pel=j+1;if(!b||p>b.p)b=w}
    if(b&&ile<2&&b.p<.55)b=null; // samo „owoce” to nie owoce kandyzowane
    if(b)out.push({j:j+1,c:b.c,p:b.p,reszta:b.c.P-b.y.kara,ile,lit:b.y.lit,dom:b.y.dom,glowa:b.y.b&1,lekka:b.c.kg<.4,wsz})}
  out.pel=pel;return out}

/* „Zimne piwo”, „wiejska kiełbasa”, „panierowany kalafior”: przymiotnik stoi przy jedzeniu, a razem nie ma ich w żadnej nazwie. Sam dostałby osobny produkt
   (nóżki w galarecie, serek wiejski, schabowy), więc odpada, a jedzenie prosi o sprawdzenie, gdy przymiotnik naprawdę coś zmienia. */
const PRZ=WZ(/^((ostr|slab|dojrzal|mlod|ciepl|bial|modr|mokr|chud|gest|tlust|prost|soczyst|puszyst|zolt|tward|grub|kruch|such|obfit|szar|bit|tart|prawdziw|leniw|swiez|kwasn)(y|a|e|ego|ej|ych|ym|ymi)|(slodk|lekk|miekk|cienk|sypk|szybk|krotk|dlug|gorzk|rzadk|\w*(sk|ck|utk))(i|a|ie|iego|iej|ich|im|imi)|\w+(ow|on|an|en|n|ac)(y|a|e|ego|ej|ych|ym|ymi))$/),
  RZECZ=WZ(/^(kielbas|klusk|misk|plack|klock|polow|krow|glow|winogron|melon|makaron|baton|bulion|minestron|mascarpon|provolon|cytron|banan|smietan|kasztan|lasagn|mann|parmezan|penn|ziarn|win[aey]$|tac[ae]|prac[ay]|tysiac|pasztetow|panna|sarn|wann)|[^n][iy]n[aey]$/),
  POCZ=/^(czekoladow|mlod|grzan|bial|bit|czarn|czerwon|kruch|suszon|wegansk)/,SAM=/^(rusk|leniw|slask|schabow|mielon|gryczan|jaglan)/,
  OBOJ=/^(zimn|ciepl|gorac|swiez|smaczn|ulubion|szybk|lekk|chrupiac|sycac|slynn|swiateczn|niedzieln|codzienn|klasyczn|tradycyjn|polsk|prawdziw|zdrow|pozywn|kupn|sklepow|porann|wieczorn|obiadow|sniadaniow|kolacyjn|gotow|krojon|mlod|aromatyczn|delikatn|pachnac|rozgrzewajac|cudown|genialn|fajn|now|ostatn|soczyst|puszyst|prost|mocn|slab|dojrzal|grub|cienk|gest)/;
export const przymiotnik=r=>r.length>3&&PRZ.test(r)&&!RZECZ.test(r);
const przyRzeczy=(p,r)=>/ego$/.test(p)?/[au]$/.test(r):/ej$/.test(p)?/[yie]$/.test(r):/[yi]ch$/.test(p)?true:/[yi]mi$/.test(p)?/mi$/.test(r):/[yi]m$/.test(p)?/(em|[yi]m)$/.test(r):/a$/.test(p)?/a$|^(marchew|cukini)$/.test(r):/e$/.test(p)?/[oeiy]$|^(jajk|jajeczk|jablk|warzyw|skrzydelk|udk|ciastk|ciasteczk|ziarn|winogron|zeberk|piw|win|jaj|mleczk|winogrono)a$/.test(r):/[^aeiouy]$/.test(r);
function okreslenia(T,J){
  // „biały ser”, „ser biały”: twaróg półtłusty, chyba że ktoś je inny albo zaraz mówi, jaki („ser biały chudy”)
  for(let i=0;i<T.length;i++){const t=T[i],n=T[i+1],n3=T[i+2];if(t.t!=='w'||n?.t!=='w'||!(/^ser(a|em|y)?$/.test(t.r)&&/^bial/.test(n.r)||/^bial/.test(t.r)&&/^ser(a|em|y)?$/.test(n.r)))continue;
    if(T[i-1]?.t==='p'&&/^(pierog|nalesnik|drozdzowk|knedl|croiss)/.test(T[i-2]?.s||'')){const k=/^bial/.test(t.r)?i:i+1;T.splice(k,1);continue} // „pierogi z białym serem” są na liście jako „z serem”
    const swoj=x=>[...trafienia(x,J)||[]].some(([c])=>c.f.rc||c.f.fav),wsp=[...trafienia(t,J)||[]].filter(([c])=>trafienia(n,J)?.has(c)),M3=n3?.t==='w'&&trafienia(n3,J);if(wsp.some(([c])=>c.f.rc||c.f.fav||M3&&M3.has(c)))continue;
    const tw={...t,r:'twarog',s:'twarog',s2:'',traf:undefined,b:n.b};T.splice(i,2,tw,...swoj(tw)||n3?.t==='w'&&/^(chud|tlust|poltlust|wiejsk|smietank|grani|mielon|homog)/.test(n3.r)?[]:[{...n,r:'poltlusty',s:stem('poltlusty'),s2:'',traf:undefined,nar:0}])}
  const razem=(a,b)=>{const A=trafienia(a,J),B=A&&trafienia(b,J);if(B)for(const[c,x]of A){const y=B.get(c);if(y&&y.k!==x.k)return true}return false},
    sam=t=>{if(SAM.test(t.r))return true;for(const[c,x]of trafienia(t,J)||[])if(!x.lit&&(c.dom?.includes(t.s)||!x.k&&!POCZ.test(c.n)||x.k===1&&/^(zupa|kotlet) /.test(c.n)))return true;return false};
  // „sos węgierski”, „sos sezamowy”: nie ma go na liście, a samo „węgierski” dałoby placek
  for(let i=1;i<T.length;i++){const t=T[i],p=T[i-1];if(t.t==='w'&&p.t==='w'&&p.s==='sos'&&PRZ.test(t.r)&&!/^(schabow|mielon|rusk)/.test(t.r)&&!razem(p,t)&&![...trafienia(t,J)||[]].some(([,x])=>!x.k)){t.s='#'+t.r;t.s2='';t.traf=undefined}}
  for(let i=T.length-1;i>=0;i--){const t=T[i];if(t.t!=='w'||t.bez||t.opc||!przymiotnik(t.r)||sam(t))continue;const n=T[i+1],p=T[i-1];
    if(p?.t==='|'&&(!n||/^[|i]$/.test(n.t))&&OBOJ.test(t.r)&&T.slice(0,i).some(x=>x.t==='w')){T.splice(--i,2);continue} // „kawa, mocna”
    if(p?.t==='w'&&razem(p,t))continue;const x=n?.t==='w'&&przyRzeczy(t.r,n.r)?n:p?.t==='w'&&!STANS.test(t.s)&&(!PRZYM.test(t.r)||[...trafienia(t,J)||[]].some(([,y])=>!y.k))&&przyRzeczy(t.r,p.r)?p:null;if(!x||razem(t,x))continue;
    x.rz=x.rz||[x.a,x.b];x.a=Math.min(x.a,t.a);x.b=Math.max(x.b,t.b);if(!OBOJ.test(t.r))x.obc=1;T.splice(i,1)}
  return T}

export function zdanie(tekst,J){
  tekst=dopow(String(tekst??'').replace(WZ(/,\s*(?:z?wa[żz]on[a-ząęy]*|waga)(?= (?:przed|po|na) )/gi),m=>' '.repeat(m.length)),J); // „pierś 100 g, ważona przed smażeniem”: opis, a nie następna rzecz; długość tekstu zostaje
  const T=okreslenia(kawalki(tekst,J),J),memo=new Map,od=[];
  T.kino=/(^|[^a-z])kin(o|ie|a)([^a-z]|$)/.test(nz(tekst));
  for(const t of T)if(t.nar===.7&&!J.glowy.has(t.r))t.nar=0; // „z szynka” to mianownik bez ogonka, „z kurczaka” na pewno dopełniacz
  const nom=t=>t&&t.t==='w'&&(J.glowy.has(t.r)||t.zd&&/(k[aio]|[eiy]k)$/.test(t.r)),dop=t=>t&&t.t==='w'&&!nom(t)&&!!trafienia(t,J);
  // „koło 15 kawa”, „lody po 21”: to godzina; sztuki są przy dopełniaczu liczby mnogiej („koło 15 orzechów”) i po rzeczy w liczbie mnogiej („orzechy około 20”)
  for(let i=0;i<T.length;i++)if(T[i].h){const n=T[i+1];let k=i-1;while(T[k]?.t==='f')k--;const p=T[k];if(n?.t==='w'?nom(n)&&!/^(sushi|nigiri|maki|gyoza)$/.test(n.r)||!/ow$|[^aeiouy]$|(cj|sn)i$|^(sushi|nigiri|maki|gyoza)$/.test(n.r):T[i].h>1||p?.t!=='w'||!(/[iy]$/.test(p.r)||/a$/.test(p.r)&&!nom(p)))T.splice(i--,1)}
  const N=T.length;
  const szt=a=>!a.m&&(!a.u&&a.n<=15||a.u==='trochę');
  // „kasza jaglana”, „mięso mielone”: początek jednej nazwy z listy, więc nie dzieli się go na dwa produkty, choćby ktoś codziennie jadł gryczaną
  const fraza=(a,b)=>{const A=a.t==='w'&&trafienia(a,J),B=A&&trafienia(b,J);if(B)for(const[c,x]of A)if(!x.k&&x.rdzen&&!x.lit&&!c.f.rc&&!c.f.fav){const y=B.get(c);if(y&&y.k===1&&y.rdzen&&!y.lit)return true}return false};
  // „zupa schabowy”, „kotlet ziemniaki”: q to następna rzecz, a nie nazwa tej ogólnej (TO_SAMO). „Schabowy” i „grahamka” nie zaczynają nazwy z listy, ale same znaczą jedną rzecz
  const inna=(s,q,e)=>{const n=T[q];if(n.nar===1&&!J.glowy.has(n.r))return false;if(J.rzecz.has(n.s))return!TO_SAMO[s].test(n.r);
    let k=q;while(T[k]?.t==='w'&&PRZYM.test(T[k].r)&&!J.rzecz.has(T[k].s))k++; // „kotlety pieczone ziemniaki”: pieczone są ziemniaki
    if(k>q&&T[k]?.t==='w'&&T[k].nar!==1&&J.rzecz.has(T[k].s)&&!TO_SAMO[s].test(T[k].r)&&MIANOW.test(n.r)&&zgoda(n.r,T[k].r)&&(!zgoda(n.r,e)||s!=='zup'&&(od[q]||(od[q]=odcinki(T,q,J))).some(o=>o.j>k&&o.ile>1&&stem(slowa(o.c.n)[0])===T[k].s)))return true;
    const o=(od[q]||(od[q]=odcinki(T,q,J))).find(o=>o.ile<2&&(o.dom||!PRZYM.test(n.r)||/^wedlin/.test(n.r)));return!!o&&!TO_SAMO[s].test(o.c.n)};
  // „dwa jajka żurek”, „jabłko kompot”: żurek z jajkiem i kompot z jabłek mówi się od żurku i od kompotu, więc tu są dwie rzeczy
  const odwrot=(i,o)=>{if(o.ile<2||!J.rzecz.has(T[i].s)||PRZYM.test(T[i].r)||/(ego|ych|ich)$/.test(T[i].r))return false;const g=stem(slowa(o.c.n)[0]);if(/^sos .*do salatek/.test(o.c.n)&&T[o.j-1].r==='salatka'&&T[o.j-2]?.t!=='p')return true;return g!==T[i].s&&!/^roll/.test(g)&&T.slice(i+1,o.j).some((x,k)=>x.t==='w'&&x.s===g&&!x.nar&&T[i+k].t!=='p'&&!PRZYM.test(x.r))};
  /* m: 0 nic, 1 czeka ilość z kawałka a, 2 tuż za produktem bez ilości, 4 tuż za produktem z ilością, 3 i 5 to samo po przyimku.
     d: czy ilości stoją przed produktem (1), czy po nim (2); ludzie mówią konsekwentnie, więc zmiana kosztuje. */
  const kon=k=>!T[k]||T[k].t!=='w'&&T[k].t!=='A'||STANS.test(T[k].s)&&(!T[k+1]||!/[wA]/.test(T[k+1].t));
  function f(i,m,d,a){
    const key=i*20+m*3+d;if(memo.has(key))return memo.get(key);
    let best={v:-1e9};const zgub=m===1?-1:0,gub=m===1?{brak:a,a:-1}:null,daj=(k,v,co)=>{if(k.v+v>best.v)best={v:k.v+v,co,dalej:k}};
    if(i>=N)best={v:zgub,co:gub};
    else{const t=T[i];
      if(t.t==='|'){daj(f(i+1,0,d),zgub,gub);let k=i+1;while(T[k]?.t==='f'||T[k]?.opc&&T[k+1]?.t==='A')k++;if((m===2||m===4&&(T[k]?.m||T[k]?.u&&T[k].u!=='trochę'))&&T[k]?.t==='A'&&kon(k+1)||(m===2||m===4)&&T[k]?.t==='w'&&STANS.test(T[k].s)&&kon(k+1))daj(f(k,m,d),-.2)}
      else if(t.t==='i'){daj(f(i+1,0,d),zgub,gub);let k=i+1;while(T[k]?.t==='f')k++;if(k>i+1&&m===2&&T[k]?.t==='A'&&T[k].u&&kon(k+1))daj(f(k,m,d),-.2)} // „kupiłem sernik i zjadłem dwa kawałki”
      else if(t.t==='f')daj(f(i+1,m===1?1:(m===2||m===4)&&t.kl?m:0,d,a),0);
      else if(t.t==='p')m===1?daj(f(i+1,1,d,a),-.5):daj(f(i+1,m===2?3:m===4?5:0,d),0);
      else if(t.t==='A'){
        if(m===2){const nx=T[i+1],s=szt(t);daj(f(i+1,4,s?d:2),s?nx&&nx.t==='w'?-.35:-.05:-(d===1?t.u?.1:.3:0)-(dop(nx)&&!STANS.test(nx.s)?.25:0),{po:i})}
        if(m===4&&(t.kaz||(t.m||t.u&&t.u!=='trochę'&&T[i-1].t!=='w')&&kon(i+1)))daj(f(i+1,4,d),t.kaz?.1:-.1,{po:i}); // „2 kotlety po 100 g”, „garść orzechów, tak ze 30 gramów”
        daj(f(i+1,1,d,i),zgub,gub)}
      else{
        const przym=(PRZYM.test(t.r)&&!/^almett/.test(t.r)||STANS.test(t.s))&&!nom(t),dolacz=(m===2||m===4)&&przym||(m===3||m===5)&&!t.nar;
        let q=i+1;while(T[q]?.opc)q++;const nx=T[q],etyk=GOLE.test(t.s)&&(nx?.t==='w'&&!!trafienia(nx,J)&&!inna(t.s,q,t.r)||t.s!=='zup'&&nx?.t==='p'&&nx.r[0]==='z'&&T[q+1]?.t==='w'&&!T[q+1].nar&&!!trafienia(T[q+1],J)); // „kotlet cały mielony” to jeden kotlet, a „kotlet cały” to kotlet
        if(etyk||t.opc&&m===1&&T[i+1]?.t==='w')daj(f(i+1,m,d,a),-.05); // „talerz domowego rosołu”
        daj(f(i+1,dolacz?m===3?2:m===5?4:m:t.opc&&(m===2||m===4)?m:0,d),t.bez||t.opc&&m!==1?-.05:dolacz&&STANS.test(t.s)?-.1:-.55,t.bez||t.opc&&m!==1?null:{brak:i,dolacz,a:m===1?a:-1});
        const pr=T[i-1]?.t==='p'?T[i-1].r:'',dz=(m===2||m===4)&&fraza(T[i-1],t)?.8:0,z=t.bez?-2:pr[0]==='z'&&i>1?t.nar===1||T[i-2].t==='A'?0:t.nar?-.15:T[i-2].s==='zup'?-1.4:-.5:pr[0]==='w'?-.3:0;
        for(const o of t.opc&&pr?[]:od[i]||(od[i]=odcinki(T,i,J))){if(etyk&&o.ile<2&&!o.dom&&!o.c.f.rc)continue;let v=o.p-.3+z-dz-(przym&&!o.glowa&&!o.dom?o.lekka?m===2&&!pr?1.25:0:m===2||m===4?1:.5:0)-(STANS.test(t.s)&&(m===2||m===4)?.3:0)-(o.ile<2&&!o.dom&&GOLE.test(t.s)?.4:0),nd=d; // „skyr waniliowy” to nie skyr i wafle waniliowe
          if(odwrot(i,o))v-=1;
          if(o.j<od[i].pel)v-=.4; // „kawa z mlekiem”: cała nazwa z listy, więc nie dzieli się jej na dwie rzeczy z wczoraj
          if(m===1&&!szt(T[a])){v-=(d===2?T[a].u?.1:.3:0)+(nom(t)?T[a].u||T[a].m?.45:.15:0);nd=1}
          daj(f(o.j,m===1?4:2,nd),v,{prod:o,i,a:m===1?a:-1})}}}
    memo.set(key,best);return best}
  const jedno=x=>odcinki(kawalki(x,J),0,J)[0]||null,out=[],W=[];let ost=null;
  const zZ=(x,y)=>{const m=T.slice(x.brak?x.do:x.o.j,y.i).filter(t=>t.t!=='A');return m.length===1&&(m[0].t==='p'&&PO_Z.test(m[0].r)||m[0].t==='i'&&(!!T[y.i].nar||NIEODM.test(T[y.i].r)))}; // y jest dodatkiem do x: „z ryżem”, „i sosem”
  // „kurczak z ryżem na pół”: połowa jednego i drugiego; „sushi na dwie osoby” to nadal czyjaś porcja, a „pizza na dwie osoby” połowa pizzy
  const dziel=A=>{let k=W.length-1;while(k>0&&zZ(W[k-1],W[k]))k--;if(ost.brak)ost.do=T.indexOf(A)+1;else ost.b=A.b;const x=W[k],s=x.brak||x.A?0:zTab(SZT,x.o.c.n)??x.o.c.f.units?.find(u=>u[0]==='szt.')?.[1]??0;
    if(s>=100&&s<=1000&&s>=x.o.c.f.g){x.A={...A,u:'szt.'};x.po=1;k++}for(;k<W.length;k++)if(W[k].A||A.pol<2)W[k].pl=.5};
  for(let x=f(0,0,0);x;x=x.dalej)if(x.co){const c=x.co;
    if(c.prod){W.push(ost={o:c.prod,A:c.a>=0?T[c.a]:null,i:c.i,a:c.a>=0?T[c.a].a:T[c.i].a,b:T[c.prod.j-1].b});if(T.slice(c.i,c.prod.j).some(t=>t.obc&&!CECHA_Z.test(t.r)))ost.obce=ost.okr=1}
    else if(ost&&T[c.po??c.brak].pol)dziel(T[c.po??c.brak]);
    else if(c.po!==undefined){const A=T[c.po];ost.A=A.kaz&&ost.A&&!ost.A.m?{...A,n:A.n*ost.A.n}:A;ost.po=1;ost.b=T[c.po].b}
    else if(c.dolacz&&ost&&!ost.brak){const s=T[c.brak].s,k=STANS.test(s)&&ost.o.wsz.filter(x=>slowa(x.c.n).some(q=>stem(q)===s||T[c.brak].got&&s==='surow'&&stem(q)==='such')).sort((x,y)=>y.p-x.p)[0]; // „ryż 100 g ugotowany”
      if(k)ost.o={...ost.o,c:k.c},ost.stan=1;else if(!T[c.brak].got){
        if((PIECZYWO.test(ost.o.c.n)||/^kanap/.test(ost.o.c.n))&&T[c.brak-1]?.t==='p'&&PO_Z.test(T[c.brak-1].r)&&(/e$/.test(T[c.brak].r)||!PRZYM.test(T[c.brak].r))&&!T[c.brak].bez&&T[c.brak+1]?.t!=='w'){const ch=/^kanap/.test(ost.o.c.n)&&jedno('chleb');if(ch)ost.o={...ch,j:ost.i+1},ost.b=T[ost.i].b;W.push(ost={brak:1,a:T[c.brak].a,b:T[c.brak].b,do:c.brak+1,i:c.brak});continue} // „kanapka z almette”: dodatku nie wolno zgubić bez słowa
        if(!CECHA_Z.test(T[c.brak].r))ost.obce=1}ost.b=T[c.brak].b}
    else{const t=T[c.brak];if(ost&&ost.brak&&ost.do===c.brak&&c.a<0){ost.b=t.b;ost.do++}
      else{let k=c.brak;if(c.a<0)while(T[k-1]?.t==='w'&&GOLE.test(T[k-1].s)&&!(ost&&T[k-1].a<ost.b))k--; // „ciasto drożdżowe”: szuka się całości, a nie samego „drożdżowe”
        W.push(ost={brak:1,a:c.a>=0?T[c.a].a:T[k].a,b:t.b,do:c.brak+1,i:c.brak})}}}
  // „szejk z odżywki”, „shake z dwóch miarek białka”: drugie słowo mówi to samo, więc to jeden produkt
  for(let i=1;i<W.length;i++){const x=W[i-1],y=W[i];if(!x.brak&&!y.brak&&x.o.c===y.o.c&&!(x.A&&y.A)&&T[y.i-(T[y.i-1]?.t==='A'?2:1)]?.t==='p'){x.A=x.A||y.A;x.b=y.b;W.splice(i--,1)}}
  // nagłówek posiłku nie jest osobnym produktem: „sałatka z pomidora i fety” to pomidor i feta, „kanapka z jajkiem i awokado” to kromka i dodatki
  const zawiera=x=>{const L=[],pl=x.pl||(x.A&&!x.A.m&&x.A.n<1?x.A.n:0);for(let k=x.i+1;k<x.o.j;){const o=T[k].t==='w'&&(od[k]||(od[k]=odcinki(T,k,J))).filter(o=>o.j<=x.o.j&&(o.glowa||o.dom)).pop();if(o){L.push({o,A:null,pl,i:k,a:T[k].a,b:T[o.j-1].b});k=o.j}else k++}return L};
  for(let i=0;i<W.length;i++){const x=W[i],kon=x.brak?x.do:x.o.j,dw=T[kon]?.r===':';if(x.brak&&!dw)continue;const s=x.brak?'':T[x.i].s;let n=0;
    // „koktajl: banan, mleko” i „szejk z banana, mleka i odżywki”: po dwukropku i po przecinku w dopełniaczu dalej są składniki
    const skl=/^(szejk|koktajl|salatk|surowk|kanapk)$/.test(s),dalej=y=>{const m=T.slice(kon,y.i);return!m.some(t=>t.t==='f')&&(dw||m.every(t=>t.t!=='|'||skl&&t.r===','&&!nom(T[y.i])&&!m.some(t=>t.t==='A')))};
    const obok1=k=>{while(T[k]?.t==='w'&&T[k+1]?.t==='w'&&PRZYM.test(T[k].r)&&!J.rzecz.has(T[k].s)&&!SAMO.test(T[k].r))k++;return !dw&&T[k]?.t==='w'&&T[k].nar!==1&&!/^[pi]$/.test(T[k-1]?.t==='A'?T[k-2]?.t:T[k-1]?.t)&&(s==='kanapk'?NIE_NA_CHLEB.test(T[k].r):/^(szejk|koktajl)$/.test(s)?!W_SZEJKU.test(T[k].r)&&(J.rzecz.has(T[k].s)||/^(schabow|mielon|rusk)/.test(T[k].r)):NIE_W_SALATCE.test(T[k].r)||s==='surowk'&&NIE_W_SUROWCE.test(T[k].r))};
    // „kanapka i kawa”, „dwie kanapki, herbata”: nie wiadomo, z czym kanapka, a kawa to nie dodatek; tak samo „sałatka i kotlet i ziemniaki”
    let za=kon;while(T[za]?.t==='A')za++;
    const gola=skl&&(x.o.ile<2||/^łyż/.test(x.A?.u)&&T[za]?.t==='w'||/^(szejk|koktajl)$/.test(s)&&T.slice(x.i,kon).every(t=>t.t==='w'))&&(!T[za]||T[za].t==='i'||/^łyż/.test(x.A?.u)&&T[za].t==='w'&&T[za].nar!==1||T[za].t==='|'&&!dw&&T.slice(za+1).find(t=>t.t!=='f')?.t!=='p'||obok1(za));
    while(!gola&&W[i+n+1]&&!W[i+n+1].brak&&dalej(W[i+n+1])&&!obok1(W[i+n+1].i))n++;
    if(n===1&&s==='koktajl'&&!dw&&T[kon]?.t==='w'&&/^(jogurt|kefir|skyr|maslank|kaw|espres|lod|wod|platk|owsi|orzech|migdal|masl|twarog|miod)/.test(T[kon].r))n=0; // „koktajl kawa”: jeden składnik bez „z” to druga rzecz, a „koktajl truskawki” to koktajl
    if(dw&&n>1&&!x.A){W.splice(i,1);continue}if(x.brak)continue;
    if(skl&&n){const cz=x.A&&!x.A.m&&x.A.n<1?x.A.n:0,pl=cz||W[i+n].pl,obok=y=>/^[ks]/.test(s)&&!/^(szejk|kokt)/.test(s)&&!T[y.i].nar&&(LITRY.test(T[y.i].s)||/^(kaw|herbat|mlek|kaka)/.test(T[y.i].s));if(pl)for(let k=cz?1:0;k<=n;k++)if((!cz||!W[i+k].A)&&!(k&&obok(W[i+k])))W[i+k].pl=pl} // „pół kanapki z szynką i pomidorem”, „sałatka z pomidorów i fety na pół”: połowa każdej rzeczy, ale w „pół kanapki z serem i piwo” piwo jest całe
    const gx=x.A?x.A.m?x.A.n*x.A.m:!x.A.u&&x.A.n>15?x.A.n:0:0,su=gx&&SUCHE.find(q=>gx<=q[1]&&q[0].test(x.o.c.n)),suc=su&&J.naz.get(su[2]);
    if(suc&&suc!==x.o.c&&!T.slice(x.i,x.o.j).some(t=>/^gotow/.test(t.s||''))){const sk=zawiera(x).filter(y=>!/^woda/.test(y.o.c.n));W.splice(i,1,{...x,o:{...x.o,c:suc,reszta:0,wsz:[]},sucha:1,stan:1},...sk);i+=sk.length}
    else if(s==='owsiank'&&!x.A&&W.some(y=>!y.brak&&y.A&&T[y.i].s==='platk')||/^(salatk|surowk)$/.test(s)&&x.o.reszta>.1&&(n>1||n&&T[W[i+1].i-(T[W[i+1].i-1]?.t==='A'?2:1)]?.t==='p'&&!T[W[i+1].i].nar&&!NIEODM.test(T[W[i+1].i].r)))W.splice(i,1,...zawiera(x)); // „sałatka z pomidorów” to pomidory, a nie jarzynowa
    else if(s==='koktajl'&&n&&/^koktajl (banan|trusk)/.test(x.o.c.n)&&/^(banan|truskawk)ow/.test(T[x.i+1]?.r||'')){for(let k=n;k;k--)if(!W[i+k].A&&/^(mleko|jogurt|kefir|maslanka)/.test(W[i+k].o.c.n))W.splice(i+k,1)} // „koktajl bananowy z mlekiem i odżywką”: mleko już w nim jest
    else if(/^(szejk|koktajl)$/.test(s)&&n&&/^koktajl/.test(x.o.c.n)){const zB=s==='szejk'||/bialk|protein/.test(x.o.c.n)&&T.slice(x.i,x.o.j).some(t=>/^(bialkow|proteinow)/.test(t.s)),o=zB&&!W.some(y=>!y.brak&&/^odzywka/.test(y.o.c.n))&&jedno('odżywka');
      W.splice(i,1,...o?[{...x,o:{...o,j:x.i+1},b:T[x.i].b}]:[],...zawiera(x))}
    else if(s==='kanapk'&&(x.o.reszta>.1&&(n||x.A&&!x.A.m&&x.A.n>=(gola?2:1)||x.o.ile>1&&!x.o.c.f.rc&&!x.o.c.f.fav)||x.A&&!x.A.m&&!x.A.u&&x.A.n>2)&&jedno('chleb')){const ch=jedno('chleb'); // „kanapka z serem” to chleb i ser, a nie kanapka z szynką i serem; „kanapki” bez liczby to dwie kromki
      W.splice(i,1,{...x,o:{...ch,j:x.i+1},gole:gola&&x.A&&!x.A.m&&x.o.wsz.map(y=>y.c.f),A:x.A?x.A.m?x.A:{...x.A,u:'kromka'}:null,dwie:/^kanap(ecz)?ki$/.test(T[x.i].r)&&!ch.c.f.rc,b:T[x.i].b},...zawiera(x))}}
  // „leczo z kiełbasą i cukinią, duża miska”, „pierogi z mięsem i cebulką, 8 sztuk”: ilość za przecinkiem mówi o całym daniu, a nie o ostatnim dodatku
  const zlacze=(x,y)=>{if(x.brak||y.brak)return false;const m=T.slice(x.o.j,y.i);return m.length===1&&(m[0].t==='p'&&/^ze?$/.test(m[0].r)||m[0].t==='i'&&(!!T[y.i].nar||NIEODM.test(T[y.i].r)))};
  for(let i=W.length-1;i>0;i--){const y=W[i];if(y.brak||!y.A||!y.po||y.A.m||!/^(miska|talerz|szt.*)$/.test(y.A.u)&&T[y.o.j]?.t!=='|')continue;
    let j=i;while(j>0&&!W[j-1].A&&zlacze(W[j-1],W[j]))j--;if(j<i){W[j].A=y.A;W[j].po=1;y.A=null}}
  for(const w of W)if(w.dwie&&!w.A)w.A={n:2,u:'kromka'};
  // „skyr 150 migdały 20 miód 10”: goła mała liczba po produkcie to gramy, gdy inne też są w gramach albo rzecz nie ma sztuk
  // „jajka 3, ziemniaki 200”: trzy jajka, a nie trzy gramy; w gramach są drobiazgi, których nikt nie liczy na sztuki
  const naSzt=w=>{const n=w.o.c.n,s=zTab(SZT,n)??w.o.c.f.units?.find(u=>u[0]==='szt.')?.[1]??0;return w.A.raz||s>=18||s>=5&&w.A.n<5};
  // „16 pierogów”, „20 winogron”: liczba przed dopełniaczem liczby mnogiej to sztuki, a „150 kurczaka” i „20 migdały” to gramy
  for(const w of W)if(w.A&&!w.po&&!w.A.u&&!w.A.m&&w.A.n>15&&w.A.n<=40){const c=w.o.c,g=slowa(c.n)[0],s=zTab(SZT,c.n)??c.f.units?.find(u=>u[0]==='szt.')?.[1]??0;
    if(s>0&&s*w.A.n<=1000&&!(s>=4&&c.f.kcal>500)&&T.slice(w.i,w.o.j).some(t=>t.t==='w'&&t.r!==g&&/ow$|[^aeiouy]$|(cj|sn)i$/.test(t.r)))w.A={...w.A,u:'szt.'}}
  // „lody koło 15”, „7 kawa, 10 banan”: nikt nie je piętnastu porcji lodów naraz, a „7 kawa” to nie „7 kaw”
  for(const w of W)if(!w.brak&&w.A&&!w.A.m&&!w.A.u&&w.A.n>=5&&w.A.n<=24&&(w.A.h&&w.po||!w.po&&w.A.n%1===0&&nom(T[w.i])&&!/[iy]$/.test(T[w.i].r))){const s=zTab(SZT,w.o.c.n)??w.o.c.f.units?.find(u=>u[0]==='szt.')?.[1]??w.o.c.f.g;if(s*w.A.n>(w.A.h?500:1000))w.A=null}
  for(const w of W)if(w.A&&!w.A.m&&(!w.A.u||w.A.u==='szt.')&&w.A.n>3&&w.A.n<=40&&!w.brak&&ZUPA.test(w.o.c.n))w.A=null; // „barszcz z uszkami, 10 sztuk”: dziesięć jest uszek, a nie talerzy
  const wGr=W.some(w=>w.A&&w.po&&!w.A.u&&!w.A.m&&w.A.n>15);
  for(const w of W)if(!w.brak&&w.A&&!w.A.u&&!w.A.m){const g=/^(maslo|bulka tarta)/.test(w.o.c.n)&&w.A.n>=5;if((w.po||g)&&w.A.n>=(wGr?2:5)&&w.A.n<=15&&(g||!naSzt(w))&&(wGr||g||!zTab(SZT,w.o.c.n)&&!w.o.c.f.units?.some(u=>u[0]==='szt.')))w.A={...w.A,m:1}} // „masło 10” to 10 g, a nie dziesięć kostek po 10 g
  // „burger z indyka”, „pasztet z królika 40 g”, „rosół z kury 400 ml”: z czego jest, a nie jeszcze filet; ilość z końca waży całość
  for(let i=1;i<W.length;i++){const y=W[i-1],w=W[i];if(w.brak||y.brak||w.A&&(y.A||!w.po)||w.o.ile>1||T[w.i].nar)continue;const M=T.slice(y.o.j,w.i);
    if(M.length===1&&M[0].t==='p'&&/^ze?$/.test(M[0].r)&&/^(burger|kotlet|pasztet|parowk|kielbas|klops|pulpet|kebab|gulasz|szynka|stek|nugget|zraz|golabk|pierog|rosol|bulion|frankfurter|kabanos|gyros)/.test(y.o.c.n)&&/^(kurcz|kur[aey]?$|indyk|wolow|wieprz|cielec|jagniec|kaczk|krolik|dorsz|losos|ryb|tunczyk|grzyb|borowik|szynk|lopatk|karkow)/.test(T[w.i].s)){if(w.A){y.A=w.A;y.po=1;y.b=w.b}W.splice(i--,1);if(!/^(rosol|bulion)/.test(y.o.c.n))y.obce=1;else{const x=W[i+1];if(x&&!x.brak&&/ z makaronem/.test(y.o.c.n)&&/^makaron/.test(x.o.c.n)&&!(x.A&&!x.po)&&T.slice(w.o.j,x.i).every(t=>t.t==='p')){if(x.A&&!y.A){y.A=x.A;y.po=1;y.b=x.b}W.splice(i+1,1)}}}} // „rosół z kurczaka z makaronem”: makaron jest już w rosole
  /* „makaron z pesto 300 g”, „ziemniaki z masłem 300 g”: jedna ilość na końcu waży całe danie albo tylko dodatek („jogurt z orzechami 30 g”).
     Rozstrzyga to, do czego jest bliżej: do zwykłej porcji dodatku czy do sumy porcji. */
  for(let i=W.length-1;i>0;i--){const y=W[i],gy=!y.brak&&y.A&&y.po?y.A.m?y.A.n*y.A.m:!y.A.u&&y.A.n>15?y.A.n:0:0;if(!gy)continue;
    let j=i,zz=0;while(j>0&&!zz){const p=W[j-1],m=p.brak||p.A?null:T.slice(p.o.j,W[j].i);if(!m||m.length!==1||!(m[0].t==='i'||m[0].t==='p'&&/^ze?$/.test(m[0].r)))break;const x=T[W[j].i];zz=m[0].t==='p'||(x.nar||NIEODM.test(x.r))&&/ ze? /.test(nz(String(tekst).slice(T[p.i].a,T[p.o.j-1].b)));j--} // „naleśniki z serem i rodzynkami 200 g”: „z” jest w nazwie dania
    if(!zz)continue;const G=W.slice(j,i+1),P=G.map(w=>ilosc({...w,A:null},T,J).g),sum=P.reduce((a,b)=>a+b,0),od=x=>Math.abs(Math.log(gy/x)),D=W[j].o.c;
    if(DANIE.test(D.n)&&D.f.g>=50&&G.every((w,k)=>!k||wDaniu(D.n,w.o.c.n))&&Math.min(od(sum),od(P[0]))<od(P[P.length-1])){const x=W[j];x.A=y.A;x.po=1;x.b=y.b;if(x.o.ile<2)x.nie=1;W.splice(j+1,i-j);i=j;continue} // „pad thai z kurczakiem 350 g”: kurczak jest w daniu, więc nie dochodzi osobno
    if(ZUPA.test(D.n)&&gy>=200){W[j].A=y.A;W[j].po=1;y.A=null;y.b=T[y.o.j-1].b;i=j;continue} // „pomidorowa z makaronem 400 ml”: tyle jest zupy, a makaronu garść
    if(od(sum)<od(P[P.length-1])){const razem={gy,L:[]};G.forEach((w,n)=>w.cal={k:gy/sum,g:P[n]*gy/sum,sure:gy>4*P[P.length-1],razem})}i=j}
  // „pomidorowa z makaronem”: w talerzu zupy pływa garść makaronu, a nie cała porcja; „4 kromki z pasztetem”: dodatku jest dwa razy tyle, co na dwie
  // „2 kromki, każda z plasterkiem sera”: plasterki są dwa; „jajecznica z 4 jajek na łyżce masła”: masło jest już w „jajecznicy na maśle”
  for(let i=1,kz=0;i<W.length;i++){const y=W[i-1],w=W[i];if(w.brak||y.brak){kz=0;continue}const M=T.slice(y.o.j,w.i);
    if(M.length===1&&M[0].t==='p'&&!w.A&&w.o.ile<2&&J.bezy.get(y.o.c.n)===T[w.i].s){W.splice(i--,1);continue} // jest „leczo bez kiełbasy”, więc zwykłe leczo ma ją w sobie
    if(/ na masle/.test(y.o.c.n)&&/^maslo( |$)/.test(w.o.c.n)&&M.some(t=>t.r==='na')){W.splice(i--,1);continue}
    if(!w.A&&M.length===1&&M[0].t==='p'&&/^(jajecznic|omlet|makaron|leczo|bigos|zapiekank)/.test(y.o.c.n)&&/^kielbas/.test(w.o.c.n))w.pl=.5; // „jajecznica z kiełbasą”: w jajkach jest pół porcji, a nie cała kiełbasa
    if(!w.A&&/^(kawa|herbata|espresso)/.test(y.o.c.n)&&/^(mleko|napoj (owsian|migdal|sojow|ryzow|kokos))/.test(w.o.c.n)&&M.length===1&&M[0].t==='p')w.dok=1; // „kawa z mlekiem owsianym”: mleka jest trochę, a nie szklanka
    kz=M.some(t=>/^kazd/.test(t.r))&&y.A&&!y.A.m?y.A.n:zlacze(y,w)?kz:0;if(kz>1&&kz<=10)if(w.A)w.A={...w.A,n:w.A.n*kz};else w.razy=kz}
  // „owsianka z kakao”, „łyżka kakao”, „kakao 10 g”: proszek, a nie kubek napoju; „bułka z serem i kakao” to nadal napój obok
  {const pr=J.naz.get('kakao');if(pr)for(let i=0;i<W.length;i++){const w=W[i];if(w.brak||!/^kakao na mleku/.test(w.o.c.n)||w.o.ile>1||w.o.c.f.rc||w.o.c.f.fav)continue;let g=i,z=0;while(g>0&&!W[g-1].brak&&zlacze(W[g-1],W[g])){z=z||T.slice(W[g-1].i,W[g].i).some(t=>t.t==='p');g--}z=z||g<i&&T[W[g].i-1]?.t==='p';
    if(w.A?/^łyż/.test(w.A.u)||w.A.m&&w.A.n*w.A.m<40:z&&/^(owsian|platki|jogurt|skyr|twarog|serek|budyn|kasza|omlet|koktajl|granola|musli|ryz|banan|odzywka)/.test(W[g].o.c.n))w.o={...w.o,c:pr}}}
  const osobno=y=>T[y.i].nar===.7&&T[y.i-1]?.t==='i'&&!SKLADNIK.test(T[y.i].s); // bez ogonków „zupa z makaronem i kanapka” to dwie rzeczy, a „i cebula” to dodatek w środku
  const naIle=kr=>kr<0?-kr:kr>1?(kr+1)/2:1;for(let i=0,zup=0,kr=0,chl=0;i<W.length;i++){const w=W[i];if(w.brak){const M=i?T.slice(W[i-1].brak?W[i-1].do:W[i-1].o.j,w.i):[];if(chl&&(!M.length||M.length===1&&(M[0].t==='i'||M[0].t==='p'&&PO_Z.test(M[0].r))))w.nac=w.top=naIle(kr);else zup=kr=chl=0;continue} // „bajgiel z serkiem philadelphia i łososiem”: łosoś dalej leży na bajglu
    if(i&&(W[i-1].nac&&W[i-1].brak?zZ(W[i-1],w):zlacze(W[i-1],w))&&!osobno(w)&&!/^(kakao na|kawa|herbata|mleko|kefir|sok|cola|woda)/.test(w.o.c.n)){if(chl)w.top=naIle(kr);if(!w.A)if(zup)w.zup=/^(chili con|spaghetti )/.test(w.o.c.n)?0:1;else{if(chl&&NACHLEB.test(w.o.c.n)&&!(w.o.ile>1&&/^serek wiejski/.test(w.o.c.n)))w.nac=chl;if(kr<0||kr>2||kr>1&&PLASTRY.test(w.o.c.n))w.razy=kr<0?-kr:PLASTRY.test(w.o.c.n)?(kr+1)/2:kr/2}}else{zup=ZUPA.test(w.o.c.n);kr=chl=0}
    if(PIECZYWO.test(w.o.c.n)){chl=/^tortilla/.test(w.o.c.n)?2/3:1/3;const A=w.A&&!w.A.m?w.A:0;kr=!A?0:A.u==='kromka'?A.n:(!A.u||A.u==='szt.')&&A.n>1&&A.n<=6&&!/^(chleb|tost|grzank|pumpern)/.test(w.o.c.n)?-A.n:0}}
  /* ob: 1 to słowo stoi zaraz za poprzednią rzeczą („jogurt activia”), 2 też, ale dopiero za jej ilością („skyr 200 g piątnica”), 'z' jest z nią złączone („bowl z łososiem”); po tym widać, że to jeden produkt */
  const koniec=x=>x.brak?x.do:x.o.j;for(let i=1;i<W.length;i++){const m=T.slice(koniec(W[i-1]),W[i].i);W[i].ob=W[i].brak&&W[i-1].A&&(m.length?m.length===1&&m[0]===W[i-1].A:W[i-1].po)?2:W[i-1].po?0:!m.length?1:m.length===1&&(m[0].t==='p'&&PO_Z.test(m[0].r)||m[0].t==='i'&&(W[i-1].ob==='z'||T.slice(W[i-1].i,koniec(W[i-1])).some(t=>t.t==='p'&&PO_Z.test(t.r)))&&(!!T[W[i].i].nar||NIEODM.test(T[W[i].i].r)))?'z':0}
  // „ryż z kurczakiem curry”: ryż jest już w nazwie „Kurczak curry z ryżem”
  const wNazwie=(x,t)=>!x.brak&&/ ze? /.test(x.o.c.n)&&slowa(x.o.c.n.replace(/^.*? ze? /,'')).some(q=>stem(q)===t.s);
  for(let i=1;i<W.length;i++){const x=W[i-1],y=W[i];if(y.ob!=='z'||x.brak||y.brak||x.A||y.A)continue;if(x.o.ile<2&&wNazwie(y,T[x.i])){y.a=x.a;y.ob=x.ob;W.splice(--i,1)}else if(y.o.ile<2&&wNazwie(x,T[y.i])){x.b=y.b;W.splice(i--,1)}}
  for(let i=1;i<W.length;i++){const x=W[i-1],y=W[i];if(x.brak&&y.ob===1&&!y.brak&&!y.o.glowa&&!y.o.dom){x.b=y.b;x.do=y.o.j;W.splice(i--,1)}} // „płatki nestle fitness” to nie bułka fitness
  for(let i=1,d=0;i<W.length;i++){const x=W[i-1],y=W[i];if(y.ob!=='z')d=0;if(!d&&!x.brak&&DANIE.test(x.o.c.n)&&!(x.o.c.f.g<50))d=x; // d: danie, które ma w sobie to, co pada po „z”; przyprawa (2 g) nie połyka kurczaka z „curry z kurczakiem”
   if(d&&y.ob==='z'&&osobno(y)){d=0;continue}
   if(d&&y.ob==='z'&&!y.A&&wDaniu(d.o.c.n,y.brak?nz(String(tekst).slice(y.a,y.b)):y.o.c.n)){if(!y.brak&&d.o.ile<2)d.nie=1;if(x===d)d.b=y.b;W.splice(i--,1)}}
  // „kawa nie herbata” bez przecinka: jest kawa, ale mogło być też „kawa… nie, herbata”, więc pytamy i podsuwamy herbatę
  for(const w of W){const x=!w.brak&&T.slice(w.i,w.o.j).find(t=>t.albo)?.albo,o=x&&zdanie((w.A?.m?w.A.n*w.A.m+' g ':'')+x.r,J)[0];if(o&&!o.brak&&o.name!==w.o.c.f.name)w.gole=[o]}
  // sama „sałatka” albo „ryba” to raz 20, a raz 300 kcal na 100 g, więc pytamy i podsuwamy dwie częste
  for(const w of W)if(!w.brak&&!w.gole&&w.o.ile<2&&!w.o.c.f.rc&&!w.o.c.f.fav){const g=({salatk:['salatka grecka','salatka z kurczakiem'],ryb:['ryba smazona w panierce','losos']}[T[w.i].s]||[]).flatMap(n=>J.naz.get(n)?.f||[]);if(g.length)w.gole=g}
  const plyn=W.some(w=>!w.brak&&/^(mleko|woda|napoj|jogurt|kefir|maslanka|skyr)/.test(w.o.c.n));
  // „zestaw burger i cola”: w zestawie są frytki; z której sieci, sprawdza nazwySieci
  if(T.zest&&!W.some(w=>!w.brak&&/^frytki/.test(w.o.c.n))){const k=W.findIndex(w=>!w.brak&&/^(burger|nugget|kurczak w panier)/.test(w.o.c.n)),f=k>=0&&jedno('frytki');if(f)W.splice(k+1,0,{...W[k],o:{...f,j:W[k].o.j},A:null,nie:1,tx:'frytki',ob:0})}
  // jeden posiłek, jedna waga: gdy ryż w gramach jest ugotowany, mięso obok też było ważone na talerzu, a nie na surowo. Powyżej 400 g to raczej garnek niż talerz
  const nt=/(^|[^a-z])na talerzu(?![a-z])/.test(nz(String(tekst))),tal=nt||W.some(w=>{const A=!w.brak&&w.A,g=A?A.m?A.n*A.m:A.u?0:A.n:0;return g>15&&g<=400&&/^(ryz|makaron|kasz|kuskus|bulgur|komos)/.test(w.o.c.n)&&/ ugotowan/.test(nz(ilosc(w,T,J).name))});
  for(const w of W){const txt=w.tx||String(tekst).slice(w.a,w.b).trim(),gole=!w.brak&&w.o.ile<2&&!w.o.dom&&GOLE.test(T[w.i].s),A=w.brak?T.find(t=>t.t==='A'&&t.a>=w.a&&t.b<=w.b):w.A,ile={od:A?Math.min(A.a,w.a):w.a,ob:w.ob||0,il:!!w.A&&!w.A.para,pl:w.pl||0,szt:A&&!A.m&&(!A.u||A.u==='szt.')&&!A.para&&!(!A.u&&A.n>15)?A.n:0,nac:w.top||0,kan:w.tx||T.filter(t=>t.t==='w'&&t.a>=w.a&&t.b<=w.b).map(t=>t.mc?t.o:t.r).join(' ')};for(const t of T)if((t.odw||t.za)&&t.a>=w.a&&t.b<=w.b){if(t.odw)ile.odw=t.odw;if(t.za)ile.za=t.za} // kan: te same słowa bez ilości i miejsca, z „mak royal” jako „mcroyal”; nac: na ilu bułkach albo kromkach to leży
    if(w.brak||gole&&w.obce){const q=T[w.i].rz;out.push({brak:true,txt,...ile,rz:q?String(tekst).slice(q[0],q[1]):'',gr:w.cal?Math.max(1,Math.round(w.cal.g)):A?.m?Math.round(A.n*A.m):A&&!A.u&&A.n>15?A.n:0,ilt:w.cal?Math.max(1,Math.round(w.cal.g))+' g':A?String(tekst).slice(A.a,A.b):''})}else{w.tal=tal;w.nt=nt;w.zPlynem=plyn;w.kot=T[w.i-1]?.t==='p'&&T[w.i-2]?.s==='kotlet'&&w.o.ile<2;const x=ilosc(w.cal?{...w,A:null}:w,T,J);if(w.cal){x.g=Math.max(1,Math.round(x.g*w.cal.k));x.n=1;x.jed='';x.sure=x.sure&&w.cal.sure}if(w.pl){x.g=Math.max(1,Math.round(x.g*w.pl));x.n=1;x.jed=''}if(gole&&!w.o.c.f.rc||w.nie)x.sure=false;out.push({...x,txt,...ile,okr:w.okr||0})}if(w.cal)w.cal.razem.L.push(out[out.length-1])}
  for(const c of new Set(W.map(w=>w.cal?.razem).filter(Boolean))){const s=c.L.reduce((a,x)=>a+(x.brak?x.gr:x.g),0);if(Math.abs(s-c.gy)>1)for(const x of c.L)if(!x.brak)x.g=Math.max(1,Math.round(x.g*c.gy/s))} // plaster na kromce waży mniej niż porcja, a razem ma być tyle, ile padło
  out.siec=T.siec;out.zest=T.zest;return out}

/* „mcchicken i małe frytki”: nazwy z sieci (F) są poza listą do rozpoznawania, więc kawałek, którego zdanie nie zna, porównuje się jeszcze z ich początkami. Nazwa niepełna („zinger”) prosi o sprawdzenie.
   W.siec: sieć powiedziana wprost („frytki z maka”, „w kfc”); wtedy także „nuggetsy”, „stripsy” i „lody” są stamtąd. W.zest: „zestaw big mac”, więc dochodzą frytki. */
const slS=t=>nz(t).split(/[^a-z0-9]+/).filter(r=>r&&!/^ze?$/.test(r)).map(stem),pamS=new WeakMap;
const rozm=r=>DUZY.test(r)?'d':MALY.test(r)?'m':SREDNI.test(r)?'s':'';
const ILE0=/^(\d+(?:\.\d+)?|dwa|dwie|trzy|cztery|piec|szesc|siedem|osiem|dziewiec|dziesiec|dwanascie|pol)\s+(.+)$/,ZWYKLE=/^(burger|kanapk|salat|sos|zup|kurcz|ryz|ser|pizz|kaw|herbat|wod|sok|cola|tost|sernik|kukuryd|jajk|tortill)/;
export function nazwySieci(W,F,gramy){
  const lok=W.siec,zest=W.zest;
  if(!F.length)return W;let P=pamS.get(F);if(!P)pamS.set(F,P=F.map(f=>{const m=/^(.*) \(([^)]*)\)$/.exec(f.name)||[,f.name,''],R=nz(m[1]).split(/[^a-z0-9]+/).filter(r=>r&&!/^ze?$/.test(r)),k=R.indexOf('szt');return{f,w:R.map(stem),siec:m[2],ile:k>0?+R[k-1]:0,slow:k>0?k-1:R.length,bezR:R.filter(r=>!rozm(r)).map(stem).join(' '),roz:rozm(R.find(rozm)||'')}}));
  const siec=x=>{const s=x.brak?'':(/\(([^)]*)\)$/.exec(x.name)||[])[1];return s&&P.some(p=>p.siec===s&&p.f.name===x.name)?s:''};
  if(!lok&&!W.some(x=>x.brak||siec(x)))return W;
  const tak=(s,w)=>s===w||/^(mc)?nug/.test(s)&&/^(mc)?nug/.test(w),od=(p,q,k)=>q.every((s,i)=>tak(s,p.w[k+i]||''));
  const znajdz=(txt,s0)=>{/* Żabka to też sklep, więc „szynka z żabki” to nie hot dog z szynką: liczy się tylko początek nazwy */const m=ILE0.exec(txt=mcN(txt)),n=m?+m[1]||LICZ[m[1]]:0,q=slS(m?m[2]:txt);if(n>50||!/[a-z]{3}/.test(q.join(''))||q[0]==='kubelk'&&q.length<2)return null; // „kubełek z kfc” to kurczak, a w bazie jest tylko kubełek frytek
    const L=P.filter(p=>(!s0||p.siec===s0)&&(od(p,q,0)||p.w[0]==='burger'&&od(p,q,1)||s0&&s0!=='Żabka Cafe'&&p.w.some((_,k)=>od(p,q,k)))).sort((a,b)=>a.slow-b.slow);if(!L.length)return null;
    let p=L[0];if(p.ile){const G=L.filter(x=>x.siec===p.siec&&x.slow===p.slow&&x.ile);p=G.find(x=>x.ile===n)||G.find(x=>x.ile===1)||(n?G.sort((a,b)=>Math.abs(a.ile-n)-Math.abs(b.ile-n))[0]:G.find(x=>x.ile===(/^churr/.test(q[0])?2:6))||p)} // „6 nuggetsów z maka”, „pięć hot wingsów”
    const ile=p=>p.ile>1?n?n/p.ile:1:p.ile?n||3:n||1,pel=q.length===p.slow,sure=p.ile?!!n&&(pel||!!s0&&p.ile===n):pel,poz=p=>({name:p.f.name,g:/^stripsy /i.test(p.f.name)&&n>1?35*n:ile(p)*gramy(p.f),kcal:p.f.kcal,p:p.f.p,f:p.f.f,c:p.f.c});return{...poz(p),n:p.ile>1||n%1?1:n||1,jed:'szt.',sure,mc:/^(mc|big mac|wiesmac)/.test(m?m[2]:txt)?1:0,pel:pel||q.length>1&&od(p,q,0),inne:sure?[]:L.filter(x=>x!==p).slice(0,3).map(poz),txt}};
  const tx=x=>x.kan&&!/^sos(y|em|u|ow|ami)?$/.test(x.kan)?(x.szt?x.szt+' ':'')+x.kan:x.txt,o=[];for(let i=0;i<W.length;i++){const x=W[i],y=W[i+1],r=y&&(!x.brak!==!y.brak||lok&&y.ob==='z')&&znajdz(tx(x)+' '+tx(y),lok); // „burger drwala”, „hot dog z kabanosem z orlenu”: jeden, a nie dwa
    const pl=(r,k,cs)=>r&&(k||cs)?{...r,g:Math.round(r.g*(k||1)),...cs?{cs,n:1,jed:''}:{}}:r,zn=(r,x)=>x.odw||x.za?{...r,odw:x.odw,za:x.za}:r;if(r&&(r.sure||r.pel&&y.ob===1)){o.push(zn(pl(r,x.pl||y.pl),y.za?y:x));i++;continue}
    const f=x.brak&&!x.gr&&(znajdz(tx(x),lok)||lok&&znajdz(tx(x)));o.push(f?zn(pl(f,x.pl,x.cs),x):x);if(f)while(W[i+1]?.ob==='z'&&!W[i+1].brak&&slS(W[i+1].txt).every(s=>slS(f.name).includes(s)))i++} // „kubełek na pół”; „mcwrap z kurczakiem”: kurczak już w nim jest
  // „big mac i frytki”: reszta zamówienia jest z tej samej sieci, jeśli ona to ma; bez rozmiaru średnie
  const wlasne=x=>{const s=siec(x),p=s&&P.find(p=>p.f.name===x.name);return p&&!P.some(q=>q.siec!==s&&q.bezR===p.bezR)?s:''},s=lok||o.map(wlasne).find(Boolean)||o.map(siec).find(Boolean);if(!s)return o; // frytki mają wszyscy, zingera tylko KFC
  const L=o.map(x=>{if(x.brak||siec(x)===s||x.il&&!x.jed||!lok&&/\d/.test(x.txt))return x;const q=slS(x.txt).join(' '),r=x.roz>1?'d':x.roz<1?'m':'s',L=P.filter(p=>p.siec===s&&p.bezR===q),t=L.find(p=>p.roz===r)||L.find(p=>!p.roz)||L[0];
    return t?{name:t.f.name,g:Math.round(gramy(t.f)*(x.pl||1)),kcal:t.f.kcal,p:t.f.p,f:t.f.f,c:t.f.c,n:1,jed:'szt.',sure:x.sure!==false||x.txt!=='frytki',inne:[],txt:x.txt,...x.cs?{cs:x.cs}:{}}:lok&&!ZWYKLE.test(nz(x.name))&&znajdz(tx(x),lok)||x});
  if(zest&&!L.some(x=>/frytk|fries/i.test(x.name||x.txt))){const k=L.findIndex(x=>siec(x)===s),G=P.filter(p=>p.siec===s&&/^(frytki|crispy fries)( |$)/.test(nz(p.f.name).replace(/ \(.*/,''))),r=zest>1?'d':zest<1?'m':'s',t=G.find(p=>p.roz===r)||G.find(p=>!p.roz)||G[0],ile=k<0||/szt\.|strips|nugg|wings/i.test(L[k].name)?1:L[k].n||1,poz=p=>({name:p.f.name,g:gramy(p.f)*ile,kcal:p.f.kcal,p:p.f.p,f:p.f.f,c:p.f.c});
    if(k>=0&&t)L.splice(k+1,0,{...poz(t),n:ile,jed:'szt.',sure:false,inne:G.filter(p=>p!==t).slice(0,3).map(poz),txt:'frytki'})}
  L.siec=lok;return L}

/* ---------- gramy ---------- */
/* „jajko” po trzech jajkach to jedno jajko, a „jajka” tyle, co ostatnio. Oddaje wagę jednej sztuki, gdy słowo jest w liczbie pojedynczej, a poprzednia porcja to było kilka sztuk; inaczej 0.
   150 g brokułu to nie pięć różyczek po 31 g, dlatego porcja musi być ich wielokrotnością. Chleb, ser i pizza sztuk nie mają. */
export const sztWazy=nazwa=>zTab(SZT,nz(nazwa)); // jedna sztuka w gramach albo 0
export function jednaSzt(q,f,units){const n=nz(f.name),g=slowa(n)[0],r0=slowa(nz(q))[0],r=/em$/.test(r0||'')&&g&&stem(r0)===stem(g)?g:r0,s=units?.find(u=>u[0]==='szt.')?.[1]||0,k=f.g/s;
  if(!r||/[iy]$/.test(r)||zTab(SZT,n)===0||/^pizza/.test(n))return 0;
  if(f.raz>1&&(r==='tost'?/^(chleb )?tost/.test(n):r!==g?/[iy]$/.test(g)&&stem(r)===stem(g):f.gs>=60))return f.gs>=15?f.gs:0; // „śliwka” po pięciu śliwkach, „kotlet mielony” po dwóch, „z jajkiem” po dwóch jajkach
  return s>=15&&k>1.4&&(f.raz>1||s>=40&&Math.abs(k-Math.round(k))<.02*k)&&r===g?f.raz>1?f.gs:s:0}
/* Mała liczba gramów przy gotowym daniu to suchy produkt przed zalaniem: „owsianka 60 g” to płatki, „budyń 40 g” proszek. [gotowe, do ilu gramów, suche] */
/* Gotowe danie ma w sobie to, z czego jest („pizza z szynką”, „wrap z falafelem”). Napój, owoc, sałatka czy frytki po „z” to coś zjedzonego obok, więc zostają osobno. */
export const DANIE=WZ(/^(tacos?\b|ravioli|tortell[io]n|cannell|samos|calzon|empanad|chaczapur|pielmien|langosz|musaka|falafel w|club|[a-z]+ faszerowan|pierogi ze szpin|jajka po ben|kurczak (po chin|gong)|burrito|quesadill|gyros|pho|bibimbap|wrap|pad thai|poke|bowl|ramen|burger|sushi|pizza|risotto|zapiekanka|kebab|sajgonk|gyoza|tarta|quiche|tikka|butter|curry|tom )/);
const SKLAD=/^(ser|fet[aey]|mozz?ar|parmez|twar|kurcz|kura|drob|piers|filet|indyk|wolow|wieprz|karkow|kacz|mies|szynk|salami|boczek|boczk|bekon|kielbas|chorizo|parowk|losos|tunczyk|krewet|ryb|dorsz|krab|osmiorn|kalmar|owoce morz|owocami morz|tofu|tempeh|falafel|pieczar|grzyb|borowik|kurk|trufl|warzyw|mieszanka warz|pomidor|ogor|cebul|czosn|papry|jalap|kukuryd|szpinak|brokul|kalaf|cukin|baklaz|awokado|jajk|jajec|jajem|rukol|salat[aey]|kapust|kimchi|ananas|oliwk|kapar|fasol|cieciork|ciecierz|soczew|groszk|groszek|march|mango|edamame|orzesz|sezam|kielk|imbir|glon|nori|wakame|hummus|pesto|mascarp|gorgonz|brie|burrat|ricott|szparag)/,
  SLODKIE=/^(jabl|malin|truskaw|sliw|owoc|jagod|borow|gruszk|brzoskw|wisn|porzecz|rabarb|budyn|krem|czekolad|karmel|bita|smietan|cytryn|mak|orzech|bez)/;
const SKLADNIK=WZ(/^(szynk|kielbas|wolowin|wieprzowin|ryb|papryk|cebul|kapust|cukini|dyni|marchewk|pieczark|kukurydz|fasol|soczewic|ciecierzyc|salat$|rukol|mozzarel|gorgonzol|smietan|zurawin)/);
/* Kiedy lista ze zdania ma stać nad wynikami szukania (w: to, co oddało szukaj). Lista jest pusta, niepewna albo same produkty ze sklepu z tymi słowami w nazwie, a zdanie zna to danie z podstawowych:
   „sałatka z fetą”, „papryka nadziewana”, „ciasto z jabłkami”. Zgadywanie nie zasłania listy, w której jest coś z podstawowych, a „stripsy z kfc” zostają z KFC.
   Kilka rzeczy tylko wtedy, gdy składa się je w domu: „kanapka z jajkiem” i „schabowy z kapustą” to nie gotowe danie z półki, a „pasztet z żurawiną” już tak. */
const DOMOWE=/^(kanapk|bulk|bulecz|chleb|kromk|tost|bajg|grzank|schab|kotlet|mielon|jogurt|skyr|twaro|owsian|nalesnik|ryz|makaron|penne|spag|ziemniak|kasz|jaj|omlet|kurczak|indyk|losos|butter|chili|pierog|platki ows|zup|pomidorow|rosol)/,rdzen1=n=>stem(nz(n).split(/[^a-z]+/).find(w=>w.length>2)||'');
export function zamiastListy(raw,res,w){const L=w.L,q=nz(raw),lit=w.s<33,sklep=L.slice(0,3).every(f=>f.n),x=res[0];
  if(!L.length)return res.some(x=>!x.brak);if(!x||lit&&!(w.s>=25&&sklep))return false;
  {const s=!x.brak&&res.length===1&&(x.mc?"McDonald's":res.siec);if(s&&x.name.endsWith(`(${s})`)&&!L[0].name.endsWith(`(${s})`))return true} // „lody z maka”, „mak wrap”: z tej sieci, a nie lody z makaronikami
  if(res.length===1)return!x.brak&&x.name!==L[0].name&&(!L[0].firma||/^kebab/.test(q)&&/^kebab/i.test(x.name)&&!/berlin|kebap/.test(q))&&(x.sure&&!(lit&&/^(smoothie|koktajl|shake|szejk)/.test(q))||!lit&&sklep&&rdzen1(x.name)===rdzen1(raw));
  return sklep&&DOMOWE.test(q)&&res.every(x=>!x.brak)&&res.some(x=>x.sure)&&!q.split(' ').some(s=>s.length>2&&L[0].firma?.includes(s))}
export const wDaniu=(danie,co)=>!(/^(ravioli|tortell)/.test(danie)&&/^(pesto|sos)/.test(co))&&(/^(gyros|kebab w picie)/.test(danie)&&/^pit[ay]/.test(co)||/^(poke|bowl|sushi|risotto|[a-z]+ faszerowan)/.test(danie)&&/^ryz/.test(co)||/^langosz/.test(danie)&&/^smietan/.test(co)||SKLAD.test(co)&&!/^(salatk|sernik)/.test(co)||/^(tarta|quiche)/.test(danie)&&SLODKIE.test(co));
const CIASTO=/^(sernik|szarlot|makowiec|ciasto|tort|murzynek|babka|piernik|brownie|keks|placek|mazurek|karpatk|jablecznik|pizza|arbuz)/;
const SKROB=/^(frytki|ryz|makaron|kasz|kuskus|bulgur|komos|ziemniak)/;
const SUCHE=[[/^owsianka/,100,'platki owsiane'],[/^kasza jaglana na mleku/,100,'kasza jaglana sucha'],[/^kasza manna na mleku/,80,'kasza manna sucha'],[/^budyn/,60,'budyn w proszku'],[/^kisiel/,40,'kisiel w proszku'],[/^kakao na mleku/,30,'kakao']];
const zTab=(L,n)=>{const x=L.find(x=>x[0]===''||x[0].test(n));return x?x[1]:undefined};
/* Kolor, krojenie i gatunek przy znanym jedzeniu („pokrojona papryka”, „chleb orkiszowy”) nie zmieniają kalorii na tyle, żeby pytać. Smażone i panierowane zmieniają. */
const CECHA_Z=/^((po|na|roz)?krojon|start|tart|siekan|obran|umyt|swiez|mrozon|surow|dojrzal|soczyst|chrupiac|pyszn|dobr|domow|wlasn|zwykl|mal|duz|spor|bial|czerwon|zielon|zolt|czarn|fioletow|rozow|ciemn|jasn|razow|orkiszow|zytni|pszenn|ziarnist|wiejsk[aeio]*$|pieczon|gotowan|duszon|grillowan|parzon|ciepl|zimn|gorac|letni|babcin|swojsk|ekologiczn|polsk|kruch|mlod|slodk|kwasn)/;
function ilosc(w,T,J){
  const S=T.slice(w.i,w.o.j).filter(t=>t.t==='w'),A=w.A&&!(w.A.para&&/[iy]$|^jajka/.test(slowa(w.o.c.n)[0]))?w.A:S.find(t=>t.ile)?.ile||null,roz=A?.wlk||S.find(t=>t.wlk)?.wlk,wlk=roz||1,gr=A?A.m?A.n*A.m:!A.u&&A.n>15?A.n:0:0;
  let c=w.o.c,sure=!w.kot&&!w.o.lit&&!w.obce&&!A?.ap&&!S.some(t=>t.np)&&(w.o.glowa||w.o.dom||w.o.p>.8*w.o.ile);let pew=0,oko=0;const f0=c.f,znany=f0.rc||f0.fav;
  if(w.sucha&&!w.zPlynem)sure=false;
  // bez historii nie wiadomo, czy ryż jest suchy, czy z garnka: kto podaje gramy, ten ważył, a waży się zwykle przed gotowaniem; bez gramów liczy się to, co na talerzu
  // z historią też, gdy tam jest ugotowany ze zwykłą porcją z listy (dg) albo łyżka: nikt go wtedy nie ważył, tylko „kurczak z ryżem” dostał 150 g
  if(c.stan&&!/^(kaczka|ges) /.test(c.n)&&(!znany||gr&&/ ugotowan/.test(c.n)&&(f0.dg===f0.g||(f0.gs||f0.g)<60)||/^(miska|talerz)$/.test(A?.u||'')&&/ such/.test(c.n))&&!w.stan&&!S.some(t=>STANS.test(t.s))){if(gr||!SKROB.test(c.n)||/^(szklanka|woreczek|opak)/.test(A?.u||''))sure=!gr&&/^piers z kurczaka/.test(c.n)&&sure; // „schabowy z ryżem”: na talerzu ryż jest ugotowany i nie ma o co pytać
    const rod=J.rody.get(rodzaj(c.n))||[],su=rod.find(x=>/ (such|surow)/.test(x.n)),got=rod.find(x=>/ (ugotowan|pieczon)/.test(x.n));
    c=(gr&&(/ such/.test(su?.n||'')?gr<=120&&!w.nt:!w.tal||gr>400)||A?.u==='woreczek'&&/ such/.test(su?.n||'')?su:got)||c} // woreczek waży 100 g przed gotowaniem, a z garnka wychodzi prawie 300 g
  // samo „warzywa” to nie warzywa smażone na patelni, a „mięso mielone” bez słowa jakie to najczęściej wieprzowe
  if(!znany){const m=/^mieso mielone drob/.test(c.n)&&!S.some(t=>/^(drob|indy|kurcz)/.test(t.s))?'mieso mielone wieprzowe':/^warzywa na patelnie/.test(c.n)&&!S.some(t=>/^(patel|smaz)/.test(t.s))?'mieszanka warzyw mrozona':w.nac&&c.n==='losos'?'losos wedzony':c.n==='poledwica wolowa'&&w.o.ile<2&&(w.nac||A?.u==='plaster')?'poledwica sopocka':'',x=m&&J.naz.get(m);if(x){c=x;if(/^mieso/.test(m))sure=false;else pew=1}}
  else if(gr&&gr<=120&&f0.cnt===1&&/^(ryz|kasza|makaron).* ugotowan/.test(c.n)&&!S.some(t=>STANS.test(t.s)))sure=false; // raz nałożony łyżką to jeszcze nie zwyczaj ważenia po ugotowaniu
  // „cola” po jednej coli zero: może chodzić o zwykłą, więc pytamy, aż ta druga stanie się zwyczajem
  const goly=znany&&!(f0.cnt>2)&&J.naz.get(S.map(t=>t.r).join(' ')),dwa=goly&&goly!==c&&Math.abs(goly.f.kcal-c.f.kcal)>Math.max(25,.25*c.f.kcal)?goly:null;if(dwa)sure=false;
  // drugi równie dobry kandydat o wyraźnie innej kaloryczności to zgadywanie
  if(!pew&&(!znany||w.o.wsz.some(x=>x.c!==w.o.c&&x.c.f.rc&&x.p>w.o.p-.05)))if(!w.o.dom&&w.o.reszta>.04&&w.o.wsz.some(x=>x.p>w.o.p-.06&&Math.abs(x.c.f.kcal-c.f.kcal)>Math.max(25,.25*c.f.kcal)))sure=false;
  if(!gr&&!dwa&&!w.obce&&!w.kot&&!znany&&S.length===1&&(S[0].s==='kurczak'||S[0].s==='surowk'))sure=true; // „kurczak”, „surówka”: na talerzu pieczona pierś i coleslaw, bez pytania
  const f=c.f,n=c.n,wl=l=>f.units?.find(u=>u[0]===l)?.[1],brat=()=>w.o.wsz.filter(x=>!x.c.f.rc&&!x.c.f.fav).sort((x,y)=>y.p-x.p)[0]?.c.f.units?.find(u=>u[0]==='szt.')?.[1],
    // porcja z ostatniego razu to mogły być trzy jajka naraz, więc „dwa jajka” liczymy od wagi sztuki, choćby z produktu z wbudowanej listy
    szt=()=>{if(f.moje?.['szt.'])return f.moje['szt.'];if(w.kot)return 90;const x=zTab(SZT,n);return x===undefined?wl('szt.')||znany&&brat()||(f.raz>1?f.gs:(A?.n>=5&&f.g>=100&&!/^(kawa|herbat|piwo|cola|jogurt|skyr|mleko|sok|woda)/.test(n)&&(oko=1),f.g)):x||f.g}; // „8 czegoś” bez znanej wagi sztuki: porcja razy osiem, więc lepiej zapytać
  // wczorajsze „pół bułki” nie robi z bułki połówki; mniej niż 40 g to łyżeczka albo plasterek, więc zostaje tak, jak ktoś je; bez słów (S) jest chleb dołożony do „kawa i kanapka z serkiem”
  const cala=()=>{const s=szt(),j=A||!S.length?0:jednaSzt(S[0].r,f,f.units);return roz&&f.dg>0?f.dg:j?j:!f.raz&&s>=40&&s<=250&&[.25,1/3,.5,.75].some(u=>Math.abs(f.g-u*s)<=.6)?s:f.g};
  const zw=f=>zTab(PORC,nz(f.name))||f.g||100,porc=znany?cala():zw(f);let g,k=1,jed='';
  // „naleśnik z dżemem”, „parówka”: słowo w liczbie pojedynczej to jedna sztuka
  const jeden=!A&&S.length&&!znany&&!/[iy]$|^(kartofl|grul)e$|^(jajka|skrzydelka|skrzydelek)$/.test(S[0].r)&&/[iy]$|^(jajka|skrzydelka)$/.test(slowa(n)[0])&&stem(S[0].r)===stem(slowa(n)[0])&&zTab(SZT,n)>=15?f.moje?.['szt.']||zTab(SZT,n):0;
  const kino=!A&&!znany&&/^popcorn/.test(n)&&(roz||T.kino);if(kino){g=wlk<1?60:wlk>1?150:100;oko=1} // „średni popcorn”: kubełek z kina, a nie garść
  else if(jeden)g=jeden*wlk;else if(!A)g=w.dok?60:porc*wlk*(porc<100?1:w.zup?1/3:w.nac&&(!znany||/^(losos|piers|filet|schab|indyk|kurczak)/.test(n))?w.nac:1)*(!znany&&w.razy||1);
  else if(gr){g=gr;if(/ such/.test(n)&&g>150)sure=false}
  else if(A.u==='trochę'){g=porc>15?porc/2:porc;oko=1}
  else if(A.n<1&&!A.u&&(CIASTO.test(n)?szt()<porc:/[^aeiouy]$/.test(S[0]?.r||'')&&szt()<porc*.6))g=A.n*wlk*porc; // „pół frytek”, „połowa ziemniaków”, „pół sernika”: pół porcji, a nie pół jednej sztuki
  else if(!A.u||A.u==='szt.'){k=A.n;jed='szt.';g=k*wlk*(/^chleb(?! tost)/.test(n)&&k<1?500:szt());if(/^chleb/.test(n)&&!(/^chleb tost/.test(n)&&T[w.o.j]?.t==='p'&&PO_Z.test(T[w.o.j].r)))oko=1}
  else{k=A.n;jed=A.u==='jajko'?'':A.u;const u=wl(A.u)||zTab(WAGA[A.u],n);g=k*wlk*(u||(A.u==='talerz'||znany?f.g:porc));if(A.u==='jajko')k=1;
    if(/^(opak|kawa|puszka|woreczek|miska|talerz|pudeł|rządek|pasek)/.test(A.u)&&(!u||A.u==='opak.'&&!wl(A.u))&&!f.rc&&!(A.u[0]==='k'?CIASTO.test(n):A.u!=='opak.'&&porc>=200))oko=1} // „kawałek sernika” i „talerz bigosu” to zwykła porcja
  return{name:f.name,g:g<10?Math.round(g*10)/10:Math.round(g),kcal:f.kcal,p:f.p,f:f.f,c:f.c,n:k,jed,roz,...oko?{oko}:{},...roz?{wlk}:{},...w.gole?.length?{sure:false,inne:w.gole.slice(0,2).map(f=>({name:f.name,g:Math.round(f.g*k),kcal:f.kcal,p:f.p,f:f.f,c:f.c}))}:{sure:!!sure&&!oko,inne:sure?[]:inne(w,c,gr,J,dwa,A||w.dok||w.nac?0:f=>zw(f)/porc)}}}
/* Co podsunąć pod „sprawdź rodzaj” (sk: ile razy większa jest zwykła porcja, gdy nikt nie podał ilości): przy podanych gramach to samo po ugotowaniu albo przed nim, potem inne produkty o tych słowach. Bez tych, które mają prawie te same kalorie, bo taka zamiana nic nie zmienia. */
function inne(w,c,gr,J,dwa,sk){const drugi=/ (such|surow)/.test(c.n)?/ (ugotowan|pieczon)/:/ (such|surow)/,o=[];let st;const rozne=x=>x.f!==c.f&&!o.includes(x.f)&&Math.abs(x.f.kcal-c.f.kcal)>.1*c.f.kcal&&(gr||!c.stan||!drugi.test(x.n)); // bez gramów porcja jest z talerza, więc tyle samo suchego ryżu to byłoby trzy razy za dużo
  if(dwa)o.push(dwa.f);
  if(gr&&c.stan){const x=(J.rody.get(rodzaj(c.n))||[]).find(x=>drugi.test(x.n));if(x&&rozne(x))o.push(st=x.f)}
  if(c.n==='mieso garmazeryjne'&&w.o.ile<2)for(const n of['piers z kurczaka pieczona','kotlet schabowy panierowany'])if(J.naz.get(n))o.push(J.naz.get(n).f); // samo „mięso” to raczej coś z tego niż inne mielone
  for(const x of[...w.o.wsz].sort((a,b)=>b.p-a.p))if(o.length<2&&x.p>w.o.p-.4&&rozne(x.c))o.push(x.c.f);
  return o.map(o=>({name:o.name,kcal:o.kcal,p:o.p,f:o.f,c:o.c,...o===st?{st:1}:{},...sk?{sk:sk(o)}:{}}))}
/* Lista ze zdania mówi, co sprawdzić (x.spr), tylko tam, gdzie pomyłka zmieniłaby co najmniej PYT kcal albo jedna rzecz ma ich ponad 800 (cała pizza zwykle tyle ma, więc o nią nie pyta, a powiedziana dokładka się nie liczy: pod nazwą stoi „z dokładką”); x.alt: czym zamienić jednym stuknięciem, x.ile: inne ilości, gdy ta jest zgadnięta („opakowanie fety”). Resztę da się zmienić po stuknięciu w nazwę.
   Próg z 238 dni prawdziwych ludzi: przy 150 kcal napis stoi raz na dwa dni, bez progu był 2,4 raza dziennie. gar: karta garnka, tam gramy dzielą się dopiero potem; x.kc: kalorie podane wprost. */
const PYT=150;
export const alty=(L,gar)=>L.forEach(x=>{const k=x.kcal*x.g/100,duzo=k/(x.cs>1?x.cs:1)>=800&&!x.kc&&!gar&&!/^(pizza|burger)/i.test(x.name);if(x.brak||x.sure&&!duzo)return;
  const kr=n=>nz(n.replace(/\s*\([^)]*\)\s*$/,'')),byl=new Set([kr(x.name)]),I=x.inne=(x.inne||[]).filter(a=>!byl.has(kr(a.name))&&byl.add(kr(a.name))).map(a=>({...a,g:gar&&x.il?x.g:a.sk?Math.round(x.g*a.sk):a.g||x.g})),W=I.filter(a=>Math.abs(a.kcal*a.g/100-k)>=PYT);
  x.spr=k<=50?'':x.sl?k<PYT?'':'sprawdź nazwę':W.length?W.some(a=>a.st)?'ważone przed gotowaniem czy po?':'sprawdź rodzaj':duzo||x.oko&&k>=PYT?'sprawdź ilość':'';
  x.alt=I[0]&&(W.length||x.sl)?I.slice(0,3):null;x.sure=!x.spr;
  x.ile=x.spr==='sprawdź ilość'&&x.oko&&!gar?[1/3,1/2,2/3,4/3].map(m=>{const v=x.g*m,s=v<60?5:10;return Math.round(v/s)*s||s}):null});

/* „na śniadanie owsianka, schabowy na obiad, wieczorem jogurt”: cały dzień naraz. Oddaje [{m: posiłek jak w MEALS, txt}] albo null, gdy nikt nie mówi, do czego to było.
   m = -1: słowa sprzed pierwszej nazwy posiłku, czyli ten, do którego ktoś właśnie dodaje. Same pory („rano kawa”) liczą się dopiero obok drugiej pory albo posiłku.
   Nazwa posiłku stoi raz przed jedzeniem, raz po nim, więc kierunek ustala się dla każdej osobno, z tego, co ma tuż obok siebie:
   P: jedzenie dalej („na obiad zupa”), S: jedzenie wcześniej („zupa na obiad”), O: z obu stron („kebab na obiad z colą”), W: razem z sąsiednią („na obiad i na kolację pierogi”). */
export const POS='(?:drugi(?:e|ego)|ii|2[.]?) sniadani[ea]|sniadani(?:e|a|u|em)|sniadank(?:o|a|u|iem)|obiadokolacj[aei]|obiad(?:u|em|ek|ku|kiem)?|obiedzie|lunch(?:u|em)?|kolacj[aei]|kolacyjk[aei]|przekask[aei]|podwieczor(?:ek|ku|kiem)|deser(?:u|em|ek|ku)?|wigili[aei](?! (?:firm|klas|prac|szkol|w (?:prac|firm|szkol|biur)))|wieczerz[aye]';
const PORA='po ?poludniu|przed poludniem|(?:w|kolo|okolo) poludni[ea]|przed snem|po pracy|(?:po|przed) (?:trening(?:u|iem)|silown(?:i|ia)|basen(?:ie|em)|biegani(?:u|em))|miedzy (?:posilkami|[a-z]+ (?:a|i) [a-z]+)|w miedzyczasie|w ciagu dnia|w nocy|z(?: samego)? rana|rano|nad ranem|wieczorem|(?:na|pod) wieczor';
export const PORY=[[/^(drugi|ii|2)/,4],[/^sniada/,0],[/^(obi|lunch)/,1],[/^(kolac|wigil|wieczerz)/,2],[/ran(o|a|em)$/,0],[/^(w|kolo|okolo) poludni|^po pracy/,1],[/(^| )wiecz/,2],[/^/,3]],KTORY=t=>PORY.find(p=>p[0].test(t))[1];
const DZIEN=WZ(`(?:(${PORA})|(?:(na|do|w|w czasie|w porze|podczas|po|przed|przy|z|ze|od) +)?(${POS}))(?![a-z])(?: *[:–-] *|((?: +[a-z]+){1,3}) *: *)?`,'g'),INNY_POS=WZ(`(?:^| )(?:${POS}|${PORA})(?![a-z])`);
const TOSAMO=WZ(`(?:(?:to|tak) samo|\\bto|\\btak),? +(?:co|jak) +(?:(?:na|w|przy) +)?(${POS})(?![a-z])|\\b(?:reszt\\w+|dokladk\\w+) +z[e]? +(${POS})(?![a-z])`),RESZT=/(^| )(resztk\w+|dokladk\w+|reszt[aey] ze?)( |$)/,JAK=/(^| )((to|tak) samo|(?:to|tak),? (?:co|jak) (?:na|w|przy) [a-z]+|(co|jak) (wczoraj|zwykle|zawsze|codziennie|ostatnio)|standardow[oe]|zwykle$|\d+ ?(kcal|kalorii))( |$)|wczorajsz[a-z]+ +(sniadani|obiad|kolacj)/;
/* „Na obiad wczorajszy obiad, a na kolację kanapka”, „na kolację to samo co wczoraj na obiad”, „wczorajszy obiad na kolację”: posiłek, z którego coś się bierze, stoi obok tego, do którego idzie.
   tamten(): każdy taki zwrot zapisany jednakowo („na kolację wczorajszy obiad”), bo tak rozumie go resztki() w core/kuchnia.js. oslona(): miejsca, w których „wczorajszy obiad” nie jest dniem ani posiłkiem do wpisania, więc nie dzieli zdania.
   „Wczorajszy obiad: schabowy” i „wczoraj na obiad schabowy” dalej mówią o wczoraj. */
const SKADP='(?:sniadani|obiad|kolacj)[a-z]*',TAMP={s:'wczorajsze śniadanie',o:'wczorajszy obiad',k:'wczorajsza kolacja'},
  BIERZE='(?:(?:z|do|od)?(?:jadl[ae]m|grzal[ae]m|grzewam)|jem|mial[ea]m|byl[aoy]?|odgrzan[aey]|znowu?|dzis|dzisiaj|jeszcze|tylko|potem|reszt[a-z]+|dokladk[a-z]+|(?:(?:dwie|trzy|\\d) )?porcj[a-z]+|podwojn[aey]|polow[aeky]|pol|ze?)',
  DOTEGO=`(?:${POS}|${PORA})(?: +(?:we?|u) +[a-z]+)?(?: *[:–-])?(?: +${BIERZE})* +`,ZTEGO=`${SKADP} +(?:ze? +(?:przed)?wczoraj|(?:przed)?wczorajsz[a-z]+)(?![a-z])`,WCZP=`(?:przed)?wczorajsz[a-z]+ +${SKADP}`,
  ODWR=WZ(`((?:^|[,.;\\n]) *(?:${BIERZE} +)*)(${WCZP}|${ZTEGO}) +(na (?:${POS}))(?= *(?:$|[,.;\\n])| (?:i|oraz|a|bez) )`,'g'),
  TAMTEN=WZ(`((?:^|[^a-z])${DOTEGO})(?:(?:(?:to|tak)(?: samo)?,? +)?(?:co|jak) +(?:przed)?wczoraj +(?:(?:na|w|przy) +)?${SKADP}(?= *(?:$|[,.;\\n])| (?:bez|plus|tylko|ale|a) | (?:i|oraz) (?!na |${POS}))|${ZTEGO})`,'g'),
  ZBEDNE=WZ(`((?:^|[^a-z])${DOTEGO})(?:(?:mam|zjem|bedzie|bylo|tez|sobie|(?:do|s)konczyl[ae]m|odgrzewan[aey]) +)+(?=(?:${BIERZE} +)*${WCZP})`,'g'),
  OSLON=WZ(`((?:^|[^a-z])${DOTEGO}|(?:^|[,.;\\n]) *(?:(?:a|i|oraz|potem) +)*(?:${BIERZE} +)*(?=${WCZP}(?: *[,.;\\n] *(?:(?:a|potem) +)*| (?:a|potem) +)(?:(?:na|w|do) +)?(?:${POS}|${PORA})))(${WCZP})(?![a-z])`,'g');
const tamP=t=>(/przed/.test(t)?'przed':'')+TAMP[/sniadani|obiad|kolacj/.exec(t)[0][0]],TAMTE=[[ODWR,m=>m[3]+' '+tamP(m[2])],[TAMTEN,m=>tamP(m[0].slice(m[1].length))],[ZBEDNE,()=>'']];
function tamten(src){for(const[W,na]of TAMTE){const N=nz(src);if(N.length!==src.length||!/wczoraj/.test(N))return src;
    let o='',od=0;for(const m of N.matchAll(W)){const a=m.index+m[1].length;o+=src.slice(od,a)+na(m);od=m.index+m[0].length}src=o+src.slice(od)}
  return src}
const oslona=N=>/wczorajsz/.test(N)?[...N.matchAll(OSLON)].map(m=>[m.index+m[1].length,m.index+m[0].length]):[],wOslonie=(L,i)=>L.some(o=>i>=o[0]&&i<o[1]);
export function dzienZ(tekst,pora){ // pora: samo „wieczorem” albo „rano” też wskazuje posiłek (gdy mowa o innym dniu)
  let src=tamten(String(tekst??'').normalize('NFC'));const N=nz(src),OS=oslona(N);if(N.length!==src.length)src=N; // wzorce są bez ogonków, a miejsca muszą się zgadzać z tekstem
  const tresc=s=>/^\W*\d{3,4}\W*$/.test(s)||JAK.test(nz(s))||RESZT.test(nz(s))||kawalki(s).some(t=>t.t==='w'),cos=s=>tresc(s)||/(^|[^a-z])(nic|nie|brak)([^a-z]|$)/.test(nz(s)),spoj=s=>/^\s*(i|oraz)\s*$/.test(s);
  let H=[],x,lista=0;DZIEN.lastIndex=0;
  while(x=DZIEN.exec(N)){const przed=N.slice(0,x.index),t=x[1]||x[3],po=/^(po|przed)$/.test(x[2]||'');
    if(/[a-z\d]$/.test(przed)){DZIEN.lastIndex=x.index+1;continue} // w środku słowa się nie liczy
    if(wOslonie(OS,x.index))continue;
    let dw=/[:–-] *$/.test(x[0]);if(x[4]){const k=x.index+x[0].lastIndexOf(x[4]);if(INNY_POS.test(x[4])||tresc(src.slice(k,k+x[4].length))){DZIEN.lastIndex=k;dw=false}} // „obiad u mamy: rosół” to nagłówek, a „śniadanie owsianka obiad: schabowy” ma przed dwukropkiem jedzenie
    const co=/(?:^| )(?:(to|tak) samo|to|tak),? +(?:co|jak) *$/.exec(przed);if(/^(ze?|od|przy)$/.test(x[2])||co&&(co[1]||H.length))continue; // „makaron z obiadu”, „to samo co na śniadanie”, „na kolację to, co na obiad”
    // gołe „obiad” zaczyna kawałek zdania („…, obiad kurczak”, „jadłem śniadanie w hotelu”), a w spisie posiłków może stać gdziekolwiek („śniadanie owsianka obiad spaghetti”)
    if(!x[1]&&!x[2]&&!dw&&(/^deser/.test(t)||!(lista&&/[eak]$|obiad$|lunch$/.test(t))&&tresc(src.slice(H.length?H[H.length-1].b:0,x.index).split(/[,.;\n]|(?:^|\s)(?:i|a|oraz|potem)(?=\s*$)/).pop())))continue;
    lista=1;H.push({m:po?3:KTORY(t),a:x.index,b:DZIEN.lastIndex,w:x[1]?1:po?2:3,pewna:x[1]?OS.some(o=>o[0]>x.index&&!/[,.;\n]/.test(N.slice(x.index,o[0]))):!po&&(x[2]!=='do'||/^(do(daj|pisz|rzuc|loz)|wpisz|zapisz)(?![a-z])/.test(N)),dw})}
  // „wieczorem na kolację”, „po południu był obiad”: dwie nazwy obok siebie to jeden posiłek, wygrywa dokładniejsza
  for(let i=1;i<H.length;i++){const p=H[i-1],h=H[i],m=N.slice(p.b,h.a);if(p.dw||/[,.;\n]|(^|\s)(a|i|oraz)(\s|$)/.test(m)||cos(src.slice(p.b,h.a)))continue;
    const g=h.w>p.w||h.w===p.w&&p.m===3?h:p;H.splice(--i,2,{...g,a:p.a,b:h.b,dw:h.dw,pewna:p.pewna||h.pewna})}
  if(H.some(h=>h.w>1&&h.m===1))for(const h of H)if(/^po pracy/.test(N.slice(h.a)))h.m=h.w>1?h.m:3;
  if(!pora&&new Set(H.map(h=>h.m)).size<2)H=H.filter(h=>h.pewna);
  if(!H.length)return null;
  const n=H.length,od=i=>i<0?0:H[i].b,do_=i=>i>=n?N.length:H[i].a;
  for(const[i,h]of H.entries()){const m=!h.dw&&/^ +(?!na (?:parze|wodzie|mleku|masle)|w (?:sosie|oleju|galarecie|panierce))(?:we?|u|na) +[a-z]+(?![a-z])( *[:–-] *)?/.exec(N.slice(h.b,do_(i+1)));if(m&&!/^[ ,:=~]*((za|okolo|ok[.]?) +)?\d+ ?k?cal/.test(N.slice(h.b+m[0].length))){h.b+=m[0].length;h.dw=!!m[1]}} // „na obiad w pracy”, „kolacja u babci:”; „obiad u mamy 700 kcal” zostaje, bo to nazwa wpisu
  // granice kawałków zdania: przecinek, kropka, „a”, „potem”; bez przecinka w „1,5” i kropki po „ok.”
  const SEP=[];for(const m of N.matchAll(/[,.;\n]|(?:^|\s)(?:a potem|potem|a|pozniej|nastepnie)(?=\s)/g)){const i=m.index;if(/[,.]/.test(m[0])&&(/\d/.test(N[i+1]||'')&&/\d/.test(N[i-1]||'')||m[0]==='.'&&/(^|[^a-z])(ok|szt|op|np|ml|dag|kg|g|l)$/.test(N.slice(0,i))))continue;SEP.push([i,i+m[0].length])}
  const sep=(a,b)=>SEP.filter(s=>s[0]>=a&&s[1]<=b);
  H.forEach((h,i)=>{const L=sep(od(i-1),h.a).pop(),R=sep(h.b,do_(i+1))[0],l=src.slice(L?L[1]:od(i-1),h.a),r=src.slice(h.b,R?R[0]:do_(i+1));
    h.l=cos(l)&&!/(^|\s)(i|oraz)\s*$/i.test(l);h.r=cos(r)&&!/^\s*(i|oraz)\s/i.test(r);h.nowe=!i||!!L||!!sep(od(i-1),h.a).length});
  H.forEach((h,i)=>{let a=i,b=i;while(a&&!H[a].nowe)a--;while(H[b+1]&&!H[b+1].nowe)b++;
    h.d=h.dw||!h.l&&h.r?'P':h.l&&!h.r?'S':h.l?!H[a].l?'P':!H[b].r?'S':a===b?'O':'P':!cos(src.slice(0,H[0].a))||cos(src.slice(H[n-1].b))?'P':'S'});
  for(let i=n-1;i>=0;i--){const h=H[i],m=N.slice(h.b,do_(i+1));if(!h.l&&!h.r&&!h.dw)if(i<n-1&&(spoj(m)||/^\s*,\s*$/.test(m)&&H[i+1].d==='W'&&H[i+1].z>i))h.d='W',h.z=i+1;else if(i&&spoj(N.slice(od(i-1),h.a))&&H[i-1].l)h.d='W',h.z=i-1}
  const pop=s=>s.replace(/^[\s,.;:–-]+|[\s,;:–-]+$/g,'').replace(/[\s,.;]+(a|i|oraz|potem|a potem|to)$/i,'').replace(/[\s,;]+$/,'');
  const O=[],daj=(m,s)=>{s=pop(s);if(!tresc(s))return;const o=O.find(o=>o.m===m);if(o)o.txt+=', '+s;else O.push({m,txt:s})},dla=(i,a,b)=>H.forEach((h,j)=>{let k=j;while(H[k].d==='W')k=H[k].z;if(k===i)daj(h.m,src.slice(a,b))}),lewy=i=>/[SO]/.test(H[i].d);
  // „kawa, a na obiad pizza”: kawa do otwartego; „zjadłem banana, na obiad…, na kolację…”: to, co przed obiadem, było śniadaniem
  if(lewy(0))dla(0,0,H[0].a);else daj(n>1&&H[0].m===1?0:n>1||sep(0,H[0].a).some(s=>!cos(src.slice(s[1],H[0].a)))?-1:H[0].m,src.slice(0,H[0].a));
  for(let i=1;i<=n;i++){const a=H[i-1].b,b=do_(i);if(i===n||!lewy(i)){dla(i-1,a,b);continue}
    if(H[i-1].d==='S'){dla(i,a,b);continue}
    let s=sep(a,b).filter(s=>cos(src.slice(s[1],b))).pop();if(!s){const m=/^[^]*\s(i|oraz)\s/.exec(N.slice(a,b));if(m)s=[a+m[0].length-m[1].length-1,a+m[0].length]} // „na śniadanie owsianka, kurczak na obiad”: dzieli ostatni przecinek
    dla(i-1,a,s?s[0]:b);if(s)dla(i,s[1],b)}
  const JEST=/^[ ,:(]*(?:czyli|to znaczy|tzn|to jest)(?![a-z])/,rz=s=>kawalki(s).filter(t=>t.t==='w').map(t=>t.s),opis=(po,z)=>JEST.test(nz(po))||/^ *[,:(](?! *(?:i|oraz|plus|(?:a )?do tego) )/.test(nz(po))&&rz(po).some(s=>rz(z).includes(s));
  for(const o of O){const m=TOSAMO.exec(nz(o.txt)),z=m&&O.find(z=>z.m===KTORY(m[1]||m[2])&&z!==o);if(z){const po=o.txt.slice(m.index+m[0].length);o.txt=o.txt.slice(0,m.index)+(opis(po,z.txt)?po.replace(/^[\s,:(]*(?:(?:czyli|to znaczy|tzn\.?|to jest)(?![a-zà-ỹ]))?[\s,]*/iu,''):z.txt+po)}} // „na kolację to samo co na śniadanie”, „na kolację resztki z obiadu”, a w „resztki z obiadu, kurczak i ryż” reszta mówi, co zostało
  return O.length?O:null}

/* Który dzień: „wczoraj na obiad kebab”, „na kolację wczoraj była pizza, a dziś na śniadanie owsianka”, „w poniedziałek…”. Zwraca kawałki zdania po kolei: dz to dni
   od dziś (0 dziś, -1 wczoraj), a null znaczy „dnia nie podano”. Gdy o żadnym dniu nie ma mowy: null. „Jak wczoraj”, „zupa z wczoraj”, „zrobiona wczoraj” i „wczorajsza” to nie dzień. */
const TYG=['niedziele','poniedzialek','wtorek','srode','czwartek','piatek','sobote'],ILE_DNI={dwa:2,trzy:3,cztery:4,piec:5,szesc:6,siedem:7},ZROB='(?:ugotowan|upieczon|usmazon|kupion|zrobion|zamowion|przygotowan|rozmrozon|zostawion|odgrzan|otwart)[aeyi]',
  KIEDY=WZ(`(^|[^a-z\\d])(?:(przed)?wczoraj(?:sz(?:y|a|e|ego|ej|ym|emu)(?= (?:${POS})(?![a-z]))|(?! ${ZROB}))|(dzisiaj|dzis)|we? (?:(?:zeszl[yae]|ostatni[aą]?|minion[yaą]) )?(poniedzialek|wtorek|srode|czwartek|piatek|sobote|niedziele)|(dwa|trzy|cztery|piec|szesc|siedem|[2-7]) dni temu|(tydzien temu)|(?:na )?(po)?jutr(?:o|ze))(?![a-z])`,'g'),
  NIE_DZIEN=WZ(`(?:^|[^a-z])(?:(?:jak|co|ktor[aey]|niz)(?: [a-z]+){0,2}|z|ze|od|sprzed|${ZROB}) *$`),
  /* „kolacja z wczoraj: pizza”, „wtorek: na obiad ryż”, „poniedziałek obiad pierogi”: dzień w nagłówku; „rosół z niedzieli” dalej jest dzisiaj */
  NAGL=WZ(`(^|[,;.\\n] *|(?:^| )(?:a|i|oraz|potem) )(?:((?:${POS}) )(?:ze?|sprzed) (?:(przed)?wczoraj|(poniedzialku|wtorku|srody|czwartku|piatku|soboty|niedzieli))|(poniedzialek|wtorek|sroda|czwartek|piatek|sobota|niedziela)(?= *[:–-]| +(?:${POS})(?![a-z]))(?: *[:–-])?)(?![a-z])`,'g'),KTORY_DZ=t=>TYG.findIndex(x=>x.slice(0,3)===t.slice(0,3));
/* „na wigilii barszcz i karp” wpisane w pierwszy dzień świąt: święto też mówi, który to dzień, jeśli było najwyżej dziewięć dni temu. Wigilia w pracy to nie ta wigilia, a słowo zostaje w zdaniu, bo wskazuje też kolację. „Sylwester: bigos” to dzień, „Sylwester zrobił bigos” to człowiek. */
const SWIETO=/(^|[^a-z\d])(?:(?:we?|na) )?(?:(wigili[aei])(?! (?:firm|klas|prac|szkol|w (?:prac|firm|szkol|biur)))|(?:(?:pierwsz(?:y|ego)|1[.]?|i)|(drug(?:i|iego)|2[.]?|ii)) dz(?:ien|nia) swiat|boze narodzenie|(sylwestra|na sylwestrze|noc sylwestrow[ae]|sylwestrow[ae](?: noc|(?= (?:kolacj|obiad|sniadan|impre)))|sylwester(?! (?:[a-z]+ )?(?:z|u|prz?y|po|do)?(?:robil|niosl|wiozl|kupil|piekl|gotowal|smazyl|dal|stawil|czestowal)(?![a-z])))|(nowy rok))(?![a-z])/g;
const swieto=(m,d)=>{const[mc,dn]=m[2]?[11,24]:m[3]?[11,26]:m[4]?[11,31]:m[5]?[0,1]:[11,25];return[0,-1].map(r=>Math.round((new Date(d.getFullYear()+r,mc,dn)-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5)).find(q=>q<=0&&q>-10)};
// bez nazw posiłków, ale z ogonkami: bez nich „dwa pączki” to dwie paczki czegoś, więc „wczoraj zjadłem dwa pączki” trafiało na dziś
const bezPos=s=>{const n=nz(s);if(n.length!==s.length)s=n;let o='',od=0;DZIEN.lastIndex=0;for(const m of n.matchAll(DZIEN)){const k=m[4]?m.index+m[0].lastIndexOf(m[4]):0;o+=s.slice(od,m.index)+' '+(m[4]?s.slice(k,k+m[4].length):'');od=m.index+m[0].length}return o+s.slice(od)};
export function dniZ(tekst,dzis=new Date){ // dzis: data albo sam dzień tygodnia (wtedy bez świąt)
  const data=dzis instanceof Date&&dzis;if(data)dzis=data.getDay();
  let src=tamten(String(tekst??'').normalize('NFC'));const N=nz(src),OS=oslona(N);if(N.length!==src.length)src=N;
  const L=[];for(const m of N.matchAll(KIEDY)){const a=m.index+m[1].length;if(NIE_DZIEN.test(N.slice(0,a))||wOslonie(OS,a))continue;
    L.push({a,b:m.index+m[0].length,dz:m[4]?-((dzis-TYG.indexOf(m[4])+7)%7||7):m[5]?-(ILE_DNI[m[5]]||+m[5]):m[6]?-7:/jutr(o|ze)$/.test(m[0])?m[7]?2:1:m[3]?0:m[2]?-2:-1})}
  for(const m of N.matchAll(ZNAK))L.push({a:m.index,b:m.index+1,dz:dniOd(m[0]),nag:1}); // „28.12: owsianka”
  for(const m of N.matchAll(NAGL))L.push({a:m.index+m[1].length+(m[2]||'').length,b:m.index+m[0].length,dz:m[4]||m[5]?-((dzis-KTORY_DZ(m[4]||m[5])+7)%7||(m[4]?7:0)):m[3]?-2:-1,nag:1});
  if(data)for(const m of N.matchAll(SWIETO)){const a=m.index+m[1].length,b=m.index+m[0].length,dz=swieto(m,data);
    if(dz===undefined||NIE_DZIEN.test(N.slice(0,a))||L.some(l=>!N.slice(l.b,a).trim()&&l.b<=a||!N.slice(b,l.a).trim()&&b<=l.a))continue;L.push({a,b,dz,zost:m[2]})} // „wczoraj na wigilii”: wystarczy samo „wczoraj”
  L.sort((x,y)=>x.a-y.a);
  if(!L.length)return null;
  const cos=s=>/\d{3}/.test(s)||JAK.test(nz(s))||RESZT.test(nz(s))||kawalki(bezPos(s)).some(t=>t.t==='w'),O=[],daj=(dz,s)=>{s=s.replace(/^[\s,.;:–-]+|[\s,;:–-]+$/g,'').replace(/^(a|i|oraz|to|no)\s+/i,'').replace(/[\s,;]+(a|i|oraz|to)$/i,'').replace(/\s{2,}/g,' ');if(!cos(s))return;const o=O.find(o=>o.dz===dz);if(o)o.txt+=', '+s;else O.push({dz,txt:s})};
  // „pizza wczoraj na kolację, owsianka dziś”: dzień stoi po jedzeniu, gdy w jego kawałku zdania dalej już nic do jedzenia nie ma
  const kl=(a,b)=>[...N.slice(a,b).matchAll(/[,.;\n]|(?:^|\s)(?:a potem|potem|a)(?=\s)/g)].map(m=>a+m.index+m[0].length);
  L.forEach((x,i)=>{const p=i?L[i-1].b:0,n=L[i+1]?.a??N.length;x.po=!x.nag&&!cos(src.slice(x.b,kl(x.b,n)[0]??n))&&cos(src.slice(kl(p,x.a).pop()??p,x.a))});
  let od=0;L.forEach((x,i)=>{ // zdanie o nowym dniu zaczyna się przy ostatnim przecinku przed nim, jeśli po przecinku nie ma jedzenia: „owsianka, na kolację wczoraj pizza”; inaczej dzień dotyczy też tego, co przed nim: „jajka i chleb wczoraj”
    let g=i?x.a:od;for(const m of N.slice(od,x.a).matchAll(/[,.;\n]|(?:^|\s)(?:a potem|potem|a|i|oraz)(?=\s)/g)){const k=od+m.index+m[0].length;if(!cos(src.slice(k,x.a))&&cos(src.slice(od,od+m.index))){if(!/^ *(?:(?:bo|ale|a) )*(?:zapomnial|to byl|nie (?:w|za|do)(?:pis|da))/.test(N.slice(k))||cos(src.slice(x.b,L[i+1]?.a??N.length)))g=k;break}} // „pizza, to było wczoraj”, „jogurt, bo zapomniałem wczoraj”: dzień dotyczy tego, co przed przecinkiem
    if(i&&x.po){const s=kl(L[i-1].b,x.a);g=(L[i-1].po?s[0]:s.pop())??g}
    if(g>od)daj(i?L[i-1].dz:null,src.slice(od,g));x.g=g;od=g;if(!x.zost)src=src.slice(0,x.a)+' '.repeat(x.b-x.a)+src.slice(x.b)});
  daj(L[L.length-1].dz,src.slice(od));return O.length?O:null}

/* Czy pole ma pokazać listę do dodania obok zwykłego szukania. Dwa produkty bez żadnego sygnału („jogurt truskawka”, „tortilla z kurczakiem”)
   to dalej szukanie jednego; sygnałem jest ilość, „i”, przecinek, „zjadłem” albo trzeci produkt.
   0: szukanie, 1: posiłek, chyba że jest produkt o takiej nazwie („pizza cztery sery”), 2: posiłek, bo części rozdziela „i” albo przecinek. */
export function posilek(tekst,wynik){
  /* „kotlet z ziemniakami”: dwa znane produkty, a drugi w narzędniku, więc dołożony („sok z pomarańczy” to jeden). Zupy, ciasta, placki i sosy mówią po „z”, jakie są, ale bułka do zupy to osobna rzecz. */
  const zDod=(T,w)=>T.some((t,i)=>i&&t.t==='w'&&(t.nar||NIEODM.test(t.r))&&T[i-1].t==='p'&&/^ze?$/.test(T[i-1].r))&&(!/^(zup|ciast|plac|sos)/.test(nz(w[0].name))||/^zup/.test(nz(w[0].name))&&/^(chleb|bulk|bagiet|grzank|krokiet|paszteci|groszek pt|ziemniak|jajk)/.test(nz(w[1].name)));
  const T=kawalki(tekst),P=wynik.filter(x=>!x.brak).length,B=wynik.length-P,i=T.some(t=>t.t==='i'||t.t==='|'),tak=x=>x?P>1&&i?2:1:0;if(!P)return 0;
  if(T.zest&&P>1)return tak(true); // „zestaw big mac”: na liście byłby sam burger, bez frytek
  if(T.some(t=>t.je)&&P>=B)return tak(true);
  if(T.some(t=>t.t==='A'||t.ile))return tak(P>B||P>1);
  if(P===1&&!B&&T.some(t=>(t.op||t.t==='f'&&(WROC.test(t.r)||/^(nie|zamiast|ani|jednak)$/.test(t.r)))&&t.b<String(tekst).length))return 1; // samo na końcu może być początkiem „deserowa”
  if(P===1&&!B&&/bez (?!gluten|laktoz)[a-z]+ (i|ani|oraz) [a-z]{3}/.test(nz(tekst)))return 1; // „kawa bez cukru i mleka”
  if(P===1&&!B&&wynik[0].roz&&wynik[0].roz!==1)return 1; // „mała pizza”: na liście jest zwykła, więc stuknięcie wpisałoby za dużo
  return tak(P>2&&P>B||P>1&&P>B&&T.some(t=>t.t==='|')||P>1&&!B&&(i||T.some(t=>t.t==='f'))||P===2&&!B&&zDod(T,wynik))} // z przecinkiem wystarczą dwa znane produkty na jeden nieznany
/* „Nic nie jadłem”, „na śniadanie nic”, „kolacji nie było”: nie ma czego szukać ani zapisywać. Samo „nic” to jeszcze początek nazwy. */
const NIC_ZJ=(()=>{const c='(?:dzis\\w*|wczoraj|przedwczoraj|jeszcze|rano|wieczorem|na razie|w poludnie)',p='(?:(?:na )?(?:sniadani\\w+|obiad\\w*|kolacj\\w+|przekask\\w+))';
  return WZ(`^(?:(?:${c}|${p}) )*(?:(?:nic|niczego)(?: ${c})*(?: nie)?(?: (?:z?jadl\\w*|jem|bylo))(?: (?:${c}|${p}))*|nie (?:z?jadl\\w*|jem|bylo)(?: (?:nic|niczego|${c}|${p}))*)$|^(?:${c} )*na \\w+ (?:nic|niczego)$|^${p} nie bylo$|^(?:${c} )*(?:pominal\\w*|pominel\\w*|opuscil\\w*) ${p}$`)})();
export const nicZj=t=>NIC_ZJ.test(nz(t).replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim());
