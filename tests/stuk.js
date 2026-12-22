// Klik w tempie człowieka. Aplikacja pomija drugie stuknięcie w to samo miejsce ekranu w ciągu 0,3 s, gdy pod palcem jest już inny przycisk,
// a test potrafi kliknąć dwa różne przyciski w jednym miejscu szybciej, niż ktokolwiek zdąży zobaczyć ten drugi. Czeka tylko wtedy.
// const tap=require('./stuk')(page); await tap('[data-a=add]')
module.exports=p=>{let x=0,y=0,t=0;return async s=>{const l=p.locator(s).first();await l.click({trial:true});const r=await l.boundingBox().catch(()=>0)||{x:-1e4,y:-1e4,width:0,height:0},a=r.x+r.width/2,b=r.y+r.height/2,d=t+350-Date.now(); // trial: przewija do przycisku i czeka na niego, ale nie klika
  if(d>0&&Math.hypot(a-x,b-y)<20)await p.waitForTimeout(d);await l.click();[x,y,t]=[a,b,Date.now()]}};
