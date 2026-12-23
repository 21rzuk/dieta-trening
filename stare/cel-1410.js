// 1.41.0: cel kalorii po stuknięciu koła na Diecie (liczba palcem i z klawiatury) oraz „Inna” przy „Znasz tylko kcal?”. Prawdziwy palec i klawiatura, dane zmyślone.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot}=P,{tap,gdzie}=G,SYM=P.UDID!=='x';
await P.palec.jest(600000);await P.strona.jest(240000);await P.serwuj();await G.laduj();
const wolno=()=>js(()=>{if(window.__wolno)return;window.__wolno=1;const s=window.setTimeout.bind(window);window.setTimeout=(f,t,...a)=>s(f,t===6000||t===9000||t===2600?120000:t,...a)}),
  swiezo=async()=>{await G.dane();await js(()=>localStorage.setItem('fit.pas','9'));await G.laduj();await wolno()},
  toast=()=>js(()=>{const t=document.querySelector('#toast');return t.classList.contains('on')?t.innerText.replace(/\s+/g,' '):''}),
  zamknij=()=>js(()=>{document.activeElement.blur();const c=document.querySelector('#sheet .top [data-a=close]');if(document.querySelector('#shade.on')&&c)c.click()}),
  krok=async(n,f)=>{try{await f()}catch(e){log(n+' PRZERWANE '+String(e&&e.message||e).slice(0,300));await shot('blad-'+n.replace(/ /g,'-'));await zamknij();await sleep(700)}},
  kb=()=>js(()=>Math.round(innerHeight-visualViewport.height)),
  cel=()=>js(()=>({tytul:document.querySelector('#shade.on #sheet .top h2')?.textContent||'nic',kcal:document.querySelector('#sk')?.value,bialko:document.querySelector('#sp')?.value,opis:document.querySelector('#zpt')?.innerText.replace(/\s+/g,' '),pole:document.activeElement.id||document.activeElement.tagName}));
await krok('Inna',async()=>{await swiezo();await tap('.dk [data-k=m3]',0,{po:1700});if(await js(()=>document.activeElement.id)!=='q')await tap('#q',0,{po:1300,wid:false});
  if(!SYM||await kb()>100){await pilot('pisz',{t:'kebab'});await sleep(1300);log('kebab',await js(()=>document.querySelector('#fl .kcr')?.innerText.replace(/\s+/g,' ')||'brak wiersza'));await shot('kebab');
    await tap('[data-a=kcInna]',0,{po:1600,wid:false});log('po „Inna”',await js(()=>document.activeElement.id),await G.pole(),'klawiatura',await kb());await shot('inna');
    if(!SYM||await kb()>100){await pilot('pisz',{t:'742'});await sleep(900);await shot('inna-742');log('przycisk',await gdzie('#fl [data-a=kcDod]'));await tap('#fl [data-a=kcDod]',0,{po:1300,wid:false});log('po „Dodaj”',await js(()=>document.querySelector('#fl')?.innerText.replace(/\s+/g,' ').slice(0,120)),await toast(),await js(()=>document.activeElement.id));await shot('inna-dodane')}}
  await zamknij();await sleep(900)});
await krok('cel',async()=>{await swiezo();await tap('.sum .ring',0,{po:1100});log('koło otwiera',await cel());await shot('cel');
  const g=await gdzie('#sk');await G.suw(g.x,g.y,g.x+90,g.y,300);await sleep(900);log('liczba palcem w bok',await cel());await shot('cel-palcem');
  await tap('#sk',0,{po:1700,wid:false});log('stuknięcie w liczbę',await cel(),await G.pole(),'klawiatura',await kb());await shot('cel-klawiatura');
  if(!SYM||await kb()>100){await pilot('pisz',{t:'2250'});await sleep(900);log('wpisane',await cel());await tap('#sp',0,{po:1300,wid:false});log('białko',await G.pole());await shot('cel-bialko');await js(()=>document.activeElement.blur());await sleep(1000)}
  await tap('#sheet [data-a=saveS]',0,{po:1200,wid:false});log('po „Zapisz”',await toast(),await js(()=>document.querySelector('.sum').innerText.replace(/\s+/g,' ')));await shot('cel-zapisany')});
await krok('zaawansowane',async()=>{await tap('[data-a=settings]',0,{po:1000});await tap('#sheet [data-s=info]',0,{po:1000,wid:false});await shot('o-aplikacji');await tap('#sheet [data-s=zaaw]',0,{po:1000,wid:false});log('Dla zaawansowanych',await js(()=>document.querySelector('#sheet').innerText.replace(/\s+/g,' ')));await shot('zaawansowane');await zamknij();await sleep(600)});
await shot('koniec');await G.bledy()};
