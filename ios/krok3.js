// Krok 3: iOS zabija Szlif (SIGKILL wszystkich jego procesów) tuż po wpisie i w trakcie wczytywania kopii; na końcu zwykłe zamknięcie i wyjście w tło
const rok=require('../tests/rok-dane'),{isDeepStrictEqual:rowne}=require('util');
module.exports=async(P,G)=>{const{pilot,shot,log,sleep,strona,sh,CZEK}=P,port=8124,n='Czysty';
  const PR='CoreSimulator.*(Web\\.app/|WebKit\\.(WebContent|Networking|GPU))|com\\.apple\\.WebKit\\.(WebContent|Networking)';
  const zabij=()=>{const t=Date.now();try{sh(`ps -axo pid,command | grep -E '${PR}' | grep -v grep | awk '{print $1}' | xargs kill -9`)}catch(e){}return Date.now()-t};
  const wstan=async()=>{for(let i=0;i<30&&CZEK[port].length;i++)await sleep(100);await G.ikona(n);await strona(port,()=>1);await sleep(600)};
  log('procesy przed',G.procesy().map(x=>x.slice(0,70)));
  const maly=()=>({settings:{setup:1,kcal:2300,p:150,f:70,c:260,awake:1},days:{},foods:{},routines:{r:{id:'r',u:1,o:0,name:'Góra',d:null,ex:[{name:'Wyciskanie sztangi na ławce',sets:4,reps:'6-8'}]}},workouts:{},favs:{},bought:{},par:{},lista:{},savedAt:Date.now()+500,backupAt:9e12});
  for(const[jak,S]of[['pusty dziennik',maly()],['rok wpisów',rok(Date.now(),{dni:365,treningi:150})]]){S.savedAt=Date.now()+500;await G.ikona(n);await G.wklej(port,S);const w=[];
    for(const ms of[0,0,0,50,200,500,1500]){const id='wpis'+ms+'_'+Date.now(); // wpis tak, jak robi to aplikacja: przez jej własne moduły
      await strona(port,async id=>{const v=document.documentElement.innerHTML.match(/ui\/app\.js\?v=([\d.]+)/)[1],{S,day}=await import('/core/state.js?v='+v),{put}=await import('/platform/store.js?v='+v);const D=Object.keys(S.days).sort().pop()||'2026-12-28';S.days[D]=S.days[D]||{id:D,items:[]};S.days[D].items.push({id,meal:1,name:'Próba',g:100,kcal:100,p:1,f:1,c:1});put('days',D)},id);
      await sleep(ms);const ile=zabij();await sleep(1500);await wstan();const o=await strona(port,id=>{const s=JSON.parse(localStorage['fit.v1']);return[Object.values(s.days).some(d=>d.items.some(i=>i.id===id)),Object.keys(s.days).length]},id);w.push([ms,ile,o[0]?'jest':'NIE MA',o[1]])}
    log('# po wpisie, '+jak+' [czekanie ms, zabijanie ms, wynik, dni]',w)}
  // wczytywanie: dziennik z 60 dniami, kopia z rokiem; po zabiciu ma być całość albo stan sprzed
  const B=rok(Date.now(),{dni:365,treningi:150}),w=[];for(const ms of[0,20,60,120,250,500,1000]){const A=rok(Date.now(),{dni:60,treningi:20,ziarno:9});A.savedAt=Date.now()+500;await G.ikona(n);await G.wklej(port,A);const s0=await G.stan(port),d0=Object.keys(s0.days).length;
    await G.dane(port);await G.klik(port,'#sheet [data-a=imp]');await sleep(300);await strona(port,t=>{document.querySelector('#imt').value=t;setTimeout(()=>document.querySelector('[data-a=impGo]').click(),30)},JSON.stringify(B));
    await sleep(ms);zabij();await sleep(1500);await wstan();const s=await G.stan(port),d=Object.keys(s.days).length,t=Object.keys(s.workouts).length;w.push([ms,d===d0&&rowne(s.days,s0.days)?'sprzed':d>=365?'całość':'POŁOWA '+d0+'→'+d,t])}
  log('# w trakcie wczytywania',w);
  // zwykłe zamknięcie przez system i wyjście do ekranu początkowego
  for(const jak of['terminate','dom+kill']){const id='kon'+Date.now();await G.dotknij(port,'body',1).catch(()=>{});await strona(port,async id=>{const v=document.documentElement.innerHTML.match(/ui\/app\.js\?v=([\d.]+)/)[1],{S}=await import('/core/state.js?v='+v),{put}=await import('/platform/store.js?v='+v);const D=Object.keys(S.days).sort().pop();S.days[D].items.push({id,meal:1,name:'Próba',g:100,kcal:100,p:1,f:1,c:1});put('days',D)},id);
    if(jak==='terminate')await pilot('zamknij',{app:G.WEB});else{await pilot('dom');zabij()}await sleep(1500);await wstan();log('# '+jak,await strona(port,id=>localStorage['fit.v1'].includes(id),id))}
  log('błędy strony',await strona(port,()=>window.__log));await shot('po-wszystkim')};
