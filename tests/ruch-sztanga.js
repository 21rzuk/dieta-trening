// Sztanga w bieżącym ćwiczeniu: krążki na jedną stronę zgadzają się z ciężarem, także w trakcie kręcenia kołem.
require('./ruch-pomoc')('ruch-sztanga',async({p,ok,w,js,ciag,trening,waga,ile,tap,rog})=>{
  const st=()=>js(()=>{const e=document.querySelector('.sztg');return e&&{w:+e.dataset.w,l:[...e.querySelectorAll('i:not([data-off])')].map(i=>+i.dataset.p),t:e.getAttribute('aria-label')}}),zg=s=>Math.abs(20+2*s.l.reduce((a,b)=>a+b,0)-s.w)<.01;
  await trening();let s=await st();ok(!!s&&zg(s),'na starcie: '+(s&&s.t));
  await waga('102,5');s=await st();ok(s.w===102.5&&s.l.join()==='25,15,1.25','102,5 kg: '+s.l.join(' + '));
  await waga('20');s=await st();ok(s.w===20&&!s.l.length&&/Sam gryf/.test(s.t),'20 kg: sam gryf');
  await waga('61');s=await st();ok(s.w===20,'61 kg nie da się złożyć: zostaje ostatni ciężar, który się da');
  await waga('60');const q=await rog('.set.nx .wh[data-w=w]');await ciag(q.x+30,q.y+60,q.x+30,q.y+5,{ms:500});await w(900);s=await st();const v=+(await p.locator('.set.nx input[data-f=w]').inputValue()).replace(',','.');ok(v!==60&&s.w===v&&zg(s),'po kręceniu kołem '+v+' kg: '+s.l.join(' + '));
  ok(await ile('.sztg i[data-off]')===0,'zdjęte krążki nie zostają na ekranie');ok(!/Na stronę gryfu/.test(await p.locator('.ex.on').innerText()),'nie ma zdania, które mówi to samo');
  await tap('.set.nx [data-a=tick]',2200);ok((await js(()=>document.querySelectorAll('.sk.ok').length))===1,'odhaczanie działa jak wcześniej')});
