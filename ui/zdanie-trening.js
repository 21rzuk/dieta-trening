/* Zrobiony trening z jednego zdania, w polu „Dodaj ćwiczenie” trwającego treningu: „ławka 80 na 8, 8, 7, wiosło 60 trzy po 10, reszta jak w planie”.
   Czyta core/trening-zdanie.js, tu powstaje lista do obejrzenia (lista) i dopiero stuknięcie w „Zapisz” wpisuje serie (wpisz).
   Zasady: zapisuje się tylko seria z kompletem liczb. Czego zdanie nie mówi, zostaje puste i czeka w treningu nieodhaczone; plan podpowiada brakujący ciężar, ale wstawia go dopiero stuknięcie.
   „Jak w planie” bierze cele z dzisiejszego treningu, „jak ostatnio” serie z ostatniego razu. Czego czytnik nie zrozumiał, stoi pod listą. Zmiany z listy (fix) trzymają się słów ze zdania,
   więc zostają, gdy tekst rośnie dalej przy dyktowaniu. */
import {S} from '../core/state.js?v=1.43.0';
import {num,nz,pd,pl,shift,today} from '../core/util.js?v=1.43.0';
import {BWX,jp,kg,lastSets,noKg,oddW} from '../core/trening.js?v=1.43.0';
import {trZ} from '../core/trening-zdanie.js?v=1.43.0';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),duza=s=>s?s[0].toUpperCase()+s.slice(1):s,LIM={w:999,r:600};
let fix={},ost=null; // fix: poprawki stuknięte na liście {klucz: {name, kg}}; ost: ostatnio pokazana lista
export const czysc=()=>{fix={};ost=null};
export const popraw=(k,o)=>{fix[k]={...fix[k],...o}};

const ser=n=>pl(n,'seria','serie','serii'),komplet=(n,s)=>s.r>0&&s.r<=LIM.r&&(s.w!=null?s.w<=LIM.w:!noKg(n,'')); // w: null to brak ciężaru, a przy ćwiczeniu z masą ciała zwykły zapis
const zEx=e=>e.sets.filter(s=>!s.done).map(s=>({w:noKg(e.name,s.w)||String(s.w??'').trim()===''?null:num(s.w),r:num(s.r)||null}));
/* Zdanie -> wiersze: {k, name, e: ćwiczenie w treningu albo null, sets:[{w,r}], z: skąd serie, sure, alt, bez, waga: podpowiadany ciężar, mx: podejrzany ciężar} albo null, gdy to zwykłe szukanie */
export function lista(w,tekst){
  ost=null;if(!w||!/\S\s+\S/.test(tekst.trim()))return null;
  const znane=[...new Set(Object.values(S.workouts).filter(x=>x.end&&!x.kind).sort((a,b)=>b.start-a.start).flatMap(x=>x.ex.map(e=>e.name)))];
  const o=trZ(tekst,{plan:w.ex.map(e=>{const s=e.sets[0]||{};return{name:e.name,w:num(s.w)||num(e.tw),s:e.sets.length}}),znane,sek:n=>jp(n)==='s'});
  if(!o.reszta&&!o.ex.some(e=>e.plan||e.ost||(e.sets||[]).length))return null; // same nazwy bez liczb: człowiek szuka ćwiczenia
  const L=[],bez=[],jest=n=>w.ex.find(e=>nz(e.name)===nz(n)),dodaj=(x,z,zm)=>{const k=x.raw?nz(x.raw):'='+x.name,f=fix[k]||{},name=f.name||x.name||duza(x.raw),e=jest(name);
      let sets=z==='plan'?(e?zEx(e):[]):z==='ost'?(lastSets(name,w.id)||[]).map(s=>({w:String(s.w??'').trim()===''?null:num(s.w),r:num(s.r)||null})):x.sets.map(s=>({...s}));
      for(const q of zm||[]){const s=sets[q.i<0?sets.length+q.i:q.i];if(s){if(q.w!==undefined)s.w=q.w;if(q.r!==undefined)s.r=q.r}}
      const cel=e?num((e.sets.find(s=>!s.done)||{}).w)||num(e.tw):0,brak=!noKg(name,'')?0:sets.filter(s=>s.w==null).length;if(f.kg)sets.forEach(s=>s.w??=f.kg);
      const mx=Math.max(0,...sets.map(s=>s.w||0));
      L.push({k,raw:x.raw,name,e,sets,z,sure:!!f.name||x.sure||!!x.own,own:x.own&&!f.name,alt:x.alt||[],waga:brak&&!f.kg&&cel?cel:0,mx:mx?oddW(name,mx,e?e.tw:0):0,juz:e?e.sets.filter(s=>s.done).length:0})};
  for(const x of o.ex){if(x.brak){bez.push(x.name);continue}dodaj(x,x.plan?'plan':x.ost?'ost':'',x.zm)}
  if(o.reszta){const byl=new Set([...L.map(x=>nz(x.name)),...bez.map(nz)]);for(const e of w.ex)if(!byl.has(nz(e.name))&&e.sets.some(s=>!s.done))dodaj({name:e.name,sure:true},o.reszta===2?'ost':'plan')}
  const pusty=!w.ex.some(e=>e.sets.some(s=>s.done));
  return ost={L,bez,pom:o.pom,dzien:pusty?o.dzien:0,ile:L.reduce((n,x)=>n+x.sets.filter(s=>komplet(x.name,s)).length,0)}}

const zapis=(n,L)=>{const g=[];for(const s of L){const w=s.w>0?(BWX.test(n)?'+':'')+kg(s.w):noKg(n,'')&&s.w==null?'–':'',l=g[g.length-1];if(l&&l.w===w)l.r.push(s.r??'–');else g.push({w,r:[s.r??'–']})} // 80 × 8, 8, 7 · – to brak liczby
  return g.map(x=>(x.w?x.w+'\u00a0×\u00a0':'')+x.r.join(', ')).join(' · ')+(jp(n)==='s'?'\u00a0s':'')};
function wiersz(x){
  const zle=x.sets.filter(s=>!komplet(x.name,s)).length,bk=x.sets.some(s=>s.w==null&&noKg(x.name,'')),br=x.sets.some(s=>!(s.r>0)),b=(o,t)=>`<button data-a="tzP" data-k="${esc(x.k)}" ${o}>${esc(t)}</button>`;
  const op=[!x.sets.length?x.z==='plan'?'nie ma tego w planie na dziś':'nie wiem, jakie serie':x.z==='plan'?'jak w planie':x.z==='ost'?'jak ostatnio':'',!x.sure&&`„${x.raw}”, sprawdź, czy o to chodzi`,x.own&&'nie ma na liście, wejdzie pod tą nazwą',x.juz&&`masz już ${ser(x.juz)}, te dojdą`,x.mx&&`dotąd najwięcej ${kg(x.mx)} kg, sprawdź ciężar`,zle&&x.sets.length&&`bez ${bk&&br?'ciężaru i powtórzeń':bk?'ciężaru':'powtórzeń'}: ${zle===x.sets.length?'':ser(zle)+' '}do uzupełnienia`].filter(Boolean);
  const ch=(x.sure?'':b(`data-n="${esc(x.name)}"`,'Tak')+x.alt.map(a=>b(`data-n="${esc(a)}"`,a)).join(''))+(x.waga?b(`data-w="${x.waga}"`,`Ciężar z planu: ${kg(x.waga)} kg`):'');
  return`<div class="zpx tr-zd${x.z?' pl':''}"><div class="row"><div>${esc(x.name)}${x.sets.length?`<b>${esc(zapis(x.name,x.sets))}</b>`:''}${op.length?`<small>${esc(duza(op.join(' · ')))}</small>`:''}</div></div>${ch?`<div class="chips zda">${ch}</div>`:''}</div>`}
export function rysuj(o){const D={'-1':'Wczoraj','-2':'Przedwczoraj'}[o.dzien];
  return`<div class="card">${o.L.map(wiersz).join('')}${o.bez.length?`<div class="row tr-bez"><div>Bez: ${esc(o.bez.join(', '))}</div></div>`:''}</div>`+
    (o.pom.length?`<p class="cap" style="padding-left:0">Pominięte: ${esc(o.pom.map(x=>x.length>60?x.slice(0,60)+'…':x).join('; '))}</p>`:'')+
    `<div class="btns sbar"><button class="btn" data-a="tzZap"${o.ile?'':' disabled'}>Zapisz ${ser(o.ile)}${D?' · '+D:''}</button></div>`}

/* Wpisuje listę do treningu w. Seria ze zdania zajmuje kolejną nieodhaczoną z planu, a gdy ich brakuje, dochodzi nowa. Niepełna zostaje nieodhaczona, z tym, co wiadomo. */
export function wpisz(w,o=ost){if(!o)return 0;let n=0,t=o.dzien?+pd(shift(today(),o.dzien))+19*36e5:Date.now();
  if(o.dzien){w.date=shift(today(),o.dzien);w.start=t} // wczorajszy: umownie 19:00, jak przy cardio
  for(const x of o.L){if(!x.sets.length)continue;let e=x.e;if(!e){e={name:x.name,sets:[]};w.ex.push(e)}const wol=e.sets.filter(s=>!s.done);
    x.sets.forEach((q,i)=>{let s=wol[i];if(!s){s={w:'',r:'',done:false};e.sets.push(s)}s.w=q.w==null?'':kg(q.w);s.r=q.r??'';if(komplet(x.name,q)){s.done=true;s.t=t;n++}});t+=1} // t rośnie co ćwiczenie, więc w historii zostaje kolejność ze zdania
  w.ex=w.ex.filter(e=>e.sets.some(s=>s.done)||!o.bez.some(b=>nz(b)===nz(e.name)));
  return n}
