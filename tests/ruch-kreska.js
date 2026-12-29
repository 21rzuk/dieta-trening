// Kreska pod zakładką przeciąga się na drugą stronę; po odświeżeniu tej samej zakładki stoi.
require('./ruch-pomoc')('ruch-kreska',async({ok,w,js,tap,cicho,p})=>{
  const an=()=>js(()=>document.querySelector('#nav').getAnimations({subtree:true}).length),zak=()=>js(()=>document.querySelector('#nav [aria-current=true]').dataset.t);
  await w(500);ok(await an()===0,'na starcie stoi');await p.locator('#nav [data-t=trening]').tap();await w(60);ok(await zak()==='trening'&&(cicho?await an()===0:await an()>0),cicho?'zakładka zmienia się bez ruchu':'kreska przeciąga się na Trening');
  await w(700);ok(await an()===0,'i staje');await p.locator('#nav [data-t=trening]').tap();await w(60);ok(await an()===0,'ta sama zakładka: bez ruchu');await w(400);await p.locator('#nav [data-t=dieta]').tap();await w(700);ok(await zak()==='dieta'&&await an()===0,'z powrotem na Dietę')});
