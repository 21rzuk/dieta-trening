// Ile trwa zapis w Safari na iPhonie: cały dziennik naraz i sama zmiana. Bez Szlifu, na stronie polityki (ta sama domena). Dane zmyślone.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,log,sleep}=P;
for(let i=0;i<30;i++){try{await P.strona.jest(20000);break}catch(e){log('czekam na telefon',i)}}
const fs=require('fs'),gp=require('path').join(__dirname,'galaz.txt');await P.serwuj(fs.existsSync(gp)?fs.readFileSync(gp,'utf8').trim():'main');await G.czysto();
const w=await js(()=>new Promise(async r=>{
  const los=(n,z=7)=>{let s='';while(s.length<n){z=(z*48271)%2147483647;s+=z.toString(36)}return s.slice(0,n)},med=a=>a.sort((x,y)=>x-y)[a.length>>1],o={};
  const mierz=(n,f)=>{const t=performance.now();for(let i=0;i<n;i++)f(i);return+((performance.now()-t)/n).toFixed(4)};
  const db=await new Promise(k=>{const q=indexedDB.open('proba',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>k(q.result)});
  const put=(k,v)=>new Promise((a,b)=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=a;t.onerror=b});
  for(const kb of [2,8,32,128,580,2000]){const T=[0,1,2,3].map(i=>los(kb*1000,11+i));localStorage.removeItem('p');
    o[kb+' KB']={ls:mierz(kb>500?24:200,i=>localStorage.setItem('p',T[i%4])),czytaj:mierz(kb>500?24:200,()=>localStorage.getItem('p').length)};
    let a=performance.now(),syn=0;for(let i=0;i<12;i++){const b=performance.now();const p=put('p',T[i%4]);syn+=performance.now()-b;await p}o[kb+' KB'].idb=+((performance.now()-a)/12).toFixed(3);o[kb+' KB'].idbWatek=+(syn/12).toFixed(3)}
  const S={days:{},workouts:{}};for(let d=0;d<365;d++)S.days['d'+d]={id:'d'+d,items:[...Array(9)].map((_,i)=>({id:los(9,d*9+i+1),meal:i%4,name:'Produkt śniadaniowy '+i,g:120+i,kcal:210.5,p:12.25,f:7.5,c:22.125}))};
  for(let d=0;d<160;d++)S.workouts['w'+d]={id:'w'+d,name:'Góra',date:'2026-01-01',start:1,end:2,ex:[...Array(5)].map((_,i)=>({name:'Wyciskanie '+i,sets:[...Array(4)].map(()=>({w:'80',r:'8',done:1}))}))};
  const js1=JSON.stringify(S);o.caly={znakow:js1.length,stringify:mierz(20,()=>JSON.stringify(S).length),parse:mierz(20,()=>Object.keys(JSON.parse(js1)).length),jedenTrening:mierz(4000,()=>JSON.stringify(S.workouts.w3).length)};
  localStorage.removeItem('p');db.close();indexedDB.deleteDatabase('proba');r(o)}));
for(const k in w)log(k,JSON.stringify(w[k]));log('KONIEC pomiar, źle 0')};
