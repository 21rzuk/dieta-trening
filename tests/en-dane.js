// Test angielskiej wersji bez przeglądarki: składnia, zgodność silnika i wzorców z polską wersją, zamiana nazw w danych tam i z powrotem.
// node tests/en-dane.js   (najpierw node tools/en.js)
const path=require('path'),{pathToFileURL}=require('url'),R=path.join(__dirname,'..'),L=(d,f)=>import(pathToFileURL(path.join(R,d,f)).href+'?v='+VER[d]);
const nr=f=>require('fs').readFileSync(path.join(R,f),'utf8').match(/const VER='([\d.]+)'/)[1],VER={'.':nr('ui/app.js'),en:nr('en/ui/app-en.js')}; // angielska kopia jest zamrożona i stoi na swoim numerze
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++},J=x=>JSON.stringify(x),kopia=x=>JSON.parse(J(x));
(async()=>{
const M=async d=>({t:await L(d,'core/trening.js'),f:await L(d,'core/foods.js'),s:await L(d,'core/state.js'),u:await L(d,'core/util.js'),c:await L(d,'core/cele.js'),j:await L(d,'core/jezyk.js'),a:await L(d,'core/plyty.js'),k:await L(d,'core/paragon.js')});
const P=await M('.'),E=await M('en'),N=await L('en','core/nazwy.js'),ex=new Map(N.CW),fd=new Map(N.JEDZENIE);
// listy: ta sama długość i kolejność
// en/ jest zamrożone na 1.48.0. Od 1.53.0 polska lista ma 155 ćwiczeń, więc zgadzać się musi początek (te numery siedzą w kodach „Podaj”), osiem ćwiczeń ma po polsku inny krok, dwa inną przerwę albo krążki (rozpiętki to nie ciężkie wyciskanie, hantle nie mają gryfu), a zamienników nie porównujemy, bo polskie biorą też nowe ćwiczenia
const KROK53=['Front raise','Dumbbell rear delt fly','Barbell shrug','Incline dumbbell fly','Cable curl','Cable hammer curl','Hip abduction machine','Hip adduction machine'];
ok(J(P.t.EXLIB.slice(0,E.t.EXLIB.length).map(n=>ex.get(n)))===J(E.t.EXLIB),'początek biblioteki ćwiczeń: '+E.t.EXLIB.length);
const PB=P.f.BASE.filter(x=>fd.has(x.name)); // angielska kopia jest zamrożona: polskie pozycje dodane później nie mają w niej pary
const POPR=new Set('Dżem;Dżem morelowy;Naleśniki z dżemem;Tort śmietankowy;Wuzetka;Frytki pieczone;Makrela pieczona;Lasagne;Kotlet mielony;Chleb pszenno-razowy;Gulasz wołowy;Kurczak pieczony (cały);Pomidory suszone;Kawa z mlekiem i cukrem;Flaki wołowe (zupa);Pieczeń wieprzowa;Golonka pieczona;Pierogi leniwe;Pyzy z mięsem;Krokiety z kapustą i grzybami;Jajka sadzone (2 szt.);Tortilla z kurczakiem i warzywami;Warzywa na patelnię (smażone);Sos boloński;Bakłażan pieczony;Cukinia smażona;Cepeliny (kartacze);Pieczeń rzymska;Kurczak w sosie własnym;Omlet;Jajecznica;Mleko kokosowe;Mleko kokosowe świeże;Mleko kokosowe z puszki;Baton proteinowy;Łazanki z kapustą;Sałatka makaronowa z kurczakiem;Sałatka owocowa;Boczek;Boczek wędzony pieczony;Boczek wędzony surowy;Chorizo;Chrupki kukurydziane;Chrzan tarty;Herbata mrożona (ice tea);Ice tea cytrynowa;Jogurt owocowy;Łosoś wędzony;Łosoś wędzony na zimno;Majonez lekki;Majonez light;Mięso mielone z indyka surowe;Mięso mielone z kurczaka surowe;Piwo bezalkoholowe;Ser topiony w plastrach;Serek śmietankowy;Śledź marynowany;Sos tatarski;Szynka gotowana'.split(';')),EB=new Map(E.f.BASE.map(x=>[x.name,x])); // liczby poprawione po zamrożeniu (tools/wzorce.txt, od 1.62.0 też etykiety: core/z-polki.js)
const ZNIKLY=['Chicken breast cold cut','Turkey breast cold cut']; // od 1.62.0 po polsku „Filet wędzony z kurczaka” i „Filet wędzony z indyka”
const zb=[...E.f.BASE.filter(x=>!ZNIKLY.includes(x.name)&&!PB.some(y=>fd.get(y.name)===x.name)).map(x=>x.name),...PB.filter(x=>{const e=EB.get(fd.get(x.name));return!e||(x.g!==e.g||x.kcal!==e.kcal)&&!POPR.has(x.name)}).map(x=>x.name)];ok(PB.length===E.f.BASE.length-ZNIKLY.length&&!zb.length,'wbudowana baza: '+E.f.BASE.length+' produktów, te same porcje i kalorie poza '+POPR.size+' poprawionymi '+zb.slice(0,5));
const plk=/[ąćęłńóśźż]/i;ok(!E.f.BASE.some(x=>plk.test(x.name)),'bez polskich liter w nazwach');
// wzorce: angielska nazwa dostaje to samo co polska
const zle=(L,f)=>L.filter(([a,b])=>!f(a,b)).map(x=>x[1]).slice(0,5);
const gryf=(X,n)=>X.t.BAR.test(n)&&!X.t.NOBAR.test(n),INNE53=['Incline dumbbell fly','Dumbbell Romanian deadlift'];
let z=zle(N.CW,(a,b)=>(['MAIN','BWX','LOADED'].every(k=>P.t[k].test(a)===E.t[k].test(b))&&gryf(P,a)===gryf(E,b)||INNE53.includes(b))&&(KROK53.includes(b)||P.t.stepDef(a)===E.t.stepDef(b)));ok(!z.length,'ćwiczenia: przerwa, krok i krążki jak po polsku '+z);
const GRP62=['Uszka z grzybami','Buraczki zasmażane','Chorizo','Chrzan tarty','Konserwa wołowa (corned beef)']; // dostały grupę po zamrożeniu, więc mają więcej zamienników
z=zle(N.JEDZENIE,(a,b)=>GRP62.includes(a)||P.f.grp(a)===E.f.grp(b)&&P.f.stt(a)===E.f.stt(b)&&!!P.f.prepFor(a)===!!E.f.prepFor(b)&&(P.f.prepFor(a)||{ls:[]}).ls.length===(E.f.prepFor(b)||{ls:[]}).ls.length&&P.f.unitsOf(a).length===E.f.unitsOf(b).length);ok(!z.length,'produkty: grupa, stan, przygotowanie i porcje domowe jak po polsku '+z);
// przygotowanie i zamienniki dla nazw spoza listy
for(const[n,g,pr]of[['Chicken Breast Fillets (Tesco)','drob',1],['Whole Milk (Walmart)','mleko',0],['Greek Yogurt (Fage)','jogurty',0],['Basmati Rice (Tilda)','kasze',1],['Pepperoni Pizza (DiGiorno)','dania',1],['Salmon Fillets (Aldi)','ryby',1],['Smoked Salmon (Lidl)','ryby',0],['Peanut Butter Crunchy (Skippy)','pasty',0],['Mleko 2% (Łaciate)','mleko',0]])ok(E.f.grp(n)===g&&!!E.f.prepFor(n)===!!pr,'z bazy sklepowej: '+n+' → '+E.f.grp(n)+(E.f.prepFor(n)?', '+E.f.prepLine(E.f.prepFor(n).ls[0]):''));
for(const[n,k,w]of[['Smith machine squat','LOADED',true],['Weighted pull-ups','BWX',true],['Bench press','MAIN',true],['Barbell curl','NOBAR',true],['Stretching','LOADED',false]])ok(E.t[k].test(n)===w,'ćwiczenie wpisane ręcznie: '+n+' '+k+' '+w);
// dane wymyślone: historia, plany, ulubione, ustawienia
const T=P.u.today(),H=n=>P.u.shift(T,-n),wo=(i,d,name,exs)=>({id:'w'+i,date:H(d),name,start:+P.u.pd(H(d))+6e7,end:+P.u.pd(H(d))+64e6,ex:exs.map(([n,w,r,s=3])=>({name:n,goal:'3 × 5–8',reps:'5-8',sets:Array(s).fill(0).map(()=>({w:String(w),r,done:true}))}))});
const dane={savedAt:1,settings:{kcal:2200,p:150,f:70,c:240,rest:90,restM:150,promo:0,exn:{'wyciskanie sztangi na lawce':'ławka na 3'},rx:{'wznosy bokiem':60},stp:{'martwy ciag':5},hold:{'moje cwiczenie':1},prep:{'piers z kurczaka surowa':{m:'Piekarnik',s:'200°C',d:'20 min',x:''}}},
 days:{[H(1)]:{id:H(1),items:P.f.BASE.filter((x,i)=>i%7===0).map((x,i)=>({id:'i'+i,meal:i%4,name:x.name,g:x.g,kcal:x.kcal,p:x.p,f:x.f,c:x.c})).concat([{id:'wl',meal:1,name:'Zupa babci Krysi',g:300,kcal:200,p:5,f:5,c:30}])}},
 foods:{a:{id:'a',name:'Zupa babci Krysi',kcal:70,p:2,f:2,c:9,g:300}},favs:{'f:jajko':{id:'f:jajko',u:5,name:'Jajko',kcal:143,p:12.5,f:9.7,c:.7,g:56},'f:zupa babci krysi':{id:'f:zupa babci krysi',u:2,name:'Zupa babci Krysi',kcal:70,p:2,f:2,c:9,g:300}},
 bought:{'k:jajko':{id:'k:jajko',name:'Jajko',kcal:143,p:12.5,f:9.7,c:.7,g:56,d:H(1),x:H(-9),o:0,u:5},'k:zupa babci krysi':{id:'k:zupa babci krysi',name:'Zupa babci Krysi',kcal:70,p:2,f:2,c:9,g:300,d:H(1),x:H(-9),o:1,u:5}},par:{jajka1:{id:'jajka1',n:'JAJKA L',u:5,f:{name:'Jajko',kcal:143,p:12.5,f:9.7,c:.7,g:56}}},
 routines:Object.fromEntries(P.t.PACKS[0].days.map((d,i)=>['r'+i,{id:'r'+i,o:i,d:d.d,name:d.name,ex:d.ex.map(([name,sets,reps])=>({name,sets,reps}))}])),
 workouts:Object.fromEntries([...N.CW.map(([n],i)=>wo('c'+i,3+i%20,'Push',[[n,20+i*2.5,6+i%4]])),wo(1,3,'Push',[['Wyciskanie sztangi na ławce','62,5',6],['Wznosy bokiem',7.5,12]]),wo(2,10,'Push',[['Wyciskanie sztangi na ławce',60,8]]),wo(3,17,'Moje',[['Moje ćwiczenie',10,5]]),{id:'b',kind:'cardio',name:'Basen',date:H(2),start:+P.u.pd(H(2)),end:+P.u.pd(H(2))+1,min:45,m:1000,ex:[]}].map(w=>[w.id,w]))};
P.s.adopt(kopia(dane));dane.workouts.akt={id:'akt',date:T,name:'Push',start:Date.now(),ex:['Wyciskanie sztangi na ławce','Podciąganie na drążku','Wznosy bokiem'].map(n=>P.t.mkEx(n,3,'5-8'))};
P.s.adopt(kopia(dane));E.s.adopt(kopia(dane));
const e=E.s.S;ok(e.workouts.w1.ex[0].name==='Barbell bench press'&&e.workouts.b.name==='Swimming','nazwy ćwiczeń i cardio po angielsku: '+e.workouts.w1.ex[0].name+', '+e.workouts.b.name);
ok(e.settings.exn['barbell bench press']==='ławka na 3'&&e.settings.hold['moje cwiczenie']===1,'ustawienia ćwiczeń przechodzą, własna notatka bez zmian');
ok(Object.keys(e.favs).includes('f:egg')&&e.foods.a.name==='Zupa babci Krysi','ulubione po angielsku, własne produkty bez zmian: '+Object.keys(e.favs));
ok(!plk.test(e.workouts.akt.ex.map(x=>x.note).join())&&/^Goal today: /.test(e.workouts.akt.ex[0].note),'cel w trwającym treningu: '+e.workouts.akt.ex.map(x=>x.note).join(' | '));
ok(J(E.k.kupLista(1).map(x=>x.name))===J(P.k.kupLista(1).map(x=>fd.get(x.name)||x.name))&&e.bought[E.k.kid('Egg')].name==='Egg','„Kupione ostatnio” po angielsku: '+E.k.kupLista(1).map(x=>x.name));
// płyty: te same numery, rekordy, ciężary i części ciała; tytuły i zdania po angielsku
{let s=7;const R=n=>{s=(s*1103515245+12345)%2147483648;return (s>>>9)%n},hist=[];for(let i=0,d=1500;i<700&&d>0;i++){d-=[1,1,1,2,2,3,4,11,15,30][R(10)];const k=1+R(6),ex=[];for(let j=0;j<k;j++){const n=N.CW[R(N.CW.length)][0],w=[0,20,40,60,80,95+i%9,100,100][R(8)],r=[5,8,10,12,3+R(9)][R(5)],m=R(5);ex.push({name:n,sets:Array(3+R(3)).fill(0).map((_,q)=>({w:m===1?w+q*5:w,r:m===2?Math.max(1,r-q):r,done:true}))})}hist.push({id:'h'+i,date:H(Math.max(0,d)),name:'Push',start:i,end:i+1,ex})}
const o={bw:80,reset:{[P.u.nz(N.CW[0][0])]:H(400)}},eh=kopia(hist).map(w=>({...w,ex:w.ex.map(x=>({...x,name:ex.get(x.name)}))}));
const a=P.a.albums(hist,{...o,reset:{'wyciskanie sztangi na ławce':H(400)}}),b=E.a.albums(eh,{...o,reset:{'barbell bench press':H(400)}}),nr=x=>J([x.id,x.nr,x.sets,x.reps,x.kg,x.rec,x.parts.length,x.tracks.map(t=>[t.bw,t.top,t.rec,!!t.old])]);
z=a.filter((x,i)=>nr(x)!==nr(b[i])).map(x=>x.id).slice(0,5);ok(a.length===b.length&&!z.length,'płyty: '+a.length+' z tymi samymi rekordami i liczbami '+z);
z=a.filter((x,i)=>x.lead!==b[i].lead).length;ok(!z,'płyty: ten sam główny numer, różnic '+z);
z=b.filter(x=>plk.test(x.title+x.sub+x.tracks.map(t=>t.short))||/undefined|null|NaN|Friday/.test(x.title+x.sub));ok(!z.length&&new Set(b.map(x=>x.title)).size===b.length,'płyty: tytuły po angielsku i bez powtórek '+J(z.slice(0,3).map(x=>x.title+' / '+x.sub)));
z=N.CW.filter(([,e])=>plk.test(E.a.shortName(e))||E.a.shortName(e).length>16);ok(!z.length,'krótkie nazwy na okładki mieszczą się '+z);
if(process.argv.includes('-v'))console.log([...new Map(b.map((x,i)=>[x.sub.replace(/[\d.,]+/g,'#'),a[i].title+' | '+x.title+' | '+x.sub])).values()].slice(0,170).join('\n'),'\n',N.CW.map(x=>x[1]+' → '+E.a.shortName(x[1])).join('; '))}
// silnik: te same liczby
// Od 1.58.0 polski cel ma dwa pola więcej (od, stoi), a plank rośnie o 2 albo 5 sekund zamiast o jedną
const wsp=(x,y)=>x&&y?Object.fromEntries(Object.keys(y).map(k=>[k,x[k]])):x;
z=zle(N.CW,(a,b)=>KROK53.includes(b)||b==='Plank'||J(wsp(P.t.nextT(a,5,8),E.t.nextT(b,5,8)))===J(E.t.nextT(b,5,8))&&J((P.t.plan12(a,8,12)||{}).out)===J((E.t.plan12(b,8,12)||{}).out)&&P.t.best(a)===E.t.best(b));ok(!z.length,'cele i rozpiski 12 tygodni identyczne poza ośmioma z innym krokiem i plankiem '+z);
ok(J(P.f.recents(1).map(x=>x.kcal))===J(E.f.recents(1).map(x=>x.kcal)),'ostatnio jedzone w tej samej kolejności');
const it=dane.days[H(1)].items;z=it.filter(i=>(fd.has(i.name)||!P.f.BASE.some(b=>b.name===i.name))&&P.f.foodAlts(i).length<E.f.foodAlts({...i,name:fd.get(i.name)||i.name}).length).map(i=>i.name);ok(!z.length,'„Zamień na” daje co najmniej tyle propozycji '+z);
// tam i z powrotem
const raz=J(E.s.S);E.s.adopt(kopia(E.s.S));ok(J(E.s.S)===raz,'drugie wczytanie nic nie zmienia');
const n=x=>{const k=o=>o&&typeof o==='object'&&!Array.isArray(o)?Object.fromEntries(Object.keys(o).sort().map(i=>[i,k(o[i])])):Array.isArray(o)?o.map(k):o;return J(k(x))};
const wr=E.j.naDrugi(kopia(E.s.S));P.s.adopt(kopia(dane));ok(n(wr)===n(P.s.S),'po powrocie do polskiej dane są takie same co do znaku');
console.log(fails?fails+' błędów':'Wszystko OK');process.exit(fails?1:0)})();
