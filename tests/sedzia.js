// Test: Sędzia, próbna wersja (core/sedzia.js, ui/sedzia.js, platform/poza.js). Najpierw samo liczenie na wymyślonym szkielecie, potem ekran z podstawionym
// aparatem i modelem, na końcu prawdziwy model na filmie sedzia.webm: postać 3D ze sztangą, cztery pełne przysiady i dwie połówki (figura z ara3d-data, CC0).
// Ludzi na nagraniach nie ma, dane są zmyślone. 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/sedzia.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',scheme=process.argv[2]||'light',fs=require('fs'),path=require('path'),R=f=>path.join(__dirname,'..',f);
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};

/* Szkielet: 33 punkty jak w modelu Pose. g od 0 (pozycja startowa) do 1 (pełne powtórzenie). Zwraca {lm: punkty obrazu, w: punkty w metrach}. */
function poza(ruch,g){
  const r=Math.PI/180,mi=(a,b)=>a+(b-a)*g,sq=ruch==='przysiad'?g:0,th=(85-80*sq)*r,sh=(3+27*sq)*r,tu=(3+30*sq)*r,P=Array.from({length:33},()=>[0,0,0]); // [w przód, w górę, w bok]
  const kos=[0,.08,0],kol=[kos[0]+.42*Math.sin(sh),kos[1]+.42*Math.cos(sh),0],bio=[kol[0]-.42*Math.cos(th),kol[1]+.42*Math.sin(th),0],bar=[bio[0]+.5*Math.sin(tu),bio[1]+.5*Math.cos(tu),0];
  for(const[s,L]of[[-1,0],[1,1]]){const z=(p,b)=>[p[0],p[1],s*b];
    P[11+L]=z(bar,.19);P[23+L]=z(bio,.11);P[25+L]=z(kol,.13);P[27+L]=z(kos,.13);P[29+L]=z([-.05,.03],.13);P[31+L]=z([.18,.02],.14);
    let lo,na;const B=P[11+L];
    if(ruch==='ohp'){const b=mi(-45,80)*r;lo=[B[0]+.02,B[1]+.29*Math.sin(b),B[2]+s*.29*Math.cos(b)];na=[lo[0],lo[1]+.26,lo[2]]}
    else if(ruch==='bok'){const b=mi(-82,5)*r;lo=[B[0],B[1]+.29*Math.sin(b),B[2]+s*.29*Math.cos(b)];na=[lo[0]+.02,lo[1]+.26*Math.sin(b),lo[2]+s*.26*Math.cos(b)]}
    else if(ruch==='uginanie'){const b=mi(-80,55)*r;lo=[B[0]+.02,B[1]-.29,B[2]+s*.02];na=[lo[0]+.26*Math.cos(b),lo[1]+.26*Math.sin(b),lo[2]]}
    else{lo=[B[0]-.1,B[1]-.2,B[2]+s*.12];na=[B[0]+.02,B[1]+.02,B[2]+s*.16]}
    P[13+L]=lo;P[15+L]=na;for(const i of[17,19,21])P[i+L]=[na[0]+.03,na[1]+.03,na[2]]}
  const gl=[bar[0]+.04,bar[1]+.24,0];for(let i=0;i<11;i++)P[i]=[gl[0]+(i?.02:.06),gl[1],((i%5)-2)*.02];
  const az=35*r,sr=bio,w=[],lm=[];for(const[x,y,z]of P){const X=z*Math.cos(az)+x*Math.sin(az),Z=z*Math.sin(az)-x*Math.cos(az);w.push({x:X-sr[2]*Math.cos(az)-sr[0]*Math.sin(az),y:sr[1]-y,z:Z,visibility:.98});lm.push({x:.5+X*.75,y:.9-y*.42,z:Z*.4,visibility:.98})}
  return{lm,w}}
/* Plan w czasie: [ruch, głębokości kolejnych powtórzeń]; pusta głębokość to przerwa w sekundach. t w sekundach → poza w tej chwili. */
function scena(L,start=1.5){const O=[];let t=start,o=L[0][0];for(const[r,G]of L){o=r;for(const g of G){if(typeof g==='string'){t+=+g;continue}O.push([t,t+1.6,r,g]);t+=1.9}}
  const T=t=>{const k=O.find(x=>t>=x[0]&&t<x[1]);if(k)return[k[2],k[3]*(1-Math.cos(2*Math.PI*(t-k[0])/(k[1]-k[0])))/2];const n=O.find(x=>t<x[0]);return[n?n[2]:o,0]};T.koniec=t;return T}
const DANE=(o={})=>{const d=new Date(),dz=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),s=(w,r,n)=>Array.from({length:n},()=>({w,r,done:false}));
  return JSON.stringify({settings:{kcal:0,p:0,f:0,c:0},days:{},foods:{},favs:{},savedAt:1,backupAt:Date.now(),routines:{a:{id:'a',name:'Całe ciało',d:null,o:0,ex:[{name:'Przysiad ze sztangą',sets:2,reps:'5'}]}},
    workouts:o.bez?{}:{w1:{id:'w1',name:'Całe ciało',date:dz,start:Date.now()-6e5,ex:[{name:'Przysiad ze sztangą',goal:'2 × 5',sets:s('80','5',2)},{name:'Wypychanie na suwnicy',sets:s('100','10',1)},{name:'Uginanie ramion z hantlami',sets:s('','12',2)}]}}})};

(async()=>{
/* ---------- liczenie ---------- */
const{Sedzia,RUCHY,rozpoznaj}=await import('file://'+R('core/sedzia.js')),{sedzR,EXLIB}=await import('file://'+R('core/trening.js')+'?v='+(fs.readFileSync(R('ui/app.js'),'utf8').match(/const VER='([\d.]+)'/)||[])[1]);
const licz=(L,o={},fps=15)=>{const S=new Sedzia({przerwa:4,...o}),T=scena(L),k=[],ev=[];for(let t=0;t<T.koniec+6;t+=1/fps){const[r,g]=T(t),p=poza(r,g);for(const e of S.krok(t,p.lm,p.w,9/16)){ev.push(e);if(e.typ==='koniec')k.push(`${e.ruch} ${e.ok}+${e.zle}`)}}return{k:k.join(', '),ev}};
for(const r of['przysiad','ohp','bok','uginanie'])ok(licz([[r,[1,1,1,1,1]]]).k===r+' 5+0',`${RUCHY[r].n}: samo poznaje ruch i liczy pięć (${licz([[r,[1,1,1,1,1]]]).k})`);
ok(licz([['przysiad',[1,1,.6,1]]]).k==='przysiad 3+1','połówka przysiadu nie jest zaliczona ('+licz([['przysiad',[1,1,.6,1]]]).k+')');
ok(licz([['przysiad',[1,1,1]],['uginanie',['6',1,1,1,1]]],{teraz:'przysiad'}).k==='przysiad 3+0, uginanie 4+0','po przerwie inne ćwiczenie niż w kolejce też jest rozpoznane ('+licz([['przysiad',[1,1,1]],['uginanie',['6',1,1,1,1]]],{teraz:'przysiad'}).k+')');
ok(licz([['przysiad',[1,1,1,1]]],{},4).k==='przysiad 4+0','wolny telefon, cztery klatki na sekundę: ten sam wynik');
ok(licz([['przysiad',['8']]]).k===''&&licz([['przysiad',['8']]]).ev.map(e=>e.typ).join()==='widze','kto tylko stoi, nie dostaje powtórzeń');
ok(Object.keys(RUCHY).every(k=>RUCHY[k].zle.length&&RUCHY[k].n)&&typeof rozpoznaj==='function','każdy ruch ma nazwę i słowa na połówkę');
const zna=EXLIB.filter(sedzR);ok(zna.length>=11&&!zna.some(n=>/skos|nóg|poręcz|bułgar|wyciąg|maszyn|modlitew|francus/i.test(n))&&['Ława','Wyciskanie leżąc','Podciąganie na drążku','Pompki'].every(sedzR)&&!['Pompki tyłem','Podciąganie sztangi wzdłuż tułowia','Przysiad Hacka'].some(sedzR),`zna ${zna.length} ćwiczeń z listy, a podobnych z innym ruchem nie bierze`);
/* ---------- pliki ---------- */
const sw=fs.readFileSync(R('sw.js'),'utf8'),roz=f=>fs.statSync(R('vendor/poza/'+f)).size,pz=fs.readFileSync(R('platform/poza.js'),'utf8');
ok(!/vendor\/poza/.test(sw)&&/'ui\/sedzia\.js'/.test(sw),'model nie pobiera się na zapas, a ekran Sędziego jest w komplecie bez internetu');
ok(['vision_bundle.js','vision_wasm_internal.js','vision_wasm_internal.wasm','poza-lite.task'].every(f=>pz.includes(`url('${f}'),${roz(f)}]`)),'rozmiary plików modelu zgadzają się z tymi w platform/poza.js');
ok(!/play\.googleapis|clearcut|odml/i.test(fs.readFileSync(R('vendor/poza/vision_bundle.js'),'utf8')),'ta wersja MediaPipe nie wysyła statystyk');

/* ---------- ekran ---------- */
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']}),errs=[],obce=[];
const ATRAPA=roz('vision_bundle.js'),UDAWANY="export const PoseLandmarker={createFromOptions:async()=>{if(window.PSUJ)throw new Error('brak pamieci');return{close(){window.ZAMK=1},detectForVideo(){const k=performance.now()+(window.WOLNO||0);while(performance.now()<k);const p=window.POZA&&window.POZA();return p?{landmarks:[p.lm],worldLandmarks:[p.w]}:{landmarks:[],worldLandmarks:[]}}}}};".padEnd(ATRAPA);
/* Aparat to rysowane płótno, a model oddaje pozy ze sceny (window.GRAJ). prawdziwy: bez podmiany modelu. */
const otworz=async(st,o={})=>{const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:scheme,serviceWorkers:o.sw?'allow':'block',...o.ctx}),pob=[];
  await ctx.addInitScript(([st,poz,sc,zgoda,ls])=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('test')){localStorage.setItem('test','1');localStorage.setItem('fit.v1',st);localStorage.setItem('fit.nowe',ls||'99.0.0');localStorage.setItem('fit.ver','1.0.0')}
    window.MOWA=[];try{speechSynthesis.speak=u=>window.MOWA.push(u.lang+' '+u.text);speechSynthesis.cancel=()=>{}}catch(e){}
    const poza=eval('('+poz+')'),scena=eval('('+sc+')');window.GRAJ=L=>{const T=scena(L,.6),t0=performance.now();window.POZA=()=>poza(...T((performance.now()-t0)/1e3))};window.POZA=()=>poza('przysiad',0);window.APARAT=0;
    navigator.mediaDevices.getUserMedia=async()=>{window.APARAT++;if(!zgoda||window.ODMOW)throw new DOMException('x',window.ODMOW||'NotAllowedError');const c=document.createElement('canvas');c.width=270;c.height=480;const x=c.getContext('2d'),f=()=>{x.fillStyle='#333';x.fillRect(0,0,270,480);x.fillStyle='#777';x.fillRect(100,Math.random()*9,70,400);setTimeout(f,40)};f();return window.TOR=c.captureStream(25)}},[st,poza.toString(),scena.toString(),o.zgoda!==false,o.nowe]);
  if(!o.prawdziwy)await ctx.route(u=>u.pathname.includes('/vendor/poza/'),async r=>{const u=r.request().url();if(o.brak&&o.brak.n>0){o.brak.n--;return r.abort()}if(/vision_bundle/.test(u))return r.fulfill({contentType:'text/javascript',body:UDAWANY});if(o.wolno&&/\.task/.test(u))await new Promise(k=>setTimeout(k,o.wolno));return r.continue().catch(()=>{})});
  await ctx.route(u=>u.pathname.endsWith('/promocje.json'),r=>r.fulfill({status:200,contentType:'application/json',body:'{"items":[]}'}));
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('request',r=>{const u=r.url();if(/vendor\/poza/.test(u))pob.push(u);if(!u.startsWith(URL0)&&!/^(blob|data):/.test(u))obce.push(u)});
  await p.goto(URL0+(o.ad||''));await p.waitForSelector('#nav [aria-current=true]');const tap=require('./stuk')(p);
  const D=()=>p.locator('#sdz .dol').innerText().then(t=>t.replace(/\s+/g,' ')),czekaj=(re,ms=15000)=>p.waitForFunction(re=>{const e=document.querySelector('#sdz .dol');return e&&new RegExp(re,'i').test(e.innerText.replace(/\s+/g,' '))},re,{timeout:ms}).then(()=>true,()=>false);
  return{ctx,p,tap,D,czekaj,pob,trening:()=>tap('#nav [data-t=trening]'),serie:e=>p.evaluate(e=>JSON.parse(localStorage.getItem('fit.v1')).workouts.w1.ex[e].sets.map(s=>`${s.w}×${s.r}${s.done?' ✓':''}`).join(', '),e),graj:L=>p.evaluate(L=>window.GRAJ(L),L),n:s=>p.locator(s).count(),mowa:()=>p.evaluate(()=>window.MOWA)}};

// cały trening: pierwsze użycie, pobranie, dwie serie, poprawka, cofnięcie
{const q=await otworz(DANE(),{wolno:1500}),{p,tap,D,czekaj}=q;await q.trening();
ok(await q.n('[data-a=sedz]')===1&&/próba/i.test(await p.locator('[data-a=sedz]').innerText())&&await p.evaluate(()=>/Przysiad/.test(document.querySelector('[data-a=sedz]').closest('.ex').querySelector('h3').textContent)),'jeden przycisk „Sędzia próba”, pod seriami bieżącego ćwiczenia');
await tap('[data-a=sedz]');await p.waitForSelector('#sdz h1');await czekaj('15 MB');const s0=await D();
ok(/próbna wersja/i.test(await p.locator('#sdz').innerText())&&/może się pomylić/.test(s0)&&/nie jest zapisywany ani wysyłany/.test(s0)&&/15 MB/.test(s0),'pierwszy raz: ekran mówi, że to próbna wersja, co robi z obrazem i ile pobierze');
ok(!q.pob.length&&await p.evaluate(()=>window.APARAT)===0,'przed „Teraz ja” nic się nie pobiera i aparat jest wyłączony');
await tap('#sdz [data-s=ap]');ok(await czekaj('Pobieram Sędziego: \\d+ z 15 MB')&&await q.n('#sdz .pob i')===1,'pobieranie z paskiem postępu');
await q.graj([['przysiad',['2.2',1,1,.6,1,1]]]);ok(await czekaj('Widzę Cię'),'widzi całą postać i czeka na serię');
ok(await czekaj('4 powtórzenia',30000),'cztery pełne przysiady');const s1=await D();ok(/1 połówka poza protokołem/i.test(s1)&&/Przysiad ze sztangą: 80\s?kg\s×\s4\. Wpisane, seria 1 z 2/.test(s1),'połówka poza protokołem, a wynik wpisany: '+s1.slice(0,120));
ok(await q.serie(0)==='80×4 ✓, 80×5'&&await p.evaluate(()=>+localStorage.getItem('fit.rest')>Date.now()),'seria jest w treningu, a przerwa leci');
const m1=await q.mowa();ok(['pl-PL Raz','pl-PL Dwa','pl-PL Trzy','pl-PL Cztery','pl-PL Połówka. Nie liczę.'].every(x=>m1.includes(x))&&m1.includes('pl-PL Cztery. Zapisane.'),'liczy na głos po polsku');
await tap('#sdz [data-s=wi]');ok(await q.serie(0)==='80×5 ✓, 80×5'&&/80\s?kg\s×\s5/.test(await D()),'+ poprawia zapisaną serię');
ok(await czekaj('^\\d:\\d\\d .*seria 2 z 2',9000),'potem ekran przerwy z następną serią');await tap('#sdz [data-s=mn]');ok(await q.serie(0)==='80×4 ✓, 80×5','także w czasie przerwy');
await q.graj([['uginanie',[1,1,1]]]);ok(await czekaj('3 powtórzenia.*Brakuje ciężaru',25000),'inne ćwiczenie niż w kolejce: poznane, a brak ciężaru powiedziany wprost');
ok(await q.serie(2)==='×3, ×12','seria bez ciężaru czeka na odhaczenie, zamiast zapisać się jako „bez obciążenia”');
await tap('#sdz [data-s=fin]');ok(await q.n('#sdz')===0&&/2 serie wpisane/.test(await p.locator('#toast span').innerText()),'powrót do treningu mówi, ile serii wpisał');
await tap('#toast button');ok(await q.serie(0)==='80×5, 80×5'&&await q.serie(2)==='×12, ×12'&&await p.evaluate(()=>+localStorage.getItem('fit.rest'))===0,'„Cofnij” zdejmuje wszystko, co wpisał Sędzia');
ok(await p.evaluate(()=>window.TOR.getTracks().every(t=>t.readyState==='ended'))&&await p.evaluate(()=>document.documentElement.style.overflow)==='','aparat jest wyłączony, a strona znów się przewija');
await tap('[data-a=sedz]');ok(await czekaj('Cofnij się|Widzę Cię')&&await p.evaluate(()=>window.APARAT)===2,'drugi raz od razu włącza aparat');
await q.graj([['przysiad',[1,1]]]);await p.waitForFunction(()=>document.querySelector('#sdz .liczba')?.textContent==='2',null,{timeout:9000}).catch(()=>{});await tap('#sdz [data-s=x]');ok(await czekaj('2 powtórzenia')&&await q.serie(0)==='80×2 ✓, 80×5','✕ w trakcie serii kończy ją i zapisuje');
await tap('#sdz [data-s=mn]');await tap('#sdz [data-s=mn]');ok(await q.serie(0)==='80×5, 80×5'&&/Nic nie wpisane/.test(await D()),'zero powtórzeń: seria wraca do stanu sprzed');await tap('#sdz [data-s=x]');ok(await q.n('#sdz')===0,'✕ zamyka');
// bez Sędziego trening działa jak zawsze
await tap('.set[data-e="0"][data-s="0"] [data-a=tick]');ok(await q.serie(0)==='80×5 ✓, 80×5','zwykłe odhaczenie serii działa bez zmian');await q.ctx.close()}

// kiedy się nie da
{const q=await otworz(DANE(),{zgoda:false});await q.trening();await q.tap('[data-a=sedz]');await q.tap('#sdz [data-s=ap]');ok(await q.czekaj('Brak zgody.*ustawieniach')&&await q.n('#sdz input[type=file]')===1&&!q.pob.length,'bez zgody na aparat: mówi, co zrobić, i daje wybrać film, a nic się nie pobiera');
await q.p.evaluate(()=>{window.ODMOW='NotReadableError'});await q.tap('#sdz [data-s=ap]');ok(await q.czekaj('Bez aparatu'),'aparat zajęty przez inną aplikację: osobny komunikat');await q.tap('#sdz .dol [data-s=x]');ok(await q.n('#sdz')===0&&await q.serie(0)==='80×5, 80×5','powrót bez zmian w treningu');await q.ctx.close()}
{const brak={n:4},q=await otworz(DANE(),{brak});await q.trening();await q.tap('[data-a=sedz]');await q.tap('#sdz [data-s=ap]');ok(await q.czekaj('Nie pobrane.*15 MB'),'przerwane pobieranie: komunikat');brak.n=0;await q.tap('#sdz [data-s=jesz]');ok(await q.czekaj('Cofnij się|Widzę Cię'),'i druga próba od razu działa');
await q.tap('#sdz [data-s=x]');await q.p.evaluate(()=>{window.WOLNO=400});await q.tap('[data-a=sedz]');ok(await q.czekaj('Za wolno.*wybierz film',20000),'za wolny telefon: proponuje film zamiast zgubionych powtórzeń');await q.ctx.close()}
{const q=await otworz(DANE());await q.trening();await q.p.evaluate(()=>{window.PSUJ=1});await q.tap('[data-a=sedz]');await q.tap('#sdz [data-s=ap]');ok(await q.czekaj('Nie ruszy tutaj.*jak zawsze'),'telefon nie daje rady z modelem: komunikat');await q.ctx.close()}

// z „Co nowego”, poza treningiem: tylko próba; tu prawdziwy model i film
{const q=await otworz(DANE({bez:1}),{prawdziwy:1,nowe:'1.30.0'}),{p,tap,czekaj}=q;await tap('.nwo');await tap('#sheet [data-k=sedzia]');await p.waitForSelector('#sdz h1');ok(/tylko wypróbować/.test(await q.D()),'z „Co nowego” otwiera się na próbę');
await p.setInputFiles('#sdz input[type=file]',path.join(__dirname,'sedzia.webm'));ok(await czekaj('powtórze.*Następny film',70000),'prawdziwy model ogląda film do końca');const s=await q.D();ok(/^4 powtórzenia 2 połówki/i.test(s)&&/nic się nie wpisuje/.test(s),'cztery pełne i dwie połówki, nic nie wpisane: '+s.slice(0,90));
if(process.env.ZRZUTY)await p.screenshot({path:`${process.env.ZRZUTY}/sedzia-film-${scheme}.png`});
await tap('#sdz [data-s=fin]');ok(await p.evaluate(()=>!Object.keys(JSON.parse(localStorage.getItem('fit.v1')).workouts).length)&&await q.n('#sdz')===0,'dziennik bez zmian');await q.ctx.close()}

// bez internetu po pierwszym pobraniu
{const q=await otworz(DANE(),{sw:1,prawdziwy:1}),{p,tap,czekaj}=q;await p.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:30000});ok(!await p.evaluate(async()=>{for(const k of await caches.keys())for(const r of await(await caches.open(k)).keys())if(/vendor\/poza/.test(r.url))return true;return false}),'sama aplikacja nie pobiera modelu');
await q.trening();await tap('[data-a=sedz]');await tap('#sdz [data-s=ap]');ok(await czekaj('Cofnij się',40000),'pierwsze użycie');await p.waitForFunction(async()=>{const m=await import('./platform/poza.js?v='+document.querySelector('script[src*="ui/app.js"]').src.split('v=')[1]);return m.wPamieci()},null,{timeout:20000}).catch(()=>{});
await q.ctx.setOffline(true);await p.reload();await p.waitForSelector('#nav [aria-current=true]');await q.trening();await tap('[data-a=sedz]');ok(await czekaj('Cofnij się',40000),'bez internetu działa z pamięci telefonu');await q.ctx.close()}

// po angielsku
{const q=await otworz(DANE(),{ad:'en/'});await q.trening();ok(/ref\s*trial/i.test(await q.p.locator('[data-a=sedz]').innerText()),'en: przycisk „Ref trial”');await q.tap('[data-a=sedz]');await q.p.waitForSelector('#sdz h1');await q.czekaj('15 MB');const s=await q.p.locator('#sdz').innerText();await q.tap('#sdz [data-s=ap]');await q.czekaj('I see you');await q.graj([['przysiad',[1,1,.6]]]);ok(await q.czekaj('2 reps.*1 half rep.*Logged, set 1 of 2',30000),'en: seria policzona i wpisana');const s2=await q.p.locator('#sdz').innerText(),m=await q.mowa();
ok(!/[ąćęłńóśźż]/i.test(s+s2),'en: bez polskich słów na ekranie');ok(m.includes('en-US One')&&m.includes('en-US Two. Logged.')&&!m.some(x=>/^pl/.test(x)),'en: głos po angielsku');await q.ctx.close()}

// wąski telefon i telefon na boku: nic nie wystaje i nic nie zasłania przycisków
for(const[w,h]of[[320,568],[844,390]]){const q=await otworz(DANE(),{ctx:{viewport:{width:w,height:h}}});await q.trening();ok(await q.p.evaluate(()=>[...document.querySelectorAll('.exf button')].every(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().right<=innerWidth)),`${w}×${h}: przycisk mieści się obok „+ seria”`);await q.tap('[data-a=sedz]');await q.p.waitForSelector('#sdz h1');await q.czekaj('15 MB');
const mies=()=>q.p.evaluate(()=>[...document.querySelectorAll('#sdz button,#sdz label,#sdz h1,#sdz .dol p,#sdz .prob')].filter(e=>e.offsetParent&&!e.hidden).map(e=>[e.textContent.trim().slice(0,20)||e.getAttribute('aria-label'),e.getBoundingClientRect()]).filter(([,r])=>r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1).map(x=>x[0]).join('; '));
const z1=await mies();if(process.env.ZRZUTY)await q.p.screenshot({path:`${process.env.ZRZUTY}/sedzia-${w}.png`});ok(!z1,`${w}×${h}: ekran powitalny się mieści `+z1);await q.tap('#sdz [data-s=ap]');await q.czekaj('Widzę Cię|Cofnij');await q.graj([['przysiad',[1,1,.6]]]);await q.czekaj('2 powtórzenia',20000);const z2=await mies();if(process.env.ZRZUTY)await q.p.screenshot({path:`${process.env.ZRZUTY}/sedzia-${w}-wynik.png`});ok(!z2,`${w}×${h}: wynik się mieści `+z2);await q.ctx.close()}
ok(!obce.length,'żadnego połączenia poza stroną aplikacji '+obce.slice(0,3).join(' '));
ok(!errs.length,'brak błędów na stronie '+errs.slice(0,4).join(' | '));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
