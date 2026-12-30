// Zaczepki: co Szlif wysuwa sam, bez prośby. Na pulpicie Diety staje z przodu najwyżej jedna rzecz dziennie, pominięta wraca po trzech dniach i nie zasłania następnych; po aktualizacji sam numer,
// gdy nie ma czego pokazać; w treningu jedna podpowiedź obsługi naraz i tylko w trzech pierwszych. Dziesięć wieczorów z rzędu tej samej osoby, dane wymyślone, kalendarz podstawiony.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/zaczepki.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{
const VER=(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+'?v='+VER),ST=await I('state.js'),{BASE}=await I('foods.js'),{shift}=await I('util.js');
const F=n=>BASE.find(f=>f.name===n),je=(meal,n,g)=>{const f=F(n);return{id:'i'+Math.random(),meal,name:n,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}},ms=(k,h=18)=>{const[Y,M,D]=k.split('-').map(Number);return+new Date(Y,M-1,D,h,0)};
const br=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[];
const Z='2026-11-16',DNI=10,calyD=d=>({id:d,items:[je(0,'Skyr naturalny',150),je(0,'Banan',120),je(1,'Pierś z kurczaka surowa',200),je(1,'Ryż biały suchy',100),je(1,'Brokuł',250),je(2,'Jajko',168),je(2,'Chleb żytni',80)]});
// miesiąc pełnych dni bez celu (więc jest pytanie „Jesz średnio…”), bez kopii, bez listy zakupów, basen w każdy wtorek; dni mierzone też są już pełne, bo każdy wieczór to osobne otwarcie
const dane=o=>{ST.setS(ST.blank());const s=ST.S;Object.assign(s.settings,{promo:0},o&&o.ust);for(let i=-28;i<DNI;i++){const d=shift(Z,i);s.days[d]=calyD(d)}
  for(const i of[-6,-13,-20]){const d=shift(Z,i);s.workouts['b'+i]={id:'b'+i,u:1,kind:'cardio',name:'Basen',date:d,start:ms(d),end:ms(d)+27e5,min:45,ex:[]}}
  if(o&&o.zm)o.zm(s);return JSON.stringify({...s,savedAt:1})};
const telefon=async(d,ls={})=>{const c=await br.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:arg,locale:'pl-PL',serviceWorkers:'block'});
  await c.addInitScript(([s,ls])=>{if(!localStorage.getItem('fit.v1')){localStorage.setItem('fit.zdr','1');for(const k in ls)localStorage.setItem(k,ls[k]);localStorage.setItem('fit.v1',s)}},[d,ls]);
  const otworz=async(k,h=21)=>{const p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(ms(k,h))});await p.goto(U);await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(500);
    p.tapp=async l=>{await p.locator(l).first().tap();await p.clock.runFor(700)};
    p.przod=()=>p.evaluate(()=>{const b=document.querySelector('.dk .plb [aria-pressed=true]');return b?b.dataset.k:''});p.zakl=()=>p.$$eval('.dk .plb button',L=>L.map(e=>e.dataset.k).join());return p};
  return{c,otworz}};
const KOL=['basen','kopia','cel','zak'];

// dziesięć wieczorów, człowiek na nic nie odpowiada
{const{c,otworz}=await telefon(dane()),byl=[],cicho=[];
 for(let i=0;i<DNI;i++){const p=await otworz(shift(Z,i)),a=await p.przod();await p.close();const q=await otworz(shift(Z,i),22),b=await q.przod();byl.push([a,b].filter(k=>KOL.includes(k)));cicho.push(await q.zakl());await q.close()}
 const d=byl.map(x=>[...new Set(x)].join('+')||'·');ok(byl.every(x=>new Set(x).size<=1),'najwyżej jedna rzecz z przodu każdego dnia: '+d.join(' '));
 ok(byl.every(x=>x.length!==1),'kto otworzy Szlif drugi raz tego samego wieczoru, widzi to samo');
 for(const k of KOL){const L=d.map((x,i)=>x===k?i:-1).filter(i=>i>=0);ok(L.length>0&&L.every((n,j)=>!j||n-L[j-1]>=3),`${k}: był z przodu i pominięty nie wraca przed trzecim dniem (dni ${L.map(n=>n+1).join(', ')})`)}
 ok(cicho.every(z=>KOL.some(k=>z.includes(k))),'a to, co czeka, jest cały czas pod zakładką');await c.close()}

// załatwiona albo odłożona rzecz nie wpuszcza następnej tego samego dnia
{const{c,otworz}=await telefon(dane()),p=await otworz(Z);const a=await p.przod();ok(a==='kopia','pierwszy wieczór: kopia ('+a+')');await p.tapp('[data-a=nagLater]');const b=await p.przod();ok(b==='m3'&&(await p.zakl()).startsWith('cel'),'po „Później” pasek wraca do przekąski, a pytanie o cel czeka pod zakładką: '+b+' | '+await p.zakl());
 await p.tapp('.dk [data-k=cel]');ok(/Jesz średnio/.test(await p.locator('.dk .pls').textContent()),'stuknięta zakładka dalej działa');await c.close()}

// poza limitem: zaczęta lista zakupów wraca na przód od razu, także gdy dziś stała tam już kopia
{const{c,otworz}=await telefon(dane({ust:{propNie:1},zm:s=>{s.workouts={}}})),p=await otworz(Z);const a=await p.przod();await p.tapp('[data-a=nagLater]');const b=await p.przod();await p.tapp('.dk [data-k=zak]');await p.tapp('.dk [data-a=zak]');await p.tapp('#sheet [data-a=close]');await p.close();
 const q=await otworz(shift(Z,1)),t=await q.locator('.dk .pls').textContent();ok(a==='kopia'&&b==='m3'&&await q.przod()==='zak'&&/^Lista zakupów/.test(t),`nowa lista czeka pod zakładką (${a}, ${b}), a zaczęta stoi z przodu: ${t}`);await c.close()}

// tylko trening: karta o kopii na Treningu ma tę samą zasadę
{const zm=s=>{s.days={};s.workouts={};for(let i=1;i<9;i++){const d=shift(Z,-2*i);s.workouts['w'+i]={id:'w'+i,u:1,name:'Góra',date:d,start:ms(d),end:ms(d)+36e5,ex:[{name:'Wyciskanie sztangi na ławce',sets:[{w:'60',r:'8',done:true,t:ms(d)+6e4}]}]}}},{c,otworz}=await telefon(dane({zm})),L=[];
 for(let i=0;i<4;i++){const p=await otworz(shift(Z,i));L.push(await p.locator('#v .card.nag').count());await p.close()}ok(L.join()==='1,0,0,1','karta o kopii na Treningu: pierwszy i czwarty dzień, nie codziennie ('+L.join()+')');await c.close()}

// kto nigdy nie domyka dnia (śniadanie i obiad, bez kolacji), też dostaje przypomnienie o kopii: w pierwszym dniu trzeciego tygodnia, zaraz po wpisaniu posiłku, a potem raz na tydzień
const bezKol=(od,b)=>s=>{s.workouts={};for(const k of Object.keys(s.days))if(k<shift(Z,od)||k>=Z)delete s.days[k];else s.days[k].items=s.days[k].items.filter(i=>i.meal<2);if(b)s.backupAt=ms(shift(Z,b))};
const zliczane=L=>L.map((k,i)=>k==='kopia'?i+1:0).filter(Boolean).join();
await Promise.all([
(async()=>{const{c,otworz}=await telefon(dane({zm:bezKol(-7)})),L=[],R=[],W=[];
 for(let i=0;i<15;i++){const p=await otworz(shift(Z,i),13);R.push(await p.przod());await p.tapp('[data-a=prop][data-m=d]');L.push(await p.przod());await p.close();const q=await otworz(shift(Z,i),19);W.push(await q.przod());await q.close()}
 ok(zliczane(L)==='8,15'&&L.every(k=>k==='kopia'||k==='m2'),'bez kolacji: kopia staje po wpisaniu posiłku w 15. dniu wpisów i znowu po tygodniu ('+L.join(' ')+')');
 ok(![...R,...W].includes('kopia'),'komuś, kto dopiero przyszedł coś wpisać, nie zasłania posiłku ('+[...new Set([...R,...W])].join(' ')+')');await c.close()})(),
// kto domyka dni, ma je dalej tylko wieczorem, także zaraz po aktualizacji, gdy nie ma jeszcze żadnego śladu
(async()=>{const{c,otworz}=await telefon(dane({zm:s=>{for(const k of Object.keys(s.days))if(k>=Z)delete s.days[k]}})),p=await otworz(Z,8);await p.tapp('.dk [data-a=add]');await p.tapp('#sheet [data-a=prop]');const a=await p.przod();ok(a==='m1','kto domyka dni, po śniadaniu widzi obiad, a nie kopię: '+a);await c.close()})(),
// „Później” oddaje miejsce kolacji, a zaczęta lista zakupów nie chowa kopii
(async()=>{const{c,otworz}=await telefon(dane({zm:bezKol(-20)}),{'fit.zacz':JSON.stringify({kopia:shift(Z,-8)})}),q=await otworz(Z,14);await q.tapp('.dk [data-k=zak]');if(!await q.locator('#shade.on').count())await q.tapp('.dk [data-a=zak]');await q.tapp('#sheet [data-a=close]');await q.close();const p=await otworz(Z,15);await p.tapp('[data-a=prop][data-m=d]');const a=await p.przod();await p.tapp('[data-a=nagLater]');const z=(await p.zakl()).split(',')[0],b=await p.przod();ok(a==='kopia'&&b==='m2'&&z==='zak','przed zaczętą listą zakupów, a „Później” od razu oddaje miejsce: '+[a,z,b].join(', '));await c.close()})(),
// kopia zrobiona: następne przypomnienie po posiłku dopiero, gdy ma dwa tygodnie
(async()=>{const w=[];for(const b of[-10,-15]){const{c,otworz}=await telefon(dane({zm:bezKol(-20,b)}),{'fit.zacz':JSON.stringify({kopia:shift(Z,-16)})}),p=await otworz(Z,13);await p.tapp('[data-a=prop][data-m=d]');w.push(await p.przod());await c.close()}ok(w.join()==='m2,kopia','kopia sprzed 10 dni: nic, sprzed 15 dni: przypomnienie ('+w.join(', ')+')')})(),
// ma cel kalorii, ale wpisuje same treningi: karta na Treningu, też raz na tydzień
(async()=>{const zm=s=>{s.days={};s.workouts={};for(const i of[2,5,9,12,15,18]){const d=shift(Z,-i);s.workouts['w'+i]={id:'w'+i,u:1,name:'Góra',date:d,start:ms(d),end:ms(d)+36e5,ex:[{name:'Wyciskanie sztangi na ławce',sets:[{w:'60',r:'8',done:true,t:ms(d)+6e4}]}]}}},{c,otworz}=await telefon(dane({ust:{kcal:2300,p:150,f:70,c:260},zm})),L=[];
 for(let i=0;i<12;i++){const p=await otworz(shift(Z,i),17);await p.tapp('#nav [data-t=trening]');L.push(await p.locator('#v .card.nag').count());await p.close()}ok(L.join('')==='000010000001','kto ma cel i same treningi, widzi kartę o kopii raz na tydzień ('+L.join('')+')');await c.close()})()]);

// aktualizacja bez nowości: numer i „Wpisy są na miejscu”, niczego nie chce
{const{c,otworz}=await telefon(dane(),{'fit.verpl':'1.50.0','fit.nowe':VER}),p=await otworz(Z,9);await p.clock.runFor(1500);ok(/Wpisy są na miejscu/.test(await p.locator('#toast').textContent())&&await p.locator('#toast button').isHidden()&&await p.locator('#upd').isHidden(),'nowa wersja bez nowości: sam numer, bez przycisku i bez paska');await c.close()}

// podpowiedzi obsługi w treningu: jedna naraz, a po trzech treningach żadna
{const L='Wyciskanie sztangi na ławce',tr=n=>s=>{s.workouts={};for(let i=1;i<=n;i++){const d=shift(Z,-3*i);s.workouts['w'+i]={id:'w'+i,u:1,name:'Góra',date:d,start:ms(d),end:ms(d)+36e5,ex:[{name:L,sets:[1,2,3].map(j=>({w:'60',r:'8',done:true,t:ms(d)+j*2e5}))}]}}
   s.workouts.a={id:'a',name:'Góra',date:Z,start:ms(Z,17),ex:[{name:L,reps:'6-10',sets:[{w:'60',r:'8',done:true,t:ms(Z,17)+6e4},{w:'60',r:'8'},{w:'60',r:'8'}]},{name:'Wiosłowanie sztangą',reps:'8-10',sets:[{w:'',r:'8'},{w:'',r:'8'}]}]}};
 for(const[n,ile]of[[0,1],[2,1],[3,0],[8,0]]){const{c,otworz}=await telefon(dane({zm:tr(n)})),p=await otworz(Z,17);const t=await p.$$eval('.whh',L=>L.map(e=>e.textContent));ok(t.length===ile&&(!ile||/^Pomyłka/.test(t[0])),`trening numer ${n+1}: ${t.length?t.join(' | '):'bez podpowiedzi'}`);
  if(!n){await p.evaluate(()=>localStorage.setItem('fit.popr','1'));await p.reload();await p.waitForSelector('.set.nx');const t=await p.$$eval('.whh',L=>L.map(e=>e.textContent));ok(t.length===1&&/^Inna liczba/.test(t[0]),'po poprawieniu serii w to miejsce wchodzi druga: '+t.join(' | '))}await c.close()}}

ok(!errs.length,'bez błędów na stronie'+(errs.length?': '+errs.join(' | '):''));
await br.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(2)});
