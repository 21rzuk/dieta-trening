// Usunięty produkt rozsypuje się w kropki, „Cofnij” składa go z powrotem, a wiersz wraca cały i w tym samym miejscu.
require('./ruch-pomoc')('ruch-pyl',async({p,ok,w,js,ciag,rog,ile,cicho,dane,poczekaj})=>{
  const nazwy=()=>js(()=>[...document.querySelectorAll('#v prz-n')].map(e=>e.dataset.id).join()),a=await nazwy(),q=await rog('#v prz-n >> nth=1');
  await js(()=>{window.__p=0;new MutationObserver(L=>{for(const m of L)for(const n of m.addedNodes)if(n.className==='pyl')window.__p++}).observe(document.body,{childList:true})});
  await ciag(q.x+200,q.y+25,q.x+70,q.y+25,{ms:300});await w(500);await p.touchscreen.tap(355,q.y+25);await w(1300);
  ok(await ile('#v prz-n')===2&&!(await nazwy()).split(',').includes(a.split(',')[1]),'produkt znika z listy');ok(await js(()=>window.__p)===(cicho?0:1),cicho?'bez pyłu':'rozsypuje się w kropki');ok(Object.values((await dane()).days).flatMap(d=>d.items).every(x=>x.id!==a.split(',')[1]),'znika też z zapisu');
  await p.locator('#toast button').first().tap();ok(await poczekaj(n=>document.querySelectorAll('#v prz-n').length===n&&!document.querySelector('.pyl'),3,3000),'„Cofnij” oddaje produkt, a kropki znikają');ok(await nazwy()===a,'w tym samym miejscu');
  ok(await js(()=>[...document.querySelectorAll('#v prz-n>*')].every(e=>e.style.visibility!=='hidden')),'wiersz jest cały widoczny');if(!cicho)ok(await js(()=>window.__p)===2,'składa się z kropek')});
