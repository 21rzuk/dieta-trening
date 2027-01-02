/* Historia treningów z innej aplikacji (plik CSV z Hevy, Strong albo FitNotes) -> treningi Szlifu. Bez DOM i bez sieci: plik nie wychodzi z telefonu.
   czytaj(plik) daje wiersze, nazwy(...) dopasowuje ćwiczenia, zbuduj(...) składa treningi i oddziela te, które już są w dzienniku, plany(...) robi z nich plany.
   Pierwszy czytnik CSV napisał dział marketingu („Twój rok na płycie”).
   Na czym to stoi (22 grudnia 2026, z opisów innych aplikacji, które wczytują te pliki, i z pomocy Strong; układ Hevy zgadza się też z plikiem z jego własnego eksportera, ale całego pliku z czyjegoś konta nikt u nas nie miał):
   - Hevy: title,start_time,end_time,description,exercise_title,superset_id,exercise_notes,set_index,set_type,weight_kg|weight_lbs,reps,distance_km|distance_miles,duration_seconds,rpe
     data „5 Jan 2026, 17:00” z miesiącem w języku aplikacji; set_type: normal, warmup, dropset, failure; jednostka jest w nazwie kolumny
   - Strong, trzy odmiany: przecinki i goły „Weight” bez jednostki (trzeba zapytać), „Weight Unit” w wierszu albo średniki, cudzysłowy i „Weight (kg)” (od 6.2.4);
     Set Order: liczba, W rozgrzewka, D drop set, F do upadku, „Rest Timer” to przerwa, nie seria
   - FitNotes (Android): Date,Exercise,Category,Weight (kgs)|(lbs),Reps,Distance,Distance Unit,Time[,Comment]; bez godziny, nazwy treningu i rozgrzewek */
export const VER='1.66.0'; // porównuje ją ui/app.js (taSama)
import {nz,num,pl,r,shift} from './util.js?v=1.66.0';
import {EXLIB} from './trening.js?v=1.66.0';
import {ktore} from './nazwa-cw.js?v=1.66.0';
import {zAng,zPl} from './cwiczenia-en.js?v=1.66.0';

export class ZlyPlik extends Error{}
const zle=t=>{throw new ZlyPlik(t)};
const klucz=s=>nz(s).replace(/^\ufeff/,'').replace(/[^a-z0-9#]+/g,' ').trim();

/* ---------- bajty i CSV ---------- */
export function tekst(buf){const b=new Uint8Array(buf);if(!b.length)zle('Ten plik jest pusty.');
  const hex=[...b.slice(0,4)].map(x=>x.toString(16).padStart(2,'0')).join('');
  if(hex.startsWith('504b'))zle('To arkusz albo archiwum, a potrzebny jest zwykły plik CSV z tamtej aplikacji.');
  if(/^(25504446|89504e47|ffd8ff|47494638|53514c69|d0cf11e0)/.test(hex))zle('To nie jest plik CSV z treningami. W FitNotes wybierz eksport do arkusza, a nie kopię zapasową.');
  if(hex.startsWith('fffe'))return new TextDecoder('utf-16le').decode(b);if(hex.startsWith('feff'))return new TextDecoder('utf-16be').decode(b);
  let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch(e){t=new TextDecoder('windows-1250').decode(b)}
  if((t.slice(0,4000).match(/[\u0000-\u0008\u000e-\u001f]/g)||[]).length>8)zle('To nie jest plik CSV z treningami.');return t.replace(/^\ufeff/,'')}
function separator(t){const n={',':0,';':0,'\t':0,'|':0};let q=false; // liczony w pierwszym niepustym wierszu, poza cudzysłowami
  for(const c of t){if(c==='"')q=!q;else if(!q&&(c==='\n'||c==='\r')){if(Object.values(n).some(Boolean))break}else if(!q&&c in n)n[c]++}
  return Object.entries(n).sort((a,b)=>b[1]-a[1])[0][0]}
export function csv(t){const m=/^\s*sep=(.)\r?\n/i.exec(t);if(m)t=t.slice(m[0].length);const d=m?m[1]:separator(t),R=[];let w=[],f='',q=false,cale=false; // „sep=;” dopisuje Excel
  const pole=()=>{w.push(cale?f:f.trim());f='';cale=false},wiersz=()=>{pole();if(w.length>1||w[0])R.push(w);w=[]};
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"'&&!f.trim()){q=true;f='';cale=true}else if(c===d)pole();else if(c==='\n')wiersz();else if(c!=='\r')f+=c;else if(t[i+1]!=='\n')wiersz()}
  if(f||w.length)wiersz();return R}

/* ---------- liczby, czas i daty ---------- */
const liczba=x=>{let s=String(x??'').trim().replace(/[\s\u00a0]/g,'');if(!s)return NaN; // „82,5”, „1 234.5”, „1,234.5”
  if(s.includes(',')&&s.includes('.'))s=s.lastIndexOf(',')>s.lastIndexOf('.')?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');else s=s.replace(',','.');const v=parseFloat(s);return isFinite(v)?v:NaN};
export const sekundy=x=>{const s=String(x??'').trim();if(!s)return 0;let m;if((m=/^(?:(\d+):)?(\d+):(\d+)$/.exec(s)))return(+m[1]||0)*3600+ +m[2]*60+ +m[3]; // „1:05:00”, „1h 5m”, „3840”
  if(/[hms]/i.test(s)){const g=re=>+(re.exec(s)||[])[1]||0;return g(/(\d+)\s*h/i)*3600+g(/(\d+)\s*m/i)*60+g(/(\d+)\s*s/i)}const v=liczba(s);return v>0?v:0};
const MC='jan sty ene janv gen oca янв|feb lut fev sub фев|mar mrz maer мар|apr kwi abr avr nis апр|may maj mai mag май мая|jun cze juin giu haz июн|jul lip juil lug tem июл|aug sie ag aou авг|sep wrz set eyl сен|oct paz okt out ott eki окт|nov lis kas ноя|dec gru dez des dic ara дек'.split('|').map(x=>x.split(' '));
const miesiac=s=>{s=nz(s);let b=-1,l=0;MC.forEach((a,i)=>a.forEach(p=>{if(s.startsWith(p)&&p.length>l){b=i;l=p.length}}));return b+1};
function mdPierwszy(L){let a=0,b=0,am=0;for(const s of L){const m=/^(\d{1,2})[/-](\d{1,2})[/-]\d{2,4}/.exec(s);if(!m)continue;if(+m[1]>12)a++;if(+m[2]>12)b++;if(/[ap]\.?m\.?$/i.test(s))am++}return b>a||(!a&&!b&&am>0)} // 03/04/2026: kolejność rozstrzyga cała kolumna
const p2=n=>String(n).padStart(2,'0');
export function data(x,md=false){const s=String(x??'').trim();let y,m,d,g=12,i=0,q; // -> {k:'2026-03-28', t:ms, h: była godzina} albo null
  if((q=/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/.exec(s)))[y,m,d]=[+q[1],+q[2],+q[3]];
  else if((q=/^(\d{1,2})([-/.])\s?(\d{1,2})[-/.]\s?(\d{4}|\d{2})(?!\d)/.exec(s))){[d,m,y]=[+q[1],+q[3],+q[4]];if(md&&q[2]!=='.')[d,m]=[m,d];if(y<100)y+=2000}
  else if((q=/^(?:[A-Za-zÀ-ÖØ-ỹ]+\.?,?\s+)?(\d{1,2})\.?\s+(?:de\s+)?([A-Za-zÀ-ÖØ-ỹ]+)\.?,?\s+(?:de\s+)?(\d{4})/u.exec(s)))[d,m,y]=[+q[1],miesiac(q[2]),+q[3]];
  else if((q=/^(?:[A-Za-zÀ-ÖØ-ỹ]+\.?,\s+)?([A-Za-zÀ-ÖØ-ỹ]+)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})/u.exec(s)))[m,d,y]=[miesiac(q[1]),+q[2],+q[3]];else return null;
  const h=/(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?\s*([ap])?\.?m?/i.exec(s.slice(q[0].length));if(h){g=+h[1];i=+h[2];if(h[4])g=g%12+(/p/i.test(h[4])?12:0)}
  const D=new Date(y,m-1,d,g,i,h&&h[3]?+h[3]:0);if(y<2000||y>2100||!(m>=1&&m<=12)||D.getDate()!==d||D.getMonth()!==m-1)return null;return{k:`${y}-${p2(m)}-${p2(d)}`,t:+D,h:!!h}}

/* ---------- kolumny ---------- */
const KOL=Object.fromEntries(`data:start time|date|workout date|start|data
  kon:end time|end
  nazwa:title|workout name|workout|workout title|routine|nazwa treningu|trening
  cw:exercise title|exercise name|exercise|cwiczenie|nazwa cwiczenia
  kg:weight kg|weight kgs|ciezar kg
  lb:weight lbs|weight lb
  w:weight|ciezar
  jed:weight unit|unit|jednostka
  r:reps|repetitions|powtorzenia
  typ:set type
  nr:set order|set
  id:workout #|workout id
  sek:duration seconds|seconds|time
  czas:duration|workout duration|duration sec
  km:distance km
  mi:distance miles
  me:distance meters
  dy:distance
  dj:distance unit
  kat:category`.split('\n').map(x=>x.trim().split(':')).map(([k,v])=>[k,v.split('|')]));
const LB=.45359237,CARDIO=[[/\b(run|running|jog|jogging|sprint|sprinty|treadmill|bieg\w*|bieznia)\b/,'Bieganie'],[/\b(cycling|bike|biking|spinning|rower\w*)\b/,'Rower'],[/\b(swim|swimming|plywanie|basen)\b/,'Basen'],[/\b(walk|walking|hike|hiking|spacer|marsz)\b/,'Spacer'],[/\b(elliptical|row|rowing|rower|stair\w*|step mill|jump rope|jumping rope|skipping|hiit|aerobics|boxing|climbing|skiing|ski\w*|orbitrek|cardio|aerobik|boks|skakanka|wioslarz|trekking|schodowa|nartach|lyzwach)\b/,'Inne cardio']];
export const cardioZ=n=>{const s=klucz(n);if(/farmer|lunge|carry/.test(s))return'';for(const[re,x]of CARDIO)if(re.test(s))return x;return''};
/* czytaj(ArrayBuffer albo tekst) = {src, W:[{t,k,h,kon,tr,raw,w,lb,r,sek,m}], jed: czy plik mówi, w czym są ciężary, rozg, pom}. Błąd: ZlyPlik z tekstem dla człowieka. */
export function czytaj(we){const t=typeof we==='string'?we.replace(/^\ufeff/,''):tekst(we);if(!t.trim())zle('Ten plik jest pusty.');
  if(/^\s*</.test(t))zle('To strona internetowa, a nie plik CSV z treningami.');
  const R=csv(t),kol=h=>{const i=h.map(klucz);return Object.fromEntries(Object.entries(KOL).map(([n,a])=>[n,a.reduce((o,x)=>o>=0?o:i.indexOf(x),-1)]))};let hi=0,c=kol(R[0]||[]);
  for(let i=1;i<Math.min(6,R.length)&&c.cw<0;i++){const q=kol(R[i]);if(q.cw>=0){hi=i;c=q}} // nagłówek bywa pod tytułem arkusza
  const H=(R[hi]||[]).map(klucz);if(c.cw<0||c.data<0)zle(H.some(x=>/fat|waist|chest|neck|measurement/.test(x))?'Tu są pomiary ciała. W tamtej aplikacji wybierz eksport treningów.':'Nie widzę w tym pliku treningów. Potrzebny jest CSV z eksportu treningów z Hevy, Strong albo FitNotes.');
  const src=H.includes('exercise title')?'Hevy':H.includes('set order')?'Strong':H.includes('category')?'FitNotes':'CSV',at=(w,k)=>c[k]<0?'':String(w[c[k]]??'').trim(),L=R.slice(hi+1),md=mdPierwszy(L.map(w=>at(w,'data')));
  const jed=c.kg>=0||c.lb>=0||c.jed>=0&&L.some(w=>/kg|lb/i.test(at(w,'jed'))),W=[],o={src,W,jed,rozg:0,pom:0},ter=Date.now()+864e5;let daty=0;
  for(const w of L){const raw=at(w,'cw'),nr=at(w,'nr');if(!raw||/rest ?timer|^notes?$/i.test(nr))continue; // przerwy i notatki w Strong to osobne wiersze
    const d=data(at(w,'data'),md);if(!d||d.t>ter){o.pom++;continue}daty++;
    if(/warm|rozgrz/i.test(at(w,'typ'))||/^w\d*$|warm/i.test(nr)){o.rozg++;continue}
    let v=NaN,lb=false;if(at(w,'kg'))v=liczba(at(w,'kg'));else if(at(w,'lb')){v=liczba(at(w,'lb'));lb=true}else if(at(w,'w')){v=liczba(at(w,'w'));lb=jed?/lb|pound|funt/i.test(at(w,'jed')):null}
    const rp=r(liczba(at(w,'r'))),sek=r(sekundy(at(w,'sek'))),dy=liczba(at(w,'km'))*1000||liczba(at(w,'mi'))*1609.344||liczba(at(w,'me'))||liczba(at(w,'dy'))*({km:1000,kms:1000,mi:1609.344,mile:1609.344,miles:1609.344,m:1,meters:1,metres:1}[nz(at(w,'dj'))]||0);
    if(!(v>0))v=0;if(v>(lb?2200:1000)||rp>1000||!(rp>0)&&!(sek>0)){o.pom++;continue}
    const e=data(at(w,'kon'),md),dl=sekundy(at(w,'czas'))*(/^\d+$/.test(at(w,'czas'))||/[hms:]/i.test(at(w,'czas'))?1:0);
    W.push({t:d.t,k:d.k,h:d.h,kon:e&&e.t>d.t&&e.t-d.t<864e5?e.t:dl>0&&dl<86400?d.t+dl*1000:0,tr:at(w,'nazwa'),id:at(w,'id'),raw,w:v,lb,r:rp>0?rp:0,sek:sek<36e3?sek:0,m:dy>0&&dy<5e5?r(dy):0})}
  if(!W.length)zle(o.pom&&!daty?'Nie umiem odczytać dat w tym pliku. Przełącz tamtą aplikację na angielski i zrób eksport jeszcze raz.':'W tym pliku nie ma ani jednej serii.');return o}

/* ---------- nazwy ---------- */
const bezW=s=>klucz(s).replace(/\b(weighted|bodyweight|body weight|z obciazeniem|bez obciazenia)\b/g,'').replace(/\s+/g,' ').trim(); // „Pull Up” i „Pull Up (Weighted)” to jedno ćwiczenie: w Szlifie kg to dociążenie
/* Lista ćwiczeń z pliku, od najczęstszego: {raw, n, sure, alt, ile: treningów, kol: z czym by się skleiło, wlasna: nazwa z pliku}. zap: {nz(raw): nazwa} z poprzedniego wczytania, znane: nazwy z dziennika i planów */
export function nazwy(P,zap={},znane=[]){const M=new Map,Z=new Map([...znane,...EXLIB].map(n=>[nz(n).trim(),n]));
  for(const x of P.W){if(!x.r&&cardioZ(x.raw))continue;let e=M.get(x.raw);if(!e)M.set(x.raw,e={raw:x.raw,dni:new Set});e.dni.add(x.k)}
  const L=[...M.values()].map(e=>({raw:e.raw,ile:e.dni.size})).sort((a,b)=>b.ile-a.ile||(a.raw<b.raw?-1:1)),uz=new Map;
  for(const e of L){const z=zap[nz(e.raw)],w=Z.get(nz(e.raw).trim());let o=z?{n:z,sure:true,alt:[]}:w?{n:w,sure:true,alt:[]}:zAng(e.raw);const h=o?null:zPl(e.raw);if(h)o=h; // polska nazwa z Hevy
    if(!o&&/[ąćęłńóśźż]|\b(na|ze?|do|sztang\w*|hantl\w*|lawk\w*|przysiad\w*|wyciag\w*|drazk\w*)\b/i.test(e.raw)&&h!==false){o=ktore(nz(e.raw));if(o)o={...o,sure:false}} // nazwa wpisana po polsku: ktore() zgaduje z luźnego zdania, więc tu tylko pyta
    if(!o)o={n:e.raw,sure:true,alt:[],wlasna:1};
    const k=nz(o.n),b=uz.get(k);if(b&&!z&&bezW(b)!==bezW(e.raw))o={n:e.raw,sure:false,alt:[o.n],kol:b,wlasna:1};else if(!b)uz.set(k,e.raw); // dwa różne ćwiczenia z pliku nie sklejają się same: inne ciężary popsułyby cel
    Object.assign(e,o)}
  return L}

/* ---------- treningi ---------- */
const kgZ=(v,lb)=>{if(lb)v*=LB;const q=Math.round(v*100)/100;return lb||Math.abs(q*4-Math.round(q*4))>1e-6?Math.round(v*2)/2:q}; // ciężar z funtów do pół kilograma (102,06 → 102), z kilogramów bez zmian
const hash=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
const odcisk=w=>{const o={};for(const e of w.ex||[])for(const s of e.sets||[]){if(!(num(s.r)>0))continue;const k=Math.round(num(s.w)*2)/2+'x'+num(s.r);o[k]=(o[k]||0)+1}return o};
const ten=(a,b)=>{const x=odcisk(a),y=odcisk(b);let n=0,m=0;for(const k in x){n+=x[k];m+=Math.min(x[k],y[k]||0)}return n>=3&&m>=n*.6}; // ten sam trening zapisany w obu aplikacjach
/* zbuduj(P, {lb: plik bez jednostki jest w funtach, na: {raw: nazwa}}, stare) = {nowe:[trening], jest: ile już w dzienniku, serie, od, do}. Ten sam plik drugi raz daje te same id, więc nic nowego. */
export function zbuduj(P,{lb=false,na={}}={},stare={}){const G=new Map;
  for(const x of P.W){const kto=P.src==='FitNotes'||!x.h&&!x.tr?x.k:[x.id,x.t,x.tr].join('|');let g=G.get(kto);if(!g)G.set(kto,g={t:x.t,k:x.k,h:x.h,kon:0,tr:x.tr,ex:new Map,ca:new Map});g.kon=Math.max(g.kon,x.kon);
    const ca=!x.r&&cardioZ(x.raw);if(ca){const c=g.ca.get(ca)||{s:0,m:0};c.s+=x.sek;c.m+=x.m;g.ca.set(ca,c);continue}
    const n=na[x.raw]||x.raw,k=nz(n);let e=g.ex.get(k);if(!e)g.ex.set(k,e={name:n,sets:[]});const v=/z pomocą maszyny$/.test(n)?0:kgZ(x.w,x.lb===null?lb:x.lb);e.sets.push({w:v>0?String(v):'',r:String(x.r||x.sek),done:true})}
  const O=Object.values(stare),wDniu={};for(const w of O)(wDniu[w.date]=wDniu[w.date]||[]).push(w);const nowe=[];let jest=0,serie=0;
  for(const g of[...G.values()].sort((a,b)=>a.t-b.t)){const id='h'+hash(g.k+'|'+(g.h?new Date(g.t).toTimeString().slice(0,5):nz(g.tr))),st=wDniu[g.k]||[],kon=g.kon||g.t+1,baza={date:g.k,start:g.t,end:kon,imp:P.src};
    if(g.ex.size){const w={id,...baza,name:g.tr||'Trening',ex:[...g.ex.values()]};
      if(stare[id]||st.some(s=>!s.kind&&(g.h&&s.end&&Math.abs(s.start-g.t)<6e5||ten(w,s))))jest++;else{nowe.push(w);serie+=w.ex.reduce((n,e)=>n+e.sets.length,0)}}
    let i=0;for(const[n,c]of g.ca){const min=r(c.s/60),ci=id+'c'+i++;if(!(min>0&&min<=600))continue;if(stare[ci]||st.some(s=>s.kind&&s.name===n&&Math.abs(s.min-min)<=2)){jest++;continue}nowe.push({id:ci,...baza,end:g.t+min*6e4,kind:'cardio',name:n,min,...(c.m>0?{m:c.m}:{}),ex:[]})}}
  return{nowe,jest,serie,od:nowe.length?nowe[0].date:'',do:nowe.length?nowe[nowe.length-1].date:''}}

/* ---------- plany ---------- */
const AUTO=/^(early |late )?(morning|afternoon|evening|night|midday|noon|lunch|poranny|popoludniowy|wieczorny)\b|^(workout|trening|quick workout|new workout|empty workout)$/; // nazwy, które aplikacje nadają same: pora dnia, a nie plan
const med=a=>{const s=[...a].sort((x,y)=>x-y);return s[s.length>>1]};
export const zakres=rp=>rp<=5?'3-5':rp<=7?'5-8':rp<=11?'8-12':rp<=15?'12-15':'15-20';
/* Plany z ostatnich 8 tygodni historii: trening o tej samej nazwie zrobiony co najmniej 2 razy; ćwiczenia z ostatniego i te, które były w większości z ostatnich 4 */
export function plany(nowe){const S=nowe.filter(w=>!w.kind),kon=S.length?S[S.length-1].date:'',od=kon&&shift(kon,-56),G=new Map;
  for(const w of S)if(w.date>=od&&!AUTO.test(nz(w.name).trim())){const k=nz(w.name).trim();(G.get(k)||G.set(k,[]).get(k)).push(w)}
  return[...G.values()].filter(a=>a.length>1).map(a=>{const L=a.slice(-4).reverse(),dn={},ex=[],w0=L[0],licz=k=>L.filter(w=>w.ex.some(e=>nz(e.name)===k)).length;for(const w of a){const d=new Date(w.date+'T12:00').getDay();dn[d]=(dn[d]||0)+1}
    const[d,n]=Object.entries(dn).sort((x,y)=>y[1]-x[1])[0];
    for(const e of L.flatMap(w=>w.ex)){const k=nz(e.name);if(ex.some(x=>nz(x.name)===k)||!w0.ex.some(x=>nz(x.name)===k)&&licz(k)<=L.length/2)continue;
      const B=L.flatMap(w=>w.ex.filter(x=>nz(x.name)===k)),rp=med(B.map(x=>med(x.sets.map(s=>num(s.r)))));ex.push({name:e.name,sets:Math.min(10,Math.max(1,med(B.map(x=>x.sets.length)))),reps:/^plank$/i.test(e.name)||rp>30?rp+' s':zakres(rp)})}
    return{name:w0.name,...(n>=a.length*.6?{d:+d}:{}),ex,ile:a.length,ost:w0.date}}).sort((a,b)=>b.ile-a.ile).slice(0,7).sort((a,b)=>((a.d??9)+6)%7-((b.d??9)+6)%7||(a.ost<b.ost?-1:1))}
export const okres=(a,b)=>pl(Math.max(1,r((new Date(b)-new Date(a))/864e5/30.4)),'miesiąc','miesiące','miesięcy');
