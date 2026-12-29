// Rekord z kropek: pojawia się tylko przy rekordzie, znika sam i nie zasłania przycisków serii.
require('./ruch-pomoc')('ruch-rekord',async({p,ok,w,js,trening,tap,ile,waga,cicho,poczekaj})=>{
  await trening();await waga('50');await tap('.set.nx [data-a=tick]',300);ok(await ile('#rek')===0,'zwykła seria: bez rekordu');await tap('#rest [data-a=restSkip]',300);
  await waga('80');await p.locator('.set.nx [data-a=tick]').tap();await w(350);ok(await ile('#rek')===(cicho?0:1),cicho?'rekord mówi tylko komunikat':'rekord układa się z kropek');ok(/rekord/i.test(await p.locator('#toast').innerText()),'komunikat o rekordzie zostaje');
  const n=await js(()=>['.set.nx [data-a=tick]','#rest [data-a=restSkip]'].every(s=>{const e=document.querySelector(s),q=e.getBoundingClientRect(),t=document.elementFromPoint(q.x+q.width/2,q.y+q.height/2);return e.contains(t)}));ok(n,'ptaszek i „Pomiń” są odsłonięte');
  await w(400);if(!cicho)ok(await ile('#rek')===1,'rekord jeszcze stoi');await p.locator('.set.nx [data-a=tick]').tap();ok(await poczekaj(()=>Object.values(JSON.parse(localStorage['fit.v1']).workouts).find(x=>!x.end).ex[0].sets.every(s=>s.done),0,cicho?1500:900),'szybkie odhaczenie następnej serii w trakcie rekordu działa');
  ok(await poczekaj(()=>!document.querySelector('#rek'),0,4000),'rekord sam znika')});
