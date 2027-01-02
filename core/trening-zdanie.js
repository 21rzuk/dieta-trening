/* Zrobiony trening z jednego zdania, podyktowanego albo wpisanego: „ławka 80 na 8, 8, 7, wiosło 60 trzy po 10, reszta jak w planie”. Lokalnie, bez DOM i bez sieci.
   trZ(tekst, {plan:[{name,w}], znane:[nazwy], sek:nazwa=>czy na czas}) =
     {ex:[{name,raw,sure,alt,own, sets:[{w,r}] | plan:1 | ost:1 | brak:1, zm:[{i,w,r}], rp}], reszta, dzien, pom:[słowa pominięte]}.
   Zasada: niczego nie dopowiadać. Czego zdanie nie mówi, to null, a serii jest tyle, ile z niego wynika. plan: „jak w planie”, ost: „jak ostatnio”, brak: „bez wiosła”,
   ss: numer superserii, ten sam przy dwóch ćwiczeniach (core/superseria-zdanie.js), zm: poprawka do planu („jak w planie, tylko ostatnia 6”; i=-1 to ostatnia seria), rp: reszta treningu jest jak w planie (1) albo jak ostatnio (2), więc czego tu brakuje, dokłada core/inaczej.js. Czego czytnik nie rozumie, trafia do pom i widać to na liście.
   Kolejność: słowa i liczby (tokeny), zwroty (jak w planie, ostatnia, nie), nazwy, na końcu liczby każdego ćwiczenia (serie). */
import {bezNumerow,bezSmieci,nz} from './util.js?v=1.68.0';
import {ZNAK,dniOd,zDatami,daty} from './data.js?v=1.68.0';
import {ktore} from './nazwa-cw.js?v=1.68.0';
import {CW} from './cwiczenia.js?v=1.68.0';
import {uslysz} from './uslyszane.js?v=1.68.0';
import {maSS,pary,razem,znaki} from './superseria-zdanie.js?v=1.68.0';
import {kgCzyR,roznice} from './inaczej.js?v=1.68.0';
import {WZ} from './wzor.js?v=1.68.0';

/* ---------- liczby słowami ---------- */
const JED={dwoma:2,trzema:3,czterema:4,piecioma:5,szescioma:6,siedmioma:7,osmioma:8,dziewiecioma:9,jeden:1,jedna:1,jedno:1,jedne:1,jednej:1,dwa:2,dwie:2,dwoch:2,trzy:3,trzech:3,cztery:4,czterech:4,piec:5,pieciu:5,szesc:6,szesciu:6,siedem:7,siedmiu:7,osiem:8,osmiu:8,dziewiec:9,dziewieciu:9},
  NAS={dziesiecioma:10,dwunastoma:12,pietnastoma:15,dziesiec:10,dziesieciu:10,jedenascie:11,jedenastu:11,dwanascie:12,dwunastu:12,trzynascie:13,trzynastu:13,czternascie:14,czternastu:14,pietnascie:15,pietnastu:15,szesnascie:16,szesnastu:16,siedemnascie:17,siedemnastu:17,osiemnascie:18,osiemnastu:18,dziewietnascie:19,dziewietnastu:19},
  DZI={dwadziescia:20,dwudziestu:20,trzydziesci:30,trzydziestu:30,czterdziesci:40,czterdziestu:40,piecdziesiat:50,piecdziesieciu:50,szescdziesiat:60,szescdziesieciu:60,siedemdziesiat:70,siedemdziesieciu:70,osiemdziesiat:80,osiemdziesieciu:80,dziewiecdziesiat:90,dziewiecdziesieciu:90},
  STO={sto:100,stu:100,dwiescie:200,dwustu:200,trzysta:300};
const KRO=Object.entries({jedynk:1,dwojk:2,trojk:3,czwork:4,piatk:5,szostk:6,siodemk:7,osemk:8,dziewiatk:9,dziesiatk:10,dwunastk:12,czternastk:14,pietnastk:15,szesnastk:16,osiemnastk:18,dwudziestk:20,trzydziestk:30,czterdziestk:40,piecdziesiatk:50,szescdziesiatk:60,siedemdziesiatk:70,osiemdziesiatk:80,dziewiecdziesiatk:90,setk:100,stowk:100,dych:10}).flatMap(([k,v])=>['a','i','e','o','ach'].map(x=>[k+x,v]).concat([[k+'ami',-v]])),kro=Object.fromEntries(KRO.concat(KRO.filter(([k])=>/[kw]a$/.test(k)&&!/^s(et|tow)/.test(k)).map(([k,v])=>[k.slice(0,-1).replace(/k$/,'ek'),v]),KRO.filter(([k])=>/ka$/.test(k)).map(([k,v])=>[k.replace(/ka$/,'ce'),v]),[['stowce',100],['setce',100],['stowa',100],['stowe',100],['stowy',100],['stowie',100],['stowach',100],['seta',100],['sete',100],['secie',100],['dychu',10],['dych',10],['dychy',10],['dyszka',10],['dyszke',10],['dyszki',10]])); // „trzy ósemki”, „pięć ósemek”, „na stówce” to powtórzenia, „ósemkami” to hantle (liczba ujemna)
const NR=[/^pierwsz(a|ej|e|y)$/,/^drug(a|iej|ie|i)$/,/^trzeci(a|ej|e)?$/,/^czwart(a|ej|e|y)$/,/^piat(a|ej|e|y)$/,/^szost(a|ej|e|y)$/];

const KG=/^(kg|kilo|kilogram\w*|kilosow|kilosy|kil|kilko)$/,SER=/^(seri\w{0,4}|serje|sety?|setow|sets?|seriach)$/,POW=/^(powt\w*|reps?|repow|razy|ruch(y|ow)|p)$/,SEK=/^(s|sek|sekund\w*)$/,MIN=/^(min|minut\w*)$/,
  STR=/^(noge|nogi|noga|strone|strona|reke|reka|bok|konczyne|lape|kazda|kazde)$/;

/* ---------- tokeny ----------
   k: n liczba, kg ciężar powiedziany wprost, cz sekundy, x, po, na, ser, pow, sep, ost, nr, nie, plan, resz, brak, jakost, roz, w słowo */
/* „Trening nr 12”, „Tydzień 3, dzień 1”, „T3D1”, „Push #14” w osobnym wierszu nad ćwiczeniami: te liczby to nie serie */
const NAGL=/^\W*(?:(?:trening|sesja|workout|dzie[nń]|day|tydzie[nń]|tydz|tyg|week|faza|blok|cykl|numer|nr|push|pull|legs|upper|lower|fbw|[tdw](?=\d))\P{L}{0,3}(?:(?:nr|numer|#)\W*)?\d{1,3}(?!\d)[^a-zà-ỹ\d]*)+(?:[a-d](?![a-zà-ỹ])\W*)?$/iu,
  GODZ='(?:[01]?\\d|2[0-3])[:.][0-5]\\d(?!\\d)',NAGG=WZ('^[^a-zà-ỹ\\d]*(?:(?:trening|sesja|siłownia|siłka|start|stop|koniec|początek|od|do|o|godz(?:ina)?|push|pull|legs?|upper|lower|fbw|góra|dół|nogi|klata|plecy|barki|ręce|poniedziałek|wtorek|środa|czwartek|piątek|sobota|niedziela|pon|wt|śr|czw|pt|sob|nd|[a-d])[^a-zà-ỹ\\d]+)*'+GODZ+'(?:[^a-zà-ỹ\\d]*(?:do )?'+GODZ+')?[^\\d]{0,20}$','iu'), // „Push 17:30”, „17:30–19:00 Push”
  bezNagl=t=>/\n/.test(t)?t.split('\n').map((w,i,W)=>NAGG.test(w)?w.replace(/[\d:.]+/g,' '):NAGL.test(w)&&/[A-Za-zÀ-ÖØ-ỹ]{3}/u.test(W[i+1]||'')?' ':w).join('\n'):t;
/* „S1 80x8⏎S2 80x7”, „seria 1: 80x8”, „1 seria 80x8, 2 seria 80x7”: kolejne numery serii to nie powtórzenia. Liczą się, gdy idą po kolei od jednego i są co najmniej dwa. */
const NRS=WZ(/(^|\n|[,;:(]|[ \t](?=(?:seri|set|\d{1,2}[.)]? ?(?:seria|set)|(?:pierwsz|drug|trzeci|czwart|piąt|szóst)a seria)))([ \t]*)(?:(?:seria|serii|set|(?:s|ser|#)(?= ?\d))[ .]?(\d{1,2})|(\d{1,2})[.)]? ?(?:seria|set)|(?:seria )?(pierwsza|druga|trzecia|czwarta|piąta|szósta)(?: seria)?|(i{1,3}|iv|vi?)(?= )|(\d{1,2})(?= ?[–:-] ?\d+(?:[.,]\d+)? ?(?:kg)? ?[x×*\/]))(?![a-zà-ỹ\d])[ \t]*[:.)–-]?[ \t]*(?=\d)/giu),KTR=['pierwsza','druga','trzecia','czwarta','piąta','szósta'],RZYM=['i','ii','iii','iv','v','vi'],
  bezSerii=t=>{let p=0;const M=[...t.matchAll(NRS)].map(m=>{const w=(m[5]||m[6]||'').toLowerCase(),n=+(m[3]||m[4]||m[7]||0)||(m[5]?KTR:RZYM).indexOf(w)+1,o={m,n,ok:n===1||p&&n===p+1};p=o.ok?n:0;return o});M.forEach((x,i)=>{x.ok=x.ok&&(x.n>1&&M[i-1]?.ok||x.n===1&&M[i+1]?.ok&&M[i+1].n===2)});
    let o='',od=0;for(const{m,ok}of M)if(ok){o+=t.slice(od,m.index)+m[1]+m[2];od=m.index+m[0].length}return o+t.slice(od)};
export const rowno=t=>bezNumerow(bezNagl(bezSerii(zDatami(bezSmieci(String(t??'').slice(0,4000)),{trening:1})))).replace(/[×✕✖*]/g,'x').replace(/[–—−]/g,'-').replace(/[\t\u00a0\u2009\u202f]/g,' ').replace(/(\d)\s*[xX]\s*(?=\d)/g,'$1 x ').replace(/(^|\s)[xX](?=\d)/g,'$1x ').replace(/(\d)\s*[xX](?=\s)/g,'$1 x');
// dyktowanie rozcina i przekręca słowa: „pod ciąganie”, „wy kroki”, „chantle”, „ohape”
const SKLEJKI='wy|pod|przy|roz|pro|mar|wio|od|scia',SKLEJ=new RegExp('^('+SKLEJKI+')$'),SLYSZ=[[/^ch(antl\w*)$/,'h$1'],[/^oh(ape|ap|a pe)$/,'ohp'],[/^(bica|bice|bicka|bicki|bicuch\w*)$/,'biceps'],[/^(trica|trice|tricka|tricki|tricuch\w*)$/,'triceps'],[/^(thrusty|trast|trasty|trust|trusty|frast)$/,'thrust'],[/^lawach?$/,'lawa'],[/^wl$/,'lawa'],[/^dip(s\w*|ami|ach)$/,'dipy'],[/^sztangielk(ami|ach)$/,'hantl$1'],[/^sztangiel\w*$/,'hantli'],[WZ(/^(zrobil|robil|mial|byl|dal|wzial|cwiczyl)(zech|ech|zem|ach)$/),'zrobilem'],[/^(zech|zem)$/,'bylem']];
/* „suwnica 4 serie po 10 czwórki 140 kilo”: dyktowanie nie stawia przecinków, a tu zaczyna się już następne ćwiczenie. Powtórzeniami zostają „trzy czwórki” i „120 na trzy dwójki”. */
const udo=(T,i)=>{const p=T[i-1],o=T[i-2];return p.v>6||o&&(/^(x|razy|po)$/.test(o.r)||o.k==='n'&&o.v<=30||o.r==='na'&&T[i+1]&&T[i+1].k==='n'&&T[i+2]&&(/^(x|razy|po)$/.test(T[i+2].r)||SER.test(T[i+2].r)))};
/* Dyktowanie nie robi pauz: „osiemdziesiąt cztery razy osiem” to 80 kg i 4 razy 8, „sto osiemdziesiąt jeden raz” to 180 na raz, „85 serii po 5” to 80 i 5 serii, a „stówa czterdzieści” to 140.
   dw: da się czytać na dwa sposoby („85 razy 5”), więc lista prosi o sprawdzenie. Przy własnej masie ciała („pompki 25 razy 4”) liczba zostaje cała. */
const BEZC=/^(pompk\w*|pompek|brzusz\w*|plank\w*|desk\w*|unosz\w*|podciag\w*|dip\w*|allah\w*)$/;
const KTORAS=/(^| )(ostatni|drug|trzeci|czwart|piat|szost)(a|ia|ej|iej)( seri[ai])?$/; // „ostatnia 28 razy 6”: jedna seria to nie „20, osiem razy 6”
function sklejone(T){
  for(let i=0;i<T.length;i++){const x=T[i],y=T[i+1],z=T[i+2],p=T[i-1];if(x.k!=='n'||!(x.v>20)||x.v%1||!(x.v%10)||!y||y.k!=='w'||y.r==='razy'&&z&&z.k==='n'&&KTORAS.test((T[i-2]?T[i-2].r:'')+' '+(p?p.r:''))||p&&(p.r==='x'||/^(razy|po|serii|serie)$/.test(p.r)||p.r==='na'&&x.v<50))continue;
    const u=x.v%10,ser=SER.test(y.r),raz=y.r==='raz'&&u===1,ile=y.r==='razy'&&z&&(z.k==='n'||z.r==='po'),po=y.r==='po'&&z&&z.k==='n'&&z.v<=30&&u>2&&u<7&&!(T[i+3]&&/^(x|razy)$/.test(T[i+3].r));if(!(ser||raz||ile||po))continue;
    if(!ser&&!raz){let j=i-1;while(j>=0&&!GL.test(T[j].r))j--;if(j>=0&&BEZC.test(T[j].r))continue}
    const dw=!ser&&!raz&&z.r!=='po'&&(u===5||x.v<50&&!(u%2));T.splice(i,1,{...x,o:String(x.v-u),v:x.v-u,...(dw?{dw:1}:{})},{...x,o:String(u),r:String(u),v:u});i++}
  for(let i=0;i<T.length-1;i++){const x=T[i],y=T[i+1],z=T[i+2];if(x.k==='n'&&x.v===100&&/^(s[te]t|stow|set|sec)/.test(x.r)&&y.k==='n'&&y.v>=20&&y.v<100&&!(y.v%5)&&!(z&&(z.k==='n'&&z.v>=20||POW.test(z.r)&&z.r!=='razy'||z.r==='razy'&&!(T[i+3]&&T[i+3].k==='n'))))T.splice(i,2,{...x,v:100+y.v,b:y.b})}
  for(let i=0;i<T.length-1;i++){const x=T[i],y=T[i+1];
    if(x.r==='przez'&&y.k==='n'){T.splice(i,1);continue} // „110 na 5 przez 5 serii”
    if(x.k==='n'&&x.v===1&&y.r==='raz'&&!(T[i+2]&&T[i+2].k==='n'&&T[i+2].v<=30))T[i+1]={...y,r:'powt'}; // „180 jeden raz 160 trzy razy po trzy”
    if(/^(sam|sama|samym|pust\w*|gol\w*)$/.test(x.r)&&/^(gryf\w*|sztang\w*)$/.test(y.r)){let j=i+2;while(T[j]&&j<i+12&&T[j].o!=='.'&&!GL.test(T[j].r)&&!KG.test(T[j].r)&&!/^laman/.test(T[j].r)&&!(T[j].k==='n'&&T[j].v>30))j++;
      const na=T[i+2]&&/^(na|po)$/.test(T[i+2].r)&&T[i+3]&&T[i+3].k==='n'&&T[i+3].v<=30,inny=T[j]&&j<i+12&&(KG.test(T[j].r)||T[j].k==='n');if(na||!inny&&!(T[j]&&/^laman/.test(T[j].r)))T.splice(i,2,{...x,o:x.o+' '+y.o,k:'kg',v:20,b:y.b});else if(T[i+2]&&/^[,;]$/.test(T[i+2].o))T.splice(i,2);else if(i&&/^rozgrzew/.test(T[i-1].r))T.splice(i-1,3)}}} // „sam gryf na 15”
export function tokeny(t,cal){ // cal: „85 razy 5” zostaje całe, czyli 85 kg na 5
  t=rowno(t);
  const T=[],re=/\d+|[A-Za-zÀ-ÖØ-ỹ]+(?:-[A-Za-zÀ-ÖØ-ỹ]+)*|\S/gu;let m;while(m=re.exec(t)){const o=m[0];if(o==='¿'){if(T.length)T.at(-1).dw=1;continue}T.push({o,r:nz(o),a:m.index,b:re.lastIndex,k:/^\d/.test(o)?'n':/^[A-Za-zÀ-ÖØ-ỹ]/u.test(o)?'w':'z',...(/^\d/.test(o)?{v:+o}:{})})}
  for(let i=0;i<T.length;i++)if(T[i].k==='w'){const x=T[i],y=T[i+1];if(y&&y.k==='w'&&SKLEJ.test(x.r)&&GL.test(x.r+y.r)&&!/^(wy|pod|przy|od)(lawk|skos)/.test(x.r+y.r)){T.splice(i,2,{...x,o:x.o+y.o,r:x.r+y.r,b:y.b})}else for(const[re,na]of SLYSZ)if(re.test(x.r)){x.r=x.r.replace(re,na);break}}
  // 82,5 i 7.5 to ułamek, 8,8,7 to lista: ułamkiem jest tylko 5, 25, 75, 50 i 0 zaraz po jednym przecinku
  for(let i=0;i<T.length-2;i++){const[a,p,b]=[T[i],T[i+1],T[i+2]];if(a.k!=='n'||b.k!=='n'||!/^[.,]$/.test(p.o)||p.a!==a.b||b.a!==p.b)continue;
    const c=T[i+3],d=T[i-1],dalej=c&&/^[.,]$/.test(c.o)&&c.a===b.b&&T[i+4]&&T[i+4].k==='n'&&T[i+4].a===c.b,przed=d&&/^[.,]$/.test(d.o)&&d.b===a.a&&T[i-2]&&T[i-2].k==='n';
    if(p.o===','&&(dalej||przed)||!/^(5|25|75|50|0)$/.test(b.o)){continue}T.splice(i,3,{...a,v:+(a.o+'.'+b.o),b:b.b})}
  for(let i=0;i<T.length-2;i++)if(T[i].k==='n'&&T[i+1].o===':'&&T[i+2].k==='n'&&/^[0-5]\d$/.test(T[i+2].o)&&T[i].v<10&&T[i+1].a===T[i].b&&T[i+2].a===T[i+1].b)T.splice(i,3,{...T[i],k:'cz',v:T[i].v*60+T[i+2].v,b:T[i+2].b}); // 1:30
  // liczby słowami, także złożone: sto dwadzieścia pięć
  const slo=x=>x&&x.k==='w'?x.r:'';
  for(let i=0;i<T.length;i++){let j=i,v=0,n=0;if(slo(T[j])in STO){v+=STO[T[j].r];j++;n++}if(slo(T[j])in DZI){v+=DZI[T[j].r];j++;n++}
    if(slo(T[j])in NAS&&(!n||n===1&&v>=100)){v+=NAS[T[j].r];j++;n++}else if(slo(T[j])in JED&&!(!cal&&n===1&&v===100&&slo(T[j+1])&&/^(po|razy|x|seri)/.test(T[j+1].r)&&((JED[T[j].r]===5&&T[j+1].r==='razy'?T[i].dw=1:0),1))){v+=JED[T[j].r];j++;n++}
    if(!n&&slo(T[i])in kro){const p=T[i-1],lp=p&&p.k==='n'&&p.v<=10&&!(/^jedn/.test(p.r)&&/ke$/.test(T[i].r)&&T[i-2]&&T[i-2].r==='jeszcze')&&!(/^(dwojk|czwork)[ia]$/.test(T[i].r)&&udo(T,i));if(p&&p.k==='n'&&/^dych(y|a)?$/.test(T[i].r)&&p.v>1&&p.v<20){T.splice(i-1,2,{...p,k:'kg',v:p.v*10,b:T[i].b});i--;continue}if(kro[T[i].r]<0){T[i]={...T[i],k:'kg',v:-kro[T[i].r]};continue}if(lp||!/^(dwojk|czwork|\w+ek$)/.test(T[i].r)){v=kro[T[i].r];j++;n=1;if(lp&&v<100){T.splice(i,0,{o:'po',r:'po',a:T[i].a,b:T[i].a,k:'w'});i++;j++}}} // „trzy ósemki”, ale „dwójki 35 kg” to uda
    if(n)T.splice(i,j-i,{o:T[i].o,r:T[i].r,a:T[i].a,b:T[j-1].b,k:'n',v,sl:1,...(T[i].dw?{dw:1}:{})})}
  if(cal)T.forEach((x,i)=>{const y=T[i+1],z=T[i+2];if(x.k==='n'&&x.v>20&&y&&y.r==='razy'&&z&&z.k==='n'&&z.v<=30){x.k='kg';T[i+1]={...y,k:'w',r:'na',o:'na'}}});else sklejone(T);
  // i pół, przecinek 5; pół minuty, półtorej minuty, minuta
  for(let i=0;i<T.length;i++){const x=T[i],y=T[i+1],z=T[i+2];
    if(x.k==='n'&&y&&z&&y.r==='i'&&/^(pol|polowa)$/.test(z.r)){T.splice(i,3,{...x,v:x.v+.5,b:z.b});continue}
    if(x.k==='n'&&y&&z&&/^(przecinek|kropka)$/.test(y.r)&&z.k==='n'){T.splice(i,3,{...x,v:x.v+z.v/(z.v>9?100:10),b:z.b});continue}
    if(x.k==='w'&&x.r==='pol'&&y&&/^(setki|stowy|stowki|stowa)$/.test(y.r)){T.splice(i,2,{...x,k:'kg',v:50,b:y.b});continue}
    if(x.k==='w'&&/^pol(torej|tora)?$/.test(x.r)&&y&&MIN.test(y.r)){T.splice(i,2,{...x,k:'cz',v:x.r==='pol'?30:90,b:y.b});continue}
    if(x.k==='w'&&/^(minuta|minute|minutka|minutke|minucie)$/.test(x.r)&&!(T[i-1]&&T[i-1].k==='n'))T[i]={...x,k:'cz',v:60}}
  for(let i=1;i<T.length;i++)if(T[i].r==='raz'&&T[i-1].r==='na'&&!(T[i+1]&&T[i+1].k==='n'))T[i]={...T[i],k:'n',v:1}; // „120 weszło na raz”
  // jednostki
  const O=[];for(let i=0;i<T.length;i++){const x=T[i],y=T[i+1],r=x.r;
    if(x.k==='n'&&y){
      if(KG.test(y.r)||y.r==='k'&&y.a===x.b){O.push({...x,k:'kg',b:y.b});i++;if(T[i+1]&&T[i+1].r==='i'&&T[i+2]&&/^pol$/.test(T[i+2].r)){O[O.length-1].v+=.5;i+=2}continue}
      if(SEK.test(y.r)){O.push({...x,k:'cz',b:y.b});i++;continue}
      if(MIN.test(y.r)||y.r==="'"){let v=x.v*60;i++;if(T[i+1]&&T[i+1].k==='n'&&T[i+2]&&SEK.test(T[i+2].r)){v+=T[i+1].v;i+=2}O.push({...x,k:'cz',v,b:T[i].b});continue}
      if(y.r==='%'){i++;continue}}
    if(x.k==='cz'&&x.v===60&&!(O.length&&O[O.length-1].k==='cz')&&y&&y.k==='n'&&T[i+2]&&SEK.test(T[i+2].r)){O.push({...x,v:60+y.v,b:T[i+2].b});i+=2;continue}
    if(x.k==='n'||x.k==='cz'||x.k==='kg'){O.push(x);continue}
    if(x.k==='z'){if(r==='+'&&y&&y.k==='n'){O.push({...y,k:'kg'});i++;if(T[i+1]&&KG.test(T[i+1].r))i++;continue}O.push({...x,k:/^[.;!?\n]$/.test(r)?'kon':'sep'});continue}
    O.push(r==='x'?{...x,k:'x'}:r==='razy'||r==='raz'&&y&&y.k==='n'&&O.length&&O[O.length-1].k==='n'?{...x,k:'razy'}:r==='po'?{...x,k:'po'}:r==='na'||r==='a'&&y&&y.k==='n'&&O.length&&O[O.length-1].k==='kg'?{...x,k:'na'}:SER.test(r)?{...x,k:'ser'}:POW.test(r)?{...x,k:'pow'}:x)}
  return O}

/* ---------- zwroty ---------- */
const ZWR=[ // [rodzaj, wzór na słowa sklejone spacją]
  ['plan',WZ(/^((dokladnie |tak |wszystko |zrobion\w+ )?jak (bylo |mialo byc |jest |stoi |zapisane |rozpisane |mam )?(w |na )?plan(ie|ie bylo|em|u|owalem|owalam|owane)?|(zgodnie|rowno|tak) z planem|(wedlug|wedle|wg|podlug) planu|planowo|(tak )?jak (mialo|powinno|mialem|mialam) byc|(tak )?jak (mialo|powinno)|(tak )?jak (mialo byc|trzeba|nalezy|zaplanowal[ae]m|zaplanowane|rozpisane|zapisane|w rozpisce|na rozpisce)|(poszl[aoy] |zrobion\w+ )?(normalnie|bez zmian|planowo|standardowo|standard|po staremu)|(z|po|w) planie|z planu|plan(owo)? zrobion\w+|plan)( (calosc|caly|cala|cale|w calosci))?( |$)/)],
  ['jakost',WZ(/^(tak samo |tak )?jak (ostatnio|poprzednio|ostatnim razem|poprzednim razem|tydzien temu|w zeszlym tygodniu|zawsze|zwykle)( |$)/)],
  ['resz',WZ(/^(poza tym|oprocz tego|(cala |cale )?reszt[aeęy]|pozostal[ae]|inne|cala reszta)( (cwiczenia|cwiczen|treningu|rzeczy|serie))?( |$)/)],
  ['resz',/^(wszystko|caly trening|calosc)( |$)/],
  ['resz',WZ(/^(a |ale )?tak to( |$)(?=((wszystko|reszta|cala|zrobil\w+|poszlo|bylo) )*(jak|zgodnie|wedlug|wedle|wg|podlug|normalnie|planowo|po) )/)],
  ['brak',/^(bez|oprocz|poza|procz|z wyjatkiem)( |$)/],
  ['brakp',WZ(/^((dzis |dzisiaj |juz |tym razem )?(nie (zrobil[ae]m|robil[ae]m|zrobione|robione|bylo|zdazyl[ae]m|dal[ae]m rady|poszl[ao]|wyszl[ao]|weszl[aoy]|poszly|wyszly|siadl[aoy])|odpuscil[ae]m|odpuszczon\w+|odpuszczam|pominal[ae]?m|pominel[ae]m|pominiet\w+|olal[ae]m|wypadl[ao]|zrezygnowal[ae]m( z)?|skipnal[ae]?m|skipnel[ae]m|skip|darowal[ae]m)( sobie)?( dzis| dzisiaj| tym razem)?)( |$)/)],
  ['nie',WZ(/^((a )?(nie( nie)?|znaczy|to znaczy|sorry|sorki|sory|wroc|poprawka|przepraszam|pardon|wlasciwie|znaczy sie|pomylka|czekaj|albo nie|jednak)( |$))+/)],
  ['roz',/^(na )?rozgrzew\w*( |$)/],
  ['robo',/^(robocz\w*|wlasciw\w*)( |$)/],
  ['ost',/^(w |i |a |na )?(ostatni\w*|koncow\w*)( |$)/],
  ['pom2',/^(rpe|rir|tempo|puls\w*|tetno|zapas\w*|przerw(?!ie )\w*|w zapasie)( |$)/]];
/* „co serię po 5 kg więcej” (rampa), „dorzuciłem piątkę” (plus), „zszedłem na 25” (kg), „w ostatniej zabrakło jednego”, „ostatnia nie weszła” (min: ta seria ma o v powtórzeń mniej albo wypada) */
const DOKL=WZ(/^(dorzuc(il[ae]m|am|one|ony|ona)|doloz(yl[ae]m|one|ony|ona)|dokladam|dodal[ae]m|dodane)$/),COSER=/^(co|dokladal[ae]m|dorzucal[ae]m|dodawal[ae]m|zwiekszal[ae]m|dokladajac|dorzucajac)$/,ZEJSC=WZ(/^(zszedl\w*|zeszl[ae]m|zjechal\w*|zrzucil[ae]m|schodze|wskoczyl[ae]m|wszedl\w*|weszl[ae]m|podnios\w*|zrzut\w*|drop\w*|spadl[ae]m)$/);
const ktora=x=>!x?null:x.k==='ost'?-1:x.k==='nr'?x.i:x.k==='w'&&NR.some(re=>re.test(x.r))?NR.findIndex(re=>re.test(x.r)):null;
function gwara(T,i,O){const x=T[i],r=x.r,k=j=>T[j]?T[j].k:'',num=j=>/^(n|kg)$/.test(k(j));let q=i+1;
  const wstecz=()=>{let j=O.length-1,ile=1;while(j>=0&&j>O.length-6&&(/^(ser|sep|na)$/.test(O[j].k)||O[j].k==='w'&&/^(w|juz|mi|ale|to|tylko|niestety)$/.test(O[j].r)||O[j].k==='n'&&O[j].v<=3)){if(O[j].k==='n')ile=O[j].v;j--}const w=ktora(O[j]);return w===null?null:{j,i:w,ile}};
  if(COSER.test(r)){let v=0,co=r==='co'?1:0,ser=0;while(T[q]&&q<i+8&&(/^(w|po|ser|na)$/.test(k(q))&&!GL.test(T[q].r)||num(q)&&!v)){if(T[q].r==='co')co=1;if(k(q)==='ser'&&co)ser=1;if(num(q))v=T[q].v;q++;if(v&&ser)break}
    if(v&&v<=40&&ser){if(T[q]&&/^wiecej$/.test(T[q].r))q++;O.push({...x,k:'rampa',v,b:T[q-1].b});return q-1}q=i+1}
  if(DOKL.test(r)||r==='jeszcze'&&O.some(y=>y.k==='plus')){let abs=0;while(T[q]&&(k(q)==='w'&&/^(sobie|jeszcze|raz|po|do|znowu|kolejna|druga)$/.test(T[q].r)||/^(po|na)$/.test(k(q))||k(q)==='n'&&/^jedn/.test(T[q].r))){if(T[q].r==='do'||k(q)==='na')abs=1;q++}
    if(num(q)&&!/^(pow|ser|x|razy)$/.test(k(q+1))&&!(k(q+1)==='po'&&k(q+2)==='n'&&!abs)){if(abs){O.push({...T[q],k:'kg'});return q}if(T[q].v<=40&&(r!=='jeszcze'||/k[ea]$/.test(T[q].r))){O.push({...T[q],k:'plus'});return q}}q=i+1}
  if(ZEJSC.test(r)){while(T[q]&&(k(q)==='na'||k(q)==='w'&&/^(do|potem|juz|sobie|z)$/.test(T[q].r)))q++;if(num(q)&&k(q+1)==='na'&&num(q+2)&&T[q+2].v>12&&T[q].v>T[q+2].v)q+=2;if(num(q)&&q>i+1&&(k(q)==='kg'||T[q].v>12||T[q].v%1)&&!/^(pow|ser|x|razy)$/.test(k(q+1))){O.push({...T[q],k:'kg'});return q}q=i+1}
  if(/^(za)?brak(lo|owalo)$/.test(r)){while(k(q)==='w'&&/^(mi|juz|jeszcze|tylko|niestety)$/.test(T[q].r))q++;let v=0;if(k(q)==='n')v=T[q++].v;else if(T[q]&&/^(jednego|jednej)$/.test(T[q].r)){v=1;q++}if(k(q)==='pow'||T[q]&&POW.test(T[q].r)){v=v||1;q++}if(!v||v>15)return-1;
    const p=wstecz();let nr=-1,ile=1;if(p){nr=p.i;ile=p.ile;O.splice(p.j)}else{let j=q;while(T[j]&&(/^(na|po)$/.test(k(j))||/^(w|do|konca)$/.test(T[j].r)))j++;const w=ktora(T[j]);if(w!==null){nr=w;q=j+1;if(k(q)==='ser')q++}else{const m=T[j]&&/^(ostatni\w*|koncow\w*)$/.test(T[j].r);if(m){q=j+1;if(k(q)==='ser')q++}}}
    O.push({...x,k:'min',i:nr,v,ile,b:T[q-1].b});return q-1}
  if(r==='nie'&&T[i+1]&&/^(weszl[aoy]|poszl[aoy]|wyszl[aoy]|siadl[aoy]|dal[ae]m)$/.test(T[i+1].r)&&O.some(y=>/^(n|kg)$/.test(y.k))){const p=wstecz();if(p){O.splice(p.j);O.push({...x,k:'min',i:p.i,v:1e3,ile:p.ile,b:T[i+1].b});return T[i+2]&&T[i+2].r==='rady'?i+2:i+1}}
  return-1}
export function zwroty(T){const O=[];T=T.map((x,i)=>x.k==='n'&&x.v===100&&/^set[aey]$/.test(x.r)&&T[i-1]&&/^(ostatni|koncow|pierwsz|drug|trzeci|czwart|piat|kazd|jedneg)/.test(T[i-1].r)?{...x,k:'ser'}:x); // „ostatniego seta” to nie sto kilo
  for(let i=0;i<T.length;i++){const x=T[i],pr=O[O.length-1];
    if(x.k==='w'){const j=gwara(T,i,O);if(j>=0){i=j;continue}}
    if(x.k==='n'&&/^jed(en|na|ne|no)$/.test(x.r)&&pr&&pr.r==='jeszcze'&&T[i+1]&&/^(cz|n|kg)$/.test(T[i+1].k))continue; // „i jeszcze jeden 45 sekund”
    if((x.k==='na'||x.k==='sep'&&x.r==='/'||x.k==='w'&&/^kazd/.test(x.r))&&T[i+1]&&STR.test(T[i+1].r)&&pr&&/^(n|kg|cz|pow)$/.test(pr.k)){i++;while(T[i+1]&&STR.test(T[i+1].r))i++;continue} // „po 10 na nogę”, „15 kg na stronę”
    if(/^(n|kg)$/.test(x.k)&&(T[i-1]&&/^(bo|zamiast)$/.test(T[i-1].r)||T[i+1]&&T[i+1].r==='za'&&!(T[i+2]&&/^kazd/.test(T[i+2].r))||T[i+1]&&T[i+1].r==='to'&&T[i+2]&&T[i+2].r==='za')){let q=i+1;while(T[q]&&T[q].k==='w'&&/^(to|za|bylo|bardzo|lekko|ciezko|malo|duzo|lekkie|ciezkie)$/.test(T[q].r))q++;i=q-1;continue} // „26 kg, bo 24 za lekko”
    if(!/^(w|po|na|pow)$/.test(x.k)){O.push(x);continue}
    let s='',j=i;const kon=[];while(j<T.length&&j<i+8&&/^(w|po|na|ser|pow)$/.test(T[j].k)){s+=(s?' ':'')+T[j].r;kon.push(s.length);j++}
    let t=null;for(const[k,re]of ZWR){const m=s.match(re);if(m){const L=m[0].trim().length,n=kon.findIndex(q=>q>=L)+1;t={o:T.slice(i,i+n).map(q=>q.o).join(' '),r:s.slice(0,L),a:x.a,b:T[i+n-1].b,k,n};break}}
    if(t&&t.k==='brak'&&T[i+1]&&/^(ciezaru|obciazenia|dociazenia|obciazen|kilogramow|zmian|przerwy|zapasu|pasa)$/.test(T[i+1].r)){O.push({...x,k:'bezw',b:T[i+1].b});i++;continue}
    if(t&&t.k==='nie'&&!(T[i+t.n]&&/^(n|kg|cz|po|sep|w|na)$/.test(T[i+t.n].k)))t=null;
    if(t&&t.k==='pom2'){let q=i+t.n;if(/^przerwa[ln]/.test(x.r)&&T.slice(i+1,i+6).some((y,j,L)=>j&&y.k==='po'&&L.slice(0,j).every(z=>z.k==='w'||z.k==='na')&&T[i+j+3]&&T[i+j+3].k==='ser')){O.push(x);continue} // „przerwałam wiosło po pierwszej serii”
     const po=/^przerwa[ln]/.test(x.r)&&T[i+1]&&T[i+1].k==='po'&&T[i+3]&&T[i+3].k==='ser'&&T[i+2],stop=!po?0:po.k==='n'&&po.v<9?po.v:NR.findIndex(re=>re.test(po.r))+1; // „przerwałem po dwóch seriach”: czyta to core/inaczej.js
     while(T[q]&&/^(n|cz|sep|kg|po|na|w|razy)$/.test(T[q].k)&&(T[q].k!=='w'||/^(okolo|miedzy|seriami|minut\w*|byly?|jakies|jeszcze|tylko|na)$/.test(T[q].r))&&(T[q].k!=='sep'||T[q+1]&&/^(n|cz)$/.test(T[q+1].k)&&T[q].r!==',')){const l=/^(n|cz)$/.test(T[q].k);q++;if(l&&!(T[q]&&T[q].k==='sep'&&T[q].r!==','))break}O.push({...x,k:'cisza',...(stop?{stop}:{})});i=stop?i+2:q-1;continue}
    if(t){O.push(t);i+=t.n-1;continue}
    if(x.k==='w'){const n=NR.findIndex(re=>re.test(x.r));let q=i+1;while(T[q]&&(T[q].k==='ser'||T[q].k==='sep'||T[q].k==='po'||T[q].k==='na'||T[q].k==='w'&&/^(juz|tylko|na|to|bylo|byla|z|poszla|weszla|wyszla)$/.test(T[q].r)))q++;
      if(n>=0&&T[q]&&/^(n|kg|cz)$/.test(T[q].k)){O.push({...x,k:'nr',i:n});continue}
      if(/^(plus|dociazeni\w*|obciazeni\w*|doczepion\w*)$/.test(x.r)){let q=i+1;while(T[q]&&T[q].k==='w'&&/^(z|jakies|okolo)$/.test(T[q].r))q++;if(T[q]&&/^(n|kg)$/.test(T[q].k)){O.push({...T[q],k:'kg',...(x.r==='plus'?{pl:1}:{})});i=q;continue}}
      if(/^(dociazenie|obciazenie|dociazeniem|obciazeniem)$/.test(x.r)&&O.length&&O[O.length-1].k==='n'){O[O.length-1]={...O[O.length-1],k:'kg'};continue}
      if(x.r==='z'&&T[i+1]&&/^(n|kg)$/.test(T[i+1].k)){if(T[i+1].k==='n'&&/^(\w+ka|dycha)$/.test(T[i+1].r)&&T[i+1].sl)T[i+1]={...T[i+1],k:'kg'};O.push({...x,k:'z'});continue}}
    O.push(x)}
  return O}

/* ---------- nazwy ---------- */
const JEDNA=WZ(/\s+na\s+(jedną|jedna|każdą|kazda|każda|1)\s+(rękę|reke|ręke|rekę|rączkę)(?![a-zà-ỹ])/giu); // „5 kilo na jedną rękę”: to nie jest dodatkowa jedna seria, bo ciężar i tak jest na rękę (core/rece.js)
const SZUM=new Set(('zrobic calkowicie wlecial wleciala wlecialo wlecialy wpadl wpadla wpadlo wpadly siadla siadlo zaliczony zaliczone zaliczona czasu sily sil niej niego poszedl siema hej ej elo prosze dziekuje dzieki generalnie musialem musialam wolalem wolalam calkiem zupelnie totalnie wykonalem wykonalam wykonane czyli wcale rade jedynie skrocilem skrocilam podbilem podbilam zmniejszylem zmniejszylam zwiekszylem zwiekszylam obnizylem obnizylam ucialem ucielam zrobily zrobili zrobilo no to dopiero podnosze podnioslem podnioslam pobilem pobilam rekord rekordu zyciowy zyciowke zyciowka przerwie krotko szybciutko troche troszke a i oraz ale potem pozniej nastepnie dalej tez takze jeszcze tylko juz bylo byla byly byl bo ze sie w z ze za do od u o mi mam mialem mialam dzis dzisiaj teraz wczoraj przedwczoraj rano wieczorem najpierw koniec koncu konca '+
  'zrobilem zrobilam zrobione zrobiona zrobiony robilem robilam robione poszlo poszla poszly weszlo weszla weszly wyszlo wyszla wyszly szlo zszedlem zeszlam zszedl schodze zjechalem zjechalam wszedlem weszlam dolozylem dolozylam dodalem dodalam dorzucilem dorzucilam dalem dalam zrzucilem zrzucilam udalo '+
  'wpadlo wjechalo wjechala wjechal lecialo polecialo polecialy polecialem leciala poleciala pozniej zaczalem zaczelam zaczynam skonczylem skonczylam ledwo lekko ciezko mocno spokojnie luzno fajnie super ok okej dobra dobrze niestety chyba jakies jakis okolo gdzies prawie wszystkie wszystko kazda kazdy kazde kazdej po kolei lacznie razem oraz plus '+
  'trening treningu treningi silownia silowni silowni sesja cwiczenia cwiczenie dzien gora gore dol push pull ciezar ciezarze ciezaru ciezarem obciazenie obciazenia obciazeniem hej czesc wiec tam ten ta te tego tej tak moje moj moja u siebie sobie zakres robocza robocze robocza same sam samo '+
  'jeden raz potem nastepne nastepna kolejne kolejna kolejny ja bylem bylam byc wrzucilem wrzucilam zapisz dopisz wpisz dodaj zanotuj upadku maksa maks max oporu dokladnie rowno przy albo ewentualnie znowu ponownie ktore ktory ktora na po tam seria serie zamiast pasie pasem pasku zwykle zwyklych klasyczne ciezary szybko wrocilem wrocilam wiecej rady dorzucam robie robimy koncowka finisz niech bedzie juz jak gdy caly czas cala wczesniej domu chacie parku garazu hotelu pracy silce tyle zrzut zrzuty zrzutem dropset dropsety drop rampa rampe rampie stale ciagle cwiczylem cwiczylam trenowalem trenowalam zamykali znow wyzej nizej udo siadlo siadla siadly bralem bralam wzialem wzielam aktualnie obecnie zastoj wys wysokosci').split(' '));
const SPRZ=/^(hantl\w*|hantel\w*|sztang\w*|gryf\w*|maszyn\w*|wyciag\w*|link\w*|lina|liny|sznur\w*|kettl\w*|smith\w*|smitha|siedzac|stojac|lezac|skosie|skosnej|dodatni\w*|plask\w*|poziom\w*|nachwyt\w*|podchwyt\w*|neutral\w*|wask\w*|szerok\w*|kazd\w*|jednoracz|laman\w*|chodzon\w*)$/;
// Początek nowego ćwiczenia w ciągu słów bez przecinka: „ławka i wiosło”, „przysiad martwy”
const GL=/^(wycisk\w*|lawk\w*|lawe|lawa|lawy|bench|ohp|zolniersk\w*|arnold\w*|dip\w*|pompk\w*|pompek|rozpiet\w*|motyl\w*|butterfl\w*|wznos\w*|unosz\w*|face|facepull\w*|podciag\w*|drazek|sciag\w*|narciarz\w*|wiosl\w*|przysiad\w*|siad|siady|siadow|squat\w*|suwnic\w*|wypych\w*|bulgar\w*|wykrok\w*|zakrok\w*|prostow\w*|martw\w*|deadlift\w*|rdl|hip|ugin\w*|mlotk\w*|modlitew\w*|francu\w*|allah\w*|plank\w*|desk\w*|deche|wspiec\w*|szrug\w*|biceps\w*|triceps\w*|tricek|bicek|lydk\w*|brzuch\w*|brzuszk\w*|dwojk\w*|czworogl\w*|dwuglow\w*|odwodz\w*|przywodz\w*|skos|klat\w*|bark\w*|goblet\w*|landmine|kaptur\w*|spiec\w*|crunch\w*|front(y|ow|ach))$/,
  AKCJA='wycisk|ohp|zolniersk|dip|pompk|pompek|rozpiet|motyl|wznos|unosz|face|podciag|drazek|sciag|narciarz|wiosl|przysiad|siad|squat|suwnic|bulgar|wykrok|zakrok|martw|deadlift|rdl|hip|ugin|allah|plank|desk|wspiec|szrug|lydk|brzusz|odwodz|przywodz|prostow|francu|lawk|lawa|lawe|bench',AKC=new RegExp('^('+AKCJA+')'),
  PRZY=/^(na|z|ze|w|do|nad|od|za|dla|pod|glowa|glowe|ramion|nog|noz|hantli|sztangi|drazka|prostych)$/;
const rdz=w=>w.length>6?w.slice(0,Math.max(5,w.length-3)):w.length>4?w.slice(0,w.length-1):w;
const CW1=CW.slice(0,99); // dawna lista: luźne dopasowanie najpierw w niej, więc „odwodzenie” dalej znaczy maszynę, a dopiero potem w reszcie
const SLOW=[...new Set(CW1.flatMap(n=>nz(n).split(/[^a-z]+/)).concat('lawka lawke lawce wioslo wiosla przysiady siady bulgary bulgarskie podciagania dipy suwnica suwnice martwego ciagu triceps biceps lydki brzuch pompek uginania prostowania rozpietek allahy planki hantle hantlami sztanga skos skosie barki plecy klatka nogi ramiona rdl rumun arnoldki francuz modlitewnik wspiecia drazek sciagania wykroki goblet'.split(' '),CW.slice(99).flatMap(n=>nz(n).split(/[^a-z]+/))).filter(w=>w.length>4))];
const odl=(a,b,m)=>{if(Math.abs(a.length-b.length)>m)return m+1;let p=[...Array(b.length+1).keys()],pp=null;for(let i=1;i<=a.length;i++){const q=[i];let mn=i;for(let j=1;j<=b.length;j++){q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1),pp&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]?pp[j-2]+1:99);mn=Math.min(mn,q[j])}if(mn>m)return m+1;pp=p;p=q}return p[b.length]};
const popraw=w=>{if(w.length<5||SZUM.has(w)||GL.test(w)||SPRZ.test(w))return w;const m=w.length>7?2:1;let n=null,d=m+1;for(const s of SLOW){const x=odl(w,s,m);if(x<d&&s[0]===w[0]){d=x;n=s;if(!x)break}}return n||w}; // literówka w nazwie, nigdy w pierwszej literze

/* Ćwiczenie dla zlepku słów: najpierw to z planu, potem to, które już było robione, dalej biblioteka. null: nie wiadomo, co to */
const PARTIE=[[/^(klat\w*|cyck\w*)$/,/ławce|skosie|Rozpiętki|Pompki/],[/^(plec\w*|grzbiet\w*)$/,/Wiosł|Podciąg|Ściąg|Narciarz/],[/^(nog\w*|ud\w*)$/,/Przysiad|suwnic|nóg/],[/^bark\w*$/,/OHP|siedząc|Arnolda|Wznosy|stojąc/],[/^(bic\w*|bajceps\w*)$/,/^Uginanie(?! nóg)/],[/^(tric\w*|trajceps\w*)$/,/^Prostowanie ramion|francuskie|poręczach/],[/^brzu\w*$/,/^(Plank|Allahy|Unoszenie)/],[/^lydk\w*$/,/^Wspięcia/],[/^dwojk\w*$/,/^Uginanie nóg/],[/^czworo?\w*$/,/^Prostowanie nóg/]];
function nazwa(raw,ctx,zajete){
  const W=raw.map(x=>x.r).filter(w=>!SZUM.has(w)||/^(na|z|w|do)$/.test(w)),K=W.map(popraw),t=K.join(' ').replace(/^(na|z|w|do) /,'').replace(/ (na|z|w|do)$/,'').replace(/^((hantl|link)\w* )?(na )?bok(i|ow)?$/,'wznosy bokiem').replace(WZ(/^(?:brzuch\w* )?(nogi|nog|kolana|kolan) do (drazka|klatki|gory).*$/),'unoszenie nog w zwisie').replace(/^kolan\w* podciag\w*( do (klatki|gory|brody))?( w (zwisie|podporze))?$/,'unoszenie kolan w zwisie').replace(/^lydk\w* (na )?siedz\w*( na maszynie)?$/,'wspiecia na palce siedzac').replace(/^lydk\w* (na )?suwnic\w*$/,'wspiecia na palce na suwnicy').replace(WZ(/^(brzuch\w* )?(unosz\w* |wznos\w* |podciag\w* )?kolan\w*( do (klatki|gory|brody))?( w (zwisie|podporze))?( na drazku)?$/),'unoszenie kolan w zwisie').replace(/^(lawk\w*|lawa|lawe) wask\w*$|^wask\w* (lawk\w*|lawa|lawe|u?chwyt\w*)$/,'wyciskanie sztangi wasko').replace(WZ(/^(przysiad\w* |siad\w* )?(front|przedni\w*)( ?(squat\w*|przysiad\w*|siad\w*))?( ze sztang\w*)?$/),'przysiad ze sztanga z przodu').replace(/^front(y|ow|ach)$/,'przysiad ze sztanga z przodu').replace(/^((?:ugin|prostow)\w*) przedramion\w*/,'$1 ramion').replace(/^(prostow\w* ramion .*wyciag\w*) gorn\w*$/,'$1').replace(/^rozpiet\w* (.* )?(bram|wyciag)\w*.*$/,'rozpietki na bramie').replace(/^wycisk\w* (sztang\w* )?(stojac|nad glow\w*|zza (glowy|karku|szyi))$/,'wyciskanie zolnierskie').replace(/^wycisk\w* (sztang\w* )?wask\w*( (u?chwyt\w*))?$/,'wyciskanie sztangi wasko').replace(/^podciag\w* sztang\w* (wzdluz (tulowia|ciala)|do brody)$/,'wioslowanie do brody').replace(/^podciag\w* podchwyt\w*( wask\w*)?$/,'podciaganie podchwytem').replace(/^wycisk\w* (siedz\w* na maszynie|na maszynie siedz\w*)$/,'wyciskanie na maszynie').replace(/^(wznos|unosz)\w* .*wyciag\w* doln\w*$/,'wznosy bokiem na wyciagu').replace(/^hak(a|iem)? (przysiad\w*|maszyn\w*)$/,'hack przysiad na maszynie').replace(/^(od|przy)wodziciel\w*( na maszynie)?$/,'$1wodzenie nog na maszynie');if(!t)return null; // „boki”, „hantle na bok"
  if(/nadgarst/.test(t)||W.some(w=>/^thruster/.test(w)))return null;
  if(t==='wyciskanie siedzac')return{name:'Wyciskanie hantli siedząc',sure:false,alt:['Wyciskanie sztangi siedząc','Wyciskanie żołnierskie (OHP)']};
  if(t==='unoszenie kolan w zwisie')return{name:'Unoszenie kolan w zwisie',sure:true,alt:[]};
  const kl=n=>/hantl/.test(t)&&/sztang/i.test(n)&&!/sztang/.test(t)||/sztang/.test(t)&&/hantl/i.test(n)&&!/hantl/.test(t),P=ctx.plan.map(p=>p.name).filter(n=>!kl(n)),k=ktore(t),nk=k?[k.n,...k.alt].filter(Boolean):[],wol=n=>!zajete.has(nz(n)),wsp=L=>L.find(n=>nk.includes(n)&&wol(n))||L.find(n=>nk.includes(n));
  let n=wsp(P);if(n&&(!k.sure||n!==k.n)){const pr=(PARTIE.find(([re])=>re.test(t))||[])[1],L=P.filter(m=>nk.includes(m)||pr&&pr.test(m));if(L.length>1){const v=L.filter(wol),g=v[0]||L[0];return{name:g,sure:false,alt:L.filter(m=>m!==g).slice(0,3)}}} // „barki”, a w planie są dwa takie ćwiczenia
  if(n&&!wol(n)&&!(k.sure&&n===k.n)){const g=nk.find(m=>wol(m)&&!kl(m));if(g)return{name:g,sure:false,alt:[n,...nk.filter(m=>m!==g&&m!==n&&!kl(m))].slice(0,3)}} // „wznosy bokiem…, barki…”: barki to już coś innego
  if(n)return{name:n,sure:true,alt:[]};
  const sl=t.split(' ').filter(w=>w.length>2&&!PRZY.test(w)&&!SZUM.has(w)),pas=L=>{ // wspólne rdzenie słów: „hantle na bok” i „Wznosy bokiem”
    const O=L.map(n=>{const q=nz(n).split(/[^a-z]+/).filter(w=>w.length>2);return{n,ile:sl.filter(w=>q.some(v=>v.startsWith(rdz(w))||w.startsWith(rdz(v)))).length,dl:q.length}}).filter(o=>o.ile).sort((a,b)=>b.ile-a.ile||a.dl-b.dl);return O.filter(o=>o.ile===O[0].ile)};
  if(k&&k.sure&&k.n==='Wyciskanie sztangi na ławce'){const m=[...P,...ctx.znane].find(n=>n===k.n||!CW.includes(n)&&/^(wyciskanie (sztangi )?(lezac|na (lawce|plaskiej|lawce plaskiej|lawce poziomej)|na plasko)|bench press|lawka( plaska)?|lawa|klatka plaska)( |$)/.test(nz(n))&&!/hantl|skos|waski|maszyn|smith/.test(nz(n)));if(m)return{name:m,sure:true,alt:[]}} // „ława”, a w planie „Wyciskanie sztangi leżąc”
  const wl=P.filter(n=>!CW.includes(n)),dok=[...wl,...ctx.znane.filter(n=>!CW.includes(n))].find(n=>nz(n)===t)||CW.find(n=>nz(n)===t);if(dok)return{name:dok,sure:true,alt:[]};
  const pw=pas(wl);if(pw.length&&pw[0].ile===sl.length)return{name:pw[0].n,sure:pw.length===1,alt:pw.slice(1,4).map(o=>o.n)};
  if(k&&k.sure&&sl.length>1){const ile=o=>sl.filter(w=>nz(o).split(/[^a-z]+/).some(v=>v.length>2&&(v.startsWith(rdz(w))||w.startsWith(rdz(v))))).length,q=pas(CW)[0];if(q&&q.ile===sl.length&&q.ile>ile(k.n)&&!(/ n[oó]g/i.test(k.n)&&!/ n[oó]g/i.test(q.n)))return{name:q.n,sure:true,alt:[k.n]}} // „wspięcia siedząc” mówią więcej niż „Wspięcia na palce”
  if(!k||!k.sure||!k.n){for(const[re,pr]of PARTIE)if(sl.length===1&&re.test(sl[0])){const L=P.filter(n=>pr.test(n)),v=L.filter(wol);if(v.length||L.length)return{name:(v[0]||L[0]),sure:L.length===1,alt:L.filter(n=>n!==(v[0]||L[0])).slice(0,3)}}}
  if(k&&k.n){if(k.sure)return{name:k.n,sure:true,alt:[]};const z=wsp(ctx.znane);return z?{name:z,sure:true,alt:[]}:{name:k.n,sure:false,alt:k.alt}}
  const pp=sl.length?pas(P):[];if(pp.length===1&&pp[0].ile===sl.length)return{name:pp[0].n,sure:sl.length>1,alt:[]};
  const p1=sl.length?pas(CW1):[],pc=sl.length>1&&!(p1.length&&p1[0].ile===sl.length)?pas(CW):p1;if(pc.length&&pc[0].ile===sl.length){const L=pc.map(o=>o.n),z=L.find(n=>P.includes(n))||L.find(n=>ctx.znane.includes(n))||L[0];return{name:z,sure:L.length===1||pc.length>1&&pc[0].dl<pc[1].dl&&pc[0].ile===pc[0].dl,alt:L.filter(n=>n!==z).slice(0,3)}}
  if(k&&k.alt.length)return{name:k.alt[0],sure:false,alt:k.alt.slice(1)};
  return null}

const RUCH=['wycisk','prostow','ugin','rozpiet','przysiad','wykrok','wznos','wioslow','podciag','sciag','martw','odwodz','przywodz','wspiec'],innyRuch=(c,n)=>{const r=c.map(x=>popraw(x.r)).join(' '),a=RUCH.filter(x=>r.includes(x)),b=RUCH.filter(x=>nz(n).includes(x));return a.length>0&&b.length>0&&!a.some(x=>b.includes(x))};

/* Ciąg słów między liczbami -> nazwy ćwiczeń. „ławka i wiosło” to dwa, „wyciskanie hantli na ławce” jedno */
function podziel(L,ctx,zaj,bez){ // bez: „bez skosu boki 10 3x12”, więc opuszczony jest tylko skos
  const O=[];let c=[],bo=0;const kon=()=>{while(c.length&&SZUM.has(c[0].r))c.shift();while(c.length&&SZUM.has(c.at(-1).r))c.pop();if(c.length)O.push(c);c=[]};
  L.forEach((x,i)=>{const p=L[i-1];
    if(x.k==='sep'||x.k==='kon'||/^(i|oraz|a|potem|pozniej|nastepnie|plus)$/.test(x.r)&&x.k!=='na'){kon();bo=0;return}
    const w=popraw(x.r);if(x.r==='bo'){kon();bo=1;return}if(bo&&!AKC.test(w))return;bo=0; // „wiosło odpuściłam, bo plecy”
    if(c.length&&(bez&&(GL.test(w)||/^bok(i|ow)$/.test(w))&&!/^(francu|prostow|zolniersk|bulgar)/.test(w)&&!(/^bok/.test(w)&&/^(wznos|unos)/.test(c.at(-1).r))&&!(p&&(PRZY.test(p.r)||p.k==='na'))&&(CARD.test(c[0].r)||nazwa(c,ctx,zaj))))kon();else if(c.length&&GL.test(w)&&c.some(q=>AKC.test(popraw(q.r))||GRUPA.test(q.r)&&c.every(q=>GRUPA.test(q.r)))&&AKC.test(w)&&!(p&&(PRZY.test(p.r)||p.k==='na'))&&!/^(francu|prostow|zolniersk|bulgar)/.test(w)&&!(/^draz/.test(w)&&c.some(q=>/^(sciag|podciag|unos)/.test(popraw(q.r))))&&!(/^wycisk/.test(w)&&c.some(q=>/^francu/.test(q.r)))&&nazwa(c,ctx,zaj))kon();
    c.push(x)});kon();return O}

/* ---------- liczby jednego ćwiczenia -> serie ---------- */
const kop=(n,x)=>Array(Math.max(1,Math.min(20,Math.floor(n)||1))).fill(x); // „7,5 serie” z pomyłki dyktowania nie może wywrócić listy
function serie(T,ctx){ // ctx: {w: ciężar z planu, sek: na czas}
  const G=[];let W,s=0,popr=0,wst=0,nw=0,rampa=0; // G: grupy {w,L:[powt.],rep}, s: „3 serie” czekające na powtórzenia, wst: ciężar podany po seriach
  const n=i=>T[i]&&T[i].k==='n',kg=i=>T[i]&&T[i].k==='kg',cz=i=>T[i]&&T[i].k==='cz',k=i=>T[i]?T[i].k:'',v=i=>T[i].v,ost=()=>G[G.length-1],wz=x=>ctx.w>0&&Math.abs(x-ctx.w)<=Math.max(2.5,ctx.w*.3),para=(a,b)=>(ost()&&ost().w!==undefined?Math.abs(a-ost().w)<=ost().w*.3:wz(a))&&b<=a*.6, // „28 8” przy 26 kg: ciężar i powtórzenia
   cal=x=>Number.isInteger(x);
  const daj=(L,rep,w)=>{if(popr&&G.length){const g=G.pop();if(w===undefined&&W===undefined)W=g.w;if(!rep&&!s&&L.length===1&&g.L.length>1&&w===undefined){G.push(g);if(g.rep)g.L=g.L.map(()=>L[0]);else g.L[g.L.length-1]=L[0];popr=0;return}}popr=0;if(s&&L.length===1){L=kop(s,L[0]);rep=1}s=0;nw=0;G.push({w:w!==undefined?w:W,L,rep,wst});return G};
  const ciez=x=>{nw=1;if(popr&&G.length&&G.at(-1).w!==undefined){const nast=T.slice(i).find(q=>/^(n|cz|x|ser)$/.test(q.k));if(!nast)G.at(-1).w=x}else{let q=G.length;while(q&&G[q-1].w===undefined&&!G[q-1].bw)q--;if(q<G.length&&!s){for(;q<G.length;q++)G[q].w=x;wst=1}else if(wst&&G.length&&G.at(-1).wst&&!s){G.at(-1).w=x}}W=x;if(!G.length)popr=0};
  const pozno=(x,j)=>{const g=ost(),q=pomin(j);if(g&&!s&&g.w!==undefined&&!/^(n|cz|x|ost|nr)$/.test(k(q))){g.w=x;W=x;return 1}return 0}; // „… 3 serie po 8 na 80”: ciężar po seriach dotyczy ostatniej grupy
  const pomin=i=>{while(T[i]&&/^(sep|w|z|cisza|kon)$/.test(T[i].k))i++;return i};
  const wzor=i=>n(i)&&(/^(x|razy|po|ser)$/.test(k(i+1))); // tu zaczyna się „3x10”, „3 po 10” albo „3 serie”
  for(let q=0;q<T.length-2;q++)if(T[q].k==='n'&&T[q].v<=5&&(T[q+1].k==='ost'&&/ostatni(e|ch|mi)$/.test(T[q+1].r)||T[q+1].k==='nr'&&T[q+1].r==='pierwsze')&&!(q&&T[q-1].k==='n'))[T[q],T[q+1]]=[T[q+1],T[q]]; // „trzy ostatnie 100 kilo”
  let i=0;
  {const L=[];let j=pomin(0);while(n(j)&&cal(v(j))&&v(j)<=30&&!wzor(j)){L.push(v(j));j++;if(k(j)==='pow')j++;j=pomin(j)}
    if(L.length>2&&!ctx.mc&&!ctx.sek&&L[0]<=Math.max(...L.slice(1))+3&&k(j)==='na'&&(n(j+1)||kg(j+1))&&!T.slice(j+2).some(q=>/^(n|kg|cz|x|razy|ser|nie|ost|nr|plus|min|rampa)$/.test(q.k))){for(const r of L)G.push({w:v(j+1),L:[r]});i=T.length}} // „wznosy 15 15 13 14 na 18”: powtórzenia i na końcu ciężar
  while(i<T.length){const t=T[i];
    if(t.k==='rampa'){rampa=t.v;i++;continue}
    if(ctx.rp&&!G.length&&/^(plus|min|ile)$/.test(t.k)){if(!ctx.zm){i++;continue}if(t.k==='plus')ctx.zm.push({dw:t.v,...(t.i!=null?{i:t.i}:{})});else if(t.k==='ile'){ctx.zm.push({ile:t.v});const j=pomin(/^(po|na)$/.test(k(i+1))?i+2:i+1);if(t.v===1&&n(j)&&v(j)<=30&&!T.slice(j+1).some(q=>/^(n|kg|cz|ser)$/.test(q.k))){ctx.zm.push({i:-1,r:v(j),...(/^(pow|razy)$/.test(k(j+1))||ctx.sek?{}:{g:k(j-1)==='po'?2:1})});i=j}}else for(let q=0;q<Math.min(t.ile,ctx.s||3);q++)ctx.zm.push({i:t.i<0?q-t.ile:t.i+q,...(t.v>=1e3?{x:1}:{dr:-t.v})});i++;continue}
    if(t.k==='ile'){const L=G.flatMap(g=>g.L.map(r=>({...g,L:[r]})));if(t.v>0&&L.length)for(let q=0;q<t.v;q++)L.push({...L.at(-1)});G.splice(0,G.length,...L);i++;continue}
    if(t.k==='plus'){const g=ost(),b=!nw&&g&&g.w!==undefined?g.w:W??ctx.w;if(b!==undefined){W=b+t.v;nw=1}else ciez(t.v);i++;if(k(i)==='na'&&n(i+1)&&v(i+1)<=30)i++;continue}
    if(t.k==='min'){const S=G.flatMap(g=>g.L.map(r=>({w:g.w,L:[r],wst:g.wst}))),od=t.i<0?S.length-t.ile:t.i;if(S[od]){for(let q=od;q<od+t.ile&&S[q];q++)S[q].L=[t.v>=1e3?0:Math.max(0,(S[q].L[0]||0)-t.v)];G.splice(0,G.length,...S.filter(g=>g.L[0]!==0))}i++;continue}
    if(n(i)&&!G.length&&!s&&!popr&&!ctx.sek&&W===undefined&&!wzor(i)){const C=[v(i)];let j=i;for(;;){let q=j+1;while(T[q]&&(k(q)==='sep'&&T[q].r===','||k(q)==='w'&&/^(i|potem|pozniej)$/.test(T[q].r)))q++;if(!(n(q)||kg(q))||v(q)<=C.at(-1)||wzor(q)&&!(k(q+1)==='po'&&n(q+2)))break;C.push(v(q));j=q;if(kg(q))break}
      const r=j+2;if(C.length>2&&C.at(-1)>15&&/^(po|na)$/.test(k(j+1))&&n(r)&&v(r)<=30&&!wzor(r)&&(kg(j)||C.at(-1)>30||k(j+1)==='po'&&C.at(-1)>=1.5*v(r))){for(const w of C)G.push({w,L:[v(r)]});W=C.at(-1);i=r+1;continue}} // „10 15 20 i 25 kilo na 15”, „22 32 42 i 50 po trzy”
    if((t.k==='kg'||n(i)&&(t.v>30||!cal(t.v))&&!ctx.sek)&&!s&&!popr&&!wzor(i)){const C=[];let j=i;for(;;){C.push(v(j));let q=j+1;while(T[q]&&(k(q)==='sep'||k(q)==='w'))q++;j=q;if(!((kg(q)||n(q)&&(v(q)>30||!cal(v(q))))&&!wzor(q)))break} // „60 kg, 70 kg i 80 kg po 10”
      if(C.length>1&&k(j)==='po'&&n(j+1)&&v(j+1)<=30&&!wzor(j+1)){for(const w of C)G.push({w,L:[v(j+1)]});W=C.at(-1);nw=0;i=j+2;continue}
      if(C.length>1&&!G.length&&!T.slice(j).some(q=>/^(n|kg|cz)$/.test(q.k))&&T.slice(i,j).every(q=>/^(n|kg|sep)$/.test(q.k))){for(const w of C)G.push({w,L:[null]});i=j;continue}} // „160 kg, 180 kg, 200 kg”: trzy serie, a powtórzeń nie podano
    if(t.k==='po'&&!G.length&&!s&&!popr&&W===undefined&&n(i+1)&&v(i+1)<=30&&k(i+2)==='pow'){const C=[];let j=i+3,ile=0;while(j<T.length){if(/^(sep|w|na)$/.test(k(j))){j++;continue}const m=n(j)&&k(j+1)==='razy'&&(n(j+2)||kg(j+2))&&v(j)<=8?v(j):0,q=m?j+2:j;if(!(n(q)||kg(q))||C.length&&v(q)<=C.at(-1).w){ile=0;break}C.push({w:v(q),L:Array(m||1).fill(v(i+1))});ile+=kg(q)?1:0;j=q+1}
      if(ile&&C.length>1){G.push(...C);W=C.at(-1).w;i=T.length;continue}} // „po sześć powtórzeń 10 kilo, 14 kilo i trzy razy 18”
    if(t.k==='na'&&(n(i+1)||kg(i+1))&&G.length&&!s&&!popr&&G.every(g=>g.w===undefined)){const ile=G.reduce((q,g)=>q+g.L.length,0),mx=Math.max(...G.flatMap(g=>g.L)),C=[];let j=i+1;while(j<T.length&&(n(j)||kg(j)||/^(sep|w)$/.test(k(j)))){if(n(j)||kg(j))C.push(v(j));j++}
      if(ile>2&&C.length===ile&&j===T.length&&C[0]>mx&&C.every((x,q)=>!q||x>=C[q-1])){let q=0;const N=G.splice(0).flatMap(g=>g.L.map(r=>({w:C[q++],L:[r]})));G.push(...N);W=C.at(-1);i=j;continue}} // „pięć serii po 3 na 4, 5, 6, 7 i 8 kilo”
    if((t.k==='n'||t.k==='kg')&&G.length&&!s&&!popr&&G.every(g=>g.w===undefined)){ // „5x8, ciężary 80, 90, 100, 100, 100”: tyle liczb, ile serii
      const ile=G.reduce((q,g)=>q+g.L.length,0),mx=Math.max(...G.flatMap(g=>g.L)),C=[];let j=i;for(;;){if(!(n(j)||kg(j))||wzor(j)||/^(na|x)$/.test(k(j+1))&&n(j+2)&&v(j+2)<=30)break;C.push(v(j));j++;let q=j;while(T[q]&&(T[q].k==='sep'||T[q].k==='w'&&/^(i|potem|pozniej|a|nastepnie|na)$/.test(T[q].r)))q++;if(n(q)||kg(q))j=q;else break}
      if(C.length>1&&C.every(x=>x>30&&!ctx.sek||!cal(x)||x>mx*1.3)){let q=0;
        if(C.length===ile){const N=G.splice(0).flatMap(g=>g.L.map(r=>({w:C[q++],L:[r]})));G.push(...N);W=C.at(-1);i=j;continue}
        if(ile>1&&C.length>2){ctx.nie&&ctx.nie.push([t.a,T[j-1].b]);i=j;continue}}} // liczb jest inaczej niż serii: nie zgadywać, która do której
    if(t.k==='nie'){ // „nie 80, tylko 85”: ta pierwsza liczba się nie liczy
      if(n(i+1)||kg(i+1)){let j=i+2;if(k(j)==='sep')j++;if(T[j]&&T[j].k==='w'&&T[j].r==='tylko'){i=j+1;popr=G.length?1:0;continue}}popr=1;i++;continue}
    if(t.k==='bezw'){W=undefined;if(t.o)for(const g of G)if(g.w===undefined)g.bw=1;i++;continue} // „1x10 bez ciężaru, 2x10 5 kg”: pierwsza zostaje bez ciężaru
    if(t.k==='ost'||t.k==='nr'){let j=i+1,ile=1;if(n(j)&&v(j)<=(t.r==='pierwsze'?5:3)&&(t.k==='ost'||t.r==='pierwsze')&&(k(j+1)==='ser'||/^(po|na|sep|n|kg|z)$/.test(k(j+1)))){ile=v(j);j++}else if(t.k==='ost'&&n(i-1)&&0)ile=v(i-1);
      while(T[j]&&/^(ser|sep|po|na|w|z)$/.test(T[j].k))j++;
      if(ile>1&&n(j)){const C=[];let q=j;while(n(q)&&cal(v(q))&&v(q)<=30&&!wzor(q)){C.push(T[q++]);if(k(q)==='pow')q++;let p=q;while(k(p)==='sep'||k(p)==='w'&&/^(i|a|oraz|potem|pozniej)$/.test(T[p].r))p++;if(!n(p))break;q=p}
        if(C.length===ile&&!/^(na|kg|x|razy|po)$/.test(k(q))&&!para(C[0].v,C[1].v)){const cale=!G.length&&ctx.zm||ost()&&ost().rep||s;T.splice(i,q-i,...C.flatMap((c,a)=>[{...t,...(cale?{k:'nr',i:t.k==='ost'?a-ile:a,r:'seria'}:{r:'ostatnia'})},c]));continue}} // „dwie ostatnie 7 i 6”: każda seria ma swoją liczbę
      const dal1=()=>{let q=j;while(T[q]&&(k(q)==='w'&&/^(tez|tylko|juz|i|ale|znowu|a)$/.test(T[q].r)||k(q)==='na'))q++;if(q>j&&n(q)&&v(q)<=30&&!wzor(q))j=q};
      let w,r,go=0;if(kg(j)){w=v(j);j++;while(/^(na|po|x|sep)$/.test(k(j))&&n(j+1))j++;if(n(j)&&!wzor(j)){r=v(j);j++}}
      else if(cz(j)){r=v(j);j++}
      else if(n(j)){if(/^(na|x|razy)$/.test(k(j+1))&&(n(j+2)||kg(j+2))){[w,r]=kg(j+2)||v(j+2)>30&&v(j)<=30||k(j+1)==='razy'&&v(j+2)>v(j)?[v(j+2),v(j)]:[v(j),v(j+2)];j+=3}else if(v(j)>30&&!ctx.sek||!cal(v(j))){w=v(j);j++;dal1();if(n(j)&&v(j)<=30&&!wzor(j)){r=v(j);j++}}else if(!ctx.sek&&(q=>n(q)&&cal(v(q))&&!wzor(q)&&!n(q+1)&&para(v(j),v(q)))(k(j+1)==='sep'||k(j+1)==='po'?j+2:j+1)){w=v(j);j+=k(j+1)==='n'?1:2;r=v(j);j++}
        else{r=v(j);go=ctx.sek||/^(pow|razy)$/.test(k(j+1))?0:k(j-1)==='po'?2:1;j++}if(k(j)==='na'&&(kg(j+1)||n(j+1)&&v(j+1)>30)){w=v(j+1);j+=2;go=0}}
      else{i++;continue}
      const gm=go?{g:go}:{},jakKg=(w0,r0)=>go&&kgCzyR(r,w0,r0)===2; // „4x10 26, ostatnia 28”: to 28 kilo
      if(k(j)==='pow')j++;const g=ost();popr=0;
      if(s&&!g){G.push({w:W,L:kop(s,null),rep:1});s=0}
      const S=G.flatMap((q,a)=>q.L.map((_,b)=>[a,b]));let L;
      if(t.k==='nr')L=ile>1&&!t.i?S.slice(0,ile):S.at(t.i)?[S.at(t.i)]:[];else L=ost()&&ost().rep?S.slice(-ile):[];
      if(!G.length&&t.k==='nr'&&ctx.zm){for(let q=0;q<ile;q++)ctx.zm.push({i:t.i+q,...(w!==undefined?{w}:{}),...(r!==undefined?{r,...gm}:{})})}
      else if(!G.length&&t.k==='ost'&&ctx.zm){for(let q=ile;q>0;q--)ctx.zm.push({i:-q,...(w!==undefined?{w}:{}),...(r!==undefined?{r,...gm}:{})})}
      else if(!L.length)for(let q=0;q<ile;q++)G.push(g&&jakKg(g.w,g.L.at(-1))?{w:r,L:[g.L.at(-1)]}:{w:w!==undefined?w:W,L:[r??null]});
      else for(const[a,b]of L.reverse()){const q=G[a],nowe=[];if(b)nowe.push({...q,L:q.L.slice(0,b)});nowe.push(jakKg(q.w,q.L[b])?{w:r,L:[q.L[b]],rep:q.rep}:{w:w!==undefined?w:q.w,L:[r!==undefined?r:q.L[b]],rep:q.rep});if(b<q.L.length-1)nowe.push({...q,L:q.L.slice(b+1)});G.splice(a,1,...nowe)}
      i=j;continue}
    if(t.k==='kg'){const x=t.v;i++;
      if(k(i)==='x'||k(i)==='na'||k(i)==='razy'){ // 80 kg x 8 (x 3), 80 kg na 8; „podciąganie 8, 8, z 10 kg na 5”: pierwsze serie zostają bez ciężaru
        const lin=i;i++;if(k(i)==='po')i++;if(ctx.mc&&n(i)&&G.length&&!s&&!popr){W=x;nw=1}else ciez(x);if(n(i)&&!(k(lin)==='na'&&wzor(i))&&!(k(lin)==='x'&&0)){const q=polacz(i);if(q){i=q;continue}}
        continue}
      if(!(/^(na|po|z)$/.test(k(i-2))&&!popr&&pozno(x,i)))ciez(x);continue}
    if(t.k==='cz'){const L=[t.v];let j=i+1;while(cz(pomin(j))||n(pomin(j))&&v(pomin(j))>=10&&!wzor(pomin(j))){j=pomin(j);L.push(v(j));j++}daj(L);i=j;continue}
    if(t.k==='z'&&n(i+1)&&!s&&!popr&&W===undefined&&ost()&&ost().w===undefined&&!wzor(i+1)){ciez(v(i+1));i+=2;continue} // „dipy 3x12 z dziesiątką”
    if(t.k==='x'||t.k==='razy'){ // „80 na 8 x3”: mnoży jedną serię
      if(n(i+1)&&ost()&&ost().L.length===1&&!ost().rep){ost().L=kop(v(i+1),ost().L[0]);ost().rep=1;i+=2;continue}i++;continue}
    if(t.k==='po'&&(n(i+1)||cz(i+1))){ // „po 8”, „hantle po 24”
      const x=v(i+1);if(cz(i+1)){i+=1;continue}
      if(!s&&!popr&&W===undefined&&ost()&&ost().rep&&ost().w===undefined&&!wzor(i+1)&&!ctx.mc){ciez(x);i+=2;continue} // „3x10 hantle po 30”: serie już są, więc to ciężar
      if(!s&&W===undefined&&!G.length&&!wzor(i+1)){const q=pomin(i+2);if(x<=30&&n(q)&&k(q+1)==='ser'&&!T.slice(q+2).some(y=>/^(n|kg|cz)$/.test(y.k))){daj(kop(v(q),x),1);i=q+2;continue} // „biceps po 8, trzy serie”
        // „hantle po 24 na 10”, „po 16 trzy po 10”, „po 22, pierwsza 10”: to ciężar; „po 8 8 7” rozstrzyga lista niżej
        if(x>30&&!ctx.sek||!cal(x)||wz(x)||k(q)==='nr'||/^(na|x)$/.test(k(q))&&n(q+1)||wzor(q)||k(q)==='po'&&n(q+1)){ciez(x);i+=2;if(k(i)==='na'&&n(i+1)||k(i)==='x')i++;continue}
        if(n(q)){i++;continue}}
      if((x>30&&!ctx.sek||!cal(x))&&!wzor(i+1)){ciez(x);i+=2;continue}
      i++;if(s>1){const L=lista(i);if(L.L.length===s){daj(L.L);i=L.j;continue}} // „3 serie po 12, 10, 8”
      if(!n(i+1)&&(!wzor(i)||s&&k(i+1)==='po'&&(kg(i+2)||n(i+2)&&v(i+2)>30&&!ctx.sek))){daj([x]);i++;if(k(i)==='sep'&&T[i].r==='-'&&n(i+1)&&!(k(i+2)==='sep'&&T[i+2].r==='-'))i+=2}continue}
    if(t.k==='na'&&n(i+1)&&!s&&!popr&&ost()&&ost().w===undefined&&!ost().rep&&ost().L.length>1){const L=lista(i+1);if(L.L.length===ost().L.length&&L.L.every(x=>x>30||!cal(x))){const g=G.pop();g.L.forEach((r,q)=>G.push({w:L.L[q],L:[r]}));W=L.L.at(-1);i=L.j;continue}} // „10 8 6 na 80 90 100”
    if(t.k==='na'&&n(i+1)&&!wzor(i+1)){const x=v(i+1);if(x>30&&!ctx.sek||!cal(x)||G.length&&ost().w===undefined&&(ost().rep||x>1.4*Math.max(...ost().L))){if(!pozno(x,i+2))ciez(x);i+=2;continue}i++;continue}
    if(t.k!=='n'){i++;continue}
    // liczba
    const a=t.v,y=k(i+1);
    if(y==='ser'){ // „3 serie…”
      let j=i+2;const g=ost();if(g&&g.L.length===1&&!g.rep&&!popr&&!(/^(po|x)$/.test(k(j))&&n(j+1))){g.L=kop(a,g.L[0]);g.rep=1;i=j;continue}
      if(popr&&g&&!T.slice(j).some(q=>/^(n|cz|po)$/.test(q.k))){const r=g.L[0];g.L=kop(a,r);popr=0;i=j;continue}
      s=a;if(k(j)==='x')j++;i=j;continue}
    if(y==='razy'&&!n(i+2)&&!kg(i+2)&&!cz(i+2)&&!(k(i+2)==='po')&&ost()&&ost().L.length===1&&!ost().rep&&!nw){ost().L=kop(a,ost().L[0]);ost().rep=1;i+=2;continue} // „sto na osiem, pięć razy”
    if(y==='x'||y==='razy'){const q=mnoz(i);if(q){i=q;continue}}
    if(y==='po'){const b=T[i+2];
      if(s&&b&&(b.k==='kg'||b.k==='n'&&b.v>30&&!ctx.sek)){daj([a]);i++;continue} // „5 serii po 8 po 100 kilo”
      if(b&&(b.k==='kg'||b.k==='n'&&(b.v>30&&!ctx.sek||k(i+3)==='na'&&n(i+4)&&(b.v>=20||wz(b.v))&&v(i+4)<b.v)&&a<=10)){s=a;ciez(b.v);i+=3;if(k(i)==='na'||k(i)==='x')i++;continue}
      if(b&&b.k==='cz'){daj(kop(a,b.v),1);i+=3;continue}
      if(b&&b.k==='n'){let j=i+3;
        if(a>10&&!s||!cal(a)||W===undefined&&!s&&a>5&&wz(a)){ciez(a);const L=lista(i+2);daj(L.L);i=L.j;continue}
        const L=lista(i+2);if(L.L.length===a&&a>1){daj(L.L);i=L.j;continue}
        if(k(j)==='sep'&&T[j].r==='-'&&n(j+1))j+=2;if(k(j)==='pow')j++;s=0;daj(kop(a,b.v),1);i=j;continue}
      i++;continue}
    if(y==='na'){const b=T[i+2];
      if(b&&b.k==='cz'){ciez(a);i+=2;continue}
      if(b&&b.k==='kg'){daj([a]);i+=1;continue}
      if(b&&b.k==='n'){
        if(a<=6&&b.v<=30&&!s&&k(i+3)==='po'&&(n(i+4)||kg(i+4))&&!wzor(i+4)&&k(i+5)!=='ser'&&v(i+4)>=a){W=v(i+4);daj(kop(a,b.v),1);i+=5;continue} // „4 na 10 po 30”
        if(wzor(i+2)&&!(/^(x|razy)$/.test(k(i+3))&&!n(i+4))){ciez(a);if(k(i+3)==='x'||k(i+3)==='razy'){const q=polacz(i+2);if(q){i=q;continue}}i+=2;continue}
        if(b.v>30&&!ctx.sek&&a<=30){daj([a],0,b.v);W=b.v;i+=3;continue}
        const L=lista(i+2);if(a<=5&&L.L.length===1&&!wz(a)&&!s&&k(L.j)!=='ser'&&k(L.j)!=='x'){daj(kop(a,b.v),1);i=L.j;continue}
        ciez(a);daj(L.L);i=L.j;continue}
      }
    if(y==='pow'){const L=lista(i);daj(L.L);i=L.j;continue}
    { // goła liczba albo lista
      const L=lista(i),q=L.L,re=q.slice(1),mx=re.length?Math.max(...re):0,dal=T[L.j]&&(wzor(L.j)||k(L.j)==='po'&&n(L.j+1)&&!s);
      if(!s&&!popr&&!ctx.sek&&q.every(x=>x>30||!cal(x))){let j=L.j;while(k(j)==='sep')j++;if(n(j)&&v(j)>30&&k(j+1)==='po'&&n(j+2)&&v(j+2)<=30&&!wzor(j+2)){for(const w of[...q,v(j)])G.push({w,L:[v(j+2)]});W=v(j);i=j+3;continue}} // „80 90 100 po 5”
      if(q.length===1){
        if(!s&&!popr&&W===undefined&&ost()&&ost().rep&&ost().w===undefined&&!dal&&!ctx.sek&&!ctx.mc&&!(T[i-1]&&T[i-1].k==='w'&&T[i-1].r!=='sprzet')){ciez(a);i=L.j;continue} // „3x12 wznosy 10”
        if(popr&&G.length){const g=ost();const doW=g.w!==undefined&&(a>30||!cal(a)||Math.abs(a-g.w)/g.w<Math.abs(a-g.L.at(-1))/Math.max(1,g.L.at(-1)))&&!(ctx.sek);if(doW){if(dal||wzor(L.j)){W=a;G.pop();popr=0}else{g.w=a;W=a;popr=0}}else{if(g.rep)g.L=g.L.map(()=>a);else g.L[g.L.length-1]=a;popr=0}i=L.j;continue}
        if(ctx.mc===2&&W===undefined&&!s&&cal(a)&&!dal&&!G.length&&!T.slice(L.j).some(q=>/^(n|kg|cz)$/.test(q.k))){daj([a]);i=L.j;continue} // „100 brzuszków”
        if(!ctx.sek&&(a>30||!cal(a)||dal&&(W===undefined||a>=W*.5&&a>12)||s&&(W===undefined&&a>15&&n(pomin(L.j))))){ciez(a);i=L.j;continue}
        if(!ctx.sek&&W===undefined&&wz(a)&&!s&&!G.length&&a!==8&&a!==10&&a!==12&&!T.slice(L.j).length){ciez(a);i=L.j;continue}
        daj([a]);i=L.j;continue}
      if(ctx.sek){daj(q);i=L.j;continue}
      const maW=W!==undefined&&!popr;
      const rowne=re.length>1&&re[0]===re[1],A=L.at,ciasno=re.length>1&&T[A[0]].b<T[A[1]].a&&k(A[0]+1)!=='sep'&&k(A[1]+1)==='sep'&&T[A[1]+1].a===T[A[1]].b, // „12 12/12/10”: lista jest sklejona, więc pierwsza liczba to ciężar
        pierw=a>30||!maW&&ciasno||!cal(a)||!maW&&(a>mx*1.5&&a>12||a>=13&&a>mx&&rowne||wz(a)&&a!==re[0]&&(a>12||a<re[0])||wz(a)&&re.length>=2&&Math.abs(a-ctx.w)<.01&&(!ctx.s||re.length<=ctx.s+1)||a*1.4<=Math.min(...re)&&re.length>1&&!(a<=5&&re.length===2&&re[1]>15));
      if(!pierw&&!maW&&q.length===3&&a<=5&&q[2]>=13&&q[2]>q[1]*1.4){s=0;W=q[2];daj(kop(a,q[1]),1);i=L.j;continue} // 3 10 60
      if(!pierw&&q.length===2&&a<=4&&q[1]>a+1&&!s){daj(kop(a,q[1]),1);i=L.j;continue} // 60 3 10
      if(pierw){ciez(a);if(re.length===2&&re[0]<=4&&re[1]>re[0]+1&&!s){daj(kop(re[0],re[1]),1);i=L.j;continue}i=i+1;while(k(i)==='sep')i++;continue}
      // ciężar w środku listy: 80 8 85 6
      const p=q.findIndex((x,z)=>z&&(x>30||!cal(x)||W>12&&x>12&&x>=W*.5&&q[z+1]&&q[z+1]<x/1.4&&q[z-1]<x/1.4));
      if(p>0){daj(q.slice(0,p));i=L.at[p];continue}
      daj(q);i=L.j}
  }
  function lista(i){const L=[],at=[];let j=i;for(;;){if(!n(j)||L.length&&(wzor(j)||!ctx.sek&&v(j)>30&&L.at(-1)<=30&&L.length>(L[0]>30?1:0))||L.length&&k(j+1)==='na'&&n(j+2)&&v(j)>12)break;L.push(v(j));at.push(j);j++;if(k(j)==='pow')j++;let q=j;while(T[q]&&(T[q].k==='sep'||T[q].k==='w'&&/^(i|potem|pozniej|a|nastepnie)$/.test(T[q].r)))q++;if(n(q)&&!(L.length&&wzor(q)))j=q;else break}return{L,j,at}}
  function polacz(i){ // liczby po „80 x” i „80 na”: 8 x 3, 3 x 8, 8, 8, 7
    if(/^(x|razy)$/.test(k(i+1))&&n(i+2)){const a=v(i),b=v(i+2),[r,z]=k(i+1)==='razy'&&a<=6&&b>=a?[b,a]:a<b&&a<=6?[b,a]:[a,b];daj(kop(z,r),1);return i+3}
    if(wzor(i))return 0;const L=lista(i);daj(L.L);return L.j}
  function mnoz(i){const a=v(i);let j=i+2;if(k(j)==='po')j++;const b=T[j];if(!b)return 0;const c=/^(x|razy)$/.test(k(j+1))&&(n(j+2)||kg(j+2))?T[j+2]:null;
    if(b.k==='cz'){daj(kop(a,b.v),1);return j+1}
    if(b.k==='kg'){if(c){W=b.v;daj(kop(a,c.v),1);return j+3}if(a<=6){s=a;ciez(b.v);j++;if(k(j)==='na'||k(j)==='x')j++;return j}ciez(b.v);daj([a],0,b.v);return j+1}
    if(b.k!=='n')return 0;
    if(c){j+=3;let w,z,r;if(c.k==='kg')[z,r,w]=[a,b.v,c.v];else if(cal(a)&&a<=6&&a<=c.v&&!(wz(a)&&!wz(c.v)))[z,r,w]=[a,b.v,c.v];else if(cal(a)&&a<=12&&c.v>30)[w,z,r]=[c.v,Math.min(a,b.v),Math.max(a,b.v)];else[w,r,z]=b.v<c.v&&b.v<=6?[a,c.v,b.v]:[a,b.v,c.v];
      if(popr&&G.length)G.pop();popr=0;W=w;daj(kop(z,r),1);return j}
    j++;if(ctx.mc===2&&W===undefined&&a>b.v&&b.v<=6&&!wz(a)){s=0;daj(kop(b.v,a),1);return j}
    if(k(i+1)==='x'&&(a>30||!cal(a)||!(W!==undefined)&&(a>=13||a>=7&&b.v>=7||a>6&&wz(a)))){ciez(a);return polacz(i+2)||i+2} // 80x8 i 80x8,8,7
    if(b.v>30&&!ctx.sek){daj([a],0,b.v);W=b.v;return j}
    const L=lista(j-1);if(L.L.length===2&&a===2&&!ctx.mc&&!ctx.sek&&W===undefined){if(L.L[1]>=L.L[0]||!cal(L.L[1])){s=0;W=L.L[1];daj(kop(2,b.v),1);return L.j}T[i].dw=1} // „modlitewnik 2x12 20”: dwie serie po 12 na 20 kg, a „2x12 10” trzeba sprawdzić
    if(L.L.length>=3||L.L.length===2&&a===2){if(L.L.length===a||L.L.length>=3){daj(L.L);return L.j}} // 4x12,10,8,6
    if(a>6&&b.v<=6){s=0;daj(kop(b.v,a),1);return j} // 60 kg 10x3
    if(k(j)==='sep'&&T[j].r==='-'&&n(j+1))j+=2;if(k(j)==='pow')j++;s=0;daj(kop(a,b.v),1);return j}
  if(s)G.push({w:W,L:kop(s,null),rep:1});else if(!G.length&&W!==undefined)G.push({w:W,L:[null]});
  if(rampa&&G.length>1&&G[0].L.length===1&&G[1].rep&&G[0].L[0]===G[1].L[0])G.shift(); // „60 na 10 i co serię po 5, razem cztery serie po 10”
  const S=G.flatMap(g=>g.L.map(r=>({w:g.w??null,r})));if(rampa&&S.length>1&&S[0].w!=null&&S.every(x=>x.w===S[0].w||x.w==null))S.forEach((x,q)=>x.w=S[0].w+q*rampa);
  return S}

/* ---------- serie przed nazwą ----------
   „5x8 ława 100 kilo, 4x10 wiosło 80”: ten szyk jest wtedy, gdy przed pierwszą nazwą stoi „5x8” (albo sam ciężar). Serie idą wtedy za nazwę i dalej zdanie czyta się zwyczajnie.
   Granica między ćwiczeniami to ostatni przecinek albo „potem” przed nazwą, a bez nich początek ostatniego „5x8”. */
const RAZ=/^(x|razy|na|po|ser)$/,LAC=/^(i|oraz|a|potem|pozniej|nastepnie|plus|dalej|koniec|koncu|jeszcze)$/;
function przestaw(T,ctx,nie){
  const slo=t=>t.k==='w'&&!SZUM.has(t.r),kon=t=>t.k==='sep'&&!/^[-/]$/.test(t.r)||t.k==='kon'||t.k==='w'&&LAC.test(t.r),
    schemat=i=>{if(!T[i]||T[i].k!=='n')return 0;let j=i+1;if(!T[j]||!RAZ.test(T[j].k))return 0;while(T[j]&&(RAZ.test(T[j].k)||T[j].k==='w'&&SZUM.has(T[j].r)&&!LAC.test(T[j].r)))j++;return T[j]&&/^(n|cz)$/.test(T[j].k)?j+1:0};
  const N=[];for(let i=0;i<T.length;i++)if(slo(T[i])){let j=i;while(T[j+1]&&(slo(T[j+1])||/^(w|na|z)$/.test(T[j+1].k)&&!LAC.test(T[j+1].r)&&T[j+2]&&slo(T[j+2])))j++;if(T[j].r==='face'&&T[j+1]&&T[j+1].r==='pull')j++; // samo „pull” to dzień, więc nie liczy się jako nazwa
    const S=T.slice(i,j+1).filter(slo);if(S.some(t=>!SPRZ.test(t.r))||S.length>1||!T.slice(0,i).some(t=>/^(n|kg|cz)$/.test(t.k)))N.push([i,j+1]);i=j} // nazwy: ciągi słów, w których jest coś więcej niż „hantle po 24"
  if(!N.length)return T;
  const zna=n=>{const L=T.slice(...N[n]);return L.some(t=>GL.test(popraw(t.r)))||!!nazwa(L,ctx,new Set)};
  while(N.length>1&&!zna(0)&&zna(1)&&!T.slice(0,N[0][0]).some(t=>/^(n|kg|cz)$/.test(t.k))){const[a,b]=N[0],q=N[1][0],i=T.slice(b,q).findIndex(t=>/^(n|kg|cz)$/.test(t.k))+b,j=i>=b?schemat(i):0; // „wróciłem z siłowni 4x6 przysiad…”: słowa przed pierwszym „4x6” to jeszcze nie ćwiczenie
    if(!j||T.slice(j,q).some(kon))break;const k=N[2]?N[2][0]:T.length;let wl=0;for(let z=N[1][1];z<k;z++){const y=schemat(z);if(y){wl=!N[2]||T.slice(y,k).some(kon)||y>k?1:wl;z=y-1}}if(wl)break;
    nie.push([T[a].a,T[b-1].b]);T=[...T.slice(0,a),...T.slice(b)];N.shift();N.forEach(x=>{x[0]-=b-a;x[1]-=b-a})}
  const ma=(a,b,f)=>{for(let i=a;i<b;i++)if(f(i))return 1;return 0},lic=i=>/^(n|kg|cz)$/.test(T[i].k);
  const typ=ma(0,N[0][0],schemat)?1:ma(0,N[0][0],lic)&&ma(N[0][1],N[1]?N[1][0]:T.length,schemat)?2:0; // 1: serie przed nazwą, 2: sam ciężar przed nazwą („100 kilo ława 5x8”)
  const SCH=[];for(let i=0;i<T.length;i++){const j=schemat(i);if(j){SCH.push([i,j]);i=j-1}} // „3 serie po 8 na 70” to jeden schemat, a nie dwa
  // ostatnie „4x10” przed nazwą n, tuż przy niej (między nimi najwyżej ciężar i słowa bez znaczenia); -1: nie ma
  const tuz=n=>{const od=n?N[n-1][1]:0,a=N[n][0],q=SCH.filter(([i,j])=>i>=od&&j<=a).at(-1);if(!q||T[q[0]].v>10&&typ!==1||typ!==1&&!zna(n))return-1;
    const m=T.slice(q[1],a);return m.some(t=>/^(cz|ost|nr|nie|kon)$/.test(t.k)||t.k==='sep'||t.k==='w'&&LAC.test(t.r))||m.filter(t=>/^(n|kg)$/.test(t.k)).length>1||m.some((t,z)=>t.k==='n'&&!(z&&RAZ.test(m[z-1].k)))?-1:q[0]};
  const wlasny=n=>{const k=N[n+1]?N[n+1][0]:T.length,t=N[n+1]?tuz(n+1):-1;return SCH.some(([i])=>i>=N[n][1]&&i<k&&i!==t)};
  const P=[];N.forEach(([a],n)=>{const od=n?N[n-1][1]:0;let g=a;while(g>od&&!kon(T[g-1]))g--; // od ostatniego przecinka
    const ob=(()=>{if(typ===2)return ma(g,a,lic)&&!ma(g,a,schemat)&&wlasny(n)?[g,a]:[a,a];
      if(!n)return typ===1?[od,a]:[a,a];
      const s=tuz(n);if(s<0||wlasny(n))return[a,a];
      const pop=P[n-1][1]>P[n-1][0]||SCH.some(([i])=>i>=od&&i<s);if(!pop)return[a,a]; // poprzednie ćwiczenie nie ma jeszcze serii, więc te są jego
      return[g>od&&g<=s?g:s,a]})();P.push(ob)});
  if(P.every(([a,b])=>a===b))return T;
  const O=[];let i=0;N.forEach(([a,b],n)=>{const[p,q]=P[n];O.push(...T.slice(i,p));
    if(q>p){O.push(...T.slice(p,q).filter(t=>t.k==='w'||t.k==='kon'),...T.slice(a,b),...T.slice(p,q).filter(t=>t.k!=='w'&&t.k!=='kon').map((t,z,L)=>t.k==='na'&&L[z-1]&&L[z-1].k==='n'&&L[z-1].v<=10&&L[z+1]&&L[z+1].k==='n'&&L[z+1].v<=30?{...t,k:'x'}:t));if(T[b]&&/^(n|po|na)$/.test(T[b].k))O.push({k:'sep',r:',',o:',',a:T[b].a,b:T[b].a})}else O.push(...T.slice(p,b));i=b});
  O.push(...T.slice(i));return O}

/* ---------- dzień ----------
   „wczoraj”, „przedwczoraj”, „2 dni temu”, „w poniedziałek” (ostatni, który był). Słowa o dniu znikają ze zdania, reszta zostaje na swoich miejscach. */
const DNI=['niedziele','poniedzialek','wtorek','srode','czwartek','piatek','sobote'],ILD={dwa:2,trzy:3,cztery:4,piec:5,szesc:6};
/* „w poniedziałek ławka 3x8 80, we wtorek wiosło 3x10 60” albo tydzień wklejony z Notatek: kawałki po jednym na trening. Każdy musi mieć własny dzień i coś zrobionego (ma), inaczej to jeden trening i null. */
const DZK=/(^|\n|[,;.]\s+|\s(?:(?:a|i|potem) )+)(?=\s*(?:we? (?:(?:ostatni[aą]?|zeszł[yaą]) )?(?:poniedziałek|wtorek|środę|czwartek|piątek|sobotę|niedzielę)|przedwczoraj|wczoraj|dzisiaj|dziś|(?:\d|dwa|trzy|cztery|pięć|sześć) dni temu)(?![a-zà-ỹ])|[^a-zà-ỹ\d\n]*(?:poniedziałek|wtorek|środa|czwartek|piątek|sobota|niedziela)[^a-zà-ỹ\d\n]*(?:\n|[:–-]))/giu;
export function dniTr(tekst,ma){const t=bezSmieci(tekst),dz=s=>kiedy(rowno(s),new Date().getDay()).dzien,M=[...[...t.matchAll(DZK)].map(m=>m.index+m[0].length),...daty(t,{trening:1}).filter(x=>x.dz!==null).map(x=>Math.max(t.lastIndexOf('\n',x.a-1),t.lastIndexOf(',',x.a-1),t.lastIndexOf(';',x.a-1))+1)],O=[];
  for(const[i,a]of[...new Set([0,...M])].sort((a,b)=>a-b).entries()){const k=t.slice(a,[...M,t.length].filter(x=>x>a).sort((a,b)=>a-b)[0]),d=dz(k),p=O[O.length-1],y={t:k,dz:d,dn:i>0||M.includes(0)};if(p&&(!p.ma&&!p.dn||p.dz===d)){p.t+=k;p.dz=d;p.dn=y.dn}else if(p&&!p.ma)O[O.length-1]=y;else O.push(y);const o=O[O.length-1];o.ma=ma(o.t)} // „Wtorek: wolne” nie ma ćwiczeń, więc odpada razem ze swoim dniem
  if(O.length&&!O[O.length-1].ma)O.pop();return O.length>1&&O.every(x=>x.ma)?O.map(x=>x.t.trim().replace(/[\s,;]+(?:(?:a|i|potem)[\s,;]*)*$/iu,'')):null}
function kiedy(src,dow){const da=src.match(ZNAK);if(da)return{...kiedy(src.replace(ZNAK,' '),dow),dzien:dniOd(da[0])}; // data z notatki wygrywa z „w poniedziałek” obok
  const t=nz(src);if(t.length!==src.length)return{dzien:/\bprzedwczoraj/.test(t)?-2:/\bwczoraj/.test(t)?-1:0,tekst:src};
  let dzien=0,tekst=src,m;const pop=t.match(WZ(/\b(?:przed)?wczoraj (?:nie |znaczy |to znaczy |sorry |a nie |a )+(przedwczoraj|wczoraj)\b/));if(pop)return{dzien:pop[1]==='wczoraj'?-1:-2,tekst:src.slice(0,pop.index)+' '.repeat(pop[0].length)+src.slice(pop.index+pop[0].length)};
  const zdejmij=x=>{tekst=tekst.slice(0,x.index)+' '.repeat(x[0].length)+tekst.slice(x.index+x[0].length)};
  if((m=t.match(WZ(/\b(\d{1,2}|dwa|trzy|cztery|piec|szesc) dni temu\b/)))){dzien=-(ILD[m[1]]||+m[1]);zdejmij(m)}
  else if((m=t.match(WZ(/\bwe? (?:(?:ostatni[aą]?|zeszl[yaą]|ubiegl[yaą]) )?(niedziele|poniedzialek|wtorek|srode|czwartek|piatek|sobote)\b/)))){const d=(dow-DNI.indexOf(m[1])+7)%7;dzien=-(d||7);zdejmij(m)}
  else if((m=t.match(/\b(przed)?wczoraj\w*/))&&!/\bdzis(iaj)?\b/.test(t.slice(0,m.index))){dzien=m[1]?-2:-1;zdejmij(m)}
  else if((m=t.match(/(?:^|\n)[^a-z\d\n]*(niedziela|poniedzialek|wtorek|sroda|czwartek|piatek|sobota)(?=[^a-z\d\n]*(?:\n|[:–-]))/)))dzien=-((dow-DNI.findIndex(x=>x.slice(0,4)===m[1].slice(0,4))+7)%7); // „Poniedziałek⏎Przysiad…”: nagłówek w notatce
  return{dzien:dzien||0,tekst}}

/* „Wszystko po 3 serie po 12, wiosło 14 kilo, skos 20”: serie wspólne dla ćwiczeń, przy których stoi sam ciężar. Zdejmuje te słowa ze zdania i zwraca [serie, powtórzenia] */
function wszedzie(T){for(let i=0;i<T.length;i++){if(!/^(wszystk\w*|wszedzie|calosc|kazde)( |$)/.test(T[i].r)||!/^(resz|w)$/.test(T[i].k))continue;let j=i+1;while(T[j]&&(T[j].k==='w'&&(SZUM.has(T[j].r)||/^(cwicz\w*)$/.test(T[j].r))||T[j].k==='po'))j++;
    const L=[];let k=j;while(T[k]&&(/^(n|x|razy|po|ser|pow)$/.test(T[k].k))&&L.length<2){if(T[k].k==='n')L.push(T[k].v);k++}if(L.length===2&&T[k]&&T[k].k==='pow')k++;
    if(L.length===2&&L[0]<=10&&L[1]<=50&&schemat0(T,j)){T.splice(i,k-i,{k:'kon',r:';',o:';',a:T[i].a,b:T[k-1].b});return L}}return null}
const schemat0=(T,i)=>T[i]&&T[i].k==='n'&&T[i+1]&&/^(x|razy|po|ser)$/.test(T[i+1].k);

/* ---------- zapis z kartki ----------
   Tak ludzie zapisują treningi w dziennikach (sprawdzone na 261 zapisach, 23 gru 2026): „3x55 3x65 3x75” to trzy serie po 3 powtórzenia, coraz ciężej, a nie trzy serie po 55; „12x90/10x105”, „10 x 60/70/80 kg”,
   „10x mc” (masa ciała), „3x mc+10”, „8x6kr” (kostki na maszynie), „4//8/8/8/7”, uwagi w nawiasach. Wszystko idzie do postaci „50 kg na 3”. */
const LB='\\d+(?:[.,](?:5|25|75|50|0)(?!\\d|\\s*x))?',PARA=WZ(`(${LB})((?:\\s*x\\s*${LB})+)(\\s*(?:kg|kilo)(?![a-zà-ỹ])|\\s*(?:powt?|p)(?![a-zà-ỹ])\\.?)?`,'giu'),WLISTA=WZ(`(\\d+)\\s*(?:pow[a-zà-ỹ]*\\.?\\s*)?x\\s*(${LB}(?:\\s*/\\s*${LB})+)(\\s*(?:kg|kilo)(?![a-zà-ỹ]))?`,'giu'),lb=x=>+x.replace(',','.');
/* Ciężar przed powtórzeniami. Dwie liczby po kresce to „ciężar/powtórzenia” („3x 55/8”, „30/9, 30/8”, „70/8, /7, /6”), ale bywają też powtórzeniami na strony („10/10, 10/10”) albo „powtórzenia/ciężar” („12/60, 10/70”),
   dlatego czyta się je razem, a nie po jednej. Gdy samo „3x 10/8” znaczy jedno albo drugie, znak ¿ każe liście poprosić o sprawdzenie. „5x8 11kg/12kg/13,5/14kg/16kg x5”: cel, a za nim ciężary kolejnych serii. */
const KGO='(?:\\s*(?:kg|kilo)(?![a-zà-ỹ]))?',PW='(?:\\s*(?:powt?[a-zà-ỹ]*|p)(?![a-zà-ỹ])\\.?)?',LL='\\d+(?:[.,]\\d+)?',KR=`(?:(\\d+)\\s*x\\s*)?(${LL})(${KGO})/(${LL})(${KGO})${PW}(?![\\d/]|\\s*x\\s*\\d)`,ILE=`${LL}${KGO}(?:x\\s*\\d+|\\s+x\\s*\\d+)?`,
  KRESKI=WZ(`${KR}(?:[\\s,;]+(?:${KR.replace(/\((?!\?)/g,'(?:')}|/\\s*\\d+(?![\\d/])))*`,'giu'),PLANX=WZ(`(\\d+)\\s*x\\s*(\\d+)(-\\d+)?${PW}\\s+(${ILE}(?:\\s*/\\s*${ILE})+)(?![\\d/]|\\s*x)`,'giu');
const kgna=(w,r)=>`${w} kg na ${r}`,rosnie=L=>L.every((x,i)=>!i||x>=L[i-1])&&L.at(-1)>L[0];
function kreski(c,...a){const i=a.at(-2),t=a.at(-1);if(/[\d/.,]$/.test(t.slice(0,i)))return c;const P=[];
  for(const m of c.matchAll(WZ(`${KR}|/\\s*(\\d+)`,'giu')))if(m[6]){if(P.length)P.push({...P.at(-1),n:1,r:+m[6]})}else P.push({n:+(m[1]||1),s:!!m[1],w:lb(m[2]),r:lb(m[4]),kw:!!m[3],kr:!!m[5]});
  const W=P.map(p=>p.w),R=P.map(p=>p.r),odw=P.some(p=>p.kr||p.r%1)||W.every(x=>x<=30)&&R.every(x=>x>30)||P.length>2&&W.at(-1)<W[0]&&rosnie(R)&&rosnie([...W].reverse())&&Math.max(...W)<=15;
  if(odw)for(const p of P)[p.w,p.r]=[p.r,p.w];
  if(P.every(p=>p.w===p.r)&&(P.length>1||P[0].s))return P.map(p=>(p.s?p.n+' x ':'')+p.w).join(', ');
  if(P.length===1&&P[0].s&&/^\s*(?:po\s+|na\s+|x\s*|[-,;]\s*)?\d+(?:[.,]\d+)?\s*(?:kg|kilo)/i.test(t.slice(i+c.length)))return c.replace('/','-'); // „3x8/12 60 kg”: zakres powtórzeń
  if(P.some(p=>p.r%1||p.r>30||!p.r||p.n>12)||MC.test(/[^\d]*$/.exec(t.slice(0,i))[0])&&P.every(p=>p.w<=30&&!p.kw&&!p.kr)||!(P.length>1||P[0].s||P[0].kw||P[0].kr||P[0].w%1||P[0].w>30))return c;
  const nw=P.length===1&&!P[0].kw&&!P[0].kr&&P[0].w%1===0&&P[0].w<=15?'¿':'';
  return P.map(p=>Array(p.n).fill(kgna(p.w+nw,p.r)).join(', ')).join(', ')}
function planx(c,n,r,z,L){const I=L.split('/').map(x=>{const[w,p]=x.replace(/kg|kilo/i,'').split('x');return{w:lb(w.trim()),r:p?+p:0}}),wl=I.every(x=>x.r);
  return(wl&&I.length>1||I.length===+n)&&(/kg|kilo/i.test(L)||I.some(x=>x.w%1)||I.every(x=>x.w>30)||wl&&rosnie(I.map(x=>x.w)))?I.map(x=>kgna(x.w,x.r||r)).join(', '):c}
/* „4x6 ---> 70kg x 6,6,5,5”: zostaje to, co zrobione. „14kg x9x9, 10kg x12x12”: powtórzenia kolejnych serii, ale „100kg x5x5” i „60kg x8x3” to powtórzenia i serie. „12/16/20 kg x 6”: coraz cięższe serie po 6. */
const LISTAW=WZ(`(${LL}(?:\\s*/\\s*${LL})+)(\\s*(?:kg|kilo))?\\s*(?:x|po|na)\\s*(\\d+)${PW}(?!\\d|\\s*[x/]\\s*\\d)`,'giu');
const DWIEL=WZ(`(${LL}(?:\\s*(?:kg|kilo))?(?:\\s*/\\s*${LL}(?:\\s*(?:kg|kilo))?)+)\\s*(?:[-,:;/x]|po|na)?\\s*(\\d+(?:\\s*/\\s*\\d+)+)(?![\\d/]|\\s*(?:kg|kilo|x))`,'giu'), // „16kg/26kg/30kg 10/10/8”: ciężary i powtórzenia kolejnych serii w dwóch listach
  ANG=[[WZ(/dumb?bells? bench( press)?/gi),'wyciskanie hantli na ławce'],[/(machine )?chest press/gi,'wyciskanie na maszynie'],[/lat pull ?-?downs?/gi,'ściąganie drążka'],[WZ(/pull ?-?up(?:s|y|ów)?(?![a-zà-ỹ])/giu),'podciąganie'],[WZ(/push ?-?up(?:s|y|ów)?(?![a-zà-ỹ])/giu),'pompki'],[WZ(/(dumb?bells? )?skull ?-?crushers?/gi),'wyciskanie francuskie'],[WZ(/(^|[^a-zà-ỹ])rows?(?![a-zà-ỹ])/giu),'$1wiosłowanie']];
function skroty(t){
  for(const[re,p]of ANG)t=t.replace(re,p);
  t=t.replace(WZ(/(\d\s*)[-,(]+\s*(?=na\s+(?:każd[a-zà-ỹ]+\s+)?(?:nog|stron|r[eę]k)[a-zà-ỹ]*)/giu),'$1')
    .replace(WZ(/(^|[^\d.,x]\s*)2\s*x\s*(\d+(?:[.,]\d+)?\s*(?:kg|kilo))\s*x\s*(?=\d+\s*[,;/]\s*\d)/giu),'$1$2 x ') // „2x5 kg x12,12,12”: dwie hantle po 5, serie są dalej
    .replace(WZ(/((?:^|[^\d])(\d+)\s*x\s*\d+\s*\)?\s*:?\s*)(2\s*x\s*\d+(?:[.,]\d+)?(?:\s*(?:kg|kilo))?(?:\s*\/\s*2\s*x\s*\d+(?:[.,]\d+)?(?:\s*(?:kg|kilo))?)+)(?![\d/x])/giu),(c,p,n,L)=>L.split('/').length===+n?p.replace(/\)?\s*:?\s*$/,'').replace('(','')+' '+L.replace(/2\s*x\s*/gi,'').replace(/\s*(kg|kilo)/gi,'')+' kg':c) // „(4x8): 2x16/2x18/2x18/2x20”
    .replace(WZ(/\(?(\d+)\s*x\s*(\d+(?:\s*\/\s*\d+)+)\s*\)?\s*:?\s+(\d+(?:[.,]\d+)?(?:\s*\/\s*\d+(?:[.,]\d+)?)+)(\s*(?:kg|kilo))?(?![\d/x])/giu),(c,n,B,A)=>{const R=B.split('/').map(Number),W=A.split('/').map(x=>lb(x.trim()));return R.length===+n&&W.length===+n&&R.every(r=>r<=30)?W.map((w,q)=>kgna(w,R[q])).join(', '):c}) // „(3x12/10/8): 23/28/33”
    .replace(WZ(/(^|[^\d.,-])(\d+(?:[.,]\d+)?(?:-\d+(?:[.,]\d+)?){2,})\s*(kg\s*)?x\s*(\d{1,2})(?!\d|[.,]\d|\s*(?:kg|x))/giu),(c,p,A,k,r)=>{const W=A.split('-').map(lb);return W.every((w,q)=>w>15&&(!q||w>W[q-1]))?p+W.map(w=>kgna(w,r)).join(', '):c}) // „65-70-75-80x10”
    .replace(WZ(/(\d+)\s*szt(?:uk[a-zà-ỹ]*)?\.?(?=\s*(?:x|po|na)\s*\d)/giu),'$1 kostki').replace(WZ(/\d+\s*x\s*(?:f|max|maks|amrap)(?![a-zà-ỹ])(?=\s*\d+(?:[.,]\d+)?\s*(?:kg|kilo)\s*[-,:x]?\s*\d+\s*(?:\/|next|,|$))/giu),' ') // „3xF 15 kg - 9/9/10”: serie do upadku, a dalej to, co wyszło
    .replace(WZ(/\d+(?:[.,]\d+)?\s*(?:kg|kilo)?(?:\s*\/\s*\d+(?:[.,]\d+)?\s*(?:kg|kilo)?){3,}/giu),c=>{const L=c.split('/').map(x=>x.trim()),n=L.length/2;return n%1||!L.every((x,i)=>/k/i.test(x)===i<n)||L.slice(n).some(x=>+x>30)?c:L.slice(n).map((r,q)=>kgna(lb(L[q].replace(/\s*(kg|kilo)/i,'')),r)).join(', ')}) // „16kg/26kg/30kg /10/10/8”
    .replace(DWIEL,(c,A,B,i,s)=>{const W=A.split('/'),R=B.split('/').map(Number),j=W.map(x=>/k/i.test(x));return W.length!==R.length||R.some(r=>r>30||!r)||/[\d/x.,]\s*$/i.test(s.slice(0,i))||!(j.every(Boolean)||j.at(-1)&&!j.slice(0,-1).some(Boolean)&&(W.length>2||W.every(w=>parseFloat(w)>30)))?c:W.map((w,q)=>kgna(lb(w.replace(/kg|kilo/i,'').trim()),R[q])).join(', ')});
  return t.replace(/(\d)\s*pow(?![a-zà-ỹ])\.?/giu,'$1 powt').replace(/(\d\s*kg)\.(?=\s*[-,;x\d])/giu,'$1').replace(WZ(/((?:kg|kilo)\s*)x\s*(?=\d{1,2}\s*s\.?\s*(?:x|po)\s*\d+\s*p)/giu),'$1').replace(WZ(/(^|[^\d.,])(\d{1,2})\s*s\.?\s*(?:x|po)\s*(\d+)(\s*p(?:owt[a-zà-ỹ]*)?(?![a-zà-ỹ])\.?)?/giu),(c,z,n,r,p)=>p||+n<=6?`${z}${n} x ${r}`:c)
    .replace(/\d+\s*x\s*\d+(?:\s*-\s*\d+)?\s*(?:[-=]+>|→)/gu,' ').replace(/(\d)\s*(?:[-=]+>|→)\s*(?=\d+(?:[.,]\d+)?\s*(?:[-=]+>|→|x|po|na))/giu,'$1/').replace(/[-=]+>|→/g,' ').replace(/(^|[\s,:;])[a-h]\)\s*(?=x?\s*\d)/g,'$1, ').replace(WZ(/([a-zà-ỹ]\s+(?:mc|cc|bw)|(?:^|[^a-zà-ỹ])(?:cc|bw))\s*x\s*(\d+)/giu),(c,p,r)=>p.slice(0,-2)+r+' powt').replace(WZ(/(?:cc|mc|bw)\s*\+\s*(\d+(?:[.,]\d+)?\s*kg\s*x)/giu),'$1')
    .replace(WZ(/x\s*(\d+)\s*(?:powt[a-zà-ỹ]*|p)\.?\s*x\s*(\d+)\s*(?:seri[a-zà-ỹ]*|s)(?![a-zà-ỹ])\.?/giu),' $2 x $1')
    .replace(LISTAW,(c,L,j,r,...a)=>{const W=L.split('/').map(x=>lb(x.trim()));return/[x/\d]\s*$/.test(a.at(-1).slice(0,a.at(-2)))||+r>30||!j&&!W.every(w=>w>30)?c:W.map(w=>kgna(w,r)).join(', ')})
    .replace(WZ(/(\d+(?:[.,]\d+)?)\s*(?:kg|kilo)\s*x\s*(\d+(?:\s*x\s*\d+)+)(?!\d|[.,]\d|\s*(?:kg|kilo|seri|s\.))/giu),(c,w,L)=>{const R=L.split('x').map(Number);return R.some(x=>x>30)||R.length<3&&(R[1]<7||R[1]>R[0]+3)?c:R.map(x=>kgna(w,x)).join(', ')})
    .replace(WZ(/(^|[^\d\s])(\s*)x\s*(\d+(?:\s*x\s*\d+)+)(?!\d|\s*(?:kg|kilo))/giu),(c,p,q,L,i,t)=>/(kg|kilo|mc|cc|bw)$/i.test(t.slice(0,i+1))?c:p+q+L.split('x').map(x=>x.trim()).join(', ')+' powt')}
function zapis(t,uw){
  t=skroty(t);
  t=t.replace(WZ(/(^|\n)\s*(\d{1,2}\.(?:0[1-9]|1[0-2])(?:\.\d{2,4})?|\d{1,2}\.\d{1,2}\.\d{2,4})(?:\s*r\.?)?\s*[:,-]?\s+(?=[A-Za-zÀ-ÖØ-ỹ]{2})/gu),(c,p,d)=>{uw.push(d);return p}).replace(/(\d\s*(?:kg|kilo))\s*x\s*(?=\d)/giu,'$1 x ').replace(WZ(/(^|[^a-zà-ỹ])(?:przy\s+(?:[a-zà-ỹ]+\s+){0,2}wadze(?:\s+ciała)?|waż[eęy]|t[eę]tno)\s+\d+(?:[.,]\d+)?(?:\s*(?:kg|kilo))?(?![a-zà-ỹ])/giu),'$1').replace(WZ(/(^|\s)(?:sam[ai]?\s+)?bez\s+(?:niczyjej\s+)?pomocy(?![a-zà-ỹ])/giu),'$1').replace(WZ(/\d+\s*x\s*rozgrzewk[a-zà-ỹ]*(?:[^,;\n]*[,;]|\s+\d+(?:[.,]\d+)?\s*(?:kg|kilo)?)\s*(?=\d+\s*x\s*\d|\d[^,;\n]*$)/giu),'')
    .replace(WZ(/(\d+\s*x\s*\d+)\s*(?:cc|mc|bw)(?![a-zà-ỹ])/giu),'$1 bez ciężaru').replace(WZ(/(\d+\s*x\s*\d+)\s+\/\s*(\d+(?:[.,]\d+)?\s*(?:kg|kilo))(?![a-zà-ỹ])/giu),'$1 $2').replace(PLANX,planx).replace(KRESKI,kreski)
    .replace(/\(([^()]*)\)/g,(c,s,i)=>{if(/\d\s*(kg|kilo|x\s*\d|seri|powt)/i.test(s)||!/[A-Za-zÀ-ÖØ-ỹ]{2}/u.test(s))return c;const naz=nz(s).trim().split(/\s+/).every(w=>GL.test(w));if(naz&&!/[A-Za-zÀ-ÖØ-ỹ]{3}[^\d]*$/u.test(t.slice(0,i)))return s;if(!naz)uw.push(s.trim());return' '})
    .replace(WZ(/(\d)\s*(kr|kres(?:ek|ki)|kost(?:ek|ki|ce|kach)|sztab(?:ek|ki|kach))(?![a-zà-ỹ])/giu),(c,n,k)=>{if(!uw.includes(k))uw.push(k);return n+' kg'}).replace(WZ(/(^|\s)(?:ok\.?\s*|około\s*)?\d+\s*cm(?![a-zà-ỹ])/giu),'$1')
    .replace(WZ(/(\d+)\s*x\s*(?:mc|bw|cc)\s*\+\s*(\d+(?:[.,]\d+)?)(?:\s*kg)?/giu),', $2 kg na $1').replace(WZ(/(\d+)\s*x\s*(?:mc|bw|cc)(?![a-zà-ỹ])/giu),', $1 powt').replace(/\d+\s*\/\/\s*(?=\d+(?:\s*\/\s*\d+)+)/g,'')
    .replace(WZ(/((?:wycisk|prostow|ugin|wspi[eę]|wiosł|wiosl|ściąg|sciag|wznos|unosz|rozpi[eę]t)[a-zà-ỹ]*(?:\s+[a-zà-ỹ]+){0,3})\s+w\s+siadzie(?![a-zà-ỹ])/giu),'$1 siedząc')
    .replace(WLISTA,(c,r,L,j)=>{const W=L.split('/').map(lb);return+r<=30&&(j||W.every(w=>w>30))?W.map(w=>w+(+r===W.length?'¿':'')+' kg na '+r).join(', '):c});
  const C=[...t.matchAll(PARA)].map(m=>({a:m.index,b:m.index+m[0].length,L:[m[1],...m[2].split(/x/i).slice(1)].map(x=>lb(x.trim())),kg:/k/i.test(m[3]||''),pw:/p/i.test(m[3]||'')})),O=[];
  C.forEach((x,i)=>{const m=/(\d+)[.,]$/.exec(t.slice(i?C[i-1].b:0,x.a));if(m&&/^(5|25|75|50)$/.test(x.L[0])&&/(^|[^\d.,])$/.test(t.slice(i?C[i-1].b:0,x.a-m[0].length))){x.L[0]=+(m[1]+'.'+x.L[0]);x.a-=m[0].length}});
  for(let i=0;i<C.length;){let j=i+1;while(C[i].L.length<4&&C[j]&&C[j].L.length<4&&/^[\s,;/|]*$/.test(t.slice(C[j-1].b,C[j].a)))j++;const G=C.slice(i,j),B=G.map(x=>x.L[1]),wsz=G.every(x=>x.kg),A=G.map(x=>x.L[0]);
    // „20x12p 30x12p 40x12p”, „7,5x12 10x10”, „24x9x2 28x7”: ciężar, powtórzenia i ile takich serii
    if(G.length>1&&!G.some(x=>x.kg||x.L[1]>30||x.L[1]%1||x.L[2]>6||x.L[2]>=x.L[0])&&(A.some(x=>x%1)||A.every(x=>x>30)&&G.some(x=>x.L[2]||t.slice(x.b).startsWith('/'))||rosnie(A)&&(A.at(-1)>=20||A.at(-1)>=12&&G.some(x=>x.pw))||A.every(x=>x>=12)&&G.some(x=>x.L[2])))O.push([G[0].a,G.at(-1).b,G.map(x=>Array(x.L[2]||1).fill(kgna(x.L[0],x.L[1])).join(', ')).join(', ')]);
    else if(G.every(x=>x.L.length===2)&&G.every(x=>x.L[0]<=30&&x.L[0]%1===0)&&(G.length>1?B.some((x,q)=>G[q].kg||x%1||x>30)&&new Set(G.map(x=>x.L.join())).size>1&&(wsz||Math.max(...B)<=6*Math.min(...B)):G[0].L[0]===1&&(G[0].kg||B[0]>30)))O.push([G[0].a,G.at(-1).b,G.map(x=>`${x.L[1]} kg na ${x.L[0]}`).join(', ')]);
    i=j}
  for(const[a,b,x]of O.reverse())t=t.slice(0,a)+x+t.slice(b);return t}

/* ---------- całe zdanie ---------- */
const MC=/podci[aą]g|por[eę]cz|pompk|pompek|plank|desk|unoszenie (n[oó]g|kolan)|brzusz/i; // ćwiczenia zwykle bez ciężaru: „podciąganie 3x8, 6” to cztery serie
const BEZKG=WZ(/pompki(?! na por)|pompek|brzusz|spi[eę]cia brzucha|skr[eę]ty|unoszenie (n[oó]g|kolan)/i); // „pompki 20x3” to trzy serie po 20, a nie 20 kg
const GAD=/^(czekal[ae]m|czekania|kolejk\w*|gosc|gosciu|gapil\w*|ludzi|czuj[ea]|bol[ai]|boli|bolaly|zmecz\w*|padam|padlem|padlam|ciagnal\w*|masakra|dramat|zmeczon\w*|zakwas\w*|kolano|lokiec|kontuzj\w*)$/;
const GRUPA=/^(nog[iae]?|bic\w*|tric\w*|plec\w*|grzbiet\w*|klat\w*|bark\w*|biceps\w*|triceps\w*|brzuch\w*|ramion\w*|rece|posladk\w*|dup\w*|lap[aey]|gora|gore|dol)$/;
const CARD=WZ(/^(rower\w*|biezni\w*|bieg\w*|orbitrek\w*|eliptyk\w*|wioslarz\w*|ergometr\w*|stepper\w*|steper\w*|schod\w*|spacer\w*|basen\w*|plywan\w*|cardio|kardio|rozciag\w*|mobil\w*|sauna|skakank\w*)/); // minuty bez serii: to nie jest ćwiczenie z powtórzeniami
const LICZB=/^(n|kg|cz|x|razy|po|na|ser|pow|ost|nr|nie|z|bezw|cisza)$/,ROZN=/^(min|ile|plus)$/,ZROB=/^(zrobi(on|l)|robil|weszl|poszl|wyszl|zalicz|siadl|wpadl|odhacz|ogarni|skoncz)/;
/* „Jak w planie, bez martwego ciągu”, a w planie jest rumuński: gdy powiedziane słowa pasują do dokładnie jednego ćwiczenia z planu, chodzi o nie. */
const zTego=(q,c,plan)=>{if(!q||!q.name||plan.some(p=>p.name===q.name))return q;const W=nz(q.name).split(/[^a-z]+/).filter(v=>v.length>3&&c.some(x=>rdz(x.r).length>2&&v.startsWith(rdz(x.r).slice(0,5)))),K=W.length?plan.filter(p=>W.every(v=>nz(p.name).includes(v.slice(0,5)))):[];return K.length===1?{...q,name:K[0].name,sure:true,alt:[q.name]}:q};
const zrodlo=(t,pom)=>zapis(uslysz(razem(rowno(t))).replace(JEDNA,' '),pom);
export function trZ(tekst,o={}){
  const ctx={plan:(o.plan||[]).map(p=>typeof p==='string'?{name:p}:p),znane:o.znane||[]},sek=o.sek||(n=>/^plank/i.test(n)),pom=[],zaj=new Set,src=zrodlo(tekst,pom);
  const nie=[],{dzien,tekst:czyste}=kiedy(src,o.dow??new Date().getDay());
  const cw=w=>GL.test(popraw(w))||GRUPA.test(w),TK=zwroty(tokeny(czyste,o.cal));if(TK[2]&&TK[0].r==='dzien'&&TK[1].r==='dobry'&&!ctx.plan.some(p=>/^dzień dobry/i.test(p.name))){const x=TK[2].k==='sep'||TK[2].k==='kon'?TK[3]:TK[2];if(x&&(x.k==='w'?!/^(ze?|sztang\w*|zrobil\w*)$/.test(x.r):!LICZB.test(x.k)))TK.splice(0,2)} // „Dzień dobry, wszystko jak w planie” to powitanie, nie ćwiczenie
  const{T:T00,M:SSM}=znaki(TK,cw),T0=o.rp?roznice(T00,w=>cw(w)||/^(lawie|lawce|lydce|drazk\w*)$/.test(w)):T00,wsz=wszedzie(T0),T=przestaw(T0,ctx,nie),E=[];let e=null,reszta=0,resz=0,brak=0,roz=0,i=0,pre=[];
  const nowe=(q,L)=>{const z=q.name&&E.find(x=>x.name===q.name&&!x.brak);if(z&&(z.sure||!q.sure)){if(z.T.some(y=>/^(n|kg)$/.test(y.k)))z.T.push({k:'bezw'});return z}
    if(z){const h=z.alt.find(n=>n!==q.name&&!zaj.has(nz(n)));if(!h)return z;z.alt=z.alt.filter(n=>n!==h);z.name=h;zaj.add(nz(h))} // „barki…, wznosy bokiem…”: barki to jednak nie wznosy
    const x={...q,raw:L.map(y=>y.o).join(' '),T:[],a0:L[0].a};if(q.name)zaj.add(nz(q.name));E.push(x);return x};
  // „3x8x80 ławka, 4x10x60 wiosło”: liczby stoją przed nazwami
  const pn=T.findIndex(x=>/^(n|kg)$/.test(x.k)),pw=T.findIndex(x=>x.k==='w'&&!SZUM.has(x.r)),kw=T.filter(x=>!/^(sep|kon)$/.test(x.k)).at(-1),przod=pn>=0&&pn<pw&&kw&&kw.k==='w'&&!SZUM.has(kw.r)&&T.slice(pn,pw).filter(x=>/^(n|kg)$/.test(x.k)).length>1;
  while(i<T.length){const t=T[i];
    if(t.k==='resz'){let j=i+1;while(T[j]&&(T[j].k==='sep'||T[j].k==='w'&&SZUM.has(T[j].r)))j++;if(T[j]&&T[j].k==='plan'){reszta=1;e=null;i=j+1;resz=1;continue}if(T[j]&&T[j].k==='jakost'){reszta=2;e=null;i=j+1;continue}if(T[j]&&T[j].k==='brakp'){i=j+1;e=null;continue}
      if(!E.length&&(T.slice(Math.max(0,i-2),j).some(x=>x.k==='w'&&ZROB.test(x.r)))&&(!T[j]||T[j].k==='brak'||T.slice(i+1,j).some(x=>/^(tylko|ale|zamiast)$/.test(x.r)))){reszta=1;resz=1;i=j;continue} // „wszystko zrobione, tylko ława ostatnia 7”
      i++;continue}
    if(t.k==='plan'||t.k==='jakost'){const p=t.k==='plan'?'plan':'ost';let q=E.length,b=0;while(q&&!E[q-1].T.some(x=>/^(n|kg|cz)$/.test(x.k)||o.rp&&ROZN.test(x.k))&&!E[q-1].plan&&!E[q-1].ost&&!E[q-1].brak){E[--q][p]=1;b=1}
      if(!b&&!E.length){let j=i+1;while(T[j]&&/^(sep|kon)$/.test(T[j].k)||T[j]&&T[j].k==='w'&&SZUM.has(T[j].r))j++;if(!T[j]||T[j].k!=='w'||1)reszta=reszta||(p==='plan'?1:2)}
      else if(!b&&E.length&&resz===0&&i>0)reszta=reszta||(p==='plan'?1:2);
      i++;continue}
    if(t.k==='roz'){roz=1;i++;continue}if(t.k==='robo'){roz=0;i++;continue}
    if(t.k==='brak'){brak=t.zam?3:o.rp&&!/^bez/.test(t.r)?2:1;i++;continue} // 2: „oprócz ławy”, dalej mogą iść jej serie, 3: „zamiast wiosła ściąganie”
    if(t.k==='brakp'){if(e&&!e.T.some(x=>/^(n|kg|cz)$/.test(x.k))){e.brak=1;const g=E.indexOf(e);for(let q=g-1;q>=0&&E[q].grp===e.grp&&e.grp;q--)E[q].brak=1;e=null}else brak=1;i++;continue}
    if(t.k==='w'||t.k==='sep'&&!(e&&T[i+1]&&LICZB.test(T[i+1].k))||t.k==='kon'||t.k==='na'&&T[i+1]&&T[i+1].k==='w'){
      const L=[];let j=i;while(T[j]&&(/^(w|sep|kon)$/.test(T[j].k)||T[j].k==='na'&&T[j+1]&&T[j+1].k==='w'||T[j].k==='z'&&0)&&!(T[j].k==='w'&&/^tylko$/.test(T[j].r)&&T[j+1]&&T[j+1].k!=='w'&&e)){L.push(T[j]);j++}
      if(j===i){e&&e.T.push(t);i++;continue}
      const C=podziel(L,ctx,zaj,brak);let byl=0;const lb=T[j]&&LICZB.test(T[j].k)&&T[j].k!=='nie'&&T.slice(j,j+3).some(x=>/^(n|kg|cz)$/.test(x.k))||!!o.rp&&!!T[j]&&ROZN.test(T[j].k),gr=i+1;
      // „4 serie wiosła po 10”: liczba serii stoi przed nazwą
      C.forEach((c,ci)=>{const sp=c.filter(x=>!SZUM.has(x.r)&&!PRZY.test(x.r));
        if(e&&sp.length&&sp.every(x=>SPRZ.test(x.r))&&!brak&&!(T[j]&&T[j].k==='brakp')&&(!(lb&&serie(e.T,{}).some(x=>x.w!=null))||sp[0]===L[0]&&/^(hantl|hantelk|kettl|sztang)\w*(ami|em)$/.test(sp[0].r)&&/^(n|kg)$/.test(T[i-1].k))){ // „z 20 kg hantlami 3x8”: to dalej to samo ćwiczenie
          const q=nazwa([...e.L,...c],ctx,new Set([...zaj].filter(x=>x!==nz(e.name||''))));if(q&&q.name&&(!e.name||q.name!==e.name)&&(!e.sure||e.L.length<3)){zaj.delete(nz(e.name||''));Object.assign(e,q);zaj.add(nz(q.name))}if(e.T.length)e.T.push({k:'w',r:'sprzet'});byl=1;return}
        if(L.some(x=>GAD.test(x.r))&&!c.some(x=>GL.test(x.r))&&!(ci===C.length-1&&lb)){pom.push(src.slice(c[0].a,c.at(-1).b));return} // „już nóg nie czuję”
        const ost=ci===C.length-1,tak=!ci&&e&&e.name&&!brak&&(T[i-1].k==='nie'||T[j]&&T[j].k==='nie')&&sp.length&&T.slice(j,j+4).filter(x=>/^(n|kg)$/.test(x.k)).length===1&&sp.every(x=>e.L.some(y=>y.r.startsWith(rdz(x.r)))), // „triceps 25 3x12, znaczy triceps 27,5”: to samo ćwiczenie, a nie drugie na triceps
          q=tak?{name:e.name,sure:e.sure,alt:e.alt}:o.rp?zTego(nazwa(c,ctx,zaj),c,ctx.plan):nazwa(c,ctx,zaj);if(q&&q.name&&q.sure&&innyRuch(c,q.name))q.sure=false; // „rozpiętki na wyciągu górnym” to nie ściąganie drążka, więc lista pyta
        if(brak&&ost&&lb&&(C.length>1||brak===2)||brak===3&&ci)brak=0; // „bez skosu, boki 10 3x12”: boki mają już swoje liczby
        if(brak){if(q&&q.name){if(!E.some(x=>x.name===q.name))E.push({...q,raw:c.map(x=>x.o).join(' '),brak:1,T:[]});e=null;byl=1}else pom.push(src.slice(c[0].a,c.at(-1).b));return}
        if(!q&&!(ost&&lb)){pom.push(src.slice(c[0].a,c.at(-1).b));return}
        // liczba serii przed nazwą: zabrać ją poprzedniemu ćwiczeniu, gdy samo ma już komplet
        let z=[];const P=e&&!przod?e.T:pre;if(przod&&ci===0)z=P.splice(0);else if(P.length&&ci===0){let g=P.length,nm=T.findIndex((x,z)=>z>j&&(x.k==='w'&&!SZUM.has(x.r)||x.k==='kon')),wl=T.slice(j,nm<0?undefined:nm).some(x=>x.k==='ser'||x.k==='x'||x.k==='razy');if(P[g-1].k!=='sep'&&P[g-1].k==='ser'&&P[g-2]&&P[g-2].k==='n'&&!(e&&(wl||c[0]&&L[0].k==='sep'||P.slice(0,g-2).every(x=>x.k!=='n')))){const po=T[j]&&(T[j].k==='po'||T[j].k==='kg'||T[j].k==='n'&&T[j+1]&&/^(na|x)$/.test(T[j+1].k)||T[j].k==='na');if(!e||po&&P.slice(0,g-2).some(x=>/^(n|kg|cz)$/.test(x.k)))z=P.splice(g-2)}else if(!e)z=P.splice(0)}
        e=nowe(q||{name:null,sure:false,alt:[],own:1},c);e.L=c;e.grp=C.length>1?gr:0;if(roz){e.roz=1;roz=0}e.T.push(...z);byl=1});
      if(brak){const dalej=T[j]&&T[j].k==='sep';if(!dalej)brak=0}
      if(!byl&&e&&C.length===0)e.T.push({k:'w',r:(L.find(x=>x.k==='w')||{r:'i'}).r});
      i=j;continue}
    if(e&&!przod)e.T.push(t);else if(/^(n|kg|cz|ser|po|x|razy|na|pow|sep)$/.test(t.k)||o.rp&&/^(ost|nr|min|ile|plus)$/.test(t.k))pre.push(t);
    i++}
  if(reszta&&!o.rp)return trZ(tekst,{...o,rp:reszta}); // „jak w planie” dla całego treningu: drugi raz, już z różnicami (core/inaczej.js)
  if(o.rp){reszta=reszta||o.rp;for(let j=E.length;j--;)if(E[j].brak&&E.some(x=>x!==E[j]&&x.name===E[j].name))E.splice(j,1)} // „oprócz ławy, ława 3x6 85”
  if(pre.some(x=>/^(n|kg|cz|min|ile|plus)$/.test(x.k)))pom.push(src.slice(pre[0].a,pre.at(-1).b));
  const ex0=E.map(x=>{const{T:q,L,grp,roz:rg,a0,...z}=x,p=ctx.plan.find(y=>y.name===x.name)||{},zm=[];
    if(x.brak)return z;if((x.name?!sek(x.name):CARD.test(nz(x.raw)))&&q.some(y=>y.k==='cz')&&!q.some(y=>/^(n|kg)$/.test(y.k))){const c=q.find(y=>y.k==='cz');pom.push(z.raw+(x.name?'':' '+(c.v%60?c.v+' s':c.v/60+' min')));return{...z,brak:2}} // „czekałam na ławkę 15 minut”
    if(!sek(x.name||x.raw)&&q.some(y=>y.k==='n'))for(let j=q.length;j--;)if(q[j].k==='cz'&&q[j].v>=180)q.splice(j,1); // „100 brzuszków, 7 min”
    const lz=q.map(y=>({...y})),S=q.some(y=>/^(n|kg|cz)$/.test(y.k)||o.rp&&ROZN.test(y.k))?serie(q,{w:p.w,s:p.s,nie,mc:BEZKG.test(x.name||x.raw||'')?2:MC.test(x.name||x.raw||''),sek:x.name?sek(x.name):q.some(y=>y.k==='cz'),rp:o.rp,zm:x.plan||x.ost||o.rp&&x.name?zm:null}):[];
    if(x.plan||x.ost)return S.length&&!zm.length?{...z,plan:undefined,ost:undefined,sets:S}:{...z,...(zm.length?{zm}:{})};
    if(o.rp&&!x.name&&!S.length)pom.push(z.raw); // różnica przy nazwie, której nie znam: niech będzie widać
    if(o.rp&&x.name){z.rp=o.rp;if(zm.length)z.zm=zm;const N=lz.filter(y=>/^(n|kg)$/.test(y.k));if(lz.some((y,j)=>y.k==='n'&&y.v===1&&lz[j+1]&&/^(ser|x|razy)$/.test(lz[j+1].k)))z.jedna=1;if(N.length===1&&N[0].k==='n'&&!lz.some(y=>/^(po|pow|ser|x|razy)$/.test(y.k)))z.gola=1;if(N.length>1&&N.every(y=>y.k==='n')&&lz.every(y=>/^(n|sep|w)$/.test(y.k))&&new Set(N.slice(1).map(y=>lz[lz.indexOf(y)-1].k)).size===1)z.gole=N.map(y=>y.v)} // goły, równy szereg; „8 15,15,12” to 8 kg i trzy serie
    const lic=q.filter(y=>/^(n|kg)$/.test(y.k));if(wsz&&lic.length<2&&!q.some(y=>y.k==='cz'))return{...z,sets:kop(wsz[0],0).map(()=>({w:lic.length?lic[0].v:null,r:wsz[1]}))};
    if(z.name==='Podciąganie na drążku'&&!/podci/i.test(nz(z.raw))&&S.some(y=>y.w>30)&&!(p.w>30)){const h=/wask/.test(nz(z.raw))?'Ściąganie drążka wąsko':'Ściąganie drążka wyciągu',m=[h,'Ściąganie drążka wyciągu','Ściąganie drążka wąsko','Ściąganie drążka podchwytem'].find(n=>ctx.plan.some(y=>y.name===n))||h;z.alt=[z.name];z.name=m;z.sure=false} // „drążek wąsko 60 kg”: tyle nikt sobie nie dowiesza, to wyciąg
    if(!z.sure&&z.name&&S.length&&S[0].w>0){const wg=n=>(ctx.plan.find(y=>y.name===n)||{}).w,bl=n=>Math.abs(Math.log(S[0].w/wg(n))),K=[z.name,...z.alt].filter(n=>wg(n)>0&&(n===z.name||!E.some(y=>y.name===n))); // ciężar podpowiada, o które ćwiczenie z planu chodzi
      if(K.length>1){const h=K.reduce((a,b)=>bl(b)<bl(a)-.01?b:a);if(h!==z.name){z.alt=[z.name,...z.alt.filter(n=>n!==h)].slice(0,3);z.name=h}}}
    if(!z.sure&&z.name&&!/hantl/.test(z.name)&&S.length&&q.some((y,j)=>y.k==='po'&&q[j+1]&&q[j+1].v===S[0].w)&&S.every(y=>y.w<=45)){const h=(z.alt||[]).find(n=>/hantl/.test(n));if(h){z.alt=[z.name,...z.alt.filter(n=>n!==h)].slice(0,3);z.name=h}} // „barki po 16”: tak się mówi o hantlach
    return{...z,sets:S,...(q.some(y=>y.dw)?{dw:1}:!q.some(y=>y.k==='kg')&&dziwny(S)?{dw:2}:{}),...(zgubione(lz,S)?{zg:1}:{}),...(o.lic?{lt:lz}:{})}}); // lt: same liczby ćwiczenia, dla core/poprawka-trening.js
  if(SSM.length)pary(SSM,ex0.map((x,j)=>({x,T:E[j].T,a:E[j].a0??-1})));
  const ex=ex0.filter(x=>x.brak!==2);for(const[a,b]of nie)pom.push(src.slice(a,b));for(let j=pom.length-1;j>=0;j--){pom[j]=pom[j].replace(/¿/g,'').replace(/^[^A-Za-zÀ-ÖØ-ỹ\d]+|[^A-Za-zÀ-ÖØ-ỹ\d]+$/gu,'');if(!/[A-Za-zÀ-ÖØ-ỹ]{3}|\d/u.test(pom[j]))pom.splice(j,1)}
  const sa=ex.some(x=>x.sets&&x.sets.length||x.plan||x.ost);
  return{ex:ex.filter(x=>x.brak||x.plan||x.ost||x.sets.length||x.zm||!sa||!x.raw.split(' ').every(w=>GRUPA.test(nz(w)))||x===ex.at(-1)&&nz(src).replace(/[^A-Za-zÀ-ÖØ-ỹ\d]+$/u,'').endsWith(nz(x.raw))).filter(x=>x.brak||x.plan||x.ost||x.sets.length||x.name),reszta,dzien,pom}}

/* Czy jakaś liczba ze zdania nigdzie nie trafiła: ani jako ciężar, ani powtórzenia, ani liczba serii. Wtedy lista prosi o sprawdzenie, zamiast po cichu ją zgubić.
   Przy poprawkach („nie 80, tylko 85”), „co serię po 5” i „dorzuciłem piątkę” liczby gubią się słusznie. */
function zgubione(T,S){if(!S.length||T.some(y=>/^(nie|rampa|plus|min|ost|nr)$/.test(y.k)))return 0;const B=new Set([1,S.length]);S.forEach(s=>{if(s.w!=null)B.add(s.w);if(s.r!=null)B.add(s.r)});
  for(const f of[s=>s.w+'x'+s.r,s=>s.w])for(let i=0,j;i<S.length;i=j){for(j=i+1;j<S.length&&f(S[j])===f(S[i]);)j++;B.add(j-i)}
  return T.some(y=>/^(n|kg)$/.test(y.k)&&!B.has(y.v)&&!B.has(Math.floor(y.v)))}

/* Czy odczytane serie wyglądają na pomyłkę. h: serie z poprzedniego treningu tego ćwiczenia (albo nic). Zwraca 'h', gdy nie zgadza się z poprzednim razem, 's', gdy dziwne są same liczby, albo ''.
   Sprawdzone na zapisach z dzienników: większość pomyłek czytnika to skok powtórzeń przy tym samym ciężarze („37,5 × 3, 7” z „3x 37,5/7”), cel wzięty razem z wykonaniem albo zamieniony ciężar z powtórzeniami. */
const e1w=L=>Math.max(0,...L.map(s=>(s.w||0)*(1+(s.r||0)/30))),naj=(L,k)=>Math.max(0,...L.map(s=>s[k]||0));
export function watpie(name,S,h,ile){const L=(S||[]).filter(s=>s.r>0),W=L.filter(s=>s.w>0),n=name||'';if(!L.length)return'';
  if(h&&h.length&&naj(h,'r')){const a=naj(L,'w'),b=naj(h,'w'),r=naj(L,'r')/naj(h,'r'),q=e1w(L)/(e1w(h)||1);if(a&&b&&(a>b*1.5||a<b*.65)&&(q>1.2||q<.8)||a&&!b&&a<=12&&a%1===0||r>1.8&&a>=b*.9&&naj(L,'r')>5||r<.5&&a<=b*1.1||L.length>5&&L.length>h.length*1.7&&!ile)return'h'}
  for(let i=1;i<L.length;i++)if(L[i].w>0&&L[i].w===L[i-1].w&&(L[i].r>=L[i-1].r*1.5&&L[i].r>L[i-1].r+1||L[i].r<=L[i-1].r*.4))return's';
  if(L.length>8&&!ile||L.length>4&&inne(L).some(o=>o.length<L.length&&o.every(s=>s.w===L[0].w&&s.r===o[0].r&&s.r>L[0].r)))return's'; // „3x6-8” i „8,8,8” to cel i wykonanie, a nie sześć serii
  return W.some(s=>s.r>30||s.r>s.w&&s.r>=16&&s.w<=25&&/wyciskanie sztangi|martwy|przysiad ze|hantli (na|siedz)|OHP|wiosłowanie sztang/i.test(n))?'s':''}
/* Inne odczytania tych samych liczb, do wyboru jednym stuknięciem: „3x 37,5/7” to trzy serie po 7, samo wykonanie bez celu, powtórzenia zamienione z ciężarem */
export function inne(L){const O=[],k=L=>L.map(s=>(s.w??'-')+'x'+s.r).join(' ');if(!L.length||L.some(s=>!(s.r>0)))return O;
  {const w=L[0].w,u=w%10,pol=w%2.5&&w%1===.5,n=pol?5:u;if(w>20&&L.every(s=>s.w===w&&s.r===L[0].r)&&(pol||L.length===1&&u>(w>50?1:2)&&u<7&&u%1===0))O.push(Array.from({length:L.length>1?L.length:n},()=>({w:w-(pol?.5:u),r:L[0].r})))} // „sto trzy razy osiem” zapisane jako „103 x 8”
  if(L.length===2&&L[0].w===L[1].w){const[a,b]=[L[0].r,L[1].r];if(a<=6&&b>a)O.push(Array.from({length:a},()=>({w:L[0].w,r:b})));if(b<=6&&a>b)O.push(Array.from({length:b},()=>({w:L[0].w,r:a})))}
  for(let i=1;i<L.length-1;i++){const A=L.slice(0,i),B=L.slice(i);if(A.every(s=>s.w===A[0].w&&s.r===A[0].r)&&(i>1&&Math.abs(B.length-i)<=1&&(B[0].r>A[0].r||B[0].r===A[0].r&&L.length>6&&B.length<=i)||i===1&&A[0].r===B.length&&B.every(s=>s.r>A[0].r)))O.push(B)}
  if(L.every(s=>s.w>0&&s.w<=30&&s.w%1===0&&s.w!==s.r))O.push(L.map(s=>({w:s.r,r:s.w})));
  const V=new Set([k(L)]);return O.filter(o=>!V.has(k(o))&&V.add(k(o))).map(o=>o.map(s=>({...s})))}

/* „103 x 8” i „100,5 x 8”: tyle nie da się założyć na sztangę, a dyktowanie skleja tak „sto, trzy razy osiem”. Lista pyta, chyba że tyle było ostatnio (maszyny miewają takie liczby). */
const dziwny=S=>S.length>0&&S.every(s=>s.w===S[0].w&&s.r>0&&s.r<=30)&&(S[0].w>20&&S[0].w%1===.5&&S[0].w%2.5!==0||S.length===1&&S[0].w>50&&S[0].w%10>1&&S[0].w%10<7&&S[0].w%5!==0&&S[0].w%1===0);
/* Czy to notatka o treningu, a nie o jedzeniu: „ława 5x8 100”. Pewne ćwiczenie nazwane słowem z siłowni i serie z powtórzeniami; „łydka z indyka 200 g” ani „boczek, 3 plastry” tego nie mają. */
const SALOWE='wl|lawce|lawie|arnold\\w*|lydki|barki|boki|klat[aey]|klatke|bica|trica|biceps\\w*|triceps\\w*|ohape|ohap|rumunski\\w*|sumo|kolana?|hantl\\w*|sztang\\w*|suwnic\\w*',SALOWY=new RegExp('^('+SALOWE+')$'),MOZE=new RegExp(`(^|[^a-z])(?:${AKCJA}|(?:${SALOWE}|${SKLEJKI})(?![a-z]))`); // bez żadnego z tych słów to na pewno nie trening i zdania o jedzeniu nie trzeba czytać drugi raz
export const czyTrening=(t,o)=>(maSS(t)||MOZE.test(nz(zrodlo(t,[]))))&&trZ(t,o).ex.some(x=>!x.own&&(x.sure||x.alt&&x.alt.length)&&(x.sets||[]).some(s=>s.r>0)&&(x.sets.length>1||x.sets.some(s=>s.w>0))&&(maSS(t)||nz(x.raw).split(' ').some(w=>AKC.test(w)||SALOWY.test(w))));

/* O czym jest krótka notatka ze skrótu: 'T' trening, 'J' jedzenie, '' nie wiadomo, wtedy decydują notatki obok. jedz(t): 2 pewny produkt, 1 coś z jedzenia, 0 nic.
   „Jeszcze jedna seria 6” to nie ser, a „trening nóg” to nie udko. „Kurczak 200, ryż 100” po siłowni to obiad, chociaż nie wiadomo, czy ważony po ugotowaniu. */
const SERIA=/(^|[^a-z])(seri(a|e|i|om|ach|ami)|powtorze\w*|powt)(?![a-z])/,SCHEMAT=/\d ?(kg ?|kilo )?(x|razy) ?\d+(?!\d|[.,]\d| ?(g(?![a-z])|gr|ml|dag|deko|szt|plast|kromk|lyz))/,
  SALA=/(^|[^a-z])(trening\w*|silowni\w*|silk[aie]|cwicz\w*|rozgrzewk\w*|rozgrzewkow\w*|sztang\w*|hantl\w*|kettl\w*|maszyn\w*|desk[aie]|deske|plank\w*)(?![a-z])/,KIEDY=/(^|[^a-z])(po|przed) (trening\w*|silowni\w*|silk\w*|cwicz\w*)/g,PLAN=/(^|[^a-zà-ỹ])(według planu|zgodnie z planem|(jak )?w planie|jak zawsze|jak zwykle)(?![a-zà-ỹ])/giu,
  PARTIA=/^(nog|nog[iae]|klat\w*|plec\w*|grzbiet\w*|bark\w*|bic\w*|tric\w*|brzuch\w*|lydk\w*|lydek|ud[ao]|posladk\w*|ramion\w*|rec[ey]|rak|gora|gore|dol|push|pull|legs)$/;
const CWICZ=/(^|[^a-z])(wyciskani|lawk|lawce|lawie|lawa(?![a-z])|lawe(?![a-z])|bench|przysiad|martw|wiosl|podciag|drazk|drazek|pompk|pompek|rozpiet|wznos|unosz|suwnic|wykrok|kickback|hip thrust|hack(?![a-z])|dip(y|ow|s|sy)?(?![a-z]))/, // żadne z tych słów nie jest jedzeniem
  NOGI=/(^|[^a-zà-ỹ])(nóg|noga|nogi|nogę|nogą|nogami|nogach)(?![a-zà-ỹ]|\s+(?:z|od|kurcz|indy|kacz|gęs|wieprz|pieczon|smażon))/giu; // „na każdą nogę”, „nóg nie czuję”
export const jestTr=t=>{const n=nz(uslysz(t));return CWICZ.test(n)&&SCHEMAT.test(n)||czyTrening(t)}; // także ćwiczenie spoza listy, byle z seriami: „wykroki chodzone 3x12”
const partia=n=>{const W=n.split(/[^a-z0-9]+/).filter(w=>w&&!SZUM.has(w)&&!/^(dzien|dnia|robie|robimy|ide|lece|zrobion\w*|siem(a|ka)|hej|elo|czesc)$/.test(w)&&!SALA.test(w));return W.length>0&&W.every(w=>PARTIA.test(w))};
export function oCzym(slowa,jedz){const t=uslysz(slowa),t1=t.replace(PLAN,' ').replace(NOGI,' ').trim(),n=nz(t);if(!/[A-Za-zÀ-ÖØ-ỹ\d]/u.test(t1)||CWICZ.test(n)||SERIA.test(n)||partia(n)||czyTrening(t,{plan:[]}))return'T';const j=jedz(t1),s=SCHEMAT.test(n);return j>1&&!(s&&AKC.test(n))?'J':s||SALA.test(n.replace(KIEDY,' '))?'T':j?'J':''}
