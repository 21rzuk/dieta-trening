// Pilot: Szlif w symulatorze iPhone'a. Serwuje wybraną wersję na 8123, zleca dotyk testowi XCUITest (9100) i skrypty stronie w WKWebView (9101).
// Uruchamia scenariusz.js, oddaje zrzuty i dziennik na gałąź claude/ios-wyniki, a potem czeka na nowy scenariusz na claude/ios-safari.
const net=require('net'),http=require('http'),fs=require('fs'),path=require('path'),cp=require('child_process');
const UDID=process.env.UDID,OUT=process.env.OUT,TU=__dirname,RO=path.join(__dirname,'..'),T0=Date.now(),MAX=+(process.env.MINUTY||50)*6e4,GAL=process.env.GITHUB_REF_NAME||'claude/ios-safari',REPO='github.com/21rzuk/dieta-trening';
const sh=(c,o={})=>cp.execSync(c,{encoding:'utf8',stdio:['ignore','pipe','pipe'],maxBuffer:1<<26,...o}).trim(),sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ROOT=TU;const zlib=require('zlib'),TYP={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',mjs:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json; charset=utf-8',txt:'text/plain; charset=utf-8',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',woff2:'font/woff2',mp3:'audio/mpeg',wasm:'application/wasm',webmanifest:'application/manifest+json'};
// 8123: serwer Szlifu, który umie zniknąć (stop), milczeć (wisi), urwać plik w połowie (urwij) i zwolnić (kbs). 8125: polecenia dla strony, zawsze włączone; POST omija service worker.
const CZEK={8123:[]},WYNIKI=new Map;let kid=0;const nagl={'access-control-allow-origin':'*','cache-control':'no-store'};
const SKRYPT=`<script>window.__log=[];addEventListener('error',e=>__log.push('ERR '+e.message+' '+(e.filename||'')+':'+e.lineno));addEventListener('unhandledrejection',e=>__log.push('REJ '+((e.reason&&e.reason.stack)||e.reason)));
(function l(){fetch('http://localhost:8125/cmd',{method:'POST',body:'1'}).then(r=>r.json()).then(o=>{if(o.js)(async()=>{let v=null,e;try{v=await(new Function('return (async()=>{'+o.js+'})()'))()}catch(x){e=String(x&&x.stack||x)}fetch('http://localhost:8125/wyn',{method:'POST',body:JSON.stringify({id:o.id,v,e})})})();l()}).catch(()=>setTimeout(l,400))})()</script>`;
http.createServer((q,r)=>{let b='';q.on('data',d=>b+=d);q.on('end',()=>{r.writeHead(200,nagl);
  if(q.url==='/wyn'){r.end('{}');try{const o=JSON.parse(b),f=WYNIKI.get(o.id);if(f){WYNIKI.delete(o.id);f(o)}}catch(e){}return}
  const o={r,t:setTimeout(()=>{zdejmij();r.end('{}')},25000)},zdejmij=()=>{clearTimeout(o.t);const i=CZEK[8123].indexOf(o);if(i>=0)CZEK[8123].splice(i,1)};o.zdejmij=zdejmij;q.socket.on('close',zdejmij);CZEK[8123].push(o)})}).listen(8125);
const siec={jako:'',wisi:null,urwij:null,kbs:0,poszlo:{},pytania:[]},socks=new Set;let srv,wolne=0;
const start=()=>srv&&srv.listening?0:new Promise(ok=>{srv=http.createServer((q,r)=>{const u=new URL(q.url,'http://x');siec.pytania.push(q.url);if(siec.wisi&&siec.wisi.test(q.url))return;
  let f=path.join(ROOT,decodeURIComponent(u.pathname));if(f.endsWith('/'))f+='index.html';let b;try{b=fs.readFileSync(f)}catch(e){r.writeHead(404);return r.end()}
  if(siec.jako&&/(index\.html|sw\.js|\/(ui|core|platform)\/[\w-]+\.js)$/.test(f)){const t=fs.readFileSync(path.join(ROOT,'ui/app.js'),'utf8').match(/const VER='([\d.]+)'/)[1],d=fs.readFileSync(path.join(ROOT,'core/foods.js'),'utf8').match(/DBV='([^']+)'/)[1];b=Buffer.from(b.toString().split(t).join(siec.jako).split(d).join('9999-01-01'))}
  if(f===path.join(ROOT,'index.html'))b=Buffer.from(b.toString().replace('<meta charset="utf-8">',m=>m+SKRYPT));
  b=zlib.gzipSync(b,{level:1});r.writeHead(200,{'content-type':TYP[f.split('.').pop()]||'application/octet-stream','cache-control':'max-age=600','content-encoding':'gzip','content-length':b.length});
  if(siec.urwij&&siec.urwij.test(q.url)){r.write(b.subarray(0,b.length>>1));return setTimeout(()=>r.destroy(),50)}
  const koniec=()=>{r.end();siec.poszlo[q.url]=(siec.poszlo[q.url]||0)+1};if(!siec.kbs){r.write(b);return koniec()}
  let i=0;const krok=()=>{if(r.destroyed)return;if(!siec.kbs){r.write(b.subarray(i));return koniec()}if(i>=b.length)return koniec();const c=b.subarray(i,i+=4096),t=Date.now();wolne=Math.max(wolne,t)+c.length/siec.kbs*1000/1024;setTimeout(()=>{r.write(c);krok()},wolne-t)};krok()
}).listen(8123,ok);srv.on('connection',c=>{socks.add(c);c.on('close',()=>socks.delete(c))})});
const stop=()=>srv&&srv.listening?new Promise(ok=>{socks.forEach(c=>c.destroy());srv.close(ok)}):0,czysta=()=>{Object.assign(siec,{jako:'',wisi:null,urwij:null,kbs:0,poszlo:{},pytania:[]});wolne=0;return start()};
start();
// polecenie dla strony z danego portu, zawsze do tej, która zgłosiła się ostatnia
async function strona(port,fn,...a){const T=Date.now();while(!CZEK[port].length){if(Date.now()-T>40000)throw new Error('strona '+port+' się nie zgłasza');await sleep(5)}
  const o=CZEK[port][CZEK[port].length-1],id=++kid;o.zdejmij();return new Promise((ok,zle)=>{const t=setTimeout(()=>{WYNIKI.delete(id);zle(new Error('strona '+port+' milczy'))},60000);WYNIKI.set(id,x=>{clearTimeout(t);x.e?zle(new Error('strona: '+x.e)):ok(x.v)});
    o.r.end(JSON.stringify({id,js:typeof fn==='string'?fn:`return (${fn})(...${JSON.stringify(a)})`}))})}
function kanal(port,nazwa){let c=null,buf='',id=0;const cz=new Map,czek=[];
  net.createServer(s=>{c=s;buf='';s.setEncoding('utf8');console.log('połączony: '+nazwa);s.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i);buf=buf.slice(i+1);let o;try{o=JSON.parse(l)}catch(e){continue}const f=cz.get(o.id);if(f){cz.delete(o.id);f(o)}}});
    s.on('close',()=>{if(c===s)c=null});s.on('error',()=>{});czek.splice(0).forEach(f=>f())}).listen(port,'127.0.0.1');
  const jest=(ms=6e4)=>c?Promise.resolve():new Promise((ok,zle)=>{const t=setTimeout(()=>zle(new Error('nie ma połączenia: '+nazwa)),ms);czek.push(()=>{clearTimeout(t);ok()})});
  return{jest,async wyslij(o,ms=4e4){await jest();const n=++id;return new Promise((ok,zle)=>{const t=setTimeout(()=>{cz.delete(n);zle(new Error(nazwa+' milczy: '+JSON.stringify(o).slice(0,160)))},ms);cz.set(n,x=>{clearTimeout(t);x.e?zle(new Error(nazwa+': '+x.e)):ok(x.v)});c.write(JSON.stringify({id:n,...o})+'\n')})}}}
const palec=kanal(9100,'palec');kanal(9101,'host');
let nr=0,dz=[];const log=(...a)=>{const l=((Date.now()-T0)/1000).toFixed(1)+' '+a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' ');console.log(l);dz.push(l)};
const dotyk=(...p)=>palec.wyslij({op:'sciezka',p}),pilot=(op,o={},ms)=>palec.wyslij({op,...o},ms);
const shot=async n=>{const f=path.join(OUT,String(++nr).padStart(2,'0')+'-'+n+'.png');await new Promise((ok,zle)=>cp.execFile('xcrun',['simctl','io',UDID,'screenshot',f],e=>e?zle(e):ok()));sh(`sips -s format jpeg -s formatOptions 60 -Z 1000 '${f}' --out '${f.replace(/png$/,'jpg')}' && rm '${f}'`);return f};
async function film(n,fn){const f=path.join(OUT,String(++nr).padStart(2,'0')+'-'+n+'.mp4'),p=cp.spawn('xcrun',['simctl','io',UDID,'recordVideo','--codec=h264','--force',f]);await new Promise(ok=>{p.stderr.on('data',d=>/Recording started/.test(d)&&ok());setTimeout(ok,4000)});
  try{return await fn()}finally{await sleep(300);p.kill('SIGINT');await new Promise(ok=>{p.on('exit',ok);setTimeout(ok,8000)})}}
async function serwuj(ref){sh(`git fetch -q --depth 1 origin ${ref}`,{cwd:RO});const s=sh('git rev-parse FETCH_HEAD',{cwd:RO}),d='/tmp/app-'+s;if(!fs.existsSync(d)){fs.mkdirSync(d);sh(`git archive ${s} | tar -x -C ${d}`,{cwd:RO})}ROOT=d;log('serwuję '+ref+' '+s.slice(0,7));return s}
function oddaj(stan){fs.writeFileSync(path.join(OUT,'log.txt'),dz.join('\n')+'\n');fs.writeFileSync(path.join(OUT,'stan.json'),JSON.stringify(stan));
  const u=`"https://x-access-token:${process.env.GITHUB_TOKEN}@${REPO}"`; // zwykły commit na wierzchu tej samej gałęzi, nigdy z -f
  for(let raz=0;raz<3;raz++)try{sh(`git fetch -q --depth 5 origin ${GAL} && git reset -q --hard FETCH_HEAD && rm -rf ios/wyniki && mkdir ios/wyniki && cp -R ${OUT}/. ios/wyniki/ && git add ios/wyniki && git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "Wyniki z symulatora iPhone'a" && git push -q ${u} HEAD:refs/heads/${GAL}`,{cwd:RO});return}catch(e){console.log('nie oddane: '+String(e.stderr||e).replace(process.env.GITHUB_TOKEN||'-','***').slice(0,400))}}
if(process.argv[2]==='budowa'){oddaj({ok:0,budowa:1});process.exit(1)}
(async()=>{let byl='';
  while(Date.now()-T0<MAX){const s=sh('git rev-parse HEAD:ios/scenariusz.js',{cwd:RO});
    if(s!==byl){byl=s;if(fs.existsSync(path.join(TU,'koniec')))break;
      for(const f of fs.readdirSync(OUT))if(!/^(\.git|budowa.*|xcode.*)$/.test(f))fs.rmSync(path.join(OUT,f),{recursive:true,force:true});nr=0;dz=[];let ok=1;
      try{const m=path.join(TU,'scenariusz.js');delete require.cache[m];ROOT=RO;await require(m)({dotyk,pilot,shot,film,log,sleep,sh,OUT,UDID,strona,CZEK,ROOT:RO,serwuj,siec,start,stop,czysta})}catch(e){ok=0;log('PRZERWANE',String(e&&e.stack||e));try{await shot('przerwane')}catch(_){}}
      oddaj({scen:s,ok,sek:Math.round((Date.now()-T0)/1000)})}
    await sleep(4000);
    try{const z=sh(`git ls-remote -q origin refs/heads/${GAL}`,{cwd:RO}).split('\t')[0];if(z&&z!==sh('git rev-parse HEAD',{cwd:RO})){sh(`git fetch -q --depth 1 origin ${GAL} && git reset -q --hard FETCH_HEAD`,{cwd:RO})}}catch(e){console.log('git: '+String(e).slice(0,200))}}
  fs.writeFileSync('/tmp/koniec','1');try{await pilot('koniec',{},3000)}catch(e){}process.exit(0)})();
