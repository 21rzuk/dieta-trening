/* Szukanie produktu po nazwie: jaka kolejność, gdy piszesz w „Dodaj”. Bez DOM. Test: tests/szukaj.js.
   szukaj(tekst, {moje, BASE, L}) -> {L: do 60 produktów, typo: czy to tylko podobne nazwy}
   moje: kupione, ulubione, własne i ostatnio jedzone, już w swojej kolejności. BASE: lista podstawowa. L: duża baza (n = nazwa bez ogonków z polskimi słowami).
   Słowo pasuje dosłownie (kawałek nazwy) albo odmienione: „mleka”, „kanapkę z szynką”. Najpierw to, czym produkt JEST (słowo na początku nazwy),
   potem to, co ma w środku: „ser” to ser żółty, nie serek i nie bułka z serem. */
import {nz} from './util.js?v=1.45.0';
import {typoAlts,vocab} from './foods.js?v=1.45.0';
import {stem,zdrob} from './zdanie.js?v=1.45.0';

const MALE=/^(z|ze|w|we|na|do|i)$/,klucz=q=>q.split(/\s+/).filter(w=>w&&!MALE.test(w)).map(stem).join(' ');
/* Jak się mówi, a jak jest w bazie. Całe zapytanie po rdzeniach słów, więc odmiana nie szkodzi. Po prawej początek nazwy, która ma być pierwsza. */
const MOWA=Object.fromEntries(Object.entries({'kurczak':'piers z kurczaka','filet z kurczaka':'piers z kurczaka','piers z indyka':'filet z indyka','indyk':'filet z indyka','ser':'ser zolty','bialy ser':'twarog poltlusty','ser bialy':'twarog poltlusty',
  'mielony':'kotlet mielony','schabowy':'kotlet schabowy','schaboszczak':'kotlet schabowy','ruskie':'pierogi ruskie','pomidorowka':'zupa pomidorowa','pomidorowa':'zupa pomidorowa','pomidorowa z makaronem':'zupa pomidorowa','pomidorowa z ryzem':'zupa pomidorowa z ryzem','paluszki':'paluszki slone','kielbasa':'kielbasa slaska','kielbaski':'kielbasa slaska','fasolowa':'fasolowka','zupa fasolowa':'fasolowka','grochowa':'grochowka','zupa grochowa':'grochowka','zupa z fasoli':'fasolowka','zupa mleczna':'zupa mleczna z makaronem','penne arrabiata':'makaron z sosem pomidorowym','makaron arrabiata':'makaron z sosem pomidorowym','spaghetti napoli':'makaron z sosem pomidorowym','zupa dyniowa':'krem z dyni','dyniowa':'krem z dyni','zupa z dyni':'krem z dyni',
  'ogorkowa':'zupa ogorkowa','ogorkowka':'zupa ogorkowa','grzybowa':'zupa grzybowa','rosolek':'rosol','jajko gotowane':'jajko na twardo','jajko na miekko':'jajko na twardo','jajka na miekko':'jajko na twardo','jajko smazone':'jajko sadzone','kawusia':'kawa czarna','szejk':'koktajl bananowy','fryty':'frytki','browar':'piwo jasne',...Object.fromEntries('zubr tyskie lech perla okocim warka tatra kasztelan specjal wojak corona carlsberg zywiec lomza'.split(' ').map(x=>[x,'piwo jasne'])),'smazone jajko':'jajko sadzone','smazone jajka':'jajko sadzone','hotdog':'hot dog',
  'buleczka':'bulka','pyry':'ziemniaki','avocado':'awokado','bekon':'boczek wedzony','placuszki':'racuchy','placuszki z jablkami':'racuchy','placki z jablkami':'racuchy','schab':'schab wieprzowy','koperek':'koperek','lazania':'lasagne','czipsy':'chipsy','hamburger':'burger wolowy','whey':'odzywka bialkowa','vinaigrette':'sos winegret','sos vinaigrette':'sos winegret','winegret':'sos winegret','platki migdalowe':'migdaly blanszowane','kotlet sojowy':'kotlet sojowy panierowany','latte':'kawa latte','biala kawa':'kawa z mlekiem','kawa biala':'kawa z mlekiem','kawa mleczna':'kawa z mlekiem','mleczna kawa':'kawa z mlekiem','mala czarna':'kawa czarna','duza czarna':'kawa czarna','slodka herbata':'herbata z cukrem','herbata slodka':'herbata z cukrem','slodzona herbata':'herbata z cukrem','herbata slodzona':'herbata z cukrem','slodka bulka':'drozdzowka','bulka slodka':'drozdzowka',
  'margarita':'pizza margherita','pizza margarita':'pizza margherita','margaritta':'pizza margherita','pizza margaritta':'pizza margherita','drink':'drink z wodka i cola','drinki':'drink z wodka i cola','drinka':'drink z wodka i cola','gin tonic':'gin z tonikiem','gin & tonic':'gin z tonikiem','gin and tonic':'gin z tonikiem','shot':'wodka','shoty':'wodka','szot':'wodka','szoty':'wodka','baileys':'likier kawowy ze smietanka','burbon':'whisky','bourbon':'whisky','brandy':'koniak','cognac':'koniak','jagermeister':'likier ziolowy','jager':'likier ziolowy','malibu':'likier kokosowy','bloody mary':'krwawa mary','wino musujace':'prosecco','ciasto':'ciasto z owocami','kanapka':'kanapka z szynka i serem','kanapki':'kanapka z szynka i serem','babka z ziemniakow':'babka ziemniaczana','kugel':'babka ziemniaczana',
  'zur':'zurek','zapieksa':'zapiekanka','frytasy':'frytki','cycki z kurczaka':'piers z kurczaka','kurak':'piers z kurczaka','kurczak z rozna':'kurczak pieczony','pol kurczaka z rozna':'kurczak pieczony','palka z kurczaka':'podudzie z kurczaka ze skora pieczone','palka kurczaka':'podudzie z kurczaka ze skora pieczone','paleczki z kurczaka':'podudzie z kurczaka ze skora pieczone','kluchy':'kluski slaskie','kluseczki':'kluski slaskie','pampuchy':'kluski na parze','parowance':'kluski na parze','szagowki':'kopytka','kielbacha':'kielbasa slaska','ogoras':'ogorek','grule':'ziemniaki','gzik':'twarozek ze szczypiorkiem','gzika':'twarozek ze szczypiorkiem','kaszka':'kasza manna na mleku','chinszczyzna':'kurczak po chinsku','koktajl owocowy':'koktajl truskawkowy','szejk owocowy':'koktajl truskawkowy','koleslaw':'surowka z kapusty (coleslaw)','kaszanka z grilla':'kaszanka','kebab na talerzu':'kebab z frytkami','talerz kebaba':'kebab z frytkami','kebab talerz':'kebab z frytkami','kapucino':'cappuccino','carbonara':'makaron carbonara','spaghetti carbonara':'makaron carbonara','makaron z sosem carbonara':'makaron carbonara','spaghetti z sosem carbonara':'makaron carbonara','penne carbonara':'makaron carbonara','bolognese':'spaghetti bolognese','makaron bolognese':'spaghetti bolognese','makaron z sosem bolonskim':'spaghetti bolognese','makaron po bolonsku':'spaghetti bolognese','spaghetti po bolonsku':'spaghetti bolognese','whopper':'burger wolowy','izotonik':'napoj izotoniczny','energetyk':'napoj energetyczny','caprese':'salatka caprese','ryba z frytkami':'fish and chips',
  'szampan':'prosecco','strucla':'makowiec','strucla z makiem':'makowiec','strucla makowa':'makowiec','ciasto z makiem':'makowiec','czekoladki':'cukierki w czekoladzie','praliny':'cukierki w czekoladzie','grzaniec':'grzane wino','szuba':'salatka sledziowa','sledz pod szuba':'salatka sledziowa','sledz pod pierzynka':'salatka sledziowa','makielki':'kluski z makiem','makowki':'kluski z makiem','kulebiak':'paszteciki z kapusta','galareta':'nozki wieprzowe gotowane','galareta z kurczaka':'tymbaliki','galaretka z kurczaka':'tymbaliki','galaretka drobiowa':'tymbaliki','kurczak w galarecie':'tymbaliki','ryba w galarecie':'karp w galarecie','bakalie':'mieszanka studencka','nalewka':'wodka smakowa','rolada slaska':'zrazy wolowe','kapusta wigilijna':'kapusta z grzybami','kompot wigilijny':'kompot z suszu','kompot z suszonych owocow':'kompot z suszu','strudel z jablkami':'strudel jablkowy','udko z kaczki':'udko kacze pieczone','noga z kaczki':'udko kacze pieczone','dorsz smazony':'ryba smazona w panierce','smazony dorsz':'ryba smazona w panierce','ocet':'ocet spirytusowy','chinczyk':'kurczak po chinsku','kremowka':'napoleonka','moussaka':'musaka','frappe':'kawa mrozona latte','placek po cygansku':'placek po wegiersku','kung pao':'kurczak gong bao','kurczak kung pao':'kurczak gong bao','aperol':'aperol spritz','tarta owocowa':'tarta z owocami','tarta z truskawkami':'tarta z owocami','tarta z malinami':'tarta z owocami','ciasto drozdzowe':'drozdzowka z kruszonka','ciasto drozdzowe z kruszonka':'drozdzowka z kruszonka','placek drozdzowy':'drozdzowka z kruszonka','bulka z jagodami':'jagodzianka','oponki':'oponki serowe','owoce':'owoce mieszane','risotto z pieczarkami':'risotto z grzybami','penne z pesto':'makaron z pesto','spaghetti z pesto':'makaron z pesto','makaron z zielonym pesto':'makaron z pesto','taco':'tacos z wolowina','dahl':'dal z soczewicy','jagodzianki':'jagodzianka','obwarzanek krakowski':'obwarzanek'}).map(([a,b])=>[klucz(a),b]));

/* Nazwy z jednej listy i pamięć, które pozycje mają dane słowo albo jego odmianę. W długim zdaniu z każdą literą zmienia się tylko ostatnie słowo,
   więc resztę bierzemy z pamięci, zamiast co literę czytać całą bazę. */
const spisy=new WeakMap;
function spis(T,nazwa){let s=spisy.get(T);if(s)return s;const N=T.map(nazwa),gdzie=new Map,pam=new Map; // gdzie: słowo -> numery pozycji
  N.forEach((n,i)=>{for(const x of n.split(/[^a-z0-9,%]+/))if(/^[a-z]{3,}$/.test(x)){const a=gdzie.get(x);if(a)a.push(i);else gdzie.set(x,[i])}});
  s={N,ma(w,odm){const k=w+' '+[...odm].join(' ');let b=pam.get(k);if(b)pam.delete(k);else{b=new Uint8Array(N.length);for(let i=0;i<N.length;i++)if(N[i].includes(w))b[i]=1;for(const x of odm)for(const i of gdzie.get(x)||[])b[i]=1;
    if(pam.size>99)pam.delete(pam.keys().next().value)}pam.set(k,b);return b}};spisy.set(T,s);return s}
const spisB=BASE=>spis(BASE,f=>nz(f.name)),spisL=L=>spis(L,f=>f.n),BEZ=new Set;

const glowy=new WeakMap; // produkt -> słowa nazwy bez marki
const slowa=f=>{let x=glowy.get(f);if(!x){const n=(f.n||nz(f.name)).replace(/\([^)]*\)?/g,' ');x=n.split(/[^a-z0-9,%]+/).filter(Boolean);glowy.set(f,x)}return x};
/* „pepsi”, „lion”, „knoppers”: sama marka to zwykła odmiana, a nie „Pepsi Max Soda Mix”. Nazwa bez nawiasu, wielkości opakowania i słowa „classic”; z kilku takich odpada ta o kaloriach daleko od reszty (Pepsi z 2 kcal to pewnie zero). */
const ROZM=/\([^)]*\)?|(^| )\d+([.,]\d+)? ?(x|szt|er|st|g|gr|kg|ml|cl|l)?(?![a-z0-9%.,])|\b(puszka|butelka|classic|klasyczn[a-z]*|original|oryginaln[a-z]*)\b/g,sama=n=>{const x=nz(n).replace(ROZM,' ');return/(?![a-z])\p{L}|%/u.test(x)?'':x.replace(/[^a-z0-9]+/g,' ').trim()},mediana=l=>l.sort((a,b)=>a-b)[l.length>>1];
const listy=new WeakMap;let R={formy:new Map,wsz:new Set,pod:new Map,sl:''}; // formy: rdzeń -> słowa z nazw, wsz: te słowa, pod: słowo z literówką -> o które mogło chodzić; liczone raz dla każdej listy
export function rdzenie(BASE,L){const x=listy.get(L||BASE);if(x){R=x;return}const wsz=new Set,formy=new Map;for(const f of BASE)for(const w of nz(f.name).split(/[^a-z]+/))if(w.length>2)wsz.add(w);if(L)for(const f of L)for(const w of f.n.split(/[^a-z]+/))if(w.length>2)wsz.add(w);
  for(const w of wsz){const s=stem(w),a=formy.get(s);if(a)a.push(w);else formy.set(s,[w])}spisB(BASE);if(L)spisL(L);listy.set(L||BASE,R={formy,wsz,pod:new Map,sl:''})}

/* Gdy całe zdanie nic nie znajduje, odpadają słowa, które nie mówią, co to za jedzenie: gdzie, z kim, kiedy i ile („pierogi u babci”). Póki coś pasuje
   do wszystkich słów, zostają: „kotlet domowy” albo „kanapka z kurczakiem” nie tracą sensu. Na końcu wystarczy samo jedzenie z początku. */
const DOPISEK=/^(u|od|po|przy|dla|babc|mam|ciot|cioc|tesc|dziad|tat|zon|maz|kolez|koleg|sasiad|prac|biur|biurz|szkol|dom|domow|miasto|miesci|miast|restauracj|knajp|bar|wynos|spacer|wycieczk|imprez|obiad|sniadan|kolacj|lunch|deser|przekask|wczoraj|wczorajsz|dzis|dzisiaj|jutro|rano|wieczor|resztk|kawal|kawalek|kawalk|porcj|talerz|misk|miseczk|kubek|kubk|szklan|szklank|kromk|garsc|lyzk|lyzeczk|plaster|plastr|sztuk|puszk|butelk|duz|mal|sredn|spor|ciepl|zimn|goracy|gorac|swiez|pyszn|dobr|zwykl|swiateczn|wigilijn|noworoczn|jeden|dwa|dwie|dwoch|trzy|trzech|troche|troch)$/;
/* „baton mars”, „wafelek prince polo”: to słowo mówi tylko, co to jest, a produkt w bazie nazywa się samą marką. „Grecki jogurt” i „gorzka czekolada” są na liście podstawowej, więc marki się nie szuka */
const RODZAJ=/^(baton(ik)?|wafel(ek)?|cukierki?|czekolad[ae]|ciast(ko|ka)|chipsy|czipsy|chrupki|napoj|energetyk|woda|lody?|guma|sok|platki)$/;
function marka(W,o){const b=RODZAJ.test(W[0])?W.slice(1):RODZAJ.test(W[W.length-1])?W.slice(0,-1):[],q=b.join(' '),r=q.length>2&&szukajW(q,{...o,dosl:1});return r&&r.L.length&&sama(r.L[0].name)===q?r:null}
function szukajD(raw,o){const w=szukajW(raw,o),W=nz(raw).trim().split(/\s+/).filter(Boolean);if(W.length<2||w.s<21)return w; // s: jak dobre jest pierwsze trafienie, 20 to całe słowo na początku nazwy z listy podstawowej („mąka”), 20.5 sam początek słowa („mak” w „makaron”)
  const m=(w.typo||w.L.every(f=>f.n))&&marka(W,o);if(m)return{L:[...new Set([...m.L.slice(0,5),...(w.typo?[]:w.L),...m.L])].slice(0,o.ile||60),typo:false,s:m.s};
  const a=W.filter(x=>!MALE.test(x)&&!DOPISEK.test(x)&&!DOPISEK.test(stem(x))&&!/^\d+$/.test(x)),x=a.length&&a.length<W.length?szukajW(a.join(' '),o):null;
  if(x&&x.s<33)return{L:[...new Set([...x.L.slice(0,3),...(w.typo?[]:w.L),...x.L])].slice(0,o.ile||60),typo:false,s:x.s};
  if(w.L.length)return w;
  for(let i=a.length-1;i>0;i--){const y=szukajW(a.slice(0,i).join(' '),o);if(y.s<33)return{L:y.L,typo:false,s:34}}
  return!w.L.length&&x?x:w}

/* „kotlecik z ziemniaczkami”, „kawka”, „zupka pomidorowa”: gdy nic nie jest pewne, zdrobnienie zamienia się na zwykłe słowo z listy podstawowej.
   Najpierw tylko słowa, których na niej nie ma („Soczek Kubuś” z dużej bazy nie przeszkadza), potem także te z środka nazw („ptasie mleczko”). */
let podst=null,podstB=null; // rdzeń -> [słowo z listy podstawowej, czy zaczyna nazwę]
const zwykle=(raw,B)=>{if(podstB!==B){podstB=B;podst=new Map;for(const f of B)nz(f.name).split(/[^a-z]+/).forEach((w,i)=>{if(w.length<3)return;const s=stem(w),x=podst.get(s);if(!x||!i&&!x[1]||!i===x[1]&&w.length<x[0].length)podst.set(s,[w,!i])})}
  const W=nz(raw).trim().split(/\s+/),Z=W.map(w=>{if(w.length<4||!/^[a-z]+$/.test(w))return'';return(zdrob(w).map(z=>podst.get(z)).find(x=>x?.[1])||[''])[0]}),
    x=W.join(' ');return[...new Set([W.map((w,i)=>podst.has(stem(w))?w:Z[i]||w).join(' '),W.map((w,i)=>Z[i]||w).join(' ')])].filter(q=>q!==x)};
export function szukaj(raw,o){const Q=zwykle(raw,o.BASE);if(!Q.length)return szukajD(raw,o);
  const d={...o,dosl:1},w=szukajD(raw,d);if(w.s<23)return w; // „serek”, „kawka zbożowa”: nazwa z listy, więc bez zamiany; dosl: bez kosztownego szukania literówek
  let b=null;for(const q of Q){const y=szukajD(q,d);if(y.L.length&&y.s<(b||w).s||y.L.length&&!(b||w).L.length)b=y}
  return b?{L:[...new Set([...b.L.slice(0,3),...(w.s<33?w.L:[]),...b.L])].slice(0,o.ile||60),typo:false,s:b.s}:szukajD(raw,o)}

function szukajW(raw,{moje=[],BASE,L=null,ile=60,dosl=0}){
  const q=nz(raw).trim().replace(/\bkeczup/,'ketchup').replace(/\b(mc) (?!d)/,'$1').replace(/\b(7 up|7 days|4 move|3 bit)/,x=>x.replace(' ','')),all=q.split(/\s+/).filter(Boolean),tre=all.filter(w=>!MALE.test(w)),ws=tre.length?tre:all;if(!ws.length)return{L:[],typo:false};
  if(ws.some(w=>w.length>2))rdzenie(BASE,L);
  // inne formy tego samego słowa; krótkich i liczb nie odmieniamy
  const inne=ws.map(w=>w.length<3||!/^[a-z]+$/.test(w)?[]:(R.formy.get(stem(w))||[]).filter(x=>!x.startsWith(w)&&x.startsWith(w.slice(0,2)))); // „pepsi” to nie „cola”, choć w zdaniu o posiłku tak
  const r=przejdz(q,ws,inne,moje,BASE,L,MOWA[klucz(q)]||'',ile),wez=l=>l.map(x=>x[2]);if(r.length&&r[0][0]<33||dosl)return{L:wez(r),typo:false,s:r[0]?.[0]};
  // nic albo słowo tylko w środku cudzych nazw („ryrz”): słowa bez trafień zamieniamy na podobne, a gdy to nie pomoże, wszystkie
  const moich=moje.map(f=>nz(f.name)),slo=vocab(moich),sl=slo.join(' ');let W=null;if(R.sl!==sl){R.sl=sl;R.pod=new Map}
  const zna=ws.map((w,i)=>inne[i].length>0||moich.some(n=>n.includes(w))||spisB(BASE).ma(w,BEZ).includes(1)||!!L&&spisL(L).ma(w,BEZ).includes(1)),
    pod=ws.map(w=>{let a=R.pod.get(w);if(!a)R.pod.set(w,a=typoAlts(w,W=W||[...new Set(slo.concat([...R.wsz]))]));return a});
  if(!pod.some(a=>a.length))return{L:wez(r),typo:false};
  for(const luz of[0,1]){const t=przejdz(q,ws,ws.map((w,i)=>zna[i]&&!luz?inne[i]:[...inne[i],...pod[i]]),moje,BASE,L,'',ile);if(r.length?t.length&&t[0][0]<33:t.length)return{L:[...new Set([...wez(t).slice(0,r.length?5:ile),...wez(r)])].slice(0,ile),typo:!r.length}}
  return{L:wez(r),typo:false}}

function przejdz(q,ws,inne,moje,BASE,L,wzor,ile){
  const zb=inne.map(a=>new Set(a)),seen=new Set,o=[];
  // odmienione słowo musi stać w nazwie całe: „mleka” to „mleko”, nie „mlekowita”
  const hit=(n,t)=>{for(let i=0;i<ws.length;i++)if(!n.includes(ws[i])&&!(zb[i].size&&(t=t||n.split(/[^a-z0-9,%]+/)).some(w=>zb[i].has(w))))return false;return true};
  const pelne=w=>ws.some((x,i)=>x===w||zb[i].has(w)),pocz=w=>ws.some((x,i)=>w.startsWith(x)||zb[i].has(w));
  // 0 nazwa zaczyna się od szukanego słowa, 1 całe słowo dalej, 2 reszta
  const stopien=f=>{const s=slowa(f);return!s.length?3:pocz(s[0])?0:s.some(pelne)?1:2};
  const daj=(f,n,k)=>{if(seen.has(n))return;seen.add(n);o.push([k,o.length,f])};
  // „cola” po jednej coli zero to jeszcze nie cola zero: gdy na liście jest produkt o dokładnie takiej nazwie i innych kaloriach, własny ustępuje mu, aż stanie się zwyczajem
  const SB=spisB(BASE),goly=BASE.find((f,i)=>SB.N[i]===q&&f.name.length===q.length),rzadki=(f,n)=>goly&&f.rc&&!f.fav&&!f.kup&&f.cnt<3&&n!==q&&Math.abs(goly.kcal-f.kcal)>Math.max(25,.25*goly.kcal);
  for(const f of moje){const n=nz(f.name);if(hit(n))daj(f,n,rzadki(f,n)?20.2:(f.kup?0:f.fav?1:2)+(stopien(f)>1?3:0))} // swoje rzeczy przed obcymi
  const maja=S=>{const M=ws.map((w,i)=>S.ma(w,zb[i]));return i=>{for(const b of M)if(!b[i])return false;return true}},mB=maja(SB);
  for(let i=0;i<BASE.length;i++){const f=BASE[i],n=SB.N[i];if(wzor&&n.startsWith(wzor))daj(f,n,10);else if(mB(i))daj(f,n,n===q&&(ws.length>1||/^(gin|whisky)$/.test(q))?19.9:n.startsWith(q)&&!/[a-z0-9]/.test(n[q.length]||'')||ws.length<2&&zb[0].has(slowa(f)[0])?20:n.startsWith(q)?20.5:21+stopien(f)*10+(ws.every(w=>n.includes(w))?0:1))}
  if(L){let fir=0;const m=[],mL=maja(spisL(L));for(let i=0;i<L.length;i++)if(mL(i)){const f=L[i];if(f.firma&&!ws.some(w=>w.length>2&&f.firma.includes(w))&&++fir>12)continue;const s=stopien(f);m.push([s,m.length,f])} // „burger”: piekarnie i sieci nie wypychają produktów ze sklepów
    const G=q.length<3?[]:m.filter(([s,,f])=>!s&&f.n.startsWith(q)&&sama(f.name)===q),sr=mediana(G.map(x=>x[2].kcal)),po=mediana(G.map(x=>x[2].g).filter(g=>g!==100));
    G.forEach((x,j)=>{const{kcal,g}=x[2],d=Math.abs(kcal-sr);if(d<=Math.max(5,.4*sr))x[0]=.03*j+(g!==100?Math.abs(g-po)/po:.05)+.3*d/(sr||1)-9}); // przodem popularna, o zwykłych kaloriach i zwykłej porcji (Snickers 50 g, a nie pół dużego)
    m.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);for(const[s,,f]of m.slice(0,40))daj(f,f.n,f.n.startsWith(q)?25:s?s*10+26:ws.some(w=>slowa(f)[0].startsWith(w))?26:32.5)}
  return o.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,ile)}
