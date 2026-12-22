// Lista dnia i trening na 1.25.3: przesuwanie produktu, gramy palcem w bok, koło kg, „Z lodówki”, zapis serii.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot,dotyk}=P,{tap,gdzie,suw}=G;
await P.palec.jest(240000);await P.strona.jest(240000);await G.pytanie();await P.serwuj('claude/wersja-1253');await G.laduj();await G.dane();
await js(D=>{const s=JSON.parse(localStorage['fit.v1']);let u=100;const F=(meal,name,g,k,p,f,c)=>({id:'n'+(++u),meal,name,g,kcal:k*g/100,p:p*g/100,f:f*g/100,c:c*g/100});s.days[D]={id:D,items:[F(0,'Skyr naturalny',150,64,12,0,4),F(0,'Banan',120,89,1.1,.3,23),F(0,'Płatki owsiane',50,372,13,7,59),F(1,'Pierś z kurczaka surowa',150,110,23,1.5,0),F(1,'Ryż biały suchy',80,360,7,.6,79)]};s.savedAt=Date.now();localStorage['fit.v1']=JSON.stringify(s)},G.D(0));await G.laduj();await sleep(700);await shot('dzien');
const it=async()=>(await G.stan()).days[G.D(0)].items.map(i=>i.name.split(' ')[0]+' '+Math.round(i.g)).join(', '),w=(n)=>js(n=>{const e=[...document.querySelectorAll('prz-n')].find(e=>e.textContent.includes(n));if(!e)return null;const q=e.getBoundingClientRect();return{x:q.x,y:q.y+q.height/2,w:q.width,g:q.top}},n);
const widok=async n=>{const q=await w(n);if(q&&(q.y<160||q.y>720)){await js(n=>{[...document.querySelectorAll('prz-n')].find(e=>e.textContent.includes(n)).scrollIntoView({block:'center'})},n);await sleep(300)}return w(n)};
log('na start',await it());
let q=await widok('Skyr');await suw(q.x+150,q.y,q.x+60,q.y,220,{po:120});await sleep(600);await shot('lewo');log('pierwszy raz w lewo',await it(),await js(()=>document.querySelectorAll('prz-n.ot').length+' odsłonięty; arkusz '+(document.querySelector('#shade.on')?'tak':'nie')));
q=await w('Skyr');await suw(q.x+200,q.y,q.x+90,q.y,220,{po:120});await sleep(1000);await shot('usuniete');log('drugi raz w lewo',await it(),await js(()=>document.querySelector('#toast').textContent));
q=await widok('Banan');await suw(q.x+120,q.y,q.x+215,q.y,220,{po:120});await sleep(600);await shot('prawo');q=await w('Banan');await suw(q.x+150,q.y,q.x+250,q.y,220,{po:120});await sleep(800);await shot('podwojone');log('dwa razy w prawo',await it(),await js(()=>document.querySelector('#toast').textContent));
// jednym szybkim ruchem i na ukos: nie może nic zrobić przypadkiem
q=await widok('Płatki');const s0=await js(()=>Math.round(scrollY));await suw(q.x+150,q.y,q.x+130,q.y-200,200);await sleep(1300);log('przewijanie palcem na wierszu: '+s0+' → '+await js(()=>Math.round(scrollY)),await it());
await js(()=>scrollTo(0,0));await sleep(400);q=await widok('Płatki');await suw(q.x+260,q.y,q.x+30,q.y,110);await sleep(900);log('jedno mocne pociągnięcie w lewo',await it(),await js(()=>document.querySelectorAll('prz-n.ot').length+' odsłonięty'));await tap('#v h2',0);await sleep(400);log('stuknięcie obok zamyka',await js(()=>document.querySelectorAll('prz-n.ot').length));
// gramy palcem w bok, stuknięcie w gramy i w nazwę
const gr=async n=>js(n=>{const e=[...document.querySelectorAll('prz-n')].find(e=>e.textContent.includes(n)).querySelector('.gr'),q=e.getBoundingClientRect();return{x:q.x+q.width/2,y:q.y+q.height/2}},n);
await widok('Pierś');let g=await gr('Pierś');await suw(g.x,g.y,g.x+45,g.y,400,{przed:60,po:80});await sleep(700);log('gramy w prawo 45 px',await it());await shot('gramy');
g=await gr('Pierś');await suw(g.x,g.y,g.x-60,g.y,500,{po:80});await sleep(700);log('gramy w lewo 60 px',await it());
g=await gr('Ryż');const s1=await js(()=>Math.round(scrollY));await suw(g.x,g.y,g.x+5,g.y-180,220);await sleep(1500);log('przewijanie palcem na gramach: '+s1+' → '+await js(()=>Math.round(scrollY)),await it());
await widok('Ryż');g=await gr('Ryż');await G.xy(g.x,g.y,60);await sleep(1300);await shot('stukniecie-gramy');log('stuknięcie w gramy',await js(()=>[document.activeElement.id,document.body.className,visualViewport.height]),await G.klaw());
await js(()=>{document.activeElement.blur()});await sleep(500);await tap('#sheet .top [data-a=close]');await sleep(500);
await G.bledy()};
