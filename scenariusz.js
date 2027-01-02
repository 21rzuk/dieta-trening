// „Podaj” po wyjęciu ze startu (1.65.0): kod z planem, link otwarty w Szlifie i link u kogoś, kto Szlifu jeszcze nie ma. Dane zmyślone.
// Wersję wybiera GALAZ_APKI albo plik galaz.txt obok. Wynik: wiersze OK/ŹLE i ostatni „KONIEC n sprawdzeń, źle k”.
const fs=require('fs'),path=require('path'),GALAZ=process.env.GALAZ_APKI||(fs.existsSync(path.join(__dirname,'galaz.txt'))?fs.readFileSync(path.join(__dirname,'galaz.txt'),'utf8').trim():'main');
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep}=P,{tap,gdzie,suw}=G,SYM=P.UDID!=='x';let zle=0,ile=0;
const ok=(c,m,r)=>{ile++;if(!c)zle++;log((c?'OK   ':'ŹLE  ')+m+(r===undefined||c&&!/^\d|^[„A-ZŁŚŻ]/.test(String(r))?'':' ['+(typeof r==='string'?r:JSON.stringify(r)).slice(0,300)+']'));return c},
 az=async(f,ms=30000,...a)=>{const t=Date.now();let w;do{try{w=await js(f,...a);if(w)return w}catch(e){}await sleep(250)}while(Date.now()-t<ms);return w},
 on=()=>js(()=>document.querySelector('#shade').classList.contains('on')),zam=async()=>{for(let i=0;i<4&&await on();i++){await js(()=>{const e=document.querySelector('#sheet .top [data-a=close]')||document.querySelector('#sheet [data-a=close]');if(e)e.click()});await sleep(500)}},
 kom=()=>js(()=>{const t=document.querySelector('#toast');return t.classList.contains('on')?t.innerText.replace(/\s+/g,' '):''}),
 krok=async(n,f)=>{try{await zam();await f()}catch(e){ok(false,n+' PRZERWANE',String(e&&e.message||e));try{await shot('blad-'+n.replace(/[^a-ząćęłńóśźż0-9]+/gi,'-'))}catch(_){}}},
 kb=()=>js(()=>innerHeight-visualViewport.height>100),pisz=async t=>{if(!SYM)return P.pilot('pisz',{t});if(!await az(()=>innerHeight-visualViewport.height>100,60000))throw new Error('klawiatura się nie otworzyła');await sleep(700);await P.pilot('pisz',{t},180000);await sleep(500)},
 dzis=()=>js(d=>((JSON.parse(localStorage['fit.v1']).days[d]||{}).items||[]).map(i=>i.name.split(' ')[0]+' '+Math.round(i.g)).join(', '),G.D(0)),zapis=()=>js(()=>dispatchEvent(new Event('pagehide'))),
 trw=()=>js(()=>{const w=Object.values(JSON.parse(localStorage['fit.v1']).workouts).sort((a,b)=>b.start-a.start)[0];return{koniec:!!w.end,serie:w.ex.map(e=>e.sets.map(s=>s.w+'×'+s.r+(s.done?'+':'')).join(' ')).join(' / ')}}),
 LA='Wyciskanie sztangi na ławce',WI='Wiosłowanie sztangą';
const start=async()=>{await G.laduj();await G.bezAparatu();await az(()=>document.querySelector('.dk'));await js(()=>{window.__log=[];addEventListener('error',e=>window.__log.push(String(e.message)));addEventListener('unhandledrejection',e=>window.__log.push(String(e.reason&&e.reason.message||e.reason)))});await sleep(700)};
for(let i=0;i<30;i++){try{await P.strona.jest(20000);await P.palec.jest(20000);break}catch(e){log('czekam na telefon',i)}}
if(SYM){await P.pilot('wroc',{}).catch(()=>{});await sleep(1500)} // po próbie w prawdziwym Safari na wierzchu zostaje Safari i zabiera stuknięcia
await P.serwuj(GALAZ);await G.czysto();await G.laduj();await G.dane();
await js((LA,WI,wcz)=>{localStorage['fit.nowe']='999';localStorage['fit.verpl']='9.9.9';localStorage['fit.pas']='9';localStorage['fit.kolo']='1';localStorage['fit.zacz']='{}';const s=JSON.parse(localStorage['fit.v1']);s.settings.stol={[wcz]:1}; /* po świętach zamiast „Dodaj” stoi pytanie o stół */s.settings.setup=1;s.routines={a:{id:'a',name:'Góra A',o:0,d:new Date().getDay(),ex:[{name:LA,sets:3,reps:'5-8'},{name:WI,sets:2,reps:'8-12'}]}};for(const w of Object.values(s.workouts))for(const e of w.ex)e.name=/Wycisk/.test(e.name)?LA:WI;localStorage['fit.v1']=JSON.stringify(s)},LA,WI,G.D(-1));await start();
for(let i=0,t=9e9;i<60&&t>300;i++){const a=Date.now();await js(()=>1);t=Date.now()-a;if(t>300){log('maszyna jeszcze wolna',t);await sleep(2000)}}
log('# ekran',await js(()=>[innerWidth,innerHeight,document.querySelector('script[src*="v="]')?.src.split('v=')[1]]));await G.xy(200,250);await sleep(2500);

let link='';
await krok('kod',async()=>{await js(()=>{navigator.share=async x=>{window.__link=x.url}});await tap('#nav [data-t=trening]',0,{po:900,wid:false});await tap('.klx [data-a=editR]',0,{po:900});await G.stoi('#sheet [data-a=podaj]');await tap('#sheet [data-a=podaj]',0,{po:300});
  ok(await az(()=>{const b=document.querySelector('#podb');return b&&!b.disabled}),'„Podaj” otwiera kod');const c=await js(()=>{const c=document.querySelector('#qrc');return{h:c.hidden,w:c.width}});ok(!c.h&&c.w>100,'kod jest narysowany',c);await shot('podaj-kod');
  await G.stoi('#podb');await tap('#podb',0,{po:700});link=await js(()=>window.__link||'');ok(/#p=1/.test(link),'„Wyślij link” oddaje link za pierwszym stuknięciem',link.length+' znaków')});
const hash=()=>link.slice(link.indexOf('#'));
await krok('link',async()=>{await zapis();const ile=await js(()=>Object.keys(JSON.parse(localStorage['fit.v1']).routines).length);await js(()=>{const s=JSON.parse(localStorage['fit.v1']);for(const k in s.routines)s.routines[k].name='Mój '+s.routines[k].name;s.savedAt+=99;localStorage['fit.v1']=JSON.stringify(s)});
  await G.laduj('http://localhost:8123/?x=1'+hash());ok(await az(()=>/dostajesz plan/i.test(document.querySelector('#sheet').innerText)),'link otwiera „Dostajesz plan”');await shot('podaj-link');await G.stoi('[data-a=podBierz]');await tap('[data-a=podBierz]',0,{po:900});await zapis();
  const po=await js(()=>Object.keys(JSON.parse(localStorage['fit.v1']).routines).length);ok(po===ile+1,'„Biorę” dodaje plan',ile+' → '+po)});
await krok('nowa osoba',async()=>{await G.czysto();await js(()=>sessionStorage.clear());await G.laduj('http://localhost:8123/?x=2'+hash());ok(await az(()=>/tu szlif/i.test(document.querySelector('#sheet').innerText)&&/dostajesz plan/i.test(document.querySelector('#sheet').innerText)),'pierwsze otwarcie z linkiem od razu pokazuje plan');await shot('podaj-nowa');
  await G.stoi('[data-a=podNie]');await tap('[data-a=podNie]',0,{po:900});ok(await az(()=>/szlif/i.test(document.querySelector('#sheet').innerText)&&!/dostajesz/i.test(document.querySelector('#sheet').innerText)),'„Nie teraz” przechodzi do powitania')});
const l=await G.bledy();ok(!l.length,'bez błędów na stronie',l.join('; '));log('KONIEC',GALAZ,ile+' sprawdzeń, źle '+zle)};
