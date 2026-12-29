// Pomoc: szukanie i stukanie w Safari, na ekranie początkowym i w oknach systemu; zabijanie procesów jak iOS
module.exports=P=>{const{dotyk,pilot,shot,log,sleep,sh,OUT,UDID,strona}=P,fs=require('fs'),path=require('path');const G={
  SAF:'com.apple.mobilesafari',WEB:'com.apple.webapp',SB:'com.apple.springboard',
  xy:(x,y,ms=70)=>dotyk([{x,y,t:0},{x,y,t:ms/1000}]),
  znajdz:(app,r,ms=4)=>pilot('znajdz',{app,r,ms},60000),
  async tap(app,r,{ms=6,i=0,po=900,typ}={}){let l=(await G.znajdz(app,r,ms)).filter(e=>e.w>0&&e.h>0&&(!typ||e.typ===typ));if(!l.length)throw new Error('nie ma: '+app+' '+r);const e=l[Math.min(i,l.length-1)];await G.xy(e.x,e.y);await sleep(po);return e},
  async drzewo(app,n){try{fs.writeFileSync(path.join(OUT,'drzewo-'+n+'.txt'),await pilot('drzewo-app',{app},90000))}catch(e){log('drzewo '+n+': '+e.message)}},
  procesy:()=>sh(`ps -axo pid,command | grep -iE "CoreSimulator|simruntime" | grep -iE "Web|Safari" | grep -v grep || true`).split('\n').map(l=>l.trim().replace(/(\d+) .*\/([^/]+)$/,'$1 $2')),
  zabij:re=>{try{sh(`ps -axo pid,command | grep -E "${re}" | grep -v grep | awk '{print $1}' | xargs kill -9`)}catch(e){}}};return G};
