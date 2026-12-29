// Pomoc: szukanie i stukanie w Safari, na ekranie początkowym i w oknach systemu; zabijanie procesów jak iOS
module.exports=P=>{const{dotyk,pilot,shot,log,sleep,sh,OUT,UDID,strona}=P,fs=require('fs'),path=require('path');const G={
  SAF:'com.apple.mobilesafari',WEB:'com.apple.webapp',SB:'com.apple.springboard',
  xy:(x,y,ms=70)=>dotyk([{x,y,t:0},{x,y,t:ms/1000}]),
  znajdz:(app,r,ms=4)=>pilot('znajdz',{app,r,ms},60000),
  async tap(app,r,{ms=6,i=0,po=900,typ,dy=0}={}){let l=(await G.znajdz(app,r,ms)).filter(e=>e.w>0&&e.h>0&&(!typ||e.typ===typ));if(!l.length)throw new Error('nie ma: '+app+' '+r);const e=l[Math.min(i,l.length-1)];await G.xy(e.x,e.y+dy);await sleep(po);return e},
  async drzewo(app,n){try{fs.writeFileSync(path.join(OUT,'drzewo-'+n+'.txt'),await pilot('drzewo-app',{app},90000))}catch(e){log('drzewo '+n+': '+e.message)}},
  procesy:()=>sh(`ps -axo pid,command | grep -iE "CoreSimulator|simruntime" | grep -iE "Web|Safari" | grep -v grep || true`).split('\n').map(l=>l.trim().replace(/(\d+) .*\/([^/]+)$/,'$1 $2')),
  zabij:re=>{try{sh(`ps -axo pid,command | grep -E "${re}" | grep -v grep | awk '{print $1}' | xargs kill -9`)}catch(e){}},
  // prawdziwy dotyk w element strony (ikona na ekranie: strona zaczyna się w lewym górnym rogu)
  async dotknij(port,s,po=600){const r=await strona(port,s=>{const e=[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length)[0];if(!e)return null;const q=e.getBoundingClientRect();if(q.top<60||q.bottom>innerHeight-10)e.scrollIntoView({block:'center'});const z=e.getBoundingClientRect();return{x:z.x+z.width/2,y:z.y+z.height/2}},s);if(!r)throw new Error('nie ma na stronie '+s);await G.xy(r.x,r.y);await sleep(po);return r},
  klik:(port,s)=>strona(port,s=>{const e=document.querySelector(s);if(!e)throw Error('nie ma '+s);e.click()},s),
  async dane(port){await strona(port,()=>{const x=document.querySelector('#shade.on')&&document.querySelector('#sheet [data-a=close]');if(x)x.click()});await sleep(500);await G.klik(port,'[data-a=settings]');await sleep(400);await strona(port,()=>{const e=document.querySelector('#sheet [data-s=dane]');if(e)e.click()});await sleep(500)},
  async ikona(n){await pilot('dom');await sleep(1200);let l=await G.znajdz(G.SB,n,2);l=l.filter(e=>e.x>0&&e.x<402);if(!l.length){await dotyk([{x:350,y:450,t:0},{x:40,y:450,t:.2}]);await sleep(1000);l=(await G.znajdz(G.SB,n,3)).filter(e=>e.x>0&&e.x<402)}if(!l.length)throw new Error('nie ma ikony '+n);await G.xy(l[0].x,l[0].y);await sleep(2500)},
  wklej:async(port,S)=>{await strona(port,s=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');localStorage.setItem('fit.v1',s);setTimeout(()=>location.reload(),50)},JSON.stringify(S));await sleep(4000)},
  stan:port=>strona(port,()=>JSON.parse(localStorage.getItem('fit.v1')||'null'))};return G};
