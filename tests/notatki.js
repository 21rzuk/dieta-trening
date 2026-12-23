// Notatki ze skrótu na iPhonie: czy krótka notatka to trening, czy jedzenie (oCzym), i jedno zdanie o jednym i drugim (mieszane). Bez przeglądarki, lista w tests/notatki.txt. Uruchom: node tests/notatki.js [-v]
const fs=require('fs'),app=fs.readFileSync(__dirname+'/../ui/app.js','utf8'),V=(app.match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+'?v='+V);
(async()=>{const{oCzym}=await I('trening-zdanie.js'),{mieszane}=await import('../ui/zdanie-trening.js?v='+V),{zdanie,kandydaci}=await I('zdanie.js'),{BASE,unitsOf}=await I('foods.js'),{nz}=await I('util.js'),KA=kandydaci(BASE,unitsOf);
  const JE=new RegExp(app.match(/const JE=\/(.*?)\/,/)[1]),jedz=t=>{const L=zdanie(t,KA).filter(x=>!x.brak);return L.some(x=>x.sure)?2:L.length||JE.test(nz(t))?1:0}; // jak oJedz w ui/app.js, tylko bez dużej bazy
  let n=0,zle=0;const spr=(k,t,z)=>{const w=oCzym(t,jedz),ok=k==='T'?w!=='J':k==='J'?w==='J':w!=='T';n++;if(!ok)zle++;if(!ok||process.argv[2]==='-v')console.log((ok?'ok   ':'FAIL ')+z+t+' → '+(w||'nie wiadomo'))};
  for(const l of fs.readFileSync(__dirname+'/notatki.txt','utf8').split('\n'))if(/^[TJ?]\|/.test(l))spr(l[0],l.slice(2),'');
  for(const l of fs.readFileSync(__dirname+'/trening-zdania.txt','utf8').split('\n'))if(l.trim()&&l[0]!=='#')spr('T',l.split('|')[0].trim(),'trening: ');
  for(const l of fs.readFileSync(__dirname+'/zdanie-kcal.txt','utf8').split('\n'))if(l.trim()&&l[0]!=='#')spr('?',l.split('|')[0].trim(),'jedzenie: ');
  // „na obiad schabowy, na treningu ława 5x5 100”: każda połowa na swoją zakładkę; sam trening i samo jedzenie nigdy się nie dzielą
  const mie=(t,ma)=>{const m=mieszane(t,jedz),w=m?m.jedz+'|'+m.tr:'';n++;if(w!==ma)zle++;if(w!==ma||process.argv[2]==='-v')console.log((w===ma?'ok   ':'FAIL ')+t+' → '+(w||'nie dzieli'))};
  for(const l of fs.readFileSync(__dirname+'/notatki.txt','utf8').split('\n'))if(l.startsWith('M|')){const[,t,j,tr]=l.split('|');mie(t,j+'|'+tr)}
  for(const l of fs.readFileSync(__dirname+'/trening-zdania.txt','utf8').split('\n'))if(l.trim()&&l[0]!=='#')mie(l.split('|')[0].trim(),'');
  for(const l of fs.readFileSync(__dirname+'/cardio-zdania.txt','utf8').split('\n'))if(l.trim()&&l[0]!=='#')mie(l.split('|')[0].trim(),'');
  for(const l of fs.readFileSync(__dirname+'/zdanie-poprawki.txt','utf8').split('\n'))if(l.trim()&&l[0]!=='#')mie(l.split('|')[0].trim(),'');
  console.log(zle?zle+' FAILED z '+n:'ALL PASSED, '+n+' notatek');process.exit(zle?1:0)})();
