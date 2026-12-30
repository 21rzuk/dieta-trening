// Szlif bez patrzenia: czy VoiceOver powie, co jest pod palcem. Nazwy, role i stany bierze z drzewa dostępności, czyli z tego samego, co czyta telefon, a nie z napisów na ekranie.
const KLIK=/^(button|link|checkbox|switch|radio|tab|menuitem|slider|spinbutton|textbox|searchbox|combobox|DisclosureTriangle|PopUpMenu)$/;
const SLOWO=/[\p{L}]/u;
module.exports=async p=>{const{nodes}=await p.cdp.send('Accessibility.getFullAXTree'),out=[],razem=new Map(),dodaj=(regula,n,opis)=>out.push({regula,n,opis}),nazwa=n=>(n.name?.value||'').replace(/\s+/g,' ').trim();
  for(const n of nodes){if(n.ignored)continue;const r=n.role?.value,t=nazwa(n);
    if(r==='image'&&!t)dodaj('obraz-bez-nazwy',n,'czytnik powie tylko „obraz”');
    if(!KLIK.test(r))continue;
    if(!t)dodaj('glos-bez-nazwy',n,`czytnik powie tylko „${r}”`);
    else if(!SLOWO.test(t))dodaj('glos-bez-slow',n,`czytnik powie „${t}” i nic więcej`);
    const k=r+'|'+t;(razem.get(k)||razem.set(k,[]).get(k)).push(n)}
  const el=async(n,f)=>{const{object}=await p.cdp.send('DOM.resolveNode',{backendNodeId:n.backendDOMNodeId}).catch(()=>({}));if(!object)return null;return(await p.cdp.send('Runtime.callFunctionOn',{objectId:object.objectId,functionDeclaration:f,returnByValue:true})).result.value};
  for(const[k,L]of razem)if(L.length>1&&nazwa(L[0])){const co=new Set;for(const n of L)co.add(await el(n,'function(){const e=this.nodeType===1?this:this.parentElement;return e.id+JSON.stringify(e.dataset)}'));if(co.size>1)dodaj('glos-ta-sama-nazwa',L[0],`${L.length} razy „${nazwa(L[0])}”, a każde robi co innego`)}
  const w=[];for(const x of out){const e=await el(x.n,'function(){const e=this.nodeType===1?this:this.parentElement;__T.zaznacz.push(e);return{el:__T.sig?__T.sig(e):(e.dataset.a?"["+e.dataset.a+"]":e.id?"#"+e.id:e.tagName.toLowerCase()+"."+String(e.className.baseVal??e.className).split(" ")[0]),txt:(e.closest("[data-a]")||e).textContent.trim().slice(0,40),n:__T.zaznacz.length-1}}');if(e)w.push({regula:x.regula,opis:x.opis,...e})}
  // rzecz do stukania, która nie jest przyciskiem: czytnik przeczyta napis i nie powie, że da się go stuknąć
  w.push(...await p.evaluate(()=>{const k=document.querySelector('#shade.on')?'#sheet':'body',out=[];for(const e of document.querySelectorAll(k+' [data-a]')){const r=e.getBoundingClientRect();if(!r.width||!r.height||e.closest('[inert],[hidden],[aria-hidden=true]')||/^(BUTTON|A|INPUT|SELECT|TEXTAREA|SUMMARY|LABEL)$/.test(e.tagName)||e.getAttribute('role'))continue;__T.zaznacz.push(e);out.push({regula:'glos-nie-przycisk',el:e.tagName.toLowerCase()+' '+e.dataset.a,txt:e.textContent.trim().slice(0,40),opis:'da się stuknąć, a czytnik tego nie powie',n:__T.zaznacz.length-1})}
    const a=document.activeElement;if(document.querySelector('#shade.on')&&!a?.closest('#sheet'))out.push({regula:'glos-kursor-za-arkuszem',el:'arkusz',txt:(document.querySelector('#sheet h2')||{}).textContent||'',opis:'po otwarciu arkusza czytnik zostaje tam, gdzie był',n:-1});return out}));
  return w};
