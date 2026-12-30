// „Z lodówki” (core/lodowka.js): posiłek z rzeczy kupionych ostatnio. Dane wymyślone, lodówki losowane z wbudowanej bazy.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/lodowka.js [light|dark]   (sam silnik, bez przeglądarki: node tests/lodowka.js silnik)
const fs=require('fs');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const arg=process.argv[2]||'light',KOSZ=['Pierś z kurczaka surowa','Ryż biały suchy','Brokuł','Skyr naturalny','Banan','Płatki owsiane','Mleko 2%','Jajko','Chleb żytni','Szynka drobiowa','Pomidor','Migdały','Oliwa z oliwek','Tuńczyk w sosie własnym','Pierogi ruskie'];
const CEL={kcal:2600,p:180,pr:[160,200],f:80,c:300};
(async()=>{
const V='?v='+(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V);
const ST=await I('state.js'),{BASE}=await I('foods.js'),{lodowka,opis,rola,poraNa}=await I('lodowka.js'),{today,shift,nz}=await I('util.js'),{termin}=await I('paragon.js'),{bandOf}=await I('cele.js');
const t=today(),B=new Map(BASE.map(f=>[f.name,f])),F=n=>{const f=B.get(n);if(!f)throw Error('nie ma w bazie: '+n);return f};
const kup=(n,o=0,d=1)=>{const f=F(n);return{...f,d:shift(t,-d),x:shift(t,termin(n)-d),o}},je=(meal,n,g,id)=>{const f=F(n);return{id:id||n+meal,meal,name:n,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}};
const S=(kosz,items=[],set=CEL)=>{ST.setS(ST.blank());const s=ST.S;Object.assign(s.settings,set);kosz.forEach((n,o)=>s.bought['k:'+nz(n)]=kup(n,o));s.days[t]={id:t,items:[...items]};return s};
const nazwy=x=>x.L.map(q=>q.it.map(i=>i.name)),SN=[je(0,'Skyr naturalny',150),je(0,'Banan',120)];

/* ---------- silnik ---------- */
S(KOSZ,SN);let x=lodowka({h:13});
ok(x.m===1&&x.L.length===2&&nazwy(x)[0].includes('Pierś z kurczaka surowa')&&nazwy(x)[0].includes('Ryż biały suchy'),'obiad po śniadaniu: mięso z dodatkiem ('+x.L.map(q=>q.it.map(opis).join(' · ')).join(' | ')+')');
ok(x.L[0].it[0].name!==x.L[1].it[0].name,'dwie propozycje mają różną główną rzecz');
ok(x.L[0].p>=35&&x.L[0].kcal>=500&&x.L[0].kcal<=1100,`porcja obiadu przy celu 2600: ${Math.round(x.L[0].kcal)} kcal, ${Math.round(x.L[0].p)} g białka`);
S(KOSZ,SN,{kcal:0,p:0});x=lodowka({h:13});ok(x.L.length>0&&x.L.every(q=>!q.wcel&&q.it.every(i=>i.g===rola(i.name,F(i.name)).typ)),'bez celu: zwykłe porcje i żadnego „w celu” ('+x.L[0].it.map(opis).join(' · ')+')');
S(KOSZ,[...SN,je(1,'Pierś z kurczaka surowa',150),je(2,'Jajko',168)],{kcal:0,p:0});ok(!lodowka({h:20}).L.length,'bez celu po kolacji: nie namawia na przekąskę');
S(KOSZ,[je(0,'Ryż biały suchy',690),je(0,'Szynka drobiowa',400)]);ok(!lodowka({h:19}).L.length,'dzień już w celu albo ponad nim: bez propozycji');
S([]);ok(!lodowka({h:13}).L.length,'bez zakupów: nic');S(['Ketchup','Piwo jasne','Cebula','Chipsy ziemniaczane'].filter(n=>B.has(n)));ok(!lodowka({h:13}).L.length,'ketchup, piwo, cebula i chipsy to nie posiłek');
{const po=(it,h)=>{ST.S.days['2020-01-01']={id:'2020-01-01',items:it};const m=poraNa('2020-01-01',h);delete ST.S.days['2020-01-01'];return m};ok(po([],8)===0&&po([],13)===1&&po([],19)===2&&po(SN,9)===1&&po([je(2,'Jajko',112)],19)===3,'najbliższy posiłek z godziny i z tego, co wpisane')}
// zakupy nie mają ilości: świeże mięso znika po dwóch wpisach od zakupu, suche rzeczy zostają
let s=S(KOSZ,SN);s.days[shift(t,-1)]={id:shift(t,-1),items:[je(1,'Pierś z kurczaka surowa',150),je(1,'Ryż biały suchy',80)]};ok(nazwy(lodowka({h:13}))[0].includes('Pierś z kurczaka surowa'),'kurczak wpisany raz od zakupu: jeszcze jest');
s.days[t].items.push(je(0,'Pierś z kurczaka surowa',100));s.bought['k:'+nz('Ryż biały suchy')].d=shift(t,-3);x=nazwy(lodowka({h:13}));ok(x.length&&!x.flat().includes('Pierś z kurczaka surowa'),'po dwóch wpisach kurczaka już nie proponuje');
s=S(KOSZ,SN);Object.values(s.bought).find(b=>b.name==='Pierś z kurczaka surowa').off=1;ok(!nazwy(lodowka({h:13})).flat().includes('Pierś z kurczaka surowa'),'„Usuń z kupionych”: znika też z propozycji');
S(KOSZ,SN);x=lodowka({h:13});const drugi=nazwy(lodowka({h:13,nie:[nazwy(x)[0]]}));ok(!drugi.some(a=>[...a].sort().join()===[...nazwy(x)[0]].sort().join()),'nie powtarza zestawu z „Jak wczoraj”');
s=S(KOSZ,SN);s.days[shift(t,-2)]={id:shift(t,-2),items:[je(1,'Brokuł',300)]};x=lodowka({h:13}).L.flatMap(q=>q.it).find(i=>i.name==='Brokuł');ok(!x||x.g<=300,'własna porcja mieści się w granicach');
// ciąża: bez tego, czego się wtedy zwykle unika (cel jest wtedy wyłączony)
const RYZ=['Łosoś wędzony','Ser camembert','Chleb żytni','Pomidor'].filter(n=>B.has(n));S(RYZ,[],{kcal:0,p:0,prof:{preg:1}});ok(RYZ.length===4&&!nazwy(lodowka({h:8})).flat().some(n=>/Łosoś|camembert/.test(n)),'ciąża: bez wędzonego łososia i sera pleśniowego');
S(RYZ,[],{kcal:0,p:0});ok(nazwy(lodowka({h:8})).flat().some(n=>/Łosoś|camembert/.test(n)),'bez ciąży te same rzeczy są');
ok(rola('Bułka tarta')===null&&rola('Mąka pszenna')===null&&rola('Cebula')===null&&rola('Jajko').szt==='szt.','bułka tarta, mąka i cebula nie są posiłkiem, jajko liczy się w sztukach');
S(KOSZ);ok(opis({name:'Jajko',g:168})==='Jajko\u00a03\u00a0szt.'&&/2\u00a0kromki$/.test(opis({name:'Chleb żytni',g:80})),'opis w sztukach i kromkach');

// losowe dni: nic ponad pasmo, porcje w granicach, bez powtórzeń w zestawie
let sd=7;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/2**32},los=a=>a[Math.floor(rnd()*a.length)],P={};
for(const f of BASE){const q=rola(f.name,f);if(q)(P[q.k]=P[q.k]||[]).push(f.name)}
{const typy=['cieple','cieple','dodatek','dodatek','gotowane','surowe','pieczywo','pieczywo','miska','jajka','wedlina','ser','twarog','owoc','owoc','platki','mleko','orzechy','olej','maslo','puszka','danie','tortilla','smarowidlo','ryba','straczki'];
 const zle=[];let n=0,ms=0;for(let i=0;i<400;i++){const kcal=los([1500,1800,2200,2600,3100]),pas=bandOf(kcal),L=new Set,ile=8+Math.floor(rnd()*11);while(L.size<ile)L.add(los(P[los(typy)]));
  S([...L],[],{kcal,p:los([90,130,170]),pr:null,band:pas});let id=0;
  for(const h of[8,13,18,20]){const jest=ST.tot(ST.S.days[t].items).kcal,a=performance.now(),x=lodowka({h});ms+=performance.now()-a;for(const q of x.L){n++;const e=q.it.map(opis).join(' · ');
    if(jest+q.kcal>pas[1]+1)zle.push('ponad pasmo: '+e);if(new Set(q.it.map(k=>nz(k.name))).size<q.it.length)zle.push('dwa razy to samo: '+e);
    for(const k of q.it){const r=rola(k.name,F(k.name));if(!r||k.g<r.min-.1||k.g>r.max*1.5+.1)zle.push('porcja: '+opis(k))}}
   if(x.L[0])for(const k of x.L[0].it)ST.S.days[t].items.push({...k,id:'l'+id++,meal:x.m})}}
 ok(!zle.length&&n>1000,`400 losowych dni, ${n} propozycji: nic ponad pasmo, porcje zwykłe (${(ms/1600).toFixed(1)} ms na jedno liczenie)`+(zle.length?' '+zle.slice(0,5).join(' | '):''))}
if(arg==='silnik'){console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)}

/* ---------- ekran ---------- */
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
const otworz=async(set,items=SN)=>{S(KOSZ,items,set);const zapis=JSON.stringify({...ST.S,savedAt:1}),c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block'});
  await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},zapis);await c.route(u=>/openfoodfacts|anthropic/.test(u.hostname),r=>r.abort());
  const p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>errs.push(e.message));const[Y,M,D]=t.split('-').map(Number);await p.clock.install({time:new Date(Y,M-1,D,13,0)});await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(400);
  const items2=()=>p.evaluate(d=>JSON.parse(localStorage['fit.v1']).days[d].items,t),lod=p.locator('[data-z=lod]'),lista=async()=>{await p.locator('.dk [data-a=add]').tap();await p.clock.runFor(500)};if(!await lod.count())await lista();return{p,lod,items:items2,lista}}; // propozycje stoją na liście, którą otwiera „+”
{const{p,lod,items,lista}=await otworz(CEL);ok(await lod.count()===2&&(await lod.first().getAttribute('data-m'))==='1','obiad ma dwie propozycje „Z lodówki”, inne posiłki żadnej');
 const txt=(await lod.first().textContent()).replace(/\u00a0/g,' ');const lab=(await lod.first().getAttribute('aria-label')).replace(/\u00a0/g,' ');ok(/^Z lodówki(Kurczak|\p{L}+), /u.test(txt)&&/Kurczak/.test(txt)&&/Pierś z kurczaka \d+ g/.test(lab),'krótkie nazwy na karcie, pełne z gramami dla czytnika ekranu: '+txt+' / '+lab);ok(await lod.first().evaluate(e=>getComputedStyle(e).borderTopStyle)==='dashed','przerywana ramka jak przy innych propozycjach');
 await lod.first().scrollIntoViewIfNeeded();await p.screenshot({path:`${__dirname}/zrzuty/lodowka-${arg}.png`});
 await lod.first().tap();await p.clock.runFor(600);let it=await items();const ob=it.filter(i=>i.meal===1);ok(ob.length>=2&&it.length===SN.length+ob.length&&new Set(it.map(i=>i.id)).size===it.length,'jedno stuknięcie wpisuje cały obiad ('+ob.length+' rzeczy)');
 ok((await p.locator('#toast').textContent()).startsWith('Obiad z lodówki'),'komunikat z „Cofnij”');ok(await p.locator('.sec:has([data-a=add][data-m="1"]) pas-n').count()===ob.length,'gramy każdej rzeczy da się poprawić palcem na liście');
 await p.locator('#toast button').tap();await p.clock.runFor(400);await lista();ok((await items()).length===SN.length&&await lod.count()===2,'Cofnij: obiadu nie ma, propozycje wracają')}
{const{lod}=await otworz({kcal:0,p:0,f:0,c:0});const txt=(await lod.first().textContent()).replace(/\u00a0/g,' ');ok(await lod.count()===2&&/^Z lodówki(?! ·)/.test(txt)&&!/białka|celu/.test(txt),'bez celu: propozycje bez liczb celu ('+txt+')')}
{const{lod}=await otworz(CEL,[]);ok(await lod.count()>0,'pusty dzień o 13: propozycja obiadu, a nie śniadania');ok((await lod.first().getAttribute('data-m'))==='1','propozycja stoi przy obiedzie')}
ok(!errs.length,'bez błędów w konsoli '+errs.join(' | '));console.log(fails?fails+' FAILED':'ALL PASSED');await b.close();process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
