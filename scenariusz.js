// Dlaczego strzałki nad klawiaturą są szare po stuknięciu w liczbę z chwytem (1.26.0)? Porównanie z 1.25.7 i małe strony z jedną zmienną naraz.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot,dotyk}=P,{tap,gdzie,suw,klik}=G;
await P.palec.jest(240000);await P.strona.jest(240000);await G.pytanie();
const krok=async(n,f)=>{try{await f()}catch(e){log(n+' PRZERWANE '+e.message);await shot('blad-'+n.replace(/ /g,'-'))}},
  akt=()=>js(()=>{const a=document.activeElement;return a.id||a.getAttribute('aria-label')||a.tagName}),
  str=async x=>{const vh=await js(()=>Math.round(visualViewport.height));await G.xy(x,vh+34,60);await sleep(800);return akt()};
// małe strony: pola a b c, stuknięcie w środkowe
const strona=async(n,body,skrypt)=>krok(n,async()=>{await js((b,s)=>{for(let i=setTimeout(()=>{},0);i>0;i--){clearTimeout(i);clearInterval(i)}const d=document;d.body.className='';d.body.innerHTML='<div style="padding:90px 20px 0">'+b+'</div>';for(const e of d.querySelectorAll('input:not([type=checkbox])'))e.style.cssText='display:block;font-size:20px;width:200px;height:50px;margin:0 0 14px';(0,eval)(s)},body,skrypt||'0');await sleep(300);
  await js(()=>document.activeElement&&document.activeElement.blur());await sleep(500);const q=await gdzie('#b');await G.xy(q.x,q.y,70);await sleep(1100);const a=await akt(),kl=await js(()=>Math.round(innerHeight-visualViewport.height));await shot(n.replace(/ /g,'-'));const w=await str(80);const t=await str(80);const p=await str(36);log(n+': po stuknięciu '+a+' (klawiatura '+kl+'), ∨ '+w+', ∨ '+t+', ∧ '+p)});
await P.serwuj('claude/wersja-1257');await G.laduj();await G.dane();await G.laduj();await G.bezAparatu();await sleep(300);
const popraw=async(n,s,i)=>krok(n,async()=>{await klik('#nav [data-t=trening]',500);await klik('[data-a=showW][data-id=w1]',700);await klik('#sheet [data-a=editW]',700);await tap(s,i,{po:1200,wid:false});const a=await akt();await shot(n.replace(/ /g,'-'));log(n+': '+a+', ∨ '+await str(80)+', ∨ '+await str(80)+', ∧ '+await str(36))});
await popraw('popraw 1257','.ewx input[data-ew]',7);
const P3='<input id="a" value="1"><input id="b" value="2"><input id="c" value="3">',N3=P3.replace(/<input /g,'<input inputmode="numeric" ');
const uch=(sw,x='')=>['a','b','c'].map((i,k)=>`<div style="position:relative;width:200px"><input id="${i}" inputmode="numeric" value="${k+1}"><u class="u" ${x} data-t="${i}" style="position:absolute;inset:0;overflow:hidden">${sw?'<input type="checkbox" switch tabindex="-1" aria-hidden="true" style="position:absolute;left:0;top:0;width:100%;height:100%;margin:0;opacity:0">':''}</u></div>`).join('');
const FO=(poz='')=>`document.querySelectorAll('.u').forEach(u=>u.addEventListener('touchend',e=>{e.preventDefault();const i=document.getElementById(u.dataset.t);i.focus(${poz});i.select()},{passive:false}))`;
await strona('A zwykłe pola',P3);await strona('B pola z liczbami',N3);await strona('C uchwyt bez przełącznika',uch(0),FO());await strona('D uchwyt z przełącznikiem',uch(1),FO());await strona('E uchwyt z przełącznikiem i preventScroll',uch(1),FO('{preventScroll:true}'));await strona('F uchwyt aria-hidden',uch(1,'aria-hidden="true"'),FO());
await strona('G zwykłe pola, focus ze skryptu',N3,`document.querySelectorAll('#a,#b,#c').forEach(i=>i.addEventListener('touchend',e=>{e.preventDefault();i.focus({preventScroll:true});i.select()},{passive:false}))`);
await P.serwuj('claude/wersja-1260');await G.laduj();await G.dane();await G.laduj();await G.bezAparatu();await sleep(300);await popraw('popraw 1260','.ewx pas-n',7);
await G.bledy()};
