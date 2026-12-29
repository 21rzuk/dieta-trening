// Przerwa na cały ekran: stuknięty czas, cyfry z kropek, +30 s, Pomiń, zamknięcie i koniec przerwy.
require('./ruch-pomoc')('ruch-zegar',async({p,ok,w,js,trening,tap,ile,poczekaj})=>{
  const zost=()=>js(()=>+localStorage['fit.rest']-Date.now()),bialo=()=>js(()=>{const c=document.querySelector('#zeg canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s=0;for(let i=3;i<d.length;i+=4)s+=d[i]>128?1:0;return s/(d.length/4)});
  await trening();await tap('.set.nx [data-a=tick]',2400);await tap('#restt',1500);ok(await ile('#zeg')===1,'stuknięty czas otwiera zegar');const a=await bialo();ok(a>.08&&a<.7,'cyfry są narysowane ('+Math.round(a*100)+'% ekranu)');
  ok(/ław/i.test(await p.locator('#zeg .zgn').innerText())&&/60 × /.test((await p.locator('#zeg .zgn b').textContent()).replace(/\u00a0/g,' ')),'pod cyframi następna seria');
  const z=await zost();await tap('#zeg [data-a=restAdd]',400);ok(await zost()>z+25e3,'+30 s działa');
  await p.touchscreen.tap(200,300);await w(600);ok(await ile('#zeg')===0&&await p.locator('#rest').isVisible(),'stuknięcie w ekran zamyka zegar, a przerwa trwa');
  await tap('#restt',600);await tap('#zeg [data-a=restSkip]',700);ok(await ile('#zeg')===0&&!await p.locator('#rest').isVisible(),'Pomiń kończy przerwę i zamyka zegar');
  await tap('.set.nx [data-a=tick]',2400);await js(()=>localStorage.setItem('fit.rest',String(Date.now()+4500)));await p.reload();await w(700);await tap('#restt',300);ok(await poczekaj(()=>{const z=document.querySelector('#zeg.koniec');return z&&/Teraz/.test(z.textContent)},0,7000),'na koniec przerwy: „Teraz” i następna seria');
  await w(1300);ok(await bialo()>.8,'ekran jest biały');ok(await poczekaj(()=>!document.querySelector('#zeg'),0,8000),'zegar sam znika');
  await tap('.set.nx [data-a=tick]',500);ok((await js(()=>document.querySelectorAll('.sk.ok').length))===3||await ile('.fin')>0,'potem trening idzie dalej')});
