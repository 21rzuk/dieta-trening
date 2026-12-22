// Test: osoba, która tylko trenuje (bez celu kalorii i bez jedzenia). Aplikacja otwiera się na Treningu, przypomnienie o kopii jest w Treningu,
// Postęp nie pokazuje kalorii i liczy tygodnie z treningiem. Gdy ktoś wpisuje jedzenie albo ma cel, wszystko zostaje po staremu.
// Dane są wymyślone. 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/sam-trening.js
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const NOW=new Date(2027,0,20,17),D=n=>{const d=new Date(NOW);d.setDate(d.getDate()+n);return d}; // środa
const wo=n=>{const d=D(n),id='w'+(-n);return[id,{id,name:'Góra A',date:dk(d),start:+d,end:+d+36e5,ex:[{name:'Wyciskanie sztangi na ławce',goal:'4 × 5–8',sets:[{w:60,r:5,done:true,t:+d}]}]}]};
const seed=(days,ws,set={})=>({settings:{kcal:0,p:0,f:0,c:0,...set},days,foods:{},routines:{a:{id:'a',name:'Góra A',d:1,o:0,c:dk(D(-40)),ex:[{name:'Wyciskanie sztangi na ławce',sets:4,reps:'5–8'}]}},workouts:Object.fromEntries(ws.map(wo)),favs:{},savedAt:1});
const FOOD=n=>({[dk(D(n))]:{items:[{id:'i1',name:'Banan',g:100,kcal:89,p:1,f:0,c:23,meal:0}]}});
(async()=>{
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
const open=async s=>{const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true});await ctx.clock.setFixedTime(NOW);
  await ctx.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(s&&!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},s&&JSON.stringify(s));
  await ctx.route(u=>u.pathname.endsWith('/promocje.json'),r=>r.fulfill({status:200,contentType:'application/json',body:'{"items":[]}'}));
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8123/');await p.waitForSelector('#nav [aria-current=true]');
  return{ctx,p,tab:()=>p.locator('#nav [aria-current=true]').innerText().then(t=>t.trim().toLowerCase()),go:async t=>{if(t==='postep')await p.click('#nav [data-t=dieta]');await p.click(t==='postep'?'[data-a=kal]':`[data-t=${t}]`);await p.waitForTimeout(300)},txt:async()=>p.locator(await p.locator('#shade.on').count()?'#sheet':'#v').innerText().then(t=>t.replace(/\s+/g,' ').toLowerCase())}};
// 1. tylko trening: 6 treningów, tygodnie 4 sty, 11 sty i 18 sty (bieżący) z rzędu, wcześniej przerwa
{const a=await open(seed({},[-1,-2,-8,-9,-15,-29]));
ok(await a.tab()==='trening','otwiera się na Treningu');
ok((await a.txt()).includes('nie masz jeszcze kopii zapasowej'),'przypomnienie o kopii jest w Treningu');
await a.go('postep');const t=await a.txt();
ok(!t.includes('wpisanym jedzeniem')&&!t.includes('wpisane jedzenie'),'Postęp bez licznika jedzenia');
ok(t.includes('3 tygodnie z rzędu z treningiem'),'3 tygodnie z rzędu z treningiem');
await a.ctx.close()}
// 2. bieżący tydzień jeszcze bez treningu nie zeruje licznika
{const a=await open(seed({},[-8]));await a.go('postep');ok((await a.txt()).includes('1 tydzień z rzędu z treningiem'),'bieżący tydzień bez treningu nie przerywa serii');await a.ctx.close()}
// 3. jedzenie wpisane niedawno albo cel kalorii: bez zmian
for(const[n,s]of[['jedzenie sprzed 5 dni',seed(FOOD(-5),[-1,-2,-8,-9,-15])],['cel kalorii',seed({},[-1,-2,-8,-9,-15],{kcal:2500,p:160,f:80,c:280})]]){
  const a=await open(s);ok(await a.tab()==='dieta',n+': otwiera się na Diecie');
  await a.go('trening');ok(!(await a.txt()).includes('kopii zapasowej'),n+': przypomnienie o kopii tylko w Diecie');
  await a.go('postep');const t=await a.txt();ok(t.includes('z rzędu z wpisanym jedzeniem'),n+': Postęp z licznikiem jedzenia');await a.ctx.close()}
// 4. zupełnie nowa osoba bez planu i treningów
{const a=await open(null);ok(await a.tab()==='dieta','pusta aplikacja: Dieta jak dotąd');await a.ctx.close()}
ok(!errs.length,'brak błędów w konsoli '+errs.join(' | '));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
