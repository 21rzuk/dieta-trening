// Budżet ekranów: ile rzeczy da się dotknąć i ile słów widać. Czerwony test znaczy: zanim coś dołożysz, coś zdejmij albo ustaw w kolejce pulpitu (dodatek w ui/app.js). Limit podnosi się tylko świadomie, w osobnym commicie.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/budzet.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const osoby=require('./tester/osoby'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
// [rzeczy do dotknięcia bez wierszy z danymi, słowa interfejsu widoczne bez przewijania]; w nawiasie Dieta 1.36.0: 23 rzeczy i 52 słowa w pusty dzień
// 14 i 17 zamiast 13 i 16: koło z kaloriami stało się przyciskiem do celu, na ekranie nic nie przybyło
const LIMIT={'dieta, pusty dzień':[14,30],'dieta, pierwszy dzień':[12,30],'dieta, po trzech posiłkach':[17,45],'kalendarz':[8,45],'trening':[31,45],'trening w toku':[68,48],'dodaj':[22,45],'ustawienia':[12,50]};
// Liczy to, co człowiek może dotknąć: przyciski, pola i liczby przesuwane palcem. Dane (produkty, dni kalendarza, propozycje poza ekranem) rosną same, więc się nie liczą.
const licz=()=>{const on=document.querySelector('#shade').classList.contains('on'),kor=on?[document.querySelector('#sheet')]:[document.querySelector('#v'),document.querySelector('#nav')],DANE='.it,.stk,.cal,prz-n,.alb,.kl',W=innerWidth,H=innerHeight;
  const L=kor.flatMap(k=>[...k.querySelectorAll('button,input,select,textarea,label.btn,pas-n,a')]).filter(e=>{const q=e.getBoundingClientRect();return q.width>0&&q.height>0&&q.left<W&&!e.parentElement.closest('button,pas-n,label.btn')&&(!e.closest(DANE)||e.closest('.dk'))&&!e.disabled});
  let slow=0;for(const k of kor){const tw=document.createTreeWalker(k,4);let n;while(n=tw.nextNode()){const e=n.parentElement;if(!n.textContent.trim()||e.closest('[hidden],.vh,select,.tx,.qx'))continue;const g=document.createRange();g.selectNodeContents(n);const r=g.getBoundingClientRect();if(!r.width||r.top>=H||r.bottom<=0||r.left>=W||r.right<=0)continue;
    const q=document.elementFromPoint(Math.min(W-1,Math.max(0,r.left+r.width/2)),Math.min(H-1,Math.max(0,r.top+Math.min(r.height,20)/2)));if(q&&!e.contains(q)&&!q.contains(e))continue;slow+=(n.textContent.match(/\p{L}{2,}/gu)||[]).length}}
  return{n:L.length,slow,ekr:+(document.documentElement.scrollHeight/H).toFixed(2)}};
(async()=>{
const br=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[],NOW=+new Date('2026-11-18T08:00:00');
const otworz=async(id,zm)=>{const o=JSON.parse(JSON.stringify(osoby(NOW).find(x=>x.id===id)));zm&&zm(o.stan);const c=await br.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:arg,locale:'pl-PL',timezoneId:'Europe/Warsaw',serviceWorkers:'block'}),p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(s=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',s)},JSON.stringify({...o.stan,savedAt:NOW}));await p.clock.install({time:NOW});await p.goto(U);await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(800);
  const tap=async l=>{await p.locator(l).first().tap();await p.clock.runFor(900)};return{p,c,tap}};
const spr=async(p,n)=>{const m=await p.evaluate(licz),L=LIMIT[n];ok(m.n<=L[0]&&m.slow<=L[1],`${n}: ${m.n} z ${L[0]} rzeczy, ${m.slow} z ${L[1]} słów, ${m.ekr} ekranu`);return m};
{const{p,c,tap}=await otworz('wszystko');const m=await spr(p,'dieta, pusty dzień');ok(m.ekr<=1,'  pusty dzień mieści się na jednym ekranie');
 if(await p.locator('[data-a=wSame]').count())await tap('[data-a=wSame]');for(let i=0;i<3;i++)await tap('.dk .tpc');await spr(p,'dieta, po trzech posiłkach');await tap('.dk [data-a=dkSel][data-k=m3]');await tap('.dk [data-a=add]');await spr(p,'dodaj');await tap('#sheet [data-a=close]');
 await tap('.di h1 button');await spr(p,'kalendarz');await tap('[data-a=settings]');await spr(p,'ustawienia');await tap('#sheet [data-a=close]');await tap('#nav [data-t=trening]');await spr(p,'trening');await tap('.dk [data-a=start]');await spr(p,'trening w toku');await c.close()}
{const{p,c}=await otworz('dieta',s=>{s.days={};s.workouts={};s.routines={}});await spr(p,'dieta, pierwszy dzień');await c.close()}
await br.close();ok(!errs.length,'bez błędów strony '+errs.join(' | '));console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
