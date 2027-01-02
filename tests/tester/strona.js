// Część testera, która działa w środku strony: lista rzeczy do stuknięcia, odcisk ekranu i pomiar niewygód.
module.exports=()=>{
  const $=s=>document.querySelector(s),sheetOn=()=>$('#shade')&&$('#shade').classList.contains('on');
  const KOMUNIKAT='komunikat na dole ekranu',T=window.__T={toasts:0,klik:0,dotyk:0,prz:0,wolne:[]};
  addEventListener('DOMContentLoaded',()=>{const t=$('#toast span');if(t)new MutationObserver(()=>T.toasts++).observe(t,{childList:true,characterData:true,subtree:true})});addEventListener('click',()=>T.klik++,true);
  // po prawdziwym dotyku kliknięcie przychodzi z opóźnieniem, a po odwołanym wcale: czekaj, aż wiadomo, które z dwojga
  addEventListener('touchstart',e=>{T.prz=0;__Z.czekaj(0).then(()=>{if(e.defaultPrevented)T.prz=1})},{capture:true,passive:true});addEventListener('touchend',e=>{__Z.czekaj(0).then(()=>{if(e.defaultPrevented)T.prz=1;T.dotyk++})},{capture:true,passive:true});
  T.poDotyku=async([k,d])=>{for(let i=0;i<250&&!(T.dotyk>d&&(T.prz||T.klik>k));i++)await __Z.czekaj(4)};
  try{new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(e.name==='click'){const el=e.target&&e.target.closest&&e.target.closest(ACT);T.wolne.push([Math.round(e.processingEnd-e.processingStart),el?sig(el):'',el?txt(el).slice(0,40):''])}})).observe({type:'event',durationThreshold:200})}catch(e){} // sama praca aplikacji po stuknięciu, bez czekania na wolny procesor i na narysowanie klatki
  T.jest=()=>!!$('#v')&&$('#v').children.length>0; // aplikacja stoi na ekranie
  T.kreci=()=>[...document.querySelectorAll('.spin')].some(vis); // coś się jeszcze wczytuje
  const txt=el=>(el.getAttribute('aria-label')||el.innerText||el.value||el.placeholder||'').replace(/\s+/g,' ').trim();
  const vis=el=>{if(el.checkVisibility&&!el.checkVisibility())return false; // zwinięte „details” ma wymiary, choć go nie widać
    const r=el.getBoundingClientRect(),c=getComputedStyle(el);return r.width>0&&r.height>0&&c.visibility!=='hidden'&&c.display!=='none'&&+c.opacity>.05};
  const root=()=>$('#sdz')||$('#zeg')||(sheetOn()?$('#sheet'):document.body); // #sdz: ekran Sędziego, #zeg: zegar przerwy, przykrywają wszystko
  const ACT='button,[data-a],a[href],select,input,textarea,summary,.rg,pas-n:not(.nbp)';
  const list=()=>[...root().querySelectorAll(ACT)].filter(el=>!el.disabled&&vis(el)&&!(el.type==='range')&&!(el.closest('#toast')&&!$('#toast').classList.contains('on')));
  const sig=el=>el.dataset.a?`[${el.dataset.a}]`:el.id?'#'+el.id:el.dataset.f?`[seria ${el.dataset.f}]`:el.tagName.toLowerCase()+(typeof el.className==='string'&&el.className?'.'+el.className.trim().split(/\s+/)[0]:'');
  // Tytuł arkusza, który jest w kodzie („Ustawienia”, „Zamień: …”), to nazwa ekranu. Tytuł z nazwy produktu, posiłku albo ćwiczenia nie: „Jajko” i „Pizza” to ten sam arkusz porcji i sprawdza się go raz.
  const tytul=t=>{const K=window.__TYT||{cale:[],poczatki:[]},a=t.split(':')[0].trim(),b=a.replace(/ \d.*$/,'');if(/ \d+ z \d+$/.test(a))return'jedno po drugim';for(const x of[a,b])if(K.cale.includes(x))return x;const c=K.poczatki.filter(x=>t.startsWith(x)).sort((x,y)=>y.length-x.length)[0];if(c)return c.replace(/:? ?$/,'');
    const G=[['#q','Dodaj'],['[data-a=savePortion]','Porcja'],['[data-a=stTal]','Stół'],['[data-a=exSwap]','Ćwiczenie']].find(([s])=>$('#sheet').querySelector(s));if(G)return G[1];const e=$('#sheet').querySelector('.btn[data-a]:not([data-a=close]),[data-a]:not([data-a=close])');return e?sig(e):'inny'};
  T.ekran=()=>{const h=$('#sheet .top h2');if($('#sdz'))return'Sędzia';if($('#zeg'))return'Zegar przerwy';if(sheetOn())return'Arkusz: '+(h&&h.textContent.trim()?tytul(h.textContent.trim()):$('#sheet .wel')?'Powitanie':'bez tytułu');
    const h1=$('#v h1');if(h1&&!h1.children.length)return h1.textContent.trim()+(document.querySelector('.set')?' (w trakcie)':''); // „Kalendarz” stoi pod zakładką „Dieta”, a sama Dieta i trening mają w tytule dzień albo zegar
    const t=$('#nav [aria-current=true]')||h1;return(t?t.textContent.trim():'?')+(document.querySelector('.set')?' (w trakcie)':'')};
  T.lista=()=>list().map((el,i)=>({i,a:el.dataset.a||'',s:el.dataset.s||'',tag:el.tagName,type:el.type||'',id:el.id||'',f:el.dataset.f||'',mode:el.inputMode||'',ro:!!el.readOnly,sig:sig(el),txt:txt(el).slice(0,60),
    on:el.getAttribute('aria-pressed')==='true'||el.getAttribute('aria-current')==='true',uchwyt:getComputedStyle(el).touchAction==='none',ext:el.tagName==='A'}));
  T.ruszona=null;
  const pod=(x,y)=>{const h=document.elementFromPoint(x,y),n=h&&h.closest('hs-n'),c=h&&h.closest('.nbp');return n?n.previousElementSibling:c?c.dataset.t?$('#'+c.dataset.t):$(`[data-ew="${c.dataset.f}"]`):h}; // niewidoczny przełącznik na przycisku oddaje mu stuknięcie, a przezroczysty chwyt na liczbie swojemu polu
  const glowny=()=>[...root().querySelectorAll('.btn.wide:not(.ghost):not(.sec2),.btn[data-a^=save],.btn[data-a$=Save]')].find(vis);
  // przy otwartej klawiaturze pole z kursorem i zapis mają być nad nią
  T.nadKlawiatura=()=>{const k=$('#klaw'),a=document.activeElement,out=[];if(!k||!sheetOn()||!a||!a.closest('#sheet'))return out;const dol=k.getBoundingClientRect().top,q=a.getBoundingClientRect(),h=pod(q.left+Math.min(20,q.width/2),q.top+Math.min(24,q.height/2)),b=glowny();
    if(h!==a)out.push({el:sig(a),opis:`„${txt(a).slice(0,30)}”: przy pisaniu pola nie widać, na wierzchu ${h?sig(h.closest('[data-a]')||h):'nic'}`});if(b){const r=b.getBoundingClientRect();if(r.top+r.height*.7>dol)out.push({el:sig(b),opis:`„${txt(b).slice(0,30)}”: przy pisaniu trzeba schować klawiaturę albo przewinąć ${Math.round(r.bottom-dol)} px`})}return out};
  // przewija do elementu i oddaje punkt, w który trafi palec; zaslania: co leży na wierzchu
  T.cel=i=>{const el=i==null?T.ruszona:list()[i];if(!el||!el.isConnected)return null;T.ruszona=el;let zaslania='';if(window.__Z)__Z.konce(); // arkusz, którego część doszła dopiero przed chwilą, jeszcze wjeżdża
    const sc=sheetOn()?$('#sheet'):document.scrollingElement;
    for(const block of['center','start','end',-90,-180,90,180]){if(typeof block==='string')el.scrollIntoView({block,behavior:'instant'});else{el.scrollIntoView({block:'center',behavior:'instant'});sc.scrollTop+=block}const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=pod(x,y);
      if(h&&(el.contains(h)||h.closest('.wh')&&el.dataset.f===h.closest('.wh').dataset.w&&el.closest('.set')===h.closest('.set')||h.contains(el)&&h.closest(ACT)===el.closest(ACT)||(h.closest('label')&&h.closest('label').contains(el))))return{x,y,zaslania:''};zaslania=!h?'krawędź ekranu':h.id==='klaw'?'klawiatura':h.closest('#toast')?KOMUNIKAT:h.closest('#rest')?'pasek przerwy':h.closest('#nav')?'dolny pasek':sig(h)}
    const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,zaslania}};
  // „mniej” przy najmniejszej wartości nic nie robi i to jest w porządku: poznać to po tym, że „więcej” działa (stan wraca na miejsce)
  T.naGranicy=()=>{const e=T.ruszona,s=e&&e.isConnected&&e.dataset.a==='nstep'&&e.dataset,o=s&&document.querySelector(`[data-a=nstep][data-t="${s.t}"][data-n="${-s.n}"]`),i=s&&$('#'+s.t);if(!o||!i)return false;const v=i.value;o.click();const ok=i.value!==v;if(ok)e.click();return ok};
  const skrot=t=>{let h=5381;for(let i=0;i<t.length;i++)h=h*33^t.charCodeAt(i);return h>>>0};
  T.odcisk=()=>skrot([($('#sdz')||'').innerHTML,$('#v').innerHTML,$('#sheet').innerHTML,$('#rest').className+$('#rest').hidden,sheetOn(),T.toasts,scrollY>>3,$('#sheet').scrollTop>>3,document.activeElement&&sig(document.activeElement),
    [...document.querySelectorAll('input,select,textarea')].map(e=>e.value).join('|'),[...document.querySelectorAll('details')].map(d=>d.open).join(),localStorage['fit.rest'],...['fit.v1','fit.z'].map(k=>(localStorage[k]||'').replace(/"savedAt":\d+/,''))].join('¦'));
  T.bezKursora=()=>{const a=document.activeElement;if(a&&a!==document.body)a.blur();return T.odcisk()}; // przed drugą próbą: „Podaj nazwę” wraca kursorem do pustego pola i to też jest reakcja
  T.toast=()=>({n:T.toasts,on:$('#toast').classList.contains('on'),txt:$('#toast span').textContent,cofnij:!$('#toast button').hidden&&/^(Cofnij|Undo)$/.test($('#toast button').textContent.trim())});
  // komunikat przepuszcza stuknięcia do tego, co jest pod nim: palec w jego napis trafia w tę rzecz
  T.podKomunikatem=()=>{const s=$('#toast.on span');if(!s)return null;const r=s.getBoundingClientRect(),x=(r.left+r.right)/2,y=(r.top+r.bottom)/2,h=document.elementFromPoint(x,y),b=h&&h.closest('[data-a]');return b&&!b.closest('#toast,#nav')?{k:klucz(b),txt:txt(b).slice(0,40),x,y}:null};
  T.zlyTekst=()=>{const w=document.createTreeWalker(root(),NodeFilter.SHOW_TEXT),out=[];while(w.nextNode()){const n=w.currentNode,p=n.parentElement;if(!p||p.closest('script,style,option,.lic')||!vis(p))continue;
    const m=n.data.match(/\bNaN\b|\bundefined\b|\bnull\b|\bInfinity\b|\[object |Invalid Date/);if(m)out.push({el:sig(p.closest(ACT)||p),txt:n.data.trim().slice(0,80),co:m[0]})}return out};

  // ---- ekran po ekranie (ekrany.js): stuka sama strona, bo palec z zewnątrz spóźnia się na zajętym komputerze ----
  // nazwa rzeczy do stuknięcia bez numeru wiersza: każdy produkt na liście to jeden i ten sam przycisk „pick”, a „settings s=dane” i „settings s=info” to dwa różne
  const slowo=v=>/^-\d/.test(v)||/^[a-ząćęłńóśźż][^\d]*$/.test(v)&&v.length<14; // nazwy własne („Basen”, „Karp”) piszą się wielką literą i też są tylko wierszami
  const klucz=el=>{const d=el.dataset,n=d.a||(el.id?'#'+el.id:el.tagName.toLowerCase()+(typeof el.className==='string'&&el.className.trim()?'.'+el.className.trim().split(/\s+/)[0]:''));return[n,...Object.keys(d).filter(k=>k==='id'?d.id==='cardio':k!=='a'&&(slowo(d[k])||k==='v'&&/^[a-z]\d$/.test(d[k])||k==='v'&&el.closest('.btns')||d[k].length<4&&el.closest('[role=group]'))).sort().map(k=>k+'='+(k==='v'&&/^[a-z]\d$/.test(d[k])?d[k][0]:d[k]))].join(' ')}; // „v=p0”, „v=p1”: ten sam przycisk przy innej rzeczy, „v=t0” już inny
  const typ=el=>el.tagName==='A'?'link':el.tagName==='SELECT'?'wybor':el.tagName==='PAS-N'?'liczba':el.tagName==='PRZ-N'?'wiersz':el.tagName==='TEXTAREA'||el.tagName==='INPUT'&&!/checkbox|radio|file|range/.test(el.type)?'pole':el.type==='file'?'plik':'stuk';
  const wszystko=()=>[...list(),...[...root().querySelectorAll('prz-n')].filter(vis).slice(0,1),...root().querySelectorAll('input[type=file]')];
  T.wez=s=>T.ruszona=[...document.querySelectorAll(s)].find(vis)||null; // pierwsza widoczna rzecz pasująca do selektora CSS
  // „start” („Bez planu”) i „start id” (Start wybranego planu) to na jednym ekranie dwie różne rzeczy
  T.znajdz=k=>{if(k.startsWith('css:'))return T.wez(k.slice(4));const zId=k.endsWith(' id'),q=zId?k.slice(0,-3):k,L=wszystko().filter(el=>klucz(el)===q);return zId?L.find(el=>el.dataset.id):L.find(el=>!el.dataset.id)||L[0]};
  const zapisz=el=>{for(let e=el&&el.parentElement;e;e=e.parentElement){const b=[...e.querySelectorAll('[data-a^=save],[data-a$=Save],[data-a$=Go],[data-a=tick],.btn.wide:not(.ghost):not(.sec2)')].find(vis);if(b)return b}return null}; // przycisk najbliższy polu, który bierze to, co wpisane
  // z każdej grupy przycisków do wyboru, w której nic jeszcze nie jest wybrane, środkowy
  const wybory=W=>{const G=new Map();for(const el of W)if(el.dataset.a&&el.hasAttribute('aria-pressed')){const g=G.get(el.parentElement)||G.set(el.parentElement,new Map()).get(el.parentElement),k=el.dataset.a;g.set(k,[...(g.get(k)||[]),el])}
    return[...G.values()].flatMap(g=>[...g.values()]).filter(L=>L.length>1&&!L.some(e=>e.getAttribute('aria-pressed')==='true')).map(L=>Object.entries(L[L.length-1>>1].dataset).map(([k,v])=>`[data-${k}="${v}"]`).join(''))};
  // pasek na dole, w którym stoją zakładki posiłków albo planów: gdzie się zaczyna, ile ma wysokości i czy któraś zakładka jest wybrana (zwinięty nie ma żadnej)
  T.dol=()=>{let e=document.querySelector('[data-a=dkSel],[data-a=trSel]');while(e&&e!==document.body&&!/fixed|sticky/.test(getComputedStyle(e).position))e=e.parentElement;if(!e||e===document.body)return null;const r=e.getBoundingClientRect();return{g:Math.round(r.top),h:Math.round(r.height),wyb:!!e.querySelector('[aria-pressed=true]')}};
  T.akcje=()=>{const byly=new Set(),L=[],gl=glowny(),gp=T.pole&&zapisz(T.znajdz(T.pole)),W=wszystko(),bezId=new Set(W.filter(el=>!el.dataset.id).map(klucz));for(const el of W){let k=klucz(el);if(el.dataset.id&&bezId.has(k))k+=' id';if(byly.has(k)||el.disabled||typ(el)==='link'||el.readOnly||el.control&&el.control.type==='file')continue;byly.add(k);L.push({k,a:el.dataset.a||'',typ:typ(el),txt:txt(el).slice(0,40),liczba:/numeric|decimal/.test(el.inputMode||''),wl:el.getAttribute('aria-pressed')==='true'||el.getAttribute('aria-current')==='true',gl:el===gl||el===gp,zId:!!el.dataset.id,roz:el.getAttribute('aria-expanded'),uchwyt:getComputedStyle(el).touchAction==='none'})}
    const t=root()===document.body?$('#v').innerText+' '+($('#nav')||'').innerText:root().innerText;return{ekran:T.ekran(),L,wyb:wybory(W),slow:(t.match(/[\p{L}\d]+/gu)||[]).length,wys:+(((sheetOn()?$('#sheet'):document.scrollingElement).scrollHeight)/innerHeight).toFixed(1)}};
  const dotyk=(t,h,x,y)=>{const q=[new Touch({identifier:1,target:h,clientX:x,clientY:y})],k=t==='touchend'?[]:q;return h.dispatchEvent(new TouchEvent(t,{bubbles:true,cancelable:true,composed:true,touches:k,targetTouches:k,changedTouches:q}))};
  // podwójne stuknięcie przy włączonym VoiceOverze (AccessibilityObject::press w WebKicie): początek i koniec dotyku w tej samej chwili na środku rzeczy, bez zdarzeń wskaźnika; gdy strona ich nie zatrzyma, klik z detail 0
  T.czytnik=(x,y)=>{const h=document.elementFromPoint(x,y);if(!h)return;if(!dotyk('touchstart',h,x,y)|!dotyk('touchend',h,x,y))return;const m=n=>h.dispatchEvent(new MouseEvent(n,{bubbles:true,cancelable:true,composed:true,view:window,clientX:x,clientY:y,detail:0}));m('mousedown');m('mouseup');const p=h.closest('input,select,textarea');if(p)p.focus();m('click')};
  const palec=(x,y)=>{const h=document.elementFromPoint(x,y);if(!h)return;const a=dotyk('touchstart',h,x,y),b=dotyk('touchend',h,x,y);if(a&&b)h.dispatchEvent(new PointerEvent('click',{bubbles:true,cancelable:true,composed:true,detail:1,clientX:x,clientY:y,pointerType:'touch'}))};
  const co=(x,y)=>{const h=document.elementFromPoint(x,y),n=h&&h.closest('hs-n'),b=n?n.previousElementSibling:h&&h.closest('[data-a],pas-n,#toast button');return b?{klucz:JSON.stringify(b.dataset)+(Object.entries(b.dataset).some(([k,v])=>k==='id'||k==='k'&&v==='kl'||k!=='a'&&/^[A-ZĄĆĘŁŃÓŚŹŻ].{2}/.test(v))?'':b.getAttribute('aria-label')||b.innerText||''),nazwa:(b.dataset.a||b.dataset.k||'Cofnij')+' „'+(b.innerText||b.getAttribute('aria-label')||'').replace(/\s+/g,' ').slice(0,30)+'”'}:null};
  const cel=async el=>{T.ruszona=el;let c=T.cel();if(c&&c.zaslania==='klawiatura'){document.activeElement.blur();await __Z.idz(120);c=T.cel()}if(c&&c.zaslania===KOMUNIKAT){await __Z.idz(6500);c=T.cel()}await __Z.czekaj(0);return c}; // „Gotowe” na klawiaturze, gdy przycisk jest pod nią; komunikat na dole sam znika
  // raz albo dwa razy w środek; oddaje to, co po pierwszym stuknięciu jest pod palcem, i czy to co innego niż przedtem
  T.stuk=async(k,razy)=>{const el=k?T.znajdz(k):T.ruszona,c=el&&await cel(el);if(!c)return null;if(c.zaslania)return{zaslania:c.zaslania};const{x,y}=c,przed=co(x,y);palec(x,y);await __Z.idz(60);const po=co(x,y);if(razy>1){palec(x,y);await __Z.idz(60)}return{inne:!!po&&!!przed&&po.klucz!==przed.klucz,nazwa:po?po.nazwa:''}};
  T.wpisz=async(k,v)=>{const el=T.znajdz(k);if(!el)return null;T.ruszona=el;T.pole=k;el.scrollIntoView({block:'center',behavior:'instant'});el.focus();await __Z.idz(60);el.value=v;for(const t of['input','change'])el.dispatchEvent(new Event(t,{bubbles:true}));await __Z.idz(60);if(document.activeElement)document.activeElement.blur();return{}};
  T.wybierz=async(k,i)=>{const el=T.znajdz(k);if(!el)return null;T.ruszona=el;el.selectedIndex=i%el.options.length;el.dispatchEvent(new Event('change',{bubbles:true}));return{}};
  T.ciag=async(k,dx)=>{const el=k?T.znajdz(k):T.ruszona,c=el&&await cel(el);if(!c)return null;const h=document.elementFromPoint(c.x,c.y);if(!h)return null;dotyk('touchstart',h,c.x,c.y);for(const d of[.3,.6,1,1]){await __Z.idz(16);dotyk('touchmove',h,c.x+dx*d,c.y)}await __Z.idz(120);dotyk('touchend',h,c.x+dx,c.y);return{}};
  // główny przycisk najbliżej pola: zapis formularza albo ptaszek serii
  T.zatwierdz=k=>{const b=zapisz(T.znajdz(k)||T.ruszona);if(!b)return null;T.ruszona=b;return klucz(b)};
  // przycisk przyklejony do ekranu (pulpit, pasek przerwy, arkusz bez przewijania), na którym leży komunikat z „Cofnij” (6 s): trzeba czekać, aż zniknie. Krótkie komunikaty (2,6 s) i przyciski, które i tak zasłania arkusz, się nie liczą
  T.zakrywa=()=>{const t=$('#toast.on'),cofa=t&&t.querySelector('button');if(!cofa||cofa.hidden)return null;const r=t.getBoundingClientRect(),podNim=(el,x,y)=>{t.style.visibility='hidden';const h=document.elementFromPoint(x,y);t.style.visibility='';return el.contains(h)},stoi=el=>{for(let e=el.parentElement;e&&e!==document.body;e=e.parentElement){const c=getComputedStyle(e);if(/auto|scroll/.test(c.overflowY)&&e.scrollHeight>e.clientHeight+1)return false;if(c.position==='fixed')return true}return false};
    const b=[...document.querySelectorAll(ACT)].find(el=>{if(el.disabled||el.closest('#toast')||!vis(el)||!stoi(el))return false;const q=el.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,h=document.elementFromPoint(x,y);return x>r.left&&x<r.right&&y>r.top&&y<r.bottom&&!!h&&!!h.closest('#toast')&&podNim(el,x,y)});return b?{k:klucz(b),txt:txt(b).slice(0,40)}:null};
  T.cofnij=async()=>{const b=$('#toast button');T.ruszona=b;if(!b||b.hidden||!$('#toast').classList.contains('on'))return null;await __Z.idz(400);return T.stuk('',1)};

  // ---- niewygody ----
  const rgb=s=>{const m=s.match(/[\d.]+/g);return m?m.map(Number):[0,0,0,0]},lum=c=>{const f=c.slice(0,3).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*f[0]+.7152*f[1]+.0722*f[2]};
  // tło i przezroczystość razem z rodzicami, zapamiętane na czas jednego pomiaru
  let tla=new Map(),prz=new Map();const razem=(M,el,f)=>{if(!M.has(el))M.set(el,f(el));return M.get(el)};
  const tlo=el=>!el?[255,255,255]:razem(tla,el,e=>{const c=getComputedStyle(e);if(c.backgroundImage!=='none')return null;const b=rgb(c.backgroundColor);if(b.length<4||b[3]===1)return b;return b[3]>0?null:tlo(e.parentElement)});
  const przezr=el=>!el?1:razem(prz,el,e=>+getComputedStyle(e).opacity*przezr(e.parentElement));
  // rozmiar pola dotyku mierzony palcem: jak daleko od środka stuknięcie nadal trafia w ten element
  const pole=el=>{const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,hit=(x,y)=>{const h=pod(x,y);return h&&(el.contains(h)||(h.closest('label')&&h.closest('label').control===el))};
    if(!hit(cx,cy))return null;if(r.width>=43&&r.height>=43)return{w:r.width,h:r.height};const go=(dx,dy,max)=>{let n=0;while(n<max&&hit(cx+dx*(n+1),cy+dy*(n+1)))n++;return n};
    return{w:Math.max(r.width,go(-1,0,24)+go(1,0,24)+1),h:Math.max(r.height,go(0,-1,24)+go(0,1,24)+1)}};
  T.zaznacz=[];
  // komunikat na dole zaraz zniknie, więc nie zabiera miejsca przyciskom pod nim; jego własny przycisk mierzy się osobno
  const przepusc=(kom,v)=>[kom,...kom.querySelectorAll('button')].forEach(e=>{e.style.pointerEvents=v});
  T.niewygody=()=>{const kom=$('#toast');if(!kom)return mierz();przepusc(kom,'none');try{return mierz()}finally{przepusc(kom,'')}};
  // zanim ktokolwiek przewinie: przycisk pod zegarem i wyspą, albo ekran, który wygląda na cały, a coś stoi jeszcze pod pulpitem (dłuższa strona, wiersz ucięty w połowie albo strona już przewinięta same pokazują, że jest dalej)
  T.naPierwszyRzut=()=>{const kom=$('#toast');if(!kom)return rzut();przepusc(kom,'none');try{return rzut()}finally{przepusc(kom,'')}}; // to, co leży pod komunikatem, za 6 s widać samo
  const rzut=()=>{const out=[],H=innerHeight,on=sheetOn(),sc=on?$('#sheet'):document.scrollingElement,top0=sc.scrollTop,add=(regula,el,opis)=>{T.zaznacz.push(el);out.push({regula,el:sig(el),txt:txt(el).slice(0,50),opis,n:T.zaznacz.length-1})};T.zaznacz=[];sc.scrollTop=0;
    const klei=h=>{for(let e=h;e&&e!==document.body;e=e.parentElement)if(/fixed|sticky/.test(getComputedStyle(e).position))return e;return null},dalej=sc.scrollHeight-sc.clientHeight,
      przeciete=k=>{const g=k===true?H:k.getBoundingClientRect().top;return[...$('#v').querySelectorAll('button,p,b,span,[data-a]')].some(e=>{if(!vis(e)||klei(e))return false;const r=e.getBoundingClientRect();return r.bottom>g+6&&g-r.top>r.height*.4})||[...$('#v').querySelectorAll('.card,button')].some(e=>{if(!vis(e)||klei(e)||parseFloat(getComputedStyle(e).borderTopWidth)<1.5)return false;const r=e.getBoundingClientRect();return r.bottom>g+6&&g-r.top>12})}; // wiersz ucięty w połowie albo ramka bez dolnej krawędzi pokazuje, że lista idzie dalej
    for(const el of list()){if(el.closest('#toast'))continue;const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
      if(y>0&&y<(T.zegar||0))add('pod-zegarem',el,`środek ${Math.round(y)} px od góry, a zegar i wyspa mają ${T.zegar} px`);
      else if(!on&&top0<3&&dalej>2&&dalej<=160&&y>H/2&&!klei(el)){const k=y<H?klei(pod(x,y)):true;if(k&&(k===true||!k.contains(el))){if(!przeciete(k))add('schowane-pod-pulpitem',el,`ekran wygląda na cały, a przewija się o ${Math.round(dalej)} px`);break}}}
    sc.scrollTop=top0;return out};
  const mierz=()=>{const out=[],W=innerWidth,H=innerHeight,add=(regula,el,opis)=>{T.zaznacz.push(el);out.push({regula,el:sig(el),txt:txt(el).slice(0,50),opis,n:T.zaznacz.length-1})};T.zaznacz=[];tla=new Map();prz=new Map();
    const sc=sheetOn()?$('#sheet'):document.scrollingElement,top0=sc.scrollTop;
    // główny przycisk pola formularza pod krawędzią ekranu
    if(sheetOn()&&root().querySelector('input:not([type=search]):not([type=file])')){sc.scrollTop=0;const b=glowny(),r=b&&b.getBoundingClientRect();if(b&&r.bottom>H+r.height/3)add('przycisk-pod-krawedzia',b,`trzeba przewinąć ${Math.round(r.bottom-H)} px, żeby go zobaczyć`)}
    // wybrana zakładka ma być widoczna od razu, bez przesuwania rzędu
    for(const el of root().querySelectorAll('[aria-pressed=true],[aria-current=true]')){const r=el.getBoundingClientRect();if(vis(el)&&(r.right>W+1||r.left<-1))add('wychodzi-poza-ekran',el,`wybrane, a ${Math.round(Math.max(r.right-W,-r.left))} px jest za krawędzią`)}
    if(sc.scrollHeight>H*5)add('dlugie-przewijanie',sheetOn()?$('#sheet .top')||sc:$('#v').firstElementChild,`${(sc.scrollHeight/H).toFixed(1)} ekranu przewijania`);
    for(const el of list()){el.scrollIntoView({block:'center',behavior:'instant'});const kom=el.closest('#toast');if(kom)przepusc(kom,'');const p=pole(el),c=getComputedStyle(el),input=/INPUT|SELECT|TEXTAREA/.test(el.tagName);
      if(p&&el.tagName!=='A'){const m=Math.min(p.w,p.h);if(m<43){add(m<36?'bardzo-maly-przycisk':'maly-przycisk',el,`${Math.round(p.w)}×${Math.round(p.h)} px`);
        const g=el.closest('.chips,.mrr,#toast');if(g&&m>=36)out[out.length-1].el=g.id?'#'+g.id:'.'+g.className.split(' ')[0]+' '+(input?'pole':'przycisk')}} // jedna przyczyna w wyglądzie to jeden wpis
      if(kom)przepusc(kom,'none');
      if(!input&&!txt(el)&&!el.matches('.rg'))add('przycisk-bez-nazwy',el,'czytnik ekranu nie powie, co to jest');
      if(input&&el.type!=='file'&&!el.getAttribute('aria-label')&&!(el.labels&&el.labels.length))add('pole-bez-nazwy',el,'czytnik ekranu nie powie, co wpisać');
      if(input&&parseFloat(c.fontSize)<16&&el.tagName!=='SELECT')add('ios-powieksza-ekran',el,`tekst ${c.fontSize}: iPhone przy pisaniu przybliży stronę`);
      if(el.tagName==='INPUT'&&el.scrollWidth>el.clientWidth+3&&document.activeElement!==el&&el.value&&/numeric|decimal/.test(el.inputMode))add('uciety-tekst',el,`nie widać całej wartości „${el.value.slice(0,20)}”`)}
    const w=document.createTreeWalker(root(),NodeFilter.SHOW_TEXT),seen=new Set();
    while(w.nextNode()){const n=w.currentNode,el=n.parentElement;if(!n.data.trim()||!el||seen.has(el)||el.closest('script,style,option,datalist,.lic,svg,#toast:not(.on),[hidden],prz-n.ot')||!vis(el)||el.offsetWidth===1&&el.offsetHeight===1)continue;seen.add(el);
      const c=getComputedStyle(el),r=el.getBoundingClientRect(),fs=parseFloat(c.fontSize);
      if(fs<11.5)add('drobny-tekst',el,`${c.fontSize}`);
      if(r.right>W+1&&!el.closest('.tw,pre,.chips'))add('wychodzi-poza-ekran',el,`${Math.round(r.right-W)} px za prawą krawędzią`);
      if(el.scrollWidth>el.clientWidth+2&&/hidden|clip/.test(c.overflowX)&&c.display!=='inline'&&!(+c.webkitLineClamp>1&&[...root().querySelectorAll('h1,h2,h3')].some(h=>h.textContent.trim()===el.textContent.trim()&&h.scrollWidth<=h.clientWidth+2)))add('uciety-tekst',el,`„${el.textContent.trim().slice(0,40)}” nie mieści się`);
      const b=tlo(el),o=przezr(el);if(b&&!el.closest(':disabled,.cal .x')){const a=rgb(c.color),k=(a.length>3?a[3]:1)*o,m=a.slice(0,3).map((v,i)=>v*k+b[i]*(1-k)),l1=lum(m),l2=lum(b),x=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05),duzy=fs>=24||fs>=18.66&&+c.fontWeight>=700;
        if(x<(duzy?3:4.5))add('slaby-kontrast',el,`kontrast ${x.toFixed(1)}:1`)}
      if(el.matches('p')&&!el.closest('.doc')&&el.textContent.length>350)add('sciana-tekstu',el,`${el.textContent.length} znaków w jednym akapicie`)}
    if(document.documentElement.scrollWidth>W+1)add('przewija-sie-w-bok',$('#v'),`strona szersza od ekranu o ${document.documentElement.scrollWidth-W} px`);
    // na samym dole nic nie może chować się pod dolnym paskiem
    if(!sheetOn()){scrollTo(0,1e6);const l=[...$('#v').querySelectorAll('button')].filter(vis).pop(),nav=$('#nav').getBoundingClientRect();if(l&&l.getBoundingClientRect().bottom>nav.top+2)add('pod-dolnym-paskiem',l,'ostatni przycisk chowa się pod dolnym paskiem')}
    sc.scrollTop=top0;return out};
  T.ramka=n=>{T.bezRamki();const el=T.zaznacz[n]||T.ruszona;if(!el||!el.isConnected)return;el.scrollIntoView({block:'center',behavior:'instant'});const r=el.getBoundingClientRect(),d=document.createElement('div');d.id='__ramka';
    d.style.cssText=`position:fixed;z-index:99999;pointer-events:none;border:4px solid #e5261f;border-radius:6px;left:${r.left-6}px;top:${r.top-6}px;width:${r.width+12}px;height:${r.height+12}px;box-sizing:border-box`;document.body.append(d)};
  T.bezRamki=()=>{const d=$('#__ramka');if(d)d.remove()};
};
