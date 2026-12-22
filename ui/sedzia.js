/* Sędzia, próbna wersja: aparat (albo nagrany film) na cały ekran, duża liczba, dźwięk i głos. Telefon stoi, a powtórzenia liczą się same.
   Liczy core/sedzia.js, punkty ciała podaje platform/poza.js. Obraz zostaje w telefonie: nie jest zapisywany ani wysyłany.
   Zwykłe wpisywanie serii działa obok bez zmian; ten plik wczytuje się dopiero po stuknięciu „Sędzia” (ui/app.js, sedzOtw). */
import {pl} from '../core/util.js?v=1.38.0';
import {LANG} from '../core/jezyk.js?v=1.38.0';
import {Sedzia,RUCHY} from '../core/sedzia.js?v=1.38.0';
import {MB,przygotuj,wPamieci,zwolnij} from '../platform/poza.js?v=1.38.0';
import {CSS,IK,KOSCI} from './sedzia-wyglad.js?v=1.38.0';
const LICZ=['','Raz','Dwa','Trzy','Cztery','Pięć','Sześć','Siedem','Osiem','Dziewięć','Dziesięć','Jedenaście','Dwanaście','Trzynaście','Czternaście','Piętnaście','Szesnaście','Siedemnaście','Osiemnaście','Dziewiętnaście','Dwadzieścia'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),bezN=t=>t.replace(/^\d+ /,''),czas=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const WOLNO=330; // ms na klatkę: poniżej trzech klatek na sekundę liczenie zaczyna gubić powtórzenia
/* ---------- dźwięk i głos ---------- */
let ac=null,glosno=true;
const dz=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext);ac.resume()}catch(e){}};
const ton=(f1,f2,d,v,typ='sine',t=0)=>{if(!ac||!glosno)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=typ;o.frequency.setValueAtTime(f1,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d+.02)};
const szum=(d,v,t=0,f=1800)=>{if(!ac||!glosno)return;const n=Math.ceil(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),q=b.getChannelData(0);for(let i=0;i<n;i++)q[i]=(Math.random()*2-1)*(1-i/n)**2;const s=ac.createBufferSource(),g=ac.createGain(),h=ac.createBiquadFilter();h.type='highpass';h.frequency.value=f;g.gain.value=v;s.buffer=b;s.connect(h).connect(g).connect(ac.destination);s.start(ac.currentTime+t)};
const DZ={dobre(){ton(150,48,.22,.9);szum(.03,.25)},zle(){ton(105,82,.16,.35,'square');ton(92,62,.26,.35,'square',.17)},widze(){ton(520,520,.09,.2);ton(780,780,.14,.2,'sine',.1)},koniec(){[0,.16,.32].forEach(t=>{ton(170,50,.2,.8,'sine',t);szum(.08,.4,t)});szum(.9,.35,.48,5000)}};
const JEZ=LANG==='pl'?'pl-PL':'en-US';
let gl;const mow=(t,pilne)=>{if(!glosno||!window.speechSynthesis)return;try{const G=speechSynthesis.getVoices(),moj=v=>v.localService&&v.lang.toLowerCase().startsWith(LANG);gl??=G.find(v=>moj(v)&&v.lang.replace('_','-')===JEZ)||G.find(moj);if(!gl&&(G.length||window.chrome))return; // tylko głosy z telefonu: Chrome ma też takie, które czytany tekst wysyłają do Google. W Safari lista bywa pusta przy pierwszym stuknięciu, wtedy wystarcza sam język
  if(pilne||speechSynthesis.pending)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=JEZ;if(gl)u.voice=gl;u.rate=1.15;speechSynthesis.speak(u)}catch(e){}};
try{speechSynthesis.addEventListener('voiceschanged',()=>{gl=undefined})}catch(e){}
/* ---------- ekran ----------
   o: {ac: włączony już dźwięk aplikacji, ruchy: lista, z której rozpoznaje (bez niej wszystkie), teraz(): ruch, który wypada teraz, celDla(ruch): opis serii, proba: tylko do wypróbowania, nic nie wpisuje,
   znam: bez ekranu powitalnego, naStart(): aparat działa, naSerie(powt,wynik) → {tekst, przerwa, nast, wpisane}, naZmiane(powt) → {tekst, wpisane}, naKoniec()} */
export function sedzia(o={}){
 ac=o.ac||ac;
 if(!document.getElementById('sdzcss')){const s=document.createElement('style');s.id='sdzcss';s.textContent=CSS;document.head.append(s)}
 const E=document.createElement('div');E.id='sdz';E.tabIndex=-1;E.setAttribute('role','dialog');E.setAttribute('aria-modal','true');E.setAttribute('aria-label','Sędzia');
 E.innerHTML=`<video playsinline muted></video><canvas class="rys"></canvas><div class="ras"></div><div class="gora"><div class="tasma" hidden></div><div class="ik"><button data-s="ob" aria-label="Drugi aparat" hidden>${IK.ob}</button><button data-s="gl" aria-label="Dźwięk włączony">${IK.gl}</button><button data-s="x" aria-label="Zamknij">${IK.x}</button></div></div><div class="prob">Próbna wersja</div><div class="cel"></div><div class="miar" hidden><i></i><u></u></div><div class="werd" aria-live="assertive"></div><div class="dol"></div>`;
 document.body.append(E);const przew=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
 const $=q=>E.querySelector(q),V=$('video'),C=$('.rys'),X=C.getContext('2d'),D=$('.dol'),W=$('.werd');E.focus({preventScroll:true});if(!glosno)glos();
 /* Każde powtórzenie zostawia w protokole ludzika w najgłębszym miejscu. Połówka jest przekreślona. */
 let slad=[];const figury=new WeakMap();
 const figura=x=>{let c=figury.get(x);if(c)return c;c=document.createElement('canvas');figury.set(x,c);const q=slad.reduce((a,b)=>Math.abs(b.t-x.tm)<Math.abs(a.t-x.tm)?b:a,slad[0]);if(!q)return c;
  const wys=Math.max(...slad.map(z=>z.wys)),P=q.P,x0=Math.min(...P.map(p=>p[0])),x1=Math.max(...P.map(p=>p[0])),dol=Math.max(...P.map(p=>p[1])),k=Math.min(92/wys,150/(x1-x0||1)),g=6;
  c.width=Math.max(44,Math.ceil((x1-x0)*k)+g*3);c.height=104;c.style.width=c.width/2+'px';const z=c.getContext('2d'),m=i=>[(P[i][0]-(x0+x1)/2)*k+c.width/2,c.height-g-(dol-P[i][1])*k];z.lineCap=z.lineJoin='round';z.strokeStyle=z.fillStyle='#fff';z.lineWidth=g;z.beginPath();for(const[a,b]of KOSCI.slice(0,12)){z.moveTo(...m(a));z.lineTo(...m(b))}z.stroke();
  const h=m(0);z.beginPath();z.arc(h[0],h[1],g*1.5,0,7);z.fill();if(!x.ok){c.className='pol';for(const[kol,gr]of[['#000',14],['#fff',5]]){z.strokeStyle=kol;z.lineWidth=gr;z.beginPath();z.moveTo(5,c.height-8);z.lineTo(c.width-5,10);z.stroke()}}return c};
 const rzad=L=>{const e=$('.rzad');if(e)e.replaceChildren(...L.map(figura))};
 const mal=document.createElement('canvas'),mx=mal.getContext('2d',{willReadFrequently:true});
 // tryb: co widać na dole (start, pobieram, szukam, gotow, liczy, wynik, przerwa, blad); zr: skąd obraz (aparat, film); nr: które z kolei włączenie, żeby spóźniona odpowiedź poprzedniego nic nie zmieniła
 let tryb='start',zr='',S=null,L=null,zyje=1,strum=null,twarz='user',ost=null,lm=null,url='',pt=-1,wt=0,koniecP=0,blokada=null,pomiar=[],zlych=0,nr=0,film0=null,pob=null;
 let ile=0,wk=null,wp=null; // ile: powtórzenia po poprawkach, wk: wynik ostatniej serii, wp: co odpowiedziało wpisanie jej do treningu
 const nazwa=()=>S&&S.ruch?RUCHY[S.ruch].n:'Sędzia';
 const tasma=t=>{const e=$('.tasma');e.hidden=!t;e.textContent=t||''};
 const podpis=()=>{$('.cel').textContent=S?.ruch&&o.celDla?.(S.ruch)||''};
 const werdykt=(t,ms=1500)=>{clearTimeout(wt);W.innerHTML=t?`<b>${esc(t).replace('. ','.<br>')}</b>`:'';if(t)wt=setTimeout(()=>{W.innerHTML=''},ms)};
 const nowyS=()=>{S=new Sedzia({ruchy:o.ruchy,teraz:o.teraz?.()||null,przerwa:zr==='aparat'?7:4});ile=0;wk=wp=null;pt=-1;lm=null;slad=[]};
 const wybor=(t,k='')=>`<label class="${k}">${t}<input type="file" accept="video/*" aria-label="${t}"></label>`;
 function glos(){const b=$('[data-s=gl]');b.innerHTML=glosno?IK.gl:IK.ni;b.setAttribute('aria-label',glosno?'Dźwięk włączony':'Dźwięk wyłączony')}
 /* ---------- ekrany ---------- */
 function start(){tryb='start';nr++;stopS();V.pause();lm=null;rysuj();tasma('');$('.cel').textContent='';$('.miar').hidden=true;E.classList.remove('lustro');$('[data-s=ob]').hidden=true;
  D.innerHTML=`<h1>Sędzia</h1><p>Postaw telefon i zrób serię. Powtórzenia liczy sam i <b>nie zalicza połówek</b>. ${o.proba?'Tutaj możesz go tylko wypróbować, nic się nie wpisze.':'Wynik wpisuje do treningu.'}</p><ul><li>Oprzyj telefon nisko, jakieś trzy kroki od siebie.</li><li>Stań lekko bokiem, żeby było widać całe ciało i nikogo innego.</li><li>Ława i pompki: telefon dokładnie z boku.</li></ul><div class="bt"><button class="gl" data-s="ap">Teraz ja</button>${wybor('Nagraj serię')}</div><p class="mal">To próbna wersja i może się pomylić. Wynik poprawisz − i +. Obraz zostaje w telefonie: nie jest zapisywany ani wysyłany.<span class="mb"></span></p>`;
  wPamieci().then(j=>{const e=$('.mb');if(e&&!j)e.textContent=` Za pierwszym razem pobiera ${MB} MB.`})}
 function pobieram(){tryb='pobieram';$('.miar').hidden=true;D.innerHTML='<p role="status">Włączam Sędziego…</p>';if(pob)postep(...pob)}
 function postep(m,z){pob=[m,z];if(tryb!=='pobieram')return;if(!$('.pob')){if(jest)return;D.innerHTML='<div class="pob"><i></i></div><p role="status"></p>'}
  const p=D.querySelector('p');$('.pob i').style.width=m/z*100+'%';p.textContent=m<z?`Pobieram Sędziego: ${Math.floor(m)} z ${Math.round(z)} MB, tylko za pierwszym razem. Możesz już ustawić telefon.`:'Włączam Sędziego…'}
 function szukam(){tryb='szukam';tasma(nazwa());podpis();$('.miar').hidden=true;const lezy=/lawka|pompka/.test(S?.ruch||'');D.innerHTML=`<h1 style="font-size:min(15vw,76px)">${lezy?'Pokaż bok':'Cofnij się'}</h1><p>${lezy?'Telefon stoi z boku, najlepiej w poziomie, i widzi całe ciało.':'Aż będzie Cię widać w całości. Najlepiej lekko bokiem.'}</p>${zr==='aparat'?`<div class="bt">${wybor('Albo wybierz film')}</div>`:''}`}
 function gotow(){tryb='gotow';$('.miar').hidden=true;D.innerHTML='<h1 style="font-size:min(17vw,86px)">Widzę Cię</h1><p>Zaczynaj. Sędzia sam pozna, co robisz.</p>'}
 function licze(){tryb='liczy';D.innerHTML='<div class="sw"><i></i><i></i><i></i></div><b class="liczba num">0</b><div class="rzad"></div>';$('.miar').hidden=false}
 const popr=n=>`<div class="kor"><button data-s="mn" aria-label="Jedno mniej">−</button>${n?`<b class="ile num">${ile}</b>`:''}<button data-s="wi" aria-label="Jedno więcej">+</button><span>${esc(wp?.tekst||(o.proba?'To tylko próba, nic się nie wpisuje.':'Nic nie wpisuję. Jeśli seria była dobra, dodaj powtórzenia.'))}</span></div>`;
 function wynik(k){tryb='wynik';$('.miar').hidden=true;$('.cel').textContent='';wk=k;wp=null;const n=ile=k.ok,od=k.zwolnil>.25&&k.zwolnil<1.5?`Ostatnie powtórzenie o ${Math.round(k.zwolnil*100)}% wolniejsze niż poprzednie.`:'';
  if(n)wp=o.naSerie?.(n,k)||null;if(S&&o.teraz){S.teraz=o.teraz()||null;S.nowa()}
  D.innerHTML=`<div class="prot"><b class="liczba num">${n}</b><span><i style="font-style:normal">${bezN(pl(n,'powtórzenie','powtórzenia','powtórzeń'))}</i><br>${k.zle?`${pl(k.zle,'połówka','połówki','połówek')} poza protokołem`:'bez połówek'}</span></div><div class="rzad"></div>${popr()}${od?`<p class="mal" style="margin:0 0 12px">${od}</p>`:''}<div class="bt">${zr==='film'?wybor('Następny film'):''}<button class="${zr==='film'?'gl':''}" data-s="fin">${o.proba?'Gotowe':'Wróć do treningu'}</button></div>`;
  rzad(k.powt);DZ.koniec();mow(n?`${LICZ[n]||n}. ${wp?.wpisane?'Zapisane.':''}`:'Nic nie zaliczam.');
  if(zr==='aparat'){koniecP=Date.now()+(wp?.przerwa||90)*1e3;zaraz()}}
 const zaraz=()=>{clearTimeout(ost);ost=setTimeout(()=>tryb==='wynik'&&przerwa(),4500)};
 function przerwa(){tryb='przerwa';tasma('Przerwa');$('.cel').textContent='';$('.miar').hidden=true;D.innerHTML=`<b class="odl num"></b><p>${esc(wp?.nast||'Następna seria: po prostu zacznij.')}</p>${popr(1)}<div class="bt"><button data-s="fin">${o.proba?'Gotowe':'Wróć do treningu'}</button></div>`;odlicz()}
 const odlicz=()=>{const e=$('.odl');if(!e)return;const s=(koniecP-Date.now())/1e3;e.textContent=s>0?czas(Math.ceil(s)):'Jazda';if(s<=0&&koniecP){koniecP=0;DZ.widze();mow('Koniec przerwy.')}};
 function zmien(n){ile=Math.max(0,n);if(wk){if(wp)Object.assign(wp,o.naZmiane?.(ile));else if(ile)wp=o.naSerie?.(ile,wk)||null}
  const l=$('.prot .liczba')||$('.ile');if(l)l.textContent=ile;const w=$('.prot i');if(w)w.textContent=bezN(pl(ile,'powtórzenie','powtórzenia','powtórzeń'));const t=$('.kor span');if(t&&wp)t.textContent=wp.tekst;if(tryb==='wynik'&&zr==='aparat')zaraz()}
 // co: 'siec' (przerwane pobieranie), 'aparat' (bez zgody albo bez aparatu), 'sprzet' (telefon nie daje rady), 'film'
 function blad(co,t,p){tryb='blad';nr++;stopS();clearTimeout(ost);tasma('');$('.cel').textContent='';$('.miar').hidden=true;$('[data-s=ob]').hidden=true;lm=null;rysuj();
  D.innerHTML=`<h1 style="font-size:min(13vw,66px)">${t}</h1><p role="alert">${p}</p><div class="bt">${co==='siec'?'<button class="gl" data-s="jesz">Spróbuj jeszcze raz</button>':co==='aparat'?'<button data-s="ap">Spróbuj jeszcze raz</button>'+wybor('Nagraj serię','gl'):co==='film'?wybor('Wybierz film','gl'):co==='wolno'?wybor('Nagraj serię','gl'):''}<button data-s="x">Zamknij</button></div>`}
 const nieRusza=e=>e&&e.siec?blad('siec','Nie pobrane',`Sędzia za pierwszym razem pobiera ${MB} MB, potem działa bez internetu. Sprawdź połączenie. Serie wpiszesz jak zawsze.`):blad('sprzet','Nie ruszy tutaj','Ten telefon albo przeglądarka nie daje rady z Sędzią. Serie wpiszesz jak zawsze, a przy iPhonie pomaga aktualizacja systemu.');
 /* ---------- źródła obrazu ---------- */
 const stopS=()=>{strum?.getTracks().forEach(t=>t.stop());strum=null;V.srcObject=null};
 const czuwaL=async()=>{try{blokada=await navigator.wakeLock.request('screen');if(!zyje)blokada.release()}catch(e){}}; // ekran nie może zgasnąć w połowie serii
 let jest=true; // pliki są już pobrane: bez paska, bo wczytanie z pamięci trwa chwilę
 async function wczytaj(){const j=++nr;pobieram();try{jest=await wPamieci();if(!jest&&navigator.onLine===false)throw Object.assign(new Error('bez internetu'),{siec:1});const m=await przygotuj(postep);if(!zyje)return zwolnij();L=m}catch(e){if(zyje&&j===nr)nieRusza(e);return false}return zyje&&j===nr}
 async function aparat(){dz();mow(' ');DZ.widze();stopS();V.pause();V.removeAttribute('src');V.load();clearTimeout(ost);film0=null;pomiar=[];zlych=0;const j=++nr;tryb='pobieram';tasma('');$('.cel').textContent='';D.innerHTML='<p role="status">Włączam aparat…</p>';
  if(!navigator.mediaDevices?.getUserMedia)return blad('aparat','Bez aparatu','Ta przeglądarka nie daje Szlifowi aparatu. Nagraj serię i wybierz film.');
  let s;try{s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:twarz,width:{ideal:720},height:{ideal:1280},frameRate:{ideal:30}}})}
  catch(e){if(zyje&&j===nr)e.name==='NotAllowedError'||e.name==='SecurityError'?blad('aparat','Brak zgody','Szlif nie dostał zgody na aparat. Włącz ją w ustawieniach telefonu albo przeglądarki. Możesz też nagrać serię i wybrać film.'):blad('aparat','Bez aparatu','Aparat się nie włączył, może używa go inna aplikacja. Możesz też nagrać serię i wybrać film.');return}
  if(!zyje||j!==nr)return s.getTracks().forEach(t=>t.stop());
  strum=s;zr='aparat';V.srcObject=s;V.muted=true;V.play().catch(()=>{});E.classList.toggle('lustro',twarz==='user');$('[data-s=ob]').hidden=false;czuwaL();o.naStart?.();
  if(await wczytaj()){nowyS();szukam()}}
 async function film(f){if(!f)return;dz();mow(' ');stopS();clearTimeout(ost);if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(film0=f);zr='film';pomiar=[];zlych=0;E.classList.remove('lustro');$('[data-s=ob]').hidden=true;tasma('');$('.cel').textContent='';V.muted=true;V.src=url;V.load();
  if(!await wczytaj())return;nowyS();tasma(nazwa());podpis();tryb='szukam';D.innerHTML='<p role="status">Oglądam…</p>';V.currentTime=0;co=170;og=0;V.playbackRate=.36; // rusza powoli: pierwsze klatki model liczy najdłużej, a film nie może mu wtedy uciec z pierwszym powtórzeniem
  V.play().catch(()=>{if(tryb==='szukam')D.innerHTML='<div class="bt"><button class="gl" data-s="graj">Obejrzyj serię</button></div>'})}
 V.addEventListener('ended',()=>{if(zr!=='film'||tryb==='blad')return;if(S?.seria.length)zdarz([S.zamknij(V.currentTime)]);else if(!/wynik/.test(tryb))blad('film','Nic nie widzę','Na filmie nie widać całej postaci albo pełnego powtórzenia. Telefon musi widzieć Cię od stóp do głów.')});
 V.addEventListener('error',()=>{if(zr==='film'&&V.getAttribute('src'))blad('film','Nie otworzę','Ta przeglądarka nie odtwarza tego filmu.')});
 /* ---------- zdarzenia sędziego ---------- */
 function zdarz(Z){for(const e of Z){
  if(e.typ==='widze'&&tryb==='szukam'){gotow();DZ.widze();mow('Widzę Cię. Zaczynaj.')}
  if(e.typ==='niewidze'&&tryb==='gotow')szukam();
  if(e.typ==='ruch'){tasma(RUCHY[e.ruch].n);$('.cel').textContent=o.celDla?.(e.ruch)||''}
  if(e.typ==='powt'){if(tryb==='wynik')continue;if(tryb!=='liczy'){tasma(nazwa());podpis();licze()}
   const sw=$('.sw');sw.className='sw '+(e.ok?'dob':'zly');clearTimeout(sw.t);sw.t=setTimeout(()=>{sw.className='sw'},900);
   rzad(S.seria);
   const b=$('.liczba');b.textContent=e.nr;
   if(e.ok){b.classList.remove('bum');b.offsetWidth;b.classList.add('bum');E.classList.remove('blysk');E.offsetWidth;E.classList.add('blysk');werdykt('');DZ.dobre();mow(LICZ[e.nr]||String(e.nr),1)}
   else{const z=RUCHY[e.ruch].zle,t=z[(e.zle-1)%z.length];werdykt(t);DZ.zle();mow(t,1)}}
  if(e.typ==='koniec'){if(!e.ok&&!e.zle)continue;if(zr==='aparat'&&e.ok+e.zle<2&&e.t!==pt){if(koniecP>0)przerwa();else gotow();continue} // jeden ruch to siadanie albo zdejmowanie sztangi ze stojaków, nie seria
   if(tryb==='liczy')wynik(e)}}}
 /* ---------- rysowanie ---------- */
 const poz=()=>{const w=E.clientWidth,h=E.clientHeight,vw=V.videoWidth||9,vh=V.videoHeight||16,wide=vw/vh>w/h*1.5||w/h>vw/vh*1.5; // za duża różnica kształtu: cały kadr z czarnymi bokami zamiast obciętej postaci
  E.classList.toggle('waski',wide);const k=(wide?Math.min:Math.max)(w/vw,h/vh);return{w,h,sx:vw*k,sy:vh*k,x:(w-vw*k)/2,y:(h-vh*k)/2}};
 function rysuj(){const p=poz(),d=Math.min(2,devicePixelRatio||1);if(C.width!==Math.round(p.w*d)||C.height!==Math.round(p.h*d)){C.width=Math.round(p.w*d);C.height=Math.round(p.h*d)}X.setTransform(d,0,0,d,0,0);X.clearRect(0,0,p.w,p.h);
  if(!lm||tryb==='przerwa')return;const q=i=>[p.x+lm[i].x*p.sx,p.y+lm[i].y*p.sy],g=Math.max(4,Math.hypot(q(11)[0]-q(24)[0],q(11)[1]-q(24)[1])*.045);X.lineCap='round';
  for(const [kol,gr] of [['#000',g*2.1],['#fff',g]]){X.strokeStyle=kol;X.lineWidth=gr;X.beginPath();for(const[a,b]of KOSCI){if(Math.min(lm[a].visibility??1,lm[b].visibility??1)<.35)continue;X.moveTo(...q(a));X.lineTo(...q(b))}X.stroke()}
  for(const i of [11,12,13,14,15,16,23,24,25,26,27,28]){if((lm[i].visibility??1)<.35)continue;X.beginPath();X.arc(...q(i),g*1.05,0,7);X.fillStyle='#000';X.fill();X.lineWidth=g*.5;X.strokeStyle='#fff';X.stroke()}
  const r=S?.ruch;if((r==='przysiad'||r==='drazek')&&(tryb==='liczy'||tryb==='gotow')){const pel=S.postep()>=1,l=r==='przysiad'?[25,26]:[15,16],y=(q(l[0])[1]+q(l[1])[1])/2,x=(q(23)[0]+q(24)[0])/2,s=Math.abs(q(11)[1]-q(23)[1])*1.35+30;
   for(const[kol,gr]of[['#000',7],['#fff',3.5]]){X.setLineDash(pel?[]:[12,11]);X.lineCap='butt';X.strokeStyle=kol;X.lineWidth=gr;X.beginPath();X.moveTo(x-s,y);X.lineTo(x+s,y);X.stroke()}X.setLineDash([])}}
 let og=0,co=170;
 function klatka(){if(!zyje)return;requestAnimationFrame(klatka);if(tryb==='przerwa')odlicz();
  if(!L||!S||!/szukam|gotow|liczy|wynik|przerwa/.test(tryb)||!V.videoWidth||V.readyState<2)return;const t=zr==='aparat'?performance.now()/1e3:V.currentTime;if(t===pt)return;if(zr==='film'&&V.paused&&!V.ended)return;pt=t;
  const k=480/Math.max(V.videoWidth,V.videoHeight),w=Math.round(V.videoWidth*k),h=Math.round(V.videoHeight*k);if(mal.width!==w||mal.height!==h){mal.width=w;mal.height=h}mx.drawImage(V,0,0,w,h);
  const t0=performance.now();let r;try{r=L.widzi(mal,zr==='film'?t:undefined);zlych=0}catch(e){if(++zlych>9)nieRusza(e);return}
  pomiar.push(performance.now()-t0);if(pomiar.length>60)pomiar.shift();lm=r.landmarks[0]||null;
  if(zr==='film'){const n=performance.now();if(n-og<1500)co+=(n-og-co)*.15;og=n;const v=Math.max(.1,Math.min(1,62/co));if(Math.abs(Math.log(V.playbackRate/v))>.15)V.playbackRate=v} // słabszy telefon ogląda film wolniej, ale widzi ok. 16 klatek na sekundę ruchu: przy rzadszych gubił dół powtórzenia na granicy głębokości
  else if(pomiar.length===15&&pomiar.slice(3).sort((a,b)=>a-b)[6]>WOLNO)return blad('wolno','Za wolno','Ten telefon nie nadąża z liczeniem na żywo. Nagraj serię i wybierz film, wtedy liczy bez pośpiechu.');
  if(lm){const P=lm.map(p=>[p.x*w,p.y*h]),y=P.map(p=>p[1]);slad.push({t,P,wys:Math.max(...y)-Math.min(...y)});while(slad[0].t<t-20||slad[0].t>t)slad.shift()}
  zdarz(S.krok(t,lm,r.worldLandmarks[0]||null,w/h));
  if(tryb==='liczy'){const v=Math.min(1.3,S.postep());$('.miar i').style.height=v/1.3*100+'%';$('.miar').classList.toggle('pelne',v>=1)}
  if(tryb!=='blad')rysuj()}
 E.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const a=b.dataset.s;
  if(a==='x'&&tryb==='liczy'&&S.seria.some(x=>x.ok))return zdarz([S.zamknij(pt)]); // krzyżyk w trakcie serii kończy serię, a nie wyrzuca jej
  if(a==='x'||a==='fin')return zamknij();if(a==='ap')return aparat();if(a==='ob'){twarz=twarz==='user'?'environment':'user';return aparat()}
  if(a==='gl'){glosno=!glosno;glos();if(!glosno)try{speechSynthesis.cancel()}catch(e){}return}
  if(a==='graj')return V.play();if(a==='jesz')return film0?film(film0):aparat();
  if(a==='mn'||a==='wi')zmien(ile+(a==='wi'?1:-1))});
 E.addEventListener('keydown',e=>{if(e.key==='Escape')$('[data-s=x]').click()});
 E.addEventListener('change',e=>{if(e.target.type==='file')film(e.target.files[0])});
 const wrocil=()=>{if(document.visibilityState!=='visible'||zr!=='aparat'||!strum)return;if(strum.getVideoTracks()[0]?.readyState!=='live')return aparat();V.play().catch(()=>{});czuwaL()};document.addEventListener('visibilitychange',wrocil);
 function zamknij(){if(!zyje)return;zyje=0;document.removeEventListener('visibilitychange',wrocil);clearTimeout(ost);clearTimeout(wt);stopS();V.pause();if(url)URL.revokeObjectURL(url);try{blokada?.release();window.speechSynthesis?.cancel()}catch(e){}E.remove();document.documentElement.style.overflow=przew;zwolnij();o.naKoniec?.()}
 if(o.znam)aparat();else start();requestAnimationFrame(klatka);
 return{E,zamknij,film,stan:()=>({tryb,zr,ile,S,ms:pomiar.slice().sort((a,b)=>a-b)[pomiar.length>>1]})}}
