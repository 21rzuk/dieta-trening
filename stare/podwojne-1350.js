// Dwa szybkie stuknięcia w ptaszek na pasku „dziś”, ze śladem zdarzeń: czy pierwsze zapisuje, a drugie niczego nie zaczyna. Dane zmyślone.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,dotyk}=P,{gdzie,D}=G;
await P.palec.jest(240000);await P.strona.jest(240000);await G.pytanie();await P.serwuj('claude/wersja-1350');
const dane=async()=>{await G.laduj();await G.dane();await js((w,a,b)=>{const s=JSON.parse(localStorage['fit.v1']);s.days[w].weight=82.3;s.routines.r1.d=new Date().getDay();for(const[i,d]of[['7',a],['14',b]]){const[Y,M,Q]=d.split('-').map(Number),m=+new Date(Y,M-1,Q,18,0);s.workouts['b'+i]={id:'b'+i,u:1,kind:'cardio',name:'Basen',date:d,start:m,end:m+27e5,min:45,ex:[]}}localStorage['fit.v1']=JSON.stringify(s)},D(-1),D(-7),D(-14));await G.laduj();await sleep(900);
  await js(()=>{window.__ev=[];const naz=t=>!t||!t.tagName?'?':t.tagName.toLowerCase()+(t.dataset&&t.dataset.a?'.'+t.dataset.a:'')+(t.isConnected?'':' (wyjęty)');for(const n of['touchstart','touchmove','touchend','touchcancel','click','dblclick','scroll'])addEventListener(n,e=>{const c=e.changedTouches?e.changedTouches[0]:e;__ev.push(n+' '+Math.round(e.timeStamp)%100000+' '+naz(e.target)+(c.clientX!=null?' '+Math.round(c.clientX)+','+Math.round(c.clientY):'')+(e.defaultPrevented?' wstrzymane':''))},{capture:true,passive:true})})},
  st=()=>js(t=>{const s=JSON.parse(localStorage['fit.v1']),d=s.days[t]||{},W=Object.values(s.workouts).filter(w=>w.date===t),o=document.querySelector('#toast'),e=window.__ev;window.__ev=[];return'pasek ['+[...document.querySelectorAll('.dzk')].map(e=>e.innerText.replace(/\s+/g,' ')).join(' ; ')+'] | waga dziś '+(d.weight||'-')+' | treningi dziś '+(W.map(w=>w.name+' '+(w.min||'')+(w.end?'':' TRWA')).join(', ')||'-')+' | strona '+Math.round(scrollY)+' | '+(o&&o.classList.contains('on')?o.innerText.replace(/\s+/g,' '):'')+' || '+e.join(' > ')},D(0));
const p=(r,a,b)=>[{x:r.x,y:r.y,t:a},{x:r.x,y:r.y,t:b}],W='.dzk [data-a=wSame]',B='.dzk [data-a=cQuick]';
const krok=async(n,s,f)=>{try{await dane();const r=await gdzie(s);await f(r);await sleep(1200);log(n+': '+await st())}catch(e){log(n+' PRZERWANE '+e.message)}};
await krok('jedno stuknięcie, jedna droga',W,r=>dotyk(p(r,0,.06)));
await krok('dwie drogi, przerwa 0,12',W,r=>dotyk(p(r,0,.06),p(r,.18,.24)));
await krok('dwie drogi, przerwa 0,3',W,r=>dotyk(p(r,0,.06),p(r,.36,.42)));
await krok('dwie drogi, przerwa 0,8',W,r=>dotyk(p(r,0,.06),p(r,.86,.92)));
await krok('dwa polecenia jedno po drugim',W,async r=>{await dotyk(p(r,0,.06));await dotyk(p(r,0,.06))});
await krok('basen, dwa polecenia jedno po drugim',B,async r=>{await dotyk(p(r,0,.06));await dotyk(p(r,0,.06))});
await krok('basen, dwie drogi, przerwa 0,3',B,r=>dotyk(p(r,0,.06),p(r,.36,.42)));
await shot('koniec');await G.bledy()};
