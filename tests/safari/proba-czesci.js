// Czy Safari pyta drugi raz o część, która raz nie doszła, i co ten silnik umie z dźwiękiem i aparatem. „proba-czesci” w start.txt.
process.env.TZ='Europe/Warsaw';
const{chromium}=require('playwright'),U=process.env.URL0||'http://localhost:8123/',http=require('http'),fs=require('fs');
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:402,height:874},hasTouch:true,isMobile:true,serviceWorkers:'block',timezoneId:'Europe/Warsaw',locale:'pl-PL'});console.log('silnik',chromium.name(),b.version());
await c.addInitScript(()=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999')});
// 1. część wczytywana po stuknięciu: pierwszy raz nie dochodzi, drugi raz już tak. Czy przeglądarka w ogóle pyta drugi raz?
{const ile={},s=http.createServer((q,o)=>{const u=q.url.split('?')[0];ile[u]=(ile[u]||0)+1;const n=ile[u],zle=(u[1]==='u'&&n===1)||(u[1]==='v'&&n===1&&'503')||(u[1]==='w'&&n===1&&'pol')||(u==='/czesc-x.js'&&n<=2);
   if(zle===true)return o.destroy();if(zle==='503'){o.writeHead(503,{'access-control-allow-origin':'*'});return o.end('nie')}
   const t=u==='/rodzic.js'?"import './czesc-x.js';export const x=7;":'export const x=7;'+'/*'+'a'.repeat(3e4)+'*/';o.writeHead(200,{'content-type':'text/javascript','access-control-allow-origin':'*','content-length':Buffer.byteLength(t),'cache-control':'no-cache'});if(zle==='pol'){o.write(t.slice(0,9e3));return setTimeout(()=>o.destroy(),60)}o.end(t)});await new Promise(r=>s.listen(8125,r));
 const p=await c.newPage();await p.goto(U);for(const[co,f]of[['zerwane połączenie','u.js'],['odmowa 503','v.js'],['urwana w połowie','w.js'],['plik potrzebny tej części','rodzic.js']]){
   const w=await p.evaluate(async f=>{const o=[],czek=q=>Promise.race([q,new Promise((_,r)=>setTimeout(()=>r(Error('cisza przez 8 s')),8e3))]);for(let i=0;i<4;i++){if(i===3)await czek(fetch('http://localhost:8125/'+f,{cache:'reload'}).then(r=>r.text())).catch(()=>{});try{const m=await czek(import('http://localhost:8125/'+f));o.push(m.x===7?'jest':'dziwne')}catch(e){o.push('BŁĄD '+String(e.message).slice(0,60))}await new Promise(r=>setTimeout(r,150))}try{const m=await czek(import('http://localhost:8125/'+f+'?r=1'));o.push('z innym adresem: '+(m.x===7?'jest':'dziwne'))}catch(e){o.push('z innym adresem: BŁĄD')}return o.join(' | ')},f);
   console.log('import,',co+':',w,'· pytań do serwera',ile['/'+f],f==='rodzic.js'?'i '+ile['/czesc-x.js']:'')}await p.close();s.close()}
// 2. dźwięk i aparat: co ten silnik potrafi
{const p=await c.newPage();await p.goto(U);console.log('dźwięk i aparat',await p.evaluate(async()=>{const w=[],t=async(n,f)=>{try{w.push(n+': '+await Promise.race([f(),new Promise((_,r)=>setTimeout(()=>r(Error('nic przez 5 s')),5e3))]))}catch(e){w.push(n+': BŁĄD '+e.name+' '+String(e.message).slice(0,70))}};
   await t('AudioContext',async()=>new AudioContext().state);await t('OfflineAudioContext',async()=>{const o=new OfflineAudioContext(1,8000,8000);return(await o.startRendering()).length});
   await t('mp3',async()=>{const q=await(await fetch('bit11.mp3?v=1')).arrayBuffer(),o=new OfflineAudioContext(2,1,32000);return Math.round((await o.decodeAudioData(q)).duration)+' s'});
   await t('audio',async()=>{const a=new Audio('bit11.mp3?v=1');a.muted=true;await a.play();return'gra'});
   await t('kanwa jako kamera',async()=>{const k=document.createElement('canvas');k.width=k.height=64;k.getContext('2d').fillRect(0,0,9,9);const s=k.captureStream(10),v=document.createElement('video');v.muted=v.playsInline=true;v.srcObject=s;await v.play();return v.videoWidth});
   w.push('mediaDevices '+typeof navigator.mediaDevices,'BarcodeDetector '+typeof window.BarcodeDetector,'przełącznik '+('switch'in HTMLInputElement.prototype));return w.join(', ')}));await p.close()}
await b.close();process.exit(0)})().catch(e=>{console.log('PRZERWANA',e.message);process.exit(1)});
