/* Rdzeń: lista zakupów z tego, co ktoś zwykle je. Z ostatnich 28 dni dziennika liczy, ile czego idzie dziennie, i zamienia to na sztuki,
   opakowania albo gramy na wybraną liczbę dni. Rzecz odhaczona w sklepie od razu trafia do „Kupione ostatnio” razem z ilością (q, w gramach),
   więc paragon nie jest potrzebny, a „Z lodówki” wie, ile jeszcze zostało. Nic nie wychodzi z telefonu.
   S.lista: '_' = {id, d dzień zrobienia, dni, sw 1: ułożona przez aplikację i nikt jej jeszcze nie ruszył}, 'k:'+nazwa = {id, name, kcal, p, f, c, g zwykła porcja, gd gramów dziennie, dom gramów w domu, j {g, u, st, m},
   sek, o, n ilość ustawiona palcem, ok odhaczone, b co było w S.bought przed odhaczeniem, t rzecz dopisana ręcznie bez wartości}. Bez DOM. Test: tests/zakupy.js. */
import {nz,r,shift,today} from './util.js?v=1.42.0';
import {S,day,tot} from './state.js?v=1.42.0';
import {BASE,grp,offTxt,pmatch,ppro,short,stt,sttOk,unitsOf,zSieci} from './foods.js?v=1.42.0';
import {bandOf} from './cele.js?v=1.42.0';
import {kid,termin} from './paragon.js?v=1.42.0';

export const SEK=['Warzywa i owoce','Pieczywo','Mięso i ryby','Nabiał i jajka','Suche i puszki','Inne']; // kolejność jak w sklepie
const SEKG={warzywa:0,owoce:0,pieczywo:1,drob:2,mieso:2,ryby:2,wedliny:2,mleko:3,jogurty:3,twarogi:3,sery:3,smietana:3,jajka:3,tluszcze:3};
export const sekcja=n=>SEKG[grp(n)]??(grp(n)?4:5);
/* ---------- jak to się kupuje ----------
   [wzorzec, gramy w jednej sztuce, jednostka, krok]. Jednostka „×” to kubek albo kostka o tej wadze („5 × 150 g”). Wagi typowych opakowań, nie konkretnej marki. */
const G=st=>[/./,1,'g',st],OPAK={
  drob:[[/puszk/,150,'szt.',1],G(100)],mieso:[[/puszk/,300,'szt.',1],G(100)],
  ryby:[[/puszk|w sosie|w oleju|sardyn|szprot/,120,'szt.',1],[/wedzon/,1,'g',50],[/paluszk|pasta/,150,'opak.',1],G(100)],
  wedliny:[[/parowk/,250,'opak.',1],[/kabanos/,120,'opak.',1],[/pasztet/,130,'szt.',1],G(50)],
  jajka:[[/./,56,'szt.',1,10]],mleko:[[/puszk/,400,'szt.',1],[/./,1000,'l',1]],
  jogurty:[[/kefir|maslank|pitn/,400,'szt.',1]],
  twarogi:[[/wiejsk/,200,'×',1],[/smietank|topion|kanapk|puszyst|ricott|mascarp/,150,'opak.',1],[/homogen|wanil|owoc/,150,'×',1],[/./,250,'×',1]],
  sery:[[/mozz/,125,'×',1],[/feta|camemb|brie|ples/,150,'opak.',1],[/parmez|tart/,100,'opak.',1],G(50)],
  smietana:[[/./,200,'×',1]],tluszcze:[[/^(oliwa|olej)/,500,'but.',1],[/./,200,'×',1]],
  kasze:[[/ziemn|batat/,1000,'kg',.5],[/frytk/,750,'opak.',1],[/gnocch|kopytk|klusk|pyzy/,500,'opak.',1],[/./,500,'opak.',1]],platki:[[/musli|granol/,350,'opak.',1],[/./,500,'opak.',1]],
  pieczywo:[[/tost/,500,'opak.',1],[/tortill|wrap/,370,'opak.',1],[/wafl/,110,'opak.',1],[/chrupk/,170,'opak.',1],[/bagiet/,250,'szt.',1],[/bajgiel|grahamk/,85,'szt.',1],[/bulk|kajzer|rogal|pita/,60,'szt.',1],[/./,500,'szt.',1]],
  owoce:[[/puszk/,340,'szt.',1],[/mrozon/,450,'opak.',1],[/truskaw|malin|borowk|jagod|jezyn/,250,'opak.',1],[/awokad/,140,'szt.',1],[/winogr|sliwk|wisn|czeres/,1,'g',250],[/arbuz|melon/,1000,'kg',.5]],
  warzywa:[[/mrozon/,450,'opak.',1],[/puszk|konserw|passat|krojon/,240,'szt.',1],[/kiszon/,500,'opak.',1],[/salat|rukol|roszpon|szpinak|kielk/,100,'opak.',1],[/rzodk/,150,'pęcz.',1],[/brokul/,400,'szt.',1],[/kalafior|kapust/,700,'szt.',1],[/papryk/,150,'szt.',1],[/ogor/,180,'szt.',1],[/cukini|baklaz/,250,'szt.',1],[/cebul/,110,'szt.',1],[/czosn/,40,'szt.',1],[/pieczar/,250,'opak.',1],G(100)],
  straczkowe:[[/hummus/,200,'opak.',1],[/tofu|tempeh/,180,'opak.',1],[/such/,400,'opak.',1],[/./,240,'szt.',1]],
  orzechy:[[/maslo|krem|pasta/,350,'szt.',1],[/./,150,'opak.',1]],pestki:[[/./,150,'opak.',1]],pasty:[[/./,350,'szt.',1]],suszone:[[/./,150,'opak.',1]],
  odzywki:[[/./,700,'opak.',1]],dodatki:[[/./,350,'szt.',1]],sosy:[[/./,400,'szt.',1]],dania:[[/pierog|uszk/,400,'opak.',1],[/pizza/,350,'szt.',1],[/./,400,'szt.',1]]};
export function jedn(f){ // {g, u, st, m}: gramy w jednostce, nazwa, krok palca, do ilu zaokrąglać w górę
  const n=nz(f.name),k=grp(f.name),x=(OPAK[k]||[]).find(a=>a[0].test(n)),por=r(f.g)||100;
  if(k==='jogurty'&&!x)return{g:por>=100&&por<175?150:200,u:'×',st:1,m:1}; // kubek najbliższy temu, ile się je
  if(k==='owoce'&&!x){const s=unitsOf(f.name).find(u=>u[0]==='szt.');return s&&s[1]>=60?{g:s[1],u:'szt.',st:1,m:1}:{g:1,u:'g',st:100,m:100}}
  if(!x)return{g:Math.min(500,Math.max(20,por)),u:'×',st:1,m:1};
  return{g:x[1],u:x[2],st:x[3],m:x[4]||x[3]}}
export const jm=j=>j.u==='×'?'× '+j.g+'\u00a0g':j.u;
export const ilTxt=(n,j)=>String(Math.round(n*100)/100).replace('.',',')+'\u00a0'+jm(j);

// Ugotowane rzeczy kupuje się surowe: [wzorzec, nazwa w bazie, ile surowego na gram (bez liczby: z kalorii obu)]
const SUROWE=[[/ryz.*basmati.*gotow/,'Ryż basmati suchy'],[/ryz.*brazow.*gotow/,'Ryż brązowy suchy'],[/ryz (bial\S* )?(u?gotow)/,'Ryż biały suchy'],[/makaron.*gotow/,'Makaron suchy'],[/kasza gryczan.*gotow/,'Kasza gryczana sucha'],[/kasza jagl.*gotow/,'Kasza jaglana sucha'],
  [/ziemniak.*(gotow|piecz|opiek)|puree ziemn/,'Ziemniaki',1],[/batat.*(gotow|piecz)/,'Bataty',1],[/^owsianka/,'Płatki owsiane',.15],[/^(jajko|jajka) (na|w|sadz|gotow)|^jajecznic|^omlet/,'Jajko'],
  [/(piers|filet).*kurcz.*(gotow|piecz|grill|smaz|dusz)/,'Pierś z kurczaka surowa'],[/indyk.*(gotow|piecz|grill|smaz|dusz)/,'Pierś z indyka surowa'],[/losos.*(gotow|piecz|grill|smaz)/,'Łosoś'],[/dorsz.*(gotow|piecz|grill|smaz)/,'Dorsz'],[/schab piecz/,'Schab wieprzowy'],[/wolowin.*mielon.*(smaz|piecz)/,'Wołowina mielona 10%']];
const wBazie=n=>BASE.find(f=>f.name===n);
// Tego lista nie proponuje: kawa, woda i alkohol, dania ugotowane w domu, resztki z restauracji. Słodycze i chipsy trafiają do „Dorzuć”, bez namawiania.
const NIEK=/(^| )(kawa|herbat\S*|woda|yerba|piwo|wino|wodka|likier|drink|whisk\S*|napoj izo|bulion|kostka|sol|przypraw\S*)( |$)/,GOTOWE=/pierog|uszk|pizza|golabk|hummus|zupa.*(karton|sloik|puszk)/;
const KAPRYS=new Set(['slodycze','slone','napoje']);
const DLUGO=f=>termin(f.name)>=60||/^(oliwa|olej|miod|dzem|ketchup|musztard|majonez|maslo orzech)/.test(nz(f.name))||['odzywki','orzechy','pestki','pasty','platki','kasze','suszone','sosy','dodatki'].includes(grp(f.name))&&!/ziemn|batat|gnocch|kopytk/.test(nz(f.name)); // stoi w szafce tygodniami

/* ---------- co ktoś zwykle je ---------- */
export function zwykle(dzis=today()){ // {L: [{f, gd, dni}], dni: ile dni z wpisami}; nowsze dni liczą się bardziej (co 14 dni o połowę mniej)
  const m=new Map;let W=0,nd=0;
  for(let i=1;i<=28;i++){const it=day(shift(dzis,-i)).items.filter(x=>x.g>0);if(!it.length)continue;const w=.5**(i/14),byl=new Set;W+=w;nd++;
    for(const x of it){let f={name:x.name,kcal:x.kcal/x.g*100,p:x.p/x.g*100,f:x.f/x.g*100,c:x.c/x.g*100,g:x.g},g=x.g;const s=SUROWE.find(a=>a[0].test(nz(x.name))),b=s&&wBazie(s[1]);
      if(b){const q=s[2]||Math.max(.25,Math.min(1.6,f.kcal/b.kcal));g=x.g*q;f={...b,g}}
      const k=kid(f.name);let y=m.get(k);if(!y)m.set(k,y={f,sum:0,dni:0});y.sum+=g*w;if(!byl.has(k)){byl.add(k);y.dni++}}}
  return{L:[...m.values()].map(y=>({f:y.f,gd:y.sum/W,dni:y.dni})),dni:nd}}
export function wDomu(f,gd,dzis=today()){ // ile gramów może jeszcze być w domu: z listy wiadomo, ile kupione; z paragonu nie, więc liczymy tygodniowy zapas
  const b=S.bought[kid(f.name)];if(!b||b.off||b.x<dzis)return 0;let z=0;for(let d=b.d;d<=dzis;d=shift(d,1))for(const i of day(d).items)if(kid(i.name)===b.id)z+=i.g||0;
  return Math.max(0,(b.q||gd*7)-z)}
export function ile(x,dni){ // ile sztuk, opakowań albo gramów na tyle dni; 0 = nie trzeba
  const j=x.j,brak=x.gd*dni-(x.dom||0),n=brak/j.g;if(n<(j.g===1?j.st*.4:.2))return 0;
  if(j.m>1&&j.g>1)return n<=6?6:Math.ceil((n-1)/j.m)*j.m; // jajka po 6 albo 10
  const e=j.g===1?.3:.2;return Math.round(Math.max(1,Math.ceil(n/j.st-e))*j.st*100)/100}
/* nowa lista: {L: pozycje, moze: [rzeczy z szafki, których nie widać w zakupach, i zachcianki], dni: dni z wpisami}. Co ma dziś ilość 0, bo jest jeszcze w domu,
   też jest w L: po zmianie liczby dni może być potrzebne. Zwyczaj liczy się zawsze na tydzień. */
export function lista(dzis=today()){const dni=7;
  const z=zwykle(dzis),L=[],moze=[];if(z.dni<4)return{L,moze,dni:z.dni};
  for(const x of z.L){const n=nz(x.f.name),k=grp(x.f.name),marka=/\(/.test(x.f.name);
    if(zSieci(x.f.name)||NIEK.test(n)||(k==='dania'||stt(x.f.name)===2)&&!GOTOWE.test(n)&&!marka||!k&&!marka)continue;
    if(x.dni<2||x.dni/z.dni*dni<.45)continue; // raz na miesiąc to nie zwyczaj
    const dom=wDomu(x.f,x.gd,dzis),p={id:kid(x.f.name),name:x.f.name,kcal:x.f.kcal,p:x.f.p,f:x.f.f,c:x.f.c,g:r(x.f.g),gd:x.gd,dom,j:jedn(x.f),sek:sekcja(x.f.name),cz:x.dni};
    if(KAPRYS.has(k)){moze.push({...p,kap:1});continue}
    if(DLUGO(x.f)&&!dom&&x.gd*dni<p.j.g*.8){moze.push(p);continue} // szafka: nie wiadomo, czy się skończyło
    L.push(p)}
  const kol=(a,b)=>a.sek-b.sek||b.cz-a.cz||b.gd-a.gd;
  return{L:L.sort(kol),moze:moze.sort((a,b)=>(a.kap||0)-(b.kap||0)||b.cz-a.cz),dni:z.dni}}

/* ---------- białko do celu ----------
   Z pełnych dni (co najmniej 70% celu, jak w przeglądzie celu) widać, ile białka brakuje średnio do dołu widełek. Jedna rzecz, którą ktoś zna albo która jest w promocji,
   gotowa do zjedzenia, w ilości na całą listę. Bez celu, bez zapasu kalorii albo z małym brakiem: null. */
const BIALKO=['Twaróg półtłusty','Skyr naturalny','Serek wiejski','Tofu naturalne'];
export function bialko(dni=7,PR=[],dzis=today(),maja=new Set()){
  const s=S.settings;if(!(s.kcal>0))return null;const lo=s.pr&&s.pr.length===2?s.pr[0]:s.p,hi=(s.band||bandOf(s.kcal))[1];if(!(lo>0))return null;
  const D=[];for(let i=1;i<=28;i++){const t=tot(day(shift(dzis,-i)).items);if(t.kcal>=.7*s.kcal&&t.kcal<=2.5*s.kcal)D.push(t)}if(D.length<5)return null;
  const sr=k=>D.reduce((a,x)=>a+x[k],0)/D.length,br=lo-sr('p'),kc=sr('kcal');if(br<8)return null;const g=Math.min(br,25),Z=zwykle(dzis).L,nabial=Z.some(x=>/^(jogurty|twarogi|sery|mleko)$/.test(grp(x.f.name))),tofu=Z.some(x=>/tofu/.test(nz(x.f.name)));
  // kto w ogóle nie je nabiału, nie dostaje nabiału
  const K=[...Z.map(x=>({f:x.f,zna:x.dni})),...BIALKO.map(n=>({f:wBazie(n),zna:0}))].filter(x=>x.f&&(nabial&&/^(jogurty|twarogi)$/.test(grp(x.f.name))||tofu&&/tofu/.test(nz(x.f.name)))&&x.f.p>=8&&x.f.p/x.f.kcal>=.09);
  let best=null;for(const{f,zna}of K){const kr=g/f.p*100;if(kr>300||kc+g/f.p*f.kcal>hi+50)continue; // ponad 300 g dziennie albo ponad pasmo: nie
    const pr=promo(f.name,PR,dzis),c=(zna?0:1)+(pr?0:.6)+f.kcal/f.p*.05+(maja.has(kid(f.name))?.3:0);if(!best||c<best.c)best={c,f,gd:kr,pr}}
  // najwyżej jeden kubek (albo 200 g) dziennie więcej: lepiej część tego, co brakuje, niż lodówka pełna skyru
  if(!best)return null;const f=best.f,j=jedn(f),x={id:kid(f.name),name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c,g:r(f.g),gd:Math.min(best.gd,j.g>=100&&j.g<=250?j.g:200),dom:0,j,sek:sekcja(f.name),cz:0};
  return{x,br:r(br),pr:best.pr}}

/* ---------- promocje ---------- */
const aktualna=(x,dzis)=>x.to>=dzis&&x.from<=shift(dzis,2);
export function promo(name,PR,dzis=today()){ // najtańsza z trwających (albo zaczynających się w dwa dni) na ten produkt
  return PR.filter(x=>aktualna(x,dzis)&&pmatch(x,name)).sort((a,b)=>(a.pr/(a.g||1e3))-(b.pr/(b.g||1e3)))[0]||null}
export function sklepy(L,PR,dzis=today()){ // [[sklep, ile rzeczy z listy ma tam promocję]], najwięcej na początku
  const m=new Map;for(const x of L)for(const s of new Set(PR.filter(p=>aktualna(p,dzis)&&pmatch(p,x.name)).map(p=>p.s)))m.set(s,(m.get(s)||0)+1);return[...m].sort((a,b)=>b[1]-a[1])}
const mlt=n=>/mielon/.test(nz(n)); // promocja na filet to nie promocja na mielone
export function zamiana(L,PR,dzis=today()){ // mięso albo ryba bez promocji → podobna w promocji co najmniej o 25%: {z: pozycja, x: nowa pozycja, pr}
  for(const z of L.filter(x=>x.sek===2&&!x.ok&&x.n==null&&/^(drob|mieso|ryby)$/.test(grp(x.name))&&!promo(x.name,PR,dzis)))for(const p of PR.filter(p=>aktualna(p,dzis)&&p.m&&typeof p.off==='number'&&p.off>=25).sort((a,b)=>ppro(a)-ppro(b))){
    const f=BASE.find(b=>pmatch(p,b.name)&&grp(b.name)===grp(z.name)&&mlt(b.name)===mlt(z.name)&&mlt(p.n)===mlt(z.name)&&sttOk(b.name,z.name)&&stt(b.name)!==2&&Math.abs(b.p-z.p)<=4&&b.kcal<=z.kcal*1.35+10);
    if(f&&!L.some(x=>x.id===kid(f.name)))return{z,pr:p,x:{...z,id:kid(f.name),name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c,j:jedn({...f,g:z.g}),dom:0}}}
  return null}
export const promoTxt=p=>[p.s+' '+p.pr.toFixed(2).replace('.',',')+' zł za '+p.u,offTxt(p),/kart|aplikac|kupon/.test(p.cond||'')?'z kartą':''].filter(Boolean).join(' · ');

/* ---------- lista w użyciu ----------
   Niepełna pozycja albo nagłówek (kopia poprawiana ręcznie) są pomijane, żeby nie zatrzymały rysowania Diety. */
export const wszystkieL=()=>Object.values(S.lista||{}).filter(x=>x&&x.id!=='_'&&typeof x.name==='string'&&(x.t||x.gd>=0&&x.j&&x.j.g>0&&x.j.st>0)).sort((a,b)=>a.sek-b.sek||a.o-b.o);
export const pozycjeL=()=>wszystkieL().filter(x=>!x.m); // m: czeka w „Sprawdź w domu” albo „Dorzuć”
export const glowa=()=>{const g=(S.lista||{})._;return g&&g.dni>0&&/^\d{4}-\d\d-\d\d$/.test(g.d)?g:null};
export const iloscL=x=>x.n!=null?x.n:ile(x,(glowa()||{}).dni||7);
// nietknięta: nic nie odhaczone, nie dopisane, nie zmienione i nie wysłane. Taka układa się od nowa przy każdym otwarciu, więc ilości są zawsze na dziś
export const nietknieta=()=>{const g=glowa();return!!g&&g.sw===1&&!wszystkieL().some(x=>x.ok||x.t||x.n!=null)};
const co=x=>({name:x.name,kcal:r(x.kcal*10)/10,p:r(x.p*10)/10,f:r(x.f*10)/10,c:r(x.c*10)/10,g:x.g});
export function odhacz(x,na,dzis=today()){ // do koszyka i z powrotem; to, co odhaczone, jest od razu w „Kupione ostatnio”
  x.ok=na?1:0;if(x.t)return;
  if(na){x.b=S.bought[x.id]||0;const dni=(glowa()||{}).dni||7;S.bought[x.id]={id:x.id,...co(x),d:dzis,x:shift(dzis,Math.max(termin(x.name),grp(x.name)==='pieczywo'?4:Math.min(dni,10))),o:x.o,q:r(iloscL(x)*x.j.g),u:Date.now()}}
  else{if(x.b)S.bought[x.id]=x.b;else delete S.bought[x.id];delete x.b}}
export function listaTxt(){ // do wysłania: zwykły tekst, sekcje jak w sklepie, bez tego, co już w koszyku
  const L=pozycjeL().filter(x=>!x.ok&&(x.t||iloscL(x)>0));return'Zakupy\n'+SEK.map((s,i)=>{const a=L.filter(x=>x.sek===i);return a.length?'\n'+s+'\n'+a.map(x=>'- '+short(x.name)+(x.t?'':' '+ilTxt(iloscL(x),x.j))).join('\n')+'\n':''}).join('')}
