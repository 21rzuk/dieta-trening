/* Notatka z całego dnia, tak jak ludzie ją prowadzą: numery punktów, godziny, „II śn”, kalorie w nagłówku, „mniam”, porcje reszty rodziny. Bez DOM.
   notka(tekst) porządkuje tekst, zanim zdanie rozpozna produkty. gadka(tekst): same zwykłe słowa, w których nie ma jedzenia, więc nie ma czego szukać w bazie.
   Zasada: lepiej coś pominąć, niż dopisać kalorie, których nikt nie zjadł. */
import {zDatami} from './data.js?v=1.66.0';
import {bezNumerow,nz} from './util.js?v=1.66.0';
import {WZ} from './wzor.js?v=1.66.0';
const POS='(?:(?:drugi[ea]|ii|i|pierwsz[ea]|1|2)[.]? +)?(?:śniada|sniada|śniadanko|sniadanko|obiad|obiado|lunch|kolac|przekąs|przekas|podwiecz|deser)',
  GR='(?! *(?:g|gr|gram[a-zà-ỹ]*|dag|dkg|deko|kg|ml|l|litr[a-zà-ỹ]*|szt[a-zà-ỹ]*|kcal|cal|kalori[a-zà-ỹ]*|km|min|zł|%|x|razy)(?![a-zà-ỹ]))',
  B='(^|[\\s,;.(])',r=(s,f='giu')=>WZ(s,f);
const NAG='((?:śniadani[ea]|obiad|obiadokolacj[ae]|lunch|kolacj[ae]|przekąsk[aię]|podwieczorek|deser)[^\\S\\n]*[:–-]?[^\\S\\n]*)',KC='(?:ok(?:oło|[.])? *|~ *|razem *|= *)?\\d{2,4} *k?cal[a-zà-ỹ]*[.]?';
const LK='\\d(?:[\\d ]{0,4}\\d)?(?![\\d,])',KCAL=' *(?:k?cal(?![a-zà-ỹ])|(?:kilo)?kalori[a-zà-ỹ]*)',OK='(?:ok(?:oło|[.])? *|~ *|= *)?',
  SUMA='razem|suma|sumując|podsumowując|łącznie|w sumie|ogółem|ogólnie|cały dzień|bilans|total',RUCH='(?:rower|spacer|siłown|trening|basen|bieżn|biega|orbitrek)[a-zà-ỹ]*',LIMIT='limit[a-zà-ỹ]*|cel|deficyt[a-zà-ỹ]*|zapotrzebowani[ea]|spal(?:i[a-zà-ỹ]+|one|ono|onych|ani[ea])(?![a-zà-ỹ])|zosta(?:ło|je|ły)',
  MAK='(?:(?:bia[łl]k(?!ow)[a-zà-ỹ]*|t[łl]uszcz[a-zà-ỹ]*|w[ęe]gl[a-zà-ỹ]*|b[łl]onnik[a-zà-ỹ]*|[btw](?= *[:=]))(?: (?!jaj|kurz|serwat|roślin|soj)[a-zà-ỹ]+)? *[:=–-]? *\\d+(?:[.,]\\d+)?(?: *g(?:r|ram[a-zà-ỹ]*)?(?![a-zà-ỹ]))?|\\d+(?:[.,]\\d+)? *(?:g(?:r|ram[a-zà-ỹ]*)?(?![a-zà-ỹ]))? *(?:bia[łl]k[ao]|t[łl]uszcz[uye][a-zà-ỹ]*|w[ęe]gl[a-zà-ỹ]*|b[łl]onnika)(?![a-zà-ỹ]| +(?:jaj|kurz|serwat|roślin|soj)))',
  WYP='(?: (?:wyszł[ao]|wychodzi|był[ao]|jest|mam|to|mi|się|z|za|na|cały|dzień|dnia|dziś|dzisiaj|dzienn[a-zà-ỹ]+|kalorii|kalorie|kalorycznie|kcal|zjedzon[a-zà-ỹ]+|spożyt[a-zà-ỹ]+|zjadł[ea]m|około|jeszcze|do|tylko|aż|'+RUCH+')){0,4}',
  dzien=(s,i,c)=>+(/\d[\d ]*/.exec(c)||[''])[0].replace(/ /g,'')>=1000&&(s.slice(0,i).match(r(POS))||[]).length>1&&!r('(?:^|[^a-zà-ỹ])'+POS+'[a-zà-ỹ]*[\\s:.–-]*$','iu').test(s.slice(0,i)), // dwa posiłki przed liczbą i co najmniej tysiąc: to cały dzień; „obiad:⏎1200 kcal” to sam obiad
  wNaglowkach=s=>(s.match(r('(?:^|\\n)[^\\S\\n]*'+NAG+KC+'[^\\S\\n]*\\n(?=\\s*[a-zà-ỹ])(?!\\s*(?:na |do )?'+POS+')'))||[]).filter(x=>!/deser|przek|lunch/i.test(x)).length>1, // „obiad 700 kcal⏎kawa” to dwie rzeczy; dopiero dwa takie wiersze to nagłówki posiłków
  ZLOZ=[['jogurt','jogurt|skyr'],['makaron','makaron|spaghetti|penne'],['kasza','kasz'],['ryż','ryż'],['omlet|jajecznica','jaj|biał'],['owsianka','płatk|otręb|owsian'],['kanapki','chle|buł|bagiet|pieczyw|grahamk|kajzer|tost|kromk','2 kromki chleba'],['kanapk','chle|buł|bagiet|pieczyw|grahamk|kajzer|tost|kromk','chleb'],['wrapy','tortill|plac','2 tortille'],['wrap|tortilla','tortill|plac','tortilla'],['(?:ham|cheese)?burger','buł|bun','bułka'],['tost(?!y)','chle|tost|buł','chleb tostowy']],
  // co się wkłada w pieczywo. „Burger: 1 sztuka”, „kanapka: duża” i „kanapki: trzy z szynką” mówią, ile i jakie, więc danie zostaje daniem
  WKLAD=r('^(?!(?:\\d+|jed(?:en|na|no)|dw[ai]e?|trzy|cztery|pół) (?:ze?|szt[a-zà-ỹ]*|mał[a-zà-ỹ]+|duż[a-zà-ỹ]+)(?![a-zà-ỹ]))(?:[^,]* )?(?![a-zà-ỹ]+ow(?:y|a|e|ym|ą)(?![a-zà-ỹ]))(?:szynk|ser(?:em|y|a|ki?|ek)?(?![a-zà-ỹ])|wędlin|polędwic|kiełbas|salami|bocz[ek]|bekon|kurcza|indyk|wołowin|mięs|kotlet|jaj|tuńczyk|łoso|makrel|ryb|pasztet|past[aąy]|hummus|awokado|twar[oó][gż]|mozzar|fet[aąy]|hallo|tofu|falafel|masł|dżem|mi[oó]d|nutell|sałat|rukol|pomidor|ogór|papryk|cebul|pieczark|warzyw|sos|majonez|ketchup|musztard|rzodkiew|szpinak|kiełk)','iu'),
  zjadl=(s,i)=>/[A-Za-zÀ-ÖØ-ỹ]{3}/u.test(s.slice(0,i)); // przed sumą stoi coś do zjedzenia, bo samo „razem 700 kcal” to szybki wpis
// kto je, gdy nie ja; „mąż zrobił naleśniki” to dalej moje naleśniki
const KTO='(?:mąż|mężowi|małżonek|żona|żonie|narzeczon[a-zà-ỹ]+|chłopak|dziewczyna|syn|synek|synowi|córka|córeczka|córce|dziecko|dziecku|dzieci|dzieciaki|dzieciom|teściowa|teściow[iy]|teść|brat|siostra|współlokator[a-zà-ỹ]*|(?:cała )?rodzin(?:a|ka|ie|ce)|reszta (?:rodziny|domu|towarzystwa)|domownicy|domownikom|goście|gościom|wnuk[a-zà-ỹ]*|wnuczka)',
  DLA='dla (?:męża|żony|syna|synka|córki|córeczki|dziecka|dzieci|dzieciaków|brata|siostry|teściów|(?:rodziny|rodzinki|gości|domowników)(?=.*(?:dla mnie|[ ,]ja ))|psa|kota)',
  // „mąż zupa”, „żona mizeria”: „z”, „mi” i „i” to całe słowa, a nie początki nazw jedzenia; „siostra zamówiła sushi” to dalej moje sushi
  NIE_JE='(?![^,;.\\n]* (?:ze mną|z nami)(?![a-zà-ỹ]))(?![^.\\n]*[ ,](?:ja|mnie|mi) (?:drug|reszt|też|pół|poło|tyle|pozosta|to samo|dojad|dokoń|po nim|po niej))(?! *(?!(?:zjad|dojad|wypi)(?:ł|ła|ło|ły|li)(?![a-zà-ỹ])|zjedli)(?:(?:mi|mnie|też|z|ze|i|nie|się|był|była|było|ma)(?![a-zà-ỹ])|z[a-zà-ỹ]*(?:ł|ła|ło|li|ły)(?![a-zà-ỹ])|(?:zrobi|ugotowa|upiek|usmaży|kupi|przyni|przygotowa|poda|namówi|zjad|dojad|dojeść|odda|zabra|wzi|podziel|mówi|robi|gotuj|dał|przywi)[a-zà-ỹ]*))';
/* „śniadanie: płatki, maślanka, migdały ok. 390 kcal⏎obiad: ryż, sos 300 kcal”: gdy co najmniej dwa wiersze posiłków kończą się kaloriami, a w środku ich nie ma, to suma posiłku, a nie ostatniej rzeczy */
const WIERSZ_KCAL=r('^([^\\S\\n]*(?:[-•*] *)?(?:na )?'+POS+'[a-zà-ỹ]*[^\\n]*?[,+][^\\n]*?)[ ,;(–=-]*'+KC+'[ .)]*$','gimu');
const sumyPosilkow=t=>{const W=t.split('\n').filter(x=>r('\\d *k?cal(?![a-zà-ỹ])','iu').test(x)),ok=x=>x.search(WIERSZ_KCAL)===0&&(x.match(r('k?cal(?![a-zà-ỹ])'))||[]).length===1;
  return W.filter(ok).length>1&&W.filter(x=>r('^\\s*(?:[-•*] *)?(?:na )?'+POS,'iu').test(x)).every(x=>ok(x)||r('^[^,+]*$','u').test(x)&&(x.match(r('k?cal(?![a-zà-ỹ])'))||[]).length===1)?t.replace(WIERSZ_KCAL,'$1'):t};
/* Skróty z jadłospisu: „2 łyż. oliwy”, „1 szkl. mleka”, „3 szt. jajek”, „chleb raz. 2 kr.”. Kropka po skrócie kończyła rzecz, więc „2 łyż. oliwy” było jedną porcją oliwy, a „1 por. zupy” dokładało pora.
   [skrót, jedna, dwie, pięć, czy bez kropki też]. Kropka zostaje tylko tam, gdzie kończy rzecz: „ryż 100 g. Kurczak 150 g”. */
const SKR=[['łyżecz|łyżeczk|łż','łyżeczka','łyżeczki','łyżeczek',1],['łyż|łyżk','łyżka','łyżki','łyżek',1],['ł','łyżka','łyżki','łyżek'],['szkl|szklan','szklanka','szklanki','szklanek',1],['plast|plastr','plaster','plastry','plastrów',1],['pl','plaster','plastry','plastrów'],['krom|kromk|kr','kromka','kromki','kromek',1],['opak','opakowanie','opakowania','opakowań',1],['op','opakowanie','opakowania','opakowań'],
  ['por|porc','porcja','porcje','porcji'],['gar|garś','garść','garście','garści'],['ząb|ząbk','ząbek','ząbki','ząbków'],['kub|kubecz','kubek','kubki','kubków'],['but','butelka','butelki','butelek'],['pusz','puszka','puszki','puszek'],['szczyp|szcz','szczypta','szczypty','szczypt'],['kost','kostka','kostki','kostek'],['list|listk(?:i|ów)','liść','liście','liści',1],['szt','sztuka','sztuki','sztuk'],['gr?|dag|dkg|deko|kg|ml|l']],
  PRZYM={got:'gotowane',ugot:'ugotowane',nat:'naturalny',miel:'mielone',raz:'razowy',żyt:'żytni',pszen:'pszenny',psz:'pszenny',pełnoz:'pełnoziarnisty',piecz:'pieczony',smaż:'smażony',wędz:'wędzony',kisz:'kiszony',kons:'konserwowy',konserw:'konserwowy',chud:'chudy',półtł:'półtłusty',owoc:'owocowy'},
  LICZ='(\\d+(?:[.,]\\d+)?(?: ?[–-] ?\\d+(?:[.,]\\d+)?)?(?: ?[½¼¾]|/\\d+)?|[½¼¾]|pół|półtor[aej]|jed(?:en|ną|na|no)|dwa|dwie|trzy|cztery|pięć|sześć)',
  forma=([,a,b,c],n)=>/^(1|jed.*)$/i.test(n)?a:/^(\d*[2-4]|dwa|dwie|trzy|cztery)$/i.test(n)&&!/^1\d$/.test(n)||/\D/.test(n)&&!/^(pięć|sześć)$/i.test(n)?b:c,
  SKN=r('(^|[^a-zà-ỹ\\d])'+LICZ+' ?('+SKR.map(x=>x[0]).join('|')+')([.]?)(?=[ ,;)\\n]|$)'),SKO=r('([a-zà-ỹ]{2,} )(szt|'+SKR.slice(0,9).map(x=>x[0]).join('|')+')[.] ?'+LICZ+'(?= *(?:[,;\\n]|$))'),SKP=r('([a-zà-ỹ]{3,} )('+Object.keys(PRZYM).join('|')+')[.](?=[ ,;)\\n]|$)'),ZBOZE=/^(?:chleb|bułk|pieczyw|kromk|tost|makaron|spag|mąk|kasz|bagiet|płatk)/i,PIECZ=/^ +(?!(?:z|ze|i|bez)(?![a-zà-ỹ])|chleb|bułk|razow|żyt|pszen|psz|graham|pieczyw|tost|bagiet|pełno|ciemn|jasn|orkisz|wielo|ciabat|chałk)[a-zà-ỹ]/iu;
const NIEC=r('(?:'+POS+'|zjad|jad[łl]|wypi|dziś|dzisiaj|wczoraj|rano|wieczor|potem|jeszcze|też|był|mia[łl]|około|jak[iąa])[a-zà-ỹ]*');
// „1 1/2 szklanki”, „1½ szklanki” i „2 i 1/2 kromki” to jedna liczba; „jajka 2 i 1/2 bułki” to dwie rzeczy, a „o 8 1/2 bułki” godzina
const PO_PRZEC={'½':'5','1/2':'5','¼':'25','1/4':'25','¾':'75','3/4':'75'},POLT=r('(^|[^\\d.,:/%–-])( *)(\\d)( i | ?)(½|¼|¾|1/2|1/4|3/4)(?![\\d/])'),
  polt=t=>t.replace(POLT,(c,z,sp,n,i,u,poz,w)=>{const a=w.slice(0,poz+z.length);return/(?:^|[^a-zà-ỹ])(?:o|do|od|po|godz[a-zà-ỹ]*[.]?)$/iu.test(a)||i===' i '&&/[A-Za-zÀ-ÖØ-ỹ]$/u.test(a)&&!/(?:zjad|wypi)[a-zà-ỹ]*$/iu.test(a)?c:z+sp+n+','+PO_PRZEC[u]});
export const skroty=t=>{if(!/\d|[½¼¾]|[.]/.test(t))return t;const ktory=s=>SKR.find(x=>r('^(?:'+x[0]+')$','iu').test(s));
  return polt(t).replace(SKO,(c,a,s,n)=>a+n+' '+(ktory(s)||SKR[0])[1]).replace(SKN,(c,z,n,s,k,i,w)=>{const x=ktory(s),za=w.slice(i+c.length),ma=/[A-Za-zÀ-ÖØ-ỹ]{3}/u.test(w.slice(0,i+z.length).split(/[,;\n:(+]|[.] | (?:i|oraz|plus|z|ze) /).pop().replace(NIEC,' '));if(!x||!k&&!x[4])return c;if(/^por/i.test(s)&&!/^ [A-Za-zÀ-ÖØ-ỹ]/u.test(za)&&!ma||/^kr$/i.test(s)&&PIECZ.test(za))return c; // „marchewka, 1 por.”: por, a „2 kr. masła” to nie kromki
    return z+n+' '+(x[1]?forma(x,n):s)+(k&&ma&&/^ +[A-Za-zÀ-ÖØ-ỹ]/u.test(za)?'.':'')}).replace(SKP,(c,a,s)=>/^(?:raz|żyt|psz|pszen|pełnoz)$/i.test(s)&&!ZBOZE.test(a)?c:a+PRZYM[s.toLowerCase()]).replace(/(\d ?%) ?(?:tł|tłuszczu)[.]?(?=[ ,;)\n]|$)/gi,'$1')};
/* „8:00 owsianka⏎13:00 schabowy⏎19:00 kanapka”: co najmniej dwie godziny mówią, który to posiłek, dawniej wszystko szło do jednego. Śniadanie to pierwsza rzecz od 5:30, która nie jest samą kawą, a obiad i kolacja te najbliżej zwykłej pory, które nie są samym jabłkiem ani kawą,
   reszta to przekąski, a rzeczy w odstępie do 45 minut to jeden posiłek. Gdzie przy godzinie stoi już nazwa („13:00 obiad”), zostaje ona. */
const GDZ=r('(^|[\\n,;\ue600-\uefff]|\\s)( *(?:[-•*] *)?)(?:(?:o|godz(?:ina|inie|[.])?) +(\\d\\d?)(?![\\d.,:])(?= +[a-zà-ỹ])|(?:o +|godz(?:ina|inie|[.])? *)?(\\d\\d?)([:.])([0-5]\\d)(?!\\d))'+GR+'(?: *[–-] *\\d\\d?[:.][0-5]\\d)? *(?:[–:-] *)?(?=[a-zà-ỹ]|\\d+ [a-zà-ỹ]|\\n)'),
  NAPOJ=/^[^a-zà-ỹ]*(?:[a-zà-ỹ]+ )?(?:kaw|herbat|wod|sok)[a-zà-ỹ]*(?: (?:z mlekiem|bez cukru|czarna|zielona))?[^a-zà-ỹ]*$/iu,
  LEKKIE=/^[^a-zà-ỹ]*(?:[a-zà-ỹ]+ )?(?:kaw|herbat|wod|sok|jabł|banan|grusz|mandaryn|owoc|jogurt|skyr|kefir|baton|orzech)[a-zà-ỹ]*(?: (?:z mlekiem|bez cukru|czarna|zielona|naturaln[a-zà-ỹ]+|włoskie|proteinow[a-zà-ỹ]+))?[^a-zà-ỹ]*$/iu,
  DNIA=[['śniadanie',0,0,0,690],['obiad',780,990,690,1080],['kolacja',1140,1200,1020,1440]]; // zwykła pora, a dalej skąd dokąd może być
// im mniej, tym lepiej pasuje
const dal=(x,a,b)=>a?(LEKKIE.test(x.t)?900:0)+Math.max(a-x.h,x.h-b,0):x.h+(x.h<330?1800:NAPOJ.test(x.t)?900:0);
// „8.30 kawa 12.30 zupa”: godzina z kropką w środku wiersza, gdy wiersz zaczyna się wcześniejszą
const drugaG=(t,m)=>{const x=/(?:^|\n) *(\d\d?)[.]([0-5][05]) +[A-Za-zÀ-ÖØ-ỹ][^\n]*$/u.exec(t.slice(0,m.index));return!!x&&/[05]$/.test(m[6])&&x[1]*60+ +x[2]<m[4]*60+ +m[6]&&!/^(?:zł|kg|dag|g|ml|l|km|min)(?![a-zà-ỹ])/iu.test(t.slice(m.index+m[0].length))};
const poGodzinach=t=>t.split(/(?=[\ue600-\uefff])/).map(t=>{const L=[...t.matchAll(GDZ)].filter(m=>(m[3]||m[4])<24&&(m[5]!=='.'||m[4]>4&&(!/^\s$/.test((m[1]||'\n').replace('\n',','))||drugaG(t,m)))).map(m=>({a:m.index+m[1].length,b:m.index+m[0].length,h:(m[3]||m[4])*60+ +(m[6]||0),n:r('^ *(?:na )?(?:'+POS+'|(?:ii|drugie) *[:–-])','iu').test(t.slice(m.index+m[0].length))}));
  L.forEach((x,i)=>{x.t=t.slice(x.b,L[i+1]?.a)});if(L.length<2||L.some((x,i)=>i&&x.h<L[i-1].h)||L.every(x=>x.n)||r('(^|[^a-zà-ỹ])'+POS,'iu').test(t.slice(0,L[0].a)))return t;
  const ma=t.toLowerCase();for(const[n,a,b,od,ok]of DNIA){if(ma.includes(n.slice(0,5)))continue;const K=L.filter(x=>!x.n&&!x.p&&x.h>=od&&x.h<ok).sort((x,y)=>dal(x,a,b)-dal(y,a,b));if(K[0])for(const x of L)if(!x.n&&!x.p&&Math.abs(x.h-K[0].h)<=45)x.p=n}
  let o='',q=0;for(const x of L){o+=t.slice(q,x.a)+'\n'+(x.n?'':(x.p||'przekąska')+': ');q=x.b}return o+t.slice(q)}).join('');
// „Ś: jajecznica⏎O: rosół⏎K: kanapki” i „Posiłek 1: …⏎Posiłek 2: …⏎Posiłek 3: …”: nagłówki, których ktoś nie wypisał słowem
const LIT={ś:'śniadanie',s:'śniadanie',o:'obiad',k:'kolacja',p:'przekąska'},PNR=r('(^|[\\n,;.]) *(?:posiłek *(?:nr *)?([1-6])|([1-6])[.)]? *posiłek)(?!\\d) *[:.)–-]?'),PNA={3:[0,2,3],4:[0,1,2,3],5:[0,1,2,1,3],6:[0,1,2,1,3,1]},PN=['śniadanie','przekąska','obiad','kolacja'];
const poLiterach=t=>{const L=[...t.matchAll(/(?:^|\n) *(?:[-•*] *)?(ś|s|o|k|p)(?= *[:–-])/giu)].map(m=>m[1].toLowerCase());if(L.length>1&&L.length===new Set(L).size&&L.includes('o')&&/[śsk]/.test(L.join('')))t=t.replace(/(^|\n) *(?:[-•*] *)?(ś|s|o|k|p) *[:–-]/giu,(c,a,l)=>a+LIT[l.toLowerCase()]+':');
  const n=[...t.matchAll(PNR)].map(m=>+(m[2]||m[3]));if(n.length<2||n.some((x,i)=>x!==i+1)||r('(^|[^a-zà-ỹ])'+POS,'iu').test(t))return t;return t.replace(PNR,(c,a,x,y)=>(a&&a!=='\n'?a:'')+'\n'+(PNA[n.length]?PN[PNA[n.length][(x||y)-1]]+': ':''))};
const KROKI=[
  [/^[^]*$/,c=>bezNumerow(c,/\d/)], // numer przed słowem zdejmują dalsze kroki, bo „2. śniadanie” to drugie śniadanie
  [/^[^]*$/,c=>poGodzinach(sumyPosilkow(poLiterach(c)))],
  [r('([a-zà-ỹ]) ?(?:[.]{2,}|…+|_{2,}|(?:[.] ){2,}) ?(?=\\d)'),'$1 '], // „owsianka......60 g”
  [r('([a-zà-ỹ] ?)\\/ ?([a-zà-ỹ][^\\/\\n()]*,[^\\/\\n()]*[a-zà-ỹ]) ?\\/(?=[\\s,.;]|$)'),'$1 ($2)'], // „warzywa /brokuł, cukinia/”
  [r('([A-Za-zÀ-ÖØ-ỹ)])(\\d{1,2}[:.]\\d{2} *[–-] )','gu'),'$1 $2'],
  // godziny: „15.00 - obiad”, „o 8:30 owsianka”, „godz. 13”
  [r(B+'(?:godz(?:ina|inie|[.])? *|o godz(?:inie|[.])? *|o +)(?:[01]?\\d|2[0-4])(?:[:.][0-5]\\d)?(?![\\d,])(?![.:]\\d)'+GR+'(?= *[–:-]| +[a-zà-ỹ]|[,;]|$) *[–:-]? *'),(c,a)=>/o +\d+ +(jajk|kcal|gram)/i.test(c)?c:a+'\n'],
  // „około 10 pierogów”, „po 2 kromki” to ilość; godzina dopiero z minutami, z kreską albo przed nazwą posiłku. „Koło 15 kawa” rozpoznaje core/zdanie.js
  [r(B+'(?:ok[.]?|około|koło|po|przed) +(?:[01]?\\d|2[0-4])(?:[:.][0-5]\\d'+GR+'(?= *[–:-]| +[a-zà-ỹ]|[,;]|$)|(?= *[–:-] *[a-zà-ỹ]| +'+POS+')) *[–:-]? *'),'$1\n'],
  [r(B+'(?:[01]?\\d|2[0-3]):[0-5]\\d(?!\\d)'+GR+'(?: *[–-] *(?:[01]?\\d|2[0-3])[:.][0-5]\\d)? *[–:-]? *'),'$1\n'],
  [r(B+'(?:[01]?\\d|2[0-3])[.][0-5]\\d(?!\\d)'+GR+'(?: *[–:-] *|(?= +'+POS+'))'),'$1\n'],
  [r('(^|\\n) *(?:[5-9]|1\\d|2[0-3])[.][0-5]\\d(?!\\d)'+GR+' +(?=[a-zà-ỹ])'),'$1'],
  // drugie śniadanie: „2. śniadanie”, „IIśniadanie”, „Śniadanie 2:”, „Drugie:”, a w notatce także samo „II:”
  [r('(^|[\\s,;.(*-])(?:ii|2) *[.)]? *(?=śniadani)'),(c,a,i,s)=>!/[.)]/.test(c.slice(a.length))||/śniada/i.test(s.slice(0,i))?a+'drugie ':a+'\n'],
  [r('(śniadani[ea]) *2(?= *[:–-])'),'drugie $1'],[r('(^|\\n) *i *(?=:)'),'$1śniadanie'],[r('(^|\\n) *(?:ii|drugie) *(?=[:–-])'),(c,a,i,s)=>/śniada/i.test(s.slice(0,i))?a+'drugie śniadanie':c],
  [r('((?:zup|rosó|rosoł|barszcz|żur|krupnik|kapuśniak|pomidorow)[a-zà-ỹ]*(?: [a-zà-ỹ]+)?) i drugie(?= *(?:$|[,;.\\n]))'),'$1, drugie danie'], // „zupa i drugie”: jakieś drugie danie, a nie druga zupa
  [r('(twaro(?:g|gu|żek|żku|żkiem|giem|żkowy)) light(?![a-zà-ỹ])'),'$1 chudy'], // w bazie „light” mają jogurty, a twarożek jest chudy
  [r('(^|\\n) *(?:(rano|ranek|poranek)|((?:w )?południe)|(popołudnie|po południu)|(?:wieczór|wieczorem)) *:'),(c,a,ra,pd,pp)=>a+(ra?'śniadanie:':pd?'obiad:':pp?'przekąska:':'kolacja:')], // „Rano: owsianka⏎Wieczór: kanapka”
  [r('odbiad'),'obiad'],[r(B+'(?:napoje|napój|płyny|picie|do picia) *[:–-] *'),'$1'],
  // numery punktów: „jabłko 3. obiad”, „1) owsianka”
  [r(B+'[1-9][0-9]?[.)] *(?='+POS+')'),'$1\n'],
  [r('(^|\\n) *[1-9][0-9]?[.)] +(?=[a-zà-ỹ])'),'$1'],[r(B+'[1-9] +(?=(?:śniada|obiad|lunch|kolac|przeką|podwiecz|deser)[a-zà-ỹ]* *[:–-])'),'$1\n'],
  [r('(\\d *(?:g|gram[a-zà-ỹ]*) [^,;.()\\n]*)\\( *(?:ok[.]? *)?\\d+ *szt[a-zà-ỹ]*[.]? *\\)'),'$1'], // „300 g naleśników (4 sztuki) z jabłkiem”
  [r('(^|\\n) *(?:[•◦▪▫●○■□‣⁃∙·✓✗☐*–—-]|-+>)? *(?:\\[[ x]?\\])? *(?=[a-zà-ỹ\\d])'),'$1'], // znaczki z list i odhaczania w Notatkach
  // skróty posiłków
  [r('(^|[\\s,;.(-])(?:ii|2|drugie|2[.]) *(?:śn|sn|śniad|sniad)(?:[.]|(?=[\\s:–-]))'),'$1drugie śniadanie '],
  [r('(^|\\n) *(?:i |1 |1[.] )?(?:śn|sn|śniad|sniad)(?:[.:–-]+|(?= *[:–-]))'),'$1śniadanie: '],
  [r('(^|\\n) *(?:ob)(?:[.:]+|(?= *[:–-]))'),'$1obiad: '],[r('(^|\\n) *(?:kol)(?:[.:]+|(?= *[:–-]))'),'$1kolacja: '],[r('(^|\\n) *(?:podw|podwiecz)(?:[.:]+|(?= *[:–-]))'),'$1podwieczorek: '],
  [r(B+'(?:i|1|1[.]|pierwsze) +(śniadani)'),'$1$2'],
  [r(B+'(drugie |ii |2 )?(?:śniadank|sniadank)(o|a|u)(?![a-zà-ỹ])'),(c,a,d,k)=>a+(d||'')+'śniadani'+({o:'e',a:'a',u:'u'})[k.toLowerCase()]],
  // kalorie policzone przy nagłówku i na końcu dnia: zostają tylko te przy rzeczach
  [r(NAG+'\\( *'+KC+'[^)\\n]*\\)[^\\S\\n]*[:–-]?(?=\\s*\\S)'),'$1 '],
  [r(NAG+KC+'[^\\S\\n]*(?::|[–-] |\\n)(?=\\s*[a-zà-ỹ])(?!\\s*(?:na |do )?'+POS+')'),(c,a,...x)=>/\n$/.test(c)&&!wNaglowkach(x.at(-1))?c:a.replace(/[ :–-]*$/,'')+': '], // „śniadanie 350 kcal: owsianka”
  // suma dnia, limit, spalone i makro na końcu to liczby o jedzeniu, a nie jedzenie
  [r('(^|\\n) *(?:(?:dzień \\d+|dieta|jadłospis)[ ,:(–-]*(?:na )?'+OK+LK+KCAL+'\\)?[ :,.–-]*|(?:dziś|dzisiaj) *[:–-]? *'+OK+LK+KCAL+' *:)(?=\\n*[^\\n]*[a-zà-ỹ]{3})'),'$1'],
  [r('(^|[\\n.;,(]) *(?:'+SUMA+')'+WYP+' *[:=–-]? *'+OK+LK+'(?:'+KCAL+'|(?= *(?:$|[\\n.;,)])))(?:[ ,;/]*(?:i |oraz )?'+MAK+')*[.!)]*'),(c,a,i,s)=>zjadl(s,i)&&(/k?cal/i.test(c)||+c.replace(/\D/g,'')>=500)?a.replace('(',''):c],
  [r('( )(?:'+SUMA+')'+WYP+' *[:=–-]? *'+OK+LK+KCAL+'(?= *(?:[.!)]*$|\\n))'),(c,a,i,s)=>dzien(s,i,c)?a:c], // bez przecinka: „na obiad schabowy razem 1450 kcal”, ale nie „obiad pizza i cola razem 900 kcal”
  [r('( )(?:(?:na|w|po) (?:rower|spacer|siłown|trening|basen|bieżn|bieg)[a-zà-ỹ]* )?(?:'+LIMIT.replace('|cel|','|')+')'+WYP+' *[:=–-]? *'+OK+LK+KCAL),(c,a,i,s)=>zjadl(s,i)?a:c],
  [r('([\\n.;,(]) *'+OK+LK+KCAL+' (?:'+SUMA+')(?![a-zà-ỹ])[.!)]*'),(c,a,i,s)=>zjadl(s,i)?a.replace('(',''):c],
  [r('(^|[\\n.;,(]) *(?:(?:(?:na|w|po) (?:rower|spacer|siłown|trening|basen|bieżn|bieg)[a-zà-ỹ]*|trening[a-zà-ỹ]*|rower[a-zà-ỹ]*|spacer[a-zà-ỹ]*|mój|dzienn[ay]|dziś|dzisiaj) )*(?:'+LIMIT+')'+WYP+' *[:=–-]? *'+OK+LK+KCAL+'[.!)]*'),(c,a,i,s)=>zjadl(s,i)?a.replace('(',''):c],
  [r('(^|[\\n.;,(] *|(?:^| )(?:i|a|oraz) )(?:(?:dziś|dzisiaj|rano|wieczorem) )?(?:(?:(?:na|w|po) )?'+RUCH+'(?: \\d+(?:[.,]\\d+)? *(?:km|m|min[a-zà-ỹ]*|h|godz[a-zà-ỹ]*)(?![a-zà-ỹ]))* *[:=–-]? *)?(?:spali(?:[łl][ea]m|liśmy|łyśmy)'+WYP+' *)?'+OK+LK+KCAL+'(?: spalon[a-zà-ỹ]*)?(?: (?:na|w|po) '+RUCH+')?[.!)]*'),(c,a,...x)=>r('spali|'+RUCH,'iu').test(c)&&/[A-Za-zÀ-ÖØ-ỹ]{3}/u.test(x.at(-1).replace(c,''))&&(/spal/i.test(c)||!/(^|[^a-zà-ỹ])po /iu.test(c)&&!/^ +(?!(?:i|a|oraz|potem|plus)(?![A-Za-zÀ-ÖØ-ỹ]))[A-Za-zÀ-ÖØ-ỹ]/u.test(x.at(-1).slice(x.at(-2)+c.length)))?a.replace('(',''):c], // „spaliłam na rowerze 400 kcal”, „rower 400 kcal”: kalorie, których się nie zjadło; „po treningu 500 kcal” i „na siłowni 250 kcal baton” to jedzenie
  [r('([\\n.;,(=]) *(?:= *)?'+LK+' */ *'+LK+KCAL+'[.!)]*'),(c,a,i,s)=>zjadl(s,i)?a.replace(/[(=]/,''):c], // „1450/1500 kcal”
  [r('([\\n.;]|, *(?=wysz|zjedz|dzi[sś])) *(?:(?:zjedzone|zjedzonych|dzisiaj|dziś|wyszło|wychodzi|kalorie|kcal)'+WYP+' *[:=–-]? *)?'+OK+LK+KCAL+'[.!]*(?= *(?:$|\\n))'),(c,a,i,s)=>dzien(s,i,c)?a:c], // „…, na obiad schabowy. 1450 kcal”: cały dzień, a nie schabowy
  [r('(^|[\\n.;,(]| ) *'+MAK+'(?:(?: *\\([^()\\n]{0,40}\\))?[ ,;/|.\\n]*(?:i |oraz )?'+MAK+')+[.)]*'),(c,a,i,s)=>zjadl(s,i)?a.replace('(',''):c], // „B: 80, T: 40, W: 150”, „80 g białka, 40 g tłuszczu”
  // opis, a nie druga rzecz
  [r('[,(]? *do (?:wczoraj|niedawna) (?:był[a-zà-ỹ]*|pił[a-zà-ỹ]*|jadł[a-zà-ỹ]*|z|bez)(?![a-zà-ỹ])[^,.;)\\n]*\\)?'),''], // „kawa czarna, do wczoraj piłam z mlekiem”
  [r(',? *(?:tak )?(?:prosto|wprost) z (?:paczki|opakowania|puszki|słoika|pudełka|torebki|lodówki|pieca|piekarnika|patelni)(?![a-zà-ỹ])'),''],
  [r(B+'(?:ciemn)([a-zà-ỹ]+) (chleb|pieczyw|buł)'),(c,a,k,ch)=>a+'razow'+({ego:'ego',ym:'ym',ymi:'ymi',ych:'ych',y:'y',e:'e',a:'a',ą:'ą',ej:'ej'}[k.toLowerCase()]||'y')+' '+ch],
  [r('(sok(?:u|i|iem)?) owocow(?:y|ego|ym)(?![a-zà-ỹ])'),'$1'],
  [r('((?:chleb|kromk|kromecz|grzank|pieczyw)[a-zà-ỹ]* (?!z )[a-zà-ỹ]+(?: [a-zà-ỹ]+)?) z (?:ziarnami|ziarnem|ziarenkami)'),'$1'],[r('(chleb[a-zà-ỹ]*(?: (?!z )[a-zà-ỹ]+)?) z płatkami owsianymi'),'$1'],
  // „kanapka: szynka, ser” to też chleb, a „omlet: szpinak, feta” to też jajka
  [r('((?:^|[\\n.;,:] *)(?:(?:na |do )?(?:śniadanie|obiad|kolacj[aę]|lunch|przekąsk[aę]|deser|podwieczorek) +)?)(jogurt[a-zà-ỹ]*|makaron|kasza|ryż|omlet|jajecznica|owsianka|kanapk[ai]|wrapy?|tortilla|(?:ham|cheese)?burger|tosty?)(?: *:|,? *(?:skład|składniki|przepis) *:) *([^\\n.;:]*[a-zà-ỹ])(?![a-zà-ỹ]|[^\\n.;]*:)'),(c,a,d,l)=>{const z=ZLOZ.find(z=>r('^(?:'+z[0]+')').test(d));return/^ze? /.test(l)?a+d+' '+l:!z||r('(?:^|[^a-zà-ỹ])(?:'+z[1]+')').test(l)||z[2]&&!WKLAD.test(l)?c:a+(z[2]||d)+', '+l}],
  [r('((?:pierog|krokiet|naleśnik|uszk)[a-zà-ỹ]*(?: [a-zà-ỹ]+)?) (?:nadziewan|faszerowan)[a-zà-ỹ]+ '),'$1 z '],[r('((?:pierog|krokiet|naleśnik|uszk|pyz)[a-zà-ỹ]*(?: [a-zà-ỹ]+)?) z (?:farszem|nadzieniem) (?:mięsnym|z mięs[ae])(?![a-zà-ỹ])'),'$1 z mięsem'],[r('((?:pierog|krokiet|naleśnik|uszk|pyz)[a-zà-ỹ]*(?: [a-zà-ỹ]+)?) z (?:farszem|nadzieniem) (?=ze? )'),'$1 '],[r('(pierog[a-zà-ỹ]*) z (?:(?:białym )?(?:serem|twarogiem) i ziemniakami|ziemniakami i (?:białym )?(?:serem|twarogiem))(?![a-zà-ỹ])'),'$1 ruskie'], // „pierogi nadziewane mięsem”, „krokiety z farszem z kapusty”
  [r('(?:zapiekan|pieczon)([a-zà-ỹ]+) w (?:piekarniku|piecu)'),'pieczon$1'],[r(' na wolnym ogniu(?![a-zà-ỹ])'),''],[r('[(]? *(?:nigdy )?nie słodzę(?: nigdy)? *[)]?'),' '],
  [r(',? *(?:i |z |ze |oraz )?przypraw(?:y|a|ą|ami|ę)(?![a-zà-ỹ])(?! do)'),''],
  [r('(?:mał[aą] |duż[aą] )?ki(?:ść|ści|ścią) winogron'),'150 g winogron'],
  [r('(chrupki[a-zà-ỹ]*|pieczyw[a-zà-ỹ]*|chleb[a-zà-ỹ]*|bułk[a-zà-ỹ]*|płatk[a-zà-ỹ]*|musli) (?:z )?\\d zb[oó]ż'),'$1'],
  [r('\\( *('+KC+') *\\)'),'$1'], // „schabowy (700 kcal)”
  [r('([a-zà-ỹ)]) *[-–]+ *(?='+KC+')'),'$1 '] // „zupa krem - 300 kcal” nazywała się „Zupa krem -”
];
/* „śniadanie owsianka, na II kanapka”, „…, na drugie jogurt”; przy obiedzie „na drugie schabowy” to drugie danie */
const NA_II=t=>t.replace(r(B+'na (?:ii|drugie)(?= +(?!śniad|sniad|dani)[a-zà-ỹ])'),(c,a,i,s)=>{const p=nz(s.slice(0,i));return/sniadan/.test(p)&&!/obiad|na pierwsze|kolacj|zup|rosol/.test(p.slice(p.lastIndexOf('sniadan')))?a+'na drugie śniadanie':c});
/* „a mąż schabowy z frytkami”, „owsianka dziecko”, „dla syna naleśniki”: wypada kawałek do przecinka albo do następnego posiłku */
const KON='(?=[,;.\\n]|(?: a| i)? +(?:ja|dla mnie|mnie)(?![a-zà-ỹ])| +(?:na|do) (?:śniad|obiad|kolac|przek|podw|deser)| +'+POS+'|$)';
const CUDZE=[r('(^|[,;.\\n]|(?:^|\\s)(?:a|i|natomiast|dziś|dzis|dzisiaj|śniadanie|obiad|lunch|kolacja|podwieczorek)(?= )) *(?:a |i )?(?:mój |moja |moje |mojemu |mojej )?'+KTO+'(?![a-zà-ỹ])'+NIE_JE+'(?: (?:jadł|jadła|jadło|jadły|zjadł|zjadła|dojadł|dojadła|zjadło|zjadły|zjedli|wypił|wypiła|wypili|jedzą|jedli|je|miał|miała|woli|wolał|wolała|dostał|dostała|dostały)(?![a-zà-ỹ]))?[ :–-]+(?=[a-zà-ỹ]|\\d).*?'+KON,'giu'),
  r('(^|[,;\\n:]) *[^,;\\n:.]+? '+KTO+' *(?=[,;.\\n]|$)','giu'),r('(^|[,;.\\n]|(?:^|\\s)(?:a|i)(?= )) *(?:a |i )?'+DLA+'(?![a-zà-ỹ]) .*?'+KON,'giu'),r('(^|[,;\\n:]) *[^,;\\n:.]+? '+DLA+' *(?=[,;.\\n]|$)','giu')];
// „jajecznica dla mnie, żony i dwójki dzieci” to jeden garnek na cztery osoby (core/kuchnia.js), a nie cudze jedzenie
const RODZINA=r('dla (?:mnie|siebie)(?:,| i| oraz)? (?:mojej |mojego )?(?:żony|męża|syna|synka|córki|córeczki|dzieci|(?:dwójki|trójki|czwórki) dzieci)(?:,? (?:i |oraz )?(?:żony|męża|syna|synka|córki|córeczki|dzieci|(?:dwójki|trójki|czwórki) dzieci))*(?=[,.;\\s]|$)|dla (?:(?:żony|męża|syna|synka|córki|córeczki),? )+i mnie(?=[,.;\\s]|$)','iu');
const cudze=t=>{if(/gotuj|ugotowa|garn|porcj|na (?:dwie|trzy|cztery|pięć|\d) osob|wysz[łl][a-zà-ỹ]* (?:mi |nam |z tego )*(?:\d|[a-zà-ỹ]+(?:e|ć|ście|dzieścia|em|sto|dwa|trzy|cztery)(?![a-zà-ỹ]))|resztę zjad/iu.test(t)||RODZINA.test(t)||!r(KTO+'|'+DLA,'iu').test(t))return t;
  let o=t;CUDZE.forEach((w,j)=>{o=o.replace(w,(c,a)=>j===1&&(/(zrobi|ugotowa|upiek|kupi|przyni|zjad|dojad|dokończ|zosta|odda|dał|dost|wzi|podziel|namówi|usmaży|przygotowa)[a-zà-ỹ]* /iu.test(c)||/(^|\s)(z|od|u|po|przez|i) (?:mój |moja |moje )?[a-zà-ỹ]+ *$/iu.test(c))?c:/^(a|i|natomiast|\s+(a|i|natomiast))$/iu.test(a)?', ':a+' ')});
  return o===t?t:o.replace(r('(\\S) (?:ja|dla mnie) *(?=[,;.\\n]|$)'),'$1').replace(r('(^|[,;.\\n]) *(?:a |i )?ja(?: jadł[ea]m| zjadł[ea]m| miał[ea]m)?[ :–-]+'),'$1 ')};
/* Mowa o jedzeniu, którego się nie zjadło: „zupa (nie jadłam)”, „kotlet wylądował w koszu”, „nie lubię ryb”, „mam ochotę na pizzę”, „zwykle płatki, a dziś jajecznica”, „kiedyś jadłam białe bułki”.
   Wypada tylko ten kawałek zdania. Kończy się przed przecinkiem albo następną myślą, a gdy po kilku słowach końca nie widać (dyktowanie bez przecinków), zostaje wszystko. */
const KONIEC='(?= *(?:[,;.!?\\n)]|$)| (?:więc|dlatego|ale|a|i(?= (?:zjad|wypi|na |dzi[sś]))|bo|tylko|za to|natomiast|dziś|dzisiaj|teraz|śniadani[a-zà-ỹ]+|obiad[a-zà-ỹ]*|kolacj[a-zà-ỹ]+|zjad[a-zà-ỹ]+|jem|jad[a-zà-ỹ]+|wypi[a-zà-ỹ]+|na (?:śniad|drugie|obiad|kolac|lunch|przek|deser|podwiecz)[a-zà-ỹ]*)(?![a-zà-ỹ]))',
  SLOW=n=>'(?:[^\\S\\n]+(?:[a-zà-ỹ]|\\d)[^\\s,;.!?()]*){0,'+n+'}?',OD='(^|[,;.!?\\n(:] *|(?:^|[^\\S\\n])(?:i|a|ale|bo|że|więc|dlatego) )',NZJ='nie (?:z?jad(?:ł|am)|rusz|tkn|wypi[lł]|pi[lł][ae]m)[a-zà-ỹ]*',CZESC=/cał|wszystk|końca|poł|pół|reszt|skór|kości|obier/iu;
// z wyciętego zdania zostaje nazwa posiłku: „Na kolację zwykle kasza. Dziś bulgur” to dalej kolacja
const GLOWA=(c,a)=>(c.slice(a.length).match(r('^(?:(?:na|do) )?'+POS+'[a-zà-ỹ]*','iu'))||[''])[0].replace(/(.)$/,'$1 ');
// kto pisze bez polskich liter, też mówi „nie moge jesc”: każda litera z ogonkiem łapie i zwykłą
const bezO=s=>{let w=0;return s.replace(/\\.|[[\]ąćęłńóśźż]/g,c=>{if(c==='['||c===']')w=c==='[';const z='acelnoszz'['ąćęłńóśźż'.indexOf(c)];return z?(w?c+z:'['+c+z+']'):c})};
const r_=s=>r(bezO(s));
const NIE_JE_=[
  [r_('([^,;.\\n():+]*?)( i | oraz )?([^,;.\\n():+]+?) *(?:\\( *(?:tego |jej |go |ich |jednak )*'+NZJ+'([^)]*)\\)|[–-] *(?:tego |jej |go |ich |jednak )*'+NZJ+'(?=[,;.\\n]|$)())'),(c,a,i,x,z)=>CZESC.test(z||'')?c:a],
  [r_('\\([^()]*(?:jutro|pojutrze|w planach|w planie|planuję|dla porównania)(?![a-zà-ỹ])[^()]*\\)'),' '],
  [r_('(^|[,;.!?\\n:] *)[^,;.!?\\n:]*(?:(?:wylądowa|posz[lł]|trafi|wyrzuci|skończy|wywali)[a-zà-ỹ]*(?: [^\\s,;.!?]+){0,2} (?:do|w) (?:kosz|śmie(?:ci|tnik)|zlew|toalet|kibl)[a-zà-ỹ]*|wyrzuci[lł][ae]m)[^,;.!?\\n]*?(?=[,;.!?\\n]|$| (?:i|a|więc|ale) (?:zjad|wypi|jad|jem))'),(c,a)=>CZESC.test(c)?c:a+GLOWA(c,a)],
  [r_(OD+'(?:rzuc(?:am|ił[ea]m)|odstawi(?:am|ł[ea]m)|unikam|rezygnuję z|zrezygnował[ea]m z|ograniczam|nienawidzę|nie (?:jem|jadam|pijam|piję|lubię|cierpię|znoszę|mogę jeść|tykam|przepadam za))(?![a-zà-ỹ])(?! (?:się|na)(?![a-zà-ỹ]))'+SLOW(5)+KONIEC),(c,a)=>CZESC.test(c)?c:a],
  [r_(OD+'(?:mam(?: (?:wielką|straszną|ogromną|dziką|taką))? ochotę na|mam nadzieję,? że nie|marz(?:y mi się|ę o)|(?:zjad|wypi|pożar)ła?bym|kusi(?:ł[aoy]?)? mnie|chodzi(?:ł[aoy]?)? za mną|chcia(?:łam|łem) (?:zjeść|kupić|zrobić|zamówić)|planował[ea]m|żeby nie rzuc(?:ić|ać) się na|nie skusi(?:łam|łem) się na|oparł[ea]m się)(?![a-zà-ỹ])'+SLOW(7)+KONIEC),'$1'],
  [r_('(^|[.!?;\\n] *)(?:[^\\s,.;!?]+ ){0,3}?(?:przeważnie|zazwyczaj|zwykle|normalnie|na co dzień|codziennie|kiedyś|dawniej|przed dietą|do niedawna|zawsze)(?![a-zà-ỹ]) [^.!?;\\n]*?(?:[.!?;\\n]+|,) *(?:(?:ale|a|jednak|lecz|dlatego) )*(?=(?:dziś|dzisiaj|teraz|tym razem|obecnie)(?![a-zà-ỹ] | (?:też|tak samo|również|to samo|bez zmian|nie inaczej|ze?|bez|(?:jedn[a-zà-ỹ]+|jeden|dw[a-zà-ỹ]+|trzy|cztery|pół|mniej|więcej|nie|nic|podwójn[a-zà-ỹ]+|\\d+)(?= *(?:[,;.!?\\n]|$)))(?![a-zà-ỹ])))'),(c,a)=>/(?:^|\s)jak (?:zwykle|zawsze|codziennie|na co dzień)/iu.test(c)?c:a+GLOWA(c,a)],
  [r_(OD+'(?:kiedyś|dawniej|przed dietą|w przeszłości|do niedawna),? (?:[^\\s,;.!?]+ ){0,3}?(?:jad|jadał|pi|pija|chwyta|sięga|zajada|wcina|podjada)(?:ł[ea]?m?)(?![a-zà-ỹ])'+SLOW(8)+KONIEC+'(?:,(?! *(?:a|ale|i) )(?![^,.!?;\\n]*(?:teraz|dziś|dzisiaj|obecnie|śniad|obiad|kolac|lunch|przek|deser|podwiecz|zjad|(?:^|\\s)jem(?![a-zà-ỹ])))[^,.!?;\\n]{1,60})*'),'$1'],
  [r_(OD+'nie (?:każd[a-zà-ỹ]+|wszystkie) [^,;.!?\\n]*? (?:są|jest|mają|ma|smakuj[a-zà-ỹ]*)(?![a-zà-ỹ])'+SLOW(4)+KONIEC),'$1'],
  [r_(' nie (?:są|jest|był[aoy]?) (?:[a-zà-ỹ]+ )?(?:smaż|piecz|goto|panier|polan|słodz|robi|zrobi)[a-zà-ỹ]*(?: (?:w|na|z) [^\\s,;.!?()]+(?: [^\\s,;.!?()]+(?:ym|im|ej|u|iu|ie))?)?(?= *(?:[,;.!?\\n)]|$)| (?:i|a|ale|tylko|oraz|z|do) )'),''],
  [r_(OD+'(?:żadn(?:ego|ej|ych)|ani (?:grama|kawałka|kropli|odrobiny|jedne(?:go|j))|zero(?! (?:kal|kcal|col|pep|lak|proc|\\d))) [a-zà-ỹ]+(?= *(?:[,;.!?\\n)]|$| (?:na|a|ale|i|tylko|śniad[a-zà-ỹ]*|obiad[a-zà-ỹ]*|kolac[a-zà-ỹ]*) ))'),'$1'],
  [r_(OD+'na (?:jutro|pojutrze) (?:ugotowa|zrobi|przygotowa|upiek|nastawi|zamarynowa)[lł][a-zà-ỹ]*'+SLOW(6)+KONIEC),'$1'],
];
const niezjedzone=t=>{let o=t;for(const[w,na]of NIE_JE_)o=o.replace(w,na);return o===t||!(r('[a-zà-ỹ]{3}','iu').test(o.replace(r(POS+'[a-zà-ỹ]*|zjad[a-zà-ỹ]*|wypi[a-zà-ỹ]*|dziś|dzisiaj'),'')))?t:o};
/* Zwykłe słowa: same z siebie nie nazywają jedzenia. Czasowniki poznaje się po końcówce, reszta stoi na liście (bez ogonków). */
const SL=new Set(`a aby dodam dodaje dorzuce dorzucam mna oprzec dostal gosc goscie gosci ach aha ajjj akurat albo ale az bardziej bardzo bez biedna bo brzuchu byc byl byla bylo chwila chwilka chwilke chwilko chyba ciekawe cos czasami czasem czasu czesto cud czyli czyms dalej dawno dieta diety dla dlatego dlugo dluzej dobra dobre dobry dobrze domu dopiero dosc duze duzo dzis dzisiaj dzien dnia dwoch ehh ewentualnie fajnie fajne gdy gdyz gdzies generalnie glodna glodny glod grunt grzech haha hehe hihi hmm hyhy i ich ide idzie ile ilosc ilosci inna inne innej inny innych ja jak jakas jakies jakis jako jakos je jeden jedna jednak jedno jedzenie jedzeniu jego jej jem jemy jest jestem jeszcze juz kazdym kiedy kolej koncu konca koniec kocham ksiazka ksiazki kto ktora ktore ktorej ktory ktorym ktos lepiej lubi lubie ma maja mam malo mega mi miala mial miec mniam mniamm mniamu mnie mniej moj moja moje moze mozliwosci mozna musze my myslec na najlepsze najlepszy najwiekszy nadal nam nas nasz nasza nawet nazwa nazywa nic niczego nie niedbale niestety no nowy nudno o oczywiscie ok okej okolo omg on ona oraz osobno pewnie plan plany planach planie planowo plus po pokrojone pomysl pomysle potem powoli powtorka pozniej pozostalosc praca pracy prawda prawdziwa prawie prosta proste prosto prostu przeliczeniu przed przepis przepisu przy przyjaciolka przynajmniej pycha pychota pyszna pyszne pysznie pyszny pysznosci rano raz razie razem reszta robie rozne sam sama samo same sie smacznego smaczne smacznie smakowalo sobie spalila spoko srednio starta stanie super swoj swoja szoku szybciutko szybki szybkie szybko ta tak taka taki takie takze tam te tego tej ten teraz tez to trawienie troche troszke trudno tu tutaj twarda tylko tym u uczelnie uczta usiasc uwielbiam uwielbiamy w wam wedlug weekend wersja wiadomo wieczor wieczorem wiem wiec wlasna wlasne wlasnej wlasny wlasnie wow wreszcie wszystko wydaje xd zajecie zasmakowala zawsze zdjecie zdjeciu ze zeby znalezc znow znowu zreszta zrobie zrobic zycie zalane wymieszane wypelnia posypane posmarowane polane oblana obficie cheat meal ii iii popijam calosc glownymi rodzaje ogrodka czas modyfikacja apetyt kcal cal kalorii trening treningu trenera dojadanie improwizacja slaba pochloniety srodek szok kolacyje bankiet szalenstwo rozpusta wyzwanie nadzieje chlodny deszczowy sloneczny napisze dopisze zobacze zobaczymy zjem zjemy bede bedzie`.split(/\s+/));
// bez ogonków tylko znane czasowniki: „karmelem” i „kisielem” też kończą się jak „zjadlem”, a to jedzenie
const CZAS=/(łem|łam|(?:j[ae]d|jada|pi|robi|kupi|mia|by|wzia|doda|gotowa|smazy|piek|szed|mog|dosta|chcia|musia|zamowi|zapomnia|wpisa|zapisa|szama|cina|sypa|pola|gna|bna|wraca|bra|spa)l[ea]m|łeś|łaś|liśmy|łyśmy|łbym|łabym|uję|ujesz|ujemy|ować|iwać|ywać|ł)$/iu,
  OPIS=/^(start|pokrojon|krojon|posypan|polan|zalan|oblan|wymieszan|zmiksowan|posmarowan|doprawion|udekorowan|podan|wypelnion|natart|du{2,}z|inn|niedu[zy]|przypraw)[a-z]+$/;
export const gadka=t=>{const W=String(t??'').normalize('NFC').match(/[A-Za-zÀ-ÖØ-ỹ]+/gu);return!W||W.every(w=>w.length<2||SL.has(nz(w))||CZAS.test(w)||OPIS.test(nz(w)))};
const slowo=w=>/[A-Za-zÀ-ÖØ-ỹ]/u.test(w)&&gadka(w);
export const bezGadki=t=>{const W=t.split(/\s+/);while(W.length>1&&slowo(W[0]))W.shift();while(W.length>1&&slowo(W[W.length-1]))W.pop();return W.join(' ')};
export function* notkaTlo(t){for(const[w,na]of KROKI){t.replace(w,na);yield}notka(t)} // po jednym wzorze: przeglądarka szykuje je przy pierwszych użyciach
export function notka(tekst){let t=zDatami(skroty(String(tekst??'').normalize('NFC')));for(const[w,na]of KROKI)t=t.replace(w,na);
  return cudze(NA_II(niezjedzone(t))).replace(/[^\S\n]{2,}/g,' ').replace(/ *\n\s*/g,'\n').replace(/^[\s,;]+|[\s,;]+$/g,'')}
