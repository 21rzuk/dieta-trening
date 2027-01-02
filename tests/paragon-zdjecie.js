// Test: czytnik zdjęć paragonu (platform/paragon-zdjecie.js) w przeglądarce, na sztucznym, celowo słabym zdjęciu. Sklep i zakupy wymyślone.
// Sprawdza też, że modele pobierają się dopiero przy pierwszym zdjęciu, a potem czytnik działa bez internetu.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/paragon-zdjecie.js
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),ctx=await b.newContext();
await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.fulfill({status:404,body:''}));
const p=await ctx.newPage(),errs=[];let vend=0;p.on('pageerror',e=>errs.push(e.message));ctx.on('request',q=>{if(/vendor\/paragon/.test(q.url()))vend++});
await p.goto((process.env.URL0||'http://localhost:8123/'));await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>navigator.serviceWorker.controller);
ok(vend===0,'start aplikacji nie pobiera czytnika');
const zdj=require('fs').readFileSync(__dirname+'/paragon-przyklad.jpg').toString('base64');
const czytaj=maks=>p.evaluate(async([z,maks])=>{const m=await import('./platform/paragon-zdjecie.js?v='+(maks||'test')),t0=performance.now(),k=[];
  const t=await m.czytajZdjecie(await(await fetch('data:image/jpeg;base64,'+z)).blob(),x=>k.push(x),maks);return{t,ms:Math.round(performance.now()-t0),k:k[k.length-1].cz,mb:k.filter(x=>x.mb).length,pam:await m.wPamieci()}},[zdj,maks]);
const o=await czytaj();
ok(o.k===1&&o.mb>1,'postęp: najpierw pobieranie, potem czytanie do 100% ('+o.ms+' ms)');
for(const s of['Skyr natur','Serek wiejski','Mielone wp','Banany luz','Mozzarella','PARAGON FISKALNY'])ok(o.t.includes(s),'odczytane: '+s);
ok(o.t.split('\n').some(l=>/Banany luz.*4,37/.test(l)),'nazwa i cena w jednej linii');
await p.waitForTimeout(1500);
await ctx.setOffline(true);await p.reload();
const o2=await czytaj();ok(o2.t===o.t&&o2.pam,'bez internetu ten sam wynik (pliki z pamięci)');
await ctx.setOffline(false);
for(const m of[8192,4096]){const x=await czytaj(m).catch(e=>({t:'',e:e.message.slice(0,90)}));ok(x.t===o.t,'limit pamięci '+m/16+' MB: ten sam wynik ('+(x.ms||x.e)+' ms)')}
// ekran: wybrane zdjęcie → sprawdzenie; zdjęcie bez tekstu → komunikat i dalej można próbować
await p.evaluate(()=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.v1',JSON.stringify({settings:{},days:{'2026-01-01':{id:'2026-01-01',items:[]}},savedAt:Date.now()}))});await p.reload();await p.waitForTimeout(500);
await p.locator('[data-a=add]').first().click();await p.locator('[data-a=skan]').click();await p.locator('.skt [data-k=paragon]').click();
const pusty=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=300;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,300,300);return c.toDataURL('image/png').split(',')[1]});
await p.setInputFiles('#prf',{name:'a.png',mimeType:'image/png',buffer:Buffer.from(pusty,'base64')});await p.waitForFunction(()=>/Nie widzę produktów/.test(document.querySelector('#prst').textContent),null,{timeout:20000});ok(await p.locator('#prl').isVisible(),'puste zdjęcie: komunikat i przycisk zdjęcia zostaje');
await p.setInputFiles('#prf',{name:'b.txt',mimeType:'image/jpeg',buffer:Buffer.from('to nie zdjęcie')});await p.waitForFunction(()=>/Nie udało się/.test(document.querySelector('#prst').textContent),null,{timeout:20000});ok(true,'zepsuty plik: komunikat');
await p.setInputFiles('#prf',__dirname+'/paragon-przyklad.jpg');await p.waitForSelector('#parok',{timeout:30000});
const n=await p.locator('.prw').count();ok(n>=13,'zdjęcie prowadzi na ekran sprawdzenia, linii: '+n);ok(await p.evaluate(()=>!localStorage['fit.ocr']),'znacznik czytania wyczyszczony');
await p.locator('#parok').click();ok(/kupione ostatnio/i.test(await p.locator('#fl').innerText()),'z przycisku zdjęcia do „Kupione ostatnio”');
ok(!errs.length,'bez błędów na stronie '+errs.join('; '));
await b.close();console.log(fails?`\nFAILED: ${fails}`:'\nALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
