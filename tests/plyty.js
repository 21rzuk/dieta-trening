// Test: treningi jako płyty (Historia, szczegóły treningu, podsumowanie po treningu, „Graj”). Dane są wymyślone.
// Bit zastępuje krótki plik WAV (stopa i werbel), więc test nie potrzebuje bit11.mp3.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/plyty.js
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const D=n=>{const d=new Date();d.setHours(10,0,0,0);d.setDate(d.getDate()+n);return d};
const wo=(n,w)=>{const d=D(n);return{id:'w'+-n,name:'Góra',date:dk(d),start:+d,end:+d+36e5,ex:[{name:'Wyciskanie sztangi na ławce',sets:[w,w,w].map(w=>({w:String(w),r:'5',done:true}))},{name:'Podciąganie na drążku',sets:[{w:'',r:'8',done:true}]}]}};
function seed(){const W={};for(let i=12;i>1;i--){const w=wo(-i*3,60+(12-i)*2.5);W[w.id]=w}
  const c=D(-1);W.c={id:'c',kind:'cardio',name:'Basen',date:dk(c),start:+c,end:+c+3e6,min:50,m:1500,ex:[]};
  const a=wo(0,90);a.id='a';a.start=Date.now()-6e5;delete a.end;W.a=a;return{settings:{kcal:0,p:0,f:0,c:0},days:{},foods:{},routines:{},workouts:W,favs:{}}}
function wav(){const sr=22050,n=sr*50,b=Buffer.alloc(44+n*2),bt=60/92;b.write('RIFF',0);b.writeUInt32LE(36+n*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(sr,24);b.writeUInt32LE(sr*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);
  for(let i=0;i<n;i++){const t=i/sr-.027,k=Math.floor(t/bt),u=t-k*bt,v=t<0?0:(k%2?Math.sin(i*i*7.3)*Math.exp(-u*22):Math.sin(6.283*(50*u+8*(1-Math.exp(-u*30))))*Math.exp(-u*9))*.7+Math.sin(6.283*220*t)*.1;b.writeInt16LE(Math.round(v*26000),44+i*2)}return b}
(async()=>{const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[],urls=[];
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});
await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(seed()));
await c.addInitScript(()=>{window.czemu=[];for(const[o,n]of[[window.HTMLMediaElement,'play'],[window.BaseAudioContext||window.AudioContext,'decodeAudioData'],[window.OfflineAudioContext,'startRendering']]){const g=o?.prototype[n];if(g)o.prototype[n]=function(...a){const r=g.apply(this,a);r?.catch?.(e=>czemu.push(n+' '+e.name+(this.error?' ('+this.error.code+' '+this.error.message+')':'')));return r}}}); // Szlif mówi tylko „Dźwięk nie ruszył”, a test ma podać, co odmówiło
// bit podstawia sama strona, a nie Playwright: przechwytywanie sieci (route) psuło silnikowi Safari granie z pamięci i „Graj” co trzeci raz odmawiało
const bitS=require('http').createServer((q,r)=>{r.writeHead(200,{'content-type':'audio/wav','access-control-allow-origin':'*'});r.end(wav())}).listen(0),siec=jest=>p.evaluate(x=>{window.bezSieci=!x},jest);
await c.addInitScript(port=>{const f=window.fetch;window.fetch=(u,o)=>!/bit11\.mp3/.test(u)?f(u,o):window.bezSieci?Promise.reject(new TypeError('Load failed')):f('http://localhost:'+port+'/bit11.mp3')},bitS.address().port);
const p=await c.newPage(),tap=require('./stuk')(p);p.on('pageerror',e=>errs.push(e.message));p.on('request',r=>urls.push(r.url()));
await p.goto('http://localhost:8123/');await p.click('[data-t=trening]');
// podsumowanie po treningu
await p.locator('[data-a=finish]').first().click();await p.waitForSelector('#sheet .lp canvas');
ok(/Płyta 12/.test(await p.locator('#sheet .lpb').textContent()),'po treningu okładka z numerem płyty, cardio się nie liczy');
ok((await p.locator('#sheet').textContent()).replace(/\u00a0/g,' ').includes('90 × 5'),'nowy rekord z wynikiem');
ok(!urls.some(u=>/tasma\.js|bit11/.test(u)),'muzyka nie pobiera się bez „Graj”');
// cofnięcie i ponowne zakończenie: ten sam numer
await p.click('[data-a=wUndo]');await p.waitForTimeout(600);await p.locator('[data-a=finish]').first().click();await p.waitForSelector('#sheet .lp canvas'); // „Zakończ” stoi tam, gdzie przed chwilą „Wróć do treningu”: blokada drugiego stuknięcia puszcza po pół sekundy
ok(/Płyta 12/.test(await p.locator('#sheet .lpb').textContent()),'po „Cofnij zakończenie” numer się nie zmienia');
// brak sieci: zrozumiały komunikat, potem da się spróbować jeszcze raz
await siec(false);await tap('.gpl');await p.waitForFunction(()=>/internetu/.test(document.querySelector('#toast').textContent),null,{timeout:15000});ok(true,'bez sieci przy pierwszym „Graj”: komunikat');
const gra=(s,timeout)=>p.waitForSelector(s,{timeout}).catch(async()=>{throw Error('nie gra: '+await p.evaluate(()=>document.querySelector('.gpl').getAttribute('aria-label')+', komunikat „'+document.querySelector('#toast').textContent+'”, '+czemu.join(' | '))+' '+errs.join(' | '))}); // co Szlif powiedział, gdy nie zagrał
await siec(true);await tap('.gpl');await gra('.gpl[aria-label=Zatrzymaj]',30000);ok(true,'„Graj” gra');
await p.waitForFunction(()=>parseFloat(document.querySelector('.gp').style.width)>1);ok(true,'pasek utworu idzie');
await p.click('#sheet [data-a=close]');ok(await p.evaluate(()=>navigator.mediaSession.metadata===null),'zamknięcie arkusza zatrzymuje muzykę');
// Historia
ok(await p.locator('#v .hw1').count()===5&&await p.locator('#v .cv').count()===0,'na Treningu zwykła lista pięciu ostatnich, bez okładek');
ok(/Ławka 90 × 5/.test((await p.locator('#v .hw1').first().textContent()).replace(/\u00a0/g,' '))&&!/rekord/i.test(await p.locator('#v .hw1').first().textContent()),'wiersz listy: najważniejszy wynik, bez rekordu');
ok((await p.locator('#v .hw1',{hasText:'Basen'}).textContent()).replace(/\u00a0/g,' ').includes('50 min · 1500 m'),'basen: czas i dystans');
await p.click('[data-a=histAll]');ok(await p.locator('#sheet .hw1').count()===13,'pełna historia zaczyna się listą');await p.waitForTimeout(350);await p.click('#sheet [data-a=histAll][data-v=p]');await p.waitForSelector('#sheet .alb canvas');ok(await p.locator('#sheet .alb').count()===13,'wszystkie treningi w pełnej historii');
await p.locator('#sheet .alb').last().click();await p.waitForSelector('#sheet .lp canvas');
const t=(await p.locator('#sheet').textContent()).replace(/\u00a0/g,' ');ok(t.includes('Płyta 1')&&t.includes('60 × 5')&&t.includes('8 powt.')&&await p.locator('[data-a=editW]').count()===1,'szczegóły: serie i „Popraw serie” na miejscu');
await tap('.gpl');await gra('.ses .on',30000);ok(true,'gra się seria, która jest podświetlona');
await tap('.gpl');ok(await p.locator('.ses .on').count()===0,'drugie dotknięcie zatrzymuje');
await p.waitForTimeout(350);await p.evaluate(async()=>{const r=document.querySelector('.gpl').getBoundingClientRect(),x=r.left+30,y=r.top+30;for(const _ of'12'){document.elementFromPoint(x,y).dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1,clientX:x,clientY:y}));await new Promise(q=>setTimeout(q,80))}});
await gra('.ses .on',15000);ok(true,'szybkie podwójne „Graj” gra, a nie włącza się i wyłącza');
ok(!errs.length,'brak błędów w konsoli '+errs.join(' | '));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
