// Test: kg i powtórzenia w serii bez klawiatury. Dwie liczby bieżącej serii są kołami: palec w górę dokłada, w dół odejmuje (od 1.22.3; od 1.22.4 bez suwaków,
// a okienko z liczbami stoi w jednym miejscu). Sprawdza też przejście na następną serię, stuknięcie w inną serię bez klawiatury, zapis i zwykłą klawiaturę na komputerze.
// Dotyk idzie przez CDP, więc działa touch-action jak na telefonie. Dane są wymyślone. 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/serie.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',scheme=process.argv[2]||'light';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const EX=[['Wyciskanie sztangi na ławce',4,'5–8'],['Podciąganie na drążku',3,'6–10'],['Uginanie z hantlami',3,'10–15'],['Brzuszki na maszynie',3,'10–15']];
const seed=hist=>{const ws={};if(hist){const d=new Date(Date.now()-3*864e5);ws.h={id:'h',name:'Góra A',date:dk(d),start:+d-4e6,end:+d,ex:[{name:EX[0][0],goal:'4 × 5–8',sets:[1,2,3,4].map(()=>({w:61.25,r:7,done:true,t:+d}))}]}}
  return{settings:{kcal:0,p:0,f:0,c:0},days:{},foods:{},routines:{a:{id:'a',name:'Góra A',d:1,o:0,c:'2026-11-01',ex:EX.map(([name,sets,reps])=>({name,sets,reps}))}},workouts:ws,favs:{},savedAt:1}};
const px=n=>{const a=Math.abs(n);return Math.sign(n)*(a<=2?24*a:a<=10?48+15*(a-2):168+9*(a-10))}; // droga palca na n kroków (whPx w ui/app.js)
(async()=>{
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
const open=async(s,touch=true,sw=0,css='')=>{const ctx=await b.newContext({viewport:{width:390,height:844},colorScheme:scheme,hasTouch:touch,isMobile:touch,serviceWorkers:'block'});
  await ctx.addInitScript(s=>{if(s){localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)}},s&&JSON.stringify(s));
  await ctx.addInitScript(sw=>{window.__vib=0;navigator.vibrate=()=>{__vib++;return true};if(sw)Object.defineProperty(HTMLInputElement.prototype,'switch',{configurable:true,get(){return this.hasAttribute('switch')}})},sw); // sw: jak w Safari z systemowym przełącznikiem
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');if(css)await p.addStyleTag({content:css});
  const cdp=touch&&await ctx.newCDPSession(p),T=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:y==null?[]:[{x:Math.round(x),y:Math.round(y)}]});
  const swipe=async(x0,y0,x1,y1,n=14)=>{await T('touchStart',x0,y0);for(let i=1;i<=n;i++){await T('touchMove',x0+(x1-x0)*i/n,y0+(y1-y0)*i/n);await p.waitForTimeout(16)}
    await p.waitForTimeout(120);await T('touchEnd');await p.waitForTimeout(400)}; // palec staje przed oderwaniem, a stuknięcie zaraz po ruchu Chrome bierze za zatrzymanie przewijania
  const I=(f,e,s)=>p.locator(`input[data-f=${f}][data-e="${e}"][data-s="${s}"]`),K=(e,s)=>p.locator(`.sk[data-e="${e}"][data-s="${s}"]`),otw=async e=>{await p.locator(`.exz[data-e="${e}"]`).tap();await p.waitForTimeout(400)}; // K: kafelek serii, otw: rozwiń inne ćwiczenie
  const col=(f,e)=>p.evaluate(([f,e])=>[...document.querySelectorAll(`.sk[data-e="${e}"][data-s]`)].map(k=>k.querySelector(`[data-p=${f}]`).textContent.replace(/[–+\s]|kg|powt\./g,'')).join(' '),[f,e]);
  const at=()=>p.evaluate(()=>{const r=document.querySelectorAll('.set.nx');return r.length===1?r[0].dataset.e+':'+r[0].dataset.s+(document.querySelectorAll('.wh').length===r[0].querySelectorAll('.wh').length?'':' KOŁA GDZIE INDZIEJ'):'bieżących: '+r.length});
  const tick=(e,s)=>p.locator(`[data-a=tick][data-e="${e}"][data-s="${s}"]`),saved=()=>p.evaluate(()=>Object.values(zapisane().workouts).find(w=>!w.end));
  const seen=()=>p.evaluate(()=>{const q=document.querySelector('.set.nx').getBoundingClientRect(),r=document.querySelector('#rest'),n=document.querySelector('#nav').getBoundingClientRect(),z=document.querySelector('.sk.on').getBoundingClientRect(),g=r.hidden?q.top:r.getBoundingClientRect().top;return q.bottom<=n.top+3&&(r.hidden||r.getBoundingClientRect().bottom<=q.top+8)&&z.top>=0&&z.bottom<=g});
  const toast=()=>p.locator('#toast').textContent(),wh=f=>p.locator(`.set.nx .wh[data-w=${f}]`),nb=f=>wh(f).evaluate(g=>[...g.querySelectorAll('i')].map(i=>i.textContent).join('|')); // nb: sąsiednie wartości w polu
  const grab=async f=>{const q=await wh(f).boundingBox();return[q.x+q.width/2,q.y+q.height/2]};
  const roll=async(f,dy,n=30,mid)=>{const[x,y]=await grab(f);await T('touchStart',x,y); // palec po liczbie: dy > 0 to w górę
    for(let i=1;i<=n;i++){await T('touchMove',x,y-dy*i/n);await p.waitForTimeout(8)}const m=mid&&await mid();await T('touchEnd');await p.waitForTimeout(420);return m};
  const by=(f,n)=>roll(f,px(n)+Math.sign(n)*5,Math.max(10,Math.ceil(Math.abs(px(n))/5))); // o n kroków; pierwsze 5 px to jeszcze nie ruch
  const act=()=>p.evaluate(()=>{const a=document.activeElement;return a.tagName==='INPUT'?a.dataset.f+a.dataset.s+a.inputMode:a.tagName});
  const go=async()=>{await p.locator('#nav [data-t=trening]').tap();await p.locator('[data-a=start][data-id]').first().tap();await p.waitForTimeout(200)};
  const zrob=()=>p.evaluate(()=>Object.values(zapisane().workouts).find(w=>!w.end).ex.reduce((n,e)=>n+e.sets.filter(s=>s.done).length,0));
  return{ctx,p,T,zrob,wh,nb,grab,roll,by,swipe,I,K,otw,col,at,tick,saved,seen,toast,act,go}};
// 1. pierwszy trening bez historii: puste kg, koła od razu w pierwszej serii
{const{ctx,p,T,zrob,wh,nb,grab,by,I,K,otw,col,at,tick,saved,seen,toast,act,go}=await open(seed(0));await go();
ok(await at()==='0:0'&&await wh('w').count()===1&&await wh('r').count()===1&&!await p.locator('.set input[type=range],#qs,.qs').count(),'koła są w pierwszej serii, suwaków pod nią nie ma');
ok(await nb('w')==='|40'&&await I('w',0,0).inputValue()===''&&await nb('r')==='4|6','puste kg: pod spodem wartość startowa 40, powtórzenia z planu (5) między 4 a 6 ('+await nb('w')+', '+await nb('r')+')');
ok(await p.locator('.whh').count()===1&&(await p.locator('.whh').textContent()).includes('przesuń palcem'),'przed pierwszym użyciem jest podpowiedź pod serią');
await tick(0,0).tap();ok(await zrob()===0&&(await toast()).includes('Ustaw ciężar palcem')&&!(await toast()).includes('0, gdy')&&await p.locator('.wh.ask[data-w=w]').count()===1,'bez kilogramów seria się nie zapisze: komunikat i mrugnięcie pola');
await by('w',1);ok(await col('w',0)==='42,5 42,5 42,5 42,5'&&await nb('w')==='40|45','krok w górę od startowych 40 kg: 42,5 we wszystkich seriach, obok 40 i 45');
ok(await p.locator('.whh').count()===0&&await p.evaluate(()=>localStorage['fit.kolo'])==='1','po pierwszym użyciu podpowiedź znika');
await by('w',-1);ok(await col('w',0)==='40 40 40 40','krok w dół odejmuje');
await p.waitForTimeout(400);ok((await saved()).ex[0].sets.every(s=>num(s.w)===40),'ciężar jest zapisany');
await by('w',8);ok(await col('w',0)==='60 60 60 60','osiem kroków jednym ruchem: 60 kg');
await by('r',1);await p.waitForTimeout(350);ok(await col('r',0)==='6 6 6 6'&&await col('w',0)==='60 60 60 60','pierwszy raz: powtórzenia i kilogramy idą na następne serie');
// odhaczenie: koła przechodzą na następną serię i nie chowają się pod licznikiem przerwy
await tick(0,0).tap();await p.waitForTimeout(500);ok(await at()==='0:1'&&await zrob()===1&&await p.locator('#rest').isVisible()&&await seen(),'po odhaczeniu bieżąca jest druga seria, nad licznikiem przerwy');
await by('w',1);ok(await col('w',0)==='60 62,5 62,5 62,5','kilogramy: zmiana w drugiej serii idzie na kolejne, a zrobiona zostaje (60)');
await by('r',1);await p.waitForTimeout(350);ok(await col('r',0)==='6 7 7 7'&&(await saved()).ex[0].sets.map(s=>num(s.r)).join(' ')==='6 7 7 7','powtórzenia: zmiana w drugiej serii idzie na kolejne, zrobiona zostaje, tak samo w zapisie');
await tick(0,1).tap();await p.waitForTimeout(500);await tick(0,2).tap();await p.waitForTimeout(600);ok(await at()==='0:3'&&await seen(),'czwarta seria: dalej widoczna nad licznikiem przerwy');
// poprawka zrobionej serii: pierwsze stuknięcie w liczbę tylko wybiera serię
await K(0,0).tap();await p.waitForTimeout(400);ok(await at()==='0:0'&&await act()==='BODY'&&/Poprawiasz serię 1/i.test(await p.locator('.dkt').innerText()),'stuknięcie w kafelek zapisanej serii: pulpit mówi, że ją poprawiasz, bez klawiatury');
await by('w',-1);await p.waitForTimeout(350);ok(await col('w',0)==='57,5 62,5 62,5 62,5'&&(await saved()).ex[0].sets[0].done===true&&num((await saved()).ex[0].sets[0].w)===57.5,'poprawiona zrobiona seria (57,5 kg) dalej jest zrobiona');
await wh('w').tap();await p.waitForTimeout(150);ok(await act()==='w0decimal','drugie stuknięcie w liczbę otwiera klawiaturę');
await p.keyboard.type('58,5');ok(await I('w',0,0).inputValue()==='58,5'&&await nb('w')==='57,5|60','wpisana liczba zastępuje starą, a sąsiednie wartości idą za nią');
// przeciągnięcie przy otwartej klawiaturze: klawiatura chowa się dopiero po oderwaniu palca
{const[x,y]=await grab('r');await T('touchStart',x,y);for(let i=1;i<=10;i++){await T('touchMove',x,y+3*i);await p.waitForTimeout(16)}const mid=await act();await T('touchEnd');await p.waitForTimeout(300);
ok(mid==='w0decimal'&&await act()==='BODY'&&(await col('r',0)).startsWith('5 '),'przeciągnięcie przy otwartej klawiaturze: w trakcie nic nie skacze, potem klawiatura się chowa')}
await K(0,3).tap();ok(await at()==='0:3','stuknięcie w kafelek serii wybiera ją');
await p.reload();await p.waitForSelector('.set.nx');ok(await at()==='0:3'&&await col('w',0)==='58,5 62,5 62,5 62,5'&&await p.locator('.whh').count()===0,'po ponownym otwarciu wszystko jest na miejscu, bieżąca jest następna seria');
await tick(0,3).tap();await p.waitForTimeout(900);ok(await at()==='1:0'&&await seen(),'po ostatniej serii koła są w następnym ćwiczeniu');
// dodatkowa seria w skończonym ćwiczeniu
ok(await p.locator('.ex').count()===1&&await p.locator('.exz').count()===3&&/8,|5,/.test(await p.locator('.exz.ok small').innerText()),'otwarte jest tylko bieżące ćwiczenie, skończone to jeden wiersz z wynikiem ('+await p.locator('.exz.ok small').innerText()+')');
await otw(0);ok(await at()==='1:0'&&await p.locator('.ex.pod .sk.ok').count()===4,'stuknięcie w skończone ćwiczenie pokazuje wyniki i nie rusza bieżącej serii');await K(0,3).tap();await p.waitForTimeout(400);ok(await at()==='0:3'&&await p.locator('.fin').count()===0,'dopiero stuknięcie kafla poprawia serię');await p.locator('[data-a=setAdd][data-e="0"]').tap();await p.waitForTimeout(500);ok(await at()==='0:4'&&await seen()&&await I('w',0,4).inputValue()==='62,5','dodatkowa seria: od razu bieżąca, z ostatnim ciężarem');
ok(!await p.locator('[data-a=setDel],[data-a=setAdd]').count(),'„+ seria” jest tylko w skończonym ćwiczeniu, „− seria” nie ma wcale');await otw(1);ok(await at()==='1:0','niezrobiona dodatkowa seria nie przeszkadza przejść do następnego ćwiczenia');
// masa ciała: dociążenie od 0, puste pole przechodzi
ok(await nb('w')==='|2,5','podciąganie: dociążenie od zera, pod spodem pierwszy krok ('+await nb('w')+')');
await by('w',2);ok(await col('w',1)==='5 5 5','podciąganie: dociążenie 5 kg');await by('w',-3);ok(await col('w',1)==='  ','0 kg dociążenia to puste pole');
await tick(1,0).tap();await p.waitForTimeout(300);ok(await zrob()===5&&await at()==='1:1','seria z masą ciała zapisuje się bez kilogramów');
// hantle: 0 kg można ustawić palcem
await otw(2);ok(await at()==='2:0'&&await nb('w')==='|10','hantle bez historii: start od 10 kg');
await tick(2,0).tap();ok((await toast()).includes('0, gdy bez ciężaru')&&await zrob()===5,'hantle bez kilogramów: prośba o ciężar (0, gdy bez ciężaru)');
await p.waitForTimeout(400);await by('w',-14);ok(await col('w',2)==='0 0 0','palcem w dół do końca: wpisane 0 kg');
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'nic nie wystaje poza ekran');
await p.screenshot({path:'/tmp/serie-'+scheme+'.png'});await ctx.close()}
// 2. z historią cel na dziś jest już wpisany: jedno stuknięcie na serię
{const{ctx,p,zrob,col,at,nb,tick,by,I,go}=await open(seed(1));await go();
ok(await I('w',0,0).inputValue()==='61,25'&&await col('w',0)==='61,25 61,25 61,25 61,25'&&await nb('w')==='60|62,5','z historią: kilogramy celu są wpisane, obok sąsiednie wielokrotności kroku');
await tick(0,0).tap();await p.waitForTimeout(200);ok(await zrob()===1&&await at()==='0:1','jedno stuknięcie zapisuje serię');
await by('w',1);ok((await col('w',0)).startsWith('61,25 62,5 62,5'),'krok z ciężaru spoza kroku idzie do najbliższej wielokrotności (62,5 kg)');await ctx.close()}
// 2a. mniej powtórzeń niż cel (61,25 × 8): następne serie z tym samym ciężarem dostają tę liczbę dopiero z ptaszkiem, w górę nic, a cel stoi
{const S=seed(1);const{ctx,p,K,col,at,tick,by,saved,go,I}=await open(S);await go();const cel=async()=>(await saved()).ex[0].tr;
ok(await col('r',0)==='8 8 8 8'&&await cel()===8,'cel 8 powtórzeń we wszystkich seriach ('+await col('r',0)+')');
await by('r',-2);ok(await col('r',0)==='6 8 8 8','zmiana przed ptaszkiem dotyczy jednej serii');await tick(0,0).tap();await p.waitForTimeout(500);
ok(await col('r',0)==='6 6 6 6'&&await cel()===8&&(await saved()).ex[0].sets.map(s=>num(s.r)).join()==='6,6,6,6','po ptaszku przy 6 następne serie mają 6, w zapisie też, a cel dalej 8');
await by('r',1);await tick(0,1).tap();await p.waitForTimeout(500);ok(await col('r',0)==='6 7 6 6','druga seria lepsza (7): w górę nic się nie zmienia');
await by('r',-1);await tick(0,2).tap();await p.waitForTimeout(500);ok(await col('r',0)==='6 7 5 5','trzecia słabsza (5): czwarta dostaje 5');
await K(0,2).tap();await p.waitForTimeout(400);await by('r',1);ok(await col('r',0)==='6 7 6 6','poprawiona zrobiona seria (6): czwarta idzie za nią');await by('r',3);ok(await col('r',0)==='6 7 9 6','poprawiona ponad cel: czwarta wraca do tego, co miała przed nią ('+await col('r',0)+')');await ctx.close()}
{const{ctx,p,K,col,at,tick,by,go}=await open(seed(1));await go();await by('r',-3);await tick(0,0).tap();await p.waitForTimeout(500);const a=await col('r',0);await K(0,0).tap();await p.waitForTimeout(400);await tick(0,0).tap();await p.waitForTimeout(500);
ok(a==='5 5 5 5'&&await col('r',0)==='5 8 8 8','zdjęty ptaszek oddaje następnym seriom cel ('+a+' → '+await col('r',0)+')');
await tick(0,0).tap();await p.waitForTimeout(500);await by('w',1);ok(await col('r',0)==='5 5 5 5','ptaszek z powrotem: znowu 5');await ctx.close()}
{const S=seed(1);S.workouts.h.ex.push({name:'Plank',goal:'3 × 30–60',reps:'30-60 s',sets:[1,2,3].map(()=>({w:'',r:40,done:true}))});S.routines.a.ex=[{name:'Plank',sets:3,reps:'30-60 s'},{name:EX[0][0],sets:3,reps:'5–8'}];
const{ctx,p,otw,col,tick,by,go}=await open(S);await go();const a=await col('r',0);await p.evaluate(()=>{const i=document.querySelector('.set.nx input[data-f=r]');i.focus();i.value='30';i.dispatchEvent(new Event('input',{bubbles:true}));i.blur()});await p.waitForTimeout(500);await tick(0,0).tap();await p.waitForTimeout(500);
ok(await col('r',0)==='30 45 45'.replace(/45/g,a.split(' ')[0]),'na czas: następne serie dalej mają cel w sekundach ('+a+' → '+await col('r',0)+')');
await otw(1);await by('w',-1);await p.evaluate(()=>0);const q=await col('w',1);await by('r',-2);await tick(1,0).tap();await p.waitForTimeout(500);ok((await col('r',1)).split(' ').every(x=>x==='6'),'lżejszy ciężar i mniej powtórzeń: jedno i drugie idzie dalej ('+q+' | '+await col('r',1)+')');await ctx.close()}
// 2b. nowe ćwiczenie bez powtórzeń: po odhaczeniu następna seria zaczyna od zrobionych, a zmiana w niej dotyczy tylko jej
{const{ctx,p,col,at,nb,tick,by,toast}=await open(seed(0));
await p.locator('#nav [data-t=trening]').tap();await p.locator('[data-a=start]:not([data-id])').tap();await p.fill('#xn','Wyciskanie na maszynie');await p.locator('[data-a=exSave]').tap();await p.waitForTimeout(200);
ok(await col('r',0)==='  '&&await nb('r')==='|8','nowe ćwiczenie: powtórzenia puste we wszystkich seriach, start od 8');
await by('w',1);await tick(0,0).tap();ok((await toast()).includes('Ustaw powtórzenia palcem'),'bez powtórzeń seria się nie zapisze');await by('r',2);const a=await col('r',0);ok(a==='10  ','powtórzenia wpisują się tylko w pierwszej serii ('+a.trim()+')');
await tick(0,0).tap();await p.waitForTimeout(300);ok(await at()==='0:1'&&await col('r',0)==='10 10 ','po odhaczeniu druga seria zaczyna od tej samej liczby, trzecia czeka pusta');
await by('r',-1);ok(await col('r',0)==='10 9 ','w drugiej serii o jedno mniej: pierwsza i trzecia bez zmian');await ctx.close()}
// 2c. okienko z liczbami i drgnięcia; drugi raz z przełącznikiem, który w iPhonie daje drgnięcia; góra ekranu jak w iPhonie z wyspą
for(const sw of[0,1]){const{ctx,p,T,zrob,wh,nb,grab,roll,by,I,K,col,at,tick,saved,act,go}=await open(seed(0),true,sw,':root{--st:62px;--sb:34px}'),n=sw?'przełącznik: ':'koło: ';await go();
ok(await p.locator('.wh').count()===2&&await p.locator('.wh input').count()===sw*2,n+'chwyt tylko na dwóch liczbach bieżącej serii');
const drum=()=>p.evaluate(()=>{const d=document.querySelector('.drum'),q=d&&d.getBoundingClientRect(),i=document.querySelector('.set.nx .wh input'),r=document.querySelector('.set.nx').getBoundingClientRect();return{t:d&&[...d.querySelectorAll('b')].map(x=>x.textContent).join(' '),box:q&&[q.left,q.top,q.right,q.bottom].map(Math.round).join(','),row:Math.round(r.top),sy:Math.round(scrollY),sw:i&&i.style.left,dw:document.querySelectorAll('input.dw').length}});
const m=await roll('w',px(3)+5,30,drum);ok(await col('w',0)==='47,5 47,5 47,5 47,5'&&m.t==='42,5 45 47,5 50 52,5'&&m.dw===1,n+'puste kg: ruch zaczyna od 40, trzy kroki dalej 47,5, w okienku sąsiednie wartości ('+m.t+')');
if(sw)ok(/^-?300%$/.test(m.sw)&&!await p.evaluate(()=>__vib)&&await p.locator('.wh input').count()===2,n+'przy kroku przełącznik przeskakuje na drugą stronę palca');else ok(await p.evaluate(()=>__vib)===4,n+'cztery drgnięcia przy czterech zmianach');
ok(await p.locator('.drum').count()===0&&await p.locator('input.dw').count()===0&&await act()==='BODY',n+'po oderwaniu okienko znika, klawiatura się nie otwiera');
// długi ruch w górę do krawędzi ekranu i z powrotem na sam dół: okienko i wiersz ani drgną, a liczby zmieniają się bez przeskoków
for(const f of['w','r']){const[x,y]=await grab(f),box=new Set(),row=new Set(),q=await wh(f).boundingBox(),vals=[];await T('touchStart',x,y);
  for(const to of[70,830,y])for(let i=1,a=to===70?y:to===830?70:830;i<=40;i++){await T('touchMove',x,a+(to-a)*i/40);await p.waitForTimeout(8);const d=await drum();if(d.box){box.add(d.box);row.add(d.row+'/'+d.sy)}vals.push(num((await col(f,0)).split(' ')[0]))}
  await T('touchEnd');await p.waitForTimeout(420);const[l,t,r,bt]=[...box][0].split(',').map(Number),clear=f==='w'?l>=q.x+q.width:r<=q.x;
  ok(box.size===1&&row.size===1&&t>=62&&l>=0&&r<=390&&clear&&bt<=q.y,`${n}${f==='w'?'kilogramy':'powtórzenia'}: palec przez cały ekran, a okienko stoi w miejscu obok pola (${[...box].join(' | ')}) i wiersz też`);
  ok(Math.max(...vals)>(f==='w'?90:25)&&Math.min(...vals)<=(f==='w'?20:1)&&num((await col(f,0)).split(' ')[0])>0,`${n}${f==='w'?'kilogramy':'powtórzenia'}: w jednym ruchu od ${Math.min(...vals)} do ${Math.max(...vals)}`)}
// ten sam ruch szybko i wolno daje tyle samo
const v=async()=>num((await col('w',0)).split(' ')[0]);let w0=await v();await roll('w',80,4);const fast=await v()-w0;w0=await v();await roll('w',80,60);const slow=await v()-w0;ok(Math.abs(fast-slow)<=2.5&&fast>=7.5,`${n}ten sam ruch szybko i wolno daje tyle samo (+${fast} i +${slow} kg na 80 px)`);
// po długim ruchu cofnięcie jest znów dokładne: 24 px na krok
{const[x,y]=await grab('w');await T('touchStart',x,y);for(let i=1;i<=40;i++){await T('touchMove',x,y-5*i);await p.waitForTimeout(8)}const a=await v();for(let i=1;i<=12;i++){await T('touchMove',x,y-200+4*i);await p.waitForTimeout(8)}const z=await v();await T('touchEnd');await p.waitForTimeout(420);ok((a-z)/2.5===2,`${n}cofnięcie o 48 px po długim ruchu to dwa kroki (${a} na ${z})`)}
for(let i=0;i<3;i++)await roll('r',-400,40);ok(await col('r',0)==='1 1 1 1'&&await nb('r')==='|2',n+'powtórzenia nie schodzą poniżej 1, przy pierwszym razie idą na następne serie');await by('r',5);ok(num((await saved()).ex[0].sets[0].r)===6,n+'zapisane po oderwaniu palca');
// klawiatura tylko po krótkim stuknięciu; przytrzymanie pokazuje okienko i nic nie zmienia
{const[x,y]=await grab('r');await T('touchStart',x,y);await p.waitForTimeout(500);const d=await drum();await T('touchMove',x+2,y+2);await T('touchEnd');await p.waitForTimeout(420);ok(d.t==='4 5 6 7 8'&&await act()==='BODY'&&(await col('r',0)).startsWith('6 '),n+'przytrzymanie pokazuje okienko, bez zmiany i bez klawiatury')}
await wh('w').tap();await p.waitForTimeout(150);ok(await act()==='w0decimal',n+'stuknięcie bez ruchu otwiera klawiaturę');
await p.keyboard.type('61,25');await p.evaluate(()=>document.activeElement.blur());await p.waitForTimeout(150);ok(await col('w',0)==='61,25 61,25 61,25 61,25',n+'wpisana liczba zastępuje starą');
await by('w',1);ok(await col('w',0)==='62,5 62,5 62,5 62,5',n+'z wartości spoza kroku do najbliższej wielokrotności');
// rozgrzewka nad seriami zmienia liczbę linii: wiersz stoi i w trakcie, i po oderwaniu palca
{await p.evaluate(()=>scrollTo(0,60));await p.waitForTimeout(100);const h=()=>p.evaluate(()=>[Math.round(document.querySelector('.set.nx').getBoundingClientRect().top),document.querySelector('#wu0').offsetHeight,document.querySelector('#wu0').textContent.length]);const a=await h(),mid=await roll('w',-px(20),50,h),z=await h();
ok(a[0]===mid[0]&&a[0]===z[0]&&a[1]===mid[1]&&z[2]<a[2],`${n}tekst rozgrzewki zmienia się po oderwaniu palca (${a[1]} na ${z[1]} px), a wiersz zostaje na ${z[0]} px`);await roll('w',px(16),50)}
// ekran narysowany od nowa pod palcem (✓ drugim palcem): okienko znika, a następny ruch działa
{const[x,y]=await grab('r');await T('touchStart',x,y);for(let i=1;i<=8;i++){await T('touchMove',x,y-4*i);await p.waitForTimeout(8)}const d1=await p.locator('.drum').count();await p.evaluate(()=>document.querySelector('[data-a=tick][data-e="0"][data-s="0"]').click());const d2=await p.locator('.drum').count();await T('touchMove',x,y-60);await T('touchEnd');await p.waitForTimeout(420);
ok(d1===1&&d2===0&&await at()==='0:1'&&await zrob()===1,n+'odhaczenie w trakcie ruchu: okienko nie zostaje na ekranie');const c0=await col('r',0);await by('r',2);const l=c0.split(' ');for(let i=1;i<l.length;i++)l[i]=+l[i]+2;ok(await col('r',0)===l.join(' '),n+'druga seria: następny ruch działa, zrobiona się nie zmienia')}
await p.setViewportSize({width:390,height:600});await p.waitForTimeout(200);{const q=await K(0,3).boundingBox(),x=q.x+q.width/2,y=q.y+20,y0=await p.evaluate(()=>scrollY),c0=await col('w',0);await T('touchStart',x,y);for(let i=1;i<=14;i++){await T('touchMove',x,y-150*i/14);await p.waitForTimeout(16)}await T('touchEnd');await p.waitForTimeout(400);
ok(await p.evaluate(()=>scrollY)>y0+90&&await col('w',0)===c0&&await at()==='0:1',n+'palec na kafelku innej serii przewija ekran i nic nie zmienia')}await p.setViewportSize({width:390,height:844});
await p.evaluate(()=>scrollTo(0,0));await K(0,3).tap();await p.waitForTimeout(300);ok(await at()==='0:3'&&await p.locator('.wh').count()===2&&await act()==='BODY',n+'stuknięcie w inną serię przenosi na nią koła');const l=(await col('r',0)).split(' ');await by('r',-1);l[3]-=1;ok(await col('r',0)===l.join(' '),n+'czwarta seria: o jedno mniej');
if(!sw)await p.screenshot({path:'/tmp/kolo-'+scheme+'.png'});await ctx.close()}
// 3. komputer z klawiaturą: pola działają jak dawniej
{const{ctx,p,I,K,otw,col,at}=await open(seed(0),false);
await p.click('#nav [data-t=trening]');await p.click('[data-a=start][data-id]');await I('w',0,0).fill('50');await K(0,2).click();await I('r',0,2).click();
ok(await at()==='0:2'&&await p.evaluate(()=>document.activeElement.dataset.f+document.activeElement.dataset.s)==='r2'&&!await p.locator('.wh,.whh').count(),'bez dotyku: kliknięcie w kafelek, a potem w pole, bez kół');
await p.keyboard.type('7');ok(await col('r',0)==='5 5 7 7'&&await col('w',0)==='50 50 50 50','wpisywanie z klawiatury: przy pierwszym razie liczba idzie na następne serie ('+await col('r',0)+')');
await p.keyboard.press('Backspace');await p.keyboard.press('Backspace');ok(await col('r',0)==='5 5  7','skasowanie liczby nie czyści następnych serii ('+await col('r',0)+')');await p.keyboard.type('12');ok(await col('r',0)==='5 5 12 12','skasowana i wpisana od nowa też idzie na następne ('+await col('r',0)+')');
await p.click('.exz[data-e="2"]');await p.click('[data-a=tick][data-e="2"][data-s="0"]');ok((await p.locator('#toast').textContent()).startsWith('Wpisz ciężar (0'),'bez kilogramów: „Wpisz ciężar”');await ctx.close()}
ok(!errs.length,'brak błędów w konsoli '+errs.join(' | '));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.log('CRASH '+e.message);process.exit(1)});
function num(v){return parseFloat(String(v??'').replace(',','.'))||0}
