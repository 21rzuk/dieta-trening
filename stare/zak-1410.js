// 1.41.0, końcowy commit: lista zakupów spod daty (pusta i z wpisami, dopisywanie z klawiatury), basen z „×”, „pizza 700 kcal” wpisana w szukanie, kreski pod celem. Prawdziwy palec i klawiatura, dane zmyślone.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot}=P,{tap}=G,SYM=P.UDID!=='x';
await P.palec.jest(600000);await P.strona.jest(240000);await P.serwuj();await G.laduj();
const wolno=()=>js(()=>{if(window.__wolno)return;window.__wolno=1;const s=window.setTimeout.bind(window);window.setTimeout=(f,t,...a)=>s(f,t===6000||t===9000||t===2600?120000:t,...a)}),
  toast=()=>js(()=>{const t=document.querySelector('#toast');return t.classList.contains('on')?t.innerText.replace(/\s+/g,' '):''}),
  zamknij=()=>js(()=>{document.activeElement.blur();const c=document.querySelector('#sheet .top [data-a=close]');if(document.querySelector('#shade.on')&&c)c.click()}),
  krok=async(n,f)=>{try{await f()}catch(e){log(n+' PRZERWANE '+String(e&&e.message||e).slice(0,300));await shot('blad-'+n.replace(/ /g,'-'));await zamknij();await sleep(700)}},
  kb=()=>js(()=>Math.round(innerHeight-visualViewport.height)),
  ark=(n=200)=>js(n=>(document.querySelector('#shade.on #sheet')?.innerText||'nic').replace(/\s+/g,' ').slice(0,n),n),
  dk=()=>js(()=>document.querySelector('.dk')?.innerText.replace(/\s+/g,' ')),
  swiezo=async z=>{await G.dane();await js(z=>{localStorage.setItem('fit.pas','9');const s=JSON.parse(localStorage['fit.v1']);if(z==='pusto'){s.days={};s.workouts={}}
    if(z==='basen'){const d=k=>{const x=new Date();x.setDate(x.getDate()-k);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')},t=d(0),x=(m,n,g,k,p,f,c)=>({id:'x'+m+n,meal:m,name:n,g,kcal:k*g/100,p:p*g/100,f:f*g/100,c:c*g/100}),w=[x(0,'Skyr naturalny',150,64,12,0,4),x(1,'Pierś z kurczaka surowa',200,120,23,2,0),x(2,'Jajko',168,140,12,10,1)];for(const k in s.days)s.days[k].items=[...w,x(1,'Ryż biały suchy',100,350,7,1,78)].map((i,n)=>({...i,id:k+n}));s.days[t]={id:t,weight:79.5,items:[0,1,2,3].map(m=>({...w[Math.min(m,2)],id:'t'+m,meal:m}))};
      for(const k of[7,14]){const q=Date.now()-k*864e5;s.workouts['b'+k]={id:'b'+k,kind:'cardio',name:'Basen',date:d(k),start:q-27e5,end:q,min:45,ex:[]}}}
    localStorage.setItem('fit.v1',JSON.stringify(s))},z||'');await G.laduj();await wolno()};
await krok('pusta lista',async()=>{await swiezo('pusto');await tap('.di h1 button',0,{po:1100,wid:false});await shot('kalendarz-pusty');await tap('#sheet [data-a=zak]',0,{po:1000,wid:false});log('lista bez wpisów',await ark());await shot('lista-pusta');
  await tap('#zkq',0,{po:1700,wid:false});log('pole',await G.pole(),'klawiatura',await kb());await shot('lista-klawiatura');
  if(!SYM||await kb()>100){await pilot('pisz',{t:'mleko'});await sleep(900);await tap('#sheet [data-a=zkDop]',0,{po:1300,wid:false});log('po „Dodaj”',await ark(),await toast());await shot('lista-dopisane')}await zamknij();await sleep(900)});
await krok('basen',async()=>{await swiezo('basen');log('dół Diety',await dk());await shot('basen');await tap('.dk [data-a=basX]',0,{po:1200,wid:false});log('po „×”',await dk(),await toast());await shot('basen-pominiety');
  await tap('.dk [data-k=zak]',0,{po:1300,wid:false});log('zakładka „Zakupy”',await ark());await shot('lista-z-wpisow');await zamknij();await sleep(900)});
await krok('pizza 700 kcal',async()=>{await swiezo();await tap('.dk [data-k=m3]',0,{po:1700});if(await js(()=>document.activeElement.id)!=='q')await tap('#q',0,{po:1300,wid:false});
  if(!SYM||await kb()>100){await pilot('pisz',{t:'pizza 700 kcal'});await sleep(1300);log('podpowiedź',await js(()=>document.querySelector('#fl')?.innerText.replace(/\s+/g,' ').slice(0,160)));await shot('pizza-700');await tap('#fl [data-a=quick]',0,{po:1300,wid:false});log('zapisane',await js(()=>{const S=JSON.parse(localStorage['fit.v1']),d=Object.values(S.days).sort((a,b)=>a.id<b.id?1:-1)[0];return d.items.slice(-1).map(i=>[i.name,i.kcal,i.p,i.f,i.c,i.meal])}),await toast());await shot('pizza-dodana')}await zamknij();await sleep(900)});
await krok('cel',async()=>{await swiezo();await tap('.sum .ring',0,{po:1200});await shot('cel-kreski');await zamknij();await sleep(700)});
await shot('koniec');await G.bledy()};
