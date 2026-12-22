// Lista z paragonu i „Kupione ostatnio”: przewijanie palcem położonym na różnych elementach, przypadkowe wybory, stuknięcia.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot,dotyk}=P,{tap,gdzie,suw}=G;
await P.serwuj('main');await P.palec.jest(240000);await P.strona.jest(240000);await G.laduj();
await G.dane();await G.laduj();await sleep(600);
const PAR='SKLEP TESTOWY SP. Z O.O.\nPARAGON FISKALNY\nSerekWiejski200g C 1 x2,99 2,99C\n'+['Zorblax Kwiku','Mrugacz Polny','Wipster Duo','Kalafon Premium','Trzaskun Mix','Bobslej Retro','Dziwnik Gorny','Fafel Turbo'].map((n,i)=>`${n} ${90+i*10}g B 1 x4,00 4,00B`).join('\n')+'\nBanany luz C 0,850 x5,99 5,09C\nChleb żytni C 1 x4,99 4,99C\nMlekoUHT 2% C 1 x3,29 3,29C\nRyż biały 1kg B 1 x5,49 5,49B\nSUMA PLN 67,10\n'+G.D(-1)+' 12:00';
await G.zakupy(PAR);
const SL=()=>js(()=>{window.__ev=[];if(!window.__sl){window.__sl=1;for(const t of['touchstart','touchmove','touchend','touchcancel','click','pointercancel','change'])addEventListener(t,e=>{const q=e.changedTouches&&e.changedTouches[0];__ev.push([Math.round(e.timeStamp),t,e.target.tagName||'doc',e.cancelable?1:0,q?Math.round(q.clientY):'',document.querySelector('#sheet').scrollTop])},{capture:true,passive:true})}});
const stan=()=>js(()=>({sc:Math.round(document.querySelector('#sheet').scrollTop),z:[...document.querySelectorAll('#sheet [aria-pressed=true]')].map(b=>b.textContent.trim()).join(','),t:(document.querySelector('#sheet .top')||{}).innerText,ok:(document.querySelector('#parok')||{}).textContent,ev:__ev}));
const skroc=e=>{const o=[];for(const x of e){const l=o[o.length-1];if(l&&l[1]===x[1]&&x[1]==='touchmove'){l.n=(l.n||1)+1;l.kon=x}else o.push(x)}return o.map(x=>x.join(' ')+(x.n?' (×'+x.n+' do '+x.kon.join(' ')+')':'')).join(' | ')};
async function proba(nazwa,s,i,o={}){await js(t=>{document.querySelector('#sheet').scrollTop=t},o.od||0);await sleep(200);const g=await gdzie(s,i);if(!g){log(nazwa,'nie ma');return}await SL();const x=g.x+(o.dx||0),y=Math.min(g.y,780);await suw(x,y,x+(o.bok||0),y-(o.d||230),o.ms||300,o);await sleep(o.czekaj||1300);const w=await stan();log(`${nazwa} (${g.nad||'wprost'}, ${o.ms||300} ms): ${o.od||0} → ${w.sc}; zaznaczone: ${w.z||'nic'}; ${w.t.trim()} ${w.ok||''}`);if(o.ev)log('   '+skroc(w.ev));return w}
// rozpęd: system (palec na wierszu) obok naszego (palec na propozycji), ta sama prędkość
for(const[d,ms]of[[230,900],[230,300],[230,160],[120,100],[60,120],[300,120]]){const a=await proba('system '+d+' px','#sheet .row .tx, #sheet .row',2,{d,ms,czekaj:2600}),b=await proba('nasz '+d+' px','.prc button',9,{d,ms,czekaj:2600})}
await js(()=>{document.querySelector('#sheet').scrollTop=0});await sleep(200);
// stuknięcia: propozycja, druga propozycja, pomiń, ta sama jeszcze raz
const chip=async t=>js(t=>{const e=[...document.querySelectorAll('.prc button')].find(b=>b.textContent.trim().startsWith(t)&&b.getBoundingClientRect().bottom<760);if(!e)return null;const q=e.getBoundingClientRect();return{x:q.x+q.width/2,y:q.y+q.height/2,txt:e.textContent.trim()}},t);
log('wiersze',await js(()=>[...document.querySelectorAll('#sheet .row')].slice(0,5).map(r=>r.textContent.trim().replace(/\s+/g,' ').slice(0,90))));
for(const t of['Duo Mus','Duo Fruit','Pomiń','Duo Mus']){const g=await chip(t);if(!g){log('nie ma '+t);continue}await SL();await G.xy(g.x,g.y,60);await sleep(450);const w=await stan();log('stuknięcie „'+g.txt+'”: '+(w.z||'nic')+' '+(w.ok||'')+' '+skroc(w.ev))}
await shot('po-stuknieciach');
// zatrzymanie rozpędu stuknięciem nie może niczego wybrać
for(const[n,x]of[['na propozycjach',90],['na środku',201]]){await js(()=>{document.querySelector('#sheet').scrollTop=0});await suw(x,700,x,330,150);await sleep(150);const p1=await stan();await SL();await G.xy(x,600,50);await sleep(700);const p2=await stan();log('zatrzymanie palcem w trakcie rozpędu '+n+': '+p1.sc+' → '+p2.sc+', zaznaczone '+p1.z+' → '+p2.z+'; '+p2.t.trim()+' '+skroc(p2.ev))}
await shot('po-zatrzymaniu');
await G.bledy()};
