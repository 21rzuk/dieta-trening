/* „Popraw serie” w zapisanym treningu: serie zrobione i te, których nie odhaczono przed „Zakończ”, na jednej liście. Ptaszek znaczy to samo co w trakcie treningu,
   więc brakującą serię wystarczy odhaczyć albo wpisać jej liczby. Tu są rysowanie i kopia robocza (E), a zapis i arkusz w ui/app.js (akcje ew… i saveEW). */
import {num,same} from '../core/util.js?v=1.64.0';
import {BWX,jp,lastSets,noKg,stepFor} from '../core/trening.js?v=1.64.0';
import {naReke} from '../core/rece.js?v=1.64.0';
import {zDomyslem,zNie} from '../core/niezrobione.js?v=1.64.0';
import {pasN} from './pas.js?v=1.64.0';
export const VER='1.64.0';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),OK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l6 6L20 6"/></svg>';
export let E=null;let E0='';export const zmiana=()=>!!E&&JSON.stringify(E.ex)!==E0; // coś poprawione, a jeszcze nie zapisane
export function otworz(w,plan){ // plan: ćwiczenia planu o tej samej nazwie, tylko dla treningu bez pola nie
  E={id:w.id,ex:w.ex.map(e=>({...e,sets:e.sets.map(s=>({...s}))}))};
  if(!w.nie&&plan)zDomyslem(E.ex,plan);
  for(const{sets,...m}of w.nie||[]){let e=E.ex.find(e=>same(e.name,m.name));if(!e)E.ex.push(e={...m,sets:[]});if(m.zs)e.zs=1;e.sets.push(...sets.map(s=>({...s,done:false})))}
  E0=JSON.stringify(E.ex)}
export const brak=(e,s)=>noKg(e.name,s.w)?'w':num(s.r)>0?'':'r'; // której liczby brakuje, żeby seria mogła mieć ptaszek
const seria=(e,s,ei,si)=>{const l=`${esc(e.name)}, seria ${si+1}`;
  return`<div class="set${s.done?' done':''}"><span>${si+1}</span><input inputmode="decimal" aria-label="${l}: ciężar" value="${esc(String(s.w??'').replace('.',','))}" data-ew="${ei}:${si}:w"><input inputmode="numeric" aria-label="${l}: powtórzenia" value="${esc(s.r)}" data-ew="${ei}:${si}:r"><button class="ok" data-a="ewOk" data-e="${ei}" data-s="${si}" aria-label="${l}: zrobiona" aria-pressed="${!!s.done}">${OK}</button>${['w','r'].map(f=>pasN('ew',`data-f="${ei}:${si}:${f}" data-l="${l}" data-st="${f==='w'?stepFor(e.name):1}"`)).join('')}</div>`};
export const rysuj=()=>E.ex.map((e,ei)=>`<div class="ex ewx"><h3><span>${esc(e.name)}</span></h3><div class="set sethead"><span>#</span><span>${BWX.test(e.name)?'+kg':naReke(e.name)?'kg na rękę':'kg'}</span><span>${jp(e.name)}</span><span></span></div>${e.sets.map((s,si)=>seria(e,s,ei,si)).join('')}`+
  `<div class="chips tr-ewc"><button data-a="ewSer" data-e="${ei}" aria-label="+ Seria: ${esc(e.name)}">+ Seria</button>${e.sets.some(s=>!s.done)?`<button data-a="ewSil" data-e="${ei}" aria-pressed="${!!e.zs}">Zabrakło sił</button>`:''}</div></div>`).join('');
export function wpisz(k,v){ // liczba wpisana albo przesunięta palcem: brakująca seria z kompletem liczb od razu jest zrobiona; zwraca serię
  const[ei,si,f]=k.split(':'),e=E.ex[+ei],s=e&&e.sets[+si];if(!s)return null;if(num(v)!==num(s[f]))delete s.p; // poprawiona ręką seria przestaje być dopisana z planu
  s[f]=v;if(!s.done&&!brak(e,s))s.done=true;return s}
export const seriaNowa=ei=>{const e=E.ex[ei],l=e.sets.filter(s=>s.done).pop()||e.sets[e.sets.length-1]||{w:'',r:''},s={w:l.w,r:l.r};s.done=!brak(e,s);const i=e.sets.findIndex(s=>!s.done);e.sets.splice(i<0?e.sets.length:i,0,s)}; // przed niezrobionymi, bo dopisuje się serię, która była
export function dodaj(name){ // ćwiczenie, którego nie ma na liście; liczby z ostatniego razu czekają na ptaszek
  let i=E.ex.findIndex(e=>same(e.name,name));if(i<0)i=E.ex.push({name,sets:(lastSets(name,E.id)||[{w:'',r:''},{w:'',r:''},{w:'',r:''}]).map(({w,r})=>({w,r,done:false}))})-1;return i}
export function wynik(w){ // trening po poprawkach; 0 powtórzeń usuwa serię
  const ex=[],nie=[],zero=s=>String(s.r??'').trim()!==''&&!(num(s.r)>0);
  for(const{zs,...e}of E.ex){const D=e.sets.filter(s=>s.done&&num(s.r)>0).map(({dom,...s})=>s),{sets,...m}=e,N=sets.filter(s=>!s.done&&!zero(s)&&(!s.dom||zs));if(D.length)ex.push({...e,sets:D});if(N.length)nie.push({...m,sets:N.map(({w,r})=>({w,r})),...(zs?{zs:1}:{})})}
  return zNie({...w,ex},nie)}
