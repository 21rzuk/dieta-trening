// Szlif bez patrzenia: czy VoiceOver powie, co jest pod palcem. Nazwy, role i stany bierze z drzewa dostępności, czyli z tego samego, co czyta telefon, a nie z napisów na ekranie.
const KLIK=/^(button|link|checkbox|switch|radio|tab|menuitem|slider|spinbutton|textbox|searchbox|combobox|DisclosureTriangle|PopUpMenu)$/;
const SLOWO=/[\p{L}]/u;
const SLOWA=new Map(); // wszystko, co czytnik powiedział o rzeczach do stuknięcia: rola i nazwa, z okna, w którym było pierwszy raz
module.exports=async p=>{const{nodes}=await p.cdp.send('Accessibility.getFullAXTree'),out=[],razem=new Map(),dodaj=(regula,n,opis)=>out.push({regula,n,opis}),nazwa=n=>(n.name?.value||'').replace(/\s+/g,' ').trim();
  const okno=nazwa(nodes.find(n=>!n.ignored&&/^(dialog|alertdialog)$/.test(n.role?.value))||{})||'strona';
  for(const n of nodes){if(n.ignored)continue;const r=n.role?.value,t=nazwa(n);
    if(/^(dialog|alertdialog)$/.test(r)&&!t)dodaj('okno-bez-nazwy',n,'czytnik powie tylko „okno”');
    if(r==='image'&&!t)dodaj('obraz-bez-nazwy',n,'czytnik powie tylko „obraz”');
    if(!KLIK.test(r))continue;
    if(!t)dodaj('glos-bez-nazwy',n,`czytnik powie tylko „${r}”`);
    else if(!SLOWO.test(t))dodaj('glos-bez-slow',n,`czytnik powie „${t}” i nic więcej`);
    const k=r+'|'+t;if(!SLOWA.has(k))SLOWA.set(k,okno);(razem.get(k)||razem.set(k,[]).get(k)).push(n)}
  const el=async(n,f)=>{const{object}=await p.cdp.send('DOM.resolveNode',{backendNodeId:n.backendDOMNodeId}).catch(()=>({}));if(!object)return null;return(await p.cdp.send('Runtime.callFunctionOn',{objectId:object.objectId,functionDeclaration:f,returnByValue:true})).result.value};
  for(const[k,L]of razem)if(L.length>1&&nazwa(L[0])){const co=new Set;for(const n of L)co.add(await el(n,'function(){const e=this.nodeType===1?this:this.parentElement;return e.id+JSON.stringify(e.dataset)}'));if(co.size>1)dodaj('glos-ta-sama-nazwa',L[0],`${L.length} razy „${nazwa(L[0])}”, a każde robi co innego`)}
  const w=[];for(const x of out){const e=await el(x.n,'function(){const e=this.nodeType===1?this:this.parentElement;__T.zaznacz.push(e);return{el:__T.sig?__T.sig(e):(e.dataset.a?"["+e.dataset.a+"]":e.id?"#"+e.id:e.tagName.toLowerCase()+"."+String(e.className.baseVal??e.className).split(" ")[0]),txt:(e.closest("[data-a]")||e).textContent.trim().slice(0,40),n:__T.zaznacz.length-1}}');if(e)w.push({regula:x.regula,opis:x.opis,...e})}
  // podpis dla czytnika zastępuje to, co widać: liczba albo słowo z przycisku, którego w nim nie ma, dla kogoś z zamkniętymi oczami nie istnieje. Grupy i okna czytnik czyta od środka, więc tylko to, co czyta w całości
  w.push(...await p.evaluate(()=>{const k=document.querySelector('#shade.on')?'#sheet':'body',out=[],nz=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l'),sl=t=>nz(t).match(/\d+(?:[.,:]\d+)*|[a-z]{3,}/g)||[];
    for(const e of document.querySelectorAll(k+' [aria-label]')){const r=e.getBoundingClientRect(),ro=e.getAttribute('role')||(/^(BUTTON|A|CANVAS)$/.test(e.tagName)?'button':'');if(!r.width||!r.height||!/^(button|link|checkbox|switch|radio|tab|slider|img|menuitem)$/.test(ro)||e.closest('[inert],[hidden],[aria-hidden=true]'))continue;
      const t=[...e.querySelectorAll('button')].reduce((t,b)=>t.replace((b.innerText||'').trim(),''),(e.innerText||'')).trim(),L=nz(e.getAttribute('aria-label')+' '+(e.getAttribute('aria-valuetext')||'')),brak=sl(/–$/.test(t)?'':t).filter(w=>!L.includes(w)&&!(w==='1'&&/\bminute\b/.test(L))&&!(w.length>4&&L.includes(w.slice(0,Math.max(3,w.length-3)))));
      if(brak.length){__T.zaznacz.push(e);out.push({regula:'glos-gubi-napis',el:e.dataset.a?'['+e.dataset.a+']':e.id?'#'+e.id:e.tagName.toLowerCase()+'.'+String(e.className.baseVal??e.className).split(' ')[0],txt:t.replace(/\s+/g,' ').slice(0,60),opis:`czytnik mówi „${e.getAttribute('aria-label').slice(0,70)}”, bez: ${brak.slice(0,4).join(', ')}`,n:__T.zaznacz.length-1})}}return out}));
  // okno otwarte, a czytnik dalej wchodzi w to, co leży pod nim: VoiceOver nie pilnuje tego sam (aria-modal działa dopiero, gdy w oknie jest kursor)
  w.push(...await p.evaluate(()=>{if(!document.querySelector('#shade.on'))return[];const L=[...document.querySelectorAll('button,a[href],input,select,textarea,[tabindex],[role=button]')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&!e.closest('#shade,#toast,#zeg,#piec.end,[inert],[hidden],[aria-hidden=true]')&&getComputedStyle(e).visibility!=='hidden'});
    if(!L.length)return[];__T.zaznacz.push(L[0]);return[{regula:'glos-pod-oknem',el:L[0].closest('[id]')?'#'+L[0].closest('[id]').id:L[0].tagName.toLowerCase(),txt:(L[0].getAttribute('aria-label')||L[0].textContent).trim().slice(0,40),opis:`pod otwartym oknem czytnik dojdzie do ${L.length} zasłoniętych przycisków`,n:__T.zaznacz.length-1}]}));
  // rzecz do stukania, która nie jest przyciskiem: czytnik przeczyta napis i nie powie, że da się go stuknąć
  w.push(...await p.evaluate(()=>{const k=document.querySelector('#shade.on')?'#sheet':'body',out=[];for(const e of document.querySelectorAll(k+' [data-a]')){const r=e.getBoundingClientRect();if(!r.width||!r.height||e.closest('[inert],[hidden],[aria-hidden=true]')||/^(BUTTON|A|INPUT|SELECT|TEXTAREA|SUMMARY|LABEL)$/.test(e.tagName)||e.getAttribute('role'))continue;__T.zaznacz.push(e);out.push({regula:'glos-nie-przycisk',el:e.tagName.toLowerCase()+' '+e.dataset.a,txt:e.textContent.trim().slice(0,40),opis:'da się stuknąć, a czytnik tego nie powie',n:__T.zaznacz.length-1})}
    return out}));
  return w};
module.exports.spis=()=>[...SLOWA].map(([k,o])=>o+' · '+k.replace('|',' · ')).sort((a,b)=>a.localeCompare(b,'pl')).join('\n');
