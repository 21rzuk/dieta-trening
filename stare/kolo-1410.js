// 1.41.0: sąsiednia liczba na kole jednym stuknięciem, Kalendarz jako arkusz pod datą i pusty posiłek, który od razu otwiera „Dodaj”. Prawdziwy palec, dane zmyślone.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot}=P,{tap,gdzie}=G,SYM=P.UDID!=='x';
await P.palec.jest(600000);await P.strona.jest(240000);await P.serwuj();await G.laduj();
const wolno=()=>js(()=>{if(window.__wolno)return;window.__wolno=1;const s=window.setTimeout.bind(window);window.setTimeout=(f,t,...a)=>s(f,t===6000||t===9000||t===2600?120000:t,...a)}),
  swiezo=async()=>{await G.dane();await js(()=>localStorage.setItem('fit.pas','9'));await G.laduj();await wolno()},
  toast=()=>js(()=>{const t=document.querySelector('#toast');return t.classList.contains('on')?t.innerText.replace(/\s+/g,' '):''}),
  zamknij=()=>js(()=>{document.activeElement.blur();const c=document.querySelector('#sheet .top [data-a=close]');if(document.querySelector('#shade.on')&&c)c.click()}),
  krok=async(n,f)=>{try{await f()}catch(e){log(n+' PRZERWANE '+String(e&&e.message||e).slice(0,300));await shot('blad-'+n.replace(/ /g,'-'));await zamknij();await sleep(700)}},
  st=()=>js(()=>{const q=s=>document.querySelector('.set.nx '+s);return{kg:q('[data-f=w]')?.value,powt:q('[data-f=r]')?.value,klawiatura:Math.round(innerHeight-visualViewport.height),pole:document.activeElement.tagName,przelacznik:window.__prz||0,kafel:document.querySelector('.sk.on')?.innerText.replace(/\s+/g,' ')}});
await swiezo();await js(()=>{document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('.wh input'))window.__prz=(window.__prz||0)+1},true)});
await krok('koło',async()=>{await tap('#nav [data-t=trening]',0,{po:700});await tap('.dk [data-a=start]',0,{po:1200});log('start',await st());await shot('kolo-start');
  for(const w of['w','r']){const s=`.set.nx .wh[data-w=${w}]`,g=await gdzie(s);log('koło '+w,[g.gora,g.dol,g.h],await js(s=>[...document.querySelector(s).children].map(e=>e.tagName+':'+e.textContent).join(' '),s));
    await G.xy(g.x,g.gora+13,60);await sleep(900);log('  stuknięta liczba nad',await st());await shot('kolo-'+w+'-nad');
    await G.xy(g.x,g.dol-13,60);await sleep(900);log('  stuknięta liczba pod',await st());
    await G.xy(g.x,g.dol-13,50);await G.xy(g.x,g.dol-13,50);await sleep(900);log('  dwa razy liczba pod',await st());await shot('kolo-'+w+'-pod')}
  const g=await gdzie('.set.nx .wh[data-w=w]');await G.suw(g.x,g.y,g.x,g.y-60,260);await sleep(900);log('palcem w górę',await st());
  await G.xy(g.x,g.y,60);await sleep(1300);log('duża liczba: klawiatura',await st());await shot('kolo-klawiatura');await js(()=>document.activeElement.blur());await sleep(900);
  await tap('.set.nx [data-a=tick]',0,{po:900});log('po ptaszku',await st(),await toast())});
await krok('kalendarz',async()=>{await swiezo();await tap('.di h1 button',0,{po:900});log('Kalendarz',await js(()=>{const q=document.querySelector('#sheet').getBoundingClientRect();return[Math.round(q.top),Math.round(q.bottom),document.querySelector('#sheet').innerText.replace(/\s+/g,' ').slice(0,200)]}));await shot('kalendarz');
  await tap(`.cal [data-a=idz][data-k="${G.D(-1)}"]`,0,{po:900,wid:false});log('po stuknięciu w dzień',await js(()=>[document.querySelector('.di h1').innerText.replace(/\s+/g,' '),document.querySelector('#shade').classList.contains('on')]));await shot('kalendarz-dzien');
  await tap('.di .plw',0,{po:900});log('„Dziś”',await js(()=>document.querySelector('.di h1').innerText.replace(/\s+/g,' ')));
  await tap('.di h1 button',0,{po:900});await tap('#sheet .inny',0,{po:1800,wid:false});log('„Inny dzień”',await js(()=>document.activeElement.id));await shot('kalendarz-inny-dzien');await js(()=>document.activeElement.blur());await sleep(900);await zamknij();await sleep(600);
  await tap('.di h1 button',0,{po:900});await tap('#sheet [data-a=wagaA]',0,{po:1000,wid:false});log('Waga z Kalendarza',await js(()=>document.querySelector('#sheet').innerText.replace(/\s+/g,' ').slice(0,160)));await shot('waga');
  await tap('#wt',0,{po:1500,wid:false});log('waga z klawiaturą',await G.pole());await shot('waga-klawiatura');await zamknij();await sleep(900)});
await krok('pusty posiłek',async()=>{await swiezo();await tap('.dk [data-k=m3]',0,{po:1700});log('„Przekąski” od razu otwiera',await js(()=>document.querySelector('#shade.on #sheet .top h2')?.textContent||'nic'),await G.pole());await shot('dodaj-od-razu');if(await js(()=>document.activeElement.id)!=='q')await tap('#q',0,{po:1300,wid:false});
  if(!SYM||await js(()=>innerHeight-visualViewport.height)>100){await pilot('pisz',{t:'pizza'});await sleep(1300);log('pizza',await js(()=>document.querySelector('#fl').innerText.replace(/\s+/g,' ').slice(0,260)));await shot('pizza');const c=await gdzie('.kcr [data-a=kcDod]',1);if(c){await tap('.kcr [data-a=kcDod]',1,{po:1100,wid:false});log('po stuknięciu w kalorie z menu',await js(()=>[document.querySelector('#shade').classList.contains('on'),document.querySelector('#sheet')?.innerText.replace(/\s+/g,' ').slice(0,160)]),await toast());await shot('pizza-kcal')}else log('czterech liczb nie ma')}
  await zamknij();await sleep(900)});
await krok('karty',async()=>{await swiezo();await tap('.dk [data-k=m1]',0,{po:700});log('karty obiadu',await js(()=>[...document.querySelectorAll('.dk .tpc')].map(e=>e.innerText.replace(/\s+/g,' '))));await shot('karty')});
await shot('koniec');await G.bledy()};
