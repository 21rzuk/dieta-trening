/* Karta pustego posiłku: jedna propozycja zamiast kilku jedna pod drugą. Pierwszy jest najpewniejszy zestaw (core/typowe.js), następne wystają z boku i wjeżdżają palcem.
   Przewija przeglądarka (scroll-snap), bez własnego gestu. Stuknięcie w wystający brzeg tylko przysuwa kartę, wpisuje dopiero ta, którą widać w całości.
   kartaInit({render, toast, gone, put, znak}) raz na starcie (znak: ptaszek, który zapisuje); karta(k, m) oddaje HTML propozycji na dzień k i posiłek m albo '';
   propozycje(k, m) to samo jako lista; poRysowaniu() po każdym render(), żeby karta stała tam, gdzie ją przesunięto; wpiszProp(d, el) to akcja data-a="prop";
   nastepnyPosilek(k) mówi, który posiłek jest teraz (-1: nic więcej). Na czarnym tle karta stoi w elemencie z klasą naCz. */
import {pl,r,shift,today,uid} from '../core/util.js?v=1.36.0';
import {MEALS,S,day,tot} from '../core/state.js?v=1.36.0';
import {jak,names} from '../core/foods.js?v=1.36.0';
import {typowe} from '../core/typowe.js?v=1.36.0';
import {kupione} from '../core/paragon.js?v=1.36.0';
import {lodowka,opis} from '../core/lodowka.js?v=1.36.0';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let U={},st={k:'',m:{}},ost={}; // st: na której karcie stoi który posiłek oglądanego dnia; ost: propozycje takie, jak narysowane
const TY=[0,1,2,3],nr=(k,m)=>st.k===k&&st.m[m]||0,Jak=k=>'J'+jak(k).slice(1);
function zLodowki(k){ // tylko dziś i tylko przy najbliższym posiłku
  if(k!==today()||!kupione().length)return{L:[]};return lodowka({nie:TY.flatMap(m=>typowe(m,k).map(t=>t.it.map(i=>i.name)))})}
export function propozycje(k,m){ // [{l, tx, it, kcal, dzien}] od najpewniejszej
  const L=typowe(m,k).map(t=>({l:Jak(t.k),tx:names(t.it),it:t.it,kcal:tot(t.it).kcal,k:t.k})),d=day(k),w=shift(k,-1),y=day(w);
  const z=zLodowki(k);if(z.m===m)L.splice(1,0,...z.L.map(t=>({l:'Z lodówki'+(t.wcel?' · i jesteś w celu':S.settings.p>0?' · '+r(t.p)+' g białka':''),tx:t.it.map(opis).join(' · '),it:t.it,kcal:t.kcal,lod:1})));
  if(!d.items.length&&!y.stol&&new Set(y.items.map(i=>i.meal)).size>1&&m===Math.min(...y.items.map(i=>i.meal))) // cały dzień: zaraz za „Jak wczoraj”, a gdy pierwsza karta jest z innego dnia, na końcu
    L.splice(L[0]&&L[0].k===w?1:L.length,0,{l:'Cały dzień '+jak(w),tx:TY.filter(x=>y.items.some(i=>i.meal===x)).map(x=>MEALS[x]).join(' · '),it:y.items,kcal:tot(y.items).kcal,dzien:1});
  return L}
const zwykle=(m,k)=>{const D=Object.keys(S.days).filter(x=>x<k&&S.days[x].items.length&&!S.days[x].stol).sort().slice(-14);return D.length>0&&D.filter(x=>S.days[x].items.some(i=>i.meal===m)).length*2>=D.length}; // co najmniej co drugi dzień
export function nastepnyPosilek(k=today(),h=new Date().getHours()){ // dziś: pierwszy pusty po ostatnim wpisanym i nie wcześniejszy niż pora dnia; dzień wstecz: pierwszy pusty, który ktoś zwykle je
  const it=day(k).items,je=m=>it.some(i=>i.meal===m),dz=k===today(),ost=[2,1,0].find(je),od=dz?Math.max(ost==null?0:ost+1,h<11?0:h<17?1:2):0;
  for(let m=od;m<3;m++)if(!je(m)&&(dz||zwykle(m,k)))return m;
  return!je(3)&&zwykle(3,k)?3:-1}
export function karta(k,m){const L=ost[m]=propozycje(k,m);if(!L.length)return'';
  const h=L.map((t,j)=>`<button class="row tpl" data-a="prop" data-k="${k}" data-m="${m}" data-j="${j}"${t.lod?' data-z="lod"':''}><div><b class="tl">${esc(t.l)}</b><span class="tx">${esc(t.tx)}</span></div><b>${r(t.kcal)}</b><span class="tpp" aria-hidden="true">${U.znak}</span></button>`).join('');
  return L.length>1?`<div class="tpk" data-k="${k}" data-m="${m}" role="group" aria-label="${MEALS[m]}: propozycje, przesuń w bok">${h}</div>`:h}
const krok=e=>e.children[1].offsetLeft-e.children[0].offsetLeft,ktora=e=>Math.max(0,Math.min(e.children.length-1,r(e.scrollLeft/krok(e))));
export function poRysowaniu(){for(const e of document.querySelectorAll('.tpk')){const n=Math.min(nr(e.dataset.k,+e.dataset.m),e.children.length-1);if(n)e.scrollLeft=n*krok(e)}}
export function wpiszProp(d,el){const m=+d.m,k=d.k,t=(ost[m]||[])[+d.j],e=el&&el.closest('.tpk');if(!t)return;
  if(e&&ktora(e)!==+d.j)return e.scrollTo({left:+d.j*krok(e),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  const dd=day(k,1),ids=t.it.map(i=>{const id=uid();dd.items.push({...i,id,meal:t.dzien?i.meal:m});return id});U.put('days',k);U.render();U.gone();
  U.toast((t.dzien?'':MEALS[m]+' ')+(t.dzien?t.l:t.l.split(' · ')[0].replace(/^./,x=>x.toLowerCase()))+': '+pl(ids.length,'produkt','produkty','produktów'),()=>{dd.items=dd.items.filter(i=>!ids.includes(i.id));U.put('days',k);U.render()})}
export function kartaInit(u){U=u;
  document.addEventListener('scroll',e=>{const x=e.target;if(!x.classList||!x.classList.contains('tpk')||x.children.length<2)return;const k=x.dataset.k;if(st.k!==k)st={k,m:{}};st.m[+x.dataset.m]=ktora(x)},{capture:true,passive:true})}
