/* Zrobiony trening z jednego zdania, mówiony po powrocie: „5x8 ława, 100 kilo każda seria, wiosło 4x10 80, reszta jak w planie”. Wejście: mikrofon na zakładce Trening (A.tzMow w ui/app.js).
   Czyta core/trening-zdanie.js, tu powstaje lista do obejrzenia (nowy, lista, rysuj) i dopiero stuknięcie w „Zapisz” tworzy trening (nowyZapis).
   Zasady: zapisuje się tylko seria z kompletem liczb. Czego zdanie nie mówi, zostaje puste; plan podpowiada brakujący ciężar, ale wstawia go dopiero stuknięcie.
   „Jak w planie” bierze cele z planu, „jak ostatnio” serie z ostatniego razu. Czego czytnik nie zrozumiał, stoi pod listą. Zmiany z listy (fix) trzymają się słów ze zdania,
   więc zostają, gdy tekst rośnie dalej przy dyktowaniu. */
import {naReke} from '../core/rece.js?v=1.66.0';
import {porzadek} from '../core/superseria.js?v=1.66.0';
import {S,trwaD} from '../core/state.js?v=1.66.0';
import {dshort,e1,num,nz,pd,pl,shift,today,uid} from '../core/util.js?v=1.66.0';
import {BWX,best,cardios,cdist,domyslny,jp,kg,lastSets,mkEx,noKg,oddW,plany} from '../core/trening.js?v=1.66.0';
import {czyTrening as czySerie,dniTr,inne,jestTr,oCzym,trZ as trS,watpie} from '../core/trening-zdanie.js?v=1.66.0';
import {poprawT,poprawka} from '../core/poprawka-trening.js?v=1.66.0';
import {cardioZ} from '../core/cardio-zdanie.js?v=1.66.0';
import {zPlanu} from '../core/inaczej.js?v=1.66.0';
import {notatki} from '../core/kuchnia.js?v=1.66.0';
// basen i bieganie wychodzą ze zdania pierwsze, serie czyta się z tego, co zostało; „kebab po basenie” nie ma minut ani kilometrów, więc to nie trening
const trZ=(t,o)=>trS(cardioZ(t).tekst,o),czyCardio=t=>cardioZ(t).L.some(c=>c.min||c.m);
export const czyTrening=t=>czyCardio(t)||czySerie(t);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),duza=s=>s?s[0].toUpperCase()+s.slice(1):s,LIM={w:999,r:600};
let fix={}; // poprawki z listy {klucz: {name, kg, r}}
export const czysc=()=>{fix={}};
export const popraw=(k,o)=>{fix[k]={...fix[k],...o}};

/* ---------- poprawka samym tym, co się nie zgadza: „ława było 80”, „trzy serie, nie cztery” ----------
   Lista już stoi, zapadła cisza (0,7 s, zegar w ui/app.js), a potem ktoś mówi dalej w tym samym polu. PAUZY pamięta, co było w polu przy każdej takiej ciszy.
   Kawałek po ciszy albo jest poprawką tego, co na liście (core/poprawka-trening.js), albo dalszym ciągiem i czyta się go razem z resztą. Tekstu w polu nikt nie zmienia: pisze w nim dyktowanie.
   Gdy ktoś poprawi wcześniejsze słowa ręką, cisza po nich przestaje się liczyć i zdanie czyta się jako jedno. */
let PAUZY=[];
const poCiszy=t=>PAUZY.filter(p=>p.length<t.length&&t.startsWith(p)&&!(/[A-Za-zÀ-ÖØ-ỹ\d]$/u.test(p)&&/^([A-Za-zÀ-ÖØ-ỹ\d]|[.,]\d)/u.test(t.slice(p.length)))).sort((a,b)=>a.length-b.length);
export const cisza=t=>{t=t.trimEnd();if(t)PAUZY=[...poCiszy(t),t]};
const sPod=L=>L.map(s=>(s.w??'')+'x'+(s.r??'')).join(),zPod=t=>t.split(',').map(s=>s.split('x').map(v=>v===''?null:+v)).map(([w,r])=>({w,r}));
/* Czyta tekst z poprawkami. serieZ(x): serie, które ten wiersz ma naprawdę („jak w planie” to liczby z planu). Zwraca odczyt jak trZ, ale z naniesionymi poprawkami (x.pop: {bylo, byla, dop}), us: nazwy usuniętych, norm: tekst bez poprawek */
function zPoprawkami(tekst,op,serieZ=x=>x.sets||[],plan=[]){const P=poCiszy(tekst);let norm=P[0]||tekst,o=trZ(norm,op);if(!P.length)return{...o,us:[],norm};
  let us=[],pom=[],E=o.ex.map((x,_i)=>({...x,_i})),wcz=null,ost=''; // wcz: stan sprzed poprzedniego kawałka {E, norm, o, us, pom, ost, k: ten kawałek, nic: nie dołożył żadnej serii}
  const ten=(a,b)=>a&&b&&a.raw===b.raw&&a.name===b.name&&JSON.stringify([a.sets,a.plan,a.ost,a.ss,a.rp,a.zm])===JSON.stringify([b.sets,b.plan,b.ost,b.ss,b.rp,b.zm]),pelnych=o=>o.ex.reduce((n,x)=>n+(x.plan||x.ost||x.rp&&x.zm?1:(x.sets||[]).filter(s=>s.r>0&&(s.w!=null||noKg(x.name||x.raw,''))).length),0);
  // „cały plan zrobiony”, oddech, „tylko ława ostatnia 7”: różnica przy ćwiczeniu, o którym jeszcze nie było mowy, to dalszy ciąg zdania, a nie poprawka
  const roznica=(o,o1,k)=>o1.ex.length>o.ex.length&&o1.pom.length<=o.pom.length&&o.ex.every((x,i)=>ten(x,o1.ex[i]))&&o1.ex.slice(o.ex.length).every(x=>x.brak||x.sure&&!x.dw&&!x.zg&&(x.zm||x.sets&&x.sets.length)&&!E.some(y=>y.name===x.name))&&!/(^|[^a-zà-ỹ])(nie|było|był[aey]?|miało|źle|popraw[a-zà-ỹ]*|zamiast)(?![a-zà-ỹ])/iu.test(k);
  // naniesione na stan T poprawki z kawałka k albo null, gdy to dalszy ciąg
  const nanies=(T,k)=>{if(czyCardio(k))return null;const R=T.o.reszta?plan.filter(q=>!T.E.some(x=>nz(x.name||'')===nz(q))&&!T.us.includes(q)).map(name=>({name,sure:true,...(T.o.reszta===2?{ost:1}:{plan:1}),zResz:1})):[], // „reszta jak w planie” to też wiersze, które można poprawić
      B=[...T.E,...R].map((x,j)=>({...x,...(f=>f.name?{name:f.name,sure:true,own:0}:{})(fix[klucz(x)]||{}),sets:serieZ(x,T.norm),_j:j})),p=poprawka(B.filter(x=>!x.brak),(c=>c===T.norm?c:c.replace(/(?:[\s,]|(?:potem|później|i|a|oraz|jeszcze|na\s+koniec)(?=[\s,]*$))+$/iu,''))(cardioZ(T.norm).tekst),k,{...op,ost:T.ost});if(!p)return null;
    return{norm:T.norm,o:T.o,ost:(p.zm.filter(z=>!z.us).at(-1)||{}).name,pom:[...T.pom,...p.pom],us:[...T.us,...p.zm.filter(z=>z.us).map(z=>z.name||'')],E:p.ex.map(x=>{const b=B[x._j],st=b&&(b._j<T.E.length?T.E[b._j]:R[b._j-T.E.length]);if(b&&b.name===x.name&&b.raw===x.raw&&sPod(b.sets)===sPod(x.sets))return st.zResz?null:st;
      const z=p.zm.find(z=>z.name===(x.name||x.raw))||{};return{name:x.name,raw:x.raw||x.name,sure:x.sure,own:x.own,alt:x.alt,sets:x.sets,...(st&&st.ss?{ss:st.ss}:{}),_i:st&&st._i,pop:{bylo:st&&st.pop?st.pop.bylo:b?b.sets:null,byla:b&&b.name!==x.name?b.name||b.raw:st&&st.pop?st.pop.byla:'',dop:z.dop,k:(st&&st.pop?st.pop.k:0)+1}}}).filter(Boolean)}};
  [...P.slice(1),tekst].forEach((t,i)=>{let k=t.slice(P[i].length);if(!/[A-Za-zÀ-ÖØ-ỹ\d]/u.test(k)){if(wcz)wcz.k+=k;norm+=k;return}
    const T={E,norm,o,us,pom,ost},o1=trZ(norm+k,op),nic=pelnych(o1)<=pelnych(o),dalej=o.reszta&&roznica(o,o1,k),razem=!dalej&&wcz&&wcz.nic&&nic?nanies(wcz,wcz.k+k):null; // „ława”, oddech, „było 80”: poprawka też bywa powiedziana na dwa razy
    const N=razem||!dalej&&nanies(T,k);if(N){wcz=null;({E,norm,o,us,pom,ost}=N);return}
    wcz={...T,k,nic};ost='';norm+=k;E=[...E.map(x=>x._i==null||ten(o.ex[x._i],o1.ex[x._i])?x:o1.ex[x._i]&&{...o1.ex[x._i],_i:x._i}).filter(Boolean),...o1.ex.map((x,_i)=>({...x,_i})).slice(o.ex.length)];o=o1});
  return{...o,ex:E,pom:[...o.pom,...pom],us,norm}}
const klucz=x=>(x.raw?nz(x.raw):'='+x.name)+(x.pop?'*'+x.pop.k:''); // po poprawce wiersz zaczyna od nowa: stare „Raczej” i dopisany ciężar już się w nim liczą

/* ---------- jedno zdanie o jedzeniu i o treningu ----------
   „Na obiad schabowy, na treningu ława 5x5 100, potem shake”. Kawałki między przecinkami, „i” i „potem” rozdziela oCzym, a niejasny („ostatnia nie weszła”) idzie za poprzednim.
   „Wczoraj” obowiązuje dalej po obu stronach. Zwraca {jedz, tr}: dwa zdania, każde na swoją zakładkę, albo null, gdy to nie jest zdanie o jednym i drugim. */
const TNIJ=/[,;](?!\d)|\.(?=\s|$)|\s+(?=(?:[ai]\s+)?(?:potem|później|następnie|po\s+(?:treningu|siłowni|siłce|bieganiu|basenie|rowerze|spacerze|pływaniu)|przed\s+(?:treningiem|siłownią|siłką|bieganiem|basenem|rowerem|spacerem|pływaniem)|na\s+(?:treningu|siłowni|siłce)|trening|siłownia|siłka|rano|wieczorem|(?:na\s+)?(?:drugie\s+)?(?:śniadanie|obiad|kolacj[aęe]|przekąsk[aęi]|lunch|deser)|(?:zjad|zrobi|robi|wypi|wpad|wróci|pojecha)ł[ae]m|posz(?:edł|ł[ae])[ae]?m|dziś|dzisiaj|(?:przed)?wczoraj|biceps|triceps|barki|plank|dipy)(?![a-zà-ỹ])|(?:wycisk|przysiad|martw|wios[lł]|podciąg|pompk|rozpię|wznos|unosz|wykrok|suwnic|ugina|prostow|ściąga|brzuszk|ław(?:a|ę|k|c)|basen|(?:prze|po)?bieg|bieżni|(?:prze)?pływ|rower|spacer|orbitrek|(?:\d+\s+(?:min[a-zà-ỹ]*|km|kilometr[a-zà-ỹ]*)|pół\s+godziny)\s+(?:na\s+)?(?:basen|bieg|bieżni|pływ|rower|spacer|orbitrek))[a-zà-ỹ]*)|\s+(?:i|oraz|plus|a)\s+/giu,
  DZ=/(^|[^a-zà-ỹ])((?:przed)?wczoraj|dziś|dzisiaj|we?\s+(?:poniedziałek|wtorek|środę|czwartek|piątek|sobotę|niedzielę)|(?:\d+|dwa|trzy|cztery|pięć|sześć)\s+dni\s+temu)(?![a-zà-ỹ])/giu,
  SPORT=/^\s+(basen|bieg|bieżni|pływ|rower|spacer|orbitrek)/iu, // „40 minut basenu” to jeden kawałek
  LICZBA=/(?:\d|kg|kilo)\s+(?=[a-zà-ỹ]{3})/giu,DALEJ=/^(na|po|razy|kost|sam|gryf|hant|sztang|talerz|płyt|krąż|maszyn|gum|kg|kilo|kcal|kalor|metr|km|godz|kwadr|dług|okrąż|temp|puls|seri|powt|każd|ostatni|pierwsz|drug|trzeci|sek|min|reszt|jeszcze|bez|lekko|ciężko|do|od|przy|dla|nie|bardzo|bułka\s+z\s+masłem)/iu, // „ława 90 4x8 ryż 100 gram”: po liczbie zaczyna się jedzenie
  KIEDY=/^\s*(?:po|przed)\s+(?:bieg|basen|rower|spacer|pływ)[a-zà-ỹ]*\s+(?=\S)/iu, // „po bieganiu banan” mówi, kiedy był banan, a nie ile się biegało
  PORA=/(^|[^a-zà-ỹ])(śniadani|obiad|kolacj|przekąsk|lunch|podwieczor|(po|przed)\s+trening)/iu;
export const dniT=t=>dniTr(t,x=>{const o=trZ(x,{plan:[]});return o.reszta||o.ex.some(e=>e.name&&(e.plan||e.sets&&e.sets.length))||czyCardio(x)}); // dwa treningi z różnych dni w jednym tekście
export function mieszane(t,jedz){const trening=x=>czyCardio(x)||jestTr(x);if(!trening(t))return null;
  const K=[];let a=0;for(const m of[...t.matchAll(TNIJ),{index:t.length,0:''}]){const x=t.slice(a,m.index);if(m[0]&&/^\s*((a|i|na|no|drugie|potem|później|rano|wieczorem|dziś|dzisiaj|(przed)?wczoraj|po\s+południu|o\s+\d+|we?\s+[a-zà-ỹ]+)(\s+|$))+$/iu.test(x)||/^\s+$/.test(m[0])&&/(^|\s)(na|do|ze?|we?|od|po|przy|dla|za|przed)$/iu.test(x)||/(min[a-zà-ỹ]*|km|kilometr[a-zà-ỹ]*|godzin[a-zà-ỹ]*)$/iu.test(x)&&SPORT.test(t.slice(m.index)))continue;if(/[A-Za-zÀ-ÖØ-ỹ\d]/u.test(x)){const po=/^\s*(po|przed)\s+(trening|siłow|siłk|siłc)[a-zà-ỹ]*\s*$/iu.test(x),y=x.replace(KIEDY,''),c=po?'':czyCardio(y)?'T':oCzym(y.trim(),jedz),k={a,b:m.index,c,po,bez:/^\s+$/.test(m[0])};K.push(k);
    if(c==='T')for(const g of x.matchAll(LICZBA)){const q=g.index+g[0].length,w=x.slice(q);if(!DALEJ.test(w)&&oCzym(w,jedz)==='J'){k.b=a+q;k.bez=true;K.push({a:a+q,b:m.index,c:'J',bez:false});break}}}a=m.index+m[0].length}
  const pom=x=>trZ(x,{plan:[]}).pom.length;let c='';
  K.forEach((k,i)=>{if(k.c)return;if(k.po&&(K[i-1]?.c==='J'||k.bez&&K[i+1]?.c==='J'))return k.c='J';let j=i;while(j&&K[j-1].c==='T')j--;if(!k.bez||j<i&&pom(t.slice(K[j].a,k.b))<=pom(t.slice(K[j].a,K[i-1].b)))k.c=K[i-1]?.c||''}); // „poszedłem na” przed „trening” i „a w domu” przed „zjadłem” idą za następnym, chyba że trening to rozumie
  for(let i=K.length-2;i>=0;i--)K[i].c=K[i].c||K[i+1].c;
  const O={T:[],J:[]},dz={},dni=new Set;let d='';
  for(let i=0;i<K.length;){let j=i;while(K[j+1]&&K[j+1].c===K[i].c)j++;c=K[i].c;let x=t.slice(K[i].a,K[j].b).trim().replace(/^((a|i|potem|później|następnie)\s+)+|(\s+(a|i|potem|później|następnie|zrobił[ae]m))+$/giu,'');if(!c)return null;if(c==='T')x=x.replace(/^na\s+(treningu|siłowni|siłce)[\s:]+(?=\S)/iu,'');const dd=[...x.matchAll(DZ)].map(m=>m[2].toLowerCase());
    if(c==='J'&&O.J.length&&!PORA.test(x)&&O.J.some(y=>PORA.test(y)))x='po treningu '+x; // shake po siłowni to nie dalszy ciąg obiadu
    if(d&&dz[c]!==d&&!x.split(/[,;]/)[0].match(DZ))x=d+' '+x;if(dd.length)d=dd[dd.length-1];dz[c]=d;if(c==='T')for(const x of dd.length?dd:[d])dni.add(x);O[c].push(x);i=j+1}
  const tr=O.T.join(', ');return O.J.length&&dni.size===1&&trening(tr)?{jedz:O.J.join(', '),tr}:null}

/* ---------- powiedziane do skrótu na iPhonie, przy zamkniętym Szlifie ----------
   Ten sam skrót służy kuchni i siłowni, więc w jednym schowku leży obiad i trening. jedz(txt): ile w notatce jest jedzenia (patrz oCzym).
   Krótka notatka tuż po treningowej („ostatnia nie weszła”, „nie, 85 kilo”) należy do niej, nawet gdy sama nie brzmi jak trening. Tuż przed treningową („100 kilo”, a potem „ława 5x5”) tylko wtedy, gdy trening ją rozumie.
   Zwraca {jedz: notatki o jedzeniu, tr: [{t: zdanie na jeden dzień, ts: ostatnia notatka, która w nim jest}]}; wpisane już wcześniej (S.settings.kuch i kuchT, każde osobno) nie wracają. */
export function zNotatek(raw,jedz){let o=null;const T=new Set,D=today(),tr=[],od=S.settings.kuchT||'';
  raw=notatki(raw,'',D,()=>true).map(s=>{const m=mieszane(s.txt,jedz);return m?`${s.ts} ${m.jedz}\n${s.ts} ${m.tr}`:`${s.ts} ${s.txt}`}).join('\n'); // jedna notatka o jednym i drugim to dwie z tej samej minuty
  const W=[];notatki(raw,'',D,(t,s)=>{const c=czyCardio(t)?'T':oCzym(t,jedz),j=c==='T'||!c&&!!o&&o.k===s.k&&s.min-o.min<45;if(j){o=s;T.add(s.ts+t)}W.push({s,t,c,j});return j});
  for(let i=W.length-2,n=null;i>=0;i--){const x=W[i],y=W[i+1];if(y.j)n=y;if(!x.j&&!x.c&&n&&n.s.k===x.s.k&&n.s.min-x.s.min<45&&trZ(x.t+', '+n.t,{plan:[]}).pom.length<=trZ(n.t,{plan:[]}).pom.length){x.j=true;n=x;T.add(x.s.ts+x.t)}}
  const cz=(t,s)=>T.has(s.ts+t),ost=k=>{const t=W.filter(x=>x.j&&x.s.k===k&&x.s.ts<=od).map(x=>x.t).join(', '),e=t&&trZ(t,{plan:[]}).ex.pop(),w=e&&e.sets&&e.sets.length&&e.sets[e.sets.length-1].w;return e?e.raw+(w?' '+String(w).replace('.',','):'')+', ':''}; // ostatnie ćwiczenie z notatek zapisanych wcześniej
  for(const n of notatki(raw,od,D,cz)){if(!n.t)continue;
    const dz=trZ(n.txt,{plan:[]}).dzien,ile=Math.round((pd(D)-pd(n.k))/864e5),d=ile-dz,p=tr[tr.length-1]; // „wczoraj” w notatce z wtorku to poniedziałek, także gdy wkleja się ją w piątek
    const t=ile&&dz?n.txt.replace(/(^|[^a-zà-ỹ])(przed)?wczoraj(?![a-zà-ỹ])/iu,'$1').replace(/^[\s,]+/,''):n.txt,sam=!ile||trZ(t,{plan:[]}).dzien; // notatka z dzisiaj i „w poniedziałek” same mówią, kiedy to było
    if(p&&p.d===d){p.t+=', '+t;p.ts=n.ts}else tr.push({d,ts:n.ts,t:(sam?'':d===1?'wczoraj, ':d+' dni temu, ')+(/\d/.test(cardioZ(t).tekst)&&!trZ(t,{plan:[]}).ex.length?ost(n.k):'')+t})} // „jeszcze jedna seria 6” podyktowana po zapisaniu ławy to dalej ława
  return{jedz:notatki(raw,S.settings.kuch||'',D,cz).filter(n=>!n.t),tr:tr.filter(x=>{const o=trZ(x.t,{plan:[]});return o.ex.length||o.reszta||/\d/.test(x.t.replace(/^\d+ dni temu, /,''))})}} // „5 razy 5 na 100” bez ćwiczenia czeka w polu na dopisanie, a nie znika

const ser=n=>pl(n,'seria','serie','serii'),serB=n=>pl(n,'serię','serie','serii'),komplet=(n,s)=>s.r>0&&s.r<=LIM.r&&(s.w!=null?s.w<=LIM.w:!noKg(n,'')); // w: null to brak ciężaru, a przy ćwiczeniu z masą ciała zwykły zapis
const zEx=e=>e.sets.filter(s=>!s.done).map(s=>({w:noKg(e.name,s.w)||String(s.w??'').trim()===''?null:num(s.w),r:num(s.r)||null}));
/* ---------- po powrocie z siłowni: treningu w aplikacji nie było ---------- */
const zrobione=d=>Object.values(S.workouts).filter(w=>w.date===d&&w.end&&!w.kind&&!w.imp).sort((a,b)=>b.start-a.start),
  zrobiony=(d,name)=>{const L=zrobione(d);return L.find(w=>w.name===name)||(name==='Trening'?L[0]:L.find(w=>w.name==='Trening'))||null}, // trening z tego dnia, do którego dojdą serie; inny rozpoznany plan to osobny trening
  doba=o=>({...o,dzien:o.dzien||(trwaD()===today()||zrobione(today()).length?0:-1)}); // powiedziany po północy należy jeszcze do minionego dnia; gdy ktoś ćwiczy po północy, trening stoi już w nowym i tam się go poprawia
const juzSa=(e,sets)=>{const L=e?e.sets.filter(s=>s.done!==false):[],k=(w,r)=>(num(w)||0)+'×'+(num(r)||0);return{juz:L.length,ten:sets.length>0&&L.length===sets.length&&L.every((s,i)=>k(s.w,s.r)===k(sets[i].w,sets[i].r))}}; // ten: dokładnie te same serie już są, drugi raz nie wejdą
/* Trening „na niby” z planu, do którego zdanie najbardziej pasuje (remis: zrobiony tego dnia, potem ten z plakatu, id). Bez wspólnych ćwiczeń to zwykły „Trening”, ale „reszta jak w planie” dalej znaczy plan z plakatu. */
export function nowy(tekst,id){const R=plany();if(!R.some(x=>x.id===id))id=domyslny(R);
  tekst=zPoprawkami(tekst,{plan:[],sek:n=>jp(n)==='s'}).norm;const sek=n=>jp(n)==='s',dn=zrobione(shift(today(),doba(trZ(tekst,{plan:[],sek})).dzien)).map(w=>w.name),juz=x=>dn.includes(x.name);
  let naj=null,ile=-1;for(const x of [...R].sort((a,b)=>juz(b)-juz(a)||(b.id===id)-(a.id===id))){const o=trZ(tekst,{plan:x.ex.map(e=>({name:e.name})),znane:[],sek}),L=o.ex.filter(e=>e.name&&!e.brak),n=L.filter(e=>x.ex.some(q=>nz(q.name)===nz(e.name))).length;
    if(n>ile){ile=n;naj={x,wsp:o.reszta||n*2>=L.length&&n>0}}}
  const x=naj&&naj.x;return{id:'',name:naj&&naj.wsp?x.name:'Trening',ex:x?x.ex.map(e=>mkEx(e.name,+e.sets||1,e.reps,e)):[]}}
/* Zapisuje listę jako zakończony trening albo dopisuje ją do treningu z tego dnia. Zwraca {id, przed: kopia sprzed dopisania albo null, name, pr: nazwa ćwiczenia z nowym rekordem, cid: basen i cardio, każde to osobny wpis, co: ich opis} */
export function nowyZapis(w,o){if(o.pz)return popZapis(o);const C=o.C.filter(c=>!c.ten&&c.min>0),cid=C.map((c,i)=>{const id=uid(),end=o.dzien?+pd(shift(today(),o.dzien))+19*36e5+i:Date.now()+i;S.workouts[id]={id,kind:'cardio',name:c.name,date:shift(today(),o.dzien),start:end-c.min*6e4,end,min:c.min,...(c.m?{m:c.m}:{}),ex:[]};return id}),co=C.map(c=>c.name+', '+c.min+' min').join(', ');if(!o.ile)return{id:'',przed:null,name:co,pr:'',cid,co};
  const D=shift(today(),o.dzien),b=o.byl,przed=b&&JSON.parse(JSON.stringify(b)),t=o.dzien?+pd(D)+19*36e5:Date.now(),L=o.L.filter(x=>!x.ten).map(x=>({...x,sets:x.sets.filter(s=>komplet(x.name,s))})).filter(x=>x.sets.length); // trening z innego dnia: umownie 19:00, jak przy cardio
  const pr=L.find(x=>best(x.name)>0&&Math.max(...x.sets.map(s=>s.w>0?e1(s.w,s.r):0))>best(x.name)+.01);let id=b&&b.id;
  const E=[],SSI={};L.forEach((x,i)=>{const sets=x.sets.map(q=>({w:q.w==null?'':kg(q.w),r:q.r,done:true,t:t+i})),e=E.find(e=>nz(e.name)===nz(x.name)); // t rośnie co ćwiczenie, więc w historii zostaje kolejność ze zdania
    if(e)e.sets.push(...sets);else{const{sets:_,...e}=x.e||{name:x.name};if(x.ss)e.ss=SSI[x.ss]??=uid();E.push({...e,sets})}});porzadek(E);
  if(b){for(const e of E){const q=b.ex.find(q=>nz(q.name)===nz(e.name));if(q)q.sets.push(...e.sets);else b.ex.push(e)}porzadek(b.ex);if(b.name==='Trening')b.name=w.name}
  else{id=uid();S.workouts[id]={id,date:D,start:t,end:t,name:w.name,ex:E}}
  return{id,przed,name:S.workouts[id].name,pr:pr?pr.name:'',cid,co}}

/* Trening z tego dnia jest już zapisany, a zdanie mówi tylko, co w nim nie tak: „ława było 80”. Zwraca {b: ten trening, p: poprawka, us: usunięte} albo null, gdy to dopisywanie. */
function poZapisie(D,tekst,op){for(const b of zrobione(D)){const E=b.ex.map((e,i)=>({name:e.name,raw:e.name,sure:true,_j:i,sets:e.sets.filter(s=>s.done!==false).map(s=>({w:noKg(e.name,s.w)||String(s.w??'').trim()===''?null:num(s.w),r:num(s.r)||null}))})).filter(x=>x.sets.length),p=E.length?poprawT(E,tekst,{...op,juz:1}):null;
    if(!p||!p.ex.length||!p.mocna&&p.zm.some(z=>!z.us&&!z.bylo)||!p.zm.some(z=>z.us||z.bylo))continue;
    for(const x of p.ex){const s=E.find(e=>e._j===x._j),z=p.zm.find(z=>z.name===(x.name||x.raw))||{};if(!s||s.name!==x.name||sPod(s.sets)!==sPod(x.sets))x.pop={bylo:s?s.sets:null,byla:s&&s.name!==x.name?s.name:'',dop:z.dop,k:1}}
    return{b,p,us:E.filter(e=>!p.ex.some(x=>x._j===e._j)).map(e=>e.name)}}
  return null}
function popZapis(o){const{b,p,us}=o.pz,przed=JSON.parse(JSON.stringify(b)),ma=new Set(p.ex.map(x=>x._j)),byly=przed.ex.map((e,i)=>i),t=Date.now();
  for(const x of o.L){const S=x.sets.filter(s=>komplet(x.name,s)),e=x._j==null?null:b.ex[x._j];if(!S.length)continue;const st=e?e.sets.filter(s=>s.done!==false):[],sets=S.map((q,i)=>({...(st[i]||st.at(-1)||{t}),w:q.w==null?'':kg(q.w),r:q.r,done:true}));
    if(!e)b.ex.push({...(x.e||{}),name:x.name,sets});else{e.name=x.name;e.sets=[...sets,...e.sets.filter(s=>s.done===false)]}}
  b.ex=b.ex.filter((e,i)=>!byly.includes(i)||ma.has(i)||!us.includes(e.name));
  return{id:b.id,przed,name:b.name,pr:'',cid:[],co:'',tx:o.L.length?'Poprawione: '+o.L.map(x=>x.name).join(', '):'Usunięte: '+us.join(', ')}}

/* Zdanie -> wiersze: {k, name, e: ćwiczenie w treningu albo null, sets:[{w,r}], z: skąd serie, sure, alt, bez, brak i brakR: w ilu seriach nie padł ciężar i powtórzenia, waga: podpowiadany ciężar, mx i duzo: podejrzany ciężar, za dużo serii albo powtórzeń} albo null, gdy to zwykłe szukanie */
export function lista(w,tekst){
  if(!/\S\s+\S/.test(tekst.trim()))return null;
  const znane=[...new Set(Object.values(S.workouts).filter(x=>x.end&&!x.kind).sort((a,b)=>b.start-a.start).flatMap(x=>x.ex.map(e=>e.name)))];
  const op={plan:w.ex.map(e=>{const s=e.sets[0]||{};return{name:e.name,w:num(s.w)||num(e.tw),s:e.sets.length}}),znane,sek:n=>jp(n)==='s'},o2={};let byl=null;const o=doba(zPoprawkami(tekst,op,(x,t)=>wiersz0(x,t).sets,w.ex.map(e=>e.name)));byl=zrobiony(shift(today(),o.dzien),w.name); // byl: zapisany już trening z tego samego dnia, do niego się dopisuje
  const D=shift(today(),o.dzien),C=cardioZ(tekst).L.map((c,i)=>{const k='#'+i+c.name,f=fix[k]||{},min=c.min||Math.round(f.min||0);return{k,name:c.name,f,brak:!c.min,min:min<=600?min:0,m:c.m,ten:cardios().some(w=>w.date===D&&w.name===c.name&&w.min===min&&(w.m||0)===c.m)}}); // ten: ten sam basen jest już zapisany
  if(!C.length&&!PAUZY.some(p=>tekst.startsWith(p)&&p.length<tekst.length)){const pz=poZapisie(D,tekst.replace(DZ,'$1'),op);if(pz){byl=null;const L=pz.p.ex.filter(x=>x.pop).map(x=>wiersz0(x,tekst));return{L,C,bez:pz.us,pom:pz.p.pom,dzien:o.dzien,byl:pz.b,pz,cile:0,ile:L.reduce((n,x)=>n+x.sets.filter(s=>komplet(x.name,s)).length,0)}}}
  if(!C.length&&!o.reszta&&!o.us.length&&!o.ex.some(e=>e.plan||e.ost||(e.sets||[]).length))return null;
  const L=[],bez=[...o.us];function jest(n){return w.ex.find(e=>nz(e.name)===nz(n))}
  function wiersz0(x,t){const z=x.plan?'plan':x.ost?'ost':'',zm=x.zm,k=klucz(x),f=fix[k]||{},name=f.name||f.byl&&x.pop&&x.pop.byla||x.name||duza(x.raw),e=jest(name);
      const baza=n=>n===1?(e?zEx(e):[]):(lastSets(name,w.id)||[]).map(s=>({w:String(s.w??'').trim()===''?null:num(s.w),r:num(s.r)||null})),B=z?baza(z==='plan'?1:2):x.rp?baza(x.rp):[],zp=x.rp||zm?zPlanu(z?{zm}:x,B):null; // „reszta jak w planie”: czego nikt nie powiedział, jest z planu
      let sets=zp?zp.sets:z?B:x.sets.map(s=>({...s}));if(zp&&(zp.alt||zp.kg))x={...x,dw:zp.alt?1:0,...(zp.kg?{zg:0}:{})};
      // liczby dziwne albo inne niż poprzednim razem: lista pyta i daje inne odczytanie do stuknięcia. Gdy zdanie znaczy jedno albo drugie („3x 10/8”), pierwsze stoi to, które pasuje do poprzedniego razu
      const h=z?null:(lastSets(name,w.id)||[]).map(s=>({w:String(s.w??'').trim()===''?null:num(s.w),r:num(s.r)||0})),wl=s=>watpie(name,s,h,RegExp('(^|\\D)'+s.length+'\\s*(x|\\*|seri)','i').test(tekst)),pod=s=>s.map(q=>(q.w??'')+'x'+(q.r??'')).join();let wat=z||x.pop?'':wl(sets),odc=[];if(x.dw===2&&h&&h.some(s=>s.w===sets[0].w))x={...x,dw:0}; // na tej maszynie naprawdę było 103 kg
      // jedna seria to najczęściej zgubiona liczba serii („85 razy 5” zamiast „85, trzy razy 5”), więc 3 i 4 stoją od razu do stuknięcia
      const a0=sets[0],jed=!z&&!x.pop&&!x.dw&&sets.length===1&&a0.w>0&&a0.r>1&&a0.r<=30&&jp(name)!=='s'&&h.length!==1&&!/(^|[^a-zà-ỹ\d])(jedn[a-zà-ỹ]+|1)\s*(seri|raz|x)/iu.test(t);let pyt=jed;
      if(x.pop){const V=[f.byl&&x.pop.bylo||sets,...(!f.byl&&x.pop.dop?[x.pop.dop]:[])],j=Math.max(0,V.findIndex(s=>pod(s)===f.odc));sets=V[j].map(s=>({...s}));odc=V.filter((_,i)=>i!==j).map(s=>({s,o:pod(s)}))}
      if(wat||x.dw||jed){const V=zp&&zp.alt?[sets,zp.alt]:[sets,...(jed?[...new Set([h.length,3,4])].filter(n=>n>1&&n<9).slice(0,2).map(n=>Array.from({length:n},()=>({...a0}))):[]),...(x.dw?(o2[t]??=trZ(t,{...op,cal:1})).ex.filter(y=>y.name===x.name&&y.sets).flatMap(y=>zp?[zPlanu(y,B).sets]:y.sets.length===1&&x.dw===1?[y.sets,Array.from({length:3},()=>({...y.sets[0]}))]:[y.sets]):[]),...inne(sets).filter(s=>!jed||s.length>1)].filter((s,i,A)=>s.length&&A.findIndex(q=>pod(q)===pod(s))===i),j=V.findIndex(s=>pod(s)===f.odc),n=j>=0?j:x.dw?Math.max(0,V.findIndex(s=>!wl(s))):0;
        sets=V[n].map(s=>({...s}));wat=j>=0?'':wat&&(wl(sets)||'s');odc=V.filter((_,i)=>i!==n).slice(0,jed?3:2).map(s=>({s,o:pod(s),n:jed&&s.every(q=>q.w===a0.w&&q.r===a0.r)?s.length:0}));if(j>=0){x={...x,dw:0};pyt=false}}
      const cel=e?num((e.sets.find(s=>!s.done)||{}).w)||num(e.tw):0,brak=!noKg(name,'')?0:sets.filter(s=>s.w==null).length,brakR=sets.filter(s=>!(s.r>0)).length;if(f.kg)sets.forEach(s=>s.w??=f.kg);if(f.r)sets.forEach(s=>{if(!(s.r>0))s.r=f.r});
      const mx=Math.max(0,...sets.map(s=>s.w||0));
      const W={k,raw:x.raw||x.name,name,e,sets,z,zp:zp&&!x.pop&&B.length?zp:null,rp:x.rp,ss:x.ss||'',_j:x._j,pop:x.pop,dw:x.dw||x.zg||wat==='s',jed:pyt,h:wat==='h'?h:null,odc,sure:!!f.name||x.sure||!!x.own,own:x.own&&!f.name,alt:x.alt||[],brak,brakR,f,waga:brak&&!f.kg&&cel?cel:0,mx:mx?oddW(name,mx,e?e.tw:0):0,duzo:!z&&sets.length>10?ser(sets.length):!z&&jp(name)!=='s'&&sets.some(s=>s.r>50)?Math.max(...sets.map(s=>s.r||0))+' powtórzeń':'',...juzSa(byl&&byl.ex.find(q=>nz(q.name)===nz(name)),sets)};return W}
  const dodaj=x=>L.push(wiersz0(x,o.norm));
  for(const x of o.ex){if(x.brak){bez.push(x.name);continue}dodaj(x)}
  for(const x of L)if(x.ss&&!L.some(y=>y!==x&&y.ss===x.ss))x.ss=''; // drugie z pary wypadło, więc to już nie superseria
  if(o.reszta){const byl=new Set([...L.map(x=>nz(x.name)),...bez.map(nz)]);for(const e of w.ex)if(!byl.has(nz(e.name))&&e.sets.some(s=>!s.done))dodaj({name:e.name,sure:true,...(o.reszta===2?{ost:1}:{plan:1})})}
  return{L,C,bez,pom:o.pom,dzien:o.dzien,byl,cile:C.filter(c=>!c.ten&&c.min>0).length,ile:L.reduce((n,x)=>n+(x.ten?0:x.sets.filter(s=>komplet(x.name,s)).length),0)}}

const zapis=(n,L)=>{const g=[];for(const s of L){const w=s.w>0?(BWX.test(n)?'+':'')+kg(s.w):noKg(n,'')&&s.w==null?'–':'',l=g[g.length-1];if(l&&l.w===w)l.r.push(s.r??'–');else g.push({w,r:[s.r??'–']})} // 80 × 8, 8, 7 · – to brak liczby
  return g.map(x=>(x.w?x.w+'\u00a0×\u00a0':'')+x.r.join(', ')).join(' · ')+(jp(n)==='s'?'\u00a0s':'')};
const pole=(x,f,p,l)=>`<input class="tzv" data-tz="${f}" data-k="${esc(x.k)}" inputmode="${f==='kg'?'decimal':'numeric'}" placeholder="${p}" aria-label="${l}: ${esc(x.name)}" autocomplete="off" enterkeyhint="done" value="${x.f[f]?kg(x.f[f]):''}">`; // czego zdanie nie powiedziało, dopisuje się od razu tutaj
const zPl=x=>x.zp.nic?`${x.rp===2?'jak ostatnio':'jak w planie'}, nie wiem, co było inaczej`:x.zp.dop.length>2?'reszta '+(x.rp===2?'jak ostatnio':'jak w planie'):x.zp.dop.length&&x.zp.dop.join(' i ')+(x.rp===2?' z ostatniego razu':' z planu'); // „ława 8 8 7, reszta jak w planie”: ciężar z planu
function wiersz(x){
  const zle=x.sets.filter(s=>!komplet(x.name,s)).length,bk=x.sets.some(s=>s.w==null&&noKg(x.name,'')),br=x.sets.some(s=>!(s.r>0)),b=(o,t)=>`<button data-a="tzP" data-k="${esc(x.k)}" ${o}>${esc(t)}</button>`;
  const op=[x.ss&&'superseria',naReke(x.name)&&x.sets.some(s=>s.w>0)&&'na rękę',x.pop&&(fix[x.k]&&fix[x.k].byl?'bez poprawki':!x.pop.bylo?'dopisane':'poprawione, było '+(x.pop.byla?x.pop.byla:zapis(x.name,x.pop.bylo))),!x.sets.length?x.z==='plan'?'nie ma tego w planie na dziś':'nie wiem, jakie serie':x.z?(x.zp?'reszta ':'')+(x.z==='plan'?'jak w planie':'jak ostatnio'):x.zp&&zPl(x),!x.sure&&`„${x.raw}”, sprawdź, czy o to chodzi`,x.own&&'nie ma na liście, wejdzie pod tą nazwą',x.ten?'już zapisane':x.juz&&`masz już ${ser(x.juz)}, te dojdą`,x.duzo&&`aż ${x.duzo}, sprawdź`,x.dw?'sprawdź ciężar i serie':x.jed&&'jedna seria?',x.h&&!x.mx&&`ostatnio ${zapis(x.name,x.h)}, sprawdź`,x.mx&&`dotąd najwięcej ${kg(x.mx)} kg, sprawdź ciężar`,zle&&x.sets.length&&`${zle===x.sets.length?'':ser(zle)+' '}bez ${bk&&br?'ciężaru i powtórzeń':bk?'ciężaru':'powtórzeń'}, dopisz, żeby się ${zle===x.sets.length||zle===1?'zapisało':'zapisały'}`].filter(Boolean);
  const ch=(x.pop&&x.pop.bylo?b(`data-b="${fix[x.k]&&fix[x.k].byl?'':1}"`,fix[x.k]&&fix[x.k].byl?'Popraw':'Zostaw, jak było'):'')+x.odc.map(q=>b(`data-o="${esc(q.o)}"`,q.n?ser(q.n):'Raczej '+zapis(x.name,q.s))).join('')+(x.sure?'':b(`data-n="${esc(x.name)}"`,'Tak')+x.alt.map(a=>b(`data-n="${esc(a)}"`,a)).join(''))+(x.brak?pole(x,'kg','Ile kg?','Ciężar'):'')+(x.brakR?pole(x,'r','Ile powt.?','Powtórzenia'):'')+(x.waga?b(`data-w="${x.waga}"`,`Ciężar z planu: ${kg(x.waga)} kg`):'');
  return`<div class="zpx tr-zd${x.z||x.ten?' pl':''}"><div class="row"><div>${esc(x.name)}${x.sets.length?`<b>${esc(zapis(x.name,x.sets))}</b>`:''}${op.length?`<small>${esc(duza(op.join(' · ')))}</small>`:''}</div></div>${ch?`<div class="chips zda">${ch}</div>`:''}</div>`}
const wierszC=c=>{const op=c.ten?'już zapisane':c.min?'':'nie wiem, ile minut';
  return`<div class="zpx tr-zd${c.ten?' pl':''}"><div class="row"><div>${esc(c.name)}<b>${esc([c.min?c.min+'\u00a0min':'',cdist(c)].filter(Boolean).join(' · '))}</b>${op?`<small>${esc(duza(op))}</small>`:''}</div></div>${c.brak?`<div class="chips zda">${pole(c,'min','Ile min?','Czas')}</div>`:''}</div>`};
const DN=['Niedziela','Poniedziałek','Wtorek','Środa','Czwartek','Piątek','Sobota'];
export const dzienN=d=>d?d===-1?'Wczoraj':DN[pd(shift(today(),d)).getDay()]+', '+dshort(shift(today(),d)):'';
/* Nad przyciskiem, zawsze na widoku: czego Szlif nie zrozumiał, a przy dłuższej liście także to, co się nie zapisze i co trzeba sprawdzić, bo te wiersze mogą być przewinięte. */
const uwagi=o=>{const L=o.L.length>2?o.L:[],k=x=>x.length>60?x.slice(0,60)+'…':x,nie=L.filter(x=>!x.ten&&!x.sets.some(s=>komplet(x.name,s))),spr=L.filter(x=>!nie.includes(x)&&(!x.sure||x.duzo||x.mx||x.dw||x.h||x.zp&&x.zp.nic||x.jed&&L.some(y=>y.sets.length>1))),n=(t,l)=>l.length?t+': '+esc(l.map(x=>x.name).join(', ')):'';
  return[n('Poprawione',L.filter(x=>x.pop&&x.pop.bylo&&!(fix[x.k]&&fix[x.k].byl))),o.pom.length?'Pominięte: '+esc(o.pom.map(k).join('; ')):'',n('Nie zapisze się',[...nie,...(o.L.length+o.C.length>2?o.C.filter(c=>!c.ten&&!c.min):[])]),n('Sprawdź',spr)].filter(Boolean).map(t=>`<span>${t}</span>`).join('')};
export const podpP=o=>o.L.length&&!o.pz&&!o.L.some(x=>x.pop)?'<span class="tr-po">Coś nie tak? Powiedz samo to: „ława było 80”</span>':''; // przez trzy pierwsze razy, po schowaniu klawiatury
export function rysuj(o,potem=''){const D=dzienN(o.dzien),cn=o.C.filter(c=>!c.ten&&c.min>0).map(c=>c.name.toLowerCase()).join(' + '),nap=o.pz?'Popraw zapisany trening':!o.ile?(cn?'Zapisz '+cn:'Zapisz'):(o.byl?`Dopisz ${serB(o.ile)} do: ${esc(o.byl.name)}`:`Zapisz ${serB(o.ile)}`)+(cn?' + '+cn:'');
  return`<div class="card">${o.L.map(wiersz).join('')}${o.C.map(wierszC).join('')}${o.bez.length?`<div class="row tr-bez"><div>Bez: ${esc(o.bez.join(', '))}</div></div>`:''}</div>`+
    `<div class="btns sbar"><p class="tr-uw">${uwagi(o)}${potem}</p><button class="btn" data-a="tzNowy"${o.ile||o.cile||o.pz?'':' disabled'}>${nap}${D?' · '+D:''}</button></div>`}
