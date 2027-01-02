/* Własny produkt: liczby ze zdjęcia etykiety albo z samej nazwy. Wczytuje się w tle, gdy jest już baza, a najpóźniej po stuknięciu (zEt w ui/app.js), także bez internetu.
   Zdjęcie czyta ten sam czytnik co paragon, liczby na 100 g wybiera core/etykieta.js. Na ekranie obok wycinka z tabelą, w kolejności z etykiety, żeby porównać jednym spojrzeniem.
   et trzyma ui/app.js: et.w to otwarte okno, przy zdjęciu {o: wynik, im: wycinek zdjęcia, nm: wpisana nazwa}. */
import {d1,dshort,num,r,today,uid} from '../core/util.js?v=1.67.0';
import {MEALS,S} from '../core/state.js?v=1.67.0';
import {BASE} from '../core/foods.js?v=1.67.0';
import {regula} from '../core/miary.js?v=1.67.0';
import {dopelnij,zgadnij} from '../core/zgadnij.js?v=1.67.0';
import {lsSet,put} from '../platform/store.js?v=1.67.0';
import {drgIn} from './pas.js?v=1.67.0';
import {$} from './ruch.js?v=1.67.0';
export const VER='1.67.0'; // porównuje ją ui/app.js (taSama)
let LIM,baza,brakP,brudne,drg,esc,et,etyGal,etyIn,etyRada,gf,hm,loadDB,nbFmt,nbx,pisz,pobranie,porcja,posilek,sheet,toast,wlDodaj,wrong,zamiana,aparat,kawalki,kadr,gdzie,etykieta; // z ui/app.js i z ui/aparat.js
export const init=u=>{({LIM,baza,brakP,brudne,drg,esc,et,etyGal,etyIn,etyRada,gf,hm,loadDB,nbFmt,nbx,pisz,pobranie,porcja,posilek,sheet,toast,wlDodaj,wrong,zamiana}=u);aparat=u.potem(()=>import('./aparat.js?v=1.67.0'),m=>{({kawalki,kadr,gdzie,etykieta}=m)})};
const ETY=[['ek','Kalorie','kcal','kcal',4.6],['ef','Tłuszcz','g','f',3.6],['ec','Węglowodany','g','c',3.6],['ep','Białko','g','p',3.6]];
export async function etyFoto(file){ // fit.ocr jak przy paragonie: zostaje, gdy aplikacja padnie w trakcie
  const nm=(($('#etn')||$('#fn')||{}).value||'').trim();sheet('Etykieta','<div class="pfo" id="etz"></div><p class="cap" id="ets" role="status" style="padding-left:0"></p><div id="etb"></div>');
  const st=$('#ets'),fo=$('#etz'),im=new Image(),u=URL.createObjectURL(file),say=h=>{if(st.isConnected)st.innerHTML='<span class="spin"></span> '+h};im.alt='';im.onerror=()=>{fo.hidden=true};im.src=u;fo.append(im,document.createElement('i'));say('Czytam zdjęcie');lsSet('fit.ocr','1');
  let l=null,o=null;try{await aparat();l=await kawalki(file,q=>{if(q.cz!=null)fo.style.setProperty('--cz',q.cz);say(q.mb!=null?`Pobieram czytnik: ${r(q.mb)} z ${r(q.z)} MB, tylko za pierwszym razem`:`Czytam etykietę: ${r(q.cz*100)}%`)},undefined,kadr,gdzie);o=etykieta(l)}catch(e){}
  URL.revokeObjectURL(u);lsSet('fit.ocr','');if(!st.isConnected)return;
  if(o){et.w={o,im:l.widok,nm};etyShow();drg();return}
  fo.hidden=true;et.nm=nm||et.nm;st.textContent=l?'Nie widzę tabeli na tym zdjęciu. '+etyRada:await brakP()?'Do pierwszego zdjęcia potrzebny jest internet. Połącz się i spróbuj jeszcze raz albo wpisz liczby.':'Nie udało się odczytać zdjęcia. Spróbuj jeszcze raz albo wpisz liczby.';
  $('#etb').innerHTML=etyIn('Zrób zdjęcie jeszcze raz')+etyGal()+'<button class="btn sec2 wide" data-a="newFood" data-k="1">Wpisz ręcznie</button>'}
const etyNazwa=()=>{const n='Z etykiety, '+dshort(today())+' '+hm(Date.now());let i=1;while(Object.values(S.foods).some(f=>f.name===n+(i>1?` (${i})`:'')))i++;return n+(i>1?` (${i})`:'')}; // dwa zdjęcia w tej samej minucie to dwa produkty
const etyPor=n=>et.w.o.porcje[0]||(n?regula(n,et.w.o.kcal).g:100); // na opakowaniu nie ma porcji: zwykła z nazwy, jak przy produkcie wpisanym ręcznie
function etyShow(){const{o,im}=et.w,ml=o.ml?'ml':'g',inne=zamiana(),nm=et.w.nm||et.nm,G=[...new Set([...o.porcje,100])]; // przy zamianie i paragonie liczy się tylko produkt, porcja jest już znana
  sheet(inne?'Etykieta':'Dodaj do: '+MEALS[posilek()],`<div class="etw" id="etw"></div><p class="cap" id="ett" style="padding-left:0" role="status">${o.spr.length?(o.spr.length>1?'Zaznaczonych liczb nie widać dobrze. Porównaj je ze zdjęciem.':'Zaznaczonej liczby nie widać dobrze. Porównaj ją ze zdjęciem.'):`Na 100 ${ml}. Porównaj ze zdjęciem.`}</p><div class="mr">${ETY.map(([id,lab,u,k,w])=>`<div class="mrr${o.spr.includes(k)?' spr':''}"><label for="${id}">${lab}${o.spr.includes(k)?'<b>sprawdź</b>':''}</label>${nbx(id,nbFmt(id,o[k]),lab,u,w)}</div>`).join('')}</div>${inne?'':`<div class="mrr etg"><label for="eg">Porcja</label>${nbx('eg',nbFmt('eg',etyPor(nm)),'Porcja',ml,3.6)}</div>${o.porcje.length>1?`<div class="chips">${G.map(g=>`<button data-a="etySet" data-g="${g}">${g} ${ml}</button>`).join('')}</div>`:''}`}<label for="etn">Nazwa, można pominąć</label><input id="etn" maxlength="90" autocomplete="off" value="${esc(nm)}" placeholder="np. Skyr waniliowy">${etyIn('Zrób zdjęcie jeszcze raz',' ghost')}<div class="sbar"><button class="btn wide" data-a="etyAdd" id="eta"></button>${drgIn()}</div>`,'',null,'ety');
  if(im){im.setAttribute('role','img');im.setAttribute('aria-label','Tabela ze zdjęcia');$('#etw').append(im)}else $('#etw').hidden=true;etyUpd();brudne()}
/* Własny produkt: człowiek podaje nazwę (zwykle jest już z pola „Szukaj”) i ewentualnie kalorie. Resztę podpowiadają podobne produkty (core/zgadnij.js), a każda poprawka palcem dopasowuje to, czego nikt nie ruszył.
   Pola są te same co przy etykiecie, więc zapisuje je to samo etyAdd. et.w: {wl: 1, nm, id: gdy poprawiam zapisany produkt, rec: liczby człowieka, z: podpowiedź} */
const RECK={ek:'kcal',ep:'p',ef:'f',ec:'c',eg:'g'};
let zgL=null;const zgBaza=()=>(zgL&&zgL.db===baza()?zgL:zgL={db:baza(),L:[...BASE,...(baza()?baza().L:[])]}).L;
function wlShow(){const w=et.w,inne=zamiana(),rz=(id,lab,u,k)=>`<div class="mrr"><label for="${id}">${lab}</label>${nbx(id,'',lab,u,k,' ')}</div>`;
  sheet(w.id?'Popraw produkt':'Własny produkt',`<label for="etn">Nazwa</label><input id="etn" maxlength="90" autocomplete="off" value="${esc(w.nm)}" placeholder="np. Leczo z cukinią"><div id="wlp"><div class="mr">${inne||w.id?'':rz('eg','Porcja','g',3.6)}${rz('ek','Kalorie na 100 g','kcal',4.6)}</div><button class="wlm" data-a="wlMak" id="wlb"></button><div class="mr" id="wlr"${w.id?'':' hidden'}>${ETY.slice(1).reverse().map(([id,lab,u,,k])=>rz(id,lab,u,k)).join('')}</div></div><p class="cap" id="ett" style="padding-left:0" role="status"></p>${w.id?'':etyIn('Zrób zdjęcie etykiety',' ghost')+'<p class="cap" id="prm" style="padding:0"></p>'}<div class="sbar"><button class="btn wide" data-a="etyAdd" id="eta"></button>${drgIn()}</div>${w.id?`<button class="btn ghost wide" data-a="delFood" data-id="${esc(w.id)}">Usuń produkt z mojej bazy</button>`:''}`,'',null,'ety');
  wlLicz();if(!w.id)pobranie();if(!w.nm)pisz($('#etn'));if(!baza())loadDB().then(()=>{if(et.w===w){w.dla=null;wlLicz()}})}
export function wlLicz(src){const w=et.w,n=$('#etn')&&$('#etn').value.trim();if(n==null)return;if(w.dla!==n){w.dla=n;w.z=n.length>1?zgadnij(n,zgBaza()):null}
  const z=w.z||{kcal:0,p:0,f:0,c:0,ile:0},o=dopelnij(z,w.rec),wie=o.kcal>0||w.rec.kcal!=null;w.o={porcje:[],kcal:o.kcal};o.g=w.rec.g??(z.ile?z.g:w.z?regula(n,wie?o.kcal:null).g:100);
  for(const[id,k]of Object.entries(RECK)){const el=$('#'+id);if(el&&id!==src&&w.rec[k]==null)el.value=id==='eg'||wie?nbFmt(id,o[k]):''}
  const T=['p','f','c'].map(k=>d1(num($('#e'+k).value)));$('#wlp').hidden=!n;$('#wlb').hidden=!wie||!$('#wlr').hidden;$('#wlb').innerHTML=`<span>Białko <b>${T[0]}</b> · tłuszcz <b>${T[1]}</b> · węgl. <b>${T[2]}</b> g</span><u>Popraw</u>`; // bez nazwy widać samo pole na nazwę, a makro dopiero na prośbę
  $('#ett').textContent=w.id?'Zmiana dotyczy następnych wpisów. Dni już zapisane zostają bez zmian.':!n?'':!z.ile?'Nie znam nic podobnego. Podaj kalorie, resztę dopasuję.':Object.keys(w.rec).some(k=>k!=='g')?'':z.pewne?'Zgadnięte z podobnych produktów.':'Zgadnięte, ale podobne rzeczy bardzo się różnią. Sprawdź kalorie.';etyUpd()}
const wlPola=()=>{for(const[id,k]of Object.entries(RECK))if($('#'+id)&&et.w.rec[k]!=null)$('#'+id).value=nbFmt(id,et.w.rec[k]);wlLicz()};
export function etyUpd(id){if(!$('#eta'))return;if(id&&et.w.wl){const el=$('#'+id);et.w.rec[RECK[id]]=el.value.trim()?num(el.value):null;return wlLicz(id)}
  const m=id&&$('#'+id).closest('.spr');if(m){m.classList.remove('spr');m.querySelector('label b').remove()} // poprawiona liczba nie jest już „do sprawdzenia”
  if(m&&!$('#sheet .spr'))$('#ett').textContent=`Na 100 ${et.w.o.ml?'ml':'g'}. Porównaj ze zdjęciem.`;
  const g=$('#eg')&&num($('#eg').value);document.querySelectorAll('[data-a=etySet]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.g===g)));
  $('#eta').textContent=$('#eg')?`Dodaj ${gf(g)} ${et.w.o.ml?'ml':'g'} · ${r(num($('#ek').value)*g/100)} kcal`:et.w.id?'Zapisz':'Zapisz produkt';if(et.w.wl){const el=$('#eta');if(!$('#etn').value.trim())el.textContent='Podaj nazwę';else if(!$('#ek').value.trim())el.textContent='Podaj kalorie na 100 g'}}
export const nowy=()=>{if(et.nm)et.nm=et.nm[0].toUpperCase()+et.nm.slice(1);et.w={wl:1,nm:et.nm,rec:{}};wlShow()};
export const popraw=id=>{const f=S.foods[id];if(!f)return;et.w={wl:1,id:f.id,nm:f.name,rec:{kcal:r(f.kcal),p:f.p,f:f.f,c:f.c}};wlShow();wlPola()};
export const wroc=x=>{et.kod=x.k;et.w=x.w;wlShow();wlPola();if(['p','f','c'].some(k=>et.w.rec[k]!=null))$('#wlr').hidden=false;brudne()}; // okno ze szkicu
export const akcje={
  wlMak(){$('#wlr').hidden=false;wlLicz()},
  etySet(d){$('#eg').value=nbFmt('eg',+d.g);etyUpd('eg')},
  etyAdd(){if(et.w.wl)for(const i of['#etn','#ek'])if(!$(i).value.trim()){if(document.activeElement===$(i))toast($('#eta').textContent);return pisz($(i))}
    const v=k=>num($('#e'+k).value),kc=v('k'),p=v('p'),f=v('f'),c=v('c'),eg=$('#eg');
    if(wrong([[$('#ek'),'kalorie na 100 g',LIM.k100],[$('#ef'),'tłuszcz na 100 g',100],[$('#ec'),'węglowodany na 100 g',100],[$('#ep'),'białko na 100 g',100],...(eg?[[eg,'porcja w gramach',LIM.g]]:[])]))return;
    if(p+f+c>102)return toast('Białko, tłuszcz i węglowodany to razem najwyżej 100 g w 100 g produktu');if(eg&&num(eg.value)<=0)return toast('Podaj ilość w gramach');
    const nm=$('#etn').value.trim();if(et.w.id){const x=S.foods[et.w.id];Object.assign(x,{u:Date.now(),name:nm,kcal:kc,p,f,c});et.w=null;put('foods',x.id);return porcja(x)}
    const id=uid(),g=eg?num(eg.value):etyPor(nm),x=S.foods[id]={id,u:Date.now(),name:nm||etyNazwa(),kcal:kc||p*4+c*4+f*9,p,f,c,g,...(et.kod?{code:et.kod}:{})};et.kod=et.nm='';et.w=null;put('foods',id);
    if(eg)wlDodaj(x,g);else porcja(x)}}; // bez ilości: zamiana produktu albo linia paragonu
