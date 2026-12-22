// Druga próba: palec zaraz po otwarciu arkusza, napis nad jedzeniem przy klawiaturze, jajka z historii i strona pod arkuszem, który mieści się cały na ekranie.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot,dotyk}=P,{tap,gdzie,suw}=G,GAL='claude/proba-dotyku';
await P.palec.jest(240000);await P.strona.jest(240000);await G.pytanie();await P.serwuj(GAL);await G.laduj();await js(()=>localStorage.clear());await G.laduj();await sleep(600);
const krok=async(n,f)=>{try{await f()}catch(e){log(n+' PRZERWANE '+e.message);await shot('blad-'+n.replace(/ /g,'-'))}},
  stan=()=>js(()=>{const k=document.querySelector('.kes>div');return(k?k.innerText.replace(/\s+/g,' ').trim():'(nie ma rysunku)')+' | pole '+(document.querySelector('#g')||{}).value+' g | arkusz '+Math.round(document.querySelector('#sheet').scrollTop)+' strona '+Math.round(scrollY)}),
  sv=(x,y)=>js((x,y)=>{const b=document.querySelector('.kes>p svg').getBoundingClientRect();return{x:Math.round(b.left+x/360*b.width),y:Math.round(b.top+y/176*b.height)}},x,y),
  zamknij=async()=>{await js(()=>{const c=document.querySelector('#sheet .top [data-a=close]');if(document.querySelector('#shade.on')&&c)c.click()});await sleep(500)},
  otworz=async(n,ms=1300)=>{await zamknij();await js(n=>{pgOtworz(n)},n);await sleep(ms)},
  prost=()=>js(()=>{const r=q=>{const e=document.querySelector(q);if(!e)return 0;const b=e.getBoundingClientRect();return[Math.round(b.top),Math.round(b.bottom)]};return{klasa:document.body.className,widac:Math.round(visualViewport.height),naglowek:r('#sheet .top'),napis:r('.kes>div'),rysunek:r('.kes>p svg'),pole:r('#g'),zapis:r('#sheet [data-a=savePortion]'),strona:Math.round(scrollY),vv:Math.round(visualViewport.offsetTop)}});
await krok('zasłona',async()=>{await shot('zaslona');await tap('#pgk button',0,{po:1500});log('po wejściu: '+await stan())});
await krok('od razu',async()=>{for(const ms of[60,350]){await otworz('Łosoś',ms);const a=await sv(96,90),b=await sv(210,90);await dotyk(G.linia(a.x,a.y,b.x,b.y,600,{przed:30,po:60}));await sleep(1100);log(`palec ${ms} ms po otwarciu: `+await stan())}});
await krok('klawiatura',async()=>{await otworz('Pizza margherita');await tap('pas-n[data-t=g]',0,{po:1200,wid:false});log('napis przy klawiaturze',await prost());await shot('klawiatura');await pilot('pisz',{t:'180'});await sleep(900);log('wpisane 180: '+await stan());await shot('klawiatura-180');const a=await sv(150,130);await G.xy(a.x,a.y,70);await sleep(1200);log('stuknięcie w rysunek przy klawiaturze: '+await stan(),await prost());await shot('klawiatura-kes')});
await krok('jajka',async()=>{await otworz('Jajko');log('jajka z historii: '+await stan());await shot('jajka')});
// strona pod arkuszem
const pion=async n=>{await js(()=>scrollTo(0,0));await sleep(200);await suw(200,700,200,520,260);await sleep(900);const a=await js(()=>Math.round(scrollY));await suw(200,60,200,20,200);await sleep(700);log(n+': po ruchu na arkuszu strona '+a+', na tle '+await js(()=>Math.round(scrollY)))};
await krok('strona pod spodem',async()=>{await otworz('Mleko 2%');log('arkusz',await js(()=>{const s=document.querySelector('#sheet');return[s.scrollHeight,s.clientHeight,document.documentElement.scrollHeight]}));await pion('dziś');
  for(const[n,css]of[['html hidden','html:has(#shade.on){overflow:hidden}'],['body hidden','body:has(#shade.on){overflow:hidden}'],['oba hidden','html:has(#shade.on),html:has(#shade.on) body{overflow:hidden}'],['touch-action','#shade,#sheet{touch-action:pan-x}']]){await js(c=>{let s=document.querySelector('#pr');if(!s){s=document.createElement('style');s.id='pr';document.head.append(s)}s.textContent=c},css);await sleep(300);await pion(n);
    await js(()=>scrollTo(0,300));await sleep(200);await zamknij();const y=await js(()=>Math.round(scrollY));await js(()=>{pgOtworz('Mleko 2%')});await sleep(900);log(n+': przewinięta o 300, po zamknięciu '+y+', po otwarciu '+await js(()=>Math.round(scrollY)));
    await tap('pas-n[data-t=g]',0,{po:1200,wid:false});log(n+' z klawiaturą',await prost());await js(()=>document.activeElement.blur());await sleep(900)}
  await js(()=>document.querySelector('#pr').remove())});
await G.bledy();
};
