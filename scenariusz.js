// Kiedy strzałka nad klawiaturą pomija następne pole? Małe strony z jedną zmienną naraz.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot,dotyk}=P,{tap,gdzie,suw,klik}=G;
await P.palec.jest(240000);await P.strona.jest(240000);await G.pytanie();await P.serwuj('claude/wersja-1257');await G.laduj();await sleep(300);log('system',await js(()=>navigator.userAgent.replace(/.*OS ([\d_]+).*/,'$1')));
const krok=async(n,f)=>{try{await f()}catch(e){log(n+' PRZERWANE '+e.message)}},
  akt=()=>js(()=>{const a=document.activeElement;return a.id||a.tagName}),str=async x=>{const vh=await js(()=>Math.round(visualViewport.height));await G.xy(x,vh+34,60);await sleep(700);return akt()};
const strona=async(n,body,skrypt)=>krok(n,async()=>{await js((b,s)=>{for(let i=setTimeout(()=>{},0);i>0;i--){clearTimeout(i);clearInterval(i)}const d=document;if(d.activeElement)d.activeElement.blur();d.body.className='';d.body.innerHTML='<style>.p,.t{display:block;font-size:20px;width:200px;height:50px;margin:0 0 14px}.o{position:relative;width:200px}.u{position:absolute;inset:0;background:#f003}</style><div style="padding:90px 20px 0">'+b+'</div>';(0,eval)(s)},body,skrypt||'0');await sleep(700);
  const q=await gdzie('#b');await G.xy(q.x,q.y,70);await sleep(1000);const a=await akt(),w=await str(80);let z='';if(w!=='b'){z=', z powrotem '+await str(36);if(await akt()!=='b')z+=' !'}const p=await str(36);log(n+': jest '+a+', ∨ '+w+z+', ∧ '+p)});
const I=(i,x='')=>`<input id="${i}" class="p" inputmode="numeric" value="1" ${x}>`,O=(i,u=1,st='')=>`<div class="o">${I(i)}${u?`<u class="u" data-t="${i}" style="${st}"></u>`:''}</div>`,abc=f=>['a','b','c'].map(f).join('');
const FO=(p='')=>`document.querySelectorAll('.u').forEach(u=>u.addEventListener('touchend',e=>{e.preventDefault();${p}const i=document.getElementById(u.dataset.t);i.focus({preventScroll:true});i.select()},{passive:false}))`;
await strona('H osobne pudełka, nic na wierzchu',abc(i=>O(i,0)));
await strona('I na wierzchu tylko b',abc(i=>O(i,i==='b')),FO());
await strona('J na wierzchu tylko c',abc(i=>O(i,i==='c')),FO());
await strona('K na wierzchu wszystkie, bez dotyku (pointer-events none)',abc(i=>O(i,1,'pointer-events:none')));
await strona('L wszystkie, znikają przed kursorem (pointer-events)',abc(i=>O(i)),FO("document.querySelectorAll('.u').forEach(x=>x.style.pointerEvents='none');"));
await strona('M wszystkie, znikają przed kursorem (display)',abc(i=>O(i)),FO("document.querySelectorAll('.u').forEach(x=>x.style.display='none');"));
await strona('N wszystkie, znikają zaraz po kursorze',abc(i=>O(i)),FO().replace('i.select()',"i.select();document.querySelectorAll('.u').forEach(x=>x.style.pointerEvents='none')"));
await strona('O c daleko pod ekranem',I('a')+I('b')+'<div style="height:1500px"></div>'+I('c'));
await strona('P c poza widoczną częścią przewijanego pudełka','<div style="height:150px;overflow:auto">'+I('a')+I('b')+'<div style="height:300px"></div>'+I('c')+'</div>');
await strona('R c pod przyklejonym paskiem',I('a')+I('b')+I('c')+'<div class="u" style="position:fixed;inset:auto 0 0 0;top:240px;height:60px;background:#000"></div>');
await strona('S a i c przezroczyste (opacity 0)',I('a','style="opacity:0"')+I('b')+I('c','style="opacity:0"'));
await G.bledy()};
