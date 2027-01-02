// „Co nowego” (core/nowosci.js): komunikat po aktualizacji, kropka przy zębatce, lista w Ustawieniach i „Pokaż”, które prowadzi prosto do rzeczy. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/nowosci.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{
const VER=(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],V='?v='+VER,I=f=>import('../core/'+f+V);
const {GRUPY,NOWE,nowsze}=await I('nowosci.js'),ST=await I('state.js'),{BASE}=await I('foods.js'),{today,shift,nz}=await I('util.js');
/* ---------- lista ---------- */
const nr=v=>v.split('.').reduce((a,x)=>a*1000+ +x,0);
ok(NOWE.length>=16&&new Set(NOWE.map(x=>x.k)).size===NOWE.length&&NOWE.every(x=>/^\d+\.\d+\.\d+$/.test(x.v)&&nr(x.v)<=nr(VER)&&GRUPY.some(([g])=>g===x.g)&&x.t&&x.o&&x.w),'każda rzecz ma wersję nie nowszą niż aplikacja, własny klucz, grupę, opis i miejsce');
ok(!nowsze(VER).length&&nowsze('0').length===NOWE.length&&nowsze('1.25.8').map(x=>x.k).join()===NOWE.filter(x=>nr(x.v)>nr('1.25.8')).map(x=>x.k).join()&&nowsze('1.9.0').length===NOWE.length,'nowsze(): liczby, nie litery (1.9.0 jest starsze niż 1.25.0)');
/* ---------- dane: miesiąc jedzenia, zakupy, treningi ---------- */
const t=today(),B=new Map(BASE.map(f=>[f.name,f]));let id=0;const je=(meal,n,g)=>{const f=B.get(n);return{id:'x'+(++id),meal,name:n,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}};
const DZ=[[je(0,'Skyr naturalny',150),je(0,'Banan',120),je(1,'Pierś z kurczaka surowa',200),je(1,'Ryż biały suchy',100),je(1,'Brokuł',250),je(2,'Jajko',168),je(2,'Chleb żytni',80)],[je(0,'Jajko',112),je(0,'Chleb żytni',80),je(1,'Makaron suchy',100),je(2,'Skyr naturalny',150)]];
const dane=(o={})=>{ST.setS(ST.blank());const s=ST.S;Object.assign(s.settings,{kcal:2300,p:140,pr:[125,150],f:75,c:270,promo:0});s.backupAt=Date.now();
  if(!o.pusto){for(let i=1;i<=28;i++){const d=shift(t,-i);s.days[d]={id:d,items:DZ[i%2].map(x=>({...x})),...(i%3?{}:{weight:75})}}s.days[t]={id:t,items:[je(0,'Banan',120)]};
    ['Pierś z kurczaka surowa','Ryż biały suchy','Brokuł'].forEach((n,i)=>s.bought['k:'+nz(n)]={...B.get(n),d:shift(t,-1),x:shift(t,9),o:i});
    for(let i=6;i>0;i--){const d=new Date();d.setHours(10,0,0,0);d.setDate(d.getDate()-i*3);s.workouts['w'+i]={id:'w'+i,name:'Góra',date:shift(t,-i*3),start:+d,end:+d+36e5,ex:[{name:'Wyciskanie sztangi na ławce',sets:[1,2,3].map(()=>({w:'60',r:'5',done:true}))}]}}}
  if(!o.pusto)s.routines.g={id:'g',name:'Góra',u:1,ex:[{name:'Wyciskanie sztangi na ławce',sets:3,reps:'5-8'},{name:'Wznosy bokiem',sets:3,reps:'12-15'}]};
  if(o.trening)s.workouts.a={id:'a',name:'Góra',date:t,start:Date.now()-6e5,ex:[{name:'Wyciskanie sztangi na ławce',sets:[{w:'60',r:'5',done:true},{w:'60',r:'5'}]}]};
  s.savedAt=Date.now();return JSON.stringify(s)};
/* ---------- ekran ---------- */
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']}),errs=[];
// ls: co było w pamięci telefonu przed otwarciem (fit.ver: poprzednia wersja, fit.nowe: do której nowości są obejrzane)
const otworz=async(st,ls={},o={},ad='')=>{const ctx=await b.newContext({viewport:{width:402,height:874},hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block',...o});
  await ctx.addInitScript(([s,ls])=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('test')){localStorage.setItem('test','1');if(s)localStorage.setItem('fit.v1',s);for(const k in ls)localStorage.setItem(k,ls[k])}},[st,ls]);
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U+ad);await p.waitForSelector('nav [data-t]');await p.waitForTimeout(250);
  const tap=require('./stuk')(p),n=s=>p.locator(s).count(),tx=s=>p.locator(s).first().innerText();return{p,ctx,tap,n,tx,ls:k=>p.evaluate(k=>localStorage.getItem(k),k),zak:x=>tap(x==='postep'?'[data-a=kal]':`nav [data-t=${x}]`)}};
const STARA={'fit.ver':'1.24.0','fit.uwagi':'https://claude.ai/artifact/przyklad'};

const nowe=async q=>{await q.tap('[data-a=settings]');await q.tap('#sheet .row[data-a=nowe]')};
const rozwin=async q=>{while(await q.n('#sheet [data-a=nwSt]'))await q.tap('#sheet [data-a=nwSt]')};
// po aktualizacji: żaden ekran nie dostaje karty; do listy prowadzi komunikat, a potem kropka
let q=await otworz(dane(),STARA);const kom=await q.tx('#toast');ok(kom.includes('Masz teraz Szlif '+VER)&&/co nowego/i.test(kom),'po aktualizacji komunikat mówi, która to wersja, i ma przycisk „Co nowego”: '+kom.replace(/\s+/g,' '));
for(const x of['trening','dieta','postep']){await q.zak(x);ok(!/co nowego/i.test(await q.tx(x==='postep'?'#sheet':'#v'))&&await q.n('.ib.kro')===1,x+': bez reklamy nowości, tylko kropka przy zębatce')}
await q.tap('#sheet .top [data-a=close]');await q.tap('[data-a=settings]');ok(/nowych rzeczy|nowe rzeczy/.test(await q.tx('#sheet .row[data-a=nowe]'))&&await q.p.locator('#sheet .row[data-a=nowe] .krw').isVisible(),'Ustawienia: ta sama kropka i liczba nowych rzeczy stoją przy „Co nowego”');await q.tap('#sheet .row[data-a=nowe]');await q.tap('#sheet .top [data-a=settings]');ok(await q.n('.ib.kro')===0&&await q.p.locator('#sheet .krw').isHidden(),'po otwarciu listy obie kropki znikają');await q.tap('#sheet .row[data-a=nowe]');const grupy=async z=>z.p.$$eval('#sheet .fh',L=>L.map(e=>e.textContent));
const G=g=>NOWE.filter(x=>x.g===g).length,widac=['dieta','trening','postep','ustaw'].reduce((a,g)=>a+(G(g)<5?G(g):3),0);
ok((await grupy(q)).join()==='Dieta,Trening,Kalendarz,Ustawienia'&&await q.n('#sheet div.row')===widac&&widac<NOWE.length,`Ustawienia → „Co nowego”: lista według miejsc, w dużych grupach trzy najnowsze (${widac} z ${NOWE.length})`);
await rozwin(q);ok(await q.n('#sheet div.row')===NOWE.length&&await q.n('#sheet [data-a=nwSt]')===0&&await q.p.evaluate(()=>document.querySelector('#sheet').scrollTop)>0,'„Starsze” dokłada resztę na miejscu, a lista nie skacze na górę');
await q.tap('#sheet .top [data-a=settings]');ok(await q.n('#sheet .row[data-a=nowe]')===1,'strzałka wraca z listy do Ustawień');
await q.ctx.close();

// przycisk w komunikacie prowadzi prosto do listy; same poprawki błędów (nic nowego do pokazania) mówią tylko, która to wersja
q=await otworz(dane(),{...STARA,'fit.nowe':[...new Set(NOWE.map(x=>x.v))].sort((a,b)=>nr(b)-nr(a))[1]});await q.p.waitForTimeout(500);await q.tap('#toast button');ok(/^co nowego$/i.test(await q.tx('#sheet h2'))&&(await q.p.$$eval('#sheet .fh',L=>L.map(e=>e.textContent)))[0]==='Nowe'&&await q.n('.ib.kro')===0&&await q.p.locator('#toast').isHidden(),'„Co nowego” w komunikacie otwiera listę z „Nowe” na górze');await q.ctx.close();
q=await otworz(dane(),{'fit.ver':'1.24.0','fit.nowe':VER});ok(/Wpisy są na miejscu/.test(await q.tx('#toast'))&&await q.p.locator('#toast button').isHidden()&&await q.n('.ib.kro')===0,'wersja bez nowości: sam komunikat, bez kropki');await q.ctx.close();
// kilka wersji z nowościami jednego dnia: przycisk „Co nowego” raz, potem sam numer; kropka przy każdej
q=await otworz(dane(),STARA);{const t1=await q.n('#toast.on');await q.p.evaluate(()=>localStorage.setItem('fit.verpl','1.24.0'));await q.p.reload();await q.p.waitForSelector('nav [data-t]');await q.p.waitForTimeout(500);ok(t1===1&&/Wpisy są na miejscu/.test(await q.tx('#toast'))&&await q.p.locator('#toast button').isHidden()&&await q.n('.ib.kro')===1,'druga aktualizacja tego samego dnia: sam numer i kropka')}await q.ctx.close();
// nowa osoba: dla niej nowe jest wszystko, więc bez kropki
q=await otworz('',{});ok(await q.ls('fit.nowe')===VER&&await q.n('.ib.kro')===0,'pierwsze uruchomienie: nic nie jest „nowe”');await q.ctx.close();
// w trakcie treningu
q=await otworz(dane({trening:1}),STARA);await q.zak('dieta');
await q.tap('[data-a=settings]');await q.tap('#sheet .row[data-a=nowe]');await q.tap('#sheet [data-a=nwGo][data-k=liczby]');ok(await q.p.locator('#nwp').isHidden(),'w trakcie treningu pasek nie zajmuje miejsca, bo nad nawigacją jest przerwa');await q.ctx.close();

// kilka nowych: osobno na górze, bez powtórzeń niżej
const OD=NOWE.find(x=>x.v!==NOWE[0].v).v,KIL=nowsze(OD);q=await otworz(dane(),{...STARA,'fit.nowe':OD});await nowe(q);await rozwin(q);const wier=await q.p.$$eval('#sheet .row',L=>L.map(e=>e.firstElementChild.firstChild.textContent));
ok((await grupy(q))[0]==='Nowe'&&wier.slice(0,KIL.length).join()===KIL.map(x=>x.t).join()&&new Set(wier).size===NOWE.length&&wier.length===NOWE.length,'lista: „Nowe” na górze, reszta niżej według miejsc, nic dwa razy');
await q.tap('#sheet [data-a=close]');
await q.tap('[data-a=settings]');await q.tap('#sheet .row[data-a=nowe]');ok((await grupy(q))[0]==='Nowe','do zamknięcia aplikacji „Nowe” zostaje na górze listy');await q.ctx.close();

// zwinięta lista: „Dalej” idzie po kolei, niczego nie pomija i nie włącza próby (Sędzia); włącza ją dopiero jej własne „Pokaż”, a „Dalej” idzie wtedy po tej samej liście, choć próba przestawia się w grupie
{const q=await otworz(dane(),STARA),sedz=()=>q.p.evaluate(()=>!!zapisane().settings.sedz),zam=()=>q.p.evaluate(()=>{if(document.querySelector('#shade').classList.contains('on'))document.querySelector('#sheet [data-a=close]').click()}),
 idz=async(sel,n,od=0)=>{const W=[];await q.tap(sel);for(let i=od;i<n;i++){W.push(await q.p.$eval('#nwt',e=>e.textContent));await zam();await q.p.waitForTimeout(400);if(i<n-1&&await q.p.locator('#nwp').isVisible())await q.tap('#nwp [data-a=nwGo]')}return W.every((w,i)=>w===`Co nowego: ${od+i+1}\u00a0z\u00a0${n}`)&&W[W.length-1]};
 await nowe(q);const K=await q.p.$$eval('#sheet [data-a=nwGo]',L=>L.map(e=>e.dataset.k)),n=K.length,s=K.indexOf('sedzia'),a=await idz('#sheet [data-a=nwGo]',n-1);ok(n>5&&s>0&&a&&!await sedz(),`zwinięta lista: ${n-1} rzeczy po kolei, a próba sama się nie włącza (${a})`);
 await q.tap('#nwp [data-a=nowe]');const b=await idz('#sheet [data-k=sedzia]',n,s);ok(b&&await sedz(),`„Pokaż” przy próbie włącza ją, a dalej idzie reszta (${b})`);await q.ctx.close()}

// „Pokaż” przy każdej rzeczy, po kolei paskiem
q=await otworz(dane(),{...STARA,'fit.skan':'kod'});const {p,tap}=q;await nowe(q);await rozwin(q);const ile=await q.n('#sheet [data-a=nwGo]'),K=await p.$$eval('#sheet [data-a=nwGo]',L=>L.map(e=>e.dataset.k)),GDZIE={polka:'dieta',przenies:'dieta',wagadn:'dieta',drugie:'dieta',przepis:'dieta',tytul:'dieta',trend:'dieta',tydzien:'dieta',ssmow:'trening',inaczej:'trening',dania:'dieta',zwin:'dieta',rece:'trening',superseria:'trening',dokoncz:'trening',piec:'dieta',pulpit:'dieta',cel:'dieta',karta:'dieta',wlasny:'dieta',menu:'dieta',palec:'dieta',etykieta:'dieta',porcje:'dieta',mail:'dieta',paragon:'dieta',zdanie:'dieta',mow:'dieta',zwykle:'dieta',resztki:'dieta',cardio:'trening',trmow:'trening',kuchnia:'dieta',dni:'dieta',lista:'dieta',lodowka:'dieta',stol:'dieta',miejsca:'dieta',zamowienie:'dieta',plan:'trening',plyty:'trening',sila:'trening',liczby:'dieta',partie:'trening'};
ok(ile>=13&&NOWE.filter(x=>!K.includes(x.k)).every(x=>/^W treningu|po północy$/.test(x.w)),`„Pokaż” ma ${ile} rzeczy, a bez niego są tylko te widoczne w trakcie treningu albo po północy`);
await tap('#sheet [data-a=nwGo]');
const krok=async(p,x,i,n,pasek)=>{await p.waitForTimeout(420);await p.waitForFunction(()=>{const e=document.querySelector('.tu'),y=e?e.getBoundingClientRect().top:0,stoi=y===window.__y;window.__y=y;return stoi},null,{polling:80,timeout:3000}).catch(()=>{}); // arkusz na wolnej maszynie jeszcze wjeżdża
  // rzecz jest na ekranie, nic jej nie zasłania, a w ramce jest tylko ona
  const r=await p.evaluate(()=>{const e=document.querySelector('.tu');if(!e)return{brak:document.querySelector('#toast span').textContent};const q=e.getBoundingClientRect(),c=document.elementFromPoint(q.left+q.width/2,q.top+Math.min(q.height/2,30));return{w:q.width>20&&q.height>20&&q.top>=0&&q.bottom<=innerHeight+1&&(e===c||e.contains(c)||!!c&&(c.contains(e)||c.id==='mpo'&&e.matches('#sheet h2'))),t:document.querySelector('nav [aria-current=true]').dataset.t,l:document.querySelectorAll('.tu').length,ar:document.querySelector('#shade').classList.contains('on'),n:document.querySelector('#nwt').textContent}});
  ok(r.w&&r.l===1&&(!GDZIE[x.k]||r.t===GDZIE[x.k])&&(!pasek||r.n===pasek),`${i+1}. ${x.t}: widać na ekranie i jest w ramce`+(r.w?'':' '+JSON.stringify(r)));
  if(x.k==='mail'){const bok=async()=>{await p.waitForSelector('prz-n.ot',{timeout:3000});const c=await p.evaluate(()=>[...document.querySelectorAll('prz-n.ot>.pzp')].filter(e=>getComputedStyle(e).visibility==='visible').map(e=>e.className).join());await p.waitForSelector('prz-n.ot',{state:'detached',timeout:3000});return c},a=await bok(),b=await bok();ok(a==='pzp l'&&b==='pzp r','   wiersz sam odsłania najpierw jedno, potem drugie pole i wraca')}
  if(process.env.ZRZUTY)await p.waitForTimeout(400),await p.screenshot({path:`${process.env.ZRZUTY}/${arg}-${pasek?'pl':'en'}-${String(i+1).padStart(2,'0')}-${x.k}.png`});
  return r};
const KD=K.filter(k=>k!=='sedzia'),ileD=KD.length; // próba ma własne „Pokaż”
for(let i=0;i<ileD;i++){const r=await krok(p,NOWE.find(x=>x.k===KD[i]),i,ileD,`Co nowego: ${i+1}\u00a0z\u00a0${ileD}`);
  if(r.ar)await tap('#sheet [data-a=close]');if(i<ileD-1)await tap('#nwp [data-a=nwGo]')}
ok(/^koniec$/i.test(await q.tx('#nwp [data-a=nwGo]')),'ostatnia rzecz: zamiast „Dalej” jest „Koniec”');
await tap('#nwp [data-a=nowe]');ok(await q.n('#sheet [data-a=nwGo]')===ile,'„Lista” na pasku wraca do listy, rozwiniętej tak samo');await tap('#sheet [data-a=close]');
const nad=await p.evaluate(()=>{const a=document.querySelector('#nwp').getBoundingClientRect(),n=(document.querySelector('#v .dk')||document.querySelector('nav')).getBoundingClientRect();scrollTo(0,1e6);const L=[...document.querySelectorAll('#v .sec')].pop().getBoundingClientRect();return[Math.round(a.bottom-n.top),L.bottom<=a.top+1]});ok(Math.abs(nad[0])<4&&nad[1],'pasek stoi nad nawigacją i nie zasłania dołu strony ('+nad+')'); // w ciemnym nawigacja ma jeszcze linię u góry
await tap('#nwp [data-a=nwGo]');ok(await p.locator('#nwp').isHidden()&&!await p.evaluate(()=>document.body.classList.contains('upd')),'„Koniec” chowa pasek');
ok(await q.ls('fit.skan')==='kod'&&await p.evaluate(k=>{const s=zapisane();return s.days[k].items.length===1&&Object.keys(s.routines).join()==='g'},t),'samo oglądanie niczego nie dopisuje i nie zmienia zapamiętanej zakładki skanowania');
await p.waitForTimeout(3200);ok(await q.n('.tu')===0,'ramka znika sama');await q.ctx.close();

// czego jeszcze nie widać, bo dziennik jest pusty: komunikat zamiast pustego ekranu
q=await otworz(dane({pusto:1}),STARA);await nowe(q);await rozwin(q);for(const k of['mail','lista','lodowka','plyty']){await q.tap(`#sheet [data-k=${k}]`);const s=await q.tx('#toast span');ok(s===NOWE.find(x=>x.k===k).b&&!await q.n('.tu'),`pusty dziennik, ${k}: „${s}”`);await q.tap('#nwp [data-a=nowe]')}await q.ctx.close();
// bez adresu strony na uwagi nie ma o niej mowy
q=await otworz(dane(),{'fit.ver':'1.24.0'});await nowe(q);await rozwin(q);ok(await q.n('#sheet [data-k=uwagi]')===0&&await q.n('#sheet .row')===NOWE.length-1,'„Zgłoś uwagę” jest na liście tylko u osoby, która ma adres strony');await q.ctx.close();
// wąski telefon i ograniczony ruch
q=await otworz(dane(),STARA,{viewport:{width:320,height:568},reducedMotion:'reduce'});const wys=()=>q.p.evaluate(()=>{const s=document.querySelector('#sheet');return document.documentElement.scrollWidth<=innerWidth&&s.scrollWidth<=s.clientWidth&&[...document.querySelectorAll('#sheet .row *,#nwp *')].every(e=>!e.offsetParent||e.getBoundingClientRect().right<=innerWidth)});
const w1=await wys();await nowe(q);await rozwin(q);const w2=await wys();await q.tap('#sheet [data-k=lista]');await q.p.waitForTimeout(300);ok(w1&&w2&&await wys()&&await q.p.evaluate(()=>getComputedStyle(document.querySelector('.tu')).animationName)==='none','320 px: nic nie wystaje, a przy ograniczonym ruchu ramka nie mruga');await q.ctx.close();
// po angielsku: bez rzeczy, które znają tylko polskie nazwy, a reszta prowadzi do celu tak samo
q=await otworz(dane(),STARA,{},'en/');await nowe(q);await rozwin(q);const EN=await q.p.$$eval('#sheet [data-a=nwGo]',L=>L.map(e=>({k:e.dataset.k,t:e.parentNode.firstElementChild.firstChild.textContent})));
ok(EN.length>=8&&!EN.some(x=>['paragon','zdanie','lista','lodowka','plan','stol','miejsca'].includes(x.k))&&!/[ąćęłńóśźż]/i.test(await q.tx('#sheet')),`en: ${EN.length} rzeczy z „Show”, bez polskich`);
const ED=EN.filter(x=>x.k!=='sedzia');await q.tap('#sheet [data-a=nwGo]');for(let i=0;i<ED.length;i++){const r=await krok(q.p,ED[i],i,ED.length);if(r.ar)await q.tap('#sheet [data-a=close]');if(i<ED.length-1)await q.tap('#nwp [data-a=nwGo]')}await q.ctx.close();
// angielska kopia stoi na swoim numerze, więc zmiana języka to nie aktualizacja: bez komunikatu i bez nowej kopii „przed aktualizacją”, a takich kopii są tylko trzy
{const VE=(fs.readFileSync(__dirname+'/../en/ui/app-en.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],q=await otworz(dane(),{'fit.ver':VE,'fit.nowe':VER}),kop=()=>q.p.evaluate(v=>import(new URL('platform/store.js?v='+v,location.origin+'/')).then(m=>m.beforeUpdate()).then(L=>L.map(x=>x.ver).join()),VER);
 const jezyk=async en=>{await q.tap('.ib[data-a=settings]');await q.tap('#sheet [data-a=settings][data-s=info]');await q.tap('#sheet [data-a=lang]');await q.p.waitForURL(u=>/\/en\/$/.test(u.pathname)===en);await q.p.waitForSelector('nav [data-t]');await q.p.waitForTimeout(500);return await q.p.locator('#toast.on').count()?q.tx('#toast'):''};
 const t0=await q.tx('#toast'),k0=await kop(),e=await jezyk(true),p=await jezyk(false),k1=await kop();ok(t0.includes('Masz teraz Szlif '+VER)&&k0===VE&&!e&&!p&&k1===VE,`po aktualizacji z ${VE} jedna kopia, a po angielsku i z powrotem ani komunikatu, ani nowej kopii: ${[k0,e,p,k1].join(' | ')}`);await q.ctx.close()}
ok(!errs.length,'bez błędów na stronie'+(errs.length?': '+errs.join(' | '):''));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
