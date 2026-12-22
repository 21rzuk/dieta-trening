// Część testera, która działa w środku strony: lista rzeczy do stuknięcia, odcisk ekranu i pomiar niewygód.
module.exports=()=>{
  const $=s=>document.querySelector(s),sheetOn=()=>$('#shade')&&$('#shade').classList.contains('on');
  const T=window.__T={toasts:0,wolne:[]};
  addEventListener('DOMContentLoaded',()=>{new MutationObserver(()=>T.toasts++).observe($('#toast span'),{childList:true,characterData:true,subtree:true})});
  try{new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(e.name==='click')T.wolne.push(Math.round(e.processingEnd-e.startTime))})).observe({type:'event',durationThreshold:200})}catch(e){} // bez czekania na narysowanie klatki, bo na komputerze testowym rysuje procesor, a nie karta graficzna
  const txt=el=>(el.getAttribute('aria-label')||el.innerText||el.value||el.placeholder||'').replace(/\s+/g,' ').trim();
  const vis=el=>{const r=el.getBoundingClientRect(),c=getComputedStyle(el);return r.width>0&&r.height>0&&c.visibility!=='hidden'&&c.display!=='none'&&+c.opacity>.05};
  const root=()=>$('#sdz')||(sheetOn()?$('#sheet'):document.body); // #sdz: ekran Sędziego przykrywa wszystko
  const ACT='button,[data-a],a[href],select,input,textarea,summary,.rg';
  const list=()=>[...root().querySelectorAll(ACT)].filter(el=>!el.disabled&&vis(el)&&!(el.type==='range')&&!(el.closest('#toast')&&!$('#toast').classList.contains('on')));
  const sig=el=>el.dataset.a?`[${el.dataset.a}]`:el.id?'#'+el.id:el.dataset.f?`[seria ${el.dataset.f}]`:el.tagName.toLowerCase()+(typeof el.className==='string'&&el.className?'.'+el.className.trim().split(/\s+/)[0]:'');
  T.ekran=()=>{const h=$('#sheet .top h2');if($('#sdz'))return'Sędzia';if(sheetOn())return'Arkusz: '+((h&&h.textContent.split(':')[0].trim())||($('#sheet .wel')?'Powitanie':'bez tytułu'));
    const t=$('#nav [aria-current=true]');return(t?t.textContent.trim():'?')+(document.querySelector('.set')?' (w trakcie)':'')};
  T.lista=()=>list().map((el,i)=>({i,a:el.dataset.a||'',s:el.dataset.s||'',tag:el.tagName,type:el.type||'',id:el.id||'',f:el.dataset.f||'',mode:el.inputMode||'',ro:!!el.readOnly,sig:sig(el),txt:txt(el).slice(0,60),
    on:el.getAttribute('aria-pressed')==='true'||el.getAttribute('aria-current')==='true',ext:el.tagName==='A'}));
  T.ruszona=null;
  const pod=(x,y)=>{const h=document.elementFromPoint(x,y),n=h&&h.closest('hs-n'),c=h&&h.closest('.nbp');return n?n.previousElementSibling:c?c.dataset.t?$('#'+c.dataset.t):$(`[data-ew="${c.dataset.f}"]`):h}; // niewidoczny przełącznik na przycisku oddaje mu stuknięcie, a przezroczysty chwyt na liczbie swojemu polu
  const glowny=()=>[...root().querySelectorAll('.btn.wide:not(.ghost):not(.sec2),.btn[data-a^=save]')].find(vis);
  // przy otwartej klawiaturze pole z kursorem i zapis mają być nad nią
  T.nadKlawiatura=()=>{const k=$('#klaw'),a=document.activeElement,out=[];if(!k||!sheetOn()||!a||!a.closest('#sheet'))return out;const dol=k.getBoundingClientRect().top,q=a.getBoundingClientRect(),h=pod(q.left+Math.min(20,q.width/2),q.top+Math.min(24,q.height/2)),b=glowny();
    if(h!==a)out.push({el:sig(a),opis:`„${txt(a).slice(0,30)}”: przy pisaniu pola nie widać`});if(b){const r=b.getBoundingClientRect();if(r.top+r.height*.7>dol)out.push({el:sig(b),opis:`„${txt(b).slice(0,30)}”: przy pisaniu trzeba schować klawiaturę albo przewinąć ${Math.round(r.bottom-dol)} px`})}return out};
  // przewija do elementu i oddaje punkt, w który trafi palec; zaslania: co leży na wierzchu
  T.cel=i=>{const el=i==null?T.ruszona:list()[i];if(!el||!el.isConnected)return null;T.ruszona=el;let zaslania='';
    for(const block of['center','start','end']){el.scrollIntoView({block,behavior:'instant'});const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=pod(x,y);
      if(h&&(el.contains(h)||h.closest('.wh')&&el.dataset.f===h.closest('.wh').dataset.w&&el.closest('.set')===h.closest('.set')||h.contains(el)&&h.closest(ACT)===el.closest(ACT)||(h.closest('label')&&h.closest('label').contains(el))))return{x,y,zaslania:''};zaslania=!h?'krawędź ekranu':h.id==='klaw'?'klawiatura':h.closest('#toast')?'komunikat na dole ekranu':h.closest('#rest')?'pasek przerwy':h.closest('#nav')?'dolny pasek':sig(h)}
    const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,zaslania}};
  // „mniej” przy najmniejszej wartości nic nie robi i to jest w porządku: poznać to po tym, że „więcej” działa (stan wraca na miejsce)
  T.naGranicy=()=>{const e=T.ruszona,s=e&&e.isConnected&&e.dataset.a==='nstep'&&e.dataset,o=s&&document.querySelector(`[data-a=nstep][data-t="${s.t}"][data-n="${-s.n}"]`),i=s&&$('#'+s.t);if(!o||!i)return false;const v=i.value;o.click();const ok=i.value!==v;if(ok)e.click();return ok};
  T.odcisk=()=>[($('#sdz')||'').innerHTML,$('#v').innerHTML,$('#sheet').innerHTML,$('#rest').className+$('#rest').hidden,sheetOn(),T.toasts,scrollY>>3,$('#sheet').scrollTop>>3,document.activeElement&&sig(document.activeElement),
    [...document.querySelectorAll('input,select,textarea')].map(e=>e.value).join('|'),[...document.querySelectorAll('details')].map(d=>d.open).join(),localStorage['fit.rest'],localStorage['fit.v1']&&localStorage['fit.v1'].replace(/"savedAt":\d+/,'')].join('¦');
  T.toast=()=>({n:T.toasts,on:$('#toast').classList.contains('on'),txt:$('#toast span').textContent,cofnij:!$('#toast button').hidden});
  T.zlyTekst=()=>{const w=document.createTreeWalker(root(),NodeFilter.SHOW_TEXT),out=[];while(w.nextNode()){const n=w.currentNode,p=n.parentElement;if(!p||p.closest('script,style,option,.lic')||!vis(p))continue;
    const m=n.data.match(/\bNaN\b|\bundefined\b|\bnull\b|\bInfinity\b|\[object |Invalid Date/);if(m)out.push({el:sig(p.closest(ACT)||p),txt:n.data.trim().slice(0,80),co:m[0]})}return out};

  // ---- niewygody ----
  const rgb=s=>{const m=s.match(/[\d.]+/g);return m?m.map(Number):[0,0,0,0]},lum=c=>{const f=c.slice(0,3).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*f[0]+.7152*f[1]+.0722*f[2]};
  const tlo=el=>{for(let e=el;e;e=e.parentElement){const c=getComputedStyle(e);if(c.backgroundImage!=='none')return null;const b=rgb(c.backgroundColor);if(b.length<4||b[3]===1)return b;if(b[3]>0)return null}return[255,255,255]};
  const przezr=el=>{let o=1;for(let e=el;e;e=e.parentElement)o*=+getComputedStyle(e).opacity;return o};
  // rozmiar pola dotyku mierzony palcem: jak daleko od środka stuknięcie nadal trafia w ten element
  const pole=el=>{const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,hit=(x,y)=>{const h=pod(x,y);return h&&(el.contains(h)||(h.closest('label')&&h.closest('label').control===el))};
    if(!hit(cx,cy))return null;const go=(dx,dy,max)=>{let n=0;while(n<max&&hit(cx+dx*(n+1),cy+dy*(n+1)))n++;return n};
    return{w:Math.max(r.width,go(-1,0,24)+go(1,0,24)+1),h:Math.max(r.height,go(0,-1,24)+go(0,1,24)+1)}};
  T.zaznacz=[];
  T.niewygody=()=>{const out=[],W=innerWidth,H=innerHeight,add=(regula,el,opis)=>{T.zaznacz.push(el);out.push({regula,el:sig(el),txt:txt(el).slice(0,50),opis,n:T.zaznacz.length-1})};T.zaznacz=[];
    const sc=sheetOn()?$('#sheet'):document.scrollingElement,top0=sc.scrollTop;
    // główny przycisk pola formularza pod krawędzią ekranu
    if(sheetOn()&&root().querySelector('input:not([type=search]):not([type=file])')){sc.scrollTop=0;const b=glowny(),r=b&&b.getBoundingClientRect();if(b&&r.bottom>H+r.height/3)add('przycisk-pod-krawedzia',b,`trzeba przewinąć ${Math.round(r.bottom-H)} px, żeby go zobaczyć`)}
    if(sc.scrollHeight>H*5)add('dlugie-przewijanie',sheetOn()?$('#sheet .top')||sc:$('#v').firstElementChild,`${(sc.scrollHeight/H).toFixed(1)} ekranu przewijania`);
    for(const el of list()){el.scrollIntoView({block:'center',behavior:'instant'});const p=pole(el),c=getComputedStyle(el),input=/INPUT|SELECT|TEXTAREA/.test(el.tagName);
      if(p&&el.tagName!=='A'){const m=Math.min(p.w,p.h);if(m<43){add(m<36?'bardzo-maly-przycisk':'maly-przycisk',el,`${Math.round(p.w)}×${Math.round(p.h)} px`);
        const g=el.closest('.chips,.mrr,#toast');if(g&&m>=36)out[out.length-1].el=g.id?'#'+g.id:'.'+g.className.split(' ')[0]+' '+(input?'pole':'przycisk')}} // jedna przyczyna w wyglądzie to jeden wpis
      if(!input&&!txt(el)&&!el.matches('.rg'))add('przycisk-bez-nazwy',el,'czytnik ekranu nie powie, co to jest');
      if(input&&el.type!=='file'&&!el.getAttribute('aria-label')&&!(el.labels&&el.labels.length))add('pole-bez-nazwy',el,'czytnik ekranu nie powie, co wpisać');
      if(input&&parseFloat(c.fontSize)<16&&el.tagName!=='SELECT')add('ios-powieksza-ekran',el,`tekst ${c.fontSize}: iPhone przy pisaniu przybliży stronę`);
      if(el.tagName==='INPUT'&&el.scrollWidth>el.clientWidth+3&&document.activeElement!==el&&el.value&&/numeric|decimal/.test(el.inputMode))add('uciety-tekst',el,`nie widać całej wartości „${el.value.slice(0,20)}”`)}
    const w=document.createTreeWalker(root(),NodeFilter.SHOW_TEXT),seen=new Set();
    while(w.nextNode()){const n=w.currentNode,el=n.parentElement;if(!n.data.trim()||!el||seen.has(el)||el.closest('script,style,option,datalist,.lic,svg,#toast:not(.on),[hidden]')||!vis(el))continue;seen.add(el);
      const c=getComputedStyle(el),r=el.getBoundingClientRect(),fs=parseFloat(c.fontSize);
      if(fs<11.5)add('drobny-tekst',el,`${c.fontSize}`);
      if(r.right>W+1&&!el.closest('.tw,pre,.chips'))add('wychodzi-poza-ekran',el,`${Math.round(r.right-W)} px za prawą krawędzią`);
      if(el.scrollWidth>el.clientWidth+2&&/hidden|clip/.test(c.overflowX)&&c.display!=='inline')add('uciety-tekst',el,`„${el.textContent.trim().slice(0,40)}” nie mieści się`);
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
