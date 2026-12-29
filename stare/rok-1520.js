// Rok zmyślonych wpisów w Safari na iPhonie: ile naprawdę mieści localStorage (znaki po bajcie i po dwa), ile zajmuje dziennik, ile trwa otwarcie i zapis.
module.exports=async P=>{const G=require('./pomoc')(P),{js,shot,log,sleep}=P,fs=require('fs');
await P.palec.jest(600000);await P.strona.jest(240000);await P.serwuj('claude/nastepna');await G.laduj();
const K=fs.readdirSync('/tmp').filter(x=>/^app-[0-9a-f]{40}$/.test(x)).map(x=>'/tmp/'+x).sort((a,b)=>fs.statSync(b).mtimeMs-fs.statSync(a).mtimeMs)[0]||'/home/user/dt-scal',rok=require(K+'/tests/rok-dane');
const wolne=()=>js(()=>{const k='a'.repeat(50000);let n=0;try{for(;n<400;n++)localStorage.setItem('~'+n,k+n)}catch(e){}for(let i=0;i<n;i++)localStorage.removeItem('~'+i);return n*5e4});
log('# limit',JSON.stringify(await js(()=>{const proba=zn=>{localStorage.clear();const k=zn.repeat(100000);let n=0;try{for(;n<200;n++)localStorage.setItem('x'+n,k+n)}catch(e){}localStorage.clear();return n*1e5};return{a:proba('a'),é:proba('é'),ż:proba('ż')}})));
const S=JSON.stringify(rok(Date.now()));
const wczytaj=async()=>{await js(()=>{localStorage.clear();localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999')});for(let i=0;i<S.length;i+=200000)await js((t,i)=>{window.__s=(i?window.__s:'')+t},S.slice(i,i+200000),i);log('# wpisane: '+await js(()=>{localStorage.setItem('fit.v1',window.__s);return localStorage['fit.v1'].length}))};
await wczytaj();log('# wolne przy dawnym zapisie (tekst jak z JSON.stringify): '+await wolne());
const fcp=[];for(let i=0;i<4;i++){await G.laduj();await sleep(1500);fcp.push(await js(()=>Math.round((performance.getEntriesByName('first-contentful-paint')[0]||{}).startTime||0)))}log('# pierwszy obraz po otwarciu, ms: '+fcp.join(', '));await shot('rok-dieta');
const tab=async k=>{if(!await js(k=>!!document.querySelector('.plb [data-k='+k+'][aria-pressed=true]'),k))await G.klik('.plb [data-k='+k+']',700)};
const mierz=(s,n)=>js(async(s,n)=>{const L=[];for(let i=0;i<n;i++){const e=[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length)[0];if(!e){L.push('brak');break}const a=performance.now();e.click();await null;L.push(Math.round(performance.now()-a));await new Promise(k=>setTimeout(k,900))}return L.join(', ')},s,n);
await tab('waga');log('# zapis wagi, ms: '+await mierz('[data-a=wSame]',1));await sleep(600);
log('# po zapisie znaków: '+await js(()=>localStorage['fit.v1'].length)+', wolne: '+await wolne());
await tab('m1');await G.klik('.pls [data-a=add], [data-a=add][data-m="1"]',900);log('# produkt jednym stuknięciem, ms: '+await mierz('#sheet [data-a=quick]',4));await G.klik('#sheet [data-a=close]',600);
await tab('m2');await G.klik('.pls [data-a=add], [data-a=add][data-m="2"]',900);log('# lista otwarta, posiłek jak wczoraj, ms: '+await mierz('#sheet [data-a=prop]',1));await sleep(700);await js(()=>{const b=document.querySelector('#shade.on #sheet [data-a=close]');if(b)b.click()});await sleep(500);
log('# Trening, ms: '+await mierz('#nav [data-t=trening]',1));await sleep(600);await G.klik('.dk [data-a=start]',1200);log('# ptaszek, ms: '+await mierz('[data-a=tick]:not([aria-pressed=true])',5));await shot('rok-trening');
log('# na koniec znaków: '+await js(()=>localStorage['fit.v1'].length)+', wolne: '+await wolne());await G.bledy()};
