// Pomoc dla scenariuszy: stuknięcie w element, przesunięcie palcem, dane przykładowe (zmyślone).
module.exports=P=>{const{js,dotyk,pilot,shot,log,sleep}=P,G={
  gdzie:(s,i=0)=>js((s,i)=>{const e=[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length)[i];if(!e)return null;const q=e.getBoundingClientRect(),x=q.x+q.width/2,y=q.y+q.height/2,t=document.elementFromPoint(x,y),n=t&&t!==e&&!e.contains(t)?t.closest('hs-n,.nbp')||t:null;
    return{x,y,w:Math.round(q.width),h:Math.round(q.height),gora:Math.round(q.top),dol:Math.round(q.bottom),nad:n?n.tagName.toLowerCase()+(n.className?'.'+n.className:''):'',txt:e.textContent.trim().replace(/\s+/g,' ').slice(0,60)}},s,i),
  xy:(x,y,ms=70)=>dotyk([{x,y,t:0},{x,y,t:ms/1000}]),
  async tap(s,i=0,{ms=70,po=500,wid=true}={}){let r=await G.gdzie(s,i);if(!r)throw new Error('nie ma na ekranie: '+s);const H=await js('return innerHeight');if(wid&&(r.y<70||r.y>H-20)){await js((s,i)=>{[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length)[i].scrollIntoView({block:'center'})},s,i);await sleep(250);r=await G.gdzie(s,i)}
    if(r.nad&&!/^hs-n|nbp/.test(r.nad))log('UWAGA zasłonięte: '+s+' przez '+r.nad);await G.xy(r.x,r.y,ms);await sleep(po);return r},
  linia(x1,y1,x2,y2,ms,o={}){const p=[{x:x1,y:y1,t:0}],h=(o.przed||0)/1000,n=Math.max(2,Math.round(ms/16));if(h)p.push({x:x1,y:y1,t:h});for(let i=1;i<=n;i++){const k=i/n,e=o.plynnie?k*k*(3-2*k):k;p.push({x:x1+(x2-x1)*e,y:y1+(y2-y1)*e,t:h+ms/1000*k})}if(o.po)p.push({x:x2,y:y2,t:h+(ms+o.po)/1000});return p},
  suw:(x1,y1,x2,y2,ms=250,o)=>dotyk(G.linia(x1,y1,x2,y2,ms,o)),
  D:n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},
  async laduj(u='http://localhost:8123/'){await P.strona.wyslij({load:u});for(let i=0;i<80;i++){await sleep(300);try{if(await js(()=>location.href.startsWith('http://localhost:8123')&&document.readyState==='complete'&&!!document.querySelector('#v')&&document.querySelector('#v').children.length>0)){await sleep(500);return}}catch(e){}}throw new Error('strona się nie wczytała: '+JSON.stringify(await js(()=>[location.href,document.readyState,document.documentElement.outerHTML.slice(0,300)])))},
  bledy:async()=>{const l=await js('const l=window.__log||[];window.__log=[];return l');if(l.length)log('BŁĘDY STRONY',l);return l},
  stan:()=>js(()=>JSON.parse(localStorage['fit.v1']||'{}')),
  klaw:async()=>{const k=await pilot('klawiatura');return k},
  async dane(){let u=0;const D=G.D,F=(meal,name,g,k,p,f,c)=>({id:'d'+(++u),meal,name,g,kcal:k*g/100,p:p*g/100,f:f*g/100,c:c*g/100}),days={},workouts={},routines={r1:{id:'r1',name:'Góra',d:null,o:0,ex:[{name:'Wyciskanie sztangi leżąc',sets:3,reps:8},{name:'Wiosłowanie sztangą',sets:3,reps:10}]}};
    for(let i=1;i<=5;i++)days[D(-i)]={id:D(-i),items:[F(0,'Jajecznica',180,150,10.5,11.5,1.2),F(1,'Zupa pomidorowa',350,45,1.6,1.7,6),F(2,'Gulasz wieprzowy',300,130,13,7,4)],weight:i%2?null:80-i/10};
    for(let i=1;i<=6;i++){const t=Date.now()-i*3*864e5;workouts['w'+i]={id:'w'+i,name:'Góra',date:D(-i*3),start:t,end:t+36e5,ex:[{name:'Wyciskanie sztangi leżąc',sets:[8,8,7].map(r=>({w:62.5-i*2.5,r,done:1}))},{name:'Wiosłowanie sztangą',sets:[10,10,9].map(r=>({w:52.5-i*2.5,r,done:1}))}]}}
    await js(s=>{localStorage.clear();localStorage.setItem('fit.v1',s);localStorage.setItem('fit.zdr','1')},JSON.stringify({settings:{kcal:2400,p:150,f:70,c:290,rest:90,restM:150,awake:1},days,foods:{},favs:{},routines,workouts,bought:{},par:{},savedAt:Date.now(),backupAt:Date.now()}))}};return G};
