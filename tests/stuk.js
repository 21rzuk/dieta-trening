// Klik w tempie człowieka. Aplikacja pomija drugie stuknięcie w to samo miejsce ekranu w ciągu 0,3 s, gdy pod palcem jest już inny przycisk,
// a test potrafi kliknąć dwa różne przyciski w jednym miejscu szybciej, niż ktokolwiek zdąży zobaczyć ten drugi. Czeka tylko wtedy.
// const tap=require('./stuk')(page); await tap('[data-a=add]')
module.exports=p=>{let x=0,y=0,t=0;return async s=>{await module.exports.posilek(p,s);const l=p.locator(s).first();await l.click({trial:true});const r=await l.boundingBox().catch(()=>0)||{x:-1e4,y:-1e4,width:0,height:0},a=r.x+r.width/2,b=r.y+r.height/2,d=t+350-Date.now(); // trial: przewija do przycisku i czeka na niego, ale nie klika
  if(d>0&&Math.hypot(a-x,b-y)<20)await p.waitForTimeout(d);await l.click();[x,y,t]=[a,b,Date.now()]}};
// Posiłek na pulpicie Diety: „+” i propozycje stoją tylko przy wybranym posiłku, więc najpierw jego zakładka. await posilek(page,0); await tap('[data-a=add][data-m="0"]')
// Gdy przycisk już widać (posiłek wybrany albo wpisany, wtedy „+” jest w nagłówku), nic nie robi. s: selektor, z którego bierze numer posiłku.
module.exports.posilek=async(p,s)=>{if(/data-a=kal/.test(s)){if(!await p.locator('[data-a=kal]').count())await p.locator('#nav [data-t=dieta]').click();return} // Kalendarz jest pod datą, a data na Diecie
  const m=typeof s==='number'?s:(/data-a=(?:add|prop)\][^,]*data-m="?(\d)/.exec(s)||[])[1];if(m==null||await p.locator(`[data-a=add][data-m="${m}"]`).count()&&!/prop/.test(s))return;const z=p.locator(`.dk [data-k=m${m}][aria-pressed=false]`);if(!await z.count())return;await z.click();
  if(/\/en\//.test(p.url())&&await p.locator('#shade.on').count())await p.locator('#sheet .top [data-a=close]').first().click()}; // angielska stoi na 1.48.0, w której zakładka pustego posiłku sama otwierała listę
