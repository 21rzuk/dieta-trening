// Arkusz ściągany palcem w dół: idzie za palcem, wraca po krótkim ruchu, zamyka się po długim albo szybkim. Lista w środku przewija się jak wcześniej. Na iPhonie sprawdzone osobno w symulatorze.
require('./ruch-pomoc')('ruch-arkusz',async({p,ok,w,js,tap,ciag,pusc,rog,ile,dane})=>{
  const otw=async()=>{await tap('[data-a=add]',700);return(await rog('#sheet')).y},on=()=>ile('#shade.on'),g=async()=>(await rog('#sheet')).y;const n0=(await dane()).days;
  let y=await otw();await ciag(150,y+30,150,y+130,{ms:400,pusc:false});const d=await g()-y;ok(d>70&&d<110,'arkusz idzie za palcem: '+Math.round(d)+' px');await pusc();await w(700);
  ok(await on()===1&&Math.abs(await g()-y)<1,'krótkie pociągnięcie: wraca na miejsce');
  await ciag(150,y+30,150,y+460,{ms:500});await w(600);ok(await on()===0,'długie pociągnięcie: zamyka');
  y=await otw();ok(Math.abs(await g()-y)<1&&!await js(()=>document.querySelector('#sheet').style.transform),'następny arkusz otwiera się na swoim miejscu');await ciag(150,y+30,150,y+200,{ms:70});await w(600);ok(await on()===0,'szybkie machnięcie: zamyka');
  await otw();await ciag(150,y+30,150,y+200,{ms:70});await p.waitForSelector('#shade:not(.on)',{state:'attached'});await tap('[data-a=add]',600);ok(await on()===1,'ten sam przycisk zaraz po ściągnięciu otwiera arkusz jeszcze raz');await tap('#sheet [data-a=close]',900);
  y=await otw();const r=await rog('#fl .row, #fl button');await ciag(r.x+60,r.y+20,r.x+60,r.y+380,{ms:500});await w(600);ok(await on()===0&&JSON.stringify((await dane()).days)===JSON.stringify(n0),'ściąganie od wiersza listy zamyka i niczego nie dodaje');
  y=await otw();await js(()=>{const d=document.createElement('div');d.style.height='1500px';const s=document.querySelector('#sheet');s.append(d);s.scrollTop=400});await ciag(150,500,150,560,{ms:300});await w(500);ok(await on()===1&&!await js(()=>document.querySelector('#sheet').style.transform),'przewinięty arkusz się nie ściąga');
  await js(()=>{document.querySelector('#sheet').scrollTop=0});await js(()=>document.querySelector('#sheet .top [data-a=close]').click());await w(400);ok(await on()===0,'krzyżyk działa')});
