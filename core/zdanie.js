/* Zdanie o posiłku (dyktowane albo pisane) -> produkty z gramami. W całości lokalnie, bez DOM i bez sieci.
   zdanie(tekst, kandydaci) dzieli tekst na produkty programowaniem dynamicznym po słowach, bo dyktowanie iOS nie stawia przecinków:
   każdy ciąg słów dostaje najlepszego kandydata i punkty, liczba idzie do produktu przed nią albo po niej, a wygrywa podział z największą sumą.
   Słowo bez kandydata lepiej oddać jako {brak} niż zgadywać; sure:false znaczy „pokaż, ale daj poprawić”. */
const nz=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0142/g,'l');

/* ---------- odmiana ----------
   Rdzeń słowa: jedna końcówka mniej i bez ruchomego e (bułek = bułka, ogórek = ogórka). Po obu stronach ten sam, więc nie musi być ładny. */
const KON=/(iego|iemu|iami|iach|owie|ego|emu|ymi|imi|ami|ach|iow|iom|iem|iej|ych|ich|ow|om|em|ej|ym|im|ia|ie|iu|io|ii|a|e|i|o|u|y)$/;
const SYN={jaj:'jajk',jajeczk:'jajk',marchewk:'marchew',marchw:'marchew',cukr:'cukier',kopr:'koperk',koper:'koperk',jogurc:'jogurt',salac:'salat',omlec:'omlet',bulc:'bulk',
  ugotowan:'gotowan',skir:'skyr',scyr:'skyr',lazani:'lasagn',lasagna:'lasagn',mozarell:'mozzarell',hamburger:'burger',grahamek:'grahamk',cieciork:'ciecierzyc',kartofl:'ziemniak',
  shak:'szejk',smooth:'koktajl',whey:'odzywk',czips:'chips',keczup:'ketchup',batonik:'baton',pomidorowk:'pomidorow',col:'cola',kol:'cola',peps:'cola'};
export const stem=w=>{if(/%$/.test(w))return w;let s=w,m=KON.exec(w);if(m&&w.length-m[0].length>=3)s=w.slice(0,-m[0].length);else if(m&&w.length-1>=3&&/[aeiouy]$/.test(w))s=w.slice(0,-1);
  if(s.length>=5||s==='udek')s=s.replace(/([^aeiouy])ek$/,'$1k');s=s.replace(/^wafel$/,'wafl');return SYN[s]||s};

/* ---------- liczby i jednostki ---------- */
const LICZ={jeden:1,jedna:1,jedno:1,jednego:1,jednej:1,jednym:1,dwa:2,dwie:2,dwoch:2,dwoma:2,dwiema:2,trzy:3,trzech:3,trzema:3,cztery:4,czterech:4,piec:5,pieciu:5,szesc:6,szesciu:6,siedem:7,siedmiu:7,osiem:8,osmiu:8,dziewiec:9,dziesiec:10,dziesieciu:10,
  jedenascie:11,dwanascie:12,trzynascie:13,czternascie:14,pietnascie:15,szesnascie:16,siedemnascie:17,osiemnascie:18,dziewietnascie:19,dwadziescia:20,trzydziesci:30,czterdziesci:40,piecdziesiat:50,szescdziesiat:60,siedemdziesiat:70,osiemdziesiat:80,dziewiecdziesiat:90,
  sto:100,stu:100,dwiescie:200,trzysta:300,czterysta:400,piecset:500,szescset:600,siedemset:700,osiemset:800,dziewiecset:900,tysiac:1000,pol:.5,polowa:.5,polowe:.5,polowka:.5,polowke:.5,cwierc:.25,poltora:1.5,poltorej:1.5,kilka:4,kilku:4,pare:3,paru:3,kilkanascie:15};
const PRZYBL=/^(kilk|par[eu]$)/; // „parę” to nie liczba, więc wynik zostaje z pytajnikiem
const MASA=[[/^(g|gr|gram(y|a|ow|ami)?)$/,1],[/^(ml|mililitr\w*)$/,1],[/^(dag|dkg|dek[ao]|dekagram\w*)$/,10],[/^(kg|kil[oa]|kilogram\w*)$/,1000],[/^(l|litr\w*)$/,1000]];
const JEDN=[['łyżeczka',/^lyzecz(k\w+|ek)$/],['łyżka',/^lyz(k\w+|ek|ce)$/],['szklanka',/^szklan(k\w+|ek|ce)$/],['kubek',/^kub(ek|k[iae]|kow|kiem|kami|eczek|eczk\w+)$/],['garść',/^gars(c|ci|cia|cie|ciami|tk\w+|teczk\w+)$/],
  ['kromka',/^(krom(k\w+|ek|eczk\w+)|skibk\w+|pajd\w+)$/],['plaster',/^plast(er|ry|ra|row|rem|rami|erek|erk\w+)$/],['miska',/^mi(sk[aie]|sek|seczk\w+)$/],['talerz',/^talerz\w*$/],['porcja',/^porcj\w+$/],
  ['opak.',/^(opakowan\w+|paczk[aie]|paczuszk\w+|saszet\w+|kartonik\w*)$/],['woreczek',/^(worecz\w+|torebk\w+)$/],['puszka',/^pusz(k[aie]|ek)$/],['szt.',/^szt(uk[aie]?|uk)?$/],['kostka',/^kost(k[aie]|ek)$/],['główka',/^glow(k[aie]|ek)$/],['ząbek',/^zab(ek|k[iae]|kow)$/],
  ['butelka',/^butel(k[aie]|ek)$/],['kieliszek',/^(kielisz\w+|lampk[aie])$/],['filiżanka',/^filizan\w+$/],['kufel',/^kuf(el|l[ae])$/],['gałka',/^(gal(k[aie]|ek)|kul(k[aie]|ek))$/],['miarka',/^(miar(k[aie]|ek)|scoop\w*)$/],
  ['kawałek',/^kawal(ek|k[iae]|kow|eczek)$/],['szczypta',/^szczypt[aye]$/],['liść',/^lisc(ie|i)?$/],['trochę',/^(troch[ey]|troszk[ey]|odrobin\w+)$/]];
/* gramy jednostki, gdy produkt nie ma własnej: pierwszy pasujący wzorzec na nz(nazwa), '' = domyślnie, 0 = porcja produktu */
const WAGA={'łyżeczka':[[/oliw|olej/,4.5],['',5]],'łyżka':[[/platki|otreb|nasion|siemi|pestk|slonecz|sezam|kakao|odzywk|maka|bulka tarta|wiork|rodzyn|parmezan/,10],[/^(ryz|kasza|makaron)/,20],['',15]],
  'szklanka':[[/platki|musli|granol/,90],[/borow|malin|truskaw|winogr|jagod/,150],['',250]],'kubek':[[/skyr|jogurt|serek|smietan/,0],['',250]],'garść':[[/borow|malin|truskaw|winogr|jagod|czeresn|wisni/,60],[/szpinak|salat|rukol|roszpon/,25],['',30]],
  'kromka':[[/tost/,25],['',35]],'plaster':[[/^ser|gouda|edam|cheddar|mozzar/,20],[/szynk|poledw|wedlin|kielb|salam/,15],[/boczek/,15],[/chleb/,35],[/schab|piecz|karkow/,60],['',20]],
  'miska':[[/platki|musli|granol/,60],[/salat[ay]|rukol/,80],['',300]],'talerz':[[/zupa|rosol|barszcz|zurek|krem|flaki/,350],['',0]],'porcja':[['',0]],'opak.':[['',0]],'woreczek':[[/^(ryz|kasza)/,100],['',0]],
  'puszka':[[/cola|napoj/,330],[/piwo/,500],[/fasol|cieciez|ciecierz|kukur|grosz/,240],[/pomidor/,400],['',0]],'kostka':[[/czekol/,6],[/maslo|twarog|margar/,200],[/cukier/,4],['',0]],'ząbek':[['',4]],'główka':[[/brokul/,300],[/kapust/,1000],[/czosn/,40],['',400]],
  'butelka':[[/wino/,750],['',500]],'kieliszek':[[/wodk|whisk|rum|gin/,50],['',150]],'filiżanka':[[/espresso/,40],['',150]],'kufel':[['',500]],'gałka':[[/odzywk/,30],['',50]],'miarka':[['',30]],
  'kawałek':[[/pizz/,120],[/sushi/,25],['',0]],'szczypta':[['',.5]],'liść':[['',8]],jajko:[['',55]]};
/* sztuka tam, gdzie domowa porcja z tabel USDA myli (pomidor 17 g to koktajlowy) albo jej brakuje */
const SZT=[[/^pomidor(y|ki)? (kokt|cherry)/,15],[/^pomidor/,150],[/^ogorek( obrany| ze sk|$)/,180],[/^parowk/,50],[/^nalesnik/,75],[/^pierog/,28],[/^uszka/,8],[/^(kopytka|kluski)/,12],[/^golabk/,150],[/^placki/,50],[/^racuch/,40],[/^krokiet/,100],
  [/^kabanos/,30],[/krewet/,10],[/^migdal/,1.2],[/^orzechy wlos/,5],[/^orzech|^pistac/,1.5],[/^orzesz/,.8],[/^winogr/,5],[/^borow/,1.5],[/^malin/,4],[/^(pulpet|klops)/,45],[/nugget/,18],[/^sushi/,25],[/^jajka sadz/,50],[/^skrzyd/,90],[/^kajzerk/,60],
  [/^bulk/,60],[/^paczek/,70],[/^ciastk/,12],[/^mandaryn/,70],[/^pomaran/,200],[/^brokul|^kalaf|^ziemniaki got/,0],[/^ziemniak/,100],[/^cukini/,250],[/^sliwk/,45],[/^chleb tost/,25],[/^chleb/,32],[/^croiss/,60],[/^maslo/,10]];
/* porcja bez podanej ilości, gdy w tabelach stoi 100 g „bo tak” albo pojedyncza sztuka */
const PORC=[[/^(szczypior|koper|natka|kolendr|bazylia sw|mieta)/,8],[/^(omlet|jajecznica$)/,120],[/^frytki m|^frytki z p/,150],[/^(smietank|serek smiet|bita)/,30],[/^(pesto|margar|syrop|maslo n)/,15],[/^(chalw|chips|krakers|czekolad|orzesz|slonecz)/,30],[/^croiss/,60],[/^ciasto/,100],[/^(kakao r|kakao$|otreby)/,10],[/^paczek/,70],[/^brokul|^kalaf/,200],[/^odzyw/,30],[/^(pieczark|marchew)/,80]];

/* ---------- słowa, które nie są jedzeniem ---------- */
const WYP=/^(z?jad(l[ae]?m|lysmy|lismy|am|lem|l[ao]?)|z?jem|wypi(l[ae]m|lam|lem|j[ea]m?)|pil[ea]m|mial[ea]m|byl[aoy]?|bylo|dzis|dzisiaj|rano|wczoraj|wieczorem|potem|pozniej|nastepnie|jeszcze|tez|takze|rowniez|razem|okolo|ok|jakies|jakis|jakas|moze|chyba|tak|no|wiec|sobie|dodaj|wpisz|zapisz|tego|tym|a|o|x|kolo|mniej|wiecej|sniadani\w+|obiad\w*|kolacj\w+|lunch\w*|deser\w*|przekask\w+|drugie|treningu?|treningiem|miekko|razy?|po|przed|plus|oraz|do|swoj\w*|moj\w*|zwykl[aeyi]\w*|coca)$/;
const POSILEK=/^(sniad|obiad|kolac|lunch|deser|przekas|drugi|trening|poczat|koniec)/;
const OPC=/^(filet|domow|swiez|cal[aeyi]|czyst|dobr|pyszn|wlasn|puszk|sloik|karton|gazowan|niegazow|mineraln)/; // bywa w nazwie, ale gdy jej nie ma, nic nie zmienia
const PRZYIM=/^(ze?|na|we?|bez|dla)$/;
const PRZYM=/(ow|sk|ck|n|zk|t|an|on)(y|a|e|i|ego|ej|ym|im|ych|ich)$|%$/;
const DUZY=/^(duz|wielk|spor|ogromn)[aeyi]/,MALY=/^(mal|malutk|niewielk)(a|e|y|i|ego|ej|ych|ym)$/,SREDNI=/^sredni/;

/* Tekst -> kawałki: {t:'w'} słowo, {t:'A'} ilość, {t:'p'} przyimek, {t:'i'} spójnik, {t:'f'} wypełniacz, {t:'|'} przecinek. */
function kawalki(tekst){
  const src=String(tekst??'').slice(0,600),R=[],re=/\d+(?:[.,]\d+)?\s*%|\d+\/\d+|\d+(?:[.,]\d+)?|[½¼¾]|\p{L}+|[,;.\n+&:]/gu;let m;
  while(m=re.exec(src))R.push({o:m[0].toLowerCase(),r:nz(m[0]),a:m.index,b:re.lastIndex});
  const ogonki=/[ąćęłńóśźż]/i.test(src),num=r=>/^\d+\/\d+$/.test(r)?r.split('/').reduce((x,y)=>x/y):/^\d/.test(r)&&!/%$/.test(r)?+r.replace(',','.'):{'½':.5,'¼':.25,'¾':.75}[r];
  const masa=r=>{const x=MASA.find(x=>x[0].test(r));return x&&x[1]},jedn=r=>{const x=JEDN.find(x=>x[1].test(r));return x&&x[0]};
  const T=[];let wlk=0;
  for(let i=0;i<R.length;){
    const x=R[i],r=x.r,prev=T[T.length-1];
    if(/^[,;.\n+&:]$/.test(r)){T.push({...x,t:'|'});i++;continue}
    if(/%$/.test(r)){T.push({...x,t:'w',r:r.replace(/\s/g,'').replace(',','.')});i++;continue}
    // liczba: cyfry, słowa składane (sto osiemdziesiąt), „dwa i pół”
    let n=num(x.o)??num(r),j=i,ap=0;
    if(n!==undefined)j++;
    else if(LICZ[r]!==undefined){n=LICZ[r];ap=PRZYBL.test(r);j++;
      while(n>=20&&j<R.length&&LICZ[R[j].r]>=1&&(n%100===0?LICZ[R[j].r]<100:n%10===0&&LICZ[R[j].r]<10))n+=LICZ[R[j++].r]}
    if(j>i){
      if(R[j]&&/^procent/.test(R[j].r)||!Number.isInteger(n*4)&&!(R[j]&&masa(R[j].r))){const k=/^procent/.test(R[j]?.r)?j:j-1;T.push({...x,b:R[k].b,t:'w',r:n+'%'});i=k+1;continue} // „mleko 3,2” to zawartość tłuszczu, nie ilość
      if(R[j]?.r==='i'&&/^pol$/.test(R[j+1]?.r)){n+=.5;j+=2}
      if(/^(x|razy)$/.test(R[j]?.r)){j++;const k=num(R[j]?.r);if(k!==undefined){n*=k;j++}}
      while(R[j]&&(DUZY.test(R[j].r)||MALY.test(R[j].r)||SREDNI.test(R[j].r)))wlk=DUZY.test(R[j].r)?1.3:MALY.test(R[j].r)?.7:0,j++;
    }
    const u=R[j]&&R[j].r,mm=u&&masa(u),uu=!mm&&u&&!/ą/.test(R[j].o.slice(0,2))&&jedn(u); // pączka to nie paczka
    // sama jednostka to też ilość („garść migdałów”), ale po przyimku tylko w narzędniku: „z łyżką miodu”, nie „z puszki”
    if(n===0){i=j;continue}
    if(j>i||mm&&mm!==1&&u.length>2||uu&&!(prev?.t==='p'&&!/([ąa]|em|ami)$/.test(R[j].o))){
      if(mm||uu)j++;
      T.push({t:'A',n:n??1,m:mm||0,u:uu||'',ap,wlk,a:x.a,b:R[j-1].b});wlk=0;i=j;continue}
    if(DUZY.test(r)||MALY.test(r)||SREDNI.test(r)){wlk=DUZY.test(r)?1.3:MALY.test(r)?.7:0;i++;continue}
    if(PRZYIM.test(r)&&R[i+1]&&POSILEK.test(R[i+1].r)||WYP.test(r)){T.push({...x,t:'f'});i++;continue}
    if(r==='i'){T.push({...x,t:'i'});i++;continue}
    if(PRZYIM.test(r)){T.push({...x,t:'p'});i++;continue}
    T.push({...x,t:'w',s:stem(r),opc:OPC.test(r),bez:prev?.t==='p'&&prev.r==='bez',wlk,
      // „z masłem” dokłada produkt (narzędnik), „z kurczaka” mówi, z czego jest poprzedni; bez ogonków „z szynka” rozstrzyga potem lista nazw
      nar:/(ą|em|ami|mi|ym|im)$/.test(x.o)?1:!ogonki&&/a$/.test(x.o)?.7:0});wlk=0;i++}
  for(const x of T)if(x.t==='w'&&!x.s)x.s=x.r;
  // „jajecznica z trzech jajek”: jajka mówią, ile jest jajecznicy, nie są osobnym produktem
  for(let i=1;i+1<T.length;i++)if(T[i].t==='A'&&!T[i].m&&!T[i].u&&T[i-1].t==='p'&&T[i+1].s==='jajk'){let k=i-2;while(k>=0&&k>i-6&&(T[k].t==='w'||T[k].t==='p')&&!/^(jajecznic|omlet)/.test(T[k].s||''))k--;
    if(k>=0&&/^(jajecznic|omlet)/.test(T[k].s||'')){T[k].ile={...T[i],u:'jajko',b:T[i+1].b};T.splice(i-1,3)}}
  // „dwie kromki z masłem”: kromka bez chleba to chleb
  for(let i=0;i<T.length;i++)if(T[i].u==='kromka'&&T[i+1]?.t!=='w'&&T[i-1]?.t!=='w')T.splice(i+1,0,{t:'w',r:'chleba',s:'chleb',a:T[i].a,b:T[i].b,nar:0});
  // „30 g białka” to odżywka, „trzy białka” i „białko jajka” to jajko
  T.forEach((t,i)=>{if(t.s==='bialk'&&T[i+1]?.s!=='jajk'&&!(T[i-1]?.t==='A'&&!T[i-1].m&&!T[i-1].u))t.s='odzywk'});
  return T}

/* ---------- indeks kandydatów ----------
   Kara za słowo nazwy, którego nie było w zdaniu: przymiotnik bez znaczenia prawie nic, reszta tyle, żeby „ser” wolał ser żółty od sera z kminkiem,
   a „masło” nigdy nie znaczyło orzechowego, nawet gdy to ono jest w ostatnio jedzonych. */
const LEKKIE=/^(such|gotowan|surow|pieczon|bial|natural|czarn|pszenn|drobiow|jasn|swiez|domow|kajzerk|smazon|wpc|\d.*%)$/;
const ZMIENIA=/^(orzechow|kokosow|migdalow|owsian|sojow|ryzow|proszk|light|lekk|topion|bezalkoholow|bezglutenow|suszon|wegetarian|wegansk|preparowan|slonecznikow|czekoladow|truskawkow|owocow|waniliow|tart|zapiekan|kandyzowan|bzu)$/;
const SMAK=/^(light|lekk|truskawkow|owocow|waniliow|czekoladow|tart)$/; // jedzony co dzień skyr waniliowy to dla tej osoby po prostu „skyr”
const GLOWA=/^(zup|kotlet|kasz|filet|piers)$/; // „pomidorowa”, „schabowy”, „gryczana”: rzeczownik w mowie wypada
const GOLE=/^(zup|filet|kotlet|sos|krem|napoj|ciast|stek)$/; // samo w sobie nie mówi, co to jest: „zupa krem z dyni”, „filet z łososia”
const STAN=/(^| )(such|ugotowan|surow|pieczon)[a-z]*/,STANS=/^(such|gotowan|surow|pieczon|smazon|grillowan)$/;
/* co znaczy samo słowo: przy tych wzorcach nie szkodzi, że reszta nazwy nie padła */
const DOM=[['kurczak',/^(piers|filet|poledwiczki).*kurczak(?!.*(panier|skora))/],['indyk',/^(piers|filet).*indyk/],['ryz',/^ryz bialy (such|ugot)/],['kasz',/^kasza gryczana/],['makaron',/^makaron (such|ugot)/],['orzech',/^orzechy wloskie$/],['platk',/^platki owsiane/],
  ['tunczyk',/^tunczyk w sosie wl/],['ser',/^ser zolty gouda/],['kaka',/^kakao na mleku/],['jajecznic',/^jajecznica na masle/],['ziemniak',/^ziemniaki$/],['mlek',/^mleko 2%/],['schabow',/^kotlet schabowy pan/],['mielon',/^kotlet mielony/],['cola',/^cola$/]];
/* słowa, których nie ma w nazwie, a ludzie ich używają */
const INACZEJ=[[/^kawa z mlekiem$/,['latt','cappuccin'],20,.16],[/^borowki$/,['jagod']],[/^chleb tostowy/,['tost']],[/^odzywka bialkowa/,['szejk','wpc']],[/^koktajl/,['szejk']],[/^szynka drobiowa/,['wedlin']],[/^dzem/,['konfitur']],[/^ciastka/,['ciasteczk']],[/^ciasteczka/,['ciastk']],[/^kotlet schabowy/,['schab']]];
const DOMS=new Set(DOM.map(x=>x[0])),zDom=(c,s,k)=>c.dom?.includes(s)?1:DOMS.has(s)&&!k&&(c.f.rc||c.f.fav)?2:0; // z historii wystarczy, że słowo jest głową nazwy
const slowa=s=>s.replace(/(\d),(\d)/g,'$1.$2').match(/\d+(?:\.\d+)?%|[a-z]+/g)||[];
export function indeks(kandydaci){
  if(kandydaci&&kandydaci.post)return kandydaci;
  const post=new Map,rody=new Map,glowy=new Set,L=kandydaci.length;
  kandydaci.forEach((f,i)=>{const n=nz(f.name),gl=n.replace(/\([^)]*\)/g,' '),c={f,n,i,P:0,spoj:/ i /.test(n),kg:0,kol:.05*i/L+(f.rc?-.2:f.fav?-.1:0),dom:null,stan:STAN.test(gl)};
    let k=0,po=0;
    const add=(r,kara,rdzen)=>{const s=stem(r),x={c,k:k++,r,kara,rdzen};c.P+=kara;post.has(s)?post.get(s).push(x):post.set(s,[x])};
    for(const r of slowa(gl)){if(r==='i'||r==='po'||r==='o')continue;if(PRZYIM.test(r)||r==='do'){po=1;continue}
      const s=stem(r),pierwsze=!k;if(pierwsze){glowy.add(r);c.kg=GLOWA.test(s)?.12:.4}
      add(r,LEKKIE.test(s)||r.length<2?.03:ZMIENIA.test(s)&&!(f.rc&&SMAK.test(s))?.4:pierwsze?c.kg:po?f.rc?.08:.16:.12,!po||LEKKIE.test(s)?1:0)}
    for(const p of n.match(/\([^)]*\)/g)||[])for(const r of slowa(p))if(!PRZYIM.test(r)&&r.length>2)add(r,.01,0);
    for(const[re,ss,k=0,kara=c.kg]of INACZEJ)if(re.test(gl))for(const s of ss)(post.get(s)||post.set(s,[]).get(s)).push({c,k,r:s,kara,rdzen:1});
    for(const[s,re]of DOM)if(re.test(gl))(c.dom||(c.dom=[])).push(s);
    if(c.stan&&!f.rc){const rod=gl.replace(STAN,'').trim();rody.has(rod)?rody.get(rod).push(c):rody.set(rod,[c])}});
  return{post,rody,glowy,voc:[...post.keys()].filter(s=>s.length>=4)}}
const pamiec=new WeakMap;
const ix=k=>k.post?k:pamiec.get(k)||(pamiec.set(k,indeks(k)),pamiec.get(k));

/* literówka o jeden znak (dyktowanie też je robi); dopiero gdy słowa nie ma w słowniku */
function blisko(a,b){const d=a.length-b.length;if(d>1||d<-1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;return d>0?a.slice(i+1)===b.slice(i):d<0?a.slice(i)===b.slice(i+1):a.slice(i+1)===b.slice(i+1)}
function trafienia(t,J){
  if(t.traf!==undefined)return t.traf;const m=new Map;
  const wez=(s,sila,lit)=>{for(const x of J.post.get(s)||[]){
    const krotkie=t.r.length<=3&&s===stem(t.r)&&x.r!==t.r&&!SYN[t.r]&&!/%/.test(t.r);if(krotkie)continue; // trzy litery to za mało na zgadywanie odmiany
    const v=(x.r===t.r?1:sila)+x.kara,y=m.get(x.c);if(!y||y.v<v)m.set(x.c,{v,kara:x.kara,k:x.k,rdzen:x.rdzen,lit})}};
  wez(t.s,.97,0);
  if(!m.size&&t.s.length>=6&&!/%/.test(t.s))for(const s of J.voc)if(s[0]===t.s[0]&&blisko(t.s,s))wez(s,.75,1);
  return t.traf=m.size?m:null}

/* wszystkie produkty zaczynające się w kawałku s: [koniec, kandydat, punkty, ...] */
function odcinki(T,s,J){
  const out=[];let A=null,przy=0,ii=0,ile=0,op=0;
  for(let j=s;j<T.length&&ile<7;j++){const t=T[j];
    if(t.t==='p'){przy=1;continue}if(t.t==='i'){ii=1;continue}if(t.t!=='w')break;
    let m=trafienia(t,J),B=new Map;if(m&&t.bez)m=new Map([...m].filter(([c])=>/ bez /.test(c.n)));
    if(m)if(!A)for(const[c,x]of m)B.set(c,{v:x.v,kara:x.kara,b:1<<x.k,rdzen:x.rdzen,tr:!x.k||!LEKKIE.test(t.s),pz:!x.rdzen,lit:x.lit,dom:zDom(c,t.s,x.k)});
      else for(const[c,y]of A){const x=m.get(c);if(x&&!(y.b&1<<x.k))B.set(c,{v:y.v+x.v,kara:y.kara+x.kara,b:y.b|1<<x.k,rdzen:y.rdzen|x.rdzen,tr:y.tr||!x.k||!LEKKIE.test(t.s),pz:y.pz,lit:y.lit|x.lit,zw:x.rdzen?y.zw:1,dom:y.dom||zDom(c,t.s,x.k)})}
    if(!B.size){if(t.opc&&A){op+=.05;continue}break}
    A=B;ile++;let b=null;const wsz=[];
    for(const[c,y]of A){if(!y.tr||!y.rdzen&&!y.dom||ii&&!c.spoj||y.lit&&ile<2&&!(y.b&1))continue;
      // samo „kurczak” to pierś z kurczaka, więc nieobecna głowa nazwy nic nie kosztuje
      const p=y.v-(y.dom===1&&ile<2?y.kara:c.P)-c.kol-op+(y.dom?.25+(y.b&1||ile<2?0:c.kg):0)-(y.rdzen&&y.zw&&!przy?.3:0)-(y.pz&&y.rdzen&&!y.dom?.4:0),w={c,p,y};wsz.push(w);if(!b||p>b.p)b=w}
    if(b&&ile<2&&b.p<.55)b=null; // samo „owoce” to nie owoce kandyzowane
    if(b)out.push({j:j+1,c:b.c,p:b.p,reszta:b.c.P-b.y.kara,ile,lit:b.y.lit,dom:b.y.dom,glowa:b.y.b&1,lekka:b.c.kg<.4,wsz})}
  return out}

export function zdanie(tekst,kandydaci){
  const J=ix(kandydaci),T=kawalki(tekst),N=T.length,memo=new Map,od=[];
  for(const t of T)if(t.nar===.7&&!J.glowy.has(t.r))t.nar=0; // „z szynka” to mianownik bez ogonka, „z kurczaka” na pewno dopełniacz
  const nom=t=>t&&t.t==='w'&&J.glowy.has(t.r),dop=t=>t&&t.t==='w'&&!nom(t)&&!!trafienia(t,J);
  const szt=a=>!a.m&&(!a.u&&a.n<=15||a.u==='trochę');
  /* m: 0 nic, 1 czeka ilość z kawałka a, 2 tuż za produktem bez ilości, 4 tuż za produktem z ilością, 3 i 5 to samo po przyimku.
     d: czy ilości stoją przed produktem (1), czy po nim (2); ludzie mówią konsekwentnie, więc zmiana kosztuje. */
  function f(i,m,d,a){
    const key=i*20+m*3+d;if(memo.has(key))return memo.get(key);
    let best={v:-1e9};const zgub=m===1?-1:0,gub=m===1?{brak:a,a:-1}:null,daj=(k,v,co)=>{if(k.v+v>best.v)best={v:k.v+v,co,dalej:k}};
    if(i>=N)best={v:zgub,co:gub};
    else{const t=T[i];
      if(t.t==='|'){daj(f(i+1,0,d),zgub,gub);if(m===2&&T[i+1]?.t==='A'&&(!T[i+2]||/[|i]/.test(T[i+2].t)))daj(f(i+1,2,d),-.2)}
      else if(t.t==='i')daj(f(i+1,0,d),zgub,gub);
      else if(t.t==='f')daj(f(i+1,m===1?1:0,d,a),0);
      else if(t.t==='p')m===1?daj(f(i+1,1,d,a),-.5):daj(f(i+1,m===2?3:m===4?5:0,d),0);
      else if(t.t==='A'){
        if(m===2){const nx=T[i+1],s=szt(t);daj(f(i+1,4,s?d:2),s?nx&&nx.t==='w'?-.35:-.05:-(d===1?t.u?.1:.3:0)-(dop(nx)?.25:0),{po:i})}
        daj(f(i+1,1,d,i),zgub,gub)}
      else{
        const przym=(PRZYM.test(t.r)||STANS.test(t.s))&&!nom(t),dolacz=(m===2||m===4)&&przym||(m===3||m===5)&&!t.nar;
        const nx=T[i+1],etyk=GOLE.test(t.s)&&(nx?.t==='w'&&!!trafienia(nx,J)||t.s!=='zup'&&nx?.t==='p'&&nx.r[0]==='z'&&T[i+2]?.t==='w'&&!T[i+2].nar&&!!trafienia(T[i+2],J));
        if(etyk)daj(f(i+1,m,d,a),-.05);
        daj(f(i+1,dolacz?m===3?2:m===5?4:m:0,d),t.bez||t.opc?-.05:dolacz&&STANS.test(t.s)?-.1:-.55,t.bez||t.opc&&m!==1?null:{brak:i,dolacz,a:m===1?a:-1});
        const pr=T[i-1]?.t==='p'?T[i-1].r:'',z=t.bez?-2:pr[0]==='z'&&i>1?t.nar===1||T[i-2].t==='A'?0:t.nar?-.15:T[i-2].s==='zup'?-1.4:-.5:pr[0]==='w'?-.3:0;
        for(const o of t.opc&&pr?[]:od[i]||(od[i]=odcinki(T,i,J))){if(etyk&&o.ile<2&&!o.dom&&!o.c.f.rc)continue;let v=o.p-.3+z-(przym&&!o.glowa&&!o.dom&&!o.lekka?m===2||m===4?1:.5:0)-(STANS.test(t.s)&&(m===2||m===4)?.3:0)-(o.ile<2&&!o.dom&&GOLE.test(t.s)?.4:0),nd=d; // „skyr waniliowy” to nie skyr i wafle waniliowe
          if(m===1&&!szt(T[a])){v-=(d===2?T[a].u?.1:.3:0)+(nom(t)?T[a].u||T[a].m?.45:.15:0);nd=1}
          daj(f(o.j,m===1?4:2,nd),v,{prod:o,i,a:m===1?a:-1})}}}
    memo.set(key,best);return best}
  const jedno=x=>odcinki(kawalki(x),0,J)[0]||null,out=[],W=[];let ost=null;
  for(let x=f(0,0,0);x;x=x.dalej)if(x.co){const c=x.co;
    if(c.prod)W.push(ost={o:c.prod,A:c.a>=0?T[c.a]:null,i:c.i,a:c.a>=0?T[c.a].a:T[c.i].a,b:T[c.prod.j-1].b});
    else if(c.po!==undefined){ost.A=T[c.po];ost.po=1;ost.b=T[c.po].b}
    else if(c.dolacz&&ost&&!ost.brak){const s=T[c.brak].s,k=STANS.test(s)&&ost.o.wsz.filter(x=>slowa(x.c.n).some(q=>stem(q)===s)).sort((x,y)=>y.p-x.p)[0]; // „ryż 100 g ugotowany”
      if(k)ost.o={...ost.o,c:k.c},ost.stan=1;else ost.obce=1;ost.b=T[c.brak].b}
    else{const t=T[c.brak],a=c.a>=0?T[c.a].a:t.a;if(ost&&ost.brak&&ost.do===c.brak&&c.a<0){ost.b=t.b;ost.do++}else W.push(ost={brak:1,a,b:t.b,do:c.brak+1})}}
  // „szejk z odżywki”: drugie słowo mówi to samo, więc to jeden produkt
  for(let i=1;i<W.length;i++){const x=W[i-1],y=W[i];if(!x.brak&&!y.brak&&x.o.c===y.o.c&&!(x.A&&y.A)&&T[y.i-1]?.t==='p'){x.A=x.A||y.A;x.b=y.b;W.splice(i--,1)}}
  // nagłówek posiłku nie jest osobnym produktem: „sałatka z pomidora i fety” to pomidor i feta, „kanapka z jajkiem i awokado” to kromka i dodatki
  const zawiera=x=>{const L=[];for(let k=x.i+1;k<x.o.j;){const o=T[k].t==='w'&&(od[k]||(od[k]=odcinki(T,k,J))).filter(o=>o.j<=x.o.j&&(o.glowa||o.dom)).pop();if(o){L.push({o,A:null,i:k,a:T[k].a,b:T[o.j-1].b});k=o.j}else k++}return L};
  for(let i=0;i<W.length;i++){const x=W[i];if(x.brak)continue;const s=T[x.i].s;let n=0;
    while(W[i+n+1]&&!T.slice(x.o.j,W[i+n+1].brak?0:W[i+n+1].i).some(t=>t.t==='|'||t.t==='f')&&!W[i+n+1].brak)n++;
    if(s==='owsiank'&&!x.A&&W.some(y=>!y.brak&&y.A&&T[y.i].s==='platk')||/^(salatk|surowk)$/.test(s)&&x.o.reszta>.1&&n>1)W.splice(i,1,...zawiera(x));
    else if(/^(szejk|koktajl)$/.test(s)&&n&&/^koktajl/.test(x.o.c.n)){const zB=s==='szejk'||/bialk|protein/.test(x.o.c.n)&&T.slice(x.i,x.o.j).some(t=>/^(bialkow|proteinow)/.test(t.s)),o=zB&&!W.some(y=>!y.brak&&/^odzywka/.test(y.o.c.n))&&jedno('odżywka');
      W.splice(i,1,...o?[{...x,o,b:T[x.i].b}]:[],...zawiera(x))}
    else if(s==='kanapk'&&x.o.reszta>.1&&n&&jedno('chleb'))W.splice(i,1,{...x,o:jedno('chleb'),A:x.A?{...x.A,u:'kromka'}:null,b:T[x.i].b},...zawiera(x))}
  // „skyr 150 migdały 20 miód 10”: goła mała liczba po produkcie to gramy, gdy inne też są w gramach albo rzecz nie ma sztuk
  const wGr=W.some(w=>w.A&&w.po&&!w.A.u&&!w.A.m&&w.A.n>15);
  for(const w of W)if(w.A&&w.po&&!w.A.u&&!w.A.m&&w.A.n>=(wGr?2:5)&&w.A.n<=15&&(wGr||!zTab(SZT,w.o.c.n)&&!w.o.c.f.units?.some(u=>u[0]==='szt.')))w.A={...w.A,m:1};
  for(const w of W){const txt=String(tekst).slice(w.a,w.b).trim(),gole=!w.brak&&w.o.ile<2&&!w.o.dom&&GOLE.test(T[w.i].s);if(w.brak||gole&&w.obce)out.push({brak:true,txt});else{const x=ilosc(w,T,J);if(gole&&!w.o.c.f.rc)x.sure=false;out.push({...x,txt})}}
  return out}

/* ---------- gramy ---------- */
const zTab=(L,n)=>{const x=L.find(x=>x[0]===''||x[0].test(n));return x?x[1]:undefined};
function ilosc(w,T,J){
  const S=T.slice(w.i,w.o.j).filter(t=>t.t==='w'),A=w.A||S.find(t=>t.ile)?.ile||null,wlk=A?.wlk||S.find(t=>t.wlk)?.wlk||1,gr=A?A.m?A.n*A.m:!A.u&&A.n>15?A.n:0:0;
  let c=w.o.c,sure=!w.o.lit&&!w.obce&&!A?.ap&&(w.o.glowa||w.o.dom||w.o.p>.8*w.o.ile);const znany=c.f.rc||c.f.fav;
  // bez historii nie wiadomo, czy ryż jest suchy, czy z garnka: kto podaje gramy, ten ważył, a waży się zwykle przed gotowaniem; bez gramów liczy się to, co na talerzu
  if(c.stan&&!znany&&!w.stan&&!S.some(t=>STANS.test(t.s))){sure=false;
    const rod=J.rody.get(c.n.replace(/\([^)]*\)/g,' ').replace(STAN,'').trim())||[],su=rod.find(x=>/ (such|surow)/.test(x.n)),got=rod.find(x=>/ (ugotowan|pieczon)/.test(x.n));
    c=(gr&&(gr<=120||!/ such/.test(su?.n||''))?su:got)||c}
  // drugi równie dobry kandydat o wyraźnie innej kaloryczności to zgadywanie
  if(!znany||w.o.wsz.some(x=>x.c!==w.o.c&&x.c.f.rc&&x.p>w.o.p-.05))if(!w.o.dom&&w.o.reszta>.04&&w.o.wsz.some(x=>x.p>w.o.p-.06&&Math.abs(x.c.f.kcal-c.f.kcal)>Math.max(25,.25*c.f.kcal)))sure=false;
  const f=c.f,n=c.n,wl=l=>f.units?.find(u=>u[0]===l)?.[1],brat=()=>w.o.wsz.filter(x=>!x.c.f.rc&&!x.c.f.fav).sort((x,y)=>y.p-x.p)[0]?.c.f.units?.find(u=>u[0]==='szt.')?.[1],
    // porcja z ostatniego razu to mogły być trzy jajka naraz, więc „dwa jajka” liczymy od wagi sztuki, choćby z produktu z wbudowanej listy
    szt=()=>{const x=zTab(SZT,n);return x===undefined?wl('szt.')||znany&&brat()||f.g:x||f.g};
  const porc=znany?f.g:zTab(PORC,n)||f.g||100;let g,k=1,jed='';
  if(!A)g=porc*wlk;
  else if(gr){g=gr;if(/ such/.test(n)&&g>150)sure=false}
  else if(A.u==='trochę'){g=porc>15?porc/2:porc;sure=false}
  else if(!A.u||A.u==='szt.'){k=A.n;jed='szt.';g=k*wlk*(/^chleb/.test(n)&&k<1?500:szt());if(/^chleb/.test(n))sure=false}
  else{k=A.n;jed=A.u==='jajko'?'':A.u;const u=wl(A.u)||zTab(WAGA[A.u],n);g=k*wlk*(u||(A.u==='talerz'||znany?f.g:porc));if(A.u==='jajko')k=1;
    if(/^(opak|kawa|puszka|woreczek|miska|talerz)/.test(A.u)&&!u&&!f.rc)sure=false}
  return{name:f.name,g:g<10?Math.round(g*10)/10:Math.round(g),kcal:f.kcal,p:f.p,f:f.f,c:f.c,n:k,jed,sure:!!sure}}

/* Czy pole ma pokazać listę do dodania obok zwykłego szukania. Dwa produkty bez żadnego sygnału („jogurt truskawka”, „tortilla z kurczakiem”)
   to dalej szukanie jednego; sygnałem jest ilość, „i”, przecinek, „zjadłem” albo trzeci produkt.
   0: szukanie, 1: posiłek, chyba że jest produkt o takiej nazwie („pizza cztery sery”), 2: posiłek, bo części rozdziela „i” albo przecinek. */
export function posilek(tekst,wynik){
  /* „kotlet z ziemniakami”: dwa znane produkty, a drugi w narzędniku, więc dołożony („sok z pomarańczy” to jeden). Zupy, ciasta, placki i sosy mówią po „z”, jakie są. */
  const zDod=(T,w)=>T.some((t,i)=>i&&t.t==='w'&&t.nar&&T[i-1].t==='p'&&/^ze?$/.test(T[i-1].r))&&!/^(zup|ciast|plac|sos)/.test(nz(w[0].name));
  const T=kawalki(tekst),P=wynik.filter(x=>!x.brak).length,B=wynik.length-P,i=T.some(t=>t.t==='i'||t.t==='|'),tak=x=>x?P>1&&i?2:1:0;if(!P)return 0;
  if(T.some(t=>t.t==='A'))return tak(P>B||P>1);
  if(T.some(t=>t.t==='f'&&/^(z?jad|wypi|pil|mial)/.test(t.r)))return tak(P>=B);
  return tak(P>2&&P>B||P>1&&P>B&&T.some(t=>t.t==='|')||P>1&&!B&&(i||T.some(t=>t.t==='f'))||P===2&&!B&&zDod(T,wynik))} // z przecinkiem wystarczą dwa znane produkty na jeden nieznany
