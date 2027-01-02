/* Paragon: zdjęcie albo wklejony tekst, sprawdzenie i „Kupione ostatnio”. Czyta go core/paragon.js. Wczytuje się po stuknięciu (zPar w ui/app.js), także bez internetu.
   pg.par: niedokończone sprawdzanie {L: linie ze sprawdz(), d: data zakupów, open: rozwinięta linia, pom: rozwinięte pominięte, y: dokąd przewinąć}. Trzyma je ui/app.js, bo zostaje po zamknięciu arkusza, a do szkicu trafia na wypadek zamknięcia strony.
   Wiersze nie zmieniają miejsca po stuknięciu. */
import {nz,pl,r} from '../core/util.js?v=1.67.0';
import {S} from '../core/state.js?v=1.67.0';
import {short} from '../core/foods.js?v=1.67.0';
import {lsSet,persist} from '../platform/store.js?v=1.67.0';
import {czytajZdjecie,dataZakupow,dodajKupione,pozycje,sprawdz,zrzut} from './aparat.js?v=1.67.0';
import {drgIn} from './pas.js?v=1.67.0';
import {$} from './ruch.js?v=1.67.0';
export const VER='1.67.0'; // porównuje ją ui/app.js (taSama)
let IC,baza,brakP,close,dodaj,drg,esc,gone,loadDB8,pg,pisz,sheet,skan,toast; // z ui/app.js
export const init=u=>{({IC,baza,brakP,close,dodaj,drg,esc,gone,loadDB8,pg,pisz,sheet,skan,toast}=u)};
const drgBtn=b=>drgIn()?`<span class="hw">${b}${drgIn()}</span>`:b;
const parIle=()=>new Set(pg.par.L.filter(l=>l.c>=0&&l.c!==null).map(l=>nz(l.m[l.c].name))).size;
const parDo=l=>l.sek==='spr'&&!l.ruszone,parZost=()=>pg.par.L.filter(parDo).length,parNag=n=>n?'Do sprawdzenia: '+n:'Sprawdzone'; // parDo: linia czeka na spojrzenie
function parRow(l,i){const f=l.c>=0&&l.c!==null?l.m[l.c]:null,open=l.sek==='spr'||pg.par.open===i,mi=f?r(f.kcal)+' kcal na 100 g':l.c===-1?'Pominięte':'Wybierz produkt';
  const chips=open?`<div class="chips prc">${l.m.map((x,j)=>drgBtn(`<button data-a="parSet" data-i="${i}" data-j="${j}" aria-pressed="${l.c===j}">${esc(short(x.name))} <small>${r(x.kcal)}</small></button>`)).join('')}<button class="more" data-a="parFind" data-i="${i}">Szukaj</button>${drgBtn(`<button class="more" data-a="parSet" data-i="${i}" data-j="-1" aria-pressed="${l.c===-1}">Pomiń</button>`)}</div>`:'';
  const t=`<i class="ptk" aria-hidden="true">${l.c===-1?'':IC.ok}</i><div>${esc(f?f.name:l.n)}<small>${f?`<span class="pn2">${esc(l.n)}</span> · `:''}${mi}</small></div>`;
  return`<div class="prw${l.c===-1?' off':''}${parDo(l)?' do':''}${l.ruszone?' rus':''}" id="pr${i}">${l.sek==='spr'?`<div class="row">${t}</div>`:`<button class="row" data-a="parOpen" data-i="${i}" aria-expanded="${open}">${t}<em>${open?'Zwiń':'Zmień'}</em></button>`}${chips}</div>`}
function parBtn(){const n=parIle(),b=$('#parok');if(b){b.textContent=n?`Dodaj do kupionych (${n})`:'Nic nie wybrano';b.disabled=!n}const h=$('#parn');if(h)h.textContent=parNag(parZost())}
export function parShow(top){if(!pg.par)return skan();const sh=$('#sheet'),y=top==null?sh.scrollTop:top,G=k=>pg.par.L.map((l,i)=>l.sek===k?parRow(l,i):'').join(''),np=pg.par.L.filter(l=>l.sek==='pom').length,spr=G('spr'),ok=G('ok');
  sheet('Sprawdź zakupy',`${spr?`<p class="fh" id="parn" role="status"></p><div class="card">${spr}</div>`:''}${ok?`<p class="fh">Rozpoznane</p><div class="card">${ok}</div>`:''}${np?`<button class="btn ghost wide" data-a="parPom" aria-expanded="${!!pg.par.pom}">Pominięte: ${np}</button>${pg.par.pom?`<div class="card">${G('pom')}</div>`:''}`:''}<button class="btn ghost wide" data-a="skan" data-k="paragon">Dołóż kolejny paragon</button><div class="prs"><button class="btn wide" id="parok" data-a="parAdd"></button>${drgIn()}</div>`,'',null,'par');
  parBtn();sh.scrollTop=y}
export async function parPhoto(file){ // zdjęcie → tekst w telefonie; fit.ocr zostaje, gdy aplikacja padnie w trakcie (brak pamięci), wtedy podpowiadam wklejenie tekstu
  const st=$('#prst'),say=h=>{if(st.isConnected)st.innerHTML='<span class="spin"></span> '+h},lab=$('#prl');if(!st)return;if(lab)lab.hidden=true;$('#prw').hidden=true;say('Czytam zdjęcie');lsSet('fit.ocr','1');
  const fo=$('#prf2'),im=new Image(),u=URL.createObjectURL(file),bar=k=>fo.style.setProperty('--cz',k);im.alt='';im.onerror=()=>{fo.hidden=true};im.src=u;fo.replaceChildren(im,document.createElement('i'));bar(0);fo.hidden=false;
  let t='',err=0;try{t=await czytajZdjecie(file,q=>{if(q.cz!=null)bar(q.cz);say(q.mb!=null?`Pobieram czytnik: ${r(q.mb)} z ${r(q.z)} MB, tylko za pierwszym razem`:`Czytam zdjęcie: ${r(q.cz*100)}%`)},undefined,zrzut)}catch(e){err=1}
  URL.revokeObjectURL(u);lsSet('fit.ocr','');if(!st.isConnected)return;if(t&&await parRead(t))return;
  fo.hidden=true;if(lab)lab.hidden=false;$('#prw').hidden=false;st.textContent=err?(await brakP()?'Do pierwszego zdjęcia potrzebny jest internet. Połącz się i wybierz zdjęcie jeszcze raz.':'Nie udało się odczytać zdjęcia. Spróbuj jeszcze raz albo wklej tekst z paragonu.'):'Nie widzę produktów na tym zdjęciu. Zrób je z bliska i w dobrym świetle.'}
const wpadaj=(box,co)=>{box.querySelectorAll(co).forEach((x,i)=>{if(i<14){x.style.setProperty('--i',i);x.classList.add('wp')}})}; // wiersze wpadają po kolei, tylko raz po wejściu
const parDraw=i=>{const el=$('#pr'+i);if(el)el.outerHTML=parRow(pg.par.L[i],i);parBtn()};
export function wybrany(i,f){const par=pg.par;if(!par||!par.L[i])return close();const l=par.L[i],k=l.m.findIndex(x=>nz(x.name)===nz(f.name));
  if(k>=0)l.c=k;else{l.m=[f,...l.m].slice(0,4);l.c=0}l.ruszone=1;parShow(par.y||0)}
async function parRead(t){ // tekst paragonu → ekran sprawdzenia; false, gdy nie ma w nim produktów
  if(!pozycje(t).length)return false;
  const st=$('#prst');if(st)st.innerHTML='<span class="spin"></span> Szukam produktów z paragonu';await loadDB8();await new Promise(ok=>setTimeout(ok,30));
  if(!$('#prst'))return true; // arkusz zamknięty w trakcie
  const par=pg.par,L=sprawdz(t,baza(),par?par.L:[]);pg.par={L:[...(par?par.L:[]),...L],d:dataZakupow(t)||(par?par.d:''),open:-1,pom:0};parShow(0);wpadaj($('#sheet'),'.prw');drg();return true}
export const akcje={
  parBack(){if(pg.par)parShow(0)},
  async parPaste(){let t='';try{t=await navigator.clipboard.readText()}catch(e){}
    if(!$('#prbox'))return;if(t&&await parRead(t))return;
    $('#prbox').innerHTML=`<label for="prt">Wklej tutaj tekst z paragonu</label><textarea id="prt"></textarea><button class="btn wide" style="margin-top:8px" data-a="parGo">Czytaj</button>`;
    $('#prst').textContent=t?'W skopiowanym tekście nie widzę produktów.':'';pisz($('#prt'))},
  async parGo(){const t=$('#prt').value.trim();if(!t)return toast('Najpierw wklej tekst');if(!await parRead(t)&&$('#prst'))$('#prst').textContent='Nie widzę tu nazw produktów. Zaznacz na zdjęciu cały paragon i skopiuj jeszcze raz.'},
  parOpen(d){const i=+d.i,o=pg.par.open;pg.par.open=o===i?-1:i;if(o>=0&&o!==i)parDraw(o);parDraw(i);gone()},
  parSet(d){const l=pg.par.L[+d.i];const bylo=parZost();l.c=+d.j;l.ruszone=1;drg();parDraw(+d.i);const el=$('#pr'+d.i);el.classList.add('teraz');
    if(bylo&&!parZost()){const b=$('#parok');b.classList.remove('bum');b.offsetWidth;b.classList.add('bum')}},
  parPom(){pg.par.pom=!pg.par.pom;parShow();gone()},
  parAdd(){const was=pg.par;if(!was||!parIle())return;const b={...S.bought},m={...S.par},n=dodajKupione(was.L,was.d);persist();pg.par=null;drg();dodaj();wpadaj($('#fl .card'),'.row');
    toast('Dodano do kupionych: '+pl(n,'produkt','produkty','produktów'),()=>{S.bought=b;S.par=m;persist();pg.par=was;parShow(0)})},
};
