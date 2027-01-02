// Lista zakupów (core/zakupy.js): z tego, co ktoś zwykle je. Dane wymyślone, dzienniki losowane z wbudowanej bazy.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/zakupy.js [light|dark]   (sam silnik, bez przeglądarki: node tests/zakupy.js silnik)
const fs=require('fs');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const arg=process.argv[2]||'light',CEL={kcal:2100,p:125,pr:[115,135],f:65,c:250};
(async()=>{
const V='?v='+(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V);
const ST=await I('state.js'),{BASE,grp}=await I('foods.js'),Z=await I('zakupy.js'),{today,shift,nz}=await I('util.js'),{kid}=await I('paragon.js'),{lodowka}=await I('lodowka.js');
let t=today();const B=new Map(BASE.map(f=>[f.name,f])),F=n=>{const f=B.get(n);if(!f)throw Error('nie ma w bazie: '+n);return f};let nr=0;
const je=(meal,n,g)=>{const f=F(n);return{id:'x'+(++nr),meal,name:n,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}};
const DZ=[[je(0,'Skyr naturalny',150),je(0,'Banan',120),je(1,'Pierś z kurczaka surowa',200),je(1,'Ryż biały suchy',100),je(1,'Brokuł',250),je(1,'Oliwa z oliwek',10),je(2,'Jajko',168),je(2,'Chleb żytni',80)],
 [je(0,'Jajko',112),je(0,'Chleb żytni',80),je(0,'Pomidor',100),je(1,'Wołowina mielona 10%',150),je(1,'Makaron suchy',100),je(2,'Skyr naturalny',150),je(3,'Czekolada mleczna',25)]];
// S(ile dni wpisów, ustawienia, dzień i → rzeczy)
const S=(ile=28,set=CEL,co=i=>DZ[i%2])=>{ST.setS(ST.blank());const s=ST.S;Object.assign(s.settings,set);for(let i=1;i<=ile;i++){const d=shift(t,-i);s.days[d]={id:d,items:co(i).map(x=>({...x}))}}return s};
const wez=(dni=7)=>{const z=Z.lista();ST.S.lista={_:{id:'_',d:t,dni}};let o=0;for(const x of z.L)ST.S.lista[x.id]={...x,o:o++};for(const x of z.moze)ST.S.lista[x.id]={...x,m:1,o:o++};return z},P=n=>ST.S.lista['k:'+nz(n)],n7=(n,d=7)=>Z.ile(P(n),d);

/* ---------- silnik ---------- */
S(3);ok(!Z.lista().L.length,'trzy dni wpisów: za mało na listę');
S();let z=wez();ok(z.L.length>=7&&z.L.every((x,i,a)=>!i||a[i-1].sek<=x.sek),'lista z 28 dni, po kolei jak w sklepie: '+z.L.map(x=>x.name+' '+Z.ilTxt(Z.ile(x,7),x.j).replace(/\u00a0/g,' ')).join(', '));
ok(n7('Pierś z kurczaka surowa')===700&&n7('Skyr naturalny')===7&&n7('Jajko')%2===0&&n7('Jajko')*56>=6*140,'mięso w gramach, skyr w kubkach, jajka w całych pudełkach');
ok(n7('Pierś z kurczaka surowa',3)===300&&n7('Pierś z kurczaka surowa',14)===1400,'liczba dni zmienia ilości');
ok(z.moze.some(x=>x.name==='Oliwa z oliwek'&&!x.kap)&&!z.L.some(x=>x.name==='Oliwa z oliwek'),'oliwa: „Sprawdź w domu”, a nie nowa butelka co tydzień');
ok(z.moze.some(x=>x.name==='Czekolada mleczna'&&x.kap)&&!z.L.some(x=>/Czekolada/.test(x.name)),'czekolada tylko w zachciankach');
S(28,CEL,i=>i%2?[je(1,'Pierś z kurczaka grillowana',150),je(1,'Ryż biały ugotowany',250),je(0,'Kawa czarna',200)].filter(Boolean):DZ[1]);z=Z.lista();ok(z.L.some(x=>x.name==='Pierś z kurczaka surowa'&&x.gd>75)&&!z.L.some(x=>/grillowana|ugotowany|Kawa/.test(x.name)),'ugotowane kupuje się surowe i więcej, kawy nie ma');
S(28,CEL,i=>i===20?[...DZ[0],je(1,'Łosoś',150)]:DZ[i%2]);ok(!Z.lista().L.some(x=>x.name==='Łosoś'),'raz na miesiąc to nie zwyczaj');

// odhaczanie, „Kupione ostatnio” i „Z lodówki”
let s=S();s.days[t]={id:t,items:DZ[0].slice(0,2).map(x=>({...x}))};wez();const stary={id:'k:brokul',name:'Brokuł',kcal:34,p:3,f:0,c:7,g:200,d:shift(t,-9),x:shift(t,-2),u:1};s.bought['k:brokul']=stary;
Z.odhacz(P('Brokuł'),1);Z.odhacz(P('Pierś z kurczaka surowa'),1);Z.odhacz(P('Ryż biały suchy'),1);ok(s.bought['k:piers z kurczaka surowa'].q===700&&s.bought['k:brokul'].d===t&&s.bought['k:brokul'].x>t,'odhaczone jest w „Kupione” z ilością i dzisiejszą datą');
let l=lodowka({h:13});ok(l.m===1&&l.L[0].it.some(i=>i.name==='Pierś z kurczaka surowa'),'„Z lodówki” układa z tego obiad bez paragonu');
Z.odhacz(P('Brokuł'),0);ok(s.bought['k:brokul']===stary&&!P('Brokuł').ok,'odznaczenie oddaje wcześniejszy zakup');Z.odhacz(P('Ryż biały suchy'),0);ok(!s.bought['k:ryz bialy suchy'],'a jak nie było, zabiera z „Kupione”');
const kur=()=>lodowka({h:13}).L.some(q=>q.it.some(i=>i.name==='Pierś z kurczaka surowa'));Z.odhacz(P('Ryż biały suchy'),1);const jeKur=g=>s.days[t].items.push(je(0,'Pierś z kurczaka surowa',g));jeKur(150);jeKur(150);const zost=()=>lodowka({h:13}).L.flatMap(q=>q.it).filter(i=>i.name==='Pierś z kurczaka surowa').map(i=>i.g);ok(kur(),'kupione 700 g, zjedzone 300 g w dwóch wpisach: kurczak jeszcze jest');jeKur(280);ok(zost().every(g=>g<=120),'zostało 120 g: porcja nie jest większa ('+zost()+')');jeKur(70);ok(!kur(),'zjedzone 650 g: kurczaka nie proponuje');
S().bought['k:piers z kurczaka surowa']={id:'k:piers z kurczaka surowa',...F('Pierś z kurczaka surowa'),d:t,x:shift(t,3),q:700};wez();ok(n7('Pierś z kurczaka surowa')===0&&n7('Pierś z kurczaka surowa',14)>0,'co jest w domu, nie wchodzi na listę, a przy 14 dniach dochodzi reszta');
S();wez();P('Pomidor').ok=1;P('Banan').n=0;ST.S.lista['t:papier']={id:'t:papier',name:'Papier toaletowy',t:1,sek:5,o:99};const tx=Z.listaTxt();ok(!/Pomidor|Banan/.test(tx)&&/- Papier toaletowy\n/.test(tx)&&/- Skyr naturalny 7 × 150 g/.test(tx.replace(/\u00a0/g,' ')),'do wysłania: bez rzeczy z koszyka i wyrzuconych');
ST.S.lista.zla={id:'zla',name:'Bez jednostki',gd:5};ST.S.lista.pusta={id:'pusta'};ok(!Z.wszystkieL().some(x=>/zla|pusta/.test(x.id))&&Z.glowa(),'niepełna pozycja z poprawianej kopii jest pomijana');{const g=ST.S.lista._;ST.S.lista._={id:'_'};ok(!Z.glowa(),'niepełny nagłówek: nie ma listy');ST.S.lista._=g}
Z.odhacz(ST.S.lista['t:papier'],1);ok(!ST.S.bought['t:papier'],'papier toaletowy nie trafia do jedzenia');

// białko do celu
S(28,{...CEL,p:140,pr:[130,150],kcal:1600});let b=Z.bialko(7);ok(b&&b.br>=8&&/Skyr|Twaróg|Serek/.test(b.x.name)&&Z.ile(b.x,7)<=7,'brak białka: '+(b&&b.br+' g, '+b.x.name+' '+Z.ilTxt(Z.ile(b.x,7),b.x.j)));
S(28,{...CEL,p:80,pr:[70,90]});ok(!Z.bialko(7),'białka dość: bez propozycji');S(28,{...CEL,kcal:0,p:0,pr:null});ok(!Z.bialko(7),'bez celu: bez propozycji');
S(28,{...CEL,p:180,pr:[160,200]},()=>[je(0,'Banan',200),je(1,'Ryż biały suchy',300),je(1,'Pierś z kurczaka surowa',200),je(2,'Oliwa z oliwek',50)]);ok(!Z.bialko(7),'kto nie je nabiału ani tofu, nie dostaje nabiału');

// losowe dzienniki: żadnych dziwnych ilości, ta sama rzecz raz, więcej dni to nie mniej zakupów
{let sd=3;const u=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/2**32},zle=[];let n=0;const J=BASE.filter(f=>f.kcal>0&&f.g>0);
 for(let i=0;i<300;i++){const moje=Array.from({length:18},()=>J[Math.floor(u()*J.length)]);S(5+Math.floor(u()*24),CEL,()=>moje.filter(()=>u()<.5).map(f=>je(Math.floor(u()*4),f.name,Math.max(5,Math.round(f.g*(.6+u()*.8))))));
  const l=Z.lista(),id=[...l.L,...l.moze].map(x=>x.id);if(new Set(id).size!==id.length)zle.push('dwa razy ta sama');
  for(const x of [...l.L,...l.moze]){let p=-1;for(let d=1;d<=14;d++){const q=Z.ile(x,d);n++;if(!Number.isFinite(q)||q<0||q<p)zle.push(x.name+' '+d+' dni: '+q+' po '+p);p=q;const g=q*x.j.g,trz=x.gd*d;if(q&&g>Math.max(trz*1.5+x.j.g*Math.max(x.j.st,x.j.m)*1.01,x.j.g*x.j.m))zle.push(x.name+' '+d+' dni: '+g+' g zamiast '+Math.round(trz));if(g<trz*.6-60&&g+x.j.g*x.j.st<trz)zle.push(x.name+' za mało: '+g+' z '+Math.round(trz))}}}
 ok(!zle.length,n+' losowych ilości ma sens '+[...new Set(zle)].slice(0,5).join(' | '))}
if(arg==='silnik'){console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)}

/* ---------- ekran ---------- */
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'); // przed „+” wybiera posiłek na pulpicie
const naZak=async p=>{const z=p.locator('.dk [data-k=zak][aria-pressed=false]');if(await z.count()){await z.tap();await p.clock.runFor(900)}}; // zakładka „Zakupy” na pulpicie
t=shift(t,-require('./zwykly-dzien'));// na ekranie zwykły dzień, bez pytania o świąteczny stół
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',br=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
const otworz=async(ile,set=CEL,zmien,ios)=>{S(ile,set);ST.S.days[t]={id:t,items:DZ[0].slice(0,2).map(x=>({...x}))};zmien&&zmien(ST.S);const zapis=JSON.stringify({...ST.S,savedAt:1}),c=await br.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block'});
  await c.addInitScript(([s,ios])=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s);if(!ios)return; // iPhone oddaje dotyk systemowemu przełącznikowi
    Object.defineProperty(HTMLInputElement.prototype,'switch',{value:false,writable:true});addEventListener('touchstart',e=>{if(e.target.matches('input[switch]'))e.preventDefault()},{passive:false,capture:true});addEventListener('touchend',e=>{if(e.target.matches('input[switch]')&&!e.defaultPrevented)e.target.click()})},[zapis,ios]);await c.route(u=>/openfoodfacts|anthropic/.test(u.hostname),r=>r.abort());
  const p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>errs.push(e.message));const[Y,M,D]=t.split('-').map(Number);await p.clock.install({time:new Date(Y,M-1,D,14,30)});await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(400);
  const st=()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1'])),tap=async(l,ms=500)=>{await posilek(p,l);await p.locator(l).first().tap();await p.clock.runFor(ms)},cdp=await c.newCDPSession(p);
  const palec=async(l,dx,dy=0)=>{await p.locator(l).first().evaluate(e=>{const s=document.querySelector('#sheet');s.scrollTop+=e.getBoundingClientRect().top-innerHeight/2});const q=await p.locator(l).first().boundingBox(),x=q.x+q.width/2,y=q.y+q.height/2,T=(type,k)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx*k,y:y+dy*k,id:1}]});
    await T('touchStart',0);for(let i=1;i<=12;i++){await T('touchMove',i/12);await p.clock.runFor(16)}await T('touchEnd');await p.clock.runFor(500)};return{p,st,tap,palec}};
{const{p,st,tap}=await otworz(28);ok(await p.locator('.dk [data-k=zak]').count()===1&&await p.locator('[data-a=zak]').count()===0,'propozycja listy: jedna, zakładka na pulpicie');await tap('[data-a=add][data-m="1"]');ok(await p.locator('#sheet [data-a=prop]').count()>0&&await p.locator('[data-z=lod]').count()===0,'przed zakupami nie ma „Z lodówki”');await tap('#sheet [data-a=close]');
 await naZak(p);await tap('[data-a=zak]');const zk=p.locator('.zk');ok(await zk.count()>=7,'jedno stuknięcie: '+await zk.count()+' rzeczy na liście');await p.screenshot({path:`${__dirname}/zrzuty/zakupy-${arg}.png`});
 const qx=await p.locator('.zk .ptk').first().evaluate(e=>{const a=e.getBoundingClientRect(),b=e.nextElementSibling.getBoundingClientRect();return a.right<=b.left&&Math.abs(a.y+a.height/2-b.y-b.height/2)<4});ok(qx,'ptaszek stoi przed nazwą');
 const K='.zk[data-id="k:piers z kurczaka surowa"]',R='.zk[data-id="k:brokul"]';await tap(K+' .qx');await tap(R+' .qx');let x=await st();ok(x.bought['k:piers z kurczaka surowa'].q===700&&(await p.locator('#sheet .top h2').textContent())==='Zakupy 2 z '+await zk.count(),'ptaszek od razu w „Kupione”, licznik w tytule');
 await p.locator(R+' .qx').dblclick();await p.clock.runFor(500);x=await st();ok(!x.bought['k:brokul'],'podwójne stuknięcie działa jak jedno');await tap(R+' .qx');
 await p.fill('#zkq','papier toaletowy');await tap('[data-a=zkDop]');await p.fill('#zkq','cebula');await p.press('#zkq','Enter');await p.clock.runFor(400);x=(await st()).lista;ok(x['t:papier toaletowy'].t===1&&x['k:cebula'].kcal>0,'dopisane: papier zwykłym tekstem, cebula z wartościami');
 await tap('[data-a=zkPlus]');ok(Object.values((await st()).lista).filter(x=>x.m).length<Object.values(x).filter(x=>x.m).length,'„Sprawdź w domu” dokłada do listy');
 await tap('[data-a=zkOd]');ok(!Object.values((await st()).lista).some(x=>x.ok),'lista od nowa');await tap('#toast button');ok((await st()).lista['k:piers z kurczaka surowa'].ok===1,'Cofnij oddaje starą');
 await tap('#sheet [data-a=close]');ok(await p.locator('.dk [data-k=zak]').count()===1,'niedokończona lista jest na pulpicie');await naZak(p);ok(/2 z \d+/.test(await p.locator('.dk [data-a=zak]').textContent()),'i mówi, ile już w koszyku');
 await tap('[data-a=add][data-m="1"]');ok(await p.locator('#sheet [data-z=lod][data-m="1"]').count()>0,'przy obiedzie jest „Z lodówki” z tego, co odhaczone');ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'nic nie wychodzi w bok')}
{const{p,st,tap}=await otworz(28,{...CEL,p:140,pr:[130,150],kcal:1600});await naZak(p);await tap('[data-a=zak]');const a=(await st()).lista;await tap('[data-a=zkBialko]');const b=(await st()).lista;ok(a._.sw===1&&!b._.sw&&Object.keys(b).length>=Object.keys(a).length,'białko do celu: jedno stuknięcie i jest na liście');
 await tap('#toast button');ok(JSON.stringify((await st()).lista)===JSON.stringify(a),'  „Cofnij” oddaje listę nietkniętą, więc jutro ułoży się od nowa')}
for(const ios of[0,1]){const{p,st,tap,palec}=await otworz(28,CEL,null,ios),w=ios?'iPhone: ':'',li=async n=>(await st()).lista['k:'+n],K=n=>`.zk[data-id="k:${n}"]`,sc=()=>p.evaluate(()=>document.querySelector('#sheet').scrollTop),naSr=l=>p.locator(l).evaluate(e=>{const s=document.querySelector('#sheet');s.scrollTop+=e.getBoundingClientRect().top-innerHeight/2}),
  stuk=async(l,ms=400)=>{const q=await p.locator(l).boundingBox();await p.touchscreen.tap(q.x+q.width/3,q.y+q.height/2);await p.clock.runFor(ms)};await naZak(p);await tap('[data-a=zak]'); // stuk: prawdziwe miejsce palca, na iPhonie leży tam przełącznik
 // liczba bez klawiatury: stuknięta kołysze się, pokazuje więcej i mniej, a lista zostaje, jaka była
 const kol=async l=>{const L=async()=>JSON.stringify((await st()).lista),n=x=>+String(x).replace(',','.'),z=await L(),b=await p.textContent(l+' b');await naSr(l);await stuk(l,200);const W=[await p.locator(l+' b').getAttribute('data-w')];await p.clock.runFor(500);W.push(await p.locator(l+' b').getAttribute('data-w'));await p.clock.runFor(900);return[n(W[0])>n(b)&&n(W[1])<n(b)&&await p.textContent(l+' b')===b&&await p.locator('.kol,b[data-w]').count()===0&&await L()===z,`${b}, ${W}`]};
 for(const l of['#sheet pas-n[data-k=zkd]',K('banan')+' pas-n']){const[d,t]=await kol(l);ok(d,w+'stuknięta liczba pokazuje, że się ją przesuwa, i nic nie zmienia: '+t)}
 await palec(K('piers z kurczaka surowa')+' pas-n',3*12+7);ok((await li('piers z kurczaka surowa')).n===1000,w+'ilość palcem w prawo: 700 → '+(await li('piers z kurczaka surowa')).n+' g');
 await palec(K('banan')+' pas-n',-2*12-7);ok((await li('banan')).n===Z.ile(await li('banan'),7)-2,w+'w lewo: mniej bananów ('+(await li('banan')).n+')');
 const je0=await p.textContent(K('jajko')+' pas-n b');await palec('#sheet pas-n[data-k=zkd]',2*12+7);let x=(await st()).lista;ok(x._.dni===9&&await p.textContent(K('jajko')+' pas-n b')!==je0&&/^1000$/.test(await p.textContent(K('piers z kurczaka surowa')+' pas-n b')),w+'dni palcem: 7 → 9, ilości idą za nimi, a ustawiona ręcznie zostaje');
 {const[d,t]=await kol('#sheet pas-n[data-k=zkd]');ok(d,w+'po przesunięciu stuknięcie dalej odpowiada: '+t);await p.emulateMedia({reducedMotion:'reduce'});await stuk('#sheet pas-n[data-k=zkd]',200);ok(await p.locator('.kol b[data-w]').count()===1&&await p.evaluate(()=>!document.querySelector('.kol').getAnimations({subtree:true}).length),w+'„ogranicz ruch”: zmieniają się same cyfry');await p.clock.runFor(1500);await p.emulateMedia({reducedMotion:'no-preference'})}
 await naSr(K('brokul'));await stuk(K('brokul')+' .qx');const q0=(await st()).bought['k:brokul'].q;await palec(K('brokul')+' pas-n',12+7);ok((await st()).bought['k:brokul'].q>q0,w+'ilość odhaczonej rzeczy poprawia też „Kupione”');
 {const q1=(await st()).bought['k:brokul'].q;await palec(K('brokul')+' pas-n',-200);const z=(await st()).bought['k:brokul'];ok(await p.locator(K('brokul')).count()===0&&(!z||z.q!==q1),w+'odhaczona rzecz do zera: znika z listy i z „Kupione”');await tap('#toast button');ok((await li('brokul')).ok===1&&(await st()).bought['k:brokul'].q===q1,w+'Cofnij oddaje ptaszek i kupioną ilość ('+q1+' g)')}
 await palec(K('banan')+' pas-n',-200);ok(await p.locator(K('banan')).count()===0&&/Bez: Banan/.test(await p.textContent('#toast')),w+'do zera: znika z listy');await tap('#toast button');ok(await p.locator(K('banan')).count()===1&&(await li('banan')).n>0,w+'Cofnij oddaje');
 const ok0=Object.values((await st()).lista).filter(x=>x.ok).length,s0=await sc();await palec(K('skyr naturalny')+' .qx',0,-160);ok(await sc()>s0&&Object.values((await st()).lista).filter(x=>x.ok).length===ok0,w+'palec w górę zaczęty na nazwie przewija i nic nie odhacza');
 const n0=(await li('jajko')).n??null;await palec(K('jajko')+' pas-n',0,120);ok(((await li('jajko')).n??null)===n0,w+'palec w dół zaczęty na ilości nic nie zmienia');
 for(let a=-1,b=await sc(),k=0;k<40&&a!==b;k++){a=b;await p.waitForTimeout(80);await p.clock.runFor(80);b=await sc()} // lista po pociągnięciu ma stanąć: stuknięcie w jadącą tylko ją zatrzymuje
 await naSr(K('chleb zytni'));for(const n of['pomidor','chleb zytni','jajko'])await stuk(K(n)+' .qx',60);await p.clock.runFor(400);
 x=(await st()).lista;ok(['pomidor','chleb zytni','jajko'].every(n=>x['k:'+n].ok),w+'trzy ptaszki szybko po sobie: wszystkie trzy odhaczone')}
{const{p}=await otworz(3);ok(await p.locator('.dk [data-k=zak]').count()===0,'po trzech dniach wpisów nie ma jeszcze listy')}
// lista tylko otwarta: układa się od nowa, a na pulpicie stoi pierwsza najwyżej do jutra (tester, 23 gru: osiem dni prosiła o te same jajka)
{const J='k:jajko',stara=(d,zm)=>s=>{wez();s.lista._.sw=1;s.backupAt=9e12;s.lista._.d=shift(t,-d);s.lista[J].gd*=3;s.days[t].items=[0,1,2,3].map(m=>je(m,'Banan',100));zm&&zm(s.lista)},gd=async a=>(await a.st()).lista[J].gd,Z1='.dk [data-a=zak]',pul=a=>a.p.locator(Z1).textContent();
 let a=await otworz(28,CEL,stara(1));const g0=await gd(a);ok(await pul(a)==='Lista zakupów','wczorajsza nietknięta lista czeka na pulpicie, bez „0 z 12”');await a.tap(Z1);const g1=await gd(a);ok(g1<g0*.5&&(await a.st()).lista._.d===t,'otwarta: ilości na dziś ('+g0.toFixed(0)+' → '+g1.toFixed(0)+' g jajek dziennie)');
 await a.tap(`.zk[data-id="${J}"] .qx`);await a.tap('#sheet [data-a=close]');ok(/^Lista zakupów · 1 z \d+$/.test(await pul(a)),'po odhaczeniu widać, ile już w koszyku');
 a=await otworz(28,CEL,stara(3));ok(await pul(a)==='Ułóż listę zakupów','po trzech dniach nietknięta nie jest już zaczętą listą, tylko zwykłą propozycją');
 for(const[n,zm]of[['odhaczoną rzeczą',l=>{l['k:banan'].ok=1}],['zmienioną ilością',l=>{l['k:banan'].n=2}],['dopisaną rzeczą',l=>{l['t:gabki']={id:'t:gabki',name:'Gąbki',t:1,sek:5,o:99}}],['wysłaniem',l=>{delete l._.sw}]]){a=await otworz(28,CEL,stara(3,zm));const g=await gd(a);await a.tap(Z1);ok(await gd(a)===g,'lista z '+n+' zostaje, jaka była')}
 a=await otworz(28,CEL,stara(0));await a.tap(Z1);ok((await a.st()).lista._.sw===1,'samo otwarcie nic nie zmienia');await a.tap('[data-a=zkPlus]');ok(!(await a.st()).lista._.sw,'dołożenie ze „Sprawdź w domu” liczy się jako zmiana')}
{const{p,st,tap}=await otworz(28,CEL,s=>{wez();s.lista._.d=shift(t,-8)});await naZak(p);await tap('.dk [data-a=zak]');await tap('#sheet [data-a=close]');ok(await p.locator('.dk [data-a=zak]').textContent()==='Lista zakupów'&&(await st()).lista._.d===t,'po ośmiu dniach zamiast starej listy nowa')}
ok(!errs.length,'bez błędów w konsoli '+errs.join(' | '));console.log(fails?fails+' FAILED':'ALL PASSED');await br.close();process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
