// Miejsce na krótką próbę w Safari: co wypisze, stoi w logu biegu jako ##P. „proba” w start.txt.
process.env.TZ='Europe/Warsaw';
const{chromium}=require('playwright'),U=process.env.URL0||'http://localhost:8123/',http=require('http');
(async()=>{const b=await chromium.launch();console.log('silnik',chromium.name(),b.version());
// 1. urwał się plik, którego potrzebuje część od zdań: Szlif bez poprawki (import od razu) i z poprawką
for(const popr of[0,1]){const c=await b.newContext({viewport:{width:402,height:874},hasTouch:true,isMobile:true,serviceWorkers:'block',timezoneId:'Europe/Warsaw',locale:'pl-PL'}),p=await c.newPage();p.setDefaultTimeout(8000);
 await c.addInitScript(()=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999')});let pytan=0;p.on('request',r=>{if(/core\/zdanie\.js/.test(r.url()))pytan++});
 if(!popr)await c.route(/ui\/app\.js/,async r=>{const q=await r.fetch(),t=(await q.text()).replace(/const calosc=f=>[^\n]*/,'const calosc=f=>f();');await r.fulfill({response:q,body:t})});
 await p.goto(U);await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(700);await c.route(/core\/zdanie\.js/,r=>r.abort());await p.locator('[data-a=mow]').first().tap();await p.waitForTimeout(900);await p.fill('#q','dwa jajka i chleb');await p.waitForTimeout(1200);
 const w=['pytań o plik '+pytan,'komunikat: '+await p.evaluate(()=>(document.querySelector('#toast.on')||{}).innerText||'brak')];await c.unroute(/core\/zdanie\.js/);
 for(let i=0;i<3;i++){const k=p.locator('#toast.on button');if(await k.count()){await k.tap();await p.waitForTimeout(1500)}w.push((i+1)+'. próba po powrocie internetu: rzeczy na liście '+await p.locator('#zdl .row').count()+', pytań '+pytan);if(await p.locator('#zdl .row').count())break}
 console.log(popr?'z poprawką:':'bez poprawki:',w.join(' · ').replace(/\n/g,' '));await c.close()}
// 2. czy import bierze plik z pamięci przeglądarki, gdy przed chwilą przyszedł zwykłym pobraniem (serwer jak GitHub Pages: max-age=600)
{let n=0;const s=http.createServer((q,o)=>{n++;const t='export const x=7;/*'+'a'.repeat(3e5)+'*/';o.writeHead(200,{'content-type':'text/javascript','access-control-allow-origin':'*','cache-control':'max-age=600','content-length':t.length});o.end(t)});await new Promise(r=>s.listen(8125,r));const p=await b.newPage();await p.goto(U+'manifest.webmanifest').catch(()=>{});await p.goto(U);
 console.log('pobranie, a potem import:',await p.evaluate(async()=>{const r=await fetch('http://localhost:8125/a.js');await r.text();return(await import('http://localhost:8125/a.js')).x}),'· pytań do serwera',n);s.close()}
await b.close();process.exit(0)})().catch(e=>{console.log('PRZERWANA',e.message);process.exit(1)});
