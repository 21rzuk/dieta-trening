// Strzałki nad klawiaturą, a potem zapis przy otwartej klawiaturze: strona ma wrócić na miejsce.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot,dotyk}=P,{tap,gdzie,suw,klik}=G;
await P.palec.jest(240000);await P.strona.jest(240000);await G.pytanie();await P.serwuj('claude/wersja-1254');await G.laduj();await G.dane();await G.laduj();await G.bezAparatu();await sleep(300);
const mam=()=>js(()=>{const s=document.querySelector('#sheet').getBoundingClientRect();return{sy:Math.round(scrollY),off:Math.round(visualViewport.offsetTop),vh:Math.round(visualViewport.height),ark:[Math.round(s.top),Math.round(s.bottom)],kl:document.body.className,akt:document.activeElement.id||document.activeElement.tagName}}),
  strz=async n=>{for(let i=0;i<n;i++){const vh=await js(()=>Math.round(visualViewport.height));await G.xy(95,vh+34,60);await sleep(900)}};
await js(()=>scrollTo(0,200));await sleep(300);await klik('[data-a=add][data-m="2"]');await klik('[data-a=newFood]',600);log('przed',await mam());await tap('#fn',0,{po:1000,wid:false});await pilot('pisz',{t:'Budyn'});
for(const v of ['100','5','2','12']){await strz(1);await pilot('pisz',{t:v});await sleep(200)}log('wpisane',await js(()=>['fn','fk','fp','ff','fc','fg'].map(i=>document.querySelector('#'+i).value)),await mam());await shot('formularz');
await tap('[data-a=saveFood]',0,{po:1400,wid:false});log('po zapisie z otwartą klawiaturą',await mam(),await js(()=>({toast:document.querySelector('#toast').innerText,dzis:document.querySelector('#v').innerText.includes('Budyn')})));await shot('po-zapisie');
await sleep(1500);log('po chwili',await mam());await G.bledy()};
