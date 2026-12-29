// Kalorie nowego produktu lecą z wiersza do koła. Dodaje ryż z obiadu do śniadania, więc powstaje nowy wiersz. W kodzie strony prawdziwa liczba stoi od razu.
require('./ruch-pomoc')('ruch-lot',async({p,ok,w,js,tap,ile,cicho,poczekaj,dane})=>{
  const kolo=()=>js(()=>{const b=document.querySelector('#v .ring b.num');return[+b.textContent,b.dataset.w??null]}),[k0]=await kolo();
  await js(()=>{window.__l=0;new MutationObserver(L=>{for(const m of L)for(const n of m.addedNodes)if(n.className==='lec')window.__l++}).observe(document.body,{childList:true})});
  await tap('[data-a=add]',500);await tap('#fl .qadd >> nth=2',300);ok((await kolo())[0]<k0,'liczba w kole zmienia się od razu, jeszcze pod listą');ok(await js(()=>window.__l)===0,'pod otwartą listą nic nie leci');
  await js(()=>document.querySelector('#sheet .top [data-a=close]').click());await w(250);if(!cicho)ok(await js(()=>window.__l)===1,'po zamknięciu listy leci jedna liczba');
  ok(await poczekaj(()=>!document.querySelector('.lec')&&!document.querySelector('.ring b[data-w]'),0,5000),'lot się kończy, a koło pokazuje prawdziwą liczbę');if(cicho)ok(await js(()=>window.__l)===0,'nic nie lata');
  const S=await dane(),dz=Object.values(S.days).sort((a,b)=>a.id<b.id?1:-1)[0],sum=dz.items.reduce((a,x)=>a+x.kcal,0);ok(Math.abs((await kolo())[0]-(S.settings.kcal-sum))<2,'koło zgadza się z zapisem: '+(await kolo())[0]);
  await js(()=>{window.__l=0});await tap('#nav [data-t=trening]');await tap('#nav [data-t=dieta]',900);ok(await js(()=>window.__l)===0,'przejście między zakładkami niczego nie wypuszcza');ok(await ile('.lec')===0,'nic nie zostaje na ekranie')});
