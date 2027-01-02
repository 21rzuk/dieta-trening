/* Nazwa tak, jak stoi na opakowaniu albo na paragonie, to jedna rzecz, a nie dwie:
   rodzaj i nazwa („makaron penne”, „ryba łosoś”), smak bez „o smaku” („pudding proteinowy czekolada”), dopisek („papryka mix”) i marka, która brzmi jak jedzenie („Kraina Wędlin”).
   Rozdziela dalej wszystko, co rozdzielało: „i”, przecinek, „z”, ilość w środku. Liczba mnoga i cały owoc to jedzenie obok, a nie smak („skyr borówki”, „baton banan”).
   T to kawałki zdania z core/zdanie.js: t 'w' słowo, 'A' ilość, 'p' przyimek, '|' i 'i' rozdzielają rzeczy. Zdania z oczekiwanym wynikiem: tests/etykiety.txt */
import {WZ} from './wzor.js?v=1.66.0';

/* rodzaj, a zaraz po nim nazwa, która już mówi wszystko: rodzaj odpada. Przy serze, chlebie i pestkach zostaje, gdy lista ma obie razem („ser feta”, „chleb pita”, „pestki dyni”) */
const RODZAJE=[
  [/^ryb(a|y|e|ka|ke)$/,/^(losos|dorsz|mintaj|halibut|tilapi|pstrag|sandacz|morszczuk|mirun|sledz|makrel|fladr|okon|szczupak|karp|tunczyk|pang[aei]|turbot|dorad|labraks|szprot|sardyn|wegorz)/],
  [/^mies(o|a)$/,/^(kurczak|indyk|wolowin|wieprzowin|cielecin|jagniecin|baranin|karkow|schab|lopatk|poledwi|zeber|boczek|boczk|kaczk|szynk|golonk|antrykot|stek)/],
  [/^warzyw(a|o)$/,/^(brokul|march|kalafior|pomidor|ogor|papryk|cukini|szpinak|bura(k|cz)|fasolk|grosz(e)?k|kapust|cebul|rzodkiew|seler|baklazan|dyni|szparag|kukurydz|brukselk|jarmuz|salat|batat)/],
  [/^owoc(e|a)?$/,/^(banan|jablk|gruszk|pomarancz|mandaryn|kiwi$|winogron|truskaw|malin|jagod|borow|arbuz|melon|ananas|mango$|brzoskw|nektaryn|sliwk|morel|czeres|wisni|grejp|kaki$|figi|daktyl|awokad)/],
  [/^salat[aey]$/,/^(rukol|roszpon)/],
  [/^ser(a|em|y|ek|ka|kiem)?$/,/^(brie|camembert|mozzarel|mozarel|parmezan|ricott|mascarpon|pecorin|gorgonzol|halloumi|burrat|cheddar|gouda|edam|ementaler|emmental|maasdam|feta$|fety$|oscyp|bundz|bryndz|twarog|manchego|roquefort|gruyer)/],
  [/^wedlin[aey]$/,/^(szynk|poledwi|salami|kielbas|kabanos|boczek|boczk|baleron|mortadel|schab|pasztet|metk|salceson|parow)/],
  [/^kielbas(a|e|y|ka|ki)$/,/^(salami|chorizo|kabanos|frankfurter|pepperoni)/],
  [/^win(o|a|em)$/,/^(prosecco|szampan)/],
  [/^kaw(a|e|y)$/,/^(cappuc|capuc|espress)/],
  [/^napoj(e|u|em)?$/,/^(col[aei]$|pepsi|oranzad|lemoniad|energetyk|izotonik|tonik)/],
  [/^cebul[aei]$/,/^(szalot|dymk)/],
  [/^pieczyw(o|a|em)$/,/^(chleb|bulk|bagiet|kajzer|grahamk|chalk|rogal|tost|ciabat|bajg|pumpern)/],
  [/^slodycz[ey]$/,/^(czekolad|ciast|cukier|baton|zelk|wafel|paczk|paczek|drozdz)/],
  [/^alkohol(e|u)?$/,/^(piw|win|wodk|whisk|gin$|rum$|likier|drink|nalew|tequil|szampan|prosecco)/],
  [/^chleb(a|em)?$/,/^(pumpernik|naan|ciabat|bagiet|chalk|focac)/],
  [/^grzyb(y|ow|ami)$/,/^(kurk|boczniak|borowik|podgrzyb|maslak|shiitak|rydz)/],
  [/^(nasiona|ziarna|ziaren|ziarnami|pestki|pestkami)$/,/^(slonecznik|sezam|chia$|siemi|konop)/],
  [/^sos(u|em)?$/,/^(hummus|guacamol)/],
  [/^salatk[aei]$/,/^coleslaw$/],
  [/^przypraw[aey]$/,/^(pieprz|sol$|papryk|cynamon|curry|kurkum|oregano|bazyli|majeran|tymian|rozmaryn|czosn|imbir|kmin|chil)/],
  [/^platk(i|ow|ami)$/,/^(musli|granol)/],
  [/^cukierk(i|ow|ami)$/,/^(krowk|landryn)/],
  [/^drink(a|i|ow)?$/,/^(mojito|aperol|gin$|margarit|whisk)/],
  [/^kasz[aey]$/,/^(komos|quino)/],
  [/^makaron(u|em|y)?$/,/^gnoc/]];
/* odwrotnie: nazwa po rodzaju nic nie zmienia, więc odpada ona. Penne i fusilli to dalej makaron, a rumianek ma tyle kalorii, co herbata */
const ODMIANY=[
  [/^makaron(u|em|y)?$/,/^(penne|fusilli|farfalle|rigatoni|linguine|tagliatelle|tagliolini|pappardelle|fettuc+ine|bucatini|casarecc\w*|orecchiette|conchigli\w*|ditalini|macaroni|maccheroni|kokardki|muszelki|nitki|kolanka|rurki|gwiazdki|pasta)$/],
  [/^herbat(a|e|y|ka)$/,/^(rumian\w*|melis\w*|miet\w*|rooibos|roibos|earl|grey|lip[ay]|pokrzyw\w*|szalwi\w*|czystek|hibiskus|english|breakfast)$/]];

/* co stoi na opakowaniu, a nie jest jedzeniem */
const DOPISEK=/^(luz|luzem|kisc|bio|eko|premium|xxl|maxi|promocja|promocji|promo|multipak|dwupak|trojpak|czteropak|szesciopak)$/,PAK=/^(pak|pack|paka|paki)$/,MIX=/^mix$/,
  ODM_JABLEK=/^(gala|ligol|szampion|champion|idared|golden|delicious|jonagold|jonaprince|gloster|cortland|lobo|antonowka|papierowka|rubin|elstar)$/,MIX_Z=/^(salat|orzech|bakali|warzyw|owoc|ziaren|nasion|kielk|ser|mies|wedlin|lisc|past|przekas|grzyb|pestek)/; // „mix sałat” to nazwa
const NA_PIZZY=WZ(/^(kurczak|pieczark|szynk|salami|boczek|oliwk|ananas|papryk|cebul|kukurydz|tunczyk|szpinak|mozzarel|rukol|pepperoni|kebab|jalapen|brokul|kielbas|fet[ay]$|gorgonzol|karczoch|kapar|parmezan)/);
const MARKI=[['kraina','wedlin'],['kraina','mies'],['mleczna','dolina']]; // brzmią jak jedzenie, więc czytnik zrobiłby z nich szynkę i bułkę

/* ---------- smaki ---------- */
const PEWNY=/^(malina|truskawka|jagoda|wisnia|borowka|poziomka|porzeczka|jezyna|morela|marakuja|aronia|zurawina|wanilia|mieta|karmel|toffi|toffee|pistacja|orzech|orzeszek|migdal|kokos|sezam|nugat|nougat|tiramisu|stracc?iatella|brownie|cookies?|cynamon|kajmak|marcepan|cytryna|limonka|pigwa|rabarbar|smietanka)$/,
  EGZO=/^(mango|ananas|arbuz|melon|grejpfrut|sliwka|brzoskwinia|granat)$/,CALY=/^(banan|jablko|gruszka|pomarancza|kiwi|mandarynka|nektarynka)$/,CZEK=/^(czekolada|kakao)$/,
  OWOC=/^(malina|truskawka|jagoda|wisnia|borowka|poziomka|porzeczka|jezyna|morela|marakuja|aronia|zurawina|cytryna|limonka|pigwa|rabarbar|owoce)$/,
  DWA=/^(slony karmel|(czarna|czerwona) porzeczka|(biala|gorzka|mleczna|ciemna|podwojna|deserowa) czekolada|(lesne|tropikalne|egzotyczne|czerwone) owoce|lesna jagoda|zielone jablko)$/, // smak z dwóch słów
  SLONE=/^(sweet|ser|papryka|cebula|cebulka|sol|pizza|bekon|ketchup|kebab|smietana|czosnek|chili|maslo|ziola|koperek)$/,ZIELE=/^(szczypiorek|koperek|czosnek|chrzan|ziola|bazylia)$/,
  NADZIENIE={ser:'serem',mak:'makiem',jablko:'jablkiem',jagoda:'jagodami',budyn:'budyniem',sliwka:'sliwkami',wisnia:'wisniami',rabarbar:'rabarbarem',truskawka:'truskawkami',malina:'malinami',kruszonka:'kruszonka',marmolada:'marmolada'};
/* głowa, która ma smaki: [wzór, czy smakiem może być czekolada, od ilu gramów (mniej to raczej sama czekolada), czy smakiem może być cały owoc, gdy stoi przy nim ilość albo drugi smak] */
const SMAKOWE=[[/^(mus$|musu$|sorbet|kisiel|galaretk|zelk|lizak)/,1,60,1],[/^(pudding|budyn|lod(y|ow)$|shake|szejk)/,1,60,0],[/^(baton|donut|muffin|babeczk|odzywk|bialko$|izolat|wpc$|wpi$|whey$|wafel(ek|ka|ki)$|granol|musli$)/,1,15,0],[/^(kulk[ai]$|daktylowe$|gum[aey]$|syrop(u|em)?$|nektar(u|em)?$)/,1,15,1],
  [/^(jogurt|skyr|serek$|kefir|maslank)/,1,100,0],[/^(ciastk[oai]$|ciastek$|ciastecz|herbatnik|biszkopt|czekolad[aey]$)/,0,0,0],[/^(piw[oa]$|radler|cydr|energetyk|izotonik|oranzad|herbat|kompot|likier|nalewk|wod[aey]$)/,0,0,0]];
const OPIS=/^(light|zero|raw|protein|bio|eko|fit|max|pro|high|vegan|skyr)$/,PRZYM=/(ow|sk|ck|n|zk|t|an|on)(y|a|e|i|ego|ej)$|%$/;
const ZENSKIE=/^(galaret|babeczk|odzyw|granol|gum|kulka|oranzad|herbat|nalewk|wod|maslank|czekolad)/,LICZNE=/^(lod|batony|batoniki|wafelki|zelk|kulki|ciastka|ciastek|ciasteczka|herbatniki|biszkopty|donuty|muffinki|babeczki)/;
const przym=(n,g)=>(n==='orzeszek'?'orzech':n.replace(/[aeo]$/,''))+(LICZNE.test(g)||/^(ciastk|bialk|piw|musli)/.test(g)?'owe':ZENSKIE.test(g)?'owa':'owy');

/* S: narzędzia czytnika: slowo(token,słowo,zmiany) nowe słowo w miejscu starego; trafia(token) czy lista je zna; razem(i,k) czy jest produkt z oboma słowami */
export function zPaczki(T,{slowo,trafia,razem}){
  const w=i=>T[i]?.t==='w'&&!T[i].cale?T[i].r:'',kon=i=>!T[i]||/^[|i]$/.test(T[i].t),pocz=i=>{while(i>0&&(T[i-1].t==='w'||T[i-1].t==='p'))i--;return i},
    wTyl=(i,n=1)=>{T[i-1].b=Math.max(T[i-1].b,T[i+n-1].b);T.splice(i,n)}, // kawałki od i wchodzą do poprzedniego
    wPrzod=(i,n=1)=>{const x=T[i+n];x.a=Math.min(x.a,T[i].a);if(T[i].nar===1)x.nar=1;T.splice(i,n)}, // a tu do następnego: „z serem brie” to dalej „z”
    inne=(i,n)=>{let a=i,b=i+n;while(a>0&&!kon(a-1))a--;while(!kon(b))b++;for(let k=a;k<b;k++)if((k<i||k>=i+n)&&w(k)&&trafia(T[k]))return true;return false}; // czy obok marki stoi jedzenie
  for(let i=0;i<T.length;i++){const r=w(i);
    if(T[i].t==='f'&&T[i].r==='kisc'&&w(i-1)&&(!w(i+1)||DOPISEK.test(w(i+1)))){wTyl(i--);continue} // „pomidory kiść luz”
    if(!r)continue;
    const mk=MARKI.find(m=>r===m[0]&&T[i+1]?.r?.startsWith(m[1]));
    if(mk&&inne(i,2)){if(T[i+2]&&!kon(i+2)&&T[i+2].t==='w')wPrzod(i,2);else if(i&&!kon(i-1))wTyl(i,2);i--;continue}
    if(r==='woda'&&w(i+1)==='woda'){wPrzod(i);i--;continue} // „woda żywiec zdrój”: nazwa źródła jest już zamieniona na wodę
    if(r==='kurka'&&T[i-1]?.r==='moja'&&inne(i-1,2)){if(T[i+1]?.t==='w')wPrzod(i-1,2);else if(i>1)wTyl(i-1,2);i-=2;continue} // marka jajek; grzyby to „kurki”
    if(r==='bracia'&&/^sadown/.test(w(i+1))){T.splice(i,2,slowo(T[i],'sok',{b:T[i+1].b}));i--;continue}
    if(r==='dzik'&&/^(napoj|energet|wafl|baton|bialk|odzyw|pudding)/.test(w(i+1))){wPrzod(i);if(i&&/^(wk|koks)$/.test(w(i-1)))wPrzod(i-1);i--;continue}
    if(i&&T[i-1].t==='w'){if(ODM_JABLEK.test(r)&&/^jabl/.test(T[i-1].r)&&!razem(i-1,i)){wTyl(i--);continue}
      if(DOPISEK.test(r)||MIX.test(r)&&!/^salat/.test(T[i-1].r)&&(T[i+1]?.t!=='w'||DOPISEK.test(T[i+1].r)||!MIX_Z.test(T[i+1].r)&&!trafia(T[i+1]))){wTyl(i--);continue}
      if(/^(mega|super|duza|eko|family)$/.test(r)&&PAK.test(w(i+1))){wTyl(i--,2);continue}}
    if(PAK.test(r)&&!/^cho/.test(w(i+1))&&T[i-1]?.t==='A'&&!T[i-1].m&&T[i-2]?.t==='w'&&T[i-1].n<25){wTyl(i-1,2);i-=3;continue} // „tuńczyk 3-pak”
    if(/^ziar(na|no|en)$/.test(r)&&i>1){const g=T[pocz(i-1)].r||'',A=T[i-1];if(/^(chleb|bulk|pieczyw|tost|bagiet)/.test(g)&&/^(cale|wiele|pelne|cal)$/.test(w(i-1))){T.splice(i-1,2,slowo(A,/^bu/.test(g)?'wieloziarnista':'wieloziarnisty',{b:T[i].b}));continue}
      if(A.t==='A'&&!A.m&&/^(olej|chleb|bulk|pieczyw)/.test(T[i-2].r)){if(/^ol/.test(T[i-2].r))wTyl(i-1,2);else T.splice(i-1,2,slowo(T[i],'wieloziarnisty',{a:A.a}));i--;continue}}
    if(/^jogurt/.test(r)){let k=i+1;while(/^(pitn|naturaln|typu?$|islandzk|wysokobial|protein)/.test(w(k)))k++;if(w(k)==='skyr'){T[i]=slowo(T[i],'skyr',{nar:T[i].nar});T[k-1].b=Math.max(T[k-1].b,T[k].b);T.splice(k,1);for(k=i+1;/^typu?$/.test(w(k));)wTyl(k)}} // „jogurt pitny skyr” to skyr pitny
    if(/^(pest|ziar|nasi)/.test(r)&&T[i-1]?.t==='p'&&/^ze?$/.test(T[i-1].r)&&/^(chleb|bul|bagiet|rogal|graham|kajzer|pieczyw|tost)/.test(T[pocz(i-1)].r||'')&&T[i+2]?.t==='i'&&/^(slonecznik|sezam|dyni|siemi|lnu$|maku$)/.test(w(i+3)))continue; // „chleb z pestkami słonecznika i dyni”: wszystko siedzi w chlebie
    if(/^(nasiona|ziarna|ziaren)$/.test(r)&&/^dyni/.test(w(i+1)))T[i]=slowo(T[i],'pestki',{nar:T[i].nar});
    if(/^(ziarna|nasiona|pestki)$/.test(r)&&/^(slonecznik|sezam|dyni|chia$)/.test(w(i-1))){wTyl(i--);continue} // „słonecznik ziarna”
    if(/^pest(ki|kami|ek)$/.test(r)&&/^slonecznik/.test(w(i+1))&&T[i+2]?.t==='i'&&w(i+3)==='dyni')T.splice(i+3,0,{...slowo(T[i],'pestki',{nar:T[i].nar}),a:T[i+3].a,b:T[i+3].a}); // „pestki słonecznika i dyni”
    const R=RODZAJE.filter(x=>x[0].test(r));
    if(R.length){let k=i+1;const wPl=k=>T[k]?.t==='p'&&/^(w|na)$/.test(T[k].r)&&/^(plast|kost|kawal|blok|wag)/.test(w(k+1))&&w(k+2)?2:0;if(/^(zolt|bial)/.test(w(k))&&wPl(k+1))k++;k+=wPl(k);if(k===i+1&&w(k)&&w(k+1)&&(/^ser/.test(r)&&(/^(plesn|tward|miekk|wlosk|francusk|swiez|tart)/.test(w(k))||!trafia(T[k]))||/^nap/.test(r)&&/^(nie)?gazowan/.test(w(k))))k++; // „ser pleśniowy brie”, „ser z nazwą firmy mozzarella”, „napój gazowany cola”; „ser w plastrach gouda”
      const n=w(k);if(n&&(T[k].nar!==1||/^(salami|chorizo)$/.test(n))&&!/ow(y|a|e|ego|ej|ych|ym|ymi)$/.test(n)&&R.some(x=>x[1].test(n))&&!(/^ser/.test(r)&&/^twarog/.test(n)&&(r[4]==='k'||r==='serek'||i>pocz(i)))&&!(k===i+1&&/^(ser|chleb|pest|nasion|ziar|sos)/.test(r)&&razem(i,k))){wPrzod(i,k-i);if(/^wedl/.test(r)&&w(i)==='poledwica'&&!PRZYM.test(w(i+1)))T.splice(i+1,0,{...slowo(T[i],'sopocka'),a:T[i].b});i--;continue}}
    if(/^orzech(y|ow)?$/.test(r)&&/^(pistacj|migdal)/.test(w(i+1))&&(T[i+2]?.t==='A'||T[i-1]?.t==='A'||/^pist/.test(w(i+1)))){wPrzod(i);i--;continue} // „orzechy migdały 30 g”; bez ilości to mogą być i orzechy, i migdały
    const O=ODMIANY.find(x=>x[0].test(r));if(O){let k=i+1;while(w(k)&&PRZYM.test(w(k))&&!O[1].test(w(k))&&k<i+3)k++;while(O[1].test(w(k))&&T[k].nar!==1&&!razem(i,k))wTyl(k)}
    if(/^(tunczyk|makrel|sledz|losos|sardyn|szprot)/.test(r)&&/^sos(ie)?$/.test(w(i+1))&&/^(wlasn|pomidor|oliw|smietan|musztard)/.test(w(i+2))&&T[i+1].nar!==1)T.splice(i+1,1,{...T[i+1],t:'p',r:'w',o:'w',s:''},slowo(T[i+1],'sosie')); // „tuńczyk sos własny”
    kawalek(i);nadzienie(i);smak(i)}
  function kawalek(i){const r=w(i),n=w(i+1);
    if(/^mies(o|a)$/.test(r)&&T[i+1]?.t==='p'&&T[i+1].r==='z'){const m=w(i+2);
      if(/^(rosol|zupy|wywar)/.test(m))T.splice(i+1,2,slowo(T[i+2],'gotowane',{a:T[i+1].a}));else if(/^(ud|nog|piers|skrzyd|podudz|lopatk|karkow|schab)/.test(m))wPrzod(i,2)} // „mięso z uda kurczaka” to udo
    if(/^(ud|nog|skrzyd|podudz|cwiart|filet|piers|porcj|watrob|zolad|serca|szyj)/.test(r)){let k=i+1;if(PRZYM.test(w(k)))k++;const g={kurczak:'kurczaka',indyk:'indyka',kaczka:'kaczki',ges:'gesi'}[w(k)];if(g&&T[k].nar!==1){const x=T[k];T.splice(k,1,{...x,t:'p',r:'z',o:'z',s:'',b:x.a},slowo(x,g))}} // „udko kurczak”
    if(/^ud(ziec|zca)$/.test(r)&&/^indyk/.test(w(T[i+1]?.t==='p'?i+2:i+1)))T[i]=slowo(T[i],'podudzie',{nar:T[i].nar});
    if(/^kielbas/.test(r)&&T[i+1]?.t==='p'&&T[i+1].r==='z'&&/^(jagniecin|wolowin|cielecin|wieprzowin|dziczyzn|indyki|kurczaki)/.test(w(i+2)))wTyl(i+1,2);
    if(/^papryk/.test(r)&&/^slodk/.test(n)&&!/^(miel|wedz|susz)/.test(w(i+2))){const A=[T[i+2],T[i-1]].find(t=>t?.t==='A'&&t.m);if(/^(czerw|zielon|zolt|pomaran|szpicz)/.test(w(i+2))||A&&A.n*A.m>=20)wTyl(i+1)} // 100 g papryki słodkiej to warzywo, a nie przyprawa
    if(/^mlek/.test(r)&&/^spozywcz/.test(n))wTyl(i+1);
    if(/^bul(k|ec)/.test(r)&&n==='hot'&&/^dog/.test(w(i+2)))T.splice(i+1,2,{...T[i+1],t:'p',r:'do',o:'do',s:'',b:T[i+1].a},T[i+1],slowo(T[i+2],'dogow'));
    if(/^plack(i|ow)$/.test(r)&&/^tortil/.test(n))wPrzod(i);
    if(/^tortil/.test(r)&&/^plack/.test(n)&&T[i+2]?.t!=='p'&&!/^ziemn/.test(w(i+2)))wTyl(i+1)}
  function nadzienie(i){const g=w(i),pizza=/^pizz[aey]$/.test(g);if(!pizza&&!/^(pierog|nalesnik|krokiet|zapiekank|tortellin|raviol|paszteci|uszk)/.test(g))return; // „pierogi ser”, „krokiety pieczarki ser”, „pizza kurczak kukurydza”
    let k=i+1;while((pizza?NA_PIZZY:/^(pieczark|szpinak|szynk|kapust|grzyb|bocz|salami|mies|kurczak)/).test(w(k))&&(T[k].nar!==1||w(k)==='salami'))k++;const ser=w(k)==='ser'&&T[k].nar!==1&&!w(k+1);
    if(!ser&&(!pizza||k===i+1))return;
    if(pizza&&!ser){if(!/^(szynk|salami|pepperoni)/.test(w(i+1))){wTyl(i+1,k-i-1);return}if(k===i+2&&!/^szynk/.test(w(i+1)))return;if(k>i+2&&!(/^szynk/.test(w(i+1))&&/^(ananas|pieczark)/.test(w(i+2))&&k===i+3)){wTyl(i+2,k-i-2);return}} // baza ma pizzę z jednym dodatkiem, resztę mieszczą kalorie zwykłej pizzy
    const z=(x,r)=>({...x,t:r==='z'?'p':'i',r,o:r,s:'',b:x.a}),n=ser?k:k-1;
    if(ser)T[k]=slowo(T[k],'serem');for(let q=i+1;q<=n;q++)T[q]={...T[q],nar:1};if(n>i+1)T.splice(n,0,z(T[n],'i'));T.splice(i+1,0,z(T[i+1],'z'))}
  function smak(i){const g=w(i),M=SMAKOWE.find(x=>x[0].test(g)),slone=/^(chips|czips|chrupk|popcorn|prazynk)/.test(g),mlecz=/^(jogurt|skyr|serek|kefir|maslank)/.test(g),napoj=/^(piw|radler|cydr|energ|izoton|oranz|herbat|kompot|likier|nalew|wod|syrop|nektar)/.test(g);
    const zw=k=>w(k)&&T[k].nar!==1;
    if(/^drozdzow/.test(g)&&zw(i+1)&&NADZIENIE[w(i+1)]){const x=T[i+1];T.splice(i+1,1,{...x,t:'p',r:'z',o:'z',s:'',b:x.a},slowo(x,NADZIENIE[x.r],{nar:1}));return} // „drożdżówka ser”
    if(/^(serek|twaroz|ser$|hummus)/.test(g)){let k=i+1;while(w(k)&&PRZYM.test(w(k))&&!ZIELE.test(w(k)))k++;if(ZIELE.test(w(k))&&T[k].nar!==1&&T[k+1]?.t==='A'&&T[k+1].m&&!razem(i,k)){wTyl(k);return}} // „serek śmietankowy szczypiorek 30 g”
    if(!M&&!slone)return;
    const ma=k=>{if(!zw(k))return 0;const n=w(k),jaki=zw(k+1)&&DWA.test(n+' '+w(k+1))?1:0,x=jaki?w(k+1):n; // ile kawałków ma smak, który tu stoi: „czarna porzeczka” dwa
      if(slone)return(SLONE.test(n)&&(n!=='maslo'||g[0]==='p')||/^chrup/.test(g)&&/^orze(ch|szek)$/.test(n))&&(!T[k+1]||T[k+1].t!=='w'&&!(T[k+1].t==='i'&&SLONE.test(w(k+2)))||SLONE.test(w(k+1)))?1:0; // „popcorn ser żółty” to dwie rzeczy, „śmietana i cebula” ma swoją nazwę
      if(x==='owoce'&&(jaki||/^(lesne|tropikalne|egzotyczne|czerwone)$/.test(w(k+1))))return 2;
      if(n==='maslo'&&/^orzechow/.test(w(k+1)))return/^(baton|pudding|shake|szejk|odzyw|bialk|wpc|wpi|whey|lod)/.test(g)?2:0;
      if(/^(herbat|wod)/.test(g)&&/^(cytryna|limonka|mieta|imbir)$/.test(x))return 0; // cytryna do herbaty i do wody to cytryna
      if(CZEK.test(x))return M[1]&&(x!=='kakao'||!mlecz&&(T[k+1]?.t==='A'||/^(wafel|baton)/.test(g)))?1+jaki:0;
      if(mlecz&&!srodek&&(OWOC.test(x)||EGZO.test(x)||CALY.test(x)||x==='wanilia')&&T[k-1]?.r!=='smaku')return 0; // owoce tuż po „jogurt” i „skyr” czyta opakowanie()
      if(PEWNY.test(x)){const lask=/^orzech$/.test(x)&&/^(laskow|wlosk|ziemn|nerkow)/.test(w(k+1+jaki))?1:0;return 1+jaki+lask}
      return EGZO.test(x)||CALY.test(x)?1:0};
    let k=i+1,srodek=0,marki=0,sm=0;for(;;){const n=w(k);if(mlecz&&/^naturaln/.test(n))return; // „jogurt naturalny truskawka” to jogurt i truskawka
      if(n==='smak'&&w(k+1)){wTyl(k);sm=1;continue}if(T[k]&&/^[pf]$/.test(T[k].t)&&T[k].r==='o'&&w(k+1)==='smaku'&&ma(k+2)){wTyl(k,2);sm=1;continue} // „chipsy smak papryka”, „jogurt o smaku truskawka”
      if(n&&!ma(k)&&(PRZYM.test(n)&&(T[k].nar!==1||/a$/.test(n))||OPIS.test(n))){k++;srodek++;continue}
      if(n&&!ma(k)&&!trafia(T[k])&&marki<2){k++;marki++;srodek++;continue}
      if(T[k]?.t==='p'&&T[k].r==='bez'&&w(k+1)&&/^(laktoz|cukr|gluten)/.test(w(k+1))){k+=2;srodek++;continue}
      break}
    let e=k,ile=0,pewne=0,czek=0;const co=[];for(let d;d=ma(e);e+=d){const n=DWA.test(w(e)+' '+w(e+1))?w(e+1):w(e),c=CALY.test(n);co.push({n,d,c});ile++;if(CZEK.test(n))czek=1;if(!c&&!EGZO.test(n))pewne++}
    const A=T[e]?.t==='A'&&T[e].m?T[e].n*T[e].m:0,duzo=napoj&&A>=200||mlecz&&A>=100;
    const ma2=T.slice(i+1,k).some(t=>t.t==='w'&&/(ow|w|sn|dn|n|sk|ck)(y|a|e|ego|ej)$/.test(t.r)&&!/^(protein|pitn|wegan|bialk|wysokobial|gestn|grec|islandz)/.test(t.r)); // smak już padł: „mus jabłkowy banan”, „lody waniliowe arbuz”
    if(!slone&&!duzo){const obok=x=>x.c?ma2||!M[3]||!A&&co.length<2&&!/^mus/.test(g):ma2&&EGZO.test(x.n)&&!A;while(co.length&&obok(co[co.length-1])){e-=co.pop().d;ile--}} // „baton proteinowy banan”: banan jest obok
    if(!ile||czek&&(A?A<M[2]:mlecz))return;
    if(!sm&&ile<2&&(slone?/^(ser|pizza|kebab)$/.test(co[0].n)&&!(A&&A<=200):czek&&!A&&!srodek&&/^(baton|musli|granol|wafel)/.test(g)))return; // „chipsy pizza cola”, „musli czekolada banan”: lista bez przecinków, a nie smak
    if(!slone&&!pewne&&!czek&&!M[3]&&!duzo&&!/^(lod|energ|izoton|piw|radler|cydr|herbat|oranz|baton|pudding|shake|szejk|odzyw|bialk|wpc|wpi|whey|kompot|likier|nalew)/.test(g))return;
    const n=co[0].n,f=slone?n:co.find(x=>CZEK.test(x.n))?.n||n;let na;
    if(/^wod/.test(g))na=T.slice(i,k).some(t=>/^smakow/.test(t.r))?'':'smakowa';
    else if(slone)na=n==='sol'?'solone':/^cebul/.test(n)?'cebulowe':/^orze/.test(n)?'orzechowe':/^(ser|papryka|czosnek|ketchup|bekon)$/.test(n)?przym(n==='czosnek'?'czosnk':n,'lody'):'';
    else if(mlecz)na=g[0]==='s'&&/^ser/.test(g)?'waniliowy':/^wanil/.test(n)&&ile<2?'waniliowy':/^masl/.test(g)?'owocowa':'owocowy';
    else if(/^(mus|kisiel|galaret|sorbet)/.test(g)&&!czek&&(ile>1||n==='owoce'||!/^mus/.test(g)&&OWOC.test(n)))na=/^gal/.test(g)?'owocowa':'owocowy';
    else na=/^dakt/.test(g)||/^(owoce|mango|tiramisu|toffi|toffee|cookies?|brownie|stracc?iatella|kiwi|maslo)$/.test(f)?'':przym(f,g);
    if(/^czekolad/.test(g)&&/^(orze(ch|szek)|migdal)$/.test(f)){const x=T[k];T.splice(k,e-k,{...x,t:'p',r:'z',o:'z',s:'',b:x.a},slowo(x,f[0]==='o'?'orzechami':'migdalami',{b:T[e-1].b,nar:1}));return} // „czekolada mleczna orzech laskowy”
    if(na){const x=slowo(T[k],na,{b:T[e-1].b});T.splice(k,e-k);if(k>i+1&&T[k-2]?.r==='bez'){T[k-1].b=Math.max(T[k-1].b,x.b);T.splice(i+1,0,x)}else T.splice(k,0,x)} // „skyr bez laktozy truskawka” to „skyr owocowy bez laktozy”
    else wTyl(k,e-k);
  }
}
