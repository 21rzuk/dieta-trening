// Co robi stuknięcie z Playwrighta, gdy strona zatrzyma touchend: czy przychodzą jeszcze mysz i kliknięcie i czy pole dostaje kursor. Na iPhonie nie przychodzi nic.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:320,height:568},hasTouch:true,isMobile:true}),p=await c.newPage();
 for(const stoi of[0,1]){await p.setContent('<input id=q style="position:absolute;left:20px;top:20px;width:200px;height:60px;font-size:20px">');
  await p.evaluate(stoi=>{window.__zdjete=[];window.L=[];for(const n of['touchstart','touchend','mousedown','click','focusin'])document.addEventListener(n,()=>L.push(n));if(stoi)document.addEventListener('touchend',e=>e.preventDefault(),{passive:false})},stoi);
  await p.touchscreen.tap(100,50);await p.waitForTimeout(400);
  console.log((stoi?'touchend zatrzymany':'zwykłe stuknięcie')+': strona widzi '+await p.evaluate(()=>L.join(', ')+' | zdjęte: '+(__zdjete.join(', ')||'nic')+' | kursor: '+(document.activeElement.id||'nigdzie')))}
 await b.close()})().catch(e=>{console.log('CRASH '+e.message);process.exit(1)});
