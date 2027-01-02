/* ---------- plan z tekstu ----------
   „Nowy plan”: jedno pole na zdanie z mikrofonu albo wklejone notatki, także kilka dni naraz. Czyta je core/plan-zdanie.js w telefonie, bez sieci,
   a pod polem od razu stoją gotowe dni. Pole otwiera A.zpNew w ui/app.js, żeby klawiatura wyszła w tym samym stuknięciu, a reszta dochodzi stąd. Poprawki (zp.fix) trzymają się ćwiczenia, więc zostają, gdy tekst rośnie dalej (dyktowanie). */
import {EXLIB,WDL,goalTxt} from '../core/trening.js?v=1.66.0';
import {nz,pl,same,today,uid} from '../core/util.js?v=1.66.0';
import {S} from '../core/state.js?v=1.66.0';
import {del,put} from '../platform/store.js?v=1.66.0';
import {planZ} from '../core/plan-zdanie.js?v=1.66.0';
import {$} from './ruch.js?v=1.66.0';
export const VER='1.66.0'; // porównuje ją ui/app.js (taSama)
let LIM,close,esc,gone,render,toast;export const init=u=>{({LIM,close,esc,gone,render,toast}=u)}; // z ui/app.js
let zp=null;
const ZPR=['5-8','8-12','12-15','max'];
const zpF=k=>zp.fix[k]||(zp.fix[k]={}),zpE=k=>zp.dni.flatMap(d=>d.ex).find(e=>e.k===k),zpKeep=()=>{const y=$('#sheet').scrollTop;zpDraw();$('#sheet').scrollTop=y};
const zpSek=t=>t.replace(/^(\d+)(?:-(\d+))? min$/,(m,a,b)=>(b||a)>10?m:a*60+(b?'-'+b*60:'')+' s'); // „plank 3x1 min” to 60 s
function zpRead(){const o=planZ(zp.txt),ile={};zp.pom=o.pom;
  zp.dni=o.dni.map((d,i)=>({k:i,name:zp.naz[i]??(d.name||(d.wd!=null?WDL[d.wd]:o.dni.length>1?'Trening '+String.fromCharCode(65+i%26):'Trening')),wd:i in zp.wd?zp.wd[i]:d.wd,
    ex:d.ex.map(e=>{const b=i+'|'+nz(e.raw),k=b+'|'+(ile[b]=(ile[b]||0)+1),f=zp.fix[k]||{};
      return{k,raw:e.raw,name:f.name??e.name,sure:f.name!=null||e.sure,alt:e.alt,s:f.s??e.s??3,r:f.r??(e.czas?zpSek(e.czas):e.r??'8-12'),bez:f.s==null&&f.r==null&&e.s==null&&e.r==null&&!e.czas,del:f.del}}).filter(e=>!e.del)})).filter(d=>d.ex.length)}
function zpDraw(){const box=$('#zpl');if(!box)return;zpRead();const D=zp.dni,L=D.flatMap(d=>d.ex),n=L.length,bez=L.filter(e=>e.bez).length;
  if(!n){box.innerHTML=`<p class="cap" style="padding-left:0">${zp.txt.trim().length>3?'Nie widzę tu jeszcze ćwiczeń. Napisz nazwę i liczby, np. „ława 4x6”.':'Mikrofon jest na klawiaturze. Może być kilka dni naraz.'}</p><button class="btn sec2 wide" style="margin-top:6px" data-a="editR">Ułóż ręcznie</button>`;return}
  box.innerHTML=(bez?`<p class="cap" style="padding:10px 0 0">${bez===n?'W tekście nie ma serii ani powtórzeń, wstawione jest':'Gdzie nie było liczb, wstawione jest'} 3 × 8–12.</p>`:'')+
    D.map(d=>`<div class="zpd"><div class="zph"><input data-zn="${d.k}" value="${esc(d.name)}" maxlength="60" aria-label="Nazwa planu"><select data-zw="${d.k}" aria-label="Dzień tygodnia"><option value="">Bez dnia</option>${[1,2,3,4,5,6,0].map(w=>`<option value="${w}"${d.wd===w?' selected':''}>${WDL[w]}</option>`).join('')}</select></div><div class="card">${d.ex.map(zpRow).join('')}</div></div>`).join('')+
    (zp.pom.length?`<p class="cap" style="padding-left:0">Pominięte: ${esc(zp.pom.map(x=>x.length>60?x.slice(0,60)+'…':x).join('; '))}</p>`:'')+
    `<div class="btns sbar"><button class="btn" data-a="zpSave">Zapisz ${D.length>1?pl(D.length,'dzień','dni','dni')+' · ':''}${pl(n,'ćwiczenie','ćwiczenia','ćwiczeń')}</button></div>`}
function zpRow(e){const on=zp.open===e.k,k=esc(e.k),R=ZPR.includes(e.r)?ZPR:[e.r,...ZPR];
  return`<div class="zpx${on?' on':''}"><button class="row" data-a="zpOpen" data-k="${k}" aria-expanded="${on}"><div>${esc(e.name)}${e.sure?'':`<small>„${esc(e.raw)}”, sprawdź, czy o to chodzi</small>`}</div><b class="zpn">${esc(goalTxt(e.s,e.r))}</b></button>`+
    (!e.sure&&e.alt.length&&!on?`<div class="chips zda"><button data-a="zpAlt" data-k="${k}" data-n="${esc(e.name)}">Tak</button>${e.alt.map(a=>`<button data-a="zpAlt" data-k="${k}" data-n="${esc(a)}">${esc(a)}</button>`).join('')}</div>`:'')+
    (on?`<div class="zpe"><div class="szt"><label>Serie</label><button class="ib" data-a="zpSer" data-k="${k}" data-n="-1" aria-label="Mniej serii">−</button><b>${e.s}</b><button class="ib" data-a="zpSer" data-k="${k}" data-n="1" aria-label="Więcej serii">+</button></div><div class="chips" role="group" aria-label="Powtórzenia">${R.map(x=>`<button data-a="zpRep" data-k="${k}" data-n="${esc(x)}" aria-pressed="${x===e.r}"${/^[\d-]+$/.test(x)?` aria-label="${x.replace('-','–')} powtórzeń"`:''}>${esc(x.replace('-','–'))}</button>`).join('')}</div><label for="zpi">Ćwiczenie</label><input id="zpi" data-zx="${k}" list="exl" value="${esc(e.name)}" maxlength="80" autocomplete="off"><datalist id="exl">${EXLIB.map(n=>`<option value="${esc(n)}">`).join('')}</datalist><div class="btns" style="margin-top:10px"><button class="btn sec2" data-a="zpDel" data-k="${k}">Usuń</button><button class="btn" data-a="zpOpen" data-k="${k}">Gotowe</button></div></div>`:'')+`</div>`}
function zpPole(t){const d=t.dataset; // pisanie w polach tego arkusza; true: pole było stąd
  if(t.id==='zpt'){zp.txt=t.value;zpDraw()}
  else if(d.zn!=null){zp.naz[d.zn]=t.value;zp.dni.find(x=>x.k===+d.zn).name=t.value}
  else if(d.zw!=null){const w=t.value===''?null:+t.value;zp.wd[d.zw]=w;zp.dni.find(x=>x.k===+d.zw).wd=w}
  else if(d.zx!=null){const n=t.value.trim();if(n){zpF(d.zx).name=n;zpE(d.zx).name=n;t.closest('.zpx').querySelector('.row>div').textContent=n}}
  else return false;
  return true}
export function zpRusz(){const t=$('#zpt');if(!t)return;zp={txt:t.value,dni:[],pom:[],fix:{},naz:{},wd:{},open:null};zpDraw();
  t.addEventListener('paste',()=>setTimeout(()=>{if(zp&&zp.dni.length)t.blur()},60))} // po wklejeniu klawiatura się chowa, żeby było widać gotowe dni
export const zpWpis=t=>!!zp&&zpPole(t);
export const akcje={
  zpOpen(d){const t=$('#zpt');if(t===document.activeElement)t.blur();zp.open=zp.open===d.k?null:d.k;zpKeep();gone()},
  zpAlt(d){zpF(d.k).name=d.n;zpKeep();gone()},
  zpSer(d){const e=zpE(d.k);zpF(d.k).s=Math.min(LIM.sets,Math.max(1,e.s+ +d.n));zpKeep()},
  zpRep(d){zpF(d.k).r=d.n;zpKeep()},
  zpDel(d){zpF(d.k).del=1;zp.open=null;zpKeep();gone();toast('Usunięto ćwiczenie',()=>{if(!zp)return;delete zpF(d.k).del;zpKeep()})},
  zpSave(){const ids=[],jest=n=>Object.values(S.routines).some(q=>same(q.name,n));
    zp.dni.forEach((x,i)=>{const b=x.name.trim()||'Trening';let n=b,j=2;while(jest(n))n=b+' '+j++;const id=uid()+i; // plan o tej nazwie już jest: „Push 2”
      S.routines[id]={id,o:Date.now()+i,c:today(),name:n,...(x.wd!=null?{d:x.wd}:{}),ex:x.ex.map(e=>({name:e.name,sets:e.s,reps:e.r}))};put('routines',id);ids.push(id)});
    zp=null;close();render();toast('Plan dodany: '+pl(ids.length,'trening','treningi','treningów'),()=>{ids.forEach(id=>del('routines',id));render()})}
};
