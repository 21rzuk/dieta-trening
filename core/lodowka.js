/* Rdzeń: „Z lodówki”. Z rzeczy kupionych ostatnio (S.bought) układa jeden albo dwa zwykłe posiłki na najbliższą porę dnia.
   Porcje są takie, jak ludzie jedzą (tabela POR albo własna porcja z ostatniego razu), a w ich granicach dobrane do tego,
   czego brakuje do pasma kalorii i widełek białka. Bez celu kalorii: same zwykłe porcje, bez dopasowywania.
   Zakupy z paragonu nie mają ilości, więc świeże mięso, ryba i gotowe danie znikają z propozycji po dwóch wpisach od zakupu. Rzeczy z listy zakupów mają (q)
   i znikają, gdy się skończą, a porcja nie jest większa niż to, co zostało.
   Bez DOM i bez sieci. Test: tests/lodowka.js. */
import {nz,r,shift,today} from './util.js?v=1.68.0';
import {S,day,kolej,terazPos,tot} from './state.js?v=1.68.0';
import {grp,recents,short,stt} from './foods.js?v=1.68.0';
import {bandOf} from './cele.js?v=1.68.0';
import {kupione} from './kupione.js?v=1.68.0';

/* ---------- co czym jest w posiłku ----------
   rola(nazwa) = [rola, najmniej, zwykle, najwięcej, krok, nazwa sztuki?]. Przy sztukach krok to jedna sztuka.
   Pierwszy pasujący wiersz grupy wygrywa; pusta rola: nie proponujemy samodzielnie (cebula, czosnek, cytryna, napoje, słodycze). */
const POR={
  drob:[[/pastrami|puszk/,'wedlina',40,60,90,10],[/watrob|serca|serce|zolad|podrob|szyj|smalec/,''],[/nugget|panier/,'cieple',100,150,200,50],[/wedzon|plastr/,'wedlina',40,60,90,10],[/pieczon|grill|gotowan/,'cieple',100,130,180,10],[/./,'cieple',120,150,220,10]],
  mieso:[[/watrob|boczek|slonin|ozor|serc|nerk|zolad|flak|mozg|tatar/,''],[/pieczon|grill|smazon/,'cieple',100,120,180,10],[/./,'cieple',100,150,200,10]],
  ryby:[[/pasta/,'smarowidlo',30,40,60,10],[/krabow|kawior|anchois|paprykarz|sushi/,''],[/sledz|sledzi/,'ryba',60,60,120,30],[/tunczyk(?!.*(swiez|stek|surow|grill|pieczon))|sardyn|szprot|w oleju|w sosie|puszk/,'puszka',80,120,120,40],[/wedzon/,'ryba',50,70,100,10],[/./,'cieple',120,150,220,10]],
  jajka:[[/bialko/,''],[/pasta/,'smarowidlo',30,40,60,10],[/jajeczn|omlet/,'jajka',150,150,250,50],[/./,'jajka',112,168,224,56,'szt.']],
  wedliny:[[/pasztet/,''],[/kabanos/,'przekaska',30,40,60,10],[/parowk/,'parowki',50,100,150,50,'szt.'],[/kielbas/,'parowki',70,100,150,10],[/./,'wedlina',40,60,90,10]],
  twarogi:[[/smietank|topion|kanapk|puszyst|mascarp|philadel/,'smarowidlo',20,30,40,10],[/homogen|wanil|danio|owoc|truskaw|czekol|stracc/,'miska',140,150,200,10],[/wiejsk|cottage/,'miska',150,200,200,50],[/./,'twarog',100,125,200,25]],
  jogurty:[[/kefir|maslank|pitn/,'picie',200,250,400,50],[/./,'miska',150,150,300,50]],
  sery:[[/tart|parmez/,'ser',10,20,40,10],[/mozz|feta|hallou/,'ser',30,50,60,10],[/camemb|brie|gorgonz|ples/,'ser',30,30,60,10],[/./,'ser',20,30,60,10]],
  straczkowe:[[/hummus/,'smarowidlo',30,40,60,10],[/tofu/,'cieple',100,150,200,10],[/such/,'cieple',50,70,90,10],[/./,'straczki',80,120,160,40]],
  pieczywo:[[/maka|tart|cynamon|lukr|maslan|slodk|rodzynk|czekolad|drozdz|brioch|chalk|zakwas|grzank/,''],[/ (z|ze) (kurcz|indyk|szynk|lososi|warzyw|jajk|ser)/,'danie',150,250,350,50],[/mini/,'pieczywo',30,40,60,10],[/tortill|wrap/,'tortilla',62,124,124,62,'szt.'],[/wafl/,'pieczywo',27,36,54,9,'szt.'],[/chrupk/,'pieczywo',30,40,60,10,'szt.'],[/tost/,'pieczywo',50,50,100,25,'kromki'],[/bajgiel/,'pieczywo',85,85,85,85,'szt.'],[/bagiet/,'pieczywo',50,80,120,10],
    [/bulk|kajzer|graham|rogal|pita/,'pieczywo',60,60,120,60,'szt.'],[/zytn|razow|pelnoz/,'pieczywo',80,80,160,40,'kromki'],[/./,'pieczywo',70,70,140,35,'kromki']],
  platki:[[/otreb/,''],[/musli|granol/,'platki',40,50,80,10],[/kukurydz/,'platki',30,40,60,10],[/./,'platki',40,50,80,10]],
  kasze:[[/frytk/,'dodatek',100,150,200,50],[/makaron (z|ze) |ryz (z|ze) |carbonar|chow mein|pyzy/,'danie',200,300,400,50],[/ziemn|batat/,'dodatek',150,250,350,50],[/gnocch|kopytk|pyzy|klusk/,'dodatek',150,200,250,50],[/ugotow|gotowan/,'dodatek',120,200,300,20],[/such|makaron|ryz|kasz|kuskus|bulgur|komos/,'dodatek',50,80,120,10]],
  warzywa:[[/bretonsk/,'danie',200,300,400,50],[/surowk/,'surowe',100,150,200,50],[/kukuryd|groszek/,'gotowane',80,80,120,40],[/cebul|czosn|(^| )por( |$)|seler|imbir|chrzan|szczyp|pietrusz|koper|przecier|koncentr|suszon|sok|puree|chips/,''],[/gotowan|smazon|duszon|grill|pieczon/,'gotowane',100,150,200,50],[/kiszon|konserw|marynow/,'surowe',60,100,150,50],[/salat|rukol|roszpon/,'surowe',30,30,50,20],[/rzodk/,'surowe',50,50,100,50],[/pomid.*(puszk|krojon)|passat/,'gotowane',100,100,200,100],
    [/ogor|pomid/,'surowe',100,100,150,50],[/papryk/,'surowe',80,80,160,80],[/pieczar/,'gotowane',100,150,150,50],[/kapust|burak|marchew/,'gotowane',100,150,200,50],[/./,'gotowane',150,200,250,50]],
  owoce:[[/cytryn|limonk|nadzien|sok|suszon|kandyz|dzem/,''],[/puszk|syrop|mus |mrozon/,'owoc',100,150,200,50],[/awokad/,'awokado',50,70,100,10],[/banan/,'owoc',120,120,120,120,'szt.'],[/jablk/,'owoc',180,180,180,180,'szt.'],[/grusz/,'owoc',170,170,170,170,'szt.'],[/pomaran|grejp/,'owoc',200,200,200,200,'szt.'],
    [/mandaryn/,'owoc',70,140,210,70,'szt.'],[/kiwi/,'owoc',75,75,150,75,'szt.'],[/brzoskw|nektar/,'owoc',150,150,150,150,'szt.'],[/arbuz|melon/,'owoc',200,300,300,100],[/./,'owoc',100,100,150,50]],
  mleko:[[/./,'mleko',200,250,300,50]],
  orzechy:[[/maslo|krem|pasta/,'orzechy',15,20,30,5],[/mleko|napoj|maka|czekolad|baton|ciast/,''],[/./,'orzechy',15,25,40,5]],pestki:[[/./,'orzechy',10,15,25,5]],pasty:[[/nutell|krem/,''],[/./,'orzechy',15,20,30,5]],
  tluszcze:[[/^maslo (z |migdal|nerkow|kokos|kakao)/,''],[/^maslo|^margar/,'maslo',5,10,10,5],[/^(oliwa|olej)/,'olej',5,10,15,5]],
  odzywki:[[/./,'odzywka',30,30,30,30]],
  slodycze:[[/baton.*(prot|bialk|high)|(prot|bialk).*baton/,'przekaska',50,60,60,10]],
  dania:[[/(kotlet|pulpet|klops|panier|nugget|kurczak grill|ryba smazon)(?!.* z (frytk|ziemn|ryz|warzyw))/,'cieple',100,150,200,10],[/sushi|kanapk|hot ?dog/,''],[/zupa|rosol|barszcz|zurek|krem/,'zupa',300,400,500,50],[/salatk/,'danie',150,200,300,50],[/burger/,'danie',200,220,250,50],[/pizza/,'danie',150,250,350,50],[/./,'danie',200,300,400,50]]};
// w ciąży nie proponujemy tego, czego zwykle się wtedy unika (zalecenia NHS): wędzona ryba na zimno, sery pleśniowe, pasztet, wątroba, surowe
const CIAZA=/(losos|pstrag|ryba).*wedzon|wedzon.*(losos|pstrag)|camemb|brie|gorgonz|ples|pasztet|watrob|tatar|sushi|surowym mlek/;
// czego się samo nie je albo nie na zwykły posiłek: przyprawy, mąka, desery, tłuste skrawki, suszone mięso, półprodukty
const NIE=/(^| )(piwo|wino|wodka|likier|kwas|fix|sok|nektar)( |$)|napoj energ|miesiaca|kubus|nachos|chips|nudle|zupka|instant|koncentrat|zageszcz|ferment|smietana|przypraw|maka |skrobi|w proszku|(imbir|gorczyc\w*|papryka.*) mielon|(^| )loj( |$)|kolendr|koper|lisc|nasiona gor|koktajl|croissant|strudel|placek|racuch|knedl|muffin|kruszon|marmolad|oranzad|sorbet|(^| )tarta |nugat|krokant|w cukrze|w miodzie|krem jaj|krem z|kasztan|kaszank|krokiet|lazank|kielk|leczo|skork|skwark|podgardl|nozki|mleko (kokos|czekolad)|edamam|mrozony jogurt|jogurt mrozon|preparowan|owsiank|(^| )sos (?!wlasn)|czekolad|(wolow|wieprz|drob|dorsz|indyk|kurczak).*(suszon|solon)|konserwa|beef jerky|na mleku|z jablk|maslo slonecz|krupnik/;
// nazwy z bazy produktów bywają mylące („Makaron w sosie”, „Zupa w kostce”), więc wartości na 100 g muszą pasować do roli: [kcal od, kcal do, białko od]
const GRAN={cieple:[60,420,8],wedlina:[60,480,12],ryba:[90,400,10],puszka:[60,330,12],jajka:[90,260,8],parowki:[100,420,8],przekaska:[250,650,15],smarowidlo:[70,450,2],miska:[35,180,3],twarog:[60,240,7],picie:[25,100,2],ser:[130,480,9],
  straczki:[60,220,4],tortilla:[200,360,5],pieczywo:[180,450,4],platki:[320,520,5],dodatek:[60,420,1],surowe:[5,120,0],gotowane:[10,130,0],owoc:[15,120,0],awokado:[120,220,1],mleko:[10,85,0],orzechy:[430,700,8],maslo:[300,800,0],olej:[780,930,0],odzywka:[300,480,55],zupa:[15,110,0],danie:[60,330,2]};
export function rola(name,f){const n=nz(name);if(NIE.test(n))return null;const x=(POR[grp(name)]||[]).find(a=>a[0].test(n));if(!x||!x[1])return null;let[,k,min,typ,max,st,szt]=x;
  if(f){if(k==='straczki'&&f.kcal>250)[k,min,typ,max,st]=['cieple',50,70,90,10]; // suche, choć nazwa tego nie mówi
    if(k==='dodatek'&&max===120&&f.kcal<250)[min,typ,max,st]=[120,200,300,20]; // ugotowane
    if(f.kcal<GRAN[k][0]||f.kcal>GRAN[k][1]||f.p<GRAN[k][2])return null}
  return{k,min,typ,max,st,szt}}

/* ---------- z czego składa się posiłek ----------
   Każde miejsce: role po przecinku, „?” = może nie być. Pierwsze miejsce to to, od czego posiłek się nazywa (dwie propozycje mają je różne). */
const WZORY=[ // [pory: 0 śniadanie, 1 obiad, 2 kolacja, 3 przekąski, premia, miejsca]
  ['02',0,['miska,twarog','owoc','platki?','orzechy?']],
  ['0',.05,['miska','platki','orzechy?']],
  ['0',0,['platki','mleko','owoc?','odzywka?','orzechy?']],
  ['02',0,['wedlina,parowki','pieczywo','surowe?','ser?','maslo?']],
  ['02',0,['jajka','pieczywo','surowe?','maslo?']],
  ['02',.08,['twarog,smarowidlo','pieczywo','surowe?']],
  ['02',.1,['ser','pieczywo','surowe?','maslo?']],
  ['02',.05,['ryba','pieczywo','surowe?','maslo?']],
  ['02',.12,['puszka','pieczywo','surowe?']],
  ['12',0,['cieple','dodatek','gotowane,surowe?','olej?']],
  ['12',.08,['puszka,straczki','dodatek','gotowane,surowe?','olej?']],
  ['12',.05,['cieple,wedlina','tortilla','surowe?','ser?']],
  ['12',.12,['cieple','gotowane,surowe','olej?']],
  ['12',.06,['danie','surowe?']],
  ['12',.1,['zupa','pieczywo?']],
  ['3',0,['miska,twarog','owoc?']],
  ['3',.05,['przekaska','owoc?']],
  ['3',.05,['odzywka','mleko,owoc?']],
  ['3',.05,['picie','owoc?']],
  ['3',.1,['orzechy','owoc?']]];
const UDZIAL=[.25,.35,.3,.1,0],UDZIAL2=[.2,.32,.28,.08,.12]; // ile kalorii dnia przypada zwykle na posiłek, dopóki nie ma własnych wpisów
export function udzialy(dzis=today()){ // własne udziały z ostatnich 14 dni, od 5 dni z co najmniej dwoma posiłkami
  const a=[0,0,0,0,0],U=kolej(dzis).includes(4)?UDZIAL2:UDZIAL;let n=0;for(let i=1;i<=14;i++){const it=day(shift(dzis,-i)).items,t=tot(it).kcal;if(!(t>0)||new Set(it.map(x=>x.meal)).size<2)continue;n++;for(const x of it)if(a[x.meal]!=null)a[x.meal]+=x.kcal/t}
  return n<5?U:a.map((x,i)=>(x/n+U[i])/2)}
export const poraNa=(k,h)=>terazPos(k,h)[0]??3; // najbliższy posiłek; 3 = przekąska

const klucz=n=>nz(n).replace(/\s+/g,' ').trim(),SWIEZE=new Set(['cieple','danie','zupa']);
const SKALA=new Set(['dodatek','platki','pieczywo','tortilla']); // kto potrzebuje więcej kalorii, je większe dodatki, nie większe mięso
function polka(dzis,preg,kcal){ // kupione rzeczy z rolą i porcją
  const rc=recents(-1),m=new Map(rc.map(x=>[klucz(x.name),x])),out=[];
  for(const b of kupione(dzis)){const q=rola(b.name,b),n=klucz(b.name);if(!q||preg===1&&CIAZA.test(n))continue;
    let wpisy=0,zj=0;for(let d=b.d;d<=dzis;d=shift(d,1)){const a=day(d).items.filter(i=>klucz(i.name)===n);if(a.length)wpisy++;for(const i of a)zj+=i.g||0}
    if(b.q?b.q-zj<q.min*.8:SWIEZE.has(q.k)&&stt(b.name)!==4&&wpisy>1)continue; // z listy zakupów wiadomo, ile kupione (q)
    if(kcal>0&&SKALA.has(q.k)){const s=x=>Math.max(q.st,Math.round(x/q.st)*q.st);q.max=s(q.max*Math.max(1,Math.min(1.5,kcal/2500)));if(!q.szt)q.typ=s(q.typ*Math.max(.8,Math.min(1.3,kcal/2200)))}
    const w=m.get(n);if(w&&w.g>0&&!q.szt&&w.g>=q.min*.6&&w.g<=q.max*1.6){const g=Math.max(1,r(w.g));q.min=Math.min(q.min,g);q.max=Math.max(q.max,g);q.typ=g} // własna porcja wygrywa z tabelą
    if(b.q){q.max=Math.min(q.max,Math.max(q.st,Math.floor((b.q-zj)/q.st)*q.st));q.typ=Math.min(q.typ,q.max);q.min=Math.min(q.min,q.max)} // i nie więcej, niż zostało
    const dni=Math.round((new Date(b.x)-new Date(dzis))/864e5);
    out.push({f:b,...q,moje:w?Math.min(3,w.cnt):0,dzis:day(dzis).items.some(i=>klucz(i.name)===n),dni})}
  return out}
const porcje=(x,cel)=>{if(!cel)return[x.typ];const a=new Set([x.typ]);for(let g=x.min;g<=x.max+.01;g+=x.st)a.add(g);return[...a].sort((p,q)=>p-q)};
function* skladniki(m,L){ // wszystkie sensowne zestawy z jednego wzoru: na każde miejsce najwyżej trzy najlepsze rzeczy
  const lepsze=(a,b)=>b.moje-a.moje||a.dzis-b.dzis||a.dni-b.dni||a.f.o-b.f.o;
  for(const[pory,kara,sl]of WZORY){if(!pory.includes(m===4?0:m))continue; // drugie śniadanie składa się z tego, co pierwsze
    const M=sl.map((s,i)=>{const moze=s.endsWith('?'),k=new Set(s.replace('?','').split(',')),a=L.filter(x=>k.has(x.k)).sort(lepsze).slice(0,i?2:4);return a.length?a:moze?[null]:[]});
    if(M.some(a=>!a.length))continue;
    const idz=function*(i,z){if(i===M.length){yield{z:z.filter(Boolean),kara,puste:z.filter(x=>!x).length};return}for(const x of M[i])if(!x||!z.includes(x))yield*idz(i+1,[...z,x])};yield*idz(0,[])}}
const makro=(x,g)=>({kcal:x.f.kcal*g/100,p:x.f.p*g/100});
function dobierz(z,cel){ // najlepsze gramy dla zestawu; cel: {kcal, p, max} albo null
  const P=z.map(x=>porcje(x,cel)),g=[];let best=null;
  const idz=(i,k,p,od)=>{if(cel&&k>cel.max)return;
    if(i===z.length){let c=od/z.length*.5;if(cel){c+=Math.abs(k-cel.kcal)/Math.max(cel.kcal,300);const d=cel.p-p;c+=d>0?d/Math.max(cel.p,25)*1.1:Math.min(.3,-d/100*.4)}
      if(!best||c<best.c-1e-9)best={c,g:[...g],kcal:k,p};return}
    for(const q of P[i]){g[i]=q;const m=makro(z[i],q);idz(i+1,k+m.kcal,p+m.p,od+1.6*((q-z[i].typ)/z[i].typ)**2)}};
  idz(0,0,0,0);return best}

/* lodowka({h: godzina, nie: [zestawy nazw, których nie powtarzać] albo funkcja, która je poda, gdy jest co porównywać, ile}) = {m: posiłek, L: [{it: [{name,g,kcal,p,f,c}], kcal, p, wcel}]}
   wcel: po tym posiłku dzień jest w paśmie kalorii i w widełkach białka. */
export function lodowka({h=new Date().getHours(),nie=()=>[],ile=2,dzis=today()}={}){
  const it=day(dzis).items,m=poraNa(dzis,h),s=S.settings,t=tot(it),ma=s.kcal>0,pusty={m,L:[]},preg=s.prof&&s.prof.preg;
  let cel=null,lo=0,hi=0;const pLo=s.pr&&s.pr.length===2?s.pr[0]:s.p||0,pMid=s.pr&&s.pr.length===2?(s.pr[0]+s.pr[1])/2:s.p||0;
  if(ma){[lo,hi]=s.band||bandOf(s.kcal);if(hi-t.kcal<80||t.kcal>=lo&&t.p>=pLo)return pusty; // dzień jest już w celu albo ponad nim
    const u=udzialy(dzis),K=kolej(dzis),reszta=K.filter(x=>K.indexOf(x)>=K.indexOf(m)&&(x===m||!it.some(i=>i.meal===x))&&!(m===2&&x===3)),czesc=u[m]/reszta.reduce((a,x)=>a+u[x],0)||1, // kolacja zamyka dzień
      naRaz=Math.max(.4,u[m]*1.3); // nadrabianie całego dnia jednym posiłkiem to nie jest zwykła porcja
    cel={kcal:Math.min(Math.max(0,s.kcal-t.kcal)*czesc,s.kcal*naRaz),p:Math.min(Math.max(0,pMid-t.p)*czesc,pMid*naRaz),max:hi-t.kcal}}
  else if(m===3)return pusty; // bez celu nie ma powodu namawiać na przekąskę
  const L=polka(dzis,preg,s.kcal);if(!L.length)return pusty;
  const byly=new Set((typeof nie==='function'?nie():nie).map(a=>a.map(klucz).sort().join('|'))),W=[];
  for(const{z,kara,puste}of skladniki(m,L)){if(m===3&&it.some(i=>i.meal===3&&klucz(i.name)===klucz(z[0].f.name)))continue; // ta sama przekąska drugi raz to już namawianie
    if(byly.has(z.map(x=>klucz(x.f.name)).sort().join('|')))continue;
    const b=dobierz(z,cel);if(!b)continue;
    const termin=Math.min(...z.filter(x=>x.k!=='dodatek').map(x=>x.dni),30);
    W.push({z,b,c:b.c+kara+puste*.06-z.reduce((a,x)=>a+x.moje,0)/z.length*.05+z.filter((x,i)=>i&&x.dzis&&x.k!=='maslo'&&x.k!=='olej').length*.1+(z[0].dzis?.6:0)-(termin<=2?.08:termin<=5?.04:0)})}
  W.sort((a,b)=>a.c-b.c);const out=[];
  for(const w of W){if(out.length>=ile)break;if(cel&&m!==3&&w.b.kcal<Math.min(cel.kcal*.4,250))continue; // dwa ogórki to nie obiad
    if(out.some(o=>o.z[0]===w.z[0]||o.z.filter(x=>w.z.includes(x)).length>Math.min(o.z.length,w.z.length)/2+.5))continue;out.push(w)}
  return{m,L:out.map(({z,b})=>({z,b,kcal:b.kcal,p:b.p,wcel:!!cel&&t.kcal+b.kcal>=lo&&t.kcal+b.kcal<=hi&&t.p+b.p>=pLo,
    it:z.map((x,i)=>{const g=b.g[i],f=x.f;return{name:f.name,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}})}))}}
const ODM={'szt.':n=>n+'\u00a0szt.',kromki:n=>n+'\u00a0'+(n===1?'kromka':n<5?'kromki':'kromek')};
export const opis=i=>{const q=rola(i.name),n=q&&q.szt?i.g/q.st:0,na=short(i.name).replace(/ (surow[aey]|naturaln[aey])$/,''); // „Jajko 3 szt.”, „Pierś z kurczaka 180 g”
  return na+'\u00a0'+(n&&Math.abs(n-Math.round(n))<.02?ODM[q.szt](Math.round(n)):r(i.g)+'\u00a0g')};
