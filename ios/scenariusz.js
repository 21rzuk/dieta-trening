// NIE SCALAĆ. Co widzi czytnik ekranu w prawdziwym silniku iOS: drzewo dostępności i własny przegląd Apple, wersja przed poprawką i po niej.
const fs=require('fs'),path=require('path');
module.exports=async P=>{const{js,dotyk,pilot,shot,serwuj,laduj,log,sleep,OUT}=P;
  await P.palec.jest(300000);await P.strona.jest(120000);const LUDZIE=require('../tests/tester/osoby.js')(Date.now());
  const drzewo=async n=>{const t=await pilot('drzewo',{},120000);fs.writeFileSync(path.join(OUT,n+'.txt'),t);return t};
  const audyt=async n=>{try{const l=await pilot('audyt',{},180000);fs.writeFileSync(path.join(OUT,n+'-audyt.json'),JSON.stringify(l,null,1));log(n+': przegląd Apple, uwag '+l.length)}catch(e){log(n+' audyt: '+e.message)}};
  const gdzie=s=>js(s=>{const e=[...document.querySelectorAll(s)].find(e=>e.getClientRects().length);if(!e)return null;const q=e.getBoundingClientRect();if(q.top<70||q.bottom>innerHeight-20)e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}},s);
  const tap=async(s,po=1400)=>{let r=null;for(let i=0;i<20&&!r;i++){r=await gdzie(s);if(!r)await sleep(300)}if(!r)throw Error('nie ma '+s);await sleep(250);r=await gdzie(s);await dotyk([{x:r.x,y:r.y,t:0},{x:r.x,y:r.y,t:.07}]);await sleep(po)};
  for(const[ref,w]of[['claude/wersja-1640','stara'],[process.env.GITHUB_REF_NAME,'nowa']]){await serwuj(ref);
    for(const[kto,kroki]of[['dieta',[['dieta'],['dodaj','.dz [data-a=add]']]],['trening',[['trening','#nav [data-t=trening]'],['przerwa','.dk [data-a=start]','.set.nx [data-a=tick]'],['opcje','#v [data-a=exMenu]'],['zegar','#sheet [data-a=close]','#restt']]]]){
      try{await laduj();await js(async s=>{localStorage.clear();for(const d of await indexedDB.databases())indexedDB.deleteDatabase(d.name);localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','9999');localStorage.setItem('fit.v1',s)},JSON.stringify({...LUDZIE.find(x=>x.id===kto).stan,savedAt:Date.now()}));await laduj();await sleep(2500)}catch(e){log(w+' '+kto+' START '+e.message);await shot('blad-start');continue}
      for(const[n,...st]of kroki)try{for(const s of st)await tap(s);const d=await drzewo(w+'-'+n);log(w+' '+n+': przycisków '+(d.match(/^\s*Button,/gm)||[]).length+', widać zakładkę Trening: '+/Button,[^\n]*label: 'Trening'/i.test(d)+', wersja '+await js('return document.querySelector("script[type=module]").src.split("v=")[1]'));await shot(w+'-'+n);if(n!=='zegar')await audyt(w+'-'+n)}catch(e){log(w+' '+n+' BŁĄD '+e.message);await shot('blad')}}}
  log('strona',await js('return window.__log||[]'))};
