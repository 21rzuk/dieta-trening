// Miejsce na krótką próbę w Safari: co wypisze, stoi w logu biegu jako ##P. „proba” w start.txt.
process.env.TZ='Europe/Warsaw';
const{chromium}=require('playwright'),http=require('http'),fs=require('fs'),os=require('os'),path=require('path');
(async()=>{const b=await chromium.launch();console.log('silnik',chromium.name(),b.version());
// Czy import bierze plik z pamięci przeglądarki, gdy przed chwilą przyszedł zwykłym pobraniem? Serwer jak GitHub Pages: max-age=600, ta sama domena
let n={};const s=http.createServer((q,o)=>{const u=q.url.split('?')[0];n[u]=(n[u]||0)+1;if(u==='/'){o.writeHead(200,{'content-type':'text/html'});return o.end('<!doctype html><title>x</title>')}
 const t=u==='/r.js'?"import{x}from'./n.js?v=1';export{x};":'export const x=7;/*'+'a'.repeat(3e5)+'*/';o.writeHead(200,{'content-type':'text/javascript','access-control-allow-origin':'*','cache-control':'max-age=600','etag':'"a"','last-modified':'Tue, 29 Dec 2026 10:00:00 GMT','content-length':t.length});o.end(t)});await new Promise(r=>s.listen(8125,r));
const proby={
 'fetch, potem import':async()=>{for(const u of['/r.js?v=1','/n.js?v=1'])await(await fetch(u)).text();return(await import('/r.js?v=1')).x},
 'fetch force-cache, potem import':async()=>{for(const u of['/r.js?v=1','/n.js?v=1'])await(await fetch(u,{cache:'force-cache'})).text();return(await import('/r.js?v=1')).x},
 'fetch, sekunda, potem import':async()=>{for(const u of['/r.js?v=1','/n.js?v=1'])await(await fetch(u)).text();await new Promise(r=>setTimeout(r,1000));return(await import('/r.js?v=1')).x},
 'modulepreload, potem import':async()=>{for(const u of['/r.js?v=1','/n.js?v=1'])await new Promise((ok,nie)=>{const l=document.createElement('link');l.rel='modulepreload';l.href=u;l.onload=ok;l.onerror=nie;document.head.append(l);setTimeout(()=>nie(Error('modulepreload milczy')),4000)});return(await import('/r.js?v=1')).x},
 'preload as=script, potem import':async()=>{for(const u of['/r.js?v=1','/n.js?v=1'])await new Promise((ok,nie)=>{const l=document.createElement('link');l.rel='preload';l.as='script';l.crossOrigin='';l.href=u;l.onload=ok;l.onerror=nie;document.head.append(l);setTimeout(()=>nie(Error('preload milczy')),4000)});return(await import('/r.js?v=1')).x},
 'sam import':async()=>(await import('/r.js?v=1')).x};
for(const trwala of[0,1])for(const k in proby){const kat=fs.mkdtempSync(path.join(os.tmpdir(),'saf-')),c=trwala?await chromium.launchPersistentContext(kat,{}):await b.newContext(),p=await c.newPage();await p.goto('http://localhost:8125/');n={};
 const w=await p.evaluate(proby[k]).catch(e=>'BŁĄD '+e.message.split('\n')[0]);console.log(trwala?'zwykła pamięć (jak na telefonie):':'pamięć tylko na czas próby:',k,'→',w,'· pytań do serwera: część '+(n['/r.js']||0)+', jej plik '+(n['/n.js']||0));await c.close()}
s.close();await b.close();process.exit(0)})().catch(e=>{console.log('PRZERWANA',e.message);process.exit(1)});
