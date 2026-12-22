// Diagnoza: dlaczego lista nie przewija się palcem położonym na propozycji. Zapisuje zdarzenia dotyku i miejsce przewinięcia.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot,dotyk}=P,{tap,gdzie,suw}=G;
await P.serwuj('main');await P.palec.jest(240000);await P.strona.jest(240000);await G.laduj();
await G.dane();await G.laduj();await sleep(600);
const PAR='SKLEP TESTOWY SP. Z O.O.\nPARAGON FISKALNY\nSerekWiejski200g C 1 x2,99 2,99C\n'+['Zorblax Kwiku','Mrugacz Polny','Wipster Duo','Kalafon Premium','Trzaskun Mix','Bobslej Retro','Dziwnik Gorny','Fafel Turbo'].map((n,i)=>`${n} ${90+i*10}g B 1 x4,00 4,00B`).join('\n')+'\nBanany luz C 0,850 x5,99 5,09C\nChleb żytni C 1 x4,99 4,99C\nMlekoUHT 2% C 1 x3,29 3,29C\nRyż biały 1kg B 1 x5,49 5,49B\nSUMA PLN 67,10\n'+G.D(-1)+' 12:00';
await G.zakupy(PAR);await shot('zakupy');
const SL=()=>js(()=>{window.__ev=[];if(!window.__sl){window.__sl=1;for(const t of['touchstart','touchmove','touchend','touchcancel','click','pointerdown','pointercancel','scroll'])addEventListener(t,e=>{const q=e.changedTouches&&e.changedTouches[0];__ev.push([Math.round(performance.now()),t,e.target.tagName||'doc',e.cancelable?1:0,e.defaultPrevented?1:0,q?Math.round(q.clientY):'',document.querySelector('#sheet').scrollTop])},{capture:true,passive:true})}});
const wyn=()=>js(()=>({sc:document.querySelector('#sheet').scrollTop,max:document.querySelector('#sheet').scrollHeight-document.querySelector('#sheet').clientHeight,ev:__ev}));
const skroc=e=>{const o=[];for(const x of e){const l=o[o.length-1];if(l&&l[1]===x[1]&&l[2]===x[2]&&x[1]==='touchmove'){l.n=(l.n||1)+1;l.kon=x}else o.push(x)}return o.map(x=>x.join(' ')+(x.n?' (×'+x.n+' do '+x.kon.join(' ')+')':'')).join(' | ')};
async function proba(nazwa,s,i,o={}){await js(()=>{document.querySelector('#sheet').scrollTop=0});await sleep(250);const g=await gdzie(s,i);if(!g){log(nazwa,'nie ma');return}await SL();const x=g.x+(o.dx||0),y=Math.min(g.y,780);await suw(x,y,x,y-(o.d||230),o.ms||260,o);await sleep(1100);const w=await wyn();log(nazwa+' start '+Math.round(x)+','+Math.round(y)+' nad '+g.nad+' '+g.txt+': przewinięte '+w.sc+' z '+w.max);log('   '+skroc(w.ev));return w}
await proba('nazwa produktu','.prc .it b, .prc b',2);
await proba('propozycja','.prc button',9);
await shot('po-propozycji');
await proba('propozycja wolno','.prc button',9,{ms:900});
await proba('propozycja po przytrzymaniu','.prc button',9,{przed:350,ms:400});
await proba('przycisk dodaj do kupionych','#parok',0);
await proba('zmien','.prc [data-a=parAlt], .it [data-a=parAlt]',0);
await proba('tekst nad lista','#sheet .fh',0);
await G.bledy()};
