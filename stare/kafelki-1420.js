// Kafelki serii na dole treningu (gałąź claude/kafelki-serii): palec w bok zmienia powtórzenia, „Zapisz 3”, „Cofnij”, poprawka zapisanej, przewijanie zaczęte na kafelku, ruch od brzegu ekranu, stuknięcie. Prawdziwy palec, dane zmyślone.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep}=P,{tap,gdzie}=G;
await P.palec.jest(600000);await P.strona.jest(240000);await P.serwuj();await G.laduj();
const wolno=()=>js(()=>{if(window.__wolno)return;window.__wolno=1;const s=window.setTimeout.bind(window);window.setTimeout=(f,t,...a)=>s(f,t===6000||t===9000||t===2600?120000:t,...a)}),
  toast=()=>js(()=>{const t=document.querySelector('#toast');return t.classList.contains('on')?t.innerText.replace(/\s+/g,' '):''}),
  krok=async(n,f)=>{try{await f()}catch(e){log(n+' PRZERWANE '+String(e&&e.message||e).slice(0,300));await shot('blad-'+n.replace(/ /g,'-'));await sleep(700)}},
  col=e=>js(e=>{const w=Object.values(JSON.parse(localStorage['fit.v1']).workouts).find(w=>!w.end);return w?w.ex[e].sets.map(s=>s.w+'×'+s.r+(s.done?'+':'')).join(' '):'brak treningu'},e),
  on=()=>js(()=>document.querySelector('.sk.on')?.dataset.s),K=(e,s)=>gdzie(`.sk[data-e="${e}"][data-s="${s}"]`),bok=async(e,s,dx,ms=450)=>{const q=await K(e,s);await G.suw(q.x,q.y,q.x+dx,q.y+2,ms);await sleep(900)};
await krok('start',async()=>{await G.dane();await js(()=>localStorage.setItem('fit.pas','9'));await G.laduj();await wolno();await tap('#nav [data-t=trening]',0,{po:900,wid:false});await tap('.dk [data-a=start]',0,{po:1200,wid:false});log('na start',await col(0),'bieżąca',await on());await shot('kafelki-start')});
await krok('kafelek w lewo',async()=>{await bok(0,2,-28);log('trzecia seria w lewo o 28 px',await col(0),'bieżąca',await on(),await toast());await shot('kafelek-w-lewo');await bok(0,2,10);log('drgnięcie 10 px',await col(0))});
await krok('zapisz',async()=>{await tap('[data-a=tickAll]',0,{po:1200,wid:false});log('„Zapisz 3”',await col(0),await toast());await shot('zapisz-3');await tap('#toast button',0,{po:1000,wid:false});log('„Cofnij”',await col(0));await shot('po-cofnij')});
await krok('ptaszek i poprawka',async()=>{await tap('.set.nx [data-a=tick]',0,{po:1300,wid:false});log('ptaszek',await col(0),'bieżąca',await on());await bok(0,0,28);log('zapisana w prawo o 28 px',await col(0),'bieżąca',await on());await shot('poprawka-zapisanej')});
await krok('inne ruchy',async()=>{let q=await K(0,1);await G.suw(q.x,q.y,q.x+4,q.y-120,350);await sleep(800);log('przewijanie od kafelka',await col(0),'scroll',await js(()=>Math.round(scrollY)));
  q=await K(0,0);await G.suw(6,q.y,130,q.y,350);await sleep(900);log('ruch od brzegu ekranu',await col(0),'adres',await js(()=>location.pathname));q=await K(0,2);await G.xy(q.x,q.y);await sleep(900);log('stuknięcie w trzecią',await col(0),'bieżąca',await on());await shot('stukniety')});
await shot('koniec');await G.bledy()};
