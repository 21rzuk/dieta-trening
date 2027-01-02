/* Propozycje pustego posiłku: dwie karty obok siebie na górze listy „Dodaj”, jedno stuknięcie wpisuje całość i zamyka listę. Na głównym ekranie ich nie ma: tam są tylko wpisy i przyciski, a wybór jest tam, gdzie się wybiera.
   Więcej kart nie ma celowo: każda następna kosztuje więcej czasu, niż oszczędza.
   Pierwsza jest najpewniejsza (core/typowe.js), druga różni się od niej więcej niż jedną rzeczą albo jest „Z lodówki”. Jedną inną rzecz załatwia wiersz poprawek zaraz po wpisaniu.
   kartaInit({render, toast, gone, close, put, pokaz, szukaj, znak}) raz na starcie (szukaj(i): lista „Dodaj”, która zamienia wpis i; znak: ptaszek, który zapisuje; close: zamyka listę; pokaz: przewija do wiersza „Zamień:”); karta(k, m) oddaje HTML propozycji na dzień k i posiłek m albo '';
   propozycje(k, m) to samo jako lista; calyDzien(k): wiersz „Cały dzień jak wczoraj” przy pustym dniu; wpiszProp(d) to akcja data-a="prop";
   poprawki(k, m): wiersz zmian po stuknięciu karty, popraw(d) to akcja data-a="pop"; nastepnyPosilek(k) mówi, który posiłek jest teraz (-1: nic więcej). */
import {pl,r,shift,today,uid} from '../core/util.js?v=1.68.0';
import {MEALS,S,day,kolej,terazPos,tot} from '../core/state.js?v=1.68.0';
import {BASE,foodAlts,jak,names,short} from '../core/foods.js?v=1.68.0';
import {ileInnych,typowe,zamiast,zmiany} from '../core/typowe.js?v=1.68.0';
import {kupione} from '../core/kupione.js?v=1.68.0';
import {lodowka,opis,poraNa} from '../core/lodowka.js?v=1.68.0';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let U={},ost={},po=null,lp=[]; // ost: propozycje takie, jak narysowane; po: świeżo wpisana karta {k, m, ids, z: składnik do zamiany, byl: [było, jest] po każdej zamianie; „było” wraca jako podpowiedź tylko przy swoim „jest”}; lp: narysowane poprawki
const TY=[0,1,2,3,4],Jak=k=>'J'+jak(k).slice(1);
/* Na karcie ma być widać cały zestaw, więc nazwy są jak w mowie: „Kurczak, ryż, brokuł”. Sposób przygotowania, procenty i gramy widać na liście zaraz po stuknięciu. */
const CECHA=/^(surow|such|ugotowan|gotowan|pieczon|smażon|duszon|grillowan|wędzon|panierowan|naturaln|śwież|domow|biał|żółt|czarn|pszenn|chud|półtłust|tłust|drobiow|kremow|mrożon|instant)(y|a|e|i)?$|%$/i;
const DWA=/^(masło|hot|ice|(ptasi|czekoladow|młod|grzan|biał|bit|czarn|czerwon|zielon|żółt|suszon|wegańsk|kruch|dzik|domow|śwież|pieczon|smażon|gotowan|duszon|wędzon|kiszon|marynowan|mrożon|słodk|mał|duż|gorąc|zimn)(y|a|e|i|ie)) /i; // pierwsze słowo samo nic nie mówi
let ZNANE;
export const krotka=(n,ile)=>{const s=short(n).replace(/ \([^)]*\)/g,'').split(',')[0].replace(/\s+/g,' ').trim()||n,m=/^(?:pierś|filet|udko|udka|udo|podudzie|polędwiczki) (?:z|ze) (kurczak|indyk)a/i.exec(s);if(m)return m[1][0].toUpperCase()+m[1].slice(1);const d=/^(?:kotlet|zupa) ([a-zà-ỹ]+[ya])(?= |$)/iu.exec(s);if(d)return d[1][0].toUpperCase()+d[1].slice(1); // „Schabowy”, „Pomidorowa”
  const po=/^\S+ (?:po|de) \S+/.exec(s);if(po)return po[0]; // „Ryba po grecku”: bez końca to inne danie
  const w=s.split(' '),swoj=!(ZNANE||(ZNANE=new Set(BASE.map(f=>f.name)))).has(n);if(swoj&&w.length<4)return s; // „Big Mac”, „Kotlet babci Zosi”: nazwę spoza listy podstawowej zna tylko ten, kto ją je, więc zostają trzy słowa
  const i=w.findIndex((x,j)=>j&&/^(z|ze|na|w|we|do|bez|od|pod|dla)$/.test(x));if(swoj)return w.slice(0,i===1?4:i>1?Math.min(i,3):3).join(' ').replace(/( (z|ze|na|w|we|do|bez|i|\d+|[^A-Za-zÀ-ÖØ-ỹ\d]+))+$/u,'');return w.slice(0,i>0?i:w.length).filter((x,j)=>!j||!CECHA.test(x)&&x!=='typu').filter((x,j)=>j<(ile>2&&!DWA.test(s)?1:2)||/^(zero|light)$/i.test(x)).join(' ')}; // „Cola zero” to nie cola
export const zestaw=it=>{const N=new Set(it.map(i=>i.name));return N.size<2?names(it):names(it.map(i=>({name:krotka(i.name,N.size)}))).split(' · ').map((x,j)=>j?x.replace(/^\p{Lu}(?=\p{Ll})/u,c=>c.toLowerCase()):x).join(', ')};
function zLodowki(k,m,T){ // tylko dziś i tylko przy najbliższym posiłku
  if(k!==today()||poraNa(k,new Date().getHours())!==m||!kupione().length)return{L:[]};return lodowka({nie:()=>TY.flatMap(x=>(x===m?T:typowe(x,k)).map(t=>t.it.map(i=>i.name)))})}
export function propozycje(k,m){ // [{l, tx, it, kcal}], najwyżej dwie
  const T=typowe(m,k),a=T[0],b=a&&(T.slice(1).find(t=>ileInnych(a.it,t.it)>1)||T[1]),L=[a,b].filter(Boolean).map(t=>({l:Jak(t.k),tx:zestaw(t.it),cz:names(t.it),it:t.it,kcal:tot(t.it).kcal,k:t.k}));
  const z=zLodowki(k,m,T);if(z.m===m)L.splice(1,z.L.length?1:0,...z.L.map(t=>({l:'Z lodówki',tx:zestaw(t.it),cz:t.it.map(opis).join(' · '),it:t.it,kcal:t.kcal,lod:1})));
  if(L.length>1&&L[0].tx===L[1].tx)L.forEach(t=>t.tx=t.cz); // dwa różne zestawy nie mogą nazywać się tak samo
  return L.slice(0,2)}
const zwykle=(m,k)=>{const D=Object.keys(S.days).filter(x=>x<k&&S.days[x].items.length&&!S.days[x].stol).sort().slice(-14);return D.length>0&&D.filter(x=>S.days[x].items.some(i=>i.meal===m)).length*2>=D.length}; // co najmniej co drugi dzień
export function nastepnyPosilek(k=today(),h=new Date().getHours()){ // dziś: pierwszy pusty po ostatnim wpisanym i nie wcześniejszy niż pora dnia; dzień wstecz: pierwszy pusty, który ktoś zwykle je
  const it=day(k).items,je=m=>it.some(i=>i.meal===m),dz=k===today();
  for(const m of dz?terazPos(k,h):kolej(k))if(m!==3&&!je(m)&&(dz||zwykle(m,k)))return m;
  return!je(3)&&zwykle(3,k)?3:-1}
export function karta(k,m){const L=ost[m]=propozycje(k,m);if(!L.length)return'';
  return`<div class="tpk" role="group" aria-label="Propozycje">${L.map((t,j)=>`<button class="tpc" data-a="prop" data-k="${k}" data-m="${m}" data-j="${j}"${t.lod?' data-z="lod"':''} aria-label="${esc(`${t.l}: ${t.cz}, ${r(t.kcal)} kcal`)}"><b class="tl">${esc(t.l)}</b><span class="tx">${esc(t.tx)}</span><span class="tk"><b>${r(t.kcal)}<small>kcal</small></b><i aria-hidden="true">${U.znak}</i></span></button>`).join('')}</div>`}
export function calyDzien(k){const w=shift(k,-1),y=day(w);if(day(k).items.length||y.stol||new Set(y.items.map(i=>i.meal)).size<2)return'';
  ost.d=[{l:'Cały dzień '+jak(w),it:y.items,dzien:1}];return`<button class="tpd" data-a="prop" data-k="${k}" data-m="d" data-j="0">${esc(ost.d[0].l)} · ${r(tot(y.items).kcal)} kcal</button>`}
export function wpiszProp(d){const m=+d.m,k=d.k,t=(ost[d.m]||[])[+d.j];if(!t)return;
  const dd=day(k,1),ids=t.it.map(i=>{const id=uid();dd.items.push({...i,id,meal:t.dzien?i.meal:m});return id});po=t.dzien?null:{k,m,ids};U.put('days',k);U.close();U.render();U.gone();
  U.toast((t.dzien?t.l:MEALS[m]+' '+t.l.split(' · ')[0].replace(/^./,x=>x.toLowerCase()))+': '+pl(ids.length,'produkt','produkty','produktów'),()=>{po=null;dd.items=dd.items.filter(i=>!ids.includes(i.id));U.put('days',k);U.render()});U.pokaz()}
/* Wiersz poprawek: najpierw gotowe zmiany z historii, potem składniki. Stuknięty składnik pokazuje w tym samym miejscu, co zamiast niego. Po poprawce zostają same składniki (gotowa zmiana byłaby cofnięciem tej poprzedniej), więc da się zamienić kilka rzeczy; znika po wpisaniu czegoś innego. */
export function poprawki(k,m){if(!po||po.k!==k||po.m!==m)return'';lp=[];
  const w=day(k).items,it=w.filter(i=>po.ids.includes(i.id));if(!it.length||!po.ids.includes(w[w.length-1].id)){po=null;return''}
  if(po.z&&!it.some(i=>i.name===po.z)){po.byl=[...po.byl||[],[po.z]];po.z=null} // zamieniona przez „Szukaj”: ten sam wpis, nowa nazwa
  const N=[...new Set(it.map(i=>i.name))],z=po.z,K=N.map(n=>krotka(n,N.length)),kr=n=>{const a=K[N.indexOf(n)];return a&&K.filter(x=>x===a).length<2?a:short(n)}; // składniki nazywają się tak jak na karcie, a gdy dwa skróciłyby się do tego samego, wracają pełne nazwy
  if(z){const g=it.filter(i=>i.name===z),H=zamiast(m,k,it,z,8),swoja=n=>H.find(i=>i.name===n),jest=new Set([...N,...(po.byl||[]).filter(b=>b[1]!==z).map(b=>b[0])]);
    if(N.length>1)lp.push({t:'Bez: '+kr(z),z,na:null});const G=foodAlts(g[0]);for(const f of[...H.slice(0,2),...G.slice(0,3),...H.slice(2),...G.slice(3)])if(!jest.has(f.name)&&lp.length<7&&!lp.some(x=>x.t===short(f.name))){jest.add(f.name);lp.push({t:short(f.name),z,na:swoja(f.name)||f})}lp.splice(N.length>1?2:1,0,{t:'Szukaj',z,szuk:g[0]})} // dwie rzeczy z historii, trzy z tej samej grupy (orzechy za orzechy), potem reszta
  else lp=[...(po.byl?[]:zmiany(m,k,it)).map(x=>({...x,t:!x.na?'Bez: '+kr(x.z):x.z?kr(x.z)+' → '+short(x.na.name):'+ '+short(x.na.name)})),...N.map(n=>({t:kr(n),wyb:n}))];
  return`<div class="chips tpz" role="group" aria-label="${z?'Zamiast: '+esc(short(z)):'Popraw posiłek'}">${z?`<span>${esc(kr(z))} →</span>`:''}${lp.map((x,j)=>`${x.wyb&&!lp[j-1]?.wyb?'<span>Zamień:</span>':''}<button data-a="pop" data-j="${j}"${x.wyb?` class="skl" aria-label="Zamień: ${esc(x.t)}"`:''}>${esc(x.t)}</button>`).join('')}</div>`}
export function popraw(d){const x=lp[+d.j];if(!x||!po)return;if(x.szuk)return U.szukaj(x.szuk);if(x.wyb){po.z=x.wyb;U.render();U.gone();return U.pokaz()}
  const p=po,k=p.k,dd=day(k,1),old=dd.items.slice(),G=old.filter(i=>p.ids.includes(i.id)&&i.name===x.z),n=x.na; // rzecz z historii ma swoją porcję, zamiennik z tej samej grupy bierze gramy poprzedniej
  const ile=G.length||1,nowe=n?(n.id?[{...n,id:uid(),meal:p.m}]:Array.from({length:ile},(_,j)=>{const g=G[j].g||100;return{id:uid(),meal:p.m,name:n.name,g,kcal:n.kcal*g/100,p:n.p*g/100,f:n.f*g/100,c:n.c*g/100}})):[];
  const ix=G.length?old.indexOf(G[0]):old.length;dd.items=old.filter(i=>!G.includes(i));dd.items.splice(ix,0,...nowe);po={k,m:p.m,byl:[...p.byl||[],[x.z,n&&n.name]],ids:[...p.ids.filter(id=>!G.some(i=>i.id===id)),...nowe.map(i=>i.id)]};U.put('days',k);U.render();U.gone();
  U.toast(!n?'Zdjęte: '+short(x.z):x.z?short(x.z)+' → '+short(n.name):'Dodano: '+short(n.name),()=>{const dod=dd.items.filter(i=>!old.includes(i)&&!nowe.includes(i));dd.items=[...old,...dod];po={...p,z:null};U.put('days',k);U.render()})}
export function kartaInit(u){U=u}
