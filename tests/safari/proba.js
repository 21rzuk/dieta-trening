// Miejsce na krótką próbę w Safari: co wypisze, stoi w logu biegu jako ##P. „proba” w start.txt.
process.env.TZ='Europe/Warsaw';
const{chromium}=require('playwright'),U=process.env.URL0||'http://localhost:8123/';
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:402,height:874},hasTouch:true,isMobile:true,serviceWorkers:'block',timezoneId:'Europe/Warsaw',locale:'pl-PL'});console.log('silnik',chromium.name(),b.version());
await c.addInitScript(()=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');window.__w=[];for(const n of['touchstart','touchend','mousedown','click'])addEventListener(n,e=>__w.push(n+(e.defaultPrevented?'!':'')+':'+(e.target.id||e.target.tagName||e.target.nodeName)))});
const wez=p=>p.evaluate(()=>{const w=__w.splice(0).join(' ');return w||'nic'}),stuk=async(p,x,y)=>{await wez(p);await p.touchscreen.tap(x,y);await p.waitForTimeout(400);return wez(p)};
// 1. zwykła strona: co w ogóle dostaje kliknięcie
{const p=await c.newPage();await p.goto(U+'manifest.json').catch(()=>{});
 for(const[co,styl,atr]of[['zwykły div','',''],['div z cursor:pointer','cursor:pointer',''],['div z onclick','','onclick="1"'],['div fixed z pointer','position:fixed;inset:0;cursor:pointer',''],['div fixed flex z pointer','position:fixed;inset:0;display:flex;cursor:pointer',''],['div fixed z pointer, w środku arkusz z auto','position:fixed;inset:0;display:flex;align-items:flex-end;cursor:pointer','data-s="1"']])for(const nasl of[0,1]){
  await p.setContent(`<!doctype html><meta name=viewport content="width=device-width"><body style="margin:0"><p>tekst</p><div id=d ${atr} style="width:300px;height:300px;${styl}">${atr.includes('data-s')?'<div id=s style="cursor:auto;width:100%;height:300px;overflow:auto">arkusz</div>':''}</div>`);await p.evaluate(n=>{window.__w=[];for(const n of['touchstart','touchend','mousedown','click'])document.addEventListener(n,e=>__w.push(n+(e.defaultPrevented?'!':'')+':'+(e.target.id||e.target.tagName)))},nasl);
  console.log('strona:',co,nasl?'(po drugim stuknięciu)':'','→',await stuk(p,150,120))}await p.close()}
// 2. Szlif: arkusz „Dodaj” i stuknięcie obok, w kilku odmianach
{const p=await c.newPage();p.setDefaultTimeout(8000);await p.goto(U);await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(600);
 const otw=async()=>{if(!await p.locator('#shade.on').count()){await p.locator('[data-a=mow]').first().tap();await p.waitForTimeout(700)}};
 for(const[co,f,y]of[['jak jest',()=>{},20],['niżej, na y=200',()=>{},200],['bez pointer',()=>{document.querySelector('#shade').style.cursor='auto'},20],['pointer w samym elemencie',()=>{document.querySelector('#shade').style.cursor='pointer'},20],['z onclick',()=>{document.querySelector('#shade').onclick=()=>{}},20],['z mousedown na nim',()=>{document.querySelector('#shade').onclick=null;document.querySelector('#shade').addEventListener('mousedown',()=>{})},20],['bez kursora w polu',()=>{document.activeElement.blur()},20]]){
  await otw();await p.evaluate(f);const g=await p.evaluate(()=>[Math.round(document.querySelector('#sheet').getBoundingClientRect().top),getComputedStyle(document.querySelector('#shade')).cursor,document.elementFromPoint(195,20).id||document.elementFromPoint(195,20).tagName].join('/'));
  const w=await stuk(p,195,y);console.log('Szlif:',co,'· góra arkusza/kursor/co leży:',g,'→',w,'· arkusz',await p.locator('#shade.on').count()?'STOI':'zamknięty')}
 await otw();await wez(p);await p.mouse.click(195,20);await p.waitForTimeout(400);console.log('Szlif: mysz →',await wez(p),'· arkusz',await p.locator('#shade.on').count()?'STOI':'zamknięty');await p.close()}
await b.close();process.exit(0)})().catch(e=>{console.log('PRZERWANA',e.message);process.exit(1)});
