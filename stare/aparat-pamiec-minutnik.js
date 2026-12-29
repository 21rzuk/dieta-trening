// Pamięć strony po zdjęciu (main obok claude/project-thread-v02k03) i minutnik po przejściu do Safari. Jedzenie narysowane, dane zmyślone. Potrzebuje rysuj.txt i pomoc.js obok, ok. 6 min.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const fs=require('fs'),path=require('path'),G=require('./pomoc')(P),{js,shot,log,sleep,pilot}=P,SYM=P.UDID!=='x';
const RYS=fs.readFileSync([path.join(__dirname,'rysuj.txt'),path.join(__dirname,'stare/rysuj.txt')].find(f=>fs.existsSync(f)),'utf8');
await P.palec.jest(600000);await P.strona.jest(240000);
const krok=async(n,f)=>{try{await f()}catch(e){log('# '+n+' PRZERWANE '+String(e&&e.message||e).slice(0,300));try{await shot('blad-'+n.replace(/ /g,'-'))}catch(_){}}};
// ps liczy też pamięć już oddaną, ale jeszcze niezabraną; footprint to miara, według której iPhone zamyka strony
const pam=async n=>{if(!SYM)return;try{const [pid,rss]=P.sh('ps -axo pid,rss,command | grep "WebContent" | grep -v grep | sort -k2 -rn | head -1').trim().split(/\s+/);let f='?';try{f=(/Footprint:\s*([\d.]+ \w+)/i.exec(P.sh(`footprint -p ${pid} 2>/dev/null | head -8`))||[])[1]||'?'}catch(e){}log(`# ${n}: rss ${Math.round(rss/1024)} MB, footprint ${f}`)}catch(e){log('pamięć: '+String(e).slice(0,120))}};
const stan=()=>js(()=>{const o=document.querySelector('#oks');return o?{licz:!!o.querySelector('.spin'),t:o.innerText,L:[...document.querySelectorAll('#fl .qx')].map(e=>e.innerText.replace(/\s+/g,' ').slice(0,30))}:null});
for(const ref of['main','claude/project-thread-v02k03'])await krok(ref.split('/').pop(),async()=>{
  await P.serwuj(ref);await G.laduj();await G.dane();await js(()=>localStorage.setItem('fit.nowe','999'));
  // rysunki powstają przed wczytaniem strony i zostają jako tekst, żeby duże płótno nie wliczało się do pomiaru
  await js(async(R)=>{for(const co of['pizza','jajko']){const b=await(0,eval)(R)(co),t=await new Promise(k=>{const f=new FileReader;f.onload=()=>k(f.result);f.readAsDataURL(b)});sessionStorage.setItem('z-'+co,t)}},RYS);
  await G.laduj();await sleep(4000);await pam('przed');
  for(const co of['pizza','jajko','pizza']){await js(()=>{const l=document.querySelector('.mwb[data-a=okoS]');l.addEventListener('click',e=>e.preventDefault(),{once:true});l.click()});await sleep(5000);await pam('celowanie');const t0=Date.now();
    await js(async co=>{const b=await(await fetch(sessionStorage.getItem('z-'+co))).blob(),d=new DataTransfer;d.items.add(new File([b],'z.jpg',{type:'image/jpeg'}));const f=document.querySelector('#okf');f.files=d.files;f.dispatchEvent(new Event('change',{bubbles:true}))},co);
    let s;do{await sleep(150);s=await stan()}while((!s||s.licz||!(s.t||s.L.length))&&Date.now()-t0<120000);log('# '+co+' '+((Date.now()-t0)/1000).toFixed(1)+' s: '+(s?s.t+' '+s.L.slice(0,3).join(' | '):'nic'));
    await pam('zaraz po');await sleep(10000);await pam('10 s po');if(co==='jajko'){await sleep(45000);await pam('minuta po')}
    await js(()=>document.querySelector('#sheet .top [data-a=close]').click());await sleep(900)}
  await G.bledy()});
await krok('minutnik',async()=>{
  const ust=s=>js(s=>localStorage.setItem('fit.piec',JSON.stringify({co:'Piekarnik',name:'Pizza mrożona',m:12,end:Date.now()+s*1000})),s),
    czyt=async n=>log('# '+n+': '+JSON.stringify(await js(()=>{const x=JSON.parse(localStorage['fit.piec']||'null'),e=document.querySelector('#piec');return{pasek:e.hidden?'ukryty':document.querySelector('#piect').textContent,naprawde:x&&Math.round((x.end-Date.now())/1000),dzwonki:window.__dz,dzwiek:window.__ctx&&window.__ctx.state}}))),
    hak=()=>js(()=>{window.__dz=0;const s=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(...a){window.__dz++;window.__ctx=this.context;return s.apply(this,a)};const r=AudioContext.prototype.resume;AudioContext.prototype.resume=function(){window.__ctx=this;return r.call(this)}}),
    wyjdz=async s=>{if(!SYM)return;P.sh(`xcrun simctl launch ${P.UDID} com.apple.mobilesafari`);await sleep(s*1000);await pilot('wroc',{},60000)};
  await ust(150);await G.laduj();await hak();await G.xy(200,300);await sleep(800);await czyt('przed wyjściem');
  await wyjdz(40);await czyt('zaraz po powrocie');await shot('minutnik-powrot');await sleep(2500);await czyt('po 2,5 s');
  await wyjdz(110);await czyt('powrót po czasie');await sleep(4000);await czyt('4 s później, bez dotyku');await shot('minutnik-po-czasie');await G.xy(200,300);await sleep(4000);await czyt('4 s po dotyku');
  await G.laduj();await sleep(1500);await czyt('po ponownym otwarciu');await G.bledy()})};
