// Dwa szybkie stuknięcia w to samo miejsce: co leży pod palcem przy drugim i kto wchodzi w pole. node tests/safari/proba-dwa.js [setGoal]
const path=require('path'),osoby=require('../tester/osoby'),telefon=require('../tester/telefon'),co=(process.argv[2]||'').replace('light','')||'setGoal';
(async()=>{const NOW=+new Date('2026-12-23T19:30:00'),tel=await telefon({folder:path.join(__dirname,'../..'),start:''}),o=osoby(NOW).find(x=>x.id==='dieta');
 for(const[w,h]of[[320,568],[390,844]])for(const ms of[60,120,200]){const p=await tel.otworz({...o,ekran:[w,h],iphone:Math.round(o.iphone*w/o.ekran[0])});await tel.krok(p,900);
  await p.evaluate(()=>{const L=window.__dz=[],k=e=>!e||!e.tagName?String(e):e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.dataset&&e.dataset.a?'['+e.dataset.a+']':'')+(typeof e.className==='string'&&e.className?'.'+e.className.split(' ')[0]:''),t=()=>Math.round(performance.now());
   for(const n of['touchstart','touchend','mousedown','click','focusin'])addEventListener(n,e=>L.push(n+' '+k(e.target)+' '+t()+' zegar zdarzenia '+Math.round(e.timeStamp)+(e.cancelable?'':' nie do zatrzymania')),{capture:true,passive:true});
   addEventListener('touchend',e=>L.push('  touchend zatrzymany: '+e.defaultPrevented));
   const f=HTMLElement.prototype.focus;HTMLElement.prototype.focus=function(...a){L.push('  focus() na '+k(this)+' '+String(new Error().stack).split('\n').filter(x=>/app\.js|pas\.js|ruch/.test(x)).slice(0,3).map(x=>x.trim().replace(/https?:\/\/[^/]*\//,'').replace(/\?v=[\d.]+/,'')).join(' < '));return f.apply(this,a)}});
  const q=await p.locator(`[data-a=${co}]`).first().boundingBox(),x=q.x+q.width/2,y=q.y+q.height/2;
  await tel.dotknij(p,x,y,ms,1);const pod=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y),q=e.getBoundingClientRect(),l=e.closest('label,button');return[e.tagName+(e.id?'#'+e.id:'')+'.'+e.className,Math.round(q.left),Math.round(q.top),Math.round(q.right),Math.round(q.bottom),l?l.tagName+' '+(l.control?'pole '+l.control.id:''):''].join(' ')},[x,y]);
  await tel.dotknij(p,x,y,ms,1);await tel.krok(p,500);
  console.log(`${w}×${h}, ${ms} ms, palec ${Math.round(x)},${Math.round(y)}, pod palcem przy drugim: ${pod}, kursor na końcu: ${await p.evaluate(()=>document.activeElement.tagName+'#'+document.activeElement.id)}`);for(const l of await p.evaluate(()=>__dz))console.log('   '+l);await tel.zamknij(p)}
 await tel.stop();process.exit(0)})().catch(e=>{console.log('CRASH '+e.stack);process.exit(1)});
