/* Plik złożony przez tools/start.mjs z 48 modułów. Nie zmieniać ręką: zmiany robi się w źródłach. */
const START='1.66.0';
let S,arkInit;
// core/util.js
let $0r,$0r1,$0d1,$0num,$0badNum,$0pl,$0zPamiecia,$0nzCaly,$0nz,$0nzWiele,$0bezSmieci,$0czyste,$0bezNumerow,$0raz,$0uid,$0dk,$0today,$0pd,$0shift,$0DN,$0MN,$0dlabel,$0dshort,$0MND,$0dlugo,$0mmss,$0e1,$0mala,$0same,$0ago,$0monday,$0yr,$0nb;
(()=>{for(const P of[Array.prototype,String.prototype])P.at||Object.defineProperty(P,'at',{configurable:true,writable:true,value(i){i=Math.trunc(i)||0;return this[i<0?i+this.length:i]}});  
const r=x=>Math.round(x||0), r1=x=>Math.round((x||0)*10)/10, d1=x=>String(r1(x)).replace('.',','), num=v=>{const n=parseFloat(String(v??'').replace(',','.'));return isFinite(n)?n:0};
const badNum=(v,max)=>{const s=String(v??'').trim();return s!==''&&!(/^(\d+([.,]\d*)?|[.,]\d+)$/.test(s)&&num(s)<=max)};
const pl=(n,a,b,c)=>n+' '+(n===1?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c);
const zPamiecia=(f,ile=8000,M=new Map)=>s=>{if(typeof s==='string'&&s.length>160)return f(s);let x=M.get(s);if(x===undefined){x=f(s);if(M.size>=ile)M.clear();M.set(s,x)}return x};
const nzCaly=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0142/g,'l');const NZ=new Map;const nz=zPamiecia(nzCaly,8000,NZ);
const nzWiele=L=>{const N=nzCaly(L.join('\n')).split('\n');for(let i=0;i<L.length;i++)NZ.set(L[i],N[i]);return N};
const bezSmieci=s=>String(s??'').normalize('NFC').replace(/[\u00a0\u2000-\u200a\u202f\u205f\u3000]/g,' ').replace(/[\u2012\u2014\u2015\u2212]/g,'–').replace(/[\u00ad\u200b\u200c\u2060\ufeff]/g,'');
const OBRAZKI=/[\p{Extended_Pictographic}\u{1f1e6}-\u{1f1ff}\u{1f3fb}-\u{1f3ff}\ufe0f\u200d\u20e3]+/gu;
const czyste=s=>{const t=bezSmieci(s).replace(/\t/g,' ');if(!/[A-Za-zÀ-ÖØ-ỹ]/u.test(t))return t;const o=t.replace(OBRAZKI,' ');return/\p{Ll}/u.test(o)||(o.match(/[A-Za-zÀ-ÖØ-ỹ]{3,}/gu)||[]).length<2?o:o.toLowerCase()};  
const bezNumerow=(t,przed=/\S/)=>{let n=0,ile=0;const o=t.replace(/(^|\n|[,;] )([^\S\n]*)(\d{1,2})[.)][^\S\n]+(?=(\S))/g,(c,a,s,k,z)=>{if(+k!==n+1&&+k!==1)return c;n=+k;ile++;return przed.test(z)?a+s:c});return ile>1?o:t};
const raz=f=>{let x;return()=>x===undefined?x=f():x};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dk(new Date()), pd=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)};
const shift=(k,n)=>{const d=pd(k);d.setDate(d.getDate()+n);return dk(d)};
const DN=['niedziela','poniedziałek','wtorek','środa','czwartek','piątek','sobota'],MN=['sty','lut','mar','kwi','maj','cze','lip','sie','wrz','paź','lis','gru'];
const dlabel=k=>k===today()?'Dziś':k===shift(today(),-1)?'Wczoraj':k===shift(today(),1)?'Jutro':DN[pd(k).getDay()];
const dshort=k=>{const d=pd(k);return d.getDate()+' '+MN[d.getMonth()]};
const MND=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'],dlugo=k=>{const d=pd(k);return d.getDate()+' '+MND[d.getMonth()]};  
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const e1=(w,rp)=>w*(1+rp/30);
const mala=zPamiecia(s=>s.trim().toLowerCase());
const same=(a,b)=>a===b||mala(a)===mala(b);
const ago=t=>{const d=new Date(t),hm=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0');return(dk(d)===today()?'dziś':dshort(dk(d)))+' o '+hm};
const monday=()=>shift(today(),-((new Date().getDay()+6)%7));
const yr=a=>{const f=a[0],l=a[a.length-1];if(f&&l&&f.k&&l.k&&f.k.slice(0,4)!==l.k.slice(0,4)){f.x+=' '+f.k.slice(0,4);l.x+=' '+l.k.slice(0,4)}return a};  
const nb=t=>t.replace(/(\d) (?=(kg|g|ml|l|szt)\b)/g,'$1\u00a0');
$0r=r,$0r1=r1,$0d1=d1,$0num=num,$0badNum=badNum,$0pl=pl,$0zPamiecia=zPamiecia,$0nzCaly=nzCaly,$0nz=nz,$0nzWiele=nzWiele,$0bezSmieci=bezSmieci,$0czyste=czyste,$0bezNumerow=bezNumerow,$0raz=raz,$0uid=uid,$0dk=dk,$0today=today,$0pd=pd,$0shift=shift,$0DN=DN,$0MN=MN,$0dlabel=dlabel,$0dshort=dshort,$0MND=MND,$0dlugo=dlugo,$0mmss=mmss,$0e1=e1,$0mala=mala,$0same=same,$0ago=ago,$0monday=monday,$0yr=yr,$0nb=nb})();
// core/jezyk.js
let $1LANG,$1INNY,$1DRUGI,$1wJezyku,$1naDrugi;
(()=>{const LANG='pl',INNY='en',DRUGI='en/';  
const wJezyku=o=>o;   
const naDrugi=o=>o;
$1LANG=LANG,$1INNY=INNY,$1DRUGI=DRUGI,$1wJezyku=wJezyku,$1naDrugi=naDrugi})();
// core/state.js
let $2MEALS,$2DEF,$2KINDS,$2blank,$2setS,$2fixS,$2odczyt,$2adopt,$2day,$2trwaD,$2naKolacje,$2kolej,$2terazPos,$2tot,$2wsorted,$2active,$2lastSet;
(()=>{const wJezyku=$1wJezyku,dk=$0dk,pd=$0pd,shift=$0shift,today=$0today;
const MEALS=['Śniadanie','Obiad','Kolacja','Przekąski','Drugie śniadanie'];  
const DEF={kcal:0,p:0,f:0,c:0,rest:90,restM:150,awake:1};
const KINDS=['days','foods','routines','workouts','favs','bought','par','lista'];
const blank=()=>({settings:{...DEF},...Object.fromEntries(KINDS.map(k=>[k,{}])),savedAt:0});  
S=blank();
const setS=v=>{S=v};  
const isO=x=>!!x&&typeof x==='object'&&!Array.isArray(x),isD=k=>/^\d{4}-\d\d-\d\d$/.test(k);
const NAMED=new Set(['foods','routines','workouts','favs']);  
const nazwij=x=>{if(typeof x.name!=='string')x.name=typeof x.name==='number'?String(x.name):'Bez nazwy'};
const list=(L,zNazwa)=>{if(!Array.isArray(L))return[];for(let i=0;i<L.length;i++){const x=L[i];if(!isO(x))return list(L.filter(isO),zNazwa);if(zNazwa)nazwij(x)}return L};
function fixS(s=S){
  delete s.settings.promo;  
  for(const k of KINDS){const m=s[k],zNazwa=NAMED.has(k);if(!isO(m)){s[k]={};continue}
    for(const id in m){const x=m[id];if(!isO(x)||k==='days'&&!isD(id)){delete m[id];continue}
      if(zNazwa)nazwij(x);if(k==='days')x.items=list(x.items,1);
      else if(k==='routines')x.ex=list(x.ex,1);
      else if(k==='workouts'){x.ex=list(x.ex,1);if(x.nie){x.nie=list(x.nie,1);for(const e of x.nie)e.sets=list(e.sets)}for(const e of x.ex)e.sets=list(e.sets);
        if(!isD(x.date)){if(x.start>0)x.date=dk(new Date(x.start));else delete m[id]}}}}}
const cale=(s,o)=>{o=wJezyku(o);s={...s,...o};s.settings={...DEF,...(o.settings||{})};fixS(s);return s};
const odczyt=o=>cale(blank(),o);  
function adopt(o){if(!o||typeof o!=='object')return false;S=cale(S,o);return true}
const day=(k,make)=>S.days[k]||(make?(S.days[k]={id:k,items:[]}):{items:[]});
const trwaD=()=>{const t=today(),w=shift(t,-1),h=new Date().getHours(),L=day(w).items,noc=L=>L.some(i=>{const u=parseInt(String(i.id).slice(0,8),36);return!(u>1e12&&u<+pd(t))});  
  return h>3||noc(day(t).items)||h===3&&!noc(L)&&L.some(i=>i.meal===2)||!Object.keys(S.days).some(k=>k<t&&S.days[k].items.length)&&!Object.values(S.workouts).some(x=>x.date<t)?t:w};
const naKolacje=h=>{if(h!==17)return h>17;let o=0,k=0,n=0,b=0;const t=dk(new Date()),od=dk(new Date(Date.now()-28*864e5));
  for(const[d,{items:L}]of Object.entries(S.days)){if(d>=t||d<od||!L.length)continue;n++;if(!L.some(i=>i.meal===1))b++;
    const o17=m=>L.some(i=>{const x=new Date(parseInt(String(i.id).slice(0,8),36));return i.meal===m&&x>0&&x.getHours()===17&&dk(x)===d});if(o17(1))o++;if(o17(2))k++}
  return k>o||n>2&&b*2>n};
const kolej=k=>[0,4,1,2,3].filter(m=>m<4||S.settings.ds||day(k).items.some(i=>i.meal===4));
const terazPos=(k,h)=>{const P=kolej(k).filter(m=>m!==3),je=m=>day(k).items.some(i=>i.meal===m),od=Math.max(1+P.map(je).lastIndexOf(true),P.indexOf(P.includes(4)?h<10?0:h<13?4:naKolacje(h)?2:1:h<11?0:naKolacje(h)?2:1));return P.slice(od)};  
const tot=items=>items.reduce((a,i)=>(a.kcal+=i.kcal||0,a.p+=i.p||0,a.f+=i.f||0,a.c+=i.c||0,a),{kcal:0,p:0,f:0,c:0});
const wsorted=()=>Object.values(S.workouts).sort((a,b)=>b.start-a.start);
const active=()=>Object.values(S.workouts).find(w=>!w.end);
const lastSet=w=>Math.max(0,...w.ex.flatMap(e=>e.sets.filter(s=>s.done&&s.t).map(s=>s.t)));
$2MEALS=MEALS,$2DEF=DEF,$2KINDS=KINDS,$2blank=blank,$2setS=setS,$2fixS=fixS,$2odczyt=odczyt,$2adopt=adopt,$2day=day,$2trwaD=trwaD,$2naKolacje=naKolacje,$2kolej=kolej,$2terazPos=terazPos,$2tot=tot,$2wsorted=wsorted,$2active=active,$2lastSet=lastSet})();
// core/dania.js
let $5DANIA;
(()=>{const DANIA=`Zupa ogórkowa|35|0.8|1.5|4.9|350
Zupa pomidorowa z ryżem|39|1.2|1.3|5.8|350
Krupnik|48|3.1|0.9|7|350
Kapuśniak|34|1.1|1.7|3.6|350
Grochówka|95|4.5|4.4|9.9|350
Fasolówka|73|3.9|2.1|10.2|350
Zupa jarzynowa|33|1|1.2|4.9|350
Zupa grzybowa|48|1.4|1.9|6.8|350
Zupa szczawiowa|29|0.9|1.3|3.6|350
Zupa brokułowa (krem)|37|1.3|1.7|4.7|350
Krem z dyni|39|0.8|2.1|5|350
Krem z cukinii|33|1|1.6|4|350
Krem z pora|47|1|1.9|6.9|350
Krem z marchewki|45|0.8|2.2|6|350
Krem z buraków|42|1.1|1.7|6|350
Krem z białych warzyw|37|1|1.7|4.9|350
Krem z zielonego groszku|50|2.1|1.6|7|350
Krem z batatów|59|1|2.3|9.1|350
Krem z selera|42|1|1.8|5.8|350
Krem ze szpinaku|39|1.4|1.9|4.6|350
Krem ze szparagów|35|1.3|1.7|4.3|350
Krem z papryki|33|0.8|1.5|4.7|350
Krem z kukurydzy|47|1.3|1.8|7.4|350
Zupa miso|19|1.7|0.8|1.6|300
Zupa cebulowa|69|3|3.4|6.7|350
Zupa gulaszowa|57|4.5|2.2|5|350
Zupa koperkowa|37|1.2|1.6|4.5|350
Zupa kalafiorowa|33|1.2|1.5|3.9|350
Barszcz ukraiński|36|1.4|0.8|6.1|350
Chłodnik litewski|52|3.4|2.1|5.1|300
Flaki wołowe (zupa)|55|5.9|2.5|1.9|350
Zupa ziemniaczana|46|1.2|2.2|5.6|350
Kotlet mielony|269|17.8|17.8|8.4|120
Kotlet de volaille|302|20.4|19|12|150
Kotlet z piersi kurczaka panierowany|242|22.4|11.2|12.1|150
Schab pieczony ze śliwką|220|25.7|9.2|7.6|150
Karkówka pieczona|258|21.7|17.9|1.2|150
Pieczeń wieprzowa|283|21.4|20.8|1.2|150
Wieprzowina pieczona|282|26.3|18.9|0|150
Wieprzowina duszona|192|17.1|12.6|1.5|180
Pieczeń wołowa w sosie|124|14|5.6|3.8|180
Zrazy wołowe zawijane|149|17|7.5|3.2|200
Pulpety w sosie pomidorowym|155|8.4|10.2|7.1|250
Klopsiki w sosie koperkowym|173|9.7|12.1|5.9|250
Gulasz wieprzowy|159|9.6|11.4|4.3|250
Strogonow wołowy|115|12|6.1|3|250
Leczo|91|3|6.7|5.1|300
Leczo bez kiełbasy|48|1.3|2.5|5.8|300
Kurczak w sosie śmietanowym|134|15.2|6.6|3.5|250
Kurczak curry z ryżem|156|8.9|7.2|14.1|350
Udko pieczone z ziemniakami|223|12.1|14.1|11.7|400
Kurczak pieczony (cały)|245|27|14.5|0|200
Wątróbka smażona z cebulą|168|14.8|9.1|6.1|200
Żeberka pieczone w miodzie|389|20.5|30.4|6.9|250
Golonka pieczona|242|28.1|13.5|0|350
Kaszanka smażona z cebulą|300|11.3|26.2|4.4|200
Ryba smażona w panierce|215|18.1|10.6|11|150
Łosoś pieczony z warzywami|145|10.4|9.5|5|350
Śledź w śmietanie|189|7.9|13.5|8.6|150
Śledź w oleju z cebulą|329|9.7|28.7|8|100
Ryba po grecku z dorsza|107|8.7|4.8|7.6|200
Pierogi z kapustą i grzybami|148|3.9|3|26.6|300
Pierogi z serem na słodko|196|10.8|2.5|32.2|250
Pierogi z jagodami|162|3.7|2.2|32.4|250
Pierogi leniwe|191|13.4|6.5|19.3|250
Uszka z grzybami|174|5.1|3|32.9|150
Kopytka|145|4|0.7|30.7|250
Kluski śląskie|140|2.7|0.1|32.6|250
Pyzy z mięsem|159|6|4.8|23.1|250
Knedle ze śliwkami|138|3.1|2.2|26.9|250
Kluski na parze|258|7.7|4.8|45.9|200
Łazanki z kapustą|113|3.8|4.5|14.4|350
Makaron z serem i cukrem|168|8.6|3.6|25.2|300
Makaron z truskawkami|129|3.4|3.3|22.1|300
Ryż z jabłkami (zapiekany)|131|1.6|2.4|26|250
Placki z cukinii|158|4.4|9.8|14|150
Racuchy z jabłkami|235|5|9.9|32.4|150
Placki ziemniaczane ze śmietaną|214|3.8|13|21.4|250
Naleśniki z dżemem|162|5.2|4.5|25.1|200
Naleśniki (same)|185|7.2|6.3|25|150
Krokiety z kapustą i grzybami|187|6.3|9.2|20.2|200
Krokiety z mięsem|252|10.4|15.2|18.1|200
Gołąbki z ryżem i mięsem (bez sosu)|131|6.9|7.2|9.7|250
Fasolka po bretońsku z kiełbasą|149|8|6.2|15.9|400
Bigos z kiełbasą i mięsem|129|6.4|8.8|6.4|400
Kapusta zasmażana|87|2.6|6|5.9|200
Fasolka szparagowa z bułką tartą|92|2.4|4.9|10.9|200
Mizeria|54|1.2|4.2|3.7|150
Surówka z marchewki i jabłka|50|0.7|0.2|12.3|150
Surówka z kapusty (coleslaw)|120|1.3|10.6|5.9|150
Surówka z kiszonej kapusty|59|0.9|3.6|6.5|150
Buraczki zasmażane|81|1.9|2.7|13.4|150
Sałatka grecka|97|2.9|7.9|4.5|350
Sałatka cezar z kurczakiem|173|14|9.6|7.8|350
Sałatka z tuńczykiem i makaronem|170|8.1|8.7|15.4|300
Sałatka z jajkiem i szczypiorkiem|205|9|17.1|3.6|150
Pasta jajeczna|237|10.5|20.8|1.3|50
Pasta z tuńczyka|176|17.1|11|2.5|50
Pasta z makreli|263|16.3|20.8|2|50
Twarożek ze szczypiorkiem|117|12.3|5.8|3.7|100
Sałatka śledziowa (pod pierzynką)|190|5.4|14.2|10.3|200
Sałatka makaronowa z kurczakiem|162|9.4|7.9|13.8|250
Ziemniaki gotowane z koperkiem|104|1.7|2.5|19.3|250
Puree ziemniaczane|103|1.9|3.1|17.4|200
Ziemniaki opiekane|136|2.5|5|21.3|200
Kasza gryczana z masłem|117|3.3|3.7|19.3|200
Kasza jaglana na mleku|104|4.3|2.2|16|300
Kasza manna na mleku|88|3.9|1.8|13.9|300
Owsianka na wodzie z bananem|76|2.1|1.1|14.8|300
Owsianka z jabłkiem i cynamonem|101|3.5|2|17.4|300
Jajecznica z boczkiem|265|14.4|22.4|0.6|150
Jajecznica ze szczypiorkiem|188|12.6|14.6|1|130
Jajka sadzone (2 szt.)|197|12.9|15.6|0.7|100
Omlet z warzywami|105|6.6|7.1|3.8|200
Szakszuka|88|4.6|5.8|4.4|300
Parówki na gorąco (2 szt.)|290|10.3|25.8|4.2|100
Kanapka z szynką i serem|284|12.8|13.2|27.8|120
Kanapka z twarożkiem|164|10.2|2.5|24|120
Tost z serem|325|13.5|16.6|29.6|100
Zapiekanka z pieczarkami|212|10.3|9|22.9|250
Hot dog|253|8.8|12.7|25.3|150
Pizza z szynką i pieczarkami|235|11|9.4|26.6|300
Tortilla z kurczakiem i warzywami|168|12.6|6.1|15.4|250
Makaron z sosem pomidorowym|125|4.9|1.8|22.1|350
Makaron carbonara|203|11.6|7.9|21|350
Makaron ze szpinakiem i fetą|149|5.5|6.3|18.1|300
Makaron z kurczakiem w sosie śmietanowym|149|11.3|4.1|16.4|350
Lasagne|151|8.1|7.2|13.1|350
Risotto z kurczakiem|111|7.1|2.9|13.5|350
Ryż z warzywami i jajkiem (smażony)|144|4.3|5.2|19.8|300
Kurczak słodko-kwaśny z ryżem|135|7.6|2.6|20|350
Chili con carne domowe|136|8|7.9|8|350
Kebab z frytkami (talerz)|173|11.3|8.9|11.9|500
Kebab w bułce|184|14.5|6.6|15.8|350
Burger domowy|231|15.9|10.9|16.4|300
Zapiekanka ziemniaczana z kiełbasą|183|7|11.6|12.7|300
Zapiekanka makaronowa z brokułem|136|7|4.2|18.1|300
Gofry|255|7.3|10.2|33.5|80
Gofr z bitą śmietaną i owocami|189|5.3|8.9|22.2|150
Szarlotka domowa|227|3.2|9.8|32.9|120
Placek drożdżowy ze śliwkami|213|4.9|5.6|36.2|100
Murzynek|386|7.2|21.1|44.3|80
Babka marmurkowa|426|6.6|23.4|48.4|80
Sernik na zimno|241|13|12.3|19.7|120
Kisiel owocowy|46|0.3|0|11.4|250
Budyń na mleku|103|3.3|3.2|15.4|250
Galaretka owocowa z owocami|50|1.8|0.1|10.9|200
Kompot z jabłek|26|0.1|0|6.8|250
Kompot z suszu|49|0.3|0.1|12.8|250
Koktajl bananowy na mleku|70|2.6|1.4|12.5|300
Koktajl truskawkowy z jogurtem|56|2.7|1.2|8.9|300
Koktajl białkowy z bananem|81|7.8|1.5|9.8|400
Herbata z cukrem|13|0|0|3.4|250
Kawa z mlekiem i cukrem|33|1.7|1|4.4|250
Kakao na mleku domowe|69|3.8|2.3|10|250
Kanapka z masłem orzechowym i bananem|235|7.3|8.1|35.3|120
Grzanki z czosnkiem|379|10|16.7|47.7|50
Frytki z batatów|151|2.4|4.9|24.9|150
Warzywa na patelnię (smażone)|93|3.1|3.1|13.2|250
Hummus z warzywami|96|2.8|5.7|8.1|200
Pieczarki smażone z cebulą|60|3.4|3.6|5.2|150
Kurczak z warzywami na patelni|117|13.9|3.5|7.1|300
Indyk duszony z warzywami|87|11.9|2.8|3.4|300
Barszcz z uszkami|57|1.6|0.9|11|330
Kapusta z grochem|114|5|4.6|14.1|150
Kapusta z grzybami|81|1.5|5.3|7.6|150
Kutia|260|5.6|12.9|33.9|100
Kluski z makiem|231|5.5|10.8|29.9|100
Opłatek wigilijny|366|10.8|1.3|77.6|2
Karp w galarecie|88|12.4|3.5|0.9|150
Gołąbki z kaszą i grzybami|96|2.8|4.6|12.6|150
Faworki (chrust)|500|8.6|26.8|56.1|15
Mazurek kajmakowy|455|7.6|23.5|54.5|60
Jajko faszerowane|200|10.3|16.7|1.7|60
Tatar wołowy|136|17|7.1|1.1|120
Koreczki (ser, szynka, oliwka)|232|18.5|16.6|2|12
Szaszłyk z karkówki|235|16.4|16.9|3.6|200
Grzane wino|85|0.2|0|6|200
Tort śmietankowy|287|5|15|32.7|120
Sos boloński|113|9.3|5.9|5.5|200
Tost francuski|223|9.2|10.6|22|130
Pad thai|144|8.1|6.1|14.3|350
Kotlet sojowy panierowany|237|15.6|12.3|14|150
Kawa latte|41|2.6|1.6|4.1|250
Cappuccino|37|2.3|1.4|3.8|180
Fish and chips|270|9.7|13.1|28.1|350
Sałatka caprese|154|7.8|12.7|2.5|250
Placek po węgiersku|189|6.5|12.1|13.9|430
Ramen z wieprzowiną|121|6.3|6.5|9.1|550
Pho z wołowiną|66|4.5|1.1|9|550
Tom yum z krewetkami|41|4.2|1.9|1.9|400
Gyros w picie|163|12.5|4.8|16.7|300
Burrito z kurczakiem|180|12.8|4.8|20.2|380
Quesadilla z kurczakiem|260|19.8|11.2|19|230
Gyoza smażone|249|9.6|12.3|24.2|150
Poke bowl z łososiem|143|6.7|6|15.7|450
Carpaccio wołowe|229|16.7|17.7|0.7|110
Tiramisu|283|6.2|19.1|22.6|130
Kurczak teriyaki z ryżem|144|12.8|1.7|18.1|400
Kurczak tikka masala z ryżem|153|11.2|5.9|12.9|450
Stek z frytkami|253|16.3|12.7|17.6|400
Bibimbap z wołowiną|138|7.8|4.9|15.2|450
Sajgonki smażone|264|9.1|14.8|23.6|150
Panna cotta|224|2.1|18.9|11.6|130
Zupa rybna|53|4.2|2.5|3.4|350
Paszteciki z kapustą i grzybami|238|6|10.3|31|100
Paszteciki z mięsem|331|14.5|16|31.8|100
Piernik (ciasto)|351|6.1|10.8|58.1|70
Modra kapusta|96|2.5|5.4|10.8|150
Pieczeń rzymska|219|17|13.4|6.5|150
Tymbaliki drobiowe|78|10.6|2.9|1.9|150
Sałatka gyros|128|8.5|8.1|5.6|200
Ajerkoniak|240|3.2|4.7|22.6|50
Sos pieczarkowy|90|2.8|7.1|5|80
Sos grzybowy|109|1.6|8.3|8|80
Sos pieczeniowy|67|1.2|4.7|5.3|80
Sos śmietanowy|158|2.1|14.7|4.7|80
Sos koperkowy|121|1.9|10.6|4.8|80
Zupa mleczna z makaronem|84|3.9|1.7|13.3|350
Spaghetti aglio e olio|212|5|9.5|27.1|300
Makaron z pesto|194|7|6.7|26.3|300
Risotto z grzybami|144|3.7|5.3|19.9|350
Matcha latte|53|3|1.8|6.3|250
Falafel w picie|221|8|9.3|26.9|320
Tarta ze szpinakiem|228|7.4|15.6|15.2|150
Kurczak po chińsku z ryżem|151|11.2|4.2|16|450
Kurczak gong bao z ryżem|171|12.4|6|16.3|450
Makaron po chińsku z kurczakiem|152|10.3|5.6|14.7|400
Jajka po benedyktyńsku|253|11.6|16.9|13.3|250
Nachosy z serem|324|10.5|15.9|36.9|180
Tacos z wołowiną|199|14.9|9.7|13|200
Pancakes|248|7.8|9.7|32.5|150
Syrniki|222|16.3|9.3|17.9|150
Pierogi ze szpinakiem|168|6.1|4.8|25.5|300
Pierogi z truskawkami|153|3.7|2.2|29.8|250
Papryka faszerowana|133|6.5|8|8.9|300
Cukinia faszerowana|127|7|8|7|300
Musaka|141|6.5|9.3|8.1|300
Camembert panierowany|342|18.2|26.6|7.5|120
Kalafior z bułką tartą|69|2.2|4.3|6.6|200
Kuskus z warzywami|107|2.5|4.6|14.5|250
Curry z ciecierzycy|113|3.5|7.1|9|350
Dal z soczewicy|118|5.6|5.3|13|300
Butter chicken|164|15.8|9.6|3|350
Kwaśnica|48|2.4|2.9|3.1|350
Zupa owocowa|61|1|1.3|11.7|350
Gazpacho|55|1.2|3.2|6.2|300
Langosz|301|9.1|15.8|30.6|250
Sałatka owocowa|63|0.8|0.2|16.4|150
Club sandwich|221|14|10.8|16|280
Napoleonka|245|4.1|14.1|25.4|120
Wuzetka|318|5|18.3|34.3|120
Karpatka|252|5.2|16.5|20.9|120
Beza|393|5.1|0.1|92.9|20
Pavlova|247|3|12.2|31.7|150
Jagodzianka|250|5.9|6.9|41.2|110
Obwarzanek|286|7.4|4.4|54.1|100
Drożdżówka z kruszonką|357|7.8|14.1|49.6|90
Oponki serowe|326|12.9|13.9|37.2|50
Tarta z owocami|222|3.9|10.4|28.7|120
Aperol spritz|82|0.1|0|5|200
Mojito|68|0|0|6.7|250
Owoce mieszane|54|0.7|0.2|13.8|100
Ciasto z owocami|275|5.4|12.1|36.9|100
Ciasto marchewkowe|382|5.7|24.6|35.9|100
Bakłażan faszerowany|140|7.6|9.9|5.7|300
Pieczarki faszerowane|133|9.8|7.4|8.3|150
Drink z wódką i colą|74|0|0|8.8|240
Gin z tonikiem|73|0|0|7.2|250
Whisky z colą|77|0|0|8.9|240
Cuba libre|81|0|0|8.3|240
Krwawa Mary|65|0.6|0.2|2.9|200
Sex on the beach|88|0.4|0.1|10.2|250
Kamikaze|172|0.1|0|13|120
Long Island|91|0|0|5.7|250
Tequila sunrise|97|0.5|0.1|12.4|240
Sangria|85|0.3|0.1|10.4|200
Wściekły pies|239|0|0|21.3|60
Babka ziemniaczana|161|5.1|7.5|18.6|250
Jajecznica z szynką|180|14.3|13|0.8|180|1
Jajecznica z kiełbasą|210|14.2|16.3|1|200|1
Gorąca czekolada|155|3.6|8.1|16.8|200|1
Bitki schabowe w sosie|153|16|7.8|3.9|220|1
Bitki wołowe w sosie|151|17.2|7|4|220|1
Schab w sosie|153|15.5|8.4|3.2|220|1
Tost z awokado|214|4.1|11.2|25|130|1
Tost z awokado i jajkiem|195|6.7|10.9|18|190|1
Makaron z tuńczykiem|134|8.3|2.6|19.2|350|1
Makaron z łososiem|193|8.5|8.8|19.7|350|1
Makaron z twarogiem|164|8.5|3.4|24.8|300|1
Makaron aglio e olio|206|5.2|8.2|28.2|300|1
Naleśniki z nutellą|264|6.8|11.5|33.3|180|1
Kotlet jajeczny|251|13.2|17.3|9.8|80|1
Szpinak z czosnkiem|102|4|8|5.7|150|1
Surówka z kapusty pekińskiej|70|1.6|5|5.5|150|1
Kotlet z kalafiora|144|5|7.2|15.7|90|1
Kurczak w cieście|214|19.8|9.9|10.7|180|1
Chińska wołowina z warzywami|122|12.7|5.5|5.3|300|1
Zalewajka|70|2.6|3.8|6.3|350|1
Zupa buraczkowa|38|0.9|1.6|5.4|350|1
Zupa chrzanowa|66|2.9|4.2|4.2|350|1
Fale Dunaju|340|4.8|21.6|32.8|120|1
Pleśniak|380|6.1|16.7|52|100|1
Ciasto 3 bit|289|4|16.8|30.4|120|1
Metrowiec|347|5.3|21.1|35|100|1
Rolada z kurczaka z pieczarkami|159|21.2|7.2|2.2|180|1
Szynka w cieście francuskim|284|15.8|17|16.4|150|1
Bułka z pieczarkami|197|5.9|5.9|30.8|130|1
Jabłka pieczone z miodem|128|1.3|4.8|23|180|1
Krewetki w maśle|180|20.8|10.3|1.5|150|1
Nigiri z łososiem|164|9.7|5.5|17.7|35|1
Sushi z łososiem i serkiem|169|6.6|7.9|17.4|240|1
Pierogi z bobem|152|4.7|3.6|25.3|250|1
Placek po zbójnicku|159|7.9|8.6|13|450|1
Kasza gryczana ze skwarkami|123|5.9|3.5|18.1|220|1
Herbata zimowa|31|0.1|0|7.8|300|1
Proziaki|259|8.8|2.3|50.5|80|1
Bliny gryczane|234|8.5|8.6|32.1|60|1
Zupa ogonowa|45|4.6|1.9|2.3|350|1
Tortilla hiszpańska|163|5.9|9.9|13|200|1
Enchilada|195|14.9|7.2|16.4|250|1
Wodzionka|62|1.1|2.8|7.5|350|1
Hugo spritz|79|0.1|0|9.7|200|1
Kiełbasa z grilla|295|18.3|23.8|1.8|120|1
Chinkali|197|8.8|7|24.1|80|1
Ratatuj|59|1.3|3.7|6.5|250|1
Płatki owsiane z mlekiem|110|5.3|3|14.8|290|1
Płatki kukurydziane z mlekiem|105|4|1.8|18.1|240|1
Latte na mleku owsianym|37|0.8|1.2|5.4|300|1
Ciasto orzechowe z kajmakiem (snickers)|388|7.9|22.9|39.2|120|1
Kotlet z ciecierzycy|206|8|9.1|21.6|90|1
Ciasto zebra|410|6.8|21.8|48|90|1
Frittata|154|10.4|11.2|3|200|1
Pyry z gzikiem|105|6|2.6|14.5|350|1
Gzik|128|12.7|6.6|4.3|150|1
Ciapkapusta (kapusta ziemniaczana)|95|2.8|4.4|11.8|250|1
Prażonki|148|6|7.8|14|350|1
Pierogi gryczane z twarogiem|165|6.8|3.8|26.2|250|1
Pierogi z soczewicą|165|6.2|2.6|29.6|250|1
Kopytka szpinakowe|119|3.6|0.7|25.1|250|1
Cepeliny (kartacze) z mięsem|156|6.2|5.9|19.8|300|1
Knysza|195|11|7.8|20.2|400|1
Ser żółty panierowany|370|19.3|26.4|13|150|1
Souvlaki|231|26.1|13|0.9|200|1
Pilaw z mięsem (płow)|123|5.8|4.2|15.1|350|1
Tadżin z kurczakiem|127|11.5|4.7|9.4|350|1
Szałot śląski|142|4.4|8.7|11.6|200|1
Hekele|166|10.2|10.9|5.8|60|1
Rumpuć|52|2|2.4|5.8|350|1
Zupa z brukwi|49|2.1|2.1|5.6|350|1
Chłodnik owocowy|64|2|2.3|9.4|300|1
Zupa nic|103|4.6|4.2|11.7|300|1
Moczka|203|3.3|7.1|34.4|150|1
Buchty na parze|245|6.9|5.3|42.2|100|1
Kołocz śląski z serem|306|11.3|12.4|37.1|120|1
Miodownik|340|5.1|17.2|41.4|120|1
Babeczka waniliowa|366|6.7|15.6|49.7|70|1
Chlebek bananowy (banana bread)|333|6.1|15.9|43.4|80|1
Ciastka owsiane|505|9|22.6|65.9|25|1
Carpaccio z buraka|138|3.6|10.4|9.1|150|1
Kotlet z tofu|209|12.2|13.3|10.3|90|1
Dynia w occie|72|0.7|0.1|17.7|60|1
Mleko czosnkowe z miodem|72|3.1|3|8.1|250|1
Herbata z prądem|45|0|0|4.3|250|1
Napój owsiany z kakao|57|1.4|1.7|9.6|250|1
Fasolka szparagowa z migdałami|110|3.4|8|8.5|180|1
Piernik staropolski|351|5.6|9.8|60.1|80|1
Mrowisko|394|6.8|18.7|50.8|80|1
Prażuchy (fusie)|142|3.7|3|25.3|300|1
Kugel ziemniaczany|132|3.5|4.6|19.7|250|1
Szpajza cytrynowa|196|5.7|9.2|22.4|120|1
Kawior po żydowsku|160|12.6|10.7|2.5|80|1
Moskole|176|4.4|3.2|32.6|150|1
Potrawka z kury|106|11.1|4.9|4|300|1
Kawior z bakłażana|97|1.1|6.7|9.5|100|1
Crème brûlée|339|4.2|27.4|18.6|120|1
Schab po cygańsku|110|11.3|5.3|4.2|250|1
Schab z pieczarkami (duszony)|133|13.1|7.6|2.9|220|1
Kotlet z indyka panierowany|256|24|11.6|12.8|150|1
Kotlet drobiowy mielony|241|17.4|14.5|10.2|100|1
Kotlet rybny|191|17|8.6|10.6|100|1
Kotlet z kaszy gryczanej|180|8.4|7.9|19.8|90|1
Kotlet ziemniaczany|178|3.8|6.2|27.1|100|1
Kotlet z cukinii|176|7.4|10.3|14|90|1
Polędwiczki w sosie|129|14|6.8|2.8|220|1
Łopatka wieprzowa duszona|231|15.3|17.5|2.1|200|1
Gulasz drobiowy|96|12.5|3|4.3|250
Kurczak w sosie pomidorowym|104|13.9|3.3|4.6|250|1
Kurczak w sosie własnym|124|14|6.2|2.2|250|1
Kurczak w sosie pieczarkowym|123|14.5|5.9|3|250|1
Kurczak ze szpinakiem w śmietanie|133|16.2|6.7|2.1|250|1
Karkówka w sosie|168|13.6|11.1|2.7|220|1
Żeberka w sosie|227|12.3|18|3.2|250|1
Wołowina w sosie|126|16.1|5.1|3.3|220|1
Indyk w sosie|140|17|6.4|2.9|220|1
Łosoś w sosie śmietanowym|230|16.5|17|1.9|220|1
Dorsz w sosie|124|12.9|6.5|2.9|220|1
Ryba pieczona|129|20.5|4.7|0.2|150|1
Makaron z mięsem mielonym|175|8.2|7.8|18.1|350|1
Makaron z brokułami|144|4.5|4.9|21.3|350|1
Makaron z boczkiem|196|6.6|8.8|22.5|320|1
Makaron zapiekany z szynką|191|10.4|7.7|19.9|330|1
Zupa z soczewicy|46|2.4|1.2|7|350|1
Zupa z ciecierzycy|49|1.9|1.6|6.6|350|1
Zupa porowa z ziemniakami|45|0.9|1.8|6.8|350|1
Zupa pieczarkowa domowa|36|1.2|1.8|4.2|350|1
Krem z pieczarek|43|1.4|2.6|4.1|350|1
Krem z pomidorów|40|0.8|2.7|3|350|1
Botwinka (zupa)|32|0.9|1.5|4.1|350|1
Ziemniaki zapiekane|155|4.5|8.3|15.8|250|1
Zapiekanka ziemniaczana z mięsem mielonym|181|8.3|10.6|13.2|300|1
Zapiekanka makaronowa z kurczakiem|174|12.9|6.8|15|300|1
Placki bananowe|184|6.5|6.9|24.9|120|1
Placki twarogowe|222|16.4|9.5|17.2|120|1
Omlet białkowy z białek|79|11.9|3|1.2|150|1
Owsianka proteinowa domowa|134|12|3.2|13.9|320|1
Owsianka nocna na jogurcie|122|5.5|3.2|17.2|300|1
Jaglanka na mleku|100|3.9|2|16.2|300|1
Pudding chia na mleku|124|5.2|6.1|13.1|200|1
Jajka w majonezie|231|10.6|20|1.3|150|1
Sałatka z mozzarellą|114|5.5|9.2|2.8|250|1
Sałatka z awokado|79|1.2|6.9|4.9|250|1
Sałatka z krewetkami|84|7.9|4.7|2.7|250|1
Sałatka z rukolą|150|5|13.5|3.9|200|1
Sałatka z pomidorów|57|0.9|4.3|4.4|200|1
Sałatka z ogórka|49|0.7|3.2|5|150|1
Sałatka z ciecierzycą|94|3.1|4.8|9.4|250|1
Sałatka z łososiem wędzonym|79|5.1|5.6|2.5|250|1
Sałatka z pieczonym burakiem|136|4.5|10|8.2|220|1
Sałatka z selera (z ananasem)|149|1.2|10.9|12.9|150|1
Surówka z selera|70|1.5|3.2|9.8|150|1
Surówka z pora|118|1.3|7.9|11.4|150|1
Surówka z białej kapusty|72|1.1|4.4|8|150|1
Szpinak ze śmietaną|86|3.3|6.8|4.7|150|1
Cukinia smażona|52|1.5|3.7|4.1|150|1
Bakłażan pieczony|54|1.3|2.8|7.4|150|1
Warzywa pieczone|91|1.6|4.6|11.7|250|1
Warzywa grillowane|60|1.8|3.8|5.7|200|1
Warzywa gotowane|32|1.7|0.4|6.7|200|1
Kapusta duszona z kiełbasą|87|4.4|5.6|5.7|300|1
Kapusta młoda duszona|65|1.6|3.6|7.6|200|1
Naleśniki ze szpinakiem|145|7|6.5|15|220|1
Naleśniki z kurczakiem|164|13.3|6|13.8|250|1
Ciasto z truskawkami|131|2.1|4.9|20|120|1
Ciasto z rabarbarem|283|5.2|12.2|38.6|120|1
Ciasto ze śliwkami|293|5.1|12.3|41|120|1
Ciasto z budyniem|307|5.1|15.2|37.9|120|1
Biszkopt z owocami|215|2.6|11.3|26.1|120|1
Muffinka czekoladowa|385|7.2|18.9|47.7|70|1
Bułka drożdżowa|319|8|8.7|52.2|80|1
Rogalik z dżemem|389|5.8|19.3|48.3|50|1
Żeberka z kapustą|155|8.6|12.2|2.4|300|1
Kanapka z masłem|348|7|16.5|42.5|45|1`;
$5DANIA=DANIA})();
// core/wbudowane.js, policzone przy składaniu
const $7BASE=JSON.parse('[{"name":"Pierś z kurczaka surowa","kcal":110,"p":23,"f":1.5,"c":0,"g":150},{"name":"Pierś z kurczaka pieczona","kcal":165,"p":31,"f":3.6,"c":0,"g":150},{"name":"Udko z kurczaka bez skóry","kcal":150,"p":20,"f":8,"c":0,"g":150},{"name":"Filet z indyka","kcal":105,"p":24,"f":1,"c":0,"g":150},{"name":"Wołowina mielona 10%","kcal":176,"p":20,"f":10,"c":0,"g":150},{"name":"Wołowina mielona 20%","kcal":254,"p":17,"f":20,"c":0,"g":150},{"name":"Stek wołowy","kcal":200,"p":26,"f":10,"c":0,"g":200},{"name":"Schab wieprzowy","kcal":150,"p":22,"f":7,"c":0,"g":150},{"name":"Karkówka","kcal":270,"p":16,"f":23,"c":0,"g":150},{"name":"Boczek","kcal":301,"p":15,"f":27,"c":0.6,"g":30},{"name":"Baleron","kcal":171,"p":13,"f":13,"c":1,"g":30},{"name":"Szynka drobiowa","kcal":100,"p":19,"f":2,"c":1.5,"g":30},{"name":"Kabanosy","kcal":520,"p":26,"f":45,"c":1,"g":40},{"name":"Parówki z szynki","kcal":260,"p":13,"f":22,"c":2,"g":50},{"name":"Łosoś","kcal":208,"p":20,"f":13.5,"c":0,"g":150},{"name":"Dorsz","kcal":82,"p":18,"f":0.7,"c":0,"g":150},{"name":"Tuńczyk w sosie własnym","kcal":110,"p":25,"f":1,"c":0,"g":120},{"name":"Makrela wędzona","kcal":300,"p":20,"f":24,"c":0,"g":100},{"name":"Krewetki","kcal":85,"p":18,"f":1,"c":0.5,"g":100},{"name":"Jajko","kcal":143,"p":12.5,"f":9.7,"c":0.7,"g":56},{"name":"Białko jaja","kcal":48,"p":11,"f":0.2,"c":0.7,"g":33},{"name":"Mleko 2%","kcal":51,"p":3.4,"f":2,"c":4.9,"g":250},{"name":"Mleko 3,2%","kcal":61,"p":3.2,"f":3.2,"c":4.8,"g":250},{"name":"Napój owsiany","kcal":46,"p":1,"f":1.5,"c":6.7,"g":250},{"name":"Jogurt naturalny","kcal":61,"p":4.3,"f":2,"c":6.2,"g":150},{"name":"Jogurt grecki","kcal":115,"p":4,"f":9,"c":4.5,"g":150},{"name":"Skyr naturalny","kcal":64,"p":12,"f":0,"c":4,"g":150},{"name":"Serek wiejski","kcal":97,"p":11,"f":5,"c":2,"g":200},{"name":"Twaróg chudy","kcal":90,"p":18,"f":0.5,"c":3.5,"g":125},{"name":"Twaróg półtłusty","kcal":130,"p":18,"f":4.5,"c":3.7,"g":125},{"name":"Ser żółty gouda","kcal":356,"p":25,"f":27,"c":2,"g":30},{"name":"Mozzarella","kcal":250,"p":18,"f":19,"c":1,"g":60},{"name":"Ser feta","kcal":264,"p":14,"f":21,"c":4,"g":50},{"name":"Parmezan","kcal":392,"p":33,"f":28,"c":0,"g":10},{"name":"Masło","kcal":735,"p":0.7,"f":82,"c":0.7,"g":10},{"name":"Oliwa z oliwek","kcal":884,"p":0,"f":100,"c":0,"g":10},{"name":"Olej rzepakowy","kcal":884,"p":0,"f":100,"c":0,"g":10},{"name":"Śmietana 18%","kcal":184,"p":2.5,"f":18,"c":3.6,"g":30},{"name":"Ryż biały suchy","kcal":350,"p":7,"f":0.7,"c":78,"g":80},{"name":"Ryż biały ugotowany","kcal":130,"p":2.7,"f":0.3,"c":28,"g":200},{"name":"Ryż basmati suchy","kcal":350,"p":8.5,"f":0.8,"c":77,"g":80},{"name":"Ryż basmati ugotowany","kcal":130,"p":2.7,"f":0.3,"c":28.2,"g":150},{"name":"Kasza gryczana sucha","kcal":343,"p":13,"f":3.4,"c":62,"g":80},{"name":"Kasza jaglana sucha","kcal":378,"p":11,"f":4.2,"c":69,"g":80},{"name":"Kasza bulgur sucha","kcal":342,"p":12,"f":1.3,"c":63,"g":80},{"name":"Kasza bulgur ugotowana","kcal":83,"p":3.1,"f":0.2,"c":18.6,"g":150},{"name":"Makaron suchy","kcal":355,"p":12.5,"f":1.5,"c":71,"g":100},{"name":"Makaron ugotowany","kcal":150,"p":5.5,"f":0.9,"c":30,"g":250},{"name":"Makaron pełnoziarnisty suchy","kcal":345,"p":14,"f":2.5,"c":62,"g":100},{"name":"Ziemniaki","kcal":77,"p":2,"f":0.1,"c":17,"g":250},{"name":"Bataty","kcal":86,"p":1.6,"f":0.1,"c":20,"g":200},{"name":"Frytki","kcal":225,"p":2.5,"f":14.1,"c":23.2,"g":150},{"name":"Frytki pieczone","kcal":168,"p":2.7,"f":5.2,"c":28.7,"g":150},{"name":"Płatki owsiane","kcal":370,"p":13,"f":7,"c":60,"g":60},{"name":"Musli","kcal":380,"p":10,"f":8,"c":64,"g":50},{"name":"Płatki kukurydziane","kcal":375,"p":7,"f":1,"c":84,"g":40},{"name":"Chleb pszenny","kcal":260,"p":8.5,"f":1.5,"c":52,"g":35},{"name":"Chleb pszenno-razowy","kcal":228,"p":6.4,"f":1.6,"c":43,"g":35},{"name":"Chleb żytni","kcal":230,"p":6,"f":1.5,"c":46,"g":40},{"name":"Chleb pełnoziarnisty","kcal":245,"p":9,"f":3,"c":42,"g":40},{"name":"Bułka kajzerka","kcal":290,"p":9,"f":3,"c":57,"g":60},{"name":"Tortilla pszenna","kcal":310,"p":8,"f":7,"c":52,"g":62},{"name":"Wafle ryżowe","kcal":385,"p":8,"f":3,"c":81,"g":9},{"name":"Bajgiel","kcal":270,"p":10,"f":1.5,"c":53,"g":85},{"name":"Banan","kcal":89,"p":1.1,"f":0.3,"c":23,"g":120},{"name":"Jabłko","kcal":52,"p":0.3,"f":0.2,"c":14,"g":180},{"name":"Gruszka","kcal":57,"p":0.4,"f":0.1,"c":15,"g":170},{"name":"Pomarańcza","kcal":47,"p":0.9,"f":0.1,"c":12,"g":200},{"name":"Mandarynka","kcal":53,"p":0.8,"f":0.3,"c":13,"g":70},{"name":"Winogrona","kcal":69,"p":0.7,"f":0.2,"c":18,"g":150},{"name":"Truskawki","kcal":32,"p":0.7,"f":0.3,"c":7.7,"g":150},{"name":"Borówki","kcal":57,"p":0.7,"f":0.3,"c":14,"g":100},{"name":"Maliny","kcal":52,"p":1.2,"f":0.7,"c":12,"g":100},{"name":"Arbuz","kcal":30,"p":0.6,"f":0.2,"c":7.6,"g":300},{"name":"Kiwi","kcal":61,"p":1.1,"f":0.5,"c":15,"g":75},{"name":"Awokado","kcal":160,"p":2,"f":15,"c":9,"g":100},{"name":"Daktyle suszone","kcal":282,"p":2.5,"f":0.4,"c":75,"g":30},{"name":"Rodzynki","kcal":299,"p":3,"f":0.5,"c":79,"g":30},{"name":"Pomidor","kcal":18,"p":0.9,"f":0.2,"c":3.9,"g":150},{"name":"Ogórek","kcal":15,"p":0.7,"f":0.1,"c":3.6,"g":150},{"name":"Papryka czerwona","kcal":31,"p":1,"f":0.3,"c":6,"g":150},{"name":"Brokuł","kcal":34,"p":2.8,"f":0.4,"c":7,"g":200},{"name":"Kalafior","kcal":25,"p":1.9,"f":0.3,"c":5,"g":200},{"name":"Marchew","kcal":41,"p":0.9,"f":0.2,"c":10,"g":80},{"name":"Szpinak","kcal":23,"p":2.9,"f":0.4,"c":3.6,"g":100},{"name":"Sałata","kcal":15,"p":1.4,"f":0.2,"c":2.9,"g":50},{"name":"Cebula","kcal":40,"p":1.1,"f":0.1,"c":9,"g":60},{"name":"Cukinia","kcal":17,"p":1.2,"f":0.3,"c":3.1,"g":200},{"name":"Pieczarki","kcal":22,"p":3.1,"f":0.3,"c":3.3,"g":150},{"name":"Fasolka szparagowa","kcal":31,"p":1.8,"f":0.2,"c":7,"g":200},{"name":"Kukurydza konserwowa","kcal":86,"p":3,"f":1.2,"c":16,"g":80},{"name":"Groszek zielony","kcal":81,"p":5.4,"f":0.4,"c":14,"g":80},{"name":"Ciecierzyca z puszki","kcal":130,"p":7,"f":2.5,"c":18,"g":120},{"name":"Fasola czerwona z puszki","kcal":110,"p":7.5,"f":0.5,"c":17,"g":120},{"name":"Soczewica czerwona sucha","kcal":350,"p":25,"f":1.5,"c":55,"g":70},{"name":"Tofu naturalne","kcal":125,"p":13,"f":7.5,"c":1.5,"g":100},{"name":"Hummus","kcal":250,"p":7,"f":18,"c":12,"g":50},{"name":"Masło orzechowe","kcal":600,"p":25,"f":50,"c":12,"g":20},{"name":"Orzechy włoskie","kcal":654,"p":15,"f":65,"c":14,"g":30},{"name":"Migdały","kcal":579,"p":21,"f":50,"c":22,"g":30},{"name":"Orzechy nerkowca","kcal":553,"p":18,"f":44,"c":30,"g":30},{"name":"Orzeszki ziemne","kcal":567,"p":26,"f":49,"c":16,"g":30},{"name":"Nasiona chia","kcal":486,"p":17,"f":31,"c":42,"g":15},{"name":"Odżywka białkowa WPC","kcal":390,"p":78,"f":6,"c":7,"g":30},{"name":"Baton proteinowy","kcal":370,"p":33,"f":12,"c":30,"g":50},{"name":"Czekolada gorzka 70%","kcal":580,"p":8,"f":42,"c":35,"g":20},{"name":"Czekolada mleczna","kcal":535,"p":7,"f":30,"c":59,"g":20},{"name":"Miód","kcal":320,"p":0.3,"f":0,"c":80,"g":15},{"name":"Dżem","kcal":143,"p":0.5,"f":0.3,"c":34.5,"g":20},{"name":"Dżem morelowy","kcal":143,"p":0.5,"f":0.3,"c":34.5,"g":20},{"name":"Cukier","kcal":400,"p":0,"f":0,"c":100,"g":5},{"name":"Ketchup","kcal":100,"p":1.2,"f":0.2,"c":23,"g":20},{"name":"Majonez","kcal":680,"p":1,"f":75,"c":2,"g":15},{"name":"Musztarda","kcal":100,"p":5,"f":5,"c":6,"g":10},{"name":"Sos sojowy","kcal":60,"p":8,"f":0,"c":6,"g":15},{"name":"Pizza margherita","kcal":250,"p":11,"f":9,"c":31,"g":300},{"name":"Kebab w tortilli","kcal":215,"p":11,"f":10,"c":20,"g":400},{"name":"Pierogi ruskie","kcal":190,"p":6,"f":5,"c":30,"g":300},{"name":"Kotlet schabowy panierowany","kcal":300,"p":20,"f":18,"c":13,"g":150},{"name":"Bigos","kcal":110,"p":6,"f":7,"c":5,"g":400},{"name":"Rosół z makaronem","kcal":45,"p":3,"f":1.5,"c":5,"g":400},{"name":"Zupa pomidorowa","kcal":45,"p":1.2,"f":1.5,"c":6.5,"g":400},{"name":"Sushi maki","kcal":150,"p":5,"f":2,"c":28,"g":200},{"name":"Burger wołowy","kcal":260,"p":13,"f":13,"c":22,"g":220},{"name":"Sok pomarańczowy","kcal":45,"p":0.7,"f":0.2,"c":10,"g":250},{"name":"Cola","kcal":42,"p":0,"f":0,"c":10.6,"g":330},{"name":"Piwo jasne","kcal":43,"p":0.5,"f":0,"c":3.6,"g":500},{"name":"Wino wytrawne","kcal":70,"p":0.1,"f":0,"c":0.6,"g":150},{"name":"Mięso mielone wieprzowe","kcal":263,"p":17,"f":21,"c":0,"g":150},{"name":"Schab pieczony","kcal":200,"p":28,"f":9.5,"c":0,"g":150},{"name":"Polędwica wołowa","kcal":146,"p":21,"f":6.5,"c":0,"g":150},{"name":"Udko z kurczaka ze skórą","kcal":215,"p":17,"f":16,"c":0,"g":150},{"name":"Skrzydełka z kurczaka","kcal":203,"p":18,"f":14,"c":0,"g":150},{"name":"Wątróbka drobiowa","kcal":119,"p":17,"f":5,"c":0.7,"g":100},{"name":"Mintaj","kcal":72,"p":16,"f":0.8,"c":0,"g":150},{"name":"Tilapia","kcal":96,"p":20,"f":1.7,"c":0,"g":150},{"name":"Pstrąg","kcal":141,"p":20,"f":6.2,"c":0,"g":150},{"name":"Karp","kcal":127,"p":18,"f":5.6,"c":0,"g":150},{"name":"Karp smażony","kcal":210,"p":18,"f":13,"c":5,"g":150},{"name":"Śledź w oleju","kcal":270,"p":14,"f":23,"c":1,"g":60},{"name":"Tuńczyk w oleju","kcal":198,"p":29,"f":8,"c":0,"g":80},{"name":"Paluszki krabowe","kcal":95,"p":7,"f":1.5,"c":14,"g":50},{"name":"Szynka wieprzowa (wędlina)","kcal":120,"p":19,"f":4.5,"c":1,"g":30},{"name":"Polędwica sopocka","kcal":110,"p":20,"f":3,"c":1,"g":30},{"name":"Kiełbasa wieprzowa","kcal":290,"p":14,"f":25,"c":1.5,"g":100},{"name":"Pasztet","kcal":280,"p":11,"f":24,"c":4,"g":30},{"name":"Kefir","kcal":51,"p":3.4,"f":2,"c":4.7,"g":250},{"name":"Maślanka","kcal":38,"p":3.3,"f":0.5,"c":4.7,"g":250},{"name":"Mleko 0,5%","kcal":37,"p":3.4,"f":0.5,"c":4.9,"g":250},{"name":"Śmietana 12%","kcal":133,"p":2.7,"f":12,"c":3.9,"g":30},{"name":"Ser camembert","kcal":300,"p":20,"f":24,"c":0.5,"g":30},{"name":"Mozzarella light","kcal":165,"p":20,"f":9,"c":1.5,"g":60},{"name":"Serek wiejski lekki","kcal":72,"p":11,"f":2.5,"c":2,"g":200},{"name":"Odżywka białkowa WPI","kcal":370,"p":88,"f":1,"c":2,"g":30},{"name":"Kazeina","kcal":360,"p":80,"f":1.5,"c":5,"g":30},{"name":"Kasza jęczmienna pęczak sucha","kcal":330,"p":9,"f":1.6,"c":68,"g":60},{"name":"Kasza jęczmienna pęczak ugotowana","kcal":123,"p":2.3,"f":0.4,"c":28.2,"g":150},{"name":"Kasza kuskus sucha","kcal":376,"p":12.8,"f":0.6,"c":77,"g":60},{"name":"Kasza kuskus ugotowana","kcal":112,"p":3.8,"f":0.2,"c":23.2,"g":150},{"name":"Kasza gryczana ugotowana","kcal":92,"p":3.4,"f":0.6,"c":20,"g":150},{"name":"Kasza jaglana ugotowana","kcal":119,"p":3.5,"f":1,"c":23.7,"g":150},{"name":"Komosa ryżowa sucha","kcal":368,"p":14,"f":6,"c":64,"g":60},{"name":"Ryż brązowy suchy","kcal":365,"p":7.5,"f":2.7,"c":76,"g":60},{"name":"Bułka grahamka","kcal":250,"p":9,"f":2.5,"c":47,"g":60},{"name":"Chleb tostowy","kcal":265,"p":8,"f":3.5,"c":49,"g":25},{"name":"Pieczywo chrupkie","kcal":350,"p":10,"f":2,"c":67,"g":10},{"name":"Mąka pszenna","kcal":340,"p":10,"f":1.2,"c":72,"g":30},{"name":"Granola","kcal":450,"p":10,"f":17,"c":62,"g":50},{"name":"Ogórek kiszony","kcal":12,"p":0.7,"f":0.1,"c":2.2,"g":60},{"name":"Kapusta kiszona","kcal":19,"p":1.1,"f":0.2,"c":3.4,"g":100},{"name":"Kapusta biała","kcal":25,"p":1.3,"f":0.1,"c":5.8,"g":100},{"name":"Burak","kcal":43,"p":1.6,"f":0.2,"c":9.6,"g":100},{"name":"Rzodkiewka","kcal":16,"p":0.7,"f":0.1,"c":3.4,"g":50},{"name":"Czosnek","kcal":149,"p":6.4,"f":0.5,"c":33,"g":5},{"name":"Papryka zielona","kcal":20,"p":0.9,"f":0.2,"c":4.6,"g":150},{"name":"Seler korzeniowy","kcal":42,"p":1.5,"f":0.3,"c":9.2,"g":100},{"name":"Por","kcal":61,"p":1.5,"f":0.3,"c":14,"g":100},{"name":"Brukselka","kcal":43,"p":3.4,"f":0.3,"c":9,"g":100},{"name":"Szparagi","kcal":20,"p":2.2,"f":0.1,"c":3.9,"g":100},{"name":"Rukola","kcal":25,"p":2.6,"f":0.7,"c":3.7,"g":30},{"name":"Mieszanka warzyw mrożona","kcal":45,"p":2.5,"f":0.4,"c":7,"g":200},{"name":"Fasola biała z puszki","kcal":100,"p":7,"f":0.5,"c":15,"g":120},{"name":"Pomidory z puszki","kcal":22,"p":1.1,"f":0.2,"c":3.7,"g":200},{"name":"Oliwki","kcal":145,"p":1,"f":15,"c":4,"g":30},{"name":"Ananas","kcal":50,"p":0.5,"f":0.1,"c":13,"g":150},{"name":"Mango","kcal":60,"p":0.8,"f":0.4,"c":15,"g":150},{"name":"Śliwki","kcal":46,"p":0.7,"f":0.3,"c":11.4,"g":100},{"name":"Brzoskwinia","kcal":39,"p":0.9,"f":0.3,"c":9.5,"g":150},{"name":"Grejpfrut","kcal":42,"p":0.8,"f":0.1,"c":10.7,"g":250},{"name":"Cytryna","kcal":29,"p":1.1,"f":0.3,"c":9.3,"g":60},{"name":"Wiśnie","kcal":50,"p":1,"f":0.3,"c":12,"g":100},{"name":"Granat","kcal":83,"p":1.7,"f":1.2,"c":18.7,"g":150},{"name":"Morele suszone","kcal":241,"p":3.4,"f":0.5,"c":63,"g":30},{"name":"Śliwki suszone","kcal":240,"p":2.2,"f":0.4,"c":64,"g":30},{"name":"Żurawina suszona","kcal":325,"p":0.1,"f":1.4,"c":82,"g":20},{"name":"Pestki dyni","kcal":559,"p":30,"f":49,"c":11,"g":20},{"name":"Słonecznik łuskany","kcal":584,"p":21,"f":51,"c":20,"g":20},{"name":"Siemię lniane","kcal":534,"p":18,"f":42,"c":29,"g":10},{"name":"Orzechy laskowe","kcal":628,"p":15,"f":61,"c":17,"g":30},{"name":"Pistacje","kcal":560,"p":20,"f":45,"c":28,"g":30},{"name":"Wiórki kokosowe","kcal":660,"p":7,"f":65,"c":24,"g":10},{"name":"Gołąbki w sosie pomidorowym","kcal":120,"p":6,"f":6,"c":10,"g":300},{"name":"Placki ziemniaczane","kcal":220,"p":4,"f":12,"c":25,"g":250},{"name":"Naleśniki z serem","kcal":190,"p":8,"f":6,"c":26,"g":200},{"name":"Pierogi z mięsem","kcal":210,"p":10,"f":7,"c":27,"g":300},{"name":"Barszcz czerwony","kcal":20,"p":0.5,"f":0.2,"c":4,"g":250},{"name":"Żurek z kiełbasą i jajkiem","kcal":75,"p":3.5,"f":4.5,"c":5,"g":400},{"name":"Gulasz wołowy","kcal":115,"p":12,"f":5.2,"c":5,"g":300},{"name":"Spaghetti bolognese","kcal":150,"p":7,"f":5,"c":19,"g":350},{"name":"Kurczak z ryżem i warzywami","kcal":130,"p":10,"f":3,"c":16,"g":400},{"name":"Sałatka jarzynowa","kcal":160,"p":2.5,"f":12,"c":10,"g":150},{"name":"Ryba po grecku","kcal":120,"p":9,"f":6,"c":8,"g":200},{"name":"Jajecznica na maśle","kcal":190,"p":12,"f":15,"c":1,"g":150},{"name":"Owsianka na mleku","kcal":100,"p":4,"f":3,"c":14,"g":300},{"name":"Frytki smażone","kcal":312,"p":3.4,"f":15,"c":41,"g":150},{"name":"Nuggetsy z kurczaka","kcal":296,"p":15,"f":18,"c":16,"g":110},{"name":"Lody śmietankowe","kcal":207,"p":3.5,"f":11,"c":24,"g":100},{"name":"Ciastka maślane","kcal":480,"p":6,"f":20,"c":68,"g":20},{"name":"Chipsy ziemniaczane","kcal":536,"p":6.5,"f":34,"c":50,"g":30},{"name":"Żelki","kcal":340,"p":6,"f":0,"c":79,"g":25},{"name":"Paluszki słone","kcal":380,"p":10,"f":4,"c":74,"g":30},{"name":"Groszek ptysiowy","kcal":530,"p":15,"f":32,"c":43,"g":10},{"name":"Baton czekoladowy","kcal":488,"p":8,"f":24,"c":59,"g":50},{"name":"Sernik","kcal":300,"p":8,"f":17,"c":28,"g":120},{"name":"Makowiec","kcal":380,"p":7,"f":15,"c":52,"g":80},{"name":"Pierniki","kcal":400,"p":5,"f":8,"c":72,"g":30},{"name":"Napój energetyczny","kcal":45,"p":0,"f":0,"c":11,"g":250},{"name":"Napój izotoniczny","kcal":25,"p":0,"f":0,"c":6,"g":500},{"name":"Cola zero","kcal":0.3,"p":0,"f":0,"c":0,"g":330},{"name":"Sok jabłkowy","kcal":46,"p":0.1,"f":0.1,"c":11,"g":250},{"name":"Wódka","kcal":231,"p":0,"f":0,"c":0,"g":50},{"name":"Kawa czarna","kcal":2,"p":0.1,"f":0,"c":0,"g":250},{"name":"Kawa z mlekiem","kcal":25,"p":1.5,"f":1,"c":2.5,"g":250},{"name":"Bułka wieloziarnista","kcal":275,"p":10,"f":5.5,"c":45,"g":75},{"name":"Bułka z ziarnami","kcal":300,"p":11,"f":9,"c":42,"g":80},{"name":"Bułka mleczna","kcal":310,"p":8.5,"f":7,"c":53,"g":50},{"name":"Bułka poznańska","kcal":265,"p":8.5,"f":1.5,"c":54,"g":80},{"name":"Ciabatta","kcal":256,"p":7.6,"f":3.5,"c":47,"g":80},{"name":"Bagietka czosnkowa","kcal":318,"p":7.5,"f":12,"c":45,"g":60},{"name":"Chleb bezglutenowy","kcal":230,"p":4,"f":4.5,"c":42,"g":35},{"name":"Chleb pita","kcal":250,"p":8.4,"f":1,"c":51,"g":60},{"name":"Drożdżówka","kcal":325,"p":6.8,"f":9.5,"c":53,"g":90},{"name":"Drożdżówka z makiem","kcal":330,"p":7.5,"f":11,"c":50,"g":100},{"name":"Pączek z nadzieniem","kcal":370,"p":6.5,"f":16,"c":50,"g":70},{"name":"Croissant z nadzieniem","kcal":410,"p":6.2,"f":21,"c":49,"g":70},{"name":"Rogal z nadzieniem kakaowym","kcal":410,"p":6.2,"f":21,"c":49,"g":60},{"name":"Ciasto do pizzy","kcal":265,"p":7,"f":5,"c":48,"g":100},{"name":"Ciasto francuskie","kcal":375,"p":5.2,"f":24,"c":34,"g":60},{"name":"Budyń w proszku","kcal":365,"p":1,"f":0.5,"c":89,"g":40},{"name":"Kisiel w proszku","kcal":365,"p":0,"f":0,"c":91,"g":30},{"name":"Galaretka w proszku","kcal":375,"p":10,"f":0,"c":83,"g":20},{"name":"Kisiel gotowy","kcal":57,"p":0,"f":0,"c":14,"g":200},{"name":"Cukier wanilinowy","kcal":398,"p":0,"f":0,"c":99,"g":8},{"name":"Erytrytol","kcal":0,"p":0,"f":0,"c":0,"g":5},{"name":"Ksylitol","kcal":240,"p":0,"f":0,"c":100,"g":5},{"name":"Drożdże świeże","kcal":100,"p":11,"f":1.5,"c":10,"g":10},{"name":"Drożdże suszone","kcal":325,"p":40,"f":7,"c":24,"g":7},{"name":"Zioła prowansalskie","kcal":270,"p":9,"f":6,"c":45,"g":2},{"name":"Ryż jaśminowy suchy","kcal":349,"p":7,"f":0.7,"c":78,"g":50},{"name":"Ryż jaśminowy ugotowany","kcal":130,"p":2.7,"f":0.3,"c":28.2,"g":150},{"name":"Ryż paraboliczny suchy","kcal":349,"p":7.5,"f":0.8,"c":77,"g":50},{"name":"Ryż paraboliczny ugotowany","kcal":123,"p":2.9,"f":0.4,"c":26.1,"g":150},{"name":"Makaron świderki suchy","kcal":354,"p":12,"f":1.5,"c":72,"g":100},{"name":"Gnocchi","kcal":157,"p":4.2,"f":0.5,"c":34,"g":250},{"name":"Racuchy","kcal":230,"p":5.6,"f":7.2,"c":36,"g":150},{"name":"Pizza salami","kcal":238,"p":10,"f":8.5,"c":30,"g":300},{"name":"Pizza cztery sery","kcal":255,"p":12,"f":10,"c":29,"g":300},{"name":"Pizza hawajska","kcal":205,"p":9,"f":6,"c":29,"g":300},{"name":"Zapiekanka","kcal":220,"p":9,"f":7,"c":30,"g":200},{"name":"Hot dog z parówką","kcal":260,"p":9.5,"f":13,"c":26,"g":150},{"name":"Kanapka z kurczakiem","kcal":240,"p":11.5,"f":10,"c":26,"g":150},{"name":"Wrap z kurczakiem","kcal":215,"p":10.3,"f":9,"c":23,"g":200},{"name":"Sałatka z kurczakiem","kcal":145,"p":6.5,"f":9.5,"c":8,"g":300},{"name":"Sushi zestaw","kcal":150,"p":5,"f":3.5,"c":24.5,"g":250},{"name":"Paluszki rybne","kcal":190,"p":12,"f":9,"c":15,"g":100},{"name":"Kiełbasa śląska","kcal":242,"p":15,"f":19.5,"c":1.5,"g":120},{"name":"Kiełbasa podwawelska","kcal":240,"p":15,"f":19,"c":1.7,"g":60},{"name":"Kiełbasa krakowska","kcal":185,"p":26,"f":8.5,"c":1,"g":30},{"name":"Kiełbasa żywiecka","kcal":215,"p":23,"f":13,"c":1,"g":30},{"name":"Kiełbasa biała","kcal":248,"p":14.5,"f":20.5,"c":1,"g":100},{"name":"Kabanosy drobiowe","kcal":435,"p":26,"f":35,"c":4,"g":30},{"name":"Parówki drobiowe","kcal":205,"p":14.5,"f":15.5,"c":1.8,"g":100},{"name":"Frankfurterki","kcal":250,"p":16.8,"f":20,"c":0.8,"g":50},{"name":"Kaszanka","kcal":190,"p":9.3,"f":11.5,"c":12,"g":150},{"name":"Salceson","kcal":200,"p":15.5,"f":15,"c":1.5,"g":40},{"name":"Mortadela","kcal":240,"p":13.5,"f":19.5,"c":2.2,"g":30},{"name":"Metka","kcal":290,"p":13.5,"f":26,"c":0.8,"g":30},{"name":"Mielonka","kcal":200,"p":12,"f":16,"c":2.5,"g":40},{"name":"Szynka","kcal":115,"p":19,"f":4,"c":1,"g":30},{"name":"Szynka konserwowa","kcal":99,"p":18.5,"f":2,"c":1.5,"g":30},{"name":"Szynka parmeńska","kcal":230,"p":27.5,"f":13,"c":0.5,"g":20},{"name":"Mięso mielone drobiowe","kcal":130,"p":19.5,"f":5.7,"c":0.3,"g":100},{"name":"Pstrąg wędzony","kcal":190,"p":20.5,"f":12,"c":0,"g":75},{"name":"Szprot wędzony w oleju","kcal":325,"p":16.5,"f":29,"c":0,"g":60},{"name":"Serek homogenizowany waniliowy","kcal":121,"p":7.2,"f":4.5,"c":13,"g":150},{"name":"Serek homogenizowany naturalny","kcal":112,"p":7.6,"f":7.3,"c":3.7,"g":150},{"name":"Serek kanapkowy","kcal":250,"p":7,"f":23,"c":4,"g":25},{"name":"Serek topiony","kcal":225,"p":12,"f":17,"c":6,"g":25},{"name":"Mascarpone","kcal":394,"p":4,"f":40,"c":4.5,"g":30},{"name":"Twaróg tłusty","kcal":150,"p":16,"f":8.5,"c":3.5,"g":100},{"name":"Ser cheddar","kcal":390,"p":25,"f":32,"c":0.5,"g":25},{"name":"Ser edamski","kcal":338,"p":26,"f":26,"c":0,"g":25},{"name":"Ser królewski","kcal":350,"p":26,"f":27,"c":0.5,"g":25},{"name":"Ser dojrzewający","kcal":355,"p":26,"f":28,"c":0,"g":25},{"name":"Ser sałatkowy","kcal":205,"p":12.5,"f":16,"c":2.5,"g":50},{"name":"Ser halloumi","kcal":317,"p":21,"f":25,"c":2,"g":50},{"name":"Skyr waniliowy","kcal":79,"p":9,"f":0.4,"c":10,"g":150},{"name":"Skyr owocowy","kcal":78,"p":8.8,"f":0.3,"c":10,"g":150},{"name":"Skyr pitny","kcal":66,"p":7.5,"f":0.4,"c":8,"g":330},{"name":"Jogurt pitny owocowy","kcal":68,"p":3,"f":1.6,"c":10.3,"g":250},{"name":"Pudding proteinowy","kcal":80,"p":10,"f":1.6,"c":6.5,"g":200},{"name":"Mleko bez laktozy 2%","kcal":49,"p":3.3,"f":2,"c":4.7,"g":250},{"name":"Śmietana 30%","kcal":292,"p":2.2,"f":30,"c":3.3,"g":20},{"name":"Sos czosnkowy","kcal":350,"p":1,"f":34,"c":9,"g":20},{"name":"Sos słodki chili","kcal":185,"p":0.5,"f":0.3,"c":45,"g":20},{"name":"Sos pomidorowy do makaronu","kcal":52,"p":1.6,"f":1,"c":8.4,"g":125},{"name":"Pesto zielone","kcal":400,"p":4.6,"f":39,"c":7,"g":30},{"name":"Pesto czerwone","kcal":390,"p":4.6,"f":37,"c":10,"g":30},{"name":"Koncentrat pomidorowy","kcal":99,"p":4.7,"f":0.4,"c":18.5,"g":20},{"name":"Passata pomidorowa","kcal":30,"p":1.5,"f":0.2,"c":5.5,"g":100},{"name":"Guacamole","kcal":150,"p":1.9,"f":14.5,"c":3,"g":30},{"name":"Tzatziki","kcal":115,"p":4.5,"f":8.5,"c":5,"g":50},{"name":"Ćwikła","kcal":55,"p":1.6,"f":0.1,"c":11.6,"g":50},{"name":"Ogórki konserwowe","kcal":30,"p":0.8,"f":0.1,"c":6.2,"g":50},{"name":"Papryka konserwowa","kcal":35,"p":0.8,"f":0.4,"c":6.9,"g":50},{"name":"Mix sałat","kcal":17,"p":1.5,"f":0.2,"c":1.6,"g":60},{"name":"Chłodnik z buraków","kcal":45,"p":2,"f":1.7,"c":5,"g":250},{"name":"Mus owocowy","kcal":57,"p":0.6,"f":0.2,"c":13,"g":100},{"name":"Czekolada z orzechami laskowymi","kcal":563,"p":8,"f":37,"c":49,"g":20},{"name":"Ptasie mleczko","kcal":443,"p":3.2,"f":22,"c":58,"g":30},{"name":"Biszkopty z galaretką","kcal":370,"p":4.4,"f":7.5,"c":70,"g":30},{"name":"Pierniki w czekoladzie","kcal":367,"p":5.9,"f":7.6,"c":68,"g":30},{"name":"Wafelek w czekoladzie","kcal":529,"p":5.5,"f":30.6,"c":58,"g":35},{"name":"Sezamki","kcal":508,"p":11,"f":29,"c":51,"g":27},{"name":"Orzeszki ziemne w panierce","kcal":516,"p":15,"f":31,"c":44,"g":30},{"name":"Krówki","kcal":400,"p":3,"f":8,"c":79,"g":15},{"name":"Lody rożek","kcal":290,"p":4,"f":14.5,"c":36,"g":75},{"name":"Lody na patyku","kcal":300,"p":3.6,"f":19,"c":29,"g":75},{"name":"Tofu wędzone","kcal":138,"p":14,"f":8,"c":2,"g":100},{"name":"Napój gazowany","kcal":35,"p":0,"f":0,"c":8.7,"g":330},{"name":"Napój gazowany bez cukru","kcal":1,"p":0,"f":0,"c":0,"g":330},{"name":"Napój izotoniczny bez cukru","kcal":3,"p":0,"f":0,"c":0.5,"g":500},{"name":"Napój białkowy","kcal":62,"p":10,"f":0.5,"c":4.5,"g":330},{"name":"Kawa mrożona latte","kcal":65,"p":3,"f":2,"c":8.8,"g":250},{"name":"Ice tea","kcal":19,"p":0,"f":0,"c":4.6,"g":330},{"name":"Prosecco","kcal":75,"p":0.1,"f":0,"c":2,"g":125},{"name":"Szampan bezalkoholowy","kcal":44,"p":0,"f":0,"c":10.6,"g":150},{"name":"Koniak","kcal":235,"p":0,"f":0,"c":0.1,"g":40},{"name":"Tequila","kcal":231,"p":0,"f":0,"c":0,"g":40},{"name":"Likier ziołowy","kcal":250,"p":0,"f":0,"c":13,"g":40},{"name":"Likier kokosowy","kcal":200,"p":0,"f":0,"c":22,"g":40},{"name":"Cydr","kcal":45,"p":0,"f":0,"c":4,"g":400},{"name":"Woda niegazowana","kcal":0,"p":0,"f":0,"c":0,"g":250},{"name":"Woda gazowana","kcal":0,"p":0,"f":0,"c":0,"g":250},{"name":"Woda mineralna","kcal":0,"p":0,"f":0,"c":0,"g":250},{"name":"Zioła włoskie","kcal":270,"p":10,"f":6,"c":44,"g":2},{"name":"Papryka ostra mielona","kcal":290,"p":13,"f":13,"c":30,"g":2},{"name":"Kmin rzymski (kumin)","kcal":375,"p":17.8,"f":22.3,"c":33.7,"g":2},{"name":"Pieprz ziołowy","kcal":300,"p":12,"f":8,"c":45,"g":1},{"name":"Imbir suszony mielony","kcal":335,"p":9,"f":4.2,"c":67,"g":2},{"name":"Rogal świętomarciński","kcal":400,"p":6.5,"f":18,"c":53,"g":150},{"name":"Porcja rosołowa z kurczaka","kcal":190,"p":16,"f":14,"c":0,"g":150},{"name":"Łapki z kurczaka","kcal":215,"p":19.4,"f":14.6,"c":0.2,"g":100},{"name":"Golonka z indyka","kcal":140,"p":19.5,"f":6.5,"c":0,"g":200},{"name":"Kaczka tuszka","kcal":300,"p":13,"f":27.5,"c":0,"g":150},{"name":"Medaliony z kurczaka","kcal":112,"p":22,"f":2.5,"c":0.3,"g":150},{"name":"Polędwiczki z indyka","kcal":108,"p":24,"f":1.2,"c":0,"g":150},{"name":"Mięso garmażeryjne","kcal":260,"p":15,"f":22,"c":0.5,"g":100},{"name":"Halibut wędzony","kcal":190,"p":18,"f":13,"c":0,"g":75},{"name":"Kawior z łososia","kcal":215,"p":25,"f":11.5,"c":2.5,"g":15},{"name":"Guanciale","kcal":655,"p":8,"f":69,"c":0,"g":20},{"name":"Tost z szynką i serem","kcal":250,"p":13,"f":11,"c":25,"g":120},{"name":"Bułka z dynią","kcal":290,"p":11,"f":8,"c":43,"g":80},{"name":"Bułka kukurydziana","kcal":280,"p":9,"f":5,"c":49,"g":70},{"name":"Bułka ziemniaczana","kcal":275,"p":8.5,"f":5,"c":49,"g":70},{"name":"Bułki do hot dogów","kcal":280,"p":8.5,"f":4.5,"c":51,"g":60},{"name":"Półbagietka","kcal":265,"p":8.5,"f":1.8,"c":53,"g":110},{"name":"Cebularz","kcal":265,"p":8,"f":6.5,"c":43,"g":120},{"name":"Croissant z czekoladą","kcal":420,"p":7,"f":23,"c":46,"g":80},{"name":"Croissant z szynką i serem","kcal":310,"p":10,"f":18,"c":27,"g":100},{"name":"Pasztecik z pieczarkami","kcal":260,"p":6.5,"f":12,"c":31,"g":100},{"name":"Burek ze szpinakiem","kcal":240,"p":7,"f":12,"c":26,"g":150},{"name":"Pizzerka z kurczakiem","kcal":235,"p":11,"f":8,"c":30,"g":130},{"name":"Rożek z jabłkiem","kcal":280,"p":4,"f":12,"c":39,"g":95},{"name":"Ptysie z kremem","kcal":300,"p":5,"f":19,"c":27,"g":50},{"name":"Ekler z kremem","kcal":280,"p":5.5,"f":15,"c":31,"g":70},{"name":"Ciastko z jabłkiem","kcal":290,"p":4,"f":12,"c":42,"g":80},{"name":"Kulki daktylowe","kcal":390,"p":6,"f":14,"c":58,"g":15},{"name":"Czekoladowe krążki","kcal":520,"p":6,"f":29,"c":58,"g":20},{"name":"Żelki kwaśne","kcal":345,"p":3,"f":0.2,"c":82,"g":25},{"name":"Cukierki w czekoladzie","kcal":500,"p":5,"f":26,"c":61,"g":12},{"name":"Napój mleczny z melonem","kcal":60,"p":2.8,"f":1.2,"c":9.5,"g":250},{"name":"Oranżada","kcal":28,"p":0,"f":0,"c":7,"g":330},{"name":"Napój typu cola ziołowa","kcal":33,"p":0,"f":0,"c":8,"g":330},{"name":"Piwo smakowe","kcal":45,"p":0.2,"f":0,"c":7,"g":500},{"name":"Wódka smakowa","kcal":200,"p":0,"f":0,"c":12,"g":40},{"name":"Lody świderek","kcal":200,"p":3.5,"f":10,"c":24,"g":80},{"name":"Lody w wafelku kanapka","kcal":250,"p":4,"f":10,"c":36,"g":60},{"name":"Ser zakopiański","kcal":350,"p":25,"f":27.5,"c":0,"g":25},{"name":"Ser bawarski","kcal":370,"p":24,"f":30,"c":0.5,"g":25},{"name":"Ser na grill","kcal":320,"p":21,"f":26,"c":1,"g":80},{"name":"Ser śmietankowy","kcal":362,"p":23,"f":30,"c":0,"g":25},{"name":"Ser triple creme","kcal":400,"p":12,"f":39,"c":1,"g":30},{"name":"Serek kozi","kcal":230,"p":13,"f":19,"c":2,"g":25},{"name":"Śmietanka 30%","kcal":292,"p":2.2,"f":30,"c":3.3,"g":20},{"name":"Mleko 1,5%","kcal":44,"p":3.3,"f":1.5,"c":4.8,"g":250},{"name":"Skrobia ziemniaczana","kcal":343,"p":0.5,"f":0.1,"c":85,"g":10},{"name":"Ocet ryżowy","kcal":30,"p":0.2,"f":0,"c":5,"g":10},{"name":"Mirin","kcal":230,"p":0.2,"f":0,"c":44,"g":15},{"name":"Włoszczyzna","kcal":40,"p":1.4,"f":0.3,"c":7.5,"g":100},{"name":"Cukinia zielona","kcal":17,"p":1.2,"f":0.3,"c":3.1,"g":150},{"name":"Kawa zbożowa z dodatkami","kcal":380,"p":3,"f":3,"c":85,"g":10},{"name":"Makaron warzywny suchy","kcal":350,"p":13,"f":1.5,"c":70,"g":100},{"name":"Pinsa","kcal":250,"p":7.5,"f":4,"c":46,"g":150},{"name":"Sałatka warzywna z jajkiem","kcal":110,"p":5,"f":7.5,"c":5,"g":250},{"name":"Rollo kebab","kcal":230,"p":10,"f":11,"c":22,"g":300},{"name":"Pieprz","kcal":255,"p":10.4,"f":3.3,"c":39,"g":1},{"name":"Chleb słonecznikowy","kcal":275,"p":9.5,"f":8,"c":41,"g":40},{"name":"Bułka fitness","kcal":275,"p":10,"f":5,"c":46,"g":70},{"name":"Bułka gryczana","kcal":260,"p":9,"f":3,"c":49,"g":80},{"name":"Zioła świeże w doniczce","kcal":40,"p":3,"f":0.7,"c":5,"g":5},{"name":"Liście alg nori","kcal":300,"p":38,"f":3,"c":30,"g":3},{"name":"Sałata chrupka","kcal":14,"p":1.2,"f":0.2,"c":1.4,"g":60},{"name":"Podroby drobiowe","kcal":130,"p":18,"f":6,"c":0.5,"g":150},{"name":"Śmietanka 12%","kcal":133,"p":2.8,"f":12,"c":4,"g":20},{"name":"Pomelo","kcal":38,"p":0.8,"f":0,"c":9.6,"g":200},{"name":"Kumkwat","kcal":71,"p":1.9,"f":0.9,"c":15.9,"g":60},{"name":"Miechunka (physalis)","kcal":53,"p":1.9,"f":0.7,"c":11.2,"g":50},{"name":"Rzeżucha","kcal":32,"p":2.6,"f":0.7,"c":5.5,"g":10},{"name":"Skorzonera","kcal":82,"p":3.3,"f":0.2,"c":18.6,"g":150},{"name":"Patison","kcal":18,"p":1.2,"f":0.2,"c":3.8,"g":150},{"name":"Dynia hokkaido","kcal":40,"p":2,"f":0.5,"c":8.7,"g":200},{"name":"Kabaczek","kcal":17,"p":1.2,"f":0.3,"c":3.1,"g":200},{"name":"Pomidor malinowy","kcal":18,"p":0.9,"f":0.2,"c":3.9,"g":200},{"name":"Pomidorki koktajlowe","kcal":18,"p":0.9,"f":0.2,"c":3.9,"g":100},{"name":"Cebula czerwona","kcal":40,"p":1.1,"f":0.1,"c":9.3,"g":60},{"name":"Ogórek gruntowy","kcal":15,"p":0.7,"f":0.1,"c":3.6,"g":80},{"name":"Ogórek małosolny","kcal":12,"p":0.7,"f":0.1,"c":2.2,"g":80},{"name":"Śliwki węgierki","kcal":46,"p":0.7,"f":0.3,"c":11.4,"g":100},{"name":"Młoda kapusta","kcal":25,"p":1.3,"f":0.1,"c":5.8,"g":150},{"name":"Kotlet sojowy suchy","kcal":321,"p":49,"f":1.4,"c":20,"g":25},{"name":"Zupa ogórkowa","kcal":35,"p":0.8,"f":1.5,"c":4.9,"g":350},{"name":"Zupa pomidorowa z ryżem","kcal":39,"p":1.2,"f":1.3,"c":5.8,"g":350},{"name":"Krupnik","kcal":48,"p":3.1,"f":0.9,"c":7,"g":350},{"name":"Kapuśniak","kcal":34,"p":1.1,"f":1.7,"c":3.6,"g":350},{"name":"Grochówka","kcal":95,"p":4.5,"f":4.4,"c":9.9,"g":350},{"name":"Fasolówka","kcal":73,"p":3.9,"f":2.1,"c":10.2,"g":350},{"name":"Zupa jarzynowa","kcal":33,"p":1,"f":1.2,"c":4.9,"g":350},{"name":"Zupa grzybowa","kcal":48,"p":1.4,"f":1.9,"c":6.8,"g":350},{"name":"Zupa szczawiowa","kcal":29,"p":0.9,"f":1.3,"c":3.6,"g":350},{"name":"Zupa brokułowa (krem)","kcal":37,"p":1.3,"f":1.7,"c":4.7,"g":350},{"name":"Krem z dyni","kcal":39,"p":0.8,"f":2.1,"c":5,"g":350},{"name":"Krem z cukinii","kcal":33,"p":1,"f":1.6,"c":4,"g":350},{"name":"Krem z pora","kcal":47,"p":1,"f":1.9,"c":6.9,"g":350},{"name":"Krem z marchewki","kcal":45,"p":0.8,"f":2.2,"c":6,"g":350},{"name":"Krem z buraków","kcal":42,"p":1.1,"f":1.7,"c":6,"g":350},{"name":"Krem z białych warzyw","kcal":37,"p":1,"f":1.7,"c":4.9,"g":350},{"name":"Krem z zielonego groszku","kcal":50,"p":2.1,"f":1.6,"c":7,"g":350},{"name":"Krem z batatów","kcal":59,"p":1,"f":2.3,"c":9.1,"g":350},{"name":"Krem z selera","kcal":42,"p":1,"f":1.8,"c":5.8,"g":350},{"name":"Krem ze szpinaku","kcal":39,"p":1.4,"f":1.9,"c":4.6,"g":350},{"name":"Krem ze szparagów","kcal":35,"p":1.3,"f":1.7,"c":4.3,"g":350},{"name":"Krem z papryki","kcal":33,"p":0.8,"f":1.5,"c":4.7,"g":350},{"name":"Krem z kukurydzy","kcal":47,"p":1.3,"f":1.8,"c":7.4,"g":350},{"name":"Zupa miso","kcal":19,"p":1.7,"f":0.8,"c":1.6,"g":300},{"name":"Zupa cebulowa","kcal":69,"p":3,"f":3.4,"c":6.7,"g":350},{"name":"Zupa gulaszowa","kcal":57,"p":4.5,"f":2.2,"c":5,"g":350},{"name":"Zupa koperkowa","kcal":37,"p":1.2,"f":1.6,"c":4.5,"g":350},{"name":"Zupa kalafiorowa","kcal":33,"p":1.2,"f":1.5,"c":3.9,"g":350},{"name":"Barszcz ukraiński","kcal":36,"p":1.4,"f":0.8,"c":6.1,"g":350},{"name":"Chłodnik litewski","kcal":52,"p":3.4,"f":2.1,"c":5.1,"g":300},{"name":"Flaki wołowe (zupa)","kcal":55,"p":5.9,"f":2.5,"c":1.9,"g":350},{"name":"Zupa ziemniaczana","kcal":46,"p":1.2,"f":2.2,"c":5.6,"g":350},{"name":"Kotlet mielony","kcal":269,"p":17.8,"f":17.8,"c":8.4,"g":120},{"name":"Kotlet de volaille","kcal":302,"p":20.4,"f":19,"c":12,"g":150},{"name":"Kotlet z piersi kurczaka panierowany","kcal":242,"p":22.4,"f":11.2,"c":12.1,"g":150},{"name":"Schab pieczony ze śliwką","kcal":220,"p":25.7,"f":9.2,"c":7.6,"g":150},{"name":"Karkówka pieczona","kcal":258,"p":21.7,"f":17.9,"c":1.2,"g":150},{"name":"Pieczeń wieprzowa","kcal":283,"p":21.4,"f":20.8,"c":1.2,"g":150},{"name":"Wieprzowina pieczona","kcal":282,"p":26.3,"f":18.9,"c":0,"g":150},{"name":"Wieprzowina duszona","kcal":192,"p":17.1,"f":12.6,"c":1.5,"g":180},{"name":"Pieczeń wołowa w sosie","kcal":124,"p":14,"f":5.6,"c":3.8,"g":180},{"name":"Zrazy wołowe zawijane","kcal":149,"p":17,"f":7.5,"c":3.2,"g":200},{"name":"Pulpety w sosie pomidorowym","kcal":155,"p":8.4,"f":10.2,"c":7.1,"g":250},{"name":"Klopsiki w sosie koperkowym","kcal":173,"p":9.7,"f":12.1,"c":5.9,"g":250},{"name":"Gulasz wieprzowy","kcal":159,"p":9.6,"f":11.4,"c":4.3,"g":250},{"name":"Strogonow wołowy","kcal":115,"p":12,"f":6.1,"c":3,"g":250},{"name":"Leczo","kcal":91,"p":3,"f":6.7,"c":5.1,"g":300},{"name":"Leczo bez kiełbasy","kcal":48,"p":1.3,"f":2.5,"c":5.8,"g":300},{"name":"Kurczak w sosie śmietanowym","kcal":134,"p":15.2,"f":6.6,"c":3.5,"g":250},{"name":"Kurczak curry z ryżem","kcal":156,"p":8.9,"f":7.2,"c":14.1,"g":350},{"name":"Udko pieczone z ziemniakami","kcal":223,"p":12.1,"f":14.1,"c":11.7,"g":400},{"name":"Kurczak pieczony (cały)","kcal":245,"p":27,"f":14.5,"c":0,"g":200},{"name":"Wątróbka smażona z cebulą","kcal":168,"p":14.8,"f":9.1,"c":6.1,"g":200},{"name":"Żeberka pieczone w miodzie","kcal":389,"p":20.5,"f":30.4,"c":6.9,"g":250},{"name":"Golonka pieczona","kcal":242,"p":28.1,"f":13.5,"c":0,"g":350},{"name":"Kaszanka smażona z cebulą","kcal":300,"p":11.3,"f":26.2,"c":4.4,"g":200},{"name":"Ryba smażona w panierce","kcal":215,"p":18.1,"f":10.6,"c":11,"g":150},{"name":"Łosoś pieczony z warzywami","kcal":145,"p":10.4,"f":9.5,"c":5,"g":350},{"name":"Śledź w śmietanie","kcal":189,"p":7.9,"f":13.5,"c":8.6,"g":150},{"name":"Śledź w oleju z cebulą","kcal":329,"p":9.7,"f":28.7,"c":8,"g":100},{"name":"Ryba po grecku z dorsza","kcal":107,"p":8.7,"f":4.8,"c":7.6,"g":200},{"name":"Pierogi z kapustą i grzybami","kcal":148,"p":3.9,"f":3,"c":26.6,"g":300},{"name":"Pierogi z serem na słodko","kcal":196,"p":10.8,"f":2.5,"c":32.2,"g":250},{"name":"Pierogi z jagodami","kcal":162,"p":3.7,"f":2.2,"c":32.4,"g":250},{"name":"Pierogi leniwe","kcal":191,"p":13.4,"f":6.5,"c":19.3,"g":250},{"name":"Uszka z grzybami","kcal":174,"p":5.1,"f":3,"c":32.9,"g":150},{"name":"Kopytka","kcal":145,"p":4,"f":0.7,"c":30.7,"g":250},{"name":"Kluski śląskie","kcal":140,"p":2.7,"f":0.1,"c":32.6,"g":250},{"name":"Pyzy z mięsem","kcal":159,"p":6,"f":4.8,"c":23.1,"g":250},{"name":"Knedle ze śliwkami","kcal":138,"p":3.1,"f":2.2,"c":26.9,"g":250},{"name":"Kluski na parze","kcal":258,"p":7.7,"f":4.8,"c":45.9,"g":200},{"name":"Łazanki z kapustą","kcal":113,"p":3.8,"f":4.5,"c":14.4,"g":350},{"name":"Makaron z serem i cukrem","kcal":168,"p":8.6,"f":3.6,"c":25.2,"g":300},{"name":"Makaron z truskawkami","kcal":129,"p":3.4,"f":3.3,"c":22.1,"g":300},{"name":"Ryż z jabłkami (zapiekany)","kcal":131,"p":1.6,"f":2.4,"c":26,"g":250},{"name":"Placki z cukinii","kcal":158,"p":4.4,"f":9.8,"c":14,"g":150},{"name":"Racuchy z jabłkami","kcal":235,"p":5,"f":9.9,"c":32.4,"g":150},{"name":"Placki ziemniaczane ze śmietaną","kcal":214,"p":3.8,"f":13,"c":21.4,"g":250},{"name":"Naleśniki z dżemem","kcal":162,"p":5.2,"f":4.5,"c":25.1,"g":200},{"name":"Naleśniki (same)","kcal":185,"p":7.2,"f":6.3,"c":25,"g":150},{"name":"Krokiety z kapustą i grzybami","kcal":187,"p":6.3,"f":9.2,"c":20.2,"g":200},{"name":"Krokiety z mięsem","kcal":252,"p":10.4,"f":15.2,"c":18.1,"g":200},{"name":"Gołąbki z ryżem i mięsem (bez sosu)","kcal":131,"p":6.9,"f":7.2,"c":9.7,"g":250},{"name":"Fasolka po bretońsku z kiełbasą","kcal":149,"p":8,"f":6.2,"c":15.9,"g":400},{"name":"Bigos z kiełbasą i mięsem","kcal":129,"p":6.4,"f":8.8,"c":6.4,"g":400},{"name":"Kapusta zasmażana","kcal":87,"p":2.6,"f":6,"c":5.9,"g":200},{"name":"Fasolka szparagowa z bułką tartą","kcal":92,"p":2.4,"f":4.9,"c":10.9,"g":200},{"name":"Mizeria","kcal":54,"p":1.2,"f":4.2,"c":3.7,"g":150},{"name":"Surówka z marchewki i jabłka","kcal":50,"p":0.7,"f":0.2,"c":12.3,"g":150},{"name":"Surówka z kapusty (coleslaw)","kcal":120,"p":1.3,"f":10.6,"c":5.9,"g":150},{"name":"Surówka z kiszonej kapusty","kcal":59,"p":0.9,"f":3.6,"c":6.5,"g":150},{"name":"Buraczki zasmażane","kcal":81,"p":1.9,"f":2.7,"c":13.4,"g":150},{"name":"Sałatka grecka","kcal":97,"p":2.9,"f":7.9,"c":4.5,"g":350},{"name":"Sałatka cezar z kurczakiem","kcal":173,"p":14,"f":9.6,"c":7.8,"g":350},{"name":"Sałatka z tuńczykiem i makaronem","kcal":170,"p":8.1,"f":8.7,"c":15.4,"g":300},{"name":"Sałatka z jajkiem i szczypiorkiem","kcal":205,"p":9,"f":17.1,"c":3.6,"g":150},{"name":"Pasta jajeczna","kcal":237,"p":10.5,"f":20.8,"c":1.3,"g":50},{"name":"Pasta z tuńczyka","kcal":176,"p":17.1,"f":11,"c":2.5,"g":50},{"name":"Pasta z makreli","kcal":263,"p":16.3,"f":20.8,"c":2,"g":50},{"name":"Twarożek ze szczypiorkiem","kcal":117,"p":12.3,"f":5.8,"c":3.7,"g":100},{"name":"Sałatka śledziowa (pod pierzynką)","kcal":190,"p":5.4,"f":14.2,"c":10.3,"g":200},{"name":"Sałatka makaronowa z kurczakiem","kcal":162,"p":9.4,"f":7.9,"c":13.8,"g":250},{"name":"Ziemniaki gotowane z koperkiem","kcal":104,"p":1.7,"f":2.5,"c":19.3,"g":250},{"name":"Puree ziemniaczane","kcal":103,"p":1.9,"f":3.1,"c":17.4,"g":200},{"name":"Ziemniaki opiekane","kcal":136,"p":2.5,"f":5,"c":21.3,"g":200},{"name":"Kasza gryczana z masłem","kcal":117,"p":3.3,"f":3.7,"c":19.3,"g":200},{"name":"Kasza jaglana na mleku","kcal":104,"p":4.3,"f":2.2,"c":16,"g":300},{"name":"Kasza manna na mleku","kcal":88,"p":3.9,"f":1.8,"c":13.9,"g":300},{"name":"Owsianka na wodzie z bananem","kcal":76,"p":2.1,"f":1.1,"c":14.8,"g":300},{"name":"Owsianka z jabłkiem i cynamonem","kcal":101,"p":3.5,"f":2,"c":17.4,"g":300},{"name":"Jajecznica z boczkiem","kcal":265,"p":14.4,"f":22.4,"c":0.6,"g":150},{"name":"Jajecznica ze szczypiorkiem","kcal":188,"p":12.6,"f":14.6,"c":1,"g":130},{"name":"Jajka sadzone (2 szt.)","kcal":197,"p":12.9,"f":15.6,"c":0.7,"g":100},{"name":"Omlet z warzywami","kcal":105,"p":6.6,"f":7.1,"c":3.8,"g":200},{"name":"Szakszuka","kcal":88,"p":4.6,"f":5.8,"c":4.4,"g":300},{"name":"Parówki na gorąco (2 szt.)","kcal":290,"p":10.3,"f":25.8,"c":4.2,"g":100},{"name":"Kanapka z szynką i serem","kcal":284,"p":12.8,"f":13.2,"c":27.8,"g":120},{"name":"Kanapka z twarożkiem","kcal":164,"p":10.2,"f":2.5,"c":24,"g":120},{"name":"Tost z serem","kcal":325,"p":13.5,"f":16.6,"c":29.6,"g":100},{"name":"Zapiekanka z pieczarkami","kcal":212,"p":10.3,"f":9,"c":22.9,"g":250},{"name":"Hot dog","kcal":253,"p":8.8,"f":12.7,"c":25.3,"g":150},{"name":"Pizza z szynką i pieczarkami","kcal":235,"p":11,"f":9.4,"c":26.6,"g":300},{"name":"Tortilla z kurczakiem i warzywami","kcal":168,"p":12.6,"f":6.1,"c":15.4,"g":250},{"name":"Makaron z sosem pomidorowym","kcal":125,"p":4.9,"f":1.8,"c":22.1,"g":350},{"name":"Makaron carbonara","kcal":203,"p":11.6,"f":7.9,"c":21,"g":350},{"name":"Makaron ze szpinakiem i fetą","kcal":149,"p":5.5,"f":6.3,"c":18.1,"g":300},{"name":"Makaron z kurczakiem w sosie śmietanowym","kcal":149,"p":11.3,"f":4.1,"c":16.4,"g":350},{"name":"Lasagne","kcal":151,"p":8.1,"f":7.2,"c":13.1,"g":350},{"name":"Risotto z kurczakiem","kcal":111,"p":7.1,"f":2.9,"c":13.5,"g":350},{"name":"Ryż z warzywami i jajkiem (smażony)","kcal":144,"p":4.3,"f":5.2,"c":19.8,"g":300},{"name":"Kurczak słodko-kwaśny z ryżem","kcal":135,"p":7.6,"f":2.6,"c":20,"g":350},{"name":"Chili con carne domowe","kcal":136,"p":8,"f":7.9,"c":8,"g":350},{"name":"Kebab z frytkami (talerz)","kcal":173,"p":11.3,"f":8.9,"c":11.9,"g":500},{"name":"Kebab w bułce","kcal":184,"p":14.5,"f":6.6,"c":15.8,"g":350},{"name":"Burger domowy","kcal":231,"p":15.9,"f":10.9,"c":16.4,"g":300},{"name":"Zapiekanka ziemniaczana z kiełbasą","kcal":183,"p":7,"f":11.6,"c":12.7,"g":300},{"name":"Zapiekanka makaronowa z brokułem","kcal":136,"p":7,"f":4.2,"c":18.1,"g":300},{"name":"Gofry","kcal":255,"p":7.3,"f":10.2,"c":33.5,"g":80},{"name":"Gofr z bitą śmietaną i owocami","kcal":189,"p":5.3,"f":8.9,"c":22.2,"g":150},{"name":"Szarlotka domowa","kcal":227,"p":3.2,"f":9.8,"c":32.9,"g":120},{"name":"Placek drożdżowy ze śliwkami","kcal":213,"p":4.9,"f":5.6,"c":36.2,"g":100},{"name":"Murzynek","kcal":386,"p":7.2,"f":21.1,"c":44.3,"g":80},{"name":"Babka marmurkowa","kcal":426,"p":6.6,"f":23.4,"c":48.4,"g":80},{"name":"Sernik na zimno","kcal":241,"p":13,"f":12.3,"c":19.7,"g":120},{"name":"Kisiel owocowy","kcal":46,"p":0.3,"f":0,"c":11.4,"g":250},{"name":"Budyń na mleku","kcal":103,"p":3.3,"f":3.2,"c":15.4,"g":250},{"name":"Galaretka owocowa z owocami","kcal":50,"p":1.8,"f":0.1,"c":10.9,"g":200},{"name":"Kompot z jabłek","kcal":26,"p":0.1,"f":0,"c":6.8,"g":250},{"name":"Kompot z suszu","kcal":49,"p":0.3,"f":0.1,"c":12.8,"g":250},{"name":"Koktajl bananowy na mleku","kcal":70,"p":2.6,"f":1.4,"c":12.5,"g":300},{"name":"Koktajl truskawkowy z jogurtem","kcal":56,"p":2.7,"f":1.2,"c":8.9,"g":300},{"name":"Koktajl białkowy z bananem","kcal":81,"p":7.8,"f":1.5,"c":9.8,"g":400},{"name":"Herbata z cukrem","kcal":13,"p":0,"f":0,"c":3.4,"g":250},{"name":"Kawa z mlekiem i cukrem","kcal":33,"p":1.7,"f":1,"c":4.4,"g":250},{"name":"Kakao na mleku domowe","kcal":69,"p":3.8,"f":2.3,"c":10,"g":250},{"name":"Kanapka z masłem orzechowym i bananem","kcal":235,"p":7.3,"f":8.1,"c":35.3,"g":120},{"name":"Grzanki z czosnkiem","kcal":379,"p":10,"f":16.7,"c":47.7,"g":50},{"name":"Frytki z batatów","kcal":151,"p":2.4,"f":4.9,"c":24.9,"g":150},{"name":"Warzywa na patelnię (smażone)","kcal":93,"p":3.1,"f":3.1,"c":13.2,"g":250},{"name":"Hummus z warzywami","kcal":96,"p":2.8,"f":5.7,"c":8.1,"g":200},{"name":"Pieczarki smażone z cebulą","kcal":60,"p":3.4,"f":3.6,"c":5.2,"g":150},{"name":"Kurczak z warzywami na patelni","kcal":117,"p":13.9,"f":3.5,"c":7.1,"g":300},{"name":"Indyk duszony z warzywami","kcal":87,"p":11.9,"f":2.8,"c":3.4,"g":300},{"name":"Barszcz z uszkami","kcal":57,"p":1.6,"f":0.9,"c":11,"g":330},{"name":"Kapusta z grochem","kcal":114,"p":5,"f":4.6,"c":14.1,"g":150},{"name":"Kapusta z grzybami","kcal":81,"p":1.5,"f":5.3,"c":7.6,"g":150},{"name":"Kutia","kcal":260,"p":5.6,"f":12.9,"c":33.9,"g":100},{"name":"Kluski z makiem","kcal":231,"p":5.5,"f":10.8,"c":29.9,"g":100},{"name":"Opłatek wigilijny","kcal":366,"p":10.8,"f":1.3,"c":77.6,"g":2},{"name":"Karp w galarecie","kcal":88,"p":12.4,"f":3.5,"c":0.9,"g":150},{"name":"Gołąbki z kaszą i grzybami","kcal":96,"p":2.8,"f":4.6,"c":12.6,"g":150},{"name":"Faworki (chrust)","kcal":500,"p":8.6,"f":26.8,"c":56.1,"g":15},{"name":"Mazurek kajmakowy","kcal":455,"p":7.6,"f":23.5,"c":54.5,"g":60},{"name":"Jajko faszerowane","kcal":200,"p":10.3,"f":16.7,"c":1.7,"g":60},{"name":"Tatar wołowy","kcal":136,"p":17,"f":7.1,"c":1.1,"g":120},{"name":"Koreczki (ser, szynka, oliwka)","kcal":232,"p":18.5,"f":16.6,"c":2,"g":12},{"name":"Szaszłyk z karkówki","kcal":235,"p":16.4,"f":16.9,"c":3.6,"g":200},{"name":"Grzane wino","kcal":85,"p":0.2,"f":0,"c":6,"g":200},{"name":"Tort śmietankowy","kcal":287,"p":5,"f":15,"c":32.7,"g":120},{"name":"Sos boloński","kcal":113,"p":9.3,"f":5.9,"c":5.5,"g":200},{"name":"Tost francuski","kcal":223,"p":9.2,"f":10.6,"c":22,"g":130},{"name":"Pad thai","kcal":144,"p":8.1,"f":6.1,"c":14.3,"g":350},{"name":"Kotlet sojowy panierowany","kcal":237,"p":15.6,"f":12.3,"c":14,"g":150},{"name":"Kawa latte","kcal":41,"p":2.6,"f":1.6,"c":4.1,"g":250},{"name":"Cappuccino","kcal":37,"p":2.3,"f":1.4,"c":3.8,"g":180},{"name":"Fish and chips","kcal":270,"p":9.7,"f":13.1,"c":28.1,"g":350},{"name":"Sałatka caprese","kcal":154,"p":7.8,"f":12.7,"c":2.5,"g":250},{"name":"Placek po węgiersku","kcal":189,"p":6.5,"f":12.1,"c":13.9,"g":430},{"name":"Ramen z wieprzowiną","kcal":121,"p":6.3,"f":6.5,"c":9.1,"g":550},{"name":"Pho z wołowiną","kcal":66,"p":4.5,"f":1.1,"c":9,"g":550},{"name":"Tom yum z krewetkami","kcal":41,"p":4.2,"f":1.9,"c":1.9,"g":400},{"name":"Gyros w picie","kcal":163,"p":12.5,"f":4.8,"c":16.7,"g":300},{"name":"Burrito z kurczakiem","kcal":180,"p":12.8,"f":4.8,"c":20.2,"g":380},{"name":"Quesadilla z kurczakiem","kcal":260,"p":19.8,"f":11.2,"c":19,"g":230},{"name":"Gyoza smażone","kcal":249,"p":9.6,"f":12.3,"c":24.2,"g":150},{"name":"Poke bowl z łososiem","kcal":143,"p":6.7,"f":6,"c":15.7,"g":450},{"name":"Carpaccio wołowe","kcal":229,"p":16.7,"f":17.7,"c":0.7,"g":110},{"name":"Tiramisu","kcal":283,"p":6.2,"f":19.1,"c":22.6,"g":130},{"name":"Kurczak teriyaki z ryżem","kcal":144,"p":12.8,"f":1.7,"c":18.1,"g":400},{"name":"Kurczak tikka masala z ryżem","kcal":153,"p":11.2,"f":5.9,"c":12.9,"g":450},{"name":"Stek z frytkami","kcal":253,"p":16.3,"f":12.7,"c":17.6,"g":400},{"name":"Bibimbap z wołowiną","kcal":138,"p":7.8,"f":4.9,"c":15.2,"g":450},{"name":"Sajgonki smażone","kcal":264,"p":9.1,"f":14.8,"c":23.6,"g":150},{"name":"Panna cotta","kcal":224,"p":2.1,"f":18.9,"c":11.6,"g":130},{"name":"Zupa rybna","kcal":53,"p":4.2,"f":2.5,"c":3.4,"g":350},{"name":"Paszteciki z kapustą i grzybami","kcal":238,"p":6,"f":10.3,"c":31,"g":100},{"name":"Paszteciki z mięsem","kcal":331,"p":14.5,"f":16,"c":31.8,"g":100},{"name":"Piernik (ciasto)","kcal":351,"p":6.1,"f":10.8,"c":58.1,"g":70},{"name":"Modra kapusta","kcal":96,"p":2.5,"f":5.4,"c":10.8,"g":150},{"name":"Pieczeń rzymska","kcal":219,"p":17,"f":13.4,"c":6.5,"g":150},{"name":"Tymbaliki drobiowe","kcal":78,"p":10.6,"f":2.9,"c":1.9,"g":150},{"name":"Sałatka gyros","kcal":128,"p":8.5,"f":8.1,"c":5.6,"g":200},{"name":"Ajerkoniak","kcal":240,"p":3.2,"f":4.7,"c":22.6,"g":50},{"name":"Sos pieczarkowy","kcal":90,"p":2.8,"f":7.1,"c":5,"g":80},{"name":"Sos grzybowy","kcal":109,"p":1.6,"f":8.3,"c":8,"g":80},{"name":"Sos pieczeniowy","kcal":67,"p":1.2,"f":4.7,"c":5.3,"g":80},{"name":"Sos śmietanowy","kcal":158,"p":2.1,"f":14.7,"c":4.7,"g":80},{"name":"Sos koperkowy","kcal":121,"p":1.9,"f":10.6,"c":4.8,"g":80},{"name":"Zupa mleczna z makaronem","kcal":84,"p":3.9,"f":1.7,"c":13.3,"g":350},{"name":"Spaghetti aglio e olio","kcal":212,"p":5,"f":9.5,"c":27.1,"g":300},{"name":"Makaron z pesto","kcal":194,"p":7,"f":6.7,"c":26.3,"g":300},{"name":"Risotto z grzybami","kcal":144,"p":3.7,"f":5.3,"c":19.9,"g":350},{"name":"Matcha latte","kcal":53,"p":3,"f":1.8,"c":6.3,"g":250},{"name":"Falafel w picie","kcal":221,"p":8,"f":9.3,"c":26.9,"g":320},{"name":"Tarta ze szpinakiem","kcal":228,"p":7.4,"f":15.6,"c":15.2,"g":150},{"name":"Kurczak po chińsku z ryżem","kcal":151,"p":11.2,"f":4.2,"c":16,"g":450},{"name":"Kurczak gong bao z ryżem","kcal":171,"p":12.4,"f":6,"c":16.3,"g":450},{"name":"Makaron po chińsku z kurczakiem","kcal":152,"p":10.3,"f":5.6,"c":14.7,"g":400},{"name":"Jajka po benedyktyńsku","kcal":253,"p":11.6,"f":16.9,"c":13.3,"g":250},{"name":"Nachosy z serem","kcal":324,"p":10.5,"f":15.9,"c":36.9,"g":180},{"name":"Tacos z wołowiną","kcal":199,"p":14.9,"f":9.7,"c":13,"g":200},{"name":"Pancakes","kcal":248,"p":7.8,"f":9.7,"c":32.5,"g":150},{"name":"Syrniki","kcal":222,"p":16.3,"f":9.3,"c":17.9,"g":150},{"name":"Pierogi ze szpinakiem","kcal":168,"p":6.1,"f":4.8,"c":25.5,"g":300},{"name":"Pierogi z truskawkami","kcal":153,"p":3.7,"f":2.2,"c":29.8,"g":250},{"name":"Papryka faszerowana","kcal":133,"p":6.5,"f":8,"c":8.9,"g":300},{"name":"Cukinia faszerowana","kcal":127,"p":7,"f":8,"c":7,"g":300},{"name":"Musaka","kcal":141,"p":6.5,"f":9.3,"c":8.1,"g":300},{"name":"Camembert panierowany","kcal":342,"p":18.2,"f":26.6,"c":7.5,"g":120},{"name":"Kalafior z bułką tartą","kcal":69,"p":2.2,"f":4.3,"c":6.6,"g":200},{"name":"Kuskus z warzywami","kcal":107,"p":2.5,"f":4.6,"c":14.5,"g":250},{"name":"Curry z ciecierzycy","kcal":113,"p":3.5,"f":7.1,"c":9,"g":350},{"name":"Dal z soczewicy","kcal":118,"p":5.6,"f":5.3,"c":13,"g":300},{"name":"Butter chicken","kcal":164,"p":15.8,"f":9.6,"c":3,"g":350},{"name":"Kwaśnica","kcal":48,"p":2.4,"f":2.9,"c":3.1,"g":350},{"name":"Zupa owocowa","kcal":61,"p":1,"f":1.3,"c":11.7,"g":350},{"name":"Gazpacho","kcal":55,"p":1.2,"f":3.2,"c":6.2,"g":300},{"name":"Langosz","kcal":301,"p":9.1,"f":15.8,"c":30.6,"g":250},{"name":"Sałatka owocowa","kcal":63,"p":0.8,"f":0.2,"c":16.4,"g":150},{"name":"Club sandwich","kcal":221,"p":14,"f":10.8,"c":16,"g":280},{"name":"Napoleonka","kcal":245,"p":4.1,"f":14.1,"c":25.4,"g":120},{"name":"Wuzetka","kcal":318,"p":5,"f":18.3,"c":34.3,"g":120},{"name":"Karpatka","kcal":252,"p":5.2,"f":16.5,"c":20.9,"g":120},{"name":"Beza","kcal":393,"p":5.1,"f":0.1,"c":92.9,"g":20},{"name":"Pavlova","kcal":247,"p":3,"f":12.2,"c":31.7,"g":150},{"name":"Jagodzianka","kcal":250,"p":5.9,"f":6.9,"c":41.2,"g":110},{"name":"Obwarzanek","kcal":286,"p":7.4,"f":4.4,"c":54.1,"g":100},{"name":"Drożdżówka z kruszonką","kcal":357,"p":7.8,"f":14.1,"c":49.6,"g":90},{"name":"Oponki serowe","kcal":326,"p":12.9,"f":13.9,"c":37.2,"g":50},{"name":"Tarta z owocami","kcal":222,"p":3.9,"f":10.4,"c":28.7,"g":120},{"name":"Aperol spritz","kcal":82,"p":0.1,"f":0,"c":5,"g":200},{"name":"Mojito","kcal":68,"p":0,"f":0,"c":6.7,"g":250},{"name":"Owoce mieszane","kcal":54,"p":0.7,"f":0.2,"c":13.8,"g":100},{"name":"Ciasto z owocami","kcal":275,"p":5.4,"f":12.1,"c":36.9,"g":100},{"name":"Ciasto marchewkowe","kcal":382,"p":5.7,"f":24.6,"c":35.9,"g":100},{"name":"Bakłażan faszerowany","kcal":140,"p":7.6,"f":9.9,"c":5.7,"g":300},{"name":"Pieczarki faszerowane","kcal":133,"p":9.8,"f":7.4,"c":8.3,"g":150},{"name":"Drink z wódką i colą","kcal":74,"p":0,"f":0,"c":8.8,"g":240},{"name":"Gin z tonikiem","kcal":73,"p":0,"f":0,"c":7.2,"g":250},{"name":"Whisky z colą","kcal":77,"p":0,"f":0,"c":8.9,"g":240},{"name":"Cuba libre","kcal":81,"p":0,"f":0,"c":8.3,"g":240},{"name":"Krwawa Mary","kcal":65,"p":0.6,"f":0.2,"c":2.9,"g":200},{"name":"Sex on the beach","kcal":88,"p":0.4,"f":0.1,"c":10.2,"g":250},{"name":"Kamikaze","kcal":172,"p":0.1,"f":0,"c":13,"g":120},{"name":"Long Island","kcal":91,"p":0,"f":0,"c":5.7,"g":250},{"name":"Tequila sunrise","kcal":97,"p":0.5,"f":0.1,"c":12.4,"g":240},{"name":"Sangria","kcal":85,"p":0.3,"f":0.1,"c":10.4,"g":200},{"name":"Wściekły pies","kcal":239,"p":0,"f":0,"c":21.3,"g":60},{"name":"Babka ziemniaczana","kcal":161,"p":5.1,"f":7.5,"c":18.6,"g":250},{"name":"Jajecznica z szynką","kcal":180,"p":14.3,"f":13,"c":0.8,"g":180,"szuk":1},{"name":"Jajecznica z kiełbasą","kcal":210,"p":14.2,"f":16.3,"c":1,"g":200,"szuk":1},{"name":"Gorąca czekolada","kcal":155,"p":3.6,"f":8.1,"c":16.8,"g":200,"szuk":1},{"name":"Bitki schabowe w sosie","kcal":153,"p":16,"f":7.8,"c":3.9,"g":220,"szuk":1},{"name":"Bitki wołowe w sosie","kcal":151,"p":17.2,"f":7,"c":4,"g":220,"szuk":1},{"name":"Schab w sosie","kcal":153,"p":15.5,"f":8.4,"c":3.2,"g":220,"szuk":1},{"name":"Tost z awokado","kcal":214,"p":4.1,"f":11.2,"c":25,"g":130,"szuk":1},{"name":"Tost z awokado i jajkiem","kcal":195,"p":6.7,"f":10.9,"c":18,"g":190,"szuk":1},{"name":"Makaron z tuńczykiem","kcal":134,"p":8.3,"f":2.6,"c":19.2,"g":350,"szuk":1},{"name":"Makaron z łososiem","kcal":193,"p":8.5,"f":8.8,"c":19.7,"g":350,"szuk":1},{"name":"Makaron z twarogiem","kcal":164,"p":8.5,"f":3.4,"c":24.8,"g":300,"szuk":1},{"name":"Makaron aglio e olio","kcal":206,"p":5.2,"f":8.2,"c":28.2,"g":300,"szuk":1},{"name":"Naleśniki z nutellą","kcal":264,"p":6.8,"f":11.5,"c":33.3,"g":180,"szuk":1},{"name":"Kotlet jajeczny","kcal":251,"p":13.2,"f":17.3,"c":9.8,"g":80,"szuk":1},{"name":"Szpinak z czosnkiem","kcal":102,"p":4,"f":8,"c":5.7,"g":150,"szuk":1},{"name":"Surówka z kapusty pekińskiej","kcal":70,"p":1.6,"f":5,"c":5.5,"g":150,"szuk":1},{"name":"Kotlet z kalafiora","kcal":144,"p":5,"f":7.2,"c":15.7,"g":90,"szuk":1},{"name":"Kurczak w cieście","kcal":214,"p":19.8,"f":9.9,"c":10.7,"g":180,"szuk":1},{"name":"Chińska wołowina z warzywami","kcal":122,"p":12.7,"f":5.5,"c":5.3,"g":300,"szuk":1},{"name":"Zalewajka","kcal":70,"p":2.6,"f":3.8,"c":6.3,"g":350,"szuk":1},{"name":"Zupa buraczkowa","kcal":38,"p":0.9,"f":1.6,"c":5.4,"g":350,"szuk":1},{"name":"Zupa chrzanowa","kcal":66,"p":2.9,"f":4.2,"c":4.2,"g":350,"szuk":1},{"name":"Fale Dunaju","kcal":340,"p":4.8,"f":21.6,"c":32.8,"g":120,"szuk":1},{"name":"Pleśniak","kcal":380,"p":6.1,"f":16.7,"c":52,"g":100,"szuk":1},{"name":"Ciasto 3 bit","kcal":289,"p":4,"f":16.8,"c":30.4,"g":120,"szuk":1},{"name":"Metrowiec","kcal":347,"p":5.3,"f":21.1,"c":35,"g":100,"szuk":1},{"name":"Rolada z kurczaka z pieczarkami","kcal":159,"p":21.2,"f":7.2,"c":2.2,"g":180,"szuk":1},{"name":"Szynka w cieście francuskim","kcal":284,"p":15.8,"f":17,"c":16.4,"g":150,"szuk":1},{"name":"Bułka z pieczarkami","kcal":197,"p":5.9,"f":5.9,"c":30.8,"g":130,"szuk":1},{"name":"Jabłka pieczone z miodem","kcal":128,"p":1.3,"f":4.8,"c":23,"g":180,"szuk":1},{"name":"Krewetki w maśle","kcal":180,"p":20.8,"f":10.3,"c":1.5,"g":150,"szuk":1},{"name":"Nigiri z łososiem","kcal":164,"p":9.7,"f":5.5,"c":17.7,"g":35,"szuk":1},{"name":"Sushi z łososiem i serkiem","kcal":169,"p":6.6,"f":7.9,"c":17.4,"g":240,"szuk":1},{"name":"Pierogi z bobem","kcal":152,"p":4.7,"f":3.6,"c":25.3,"g":250,"szuk":1},{"name":"Placek po zbójnicku","kcal":159,"p":7.9,"f":8.6,"c":13,"g":450,"szuk":1},{"name":"Kasza gryczana ze skwarkami","kcal":123,"p":5.9,"f":3.5,"c":18.1,"g":220,"szuk":1},{"name":"Herbata zimowa","kcal":31,"p":0.1,"f":0,"c":7.8,"g":300,"szuk":1},{"name":"Proziaki","kcal":259,"p":8.8,"f":2.3,"c":50.5,"g":80,"szuk":1},{"name":"Bliny gryczane","kcal":234,"p":8.5,"f":8.6,"c":32.1,"g":60,"szuk":1},{"name":"Zupa ogonowa","kcal":45,"p":4.6,"f":1.9,"c":2.3,"g":350,"szuk":1},{"name":"Tortilla hiszpańska","kcal":163,"p":5.9,"f":9.9,"c":13,"g":200,"szuk":1},{"name":"Enchilada","kcal":195,"p":14.9,"f":7.2,"c":16.4,"g":250,"szuk":1},{"name":"Wodzionka","kcal":62,"p":1.1,"f":2.8,"c":7.5,"g":350,"szuk":1},{"name":"Hugo spritz","kcal":79,"p":0.1,"f":0,"c":9.7,"g":200,"szuk":1},{"name":"Kiełbasa z grilla","kcal":295,"p":18.3,"f":23.8,"c":1.8,"g":120,"szuk":1},{"name":"Chinkali","kcal":197,"p":8.8,"f":7,"c":24.1,"g":80,"szuk":1},{"name":"Ratatuj","kcal":59,"p":1.3,"f":3.7,"c":6.5,"g":250,"szuk":1},{"name":"Płatki owsiane z mlekiem","kcal":110,"p":5.3,"f":3,"c":14.8,"g":290,"szuk":1},{"name":"Płatki kukurydziane z mlekiem","kcal":105,"p":4,"f":1.8,"c":18.1,"g":240,"szuk":1},{"name":"Latte na mleku owsianym","kcal":37,"p":0.8,"f":1.2,"c":5.4,"g":300,"szuk":1},{"name":"Ciasto orzechowe z kajmakiem (snickers)","kcal":388,"p":7.9,"f":22.9,"c":39.2,"g":120,"szuk":1},{"name":"Kotlet z ciecierzycy","kcal":206,"p":8,"f":9.1,"c":21.6,"g":90,"szuk":1},{"name":"Ciasto zebra","kcal":410,"p":6.8,"f":21.8,"c":48,"g":90,"szuk":1},{"name":"Frittata","kcal":154,"p":10.4,"f":11.2,"c":3,"g":200,"szuk":1},{"name":"Pyry z gzikiem","kcal":105,"p":6,"f":2.6,"c":14.5,"g":350,"szuk":1},{"name":"Gzik","kcal":128,"p":12.7,"f":6.6,"c":4.3,"g":150,"szuk":1},{"name":"Ciapkapusta (kapusta ziemniaczana)","kcal":95,"p":2.8,"f":4.4,"c":11.8,"g":250,"szuk":1},{"name":"Prażonki","kcal":148,"p":6,"f":7.8,"c":14,"g":350,"szuk":1},{"name":"Pierogi gryczane z twarogiem","kcal":165,"p":6.8,"f":3.8,"c":26.2,"g":250,"szuk":1},{"name":"Pierogi z soczewicą","kcal":165,"p":6.2,"f":2.6,"c":29.6,"g":250,"szuk":1},{"name":"Kopytka szpinakowe","kcal":119,"p":3.6,"f":0.7,"c":25.1,"g":250,"szuk":1},{"name":"Cepeliny (kartacze) z mięsem","kcal":156,"p":6.2,"f":5.9,"c":19.8,"g":300,"szuk":1},{"name":"Knysza","kcal":195,"p":11,"f":7.8,"c":20.2,"g":400,"szuk":1},{"name":"Ser żółty panierowany","kcal":370,"p":19.3,"f":26.4,"c":13,"g":150,"szuk":1},{"name":"Souvlaki","kcal":231,"p":26.1,"f":13,"c":0.9,"g":200,"szuk":1},{"name":"Pilaw z mięsem (płow)","kcal":123,"p":5.8,"f":4.2,"c":15.1,"g":350,"szuk":1},{"name":"Tadżin z kurczakiem","kcal":127,"p":11.5,"f":4.7,"c":9.4,"g":350,"szuk":1},{"name":"Szałot śląski","kcal":142,"p":4.4,"f":8.7,"c":11.6,"g":200,"szuk":1},{"name":"Hekele","kcal":166,"p":10.2,"f":10.9,"c":5.8,"g":60,"szuk":1},{"name":"Rumpuć","kcal":52,"p":2,"f":2.4,"c":5.8,"g":350,"szuk":1},{"name":"Zupa z brukwi","kcal":49,"p":2.1,"f":2.1,"c":5.6,"g":350,"szuk":1},{"name":"Chłodnik owocowy","kcal":64,"p":2,"f":2.3,"c":9.4,"g":300,"szuk":1},{"name":"Zupa nic","kcal":103,"p":4.6,"f":4.2,"c":11.7,"g":300,"szuk":1},{"name":"Moczka","kcal":203,"p":3.3,"f":7.1,"c":34.4,"g":150,"szuk":1},{"name":"Buchty na parze","kcal":245,"p":6.9,"f":5.3,"c":42.2,"g":100,"szuk":1},{"name":"Kołocz śląski z serem","kcal":306,"p":11.3,"f":12.4,"c":37.1,"g":120,"szuk":1},{"name":"Miodownik","kcal":340,"p":5.1,"f":17.2,"c":41.4,"g":120,"szuk":1},{"name":"Babeczka waniliowa","kcal":366,"p":6.7,"f":15.6,"c":49.7,"g":70,"szuk":1},{"name":"Chlebek bananowy (banana bread)","kcal":333,"p":6.1,"f":15.9,"c":43.4,"g":80,"szuk":1},{"name":"Ciastka owsiane","kcal":505,"p":9,"f":22.6,"c":65.9,"g":25,"szuk":1},{"name":"Carpaccio z buraka","kcal":138,"p":3.6,"f":10.4,"c":9.1,"g":150,"szuk":1},{"name":"Kotlet z tofu","kcal":209,"p":12.2,"f":13.3,"c":10.3,"g":90,"szuk":1},{"name":"Dynia w occie","kcal":72,"p":0.7,"f":0.1,"c":17.7,"g":60,"szuk":1},{"name":"Mleko czosnkowe z miodem","kcal":72,"p":3.1,"f":3,"c":8.1,"g":250,"szuk":1},{"name":"Herbata z prądem","kcal":45,"p":0,"f":0,"c":4.3,"g":250,"szuk":1},{"name":"Napój owsiany z kakao","kcal":57,"p":1.4,"f":1.7,"c":9.6,"g":250,"szuk":1},{"name":"Fasolka szparagowa z migdałami","kcal":110,"p":3.4,"f":8,"c":8.5,"g":180,"szuk":1},{"name":"Piernik staropolski","kcal":351,"p":5.6,"f":9.8,"c":60.1,"g":80,"szuk":1},{"name":"Mrowisko","kcal":394,"p":6.8,"f":18.7,"c":50.8,"g":80,"szuk":1},{"name":"Prażuchy (fusie)","kcal":142,"p":3.7,"f":3,"c":25.3,"g":300,"szuk":1},{"name":"Kugel ziemniaczany","kcal":132,"p":3.5,"f":4.6,"c":19.7,"g":250,"szuk":1},{"name":"Szpajza cytrynowa","kcal":196,"p":5.7,"f":9.2,"c":22.4,"g":120,"szuk":1},{"name":"Kawior po żydowsku","kcal":160,"p":12.6,"f":10.7,"c":2.5,"g":80,"szuk":1},{"name":"Moskole","kcal":176,"p":4.4,"f":3.2,"c":32.6,"g":150,"szuk":1},{"name":"Potrawka z kury","kcal":106,"p":11.1,"f":4.9,"c":4,"g":300,"szuk":1},{"name":"Kawior z bakłażana","kcal":97,"p":1.1,"f":6.7,"c":9.5,"g":100,"szuk":1},{"name":"Crème brûlée","kcal":339,"p":4.2,"f":27.4,"c":18.6,"g":120,"szuk":1},{"name":"Schab po cygańsku","kcal":110,"p":11.3,"f":5.3,"c":4.2,"g":250,"szuk":1},{"name":"Schab z pieczarkami (duszony)","kcal":133,"p":13.1,"f":7.6,"c":2.9,"g":220,"szuk":1},{"name":"Kotlet z indyka panierowany","kcal":256,"p":24,"f":11.6,"c":12.8,"g":150,"szuk":1},{"name":"Kotlet drobiowy mielony","kcal":241,"p":17.4,"f":14.5,"c":10.2,"g":100,"szuk":1},{"name":"Kotlet rybny","kcal":191,"p":17,"f":8.6,"c":10.6,"g":100,"szuk":1},{"name":"Kotlet z kaszy gryczanej","kcal":180,"p":8.4,"f":7.9,"c":19.8,"g":90,"szuk":1},{"name":"Kotlet ziemniaczany","kcal":178,"p":3.8,"f":6.2,"c":27.1,"g":100,"szuk":1},{"name":"Kotlet z cukinii","kcal":176,"p":7.4,"f":10.3,"c":14,"g":90,"szuk":1},{"name":"Polędwiczki w sosie","kcal":129,"p":14,"f":6.8,"c":2.8,"g":220,"szuk":1},{"name":"Łopatka wieprzowa duszona","kcal":231,"p":15.3,"f":17.5,"c":2.1,"g":200,"szuk":1},{"name":"Gulasz drobiowy","kcal":96,"p":12.5,"f":3,"c":4.3,"g":250},{"name":"Kurczak w sosie pomidorowym","kcal":104,"p":13.9,"f":3.3,"c":4.6,"g":250,"szuk":1},{"name":"Kurczak w sosie własnym","kcal":124,"p":14,"f":6.2,"c":2.2,"g":250,"szuk":1},{"name":"Kurczak w sosie pieczarkowym","kcal":123,"p":14.5,"f":5.9,"c":3,"g":250,"szuk":1},{"name":"Kurczak ze szpinakiem w śmietanie","kcal":133,"p":16.2,"f":6.7,"c":2.1,"g":250,"szuk":1},{"name":"Karkówka w sosie","kcal":168,"p":13.6,"f":11.1,"c":2.7,"g":220,"szuk":1},{"name":"Żeberka w sosie","kcal":227,"p":12.3,"f":18,"c":3.2,"g":250,"szuk":1},{"name":"Wołowina w sosie","kcal":126,"p":16.1,"f":5.1,"c":3.3,"g":220,"szuk":1},{"name":"Indyk w sosie","kcal":140,"p":17,"f":6.4,"c":2.9,"g":220,"szuk":1},{"name":"Łosoś w sosie śmietanowym","kcal":230,"p":16.5,"f":17,"c":1.9,"g":220,"szuk":1},{"name":"Dorsz w sosie","kcal":124,"p":12.9,"f":6.5,"c":2.9,"g":220,"szuk":1},{"name":"Ryba pieczona","kcal":129,"p":20.5,"f":4.7,"c":0.2,"g":150,"szuk":1},{"name":"Makaron z mięsem mielonym","kcal":175,"p":8.2,"f":7.8,"c":18.1,"g":350,"szuk":1},{"name":"Makaron z brokułami","kcal":144,"p":4.5,"f":4.9,"c":21.3,"g":350,"szuk":1},{"name":"Makaron z boczkiem","kcal":196,"p":6.6,"f":8.8,"c":22.5,"g":320,"szuk":1},{"name":"Makaron zapiekany z szynką","kcal":191,"p":10.4,"f":7.7,"c":19.9,"g":330,"szuk":1},{"name":"Zupa z soczewicy","kcal":46,"p":2.4,"f":1.2,"c":7,"g":350,"szuk":1},{"name":"Zupa z ciecierzycy","kcal":49,"p":1.9,"f":1.6,"c":6.6,"g":350,"szuk":1},{"name":"Zupa porowa z ziemniakami","kcal":45,"p":0.9,"f":1.8,"c":6.8,"g":350,"szuk":1},{"name":"Zupa pieczarkowa domowa","kcal":36,"p":1.2,"f":1.8,"c":4.2,"g":350,"szuk":1},{"name":"Krem z pieczarek","kcal":43,"p":1.4,"f":2.6,"c":4.1,"g":350,"szuk":1},{"name":"Krem z pomidorów","kcal":40,"p":0.8,"f":2.7,"c":3,"g":350,"szuk":1},{"name":"Botwinka (zupa)","kcal":32,"p":0.9,"f":1.5,"c":4.1,"g":350,"szuk":1},{"name":"Ziemniaki zapiekane","kcal":155,"p":4.5,"f":8.3,"c":15.8,"g":250,"szuk":1},{"name":"Zapiekanka ziemniaczana z mięsem mielonym","kcal":181,"p":8.3,"f":10.6,"c":13.2,"g":300,"szuk":1},{"name":"Zapiekanka makaronowa z kurczakiem","kcal":174,"p":12.9,"f":6.8,"c":15,"g":300,"szuk":1},{"name":"Placki bananowe","kcal":184,"p":6.5,"f":6.9,"c":24.9,"g":120,"szuk":1},{"name":"Placki twarogowe","kcal":222,"p":16.4,"f":9.5,"c":17.2,"g":120,"szuk":1},{"name":"Omlet białkowy z białek","kcal":79,"p":11.9,"f":3,"c":1.2,"g":150,"szuk":1},{"name":"Owsianka proteinowa domowa","kcal":134,"p":12,"f":3.2,"c":13.9,"g":320,"szuk":1},{"name":"Owsianka nocna na jogurcie","kcal":122,"p":5.5,"f":3.2,"c":17.2,"g":300,"szuk":1},{"name":"Jaglanka na mleku","kcal":100,"p":3.9,"f":2,"c":16.2,"g":300,"szuk":1},{"name":"Pudding chia na mleku","kcal":124,"p":5.2,"f":6.1,"c":13.1,"g":200,"szuk":1},{"name":"Jajka w majonezie","kcal":231,"p":10.6,"f":20,"c":1.3,"g":150,"szuk":1},{"name":"Sałatka z mozzarellą","kcal":114,"p":5.5,"f":9.2,"c":2.8,"g":250,"szuk":1},{"name":"Sałatka z awokado","kcal":79,"p":1.2,"f":6.9,"c":4.9,"g":250,"szuk":1},{"name":"Sałatka z krewetkami","kcal":84,"p":7.9,"f":4.7,"c":2.7,"g":250,"szuk":1},{"name":"Sałatka z rukolą","kcal":150,"p":5,"f":13.5,"c":3.9,"g":200,"szuk":1},{"name":"Sałatka z pomidorów","kcal":57,"p":0.9,"f":4.3,"c":4.4,"g":200,"szuk":1},{"name":"Sałatka z ogórka","kcal":49,"p":0.7,"f":3.2,"c":5,"g":150,"szuk":1},{"name":"Sałatka z ciecierzycą","kcal":94,"p":3.1,"f":4.8,"c":9.4,"g":250,"szuk":1},{"name":"Sałatka z łososiem wędzonym","kcal":79,"p":5.1,"f":5.6,"c":2.5,"g":250,"szuk":1},{"name":"Sałatka z pieczonym burakiem","kcal":136,"p":4.5,"f":10,"c":8.2,"g":220,"szuk":1},{"name":"Sałatka z selera (z ananasem)","kcal":149,"p":1.2,"f":10.9,"c":12.9,"g":150,"szuk":1},{"name":"Surówka z selera","kcal":70,"p":1.5,"f":3.2,"c":9.8,"g":150,"szuk":1},{"name":"Surówka z pora","kcal":118,"p":1.3,"f":7.9,"c":11.4,"g":150,"szuk":1},{"name":"Surówka z białej kapusty","kcal":72,"p":1.1,"f":4.4,"c":8,"g":150,"szuk":1},{"name":"Szpinak ze śmietaną","kcal":86,"p":3.3,"f":6.8,"c":4.7,"g":150,"szuk":1},{"name":"Cukinia smażona","kcal":52,"p":1.5,"f":3.7,"c":4.1,"g":150,"szuk":1},{"name":"Bakłażan pieczony","kcal":54,"p":1.3,"f":2.8,"c":7.4,"g":150,"szuk":1},{"name":"Warzywa pieczone","kcal":91,"p":1.6,"f":4.6,"c":11.7,"g":250,"szuk":1},{"name":"Warzywa grillowane","kcal":60,"p":1.8,"f":3.8,"c":5.7,"g":200,"szuk":1},{"name":"Warzywa gotowane","kcal":32,"p":1.7,"f":0.4,"c":6.7,"g":200,"szuk":1},{"name":"Kapusta duszona z kiełbasą","kcal":87,"p":4.4,"f":5.6,"c":5.7,"g":300,"szuk":1},{"name":"Kapusta młoda duszona","kcal":65,"p":1.6,"f":3.6,"c":7.6,"g":200,"szuk":1},{"name":"Naleśniki ze szpinakiem","kcal":145,"p":7,"f":6.5,"c":15,"g":220,"szuk":1},{"name":"Naleśniki z kurczakiem","kcal":164,"p":13.3,"f":6,"c":13.8,"g":250,"szuk":1},{"name":"Ciasto z truskawkami","kcal":131,"p":2.1,"f":4.9,"c":20,"g":120,"szuk":1},{"name":"Ciasto z rabarbarem","kcal":283,"p":5.2,"f":12.2,"c":38.6,"g":120,"szuk":1},{"name":"Ciasto ze śliwkami","kcal":293,"p":5.1,"f":12.3,"c":41,"g":120,"szuk":1},{"name":"Ciasto z budyniem","kcal":307,"p":5.1,"f":15.2,"c":37.9,"g":120,"szuk":1},{"name":"Biszkopt z owocami","kcal":215,"p":2.6,"f":11.3,"c":26.1,"g":120,"szuk":1},{"name":"Muffinka czekoladowa","kcal":385,"p":7.2,"f":18.9,"c":47.7,"g":70,"szuk":1},{"name":"Bułka drożdżowa","kcal":319,"p":8,"f":8.7,"c":52.2,"g":80,"szuk":1},{"name":"Rogalik z dżemem","kcal":389,"p":5.8,"f":19.3,"c":48.3,"g":50,"szuk":1},{"name":"Żeberka z kapustą","kcal":155,"p":8.6,"f":12.2,"c":2.4,"g":300,"szuk":1},{"name":"Kanapka z masłem","kcal":348,"p":7,"f":16.5,"c":42.5,"g":45,"szuk":1},{"name":"Filet wędzony z kurczaka","kcal":109,"p":22,"f":1.8,"c":1.6,"g":30},{"name":"Filet wędzony z indyka","kcal":112,"p":20.7,"f":2,"c":1.6,"g":30},{"name":"Polędwica łososiowa","kcal":110,"p":22,"f":1.9,"c":0.6,"g":20},{"name":"Polędwica drobiowa","kcal":109,"p":18,"f":2.5,"c":2,"g":20},{"name":"Krakowska sucha","kcal":190,"p":27.3,"f":8,"c":1.1,"g":20},{"name":"Kiełbasa szynkowa","kcal":120,"p":17,"f":4.7,"c":2.3,"g":30},{"name":"Kiełbasa myśliwska","kcal":322,"p":24,"f":23,"c":0.8,"g":40},{"name":"Kiełbasa jałowcowa","kcal":322,"p":24,"f":23,"c":0.8,"g":40},{"name":"Kiełbasa drobiowa","kcal":212,"p":16.5,"f":15,"c":2,"g":100},{"name":"Szynka gotowana","kcal":102,"p":17,"f":3,"c":2.3,"g":30},{"name":"Szynka pieczona","kcal":170,"p":23,"f":8.5,"c":1,"g":30},{"name":"Szynka dojrzewająca","kcal":222,"p":25.5,"f":12,"c":1,"g":20},{"name":"Szynka z indyka","kcal":93,"p":16,"f":2,"c":1.6,"g":30},{"name":"Szynka z kurczaka","kcal":113,"p":19,"f":2,"c":2.1,"g":30},{"name":"Szynka szwarcwaldzka","kcal":219,"p":24.5,"f":13,"c":1,"g":20},{"name":"Szynka serrano","kcal":232,"p":30,"f":12,"c":1,"g":20},{"name":"Kindziuk","kcal":253,"p":29.6,"f":14,"c":1.7,"g":15},{"name":"Chorizo","kcal":420,"p":24,"f":34.5,"c":1.9,"g":20},{"name":"Boczek wędzony surowy","kcal":276,"p":14.5,"f":23.5,"c":0.6,"g":30},{"name":"Boczek wędzony pieczony","kcal":350,"p":19.5,"f":30,"c":0.9,"g":30},{"name":"Mięso mielone wołowe","kcal":226,"p":19.3,"f":16.5,"c":0,"g":150},{"name":"Mięso mielone wieprzowo-wołowe","kcal":188,"p":19,"f":13,"c":0.5,"g":150},{"name":"Mięso mielone z łopatki","kcal":194,"p":18,"f":13,"c":0.8,"g":150},{"name":"Mięso mielone z szynki","kcal":139,"p":20,"f":6.2,"c":0.3,"g":150},{"name":"Mięso mielone z indyka surowe","kcal":151,"p":22,"f":8.8,"c":0,"g":150},{"name":"Mięso mielone z kurczaka surowe","kcal":129,"p":19,"f":5.7,"c":0.5,"g":150},{"name":"Pasztet drobiowy","kcal":195,"p":8.5,"f":15,"c":4.1,"g":40},{"name":"Pasztet z pieczarkami","kcal":202,"p":9.6,"f":16,"c":5.1,"g":40},{"name":"Gulasz angielski","kcal":176,"p":15,"f":12,"c":1.9,"g":40},{"name":"Konserwa turystyczna","kcal":263,"p":11,"f":24,"c":0.5,"g":40},{"name":"Paprykarz szczeciński","kcal":150,"p":5.1,"f":9.4,"c":11,"g":40},{"name":"Łosoś wędzony","kcal":176,"p":20,"f":11,"c":0.2,"g":50},{"name":"Łosoś wędzony na zimno","kcal":176,"p":20,"f":11,"c":0.2,"g":50},{"name":"Łosoś wędzony na gorąco","kcal":212,"p":22,"f":14,"c":0,"g":100},{"name":"Szprot w sosie pomidorowym","kcal":144,"p":11,"f":8,"c":4.9,"g":100},{"name":"Śledź w sosie pomidorowym","kcal":148,"p":11,"f":8.6,"c":5.5,"g":100},{"name":"Śledź marynowany","kcal":131,"p":9.2,"f":7.8,"c":4.9,"g":80},{"name":"Rolmopsy","kcal":124,"p":9.4,"f":7.8,"c":4.2,"g":100},{"name":"Pasta z łososia","kcal":444,"p":8.5,"f":43,"c":6,"g":40},{"name":"Sardynki w sosie pomidorowym","kcal":157,"p":14.5,"f":9.5,"c":3.1,"g":90},{"name":"Makrela w sosie pomidorowym","kcal":196,"p":11,"f":15,"c":5.3,"g":100},{"name":"Makrela w oleju","kcal":408,"p":11,"f":40,"c":0,"g":100},{"name":"Serek śmietankowy","kcal":243,"p":6,"f":23,"c":3.1,"g":25},{"name":"Burrata","kcal":254,"p":10,"f":23,"c":1.8,"g":125},{"name":"Serek proteinowy","kcal":86,"p":11,"f":0.4,"c":5,"g":150},{"name":"Ser salami","kcal":343,"p":25,"f":27,"c":0.1,"g":25},{"name":"Ser topiony","kcal":232,"p":11,"f":18,"c":6,"g":25},{"name":"Ser topiony w plastrach","kcal":277,"p":17,"f":21,"c":5.1,"g":20},{"name":"Ser wysokobiałkowy","kcal":212,"p":31,"f":8.7,"c":1.6,"g":30},{"name":"Twaróg śmietankowy","kcal":217,"p":13,"f":16,"c":3,"g":100},{"name":"Twaróg wędzony","kcal":217,"p":13,"f":17,"c":3,"g":50},{"name":"Jogurt truskawkowy","kcal":82,"p":3.3,"f":2.2,"c":12,"g":150},{"name":"Jogurt owocowy","kcal":86,"p":3.1,"f":2.5,"c":12.1,"g":150},{"name":"Jogurt proteinowy","kcal":74,"p":7.4,"f":0.3,"c":11,"g":200},{"name":"Mleko wysokobiałkowe","kcal":54,"p":8,"f":0.5,"c":4.7,"g":250},{"name":"Maślanka owocowa","kcal":72,"p":3.2,"f":1.5,"c":11.5,"g":250},{"name":"Kefir owocowy","kcal":68,"p":3.2,"f":1.3,"c":11,"g":250},{"name":"Mleko skondensowane niesłodzone","kcal":131,"p":6.6,"f":7.5,"c":9.4,"g":15},{"name":"Mleko skondensowane słodzone","kcal":326,"p":7.2,"f":8,"c":56,"g":20},{"name":"Masa krówkowa (kajmak)","kcal":288,"p":5.8,"f":5.5,"c":52,"g":20},{"name":"Śmietanka 18%","kcal":186,"p":2.4,"f":18,"c":3.6,"g":20},{"name":"Chleb proteinowy","kcal":252,"p":19,"f":10.5,"c":14.6,"g":40},{"name":"Chleb ze słonecznikiem","kcal":267,"p":7.8,"f":6,"c":42.8,"g":40},{"name":"Mąka migdałowa","kcal":595,"p":21.4,"f":51,"c":9.8,"g":30},{"name":"Mąka kokosowa","kcal":370,"p":19.1,"f":11,"c":24.3,"g":30},{"name":"Makaron z soczewicy suchy","kcal":348,"p":24,"f":1.7,"c":56,"g":80},{"name":"Makaron z ciecierzycy suchy","kcal":347,"p":20.5,"f":5.1,"c":48,"g":80},{"name":"Makaron z zielonego groszku suchy","kcal":343,"p":22,"f":1.8,"c":55,"g":80},{"name":"Uszka z mięsem","kcal":240,"p":9.4,"f":8.3,"c":30,"g":150},{"name":"Uszka z kapustą i grzybami","kcal":188,"p":5.3,"f":2.8,"c":31,"g":150},{"name":"Krokiety z pieczarkami i serem","kcal":208,"p":7,"f":8.2,"c":23.6,"g":200},{"name":"Chrupki kukurydziane","kcal":380,"p":8.1,"f":1.8,"c":77,"g":30},{"name":"Baton zbożowy","kcal":412,"p":7.9,"f":13.4,"c":61.4,"g":35},{"name":"Rurka z kremem","kcal":506,"p":5.7,"f":25.3,"c":62.2,"g":30},{"name":"Chipsy z soczewicy","kcal":438,"p":25,"f":14,"c":50,"g":30},{"name":"Chipsy z ciecierzycy","kcal":423,"p":11,"f":11.5,"c":65,"g":30},{"name":"Chipsy jabłkowe","kcal":348,"p":2,"f":1.2,"c":74.3,"g":20},{"name":"Czekolada mleczna z orzechami","kcal":563,"p":7.7,"f":37,"c":50,"g":20},{"name":"Płatki migdałowe","kcal":619,"p":24.5,"f":53,"c":5.3,"g":10},{"name":"Mieszanka chińska","kcal":28,"p":1.4,"f":0.2,"c":3.5,"g":200},{"name":"Mieszanka meksykańska","kcal":62,"p":2.9,"f":0.5,"c":8.7,"g":200},{"name":"Zupa pieczarkowa","kcal":36,"p":1.6,"f":0.5,"c":5.7,"g":350},{"name":"Pasta warzywna","kcal":150,"p":4,"f":8.5,"c":9.5,"g":40},{"name":"Pasta z fasoli","kcal":197,"p":4.5,"f":13,"c":9.4,"g":40},{"name":"Buraczki tarte","kcal":50,"p":1.4,"f":0.5,"c":9.7,"g":100},{"name":"Sos tatarski","kcal":527,"p":1,"f":55.9,"c":6.7,"g":15},{"name":"Majonez lekki","kcal":338,"p":1.1,"f":33.2,"c":8.4,"g":15},{"name":"Majonez light","kcal":338,"p":1.1,"f":33.2,"c":8.4,"g":15},{"name":"Chrzan tarty","kcal":124,"p":2.2,"f":5.3,"c":13,"g":10},{"name":"Sałatka szwedzka","kcal":44,"p":0.6,"f":0.2,"c":9.4,"g":100},{"name":"Sałatka obiadowa","kcal":33,"p":0.7,"f":0.3,"c":6.9,"g":100},{"name":"Woda smakowa","kcal":19,"p":0,"f":0,"c":4.4,"g":500},{"name":"Sok marchwiowy","kcal":38,"p":0.5,"f":0,"c":8,"g":250},{"name":"Sok wieloowocowy","kcal":46,"p":0.2,"f":0,"c":11,"g":250},{"name":"Sok wielowarzywny","kcal":20,"p":0.8,"f":0.5,"c":3.3,"g":250},{"name":"Napój owocowy","kcal":20,"p":0,"f":0,"c":4.8,"g":330},{"name":"Piwo bezalkoholowe","kcal":22,"p":0,"f":0,"c":5.5,"g":500},{"name":"Herbata mrożona (ice tea)","kcal":19,"p":0.3,"f":0.3,"c":4.5,"g":330},{"name":"Ice tea cytrynowa","kcal":19,"p":0.3,"f":0.3,"c":4.5,"g":330},{"name":"Mieszanka orzechów","kcal":619,"p":19,"f":53,"c":12.5,"g":30},{"name":"Ice tea zero","kcal":1,"p":0,"f":0,"c":0,"g":330},{"name":"Agrest","kcal":44,"p":0.9,"f":0.6,"c":10.2,"g":100},{"name":"Amarantus suchy","kcal":371,"p":13.6,"f":7,"c":65.2,"g":60},{"name":"Amarantus ugotowany","kcal":102,"p":3.8,"f":1.6,"c":18.7,"g":150},{"name":"Ananas z puszki (w soku)","kcal":60,"p":0.5,"f":0.1,"c":15.6,"g":26},{"name":"Ananas z puszki w syropie","kcal":78,"p":0.3,"f":0.1,"c":20.2,"g":49},{"name":"Anchois w oleju","kcal":210,"p":28.9,"f":9.7,"c":0,"g":10},{"name":"Antrykot (rib eye) grillowany","kcal":206,"p":28.1,"f":10.4,"c":0,"g":150},{"name":"Antrykot (rib eye) surowy","kcal":154,"p":21.9,"f":7.4,"c":0,"g":150},{"name":"Antrykot z tłuszczem grillowany","kcal":271,"p":24.9,"f":19,"c":0,"g":251},{"name":"Antrykot z tłuszczem surowy","kcal":228,"p":19.3,"f":16.7,"c":0.1,"g":150},{"name":"Anyż","kcal":337,"p":17.6,"f":15.9,"c":50,"g":2.1},{"name":"Babka piaskowa","kcal":389,"p":5.2,"f":17.9,"c":52.5,"g":70},{"name":"Bagietka","kcal":272,"p":10.8,"f":2.4,"c":51.9,"g":100},{"name":"Bajgiel cynamonowy z rodzynkami","kcal":274,"p":9.8,"f":1.7,"c":55.2,"g":105},{"name":"Bajgiel pszenny","kcal":250,"p":10.2,"f":1.5,"c":48.9,"g":98},{"name":"Bakłażan gotowany","kcal":35,"p":0.8,"f":0.2,"c":8.7,"g":100},{"name":"Bakłażan surowy","kcal":25,"p":1,"f":0.2,"c":5.9,"g":100},{"name":"Batat gotowany","kcal":76,"p":1.4,"f":0.1,"c":17.7,"g":151},{"name":"Batat pieczony","kcal":90,"p":2,"f":0.1,"c":20.7,"g":114},{"name":"Baton chrupiący z masłem orzechowym","kcal":542,"p":9.5,"f":31.3,"c":55.5,"g":40},{"name":"Baton czekoladowy z karmelem i orzechami","kcal":470,"p":9.5,"f":21,"c":60.7,"g":50},{"name":"Baton kokosowy","kcal":481,"p":2.1,"f":27.6,"c":55.9,"g":47},{"name":"Baton musli miękki z rodzynkami","kcal":448,"p":7.6,"f":17.8,"c":66.4,"g":43},{"name":"Baton musli twardy","kcal":471,"p":10.1,"f":19.8,"c":64.4,"g":21},{"name":"Baton musli w czekoladzie","kcal":466,"p":5.8,"f":24.9,"c":63.8,"g":35},{"name":"Baton orzechowy","kcal":522,"p":15.5,"f":33.7,"c":47.4,"g":40},{"name":"Bazylia suszona","kcal":233,"p":23,"f":4.1,"c":47.8,"g":0.7},{"name":"Bazylia świeża","kcal":23,"p":3.1,"f":0.6,"c":2.6,"g":5},{"name":"Biała kiełbasa (bratwurst) pieczona","kcal":333,"p":13.7,"f":29.2,"c":2.9,"g":85},{"name":"Biszkopt","kcal":290,"p":5.4,"f":2.7,"c":61,"g":38},{"name":"Biszkopty (podłużne)","kcal":365,"p":10.6,"f":9.1,"c":59.7,"g":30},{"name":"Bita śmietana w sprayu","kcal":257,"p":3.2,"f":22.2,"c":12.5,"g":15},{"name":"Bób gotowany","kcal":62,"p":4.8,"f":0.5,"c":10.1,"g":100},{"name":"Bób suchy","kcal":341,"p":26.1,"f":1.5,"c":58.3,"g":60},{"name":"Bób suchy ugotowany","kcal":110,"p":7.6,"f":0.4,"c":19.6,"g":150},{"name":"Bób surowy","kcal":72,"p":5.6,"f":0.6,"c":11.7,"g":100},{"name":"Bób w strąkach","kcal":88,"p":7.9,"f":0.7,"c":17.6,"g":100},{"name":"Boćwina gotowana","kcal":20,"p":1.9,"f":0.1,"c":4.1,"g":100},{"name":"Boćwina surowa","kcal":19,"p":1.8,"f":0.2,"c":3.7,"g":100},{"name":"Boczek surowy (wieprzowy)","kcal":518,"p":9.3,"f":53,"c":0,"g":150},{"name":"Boczek wędzony smażony","kcal":468,"p":33.9,"f":35.1,"c":1.7,"g":30},{"name":"Boczek z indyka","kcal":226,"p":15.9,"f":16.9,"c":1.9,"g":30},{"name":"Boczniaki surowe","kcal":33,"p":3.3,"f":0.4,"c":6.1,"g":100},{"name":"Borówki amerykańskie","kcal":57,"p":0.7,"f":0.3,"c":14.5,"g":100},{"name":"Borówki mrożone","kcal":51,"p":0.4,"f":0.6,"c":12.2,"g":100},{"name":"Botwina gotowana","kcal":27,"p":2.6,"f":0.2,"c":5.5,"g":100},{"name":"Brie","kcal":334,"p":20.8,"f":27.7,"c":0.5,"g":30},{"name":"Brokuł gotowany","kcal":35,"p":2.4,"f":0.4,"c":7.2,"g":150},{"name":"Brokuł mrożony gotowany","kcal":28,"p":3.1,"f":0.1,"c":5.3,"g":100},{"name":"Brokuł surowy","kcal":34,"p":2.8,"f":0.4,"c":6.6,"g":150},{"name":"Brownie","kcal":405,"p":4.8,"f":16.3,"c":63.9,"g":60},{"name":"Brukiew surowa","kcal":37,"p":1.1,"f":0.2,"c":8.6,"g":192},{"name":"Brukselka gotowana","kcal":36,"p":2.5,"f":0.5,"c":7.1,"g":100},{"name":"Brukselka mrożona gotowana","kcal":42,"p":3.6,"f":0.4,"c":8.3,"g":100},{"name":"Brukselka surowa","kcal":43,"p":3.4,"f":0.3,"c":8.9,"g":100},{"name":"Brzoskwinie suszone","kcal":239,"p":3.6,"f":0.8,"c":61.3,"g":30},{"name":"Brzoskwinie z puszki w soku","kcal":44,"p":0.6,"f":0,"c":11.6,"g":100},{"name":"Brzoskwinie z puszki w syropie","kcal":72,"p":0.5,"f":0.2,"c":18.4,"g":100},{"name":"Budyń czekoladowy gotowy","kcal":142,"p":2.1,"f":4.6,"c":23,"g":150},{"name":"Budyń czekoladowy na mleku 2%","kcal":111,"p":3.3,"f":2.1,"c":19.8,"g":250},{"name":"Budyń waniliowy gotowy","kcal":130,"p":1.4,"f":3.8,"c":22.6,"g":150},{"name":"Budyń waniliowy na mleku 2%","kcal":101,"p":2.9,"f":1.7,"c":18.5,"g":250},{"name":"Bulgur suchy","kcal":342,"p":12.3,"f":1.3,"c":75.9,"g":60},{"name":"Bulgur ugotowany","kcal":83,"p":3.1,"f":0.2,"c":18.6,"g":150},{"name":"Bulion drobiowy (rosół)","kcal":6,"p":0.6,"f":0.2,"c":0.4,"g":263},{"name":"Bulion drobiowy w proszku","kcal":267,"p":16.7,"f":13.9,"c":18,"g":5},{"name":"Bulion warzywny","kcal":5,"p":0.2,"f":0.1,"c":0.9,"g":234},{"name":"Bulion wołowy","kcal":7,"p":1.1,"f":0.2,"c":0,"g":254},{"name":"Bulion wołowy w proszku","kcal":213,"p":16,"f":8.9,"c":17.4,"g":5},{"name":"Bułka cynamonowa z lukrem","kcal":452,"p":4.5,"f":26.6,"c":48.6,"g":65},{"name":"Bułka do hamburgerów","kcal":279,"p":9.8,"f":3.9,"c":50.1,"g":100},{"name":"Bułka francuska","kcal":277,"p":8.6,"f":4.3,"c":50.2,"g":60},{"name":"Bułka maślana","kcal":307,"p":9.5,"f":6.4,"c":52,"g":60},{"name":"Bułka pełnoziarnista","kcal":266,"p":8.7,"f":4.7,"c":51.1,"g":60},{"name":"Bułka pszenna","kcal":310,"p":10.9,"f":6.5,"c":52,"g":60},{"name":"Bułka pumpernikiel","kcal":276,"p":10.8,"f":2.8,"c":51.9,"g":60},{"name":"Bułka tarta","kcal":395,"p":13.3,"f":5.3,"c":72,"g":15},{"name":"Bułka żytnia","kcal":286,"p":10.3,"f":3.4,"c":53.1,"g":60},{"name":"Burak gotowany","kcal":44,"p":1.7,"f":0.2,"c":10,"g":100},{"name":"Burak surowy","kcal":43,"p":1.6,"f":0.2,"c":9.6,"g":82},{"name":"Buraki z puszki","kcal":31,"p":0.9,"f":0.1,"c":7.2,"g":100},{"name":"Burger wegetariański","kcal":177,"p":15.7,"f":6.3,"c":14.3,"g":100},{"name":"Camembert","kcal":300,"p":19.8,"f":24.3,"c":0.5,"g":30},{"name":"Cebula gotowana","kcal":44,"p":1.4,"f":0.2,"c":10.2,"g":94},{"name":"Cebula słodka","kcal":32,"p":0.8,"f":0.1,"c":7.5,"g":50},{"name":"Cebula smażona","kcal":123,"p":0.9,"f":10.8,"c":7.9,"g":50},{"name":"Cebula surowa","kcal":40,"p":1.1,"f":0.1,"c":9.3,"g":110},{"name":"Cebula w proszku","kcal":341,"p":10.4,"f":1,"c":79.1,"g":2.4},{"name":"Chałka","kcal":287,"p":9.5,"f":6,"c":47.8,"g":40},{"name":"Chałwa","kcal":469,"p":12.5,"f":21.5,"c":60.5,"g":30},{"name":"Cheddar w plastrach","kcal":410,"p":24.2,"f":33.8,"c":2.1,"g":19},{"name":"Chili con carne z puszki","kcal":103,"p":6.1,"f":3.8,"c":13.2,"g":100},{"name":"Chili w proszku","kcal":282,"p":13.5,"f":14.3,"c":49.7,"g":2.7},{"name":"Chipsy bananowe","kcal":519,"p":2.3,"f":33.6,"c":58.4,"g":30},{"name":"Chipsy bananowe suszone","kcal":346,"p":3.9,"f":1.8,"c":88.3,"g":30},{"name":"Chipsy krewetkowe","kcal":426,"p":7.1,"f":17.9,"c":59.1,"g":30},{"name":"Chipsy lekko solone","kcal":560,"p":6.7,"f":35.4,"c":53.5,"g":30},{"name":"Chipsy paprykowe","kcal":487,"p":6.5,"f":31.1,"c":55.9,"g":30},{"name":"Chipsy ryżowe","kcal":384,"p":8.2,"f":2.8,"c":81.5,"g":30},{"name":"Chipsy serowe ziemniaczane","kcal":496,"p":8.5,"f":27.2,"c":57.7,"g":30},{"name":"Chipsy śmietana i cebula","kcal":531,"p":8.1,"f":33.9,"c":51.5,"g":30},{"name":"Chipsy warzywne","kcal":473,"p":5.3,"f":23.3,"c":60.4,"g":30},{"name":"Chipsy z bajgla","kcal":451,"p":12.3,"f":15.1,"c":66.4,"g":30},{"name":"Chipsy z batata","kcal":532,"p":2.9,"f":32.4,"c":56.8,"g":30},{"name":"Chipsy z pity","kcal":457,"p":11.8,"f":15.2,"c":68.3,"g":30},{"name":"Chipsy ziemniaczane solone","kcal":532,"p":6.4,"f":34,"c":53.8,"g":30},{"name":"Chleb brązowy z puszki","kcal":195,"p":5.2,"f":1.5,"c":43.3,"g":45},{"name":"Chleb cynamonowy","kcal":253,"p":7,"f":5.3,"c":44.4,"g":28},{"name":"Chleb pszenny jasny","kcal":238,"p":10.7,"f":2.1,"c":43.9,"g":35},{"name":"Chleb razowy pełnoziarnisty","kcal":252,"p":12.4,"f":3.5,"c":42.7,"g":40},{"name":"Chleb wieloziarnisty","kcal":265,"p":13.4,"f":4.2,"c":43.3,"g":40},{"name":"Chleb włoski (ciabatta)","kcal":259,"p":9.5,"f":2.7,"c":48.1,"g":29},{"name":"Chleb z rodzynkami","kcal":274,"p":7.9,"f":4.4,"c":52.3,"g":32},{"name":"Chleb ziemniaczany","kcal":266,"p":12.5,"f":3.1,"c":47.1,"g":32},{"name":"Chrupki serowe","kcal":567,"p":5.5,"f":36.5,"c":54.5,"g":30},{"name":"Ciasteczka czekoladowe kakaowe","kcal":433,"p":6.6,"f":14.2,"c":72.7,"g":30},{"name":"Ciasteczka owsiane","kcal":450,"p":6.2,"f":18.1,"c":68.7,"g":25},{"name":"Ciasteczka owsiane z rodzynkami","kcal":441,"p":5.9,"f":15.8,"c":69,"g":24},{"name":"Ciasteczka z kawałkami czekolady","kcal":492,"p":5.1,"f":24.7,"c":65.4,"g":30},{"name":"Ciasteczka z masłem orzechowym","kcal":473,"p":8.9,"f":23.8,"c":58.1,"g":31},{"name":"Ciastka cukrowe","kcal":464,"p":5.3,"f":19.6,"c":67.3,"g":30},{"name":"Ciastka kakaowe z kremem (typu Oreo)","kcal":464,"p":5.2,"f":19.1,"c":71,"g":30},{"name":"Ciastka maślane z czekoladą","kcal":503,"p":4.1,"f":23.5,"c":68.8,"g":30},{"name":"Ciastka waniliowe z kremem","kcal":483,"p":4.5,"f":20,"c":72.1,"g":30},{"name":"Ciastka z figami","kcal":348,"p":3.7,"f":7.3,"c":70.9,"g":30},{"name":"Ciastka z pianką w czekoladzie (typu Delicje)","kcal":421,"p":4,"f":16.9,"c":67.7,"g":39},{"name":"Ciasto anielskie","kcal":258,"p":5.9,"f":0.8,"c":57.8,"g":28},{"name":"Ciasto dyniowe","kcal":243,"p":3.9,"f":9.8,"c":34.8,"g":100},{"name":"Ciasto filo","kcal":299,"p":7.1,"f":6,"c":52.6,"g":50},{"name":"Ciasto kruche (spód) surowe","kcal":445,"p":3,"f":25.5,"c":51.1,"g":60},{"name":"Ciasto kruche upieczone","kcal":506,"p":3.4,"f":28.7,"c":58.5,"g":50},{"name":"Ciasto na pierożki wonton","kcal":291,"p":9.8,"f":1.5,"c":57.9,"g":32},{"name":"Ciasto z borówkami","kcal":232,"p":1.8,"f":10,"c":34.9,"g":125},{"name":"Ciasto z wiśniami","kcal":260,"p":2,"f":11,"c":39.8,"g":125},{"name":"Ciecierzyca sucha","kcal":378,"p":20.5,"f":6,"c":63,"g":60},{"name":"Ciecierzyca ugotowana","kcal":164,"p":8.9,"f":2.6,"c":27.4,"g":150},{"name":"Cielęcina mielona smażona","kcal":172,"p":24.4,"f":7.6,"c":0,"g":100},{"name":"Cielęcina mielona surowa","kcal":197,"p":18.6,"f":13.1,"c":0,"g":150},{"name":"Comber jagnięcy grillowany","kcal":216,"p":30,"f":9.7,"c":0,"g":92},{"name":"Comber jagnięcy surowy","kcal":143,"p":20.9,"f":5.9,"c":0,"g":130},{"name":"Croissant","kcal":406,"p":8.2,"f":21,"c":45.8,"g":60},{"name":"Croissant z jabłkiem","kcal":254,"p":7.4,"f":8.7,"c":37.1,"g":57},{"name":"Croissant z serem","kcal":414,"p":9.2,"f":20.9,"c":47,"g":60},{"name":"Cukier brązowy","kcal":380,"p":0.1,"f":0,"c":98.1,"g":5},{"name":"Cukier puder","kcal":389,"p":0,"f":0,"c":99.8,"g":8},{"name":"Cukier trzcinowy","kcal":399,"p":0,"f":0,"c":99.8,"g":5},{"name":"Cukierki twarde (landrynki)","kcal":394,"p":0,"f":0.2,"c":98,"g":12},{"name":"Cukinia gotowana","kcal":15,"p":1.1,"f":0.4,"c":2.7,"g":100},{"name":"Cukinia surowa","kcal":17,"p":1.2,"f":0.3,"c":3.1,"g":196},{"name":"Curry (przyprawa)","kcal":325,"p":14.3,"f":14,"c":55.8,"g":2},{"name":"Cykoria","kcal":17,"p":0.9,"f":0.1,"c":4,"g":100},{"name":"Cynamon","kcal":247,"p":4,"f":1.2,"c":80.6,"g":2.6},{"name":"Czapati (placek)","kcal":297,"p":11.2,"f":7.5,"c":46.4,"g":68},{"name":"Czarne porzeczki","kcal":63,"p":1.4,"f":0.4,"c":15.4,"g":100},{"name":"Czekolada biała","kcal":539,"p":5.9,"f":32.1,"c":59.2,"g":20},{"name":"Czekolada deserowa","kcal":480,"p":4.2,"f":30,"c":63.9,"g":20},{"name":"Czekolada do pieczenia gorzka","kcal":642,"p":14.3,"f":52.3,"c":28.4,"g":20},{"name":"Czekolada do pieczenia gorzka 100%","kcal":472,"p":12.1,"f":47.7,"c":36.2,"g":20},{"name":"Czekolada gorzka 45-59%","kcal":546,"p":4.9,"f":31.3,"c":61.2,"g":20},{"name":"Czekolada gorzka 60-69%","kcal":579,"p":6.1,"f":38.3,"c":52.4,"g":20},{"name":"Czekolada gorzka 70-85%","kcal":598,"p":7.8,"f":42.6,"c":45.9,"g":20},{"name":"Czekolada mleczna z migdałami","kcal":526,"p":9,"f":34.4,"c":53.4,"g":20},{"name":"Czekolada mleczna z ryżem preparowanym","kcal":511,"p":7.6,"f":29.4,"c":59.7,"g":20},{"name":"Czereśnie","kcal":63,"p":1.1,"f":0.2,"c":16,"g":100},{"name":"Czerwone porzeczki","kcal":56,"p":1.4,"f":0.2,"c":13.8,"g":100},{"name":"Czosnek granulowany","kcal":331,"p":16.6,"f":0.7,"c":72.7,"g":3.1},{"name":"Daktyle medjool","kcal":277,"p":1.8,"f":0.1,"c":75,"g":24},{"name":"Deser z tapioki","kcal":130,"p":1.9,"f":3.9,"c":21.7,"g":100},{"name":"Donut w polewie czekoladowej","kcal":452,"p":4.9,"f":25.2,"c":51.3,"g":60},{"name":"Donut z lukrem","kcal":426,"p":5.2,"f":22.9,"c":50.8,"g":60},{"name":"Dorsz pieczony","kcal":105,"p":22.8,"f":0.9,"c":0,"g":180},{"name":"Dorsz surowy","kcal":82,"p":17.8,"f":0.7,"c":0,"g":231},{"name":"Dorsz suszony solony","kcal":290,"p":62.8,"f":2.4,"c":0,"g":80},{"name":"Drożdżówka cynamonowa z rodzynkami","kcal":372,"p":6.2,"f":16.4,"c":50.9,"g":60},{"name":"Drożdżówka z serem","kcal":360,"p":7.1,"f":18.3,"c":43.7,"g":66},{"name":"Dymka (cebula ze szczypiorem)","kcal":32,"p":1.8,"f":0.2,"c":7.3,"g":15},{"name":"Dynia gotowana","kcal":20,"p":0.7,"f":0.1,"c":4.9,"g":100},{"name":"Dynia makaronowa surowa","kcal":31,"p":0.6,"f":0.6,"c":6.9,"g":100},{"name":"Dynia piżmowa pieczona","kcal":40,"p":0.9,"f":0.1,"c":10.5,"g":100},{"name":"Dynia piżmowa surowa","kcal":45,"p":1,"f":0.1,"c":11.7,"g":100},{"name":"Dynia surowa","kcal":26,"p":1,"f":0.1,"c":6.5,"g":100},{"name":"Dżem niskosłodzony","kcal":151,"p":0,"f":0.1,"c":37.6,"g":17},{"name":"Dżem słodzony sokiem","kcal":212,"p":0,"f":0,"c":52.9,"g":19},{"name":"Dziczyzna mielona surowa","kcal":157,"p":21.8,"f":7.1,"c":0,"g":150},{"name":"Dzik pieczony","kcal":160,"p":28.3,"f":4.4,"c":0,"g":150},{"name":"Dzik surowy","kcal":122,"p":21.5,"f":3.3,"c":0,"g":150},{"name":"Edam","kcal":357,"p":25,"f":28.6,"c":1.4,"g":30},{"name":"Edamame (soja zielona) surowa","kcal":147,"p":12.9,"f":6.8,"c":11.1,"g":30},{"name":"Edamame gotowane","kcal":141,"p":12.3,"f":6.4,"c":11.1,"g":30},{"name":"Eggnog (napój jajeczny)","kcal":88,"p":4.5,"f":4.2,"c":8.1,"g":268},{"name":"Ekstrakt waniliowy","kcal":288,"p":0.1,"f":0.1,"c":12.7,"g":4.2},{"name":"Endywia","kcal":17,"p":1.2,"f":0.2,"c":3.4,"g":50},{"name":"Espresso","kcal":9,"p":0.1,"f":0.2,"c":1.7,"g":30},{"name":"Estragon","kcal":295,"p":22.8,"f":7.2,"c":50.2,"g":0.6},{"name":"Falafel","kcal":333,"p":13.3,"f":17.8,"c":31.8,"g":100},{"name":"Fasola biała sucha","kcal":333,"p":23.4,"f":0.8,"c":60.3,"g":60},{"name":"Fasola biała ugotowana","kcal":139,"p":9.7,"f":0.3,"c":25.1,"g":150},{"name":"Fasola czarna sucha","kcal":341,"p":21.6,"f":1.4,"c":62.4,"g":60},{"name":"Fasola czarna ugotowana","kcal":132,"p":8.9,"f":0.5,"c":23.7,"g":150},{"name":"Fasola czarna z puszki","kcal":91,"p":6,"f":0.3,"c":16.6,"g":100},{"name":"Fasola czerwona sucha","kcal":337,"p":22.5,"f":1.1,"c":61.3,"g":60},{"name":"Fasola czerwona ugotowana","kcal":127,"p":8.7,"f":0.5,"c":22.8,"g":150},{"name":"Fasola Jaś sucha","kcal":336,"p":21.1,"f":1.2,"c":62.2,"g":60},{"name":"Fasola mała biała sucha","kcal":337,"p":22.3,"f":1.5,"c":60.8,"g":60},{"name":"Fasola mała biała ugotowana","kcal":140,"p":8.2,"f":0.6,"c":26.1,"g":150},{"name":"Fasola mung sucha","kcal":347,"p":23.9,"f":1.1,"c":62.6,"g":60},{"name":"Fasola mung ugotowana","kcal":105,"p":7,"f":0.4,"c":19.1,"g":150},{"name":"Fasola pinto ugotowana","kcal":143,"p":9,"f":0.7,"c":26.2,"g":150},{"name":"Fasola w sosie pomidorowym (baked beans)","kcal":94,"p":4.8,"f":0.4,"c":21.1,"g":200},{"name":"Fasola z wieprzowiną w sosie pomidorowym","kcal":94,"p":5.2,"f":0.9,"c":18.7,"g":200},{"name":"Fasolka po bretońsku domowa","kcal":155,"p":5.5,"f":5.2,"c":21.6,"g":300},{"name":"Fasolka szparagowa z puszki","kcal":21,"p":1.1,"f":0.4,"c":4.2,"g":100},{"name":"Fasolka szparagowa zielona gotowana","kcal":35,"p":1.9,"f":0.3,"c":7.9,"g":100},{"name":"Fasolka szparagowa zielona surowa","kcal":31,"p":1.8,"f":0.2,"c":7,"g":100},{"name":"Fasolka szparagowa żółta gotowana","kcal":35,"p":1.9,"f":0.3,"c":7.9,"g":100},{"name":"Fasolka szparagowa żółta surowa","kcal":31,"p":1.8,"f":0.1,"c":7.1,"g":100},{"name":"Feta","kcal":265,"p":14.2,"f":21.5,"c":3.9,"g":30},{"name":"Figi suszone","kcal":249,"p":3.3,"f":0.9,"c":63.9,"g":30},{"name":"Figi świeże","kcal":74,"p":0.8,"f":0.3,"c":19.2,"g":50},{"name":"Flądra (sola) pieczona","kcal":86,"p":15.2,"f":2.4,"c":0,"g":127},{"name":"Flądra (sola) surowa","kcal":70,"p":12.4,"f":1.9,"c":0,"g":163},{"name":"Flaki wołowe surowe","kcal":85,"p":12.1,"f":3.7,"c":0,"g":150},{"name":"Flan (krem karmelowy)","kcal":145,"p":4.5,"f":4,"c":22.8,"g":100},{"name":"Focaccia","kcal":249,"p":8.8,"f":7.9,"c":35.8,"g":57},{"name":"Frytki do pieczenia (placki tarte) mrożone","kcal":82,"p":2.1,"f":0.6,"c":17.7,"g":100},{"name":"Frytki mrożone","kcal":147,"p":2.2,"f":4.7,"c":24.8,"g":150},{"name":"Frytki z piekarnika","kcal":168,"p":2.7,"f":5.2,"c":28.7,"g":150},{"name":"Galaretka owocowa (żelka do smarowania)","kcal":266,"p":0.1,"f":0,"c":70,"g":20},{"name":"Gałka muszkatołowa","kcal":525,"p":5.8,"f":36.3,"c":49.3,"g":2.2},{"name":"Gęś bez skóry pieczona","kcal":238,"p":29,"f":12.7,"c":0,"g":150},{"name":"Gęś bez skóry surowa","kcal":161,"p":22.8,"f":7.1,"c":0,"g":150},{"name":"Gęś ze skórą pieczona","kcal":305,"p":25.2,"f":21.9,"c":0,"g":150},{"name":"Gęś ze skórą surowa","kcal":371,"p":15.9,"f":33.6,"c":0,"g":150},{"name":"Gin","kcal":250,"p":0,"f":0,"c":0.1,"g":47},{"name":"Ginger ale","kcal":34,"p":0,"f":0,"c":8.8,"g":250},{"name":"Gluten pszenny","kcal":370,"p":75.2,"f":1.9,"c":13.8,"g":10},{"name":"Gorczyca mielona","kcal":508,"p":26.1,"f":36.2,"c":28.1,"g":2},{"name":"Gouda","kcal":356,"p":24.9,"f":27.4,"c":2.2,"g":30},{"name":"Goździki","kcal":274,"p":6,"f":13,"c":65.5,"g":2.1},{"name":"Granola domowa","kcal":489,"p":13.7,"f":24.3,"c":53.9,"g":50},{"name":"Groch łuskany suchy","kcal":364,"p":23.1,"f":3.9,"c":61.6,"g":60},{"name":"Groch łuskany ugotowany","kcal":118,"p":8.3,"f":0.4,"c":21.1,"g":150},{"name":"Groszek cukrowy surowy","kcal":42,"p":2.8,"f":0.2,"c":7.5,"g":100},{"name":"Groszek mrożony gotowany","kcal":78,"p":5.2,"f":0.3,"c":14.3,"g":100},{"name":"Groszek z marchewką mrożony gotowany","kcal":48,"p":3.1,"f":0.4,"c":10.1,"g":100},{"name":"Groszek zielony gotowany","kcal":84,"p":5.4,"f":0.2,"c":15.6,"g":100},{"name":"Groszek zielony surowy","kcal":81,"p":5.4,"f":0.4,"c":14.4,"g":100},{"name":"Gruszka azjatycka (nashi)","kcal":42,"p":0.5,"f":0.2,"c":10.7,"g":122},{"name":"Gruszki suszone","kcal":262,"p":1.9,"f":0.6,"c":69.7,"g":30},{"name":"Gruszki z puszki w syropie","kcal":74,"p":0.2,"f":0.2,"c":19.1,"g":100},{"name":"Gruyère","kcal":413,"p":29.8,"f":32.3,"c":0.4,"g":28},{"name":"Gryka (ziarno)","kcal":343,"p":13.2,"f":3.4,"c":71.5,"g":50},{"name":"Grzanki","kcal":407,"p":11.9,"f":6.6,"c":73.5,"g":20},{"name":"Grzanki melba","kcal":390,"p":12.1,"f":3.2,"c":76.6,"g":20},{"name":"Grzyby enoki","kcal":37,"p":2.7,"f":0.3,"c":7.8,"g":100},{"name":"Grzyby maitake","kcal":31,"p":1.9,"f":0.2,"c":7,"g":100},{"name":"Grzyby portobello","kcal":22,"p":2.1,"f":0.3,"c":3.9,"g":84},{"name":"Grzyby shiitake surowe","kcal":34,"p":2.2,"f":0.5,"c":6.8,"g":100},{"name":"Grzyby shiitake suszone","kcal":296,"p":9.6,"f":1,"c":75.4,"g":10},{"name":"Guawa","kcal":68,"p":2.5,"f":0.9,"c":14.3,"g":55},{"name":"Guma do żucia","kcal":360,"p":0,"f":0.3,"c":96.7,"g":3},{"name":"Guma do żucia bez cukru","kcal":268,"p":0,"f":0.4,"c":94.8,"g":2},{"name":"Guma guar","kcal":332,"p":4.6,"f":0.5,"c":77.3,"g":2},{"name":"Halibut grenlandzki surowy","kcal":186,"p":14.4,"f":13.8,"c":0,"g":150},{"name":"Halibut pieczony","kcal":111,"p":22.5,"f":1.6,"c":0,"g":150},{"name":"Halibut surowy","kcal":91,"p":18.6,"f":1.3,"c":0,"g":150},{"name":"Hamburger wołowy grillowany (kotlet)","kcal":270,"p":25.8,"f":17.8,"c":0,"g":150},{"name":"Herbata czarna","kcal":1,"p":0,"f":0,"c":0.3,"g":250},{"name":"Herbata hibiskus","kcal":0,"p":0,"f":0,"c":0,"g":250},{"name":"Herbata oolong","kcal":1,"p":0,"f":0,"c":0.1,"g":250},{"name":"Herbata rumiankowa","kcal":1,"p":0,"f":0,"c":0.2,"g":250},{"name":"Herbata zielona","kcal":1,"p":0.2,"f":0,"c":0,"g":259},{"name":"Herbata zielona mrożona niesłodzona","kcal":0,"p":0,"f":0,"c":0,"g":250},{"name":"Herbata ziołowa","kcal":1,"p":0,"f":0,"c":0.2,"g":250},{"name":"Herbatniki (zwierzątka)","kcal":446,"p":6.9,"f":13.8,"c":74.1,"g":30},{"name":"Herbatniki Maria","kcal":406,"p":7,"f":10.6,"c":70.5,"g":30},{"name":"Herbatniki mleczne","kcal":446,"p":7.6,"f":13.8,"c":71.7,"g":30},{"name":"Homar gotowany","kcal":89,"p":19,"f":0.9,"c":0,"g":150},{"name":"Homar surowy","kcal":77,"p":16.5,"f":0.8,"c":0,"g":150},{"name":"Hummus domowy","kcal":177,"p":4.9,"f":8.6,"c":20.1,"g":40},{"name":"Ikra surowa","kcal":143,"p":22.3,"f":6.4,"c":1.5,"g":150},{"name":"Imbir mielony","kcal":335,"p":9,"f":4.2,"c":71.6,"g":1.8},{"name":"Imbir świeży","kcal":80,"p":1.8,"f":0.8,"c":17.8,"g":2.2},{"name":"Indyk z puszki","kcal":169,"p":23.7,"f":6.9,"c":1.5,"g":150},{"name":"Jabłka suszone (chipsy)","kcal":243,"p":0.9,"f":0.3,"c":65.9,"g":30},{"name":"Jabłko golden","kcal":57,"p":0.3,"f":0.1,"c":13.6,"g":169},{"name":"Jabłko gotowane","kcal":53,"p":0.3,"f":0.4,"c":13.6,"g":100},{"name":"Jabłko obrane","kcal":48,"p":0.3,"f":0.1,"c":12.8,"g":161},{"name":"Jagnięcina mielona grillowana","kcal":283,"p":24.8,"f":19.6,"c":0,"g":150},{"name":"Jagnięcina mielona surowa","kcal":282,"p":16.6,"f":23.4,"c":0,"g":150},{"name":"Jagody goji suszone","kcal":349,"p":14.3,"f":0.4,"c":77.1,"g":30},{"name":"Jajecznica","kcal":149,"p":10,"f":11,"c":1.6,"g":120},{"name":"Jajko kacze","kcal":185,"p":12.8,"f":13.8,"c":1.4,"g":70},{"name":"Jajko na twardo","kcal":155,"p":12.6,"f":10.6,"c":1.1,"g":50},{"name":"Jajko przepiórcze","kcal":158,"p":13.1,"f":11.1,"c":0.4,"g":9},{"name":"Jajko sadzone","kcal":196,"p":13.6,"f":14.8,"c":0.8,"g":46},{"name":"Jajko w koszulce","kcal":143,"p":12.5,"f":9.5,"c":0.7,"g":50},{"name":"Jarmuż gotowany","kcal":36,"p":2.9,"f":1.2,"c":5.3,"g":100},{"name":"Jarmuż surowy","kcal":35,"p":2.9,"f":1.5,"c":4.4,"g":100},{"name":"Jęczmień","kcal":354,"p":12.5,"f":2.3,"c":73.5,"g":50},{"name":"Jeżyny","kcal":43,"p":1.4,"f":0.5,"c":9.6,"g":100},{"name":"Jogurt grecki 2%","kcal":73,"p":9.9,"f":1.9,"c":3.9,"g":150},{"name":"Jogurt grecki owocowy","kcal":106,"p":7.3,"f":3,"c":12.3,"g":150},{"name":"Jogurt grecki truskawkowy 0%","kcal":82,"p":8.1,"f":0.1,"c":12.1,"g":150},{"name":"Jogurt mrożony","kcal":127,"p":3,"f":3.6,"c":21.6,"g":150},{"name":"Jogurt naturalny 0%","kcal":56,"p":5.7,"f":0.2,"c":7.7,"g":150},{"name":"Jogurt naturalny light","kcal":63,"p":5.2,"f":1.6,"c":7,"g":150},{"name":"Jogurt waniliowy","kcal":85,"p":4.9,"f":1.2,"c":13.8,"g":150},{"name":"Kabanosy wołowe wędzone","kcal":550,"p":21.5,"f":49.6,"c":5.4,"g":20},{"name":"Kaczka bez skóry pieczona","kcal":201,"p":23.5,"f":11.2,"c":0,"g":150},{"name":"Kaczka bez skóry surowa","kcal":135,"p":18.3,"f":6,"c":0.9,"g":150},{"name":"Kaczka ze skórą pieczona","kcal":337,"p":19,"f":28.4,"c":0,"g":150},{"name":"Kaczka ze skórą surowa","kcal":404,"p":11.5,"f":39.3,"c":0,"g":150},{"name":"Kajmak (dulce de leche)","kcal":315,"p":6.8,"f":7.3,"c":55.4,"g":20},{"name":"Kajzerka","kcal":293,"p":9.9,"f":4.3,"c":52.7,"g":57},{"name":"Kakao","kcal":228,"p":19.6,"f":13.7,"c":57.9,"g":10},{"name":"Kakao na mleku","kcal":77,"p":3.5,"f":2.3,"c":10.7,"g":264},{"name":"Kakao rozpuszczalne","kcal":398,"p":6.7,"f":4,"c":83.7,"g":15},{"name":"Kalafior gotowany","kcal":23,"p":1.8,"f":0.5,"c":4.1,"g":100},{"name":"Kalafior mrożony gotowany","kcal":19,"p":1.6,"f":0.2,"c":3.8,"g":100},{"name":"Kalafior surowy","kcal":25,"p":1.9,"f":0.3,"c":5,"g":100},{"name":"Kalafior zielony (romanesco)","kcal":31,"p":3,"f":0.3,"c":6.1,"g":100},{"name":"Kalarepa gotowana","kcal":29,"p":1.8,"f":0.1,"c":6.7,"g":100},{"name":"Kalarepa surowa","kcal":27,"p":1.7,"f":0.1,"c":6.2,"g":100},{"name":"Kalmary smażone","kcal":175,"p":17.9,"f":7.5,"c":7.8,"g":150},{"name":"Kalmary surowe","kcal":92,"p":15.6,"f":1.4,"c":3.1,"g":150},{"name":"Kapary","kcal":23,"p":2.4,"f":0.9,"c":4.9,"g":10},{"name":"Kapusta biała gotowana","kcal":23,"p":1.3,"f":0.1,"c":5.5,"g":100},{"name":"Kapusta biała surowa","kcal":25,"p":1.3,"f":0.1,"c":5.8,"g":100},{"name":"Kapusta czerwona gotowana","kcal":29,"p":1.5,"f":0.1,"c":6.9,"g":100},{"name":"Kapusta czerwona surowa","kcal":31,"p":1.4,"f":0.2,"c":7.4,"g":100},{"name":"Kapusta pekińska surowa","kcal":16,"p":1.2,"f":0.2,"c":3.2,"g":100},{"name":"Kapusta włoska surowa","kcal":27,"p":2,"f":0.1,"c":6.1,"g":100},{"name":"Karambola","kcal":31,"p":1,"f":0.3,"c":6.7,"g":91},{"name":"Karczoch gotowany","kcal":53,"p":2.9,"f":0.3,"c":11.9,"g":120},{"name":"Karczoch surowy","kcal":47,"p":3.3,"f":0.1,"c":10.5,"g":128},{"name":"Kardamon","kcal":311,"p":10.8,"f":6.7,"c":68.5,"g":2},{"name":"Karkówka chuda surowa","kcal":132,"p":18.7,"f":5.7,"c":0,"g":258},{"name":"Karkówka duszona","kcal":267,"p":25.1,"f":17.7,"c":0,"g":185},{"name":"Karkówka grillowana","kcal":259,"p":25.6,"f":16.6,"c":0,"g":169},{"name":"Karkówka surowa","kcal":186,"p":17.4,"f":12.4,"c":0,"g":288},{"name":"Karp pieczony","kcal":162,"p":22.9,"f":7.2,"c":0,"g":170},{"name":"Karp surowy","kcal":127,"p":17.8,"f":5.6,"c":0,"g":218},{"name":"Kasza jęczmienna (pęczak) sucha","kcal":352,"p":9.9,"f":1.2,"c":77.7,"g":60},{"name":"Kasza jęczmienna (pęczak) ugotowana","kcal":123,"p":2.3,"f":0.4,"c":28.2,"g":150},{"name":"Kasza kukurydziana","kcal":370,"p":7.1,"f":1.8,"c":79.5,"g":50},{"name":"Kasza kukurydziana (mąka pełnoziarnista)","kcal":362,"p":8.1,"f":3.6,"c":76.9,"g":50},{"name":"Kasza manna sucha","kcal":369,"p":10.6,"f":0.5,"c":78,"g":60},{"name":"Kaszka kukurydziana ugotowana na wodzie","kcal":71,"p":1.7,"f":0.5,"c":14.8,"g":100},{"name":"Kasztany jadalne pieczone","kcal":245,"p":3.2,"f":2.2,"c":53,"g":30},{"name":"Kasztany jadalne surowe","kcal":196,"p":1.6,"f":1.2,"c":44.2,"g":30},{"name":"Kawa bezkofeinowa","kcal":0,"p":0.1,"f":0,"c":0,"g":250},{"name":"Kawa mrożona z mlekiem (napój)","kcal":71,"p":2,"f":1.4,"c":12.6,"g":277},{"name":"Kawa zbożowa","kcal":6,"p":0.1,"f":0,"c":1.3,"g":254},{"name":"Kawa zbożowa (proszek)","kcal":360,"p":6,"f":2.5,"c":78.4,"g":3},{"name":"Kawior","kcal":264,"p":24.6,"f":17.9,"c":4,"g":15},{"name":"Keks","kcal":324,"p":2.9,"f":9.1,"c":61.6,"g":43},{"name":"Keks z bakaliami (placek)","kcal":311,"p":5.2,"f":10.2,"c":51.5,"g":50},{"name":"Kiełbasa grillowana","kcal":337,"p":12.4,"f":29.7,"c":5,"g":100},{"name":"Kiełbasa smażona","kcal":333,"p":12.4,"f":29.4,"c":4.8,"g":100},{"name":"Kiełbasa wędzona wieprzowa","kcal":309,"p":12,"f":28.2,"c":0.9,"g":68},{"name":"Kiełbasa wędzona wieprzowo-wołowa","kcal":301,"p":12.1,"f":26.6,"c":2,"g":100},{"name":"Kiełbasa wegetariańska","kcal":255,"p":20.3,"f":18.2,"c":8.1,"g":100},{"name":"Kiełbasa wieprzowa smażona","kcal":325,"p":18.5,"f":27.2,"c":1.4,"g":100},{"name":"Kiełbasa wieprzowa surowa (do smażenia)","kcal":288,"p":15.4,"f":24.8,"c":0.9,"g":100},{"name":"Kiełbasa włoska smażona","kcal":324,"p":18.4,"f":26.4,"c":1.9,"g":87},{"name":"Kiełbasa włoska surowa","kcal":290,"p":13.9,"f":24.3,"c":3,"g":101},{"name":"Kiełbasa z indyka i wołowiny wędzona","kcal":226,"p":13.1,"f":17.6,"c":3.9,"g":100},{"name":"Kiełbasa z indyka smażona","kcal":196,"p":23.9,"f":10.4,"c":0,"g":100},{"name":"Kiełbasa z indyka surowa","kcal":155,"p":18.8,"f":8.1,"c":0.5,"g":100},{"name":"Kiełbaski wiedeńskie z puszki","kcal":230,"p":10.5,"f":19.4,"c":2.6,"g":100},{"name":"Kiełki fasoli mung","kcal":30,"p":3,"f":0.2,"c":5.9,"g":30},{"name":"Kiełki lucerny","kcal":23,"p":4,"f":0.7,"c":2.1,"g":30},{"name":"Kiełki soczewicy","kcal":106,"p":9,"f":0.6,"c":22.1,"g":30},{"name":"Kiełki soi","kcal":122,"p":13.1,"f":6.7,"c":9.6,"g":30},{"name":"Kimchi","kcal":15,"p":1.1,"f":0.5,"c":2.4,"g":50},{"name":"Klementynki","kcal":47,"p":0.8,"f":0.1,"c":12,"g":74},{"name":"Klopsiki mrożone","kcal":286,"p":14.4,"f":22.2,"c":8.1,"g":100},{"name":"Klopsiki wegetariańskie","kcal":197,"p":21,"f":9,"c":8,"g":100},{"name":"Kminek","kcal":333,"p":19.8,"f":14.6,"c":49.9,"g":2.1},{"name":"Kokos świeży","kcal":354,"p":3.3,"f":33.5,"c":15.2,"g":30},{"name":"Kokosanki","kcal":460,"p":3,"f":22.6,"c":61.2,"g":30},{"name":"Koktajl owocowy z puszki","kcal":70,"p":0.5,"f":0.1,"c":18.8,"g":100},{"name":"Kolendra (liście)","kcal":23,"p":2.1,"f":0.5,"c":3.7,"g":5},{"name":"Kolendra (nasiona)","kcal":298,"p":12.4,"f":17.8,"c":55,"g":1.8},{"name":"Komosa ryżowa (quinoa) sucha","kcal":368,"p":14.1,"f":6.1,"c":64.2,"g":60},{"name":"Komosa ryżowa (quinoa) ugotowana","kcal":120,"p":4.4,"f":1.9,"c":21.3,"g":150},{"name":"Konopie łuskane","kcal":553,"p":31.6,"f":48.8,"c":8.7,"g":10},{"name":"Konserwa wołowa (corned beef)","kcal":250,"p":27.1,"f":14.9,"c":0,"g":50},{"name":"Koper włoski (fenkuł)","kcal":31,"p":1.2,"f":0.2,"c":7.3,"g":100},{"name":"Koper włoski (nasiona)","kcal":345,"p":15.8,"f":14.9,"c":52.3,"g":2},{"name":"Koperek","kcal":43,"p":3.5,"f":1.1,"c":7,"g":5},{"name":"Koperek suszony","kcal":253,"p":20,"f":4.4,"c":55.8,"g":1},{"name":"Kostka rosołowa","kcal":198,"p":14.6,"f":4.7,"c":23.5,"g":10},{"name":"Kotlet cielęcy grillowany","kcal":159,"p":29.8,"f":4.4,"c":0.1,"g":153},{"name":"Kotlet schabowy smażony (bez panierki)","kcal":238,"p":27.6,"f":13.3,"c":0,"g":172},{"name":"Kotlet schabowy z kością surowy (sam schab)","kcal":127,"p":22,"f":3.7,"c":0,"g":178},{"name":"Kotlety krabowe","kcal":155,"p":20.2,"f":7.5,"c":0.5,"g":60},{"name":"Krab gotowany","kcal":83,"p":17.9,"f":0.7,"c":0,"g":150},{"name":"Krab surowy","kcal":87,"p":18.1,"f":1.1,"c":0,"g":150},{"name":"Krakersy (typu Ritz)","kcal":510,"p":6.6,"f":26.4,"c":61.3,"g":30},{"name":"Krakersy graham","kcal":430,"p":6.7,"f":10.6,"c":77.7,"g":30},{"name":"Krakersy pełnoziarniste","kcal":398,"p":7.1,"f":10.7,"c":68.2,"g":30},{"name":"Krakersy pszenne","kcal":455,"p":7.3,"f":16.4,"c":70.7,"g":30},{"name":"Krakersy razowe","kcal":427,"p":10.6,"f":14.1,"c":69.5,"g":30},{"name":"Krakersy ryżowe","kcal":416,"p":10,"f":5,"c":82.6,"g":30},{"name":"Krakersy serowe","kcal":489,"p":10.9,"f":22.7,"c":59.4,"g":30},{"name":"Krakersy solone","kcal":418,"p":9.5,"f":8.6,"c":74,"g":30},{"name":"Krakersy wieloziarniste","kcal":482,"p":7.1,"f":20.4,"c":67.6,"g":30},{"name":"Krakersy wodne","kcal":384,"p":7.1,"f":7.1,"c":72.8,"g":30},{"name":"Krem czekoladowo-orzechowy","kcal":539,"p":5.4,"f":29.7,"c":62.4,"g":20},{"name":"Krem jajeczny pieczony","kcal":104,"p":5,"f":4.6,"c":11,"g":100},{"name":"Krem z pieczarek z puszki","kcal":39,"p":0.7,"f":2.6,"c":3.3,"g":262},{"name":"Krewetki gotowane","kcal":119,"p":22.8,"f":1.7,"c":1.5,"g":150},{"name":"Krewetki panierowane smażone","kcal":242,"p":21.4,"f":12.3,"c":11.5,"g":150},{"name":"Krewetki surowe","kcal":85,"p":20.1,"f":0.5,"c":0,"g":150},{"name":"Krewetki z puszki","kcal":100,"p":20.4,"f":1.4,"c":0,"g":150},{"name":"Krokant orzechowy","kcal":486,"p":7.6,"f":19,"c":71.2,"g":30},{"name":"Królik duszony","kcal":206,"p":30.4,"f":8.4,"c":0,"g":150},{"name":"Królik pieczony","kcal":197,"p":29.1,"f":8.1,"c":0,"g":150},{"name":"Królik surowy","kcal":136,"p":20.1,"f":5.5,"c":0,"g":150},{"name":"Krówki (karmelki)","kcal":382,"p":4.6,"f":8.1,"c":77,"g":20},{"name":"Kruche ciasteczka","kcal":514,"p":5.4,"f":26.2,"c":63.8,"g":30},{"name":"Krupnik wołowy","kcal":52,"p":2.8,"f":1,"c":7.9,"g":220},{"name":"Kruszonka jabłkowa","kcal":161,"p":1.8,"f":3.4,"c":30.8,"g":100},{"name":"Kukurydza mrożona gotowana","kcal":81,"p":2.5,"f":0.7,"c":19.3,"g":100},{"name":"Kukurydza świeża gotowana","kcal":96,"p":3.4,"f":1.5,"c":21,"g":89},{"name":"Kukurydza świeża surowa","kcal":86,"p":3.3,"f":1.4,"c":18.7,"g":143},{"name":"Kukurydza z papryką z puszki","kcal":75,"p":2.3,"f":0.6,"c":18.2,"g":100},{"name":"Kukurydza z puszki","kcal":67,"p":2.3,"f":1.2,"c":14.3,"g":100},{"name":"Kumin","kcal":375,"p":17.8,"f":22.3,"c":44.2,"g":2.1},{"name":"Kurczak (mięso bez skóry) gotowany","kcal":177,"p":27.3,"f":6.7,"c":0,"g":150},{"name":"Kurczak (mięso bez skóry) pieczony","kcal":190,"p":28.9,"f":7.4,"c":0,"g":150},{"name":"Kurczak (mięso bez skóry) smażony","kcal":219,"p":30.6,"f":9.1,"c":1.7,"g":150},{"name":"Kurczak (mięso bez skóry) surowy","kcal":119,"p":21.4,"f":3.1,"c":0,"g":150},{"name":"Kurczak w panierce smażony","kcal":289,"p":22.5,"f":17.4,"c":9.4,"g":150},{"name":"Kurczak z puszki","kcal":165,"p":21.8,"f":8,"c":0,"g":150},{"name":"Kurczak ze skórą gotowany","kcal":219,"p":24.7,"f":12.6,"c":0,"g":150},{"name":"Kurczak ze skórą pieczony","kcal":239,"p":27.3,"f":13.6,"c":0,"g":150},{"name":"Kurczak ze skórą surowy","kcal":215,"p":18.6,"f":15.1,"c":0,"g":150},{"name":"Kurki surowe","kcal":32,"p":1.5,"f":0.5,"c":6.9,"g":100},{"name":"Kurkuma","kcal":312,"p":9.7,"f":3.2,"c":67.1,"g":3},{"name":"Kuskus suchy","kcal":376,"p":12.8,"f":0.6,"c":77.4,"g":60},{"name":"Kuskus ugotowany","kcal":112,"p":3.8,"f":0.2,"c":23.2,"g":150},{"name":"Labraks surowy","kcal":97,"p":17.7,"f":2.3,"c":0,"g":159},{"name":"Lemoniada","kcal":40,"p":0.1,"f":0,"c":10.4,"g":261},{"name":"Liczi","kcal":66,"p":0.8,"f":0.4,"c":16.5,"g":100},{"name":"Ligawa pieczona","kcal":163,"p":29.9,"f":3.9,"c":0,"g":150},{"name":"Ligawa surowa","kcal":121,"p":23.4,"f":3,"c":0,"g":140},{"name":"Likier kawowy","kcal":308,"p":0.1,"f":0.3,"c":32.2,"g":59},{"name":"Likier kawowy ze śmietanką","kcal":327,"p":2.8,"f":15.7,"c":20.9,"g":53},{"name":"Limonka","kcal":30,"p":0.7,"f":0.2,"c":10.5,"g":67},{"name":"Liść laurowy","kcal":313,"p":7.6,"f":8.4,"c":75,"g":0.6},{"name":"Liście buraka (botwina)","kcal":22,"p":2.2,"f":0.1,"c":4.3,"g":100},{"name":"Liście winogron","kcal":93,"p":5.6,"f":2.1,"c":17.3,"g":100},{"name":"Lody czekoladowe","kcal":216,"p":3.8,"f":11,"c":28.2,"g":100},{"name":"Lody czekoladowe z automatu","kcal":222,"p":4.1,"f":13,"c":22.2,"g":100},{"name":"Lody kanapka","kcal":237,"p":4.3,"f":8.6,"c":37.1,"g":100},{"name":"Lody na patyku w czekoladzie","kcal":331,"p":4.1,"f":24.1,"c":24.5,"g":50},{"name":"Lody na patyku z orzechami","kcal":303,"p":5.6,"f":25.8,"c":11.9,"g":100},{"name":"Lody truskawkowe","kcal":192,"p":3.2,"f":8.4,"c":27.6,"g":100},{"name":"Lody waniliowe","kcal":207,"p":3.5,"f":11,"c":23.6,"g":100},{"name":"Lody waniliowe light","kcal":180,"p":4.8,"f":4.8,"c":29.5,"g":100},{"name":"Lody wodne","kcal":79,"p":0,"f":0.2,"c":19.2,"g":100},{"name":"Łój wołowy","kcal":854,"p":1.5,"f":94,"c":0,"g":10},{"name":"Łopatka wieprzowa chuda surowa","kcal":148,"p":19.6,"f":7.1,"c":0,"g":150},{"name":"Łopatka wieprzowa pieczona","kcal":292,"p":23.3,"f":21.4,"c":0,"g":150},{"name":"Łopatka wieprzowa surowa","kcal":236,"p":17.2,"f":18,"c":0,"g":150},{"name":"Łopatka wołowa (pieczeń) duszona","kcal":214,"p":34.7,"f":7.4,"c":0,"g":150},{"name":"Łopatka wołowa duszona","kcal":253,"p":31.1,"f":13.3,"c":0,"g":150},{"name":"Łopatka wołowa surowa","kcal":132,"p":22.1,"f":4.2,"c":0,"g":150},{"name":"Łopatka wołowa z tłuszczem duszona","kcal":334,"p":27.2,"f":24.1,"c":0,"g":150},{"name":"Łosoś czerwony (sockeye) pieczony","kcal":156,"p":26.5,"f":5.6,"c":0,"g":150},{"name":"Łosoś czerwony (sockeye) surowy","kcal":131,"p":22.2,"f":4.7,"c":0,"g":150},{"name":"Łosoś dziki pieczony","kcal":182,"p":25.4,"f":8.1,"c":0,"g":150},{"name":"Łosoś dziki surowy","kcal":142,"p":19.8,"f":6.3,"c":0,"g":150},{"name":"Łosoś hodowlany pieczony","kcal":206,"p":22.1,"f":12.3,"c":0,"g":150},{"name":"Łosoś hodowlany surowy","kcal":208,"p":20.4,"f":13.4,"c":0,"g":150},{"name":"Łosoś z puszki","kcal":138,"p":23.1,"f":5,"c":0,"g":150},{"name":"Maca","kcal":395,"p":10,"f":1.4,"c":83.7,"g":5},{"name":"Mahi-mahi surowa","kcal":85,"p":18.5,"f":0.7,"c":0,"g":204},{"name":"Majeranek","kcal":271,"p":12.7,"f":7,"c":60.6,"g":0.6},{"name":"Mak","kcal":525,"p":18,"f":41.6,"c":28.1,"g":10},{"name":"Mąka chleba świętojańskiego (karob)","kcal":222,"p":4.6,"f":0.7,"c":88.9,"g":60},{"name":"Mąka chlebowa","kcal":361,"p":12,"f":1.7,"c":72.5,"g":60},{"name":"Mąka gryczana","kcal":335,"p":12.6,"f":3.1,"c":70.6,"g":60},{"name":"Mąka jaglana","kcal":382,"p":10.8,"f":4.2,"c":75.1,"g":60},{"name":"Mąka kukurydziana","kcal":361,"p":6.9,"f":3.9,"c":76.8,"g":60},{"name":"Mąka kukurydziana (masa)","kcal":363,"p":8.5,"f":3.7,"c":76.6,"g":60},{"name":"Mąka owsiana","kcal":404,"p":14.7,"f":9.1,"c":65.7,"g":60},{"name":"Mąka pszenna pełnoziarnista","kcal":332,"p":9.6,"f":1.9,"c":74.5,"g":60},{"name":"Mąka ryżowa brązowa","kcal":363,"p":7.2,"f":2.8,"c":76.5,"g":60},{"name":"Mąka tortowa","kcal":362,"p":8.2,"f":0.9,"c":78,"g":60},{"name":"Mąka z ciecierzycy","kcal":387,"p":22.4,"f":6.7,"c":57.8,"g":60},{"name":"Mąka ziemniaczana","kcal":357,"p":6.9,"f":0.3,"c":83.1,"g":10},{"name":"Mąka żytnia jasna","kcal":357,"p":9.8,"f":1.3,"c":76.7,"g":60},{"name":"Mąka żytnia razowa","kcal":325,"p":15.9,"f":2.2,"c":68.6,"g":60},{"name":"Mąka żytnia typ 720","kcal":349,"p":10.9,"f":1.5,"c":75.4,"g":60},{"name":"Makaron bezglutenowy ugotowany","kcal":179,"p":3.2,"f":1,"c":38,"g":150},{"name":"Makaron chow mein","kcal":471,"p":10.9,"f":21.2,"c":63.6,"g":50},{"name":"Makaron domowy jajeczny ugotowany","kcal":130,"p":5.3,"f":1.7,"c":23.5,"g":150},{"name":"Makaron jajeczny suchy","kcal":384,"p":14.2,"f":4.4,"c":71.3,"g":60},{"name":"Makaron jajeczny ugotowany","kcal":138,"p":4.5,"f":2.1,"c":25.2,"g":150},{"name":"Makaron kukurydziany bezglutenowy suchy","kcal":357,"p":7.5,"f":2.1,"c":79.3,"g":60},{"name":"Makaron kukurydziany bezglutenowy ugotowany","kcal":126,"p":2.6,"f":0.7,"c":27.9,"g":150},{"name":"Makaron pełnoziarnisty ugotowany","kcal":149,"p":6,"f":1.7,"c":30.1,"g":150},{"name":"Makaron ryżowy suchy","kcal":364,"p":6,"f":0.6,"c":80.2,"g":60},{"name":"Makaron ryżowy ugotowany","kcal":108,"p":1.8,"f":0.2,"c":24,"g":150},{"name":"Makaron soba suchy","kcal":336,"p":14.4,"f":0.7,"c":74.6,"g":60},{"name":"Makaron soba ugotowany","kcal":99,"p":5.1,"f":0.1,"c":21.4,"g":150},{"name":"Makaron sojowy (szklany)","kcal":351,"p":0.2,"f":0.1,"c":86.1,"g":50},{"name":"Makaron somen ugotowany","kcal":131,"p":4,"f":0.2,"c":27.5,"g":150},{"name":"Makaron świeży","kcal":288,"p":11.3,"f":2.3,"c":54.7,"g":120},{"name":"Makaron świeży ugotowany","kcal":131,"p":5.2,"f":1.1,"c":24.9,"g":150},{"name":"Makaron szpinakowy suchy","kcal":372,"p":13.3,"f":1.6,"c":74.8,"g":60},{"name":"Makrela atlantycka pieczona","kcal":262,"p":23.9,"f":17.8,"c":0,"g":88},{"name":"Makrela pieczona","kcal":262,"p":23.9,"f":17.8,"c":0,"g":176},{"name":"Makrela solona","kcal":305,"p":18.5,"f":25.1,"c":0,"g":80},{"name":"Makrela surowa","kcal":205,"p":18.6,"f":13.9,"c":0,"g":112},{"name":"Makrela z puszki","kcal":156,"p":23.2,"f":6.3,"c":0,"g":150},{"name":"Maliny mrożone","kcal":56,"p":1.1,"f":0.8,"c":12.6,"g":100},{"name":"Małże (vongole) gotowane","kcal":148,"p":25.6,"f":1.9,"c":5.1,"g":150},{"name":"Małże (vongole) surowe","kcal":86,"p":14.7,"f":1,"c":3.6,"g":150},{"name":"Małże gotowane","kcal":172,"p":23.8,"f":4.5,"c":7.4,"g":150},{"name":"Małże surowe","kcal":86,"p":11.9,"f":2.2,"c":3.7,"g":150},{"name":"Mandarynki z puszki","kcal":38,"p":0.8,"f":0,"c":9.4,"g":100},{"name":"Mango suszone","kcal":319,"p":2.5,"f":1.2,"c":78.6,"g":30},{"name":"Marakuja","kcal":97,"p":2.2,"f":0.7,"c":23.4,"g":100},{"name":"Marchew gotowana","kcal":35,"p":0.8,"f":0.2,"c":8.2,"g":46},{"name":"Marchew mrożona gotowana","kcal":37,"p":0.6,"f":0.7,"c":7.7,"g":100},{"name":"Marchew surowa","kcal":41,"p":0.9,"f":0.2,"c":9.6,"g":61},{"name":"Marchew z puszki","kcal":25,"p":0.6,"f":0.2,"c":5.5,"g":100},{"name":"Marchewka mini","kcal":35,"p":0.6,"f":0.1,"c":8.2,"g":100},{"name":"Margaryna 40%","kcal":401,"p":0.3,"f":44.5,"c":0,"g":10},{"name":"Margaryna do smarowania","kcal":606,"p":0.1,"f":68.3,"c":0.6,"g":14},{"name":"Margaryna light","kcal":349,"p":0.2,"f":38,"c":1.5,"g":10},{"name":"Margaryna w kostce","kcal":717,"p":0.2,"f":80.7,"c":0.7,"g":14},{"name":"Marmolada pomarańczowa","kcal":246,"p":0.3,"f":0,"c":66.3,"g":20},{"name":"Masa marcepanowa","kcal":458,"p":9,"f":27.7,"c":47.8,"g":30},{"name":"Maślanka pełnotłusta","kcal":62,"p":3.2,"f":3.3,"c":4.9,"g":259},{"name":"Masło klarowane (ghee)","kcal":900,"p":0,"f":100,"c":0,"g":10},{"name":"Masło light","kcal":499,"p":3.3,"f":55.1,"c":0,"g":14},{"name":"Masło migdałowe","kcal":614,"p":21,"f":55.5,"c":18.8,"g":16},{"name":"Masło niesolone","kcal":717,"p":0.8,"f":81.1,"c":0.1,"g":10},{"name":"Masło orzechowe kremowe","kcal":598,"p":22.2,"f":51.4,"c":22.3,"g":16},{"name":"Masło orzechowe light","kcal":520,"p":25.9,"f":34,"c":35.6,"g":18},{"name":"Masło orzechowe z kawałkami","kcal":589,"p":24.1,"f":49.9,"c":21.6,"g":16},{"name":"Masło słonecznikowe","kcal":617,"p":17.3,"f":55.2,"c":23.3,"g":16},{"name":"Masło z nerkowców","kcal":587,"p":17.6,"f":49.4,"c":27.6,"g":16},{"name":"Melasa","kcal":290,"p":0,"f":0.1,"c":74.7,"g":20},{"name":"Melon kantalupa","kcal":34,"p":0.8,"f":0.2,"c":8.2,"g":100},{"name":"Melon miodowy","kcal":36,"p":0.5,"f":0.1,"c":9.1,"g":100},{"name":"Mięso mielone wieprzowe smażone","kcal":297,"p":25.7,"f":20.8,"c":0,"g":150},{"name":"Mięso mielone wieprzowe surowe","kcal":263,"p":16.9,"f":21.2,"c":0,"g":150},{"name":"Mięso mielone z indyka smażone","kcal":203,"p":27.4,"f":10.4,"c":0,"g":82},{"name":"Mięso mielone z kurczaka smażone","kcal":189,"p":23.3,"f":10.9,"c":0,"g":150},{"name":"Mieszanka orzechów prażonych","kcal":607,"p":19.5,"f":53.5,"c":22.4,"g":30},{"name":"Mieszanka studencka","kcal":462,"p":13.8,"f":29.4,"c":44.9,"g":30},{"name":"Mieszanka studencka z czekoladą","kcal":484,"p":14.2,"f":31.9,"c":44.9,"g":30},{"name":"Mieszanka warzyw mrożona gotowana","kcal":65,"p":2.9,"f":0.1,"c":13.1,"g":100},{"name":"Mieszanka warzyw z puszki","kcal":49,"p":2.6,"f":0.2,"c":9.3,"g":100},{"name":"Mięta suszona","kcal":285,"p":19.9,"f":6,"c":52,"g":0.5},{"name":"Mięta świeża","kcal":70,"p":3.8,"f":0.9,"c":14.9,"g":5},{"name":"Migdały blanszowane","kcal":590,"p":21.4,"f":52.5,"c":18.7,"g":30},{"name":"Migdały prażone","kcal":598,"p":21,"f":52.5,"c":21,"g":30},{"name":"Migdały w cukrze (drażetki)","kcal":465,"p":10,"f":17.9,"c":68.3,"g":30},{"name":"Migdały w miodzie","kcal":594,"p":18.2,"f":49.9,"c":27.9,"g":30},{"name":"Minestrone z puszki","kcal":34,"p":1.8,"f":1,"c":4.7,"g":255},{"name":"Mintaj (czarniak) pieczony","kcal":118,"p":24.9,"f":1.3,"c":0,"g":150},{"name":"Mintaj (czarniak) surowy","kcal":92,"p":19.4,"f":1,"c":0,"g":150},{"name":"Miso","kcal":198,"p":12.8,"f":6,"c":25.4,"g":15},{"name":"Mleko 1%","kcal":42,"p":3.4,"f":1,"c":5,"g":258},{"name":"Mleko czekoladowe","kcal":83,"p":3.2,"f":3.4,"c":10.3,"g":264},{"name":"Mleko kokosowe","kcal":197,"p":2,"f":21.3,"c":2.8,"g":100},{"name":"Mleko kokosowe świeże","kcal":230,"p":2.3,"f":23.8,"c":5.5,"g":100},{"name":"Mleko kokosowe z puszki","kcal":197,"p":2,"f":21.3,"c":2.8,"g":100},{"name":"Mleko kozie","kcal":69,"p":3.6,"f":4.1,"c":4.5,"g":258},{"name":"Mleko odtłuszczone 0,5%","kcal":35,"p":3.4,"f":0.2,"c":4.9,"g":259},{"name":"Mleko w proszku odtłuszczone","kcal":362,"p":36.2,"f":0.8,"c":52,"g":25},{"name":"Mleko w proszku pełne","kcal":496,"p":26.3,"f":26.7,"c":38.4,"g":25},{"name":"Mniszek lekarski (liście)","kcal":45,"p":2.7,"f":0.7,"c":9.2,"g":30},{"name":"Morela","kcal":48,"p":1.4,"f":0.4,"c":11.1,"g":100},{"name":"Morwa","kcal":43,"p":1.4,"f":0.4,"c":9.8,"g":100},{"name":"Mostek wołowy duszony","kcal":218,"p":29.8,"f":10.1,"c":0,"g":150},{"name":"Mostek wołowy surowy","kcal":157,"p":20.7,"f":7.4,"c":0.6,"g":150},{"name":"Mozzarella świeża","kcal":299,"p":22.2,"f":22.1,"c":2.4,"g":60},{"name":"Mozzarella tarta","kcal":295,"p":23.8,"f":19.8,"c":5.6,"g":28},{"name":"Mozzarella twarda (do pizzy)","kcal":318,"p":21.6,"f":24.6,"c":2.5,"g":30},{"name":"Muffinka angielska","kcal":223,"p":8.7,"f":2,"c":44.8,"g":57},{"name":"Muffinka z borówkami","kcal":375,"p":4.5,"f":16.1,"c":53,"g":113},{"name":"Mus czekoladowy","kcal":225,"p":4.1,"f":16,"c":16.1,"g":100},{"name":"Mus jabłkowy bez cukru","kcal":42,"p":0.2,"f":0.1,"c":11.3,"g":100},{"name":"Mus jabłkowy słodzony","kcal":68,"p":0.2,"f":0.2,"c":17.5,"g":100},{"name":"Naan","kcal":291,"p":9.6,"f":5.7,"c":50.4,"g":90},{"name":"Naan pełnoziarnisty","kcal":286,"p":10.2,"f":6.7,"c":46.2,"g":106},{"name":"Nachosy (chipsy kukurydziane)","kcal":472,"p":7.1,"f":20.7,"c":67.8,"g":30},{"name":"Nachosy serowe","kcal":519,"p":7.4,"f":27.4,"c":60.8,"g":30},{"name":"Nadzienie jabłkowe","kcal":100,"p":0.1,"f":0.1,"c":26.1,"g":100},{"name":"Nadzienie wiśniowe","kcal":115,"p":0.4,"f":0.1,"c":28,"g":100},{"name":"Napój energetyczny bez cukru","kcal":4,"p":0.4,"f":0,"c":0.4,"g":254},{"name":"Napój gazowany cytrynowo-limonkowy","kcal":41,"p":0.1,"f":0,"c":10.4,"g":260},{"name":"Napój migdałowy niesłodzony","kcal":15,"p":0.4,"f":1,"c":1.3,"g":277},{"name":"Napój migdałowy słodzony","kcal":38,"p":0.4,"f":1,"c":6.6,"g":254},{"name":"Napój owocowy (poncz)","kcal":48,"p":0,"f":0,"c":12,"g":262},{"name":"Napój ryżowy","kcal":47,"p":0.3,"f":1,"c":9.2,"g":254},{"name":"Napój sojowy","kcal":45,"p":2.9,"f":2,"c":3.5,"g":257},{"name":"Napój żurawinowy","kcal":52,"p":0,"f":0.3,"c":12.2,"g":286},{"name":"Natka pietruszki","kcal":36,"p":3,"f":0.8,"c":6.3,"g":5},{"name":"Nektarynka","kcal":44,"p":1.1,"f":0.3,"c":10.6,"g":142},{"name":"Nerki wieprzowe surowe","kcal":100,"p":16.5,"f":3.2,"c":0,"g":150},{"name":"Nerki wołowe surowe","kcal":99,"p":17.4,"f":3.1,"c":0.3,"g":150},{"name":"Noga z kurczaka ze skórą gotowana","kcal":220,"p":24.2,"f":12.9,"c":0,"g":125},{"name":"Noga z kurczaka ze skórą pieczona","kcal":184,"p":24,"f":9,"c":0,"g":133},{"name":"Noga z kurczaka ze skórą surowa","kcal":214,"p":16.4,"f":15.9,"c":0.2,"g":185},{"name":"Nori (wodorosty)","kcal":35,"p":5.8,"f":0.3,"c":5.1,"g":3},{"name":"Nóżki wieprzowe gotowane (galareta)","kcal":238,"p":21.9,"f":16.1,"c":0,"g":150},{"name":"Nóżki wieprzowe surowe","kcal":212,"p":23.2,"f":12.6,"c":0,"g":150},{"name":"Nugat z migdałami","kcal":398,"p":3.3,"f":1.7,"c":92.4,"g":30},{"name":"Ocet balsamiczny","kcal":88,"p":0.5,"f":0,"c":17,"g":5.3},{"name":"Ocet jabłkowy","kcal":21,"p":0,"f":0,"c":0.9,"g":5},{"name":"Ocet spirytusowy","kcal":18,"p":0,"f":0,"c":0,"g":5},{"name":"Ocet winny","kcal":19,"p":0,"f":0,"c":0.3,"g":5},{"name":"Odżywka białkowa (WPC)","kcal":352,"p":78.1,"f":1.6,"c":6.2,"g":30},{"name":"Odżywka białkowa izolat (WPI)","kcal":359,"p":58.1,"f":1.2,"c":29.1,"g":30},{"name":"Odżywka białkowa sojowa","kcal":388,"p":55.6,"f":5.6,"c":28.9,"g":30},{"name":"Ogórek konserwowy (koperkowy)","kcal":12,"p":0.5,"f":0.3,"c":2.4,"g":35},{"name":"Ogórek obrany","kcal":10,"p":0.6,"f":0.2,"c":2.2,"g":201},{"name":"Ogórek ze skórką","kcal":15,"p":0.7,"f":0.1,"c":3.6,"g":100},{"name":"Okoń pieczony","kcal":117,"p":24.9,"f":1.2,"c":0,"g":150},{"name":"Okoń słodkowodny pieczony","kcal":146,"p":24.2,"f":4.7,"c":0,"g":150},{"name":"Okoń słodkowodny surowy","kcal":114,"p":18.9,"f":3.7,"c":0,"g":79},{"name":"Okoń surowy","kcal":91,"p":19.4,"f":0.9,"c":0,"g":60},{"name":"Okra surowa","kcal":33,"p":1.9,"f":0.2,"c":7.5,"g":100},{"name":"Olej arachidowy","kcal":884,"p":0,"f":100,"c":0,"g":14},{"name":"Olej kokosowy","kcal":892,"p":0,"f":99.1,"c":0,"g":14},{"name":"Olej kukurydziany","kcal":900,"p":0,"f":100,"c":0,"g":14},{"name":"Olej lniany","kcal":884,"p":0.1,"f":100,"c":0,"g":14},{"name":"Olej sezamowy","kcal":884,"p":0,"f":100,"c":0,"g":14},{"name":"Olej słonecznikowy","kcal":884,"p":0,"f":100,"c":0,"g":14},{"name":"Olej z awokado","kcal":884,"p":0,"f":100,"c":0,"g":14},{"name":"Oliwki czarne","kcal":116,"p":0.8,"f":10.9,"c":6,"g":30},{"name":"Oliwki zielone","kcal":145,"p":1,"f":15.3,"c":3.8,"g":30},{"name":"Omlet","kcal":154,"p":10.6,"f":11.7,"c":0.6,"g":120},{"name":"Oranżada pomarańczowa","kcal":48,"p":0,"f":0,"c":12.3,"g":262},{"name":"Oranżada winogronowa","kcal":43,"p":0,"f":0,"c":11.2,"g":262},{"name":"Oregano","kcal":265,"p":9,"f":4.3,"c":68.9,"g":1},{"name":"Orkisz suchy","kcal":338,"p":14.6,"f":2.4,"c":70.2,"g":60},{"name":"Orkisz ugotowany","kcal":127,"p":5.5,"f":0.8,"c":26.4,"g":150},{"name":"Orzechy brazylijskie","kcal":659,"p":14.3,"f":67.1,"c":11.7,"g":30},{"name":"Orzechy laskowe prażone","kcal":646,"p":15,"f":62.4,"c":17.6,"g":30},{"name":"Orzechy makadamia","kcal":718,"p":7.9,"f":75.8,"c":13.8,"g":30},{"name":"Orzechy nerkowca prażone","kcal":574,"p":15.3,"f":46.4,"c":32.7,"g":30},{"name":"Orzechy pekan","kcal":691,"p":9.2,"f":72,"c":13.9,"g":30},{"name":"Orzechy włoskie czarne","kcal":619,"p":24.1,"f":59.3,"c":9.6,"g":30},{"name":"Orzeszki piniowe","kcal":673,"p":13.7,"f":68.4,"c":13.1,"g":30},{"name":"Orzeszki w czekoladzie","kcal":519,"p":13.1,"f":33.5,"c":49.7,"g":30},{"name":"Orzeszki ziemne prażone","kcal":587,"p":24.4,"f":49.7,"c":21.3,"g":30},{"name":"Orzeszki ziemne smażone","kcal":599,"p":28,"f":52.5,"c":15.3,"g":30},{"name":"Orzeszki ziemne surowe","kcal":567,"p":25.8,"f":49.2,"c":16.1,"g":30},{"name":"Ośmiornica gotowana","kcal":164,"p":29.8,"f":2.1,"c":4.4,"g":150},{"name":"Ośmiornica surowa","kcal":82,"p":14.9,"f":1,"c":2.2,"g":150},{"name":"Ostrygi surowe","kcal":51,"p":5.7,"f":1.7,"c":2.7,"g":150},{"name":"Otręby owsiane","kcal":246,"p":17.3,"f":7,"c":66.2,"g":10},{"name":"Otręby pszenne","kcal":216,"p":15.6,"f":4.2,"c":64.5,"g":10},{"name":"Owies","kcal":389,"p":16.9,"f":6.9,"c":66.3,"g":50},{"name":"Owoce czarnego bzu","kcal":73,"p":0.7,"f":0.5,"c":18.4,"g":100},{"name":"Owoce kandyzowane","kcal":322,"p":0.3,"f":0.1,"c":82.7,"g":20},{"name":"Owsianka na wodzie","kcal":71,"p":2.5,"f":1.5,"c":12,"g":300},{"name":"Ozór wieprzowy duszony","kcal":271,"p":24.1,"f":18.6,"c":0,"g":100},{"name":"Ozór wieprzowy surowy","kcal":225,"p":16.3,"f":17.2,"c":0,"g":150},{"name":"Ozór wołowy gotowany","kcal":284,"p":19.3,"f":22.3,"c":0,"g":150},{"name":"Ozór wołowy surowy","kcal":224,"p":14.9,"f":16.1,"c":3.7,"g":150},{"name":"Pączek (donut) zwykły","kcal":434,"p":5.3,"f":24.9,"c":47.1,"g":52},{"name":"Pączek drożdżowy z lukrem","kcal":421,"p":6.1,"f":22.7,"c":47.9,"g":64},{"name":"Pączek francuski (cruller)","kcal":412,"p":3.1,"f":18.3,"c":59.5,"g":60},{"name":"Pączek z kremem","kcal":361,"p":6.4,"f":24.5,"c":30,"g":85},{"name":"Pączek z marmoladą","kcal":340,"p":5.9,"f":18.7,"c":39,"g":85},{"name":"Pak choi gotowana","kcal":12,"p":1.6,"f":0.2,"c":1.8,"g":100},{"name":"Pak choi surowa","kcal":13,"p":1.5,"f":0.2,"c":2.2,"g":100},{"name":"Paluszki chlebowe (grissini)","kcal":412,"p":12,"f":9.5,"c":68.4,"g":30},{"name":"Paluszki w czekoladzie (biszkoptowe)","kcal":447,"p":10,"f":22.5,"c":51.1,"g":30},{"name":"Papaja","kcal":43,"p":0.5,"f":0.3,"c":10.8,"g":157},{"name":"Papryczka chili czerwona","kcal":40,"p":1.9,"f":0.4,"c":8.8,"g":15},{"name":"Papryczka chili zielona","kcal":40,"p":2,"f":0.2,"c":9.5,"g":15},{"name":"Papryczka jalapeño","kcal":29,"p":0.9,"f":0.4,"c":6.5,"g":15},{"name":"Papryka czerwona gotowana","kcal":28,"p":0.9,"f":0.2,"c":6.7,"g":100},{"name":"Papryka czerwona smażona","kcal":133,"p":1,"f":12.8,"c":6.6,"g":100},{"name":"Papryka czerwona surowa","kcal":26,"p":1,"f":0.3,"c":6,"g":119},{"name":"Papryka słodka mielona","kcal":282,"p":14.1,"f":12.9,"c":54,"g":2.3},{"name":"Papryka zielona gotowana","kcal":28,"p":0.9,"f":0.2,"c":6.7,"g":100},{"name":"Papryka zielona smażona","kcal":116,"p":0.8,"f":11.8,"c":4.2,"g":100},{"name":"Papryka zielona surowa","kcal":20,"p":0.9,"f":0.2,"c":4.6,"g":119},{"name":"Papryka żółta","kcal":27,"p":1,"f":0.2,"c":6.3,"g":186},{"name":"Parmezan tarty","kcal":420,"p":28.4,"f":27.8,"c":13.9,"g":10},{"name":"Parówki","kcal":290,"p":10.3,"f":25.8,"c":4.2,"g":100},{"name":"Parówki gotowane","kcal":298,"p":10.3,"f":26.3,"c":5,"g":50},{"name":"Parówki wegetariańskie","kcal":233,"p":19.6,"f":13.7,"c":7.7,"g":70},{"name":"Parówki wieprzowe","kcal":269,"p":12.8,"f":23.7,"c":0.3,"g":76},{"name":"Parówki z indyka","kcal":223,"p":12.2,"f":17.3,"c":3.8,"g":45},{"name":"Parówki z kurczaka","kcal":223,"p":15.5,"f":16.2,"c":2.7,"g":45},{"name":"Pasternak gotowany","kcal":71,"p":1.3,"f":0.3,"c":17,"g":100},{"name":"Pasternak surowy","kcal":75,"p":1.2,"f":0.3,"c":18,"g":100},{"name":"Pastrami wołowe","kcal":147,"p":21.8,"f":5.8,"c":0.4,"g":28},{"name":"Pastrami z indyka","kcal":139,"p":16.3,"f":6.2,"c":3.3,"g":28},{"name":"Pasztet z gęsich wątróbek","kcal":462,"p":11.4,"f":43.8,"c":4.7,"g":40},{"name":"Pasztet z puszki","kcal":319,"p":14.2,"f":28,"c":1.5,"g":40},{"name":"Pasztet z wątróbek drobiowych","kcal":201,"p":13.4,"f":13.1,"c":6.5,"g":40},{"name":"Pasztetowa (kiszka wątrobiana)","kcal":326,"p":14.1,"f":28.5,"c":2.2,"g":40},{"name":"Pecorino romano","kcal":387,"p":31.8,"f":26.9,"c":3.6,"g":10},{"name":"Pędy bambusa surowe","kcal":27,"p":2.6,"f":0.3,"c":5.2,"g":100},{"name":"Pędy bambusa z puszki","kcal":19,"p":1.7,"f":0.4,"c":3.2,"g":100},{"name":"Persymona (kaki)","kcal":70,"p":0.6,"f":0.2,"c":18.6,"g":168},{"name":"Pestki dyni prażone","kcal":574,"p":29.8,"f":49,"c":14.7,"g":30},{"name":"Pestki dyni prażone w łupinie","kcal":446,"p":18.6,"f":19.4,"c":53.8,"g":30},{"name":"Pesto","kcal":418,"p":9.8,"f":37.6,"c":10.1,"g":30},{"name":"Pianki","kcal":318,"p":1.8,"f":0.2,"c":81.3,"g":25},{"name":"Pieczarki brązowe surowe","kcal":22,"p":2.5,"f":0.1,"c":4.3,"g":100},{"name":"Pieczarki gotowane","kcal":28,"p":2.2,"f":0.5,"c":5.3,"g":100},{"name":"Pieczarki smażone","kcal":26,"p":3.6,"f":0.3,"c":4,"g":100},{"name":"Pieczarki surowe","kcal":22,"p":3.1,"f":0.3,"c":3.3,"g":100},{"name":"Pieczarki z puszki","kcal":25,"p":1.9,"f":0.3,"c":5.1,"g":100},{"name":"Pieczywo chrupkie żytnie","kcal":366,"p":7.9,"f":1.3,"c":82.2,"g":10},{"name":"Pieprz biały","kcal":296,"p":10.4,"f":2.1,"c":68.6,"g":2.4},{"name":"Pieprz cayenne","kcal":318,"p":12,"f":17.3,"c":56.6,"g":1.8},{"name":"Pieprz czarny","kcal":251,"p":10.4,"f":3.3,"c":64,"g":2.3},{"name":"Pierniczki","kcal":416,"p":5.6,"f":9.8,"c":76.9,"g":30},{"name":"Pierś indyka z rożna","kcal":112,"p":13.5,"f":3,"c":7.7,"g":100},{"name":"Pierś z indyka pieczona","kcal":147,"p":30.1,"f":2.1,"c":0,"g":150},{"name":"Pierś z indyka surowa","kcal":114,"p":23.7,"f":1.5,"c":0.1,"g":150},{"name":"Pierś z kaczki bez skóry","kcal":140,"p":27.6,"f":2.5,"c":0,"g":150},{"name":"Pierś z kaczki ze skórą pieczona","kcal":202,"p":24.5,"f":10.8,"c":0,"g":150},{"name":"Pierś z kurczaka duszona","kcal":157,"p":32.1,"f":3.2,"c":0,"g":181},{"name":"Pierś z kurczaka gotowana","kcal":151,"p":29,"f":3,"c":0,"g":150},{"name":"Pierś z kurczaka grillowana","kcal":151,"p":30.5,"f":3.2,"c":0,"g":196},{"name":"Pierś z kurczaka smażona","kcal":187,"p":33.4,"f":4.7,"c":0.5,"g":150},{"name":"Pierś z kurczaka w panierce smażona","kcal":260,"p":24.8,"f":13.2,"c":9,"g":168},{"name":"Pierś z kurczaka ze skórą pieczona","kcal":197,"p":29.8,"f":7.8,"c":0,"g":150},{"name":"Pierś z kurczaka ze skórą surowa","kcal":172,"p":20.9,"f":9.2,"c":0,"g":174},{"name":"Pietruszka suszona","kcal":292,"p":26.6,"f":5.5,"c":50.6,"g":0.5},{"name":"Pigwa","kcal":57,"p":0.4,"f":0.1,"c":15.3,"g":92},{"name":"Piña colada","kcal":174,"p":0.4,"f":1.9,"c":22.7,"g":265},{"name":"Pistacje prażone","kcal":572,"p":21.1,"f":45.8,"c":28.3,"g":30},{"name":"Pita","kcal":275,"p":9.1,"f":1.2,"c":55.7,"g":60},{"name":"Pita pełnoziarnista","kcal":262,"p":9.8,"f":1.7,"c":55.9,"g":64},{"name":"Piwo","kcal":43,"p":0.5,"f":0,"c":3.5,"g":502},{"name":"Piwo light","kcal":29,"p":0.2,"f":0,"c":1.6,"g":499},{"name":"Piwo mocne","kcal":58,"p":0.9,"f":0,"c":0.3,"g":517},{"name":"Placki ziemniaczane smażone (hash brown)","kcal":265,"p":3,"f":12.5,"c":35.1,"g":100},{"name":"Plamiak (łupacz) surowy","kcal":74,"p":16.3,"f":0.5,"c":0,"g":193},{"name":"Plamiak pieczony","kcal":90,"p":20,"f":0.6,"c":0,"g":150},{"name":"Płatki owsiane błyskawiczne","kcal":362,"p":11.9,"f":6.9,"c":69.5,"g":60},{"name":"Podgardle wieprzowe","kcal":655,"p":6.4,"f":69.6,"c":0,"g":50},{"name":"Podudzie indyka wędzone","kcal":200,"p":27.9,"f":9.8,"c":0,"g":150},{"name":"Podudzie z indyka pieczone","kcal":139,"p":30.1,"f":2.1,"c":0,"g":206},{"name":"Podudzie z indyka surowe","kcal":109,"p":23.7,"f":1.5,"c":0.1,"g":150},{"name":"Podudzie z kurczaka bez skóry gotowane","kcal":169,"p":27.5,"f":5.7,"c":0,"g":92},{"name":"Podudzie z kurczaka bez skóry pieczone","kcal":155,"p":24.2,"f":5.7,"c":0,"g":96},{"name":"Podudzie z kurczaka bez skóry smażone","kcal":195,"p":28.6,"f":8.1,"c":0,"g":84},{"name":"Podudzie z kurczaka bez skóry surowe","kcal":116,"p":19.4,"f":3.7,"c":0,"g":130},{"name":"Podudzie z kurczaka w panierce","kcal":268,"p":21.9,"f":15.8,"c":8.3,"g":72},{"name":"Podudzie z kurczaka ze skórą pieczone","kcal":191,"p":23.4,"f":10.2,"c":0,"g":105},{"name":"Polędwica wołowa grillowana (stek)","kcal":198,"p":30.7,"f":8.3,"c":0,"g":119},{"name":"Polędwica wołowa pieczona","kcal":177,"p":27.5,"f":7.5,"c":0,"g":150},{"name":"Polędwica wołowa surowa","kcal":139,"p":21.9,"f":5.7,"c":0,"g":170},{"name":"Polędwica z indyka w plastrach","kcal":106,"p":14.8,"f":3.8,"c":2.2,"g":30},{"name":"Polędwica z kurczaka pieczona","kcal":79,"p":16.8,"f":0.4,"c":2.2,"g":30},{"name":"Polędwica z kurczaka z rożna (wędlina)","kcal":98,"p":17.4,"f":1.9,"c":2.9,"g":30},{"name":"Polędwiczka wieprzowa pieczona","kcal":143,"p":26.2,"f":3.5,"c":0,"g":150},{"name":"Polędwiczka wieprzowa surowa","kcal":109,"p":20.9,"f":2.2,"c":0,"g":150},{"name":"Polewa czekoladowa (syrop)","kcal":350,"p":4.6,"f":8.9,"c":62.9,"g":20},{"name":"Pomidor duszony","kcal":18,"p":0.9,"f":0.1,"c":4,"g":123},{"name":"Pomidor zielony","kcal":23,"p":1.2,"f":0.2,"c":5.1,"g":123},{"name":"Pomidor żółty","kcal":15,"p":1,"f":0.3,"c":3,"g":212},{"name":"Pomidory duszone domowe","kcal":79,"p":2,"f":2.7,"c":13.1,"g":100},{"name":"Pomidory krojone z puszki","kcal":32,"p":1.6,"f":0.3,"c":7.3,"g":100},{"name":"Pomidory suszone","kcal":213,"p":5.1,"f":14.1,"c":23.3,"g":30},{"name":"Pomidory suszone bez oleju","kcal":258,"p":14.1,"f":3,"c":55.8,"g":30},{"name":"Pomidory suszone w oleju","kcal":213,"p":5.1,"f":14.1,"c":23.3,"g":30},{"name":"Pomidory z puszki duszone","kcal":26,"p":0.9,"f":0.2,"c":6.2,"g":100},{"name":"Popcorn bez tłuszczu","kcal":387,"p":12.9,"f":4.5,"c":77.8,"g":30},{"name":"Popcorn domowy na oleju","kcal":500,"p":9,"f":28.1,"c":58.1,"g":30},{"name":"Popcorn karmelowy","kcal":431,"p":3.8,"f":12.8,"c":79.1,"g":30},{"name":"Popcorn solony","kcal":500,"p":9,"f":28.1,"c":57.2,"g":30},{"name":"Popcorn z mikrofali maślany","kcal":535,"p":8.4,"f":30.2,"c":57.3,"g":30},{"name":"Por gotowany","kcal":31,"p":0.8,"f":0.2,"c":7.6,"g":124},{"name":"Por surowy","kcal":61,"p":1.5,"f":0.3,"c":14.2,"g":89},{"name":"Portobello grillowane","kcal":29,"p":3.3,"f":0.6,"c":4.4,"g":100},{"name":"Porzeczki suszone (koryntki)","kcal":290,"p":3.4,"f":0.2,"c":77,"g":30},{"name":"Powidła jabłkowe","kcal":173,"p":0.4,"f":0.3,"c":42.5,"g":20},{"name":"Precel miękki","kcal":338,"p":8.2,"f":3.1,"c":69.4,"g":115},{"name":"Precelki twarde solone","kcal":384,"p":10,"f":2.9,"c":80.4,"g":30},{"name":"Pręga wołowa gotowana","kcal":201,"p":33.7,"f":6.4,"c":0,"g":150},{"name":"Pręga wołowa surowa","kcal":128,"p":21.8,"f":3.9,"c":0,"g":150},{"name":"Przecier pomidorowy","kcal":38,"p":1.6,"f":0.2,"c":9,"g":100},{"name":"Przegrzebki gotowane","kcal":111,"p":20.5,"f":0.8,"c":5.4,"g":150},{"name":"Przegrzebki surowe","kcal":69,"p":12.1,"f":0.5,"c":3.2,"g":30},{"name":"Przekąska owocowa (skórka)","kcal":359,"p":1,"f":2.7,"c":82.8,"g":20},{"name":"Przepiórka pieczona","kcal":227,"p":25.1,"f":14.1,"c":0,"g":150},{"name":"Przepiórka surowa","kcal":192,"p":19.6,"f":12.1,"c":0,"g":150},{"name":"Przyprawa do tacos","kcal":322,"p":4.5,"f":0,"c":58,"g":2.9},{"name":"Pstrąg hodowlany pieczony","kcal":168,"p":23.8,"f":7.4,"c":0,"g":150},{"name":"Pstrąg hodowlany surowy","kcal":141,"p":19.9,"f":6.2,"c":0,"g":150},{"name":"Pstrąg pieczony","kcal":190,"p":26.6,"f":8.5,"c":0,"g":150},{"name":"Pstrąg surowy","kcal":148,"p":20.8,"f":6.6,"c":0,"g":150},{"name":"Pumpernikiel","kcal":250,"p":8.7,"f":3.1,"c":47.5,"g":26},{"name":"Puree z dyni z puszki","kcal":34,"p":1.1,"f":0.3,"c":8.1,"g":100},{"name":"Puree ziemniaczane z mlekiem i masłem","kcal":113,"p":1.9,"f":4.2,"c":16.8,"g":100},{"name":"Rabarbar","kcal":21,"p":0.9,"f":0.2,"c":4.5,"g":100},{"name":"Radicchio","kcal":23,"p":1.4,"f":0.2,"c":4.5,"g":50},{"name":"Ricotta","kcal":150,"p":7.5,"f":10.2,"c":7.3,"g":30},{"name":"Ricotta light","kcal":138,"p":11.4,"f":7.9,"c":5.1,"g":30},{"name":"Rodzynki w czekoladzie","kcal":390,"p":4.1,"f":14.8,"c":68.4,"g":30},{"name":"Rodzynki złote","kcal":301,"p":3.3,"f":0.2,"c":80,"g":30},{"name":"Roquefort","kcal":369,"p":21.5,"f":30.6,"c":2,"g":30},{"name":"Rostbef surowy","kcal":163,"p":22.4,"f":8.2,"c":0,"g":267},{"name":"Rostbef w plastrach","kcal":115,"p":18.6,"f":3.7,"c":0.6,"g":30},{"name":"Roszponka","kcal":21,"p":2,"f":0.4,"c":3.6,"g":50},{"name":"Rożek lodowy","kcal":254,"p":3,"f":14,"c":28.9,"g":100},{"name":"Rozmaryn suszony","kcal":331,"p":4.9,"f":15.2,"c":64.1,"g":1.2},{"name":"Rozmaryn świeży","kcal":131,"p":3.3,"f":5.9,"c":20.7,"g":0.7},{"name":"Rukiew wodna","kcal":11,"p":2.3,"f":0.1,"c":1.3,"g":30},{"name":"Rum","kcal":231,"p":0,"f":0,"c":0,"g":47},{"name":"Ryż biały długoziarnisty suchy","kcal":365,"p":7.1,"f":0.7,"c":80,"g":60},{"name":"Ryż biały długoziarnisty ugotowany","kcal":130,"p":2.7,"f":0.3,"c":28.2,"g":150},{"name":"Ryż biały średnioziarnisty suchy","kcal":360,"p":6.6,"f":0.6,"c":79.3,"g":60},{"name":"Ryż biały średnioziarnisty ugotowany","kcal":130,"p":2.4,"f":0.2,"c":28.6,"g":150},{"name":"Ryż błyskawiczny suchy","kcal":380,"p":7.8,"f":0.9,"c":82.3,"g":60},{"name":"Ryż brązowy długoziarnisty ugotowany","kcal":123,"p":2.7,"f":1,"c":25.6,"g":150},{"name":"Ryż brązowy ugotowany","kcal":112,"p":2.3,"f":0.8,"c":23.5,"g":150},{"name":"Ryż do sushi (krótkoziarnisty) suchy","kcal":358,"p":6.5,"f":0.5,"c":79.2,"g":60},{"name":"Ryż do sushi (krótkoziarnisty) ugotowany","kcal":130,"p":2.4,"f":0.2,"c":28.7,"g":150},{"name":"Ryż dziki suchy","kcal":357,"p":14.7,"f":1.1,"c":74.9,"g":60},{"name":"Ryż dziki ugotowany","kcal":101,"p":4,"f":0.3,"c":21.3,"g":150},{"name":"Ryż kleisty suchy","kcal":370,"p":6.8,"f":0.6,"c":81.7,"g":60},{"name":"Ryż kleisty ugotowany","kcal":97,"p":2,"f":0.2,"c":21.1,"g":150},{"name":"Ryż na mleku (deser)","kcal":108,"p":3.2,"f":2.1,"c":18.4,"g":250},{"name":"Ryż parboiled suchy","kcal":374,"p":7.5,"f":1,"c":80.9,"g":60},{"name":"Ryż parboiled ugotowany","kcal":123,"p":2.9,"f":0.4,"c":26.1,"g":150},{"name":"Ryż preparowany (dmuchany)","kcal":402,"p":6.3,"f":0.5,"c":89.8,"g":30},{"name":"Rzepa gotowana","kcal":22,"p":0.7,"f":0.1,"c":5.1,"g":100},{"name":"Rzepa surowa","kcal":28,"p":0.9,"f":0.1,"c":6.4,"g":122},{"name":"Rzodkiew biała (daikon)","kcal":18,"p":0.6,"f":0.1,"c":4.1,"g":100},{"name":"Rzodkiew biała sopelek","kcal":14,"p":1.1,"f":0.1,"c":2.6,"g":100},{"name":"Sake","kcal":134,"p":0.5,"f":0,"c":5,"g":246},{"name":"Salami twarde","kcal":407,"p":22.6,"f":33.7,"c":1.6,"g":30},{"name":"Salami włoskie","kcal":425,"p":21.7,"f":37,"c":1.2,"g":30},{"name":"Salami wołowe","kcal":261,"p":12.6,"f":22.2,"c":1.9,"g":26},{"name":"Sałata czerwona liściasta","kcal":13,"p":1.3,"f":0.2,"c":2.3,"g":50},{"name":"Sałata lodowa","kcal":14,"p":0.9,"f":0.1,"c":3,"g":50},{"name":"Sałata masłowa","kcal":13,"p":1.4,"f":0.2,"c":2.2,"g":50},{"name":"Sałata rzymska","kcal":17,"p":1.2,"f":0.3,"c":3.3,"g":50},{"name":"Sałata zielona liściasta","kcal":15,"p":1.4,"f":0.1,"c":2.9,"g":50},{"name":"Sałatka z tuńczykiem","kcal":187,"p":16,"f":9.3,"c":9.4,"g":150},{"name":"Sałatka ziemniaczana","kcal":143,"p":2.7,"f":8.2,"c":11.2,"g":150},{"name":"Salsa","kcal":29,"p":1.5,"f":0.2,"c":6.6,"g":30},{"name":"Sandacz pieczony","kcal":119,"p":24.5,"f":1.6,"c":0,"g":124},{"name":"Sandacz surowy","kcal":93,"p":19.1,"f":1.2,"c":0,"g":159},{"name":"Sardela (anchois) surowa","kcal":131,"p":20.4,"f":4.8,"c":0,"g":150},{"name":"Sardynki w oleju","kcal":208,"p":24.6,"f":11.4,"c":0,"g":90},{"name":"Sardynki w pomidorach","kcal":185,"p":20.9,"f":10.4,"c":0.5,"g":150},{"name":"Sarnina (dziczyzna) surowa","kcal":120,"p":23,"f":2.4,"c":0,"g":150},{"name":"Sarnina pieczona","kcal":158,"p":30.2,"f":3.2,"c":0,"g":150},{"name":"Schab bez kości (kotlety) surowy","kcal":127,"p":22.4,"f":3.4,"c":0,"g":185},{"name":"Schab bez kości smażony","kcal":172,"p":30.5,"f":4.6,"c":0,"g":142},{"name":"Schab duszony","kcal":204,"p":28.6,"f":9.1,"c":0,"g":80},{"name":"Schab surowy","kcal":143,"p":21.4,"f":5.7,"c":0,"g":106},{"name":"Schab z tłuszczem pieczony","kcal":248,"p":27.1,"f":14.7,"c":0,"g":89},{"name":"Schab z tłuszczem surowy","kcal":198,"p":19.7,"f":12.6,"c":0,"g":117},{"name":"Seler korzeniowy gotowany","kcal":27,"p":1,"f":0.2,"c":5.9,"g":100},{"name":"Seler korzeniowy surowy","kcal":42,"p":1.5,"f":0.3,"c":9.2,"g":100},{"name":"Seler naciowy gotowany","kcal":18,"p":0.8,"f":0.2,"c":4,"g":100},{"name":"Seler naciowy surowy","kcal":14,"p":0.7,"f":0.2,"c":3,"g":60},{"name":"Semolina (z pszenicy durum)","kcal":360,"p":12.7,"f":1.1,"c":72.8,"g":50},{"name":"Ser biały świeży (queso fresco)","kcal":299,"p":18.1,"f":23.8,"c":3,"g":30},{"name":"Ser colby","kcal":394,"p":23.8,"f":32.1,"c":2.6,"g":28},{"name":"Ser fontina","kcal":389,"p":25.6,"f":31.1,"c":1.6,"g":28},{"name":"Ser kozi miękki","kcal":264,"p":18.5,"f":21.1,"c":0,"g":30},{"name":"Ser kozi twardy","kcal":452,"p":30.5,"f":35.6,"c":2.2,"g":30},{"name":"Ser munster","kcal":368,"p":23.4,"f":30,"c":1.1,"g":28},{"name":"Ser pleśniowy (niebieski)","kcal":353,"p":21.4,"f":28.7,"c":2.3,"g":30},{"name":"Ser provolone","kcal":351,"p":25.6,"f":26.6,"c":2.1,"g":28},{"name":"Ser szwajcarski (ementaler)","kcal":393,"p":27,"f":31,"c":1.4,"g":28},{"name":"Ser z kminkiem","kcal":376,"p":25.2,"f":29.2,"c":3.1,"g":30},{"name":"Ser żółty light","kcal":173,"p":24.4,"f":7,"c":1.9,"g":28},{"name":"Serca drobiowe gotowane","kcal":185,"p":26.4,"f":7.9,"c":0.1,"g":150},{"name":"Serca drobiowe surowe","kcal":153,"p":15.6,"f":9.3,"c":0.7,"g":150},{"name":"Serce wieprzowe surowe","kcal":118,"p":17.3,"f":4.4,"c":1.3,"g":150},{"name":"Serce wołowe gotowane","kcal":165,"p":28.5,"f":4.7,"c":0.1,"g":150},{"name":"Serce wołowe surowe","kcal":112,"p":17.7,"f":3.9,"c":0.1,"g":150},{"name":"Serek śmietankowy light","kcal":208,"p":7.8,"f":16.7,"c":6.7,"g":25},{"name":"Serek wiejski light","kcal":81,"p":10.4,"f":2.3,"c":4.8,"g":150},{"name":"Sezam","kcal":573,"p":17.7,"f":49.7,"c":23.4,"g":10},{"name":"Sezam prażony","kcal":565,"p":17,"f":48,"c":25.7,"g":10},{"name":"Shake czekoladowy","kcal":119,"p":3,"f":2.7,"c":21.1,"g":240},{"name":"Shake waniliowy","kcal":112,"p":3.9,"f":3,"c":17.8,"g":240},{"name":"Sieja wędzona","kcal":108,"p":23.4,"f":0.9,"c":0,"g":100},{"name":"Sielawa (sieja) surowa","kcal":134,"p":19.1,"f":5.9,"c":0,"g":198},{"name":"Skórka z kurczaka pieczona","kcal":462,"p":16.6,"f":44,"c":0,"g":30},{"name":"Skórka z kurczaka surowa","kcal":440,"p":9.6,"f":44.2,"c":0.8,"g":30},{"name":"Skrobia kukurydziana","kcal":381,"p":0.3,"f":0.1,"c":91.3,"g":10},{"name":"Skrzydełka barbecue mrożone","kcal":211,"p":19.7,"f":12.7,"c":3.3,"g":116},{"name":"Skrzydełka z kurczaka pieczone","kcal":254,"p":23.8,"f":16.9,"c":0,"g":85},{"name":"Skrzydełka z kurczaka surowe","kcal":191,"p":17.5,"f":12.8,"c":0,"g":107},{"name":"Skrzydełka z kurczaka w panierce","kcal":324,"p":19.9,"f":21.8,"c":10.9,"g":98},{"name":"Skrzydło indyka pieczone","kcal":147,"p":30.1,"f":2.1,"c":0,"g":213},{"name":"Skrzydło indyka surowe","kcal":115,"p":23.7,"f":1.5,"c":0.1,"g":150},{"name":"Skrzydło indyka wędzone","kcal":221,"p":27.4,"f":12.4,"c":0,"g":150},{"name":"Skwarki wieprzowe (chipsy)","kcal":544,"p":61.3,"f":31.3,"c":0,"g":20},{"name":"Śledź pieczony","kcal":203,"p":23,"f":11.6,"c":0,"g":143},{"name":"Śledź surowy","kcal":158,"p":18,"f":9,"c":0,"g":184},{"name":"Śledź wędzony (kipper)","kcal":217,"p":24.6,"f":12.4,"c":0,"g":65},{"name":"Śliwka","kcal":46,"p":0.7,"f":0.3,"c":11.4,"g":66},{"name":"Słomka ziemniaczana","kcal":522,"p":6.7,"f":34.4,"c":53.3,"g":30},{"name":"Słonecznik prażony","kcal":619,"p":17.2,"f":56.8,"c":20.6,"g":30},{"name":"Słonina","kcal":857,"p":1.8,"f":94.2,"c":0,"g":20},{"name":"Smalec","kcal":902,"p":0,"f":100,"c":0,"g":13},{"name":"Smalec z boczku","kcal":897,"p":0,"f":99.5,"c":0,"g":10},{"name":"Smardze surowe","kcal":31,"p":3.1,"f":0.6,"c":5.1,"g":100},{"name":"Śmietana light","kcal":136,"p":3.5,"f":10.6,"c":7.1,"g":30},{"name":"Śmietanka 10%","kcal":131,"p":3.1,"f":11.5,"c":4.3,"g":30},{"name":"Śmietanka 36%","kcal":340,"p":2.8,"f":36.1,"c":2.8,"g":30},{"name":"Śmietanka do kawy 12%","kcal":195,"p":3,"f":19.1,"c":3.7,"g":10},{"name":"Śmietanka kokosowa","kcal":330,"p":3.6,"f":34.7,"c":6.7,"g":30},{"name":"Śmietanka kremówka 30%","kcal":292,"p":2.2,"f":30.9,"c":3,"g":30},{"name":"Soczewica sucha","kcal":352,"p":24.6,"f":1.1,"c":63.4,"g":60},{"name":"Soczewica ugotowana","kcal":116,"p":9,"f":0.4,"c":20.1,"g":150},{"name":"Soja prażona","kcal":449,"p":43.3,"f":21.6,"c":29,"g":30},{"name":"Soja sucha","kcal":446,"p":36.5,"f":19.9,"c":30.2,"g":60},{"name":"Soja ugotowana","kcal":172,"p":18.2,"f":9,"c":8.4,"g":150},{"name":"Sok ananasowy","kcal":53,"p":0.4,"f":0.1,"c":12.9,"g":264},{"name":"Sok grejpfrutowy","kcal":39,"p":0.5,"f":0.1,"c":9.2,"g":250},{"name":"Sok pomarańczowy light","kcal":21,"p":0.2,"f":0,"c":5.4,"g":254},{"name":"Sok pomidorowy","kcal":17,"p":0.8,"f":0.3,"c":3.5,"g":257},{"name":"Sok winogronowy","kcal":60,"p":0.4,"f":0.1,"c":14.8,"g":267},{"name":"Sok z cytryny","kcal":22,"p":0.3,"f":0.2,"c":6.9,"g":15},{"name":"Sok z granatu","kcal":54,"p":0.1,"f":0.3,"c":13.1,"g":263},{"name":"Sok z limonki","kcal":25,"p":0.4,"f":0.1,"c":8.4,"g":15},{"name":"Sok żurawinowy","kcal":46,"p":0.4,"f":0.1,"c":12.2,"g":267},{"name":"Sól","kcal":0,"p":0,"f":0,"c":0,"g":6},{"name":"Sorbet pomarańczowy","kcal":144,"p":1.1,"f":2,"c":30.4,"g":66},{"name":"Sos barbecue","kcal":172,"p":0.8,"f":0.6,"c":40.8,"g":17},{"name":"Sos beszamelowy","kcal":72,"p":4,"f":2.6,"c":8.3,"g":100},{"name":"Sos cezar","kcal":542,"p":2.2,"f":57.9,"c":3.3,"g":15},{"name":"Sos chrzanowy","kcal":503,"p":1.1,"f":50.9,"c":10.1,"g":20},{"name":"Sos do pizzy","kcal":54,"p":2.2,"f":1.1,"c":8.7,"g":100},{"name":"Sos do spaghetti (marinara)","kcal":50,"p":1.4,"f":1.6,"c":7.4,"g":100},{"name":"Sos hoisin","kcal":220,"p":3.3,"f":3.4,"c":44.1,"g":16},{"name":"Sos koktajlowy","kcal":128,"p":1.4,"f":1.1,"c":28.2,"g":20},{"name":"Sos miodowo-musztardowy","kcal":464,"p":0.9,"f":40.8,"c":23.3,"g":15},{"name":"Sos orzechowy (satay)","kcal":257,"p":6.3,"f":16,"c":22,"g":18},{"name":"Sos ostrygowy","kcal":51,"p":1.4,"f":0.2,"c":10.9,"g":18},{"name":"Sos pomidorowy z puszki","kcal":24,"p":1.2,"f":0.3,"c":5.3,"g":100},{"name":"Sos ranczo","kcal":430,"p":1.3,"f":44.5,"c":5.9,"g":15},{"name":"Sos rybny","kcal":35,"p":5.1,"f":0,"c":3.6,"g":18},{"name":"Sos serowy","kcal":197,"p":10.3,"f":14.9,"c":5.5,"g":15},{"name":"Sos serowy gotowy","kcal":174,"p":6.7,"f":13.3,"c":6.8,"g":30},{"name":"Sos słodko-kwaśny","kcal":154,"p":0.3,"f":0,"c":38.2,"g":18},{"name":"Sos sojowy tamari","kcal":60,"p":10.5,"f":0.1,"c":5.6,"g":18},{"name":"Sos sriracha","kcal":93,"p":1.9,"f":0.9,"c":19.2,"g":10},{"name":"Sos teriyaki","kcal":89,"p":5.9,"f":0,"c":15.6,"g":18},{"name":"Sos tysiąca wysp","kcal":379,"p":1.1,"f":35.1,"c":14.6,"g":16},{"name":"Sos winegret (oliwa i ocet)","kcal":449,"p":0,"f":50.1,"c":2.5,"g":16},{"name":"Sos włoski do sałatek","kcal":240,"p":0.4,"f":21.1,"c":12.1,"g":15},{"name":"Sos worcestershire","kcal":77,"p":0,"f":0,"c":19.2,"g":17},{"name":"Sos żurawinowy","kcal":159,"p":0.9,"f":0.1,"c":40.4,"g":20},{"name":"Spirulina","kcal":26,"p":5.9,"f":0.4,"c":2.4,"g":5},{"name":"Stek z ligawy (sirloin) grillowany","kcal":188,"p":30.3,"f":6.5,"c":0,"g":150},{"name":"Stek z rostbefu grillowany","kcal":202,"p":29.5,"f":8.4,"c":0,"g":150},{"name":"Stewia","kcal":0,"p":0,"f":0,"c":100,"g":1},{"name":"Strudel jabłkowy","kcal":274,"p":3.3,"f":11.2,"c":41.1,"g":71},{"name":"Stynka surowa","kcal":97,"p":17.6,"f":2.4,"c":0,"g":150},{"name":"Sucharki","kcal":407,"p":13.5,"f":7.2,"c":72.3,"g":20},{"name":"Sum panierowany smażony","kcal":229,"p":18.1,"f":13.3,"c":8,"g":87},{"name":"Sum pieczony","kcal":105,"p":18.5,"f":2.9,"c":0,"g":143},{"name":"Sum surowy","kcal":95,"p":16.4,"f":2.8,"c":0,"g":159},{"name":"Surimi (paluszki krabowe)","kcal":99,"p":15.2,"f":0.9,"c":6.8,"g":150},{"name":"Suszona wołowina (beef jerky)","kcal":410,"p":33.2,"f":25.6,"c":11,"g":20},{"name":"Suszone śliwki","kcal":240,"p":2.2,"f":0.4,"c":63.9,"g":30},{"name":"Suszone śliwki gotowane (kompot)","kcal":107,"p":1,"f":0.2,"c":28.1,"g":100},{"name":"Syrop czekoladowy","kcal":279,"p":2.1,"f":1.1,"c":65.1,"g":20},{"name":"Syrop klonowy","kcal":260,"p":0,"f":0.1,"c":67,"g":20},{"name":"Syrop owocowy","kcal":341,"p":0,"f":0,"c":85.1,"g":20},{"name":"Syrop trzcinowy","kcal":269,"p":0,"f":0,"c":73.1,"g":20},{"name":"Syrop z agawy","kcal":310,"p":0.1,"f":0.5,"c":76.4,"g":20},{"name":"Szalotka","kcal":72,"p":2.5,"f":0.1,"c":16.8,"g":25},{"name":"Szałwia","kcal":315,"p":10.6,"f":12.8,"c":60.7,"g":0.7},{"name":"Szarlotka","kcal":237,"p":1.9,"f":11,"c":34,"g":125},{"name":"Szczupak pieczony","kcal":113,"p":24.7,"f":0.9,"c":0,"g":150},{"name":"Szczupak surowy","kcal":88,"p":19.3,"f":0.7,"c":0,"g":150},{"name":"Szczypiorek","kcal":30,"p":3.3,"f":0.7,"c":4.3,"g":5},{"name":"Sznycel cielęcy surowy","kcal":107,"p":22.1,"f":2.1,"c":0,"g":150},{"name":"Szparagi mrożone gotowane","kcal":18,"p":3,"f":0.4,"c":1.9,"g":100},{"name":"Szparagi surowe","kcal":20,"p":2.2,"f":0.1,"c":3.9,"g":100},{"name":"Szparagi z puszki","kcal":19,"p":2.1,"f":0.7,"c":2.5,"g":100},{"name":"Szpinak gotowany","kcal":23,"p":3,"f":0.3,"c":3.8,"g":100},{"name":"Szpinak mrożony gotowany","kcal":34,"p":4,"f":0.9,"c":4.8,"g":100},{"name":"Szpinak surowy","kcal":23,"p":2.9,"f":0.4,"c":3.6,"g":100},{"name":"Szynka (cała, peklowana)","kcal":246,"p":18.5,"f":18.5,"c":0.1,"g":150},{"name":"Szynka chuda w plastrach","kcal":107,"p":16.9,"f":4,"c":0.7,"g":30},{"name":"Szynka gotowana chuda","kcal":145,"p":20.9,"f":5.5,"c":1.5,"g":30},{"name":"Szynka mielona (konserwowa)","kcal":263,"p":16.3,"f":20.7,"c":1.8,"g":21},{"name":"Szynka miodowa wędzona","kcal":122,"p":17.9,"f":2.4,"c":7.3,"g":30},{"name":"Szynka w plastrach","kcal":164,"p":16.6,"f":8.8,"c":3.6,"g":30},{"name":"Szynka wieprzowa chuda pieczona","kcal":211,"p":29.4,"f":9.4,"c":0,"g":150},{"name":"Szynka wieprzowa chuda surowa","kcal":136,"p":20.5,"f":5.4,"c":0,"g":150},{"name":"Szynka wieprzowa pieczona","kcal":273,"p":26.8,"f":17.6,"c":0,"g":150},{"name":"Szynka wieprzowa surowa (udziec)","kcal":245,"p":17.4,"f":18.9,"c":0,"g":150},{"name":"Szynka z indyka chuda","kcal":134,"p":19.6,"f":5.8,"c":0.9,"g":30},{"name":"Tahini (pasta sezamowa)","kcal":592,"p":17.4,"f":53,"c":21.5,"g":15},{"name":"Tapioka (perełki)","kcal":358,"p":0.2,"f":0,"c":88.7,"g":50},{"name":"Tarta cytrynowa z bezą","kcal":268,"p":1.5,"f":8.7,"c":47.2,"g":113},{"name":"Tarta z orzechami pekan","kcal":407,"p":4.5,"f":16.7,"c":59.6,"g":100},{"name":"Tempeh","kcal":192,"p":20.3,"f":10.8,"c":7.6,"g":100},{"name":"Tempeh gotowany","kcal":195,"p":19.9,"f":11.4,"c":7.6,"g":150},{"name":"Tilapia pieczona","kcal":128,"p":26.1,"f":2.6,"c":0,"g":150},{"name":"Tilapia surowa","kcal":96,"p":20.1,"f":1.7,"c":0,"g":116},{"name":"Toffi","kcal":560,"p":1.1,"f":32.8,"c":64.7,"g":24},{"name":"Tofu miękkie","kcal":61,"p":7.2,"f":3.7,"c":1.2,"g":120},{"name":"Tofu smażone","kcal":270,"p":18.8,"f":20.2,"c":8.9,"g":100},{"name":"Tofu twarde","kcal":78,"p":9,"f":4.2,"c":2.9,"g":100},{"name":"Tomatillo","kcal":32,"p":1,"f":1,"c":5.8,"g":34},{"name":"Tonik","kcal":34,"p":0,"f":0,"c":8.8,"g":258},{"name":"Topinambur","kcal":73,"p":2,"f":0,"c":17.4,"g":100},{"name":"Tort czekoladowy","kcal":389,"p":3.5,"f":20.1,"c":52.8,"g":138},{"name":"Tortilla kukurydziana","kcal":218,"p":5.7,"f":2.9,"c":44.6,"g":24},{"name":"Tortilla pełnoziarnista","kcal":310,"p":9.8,"f":9.8,"c":45.9,"g":100},{"name":"Tostada (chrupiąca tortilla)","kcal":474,"p":6.2,"f":23.4,"c":64.4,"g":24},{"name":"Trufle czekoladowe","kcal":510,"p":6.2,"f":33.8,"c":44.9,"g":24},{"name":"Truskawki mrożone","kcal":35,"p":0.4,"f":0.1,"c":9.1,"g":100},{"name":"Tuńczyk biały w oleju","kcal":186,"p":26.5,"f":8.1,"c":0,"g":150},{"name":"Tuńczyk biały w wodzie","kcal":128,"p":23.6,"f":3,"c":0,"g":150},{"name":"Tuńczyk świeży pieczony","kcal":130,"p":29.1,"f":0.6,"c":0,"g":150},{"name":"Tuńczyk świeży surowy","kcal":103,"p":22,"f":1,"c":0,"g":150},{"name":"Turbot surowy","kcal":95,"p":16.1,"f":3,"c":0,"g":150},{"name":"Twarożek chudy (bez śmietanki)","kcal":72,"p":10.3,"f":0.3,"c":6.7,"g":150},{"name":"Tymianek suszony","kcal":276,"p":9.1,"f":7.4,"c":63.9,"g":1},{"name":"Tymianek świeży","kcal":101,"p":5.6,"f":1.7,"c":24.4,"g":0.8},{"name":"Udko kacze pieczone","kcal":217,"p":26.8,"f":11.4,"c":0,"g":130},{"name":"Udko z kurczaka bez skóry gotowane","kcal":195,"p":25,"f":9.8,"c":0,"g":110},{"name":"Udko z kurczaka bez skóry pieczone","kcal":179,"p":24.8,"f":8.2,"c":0,"g":116},{"name":"Udko z kurczaka bez skóry smażone","kcal":218,"p":28.2,"f":10.3,"c":1.2,"g":104},{"name":"Udko z kurczaka bez skóry surowe","kcal":121,"p":19.7,"f":4.1,"c":0,"g":149},{"name":"Udko z kurczaka w panierce","kcal":277,"p":21.6,"f":16.5,"c":9.1,"g":86},{"name":"Udko z kurczaka ze skórą pieczone","kcal":232,"p":23.3,"f":14.7,"c":0,"g":137},{"name":"Udko z kurczaka ze skórą surowe","kcal":221,"p":16.5,"f":16.6,"c":0.2,"g":193},{"name":"Udo z indyka pieczone","kcal":165,"p":27.7,"f":6,"c":0,"g":150},{"name":"Udo z indyka surowe","kcal":108,"p":21.3,"f":2.5,"c":0.1,"g":150},{"name":"Udziec jagnięcy pieczony","kcal":191,"p":28.3,"f":7.7,"c":0,"g":150},{"name":"Udziec jagnięcy surowy","kcal":128,"p":20.6,"f":4.5,"c":0,"g":150},{"name":"Udziec wołowy (pieczeń) surowy","kcal":129,"p":19.6,"f":5,"c":0,"g":150},{"name":"Udziec wołowy pieczony","kcal":172,"p":26.8,"f":6.3,"c":0,"g":150},{"name":"Wafelek do lodów","kcal":417,"p":8.1,"f":6.9,"c":79,"g":29},{"name":"Wafelki w czekoladzie","kcal":526,"p":3.5,"f":27.6,"c":66,"g":30},{"name":"Wafelki z kremem","kcal":502,"p":3.8,"f":23.2,"c":70.6,"g":30},{"name":"Wafle kukurydziane","kcal":387,"p":8.1,"f":2.4,"c":83.4,"g":9},{"name":"Wafle ryżowe mini","kcal":392,"p":7.1,"f":4.3,"c":81.1,"g":15},{"name":"Wafle ryżowe z sezamem","kcal":392,"p":7.6,"f":3.8,"c":81.5,"g":9},{"name":"Wafle ryżowe z sezamem bez soli","kcal":392,"p":7.6,"f":3.8,"c":81.5,"g":9},{"name":"Wafle waniliowe","kcal":455,"p":4.9,"f":16.4,"c":72.6,"g":30},{"name":"Wakame (wodorosty)","kcal":45,"p":3,"f":0.6,"c":9.1,"g":10},{"name":"Wasabi","kcal":292,"p":2.2,"f":10.9,"c":46.1,"g":5},{"name":"Wątróbka cielęca duszona","kcal":192,"p":28.4,"f":6.3,"c":3.8,"g":80},{"name":"Wątróbka cielęca surowa","kcal":140,"p":19.9,"f":4.8,"c":2.9,"g":150},{"name":"Wątróbka drobiowa gotowana","kcal":167,"p":24.5,"f":6.5,"c":0.9,"g":150},{"name":"Wątróbka drobiowa smażona","kcal":172,"p":25.8,"f":6.4,"c":1.1,"g":150},{"name":"Wątróbka drobiowa surowa","kcal":119,"p":16.9,"f":4.8,"c":0.7,"g":150},{"name":"Wątróbka gęsia","kcal":133,"p":16.4,"f":4.3,"c":6.3,"g":150},{"name":"Wątróbka kacza","kcal":136,"p":18.7,"f":4.6,"c":3.5,"g":150},{"name":"Wątróbka wieprzowa duszona","kcal":165,"p":26,"f":4.4,"c":3.8,"g":150},{"name":"Wątróbka wieprzowa surowa","kcal":134,"p":21.4,"f":3.6,"c":2.5,"g":150},{"name":"Wątróbka wołowa duszona","kcal":191,"p":29.1,"f":5.3,"c":5.1,"g":68},{"name":"Wątróbka wołowa smażona","kcal":175,"p":26.5,"f":4.7,"c":5.2,"g":81},{"name":"Wątróbka wołowa surowa","kcal":135,"p":20.4,"f":3.6,"c":3.9,"g":150},{"name":"Wegański kurczak panierowany","kcal":234,"p":21.3,"f":12.8,"c":8.5,"g":108},{"name":"Węgorz pieczony","kcal":236,"p":23.6,"f":14.9,"c":0,"g":159},{"name":"Węgorz surowy","kcal":184,"p":18.4,"f":11.7,"c":0,"g":204},{"name":"Whisky","kcal":250,"p":0,"f":0,"c":0.1,"g":47},{"name":"Wino","kcal":83,"p":0.1,"f":0,"c":2.7,"g":150},{"name":"Wino bezalkoholowe","kcal":6,"p":0.5,"f":0,"c":1.1,"g":147},{"name":"Wino białe wytrawne","kcal":82,"p":0.1,"f":0,"c":2.6,"g":149},{"name":"Wino czerwone wytrawne","kcal":85,"p":0.1,"f":0,"c":2.6,"g":149},{"name":"Wino deserowe słodkie","kcal":160,"p":0.2,"f":0,"c":13.7,"g":150},{"name":"Wino do gotowania","kcal":50,"p":0.5,"f":0,"c":6.3,"g":245},{"name":"Wino różowe","kcal":83,"p":0.4,"f":0,"c":3.8,"g":154},{"name":"Wiórki kokosowe słodzone","kcal":501,"p":2.9,"f":35.5,"c":47.7,"g":10},{"name":"Wiśnie z puszki w syropie","kcal":91,"p":0.7,"f":0.1,"c":23.3,"g":100},{"name":"Woda","kcal":0,"p":0,"f":0,"c":0,"g":250},{"name":"Woda kokosowa","kcal":19,"p":0.7,"f":0.2,"c":3.7,"g":254},{"name":"Woda kokosowa w kartonie","kcal":18,"p":0.2,"f":0,"c":4.2,"g":259},{"name":"Woda sodowa","kcal":0,"p":0,"f":0,"c":0,"g":250},{"name":"Wołowina mielona 10% smażona","kcal":230,"p":28.4,"f":12,"c":0,"g":150},{"name":"Wołowina mielona 10% surowa","kcal":176,"p":20,"f":10,"c":0,"g":150},{"name":"Wołowina mielona 15% surowa","kcal":215,"p":18.6,"f":15,"c":0,"g":150},{"name":"Wołowina mielona 20% smażona","kcal":272,"p":27,"f":17.4,"c":0,"g":150},{"name":"Wołowina mielona 20% surowa","kcal":254,"p":17.2,"f":20,"c":0,"g":150},{"name":"Wołowina mielona 25% surowa","kcal":293,"p":15.8,"f":25,"c":0,"g":150},{"name":"Wołowina mielona 3% surowa","kcal":121,"p":22,"f":3,"c":0,"g":150},{"name":"Wołowina mielona 30% tłuszczu surowa","kcal":332,"p":14.3,"f":30,"c":0,"g":150},{"name":"Wołowina mielona 5% smażona","kcal":164,"p":25.8,"f":5.9,"c":0,"g":150},{"name":"Wołowina mielona 5% surowa","kcal":137,"p":21.4,"f":5,"c":0,"g":150},{"name":"Wołowina mielona 7% surowa","kcal":152,"p":20.9,"f":7,"c":0,"g":150},{"name":"Wołowina mielona smażona","kcal":240,"p":25.1,"f":14.5,"c":0.6,"g":150},{"name":"Wołowina suszona","kcal":153,"p":31.1,"f":1.9,"c":2.8,"g":20},{"name":"Wołowina z łaty (flank) grillowana","kcal":194,"p":27.8,"f":8.3,"c":0,"g":150},{"name":"Wołowina z łaty (flank) surowa","kcal":149,"p":21.7,"f":6.3,"c":0,"g":202},{"name":"Żabnica surowa","kcal":76,"p":14.5,"f":1.5,"c":0,"g":150},{"name":"Zarodki pszenne","kcal":360,"p":23.1,"f":9.7,"c":51.8,"g":10},{"name":"Żeberka wieprzowe duszone","kcal":397,"p":29.1,"f":30.3,"c":0,"g":150},{"name":"Żeberka wieprzowe pieczone","kcal":361,"p":20.9,"f":30.9,"c":0,"g":150},{"name":"Żeberka wieprzowe surowe","kcal":277,"p":15.5,"f":23.4,"c":0,"g":150},{"name":"Żelatyna","kcal":335,"p":85.6,"f":0.1,"c":0,"g":10},{"name":"Żelki fasolki","kcal":375,"p":0,"f":0.1,"c":93.5,"g":30},{"name":"Ziarna kawy w czekoladzie","kcal":540,"p":7.5,"f":30,"c":60,"g":15},{"name":"Ziele angielskie","kcal":263,"p":6.1,"f":8.7,"c":72.1,"g":1.9},{"name":"Ziemniak pieczony bez skórki","kcal":93,"p":2,"f":0.1,"c":21.6,"g":100},{"name":"Ziemniaki gotowane","kcal":86,"p":1.7,"f":0.1,"c":20,"g":167},{"name":"Ziemniaki gotowane w mundurkach","kcal":87,"p":1.9,"f":0.1,"c":20.1,"g":100},{"name":"Ziemniaki pieczone w mundurkach","kcal":95,"p":2.6,"f":0.1,"c":21.4,"g":173},{"name":"Ziemniaki pieczone ze skórką","kcal":93,"p":2.5,"f":0.1,"c":21.1,"g":173},{"name":"Ziemniaki surowe","kcal":77,"p":2,"f":0.1,"c":17.5,"g":213},{"name":"Ziemniaki z puszki","kcal":60,"p":1.4,"f":0.2,"c":13.6,"g":100},{"name":"Żołądki drobiowe gotowane","kcal":154,"p":30.4,"f":2.7,"c":0,"g":150},{"name":"Żołądki drobiowe surowe","kcal":94,"p":17.7,"f":2.1,"c":0,"g":150},{"name":"Żółtko","kcal":322,"p":15.9,"f":26.5,"c":3.6,"g":17},{"name":"Zrazowa górna (stek) grillowana","kcal":162,"p":30.1,"f":3.8,"c":0,"g":277},{"name":"Zrazowa górna duszona","kcal":207,"p":36.1,"f":5.8,"c":0,"g":150},{"name":"Zrazowa górna surowa","kcal":121,"p":23.6,"f":2.9,"c":0,"g":150},{"name":"Zupa cebulowa w proszku","kcal":293,"p":7.5,"f":0.3,"c":65.1,"g":15},{"name":"Zupa grochowa z puszki","kcal":61,"p":3.2,"f":1.1,"c":9.9,"g":274},{"name":"Zupa jarzynowa wegetariańska z puszki","kcal":28,"p":0.9,"f":0.8,"c":4.9,"g":255},{"name":"Zupa jarzynowa z puszki","kcal":33,"p":1.2,"f":0.8,"c":5.3,"g":255},{"name":"Zupa pomidorowa z puszki","kcal":32,"p":0.7,"f":0.2,"c":7.5,"g":262},{"name":"Zupa soczewicowa z szynką","kcal":56,"p":3.7,"f":1.1,"c":8.2,"g":262},{"name":"Zupa z kurczakiem i makaronem z puszki","kcal":24,"p":1.2,"f":0.8,"c":3,"g":250},{"name":"Zupka chińska (sucha)","kcal":440,"p":10.2,"f":17.6,"c":60.3,"g":70},{"name":"Żurawina świeża","kcal":46,"p":0.5,"f":0.1,"c":12,"g":100},{"name":"Żyto (ziarno)","kcal":338,"p":10.3,"f":1.6,"c":75.9,"g":50},{"name":"Curry z soczewicy","kcal":111,"p":3.7,"f":5.7,"c":12.3,"g":300,"szuk":1},{"name":"Curry z soczewicy z ryżem","kcal":118,"p":3.3,"f":3.5,"c":18.6,"g":400,"szuk":1},{"name":"Burrito","kcal":219,"p":11.1,"f":8.5,"c":23.9,"g":220,"szuk":1},{"name":"Burrito bowl","kcal":145,"p":13,"f":5.4,"c":10.6,"g":450,"szuk":1},{"name":"Nachos z dodatkami","kcal":265,"p":7.6,"f":15.8,"c":23.9,"g":125,"szuk":1},{"name":"Fajita","kcal":219,"p":11.7,"f":11,"c":18,"g":95,"szuk":1},{"name":"Chimichanga","kcal":324,"p":12.1,"f":18.8,"c":25.8,"g":190,"szuk":1},{"name":"Baklawa","kcal":440,"p":6.6,"f":29.3,"c":37.5,"g":80,"szuk":1},{"name":"Churros","kcal":419,"p":6,"f":22.2,"c":48.9,"g":45,"szuk":1},{"name":"Panettone","kcal":325,"p":9.8,"f":8.4,"c":53.8,"g":27,"szuk":1},{"name":"Sos pesto","kcal":580,"p":8.6,"f":59.2,"c":5.7,"g":32,"szuk":1},{"name":"Sos czosnkowy z oleju","kcal":683,"p":1.4,"f":74,"c":2.9,"g":32,"szuk":1},{"name":"Baba ganoush","kcal":183,"p":4.8,"f":15,"c":8.2,"g":60,"szuk":1},{"name":"Fondue serowe","kcal":276,"p":19.3,"f":21.2,"c":1.9,"g":100,"szuk":1},{"name":"Sos holenderski","kcal":546,"p":5.4,"f":58,"c":1,"g":32,"szuk":1},{"name":"Sos alfredo","kcal":150,"p":2.1,"f":15,"c":1.8,"g":100,"szuk":1},{"name":"Bułeczka bao","kcal":273,"p":11.2,"f":7.6,"c":39.8,"g":100,"szuk":1},{"name":"Sushi z węgorzem","kcal":116,"p":6,"f":3,"c":15.3,"g":180,"szuk":1},{"name":"Sushi z tuńczykiem","kcal":97,"p":7.4,"f":0.3,"c":15.3,"g":180,"szuk":1},{"name":"Sushi z łososiem","kcal":103,"p":6.9,"f":1.3,"c":15.3,"g":180,"szuk":1},{"name":"Sajgonka bez mięsa","kcal":270,"p":5.6,"f":14.1,"c":30,"g":100,"szuk":1},{"name":"Wontony smażone","kcal":192,"p":8.8,"f":11.1,"c":14.1,"g":75,"szuk":1},{"name":"Lo mein","kcal":121,"p":4.8,"f":2.4,"c":20.2,"g":300,"szuk":1},{"name":"Pad thai z mięsem","kcal":160,"p":8.2,"f":7.9,"c":14.7,"g":350,"szuk":1},{"name":"Pad thai z kurczakiem","kcal":154,"p":8.1,"f":7.5,"c":14.4,"g":350,"szuk":1},{"name":"Pad thai z krewetkami","kcal":147,"p":6.8,"f":6.8,"c":15.1,"g":350,"szuk":1},{"name":"Krążki cebulowe","kcal":352,"p":4.2,"f":19.8,"c":39.9,"g":120,"szuk":1},{"name":"Tempura warzywna","kcal":239,"p":3.8,"f":15.8,"c":20.4,"g":63,"szuk":1},{"name":"Pieczarki smażone w panierce","kcal":222,"p":4.6,"f":12.9,"c":21.9,"g":70,"szuk":1},{"name":"Curry z wołowiną","kcal":113,"p":7.6,"f":6.6,"c":6.5,"g":300,"szuk":1},{"name":"Curry z wołowiną i ryżem","kcal":119,"p":5.6,"f":4,"c":15.1,"g":400,"szuk":1},{"name":"Zapiekanka pasterska (shepherd\'s pie)","kcal":123,"p":7.6,"f":6.3,"c":8.7,"g":300,"szuk":1},{"name":"Wołowina Wellington","kcal":368,"p":19.2,"f":27.4,"c":10.2,"g":87,"szuk":1},{"name":"Wołowina po burgundzku","kcal":148,"p":18.5,"f":6,"c":4.2,"g":183,"szuk":1},{"name":"Klopsiki szwedzkie w sosie","kcal":170,"p":12.5,"f":10.3,"c":6.3,"g":186,"szuk":1},{"name":"Dolmades z mięsem","kcal":228,"p":8.2,"f":17,"c":11.3,"g":202,"szuk":1},{"name":"Dolmades z ryżem","kcal":168,"p":2.3,"f":11.9,"c":13.9,"g":56,"szuk":1},{"name":"Curry z kurczakiem","kcal":107,"p":6.5,"f":6.5,"c":6.5,"g":300,"szuk":1},{"name":"Kurczak po kijowsku","kcal":280,"p":21.3,"f":19.2,"c":5.5,"g":258,"szuk":1},{"name":"Cordon bleu z kurczaka","kcal":210,"p":22.6,"f":9.2,"c":9.3,"g":140,"szuk":1},{"name":"Kurczak parmigiana","kcal":174,"p":16.2,"f":8.3,"c":8.3,"g":209,"szuk":1},{"name":"Paella","kcal":169,"p":9.5,"f":7.2,"c":15.8,"g":350,"szuk":1},{"name":"Paella z owocami morza","kcal":143,"p":8,"f":4.8,"c":16.4,"g":350,"szuk":1},{"name":"Bibimbap","kcal":76,"p":5.5,"f":2.4,"c":8.1,"g":450,"szuk":1},{"name":"Biryani z mięsem","kcal":145,"p":8.5,"f":6.8,"c":12.2,"g":350,"szuk":1},{"name":"Biryani z kurczakiem","kcal":104,"p":7.2,"f":2.4,"c":13.6,"g":350,"szuk":1},{"name":"Biryani z warzywami","kcal":109,"p":1.9,"f":3.2,"c":17.9,"g":350,"szuk":1},{"name":"Tteokbokki","kcal":131,"p":4.1,"f":4,"c":19.6,"g":250,"szuk":1},{"name":"Ceviche","kcal":63,"p":10.5,"f":0.8,"c":3.6,"g":125,"szuk":1},{"name":"Curry z rybą","kcal":93,"p":4.9,"f":5.4,"c":6.7,"g":300,"szuk":1},{"name":"Crab cake (krabowy)","kcal":214,"p":14.4,"f":15,"c":4.5,"g":85,"szuk":1},{"name":"Stek teriyaki","kcal":198,"p":28.9,"f":8.2,"c":1.9,"g":183,"szuk":1},{"name":"Kurczak w sosie pomarańczowym","kcal":262,"p":14.5,"f":12.7,"c":22.5,"g":189,"szuk":1},{"name":"Kurczak słodko-kwaśny (smażony)","kcal":250,"p":10.1,"f":12.7,"c":23.9,"g":189,"szuk":1},{"name":"Wieprzowina słodko-kwaśna","kcal":260,"p":8.9,"f":13.6,"c":25.5,"g":170},{"name":"Wołowina z brokułami","kcal":160,"p":10.4,"f":10.6,"c":5.1,"g":300,"szuk":1},{"name":"Krewetki teriyaki","kcal":120,"p":21.6,"f":1.6,"c":3.3,"g":113,"szuk":1},{"name":"Samosa","kcal":310,"p":5.1,"f":17.5,"c":33.2,"g":75,"szuk":1},{"name":"Spanakopita","kcal":212,"p":8.3,"f":15.2,"c":10.3,"g":90,"szuk":1},{"name":"Empanada","kcal":291,"p":7.2,"f":16,"c":29.9,"g":105,"szuk":1},{"name":"Tabbouleh","kcal":127,"p":1.6,"f":9.7,"c":9.7,"g":80,"szuk":1},{"name":"Quiche ze szpinakiem","kcal":299,"p":10.3,"f":23.5,"c":11.7,"g":113,"szuk":1},{"name":"Quiche z mięsem","kcal":387,"p":15.5,"f":30.6,"c":12.1,"g":113,"szuk":1},{"name":"Saag z ciecierzycą","kcal":89,"p":4.1,"f":4.3,"c":8.8,"g":300,"szuk":1},{"name":"Palak paneer","kcal":101,"p":5.4,"f":7,"c":4.3,"g":300,"szuk":1},{"name":"Curry warzywne","kcal":86,"p":1.6,"f":5.3,"c":8.8,"g":300,"szuk":1},{"name":"Curry warzywne z ryżem","kcal":103,"p":2,"f":3.3,"c":16.5,"g":400,"szuk":1},{"name":"Bruschetta","kcal":171,"p":4.3,"f":7.6,"c":21.3,"g":43,"szuk":1},{"name":"Kanapka z falafelem","kcal":265,"p":6.2,"f":14.8,"c":27,"g":215,"szuk":1},{"name":"Burger wegetariański w bułce","kcal":224,"p":13,"f":5.2,"c":30.8,"g":160,"szuk":1},{"name":"Kanapka Reuben","kcal":282,"p":10,"f":19.4,"c":16.4,"g":215,"szuk":1},{"name":"Kanapka kubańska","kcal":228,"p":15.9,"f":10.7,"c":16.3,"g":190,"szuk":1},{"name":"Lasagne z mięsem","kcal":139,"p":7.5,"f":5,"c":16.2,"g":300,"szuk":1},{"name":"Lasagne bez mięsa","kcal":130,"p":6.5,"f":5.3,"c":13.8,"g":300,"szuk":1},{"name":"Tortellini z mięsem (bez sosu)","kcal":190,"p":12.3,"f":7.5,"c":18,"g":190,"szuk":1},{"name":"Ravioli z mięsem (bez sosu)","kcal":190,"p":12.6,"f":7.4,"c":17.7,"g":160,"szuk":1},{"name":"Cannelloni ze szpinakiem i serem","kcal":157,"p":6.3,"f":6.5,"c":18.4,"g":208,"szuk":1},{"name":"Makaron w sosie śmietanowym","kcal":204,"p":3.7,"f":13.9,"c":15.6,"g":300,"szuk":1},{"name":"Makaron z owocami morza w sosie śmietanowym","kcal":202,"p":5.4,"f":12.8,"c":15.7,"g":350,"szuk":1},{"name":"Zupa wonton","kcal":33,"p":2.4,"f":1.3,"c":3,"g":350,"szuk":1},{"name":"Ramen z wołowiną","kcal":137,"p":6.8,"f":5.2,"c":15.4,"g":500,"szuk":1},{"name":"Ramen z kurczakiem","kcal":126,"p":7,"f":3.9,"c":15.4,"g":500,"szuk":1},{"name":"Naleśnik (crêpe)","kcal":224,"p":8.8,"f":11.3,"c":22,"g":80,"szuk":1},{"name":"Kanapka z pastą jajeczną","kcal":260,"p":10,"f":16.6,"c":17.1,"g":180,"szuk":1},{"name":"Martini (koktajl)","kcal":201,"p":0.1,"f":0,"c":0.1,"g":120,"szuk":1},{"name":"Margarita (koktajl)","kcal":122,"p":0.1,"f":0.1,"c":16.1,"g":225,"szuk":1},{"name":"Moscow mule","kcal":91,"p":0,"f":0,"c":8.6,"g":225,"szuk":1},{"name":"Whisky sour","kcal":123,"p":0.1,"f":0.1,"c":16.1,"g":225,"szuk":1},{"name":"Daiquiri","kcal":119,"p":0.1,"f":0.1,"c":15.6,"g":225,"szuk":1},{"name":"White Russian","kcal":181,"p":2.1,"f":7.9,"c":11.2,"g":225,"szuk":1},{"name":"Old fashioned","kcal":164,"p":0.2,"f":0,"c":6.1,"g":180,"szuk":1},{"name":"Taco","kcal":246,"p":15.3,"f":13.6,"c":15.6,"g":105,"szuk":1},{"name":"Kanapka z nutellą","kcal":362,"p":8,"f":12.7,"c":53.8,"g":90,"szuk":1},{"name":"Corndog (parówka w cieście kukurydzianym)","kcal":250,"p":8.6,"f":12,"c":27,"g":88,"szuk":1},{"name":"Scone","kcal":382,"p":6.7,"f":18.4,"c":48.1,"g":70,"szuk":1},{"name":"Natto","kcal":211,"p":19.4,"f":11,"c":12.7,"g":50,"szuk":1},{"name":"Pasta miso","kcal":198,"p":12.8,"f":6,"c":25.4,"g":15,"szuk":1},{"name":"Maniok gotowany","kcal":191,"p":1.4,"f":3,"c":39.6,"g":80,"szuk":1},{"name":"Plantan smażony","kcal":144,"p":1.3,"f":3.2,"c":30.9,"g":85,"szuk":1},{"name":"Okra gotowana","kcal":35,"p":2.1,"f":0.2,"c":8,"g":80,"szuk":1},{"name":"Gumbo z ryżem","kcal":89,"p":8.2,"f":3.4,"c":6.5,"g":350,"szuk":1},{"name":"Jambalaya","kcal":161,"p":13.8,"f":8,"c":8.7,"g":350,"szuk":1},{"name":"Tamale","kcal":174,"p":7.4,"f":9,"c":15.8,"g":140,"szuk":1},{"name":"Kurczak generała Tso","kcal":295,"p":12.9,"f":16.4,"c":24,"g":300,"szuk":1},{"name":"Black Russian","kcal":279,"p":0,"f":0.1,"c":21.2,"g":75,"szuk":1},{"name":"Manhattan (koktajl)","kcal":222,"p":0,"f":0,"c":1.8,"g":120,"szuk":1},{"name":"Wódka z sokiem pomarańczowym","kcal":92,"p":0.6,"f":0.3,"c":7.7,"g":225,"szuk":1},{"name":"Trifle","kcal":169,"p":3.5,"f":7.2,"c":23.2,"g":73,"szuk":1},{"name":"Mac and cheese (makaron z serem)","kcal":223,"p":8.7,"f":10.5,"c":23.1,"g":250,"szuk":1},{"name":"Egg foo yung","kcal":125,"p":11.7,"f":6.2,"c":5.2,"g":131,"szuk":1},{"name":"Chleb kukurydziany (cornbread)","kcal":287,"p":6.5,"f":9.8,"c":42.9,"g":65,"szuk":1},{"name":"Frytki z manioku","kcal":269,"p":1.2,"f":13.9,"c":34.7,"g":70,"szuk":1},{"name":"Szafran","kcal":310,"p":11.4,"f":5.8,"c":65.4,"g":1,"szuk":1},{"name":"Cząber suszony","kcal":272,"p":6.7,"f":5.9,"c":68.7,"g":1,"szuk":1},{"name":"Kozieradka (nasiona)","kcal":323,"p":23,"f":6.4,"c":58.4,"g":4,"szuk":1},{"name":"Trawa cytrynowa","kcal":99,"p":1.8,"f":0.5,"c":25.3,"g":5,"szuk":1},{"name":"Fruktoza","kcal":368,"p":0,"f":0,"c":100,"g":5,"szuk":1},{"name":"Mąka jęczmienna","kcal":345,"p":10.5,"f":1.6,"c":74.5,"g":30,"szuk":1},{"name":"Otręby ryżowe","kcal":316,"p":13.3,"f":20.9,"c":49.7,"g":10,"szuk":1},{"name":"Otręby kukurydziane","kcal":224,"p":8.4,"f":0.9,"c":85.6,"g":10,"szuk":1},{"name":"Sok śliwkowy","kcal":71,"p":0.6,"f":0,"c":17.4,"g":250,"szuk":1},{"name":"Nektar brzoskwiniowy","kcal":50,"p":0.2,"f":0.5,"c":11.9,"g":250,"szuk":1},{"name":"Nektar gruszkowy","kcal":60,"p":0.1,"f":0,"c":15.8,"g":250,"szuk":1},{"name":"Nektar morelowy","kcal":56,"p":0.2,"f":0.5,"c":13.6,"g":250,"szuk":1},{"name":"Serca palmowe z puszki","kcal":28,"p":2.5,"f":0.6,"c":4.6,"g":50,"szuk":1},{"name":"Łubin gotowany","kcal":119,"p":15.6,"f":2.9,"c":9.9,"g":100,"szuk":1},{"name":"Fasola półksiężycowata gotowana","kcal":115,"p":7.8,"f":0.4,"c":20.9,"g":100,"szuk":1},{"name":"Wołowina pieczona","kcal":160,"p":29.9,"f":4.5,"c":0,"g":100,"szuk":1},{"name":"Bażant","kcal":239,"p":32.4,"f":12.1,"c":0,"g":150,"szuk":1},{"name":"Czarny bez (owoce)","kcal":73,"p":0.7,"f":0.5,"c":18.4,"g":50,"szuk":1},{"name":"Izolat białka sojowego","kcal":335,"p":88.3,"f":3.4,"c":0,"g":30,"szuk":1},{"name":"Grzanki z przyprawami","kcal":465,"p":10.8,"f":18.3,"c":63.5,"g":20,"szuk":1}]'),$7UNITS=new Map(JSON.parse('[["udko z kurczaka bez skory",[["udko",149]]],["schab wieprzowy",[["kotlet",106]]],["karkowka",[["stek",288]]],["szynka drobiowa",[["szklanka",146]]],["dorsz",[["filet",231]]],["jajko",[["szt.",50],["mała szt.",44],["duża szt.",56]]],["bialko jaja",[["szt.",33]]],["mleko 2%",[["szklanka",260]]],["mleko 3,2%",[["łyżka",15],["szklanka",258]]],["jogurt naturalny",[["szklanka",259]]],["serek wiejski",[["szklanka",222]]],["twarog chudy",[["szklanka",153]]],["mozzarella",[["plaster",28],["szklanka",118]]],["ser feta",[["cząstka",38],["szklanka",158]]],["maslo",[["łyżka",14],["łyżeczka",5]]],["oliwa z oliwek",[["łyżka",14],["łyżeczka",4.5],["szklanka",228]]],["olej rzepakowy",[["łyżka",14],["łyżeczka",4.5],["szklanka",230]]],["smietana 18%",[["łyżka",12],["szklanka",243]]],["ryz bialy suchy",[["szklanka",195]]],["ryz bialy ugotowany",[["szklanka",167]]],["ryz basmati suchy",[["szklanka",195]]],["ryz basmati ugotowany",[["szklanka",167]]],["kasza gryczana sucha",[["szklanka",173]]],["kasza jaglana sucha",[["szklanka",211]]],["kasza bulgur sucha",[["szklanka",148]]],["kasza bulgur ugotowana",[["łyżka",8.4],["szklanka",192]]],["makaron suchy",[["szklanka",96]]],["makaron ugotowany",[["szklanka",131]]],["makaron pelnoziarnisty suchy",[["szklanka",96]]],["ziemniaki",[["szt.",213],["mała szt.",170],["duża szt.",369],["szklanka",158]]],["platki owsiane",[["szklanka",86]]],["musli",[["szklanka",129]]],["chleb pszenny",[["kromka",35]]],["chleb pszenno-razowy",[["kromka",35]]],["chleb zytni",[["kromka",40]]],["chleb pelnoziarnisty",[["kromka",40]]],["bulka kajzerka",[["szt.",57]]],["tortilla pszenna",[["szt.",48]]],["wafle ryzowe",[["szt.",9]]],["bajgiel",[["szt.",99],["mała szt.",69],["duża szt.",131]]],["banan",[["szt.",118],["mała szt.",81],["duża szt.",136],["szklanka",158]]],["jablko",[["szt.",182],["mała szt.",149],["duża szt.",223],["szklanka",132]]],["gruszka",[["szt.",178],["mała szt.",148],["duża szt.",230],["szklanka",148]]],["pomarancza",[["szt.",131],["mała szt.",96],["duża szt.",184],["szklanka",190]]],["mandarynka",[["szt.",88],["mała szt.",76],["duża szt.",120],["szklanka",206]]],["winogrona",[["szklanka",160]]],["truskawki",[["szt.",12],["mała szt.",7],["duża szt.",27],["szklanka",161]]],["borowki",[["szklanka",156]]],["maliny",[["szklanka",130]]],["arbuz",[["cząstka",286],["szklanka",163]]],["kiwi",[["szt.",69],["szklanka",190]]],["awokado",[["szt.",140],["szklanka",158]]],["daktyle suszone",[["szt.",7.1],["szklanka",155]]],["pomidor",[["szt.",123],["mała szt.",91],["duża szt.",182],["plaster",20]]],["ogorek",[["szklanka",110]]],["papryka czerwona",[["szt.",119],["mała szt.",74],["duża szt.",164],["łyżka",9.3]]],["brokul",[["szt.",31],["łodyga",151],["szklanka",96]]],["kalafior",[["główka",265],["szklanka",113]]],["marchew",[["szt.",61],["mała szt.",50],["duża szt.",72],["plaster",3]]],["szpinak",[["liść",10],["szklanka",32]]],["salata",[["liść",4.8],["główka",360],["szklanka",38]]],["cebula",[["szt.",110],["mała szt.",70],["duża szt.",150],["plaster",38]]],["cukinia",[["szt.",196],["mała szt.",118],["duża szt.",323],["plaster",9.9]]],["pieczarki",[["szt.",18],["mała szt.",10],["duża szt.",23],["plaster",6]]],["fasolka szparagowa",[["szklanka",106]]],["kukurydza konserwowa",[["szklanka",173]]],["groszek zielony",[["szklanka",153]]],["soczewica czerwona sucha",[["szklanka",203]]],["tofu naturalne",[["szklanka",266]]],["hummus",[["łyżka",15],["szklanka",260]]],["maslo orzechowe",[["łyżka",16],["szklanka",273]]],["orzechy wloskie",[["szklanka",124]]],["migdaly",[["szklanka",151]]],["orzeszki ziemne",[["szklanka",154]]],["miod",[["łyżka",21],["szklanka",358]]],["dzem",[["łyżka",20]]],["dzem morelowy",[["łyżka",20]]],["cukier",[["łyżeczka",4.2],["szklanka",211]]],["ketchup",[["łyżka",17],["szklanka",254]]],["majonez",[["łyżka",14],["szklanka",232]]],["musztarda",[["łyżeczka",5],["szklanka",263]]],["sos sojowy",[["łyżka",16],["łyżeczka",5.3],["szklanka",269]]],["sok pomaranczowy",[["szklanka",263]]],["cola",[["szklanka",260]]],["piwo jasne",[["butelka 0,5 l",502],["szklanka",251]]],["wino wytrawne",[["kieliszek 150 ml",150],["szklanka",249]]],["schab pieczony",[["kotlet",81]]],["poledwica wolowa",[["stek",170]]],["udko z kurczaka ze skora",[["udko",193]]],["skrzydelka z kurczaka",[["szt.",107]]],["tilapia",[["filet",116]]],["pstrag",[["filet",79]]],["karp",[["filet",218]]],["tunczyk w oleju",[["szklanka",154]]],["szynka wieprzowa (wedlina)",[["plaster",15]]],["kielbasa wieprzowa",[["szt.",68]]],["pasztet",[["łyżka",13]]],["kefir",[["szklanka",257]]],["maslanka",[["szklanka",259]]],["mleko 0,5%",[["szklanka",259]]],["smietana 12%",[["łyżka",15],["szklanka",256]]],["ser camembert",[["cząstka",38],["szklanka",260]]],["kasza jeczmienna peczak sucha",[["szklanka",211]]],["kasza jeczmienna peczak ugotowana",[["szklanka",166]]],["kasza kuskus sucha",[["szklanka",183]]],["kasza kuskus ugotowana",[["szklanka",166]]],["kasza gryczana ugotowana",[["szklanka",178]]],["kasza jaglana ugotowana",[["szklanka",184]]],["komosa ryzowa sucha",[["szklanka",180]]],["ryz brazowy suchy",[["szklanka",195]]],["chleb tostowy",[["kromka",25]]],["pieczywo chrupkie",[["szt.",10],["szklanka",58]]],["maka pszenna",[["szklanka",132]]],["granola",[["szklanka",129]]],["ogorek kiszony",[["szt.",65],["mała szt.",37],["duża szt.",135],["plaster",7]]],["kapusta kiszona",[["szklanka",150]]],["kapusta biala",[["liść",33],["szklanka",94]]],["burak",[["szt.",82],["szklanka",144]]],["rzodkiewka",[["szt.",4.5],["mała szt.",2],["duża szt.",9],["plaster",1]]],["czosnek",[["ząbek",3],["łyżeczka",2.8],["szklanka",144]]],["papryka zielona",[["szt.",119],["mała szt.",74],["duża szt.",164],["plaster",2.7]]],["seler korzeniowy",[["szklanka",165]]],["por",[["szt.",89],["plaster",6],["szklanka",94]]],["rukola",[["liść",2],["szklanka",21]]],["fasola biala z puszki",[["szklanka",277]]],["pomidory z puszki",[["szt.",111],["mała szt.",82],["duża szt.",164],["łyżka",15]]],["oliwki",[["szt.",2.7]]],["ananas",[["plaster",84],["szklanka",174]]],["mango",[["szt.",336],["szklanka",174]]],["sliwki",[["szt.",66],["szklanka",174]]],["brzoskwinia",[["szt.",150],["mała szt.",130],["duża szt.",175],["szklanka",163]]],["grejpfrut",[["szt.",256],["mała szt.",200],["duża szt.",332],["szklanka",243]]],["cytryna",[["szt.",58],["cząstka",7],["szklanka",224]]],["wisnie",[["szklanka",164]]],["granat",[["szklanka",184]]],["morele suszone",[["szklanka",137]]],["sliwki suszone",[["szklanka",184]]],["zurawina suszona",[["szklanka",169]]],["pestki dyni",[["szklanka",136]]],["slonecznik luskany",[["szklanka",49]]],["siemie lniane",[["łyżka",10],["łyżeczka",3.4],["szklanka",178]]],["orzechy laskowe",[["szklanka",122]]],["pistacje",[["szklanka",130]]],["placki ziemniaczane",[["szt.",37],["mała szt.",22]]],["ciastka maslane",[["szt.",5]]],["zelki",[["szklanka",192]]],["sernik",[["szt.",80]]],["pierniki",[["szt.",7],["duża szt.",32]]],["napoj energetyczny",[["szklanka",254]]],["cola zero",[["szklanka",250]]],["sok jablkowy",[["szklanka",262]]],["wodka",[["kieliszek 50 ml",47]]],["kawa czarna",[["szklanka",262]]],["ryz jasminowy ugotowany",[["szklanka",167]]],["ryz paraboliczny ugotowany",[["szklanka",167]]],["agrest",[["szklanka",158]]],["amarantus suchy",[["szklanka",204]]],["amarantus ugotowany",[["szklanka",260]]],["ananas z puszki (w soku)",[["szt.",26],["szklanka",191]]],["ananas z puszki w syropie",[["plaster",49],["szklanka",268]]],["antrykot z tluszczem grillowany",[["stek",251]]],["antrykot z tluszczem surowy",[["stek",326]]],["anyz",[["łyżka",6.7],["łyżeczka",2.1]]],["babka piaskowa",[["szt.",70]]],["bajgiel cynamonowy z rodzynkami",[["szt.",105],["mała szt.",69],["duża szt.",131]]],["bajgiel pszenny",[["szt.",98]]],["baklazan gotowany",[["szklanka",105]]],["baklazan surowy",[["szklanka",87]]],["batat gotowany",[["szt.",151]]],["batat pieczony",[["szt.",114],["mała szt.",60],["duża szt.",180],["szklanka",211]]],["baton czekoladowy z karmelem i orzechami",[["szt.",50]]],["baton kokosowy",[["szt.",47]]],["baton musli miekki z rodzynkami",[["szt.",43]]],["baton musli twardy",[["szt.",21]]],["baton musli w czekoladzie",[["szt.",35]]],["baton orzechowy",[["szt.",40]]],["bazylia suszona",[["łyżka",2.1],["łyżeczka",0.7]]],["bazylia swieza",[["łyżka",2.6],["szklanka",25]]],["biala kielbasa (bratwurst) pieczona",[["szt.",85]]],["biszkopt",[["szt.",38]]],["bita smietana w sprayu",[["łyżka",3],["szklanka",63]]],["bob suchy",[["łyżka",9.4],["szklanka",158]]],["bob suchy ugotowany",[["szklanka",180]]],["bob surowy",[["szklanka",115]]],["bob w strakach",[["szklanka",133]]],["bocwina gotowana",[["szklanka",185]]],["bocwina surowa",[["liść",48],["szklanka",38]]],["boczek wedzony pieczony",[["plaster",8.1]]],["boczek wedzony smazony",[["plaster",12]]],["boczek wedzony surowy",[["plaster",28]]],["boczek z indyka",[["plaster",16]]],["boczniaki surowe",[["szt.",15],["duża szt.",148],["szklanka",91]]],["borowki amerykanskie",[["szklanka",156]]],["borowki mrozone",[["szklanka",164]]],["botwina gotowana",[["szklanka",152]]],["brie",[["szklanka",152]]],["brokul gotowany",[["szt.",37],["łodyga",280],["szklanka",165]]],["brokul mrozony gotowany",[["szklanka",194]]],["brokul surowy",[["szt.",31],["łodyga",151],["szklanka",96]]],["brukiew surowa",[["szt.",386],["mała szt.",192],["szklanka",148]]],["brukselka gotowana",[["szklanka",165]]],["brukselka mrozona gotowana",[["szklanka",164]]],["brukselka surowa",[["szklanka",93]]],["brzoskwinie suszone",[["szklanka",169]]],["brzoskwinie z puszki w soku",[["szklanka",264]]],["brzoskwinie z puszki w syropie",[["plaster",13],["szklanka",235]]],["budyn czekoladowy na mleku 2%",[["szklanka",270]]],["budyn waniliowy na mleku 2%",[["szklanka",270]]],["bulgur suchy",[["szklanka",148]]],["bulgur ugotowany",[["łyżka",8.4],["szklanka",192]]],["bulion drobiowy (rosol)",[["szklanka",263]]],["bulion drobiowy w proszku",[["łyżeczka",2]]],["bulion warzywny",[["szklanka",234]]],["bulion wolowy",[["szklanka",254]]],["bulka cynamonowa z lukrem",[["szt.",65]]],["bulka francuska",[["szt.",60]]],["bulka maslana",[["szt.",60]]],["bulka pelnoziarnista",[["szt.",60]]],["bulka pszenna",[["szt.",60]]],["bulka pumpernikiel",[["szt.",60]]],["bulka tarta",[["szklanka",114]]],["bulka zytnia",[["szt.",60]]],["burak gotowany",[["szklanka",180]]],["burak surowy",[["szt.",82],["szklanka",144]]],["buraki z puszki",[["szt.",24],["plaster",8],["szklanka",166]]],["camembert",[["cząstka",38],["szklanka",260]]],["cebula gotowana",[["szt.",94],["mała szt.",60],["duża szt.",128],["plaster",32]]],["cebula smazona",[["szklanka",92]]],["cebula surowa",[["szt.",110],["mała szt.",70],["duża szt.",150],["plaster",38]]],["cebula w proszku",[["łyżka",6.9],["łyżeczka",2.4]]],["chalka",[["kromka",40]]],["cheddar w plastrach",[["plaster",19]]],["chili con carne z puszki",[["łyżka",16],["szklanka",270]]],["chili w proszku",[["łyżka",8],["łyżeczka",2.7]]],["chipsy bananowe suszone",[["łyżka",6.2],["szklanka",106]]],["chipsy ryzowe",[["szt.",9]]],["chipsy z bajgla",[["szt.",4.7]]],["chleb brazowy z puszki",[["kromka",45]]],["chleb cynamonowy",[["kromka",28]]],["chleb pszenny jasny",[["kromka",35]]],["chleb razowy pelnoziarnisty",[["kromka",40]]],["chleb wieloziarnisty",[["kromka",40]]],["chleb wloski (ciabatta)",[["kromka",29]]],["chleb z rodzynkami",[["kromka",32]]],["chleb ziemniaczany",[["kromka",32]]],["chorizo",[["szt.",60]]],["chrzan tarty",[["łyżka",15],["łyżeczka",5]]],["ciasteczka czekoladowe kakaowe",[["szt.",6],["szklanka",118]]],["ciasteczka owsiane",[["szt.",25],["duża szt.",18]]],["ciasteczka owsiane z rodzynkami",[["szt.",24]]],["ciasteczka z kawalkami czekolady",[["szt.",13]]],["ciasteczka z maslem orzechowym",[["szt.",31]]],["ciastka cukrowe",[["szt.",17]]],["ciastka kakaowe z kremem (typu oreo)",[["szt.",12]]],["ciastka waniliowe z kremem",[["szt.",15]]],["ciastka z figami",[["szt.",16]]],["ciastka z pianka w czekoladzie (typu delicje)",[["szt.",39]]],["ciasto anielskie",[["szt.",28]]],["ciasto na pierozki wonton",[["szt.",32]]],["ciasto z borowkami",[["szt.",125]]],["ciasto z wisniami",[["szt.",125]]],["ciecierzyca sucha",[["łyżka",12],["szklanka",211]]],["ciecierzyca ugotowana",[["szklanka",173]]],["comber jagniecy grillowany",[["kotlet",46]]],["comber jagniecy surowy",[["kotlet",65]]],["croissant",[["szt.",60]]],["croissant z jablkiem",[["szt.",57]]],["croissant z serem",[["szt.",60]]],["cukier brazowy",[["łyżeczka",3],["szklanka",232]]],["cukier puder",[["łyżka",8],["łyżeczka",2.5],["szklanka",127]]],["cukier trzcinowy",[["łyżeczka",4.6],["szklanka",213]]],["cukierki twarde (landrynki)",[["szt.",6]]],["cukinia gotowana",[["szklanka",190]]],["cukinia surowa",[["szt.",196],["mała szt.",118],["duża szt.",323],["plaster",9.9]]],["curry (przyprawa)",[["łyżka",6.3],["łyżeczka",2]]],["cykoria",[["główka",53],["szklanka",95]]],["cynamon",[["łyżka",7.8],["łyżeczka",2.6]]],["czapati (placek)",[["szt.",68]]],["czarne porzeczki",[["szklanka",118]]],["czeresnie",[["szt.",8.2],["szklanka",146]]],["czerwone porzeczki",[["szklanka",118]]],["czosnek granulowany",[["łyżka",9.7],["łyżeczka",3.1]]],["daktyle medjool",[["szt.",24]]],["donut w polewie czekoladowej",[["szt.",60]]],["donut z lukrem",[["szt.",60]]],["dorsz pieczony",[["filet",180]]],["dorsz surowy",[["filet",231]]],["dorsz suszony solony",[["szt.",80]]],["drozdzowka cynamonowa z rodzynkami",[["szt.",60],["duża szt.",83]]],["drozdzowka z serem",[["szt.",66]]],["dymka (cebula ze szczypiorem)",[["szt.",15],["mała szt.",5],["duża szt.",25],["łyżka",6]]],["dynia makaronowa surowa",[["szklanka",107]]],["dynia pizmowa pieczona",[["szklanka",217]]],["dynia pizmowa surowa",[["szklanka",148]]],["dynia surowa",[["szklanka",123]]],["dzem niskoslodzony",[["łyżka",17]]],["dzem slodzony sokiem",[["łyżka",19]]],["edamame (soja zielona) surowa",[["szklanka",270]]],["edamame gotowane",[["szklanka",190]]],["eggnog (napoj jajeczny)",[["szklanka",268]]],["ekstrakt waniliowy",[["łyżka",13],["łyżeczka",4.2],["szklanka",220]]],["endywia",[["szklanka",53]]],["estragon",[["łyżka",1.8],["łyżeczka",0.6]]],["falafel",[["szt.",17]]],["fasola biala sucha",[["łyżka",13],["szklanka",213]]],["fasola biala ugotowana",[["łyżka",11],["szklanka",189]]],["fasola czarna sucha",[["łyżka",12],["szklanka",205]]],["fasola czarna ugotowana",[["szklanka",182]]],["fasola czarna z puszki",[["szklanka",254]]],["fasola czerwona sucha",[["łyżka",12],["szklanka",194]]],["fasola czerwona ugotowana",[["łyżka",11],["szklanka",187]]],["fasola jas sucha",[["szklanka",227]]],["fasola mala biala sucha",[["szklanka",220]]],["fasola mala biala ugotowana",[["szklanka",192]]],["fasola mung sucha",[["łyżka",13],["szklanka",219]]],["fasola mung ugotowana",[["szklanka",213]]],["fasola pinto ugotowana",[["łyżka",11],["szklanka",181]]],["fasola w sosie pomidorowym (baked beans)",[["szklanka",268]]],["fasola z wieprzowina w sosie pomidorowym",[["szklanka",260]]],["fasolka po bretonsku domowa",[["szklanka",267]]],["fasolka szparagowa z puszki",[["szklanka",143]]],["fasolka szparagowa zielona gotowana",[["szklanka",132]]],["fasolka szparagowa zielona surowa",[["szklanka",106]]],["fasolka szparagowa zolta gotowana",[["szklanka",132]]],["fasolka szparagowa zolta surowa",[["szklanka",106]]],["feta",[["cząstka",38],["szklanka",158]]],["figi suszone",[["szt.",8.4],["szklanka",157]]],["figi swieze",[["szt.",50],["mała szt.",40],["duża szt.",64]]],["fladra (sola) pieczona",[["filet",127]]],["fladra (sola) surowa",[["filet",163]]],["flan (krem karmelowy)",[["szklanka",323]]],["focaccia",[["szt.",57]]],["frytki do pieczenia (placki tarte) mrozone",[["szklanka",222]]],["galka muszkatolowa",[["łyżka",7],["łyżeczka",2.2]]],["gin",[["kieliszek 50 ml",47]]],["ginger ale",[["szklanka",250],["puszka",330]]],["gorczyca mielona",[["łyżka",6.3],["łyżeczka",2]]],["gozdziki",[["łyżka",6.5],["łyżeczka",2.1]]],["granola domowa",[["szklanka",129]]],["groch luskany suchy",[["szklanka",207]]],["groch luskany ugotowany",[["łyżka",12],["szklanka",207]]],["groszek cukrowy surowy",[["szklanka",104]]],["groszek mrozony gotowany",[["szklanka",169]]],["groszek z marchewka mrozony gotowany",[["szklanka",169]]],["groszek zielony gotowany",[["szklanka",169]]],["groszek zielony surowy",[["szklanka",153]]],["gruszka azjatycka (nashi)",[["szt.",122]]],["gruszki suszone",[["szklanka",190]]],["gruszki z puszki w syropie",[["szklanka",212]]],["gruyere",[["plaster",28],["szklanka",139]]],["gryka (ziarno)",[["szklanka",180]]],["grzanki",[["szklanka",32]]],["grzanki melba",[["szt.",5],["szklanka",32]]],["grzyby enoki",[["szt.",3],["duża szt.",5],["szklanka",68]]],["grzyby maitake",[["szt.",1.1],["szklanka",74]]],["grzyby portobello",[["szt.",84],["szklanka",91]]],["grzyby shiitake surowe",[["szt.",19]]],["grzyby shiitake suszone",[["szt.",3.6]]],["guawa",[["szt.",55],["szklanka",174]]],["guma do zucia",[["szt.",3]]],["guma do zucia bez cukru",[["szt.",2]]],["herbata czarna",[["szklanka",250]]],["herbata hibiskus",[["szklanka",250]]],["herbata mrozona (ice tea)",[["szklanka",250]]],["herbata rumiankowa",[["szklanka",250]]],["herbata zielona",[["szklanka",259]]],["herbata zielona mrozona nieslodzona",[["szklanka",250]]],["herbata ziolowa",[["szklanka",250]]],["herbatniki (zwierzatka)",[["szt.",2.5]]],["herbatniki maria",[["szt.",5.6]]],["herbatniki mleczne",[["szt.",11]]],["homar gotowany",[["szklanka",153]]],["hummus domowy",[["łyżka",15],["szklanka",260]]],["ice tea cytrynowa",[["szklanka",286]]],["ikra surowa",[["łyżka",14]]],["imbir mielony",[["łyżka",5.2],["łyżeczka",1.8]]],["imbir swiezy",[["plaster",2.2],["łyżeczka",2],["szklanka",101]]],["indyk z puszki",[["szklanka",143]]],["jablka suszone (chipsy)",[["szklanka",91]]],["jablko golden",[["szt.",169],["mała szt.",129],["duża szt.",215],["szklanka",115]]],["jablko gotowane",[["szklanka",181]]],["jablko obrane",[["szt.",161],["mała szt.",132],["duża szt.",216],["szklanka",116]]],["jagody goji suszone",[["łyżka",5.6]]],["jajecznica",[["łyżka",14],["szklanka",220]]],["jajko kacze",[["szt.",70]]],["jajko na twardo",[["szt.",50],["łyżka",8.5]]],["jajko przepiorcze",[["szt.",9]]],["jajko sadzone",[["szt.",46]]],["jajko w koszulce",[["szt.",50]]],["jarmuz gotowany",[["szklanka",125]]],["jarmuz surowy",[["szklanka",22]]],["jeczmien",[["szklanka",194]]],["jezyny",[["szklanka",152]]],["jogurt mrozony",[["szklanka",184]]],["jogurt naturalny 0%",[["szklanka",259]]],["jogurt naturalny light",[["szklanka",259]]],["jogurt owocowy",[["szklanka",259]]],["jogurt waniliowy",[["szklanka",259]]],["kabanosy wolowe wedzone",[["szt.",20]]],["kajmak (dulce de leche)",[["łyżka",19]]],["kajzerka",[["szt.",57]]],["kakao",[["łyżka",5.4],["szklanka",91]]],["kakao na mleku",[["szklanka",264]]],["kalafior gotowany",[["szklanka",131]]],["kalafior mrozony gotowany",[["szklanka",190]]],["kalafior surowy",[["główka",265],["szklanka",113]]],["kalafior zielony (romanesco)",[["główka",325],["szklanka",68]]],["kalarepa gotowana",[["szklanka",174]]],["kalarepa surowa",[["plaster",16],["szklanka",143]]],["kapary",[["łyżka",8.6]]],["kapusta biala gotowana",[["szklanka",158]]],["kapusta biala surowa",[["liść",33],["szklanka",94]]],["kapusta czerwona gotowana",[["liść",22],["szklanka",158]]],["kapusta czerwona surowa",[["liść",23],["szklanka",94]]],["kapusta pekinska surowa",[["szklanka",80]]],["kapusta wloska surowa",[["szklanka",74]]],["karambola",[["szt.",91],["mała szt.",70],["duża szt.",124],["szklanka",139]]],["karczoch gotowany",[["szt.",120],["szklanka",178]]],["karczoch surowy",[["szt.",128]]],["kardamon",[["łyżka",5.8],["łyżeczka",2]]],["karkowka chuda surowa",[["stek",258]]],["karkowka duszona",[["stek",185]]],["karkowka grillowana",[["stek",169]]],["karkowka surowa",[["stek",288]]],["karp pieczony",[["filet",170]]],["karp surowy",[["filet",218]]],["kasza jeczmienna (peczak) sucha",[["szklanka",211]]],["kasza jeczmienna (peczak) ugotowana",[["szklanka",166]]],["kasza kukurydziana",[["szklanka",166]]],["kasza kukurydziana (maka pelnoziarnista)",[["szklanka",129]]],["kasza manna sucha",[["łyżka",11],["szklanka",186]]],["kaszka kukurydziana ugotowana na wodzie",[["łyżka",16],["szklanka",272]]],["kasztany jadalne pieczone",[["szklanka",151]]],["kawa bezkofeinowa",[["szklanka",250]]],["kawa mrozona z mlekiem (napoj)",[["szklanka",277]]],["kawa zbozowa",[["szklanka",254]]],["kawa zbozowa (proszek)",[["łyżeczka",3]]],["kawior",[["łyżka",16]]],["keks",[["szt.",43]]],["keks z bakaliami (placek)",[["szt.",50]]],["kielbasa wedzona wieprzowa",[["szt.",68]]],["kielbasa wloska smazona",[["szt.",87]]],["kielbasa wloska surowa",[["szt.",101]]],["kielbaski wiedenskie z puszki",[["szt.",16]]],["kielki fasoli mung",[["szklanka",110]]],["kielki lucerny",[["łyżka",3],["szklanka",35]]],["kielki soczewicy",[["szklanka",81]]],["kielki soi",[["szklanka",74]]],["kimchi",[["szklanka",158]]],["klementynki",[["szt.",74]]],["klopsiki wegetarianskie",[["szklanka",152]]],["kminek",[["łyżka",6.7],["łyżeczka",2.1]]],["kokos swiezy",[["szt.",397],["szklanka",85]]],["koktajl owocowy z puszki",[["szklanka",226]]],["kolendra (liscie)",[["szklanka",17]]],["kolendra (nasiona)",[["łyżka",5],["łyżeczka",1.8]]],["komosa ryzowa (quinoa) sucha",[["szklanka",180]]],["komosa ryzowa (quinoa) ugotowana",[["szklanka",195]]],["konopie luskane",[["łyżka",10]]],["konserwa wolowa (corned beef)",[["plaster",21]]],["koper wloski (fenkul)",[["szklanka",92]]],["koper wloski (nasiona)",[["łyżka",5.8],["łyżeczka",2]]],["koperek",[["szklanka",9.4]]],["koperek suszony",[["łyżka",3.1],["łyżeczka",1]]],["kostka rosolowa",[["kostka",10]]],["kotlet cielecy grillowany",[["kotlet",153]]],["kotlet schabowy smazony (bez panierki)",[["kotlet",172]]],["kotlet schabowy z koscia surowy (sam schab)",[["kotlet",178]]],["kotlety krabowe",[["szt.",60]]],["krab gotowany",[["szklanka",125]]],["krakersy (typu ritz)",[["szt.",3.2],["szklanka",55]]],["krakersy graham",[["szt.",15],["duża szt.",14],["szklanka",89]]],["krakersy razowe",[["szt.",4.6],["szklanka",99]]],["krakersy serowe",[["szt.",1],["szklanka",66]]],["krakersy solone",[["szt.",3],["szklanka",74]]],["krem jajeczny pieczony",[["szklanka",298]]],["krem z pieczarek z puszki",[["szklanka",262]]],["krewetki gotowane",[["szt.",5.5]]],["krewetki panierowane smazone",[["szt.",7.5]]],["krewetki z puszki",[["szt.",3.2],["szklanka",135]]],["krowki (karmelki)",[["szt.",10]]],["kruche ciasteczka",[["szt.",12]]],["krupnik wolowy",[["szklanka",220]]],["kruszonka jablkowa",[["szklanka",298]]],["kukurydza mrozona gotowana",[["szklanka",174]]],["kukurydza swieza gotowana",[["szt.",89],["szklanka",157]]],["kukurydza swieza surowa",[["szt.",143],["szklanka",153]]],["kukurydza z papryka z puszki",[["szklanka",240]]],["kukurydza z puszki",[["szklanka",173]]],["kumin",[["łyżka",6],["łyżeczka",2.1]]],["kurki surowe",[["szt.",5.4],["szklanka",57]]],["kurkuma",[["łyżka",9.4],["łyżeczka",3]]],["kuskus suchy",[["szklanka",183]]],["kuskus ugotowany",[["szklanka",166]]],["labraks surowy",[["filet",159]]],["lemoniada",[["szklanka",261]]],["liczi",[["szt.",9.6],["szklanka",201]]],["ligawa surowa",[["stek",140]]],["likier kawowy",[["kieliszek 50 ml",59]]],["likier kawowy ze smietanka",[["kieliszek 50 ml",53]]],["limonka",[["szt.",67]]],["lisc laurowy",[["łyżka",1.8],["łyżeczka",0.6]]],["liscie buraka (botwina)",[["liść",32],["szklanka",40]]],["liscie winogron",[["liść",3],["szklanka",15]]],["lody czekoladowe",[["szklanka",139]]],["lody czekoladowe z automatu",[["szklanka",182]]],["lody na patyku w czekoladzie",[["szt.",50]]],["lody truskawkowe",[["szklanka",139]]],["lopatka wieprzowa pieczona",[["szklanka",143]]],["losos wedzony",[["szklanka",144]]],["mahi-mahi surowa",[["filet",204]]],["majeranek",[["łyżka",1.7],["łyżeczka",0.6]]],["majonez lekki",[["łyżka",15]]],["mak",[["łyżka",8.8],["łyżeczka",2.8]]],["maka chleba swietojanskiego (karob)",[["łyżka",6],["szklanka",109]]],["maka chlebowa",[["szklanka",145]]],["maka gryczana",[["szklanka",127]]],["maka jaglana",[["szklanka",126]]],["maka kukurydziana",[["szklanka",124]]],["maka kukurydziana (masa)",[["szklanka",120]]],["maka owsiana",[["szklanka",110]]],["maka ryzowa brazowa",[["szklanka",167]]],["maka tortowa",[["szklanka",145]]],["maka z ciecierzycy",[["szklanka",97]]],["maka ziemniaczana",[["szklanka",169]]],["maka zytnia jasna",[["szklanka",108]]],["maka zytnia razowa",[["szklanka",135]]],["maka zytnia typ 720",[["szklanka",108]]],["makaron bezglutenowy ugotowany",[["szklanka",149]]],["makaron chow mein",[["szklanka",59]]],["makaron jajeczny suchy",[["szklanka",40]]],["makaron jajeczny ugotowany",[["szklanka",169]]],["makaron kukurydziany bezglutenowy suchy",[["szklanka",111]]],["makaron kukurydziany bezglutenowy ugotowany",[["szklanka",148]]],["makaron pelnoziarnisty ugotowany",[["szklanka",124]]],["makaron ryzowy ugotowany",[["szklanka",186]]],["makaron soba ugotowany",[["szklanka",120]]],["makaron sojowy (szklany)",[["szklanka",148]]],["makaron somen ugotowany",[["szklanka",186]]],["makrela atlantycka pieczona",[["filet",88]]],["makrela pieczona",[["filet",176]]],["makrela solona",[["szt.",80],["szklanka",144]]],["makrela surowa",[["filet",112]]],["makrela z puszki",[["szklanka",201]]],["maliny mrozone",[["szklanka",148]]],["malze (vongole) gotowane",[["szt.",9.5]]],["malze (vongole) surowe",[["szt.",14],["mała szt.",9],["duża szt.",20],["szklanka",240]]],["malze surowe",[["szt.",16],["mała szt.",10],["duża szt.",20],["szklanka",158]]],["mandarynki z puszki",[["szklanka",200]]],["marakuja",[["szt.",18],["szklanka",249]]],["marchew gotowana",[["szt.",46],["łyżka",9.7],["szklanka",165]]],["marchew mrozona gotowana",[["szklanka",154]]],["marchew surowa",[["szt.",61],["mała szt.",50],["duża szt.",72],["plaster",3]]],["marchew z puszki",[["plaster",2.8],["szklanka",154]]],["marchewka mini",[["szt.",10],["duża szt.",15]]],["margaryna do smarowania",[["łyżka",14]]],["margaryna light",[["łyżeczka",4.8],["szklanka",245]]],["margaryna w kostce",[["łyżka",14]]],["marmolada pomaranczowa",[["łyżka",20],["szklanka",338]]],["masa marcepanowa",[["szklanka",240]]],["maslanka pelnotlusta",[["szklanka",259]]],["maslo light",[["łyżka",14]]],["maslo migdalowe",[["łyżka",16],["szklanka",264]]],["maslo niesolone",[["łyżka",14],["łyżeczka",5]]],["maslo orzechowe kremowe",[["łyżka",16],["szklanka",273]]],["maslo orzechowe light",[["łyżka",18]]],["maslo orzechowe z kawalkami",[["łyżka",16],["szklanka",273]]],["maslo slonecznikowe",[["łyżka",16]]],["maslo z nerkowcow",[["łyżka",16]]],["melasa",[["szklanka",356]]],["melon kantalupa",[["cząstka",102],["szklanka",187]]],["melon miodowy",[["cząstka",125],["szklanka",180]]],["mieso mielone z indyka smazone",[["szt.",82]]],["mieso mielone z indyka surowe",[["szt.",114]]],["mieszanka orzechow prazonych",[["szklanka",138]]],["mieszanka studencka",[["szklanka",158]]],["mieszanka studencka z czekolada",[["szklanka",154]]],["mieszanka warzyw mrozona gotowana",[["szklanka",192]]],["mieszanka warzyw z puszki",[["szklanka",172]]],["mieta suszona",[["łyżka",1.6],["łyżeczka",0.5]]],["mieta swieza",[["łyżka",1.6]]],["migdaly blanszowane",[["łyżka",9.1],["szklanka",153]]],["migdaly prazone",[["szklanka",146]]],["migdaly w cukrze (drazetki)",[["szt.",3.5]]],["migdaly w miodzie",[["szklanka",152]]],["minestrone z puszki",[["szklanka",255]]],["miso",[["łyżka",17],["szklanka",291]]],["mleko 1%",[["szklanka",258]]],["mleko czekoladowe",[["szklanka",264]]],["mleko kokosowe",[["łyżka",15],["szklanka",239]]],["mleko kokosowe swieze",[["łyżka",15],["szklanka",254]]],["mleko kokosowe z puszki",[["łyżka",15],["szklanka",239]]],["mleko kozie",[["szklanka",258]]],["mleko odtluszczone 0,5%",[["szklanka",259]]],["mleko w proszku odtluszczone",[["szklanka",127]]],["mleko w proszku pelne",[["szklanka",135]]],["mniszek lekarski (liscie)",[["szklanka",58]]],["morela",[["szklanka",164]]],["morwa",[["szt.",1.5],["szklanka",148]]],["mozzarella swieza",[["plaster",28],["szklanka",118]]],["mozzarella tarta",[["plaster",28],["szklanka",139]]],["muffinka angielska",[["szt.",57]]],["muffinka z borowkami",[["szt.",113],["mała szt.",66],["duża szt.",139]]],["mus jablkowy bez cukru",[["szklanka",258]]],["mus jablkowy slodzony",[["szklanka",260]]],["naan",[["szt.",90]]],["naan pelnoziarnisty",[["szt.",106]]],["napoj energetyczny bez cukru",[["szklanka",254]]],["napoj gazowany cytrynowo-limonkowy",[["szklanka",260]]],["napoj migdalowy nieslodzony",[["szklanka",277]]],["napoj migdalowy slodzony",[["szklanka",254]]],["napoj owocowy (poncz)",[["szklanka",262]]],["napoj ryzowy",[["szklanka",254]]],["napoj sojowy",[["szklanka",257]]],["napoj zurawinowy",[["szklanka",286]]],["natka pietruszki",[["łyżka",3.8],["szklanka",63]]],["nektarynka",[["szt.",142],["mała szt.",129],["duża szt.",156],["szklanka",151]]],["noga z kurczaka ze skora gotowana",[["noga",125]]],["noga z kurczaka ze skora pieczona",[["udko",133],["podudzie",91],["noga",258]]],["noga z kurczaka ze skora surowa",[["udko",185],["podudzie",111],["noga",344]]],["nori (wodorosty)",[["łyżka",5]]],["nugat z migdalami",[["szt.",14]]],["ocet balsamiczny",[["łyżka",16],["łyżeczka",5.3],["szklanka",269]]],["ocet jablkowy",[["łyżka",15],["łyżeczka",5],["szklanka",253]]],["ocet spirytusowy",[["łyżka",15],["łyżeczka",5],["szklanka",251]]],["ocet winny",[["łyżka",15],["łyżeczka",5],["szklanka",253]]],["odzywka bialkowa izolat (wpi)",[["miarka",29]]],["ogorek konserwowy (koperkowy)",[["szt.",35],["duża szt.",135],["plaster",7],["szklanka",151]]],["ogorek obrany",[["szt.",201],["mała szt.",158],["duża szt.",280],["plaster",7]]],["ogorek ze skorka",[["szklanka",110]]],["okon pieczony",[["filet",46]]],["okon slodkowodny pieczony",[["filet",62]]],["okon slodkowodny surowy",[["filet",79]]],["okon surowy",[["filet",60]]],["okra surowa",[["szklanka",106]]],["olej arachidowy",[["łyżka",14],["łyżeczka",4.5],["szklanka",228]]],["olej kokosowy",[["łyżka",14],["łyżeczka",4.5],["szklanka",230]]],["olej kukurydziany",[["łyżka",14],["łyżeczka",4.5],["szklanka",230]]],["olej lniany",[["łyżka",14],["szklanka",230]]],["olej sezamowy",[["łyżka",14],["łyżeczka",4.5],["szklanka",230]]],["olej slonecznikowy",[["łyżka",14],["łyżeczka",4.5],["szklanka",230]]],["olej z awokado",[["łyżka",14],["łyżeczka",4.5],["szklanka",230]]],["oliwki czarne",[["szt.",3.2],["duża szt.",4.4],["łyżka",8.4]]],["oliwki zielone",[["szt.",2.7]]],["omlet",[["szt.",120],["łyżka",15]]],["oranzada pomaranczowa",[["szklanka",262]]],["oranzada winogronowa",[["szklanka",262]]],["oregano",[["łyżeczka",1]]],["orkisz suchy",[["szklanka",184]]],["orkisz ugotowany",[["szklanka",205]]],["orzechy brazylijskie",[["szklanka",141]]],["orzechy makadamia",[["szklanka",142]]],["orzechy nerkowca prazone",[["łyżka",8.6],["szklanka",145]]],["orzechy pekan",[["szklanka",115]]],["orzechy wloskie czarne",[["łyżka",7.8],["szklanka",132]]],["orzeszki piniowe",[["szklanka",143]]],["orzeszki w czekoladzie",[["szklanka",157]]],["orzeszki ziemne prazone",[["szklanka",154]]],["orzeszki ziemne smazone",[["szklanka",152]]],["orzeszki ziemne surowe",[["szklanka",154]]],["ostrygi surowe",[["szt.",14],["szklanka",262]]],["otreby owsiane",[["szklanka",99]]],["otreby pszenne",[["szklanka",61]]],["owies",[["szklanka",165]]],["owoce czarnego bzu",[["szklanka",153]]],["owsianka na wodzie",[["łyżka",15],["szklanka",247]]],["paczek (donut) zwykly",[["szt.",52]]],["paczek drozdzowy z lukrem",[["szt.",64]]],["paczek z kremem",[["szt.",85]]],["paczek z marmolada",[["szt.",85]]],["pak choi gotowana",[["szklanka",180]]],["pak choi surowa",[["liść",14],["szklanka",74]]],["paluszki chlebowe (grissini)",[["szt.",5],["szklanka",49]]],["papaja",[["szt.",157],["szklanka",153]]],["papryczka jalapeno",[["szt.",14],["szklanka",95]]],["papryka czerwona gotowana",[["łyżka",12],["szklanka",143]]],["papryka czerwona smazona",[["szklanka",112]]],["papryka czerwona surowa",[["szt.",119],["mała szt.",74],["duża szt.",164],["łyżka",9.3]]],["papryka slodka mielona",[["łyżka",6.8],["łyżeczka",2.3]]],["papryka zielona gotowana",[["łyżka",12],["szklanka",143]]],["papryka zielona smazona",[["szklanka",122]]],["papryka zielona surowa",[["szt.",119],["mała szt.",74],["duża szt.",164],["plaster",2.7]]],["papryka zolta",[["szt.",186],["plaster",5.2]]],["parmezan tarty",[["łyżka",5],["szklanka",106]]],["parowki gotowane",[["szt.",50]]],["parowki wegetarianskie",[["szt.",70],["szklanka",148]]],["parowki wieprzowe",[["szt.",76]]],["parowki z indyka",[["szt.",45]]],["parowki z kurczaka",[["szt.",45]]],["pasternak gotowany",[["szklanka",165]]],["pasternak surowy",[["szklanka",141]]],["pastrami wolowe",[["plaster",28]]],["pastrami z indyka",[["plaster",28]]],["pasztet z gesich watrobek",[["łyżka",13]]],["pasztet z puszki",[["łyżka",13]]],["pasztet z watrobek drobiowych",[["łyżka",13]]],["pasztetowa (kiszka watrobiana)",[["plaster",18]]],["pedy bambusa surowe",[["szklanka",160]]],["pedy bambusa z puszki",[["szklanka",138]]],["persymona (kaki)",[["szt.",168]]],["pestki dyni prazone",[["szklanka",125]]],["pestki dyni prazone w lupinie",[["szklanka",68]]],["pesto",[["szklanka",266]]],["pianki",[["szklanka",53]]],["pieczarki brazowe surowe",[["szt.",20],["szklanka",92]]],["pieczarki gotowane",[["szt.",12],["łyżka",9.8],["szklanka",165]]],["pieczarki smazone",[["szklanka",114]]],["pieczarki surowe",[["szt.",18],["mała szt.",10],["duża szt.",23],["plaster",6]]],["pieczarki z puszki",[["szt.",12],["mała szt.",7],["duża szt.",16],["plaster",4]]],["pieczywo chrupkie zytnie",[["szt.",10],["szklanka",58]]],["pieprz bialy",[["łyżka",7.1],["łyżeczka",2.4]]],["pieprz cayenne",[["łyżka",5.3],["łyżeczka",1.8]]],["pieprz czarny",[["łyżka",6.9],["łyżeczka",2.3]]],["pierniczki",[["szt.",7],["duża szt.",32]]],["piers z kaczki bez skory",[["pierś",190]]],["piers z kaczki ze skora pieczona",[["pierś",240]]],["piers z kurczaka duszona",[["szt.",181]]],["piers z kurczaka gotowana",[["pierś",190]]],["piers z kurczaka grillowana",[["szt.",196]]],["piers z kurczaka smazona",[["pierś",172]]],["piers z kurczaka w panierce smazona",[["szt.",168],["pierś",140]]],["piers z kurczaka ze skora pieczona",[["pierś",196]]],["piers z kurczaka ze skora surowa",[["pierś",174]]],["pietruszka suszona",[["łyżka",1.6],["łyżeczka",0.5]]],["pigwa",[["szt.",92]]],["pina colada",[["szklanka",265]]],["pistacje prazone",[["szklanka",130]]],["pita",[["szt.",60]]],["pita pelnoziarnista",[["szt.",64]]],["piwo",[["butelka 0,5 l",502],["szklanka",251]]],["piwo bezalkoholowe",[["butelka 0,5 l",501],["szklanka",250]]],["piwo light",[["butelka 0,5 l",499],["szklanka",249]]],["piwo mocne",[["butelka 0,5 l",517],["szklanka",259]]],["placki ziemniaczane smazone (hash brown)",[["szklanka",165]]],["plamiak (lupacz) surowy",[["filet",193]]],["plamiak pieczony",[["filet",150]]],["podudzie z indyka pieczone",[["podudzie",206]]],["podudzie z indyka surowe",[["podudzie",337]]],["podudzie z kurczaka bez skory gotowane",[["podudzie",46]]],["podudzie z kurczaka bez skory pieczone",[["podudzie",96]]],["podudzie z kurczaka bez skory smazone",[["podudzie",42]]],["podudzie z kurczaka bez skory surowe",[["podudzie",130]]],["podudzie z kurczaka w panierce",[["podudzie",72]]],["podudzie z kurczaka ze skora pieczone",[["podudzie",105]]],["poledwica wolowa grillowana (stek)",[["stek",119]]],["poledwica wolowa surowa",[["stek",170]]],["poledwica z indyka w plastrach",[["plaster",16]]],["poledwica z kurczaka z rozna (wedlina)",[["plaster",12]]],["polewa czekoladowa (syrop)",[["łyżka",19],["szklanka",321]]],["pomidor duszony",[["szt.",123],["szklanka",254]]],["pomidor zielony",[["szt.",123],["mała szt.",91],["duża szt.",182],["plaster",20]]],["pomidor zolty",[["szt.",212],["szklanka",147]]],["pomidory duszone domowe",[["szklanka",107]]],["pomidory krojone z puszki",[["szklanka",256]]],["pomidory suszone",[["szt.",3],["szklanka",116]]],["pomidory suszone bez oleju",[["szt.",2],["szklanka",57]]],["pomidory suszone w oleju",[["szt.",3],["szklanka",116]]],["pomidory z puszki duszone",[["szklanka",269]]],["popcorn bez tluszczu",[["szklanka",8.5]]],["popcorn domowy na oleju",[["szklanka",8.5]]],["popcorn solony",[["szklanka",12]]],["popcorn z mikrofali maslany",[["szklanka",8.3]]],["por gotowany",[["szt.",124],["szklanka",110]]],["por surowy",[["szt.",89],["plaster",6],["szklanka",94]]],["portobello grillowane",[["szklanka",128]]],["porzeczki suszone (koryntki)",[["szklanka",152]]],["powidla jablkowe",[["łyżka",17],["szklanka",298]]],["precel miekki",[["szt.",115],["mała szt.",62],["duża szt.",143]]],["przecier pomidorowy",[["szklanka",264]]],["przegrzebki surowe",[["szt.",30]]],["przyprawa do tacos",[["łyżeczka",2.9]]],["pstrag hodowlany pieczony",[["filet",71]]],["pstrag hodowlany surowy",[["filet",79]]],["pstrag pieczony",[["filet",62]]],["pstrag surowy",[["filet",79]]],["pumpernikiel",[["kromka",26]]],["puree z dyni z puszki",[["szklanka",259]]],["puree ziemniaczane z mlekiem i maslem",[["szklanka",222]]],["rabarbar",[["łodyga",51],["szklanka",129]]],["radicchio",[["liść",8],["szklanka",42]]],["ricotta",[["szklanka",262]]],["ricotta light",[["szklanka",262]]],["rodzynki w czekoladzie",[["szklanka",190]]],["rodzynki zlote",[["szklanka",174]]],["rostbef surowy",[["stek",267]]],["rostbef w plastrach",[["plaster",9.3]]],["roszponka",[["szklanka",59]]],["rozmaryn suszony",[["łyżka",3.3],["łyżeczka",1.2]]],["rozmaryn swiezy",[["łyżka",1.7],["łyżeczka",0.7]]],["rukiew wodna",[["szklanka",36]]],["rum",[["kieliszek 50 ml",47]]],["ryz bialy dlugoziarnisty suchy",[["szklanka",195]]],["ryz bialy dlugoziarnisty ugotowany",[["szklanka",167]]],["ryz bialy srednioziarnisty suchy",[["szklanka",206]]],["ryz bialy srednioziarnisty ugotowany",[["szklanka",197]]],["ryz blyskawiczny suchy",[["szklanka",100]]],["ryz brazowy dlugoziarnisty ugotowany",[["szklanka",213]]],["ryz brazowy ugotowany",[["szklanka",206]]],["ryz do sushi (krotkoziarnisty) suchy",[["szklanka",211]]],["ryz do sushi (krotkoziarnisty) ugotowany",[["szklanka",197]]],["ryz dziki suchy",[["szklanka",169]]],["ryz dziki ugotowany",[["szklanka",173]]],["ryz kleisty suchy",[["szklanka",195]]],["ryz kleisty ugotowany",[["szklanka",184]]],["ryz na mleku (deser)",[["szklanka",182]]],["ryz parboiled suchy",[["szklanka",195]]],["ryz parboiled ugotowany",[["szklanka",167]]],["ryz preparowany (dmuchany)",[["szklanka",15]]],["rzepa gotowana",[["szklanka",165]]],["rzepa surowa",[["szt.",122],["mała szt.",61],["duża szt.",183],["plaster",15]]],["rzodkiew biala (daikon)",[["szt.",338],["szklanka",123]]],["rzodkiew biala sopelek",[["szt.",17],["szklanka",106]]],["sake",[["szklanka",246]]],["salami twarde",[["plaster",10]]],["salami wolowe",[["plaster",26]]],["salata czerwona lisciasta",[["liść",2.6],["główka",309],["szklanka",30]]],["salata lodowa",[["liść",15],["główka",324],["szklanka",76]]],["salata maslowa",[["liść",15],["główka",163],["szklanka",58]]],["salata rzymska",[["liść",6],["szklanka",50]]],["salata zielona lisciasta",[["liść",4.8],["główka",360],["szklanka",38]]],["salatka z tunczykiem",[["szklanka",217]]],["salatka ziemniaczana",[["szklanka",264]]],["salsa",[["łyżka",18],["szklanka",275]]],["sandacz pieczony",[["filet",124]]],["sandacz surowy",[["filet",159]]],["sardynki w oleju",[["szt.",12],["szklanka",157]]],["sardynki w pomidorach",[["szklanka",94]]],["schab bez kosci (kotlety) surowy",[["kotlet",185]]],["schab bez kosci smazony",[["kotlet",142]]],["schab duszony",[["kotlet",80]]],["schab surowy",[["kotlet",106]]],["schab z tluszczem pieczony",[["kotlet",89]]],["schab z tluszczem surowy",[["kotlet",117]]],["seler korzeniowy gotowany",[["szklanka",164]]],["seler korzeniowy surowy",[["szklanka",165]]],["seler naciowy gotowany",[["łodyga",38],["szklanka",158]]],["seler naciowy surowy",[["plaster",4],["łodyga",64],["łyżka",7.5],["szklanka",107]]],["semolina (z pszenicy durum)",[["szklanka",176]]],["ser bialy swiezy (queso fresco)",[["szklanka",129]]],["ser colby",[["plaster",28],["szklanka",139]]],["ser fontina",[["plaster",28],["szklanka",139]]],["ser munster",[["plaster",28],["szklanka",139]]],["ser plesniowy (niebieski)",[["szklanka",143]]],["ser provolone",[["plaster",28],["szklanka",139]]],["ser szwajcarski (ementaler)",[["plaster",28],["szklanka",139]]],["ser topiony w plastrach",[["plaster",21],["szklanka",148]]],["ser zolty light",[["plaster",28],["szklanka",139]]],["serca drobiowe gotowane",[["szt.",1],["szklanka",153]]],["serca drobiowe surowe",[["szt.",1.8]]],["serek smietankowy",[["łyżka",14],["szklanka",245]]],["serek smietankowy light",[["łyżka",15],["szklanka",254]]],["serek wiejski light",[["szklanka",239]]],["sezam",[["łyżka",9],["szklanka",152]]],["shake czekoladowy",[["szklanka",240]]],["shake waniliowy",[["szklanka",240]]],["sieja wedzona",[["szklanka",144]]],["sielawa (sieja) surowa",[["filet",198]]],["skrobia kukurydziana",[["szklanka",135]]],["skrzydelka barbecue mrozone",[["szt.",29]]],["skrzydelka z kurczaka pieczone",[["szt.",85]]],["skrzydelka z kurczaka surowe",[["szt.",107]]],["skrzydelka z kurczaka w panierce",[["skrzydełko",49]]],["skrzydlo indyka pieczone",[["skrzydełko",213]]],["skrzydlo indyka surowe",[["skrzydełko",346]]],["sledz marynowany",[["szt.",15],["szklanka",148]]],["sledz pieczony",[["filet",143]]],["sledz surowy",[["filet",184]]],["sledz wedzony (kipper)",[["filet",65]]],["sliwka",[["szt.",66],["szklanka",174]]],["slomka ziemniaczana",[["szklanka",38]]],["slonecznik prazony",[["szklanka",142]]],["smalec",[["łyżka",13],["szklanka",217]]],["smalec z boczku",[["łyżeczka",4.3]]],["smardze surowe",[["szt.",13],["szklanka",70]]],["smietana light",[["łyżka",12],["szklanka",243]]],["smietanka 10%",[["łyżka",15],["szklanka",256]]],["smietanka 36%",[["łyżka",15],["szklanka",127]]],["smietanka do kawy 12%",[["łyżka",15],["szklanka",254]]],["smietanka kokosowa",[["łyżka",15],["szklanka",254]]],["smietanka kremowka 30%",[["łyżka",15],["szklanka",127]]],["soczewica sucha",[["łyżka",12],["szklanka",203]]],["soczewica ugotowana",[["łyżka",12],["szklanka",209]]],["soja prazona",[["szklanka",98]]],["soja sucha",[["szklanka",197]]],["soja ugotowana",[["łyżka",11],["szklanka",182]]],["sok ananasowy",[["szklanka",264]]],["sok grejpfrutowy",[["szklanka",261]]],["sok pomaranczowy light",[["szklanka",254]]],["sok pomidorowy",[["szklanka",257]]],["sok winogronowy",[["szklanka",267]]],["sok z cytryny",[["łyżka",15],["łyżeczka",5]]],["sok z granatu",[["szklanka",263]]],["sok z limonki",[["łyżka",15],["łyżeczka",5]]],["sok zurawinowy",[["szklanka",267]]],["sol",[["łyżka",18],["łyżeczka",6],["szklanka",309]]],["sorbet pomaranczowy",[["szt.",66],["szklanka",156]]],["sos barbecue",[["łyżka",17],["szklanka",302]]],["sos cezar",[["łyżka",15],["szklanka",248]]],["sos chrzanowy",[["łyżeczka",5.6]]],["sos do pizzy",[["szklanka",266]]],["sos hoisin",[["łyżka",16]]],["sos koktajlowy",[["szklanka",254]]],["sos miodowo-musztardowy",[["łyżka",15]]],["sos orzechowy (satay)",[["łyżka",18]]],["sos ostrygowy",[["łyżka",18]]],["sos pomidorowy z puszki",[["szklanka",259]]],["sos ranczo",[["łyżka",15]]],["sos rybny",[["łyżka",18]]],["sos serowy",[["łyżka",15],["szklanka",257]]],["sos serowy gotowy",[["szklanka",266]]],["sos slodko-kwasny",[["łyżka",18]]],["sos sojowy tamari",[["łyżka",18],["łyżeczka",6]]],["sos sriracha",[["łyżeczka",6.5]]],["sos tatarski",[["łyżka",15]]],["sos teriyaki",[["łyżka",18],["szklanka",304]]],["sos tysiaca wysp",[["łyżka",16],["szklanka",264]]],["sos winegret (oliwa i ocet)",[["łyżka",16],["szklanka",264]]],["sos wloski do salatek",[["łyżka",15],["szklanka",248]]],["sos worcestershire",[["łyżka",17],["szklanka",291]]],["sos zurawinowy",[["łyżka",18]]],["stek z ligawy (sirloin) grillowany",[["stek",393]]],["stek z rostbefu grillowany",[["stek",150]]],["strudel jablkowy",[["szt.",71]]],["sum panierowany smazony",[["filet",87]]],["sum pieczony",[["filet",143]]],["sum surowy",[["filet",159]]],["suszona wolowina (beef jerky)",[["szt.",20]]],["suszone sliwki",[["szklanka",184]]],["suszone sliwki gotowane (kompot)",[["szklanka",262]]],["syrop czekoladowy",[["szklanka",317]]],["syrop klonowy",[["łyżka",20],["szklanka",333]]],["syrop owocowy",[["szklanka",353]]],["syrop z agawy",[["łyżeczka",6.9],["szklanka",232]]],["szalotka",[["łyżka",10]]],["szalwia",[["łyżka",2],["łyżeczka",0.7]]],["szarlotka",[["szt.",125]]],["szczypiorek",[["łyżka",3],["łyżeczka",1]]],["szparagi mrozone gotowane",[["szklanka",190]]],["szparagi surowe",[["szt.",12],["szklanka",142]]],["szparagi z puszki",[["szt.",18],["szklanka",256]]],["szpinak gotowany",[["szklanka",190]]],["szpinak mrozony gotowany",[["szklanka",201]]],["szpinak surowy",[["liść",10],["szklanka",32]]],["szynka (cala, peklowana)",[["szklanka",148]]],["szynka chuda w plastrach",[["plaster",13]]],["szynka mielona (konserwowa)",[["plaster",21]]],["szynka w plastrach",[["plaster",15]]],["szynka wieprzowa chuda pieczona",[["szklanka",143]]],["szynka wieprzowa pieczona",[["szklanka",143]]],["szynka z indyka chuda",[["szklanka",146]]],["tahini (pasta sezamowa)",[["łyżka",15]]],["tapioka (perelki)",[["szklanka",161]]],["tarta cytrynowa z beza",[["szt.",113]]],["tempeh",[["szklanka",175]]],["tilapia pieczona",[["filet",87]]],["tilapia surowa",[["filet",116]]],["toffi",[["szt.",12]]],["tofu miekkie",[["szt.",120],["szklanka",262]]],["tofu smazone",[["szt.",13]]],["tofu twarde",[["szklanka",266]]],["tomatillo",[["szt.",34],["szklanka",139]]],["tonik",[["szklanka",258]]],["topinambur",[["szklanka",158]]],["tort czekoladowy",[["szt.",138]]],["tortilla kukurydziana",[["szt.",24]]],["tostada (chrupiaca tortilla)",[["szt.",12]]],["trufle czekoladowe",[["szt.",12]]],["truskawki mrozone",[["szklanka",234]]],["twarozek chudy (bez smietanki)",[["szklanka",153]]],["tymianek suszony",[["łyżka",2.7],["łyżeczka",1]]],["tymianek swiezy",[["łyżeczka",0.8]]],["udko kacze pieczone",[["noga",130]]],["udko z kurczaka bez skory gotowane",[["udko",55]]],["udko z kurczaka bez skory pieczone",[["udko",116]]],["udko z kurczaka bez skory smazone",[["udko",52]]],["udko z kurczaka bez skory surowe",[["udko",149]]],["udko z kurczaka w panierce",[["udko",86]]],["udko z kurczaka ze skora pieczone",[["udko",137]]],["udko z kurczaka ze skora surowe",[["udko",193]]],["udo z indyka pieczone",[["udko",319]]],["udo z indyka surowe",[["udko",367]]],["wafelek do lodow",[["szt.",29]]],["wafelki w czekoladzie",[["szt.",9.7]]],["wafelki z kremem",[["szt.",10]]],["wafle kukurydziane",[["szt.",9]]],["wafle ryzowe z sezamem",[["szt.",9]]],["wafle ryzowe z sezamem bez soli",[["szt.",9]]],["wakame (wodorosty)",[["łyżka",5]]],["wasabi",[["łyżka",20],["łyżeczka",6.5]]],["watrobka cieleca duszona",[["plaster",80]]],["watrobka gesia",[["szt.",11]]],["watrobka kacza",[["szt.",10]]],["watrobka wolowa duszona",[["plaster",68]]],["watrobka wolowa smazona",[["plaster",81]]],["weganski kurczak panierowany",[["szt.",36],["szklanka",137]]],["wegorz pieczony",[["filet",159]]],["wegorz surowy",[["filet",204]]],["whisky",[["kieliszek 50 ml",47]]],["wino",[["kieliszek 150 ml",150],["szklanka",249]]],["wino bezalkoholowe",[["kieliszek 150 ml",147],["szklanka",245]]],["wino biale wytrawne",[["kieliszek 150 ml",149],["szklanka",249]]],["wino czerwone wytrawne",[["kieliszek 150 ml",149],["szklanka",249]]],["wino deserowe slodkie",[["kieliszek 150 ml",150],["szklanka",249]]],["wino do gotowania",[["łyżeczka",4.9],["szklanka",245]]],["wino rozowe",[["kieliszek 150 ml",154],["szklanka",256]]],["wiorki kokosowe slodzone",[["szklanka",98]]],["wisnie z puszki w syropie",[["szklanka",270]]],["woda",[["szklanka",250]]],["woda kokosowa",[["łyżka",15],["szklanka",254]]],["woda kokosowa w kartonie",[["szklanka",259]]],["woda sodowa",[["szklanka",250]]],["wolowina suszona",[["plaster",2.8]]],["wolowina z laty (flank) grillowana",[["stek",387]]],["wolowina z laty (flank) surowa",[["stek",202]]],["zarodki pszenne",[["szklanka",122]]],["zelki fasolki",[["szt.",1.1],["duża szt.",2.8]]],["ziele angielskie",[["łyżka",6],["łyżeczka",1.9]]],["ziemniak pieczony bez skorki",[["szklanka",129]]],["ziemniaki gotowane",[["szt.",167],["mała szt.",125],["duża szt.",300],["szklanka",165]]],["ziemniaki gotowane w mundurkach",[["szklanka",165]]],["ziemniaki pieczone w mundurkach",[["szt.",173],["mała szt.",138],["duża szt.",299]]],["ziemniaki pieczone ze skorka",[["szt.",173],["mała szt.",138],["duża szt.",299]]],["ziemniaki surowe",[["szt.",213],["mała szt.",170],["duża szt.",369],["szklanka",158]]],["ziemniaki z puszki",[["szklanka",190]]],["zoladki drobiowe gotowane",[["szklanka",153]]],["zoltko",[["szt.",17]]],["zrazowa gorna (stek) grillowana",[["stek",277]]],["zrazowa gorna surowa",[["stek",344]]],["zupa grochowa z puszki",[["szklanka",274]]],["zupa jarzynowa wegetarianska z puszki",[["szklanka",255]]],["zupa jarzynowa z puszki",[["szklanka",255]]],["zupa pomidorowa z puszki",[["szklanka",262]]],["zupa soczewicowa z szynka",[["szklanka",262]]],["zurawina swieza",[["szklanka",116]]],["zyto (ziarno)",[["szklanka",179]]]]'));
// core/foods.js
let $8BASE,$8UNITS,$8unitsOf,$8gkey,$8grpd,$8names,$8SIECI,$8zSieci,$8DBV,$8favId,$8favOn,$8isFav,$8favList,$8GRP,$8MIX,$8NOGRP,$8grpAt,$8grp,$8stt,$8sttOk,$8short,$8WLOC,$8jak,$8foodAlts,$8NOPREP,$8COOKED,$8PO,$8MI,$8WP,$8RY,$8MZ,$8PREP,$8PMETH,$8prepFor,$8prepLine,$8prepShort,$8recents,$8OFF_FIELDS,$8offFood,$8FORMATS,$8near,$8vocab,$8typoAlts;
(()=>{const dshort=$0dshort,mala=$0mala,num=$0num,nz=$0nz,pd=$0pd,r=$0r,r1=$0r1,raz=$0raz,same=$0same,shift=$0shift,today=$0today,zPamiecia=$0zPamiecia,BASE=$7BASE,UNITS=$7UNITS;
const unitsOf=name=>UNITS.get(nz(name))||[];
const gkey=i=>i.meal+'|'+nz(i.name)+'|'+r(i.g)+'|'+r(i.kcal);
const grpd=it=>{const m=new Map;for(const i of it){const k=gkey(i);m.has(k)?m.get(k).push(i):m.set(k,[i])}return[...m.values()]};
const names=it=>{const m=new Map;for(const x of it){const s=short(x.name);m.set(s,(m.get(s)||0)+1)}return[...m].map(([s,n])=>(n>1?n+'× ':'')+s).join(' · ')};
const SIECI=['Lubaszka',"McDonald's",'KFC','Stop Cafe Orlen','Green Caffè Nero','Piekarnia Putka','Gorąco Polecam','Caffe MOYA','MAX Premium Burgers','Berlin Döner Kebap','Biedronka wypieki','Good Lood','Thai Wok','Cukiernia Sowa','Taco Bell','Żabka Cafe'];
const zSieci=name=>SIECI.some(s=>String(name).endsWith('('+s+')'));

const DBV='2026-12-29';  
const favId=name=>'f:'+nz(name).replace(/\s+/g,' ').trim();
const favOn=()=>Object.values(S.favs).filter(x=>x&&x.name&&!x.off);
const isFav=name=>{const x=S.favs[favId(name)];return!!(x&&!x.off)};
function favList(rc){  
  const M=new Map;rc.forEach((y,i)=>{const k=mala(y.name);if(!M.has(k))M.set(k,i)});const ix=n=>M.get(mala(n))??1e9;
  return favOn().map(x=>{const y=rc[ix(x.name)];return{...x,src:'ulubione',fav:1,...(y?{g:y.g,rc:1}:{})}}).sort((a,b)=>ix(a.name)-ix(b.name)||a.name.localeCompare(b.name,'pl'))}
const GRP=[
  ['pasty',/maslo orzech|krem.*orzech|pasta orzech|nutell/],
  ['dania',/pizza|pinsa|kebab|pierog|kotlet|klops|pulpet|bigos|(^| )zupa|^krem ze? |rosol|barszcz|zurek|sushi|burger|golabk|placki|nalesnik|gulasz|spaghetti|lazani|zapiekank|risotto|curry|salatka|krokiet|racuch|^uszka/],
  ['napoje',/^(sok|woda|wino|kawa|piwo)( |$)|(^|[^a-z])cola([^a-z]|$)|^napoj(?! (owsian|sojow|migdal|ryzow|kokos))|lemoniad|^herbat(?!ni)|energetyk|izoton|wodka/],
  ['orzechy',/orzech|orzeszk|migdal|nerkow|pistacj|makadami|pekan/],
  ['pestki',/pestk|slonecznik|siemie|(^| )chia|sezam|nasiona/],
  ['suszone',/suszon|rodzynk|daktyl|zurawin/],
  ['owoce',/banan|jablk|grusz|pomarancz|mandaryn|winogron|truskaw|borowk|malin|arbuz|kiwi|ananas|mango|sliwk|brzoskwin|grejpfrut|cytryn|wisni|czeresn|nektaryn|morel|granat|jagod|porzeczk|melon|awokado/],
  ['mleko',/^mleko|napoj (owsian|sojow|migdal|ryzow|kokos)/],
  ['jogurty',/jogurt|skyr|kefir|maslank/],
  ['smietana',/^smietan|creme fraiche/],
  ['twarogi',/twarog|serek|cottage|ricotta|mascarpone/],
  ['sery',/(^| )ser( |$)|mozzarel|feta|parmezan|gouda|camembert|edam|cheddar|brie|halloumi|gorgonzol|burrat/],
  ['wedliny',/szynk|poledwica (sopock|drobiow|lososiow|z )|filet wedz|^krakowsk|kindziuk|chorizo|konserwa|kabanos|kielbas|parowk|salam|pasztet|wedlin|mortadel|frankfurter|salceson|(^| )metka( |$)|kaszank|baleron/],
  ['ryby',/losos|dorsz|mintaj|tunczyk|makrel|pstrag|(^| )karp( |$)|tilapi|sledz|krewetk|morszczuk|sandacz|halibut|panga|sardyn|szprot|(^| )ryba|krabow|paluszki ryb|rolmops/],
  ['drob',/kurczak|indyk|drobiow|piers z|udk|udz|skrzydel/],
  ['mieso',/wolow|wieprz|schab|karkowk|(^| )stek|antrykot|rostbef|mielon|ciele|jagniec|boczek|watrob/],
  ['jajka',/(^| )jaj(k|a|o)|bialko jaj|jajeczn|omlet/],
  ['pieczywo',/chleb|bulk|bajgiel|tortill|grahamk|kajzerk|pieczyw|(^| )tost|wafle ryz|bagietk|rogal|(^| )pita|ciabatt|croissant|focacc/],
  ['platki',/platki|musli|granola|owsiank|otreby/],
  ['slone',/chips|paluszki(?! (krab|ryb))|krakers|precel|popcorn|nachos|prazynk|chrupk/],
  ['kasze',/kasz|(^| )ryz|makaron|kuskus|bulgur|komosa|quinoa|gnocchi|ziemniak|batat|frytk|kopytk|pyzy|kluski/],
  ['straczkowe',/ciecierzyc|fasola|soczewic|tofu|hummus|edamame/],
  ['warzywa',/pomidor|ogor|papryk|brokul|kalafior|marchew|szpinak|salat|cebul|cukini|pieczark|fasolk|rukol|kapust|bura[ck]|^mieszanka (chin|meksyk)|rzodkiew|seler|(^| )por( |$)|brukselk|szparag|groszek|kukurydz|warzyw|dyni|baklazan|jarmuz/],
  ['tluszcze',/oliwa|olej|(^| )maslo|ghee|smalec|margaryn/],
  ['slodycze',/czekolad|baton|ciast|wafel|wafle|zelk|(^| )lody|sernik|makowiec|piernik|cukierk|draze|pralin|mleczko|krowk|chalw|biszkopt|paczek|drozdzowk|deser|budyn|^rurk/],
  ['dodatki',/dzem|miod|konfitur|syrop|powidl/],
  ['sosy',/ketchup|majonez|musztard|chrzan|(^| )sos( |$)/],
  ['odzywki',/odzywk|wpc|wpi|kazein|izolat|protein/]];
const GRPR=raz(()=>{let n=1;const O=[];return{R:new RegExp(GRP.map(([,re])=>{O.push(n);n+=1+(re.source.match(/\((?!\?)/g)||[]).length;return'('+re.source+')'}).join('|')),O}});  
const pierwszaG=s=>{const{R,O}=GRPR(),m=R.exec(s);return m?[GRP[O.findIndex(i=>m[i]!==undefined)][0],m.index]:['',1e9]};
const MIX=/nugget|panier|po grecku|gyros|kanapk(?!ow)|(^| )wrap|hot ?dog|zapiekank|lunchbox|(^| )danie|curry|tikka|korma|teriyaki|slodko-kwasn|pad thai| z (ryzem|makaronem|ziemniak|warzyw|kasza|frytk|puree)| w sosie(?! (wlasn|pomidor))/;
const NOGRP=/przypraw|bulion|kostk|(^| )sol( |$)|pieprz|ocet|^(cynamon|kurkum|majeranek|oregano|kmin)|^(imbir|papryka|czosnek|chili).*(mielon|granul)/;
const grpAt=zPamiecia(n=>{const s=nz(n).replace(/(^|[ (])do \S+/g,' ');if(NOGRP.test(s))return['',1e9];if(MIX.test(s))return['dania',0];  
  const[g,bi]=pierwszaG(s);return[g==='owoce'&&/suszon/.test(s)?'suszone':g,bi]});
const grp=n=>grpAt(n)[0];
const stt=n=>{const s=nz(n);return/such/.test(s)?1:/ugotow|gotowan|pieczon|smazon|grillow|duszon|owsiank|jajeczn|omlet/.test(s)?2:/surow/.test(s)?3
  :/wedzon|w oleju|w sosie (wlasn|pomidor)|z puszki|w puszce|konserw|w zalewie|marynow|kiszon/.test(s)?4:0};
const sttOk=(a,b)=>{const x=stt(a),y=stt(b);return x===y||x*y===0&&x+y===3};
const short=n=>String(n).replace(/\s*\([^)]*\)\s*$/,'').trim()||String(n);
const WLOC=['w niedzielę','w poniedziałek','we wtorek','w środę','w czwartek','w piątek','w sobotę'];
const jak=k=>k===shift(today(),-1)?'jak wczoraj':k===shift(today(),-2)?'jak przedwczoraj':k<today()&&k>=shift(today(),-6)?'jak '+WLOC[pd(k).getDay()]:'jak '+dshort(k);
const DANIE=[/\b(zup\w*|rosol|barszcz|zurek|krupnik|kapusniak|flaki|chlodnik|krem z|grochowka|fasolowka|ogorkowa|pomidorowa)\b/,/\b(kotlet\w*|schabow\w*|pulpet\w*|klops\w*|zrazy|pieczen|golonka|zeberka|karkowka|gulasz|strogonow)\b/,
  /\b(pierog\w*|uszka|kopytka|kluski|pyzy|knedle|gnocchi|nalesnik\w*|racuch\w*|placki|krokiet\w*)\b/,/\b(pizz\w*|kebab|burger|hamburger|cheeseburger|hot dog|zapiekanka|tost|kanapka|wrap|tortilla|rollo)\b/,
  /\b(spaghetti|lasagne|makaron|risotto|ryz|chili|curry)\b/,/\b(salatka|surowka|mizeria)\b/,/\b(jajecznica|omlet|szakszuka|owsianka|jajka)\b/];
const danie=n=>{const s=nz(n);let b=1e9,k=-1;DANIE.forEach((re,j)=>{const m=re.exec(s);if(m&&m.index<b){b=m.index;k=j}});return k};
const potrawa=n=>{const s=nz(n);return/^(makaron|ryz) (ze?|na|carbonara) |^makaron carbonara$|^(lasagn|leczo|fasolka po )/.test(s)},pol=n=>potrawa(n)?'dania':grp(n);
const slodkie=n=>{const s=nz(n);return/ (z|na) .*(cukr|slodk|truskaw|jablk|jagod|dzem)|deser/.test(s)};  
function foodAlts(i){  
  const k=pol(i.name);if(!k)return[];const seen=new Set([nz(i.name)]),out=[];
  const add=f=>{const n=nz(f.name);if(seen.has(n)||!(f.kcal>=0)||pol(f.name)!==k||k!=='dania'&&!sttOk(f.name,i.name))return;seen.add(n);out.push({name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c})};
  recents(i.meal).forEach(add);favOn().forEach(add);BASE.forEach(add);
  const d=danie(i.name),w=nz(i.name).split(' ')[0];if(k!=='dania'&&(d<0||d===4))return out.slice(0,6);  
  const st=f=>(nz(f.name).split(' ')[0]===w?0:d>=0&&danie(f.name)===d?1:2)+(slodkie(f.name)!==slodkie(i.name)?1.2:0);return out.map((f,j)=>[st(f),j,f]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,6).map(x=>x[2])}
const NOPREP=/wedzon|w puszce|z puszki|konserw|w oleju|w sosie wlasnym|w zalewie|galaret|wedzarn|morlinsk|tinned|losos ustka|stripsy|bagietka z|(^| )wrap|salat|marynow|kiszon|^szynk|wedlin|sopock|poledwica (drobiow|z (piersi )?(indyka|kurczaka)|lososiow)|pasztet|kabanos|salam|krabow|chips|chrup|wafl|preparowan|baton|ciastk|salatk|lunchbox|napoj|^mleko|jogurt|skyr|serek|^ser( |$)|twarog|kefir|surowe?k|drozdz|^kawa|herbat|kakao|ogork|musli|granola|kebab|sushi|curry|po grecku| z ryzem i|przypraw|bulion|kostk|^sos|(^| )pasta |^maka|ketchup|nachos|(^| )rolls|bake rolls|cheetos|flavou?r|o smaku|prazynk|krakers|kanapk|sandwich|kawior|paprykarz|w tluszczu|wlasnym|oselk|^pure |(losos|sledz|makrel|szprot|tunczyk|sardyn|filety? z|ryba).*w (sosie|pomidor)/;
const COOKED=/pieczon|gotowan|z grilla|grillowan|sous vide|suszon|w plastrach|plastry|krojon|parzon|dojrzewaj/;  
const PO='W środku min. 74°C, bez różowego.',MI='W środku min. 71°C.',WP='W środku min. 63°C, odpocząć 3 min.',RY='W środku 63°C, mięso się rozwarstwia.',MZ='Prosto z zamrażarki.';
const PREP=[
  [/^zupka|zupa.*(instant|blyskawiczn|chinsk|w kubku)|nudle|noodle|ramen|(zupa|makaron|danie).*instant|instant.*(zupa|nudel|nudle|noodle)/,['Zalać wrzątkiem||3–5 min pod przykryciem']],
  [/^(zupa|krem ze? (pomidor|dyni|brokul|marchew|pieczar|ziemniak|warzyw|bialych warzyw|cukini|kalafior|soczew|grosz|zielonego grosz|papryk|burak|seler|por|szpinak|szparag|kukuryd|batat)|barszcz|zurek|rosol|pomidorowa|ogorkowa|grochowka|kapusniak|flaki)/,['Garnek|średni ogień|5–8 min, mieszając','Mikrofala|800 W|3–4 min, zamieszać w połowie']],
  [/^(bigos|golabk|gulasz|klopsik|pulpet|fasolka po bretonsku|leczo)/,['Garnek|mały ogień|8–10 min, mieszając','Mikrofala|800 W|3–5 min, zamieszać w połowie']],
  [/lasagn/,['Piekarnik|180°C|35–45 min z zamrażarki, 25–30 min z lodówki','Mikrofala|800 W|5–7 min, nakłuć folię']],
  [/^(danie|dania)|(gotowe|mrozone) danie|danie gotowe/,['Mikrofala|800 W|4–6 min, nakłuć folię, zamieszać w połowie','Piekarnik|180°C|25–35 min'],'Ma być gorące w środku.'],
  [/mieszanka (warzyw|chinsk|meksyk|wlosk|orient|azjat|jarzyn|kompot)|warzywa (na patelni|mrozon)|mrozon.*warzyw|bukiet warzyw/,['Patelnia|średni ogień|8–10 min, bez rozmrażania','Gotowanie|osolony wrzątek|6–8 min','Mikrofala|800 W|5–6 min, przykryć']],
  [/kurczakiem|indykiem|korma|pad thai|tikka|teriyaki|gyros|w sosie|potrawk|w bulce|hot ?dog|^lazanki z|sweet chili|slodko-kwasn|po (chinsku|tajsku|meksykansku|azjatycku)| z (puree|pure|ziemniak|ryzem|kasza|makaronem|warzywami|buraczk|frytkami)/,['Mikrofala|800 W|3–4 min, zamieszać w połowie','Patelnia|średni ogień|5–7 min, mieszając'],'Gotowe danie: ma być gorące w środku.'],
  [/nugget/,['Piekarnik|200°C|15–20 min, obrócić w połowie','Airfryer|200°C|10–12 min'],MZ],
  [/paluszki rybne|fish ?finger/,['Piekarnik|220°C|13–18 min','Patelnia|średni ogień|3–4 min na stronę','Airfryer|200°C|10 min'],MZ],
  [/frytki smazone/,['Frytownica|175°C|3–4 min']],
  [/frytk|fries/,['Piekarnik|220°C|15–20 min, obrócić w połowie','Airfryer|200°C|12–15 min'],MZ],
  [/pizz/,['Piekarnik|220°C|12–15 min, rozgrzany, środkowa półka'],'Mrożona prosto z zamrażarki; grube ciasto zwykle dłużej.'],
  [/zapiekank|bagietk.*(czosn|zapiek)/,['Piekarnik|220°C|10–14 min']],
  [/gnocchi/,['Gotowanie|osolony wrzątek|2–3 min, aż wypłyną','Patelnia|średni ogień|5–6 min']],
  [/pierog|pierozk|(^| )uszka|kopytk|pyzy|kluski (slaskie|leniwe)|knedl|kolduny|tortellini|ravioli/,['Gotowanie|osolony wrzątek|3–5 min od wypłynięcia, mrożone 5–7 min','Patelnia|średni ogień|3–4 min, podsmażyć ugotowane']],
  [/^placki|placki ziemniacz/,['Patelnia|średni ogień|3–4 min na stronę','Piekarnik|200°C|12–15 min, mrożone']],
  [/krokiet/,['Patelnia|średni ogień|4–5 min na stronę','Piekarnik|200°C|20 min']],
  [/nalesnik/,['Patelnia|średni ogień|2–3 min na stronę','Mikrofala|800 W|1–2 min']],
  [/popcorn.*mikrofal|mikrofal.*popcorn/,['Mikrofala|800 W|2–3 min, wyłączyć, gdy strzela co 2 s']],
  [/kotlety? sojow/,['Gotowanie|osolony wrzątek albo bulion|10–15 min, potem odcisnąć']],
  [/^(platki owsiane|owsianka)/,['Gotowanie|na mleku albo wodzie|3–5 min, błyskawiczne 1–2 min','Mikrofala|800 W|2–3 min, zamieszać w połowie']],
  [/^kasza manna/,['Gotowanie|na mleku|2–3 min, mieszając']],
  [/^ryz (brazow|dziki|pelnoziarn|czerwon|czarn)/,['Gotowanie|1 : 2 wody|30–35 min pod przykryciem']],
  [/^(ryz|basmati)/,['Gotowanie|1 : 2 wody|12–15 min pod przykryciem, w woreczku 12–15 min','Mikrofala|800 W|2 min, gotowy ryż w saszetce']],
  [/^kasza gryczana/,['Gotowanie|1 : 2 wody|15–18 min, w woreczku 15–20 min']],
  [/^kasza jaglana/,['Gotowanie|1 : 2,5 wody|15–20 min, wcześniej przelać wrzątkiem']],
  [/^(kasza )?bulgur/,['Gotowanie|1 : 2 wody|10–15 min']],
  [/^(kasza )?(kuskus|couscous)/,['Zalać wrzątkiem|1 : 1,5|5 min pod przykryciem, potem spulchnić widelcem']],
  [/^(kasza )?(jeczmienna|peczak)/,['Gotowanie|1 : 2,5 wody|20–30 min, pęczak najdłużej']],
  [/^(komosa|quinoa)/,['Gotowanie|1 : 2 wody|15 min, wcześniej przepłukać']],
  [/^makaron (pelnoziarn|razow)/,['Gotowanie|osolony wrzątek|10–12 min']],
  [/^(makaron|spaghetti|penne|fusilli|tagliatelle|farfalle|rigatoni|swiderki|kolanka|nitki|muszelki|lazanki|kokardki)/,['Gotowanie|osolony wrzątek|8–11 min al dente, świeży 2–4 min']],
  [/^soczewica (czerwon|zolt)/,['Gotowanie|1 : 2 wody|15–20 min']],
  [/^soczewica/,['Gotowanie|1 : 3 wody|25–30 min']],
  [/^ziemniak.*(z pieca|pieczon|opiekan|cwiartk|w ziol|mrozon)/,['Piekarnik|220°C|20–25 min, obrócić w połowie','Airfryer|200°C|15–18 min'],MZ],
  [/^ziemniak/,['Gotowanie|osolona woda|20–25 min całe, 15 min w kawałkach','Piekarnik|200°C|35–45 min w cząstkach','Mikrofala|800 W|6–8 min cały, nakłuty']],
  [/^batat/,['Piekarnik|200°C|25–30 min w kostce, całe 45–60 min','Gotowanie|osolona woda|15–20 min w kawałkach']],
  [/jajeczni/,['Patelnia|mały ogień|3–4 min, mieszając']],
  [/^jaj(ko|ka|a|o)\b/,['Gotowanie|od wrzenia|na miękko 4–5 min, na twardo 9–10 min','Patelnia|średni ogień|sadzone 3–4 min']],
  [/krewet/,['Patelnia|mocny ogień|2–3 min, aż zróżowieją','Gotowanie|wrzątek|2–3 min'],'Gotowane mrożone wystarczy podgrzać 1–2 min.'],
  [/(ryba|rybn|dorsz|mintaj|(^| )karp|pstrag).*smazon|smazon.*(ryba|karp|dorsz|mintaj)/,['Patelnia|olej, średni ogień|3–4 min na stronę'],RY],
  [/losos/,['Piekarnik|200°C|12–15 min','Patelnia|średni ogień|4 min skórą w dół, 2–3 min z drugiej','Airfryer|200°C|8–10 min'],RY],
  [/dorsz|mintaj|morszczuk|tilapia|pstrag|(^| )karp( |$)|halibut|panga|miruna|filet rybn|^ryba/,['Piekarnik|200°C|12–15 min','Patelnia|średni ogień|3–4 min na stronę','Para||8–10 min'],RY],
  [/parowk|frankfurter|serdel|winerk|wiener|newyorker/,['Gotowanie|gorąca woda, bez wrzenia|3–4 min','Mikrofala|800 W|1 min, nakłute']],
  [/kielbasa biala|kielbas.*(surow|na grill)|kielbaski na grill/,['Gotowanie|gorąca woda, bez wrzenia|15–20 min','Grill|średni ogień|10–12 min'],MI],
  [/kotlet mielony|na kotlety|(mieso|wolowina|wieprzowina|indyk|kurczak|drob).*mielon|mielon.*(mieso|wolow|wieprz|drob|indyk|kurcz)/,['Patelnia|średni ogień|8–10 min, aż zniknie różowy kolor'],MI],
  [/^(ham)?burger|burger (wolow|wieprz|drob|z kurczaka|z indyka|wegan|roslin)/,['Patelnia|mocny ogień|4–5 min na stronę','Grill|mocny ogień|4–5 min na stronę'],MI],
  [/boczek|bekon/,['Patelnia|średni ogień|6–8 min','Piekarnik|200°C|15–20 min, plastry']],
  [/watrob/,['Patelnia|średni ogień|3–4 min na stronę'],'W środku bez różowego.'],
  [/skrzyd.*(kurcz|indyk|drob)|(kurcz|indyk).*skrzyd/,['Piekarnik|200°C|35–40 min','Airfryer|190°C|20–25 min'],PO],
  [/(udk|udek|(^| )uda |podudz|cwiartk).*(kurcz|indyk|drob)|(kurcz|indyk).*(udk|udek|podudz)/,['Piekarnik|200°C|35–45 min','Airfryer|190°C|22–25 min','Patelnia|średni ogień|bez kości 6–7 min na stronę'],PO],
  [/indyk/,['Piekarnik|190°C|25–30 min','Patelnia|średni ogień|7–8 min na stronę, plastry 3–4 min'],PO],
  [/kurcz|drobiow/,['Piekarnik|200°C|20–25 min','Patelnia|średni ogień|6–8 min na stronę, plastry 3–4 min','Airfryer|190°C|15–18 min'],PO],
  [/(^| )stek|antrykot|rostbef wolow|poledwica wolow|ribeye|entrecote/,['Patelnia|mocno rozgrzana|2–4 min na stronę, przy grubości 2,5 cm'],'W środku: krwisty 52°C, średnio 57–60°C, dobrze 70°C. Odpocząć 5 min.'],
  [/schabowy|schab.*panier/,['Patelnia|olej, średni ogień|3–4 min na stronę'],WP],
  [/schab|poledwiczk.*wieprz/,['Piekarnik|180°C|60–75 min na 1 kg','Patelnia|średni ogień|kotlety 4–5 min na stronę'],WP],
  [/karkow/,['Grill|średni ogień|5–6 min na stronę, plastry 1,5 cm','Piekarnik|180°C|ok. 90 min na 1 kg'],WP],
  [/zeberk/,['Piekarnik|160°C|1,5–2 godz. pod przykryciem, potem 15 min w 200°C'],WP],
  [/^(brokul|kalafior|bukiet|rozyczki)/,['Gotowanie|osolony wrzątek|5–7 min','Para||6–8 min','Mikrofala|800 W|4–5 min, łyżka wody, przykryć']],
  [/^fasolka/,['Gotowanie|osolony wrzątek|6–8 min, mrożona 8–10 min','Para||8–10 min']],
  [/^szpinak.*mrozon|mrozon.*szpinak|^szpinak (rozdrobn|w brykiet|liscie mrozon)/,['Patelnia|średni ogień|5–7 min, bez rozmrażania','Garnek|łyżka wody|5–7 min']],
  [/^brukselk/,['Gotowanie|osolony wrzątek|8–10 min']],
  [/^szparag/,['Gotowanie|osolony wrzątek|zielone 4–6 min, białe 10–12 min','Piekarnik|200°C|10–12 min, zielone']],
  [/^groszek/,['Gotowanie|wrzątek|3–4 min']],
  [/^burak/,['Gotowanie|woda|40–60 min w całości','Piekarnik|200°C|50–60 min w folii']],
  [/^kukurydza.*kolb/,['Gotowanie|osolona woda|15–20 min']],
  [/do (pieczenia|odpiekania)|bulk.*mrozon|mrozon.*(bulk|bagiet|croissant|rogal)/,['Piekarnik|200°C|8–12 min']],
  [/^tortill/,['Patelnia|na sucho|20–30 s na stronę','Mikrofala|800 W|15–20 s']],
];
const PMETH=['Piekarnik','Airfryer','Patelnia','Gotowanie','Mikrofala','Para','Grill'];
function prepFor(n){const o=(S.settings.prep||{})[nz(n)];if(o&&o.m)return{own:1,ls:[o]};const s=nz(n);if(NOPREP.test(s)||(n.includes('(')&&COOKED.test(s)))return null;
  for(const[re,ls,x]of PREP)if(re.test(s))return{ls:ls.map(l=>{const[m,st,d]=l.split('|');return{m,s:st,d}}),x};return null}
const prepLine=l=>[l.m,l.s,l.d,l.x].filter(Boolean).join(' · ');
const prepShort=l=>l.m+(/°C|W$/.test(l.s||'')?' '+l.s:'')+(l.d?' · '+String(l.d).split(', ')[0]:'');
let porcje=null;const calaSzt=name=>{const s=unitsOf(name).find(u=>u[0]==='szt.');if(!s)return[];porcje=porcje||new Map(BASE.map(f=>[nz(f.name),f.g]));return[s[1],porcje.get(nz(name))].filter(s=>s>=40&&s<=300)};
const NAPOJ=/^(kawa|herbata|woda|wodka|piwo|wino|cola|sok|napoj|mleko|kefir|maslanka|kakao|koktajl|shake|lemoniada|oranzada|kompot|ice tea|espresso|cydr|yerba)( |$)/,naraz=(a,b)=>!(Math.abs(parseInt(String(a).slice(0,8),36)-parseInt(String(b).slice(0,8),36))>12e4);  
function recents(meal,nie,k0){  
  const m=new Map,po=new Map,ks=Object.keys(S.days).sort().slice(-45).reverse();  
  for(let di=0;di<ks.length;di++)for(const i of S.days[ks[di]].items){if(!(i.g>0)||nie&&nie(i))continue;let w=po.get(i.name);
    if(!w){const n=i.name.toLowerCase();w=m.get(n);if(!w)m.set(n,w={n,x:{name:i.name,kcal:i.kcal/i.g*100,p:i.p/i.g*100,f:i.f/i.g*100,c:i.c/i.g*100,g:i.g,src:'ostatnio',rc:1,cnt:0,cm:0,last:di,gs:0,raz:0},P:[],D:-1,dz:null,z:0});po.set(i.name,w)}
    if(w.D!==di){w.D=di;w.dz={}}const y=w.dz[i.meal];
    if(y&&Math.abs(y.g-i.g)<.5&&!NAPOJ.test(nz(w.n))&&naraz(y.id,i.id)){y.n++;y.id=i.id;continue}
    const tu=i.meal===meal,p=w.dz[i.meal]={g:i.g,n:1,di,tu,id:i.id};if(y){w.P[w.P.indexOf(y)]=p;continue}  
    w.P.push(p);w.x.cnt++;if(tu)w.x.cm++}
  for(const{x,P}of m.values()){const L=x.cm?P.filter(p=>p.tu):P,ost=L.filter(p=>p.di===L[0].di).pop(),W=calaSzt(x.name),
      czesc=p=>p.n<2&&W.find(s=>[.25,1/3,.5,.75].some(u=>Math.abs(p.g-u*s)<=.6)),cala=czesc(ost),p=cala&&L.filter(p=>Math.abs(p.g-ost.g)<=.6).length<2?L.find(p=>!czesc(p))||{g:cala,n:1}:ost;
    x.gs=p.g;x.raz=p.n;x.g=p.n>1?r1(p.g*p.n):p.g}
  const tam=new Set(((S.days[k0]||{}).items||[]).filter(i=>i.meal===meal).map(i=>i.name.toLowerCase()));
  if(tam.size)ks.forEach((k,di)=>{if(k===k0)return;const N=new Set(S.days[k].items.filter(i=>i.meal===meal&&i.g>0).map(i=>i.name.toLowerCase())),ile=[...tam].filter(n=>N.has(n)).length;for(const n of N){const w=m.get(n);if(w)w.z+=Math.exp(-di/30)*(.1+ile-tam.has(n))}});
  return[...m.values()].sort((a,b)=>b.z-a.z||b.x.cm-a.x.cm||b.x.cnt-a.x.cnt||a.x.last-b.x.last).map(w=>w.x)}

const OFF_FIELDS='code,product_name,product_name_pl,brands,quantity,serving_quantity,nutriments';
function offFood(p){
  const n=p.nutriments||{},name=String(p.product_name_pl||p.product_name||'').trim(),pr=num(n.proteins_100g),ft=num(n.fat_100g),cb=num(n.carbohydrates_100g);
  const kcal=num(n['energy-kcal_100g'])||num(n.energy_100g)/4.184||pr*4+cb*4+ft*9;
  if(!name||!kcal)return null;
  const brand=String(Array.isArray(p.brands)?p.brands[0]||'':p.brands||'').split(',')[0].trim();
  return{name:(name+(brand&&!name.toLowerCase().includes(brand.toLowerCase())?' ('+brand+')':'')).slice(0,90),kcal,p:pr,f:ft,c:cb,g:num(p.serving_quantity)||100,code:String(p.code||''),src:'online'};
}
const FORMATS=['ean_13','ean_8','upc_a','upc_e','qr_code'];

function near(w,v){
  let i=0;while(i<w.length&&w[i]===v[i])i++;
  const n=w.length,end=i===n?n
    :v.startsWith(w.slice(i+1),i+1)&&v.length>i?n
    :v.startsWith(w.slice(i),i+1)?n+1
    :v.startsWith(w.slice(i+1),i)?n-1
    :w[i]===v[i+1]&&w[i+1]===v[i]&&v.startsWith(w.slice(i+2),i+2)?n:0;
  return!end?0:v.length-end<=2?2:1;
}
const vocab=names=>{const s=new Set;for(const n of names)for(const w of n.split(/[^a-z]+/))if(w.length>3)s.add(w);return[...s]};
function typoAlts(w,words){  
  if(w.length<4||!/^[a-z]+$/.test(w))return[];
  const a=[],b=[];for(const v of words){const k=near(w,v);if(k===2)a.push(v);else if(k)b.push(v)}
  return a.length?a:b;
}
$8BASE=BASE,$8UNITS=UNITS,$8unitsOf=unitsOf,$8gkey=gkey,$8grpd=grpd,$8names=names,$8SIECI=SIECI,$8zSieci=zSieci,$8DBV=DBV,$8favId=favId,$8favOn=favOn,$8isFav=isFav,$8favList=favList,$8GRP=GRP,$8MIX=MIX,$8NOGRP=NOGRP,$8grpAt=grpAt,$8grp=grp,$8stt=stt,$8sttOk=sttOk,$8short=short,$8WLOC=WLOC,$8jak=jak,$8foodAlts=foodAlts,$8NOPREP=NOPREP,$8COOKED=COOKED,$8PO=PO,$8MI=MI,$8WP=WP,$8RY=RY,$8MZ=MZ,$8PREP=PREP,$8PMETH=PMETH,$8prepFor=prepFor,$8prepLine=prepLine,$8prepShort=prepShort,$8recents=recents,$8OFF_FIELDS=OFF_FIELDS,$8offFood=offFood,$8FORMATS=FORMATS,$8near=near,$8vocab=vocab,$8typoAlts=typoAlts})();
// core/miary.js
let $9regula,$9typG,$9naRaz,$9miary;
(()=>{const nz=$0nz,r=$0r,grpAt=$8grpAt,unitsOf=$8unitsOf;
const nzp=n=>nz(n);  
const M={sz:'szczypta',lc:'łyżeczka',l:'łyżka',zab:'ząbek',pl:'plaster',kr:'kromka',szt:'szt.',ko:'kostka',ga:'garść',mi:'miarka',gal:'gałka',wor:'woreczek',szk:'szklanka',k5:'kieliszek 50 ml',k15:'kieliszek 150 ml',b5:'butelka 0,5 l'};
const PRZYM=/^(?:(?:swiez|such|suszon|mielon|mrozon|czarn|bial|czerwon|zielon|kolorow|morsk|himalajsk|rozow|kamienn|bio|eko|organiczn|naturaln|prawdziw|polsk|lniane)\w* )?/.source,na=re=>new RegExp(PRZYM+re.source);
const POR=[
  [/\bactimel\b/,100,{}],
  [/\bdanonki\b/,50,{}],
  [/\b(oliw|olej|oil)\w*\b.*spray/,2,{}],
  [/\b(oliwa|olej|oliwy|olive oil)\b/,10,{lc:4.5,l:14},500],
  [/\bmaslo\b.*(orzech|orzesz|migdal|nerkow|slonecz|pistac|arachid|sezam)|\bpast[ay]\b.*(orzech|orzesz|sezam|pistac|migdal|nerkow)|\bkrem\b.*(orzech|orzesz|arachid|migdal|nerkow|pistac)|\btahini|\bpeanut butter\b(?!.*(bar|cookie|cup|protein|puff|crunch))/,20,{lc:5,l:16},420],
  [/\bkrem\b|\bnutella|\bnutlove/,20,{lc:6,l:18},380],
  [/\b(maslo|margaryn\w*|smalec|smalczyk|ghee|oselka|miks tluszcz\w*|mix tluszcz\w*|tluszcz\w*)\b/,10,{lc:5,l:14},250],
  [/\bmiod\b(?! (pitn|dwoj|trojn|poltor))/,20,{lc:7,l:21},200],
  [/\b(dzem|konfitur\w*|powidl\w*|marmolad\w*|fruzelin\w*)\b/,20,{lc:7,l:20}],
  [/\b(syrop|melas\w*)\b/,20,{lc:7,l:20}],
  [/\b(kajmak\w*|masa (kajmak|krowk)\w*|polew[ay])\b|\bsos\w*\b.*(karmel|toff|czekol)/,20,{lc:6,l:19},180],
  [/\bmleko\b.*(zageszcz|skondens)/,20,{lc:6,l:19},100],
  [/\bmleko\b.*(proszk|granul)/,25,{lc:3,l:8},300],
  [/\bzabielacz|\bsmietank\w*.*proszk/,5,{lc:3,l:8},300],
  [/\b(stewi\w*|slodzik\w*)\b/,1,{}],
  [/\b(cukier|fruktoza|glukoza|dekstroza)\b/,5,{lc:4,l:12},200],
  [/\b(erytr\w+|erytrol|ksylitol)\b/,5,{lc:4,l:12}],
  [/\bkakao\b.*(rozpuszcz|instant|granul)|\bnapoj\b.*(kakao|czekol)/,15,{lc:5,l:10},300],
  [na(/kakao\b(?!.*(napoj|mlek|owsian))/),10,{lc:2,l:5},200,420],
  [/\bkawa\b.*zboz(?!.*(mlek|latte|cappuc|dodat))/,3,{lc:3},200],
  [/\bcappuccino|\blatte\b|\bkawa\b.*([23] ?(w|in) ?1|smak|latte|cappuc|mlek|dodat)/,15,{},300],
  [na(/(kawa|espresso|matcha|herbat[ay])\b(?!.*(lat+e|snack|mini|brownie|roll|spread|fudge|cream|bar\b))/),2,{lc:2},150,420],
  [/\bbudyn\w*|\bkisiel\w*|\bgalaretk\w*/,30,{},250],
  [/\b(zelatyn\w*|agar)\b/,10,{lc:2.5,l:7}],
  [/^proszek\b|\bsoda\b.*(oczyszcz|spozyw)/,5,{lc:4.5}],
  [/\bdrozdze\b/,10,{}],
  [/\bbulk\w* tart\w*|\bpanko\b|\bpanierk[ai]\b/,15,{l:10}],
  [/\bskrobi\w*|\bmak[ai] ziemniacz/,10,{lc:3.5,l:10}],
  [/\bmak[ai]\b/,50,{l:10,szk:130}],
  [/\bplatki drozdz\w*/,10,{l:5}],
  [/\b(otreb\w*|blonnik\w*|zarodki|babka (plesz|jajow)\w*)\b/,10,{l:5}],
  [/\b(spirulin\w*|chlorell\w*|maca|moringa|ml?ody jeczmien)\b/,5,{lc:3}],
  [/\bcebul\w*.*(praz|suszon)|\bprazon\w* cebul/,10,{l:6},200],
  [na(/sol\b(?! (jablk|pomaran))/),2,{sz:.5,lc:6}],
  [na(/((przypraw\w*|pieprz|oregano|bazyli[ai]|tymianek|rozmaryn|majeranek|kmin\w*|kumin|kurkum[ay]|cynamon|galka muszk\w*|kardamon|gozdziki|ziele ang\w*|lisc\w* laur\w*|ziola|kolendra|estragon|szalwia|lubczyk|czaber|anyz|vegeta|kucharek|ziarenka smaku)\b|(papryka|imbir|czosnek|chili|cebula|miet[ay]|kop(er|erek)|natka|pietruszk[ai]|szczypior\w*)\b.*(mielon|wedzon|proszk|granul|suszon|platk))/),2,{sz:.3,lc:2.5},100],
  [na(/przypraw\w*|\bmaggi\b/),5,{lc:5}],
  [/\bkostk\w* (rosol|bulion|warzyw)\w*|\b(bulion\w*|rosol\w*)\b.*kost/,10,{ko:10},100],
  [/\b(bulion\w*|rosol|rosolki?)\b/,5,{lc:4},100],
  [/\bbulion\w*/,250,{szk:250}],
  [/\b(ocet|krem balsam\w*|krem z octu|glazura)\b/,10,{lc:5,l:15}],
  [/\bsos\w*\b.*(sojow|rybny|ostryg|worcest|teriy|tabasco|tamari|hoisin|ponzu)|\btabasco/,10,{lc:5,l:16}],
  [/\bsos\w*\b.*(bolon|spaghet|pomidorow|makaron|neapol|napol|meksyk|wegier|do pizzy|arrab|pieczen|mysliw|grzyb|pieczark|tandoor|do woka|stir|beszam|con carne|lasag|bazyli|marinar|curry|tikka|korma|carbonar|smietan|do kurczak|gulasz|ser[oy]w|wlosk|toskan|cygan|potraw|kurkow|koperk|szal?[ks]szuk)/,125,{l:16,szk:260},0,165],
  [/\bsos\w*\b.*slodko/,125,{l:16},0,130],
  [/\b(sosy?|dip|dressing|winegret|vinaigret\w*|salsa|chutney|ajvar|aioli|allioli|adzika|harissa|remulad\w*|sriracha)\b/,20,{lc:5,l:15}],
  [/\bketchup\w*|\bkeczup\w*/,20,{lc:6,l:17}],
  [/\bmajonez\w*/,15,{lc:5,l:14}],
  [/\bmusztard\w*/,10,{lc:5,l:15}],
  [/\bchrzan\b|\bwasabi\b/,10,{lc:5,l:15}],
  [/\bpesto\b/,30,{lc:5,l:16}],
  [/\bkoncentrat\w*/,20,{lc:5,l:16}],
  [/\bsok (z )?(cytryn\w*|limon\w*)\b(?!.*(jabl|pomar|mandar|miod))/,15,{lc:5,l:15}],
  [/\bbita smietan\w*|\bsmietan\w*.*spray/,15,{l:3}],
  [/\bsmietank\w* do kawy/,10,{lc:5,l:15}],
  [/\b(smietan(a|ka|ki|y)|creme fraiche)\b/,30,{lc:5,l:15},60],
  [/\b(serek|ser) (wiejski|grani)\w*|\bcottage/,200,{l:20},0,165],
  [/\b(ser\w*|krem) topion\w*/,20,{pl:20}],
  [/\bserek\b.*(wanil|truskaw|homog|owoc|czekol|straciat|brzoskw|malin|jagod|kakao|toffi)|\bdanio\b/,150,{},0,240],
  [/\bser(ek|ki)\b|\bser (kremow|smarown|smietank|twarogow)\w*/,25,{lc:5,l:15},165],
  [/\b(philadelphia|almette)\b|\bserek (twarogow|smietank|kanapk|kremow)\w*.*(light|lekk)/,25,{lc:5,l:15},90],
  [/\bserek\b/,150,{}],
  [na(/(ser )?(mascarpone|ricott\w*)\b/),30,{lc:5,l:15}],
  [na(/(ser )?(parmezan\w*|parmigian\w*|grana padano|pecorino)\b/),10,{l:5}],
  [/\bmozz?arell\w*.*(tart|wiork|grattug)|\bser\b.*(tart|wiork)/,30,{}],
  [na(/(ser )?mozz?arell\w*(?!.*(plast|sandwich|blok))/),60,{pl:20,szt:125}],
  [/\bser\b.*grill/,80,{}],
  [/\b(ser (typu )?(feta|salatk\w*|greck\w*|balkan\w*)|feta|halloumi)\b/,50,{}],
  [/\b(camembert|brie|gorgonzol\w*|roquefort|ser plesn\w*)\b/,30,{}],
  [/\b(ser|gouda|edam\w*|cheddar|emm?ental\w*|maasdam\w*|radamer|parmez\w*)\b/,30,{pl:20},200],
  [/\b(kabanos\w*|metka|chorizo|salami|pepperoni|salceson\w*)\b/,40,{}],
  [/\b(parowk\w*|frankfurter\w*|berlink\w*)\b/,50,{szt:50}],
  [/\bkaszank\w*/,120,{}],
  [/\bkielbas\w*.*(krakow|zywiec|such|szynk|mysliw|jalow|plast)|\bkrakowska\b|\bzywiecka\b/,30,{}],
  [/\bkielbas\w*/,100,{}],
  [/\b(pasztet\w*|paprykarz\w*)\b/,40,{lc:4.5,l:13}],
  [/\bbocz(ek|ku)\b(?!.*(surow|swiez))|\bbekon|\bbacon/,30,{pl:15}],
  [/\b(szynk[ai]|poledwic[ay]|wedlin[ay]|baleron|mortadel\w*|ogonowka|bresaola)\b(?!.*(surow|swiez|wolow|pieczen|do ))/,30,{pl:15}],
  [na(/(prosciutto|jamon)\b/),30,{pl:15}],
  [/\bjaj(ko|ka|a)\b(?!.*(przepior|faszer))/,56,{szt:56}],
  [/\b(orzech(y|ow)?|orzeszki|migdaly?|nerkowce?|pistacje|pekany?|makadamia|bakalie)\b|\bmieszanka (student|orzech|bakal)\w*/,30,{ga:30},350],
  [/\bpestki\b|\bslonecznik\b/,20,{l:10,ga:30},300],
  [na(/(sezam|siemie|chia|mak|konopi[ae]|nasiona|czarnuszka|ostropest)\b/),10,{lc:3,l:10},250],
  [/\bwiork\w* kokos\w*|\bkokos\b.*(wiork|platk)/,10,{l:6}],
  [/\bdaktyle\b/,30,{szt:8}],
  [/\bpomidor\w* suszon\w*|\bsuszon\w* pomidor\w*/,30,{}],
  [/\b(grzyb|borowik|podgrzyb)\w*\b.*suszon|\bsuszon\w* (grzyb|borowik|podgrzyb)/,5,{}],
  [/\brodzynk[iy]\b|\bzurawin\w*.*susz|\bsuszon\w* zurawin|\bjagod\w* goji|\bgoji\b/,30,{l:10,ga:30},200],
  [/\bmorel\w*.*susz|\bsuszon\w* morel|\bsliwk\w*.*susz|\bsuszon\w* sliwk/,30,{szt:8},200],
  [/\bsuszon[aey]\b(?!.*(wolow|mies|ryb|kielbas))|\b(mango|jablk|grusz|fig|banan|ananas|brzoskwin|zurawin)\w*.*suszon/,30,{},200],
  [na(/czosnek\b/),5,{zab:4},0,200],
  [na(/imbir\b(?!.*(shot|napoj|sok))/),5,{lc:2},0,100],
  [na(/(koper(ek|ku)?(?! wlosk)|natka|szczypior\w*|miet[ay]|kolendr[ay]|bazyli[ai]|tymianek|rozmaryn|oregano|melisa|rzezucha|ziola)\b/),5,{l:3},0,100],
  [/\b(rukol[ai]|roszponk?a|salat[ay]|mix salat|mieszanka salat)\b|\bszpinak\b.*(swiez|baby|mlod)/,50,{ga:25},0,60],
  [/\bkielki\b/,30,{ga:20}],
  [/\boliwki\b/,30,{szt:3}],
  [/\bkapary\b/,10,{lc:3,l:9}],
  [na(/(jalape|papryczk|pep+eron)\w*/),15,{},0,100],
  [/\bogork\w* (kisz|konserw|korn|malos)\w*|\bkorniszon\w*/,60,{szt:60}],
  [/\b(cebul[aie]|cebulka|szalotk[ai])\b/,50,{},0,120],
  [/\b(tortilla (chip|rolls)\w*|nachos)/,30,{}],
  [/^(bajgiel|bagietk\w*|kanapk\w*|ciabatt\w*|tortill\w*|wraps?|rollo?|pit[ay]|panini) (z|ze) (?!.*(sezam|ziarn|nasion|mak|masl|czosn))/,180,{},0,300],
  [/^tost\w* (z|ze) /,120,{},0,400],
  [/\b(chleb\w* tost\w*|tosty?|tostow[aey]\w*|pieczywo tost\w*)\b/,25,{kr:25},200],
  [/\bpieczywo (chrup|lekk)\w*|\bchrupkie pieczywo/,10,{szt:10}],
  [/\bwafle\b.*(czekol|polew|jogurt|karmel|kakao|krem)/,16,{szt:16}],
  [/\bwafle\b.*(ryz|kukuryd|zboz|zbozow|ziarn|pszen|orkisz|gryczan|rys)/,9,{szt:9},300],
  [/\brogal\w* .*marcin/,150,{szt:150}],
  [/\b(chleb|chleby|chlebek|pumpernikiel|pieczywo)\b/,35,{kr:35},150],
  [/\b(bulk[ai]|buleczk[ai]|kajzerk[ai]|grahamk[ai]|ciabatt[ay]|rogale?|rogaliki?|croissant\w*|pit[ay])\b/,60,{szt:60},200],
  [/\btortill[ae]\b(?!.*(kurcz|mies|sos))|\bwraps?\b/,60,{szt:60},240],
  [/\bplatki\b.*(owsian|jagl|gryczan|zytni|jeczm|orkisz)/,50,{l:10,szk:90},300],
  [/\b(musli|muesli|granol[ai]|crunchy)\b(?!.*(baton|\bbar\b|krem|ciastk))/,50,{l:12},300],
  [/\bplatki\b/,40,{szk:30},300],
  [/\bowsiank\w*/,60,{},300],
  [/\b(ryz|kasza)\b/,50,{l:15,wor:100},300],
  [/\b(makaron\w*|spaghetti|linguin\w*|penne|fusilli|tagliatell\w*|rigatoni|farfalle|pappardelle|fettucc?in\w*|risoni|orzo)\b/,80,{},300],
  [/\b(tortellin\w*|tortellon\w*|ravioli|cappellett\w*)\b/,125,{},180],
  [/\b(kreatyn\w*|creatine|bcaa|eaa|glutamin\w*|cytrulin\w*|kolagen\w*|collagen)\b(?!.*(drink|napoj|wod[ay]|water|\bbar\b|baton|shot|jogurt|skyr))/,5,{lc:5}],
  [/\b(whey|wpc ?\d*|wpi ?\d*|odzywk[ai]|izolat\w*|isolate|kazein\w*|casein\w*|gainer|bialko (serwatk|sojow|roslin|konop|groch)\w*)\b/,30,{mi:30},300],
  [/\bczekolad[ay]\b(?!.*(napoj|pitn|proszk|platk|lod))/,20,{ko:6},400],
  [/\bptasie ml/,10,{szt:10}],
  [/\bgum[ay]\b.*(zuc)|\bguma\b/,3,{}],
  [/\b(cukierk?i|landrynki|draze|lentilki)\b/,20,{}],
  [/\bchalw[ay]\b/,30,{}],
  [/\blody\b/,100,{gal:50}],
  [/\bhummus\w*|\bguacamole|\btzatzyk\w*|\btzatziki/,40,{lc:5,l:15}],
  [/\bpast[ay]\b/,40,{lc:5,l:15},0,320],
  [/\bpast[ay]\b.*(jaj|losos|tunczyk|lososi|makrel|kanapk|do chleba)/,40,{lc:5,l:15}],
  [/\b(napoj|woda|drink)\b.*izoton\w*|\bizoton\w*/,500,{b5:500},0,60],
  [/\bpiwo\b/,500,{b5:500}],
  [/\bwino\b/,150,{k15:150}],
  [/\b(wodka|whisky|whiskey|rum|gin|tequila|likier|nalewka|brandy|koniak)\b/,50,{k5:50}],
  [/\b(sok|nektar|napoj|woda|mleko|kefir|maslanka|lemoniada|cola|herbata|smoothie|kompot)\b/,250,{szk:250},0,130]];
const ZWYKLE={sery:[[1e3,30]],wedliny:[[1e3,50]],pieczywo:[[1e3,50]],tluszcze:[[1e3,10]],orzechy:[[1e3,30,350]],pestki:[[1e3,20]],suszone:[[1e3,30]],pasty:[[1e3,20]],sosy:[[1e3,20]],dodatki:[[350,20,150]],smietana:[[1e3,30]],
  slodycze:[[200,150],[300,90],[1e3,35]],slone:[[1e3,30,300]],platki:[[200,250],[1e3,50]],odzywki:[[200,200],[1e3,40]],jajka:[[250,60]],mleko:[[150,250]],napoje:[[150,250]],jogurty:[[200,150]],twarogi:[[250,150]],owoce:[[200,150]],warzywa:[[200,150]],
  mieso:[[400,150]],drob:[[400,150]],ryby:[[400,150],[700,50]],dania:[[160,300],[250,200],[330,150]],kasze:[[200,200],[1e3,100]],straczkowe:[[250,120],[1e3,60]]};
const GEST=[[60,250],[120,200],[300,100],[350,50],[550,30],[1e9,20]];
const PAM=new Map;
function regula(n,kcal){  
  const key=n+'|'+kcal;if(PAM.has(key))return PAM.get(key);
  const s=nzp(n).replace(/\([^)]*\)?/g,' ').trim(),kon=s.search(/ (z|ze|w|we|o|na|bez|a la|typu) /),H=kon>0?kon:s.length,[g,gi]=grpAt(n);let w=null,bi=1e9;
  for(const x of POR){if(kcal!=null&&(kcal<(x[3]||0)||kcal>(x[4]||1e9)))continue;const m=x[0].exec(s);if(m&&m.index<H&&m.index<bi){bi=m.index;w=x;if(!bi)break}}
  const k=kcal??150,z=gi<H&&(ZWYKLE[g]||[]).find(x=>k<x[0]&&k>=(x[2]||0));
  const slow=i=>s.slice(0,i).split(' ').length-1;  
  const o=w&&bi<=gi?{g:w[1],u:Object.entries(w[2]).map(([k,v])=>[M[k],v]),t:w,s:slow(bi)}:{g:(z||GEST.find(x=>k<x[0]))[1],u:[],s:z?slow(gi):9};
  if(PAM.size>4000)PAM.clear();PAM.set(key,o);return o}
const typG=f=>{if(f.cala||!(f.n||f.src==='online'))return f.g||100;  
  const{g,s,t}=regula(f.name,f.kcal);
  return!f.g||r(f.g)===100||f.g>=600||f.g>=2*g&&f.g*f.kcal>(t&&s<2?4e4:7e4)&&!/pizz|calzone|\bbowl\b| z (makaron|ryz)/.test(nzp(f.name))||g<=60&&f.g>3*g&&f.g>g+20&&(s<2||f.kcal>=300&&f.g*f.kcal>4e4)?g:f.g};
const naRaz=f=>{const{g,t}=regula(f.name,f.kcal);return t&&g<=15&&f.g>50&&f.g>4*g?{...f,g}:f};
function miary(f){  
  const w=regula(f.name,f.kcal),dom=unitsOf(f.name),D=Object.fromEntries(dom),malo=w.t&&w.g<=40,lz=M.lc,ly=M.l;
  const o=w.u.map(([l,g])=>[l,D[l]||(l===lz&&D[ly]?D[ly]/3:l===ly&&D[lz]?D[lz]*3:g)]);  
  for(const x of dom)if(!o.some(y=>y[0]===x[0])&&!(malo&&(x[0]===M.szk||x[1]>3*w.g)))o.push(x);
  return(o.some(x=>x[0]==='szt.')?o:o.sort((a,b)=>a[1]-b[1])).slice(0,4)}
$9regula=regula,$9typG=typG,$9naRaz=naRaz,$9miary=miary})();
// core/zgadnij.js
let $10podobne,$10zgadnij,$10dopelnij;
(()=>{const nz=$0nz,r=$0r,r1=$0r1,regula=$9regula;
const STOP=new Set('bez dla ze do na od po pod przy oraz lub smak smaku smakiem dodatkiem nowy nowa nowe domowy domowa domowe babci mamy taty moj moja moje cioci pyszny pyszna maly mala duzy duza sztuk porcja opakowanie'.split(' '));
const rdz=w=>w.length>6?w.slice(0,w.length>8?6:5):w.length>4?w.slice(0,w.length-1):w;  
const slowa=n=>[...new Set((n.replace(/\([^)]*\)/g,' ').match(/[a-z]{3,}/g)||[]).filter(w=>!STOP.has(w)).map(rdz))];
let I=null,zrodlo=null;
function indeks(L){  
  if(I&&zrodlo===L)return I;const inv=new Map,W=L.map(f=>slowa(f.n||nz(f.name)));W.forEach((ws,i)=>ws.forEach(w=>{const a=inv.get(w);a?a.push(i):inv.set(w,[i])}));zrodlo=L;return I={inv,W}}
const med=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
function podobne(nazwa,L,ile=9,pomin){  
  const{inv,W}=indeks(L),S=new Map;slowa(nz(nazwa)).forEach((w,j)=>{const a=inv.get(w);if(!a)return;const g=Math.log(L.length/(1+a.length))*(j?1:1.6);for(const i of a)S.set(i,(S.get(i)||0)+g)});
  return[...S].filter(([i])=>i!==pomin&&(pomin==null||L[i].name!==L[pomin].name)&&L[i].kcal>0).map(([i,g])=>[i,g/(1+.08*W[i].length)]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,ile).map(([i])=>L[i])}
const KC=[4,9,4],ZWYKLE=[.2,.32,.48];  
function zgadnij(nazwa,L,kcal=0,pomin){
  const B=podobne(nazwa,L,9,pomin),brak=B.length<3,K=B.map(f=>f.kcal),mk=brak?0:med(K),k=kcal>0?kcal:mk;
  const E=B.map(f=>{const e=[4*f.p,9*f.f,4*f.c],s=e[0]+e[1]+e[2]||1;return e.map(x=>x/s)}),u=brak?ZWYKLE:KC.map((_,i)=>med(E.map(e=>e[i]))),s=u[0]+u[1]+u[2]||1;  
  const[p,f,c]=u.map((x,i)=>r1(x/s*k/KC[i]));
  return{kcal:r(k),p,f,c,g:regula(nazwa,k||null).g,ile:brak?0:B.length,pewne:!brak&&K.filter(x=>Math.abs(x-mk)<=.25*mk).length>=7}}
function dopelnij(z,zn){  
  const M=['p','f','c'],wie=k=>zn[k]!=null,o={kcal:wie('kcal')?zn.kcal:z.kcal};for(const k of M)o[k]=wie(k)?zn[k]:z[k];
  if(M.some(wie)&&!wie('kcal')){o.kcal=r(M.reduce((a,k,i)=>a+o[k]*KC[i],0));return o}  
  if(wie('kcal')){const R=M.filter(k=>!wie(k)),kc=k=>KC[M.indexOf(k)],zost=Math.max(0,zn.kcal-M.reduce((a,k,i)=>a+(wie(k)?zn[k]*KC[i]:0),0)),w=R.map(k=>z.kcal>0?z[k]*kc(k):ZWYKLE[M.indexOf(k)]),s=w.reduce((a,b)=>a+b,0);
    R.forEach((k,i)=>o[k]=r1((s>0?w[i]/s:1/R.length)*zost/kc(k)))}
  return o}
$10podobne=podobne,$10zgadnij=zgadnij,$10dopelnij=dopelnij})();
// core/niezrobione.js
let $11nieOd,$11zNie,$11odetnij,$11ileNie,$11sily,$11zDomyslem,$11wznow;
(()=>{const same=$0same;
const nieOd=ex=>ex.map(({sets,okw,...e})=>({...e,sets:sets.filter(s=>!s.done).map(({w,r})=>({w,r}))})).filter(e=>e.sets.length);
const zNie=(w,n)=>{if(n.length||w.nie)w.nie=n;return w};  
const odetnij=w=>{const n=nieOd(w.ex);w.ex=w.ex.map(e=>({...e,sets:e.sets.filter(s=>s.done)})).filter(e=>e.sets.length);w.nie=n;return w};  
const ileNie=w=>(w.nie||[]).reduce((n,e)=>n+e.sets.length,0);
const sily=(w,name)=>(w.nie||[]).some(e=>e.zs&&same(e.name,name));
function zDomyslem(ex,plan){for(const e of ex){const p=plan.find(q=>same(q.name,e.name)),l=e.sets[e.sets.length-1];if(p&&l)for(let n=e.sets.length;n<Math.min(10,+p.sets||0);n++)e.sets.push({w:l.w,r:l.r,done:false,dom:1})}return ex}
const wznow=(w,ex)=>{w.ex=ex.map(({zs,...e})=>({...e,sets:e.sets.map(({dom,...s})=>s)}));delete w.end;delete w.nie;return w};
$11nieOd=nieOd,$11zNie=zNie,$11odetnij=odetnij,$11ileNie=ileNie,$11sily=sily,$11zDomyslem=zDomyslem,$11wznow=wznow})();
// core/cwiczenia.js
let $12CW;
(()=>{const CW=[  
  'Wyciskanie sztangi na ławce','Wyciskanie hantli na skosie','Wyciskanie żołnierskie (OHP)','Rozpiętki na maszynie','Pompki na poręczach',
  'Wznosy bokiem','Prostowanie ramion na wyciągu','Wyciskanie francuskie','Martwy ciąg','Podciąganie na drążku',
  'Wiosłowanie sztangą','Wiosłowanie hantlem','Ściąganie drążka wyciągu','Face pull','Uginanie ramion ze sztangą',
  'Uginanie ramion z hantlami','Przysiad ze sztangą','Przysiad bułgarski','Wypychanie na suwnicy','Martwy ciąg rumuński',
  'Hip thrust','Uginanie nóg leżąc','Prostowanie nóg siedząc','Wspięcia na palce','Plank',
  'Allahy','Unoszenie nóg w zwisie','Wyciskanie sztangi na skosie','Wyciskanie hantli siedząc','Wyciskanie Arnolda',
  'Wznosy bokiem na wyciągu','Rozpiętki na bramie','Prostowanie ramion z linkami','Prostowanie ramion nad głową','Podciąganie chwytem neutralnym',
  'Wiosłowanie na wyciągu dolnym','Wiosłowanie T-sztangą','Wiosłowanie na maszynie','Ściąganie drążka wąsko','Narciarz na wyciągu',
  'Odwrotne rozpiętki na wyciągu','Uginanie młotkowe','Uginanie hantli na skosie','Uginanie na modlitewniku','Landmine press',
  'Wyciskanie hantli na ławce','Wyciskanie na maszynie','Wyciskanie na maszynie w skosie','Wyciskanie sztangi głową w dół','Wyciskanie hantli głową w dół',
  'Wyciskanie sztangi wąsko','Wyciskanie sztangi siedząc','Wyciskanie nad głowę na maszynie','Wyciskanie hantli stojąc','Wznosy bokiem na maszynie',
  'Wznosy przodem','Wiosłowanie do brody','Odwrotne rozpiętki na maszynie','Odwrotne rozpiętki z hantlami','Szrugsy ze sztangą',
  'Szrugsy z hantlami','Rozpiętki z hantlami','Rozpiętki z hantlami na skosie','Wyciskanie francuskie hantlami','Prostowanie ramion na maszynie',
  'Podciąganie podchwytem','Drążek z pomocą maszyny','Poręcze z pomocą maszyny','Ściąganie drążka podchwytem','Ściąganie drążka na maszynie',
  'Martwy ciąg sumo','Martwy ciąg rumuński z hantlami','Martwy ciąg z trap barem','Prostowanie grzbietu','Dzień dobry ze sztangą',
  'Wiosłowanie sztangą (Pendlay)','Uginanie ramion na wyciągu','Uginanie ramion na maszynie','Uginanie młotkowe na wyciągu','Uginanie na modlitewniku na maszynie',
  'Uginanie ramienia w podporze','Uginanie nachwytem','Przysiad ze sztangą z przodu','Hack przysiad na maszynie','Przysiad goblet',
  'Przysiad na maszynie Smitha','Wyciskanie na ławce na maszynie Smitha','Wykroki z hantlami','Wykroki ze sztangą','Uginanie nóg siedząc',
  'Wspięcia na palce siedząc','Wspięcia na palce na suwnicy','Mostek biodrowy','Odwodzenie nóg na maszynie','Przywodzenie nóg na maszynie',
  'Unoszenie kolan w zwisie','Unoszenie nóg leżąc','Pompki','Pompki tyłem',
  'Wyciskanie na skosie na maszynie Smitha','Rozpiętki na bramie z dołu','Rozpiętki na bramie z góry','Przenoszenie hantla za głowę','Pompki diamentowe',
  'Push press','Wyciskanie nad głowę na maszynie Smitha','Wznosy bokiem siedząc','Wznosy przodem na wyciągu','Wznosy przodem z talerzem',
  'Szrugsy na maszynie','Podciąganie szerokim chwytem','Podciąganie australijskie','Ściąganie drążka szeroko','Ściąganie drążka jednorącz',
  'Wiosłowanie na wyciągu jednorącz','Wiosłowanie hantlami w opadzie','Wiosłowanie hantlami na ławce skośnej','Wiosłowanie sztangą podchwytem','Rack pull',
  'Uginanie ramion ze sztangą łamaną','Uginanie ramion na wyciągu tyłem','Uginanie na modlitewniku hantlem','Spider curl','Prostowanie ramion na wyciągu jednorącz',
  'Prostowanie ramion na wyciągu podchwytem','Prostowanie ramion nad głową z hantlem','Prostowanie ramion nad głową na wyciągu','Wyciskanie francuskie siedząc','Kickback z hantlem',
  'Przysiad z hantlami','Przysiad z masą ciała','Przysiad sumo z hantlem','Wypychanie na suwnicy jednonóż','Uginanie nóg stojąc',
  'Martwy ciąg na prostych nogach','Martwy ciąg rumuński jednonóż z hantlem','Zakroki z hantlami','Wykroki chodzone z hantlami','Wejścia na skrzynię z hantlami',
  'Hip thrust na maszynie','Odwodzenie nogi na wyciągu','Odrzut nogi w tył na wyciągu','Odrzut nogi w tył na maszynie','Kettlebell swing',
  'Brzuszki','Brzuszki na ławce skośnej','Brzuszki na maszynie','Russian twist','Plank bokiem',
  'Kółko do brzucha','Pallof press','Unoszenie kolan w podporze','Dead bug','Skręty tułowia na wyciągu',
  'Przyciąganie kolan do klatki',
];
$12CW=CW})();
// core/trening.js
let $13EXLIB,$13PACKS,$13PACKO,$13packD,$13WD,$13WDL,$13WDG,$13STEP,$13range,$13goalTxt,$13STEPS,$13stepDef,$13stepFor,$13MAIN,$13fl,$13kg,$13BWX,$13LOADED,$13sedzR,$13noKg,$13BIG,$13bigStep,$13holdOn,$13bw,$13ld,$13BAR,$13NOBAR,$13PLATES,$13plates,$13warm,$13kdOf,$13cel,$13mkEx,$13exNote,$13restDef,$13restFor,$13exReps,$13ALT,$13alts,$13sekK,$13jp,$13tg,$13tgs,$13AMR,$13tgo,$13tgso,$13lastSets,$13best,$13CARDIO,$13cardios,$13cdist,$13cHabit,$13doneWk,$13tuz,$13PRZ,$13poPrz,$13trwaPrz,$13missed,$13nextPlan,$13wkP,$13plany,$13domyslny,$13sessions,$13zPlanu,$13dopis,$13work,$13oddW,$13hitT,$13adv,$13nextT,$13plan12,$13sekT,$13whyT,$13WHY,$13routineEx,$13week1,$13trainOnly,$13regular;
(()=>{const badNum=$0badNum,d1=$0d1,dlugo=$0dlugo,dshort=$0dshort,e1=$0e1,monday=$0monday,num=$0num,nz=$0nz,pd=$0pd,pl=$0pl,r=$0r,same=$0same,shift=$0shift,today=$0today,day=$2day,wsorted=$2wsorted,sily=$11sily,CW=$12CW;
const EXLIB=CW;  
const PACKS=[
{name:'Klatka, plecy, nogi, góra',ile:'4 dni',days:[
 {name:'Klatka',s:'Push',d:1,ex:[['Wyciskanie sztangi na ławce',4,'5-8'],['Wyciskanie żołnierskie (OHP)',3,'5-8'],['Wyciskanie hantli na skosie',3,'8-12'],['Wznosy bokiem',4,'12-15'],['Prostowanie ramion na wyciągu',3,'10-12']]},
 {name:'Plecy',s:'Pull',d:2,ex:[['Podciąganie na drążku',4,'5-8'],['Wiosłowanie sztangą',4,'6-8'],['Ściąganie drążka wyciągu',3,'8-12'],['Face pull',3,'12-15'],['Uginanie ramion ze sztangą',3,'8-12']]},
 {name:'Nogi',d:5,ex:[['Przysiad ze sztangą',4,'5-8'],['Martwy ciąg rumuński',3,'6-10'],['Przysiad bułgarski',3,'8-12'],['Uginanie nóg leżąc',3,'10-12'],['Unoszenie nóg w zwisie',3,'10-15']]},
 {name:'Góra',d:6,ex:[['Wyciskanie sztangi na skosie',4,'6-10'],['Podciąganie chwytem neutralnym',3,'8-12'],['Wyciskanie Arnolda',3,'8-12'],['Wiosłowanie na wyciągu dolnym',3,'8-12'],['Rozpiętki na bramie',3,'12-15'],['Wznosy bokiem',3,'12-15'],['Uginanie młotkowe',3,'10-12'],['Prostowanie ramion z linkami',3,'10-12']]}]},
{name:'Góra i dół',ile:'4 dni',days:[
 {name:'Góra A',d:1,ex:[['Wyciskanie sztangi na ławce',4,'5-8'],['Wiosłowanie sztangą',4,'6-8'],['Wyciskanie żołnierskie (OHP)',3,'6-10'],['Podciąganie na drążku',3,'6-10'],['Wznosy bokiem',3,'12-15'],['Prostowanie ramion na wyciągu',3,'10-12'],['Uginanie ramion ze sztangą',3,'8-12']]},
 {name:'Dół A',d:2,ex:[['Przysiad ze sztangą',4,'5-8'],['Martwy ciąg rumuński',3,'8-10'],['Wypychanie na suwnicy',3,'10-12'],['Uginanie nóg leżąc',3,'10-12'],['Wspięcia na palce',4,'10-15'],['Allahy',3,'10-15']]},
 {name:'Góra B',d:5,ex:[['Wyciskanie hantli na skosie',4,'8-12'],['Ściąganie drążka wyciągu',4,'10-12'],['Rozpiętki na maszynie',3,'12-15'],['Wiosłowanie hantlem',3,'10-12'],['Wznosy bokiem',3,'12-15'],['Face pull',3,'12-15'],['Uginanie ramion z hantlami',3,'10-15'],['Wyciskanie francuskie',3,'10-12']]},
 {name:'Dół B',d:6,ex:[['Martwy ciąg',3,'3-5'],['Przysiad bułgarski',3,'8-12'],['Hip thrust',3,'8-12'],['Prostowanie nóg siedząc',3,'12-15'],['Uginanie nóg leżąc',3,'12-15'],['Wspięcia na palce',4,'10-15'],['Unoszenie nóg w zwisie',3,'10-15']]}]},
{name:'Całe ciało',ile:'3 dni',days:[
 {name:'Całe ciało A',d:1,ex:[['Przysiad ze sztangą',3,'5-8'],['Wyciskanie sztangi na ławce',3,'6-10'],['Wiosłowanie sztangą',3,'8-10'],['Wyciskanie żołnierskie (OHP)',2,'8-12'],['Uginanie nóg leżąc',2,'10-15'],['Allahy',3,'10-15']]},
 {name:'Całe ciało B',d:3,ex:[['Martwy ciąg',3,'3-5'],['Wyciskanie hantli na skosie',3,'8-12'],['Podciąganie na drążku',3,'6-10'],['Wypychanie na suwnicy',3,'10-12'],['Wznosy bokiem',3,'12-15'],['Uginanie ramion z hantlami',2,'10-15']]},
 {name:'Całe ciało C',d:5,ex:[['Przysiad bułgarski',3,'8-12'],['Pompki na poręczach',3,'6-12'],['Ściąganie drążka wyciągu',3,'10-12'],['Martwy ciąg rumuński',3,'8-10'],['Face pull',3,'12-15'],['Prostowanie ramion na wyciągu',2,'10-15']]}]},
{name:'Klatka, plecy, nogi',ile:'3–6 dni',days:[
 {name:'Klatka',s:'Push',ex:[['Wyciskanie sztangi na ławce',4,'6-10'],['Wyciskanie hantli na skosie',3,'8-12'],['Wyciskanie żołnierskie (OHP)',3,'8-10'],['Wznosy bokiem',3,'12-15'],['Prostowanie ramion na wyciągu',3,'10-12']]},
 {name:'Plecy',s:'Pull',ex:[['Podciąganie na drążku',4,'6-10'],['Wiosłowanie sztangą',4,'8-10'],['Ściąganie drążka wyciągu',3,'10-12'],['Face pull',3,'12-15'],['Uginanie ramion ze sztangą',3,'8-12']]},
 {name:'Nogi',s:'Legs',ex:[['Przysiad ze sztangą',4,'5-8'],['Martwy ciąg rumuński',3,'8-10'],['Wypychanie na suwnicy',3,'10-12'],['Uginanie nóg leżąc',3,'10-12'],['Wspięcia na palce',4,'10-15']]}]}];
const PACKO=[2,1,3,0];  
const packD=(p,od)=>p.days.map(x=>x.d==null||od==null?x.d:(x.d-p.days[0].d+od+7)%7);  
const WD=['Nd','Pon','Wt','Śr','Czw','Pt','Sob'],WDL=['Niedziela','Poniedziałek','Wtorek','Środa','Czwartek','Piątek','Sobota'],WDG=['niedzieli','poniedziałku','wtorku','środy','czwartku','piątku','soboty'];
const STEP=2.5;  
const range=reps=>{const t=String(reps).replace(/^\s*\d+\s*[x×]\s*(?=\d)/i,''),m=t.match(/(\d+)\D+(\d+)/),a=m?+m[1]:Math.round(parseFloat(t)||0),b=m?+m[2]:a;return{lo:Math.min(a,b),hi:Math.max(a,b)}};
const goalTxt=(n,reps)=>n+' × '+String(reps).replace(/\s*-\s*/,'–');
const STEPS=[[/^Wznosy (bokiem$|bokiem siedząc|przodem)|^Odwrotne rozpiętki z hantlami/,1],[/^(Uginanie|Odwodzenie nogi|Odrzut nogi|Skręty).* na wyciągu|Pallof|Kickback|Face pull|Prostowanie ramion|Rozpiętki na bramie|Wznosy bokiem na wyciągu|Narciarz|Odwrotne/,1.25]];
const stepDef=n=>{for(const[re,v]of STEPS)if(re.test(n))return v;return STEP};
const stepFor=n=>{const o=((S.settings||{}).stp||{})[nz(n)];return o>0?o:stepDef(n)};  
const MAIN=/^(?!Brzuszki|Rozpiętki|Wiosłowanie hantlami).*(ławce|skosie|OHP|Przysiad ze|Martwy|Wiosłowanie sztangą|Podciąganie na drążku|(hantli|sztangi) siedząc)/;  
const fl=(x,st)=>Math.max(0,Math.floor(x/st+1e-9)*st),kg=x=>String(Math.round(x*100)/100).replace('.',',');
const BWX=/Podciąganie(?! austral)|poręczach|Dipy/;
const LOADED=/sztang|hantl|gryf|maszyn|wyciąg|suwnic|link|bram|smith|kettl|landmine|hip thrust|modlitewnik|młotkow|martwy ciąg|wiosłowanie|wyciskanie|rozpiętki|wznosy(?! nóg)|face pull|ściąganie|narciarz|allahy|uginanie|prostowanie (ramion|nóg)|francuskie|arnolda|push press|rack pull|spider|pallof/i;
const SEDZ=[['lawka',/^(?!.*(skos|maszyn|francus|głow)).*(wyciskanie (sztangi |hantli )?(na ławce|leżąc|wąsko)|na ławce.*wyciskanie|^ława\b)/i],['przysiad',/^(?!.*(bułgar|hack|wykro|jednonóż|na jednej)).*przysiad/i],['ciag',/^(?!.*(jednonóż|na jednej)).*martwy ciąg/i],
  ['ohp',/^(?!.*(maszyn|leżąc|francus)).*(żołniersk|OHP|(sztangi|hantli) (siedząc|stojąc)|wyciskanie.*nad głowę|Arnolda)/i],['drazek',/^(?!.*(sztang|hantl|austral)).*podciąganie/i],['bok',/^(?!.*(wyciąg|maszyn)).*wznosy bokiem/i],
  ['uginanie',/^(?!.*(nóg|nog|skos|modlitew|maszyn)).*uginanie/i],['pompka',/^(?!.*(poręcz|maszyn|tyłem)).*pompki/i]];
const sedzR=n=>(SEDZ.find(x=>x[1].test(n))||[])[0];
const noKg=(n,w)=>String(w??'').trim()===''&&LOADED.test(n)&&!BWX.test(n);
const BIG=.2,bigStep=(n,w,step)=>!BWX.test(n)&&w>0&&step/w>BIG+1e-9;
const holdOn=n=>!!(((S.settings||{}).hold||{})[nz(n)]);  
const bw=()=>{const k=Object.keys(S.days).filter(k=>num(S.days[k].weight)>0).sort().pop();return k?num(S.days[k].weight):0};
const ld=n=>BWX.test(n)?(bw()||null):0;  
const BAR=/sztang|OHP|martwy ciąg|hip thrust/i,NOBAR=/T-sztang|łaman|\bEZ\b|[Uu]ginanie|hantl|maszyn/;  
const PLATES=[25,20,15,10,5,2.5,1.25];
const plates=x=>{const o=[];for(const p of PLATES)while(x>=p-1e-9){o.push(p);x-=p}return x>1e-6?'':o.map(kg).join(' + ')};  
function warm(n,w,juz){  
  if(!(w>20)||!BAR.test(n)||NOBAR.test(n))return'';
  const sd=(w-20)/2,pp=plates(sd),side='Na stronę gryfu: '+kg(sd)+'\u00a0kg'+(pp&&pp!==kg(sd)?' ('+pp.replace(/ /g,'\u00a0')+')':'')+'.';if(juz||!MAIN.test(n)||w<40)return side;
  const L=[['gryf',10]];let p=20;for(const[f,rp]of[[.5,5],[.7,3],[.85,2]]){const x=fl(w*f,2.5);if(x>p&&x<w){L.push([kg(x),rp]);p=x}}
  return'Rozgrzewka: '+L.map(([a,b])=>a+'\u00a0×\u00a0'+b).join(', ')+'. '+side}
const kdOf=name=>(sessions(name)[0]||{}).date||'';
function cel(e){const{lo,hi}=range(e.reps),t=hi>0?nextT(e.name,lo,hi):null;
  return e.kg==null||(e.kd||'')!==kdOf(e.name)||t&&Math.abs(t.w-e.kg)<1e-6?t:{...(t||{L:null}),w:e.kg,r:t&&t.why!=='nowy'&&e.kg<t.w?t.r:lo||1,why:'reczny',jak:0}}
function mkEx(name,n,reps,e){  
  const{lo,hi}=range(reps),t=e?cel(e):hi>0?nextT(name,lo,hi):null;
  return{name,goal:goalTxt(n,reps),reps:String(reps),...(e&&e.ss?{ss:e.ss}:{}),...(t?{note:'Cel na dziś: '+tgo(name,t)+', '+whyT(t),tw:t.w,tr:t.r,why:t.why,...(t.jak?{jak:1}:{})}:{}),
    sets:[...Array(n)].map(()=>({w:t&&t.w>0?kg(t.w):'',r:t?(t.why==='nowy'?'':t.r):(lo||''),done:false}))}}  
const exNote=n=>((S.settings.exn||{})[nz(n)]||'');  
const restDef=n=>MAIN.test(n)?S.settings.restM||150:S.settings.rest||90;  
const restFor=n=>{const x=(S.settings.rx||{})[nz(n)];return x>0?x:restDef(n)};  
const exReps=e=>e.reps||String(e.goal||'').split('×')[1]||'';  
const ALT=[[/^(?!Brzuszki|Wiosłowanie).*na ławce/,['Wyciskanie hantli na ławce','Wyciskanie sztangi na skosie','Wyciskanie hantli na skosie','Pompki na poręczach','Rozpiętki na maszynie']],
  [/^(?!Uginanie|Rozpiętki).*skosie/,['Wyciskanie hantli na skosie','Wyciskanie sztangi na skosie','Wyciskanie hantli na ławce','Rozpiętki na bramie']],
  [/OHP|hantli siedząc|Arnolda|Landmine/,['Wyciskanie hantli siedząc','Wyciskanie Arnolda','Landmine press','Wyciskanie żołnierskie (OHP)']],
  [/Przysiad|suwnic|Prostowanie nóg/,['Wypychanie na suwnicy','Przysiad bułgarski','Przysiad ze sztangą','Prostowanie nóg siedząc']],
  [/Martwy|Hip thrust|Uginanie nóg/,['Martwy ciąg rumuński','Hip thrust','Uginanie nóg leżąc','Martwy ciąg']],
  [/Wiosłowanie(?! do brody)/,['Wiosłowanie hantlem','Wiosłowanie na wyciągu dolnym','Wiosłowanie na maszynie','Wiosłowanie T-sztangą','Wiosłowanie sztangą']],
  [/Podciąganie|Ściąganie/,['Ściąganie drążka wyciągu','Podciąganie chwytem neutralnym','Ściąganie drążka wąsko','Podciąganie na drążku']],
  [/Wznosy|Face pull|Odwrotne/,['Wznosy bokiem','Wznosy bokiem na wyciągu','Face pull','Odwrotne rozpiętki na wyciągu']],
  [/Prostowanie ramion|francuskie|poręczach/,['Prostowanie ramion na wyciągu','Prostowanie ramion z linkami','Prostowanie ramion nad głową','Wyciskanie francuskie','Pompki na poręczach']],
  [/^Rozpiętki/,['Rozpiętki na maszynie','Rozpiętki na bramie','Rozpiętki z hantlami','Rozpiętki z hantlami na skosie']],
  [/Wykroki|Zakroki|Wejścia/,['Przysiad bułgarski','Wykroki z hantlami','Zakroki z hantlami','Wejścia na skrzynię z hantlami']],
  [/Wspięcia/,['Wspięcia na palce','Wspięcia na palce siedząc','Wspięcia na palce na suwnicy']],
  [/Uginanie (ramion|hantli|na mod)|młotkowe/,['Uginanie ramion ze sztangą','Uginanie ramion z hantlami','Uginanie młotkowe','Uginanie na modlitewniku']]];
const alts=n=>{const o=new Set;for(const[re,l]of ALT)if(re.test(n))l.forEach(x=>o.add(x));o.delete(n);return[...o].slice(0,8)};
const SEK=/\d\s*s$/i,naS=n=>/^(plank|desk[ai](?![a-ząćęłńóśźż]))/i.test(n)||Object.values(S.routines).some(p=>(p.ex||[]).some(e=>SEK.test(e.reps)&&same(e.name,n)));  
const sekK=r=>r<30?2:5;  
const jp=n=>naS(n)?'s':'powt.';
const tg=(n,w,rp)=>((w>0?(BWX.test(n)?'+':'')+kg(w)+' kg':'masa ciała')+' × '+rp+(rp>0&&naS(n)?' s':'')).replace(/ /g,'\u00a0'),tgs=(n,w,rp)=>(w>0?(BWX.test(n)?'+':'')+kg(w)+' × '+rp:rp+' '+jp(n)).replace(/ /g,'\u00a0');
const AMR='ile dasz radę',tgo=(n,o)=>tg(n,o.w,o.why==='nowy'?AMR:o.r),tgso=(n,o)=>o.why==='nowy'||!(o.r>0)?((BWX.test(n)?'+':'')+kg(o.w)+' kg').replace(/ /g,'\u00a0'):tgs(n,o.w,o.r);
function lastSets(name,skip){for(const w of wsorted()){if(w.id===skip||!w.end)continue;const e=w.ex.find(e=>same(e.name,name));if(e){const d=e.sets.filter(s=>s.done);if(d.length)return d}}return null}
function best(name,skip){let b=0;for(const w of Object.values(S.workouts)){if(w.id===skip)continue;for(const e of w.ex)if(same(e.name,name))for(const s of e.sets)if(s.done&&!s.p)b=Math.max(b,e1(num(s.w),num(s.r)))}return b}
const CARDIO=['Basen','Bieganie','Rower','Spacer','Inne cardio'];
const cardios=()=>Object.values(S.workouts).filter(w=>w.kind==='cardio');
const cdist=w=>w.m?(w.name==='Basen'?r(w.m)+'\u00a0m':d1(w.m/1000)+'\u00a0km'):'';
function cHabit(){  
  const c={},n={};for(const w of cardios().sort((a,b)=>a.start-b.start))if(w.date>=shift(today(),-42)){const d=pd(w.date).getDay();c[d]=(c[d]||0)+1;n[d]=w.name}
  const b=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];return b?{d:+b[0],name:n[b[0]],ile:b[1]}:null}
const doneWk=name=>Object.values(S.workouts).some(w=>w.end&&w.date>=monday()&&same(w.name,name));
const tuz=(name,d)=>{const R=Object.values(S.routines).filter(x=>same(x.name,name)),W=Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date<=d&&same(w.name,name)).map(w=>w.date).sort(),e=W[W.length-1],pn=shift(d,-((pd(d).getDay()+6)%7));  
  if(e===d)return true;if(!e||R.length>1||e<shift(d,-3)&&e<pn)return false;if(e===shift(d,-1))return true;
  const c=(R[0]||{}).c,byl=c?c<=shift(d,-7):W.length>1;return!byl||W.some(x=>x<e&&(x>=shift(d,-10)||x>=shift(pn,-7)))};
const zamiana=(w,x)=>Object.values(S.routines).some(y=>{if(y.d==null||y.d===x.d||!same(y.name,w.name))return false;const t=shift(monday(),(y.d+6)%7);return t<w.date||tuz(y.name,t)});
const PRZ=7;
const daty=()=>Object.values(S.workouts).filter(w=>w.end&&!w.kind).map(w=>w.date).sort();
const dluga=(a,b)=>{const n=a?dniM(a,b):0;if(n<PRZ)return false;const D=new Set(Object.values(S.routines).filter(x=>x.d!=null).map(x=>x.d));let k=0;for(let i=1;i<n&&k<2;i++)if(D.has(pd(shift(a,i)).getDay()))k++;return k>1||!D.size};
const wPrzerwie=d=>{const D=daty();return dluga(D.filter(x=>x<=d).pop(),D.find(x=>x>d)||today())};  
const poPrz=d=>dluga(daty().filter(x=>x<d).pop(),d),trwaPrz=()=>dluga(daty().pop(),today());  
function minione(){  
  const p=(new Date().getDay()+6)%7,m=monday(),g=Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date>=m);
  return Object.values(S.routines).filter(x=>x.d!=null&&!(x.c>=m)&&(x.d+6)%7<p&&!g.some(w=>same(w.name,x.name)||w.date===shift(m,(x.d+6)%7)&&!zamiana(w,x))&&!tuz(x.name,shift(m,(x.d+6)%7))).sort((a,b)=>(b.d+6)%7-(a.d+6)%7||(a.o||0)-(b.o||0))}
const missed=()=>minione().filter(x=>!wPrzerwie(shift(monday(),(x.d+6)%7)));  
function nextPlan(){  
  const now=new Date().getDay(),t=today(),R=Object.values(S.routines),W=Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date===t),dz=R.filter(x=>x.d===now&&!tuz(x.name,t)&&!doneWk(x.name)).sort((a,b)=>(a.o||0)-(b.o||0));
  if(dz[0]&&!W.length)return'dziś'+', '+dz[0].name;  
  const zal=now?[...dz.filter(x=>W.every(w=>zamiana(w,x))),...missed()]:[];  
  for(let i=1;i<=7;i++){const d=(now+i)%7,x=R.filter(x=>x.d===d&&!tuz(x.name,shift(t,i))).sort((a,b)=>(a.o||0)-(b.o||0))[0];if(x&&(i===1||!zal.length))return(i===1?'jutro':WDL[d].toLowerCase())+', '+x.name;if(zal.length)return zal[0].name+', do nadrobienia'}return''}
const wkP=x=>x.d==null?9:(x.d+6)%7;
const plany=()=>Object.values(S.routines).sort((x,y)=>wkP(x)-wkP(y)||(x.o||0)-(y.o||0));
function domyslny(rs=plany()){  
  const t=today(),now=new Date().getDay(),ws=Object.values(S.workouts).filter(w=>w.end&&w.date===t),ch=cHabit();
  const dz=rs.find(x=>x.d===now&&!tuz(x.name,t));if(dz)return dz.id;
  if(!ws.length){if(ch&&ch.d===now)return'cardio';const m=(trwaPrz()?minione():missed())[0];if(m)return m.id}
  const za=x=>(x.d-now+6)%7,D=rs.filter(x=>x.d!=null).sort((a,b)=>za(a)-za(b)||(a.o||0)-(b.o||0)),nx=D.find(x=>!tuz(x.name,shift(t,za(x)+1)))||D[0];if(nx)return nx.id;  
  const i=(w=>w?rs.findIndex(x=>same(x.name,w.name)):-1)(wsorted().find(w=>w.end&&!w.kind&&rs.some(x=>same(x.name,w.name))));
  return rs.length?rs[(i+1)%rs.length].id:null}
const TYPO=8;  
function sessions(name){  
  const out=[],o=ld(name),all=[];
  for(const w of wsorted()){if(!w.end)continue;const e=w.ex.find(e=>same(e.name,name)),x=e&&work(e);if(x)all.push({w,e,x})}
  const ws=all.map(a=>a.x.w).sort((a,b)=>a-b),md=ws.length>3&&!BWX.test(name)?ws[ws.length>>1]:0;  
  const typo=s=>md>0&&num(s.w)>0&&(num(s.w)>=md*TYPO||num(s.w)<=md/TYPO);
  for(let{w,e,x}of all){if(x.d.some(typo)){x=work({...e,sets:x.d.filter(s=>!typo(s))});if(!x)continue}
    const g=range(exReps(e));
    out.push({date:w.date,mx:Math.max(...x.d.map(s=>num(s.w))),...(g.hi>0?{lo:g.lo,hi:g.hi}:{}),imp:!!w.imp,w:x.w,r:x.r,rec:o===null?0:Math.max(0,...x.d.filter(s=>num(s.r)<=15).map(s=>e1(num(s.w)+o,num(s.r)))),
      ...(e.tr!=null?{tw:e.tw,tr:e.tr,why:e.why,miss:e.why!=='poprz'&&(!hitT(x,e,o)||sily(w,name))}:{}),...(sily(w,name)?{zs:1}:{})})}
  return out;
}
const zPlanu=w=>w.ex.flatMap(e=>e.sets.filter(s=>!s.done&&num(s.r)>0&&!badNum(s.r,600)&&!badNum(s.w,999)&&!noKg(e.name,s.w)).map(s=>({e,s})));
function dopis(name,lo,hi){  
  for(const w of wsorted()){if(!w.end)continue;const e=w.ex.find(e=>same(e.name,name));if(!e)continue;const g=range(exReps(e));if(lo!=null&&g.hi>0&&(g.lo!==lo||g.hi!==hi))continue;
    if(work(e))return null;const x=work(e,true);if(x)return{date:w.date,w:e.tr!=null?e.tw:x.w,r:e.tr!=null?e.tr:x.r,why:e.why||'powt',mx:x.w}}
  return null}
function work(e,p=false){  
  const d=e.sets.filter(s=>s.done&&!!s.p===p&&num(s.r)>0&&!noKg(e.name,s.w));if(!d.length)return null;
  const mx=Math.max(...d.map(s=>num(s.w))),wk=d.filter(s=>num(s.w)>=mx-Math.abs(mx)*.1),cnt={};wk.forEach(s=>{const k=num(s.w);cnt[k]=(cnt[k]||0)+1});
  const w=+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]||b-a)[0];return{d,w,r:Math.min(...wk.filter(s=>num(s.w)===w).map(s=>num(s.r)))}}
function oddW(name,w,tw=0){const mx=Math.max(0,...sessions(name).map(s=>s.mx),num(tw)),o=BWX.test(name)?bw()||70:0;
  return mx>0&&w-mx>=10&&w+o>1.5*(mx+o)?mx:0}
const hitT=(x,e,o)=>{const a=x.w+(o||0)>0,b=e.tw+(o||0)>0;if(a!==b)return a;  
  const sc=(w,r)=>w+(o||0)>0?e1(w+(o||0),r):r;return sc(x.w,x.r)>=sc(e.tw,e.tr)-1e-6};  
function adv(st,lo,hi,step,rec,main,o=0,nw=false,nm=''){  
  const sek=naS(nm),wyzej=sek?Math.min(st.r+sekK(st.r),Math.max(hi,st.r+1)):st.r+1,big=bigStep(nm,st.w,step),zeSkoku=big||bigStep(nm,st.w-step,step);  
  if(st.r<lo){if(!zeSkoku&&st.w>0&&st.r<(sek?lo*.7:lo-2)){const w=fl(e1(st.w+o,st.r)/(1+lo/30)-o,step);if(w>0)return{w,r:lo,why:'zakres'}}  
    return{w:st.w,r:wyzej,why:'powt'}}  
  const e=e1(st.w+o,st.r);
  if(main&&rec&&st.w+o>0&&e1(st.w+o+step,lo)<rec*.9)return{w:st.w+(e<rec*.8?2*step:step),r:Math.min(st.r,hi),why:'odbudowa'};
  if(st.r<hi)return{w:st.w,r:wyzej,why:'powt'};
  if(nw)return{w:0,r:hi,why:'trudniej'};
  if(big)return{w:st.w+step,r:1,why:'nowy'};  
  return{w:st.w+step,r:lo,why:'ciezar'};
}
function nextT(name,lo,hi){  
  const P=dopis(name,lo,hi),h=zHist(name,lo,hi);if(!P||h&&((Date.now()-pd(P.date))/864e5>42||h.why==='poprz'&&dniOd(P.date)>=21))return h;
  const t=h||{L:{date:P.date,w:P.w,r:P.r,rec:0},rec:0,o:ld(name)||0,nw:P.w<=0&&!BWX.test(name),reb:false,hold:holdOn(name),stoi:holdOn(name)||preg()};  
  return{...t,...(t.stoi&&P.w>t.L.w?{w:t.L.w,r:Math.min(Math.max(t.L.r,lo),hi)}:{w:P.w,r:P.r}),why:P.why,jak:1}}
const GRUPA=[/wspięcia|łydk/i,/przysiad|suwnic|wykro|martwy|hip thrust|mostek|dzień dobry|prostowanie (nóg|grzbietu)|uginanie nóg/i,/wiosłowanie(?! do brody)|podciąganie|ściąganie|drążek/i,/uginanie|młotkow/i,/francusk|prostowanie ramion|pompki tyłem/i,/wyciskanie|OHP|pompki|poręcz|dipy|rozpiętki|landmine/i,/wznosy|face pull|narciarz|brody/i,/plank|allahy|unoszenie|zwis/i];
const grupa=n=>GRUPA.findIndex(re=>re.test(n)),dniM=(a,b)=>Math.round((pd(b)-pd(a))/864e5),dniOd=a=>dniM(a,today());
function dziura(name,od,dk){  
  if(dniM(od,dk)<14)return 0;const g=grupa(name),D=[...new Set(Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date>od&&w.date<dk&&w.ex.some(e=>(same(e.name,name)||g>=0&&grupa(e.name)===g)&&e.sets.some(s=>s.done))).map(w=>w.date))].sort();
  let a=od,m=0;for(const d of[...D,dk]){m=Math.max(m,dniM(a,d));a=d}return m}
function zwyklaP(name){  
  const D=[...new Set(Object.values(S.workouts).filter(w=>w.end&&w.ex.some(e=>same(e.name,name)&&e.sets.some(s=>s.done))).map(w=>w.date))].sort().reverse().slice(0,6),G=D.slice(1).map((d,i)=>dniM(d,D[i])).sort((a,b)=>a-b);return G.length>1?G[(G.length-1)>>1]:0}
function lzejszy(w,r,step,o){  
  const c=w+o,x=Math.min(w-step,Math.round((c*.95-o)/step)*step);return w>0&&x>0&&step<=c*.1+1e-9?{w:Math.round(x*100)/100,r}:{w,r:Math.max(1,r-2)}}
function poPrzerwie(name,t,hi){  
  const L=t.L;if(t.why==='przerwa'||t.why==='lzej'||dniOd(L.date)<14)return t;const d=dziura(name,L.date,today());if(d<14||d<=1.5*zwyklaP(name))return t;
  const z={w:L.w,r:Math.min(L.r,hi)},wyzej=['powt','ciezar','odbudowa','nowy'].includes(t.why),pw=t.why==='powrot';  
  if(t.hold)return wyzej||pw||t.why==='znowu'?{...t,...z,why:'trzymaj'}:t;
  if(pw)return{...t,...z,why:'poprz',po:preg()?null:{w:t.w,r:t.r}};  
  if(d>=21&&MAIN.test(name)&&L.why!=='poprz')return{...t,...lzejszy(z.w,z.r,stepFor(name),t.o),why:'poprz',po:preg()?null:z};  
  return wyzej||t.why==='zprz'?{...t,w:L.w,r:Math.min(L.r,hi),why:'postoj'}:t}
function zHist(name,lo,hi){const all=sessions(name),t=all.length?zHist0(name,lo,hi,all):null;return t&&poPrzerwie(name,t,hi)}
function zHist0(name,lo,hi,all){  
  const old=s=>(Date.now()-pd(s.date))/864e5>42,own=all.filter(s=>s.hi==null||(s.lo===lo&&s.hi===hi)),ss=own.length&&!old(own[0])?own:all;  
  const rf=(S.settings.rf||{})[nz(name)],step=stepFor(name),main=MAIN.test(name),rec=Math.max(0,...all.filter(s=>!rf||s.date>=rf).map(s=>s.rec)),L=ss[0],o=ld(name)||0,nw=L.w<=0&&!BWX.test(name),bl=ss.slice(0,4).findIndex(s=>s.miss||s.why==='lzej'),reb=main&&bl<0,hold=holdOn(name),stoi=hold||preg(),base={rec,L,o,nw,rf,reb,od:bl<0?0:4-bl,hold,stoi},mniej=r=>Math.max(1,naS(name)?Math.floor(r*.9):r-2);  
  const lighter=s=>bigStep(name,s.w,step)?{w:s.w,r:mniej(Math.min(s.r,hi))}:(w=>s.w>0?{w,r:w>0?lo:Math.min(s.r,hi)}:{w:0,r:mniej(Math.min(s.r,hi))})(fl((s.w+o)*.9-o,step));  
  if(old(L)){const t=lighter(L),B=ss.slice(0,8).find(s=>s.why==='przerwa');  
    return{...(B&&!B.miss&&B.w>t.w&&B.w<=L.w&&(Date.now()-pd(L.date))/864e5<=120?{w:B.w,r:B.w<L.w?lo:Math.min(lo,L.r)}:t),why:'przerwa',...base}}
  const lz=i=>{while(ss[i]&&ss[i].why==='znowu')i++;return!!ss[i]&&ss[i].why==='lzej'};  
  const wroc=(again,P=ss.find((s,i)=>!lz(i))||L)=>({w:again&&P.w>step&&!bigStep(name,P.w,step)?P.w-step:P.w,r:Math.min(Math.max(P.r,lo-2,1),hi),why:'powrot'});
  if(lz(0)&&!L.zs&&!(L.miss&&L.r<L.tr)){const t=wroc(ss.slice(1,8).some(s=>s.why==='lzej'));  
    if(L.w<=t.w)return{...t,...base}}  
  if(L.why==='poprz'&&!L.zs&&!hold&&!preg()&&hitT(L,L,o)){const P=ss.find((s,i)=>s.why!=='poprz'&&!lz(i));  
    if(P&&!hitT(L,{tw:P.w,tr:Math.min(P.r,hi)},o))return{w:P.w,r:Math.min(P.r,hi),why:'zprz',...base}}
  const miss=(a,b)=>!a||a.why==='lzej'||a.why==='poprz'?false:a.zs?true:a.tr!=null?a.miss:!a.imp&&!!b&&!b.imp&&b.tr==null&&dziura(name,b.date,a.date)<14&&(t=>a.w<t.w||(a.w===t.w&&a.r<Math.min(t.r,b.r+1)))(adv({w:b.w,r:Math.min(b.r,hi)},lo,hi,step,rec,false,o,nw,name));  
  if(miss(ss[0],ss[1])&&miss(ss[1],ss[2]))return main?{...lighter(L),why:'lzej',po:wroc(ss.slice(0,7).some(s=>s.why==='lzej')),...base}:{w:L.w,r:Math.min(L.r,hi),why:'jakost',...base};  
  const keep=t=>stoi&&t.w>L.w?{w:L.w,r:Math.min(Math.max(L.r,lo),hi),why:hold?'trzymaj':'ciaza'}:t;
  if(L.miss)return{...keep(L.why==='nowy'?{w:L.tw,r:1,why:'nowy'}:{w:L.tw,r:L.tr,why:'znowu'}),...(lz(0)&&{po:wroc(true)}),...base};  
  if(L.zs)return{...keep({w:L.w,r:Math.min(L.r,hi)}),why:'znowu',...(lz(0)&&{po:wroc(true)}),...base};  
  return{...keep(adv({w:L.w,r:Math.min(L.r,hi)},lo,hi,step,rec,reb&&!hold,o,nw,name)),...base};  
}
function plan12(name,lo,hi){  
  const t=nextT(name,lo,hi);if(!t)return null;const step=stepFor(name),main=MAIN.test(name),out=[{w:t.w,r:t.r,why:t.why}];let st=out[0];
  for(let i=1;i<12;i++){if(st.why==='nowy'||st.why==='dalej'){st={w:st.w,r:0,why:'dalej'};out.push(st);continue}
    const wr=i===1&&t.po,nx=wr?{why:'zprz',...t.po}:adv(st,lo,hi,step,t.rec,!t.hold&&(main&&i>=(t.why==='lzej'?5:t.od||0)),t.o,t.nw,name);st=!wr&&t.stoi&&nx.w>st.w?{w:st.w,r:Math.min(Math.max(st.r,lo),hi),why:t.hold?'trzymaj':'ciaza'}:nx;out.push(st)}  
  return{...t,out};
}
const preg=()=>((S.settings&&S.settings.prof)||{}).preg===1;  
const WHYS={powt:'trochę dłużej',ciezar:'pełny czas, więc więcej kilogramów',nowy:'nowy ciężar to duży skok, więc każdy wynik jest dobry, a potem co tydzień trochę dłużej',zakres:'ciężar przeliczony na czas z planu',trudniej:'górna granica, więc zrób trudniejszą wersję'};  
const sekT=n=>pl(n,'sekundę','sekundy','sekund');
const whyT=(t,n='')=>{if(t.jak)return WHY.jak;if(!naS(n))return WHY[t.why];const d=t.why==='powt'&&t.L?t.r-t.L.r:0;return d>0?'o '+sekT(d)+' dłużej':WHYS[t.why]||WHY[t.why]};
const WHY={jak:'ostatnio serie dopisane z planu, więc ten sam cel',reczny:'ciężar ustawiony przez Ciebie',ciaza:'w ciąży ten sam ciężar, bez automatycznego dokładania',trzymaj:'trzymasz ciężar (menu ⋯ ćwiczenia), więc bez dokładania kilogramów',odbudowa:'wracasz do formy, więc więcej kilogramów',powt:'o jedno powtórzenie więcej',ciezar:'komplet powtórzeń, więc więcej kilogramów',nowy:'nowy ciężar to duży skok, więc każdy wynik jest dobry, a potem co tydzień o jedno powtórzenie więcej',lzej:'dwa razy z rzędu bez celu, więc lżejszy tydzień',jakost:'dwa razy nie wyszło, więc cel to ostatni wynik',powrot:'po lżejszym tygodniu wracasz do ciężaru sprzed niego',znowu:'ostatnio nie wyszło, więc ten sam cel',zakres:'ciężar przeliczony na powtórzenia z planu',przerwa:'po dłuższej przerwie zaczynasz lżej',postoj:'po przerwie bez dokładania',poprz:'po przerwie na początek lżej',zprz:'powrót do ciężaru sprzed przerwy',trudniej:'górna granica, więc rób wolniej albo trudniejszą wersję'};
function routineEx(from){  
  const wk=x=>x.d==null?9:from!=null?(x.d-from+7)%7:(x.d+6)%7,seen=new Set,out=[];
  for(const x of Object.values(S.routines).sort((a,b)=>wk(a)-wk(b)||(a.o||0)-(b.o||0)))for(const e of x.ex){const k=e.name.trim().toLowerCase();if(!seen.has(k)){seen.add(k);out.push({...range(e.reps),name:e.name,sets:e.sets,day:x.name})}}
  return out;
}
function week1(name){  
  const t=today(),mon=shift(t,-((new Date().getDay()+6)%7)),ss=sessions(name),P=dopis(name);
  return ss.length&&ss[0].date>=mon||P&&P.date>=mon?shift(mon,7):mon;
}
const trainOnly=()=>!(S.settings.kcal>0)&&!!(Object.keys(S.routines).length||Object.keys(S.workouts).length)&&![...Array(28)].some((_,i)=>day(shift(today(),-i)).items.length);
function regular(go){  
  const t=today(),mon=shift(t,-((new Date().getDay()+6)%7)),start=shift(mon,-21),ws=Object.values(S.workouts).filter(w=>w.end&&!w.kind),cs=cardios(),cw=cs.filter(w=>w.date>=mon&&w.date<=t);
  let k=t,n=0;if(!day(k).items.length)k=shift(k,-1);while(day(k).items.length){n++;k=shift(k,-1)}
  const to=trainOnly(),has=m=>[...ws,...cs].some(w=>w.date>=m&&w.date<shift(m,7));
  if(to){let m=mon;n=0;if(!has(m))m=shift(m,-7);while(has(m)){n++;m=shift(m,-7)}}  
  const wk=ws.filter(w=>w.date>=mon&&w.date<=t).length,plan=Object.values(S.routines).filter(x=>x.d!=null).length;
  const cells=[...Array(28)].map((_,i)=>{const k=shift(start,i),f=day(k).items.length>0,w=ws.some(x=>x.date===k),c=!w&&cs.some(x=>x.date===k);return`<button data-a="idz" data-k="${k}"${k>t&&!f?' disabled':''} class="${[k>t&&!f?'x':'',f?'f':'',w?'w':'',c?'c':'',k===t?'t':''].filter(Boolean).join(' ')}" aria-label="${dlugo(k)}${f?', jedzenie':''}${w?', trening':c?', cardio':''}">${pd(k).getDate()}</button>`}).join('');
  const ser=n?[n,to?pl(n,'tydzień','tygodnie','tygodni').replace(/^\d+\s/,'')+' z rzędu z treningiem':(n===1?'dzień':'dni')+' wpisów z rzędu']:0,  
    tr=n||wk||cw.length?[wk+(plan?' / '+plan:''),(plan?plan===1?'treningu':'treningów':pl(wk,'trening','treningi','treningów').replace(/^\d+\s/,''))+' w tym tygodniu'+(cw.length?', i '+cw.length+'\u00a0×\u00a0'+(cw.every(x=>x.name==='Basen')?'basen':'cardio'):'')]:0,K=[ser,tr].filter(Boolean);
  return`<div class="sec"><div class="sh"><h2>Regularność</h2></div><div class="card"><button class="stat" data-a="tydz" aria-label="Podsumowanie tygodnia${K.map(([a,b])=>'. '+(a+'').replace('/','z')+' '+b).join('')}">${go}${K.map(([a,b])=>`<div><b class="num">${a}</b><span>${b}</span></div>`).join('')||'<span style="margin:3px 0;grid-column:1/3">Podsumowanie tygodnia</span>'}</button><div class="cal">${['Pn','Wt','Śr','Cz','Pt','So','Nd'].map(x=>`<span>${x}</span>`).join('')}${cells}</div><div class="cap">${to?'Gruba obwódka to trening, przerywana to basen albo cardio.':'Pełny: jedzenie. Gruba obwódka: trening. Przerywana: cardio.'}</div></div></div>`;
}
$13EXLIB=EXLIB,$13PACKS=PACKS,$13PACKO=PACKO,$13packD=packD,$13WD=WD,$13WDL=WDL,$13WDG=WDG,$13STEP=STEP,$13range=range,$13goalTxt=goalTxt,$13STEPS=STEPS,$13stepDef=stepDef,$13stepFor=stepFor,$13MAIN=MAIN,$13fl=fl,$13kg=kg,$13BWX=BWX,$13LOADED=LOADED,$13sedzR=sedzR,$13noKg=noKg,$13BIG=BIG,$13bigStep=bigStep,$13holdOn=holdOn,$13bw=bw,$13ld=ld,$13BAR=BAR,$13NOBAR=NOBAR,$13PLATES=PLATES,$13plates=plates,$13warm=warm,$13kdOf=kdOf,$13cel=cel,$13mkEx=mkEx,$13exNote=exNote,$13restDef=restDef,$13restFor=restFor,$13exReps=exReps,$13ALT=ALT,$13alts=alts,$13sekK=sekK,$13jp=jp,$13tg=tg,$13tgs=tgs,$13AMR=AMR,$13tgo=tgo,$13tgso=tgso,$13lastSets=lastSets,$13best=best,$13CARDIO=CARDIO,$13cardios=cardios,$13cdist=cdist,$13cHabit=cHabit,$13doneWk=doneWk,$13tuz=tuz,$13PRZ=PRZ,$13poPrz=poPrz,$13trwaPrz=trwaPrz,$13missed=missed,$13nextPlan=nextPlan,$13wkP=wkP,$13plany=plany,$13domyslny=domyslny,$13sessions=sessions,$13zPlanu=zPlanu,$13dopis=dopis,$13work=work,$13oddW=oddW,$13hitT=hitT,$13adv=adv,$13nextT=nextT,$13plan12=plan12,$13sekT=sekT,$13whyT=whyT,$13WHY=WHY,$13routineEx=routineEx,$13week1=week1,$13trainOnly=trainOnly,$13regular=regular})();
// core/nauka.js
let $14KROKI,$14przerwy,$14nowaPrzerwa,$14nowyKrok,$14ucz,$14cofnijNauke;
(()=>{const num=$0num,nz=$0nz,same=$0same,wsorted=$2wsorted,MAIN=$13MAIN,exReps=$13exReps,range=$13range,restDef=$13restDef,restFor=$13restFor,stepDef=$13stepDef,stepFor=$13stepFor,work=$13work;
const KROKI=[5,2.5,2,1.25,1];
const ILE=3,med=L=>{const s=[...L].sort((a,b)=>a-b),i=s.length>>1;return s.length%2?s[i]:(s[i-1]+s[i])/2};
const stan=(n,co)=>((S.settings.nau||{})[nz(n)]||{})[co]||{};
const ostatnie=(n,co)=>{const od=stan(n,co).t||0;return wsorted().filter(w=>w.end&&!w.kind&&w.end>od).map(w=>({w,e:w.ex.find(e=>same(e.name,n))})).filter(x=>x.e)};
function przerwy(w,n){  
  const L=w.ex.flatMap(e=>e.sets.filter(s=>s.done&&!s.p&&s.t>0).map(s=>({e,s}))).sort((a,b)=>a.s.t-b.s.t),o=[];
  for(let i=1;i<L.length;i++)if(L[i].e===L[i-1].e&&same(L[i].e.name,n)){const d=(L[i].s.t-L[i-1].s.t)/1000-(15+3*Math.min(20,num(L[i].s.r)||0));if(d>=20&&d<=600)o.push(d)}  
  return o}
function nowaPrzerwa(n){  
  if(stan(n,'p').x)return 0;const L=ostatnie(n,'p').map(x=>przerwy(x.w,n)).filter(l=>l.length).slice(0,ILE),c=restFor(n);if(L.length<ILE||L.flat().length<5)return 0;
  const m=L.map(med);if(!(m.every(x=>x>c*1.25)||m.every(x=>x<c*.75)))return 0;
  const v=Math.min(300,Math.max(MAIN.test(n)?90:45,Math.round(med(m)/15)*15));return v===c?0:v}
const na=(w,k)=>Math.abs(w/k-Math.round(w/k))<1e-6;
function nowyKrok(n){  
  if(stan(n,'k').x)return 0;const c=stepFor(n),L=ostatnie(n,'k').map(x=>({e:x.e,x:work(x.e)})).filter(o=>o.x&&o.x.w>0),T=L.slice(0,ILE);if(T.length<ILE)return 0;
  const W=T.map(o=>o.x.w);
  if(W.filter(w=>!na(w,c)).length>1){const k=KROKI.find(k=>W.every(w=>na(w,k)));if(k&&k!==c)return k}
  const wyzej=L.slice(0,12).filter(o=>o.e.tw>0&&o.e.why!=='poprz'&&o.x.w>o.e.tw+1e-6),g=KROKI.find(k=>k>c&&L.slice(0,12).every(o=>na(o.x.w,k)));  
  if(g&&wyzej.filter(o=>!na(o.e.tw,g)).length>1)return g;
  if(T.every(o=>o.e.tw>o.x.w+1e-6&&o.x.w===W[0]&&o.x.r>=range(exReps(o.e)).hi&&range(exReps(o.e)).hi>0))return[...KROKI].reverse().find(k=>k>c&&na(W[0],k))||0;
  return 0}
const wpisz=(pole,n,v,d)=>{const m={...(S.settings[pole]||{})};if(v&&v!==d)m[nz(n)]=v;else delete m[nz(n)];S.settings[pole]=m};
const zapam=(n,co,o)=>{const k=nz(n);S.settings.nau={...(S.settings.nau||{}),[k]:{...((S.settings.nau||{})[k]||{}),[co]:o}}};
function ucz(w){  
  const o=[],byly=new Set;for(const e of w.ex){const n=e.name;if(byly.has(nz(n))||!e.sets.some(s=>s.done&&!s.p))continue;byly.add(nz(n));
    const p=nowaPrzerwa(n);if(p){o.push({n,co:'p',z:restFor(n),na:p});wpisz('rx',n,p,restDef(n));zapam(n,'p',{t:w.end})}
    const k=nowyKrok(n);if(k){o.push({n,co:'k',z:stepFor(n),na:k});wpisz('stp',n,k,stepDef(n));zapam(n,'k',{t:w.end})}}
  return o}
function cofnijNauke(L){  
  for(const{n,co,z}of L){co==='p'?wpisz('rx',n,z,restDef(n)):wpisz('stp',n,z,stepDef(n));zapam(n,co,{x:1})}}
$14KROKI=KROKI,$14przerwy=przerwy,$14nowaPrzerwa=nowaPrzerwa,$14nowyKrok=nowyKrok,$14ucz=ucz,$14cofnijNauke=cofnijNauke})();
// core/pierwszy.js
let $15miejsce,$15pierwszy;
(()=>{const active=$2active,e1=$0e1,nz=$0nz,num=$0num,pd=$0pd,today=$0today,BAR=$13BAR,NOBAR=$13NOBAR,fl=$13fl,ld=$13ld,noKg=$13noKg,range=$13range,sessions=$13sessions,stepFor=$13stepFor,work=$13work;
const TAB=[
  [/bułgarsk.*smith|suwnicy jednonóż/i,3,.5,1],[/przysiad sumo z hantlem/i,3,.35,1],[/przysiad z hantlami|chodzone|zakrok|wejścia na/i,3,.2,1],
  [/rack pull/i,4,1.2,3],[/hip thrust na maszynie/i,4,.8,2],[/jednonóż z hantlem/i,4,.25,1],[/kettlebell swing/i,4,.2,1],[/uginanie nóg stojąc/i,4,.18,1],[/(odwodzenie|odrzut) nogi.*wyciąg/i,4,.08,0],[/odrzut nogi/i,4,.25,0],
  [/prostych nogach/i,4,.7,3],[/skosie.*smith/i,1,.7,2],[/nad głowę.*smith/i,1,.5,2],[/push press/i,1,.65,3],[/przenoszenie hantla/i,1,.25,1],[/wznosy bokiem siedząc/i,1,.09,0],[/wznosy przodem (na|z talerzem)/i,1,.13,0],
  [/jednorącz na wyciągu|ramion na wyciągu jednorącz/i,1,.13,0],[/kickback/i,1,.07,0],[/wyciągu podchwytem/i,1,.3,1],[/francuskie siedząc/i,1,.28,1],
  [/ściąganie drążka jednorącz|na wyciągu jednorącz/i,2,.3,1],[/wiosłowanie hantlami w opadzie/i,2,.3,3],[/wiosłowanie hantlami/i,2,.26,2],[/szrugsy na maszynie/i,2,.8,2],
  [/modlitewniku hantlem|na wyciągu tyłem/i,2,.13,1],[/łamaną/i,2,.34,1],[/spider/i,2,.24,1],
  [/palce siedząc/i,3,.35,0],[/palce/i,3,.55,0],[/wykrok.*hantl|bułgarsk/i,3,.2,1],[/wykrok/i,3,.5,2],[/goblet/i,3,.3,1],[/przysiad.*przodu/i,3,.78,3],[/hack/i,3,.8,2],[/przysiad.*smith/i,3,.9,2],[/przysiad ze sztangą|^przysiad$/i,3,1,3],
  [/suwnic/i,3,1.5,2],[/prostowanie nóg/i,3,.55,1],
  [/rumuńsk.*hantl/i,4,.3,1],[/rumuńsk/i,4,.85,3],[/dzień dobry/i,4,.4,2],[/martwy ciąg/i,4,1.1,3],[/hip thrust/i,4,.9,2],[/uginanie nóg/i,4,.36,1],
  [/ławce.*smith/i,1,.9,2],[/^wyciskanie sztangi na ławce|^ław(a|ka)$/i,1,1,3],[/^wyciskanie sztangi głową/i,1,.95,3],[/^wyciskanie sztangi na skosie/i,1,.8,3],[/^wyciskanie sztangi wąsko/i,1,.82,3],[/OHP|żołniersk|^wyciskanie sztangi siedząc/i,1,.6,3],
  [/^wyciskanie hantli (na ławce|głową)/i,1,.4,3],[/^wyciskanie hantli na skosie/i,1,.35,3],[/^wyciskanie hantli siedząc/i,1,.26,2],[/^wyciskanie (hantli stojąc|Arnolda)/i,1,.22,2],[/nad głowę na maszynie/i,1,.5,2],[/^wyciskanie na maszynie/i,1,.75,2],
  [/odwrotne.*maszyn/i,2,.4,1],[/odwrotne/i,2,.08,0],[/rozpiętki na maszynie/i,1,.55,1],[/rozpiętki/i,1,.15,0],
  [/wznosy bokiem na wyciągu/i,1,.06,0],[/wznosy bokiem na maszynie/i,1,.3,0],[/wznosy (bokiem|przodem)/i,1,.11,0],
  [/francuskie hantlami/i,1,.11,0],[/francuskie/i,1,.34,1],[/ramion nad głową|ramion z linkami/i,1,.32,1],[/prostowanie ramion/i,1,.4,1],
  [/wiosłowanie hantlem/i,2,.38,3],[/wiosłowanie do brody/i,2,.4,1],[/T-sztang/i,2,.6,2],[/wiosłowanie sztangą/i,2,.8,3],[/wiosłowanie/i,2,.8,2],[/ściąganie/i,2,.72,2],[/narciarz/i,2,.3,1],[/face pull/i,2,.26,0],[/podciąganie/i,2,1.1,3],
  [/młotkowe na wyciągu|uginanie ramion na/i,2,.34,1],[/modlitewnik/i,2,.28,1],[/uginanie (ramion ze sztangą|nachwytem)/i,2,.36,1],[/uginanie (hantli na skosie|ramienia)/i,2,.13,1],[/uginanie (ramion|młot)/i,2,.16,1],
];
const DNI=120,gora=r=>r<3;
const miejsce=n=>{const t=TAB.find(x=>x[0].test(n));return t?{ruch:t[1],k:t[2],duze:t[3]}:null};
const med=l=>{const s=[...l].sort((a,b)=>a-b);return s[(s.length-1)>>1]};  
function pierwszy(name,reps){  
  const m=miejsce(name),{lo,hi}=range(reps||'8-12');if(!m||!noKg(name,'')||!(hi>0))return 0;
  const naz=new Map,t=+pd(today()),a=active();
  for(const w of Object.values(S.workouts))if(w.ex&&(w.end?t-pd(w.date)<=DNI*864e5:w===a))for(const e of w.ex)naz.set(nz(e.name),e.name);
  const L=[];for(const n of naz.values()){const x=miejsce(n),o=ld(n);if(!x||o===null||gora(x.ruch)!==gora(m.ruch)||x.duze<m.duze)continue;
    const e=a&&a.ex.find(e=>nz(e.name)===nz(n)),d=e&&work(e),s=sessions(n).filter(q=>t-pd(q.date)<=DNI*864e5).slice(0,3).map(q=>e1(q.w+o,q.r));
    if(d&&d.d)s.push(e1(d.w+o,d.r));const v=Math.max(0,...s);if(v>0)L.push({ruch:x.ruch,s:v/x.k})}
  if(!L.length)return 0;const T=L.filter(x=>x.ruch===m.ruch),st=stepFor(name),w=fl(med((T.length?T:L).map(x=>x.s))*m.k*(T.length?.9:.8)/(1+(lo+hi)/60),st);
  return BAR.test(name)&&!NOBAR.test(name)?Math.max(20,w):Math.max(st,w)}
$15miejsce=miejsce,$15pierwszy=pierwszy})();
// core/rece.js
let $16naReke;
(()=>{const PARA=/hantl(?!em|a\b)|arnold|rozpiętki|wznosy (bokiem|przodem)|młotkow|bułgarsk/i,NIE=/maszyn|sztang|gryf|smith|goblet|modlitewnik|talerz|(młotkow\S*|przodem) na wyciągu/i;
const naReke=n=>PARA.test(n)&&!NIE.test(n);
$16naReke=naReke})();
// core/nazwa-cw.js
let $17HAN,$17SZT,$17WYC,$17MAS,$17SKO,$17N,$17ktore;
(()=>{const nz=$0nz,raz=$0raz,CW=$12CW;
const HAN=/hantl|hantel|hanlt|sztangiel|\bdb\b|dumbbel/,SZT=/sztang(?!iel)|gryf|barbell|laman|\bez\b/,WYC=/wyciag|\blin(k|a|e|y|ie)|\bbram|cable|kabl|sznur/,MAS=/maszyn|machine|atlas|smith|hammer strength/,SKO=/skos|incline|dodatni/;
const N={lawa:'Wyciskanie sztangi na ławce',lawaH:'Wyciskanie hantli na ławce',skos:'Wyciskanie sztangi na skosie',skosH:'Wyciskanie hantli na skosie',dipy:'Pompki na poręczach',brama:'Rozpiętki na bramie',motyl:'Rozpiętki na maszynie',ohp:'Wyciskanie żołnierskie (OHP)',ohpH:'Wyciskanie hantli siedząc',arnold:'Wyciskanie Arnolda',land:'Landmine press',wzn:'Wznosy bokiem',wznW:'Wznosy bokiem na wyciągu',face:'Face pull',tyl:'Odwrotne rozpiętki na wyciągu',
  pod:'Podciąganie na drążku',podN:'Podciąganie chwytem neutralnym',sc:'Ściąganie drążka wyciągu',scW:'Ściąganie drążka wąsko',nar:'Narciarz na wyciągu',wio:'Wiosłowanie sztangą',wioH:'Wiosłowanie hantlem',wioT:'Wiosłowanie T-sztangą',wioW:'Wiosłowanie na wyciągu dolnym',wioM:'Wiosłowanie na maszynie',
  siad:'Przysiad ze sztangą',suw:'Wypychanie na suwnicy',bul:'Przysiad bułgarski',pros:'Prostowanie nóg siedząc',rdl:'Martwy ciąg rumuński',mc:'Martwy ciąg',hip:'Hip thrust',ugi:'Uginanie nóg leżąc',bi:'Uginanie ramion ze sztangą',biH:'Uginanie ramion z hantlami',mlot:'Uginanie młotkowe',biS:'Uginanie hantli na skosie',mod:'Uginanie na modlitewniku',
  tr:'Prostowanie ramion na wyciągu',trL:'Prostowanie ramion z linkami',trG:'Prostowanie ramion nad głową',fr:'Wyciskanie francuskie',all:'Allahy',nogZ:'Unoszenie nóg w zwisie',plank:'Plank',lyd:'Wspięcia na palce'};
const RZAD=[[/(front|przedni\w*).{0,6}(squat|przysiad|siad)|(squat|przysiad|siad)\w* (front|przedni)/,'Przysiad ze sztangą z przodu'],[/goblet/,'Przysiad goblet'],[/\bhac?k\b.{0,3}(przysiad|squat|siad|maszyn)|(przysiad|siad)\w* hac?k|^hac?k$/,'Hack przysiad na maszynie'],[/^(squat|przysiad|siad)\w* (na )?(maszyn\w* )?smi\w*$/,'Przysiad na maszynie Smitha'],
  [/(martw\w*|deadlift|\bmc\b).{0,8}sumo|sumo.{0,3}deadlift/,'Martwy ciąg sumo'],[/(martw\w*|deadlift).{0,8}(trap|hex)|(trap|hex).?bar/,'Martwy ciąg z trap barem'],[/rack ?pull/,'Rack pull'],[/^(good ?morning|dzien dobry)s?$/,'Dzień dobry ze sztangą'],
  [/wykrok\w* chodz|walking lunge/,'Wykroki chodzone z hantlami'],[/(zakrok|reverse lunge)\w*( z hantl\w*)?$/,'Zakroki z hantlami'],[/step.?up|wchodzeni\w* na (skrzyn|lawk)|wejsci\w* na lawk/,'Wejścia na skrzynię z hantlami'],
  [/^(pompk\w*|pompek|push.?up\w*)$/,'Pompki'],[/pompk\w* (tylem|w podporze tylem)/,'Pompki tyłem'],[/austral|invert\w* row|body.?row/,'Podciąganie australijskie'],
  [/^(?!.*\bgum).*(odwodz\w*|abduc\w*).{0,8}(nog|ud|bioder|maszyn)|^(odwodziciel\w*|abduc\w*)$/,'Odwodzenie nóg na maszynie'],[/^(?!.*\bgum).*(przywodz\w*|adduc\w*).{0,8}(nog|ud|bioder|maszyn)|^(przywodziciel\w*|adduc\w*)$/,'Przywodzenie nóg na maszynie'],[/(kickback|odrzut\w*|wykop\w*) .*(nog|posladk|noz)/,'Odrzut nogi w tył na wyciągu'],[/(glute bridge|^mostek|^mostki)/,'Mostek biodrowy'],[/kettl\w* swing|^swing\w*/,'Kettlebell swing'],
  [/^brzuszk\w*$|^(zwykl\w* )?(crunch\w*|spiec\w*( brzucha)?)$/,'Brzuszki'],[/side plank|(plank|desk)\w* (bok|bocz)\w*|(bocz\w*|bokiem) (plank|desk)/,'Plank bokiem'],[/ab ?wheel|(kolk|kolec)\w* do brzuch|rollout/,'Kółko do brzucha'],[/russian|ruski\w* skret/,'Russian twist'],[/pallof/,'Pallof press'],[/dead ?bug|martw\w* robak/,'Dead bug'],
  [/push ?pres/,'Push press'],[/pull ?over|przenosz\w* hantl/,'Przenoszenie hantla za głowę'],[/spider/,'Spider curl'],[/bayes/,'Uginanie ramion na wyciągu tyłem'],[/diament\w* pomp/,'Pompki diamentowe'],[/(lawk\w*|law[aey]|wyciskani\w*) wask/,'Wyciskanie sztangi wąsko']];
const CALE=raz(()=>new Map(CW.map(n=>[slowa(n),n])));function slowa(n){return nz(n).replace(/[^a-z0-9-]+/g,' ').trim()}
function ktore(t){const c=CALE().get(slowa(t));if(c)return{n:c,sure:true,alt:[]};const o=glowne(t);if(o)return o;const x=t.split(' ').length<8&&RZAD.find(q=>q[0].test(t));return x?{n:x[1],sure:true,alt:[]}:null}
function glowne(t){  
  const h=re=>re.test(t),y=(k,...alt)=>({n:N[k],sure:!alt.length,alt:alt.map(a=>N[a])});
  if(h(/face|fejs|fej?s ?pul|przyciag.*(twarz|uszu)/))return y('face');
  if(h(/rolowani|roller|rozciagani|stretching|masaz/))return null;  
  if(h(/plank|desk[aie]/)){if(!h(/bok|bocz|side/))return y('plank');if(!h(/wznos|unos|unies/))return null}  
  if(h(/all?a(h|ch)|cable crunch|(brzuch|spiec|sklon).*(wyciag|lin[ka])/))return y('all');
  if(h(/lydk|lydecz|wspiec|calf/)&&!h(/oslo/))return y('lyd');
  if(h(/(unosz|unies|wznos|podnosz|przyciag|podciag).{0,14}(nog|kolan)|toes.to.bar|leg raise|nog\w* w zwis/))return h(/lez|mat[aiy]|podlod|lezen|\bbok|w tyl|do tylu/)?null:y('nogZ');
  if(h(/hip.?(th?r|frost|trast)|wypychan\w* bioder/))return y('hip');
  if(h(/\brdl|rumun|romanian|stiff|prost\w* nog|er de el/)&&!h(/prostow|wyprost/))return y('rdl');
  if(h(/martw|deadlift|\bmc\b|\bdl\b/))return h(/sumo|trap|hex|jednonoz|robak/)?null:y('mc');
  if(h(/bulgar/))return y('bul');
  if(h(/wykrok|zakrok|lunge|step.?up|burpe|pistol|wyskok|good ?morn|dzien dobry/))return null;
  if(h(/suwnic|leg ?pres|(wycisk|wypych).{0,8} platform|wypychan\w* nog|wyciskan\w* nog/)&&!h(/hak|hack|ugin/))return y('suw');
  if(h(/przysiad|\bsiad|squat|\batg\b/))return h(/front|przedn|goblet|hac?k|bez (ciez|obc)|sumo|smith|overhead|zercher|hantl|kett?l|kulk|box|skrzyn|glebok|masa ciala|gum|scian/)?null:y('siad');
  if(h(/(prostow|wyprost|extens).{0,16}(nog|kolan|ud)|leg ext|czworo?gl|czworec|czworki|^wyprosty$|wyprosty? siedz/)&&!h(/ramion|lokc/))return y('pros');
  if(h(/(ugin|zgin|ugiec|curl).{0,14}(nog|kolan)|leg curl|dwugl\w* (ud|nog)|dwojecz|dwojki|(ugin|zgin)\w* (lez|siedz)\w*$|zginacz/))return y('ugi');
  if(h(/dwuglow/))return h(/ramien|ramion/)?y('bi','biH'):y('ugi','bi');
  if(h(/odwodz\w* (ramion|ramien|rak|rek)/)&&WYC.test(t))return y('wznW','tyl');if(h(/przyciag\w* lin/))return y('wioW','sc');if(h(/bayes/))return null;
  if(h(/przywodz|odwodz|abduc|adduc|szrug|shrug|kaptur|muscle.?up|musl|podciagan\w* (sztang|hantl)|do brody|wzdluz|austral|kickback/))return null;
  if(h(/podciag|pull.?up|chin.?up|^drazek|pullap|negatyw|(nach|podch)wyt\w* (na|przy) drazk/))return h(/neutral|mlotkow/)?y('podN'):y('pod');
  if(h(/narciarz|straight.arm|sciag.{0,20}prost\w* (rek|rec|ram)/)||h(/pull.?over|przenosz/)&&!HAN.test(t)&&WYC.test(t))return y('nar');
  if(h(/pull.?over|przenosz/))return null;
  if(h(/arnold/))return y('arnold');if(h(/landmin|polsztang/))return y('land');
  if(h(/(odwr[oa]\w*|reverse).{0,14}(rozpiet|motyl|butterf|fly|pec)|rozpiet.{0,16}(tyl|opad)|tyl\w*.{0,8}(bark|nar|akton)|rear delt|(wznos|unosz).{0,24}(opad|tyl|pochyl)/))return HAN.test(t)||MAS.test(t)||h(/motyl|butterf|pec|opad|pochyl/)?null:WYC.test(t)?y('tyl'):y('tyl','face');
  if(h(/francu|francus|skull|czolow|french/))return y('fr');
  if(h(/dip[yosa]?\b|dipow|dipach|porecz|szwedzk/))return y('dipy');
  if(h(/pompk|pompek|push.?up/))return null;
  if(h(/wiosl|\brow(ing|y)?\b|pendlay|przyciag.{0,24}(brzuch|dol)|wyciag\w* doln|doln\w* wyciag|\b(t|te).?sztang|\bt.?bar|teownik/)){
    if(h(/odwrot|invert|na podlodze|renegat|gum|kolk[ai]|trx|body.?row/))return null;
    return h(/\b(t|te).?sztang|\bt.?bar|polsztang|teownik/)?y('wioT'):HAN.test(t)||h(/jednorac|jedna rek/)?y('wioH'):MAS.test(t)?y('wioM'):WYC.test(t)||h(/doln|cable/)?y('wioW'):SZT.test(t)||h(/pendlay|opad/)?y('wio'):h(/siedz/)?y('wioW','wioM'):y('wio','wioH','wioW')}
  if(h(/sciag|lat.?pul|pull.?down|puldown|gorn\w* wyciag|wyciag\w* gorn|przyciag.{0,20}(gorn|drazk)/)&&!h(/triceps|lopat/))return h(/wask|trojkat|neutral|v.?bar|close/)?y('scW'):y('sc');
  if(h(/rozpiet/)&&h(/law|skos|plask|lez/)&&!WYC.test(t)&&!MAS.test(t))return null;
  if(h(/rozpiet|\bfly|flies|\bflye|motyl|butter|pec.?(dec|fly)|krzyzow|cross.?over|\bbram/)&&!h(/triceps|bicep/))return h(/motyl|butter|pec/)||MAS.test(t)?y('motyl'):WYC.test(t)||h(/krzyzow|cross/)?y('brama'):HAN.test(t)?null:y('brama','motyl');
  if(h(/warkocz/)||h(/triceps|trice|\btric|prostow\w* (ramion|przedram|rak)/)&&h(/\blin(a|e|y|k)|sznur|rope/))return h(/glow|kark/)?y('trG'):y('trL');
  if(h(/overhead|nad glow|zza glow/)&&h(/tric|extens|prostow/))return y('trG');
  if(h(/^(hantl|sztang)\w* nad glow/))return HAN.test(t)?y('ohpH'):h(/siedz/)?{n:'Wyciskanie sztangi siedząc',sure:true,alt:[]}:y('ohp');  
  if(h(/\bohp|ohape|o ha pe|zolnier|military|over ?head|(wycisk|press).{0,24}(nad glow|bark|ramien|stoj|sprzed)|(nad glow).{0,12}wycisk|bark\w* (sztang|hantl|wycisk)|shoulder pres/)){
    if(h(/push ?pres|kettl|landm/)||MAS.test(t))return null;return HAN.test(t)?y('ohpH'):h(/shoulder/)?y('ohpH','ohp'):y('ohp')}
  if(h(/^lin(ki|ka|y|kami)$/))return y('trL','brama');
  if(h(/^prostow\w* na wyciag/))return y('tr');
  if(h(/triceps|trice|\btric\b|tricow|prostow\w* (ramion|przedram|lokc|rak)|pushdown|push.?down/)){
    if(h(/nad glow|zza glow|zza kark|overhead/))return y('trG');if(h(/wycisk|wask|pomp/)||MAS.test(t))return null;
    return WYC.test(t)||h(/push.?down|prostow/)&&!HAN.test(t)?y('tr'):HAN.test(t)?y('trG','fr'):y('tr','trL','fr')}
  if(h(/modlitew|preacher|scott/))return y('mod');
  if(h(/mlot(ek|k)|hammer/)&&!h(/strength|wycisk|press/))return y('mlot');
  if(h(/\bbic|bajceps|\bugin|ugiec|\bcurl/)){
    if(h(/nadgarst|przedramion nach|nordic/))return null;if(SKO.test(t))return y('biS');if(h(/sznur|neutraln|\blin/)&&WYC.test(t))return y('mlot');if(WYC.test(t)||MAS.test(t))return null;
    return HAN.test(t)||h(/supin|supli|siedz|naprzem/)?y('biH'):SZT.test(t)?y('bi'):y('bi','biH')}
  if(h(/wznos|wzni|unosz|unies|lateral|bokiem|boczn\w* bark|na boki/)){
    if(h(/przod|przed|front|tulow|bioder|tors/))return null;if(h(/bok|boczn|lateral|bark|hantl|ramion|^wzn\w+$/)||WYC.test(t))return MAS.test(t)?null:WYC.test(t)?y('wznW'):y('wzn');return null}
  if(h(/wycisk|(db|incline|dumbbell).*press|press.*(db|incline)|\blaw[aeyc]|\blawk|\blawec|bench|\bklat|\bskos|\bplask|\bskosn/)){
    if(h(/wask|podlo[dg]|floor|ujemn|decline|close|chest pres|hammer|kettl|brzusz|spiec/)||MAS.test(t)||WYC.test(t))return null;
    if(SKO.test(t))return HAN.test(t)?y('skosH'):SZT.test(t)?y('skos'):y('skos','skosH');
    if(HAN.test(t))return h(/siedz/)?y('ohpH'):h(/lawk|lawec|law[aey]|plask|lez|klat|bench/)?y('lawaH'):y('lawaH','skosH','ohpH');
    return h(/law|plask|bench|lez|klat.*(sztang|wycisk)|wycisk.*(klat|sztang)/)?y('lawa'):y('lawa','lawaH','skos')}
  const p=t.match(/^(nog|ud|plec|grzbiet|bark|ramion|brzuch|core|abs|posladk)\w*$/);if(p){const L={nog:['siad','suw','pros'],ud:['siad','suw','pros'],plec:['sc','wio','pod'],grzbiet:['sc','wio','pod'],bark:['ohp','wzn','face'],ramion:['bi','tr'],posladk:['hip','rdl','bul']}[p[1]]||['nogZ','all','plank'];return{n:null,sure:false,alt:L.map(a=>N[a])}}
  return null}
$17HAN=HAN,$17SZT=SZT,$17WYC=WYC,$17MAS=MAS,$17SKO=SKO,$17N=N,$17ktore=ktore})();
// core/miesnie.js
let $18PARTIE,$18partie,$18kod,$18robocze,$18serie,$18tydzien,$18LEZY,$18lezy;
(()=>{const num=$0num,nz=$0nz,pd=$0pd,shift=$0shift,today=$0today,ktore=$17ktore;
const PARTIE=[['klatka','Klatka','K'],['plecy','Plecy','P'],['barki','Barki','B'],['biceps','Biceps','R'],['triceps','Triceps','R'],['czworki','Przód ud','N'],['dwojki','Tył ud','N'],['posladki','Pośladki','N'],['lydki','Łydki','N'],['brzuch','Brzuch','Z']];  
const TAB=[
  [/^(basen|bieg|bieznia|rower|orbitrek|spacer|wioslarz|ergometr|skakank|schody)/,null],
  [/plank|^desk[aei]|allah|brzusz|\bspiecia|crunch|russian|twist|pallof|shoulder tap|dead ?bug|hollow|mountain|nozyc|kolko|ab ?wheel|rollout|skrety tulow|scyzor|przyciaganie kolan|toes to bar|landmine 180|(unoszenie|wznosy|podnoszenie) (nog|kolan)|sit.?up/,'brzuch'],
  [/wspiecia|lydk|calf/,'lydki'],[/przywodz/,'','','N'],[/odwodzenie (nog|ud|bioder)/,'posladki'],
  [/(uginanie|zginanie) nog|nordic|leg curl/,'dwojki'],[/prostowanie nog|leg ext/,'czworki'],
  [/hip thrust|mostek|odrzut nogi|glute|unoszenie bioder/,'posladki','dwojki'],[/swing/,'posladki','dwojki plecy'],
  [/rack pull/,'plecy','posladki dwojki'],[/martwy.*(sumo|trap)/,'posladki','czworki dwojki plecy'],[/martwy|rdl|rumun|dzien dobry|good ?morning/,'dwojki','posladki plecy'],[/prostowanie (grzbietu|tulowia)|superman|wyprosty tulowia/,'plecy','posladki dwojki'],
  [/przysiad|suwnic|bulgar|wykrok|zakrok|wejscia na|squat|lunge|leg press|step.?up|hack|wyciskanie nog|wypychanie nog/,'czworki','posladki'],
  [/do brody|wzdluz tulowia/,'barki','plecy'],[/face ?pull|odwrotne|tyl(u|n\S*)? (bark|akton)/,'barki','plecy'],[/szrug|kaptur|shrug/,'plecy'],[/przenoszenie|pull ?over/,'klatka','plecy'],[/narciarz/,'plecy'],
  [/podciag|sciagan|wioslowan|drazek|pull.?up|chin.?up|pulldown|\brow\b/,'plecy','biceps'],
  [/wznosy|unoszenie (ramion|hantli)|rotacj|lateral/,'barki'],
  [/francus|^prostowanie (ramion|ramienia|przedram)|triceps|kickback|skull|odrzut ram/,'triceps'],[/pompki (tylem|diament)|wyciskanie.* wasko/,'triceps','klatka barki'],
  [/^(front|side) raise|strict press/,'barki'],[/back ?extension/,'plecy','posladki dwojki'],[/knee raise/,'brzuch'],[/press ?down/,'triceps'],[/reverse pec/,'barki','plecy'],  
  [/^uginanie|modlitewnik|mlotk|spider|biceps|curl/,'biceps'],
  [/zolniersk|\bohp\b|nad glowe|arnold|landmine|javelin|push ?press|karku|na barki|(hantli|sztangi) (siedzac|stojac)|shoulder press/,'barki','triceps'],
  [/rozpietki|motyl|butterfly|krzyzowan|\bfly\b/,'klatka'],[/porecz|\bdip/,'klatka','triceps barki','KR'],[/wyciskanie|pompki|lawk|\blawa|bench|push.?up/,'klatka','triceps barki'],
];
const szuk=k=>TAB.find(x=>x[0].test(k)),pam=new Map;
function partie(nazwa){  
  const k=nz(nazwa).trim();if(pam.has(k))return pam.get(k);
  let x=szuk(k);if(!x){const o=ktore(k);if(o&&o.n&&o.sure)x=szuk(nz(o.n))}  
  const o=!x||x[1]===null?null:{g:x[1],p:x[2]?x[2].split(' ').filter(Boolean):[],k:x[3]||(PARTIE.find(q=>q[0]===x[1])||[])[2]};if(pam.size>999)pam.clear();pam.set(k,o);return o}
const kod=n=>{const m=partie(n);if(!m)return'';const p=m.g==='plecy'||m.g==='biceps'||m.g==='barki'&&m.p.includes('plecy');return m.k+(/[NZ]/.test(m.k)?'':p?'p':'g')};

const ROZ=.75,DOC=/podciag|porecz|dip/;
function robocze(e){  
  const L=(e.sets||[]).filter(s=>s.done!==false&&num(s.r)>0);if(DOC.test(nz(e.name)))return L.length;
  const mx=Math.max(0,...L.map(s=>num(s.w))),i=L.findIndex(s=>num(s.w)===mx);return L.filter((s,j)=>j>=i||num(s.w)>=mx*ROZ).length}
function serie(w){  
  const o={};if(w.kind||!w.ex)return o;for(const e of w.ex){const m=partie(e.name),n=m&&robocze(e);if(!n)continue;if(m.g)o[m.g]=(o[m.g]||0)+n;for(const p of m.p)o[p]=(o[p]||0)+n/2}return o}
const silowe=do_=>Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date<=do_);
function tydzien(dz=today()){
  const W=silowe(dz);if(!W.length)return[];const od=shift(dz,-6),p1=W.reduce((a,w)=>w.date<a?w.date:a,dz),tyg=Math.max(0,Math.min(4,Math.floor(Math.round((pd(od)-pd(p1))/864e5)/7))),st=shift(od,-7*tyg),T={},P={};
  for(const w of W)if(w.date>=st){const s=serie(w),c=w.date>=od?T:P;for(const k in s)c[k]=(c[k]||0)+s[k]}
  return PARTIE.map(([k,n])=>({k,n,ile:T[k]||0,zw:tyg>1?(P[k]||0)/tyg:null})).filter(x=>x.ile>0||x.zw>0)}

const LEZY={dni:70,razy:5,krotnie:1.75,wiecej:3,max:28,inne:2,wolne:7};
const dni=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
function lezace(W,dz){const D={},o=[],od=shift(dz,-LEZY.dni-LEZY.max),A=[...new Set(W.map(w=>w.date))].filter(d=>d<=dz);
  for(const w of W)if(w.date<=dz&&w.date>=od){const s=serie(w);for(const k in s)if(s[k]>=1)(D[k]??=new Set).add(w.date)}
  for(const[k,n]of PARTIE){const all=[...(D[k]||[])].sort(),ost=all[all.length-1],L=all.filter(d=>d>=shift(ost,-LEZY.dni));if(L.length<LEZY.razy)continue;
    const p=L.slice(1).map((d,i)=>dni(L[i],d)).sort((a,b)=>a-b),zw=p[p.length>>1],ile=dni(ost,dz);
    const T=[ost,...A.filter(d=>d>ost)],bez=T.slice(1).map((d,i)=>dni(T[i],d)).filter(g=>g>=LEZY.wolne&&g>=zw*1.5).reduce((a,g)=>a+g,0),l=ile-bez;  
    if(zw>1&&l>=zw*LEZY.krotnie&&l>=zw+LEZY.wiecej&&ile<=LEZY.max&&T.length>LEZY.inne)o.push({k,n,ile,zw})}
  return o.sort((a,b)=>b.ile/b.zw-a.ile/a.zw)}
function lezy(w){  
  const W=silowe(w.date),pop=[...new Set(W.map(x=>x.date))].filter(d=>d<w.date).sort().pop(),byly=new Set(pop?lezace(W,pop).map(x=>x.k):[]);
  return lezace(W,w.date).find(x=>!byly.has(x.k))||null}
$18PARTIE=PARTIE,$18partie=partie,$18kod=kod,$18robocze=robocze,$18serie=serie,$18tydzien=tydzien,$18LEZY=LEZY,$18lezy=lezy})();
// core/szukaj-cw.js
let $19szukajCw;
(()=>{const nz=$0nz,typoAlts=$8typoAlts,vocab=$8vocab,ktore=$17ktore,partie=$18partie;
const PART={klatka:'klatka klata',plecy:'plecy grzbiet',barki:'barki ramiona',biceps:'biceps rece',triceps:'triceps rece',czworki:'nogi uda czworki przod',dwojki:'nogi uda dwojki tyl',posladki:'nogi posladki tylek',lydki:'nogi lydki',brzuch:'brzuch core abs'};
const SLOWA=[[/^(?!uginanie|wioslow|brzusz).*(lawce|lawk)/,'lawa lawka'],[/^wyciskanie sztangi na lawce/,'lezac plaska bench'],[/porecz/,'dipy'],[/face pull|odwrotne/,'tyl barku'],[/martwy/,'mc'],[/rumunsk/,'rdl'],[/przysiad/,'siady'],[/szrugs/,'kaptury'],[/zolniersk/,'wojskowe nad glowe'],[/^wyciskanie (hantli|sztangi) siedzac/,'nad glowe'],[/drazku|podciag/,'drazek'],[/wioslow/,'wioslo'],[/przywodz/,'nogi uda przywodziciele'],[/odwodz/,'odwodziciele'],[/suwnic/,'leg press'],[/allahy/,'spiecia wyciag'],[/bram|wyciag/,'linki'],[/smith/,'suwnica smitha']];
const pam=new Map,slowa=n=>{let x=pam.get(n);if(!x){const k=nz(n),m=partie(n);x=(k+' '+(m&&PART[m.g]||'')+' '+SLOWA.filter(q=>q[0].test(k)).map(q=>q[1]).join(' ')).split(/[^a-z0-9]+/).filter(Boolean);pam.set(n,x)}return x};
function szukajCw(tekst,nazwy,robione=0){  
  const W=nz(tekst).split(/[^a-z0-9]+/).filter(w=>w&&!/^(na|z|ze|w|do|i)$/.test(w));if(!W.length)return nazwy;
  const pas=F=>{const L=nazwy.filter(n=>{const s=slowa(n);return F.every(f=>f.some(w=>s.some(v=>v.startsWith(w))))}),od=n=>F[0].some(w=>nz(n).startsWith(w))?0:1;return L.sort((a,b)=>od(a)-od(b))},  
    kt=t=>{const o=ktore(t),w=n=>n&&nazwy.find(m=>nz(m)===nz(n));return o?{p:o.sure?w(o.n):null,r:[...(o.sure?[]:[o.n]),...o.alt].map(w).filter(Boolean)}:{p:null,r:[]}},
    zloz=(L,k)=>{const H=new Set(nazwy.slice(0,robione)),O=[...(k.p&&H.has(k.p)?[k.p]:[]),...L.filter(n=>H.has(n)),...(k.p?[k.p]:[]),...L,...k.r];return[...new Set(O)]};
  const odm=w=>w.length>4?[w,w.slice(0,Math.max(4,w.length-(w.length>7?3:w.length>5?2:1)))]:[w];  
  let O=pas(W.map(w=>[w]));if(!O.length)O=pas(W.map(odm));O=zloz(O,kt(nz(tekst).trim()));if(O.length)return O;
  const V=vocab(nazwy.map(n=>slowa(n).join(' '))),F=W.map(w=>nazwy.some(n=>slowa(n).some(v=>v.startsWith(w)))?[w]:[...typoAlts(w,V),...odm(w)]);
  return zloz(pas(F),kt(F.map(f=>f[0]).join(' ')))}
$19szukajCw=szukajCw})();
// core/ostatnie.js
let $20ILE,$20ostatnie,$20dawniej;
(()=>{const same=$0same,today=$0today,shift=$0shift,nz=$0nz,wsorted=$2wsorted,sessions=$13sessions;
const ILE=5;
function ostatnie(name,skip,ile=ILE){  
  const o=[];for(const w of wsorted()){if(w.id===skip||!w.end||w.kind)continue;const sets=w.ex.filter(e=>same(e.name,name)).flatMap(e=>e.sets.filter(s=>s.done));if(sets.length)o.push({date:w.date,sets});if(o.length>=ile)break}return o}

function dawniej(name){const t=today(),rf=(S.settings.rf||{})[nz(name)]||'',L=sessions(name).filter(s=>s.date>=rf),n=L[0];if(!n||n.date<shift(t,-28))return null;
  const wiek=s=>Math.round((new Date(t)-new Date(s.date))/864e5),D=L.filter(s=>wiek(s)>=28&&wiek(s)<=105).sort((a,b)=>Math.abs(wiek(a)-90)-Math.abs(wiek(b)-90))[0];
  return D?{mies:Math.max(1,Math.min(3,Math.round(wiek(D)/30.4))),byl:D,jest:n}:null}
$20ILE=ILE,$20ostatnie=ostatnie,$20dawniej=dawniej})();
// core/plyty.js
let $21kgTxt,$21MIESM,$21shortName,$21prosto,$21label,$21setTxt,$21albums;
(()=>{const raz=$0raz,zPamiecia=$0zPamiecia,MIESD=$0MND,jp=$13jp,CW=$12CW;
const num = x => { const v = parseFloat(String(x ?? '').replace(',', '.')); return isFinite(v) ? v : 0 };
const nz = zPamiecia(s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' '), 2000);
const kgTxt = x => String(Math.round(x * 100) / 100).replace('.', ',');
const DAY = 864e5, days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);
const pl = (n, a, b, c) => n === 1 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c;
const serie = n => `${n} ${pl(n, 'seria', 'serie', 'serii')}`;
const MIESM = ['w styczniu', 'w lutym', 'w marcu', 'w kwietniu', 'w maju', 'w czerwcu', 'w lipcu', 'w sierpniu', 'we wrześniu', 'w październiku', 'w listopadzie', 'w grudniu'];

const NAMES = [
  [/sztangi na ławce/, 'ŁAWKA', 'Ławka'], [/hantli na ławce/, 'ŁAWKA HANTLE', 'Ławka hantlami'],
  [/wyciskanie sztangi na skosie/, 'SKOS SZTANGA', 'Skos sztangą'], [/wyciskanie hantli na skosie/, 'SKOS HANTLE', 'Skos hantlami'],
  [/ohp|żołniersk/, 'OHP', 'OHP', 'sztanga nad głowę, na stojąco'], [/sztangi siedząc/, 'BARKI SZTANGA', 'Sztanga nad głowę siedząc'], [/hantli siedząc/, 'BARKI HANTLE', 'Hantle nad głowę siedząc'],
  [/arnold/, 'ARNOLD', 'Wyciskanie Arnolda'], [/javelin/, 'JAVELIN', 'Javelin press'], [/landmine 180/, 'LANDMINE 180', 'Landmine 180°'], [/landmine/, 'LANDMINE', 'Landmine press'],
  [/odwrotne rozpiętki/, 'TYŁ BARKU', 'Odwrotne rozpiętki'], [/rozpiętki na maszynie/, 'ROZPIĘTKI', 'Rozpiętki na maszynie'], [/rozpiętki na bramie/, 'BRAMA', 'Rozpiętki na bramie'],
  [/poręczach|dipy/, 'DIPY', 'Pompki na poręczach'], [/wznosy bokiem na wyciągu/, 'BOKI WYCIĄG', 'Wznosy bokiem na wyciągu'], [/wznosy bokiem/, 'BOKI', 'Wznosy bokiem'],
  [/ramion nad głową/, 'TRICEPS GÓRA', 'Triceps nad głową'], [/ramion z link/, 'TRICEPS LINKI', 'Triceps na linkach'], [/prostowanie ramion/, 'TRICEPS', 'Triceps na wyciągu'], [/francuskie/, 'FRANCUSKIE', 'Wyciskanie francuskie'],
  [/martwy ciąg rumuński/, 'RUMUŃSKI', 'Martwy ciąg rumuński'], [/martwy ciąg/, 'MARTWY', 'Martwy ciąg'],
  [/podciąganie.*neutraln/, 'DRĄŻEK NEUTRAL', 'Podciąganie neutralnie'], [/podciąganie/, 'DRĄŻEK', 'Podciąganie'],
  [/wiosłowanie sztangą/, 'WIOSŁO SZTANGA', 'Wiosłowanie sztangą'], [/wiosłowanie hantl/, 'WIOSŁO HANTEL', 'Wiosłowanie hantlem'], [/wiosłowanie.*wyciąg/, 'WIOSŁO WYCIĄG', 'Wiosłowanie na wyciągu'],
  [/wiosłowanie t-/, 'WIOSŁO T', 'Wiosłowanie T-sztangą'], [/wiosłowanie.*maszyn/, 'WIOSŁO MASZYNA', 'Wiosłowanie na maszynie'],
  [/ściąganie.*wąsko/, 'ŚCIĄGANIE WĄSKO', 'Ściąganie wąsko'], [/ściąganie/, 'ŚCIĄGANIE', 'Ściąganie drążka'], [/face pull/, 'FACE PULL', 'Face pull'], [/narciarz/, 'NARCIARZ', 'Narciarz na wyciągu'],
  [/uginanie ramion ze sztangą/, 'BICEPS SZTANGA', 'Biceps sztangą'], [/uginanie ramion z hantl/, 'BICEPS HANTLE', 'Biceps hantlami'], [/uginanie hantli na skosie/, 'BICEPS SKOS', 'Biceps na skosie'], [/młotk/, 'MŁOTKI', 'Uginanie młotkowe'], [/modlitew/, 'MODLITEWNIK', 'Uginanie na modlitewniku'],
  [/bułgar/, 'BUŁGARSKI', 'Przysiad bułgarski'], [/przysiad/, 'PRZYSIAD', 'Przysiad'], [/suwnic/, 'SUWNICA', 'Suwnica'], [/hip thrust/, 'HIP THRUST', 'Hip thrust', 'biodra w górę ze sztangą'],
  [/uginanie nóg/, 'DWÓJKI', 'Uginanie nóg'], [/prostowanie nóg/, 'CZWÓRKI', 'Prostowanie nóg'], [/wspięcia/, 'ŁYDKI', 'Wspięcia na palce'],
  [/plank/, 'PLANK', 'Plank'], [/allah/, 'ALLAHY', 'Allahy', 'brzuch: skłony z liną, klęcząc'], [/unoszenie nóg/, 'NOGI W ZWISIE', 'Unoszenie nóg w zwisie'], [/kolan do klatki/, 'KOLANA', 'Przyciąganie kolan'],
  [/russian twist/, 'TWIST', 'Russian twist'], [/pallof/, 'PALLOF', 'Pallof press'], [/shoulder taps/, 'SHOULDER TAPS', 'Shoulder taps'],
];
const nameRow = zPamiecia(n => { const x = nz(n); return NAMES.find(([re]) => re.test(x)) }, 2000);
const FILL = /^(na|z|ze|w|do|i|o|od|przy|the)$/i;
const shortName = name => {
  const k = odmiana(name) ? null : nameRow(name); if (k) return k[1];
  const ws = String(name || '').replace(/\([^)]*\)/g, ' ').trim().split(/\s+/).filter(x => x && !FILL.test(x));
  if (ws.length > 1 && /^wyciskanie$/i.test(ws[0])) ws.shift();
  let o = '';
  for (const w of ws) { if (o && (o + ' ' + w).length > 16) break; o = o ? o + ' ' + w : w }
  if (o.length > 16) o = o.slice(0, 15) + '.';
  return o.toLocaleUpperCase('pl') || 'ĆWICZENIE';
};
const OPIS = new Map(`Wyciskanie sztangi na ławce|leżąc, sztanga w górę znad klatki
Wyciskanie sztangi na skosie|na skośnej ławce, sztanga w górę
Wyciskanie hantli na skosie|na skośnej ławce, hantle w górę
Wyciskanie Arnolda|siedząc, hantle w górę z obrotem dłoni
Wyciskanie francuskie|leżąc, zginasz łokcie, sztanga nad czoło
Rozpiętki na maszynie|siedząc, uchwyty razem przed klatką
Rozpiętki na bramie|stojąc, linki z boków przed klatkę
Wznosy bokiem|hantle w bok, do wysokości barków
Prostowanie ramion na wyciągu|stojąc przy maszynie, drążek w dół
Prostowanie ramion z linkami|stojąc przy maszynie, lina w dół
Face pull|stojąc przy maszynie, lina do twarzy
Martwy ciąg|sztanga z podłogi, plecy proste
Martwy ciąg rumuński|sztanga wzdłuż nóg, biodra w tył
Wiosłowanie sztangą|w pochyleniu, sztanga do brzucha
Wiosłowanie hantlem|z ręką na ławce, hantel do biodra
Wiosłowanie na wyciągu dolnym|siedząc przy maszynie, uchwyt do brzucha
Ściąganie drążka wyciągu|siedząc przy maszynie, drążek do klatki
Podciąganie chwytem neutralnym|na drążku, dłonie naprzeciw siebie
Przysiad bułgarski|tylna stopa na ławce, schodzisz w dół
Wypychanie na suwnicy|siedząc na maszynie, nogami od siebie
Uginanie nóg leżąc|leżąc na brzuchu, pięty do pośladków
Prostowanie nóg siedząc|na maszynie, nogi do wyprostu
Uginanie młotkowe|hantle do barków, kciuki w górze
Uginanie ramion ze sztangą|stojąc, sztanga w górę, zginasz łokcie
Uginanie ramion z hantlami|stojąc, hantle w górę, zginasz łokcie
Przysiad ze sztangą|sztanga na plecach, kucasz i wstajesz
Podciąganie na drążku|wisisz na drążku, broda nad drążek
Pompki na poręczach|na poręczach, na rękach w dół i w górę
Unoszenie nóg w zwisie|wisisz na drążku, nogi w górę
Wspięcia na palce|stojąc na krawędzi, pięty w górę i w dół`.split('\n').map(x => { const [a, b] = x.split('|'); return [nz(a), b] }));
const prosto = n => OPIS.get(nz(n)) || (nameRow(n) || [])[3] || '';
const skrot = n => (nameRow(n) || [])[2], OGOLNE = raz(() => new Set(CW.slice(0, 45).map(skrot))), DALSZE = raz(() => new Set(CW.slice(45).map(nz))), odmiana = n => DALSZE().has(nz(n)) && OGOLNE().has(skrot(n));
const rdz = s => s.toLowerCase().replace(/ą/g, 'a').replace(/ę/g, 'e').split(/[^a-ząćęłńóśźż0-9°-]+/).filter(x => x.length > 2).map(x => x.slice(0, 3));
const label = zPamiecia(n => { const k = odmiana(n) ? null : nameRow(n), p = String(n || 'Ćwiczenie').trim(), w = k && rdz(p); return k && rdz(k[2]).every(x => w.includes(x)) ? k[2] : p }, 2000);

const BWX = /podciąganie|poręczach|dipy/;                        
const CORE = /unoszenie nóg|kolan do klatki|russian twist|shoulder taps|plank/;  
const isBwx = n => BWX.test(nz(n)), isBw = n => isBwx(n) || CORE.test(nz(n));
const MAIN = /na ławce|na skosie|ohp|żołniersk|przysiad ze|martwy|wiosłowanie sztangą|podciąganie|wyciskanie sztangi siedząc/;
const isMain = n => MAIN.test(nz(n)) && !/uginanie|rozpiętki/.test(nz(n));
const BAR = /wyciskanie sztangi na|przysiad ze|martwy|wiosłowanie sztangą/;

function setTxt(name, w, r) {
  w = num(w); r = num(r); const j = jp(name);  
  if (!(w > 0)) return r > 0 ? `${r} ${j}` : '';
  const k = (isBwx(name) ? '+' : '') + kgTxt(w);
  return r > 0 ? `${k} × ${r}${j === 's' ? ' s' : ''}` : `${k} kg`;
}

const LONG = 30;  
const est = (name, s, bw) => {
  if (isBw(name)) return (bw + s.w) * (1 + s.r / 30);
  return s.w > 0 && s.r <= LONG ? s.w * (1 + s.r / 30) : 0;
};

const PUSH = /wyciskanie|rozpiętki|pompki|poręczach|dipy|wznosy bokiem|prostowanie ramion|javelin|landmine press/;
const PULL = /podciąganie|wiosłowanie|ściąganie|face pull|narciarz|odwrotne|uginanie (ramion|hantli|młot|na mod)/;
const LEGS = /przysiad|martwy|suwnic|hip thrust|uginanie nóg|prostowanie nóg|wspięcia/;
const part = n => { n = nz(n); return LEGS.test(n) ? 'nogi' : PULL.test(n) ? 'pull' : PUSH.test(n) ? 'push' : 'inne' };

const DYCH = { 40: 'Cztery dychy', 50: 'Pół setki', 60: 'Sześć dych', 70: 'Siedem dych', 80: 'Osiem dych', 90: 'Dziewięć dych', 100: 'Setka nad głowę' };
const ILE = ['', 'Jedna', 'Dwie', 'Trzy', 'Cztery', 'Pięć', 'Sześć', 'Siedem', 'Osiem'];
const FEM = { 5: ['piątki', 'piątek'], 8: ['ósemki', 'ósemek'], 10: ['dychy', 'dych'], 12: ['dwunastki', 'dwunastek'] };
const PLUS = { 5: 'pięć', 10: 'dziesięć', 15: 'piętnaście', 20: 'dwadzieścia', 25: 'dwadzieścia pięć', 30: 'trzydzieści', 40: 'czterdzieści', 50: 'pięćdziesiąt' };
const TON = ['', 'Tona', 'Dwie tony', 'Trzy tony', 'Cztery tony', 'Pięć ton', 'Sześć ton', 'Siedem ton', 'Osiem ton', 'Dziewięć ton', 'Dziesięć ton', 'Jedenaście ton', 'Dwanaście ton'];
const fem = (n, r) => ILE[n] && FEM[r] ? `${ILE[n]} ${FEM[r][n < 5 ? 0 : 1]}` : null;
const all = (t, f) => t.sets.every(f), count = (t, f) => t.sets.filter(f).length;
const repsTxt = t => t.sets.map(s => s.r).join(', ');
const top = t => setTxt(t.name, t.top.w, t.top.r);
const wLine = t => { const o = t.sets.map(s => s.w).filter((w, i, a) => !i || w !== a[i - 1]).map(kgTxt); return o.length > 1 ? o.slice(0, -1).join(', ') + ' i ' + o.at(-1) : o[0] };
const low = s => /^(OHP|T-)/.test(s) ? s : s[0].toLowerCase() + s.slice(1);

const RULES = [
  c => c.a.nr === 1 && [['Intro'], 'Pierwszy trening w tej dyskografii.'],
  c => c.a.gap >= 28 && [['Powrót', 'Wyjście z podziemia', 'Reaktywacja', 'Drugie wejście'], `Pierwszy trening od ${c.a.gap} dni.`],
  c => c.T.length === 2 && c.only('nogi') && [['Na dwie nogi'], `Dwa ćwiczenia: ${low(c.T[0].label)} ${top(c.T[0])} i ${low(c.T[1].label)} ${top(c.T[1])}.`],
  c => /ławce|przysiad|martwy|na skosie/.test(nz(c.lead.name)) && newMax(c),
  c => {  
    const i = c.T.findIndex(t => /podciąganie/.test(nz(t.name)) && c.h(t).n && all(t, s => !s.w) && Math.max(...t.sets.map(s => s.r)) > c.h(t).free && c.h(t).free > 0);
    if (i < 0) return; const r = Math.max(...c.T[i].sets.map(s => s.r)); if (r < 10) return;
    return [[{ 10: 'Dycha z wisu', 12: 'Tuzin', 15: 'Piętnastka z wisu', 20: 'Dwudziestka z wisu' }[r], `${r} na drążku`], `${c.T[i].label}: ${r} powtórzeń w serii, najwięcej do tej pory w tym ćwiczeniu.`, i];
  },
  c => newMax(c),
  c => { const i = c.T.findIndex(t => t.fresh); return i >= 0 && [['Od zera', 'Nowa technika'], `${c.T[i].label} nową techniką, rekord liczony od zera.`, i] },
  c => c.T.length === 1 && [['Singiel', 'Solo', 'Jeden numer'], `Jedno ćwiczenie: ${low(c.lead.label)} ${top(c.lead)}, ${serie(c.lead.sets.length)}.`],
  c => c.a.gap >= 14 && [['Reedycja', 'Po przerwie', 'Druga tura', 'Dogrywka'], `Pierwszy trening od ${c.a.gap} dni.`],
  c => /ohp|żołniersk/.test(nz(c.lead.name)) && c.lead.rec && (() => {
    const { w } = c.lead.top, n = count(c.lead, s => s.w === w && s.r === c.lead.top.r);
    const five = n >= 5 && c.lead.top.r === 5, s = `OHP ${top(c.lead)}${n > 1 ? ', ' + serie(n) : ''}, rekord.`;
    return [[DYCH[w], five && 'Pięć piątek', `${kgTxt(w)} nad głowę`], s, c.a.lead];
  })(),
  c => {  
    const i = c.T.findIndex(t => t.main && t.sets.length >= 4 && all(t, (s) => s.w === t.sets[0].w) && t.sets.every((s, j) => !j || s.r === t.sets[j - 1].r - 1));
    return i >= 0 && [['Odliczanie', 'Schodzenie'], `${c.T[i].label}${c.T[i].sets[0].w ? ' ' + kgTxt(c.T[i].sets[0].w) + ' kg' : ''}: ${repsTxt(c.T[i])}.`, i];
  },
  c => {  
    const i = c.T.findIndex(t => t.main && !t.bw && t.sets.length === 5 && all(t, s => s.r === 5 && s.w === t.sets[0].w));
    return i >= 0 && [['Pięć piątek', 'Pięć na pięć'], `${c.T[i].label} ${top(c.T[i])}, 5 serii.`, i];
  },
  c => ['nogi', 'push', 'pull'].every(p => c.a.parts.includes(p)) && [['Pełny skład'], 'Nogi, wyciskanie i przyciąganie w jednym treningu.'],
  c => c.has(/bułgar/) && c.has(/rumuński/) && [['Bałkany'], 'Przysiad bułgarski i martwy ciąg rumuński w jednym treningu.'],
  c => c.novel(/russian twist/, ['Twist']), c => c.novel(/javelin/, ['Oszczep'], ', czyli oszczep'), c => c.novel(/modlitew/, ['Modlitewnik']),
  c => c.novel(/francuskie/, ['Po francusku']), c => c.novel(/landmine/, ['Pole minowe']), c => c.novel(/hip thrust/, ['Biodra']), c => c.novel(/plank/, ['Deska']), c => c.novel(/suwnic/, ['Suwnica']),
  c => {  
    const i = c.T.findIndex(t => t.main && !t.bw && t.sets.some(s => s.w === 100)); if (i < 0) return;
    const t = c.T[i], n = count(t, s => s.w === 100), ten = count(t, s => s.w === 100 && s.r >= 10);
    const s = `${t.label} ${setTxt(t.name, 100, Math.max(...t.sets.filter(s => s.w === 100).map(s => s.r)))}`;
    const more = t.sets.at(-1).w > 100 ? `, potem ${setTxt(t.name, t.sets.at(-1).w, t.sets.at(-1).r)}` : '';
    if (ten === 1) return [['Stówa na dziesięć'], s + '.', i];
    if (ten > 1) return [[ten === 2 ? 'Dwie stówy' : ILE[ten] + (ten < 5 ? ' stówy' : ' stów')], `${s}, ${serie(ten)}${more}.`, i];
    if (n > 2 && ILE[n]) return [[ILE[n] + (n < 5 ? ' setki' : ' setek'), 'Sto razy ' + low(ILE[n])], `${s}, ${serie(n)}.`, i];
  },
  c => {  
    const i = c.T.findIndex(t => t.main && t.sets.length >= 4 && new Set(t.sets.map(s => s.w)).size >= 3 && t.sets.every((s, j) => !j || s.w >= t.sets[j - 1].w));
    return i >= 0 && [part(c.T[i].name) === 'nogi' ? ['Schody'] : ['Drabina', 'Pod górę'], `${c.T[i].label}: ${wLine(c.T[i])} kg, seria po serii.`, i];
  },
  c => {  
    const i = c.T.findIndex(t => isBwx(t.name) && t.sets.length >= 4 && all(t, s => s.r === 5)); if (i < 0) return;
    const t = c.T[i], w = Math.max(...t.sets.map(s => s.w)), n = count(t, s => s.w === w);
    if (!w) return [['Piątki bez plusa'], `${t.label}: ${t.sets.length} × 5 na samej masie ciała.`, i];
    return [[n === t.sets.length && PLUS[w] && 'Plus ' + PLUS[w], 'Piątka z plusem', `Plus ${kgTxt(w)}`], `${t.label} ${setTxt(t.name, w, 5)}, ${serie(n)}.`, i];
  },
  c => {  
    const i = c.T.findIndex(t => t.main && t.sets.length >= 4 && all(t, s => s.w === t.sets[0].w) && t.sets.every((s, j) => s.r === t.sets[0].r - (j === t.sets.length - 1 ? 1 : 0)));
    return i >= 0 && [['Brakło jednego'], `${c.T[i].label}: ${repsTxt(c.T[i])}.`, i];
  },
  c => c.a.gap >= 10 && [['Wznowienie', 'Dodruk'], `Pierwszy trening od ${c.a.gap} dni.`],
  c => c.T.length === 2 && [['Epka', 'Dwie strony', 'Duet', 'Split'], `Dwa ćwiczenia: ${low(c.T[0].label)} i ${low(c.T[1].label)}.`],
  c => c.T.length === 3 && c.T.every(t => t.sets.length === 3) && [['Trzy po trzy'], 'Trzy ćwiczenia, każde po trzy serie.'],
  c => c.streak === 3 && [['Trylogia', 'Trzeci z rzędu'], 'Trzeci dzień treningu z rzędu.'],
  c => c.streak === 4 && [['Cztery czwarte', 'Cztery na cztery', 'Czwarty z rzędu'], 'Czwarty dzień treningu z rzędu.'],
  c => c.streak > 4 && [['Bez pauzy', `${c.streak} dni ciągiem`], `${c.streak}. dzień treningu z rzędu.`],
  c => { const i = c.T.findIndex(t => /podciąganie/.test(nz(t.name)) && t.sets.length === 4 && all(t, s => !s.w && s.r === 10)); return i >= 0 && [['Czterdziestka', 'Dychy na drążku'], `${c.T[i].label}: 4 × 10 na samej masie ciała.`, i] },
  c => { const i = c.T.findIndex(t => /narciarz/.test(nz(t.name))), m = +c.a.date.slice(5, 7); return i >= 0 && m > 3 && m < 11 && [['Poza sezonem'], `Narciarz na wyciągu ${MIESM[m - 1]}, ${serie(c.T[i].sets.length)}.`] },
  c => { const i = c.T.findIndex(t => /wyciskanie hantli na skosie/.test(nz(t.name)) && t.rec), t = c.T[i]; return t && [['Na skos', t.top.w > c.h(t).top && 'Większe hantle'], `${t.label} ${top(t)}, rekord.`, i] },
  c => { const i = c.T.findIndex(t => /arnold/.test(nz(t.name)) && t.rec); return i >= 0 && [['Arnold'], `${c.T[i].label} ${top(c.T[i])}, rekord.`, i] },
  c => { const i = c.T.findIndex(t => /podciąganie.*neutral/.test(nz(t.name))); return i >= 0 && [['Neutralny grunt'], `Podciąganie chwytem neutralnym: ${repsTxt(c.T[i])}.`, i] },
  c => { const i = c.T.findIndex(t => /podciąganie/.test(nz(t.name)) && all(t, s => !s.w)); return i >= 0 && [['Wisi mi to', 'Bez talerzy'], `${c.T[i].label} na samej masie ciała: ${repsTxt(c.T[i])}.`, i] },
  ...[10, 5, 8, 12].map(r => c => {  
    const t = c.lead, n = t.sets.length; if (n < 3 || !all(t, s => s.r === r)) return;
    const w = new Set(t.sets.map(s => s.w)).size > 1 ? `: ${wLine(t)} kg, wszystko po ${r}` : ` ${top(t)}, ${serie(n)}`;
    return [[r === 5 && 'Same piątki', fem(n, r), r === 10 && 'Dycha w dychę', r === 8 && 'Same ósemki'], `${t.label}${w}.`, c.a.lead];
  }),
  c => c.T.length > 3 && c.T.every(t => t.sets.length === 3) && [['Do trzech razy', 'Równo po trzy'], `${c.T.length} ćwiczeń, każde po trzy serie.`.replace(/^4 ćwiczeń/, '4 ćwiczenia')],
  c => c.T.length === 3 && [['Trio'], `Trzy ćwiczenia: ${c.T.map(t => low(t.label)).join(', ')}.`],
  c => c.a.sets >= 24 && [['Podwójny album', 'Długa płyta'], `${serie(c.a.sets)} w jednym treningu.`],
  c => c.only('nogi') && [['Parter', 'Dolna półka'], `Same nogi, ${serie(c.a.sets)}.`],
  c => c.only('push') && [['Od siebie'], `Sam push, ${serie(c.a.sets)}.`],
  c => c.only('pull') && [['Do siebie'], `Sam pull, ${serie(c.a.sets)}.`],
  c => c.first && [[`Pierwszy ${MIESM[+c.a.date.slice(5, 7) - 1]}`], 'Pierwszy trening tego miesiąca.'],
  c => c.lead.top.w > 0 && [[`${kgTxt(c.lead.top.w)} na ${c.lead.top.r}`], `${c.lead.label} ${top(c.lead)}.`, c.a.lead],
  c => TON[Math.floor(c.a.kg / 1000)] && [[TON[Math.floor(c.a.kg / 1000)]], `Razem ${Math.round(c.a.kg)} kg w ${c.a.sets === 1 ? 'jednej serii' : c.a.sets + ' seriach'}.`],
  c => [[`${c.a.reps} razy`], `${c.a.reps} ${pl(c.a.reps, 'powtórzenie', 'powtórzenia', 'powtórzeń')}, ${serie(c.a.sets)}.`],
  c => { const [y, m, d] = c.a.date.split('-').map(Number); return [[`${d} ${MIESD[m - 1]}`, `${d} ${MIESD[m - 1]} ${y}`], `${c.a.reps} powtórzeń, ${serie(c.a.sets)}.`] },
];

function newMax(c) {  
  const t = c.lead, n = nz(t.name), w = t.top.w;
  if (!t.rec || !BAR.test(n) || !(w > c.h(t).top)) return;
  const k = count(t, s => s.w === w && s.r === t.top.r), s = `${t.label} ${top(t)}${k > 1 ? ', ' + serie(k) : ''}`;
  const gdzie = /ławce|skosie/.test(n) ? 'z klaty' : /przysiad/.test(n) ? 'na plecach' : /martwy/.test(n) ? 'z ziemi' : 'w opadzie';
  if (w === 100) return [[/przysiad/.test(n) ? 'Sto na plecach' : 'Setka', `Sto ${gdzie}`], `${s}, pierwsze 100 kg w tym ćwiczeniu.`, c.a.lead];
  return [[kgTxt(w), `${kgTxt(w)} ${gdzie}`], `${s}, rekord.`, c.a.lead];
}

const list = ws => (Array.isArray(ws) ? ws.slice() : Object.values(ws || {}));
const exOf = w => (w.ex || w.tracks || []).map(e => ({ name: String(e.name || '').trim(), sets: (e.sets || []).filter(s => s.done !== false).map(s => ({ w: num(s.w), r: num(s.r), ...(s.p ? { p: 1 } : {}) })).filter(s => s.r > 0) })).filter(e => e.sets.length);
const order = (a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.start || 0) - (b.start || 0) || (String(a.id) < String(b.id) ? -1 : 1);

function build(ws, opts) {
  const bw = num(opts?.bw) || 77, reset = Object.fromEntries(Object.entries(opts?.reset || {}).map(([k, v]) => [nz(k), v]));
  const hist = {}, used = new Set(), out = []; let prev = null, streak = 0;
  for (const w of ws) {
    const ex = exOf(w); if (!ex.length) continue;
    const gap = prev ? days(prev, w.date) : 0; streak = gap === 1 ? streak + 1 : prev && gap === 0 ? streak : 1;
    const key = n => { const k = nz(n); return reset[k] && w.date >= reset[k] ? k + '|nowe' : k };
    const h = t => hist[key(t.name)] || { n: 0, best: 0, top: 0, free: 0 };
    const seen = new Set();
    const T = ex.map(e => {
      const E = e.sets.map(s => s.p ? 0 : est(e.name, s, bw)), m = Math.max(...E), k = key(e.name), p = h(e);
      let ti = E.indexOf(m); if (!(m > 0)) ti = e.sets.reduce((b, s, i) => s.w > e.sets[b].w ? i : b, 0);
      const rec = !seen.has(k) && p.best > 0 && m > p.best + 1e-6; if (rec) seen.add(k);
      return { name: e.name, short: shortName(e.name), bw: isBw(e.name), sets: e.sets, top: { ...e.sets[ti] }, rec,
        label: label(e.name), main: isMain(e.name), e: m, fresh: k.endsWith('|nowe') && !p.n && !!hist[nz(e.name)], old: !!reset[nz(e.name)] && !k.endsWith('|nowe') };
    });
    const heavy = f => T.reduce((b, t, i) => f(t) && (b < 0 || t.e > T[b].e) ? i : b, -1);
    let lead = heavy(t => t.main && t.rec); const mainRec = lead >= 0;
    if (lead < 0) lead = heavy(t => t.main); if (lead < 0) lead = heavy(t => !CORE.test(nz(t.name))); if (lead < 0) lead = 0;
    const a = {
      id: w.id, nr: out.length + 1, date: w.date, type: w.name || w.type || 'Trening', title: '', sub: '', tracks: null,
      sets: T.reduce((s, t) => s + t.sets.length, 0), reps: T.reduce((s, t) => s + t.sets.reduce((x, y) => x + y.r, 0), 0),
      kg: Math.round(T.reduce((s, t) => s + t.sets.reduce((x, y) => x + y.w * y.r, 0), 0) * 100) / 100,
      rec: T.filter(t => t.rec).length, lead, gap, parts: [...new Set(T.map(t => part(t.name)))],
    };
    const c = { a, T, h, streak, lead: T[lead], first: !!prev && prev.slice(0, 7) !== w.date.slice(0, 7), only: p => a.parts.every(x => x === p || x === 'inne') && a.parts.includes(p), has: re => T.some(t => re.test(nz(t.name))),
      novel: (re, names, extra = '') => { const t = T.find(t => re.test(nz(t.name))); return t && !h(t).n && [names, `${t.label}${extra}: ${top(t)}, ${serie(t.sets.length)}, pierwszy raz w dyskografii.`] } };
    pick: for (const rule of RULES) {
      const o = rule(c); if (!o) continue;
      for (const t of o[0]) if (t && !used.has(t)) { a.title = t; a.sub = o[1]; if (!mainRec && o[2] >= 0) a.lead = o[2]; break pick }
    }
    if (!a.title) { a.title = `${w.date}`; a.sub = `${serie(a.sets)}.` }
    used.add(a.title);
    a.tracks = T.map(({ name, short, bw, sets, top, rec, old }) => old ? { name, short, bw, sets, top, rec, old } : { name, short, bw, sets, top, rec });
    for (const e of ex) {
      const k = key(e.name), p = hist[k] || (hist[k] = { n: 0, best: 0, top: 0, free: 0, d: '' });
      if (p.d !== w.id) { p.n++; p.d = w.id }
      for (const s of e.sets) { if (s.p) continue; p.best = Math.max(p.best, est(e.name, s, bw)); p.top = Math.max(p.top, s.w); if (!s.w) p.free = Math.max(p.free, s.r) }
    }
    prev = w.date; out.push(a);
  }
  return out;
}

const albums = (workouts, opts) => build(list(workouts).filter(w => w && w.date && !(w.start && !w.end)).sort(order), opts);
$21kgTxt=kgTxt,$21MIESM=MIESM,$21shortName=shortName,$21prosto=prosto,$21label=label,$21setTxt=setTxt,$21albums=albums})();
// ui/albumy.js
let $22count,$22albumOf,$22paint,$22tile,$22shelf,$22big,$22tracks,$22stop,$22play;
(()=>{const naReke=$16naReke,wsorted=$2wsorted,dlabel=$0dlabel,dshort=$0dshort,num=$0num,pl=$0pl,cdist=$13cdist,albums=$21albums,setTxt=$21setTxt;
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',STOP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>';

let A={},N=0;
const firstBw=()=>{const k=Object.keys(S.days).filter(k=>num(S.days[k].weight)>0).sort()[0];return k?num(S.days[k].weight):0};
let podp='';
function count(){let p=firstBw()+JSON.stringify(S.settings.rf||{});for(const w of Object.values(S.workouts))if(w.end&&!w.kind)p+=w.id+'.'+(w.u||0)+'.'+w.ex.length+';';if(p===podp)return N;podp=p;  
  const l=albums(Object.values(S.workouts).filter(w=>w.end&&!w.kind),{bw:firstBw(),reset:S.settings.rf||{}});A=Object.fromEntries(l.map(a=>[a.id,a]));return N=l.length}
const albumOf=(id,bez)=>{if(!bez)count();return A[id]||null};

let draw=null,loading=null;const done=new Map;
const load=()=>loading??=import('./okladki.js?v=1.66.0').then(async m=>{await m.ready();draw=m.cover}).catch(()=>{loading=null});  
const px=el=>Math.round(el.clientWidth*Math.min(devicePixelRatio||1,3));
function put(el){const a=A[el.dataset.cv];if(!a||!el.clientWidth)return;const n=px(el),k=[a.id,a.nr,a.title,a.reps,a.kg,a.rec,n].join('|');
  let c=done.get(k);if(!c||c.isConnected&&c.parentNode!==el){c=document.createElement('canvas');draw(c,a,n);done.set(k,c);if(done.size>12)done.delete(done.keys().next().value)}
  if(c.parentNode!==el)el.replaceChildren(c)}
const io='IntersectionObserver' in window?new IntersectionObserver(es=>{for(const e of es)if(!e.target.isConnected)io.unobserve(e.target);else if(e.isIntersecting)put(e.target);else e.target.replaceChildren()},{rootMargin:'500px'}):null;  
function paint(root){const l=[...root.querySelectorAll('[data-cv]')];if(!l.length)return;
  const go=()=>l.forEach(el=>{if(!el.isConnected)return;if(io&&l.length>8)io.observe(el);else put(el)});draw?go():load().then(()=>draw&&go())}
const box=a=>`<span class="cv" data-cv="${esc(a.id)}"><b>${esc(a.title)}</b></span>`;

const when=w=>{const l=dlabel(w.date),d=dshort(w.date);return esc(/^(Dziś|Wczoraj)$/.test(l)?l:d)};
function tile(w){const at=`class="alb" data-a="showW" data-id="${esc(w.id)}"`;
  if(w.kind)return`<button ${at}><span class="cv car"><b>${w.m?cdist(w):w.min+'\u00a0min'}</b></span><b>${esc(w.name)}</b><small>${when(w)} · ${w.min}\u00a0min${w.m?' · '+cdist(w):''}</small></button>`;
  const a=A[w.id],n=w.ex.reduce((n,e)=>n+e.sets.length,0);
  return`<button ${at}${a?` aria-label="${esc(w.name)}, ${when(w)}, płyta ${esc(a.title)}"`:''}>${a?box(a):'<span class="cv"></span>'}<b>${esc(w.name)}</b><small>${when(w)} · ${pl(n,'seria','serie','serii')}${w.imp?typeof w.imp==='string'?' · '+(w.imp==='Strong'?'ze ':'z ')+esc(w.imp):' · z notatek':''}</small></button>`}
function shelf(){  
  count();const M=['Styczeń','Luty','Marzec','Kwiecień','Maj','Czerwiec','Lipiec','Sierpień','Wrzesień','Październik','Listopad','Grudzień'],g={};
  for(const w of wsorted())if(w.end)(g[w.date.slice(0,7)]??=[]).push(w);
  return Object.entries(g).map(([k,l])=>`<h3 class="fh">${M[+k.slice(5)-1]} ${k.slice(0,4)}</h3><div class="albs">${l.map(tile).join('')}</div>`).join('')}

const big=(a,isNew)=>`<div class="lp${isNew?' new':''}">${box(a)}<div class="lpb"><button class="gpl" data-a="grajP" data-id="${esc(a.id)}" aria-label="Graj płytę ${esc(a.title)}">${PLAY}</button><p><b>Płyta ${a.nr}</b>${esc(a.sub)}</p><i><u class="gp"></u></i></div></div>`;
const tracks=(a,bez)=>`<div class="card">${a.tracks.map((t,i)=>`<div class="row"><div>${esc(t.name)}${t.rec&&!bez?' <b class="okc">Rekord</b>':''}<small class="ses">${naReke(t.name)?'na rękę ':''}${t.sets.map((s,j,L)=>{const r=p=>p&&p.w===s.w;let x=setTxt(t.name,s.w,s.r);if(r(L[j-1]))x=x.replace(/^.* × /,'');if(r(L[j+1]))x=x.replace(/ (powt\.|s)$/,'');return(j?r(L[j-1])?', ':' · ':'')+`<span data-k="${i}-${j}">${esc(x).replace(/ /g,'\u00a0')}</span>`}).join('')}</small></div></div>`).join('')}</div>`;

let au=null,bit=null,bitT=0,now=null,tok=0,raf=0;const mem=new Map;
function silence(){  
  const b=new Uint8Array(844),v=new DataView(b.buffer),s=(o,t)=>[...t].forEach((c,i)=>b[o+i]=c.charCodeAt(0));
  s(0,'RIFF');v.setUint32(4,836,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,16000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,800,true);
  return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
let quiet;
async function song(a){const k=a.id+'|'+a.reps+'|'+a.kg+'|'+a.sets;if(mem.has(k))return mem.get(k);
  const T=await import('./tasma.js?v=1.66.0');
  bit??=(async()=>{const q=await fetch('bit11.mp3?v=1');if(!q.ok)throw new Error('bit '+q.status);return T.loadBit(new File([await q.blob()],'bit11.mp3'))})();
  let b;try{b=await bit}catch(e){bit=null;throw e}
  const x=await T.flip(b,a);x.url=URL.createObjectURL(x.blob);mem.set(k,x);
  if(mem.size>4){const o=mem.keys().next().value;URL.revokeObjectURL(mem.get(o).url);mem.delete(o)}
  clearTimeout(bitT);bitT=setTimeout(()=>{bit=null},12e4);  
  return x}
const btn=(h,l)=>{const b=$('.lp .gpl');if(b){b.innerHTML=h;if(l)b.setAttribute('aria-label',l)}};
const media=(k,f)=>{try{navigator.mediaSession.setActionHandler(k,f)}catch(e){}};
function stop(){tok++;cancelAnimationFrame(raf);if(!now)return;now=null;au.pause();
  try{navigator.mediaSession.metadata=null}catch(e){}media('play',null);media('pause',null);
  btn(PLAY,'Graj');document.querySelectorAll('.ses .on').forEach(x=>x.classList.remove('on'));const i=$('.lp .gp');if(i)i.style.width=0}
async function play(id,toast){
  if(now){const same=now===id;stop();if(same)return}
  const a=A[id];if(!a)return;const my=++tok;now=id;
  au??=new Audio;au.onended=null;  
 
  au.src=quiet??=silence();au.play().catch(()=>{});btn('<span class="spin"></span>','Przygotowuję utwór, dotknij, żeby przerwać');
  try{const x=await song(a);if(my!==tok)return;au.onended=stop;au.src=x.url;
    const c=document.querySelector(`.lp [data-cv="${CSS.escape(id)}"] canvas`);
    if(navigator.mediaSession&&window.MediaMetadata){navigator.mediaSession.metadata=new MediaMetadata({title:a.title,artist:'Szlif',album:'Płyta '+a.nr,...(c?{artwork:[{src:c.toDataURL('image/jpeg',.85),sizes:c.width+'x'+c.width,type:'image/jpeg'}]}:{})});media('play',()=>au.play());media('pause',()=>au.pause())}
    await au.play().catch(async e=>{if(e.name==='NotSupportedError')await new Promise(r=>setTimeout(r,400));if(my!==tok||e.name!=='NotSupportedError')throw e;au.load();return au.play()});  
    if(my!==tok)return;btn(STOP,'Zatrzymaj');step(x)}
  catch(e){if(my!==tok)return;stop();toast(e instanceof TypeError||/^bit /.test(e.message)?'Pierwsze odtworzenie potrzebuje internetu':'Dźwięk nie ruszył. Dotknij Graj jeszcze raz.')}}
function step(x){const t=au.currentTime,i=$('.lp .gp');if(i)i.style.width=Math.min(100,t/x.sec*100)+'%';
  let ev=null;for(const e of x.events)if(e.t<=t+.03)ev=e;const k=ev?ev.track+'-'+ev.set:'';
  document.querySelectorAll('.ses span').forEach(s=>s.classList.toggle('on',s.dataset.k===k));
  raf=requestAnimationFrame(()=>step(x))}
$22count=count,$22albumOf=albumOf,$22paint=paint,$22tile=tile,$22shelf=shelf,$22big=big,$22tracks=tracks,$22stop=stop,$22play=play})();
// core/kopia.js
let $23pusty,$23toKopia,$23polacz;
(()=>{const DEF=$2DEF,KINDS=$2KINDS,blank=$2blank,fixS=$2fixS;
const isO=x=>!!x&&typeof x==='object'&&!Array.isArray(x),ma=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const META=['savedAt','backupAt','nagAt','settings'],CEL=['kcal','p','f','c','prof','band','pr','propNie'],CALE=['prof','tl','np'];  
const cel=s=>s.kcal>0||isO(s.prof)||!!s.propNie;
const pusty=S=>!Object.values(S.days).some(d=>d.items.length)&&!['workouts','routines','foods'].some(k=>Object.keys(S[k]).length);
const wspolne=(S,o)=>['workouts','routines','foods'].some(k=>Object.keys(o[k]).some(id=>ma(S[k],id)))||Object.keys(o.days).some(k=>ma(S.days,k)&&tenSam(S.days[k],o.days[k]));
const tenSam=(a,b)=>{const I=new Set(a.items.map(i=>i.id).filter(Boolean));return b.items.some(i=>I.has(i.id))};
function dzien(a,b){const nowszaKopia=(b.u||0)>=(a.u||0);if(!nowszaKopia&&tenSam(a,b))return a;
  const[n,s]=nowszaKopia?[b,a]:[a,b],I=new Set(n.items.map(i=>i.id).filter(Boolean)),T=new Set(n.items.map(i=>JSON.stringify(i))),
    x=s.items.filter(i=>i.id?!I.has(i.id):!T.has(JSON.stringify(i)));
  return{...s,...n,items:[...x,...n.items]}}
function ustaw(a,b,{puste,wsp}){const bw=puste||(b.u||0)>=(a.u||0);if(!bw&&wsp)return a;  
  const[n,s]=bw?[b,a]:[a,b],w={...n};
  for(const k of Object.keys(s))if(!CEL.includes(k)){if(!ma(n,k))w[k]=s[k];else if(k!=='slad'&&!CALE.includes(k)&&isO(n[k])&&isO(s[k]))w[k]={...s[k],...n[k]}}
  if(!cel(n)&&cel(s))for(const k of CEL){if(ma(s,k))w[k]=s[k];else delete w[k]}
  if(isO(n.slad)&&isO(s.slad))w.slad={...s.slad,...n.slad,r:{...s.slad.r,...n.slad.r},h:{...s.slad.h,...n.slad.h},ok:[...new Set([s.slad.ok,n.slad.ok].flatMap(L=>Array.isArray(L)?L:[]))]};
  w.u=Math.max(a.u||0,b.u||0);return w}
const gdzie=D=>{const M=new Map();for(const k of Object.keys(D))for(const i of D[k].items)if(i.id)M.set(i.id,M.has(i.id)&&M.get(i.id)!==k?null:k);return M};
function razDziennie(a,b,w){const A=gdzie(a),B=gdzie(b);
  for(const[id,y]of B){const x=A.get(id);if(!x||!y||x===y)continue;
    const z=(b[y].u||0)>=(a[x].u||0)?x:y,t=z===x?y:x;if(w[t].items.some(i=>i.id===id))w[z]={...w[z],items:w[z].items.filter(i=>i.id!==id)}}}
const toKopia=o=>isO(o)&&KINDS.some(k=>isO(o[k]));
function polacz(S,o){
  const b={...blank(),...o};b.settings=isO(o.settings)?o.settings:{};fixS(b);
  const jak={puste:pusty(S),wsp:wspolne(S,b)},w={...S};let n=0;
  for(const k of KINDS){w[k]={...S[k]};
    for(const id of Object.keys(b[k])){if(id==='__proto__')continue;const x=b[k][id],a=ma(S[k],id)?S[k][id]:null;
      if(!a){w[k][id]=x;n++}
      else if(k==='days'){const d=dzien(a,x);if(d!==a){w[k][id]=d;n++}}
      else if((x.u||0)>=(a.u||0)&&!(Array.isArray(a.ex)&&a.ex.length&&!x.ex.length)){w[k][id]=x;n++}}}  
  razDziennie(S.days,b.days,w.days);
  for(const k of Object.keys(o))if(!KINDS.includes(k)&&!META.includes(k)&&!ma(S,k)&&k!=='__proto__')w[k]=o[k];  
  if(isO(o.settings))w.settings={...DEF,...ustaw(S.settings,b.settings,jak)};
  return{stan:w,n}}
$23pusty=pusty,$23toKopia=toKopia,$23polacz=polacz})();
// core/zapis.js
let $24ascii,$24zapis,$24kiedy,$24zmiana,$24zmianaWszystkiego,$24bezZmian,$24spisane,$24dopiski,$24naloz,$24roznice;
(()=>{const isO=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const KO=typeof TextEncoder==='function'?new TextEncoder:null,DE=typeof TextDecoder==='function'?new TextDecoder('latin1'):null;
const zwarty=t=>KO&&DE?DE.decode(KO.encode(t)):t;  
const ascii=t=>zwarty(t.replace(/[\u0080-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0')));
const zapis=S=>ascii(JSON.stringify(S));
const kiedy=t=>+((/^"savedAt":(\d+)/.exec(t.slice(Math.max(0,t.lastIndexOf('"savedAt":'))))||[])[1]||0);  

const Z=new Map,SLEPE=new Set,nr=(k,id)=>id==null?k:k+' '+id;
const zmiana=(k,id,t,slepa)=>{let m=Z.get(k);if(!slepa)SLEPE.delete(nr(k,id));else if(m!==1&&!(m&&id!=null&&m.has(id)))SLEPE.add(nr(k,id));
  if(id==null)Z.set(k,1);else{if(!m)Z.set(k,m=new Map);if(m!==1)m.set(id,t)}};
const zmianaWszystkiego=(S,slepa)=>{for(const k of Object.keys(S))if(k==='settings'||!isO(S[k]))zmiana(k,null,0,slepa);else for(const id of Object.keys(S[k]))zmiana(k,id,0,slepa)};
const bezZmian=()=>!Z.size;
const spisane=()=>{Z.clear();SLEPE.clear()};  
function dopiski(S){const o={savedAt:S.savedAt},czesc=(k,id)=>SLEPE.has(nr(k,id))?o['?']=o['?']||{}:o;
  for(const[k,m]of Z){if(k==='savedAt')continue;if(k==='settings')czesc(k)[k]=S[k];else if(m===1){const c=czesc(k);(c['*']=c['*']||{})[k]=S[k]}
    else for(const[id,t]of m){const c=czesc(k,id);(c[k]=c[k]||{})[id]=S[k]&&S[k][id]||t||S.savedAt}}
  return ascii(JSON.stringify(o))}
function naloz(S,z,slepe){const o=[];if(!isO(z))return o;const pozniej=z.savedAt>(S.savedAt||0);
  for(const[c,sl]of[[z],[slepe&&z['?'],1]])for(const k of isO(c)?Object.keys(c):[]){const v=c[k];if(k==='?'||!isO(v))continue;
    if(k==='settings'){if(!isO(S[k])||!(S[k].u>=v.u)){S[k]=v;o.push([k,null,0,sl])}}
    else if(k==='*'){if(pozniej)for(const r of Object.keys(v)){S[r]=v[r];o.push([r,null,0,sl])}}
    else{const T=isO(S[k])?S[k]:S[k]={};
      for(const id of Object.keys(v)){const x=v[id],a=T[id];
        if(typeof x==='number'){if(!a||!(a.u>x)){delete T[id];o.push([k,id,x,sl])}}else if(!a||!(a.u>=x.u)){T[id]=x;o.push([k,id,0,sl])}}}}
  if(pozniej)S.savedAt=z.savedAt;return o}
function roznice(A,B){const o=[],t=x=>x&&Array.isArray(x.items)&&!x.items.length&&Object.keys(x).length<3?undefined:JSON.stringify(x);
  for(const k of new Set([...Object.keys(A),...Object.keys(B)])){const a=A[k],b=B[k];if(k==='savedAt'||t(a)===t(b))continue;
    if(k==='settings'||!isO(a)||!isO(b))o.push(k);else for(const id of new Set([...Object.keys(a),...Object.keys(b)]))if(t(a[id])!==t(b[id]))o.push(k+' '+id)}
  return o}
$24ascii=ascii,$24zapis=zapis,$24kiedy=kiedy,$24zmiana=zmiana,$24zmianaWszystkiego=zmianaWszystkiego,$24bezZmian=bezZmian,$24spisane=spisane,$24dopiski=dopiski,$24naloz=naloz,$24roznice=roznice})();
// platform/store.js
let $25store,$25lsGet,$25lsSet,$25NATIVE,$25flushNow,$25persist,$25put,$25del,$25loadLocal,$25startStore,$25beforeUpdate,$25wipeAll;
(()=>{const adopt=$2adopt,blank=$2blank,odczyt=$2odczyt,setS=$2setS,polacz=$23polacz,today=$0today,bezZmian=$24bezZmian,dopiski=$24dopiski,kiedy=$24kiedy,naloz=$24naloz,roznice=$24roznice,spisane=$24spisane,zapis=$24zapis,zmiana=$24zmiana,zmianaWszystkiego=$24zmianaWszystkiego;
const store={ok:true,persisted:false,ls:true,file:false};
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}}, lsSet=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};

let idb=null,saveT=0,wiped=0,hooks={warn(){},adopted(){}};
const idbOpen=()=>new Promise((res,rej)=>{try{const q=indexedDB.open('fit',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});
const idbGet=(d,...L)=>new Promise((res,rej)=>{const t=d.transaction('kv'),q=L.map(k=>t.objectStore('kv').get(k));t.oncomplete=()=>res(q.map(x=>x.result));t.onerror=t.onabort=()=>rej(t.error)});
const idbPut=w=>new Promise((res,rej)=>{const t=idb.transaction('kv','readwrite'),o=t.objectStore('kv');for(const k in w)o.put(w[k],k);t.oncomplete=()=>res();t.onerror=t.onabort=()=>rej(t.error)});
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};
const klopot=()=>{if(!store.ls&&!store.file){store.ok=false;hooks.warn()}};
function idbSave(json){if(idb)idbPut({state:json,z:'{"savedAt":'+kiedy(json)+'}'}).then(()=>{if(store.ls||wiped)return;lsDel('fit.v1');lsSet('fit.brakm','1');if(kiedy(json)===S.savedAt){spisane();zOst=null;lsDel('fit.z')}}).catch(klopot)}  

const FS=(()=>{try{const C=globalThis.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins&&C.Plugins.Filesystem||null}catch(e){return null}})();
const NATIVE=(()=>{try{const C=globalThis.Capacitor;return!!(C&&C.isNativePlatform&&C.isNativePlatform())}catch(e){return false}})();
const LIB='LIBRARY',DOC='DOCUMENTS',U8='utf8',KOPIE='Kopie',KEEP=14;
let lastLen=0,lastCopy=lsGet('fit.copy')||'',fileReady=Promise.resolve(),chain=Promise.resolve();
const fsq=(f,o)=>FS[f](o);
async function fileLoad(){let best=null;  
  for(const path of['stan.json','stan.tmp.json','stan.prev.json']){try{const r=await fsq('readFile',{path,directory:LIB,encoding:U8}),o=JSON.parse(r.data);
    if(path==='stan.json')lastLen=r.data.length;if(o&&typeof o==='object'&&(!best||(o.savedAt||0)>(best.savedAt||0)))best=o}catch(e){}}
  return best}
async function fileWrite(json){
  await fsq('writeFile',{path:'stan.tmp.json',data:json,directory:LIB,encoding:U8});
  if(lastLen>20000&&json.length<lastLen/2){await fsq('deleteFile',{path:'stan.duzy.json',directory:LIB}).catch(()=>{});
    await fsq('copy',{from:'stan.json',to:'stan.duzy.json',directory:LIB,toDirectory:LIB}).catch(()=>{})}
  await fsq('deleteFile',{path:'stan.prev.json',directory:LIB}).catch(()=>{});
  await fsq('rename',{from:'stan.json',to:'stan.prev.json',directory:LIB,toDirectory:LIB}).catch(()=>{});  
  await fsq('rename',{from:'stan.tmp.json',to:'stan.json',directory:LIB,toDirectory:LIB});
  lastLen=json.length;store.file=true;
  const d=today();if(lastCopy===d)return;
  await fsq('mkdir',{path:KOPIE,directory:DOC,recursive:true}).catch(()=>{});
  await fsq('writeFile',{path:KOPIE+'/szlif-'+d+'.json',data:json,directory:DOC,encoding:U8});
  lastCopy=d;lsSet('fit.copy',d);
  const r=await fsq('readdir',{path:KOPIE,directory:DOC}).catch(()=>null);
  const old=((r&&r.files)||[]).map(f=>typeof f==='string'?f:f.name).filter(n=>/^szlif-\d{4}-\d\d-\d\d\.json$/.test(n)).sort().slice(0,-KEEP);
  for(const n of old)await fsq('deleteFile',{path:KOPIE+'/'+n,directory:DOC}).catch(()=>{});
}
function fileSave(){if(!FS)return chain;
  chain=chain.then(()=>fileReady).then(()=>fileWrite(JSON.stringify(S))).catch(()=>{store.file=false;if(!store.ls&&!idb){store.ok=false;hooks.warn()}});
  return chain}

const LOKAL=typeof location==='object'&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname),KOMP=LOKAL&&!globalThis.POMIAR;  
let cala=0,znana=0,zOst=null,koniec=0;  
const czytaj=t=>{try{return JSON.parse(t)}catch(e){return null}};
const dopisz=()=>{const t=dopiski(S);if(idb)idbPut({z:t}).catch(klopot);if(!lsSet('fit.z',t))return false;zOst=t;return true};
function calosc(){cala=0;const t=zapis(S);if(store.ls=lsSet('fit.v1',t)){czas0=S.savedAt;spisane();zOst=null;lsDel('fit.z');if(lsGet('fit.brakm'))lsDel('fit.brakm')}idbSave(t);if(FS)plik();return store.ls}
const flush=()=>{clearTimeout(saveT);saveT=0;fileSave()},plik=()=>{clearTimeout(saveT);saveT=setTimeout(flush,300)};
const zKarty=()=>{const z=lsGet('fit.z');if(z===zOst)return 0;zOst=z;return z?doloz(czytaj(z)):0};  
let wKol=0;  
function zrob(){if(!wKol||koniec)return;wKol=0;const obce=zKarty();
  if(cala&&!znana){zmianaWszystkiego(S,1);cala=0}
  let ok=!cala&&dopisz();if(ok){if(FS)plik()}else if(znana)ok=calosc();
  store.ok=ok||!!idb||store.file||!znana;if(!store.ok)hooks.warn();if(KOMP)sprawdz();if(obce)hooks.adopted()}
function flushNow(){zrob();zInnej();if(znana&&!koniec&&(cala||!bezZmian()))calosc();if(saveT)flush();return chain}  
const zTelefonu=()=>{const o=czytaj(lsGet('fit.v1'))||blank();naloz(o,czytaj(lsGet('fit.z')));return odczyt(o)};  
if(LOKAL)globalThis.zapisane=zTelefonu;  
function sprawdz(){if(wiped||!znana||!store.ls||lsGet('fit.brakm'))return;const r=roznice(zTelefonu(),S);if(r.length){calosc();setTimeout(()=>{throw Error('zapis bez put: '+r.join(', '))})}}
let szczyt=0;const po=(...a)=>Math.max(Date.now(),Math.max(0,...a.map(x=>+x||0))+1);
const ruszone=()=>{S.savedAt=szczyt=po(szczyt,S.savedAt);if(!wKol){wKol=1;queueMicrotask(zrob)}};
function persist(){cala=1;ruszone()}
const put=(kind,id)=>{const ust=kind==='settings',x=ust||id==null?S[kind]:S[kind][id];if(ust)id=null;else if(id!=null)x.id=id;if(ust||id!=null)x.u=po(x.u,S.savedAt);zmiana(kind,id,0,!znana);ruszone()};  
const del=(kind,id)=>{delete S[kind][id];ruszone();zmiana(kind,id,S.savedAt,!znana)};

let raw0=null,czas0=0,czasLs=0,z0=null;  
const doloz=z=>{if(!z)return 0;const k={...S},L=naloz(k,z,!znana);if(L.length)adopt(k);
  if(znana&&z['?']){const T=blank(),M=naloz(T,{savedAt:z.savedAt,'?':z['?']},1).filter(x=>!x[2]);if(M.length){const w=polacz(odczyt(T),S).stan;setS({...S,...w,savedAt:Math.max(S.savedAt||0,w.savedAt||0)});for(const[r,id]of M)L.push([r,id])}}
  for(const x of L)zmiana(...x);return L.length};
function loadLocal(){raw0=lsGet('fit.v1');const o=czytaj(raw0);if(adopt(o)){znana=1;czas0=S.savedAt||0}zOst=lsGet('fit.z');z0=czytaj(zOst);if(doloz(z0)&&raw0)raw0=zapis(S);czasLs=S.savedAt||0}
const newer=o=>o&&!wiped&&(o.savedAt||0)>(S.savedAt||0);
function zBazy(js,zb,brakm){
  const t=js?kiedy(js):0,o=t>czas0?czytaj(js):null,z=czytaj(zb),tz=z&&z.savedAt||0,tl=z0&&z0.savedAt||0,moje=szczyt&&!bezZmian()?czytaj(dopiski(S)):null;let s=raw0,n=0;raw0=null;znana=1;
  if(o){setS(odczyt(o));spisane();s=js}
  if(o||tz>czasLs||tz<t&&tz>tl)n=doloz(z);
  if(o&&tl>=tz)n+=doloz(z0);
  if(moje&&(o||n))n+=doloz(moje);z0=null;
  if(o&&!brakm)calosc();else{if(!o&&S.savedAt&&t!==czas0)idbSave(zapis(S));if(!bezZmian())dopisz()}  
  if(o||n){if(o&&n)s=zapis(S);hooks.adopted()}
  return s}  
const zlacz=d=>{idb=d;d.onclose=()=>{idb=null;idbOpen().then(x=>{zlacz(x);if(znana&&!wiped)idbSave(zapis(S))}).catch(()=>{})}};  
function startStore(h){hooks={...hooks,...h};
  if(FS){fileReady=fileLoad().then(o=>{if(newer(o)){adopt(o);calosc();hooks.adopted()}store.file=true}).catch(()=>{});
    fileReady.then(()=>{if(S.savedAt&&!wiped)fileSave()})}  
  const brakm=!!lsGet('fit.brakm'),zIdb=idbOpen().then(async d=>{let L=[];try{L=await idbGet(d,'state','z')}catch(e){if(brakm)return}  
    if(wiped)return;zlacz(d);const s=zBazy(L[0],L[1],brakm);
    if(hooks.prev!=null&&s)idbPut({przed:JSON.stringify([{ver:hooks.prev,at:Date.now(),s},...await prevList()].slice(0,3))}).catch(()=>{})}).catch(()=>{if(!brakm)znana=1});
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().then(p=>store.persisted=!!p).catch(()=>{});
  return brakm?Promise.race([zIdb,new Promise(k=>setTimeout(k,8000))]).then(()=>fileReady):fileReady}  

function zInnej(){if(wiped||wKol||koniec)return;const js=lsGet('fit.v1');let n=0;
  if(js&&kiedy(js)>(S.savedAt||0)){const moje=bezZmian()?null:czytaj(dopiski(S));if(adopt(czytaj(js))){spisane();n=1;if(moje)doloz(moje)}}
  if(zKarty()||n)hooks.adopted()}
if(typeof document==='object'&&typeof addEventListener==='function'){
  addEventListener('storage',e=>{if(e.key!=='fit.v1'&&e.key!=='fit.z')return;if(e.newValue)zInnej();else setTimeout(()=>{if(!wiped&&S.savedAt&&!['fit.v1','fit.z','fit.brakm'].some(lsGet)){koniec=1;location.reload()}},600)});  
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)zInnej()})}

async function prevList(){try{const L=JSON.parse((await idbGet(idb,'przed'))[0]||'[]');return Array.isArray(L)?L:[]}catch(e){return[]}}
async function beforeUpdate(){if(!idb)return[];return(await prevList()).map(x=>{try{const o=JSON.parse(x.s);return o&&typeof o==='object'?{ver:x.ver,at:x.at,o}:null}catch(e){return null}}).filter(Boolean)}

async function wipeAll(){
  wiped=znana=1;wKol=cala=0;zOst=null;spisane();clearTimeout(saveT);saveT=0;lastLen=0;lastCopy='';
  try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith('fit.'))localStorage.removeItem(k)}}catch(e){}
  try{const d=idb||await idbOpen();await new Promise((res,rej)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').clear();t.oncomplete=()=>res();t.onerror=t.onabort=()=>rej(t.error)})}catch(e){}
  if(FS){await chain.catch(()=>{});
    for(const path of['stan.json','stan.tmp.json','stan.prev.json','stan.duzy.json'])await fsq('deleteFile',{path,directory:LIB}).catch(()=>{});
    await fsq('rmdir',{path:KOPIE,directory:DOC,recursive:true}).catch(()=>{})}
}
$25store=store,$25lsGet=lsGet,$25lsSet=lsSet,$25NATIVE=NATIVE,$25flushNow=flushNow,$25persist=persist,$25put=put,$25del=del,$25loadLocal=loadLocal,$25startStore=startStore,$25beforeUpdate=beforeUpdate,$25wipeAll=wipeAll})();
// ui/pas.js
let $26pas,$26pasN,$26drgIn,$26swoja,$26pasInit;
(()=>{const lsGet=$25lsGet,lsSet=$25lsSet;
const PX=12,SW='switch'in HTMLInputElement.prototype,fm=x=>String(Math.round(x*100)/100).replace('.',',');
let K={},o=null,rz=0;  
const swi=()=>SW?'<input type="checkbox" switch tabindex="-1" aria-hidden="true">':'';
const at=n=>{const k=1e-9;return Math.round((n>0?Math.floor(o.b/o.st+k)*o.st+n*o.st:n<0?Math.ceil(o.b/o.st-k)*o.st+n*o.st:o.b)*100)/100};  
const pas=(k,v,u,at='')=>`<pas-n class="gr" data-k="${k}" ${at}>${swi()}<b>${v}</b><i>${u}</i></pas-n>`;
const pasN=(k,at='')=>`<pas-n class="nbp" data-k="${k}" ${at} aria-hidden="true">${swi()}<b></b></pas-n>`;
const drgIn=()=>SW?`<hs-n class="hs">${swi()}</hs-n>`:'';
let podp=0,pt=0,dot=0,recz=0;const wid=new Set(),sw=new Set(),swoje=new Set(),klucz=el=>el.dataset.k+'|'+(el.dataset.id||el.dataset.j||'');  
const umie=()=>{podp=1;if(lsGet('fit.pas')!=='9')lsSet('fit.pas','9')},kcal=el=>el.parentNode&&el.parentNode.querySelector('.kc'),stoj=el=>{if(!el.classList.contains('kol'))return;el.classList.remove('kol');for(const b of[el.querySelector('b'),kcal(el)])if(b)delete b.dataset.w};
const swoja=k=>{swoje.add(k)};  
function zaraz(el){const k=klucz(el),c=K[el.dataset.k];if(podp||!el.classList.contains('gr')||el.dataset.k==='kl')return;if(recz&&!wid.has(k)||c&&c.sam&&c.sam(el))swoje.add(k);if(dot&&!swoje.has(k)&&(!wid.has(k)||el.closest('#sheet')))sw.add(k);wid.add(k);if(sw.size){clearTimeout(pt);pt=setTimeout(pokaz,600)}}  
function pokaz(){const n=+lsGet('fit.pas')||0,S=new Set(sw);sw.clear();if(podp||o||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(n>2){podp=1;return}
  for(const el of document.querySelectorAll('pas-n.gr')){if(!S.has(klucz(el)))continue;const q=el.getBoundingClientRect(),e=q.width&&q.top>=0&&q.bottom<=innerHeight&&document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);if(!e||!el.contains(e))continue;  
    if(kolysz(el,1e-9,()=>lsSet('fit.pas',String(Math.max(n+1,+lsGet('fit.pas')||0)))))return podp=1}}
function kolysz(el,od,po){let c=K[el.dataset.k];if(c&&c.of)c=c.of(el);const v=c&&c.val(el);if(!(v>=od)||el.classList.contains('kol'))return;const b=el.querySelector('b'),st=c.st(v,el),kc=c.side&&kcal(el),  
    nr=el.nr=(el.nr||0)+1,za=(ms,f)=>setTimeout(()=>{if(el.nr===nr&&el.isConnected&&el.classList.contains('kol'))f()},ms),daj=w=>()=>{const x=Math.min(c.max,Math.max(c.min,w));b.dataset.w=fm(x);if(kc)kc.dataset.w=parseInt(c.side(el,x))};
  el.classList.add('kol');za(150,daj(Math.floor(v/st+1e-9)*st+st));za(630,daj(Math.ceil(v/st-1e-9)*st-st));za(1130,()=>{delete b.dataset.w;if(kc)delete kc.dataset.w});za(1430,()=>{stoj(el);po&&po()});return 1}
function buzz(){const p=o;if(!SW){try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}return}
  const s=p.el.querySelector('input'),left=p.t0+230-performance.now();if(!s)return;if(left>0){p.tt=p.tt||setTimeout(()=>{p.tt=0;if(o===p)buzz()},left);return}  
  p.sd=!p.sd;s.style.left=p.sd?'-300%':'300%';s.getBoundingClientRect()}
function open(){const q=o.el.closest('.row,.nb,.set,.klg').getBoundingClientRect(),d=o.dr=document.createElement('div'),w=Math.min(innerWidth-12,540),l=(innerWidth-w)/2,top=q.top-96;d.className='pas';d.setAttribute('aria-hidden','true');
  d.style.cssText=`left:${l}px;width:${w}px;top:${top>56?top:q.bottom+8}px;--x0:${o.x0-l}px;--px:${PX}px`;d.innerHTML=`<div><span></span><b></b><em></em></div><u></u><s></s><i></i>`;d.querySelector('span').textContent=o.k.name(o.el);document.body.append(d);o.el.classList.add('on')}
function draw(){const v=at(o.n),d=o.dr;d.querySelector('b').textContent=fm(v)+' '+(o.k.jed?o.k.jed(v):o.k.u);d.querySelector('em').textContent=o.k.side?o.k.side(o.el,v):'';d.querySelector('i').style.transform=`translateX(${o.n*PX}px)`;
  const s=d.querySelector('s');s.style.cssText=o.n<0?`right:calc(100% - var(--x0));width:${-o.n*PX}px`:`left:var(--x0);width:${o.n*PX}px`;o.el.querySelector('b').textContent=fm(v);if(o.k.live)o.k.live(o.el,v)}
function step(n){n=Math.min(o.hi,Math.max(o.lo,n));if(n===o.n)return;o.n=n;draw();buzz()}
function edge(){const p=o;if(!p||!p.on)return;const e=p.x>innerWidth-14?1:p.x<14?-1:0;if(e){p.x0-=e*PX;p.dr.style.setProperty('--x0',(parseFloat(p.dr.style.getPropertyValue('--x0'))-e*PX)+'px');step(p.n+e)}p.et=setTimeout(edge,110)}  
function down(el,x,y){let k=K[el.dataset.k];if(k&&k.of)k=k.of(el);const b=k&&k.val(el);if(o||!(b>=0))return;stoj(el);const st=k.st(b,el),e=1e-9;
  o={el,k,b,st,x,x0:x,y,n:0,on:0,t0:performance.now(),lo:Math.ceil(k.min/st-e)-Math.ceil(b/st-e),hi:Math.floor(k.max/st+e)-Math.floor(b/st+e)}}
function pion(y,ev){if(ev.cancelable)ev.preventDefault();o.sc.scrollTop=o.s0+o.y0-y;o.h.push([ev.timeStamp,y]);if(o.h.length>8)o.h.shift()}
function rozped(p,kon){const b=p.h[p.h.length-1];let a=p.h.find(q=>b[0]-q[0]<90);if(a===b)a=p.h[p.h.length-2]||b;let v=kon-b[0]<60&&b[0]>a[0]?(a[1]-b[1])/(b[0]-a[0]):0,s=p.sc.scrollTop,t=performance.now();  
  if(Math.abs(v)<.1)return;v=Math.max(-5,Math.min(5,v));const id=++rz,krok=q=>{if(id!==rz)return;const d=Math.max(0,Math.min(40,q-t));t=q;s+=v*d;v*=.998**d;p.sc.scrollTop=s;  
    if(Math.abs(p.sc.scrollTop-s)<3&&Math.abs(v)>.03)requestAnimationFrame(krok)};requestAnimationFrame(krok)}
function move(x,y,ev){if(!o)return;const dx=x-o.x0,dy=y-o.y;o.x=x;if(o.sc)return pion(y,ev);
  if(!o.on){if(Math.hypot(dx,dy)>10)o.far=1;
    if(SW&&ev&&ev.cancelable&&Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){o.sc=o.el.closest('#sheet')||document.scrollingElement;o.s0=o.sc.scrollTop;o.y0=o.y+Math.sign(dy)*Math.min(Math.abs(dy),36);o.h=[[o.e0,o.y]];return pion(y,ev)}
    if(o.hs||Math.abs(dx)<6||Math.abs(dx)<=Math.abs(dy))return;o.on=1;umie();o.x0+=Math.sign(dx)*5;open();draw();edge()}
  if(ev&&ev.cancelable)ev.preventDefault();
  const p=(x-o.x0)/PX;if(Math.abs(p-o.n)>.6)step(Math.round(p))}
function up(ok,kon){const p=o;if(!p)return;clearTimeout(p.tt);clearTimeout(p.et);const v=p.hs?0:at(p.n);o=null;
  if(SW)setTimeout(()=>{const s=p.el.isConnected&&p.el.querySelector('input');if(s)s.outerHTML=swi()});  
  if(p.sc){if(ok)rozped(p,kon)}else if(p.hs)return;
  else if(p.on){p.el.classList.remove('on');p.dr.classList.add('off');setTimeout(()=>p.dr.remove(),260);if(ok&&v!==p.b)p.k.save(p.el,v);else if(p.k.live){p.el.querySelector('b').textContent=fm(p.b);p.k.live(p.el,p.b)}}
  else if(ok&&!p.far){if(p.k.tap){swoje.add(klucz(p.el));p.k.tap(p.el,p.x0,p.y)}else kolysz(p.el,0)}}
function pasInit(kinds){K=kinds;for(const t of['pointerdown','keydown'])addEventListener(t,()=>{dot=1;recz=+!!document.querySelector('#sheet input[inputmode]')},{passive:true,capture:true});addEventListener('touchstart',()=>{rz++},{passive:true,capture:true});
  const T=e=>[...e.changedTouches].find(t=>t.identifier===(o&&o.id)),ruch=e=>{const t=T(e);if(t)move(t.clientX,t.clientY,e)},
    zgub=(t,e)=>{if(!o.sc&&!o.on&&Math.hypot(t.clientX-o.x0,t.clientY-o.y)>10)move(t.clientX,t.clientY,e)};  
  customElements.define('hs-n',class extends HTMLElement{connectedCallback(){if(this.r)return;this.r=1;let q=[0,0],dal=-1e9;  
    this.addEventListener('touchstart',e=>{if(e.touches.length>1)return;if(o)up(0);const t=e.changedTouches[0],x=t.clientX,y=t.clientY;q=[x,y];o={el:this,hs:1,k:{},id:t.identifier,e0:e.timeStamp,x,x0:x,y,n:0,on:0}},{passive:true});
    this.addEventListener('touchmove',ruch,{passive:false});
    this.addEventListener('touchend',e=>{const t=T(e);if(!t)return;zgub(t,e);if(o.far){e.preventDefault();dal=e.timeStamp}up(1,e.timeStamp)},{passive:false});this.addEventListener('touchcancel',e=>{if(T(e)){e.preventDefault();dal=e.timeStamp;up(0)}});
    this.addEventListener('click',e=>{e.stopPropagation();const b=this.previousElementSibling;if(b&&!b.disabled&&e.timeStamp-dal>500)setTimeout(()=>b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1,clientX:q[0],clientY:q[1]})))})}});  
  customElements.define('pas-n',class extends HTMLElement{connectedCallback(){zaraz(this);if(this.r)return;this.r=1;  
    this.addEventListener('touchstart',e=>{if(e.touches.length>1)return;if(o)up(0);const t=e.changedTouches[0];down(this,t.clientX,t.clientY);if(o){o.id=t.identifier;o.e0=e.timeStamp}},{passive:true});
    this.addEventListener('touchmove',ruch,{passive:false});
    this.addEventListener('touchend',e=>{const t=T(e);if(!t)return;e.preventDefault();zgub(t,e);up(1,e.timeStamp)},{passive:false});this.addEventListener('touchcancel',e=>{if(T(e))up(0)});
    this.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;e.preventDefault();down(this,e.clientX,e.clientY);  
      const m=e=>move(e.clientX,e.clientY),u=e=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u);removeEventListener('pointercancel',u);up(e.type==='pointerup')};addEventListener('pointermove',m);addEventListener('pointerup',u);addEventListener('pointercancel',u)});
    this.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()})}})}
$26pas=pas,$26pasN=pasN,$26drgIn=drgIn,$26swoja=swoja,$26pasInit=pasInit})();
// core/superseria.js
let $27para,$27porzadek,$27rozlacz,$27polacz,$27przenies,$27nastepne;
(()=>{const para=(ex,i)=>ex[i]&&ex[i].ss?ex.findIndex((e,k)=>k!==i&&e.ss===ex[i].ss):-1;
function porzadek(ex){ex.forEach((e,i)=>{const j=para(ex,i);if(e.ss&&(j<0||Math.abs(i-j)!==1||ex.filter(x=>x.ss===e.ss).length!==2))e._=1});for(const e of ex)if(e._){delete e._;delete e.ss}return ex}
const rozlacz=(ex,i)=>{const j=para(ex,i);delete ex[i].ss;if(j>=0)delete ex[j].ss;return ex};
function polacz(ex,i,j,id){  
  const a=ex[i],b=ex[j];rozlacz(ex,i);rozlacz(ex,j);ex.splice(j,1);ex.splice(ex.indexOf(a)+1,0,b);a.ss=b.ss=id;return porzadek(ex)}
function przenies(ex,a,b){  
  const p=para(ex,a),P=p>=0&&ex[p],[e]=ex.splice(a,1);ex.splice(b,0,e);
  if(P&&b!==p){ex.splice(ex.indexOf(P),1);ex.splice(ex.indexOf(e)+(p>a?1:0),0,P)}return porzadek(ex)}
function nastepne(ex,i){const j=para(ex,i);if(j<0)return null;const n=k=>ex[k].sets.filter(s=>s.done).length,c=[i,j].filter(k=>ex[k].sets.some(s=>!s.done)).sort((a,b)=>n(a)-n(b)||a-b)[0];
  return c==null?null:{i:c,bez:c!==i&&n(c)<n(i)}}
$27para=para,$27porzadek=porzadek,$27rozlacz=rozlacz,$27polacz=polacz,$27przenies=przenies,$27nastepne=nastepne})();
// ui/klocki.js
let $28zakres,$28repsZ,$28zCiezarem,$28zmien,$28klocek,$28klockiInit;
(()=>{const BWX=$13BWX,LOADED=$13LOADED,alts=$13alts,cel=$13cel,kg=$13kg,range=$13range,naReke=$16naReke,nz=$0nz,pas=$26pas;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const UCH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h.01M16 6h.01M8 12h.01M16 12h.01M8 18h.01M16 18h.01"/></svg>';
const kon=t=>(String(t).match(/^\s*\d+(?:\s*[-–]\s*\d+)?\s*([a-z].*)$/i)||[])[1]||'';  
const zakres=e=>{const{lo,hi}=range(e.reps);return hi>0?{lo:Math.max(1,lo),hi}:{lo:8,hi:12}};
const repsZ=(e,lo,hi)=>{const k=kon(e.reps);return(lo===hi?String(lo):lo+'-'+hi)+(k&&!/^x\s*\d/i.test(k)?' '+k:'')};
const zCiezarem=n=>LOADED.test(n)||BWX.test(n);
const zmien=(e,f,v)=>{const x={...e},z=zakres(e);  
  if(f==='s')x.sets=v;else if(f==='lo')x.reps=repsZ(e,v,Math.max(v,z.hi));else if(f==='hi')x.reps=repsZ(e,Math.min(v,z.lo),v);else x.kg=v;return x};
const pole=(f,lab,v,u,cl='')=>`<label class="klf ${cl}"><span>${lab}</span>${pas('kl',v,u,`data-f="${f}"`)}</label>`;
function klocek(e,i,{nazwa,pod,cel:c,brak},on,maja,pr){  
  const z=zakres(e),t=on?cel(e):null,A=on?alts(e.name).filter(n=>!maja.has(nz(n))).slice(0,3):[];
  return`<div class="klk${on?' on':''}${pr?' tr-s'+pr:''}" data-i="${i}"><div class="klr"><button class="klu" data-i="${i}" aria-label="Przesuń: ${esc(nazwa)}. Strzałki w górę i w dół zmieniają kolejność">${UCH}</button><button class="plr" data-a="klOpen" data-i="${i}" aria-expanded="${!!on}"><span>${esc(nazwa)}<small>${pr===1?'superseria · ':''}${pod}</small></span><b${brak?' class="n"':''}>${c}</b></button></div>`+
    (on?`<div class="klp"><div class="klg">${pole('s','Serie',+e.sets||1,'')}${zCiezarem(e.name)?pole('w',naReke(e.name)?'Ciężar na rękę':'Ciężar',t?kg(t.w):'–','kg'):''}${pole('lo','Powtórzenia od',z.lo,'')}${pole('hi','Powtórzenia do',z.hi,'')}</div><p class="klt">Zamień na</p><div class="klz">${A.map(n=>`<button data-a="klZam" data-n="${esc(n)}">${esc(n)}</button>`).join('')}<button data-a="klInne">Inne z listy</button></div><div class="klb"><button class="plw" data-a="klDel">Usuń z planu</button>`+
      `<button class="plw" data-a="${e.ss?'ssX':'ssOt'}">${e.ss?'Rozłącz superserię':'Superseria'}</button>`+
      `<button class="plw" data-a="klOpen" data-i="${i}">Gotowe</button></div></div>`:'')+`</div>`}

let g=null,cb=null;
const S=()=>document.scrollingElement;
function start(u,e){const el=u.closest('.klk'),list=el.parentNode;list.classList.add('drg');el.classList.add('wez');  
  const pb=document.querySelector('.plb'),inne=pb?[...pb.querySelectorAll('[data-a=trSel]')].filter(b=>b.dataset.id!=='cardio'&&!b.hasAttribute('aria-expanded')):[];
  if(inne.length)pb.classList.add('cel');  
  const R=[...list.querySelectorAll('.klk')].map(x=>{const q=x.getBoundingClientRect();return{x,t:q.top+S().scrollTop,h:q.height}}),i=R.findIndex(r=>r.x===el);
  g={u,el,list,R,i,n:i,st:parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--st'))||0,pid:e.pointerId,x:e.clientX,y:e.clientY,pb:inne.length?pb:null,inne,cel:null,c0:R[i].t+R[i].h/2};
  try{u.setPointerCapture(e.pointerId)}catch(_){}rusz();g.raf=requestAnimationFrame(tik)}
function rusz(){const{el,R,i}=g,sy=S().scrollTop,Y=g.y+sy;let nad=null;
  if(g.pb){const q=g.pb.getBoundingClientRect();if(g.y>q.top-6){nad=g.inne.find(b=>{const r=b.getBoundingClientRect();return g.x>=r.left-3&&g.x<=r.right+3})||null;g.pas=1}else g.pas=0}
  if(nad!==g.cel){if(g.cel)g.cel.classList.remove('nad');if(nad){nad.classList.add('nad');drg()}g.cel=nad}
  let n=i;if(!g.pas){n=0;for(let k=0;k<R.length;k++)if(k!==i&&Y>R[k].t+R[k].h/2)n++}
  if(n!==g.n){g.n=n;drg()}
  R.forEach((r,k)=>{if(k!==i)r.x.style.transform=k>i&&k<=n?`translateY(${-R[i].h}px)`:k<i&&k>=n?`translateY(${R[i].h}px)`:''});
  el.style.transform=g.pas?`translateY(${g.pb.closest('.dk').getBoundingClientRect().top+sy-12-R[i].h-R[i].t}px)`:`translateY(${Y-g.c0}px)`}
const drg=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}};
function tik(){if(!g)return;const top=g.st,h=(document.querySelector('.dk')||document.querySelector('#nav')).getBoundingClientRect().top;  
  if(g.pas){const b=g.pb;b.scrollLeft+=g.x<36?-6:g.x>innerWidth-36?6:0;rusz()}
  else{const v=g.y<top+50?-7:g.y>h-50&&g.list.getBoundingClientRect().bottom>h-8?7:0;if(v){const a=S().scrollTop;S().scrollTop=a+v;if(S().scrollTop!==a)rusz()}}
  g.raf=requestAnimationFrame(tik)}
function koniec(ok){const o=g;if(!o)return;g=null;cancelAnimationFrame(o.raf);o.list.classList.remove('drg');o.el.classList.remove('wez');o.R.forEach(r=>r.x.style.transform='');
  if(o.pb){o.pb.classList.remove('cel');if(o.cel)o.cel.classList.remove('nad')}
  if(!ok)return;if(o.cel)cb.plan(o.i,o.cel.dataset.id);else if(!o.pas&&o.n!==o.i)cb.miejsce(o.i,o.n)}
function klockiInit(c){cb=c;
  addEventListener('pointerdown',e=>{const u=e.target.closest&&e.target.closest('.klu');if(!u||e.button)return;if(g)return koniec(0);start(u,e)});
  addEventListener('pointermove',e=>{if(g&&e.pointerId===g.pid){g.x=e.clientX;g.y=e.clientY;rusz()}});
  addEventListener('pointerup',e=>{if(g&&e.pointerId===g.pid){g.x=e.clientX;g.y=e.clientY;rusz();koniec(1)}});addEventListener('pointercancel',e=>{if(g&&e.pointerId===g.pid)koniec(0)});
  addEventListener('keydown',e=>{const u=e.target.closest&&e.target.closest('.klu'),d=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0;if(!u||!d)return;e.preventDefault();const i=+u.dataset.i,n=document.querySelectorAll('.klk').length;if(i+d<0||i+d>=n)return;cb.miejsce(i,i+d);const b=document.querySelector(`.klu[data-i="${i+d}"]`);if(b)b.focus()})}
$28zakres=zakres,$28repsZ=repsZ,$28zCiezarem=zCiezarem,$28zmien=zmien,$28klocek=klocek,$28klockiInit=klockiInit})();
// ui/trening.js
let $29lam,$29slowo,$29sztanga,$29serTx,$29gryf,$29naGryf,$29wiersz,$29szb,$29gotowe,$29gora,$29PGN,$29sledzone,$29progres,$29progresAll,$29historia,$29historiaAll,$29bokInit;
(()=>{const wsorted=$2wsorted,dlabel=$0dlabel,dshort=$0dshort,e1=$0e1,monday=$0monday,num=$0num,nz=$0nz,pd=$0pd,pl=$0pl,r=$0r,same=$0same,today=$0today,BAR=$13BAR,BWX=$13BWX,MAIN=$13MAIN,NOBAR=$13NOBAR,PACKO=$13PACKO,PACKS=$13PACKS,PLATES=$13PLATES,cel=$13cel,WD=$13WD,WDG=$13WDG,WDL=$13WDL,cHabit=$13cHabit,cardios=$13cardios,cdist=$13cdist,domyslny=$13domyslny,doneWk=$13doneWk,goalTxt=$13goalTxt,jp=$13jp,kg=$13kg,missed=$13missed,nextT=$13nextT,packD=$13packD,plan12=$13plan12,plany=$13plany,wkP=$13wkP,range=$13range,routineEx=$13routineEx,tgs=$13tgs,tgso=$13tgso,trwaPrz=$13trwaPrz,label=$21label,prosto=$21prosto,setTxt=$21setTxt,albumOf=$22albumOf,count=$22count,pas=$26pas,para=$27para,ileNie=$11ileNie,klocek=$28klocek;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),nb=s=>String(s).replace(/ /g,'\u00a0');
const lam=s=>esc(s).replace(/[\/+]/g,'$&<wbr>'),slowo=s=>Math.max(...String(s).split(/[\s\/+-]+/).map(x=>x.length));
const GO='<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',OK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l6 6L20 6"/></svg>',PLUS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>';

const TAL={25:[78,13],20:[78,11],15:[66,9],10:[54,8],5:[42,7],2.5:[32,5],1.25:[25,4]};
function sztanga(w){  
  let x=(w-20)/2;const L=[];for(const p of PLATES)while(x>=p-1e-9){L.push(p);x-=p}
  const sum=L.reduce((s,p)=>s+TAL[p][1]+2,0),k=Math.min(1.5,74/(sum||1));let o=84,g='';
  L.forEach((p,i)=>{const[h,b]=TAL[p],q=b*k;g+=`<g class="tal" style="--i:${i}"><rect x="${(170+o).toFixed(1)}" y="${42-h/2}" width="${q.toFixed(1)}" height="${h}" rx="1.5"/></g><g class="tal l" style="--i:${i}"><rect x="${(170-o-q).toFixed(1)}" y="${42-h/2}" width="${q.toFixed(1)}" height="${h}" rx="1.5"/></g>`;o+=q+2*k});
  return`<svg class="szg" viewBox="0 0 340 84" aria-hidden="true"><path d="M2 39h78v6H2zM260 39h78v6h-78zM80 40.5h180v3H80zM78 33h4v18h-4zM258 33h4v18h-4z"/>${g}</svg>`}

const serTx=(n,L)=>{const g=[];for(const s of L){const w=num(s.w)>0?(BWX.test(n)?'+':'')+kg(num(s.w)):'',l=g[g.length-1];if(l&&l.w===w)l.r.push(s.r);else g.push({w,r:[s.r]})}
  return g.map(x=>(x.w?x.w+'\u00a0×\u00a0':'')+x.r.join(', ')).join(' · ')};  
const dzis=(x,zap,sam)=>{const L=wsorted().filter(w=>w.end&&!w.kind&&!w.imp),d=w=>w.date===today()||w.id===zap;return x&&L.find(w=>same(w.name,x.name)&&(d(w)||x.d!=null&&w.date>=monday()))||(sam||!x)&&L.find(w=>d(w)&&(!x||!plany().some(q=>same(q.name,w.name))))||null};
const zrob=w=>{const n=w.ex.length-3;return`<button class="tr-zr" data-a="showW" data-id="${esc(w.id)}"><span><small>${w.date===today()?'Zapisane dziś':'Zapisane: '+esc(dlabel(w.date))+', '+dshort(w.date)}</small>${w.ex.slice(0,n>1?3:4).map(e=>`<span>${esc(label(e.name))} <b>${esc(serTx(e.name,e.sets))}</b></span>`).join('')}${n>1?`<small>+ ${cw(n)}</small>`:''}${(w.nie||[]).some(e=>!e.zs)?`<small>Nieodhaczone: ${ser(ileNie(w))}</small>`:''}</span>${GO}</button>`};
const roz=(n,t)=>{const L=t.L;if(!L)return'Twój ciężar na start';if(t.jak)return'';const d=t.w-L.w;  
  if(t.why==='przerwa'||t.why==='poprz')return'lżej po przerwie';if(t.why==='lzej')return'lżejszy tydzień';
  if(d>1e-6)return'+'+nb(kg(d)+' kg');if(d<-1e-6)return'−'+nb(kg(-d)+' kg');
  return t.r>L.r?'+'+nb((t.r-L.r)+' '+jp(n)):t.r<L.r?'−'+nb((L.r-t.r)+' '+jp(n)):''};  
const ser=n=>pl(n,'seria','serie','serii'),cw=n=>pl(n,'ćwiczenie','ćwiczenia','ćwiczeń');
const tasma=(x,now)=>{const zr=doneWk(x.name);return x.d===now&&!zr?'Dziś':zr?'Zrobiony w tym tygodniu':missed().some(m=>m.id===x.id)?'Do nadrobienia z '+WDG[x.d]:x.d!=null&&!(wkP(x)<(now+6)%7&&trwaPrz()&&x.id===domyslny())?((x.d-now+7)%7===1?'Jutro':WDL[x.d]):'Następny w kolejce'};  
const gryf=n=>BAR.test(n)&&!NOBAR.test(n),naGryf=e=>e.t&&e.t.w>=20&&BAR.test(e.name)&&!NOBAR.test(e.name);
const swiezy=()=>!wsorted().some(w=>w.end&&!w.kind);  
const slowem=e=>{const m=/^\s*(\d+)\s*(?:[-–]\s*(\d+))?\s*$/.exec(e.reps),n=+e.sets||1;return m?`<i>${ser(n)} po</i>${m[1]}${m[2]?'–'+m[2]:''} <i>${jp(e.name)==='s'?'s':m[2]||m[1]!=='1'?'razy':'raz'}</i>`:esc(goalTxt(e.sets,e.reps))};  
const wiersz=(e,t)=>{const s=ser(+e.sets||1);  
  return t?{nazwa:label(e.name),pod:[s,t.why==='nowy'?'nowy ciężar, ile dasz radę':roz(e.name,t)].filter(Boolean).join(' · '),cel:tgso(e.name,t)}:{nazwa:label(e.name),pod:esc(prosto(e.name))||(swiezy()?'':'pierwszy raz'),cel:swiezy()?slowem(e):esc(goalTxt(e.sets,e.reps)),brak:1}};
const szb=e=>`${sztanga(e.t.w)}<p>${esc(label(e.name))}: ${e.t.w>20?'na stronę <b>'+nb(kg((e.t.w-20)/2)+' kg')+'</b>':'sam gryf'}</p>`;
function plakat(x,now,on,cicho,zr){  
  const E=x.ex.map(e=>({...e,t:cel(e)})),b=on!=null&&E[on]&&naGryf(E[on])?E[on]:E.find(naGryf),maja=new Set(x.ex.map(e=>nz(e.name)));
  return`<div class="plk${cicho?' cicho':''}"><p class="plt"><i>${zr&&same(zr.name,x.name)&&zr.date===today()?'Zrobiony dziś':tasma(x,now)}</i><span>${ser(x.ex.reduce((n,e)=>n+(+e.sets||1),0))}</span></p><h2 class="${x.name.length>12||slowo(x.name)>10?'dl':''}">${lam(x.name)}</h2>`+
    (zr?zrob(zr):b?`<div class="szb">${szb(b)}</div>`:'')+
    (zr?'<p class="tr-nast">Następnym razem</p>':'')+`<div class="pll" data-id="${esc(x.id)}">${E.map((e,i)=>{const j=para(E,i);return klocek(e,i,wiersz(e,e.t),on===i,maja,j<0?0:j>i?1:2)}).join('')}</div><div class="klx"><button class="kla" data-a="klAdd">${PLUS}Dodaj ćwiczenie</button><button class="ib" data-a="editR" data-id="${esc(x.id)}" aria-label="Nazwa i dzień: ${esc(x.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/></svg></button></div></div>`}
const cardioN=()=>{const ch=cHabit(),l=cardios().sort((a,b)=>b.start-a.start)[0];return ch?ch.name:l?l.name:'Basen'};
function plakatC(now){  
  const ch=cHabit(),l=cardios().sort((a,b)=>b.start-a.start)[0],n=cardioN(),tu=cardios().some(w=>w.date===today());
  return`<div class="plk"><p class="plt"><i>${tu?'Zrobione dziś':ch&&ch.d===now?'Dziś':ch?WDL[ch.d]:'Cardio'}</i><span>${l?'ostatnio '+dshort(l.date)+', '+l.min+'\u00a0min'+(l.m?', '+cdist(l):''):'zapisz po wszystkim'}</span></p><h2>${esc(n)}</h2>`+
    `<button class="plw" data-a="cardio" data-n="${esc(n)}">Dystans, inny dzień albo inne cardio</button></div>`}
const gotowe=(ile,od)=>PACKO.slice(0,ile).map((i,n)=>{const p=PACKS[i],D=packD(p,od);return`<button class="tr-gp" data-a="addPack" data-i="${i}"><i>${p.ile}</i><span><b>${esc(p.name)}</b><small>${n?'':'najprostszy · '}${D[0]==null?'po kolei, bez stałych dni':D.map(d=>d===od?'dziś':WD[d].toLowerCase()).join(', ')}</small></span></button>`}).join('');
const pulpit=(x,sel,min,dni,mow,zw)=>`<div class="dk${zw?' zw':''}">`+(zw?'':x?`<div class="pls"><button class="btn" data-a="start" data-id="${esc(x.id)}"${x.ex.length?'':' disabled'}>Start</button>${mow}</div>`:sel==='cardio'?(n=>`<div class="pls row qa it">${pas('min',min(n),'min')}<button class="btn" data-a="cQuick" data-n="${esc(n)}">Zapisz</button></div>`)(cardioN()):`<div class="pls"><button class="btn b2" data-a="zpNew">Mam swój plan</button><button class="btn b2" data-a="start">Bez planu</button>${mow}</div>`)+dni+`</div>`;
function gora(sel,min,gear,on,cicho,mow='',zap,zw){  
  const rs=plany(),now=new Date().getDay(),ms=new Set(missed().map(x=>x.id)),ch=cHabit(),cd=cardios(),ct=cd.some(w=>w.date===today());
  const sam=sel==='cardio'?!cd.length:!rs.some(x=>x.id===sel);if(sam)sel=domyslny(rs);const zwi=!!sel&&zw===sel;  
  const tab=(id,d,bez,n,done,miss)=>`<button data-a="trSel" data-id="${esc(id)}" aria-pressed="${sel===id&&!zwi}"${sel===id?` aria-expanded="${!zwi}"`:''} class="${miss?'ms':''}" aria-label="${d===now?'Dziś':d!=null?WDL[d]:bez}: ${esc(n)}${done?', zrobiony w tym tygodniu':miss?', do nadrobienia':''}"><small>${d===now?'Dziś':d!=null?WD[d]:bez}${done?OK:''}</small>${(n+'').length>16?`<span class="dl">${esc(n)}</span>`:esc(n)}</button>`;
  const T=rs.map(x=>({w:wkP(x),h:tab(x.id,x.d,'Plan',x.name,doneWk(x.name),ms.has(x.id))}));
  if(cd.length)T.push(  {w:ch?(ch.d+6)%7+.5:9.5,h:tab('cardio',ch?ch.d:null,'Cardio',ch?ch.name:'Basen',ch?doneC():ct,false)});
  const x=rs.find(x=>x.id===sel);
  return`<div class="band tr"><div class="bar"><h1 style="text-align:left;padding-left:4px">Trening</h1>${gear}</div>`+
    (x?plakat(x,now,on,cicho,dzis(x,zap,sam)):sel==='cardio'?plakatC(now):`<div class="plk">${(z=>z?zrob(z):'')(dzis(null,zap))}<h2 class="dl">Wybierz plan</h2><p class="plo">Szlif policzy ciężary na każdy następny raz.</p></div><div class="tr-gps">${gotowe(3,now)}</div>`)+
    `<div class="plf">${x||sel==='cardio'?'<button class="plw" data-a="start">Bez planu</button>':''}${cd.length?'':'<button class="plw" data-a="cardio">Basen albo cardio</button>'}</div>`+
    pulpit(x,sel,min,T.length?`<div class="dnr"><div class="plb">${T.sort((a,b)=>a.w-b.w).map(t=>t.h).join('')}</div>${zwi&&x&&x.ex.length?`<button data-a="start" data-id="${esc(x.id)}" class="pl1 pst">Start</button>`:`<button data-a="trPlus" class="pl1" aria-label="Dodaj plan">${PLUS}</button>`}</div>`:'',mow,!!T.length&&zwi)+`</div>`}
const doneC=()=>cardios().some(w=>w.date>=monday());

const BOJE=[/sztangi na ławce/i,/Przysiad ze/i,/^Martwy ciąg$/i,/OHP|żołniersk/i,/Podciąganie na drążku/i,/Wiosłowanie sztangą/i,/rumuński/i,/skosie/i];
const boj=n=>{const i=BOJE.findIndex(re=>re.test(n));return i<0?MAIN.test(n)?BOJE.length:99:i};
const lista=()=>routineEx().map((e,i)=>({...e,i,b:boj(e.name),p:e.hi>0?plan12(e.name,e.lo,e.hi):null})).filter(e=>e.p).sort((a,b)=>a.b-b.b||a.i-b.i);
function pasek(e){  
  const p=e.p,z=p.out[11],o=p.o,rec=p.rec,cur=p.L.rec,cel=z.w+o>0?e1(z.w+o,Math.max(1,z.r)):0;if(!(rec>0&&cur>0))return{b:'',t:''};
  const mx=Math.max(rec,cel,cur),pr=x=>(x/mx*100).toFixed(1)+'%',ile=Math.min(100,Math.floor(cur/rec*100+1e-6));
  return{b:`<i class="pgb" aria-hidden="true">${cel>cur?`<s style="width:${pr(cel)}"></s>`:''}<u style="width:${pr(Math.min(cur,mx))}"></u><em style="left:${pr(Math.min(rec,mx))}"></em></i>`,t:ile>=100?'':ile+'% rekordu'}}
const wierszP=e=>{const p=e.p,q=pasek(e);return`<button class="row pg" data-a="prog" data-n="${esc(e.name)}" aria-label="${esc(label(e.name))}${q.t?', '+q.t.replace(/<[^>]*>/g,''):''}: teraz ${tgs(e.name,p.L.w,p.L.r)}, za 12 tygodni ${tgso(e.name,p.out[11])}"><div><span class="pnz">${esc(label(e.name))}${q.t?`<small>${q.t}</small>`:''}</span><span class="pgl"><b>${tgs(e.name,p.L.w,p.L.r)}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6"/></svg><b class="now">${tgso(e.name,p.out[11])}</b></span>${q.b}</div></button>`};
const PGN=5;
const sledz=L=>{const w=S.settings.pgs;if(Array.isArray(w)){const o=w.map(n=>L.find(e=>same(e.name,n))).filter(Boolean);if(o.length)return o}const g=L.filter(e=>e.b<99);return(g.length>2?g:L).slice(0,PGN)};
const sledzone=()=>sledz(lista()).map(e=>e.name);
function progres(part=''){const L=lista();if(!L.length)return part&&`<div class="sec"><div class="sh"><h2>Progres</h2></div><div class="card">${part}</div></div>`;const W=sledz(L);  
  return`<div class="sec"><div class="sh"><h2>Progres</h2><span>za 12 tygodni</span></div><div class="card">${W.map(wierszP).join('')}<button class="row addrow" data-a="progAll" aria-label="Wszystkie (${L.length}): progres">Wszystkie (${L.length})</button>${part}</div></div>`}
const PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l6 6L20 6"/></svg>';
function progresAll(){const L=lista(),W=sledz(L),on=new Set(W.map(e=>e.name)),k=(t,l)=>l.length?`<h3 class="fh">${t}</h3><div class="card">${l.map(e=>`<div class="pgw"><button class="pgk" data-a="pgSet" data-n="${esc(e.name)}" aria-pressed="${on.has(e.name)}" aria-label="Śledź: ${esc(label(e.name))}"><i>${PIN}</i></button>${wierszP(e)}</div>`).join('')}</div>`:'';
  return k('Śledzone',W)+`<p class="cap" style="padding-left:0">Na ekranie Trening najwyżej ${PGN}.</p>`+k('Pozostałe',L.filter(e=>!on.has(e.name)))}

const MS=['sty','lut','mar','kwi','maj','cze','lip','sie','wrz','paź','lis','gru'];
const zrodlo=w=>w.imp?typeof w.imp==='string'?(w.imp==='Strong'?'ze ':'z ')+w.imp:'z notatek':'';
function wierszH(w){
  const d=pd(w.date),data=`<span class="hd"><b>${d.getDate()}</b>${MS[d.getMonth()]}</span>`,at=`class="row hw1" data-a="showW" data-id="${esc(w.id)}"`;
  if(w.kind)return`<button ${at}>${data}<div><strong>${esc(w.name)}</strong><small>${w.min}\u00a0min${w.m?' · '+cdist(w):''}</small></div>${GO}</button>`;
  const a=albumOf1(w.id),n=w.ex.reduce((n,e)=>n+e.sets.length,0),T=a?a.tracks.slice(0,2):[];
  const min=!w.imp||typeof w.imp==='string'?r((w.end-w.start)/6e4):0;
  return`<button ${at}>${data}<div><strong>${esc(w.name)}</strong>${T.length?`<span class="hx">${T.map(t=>esc(label(t.name))+' '+nb(esc(setTxt(t.name,t.top.w,t.top.r)))).join(', ')}</span>`:''}<small>${[ser(n),min>1&&min+'\u00a0min',esc(zrodlo(w))].filter(Boolean).join(' · ')}</small></div>${GO}</button>`}
let A1=null;const albumOf1=id=>A1?A1(id):albumOf(id);
const zPlyt=f=>{count();A1=id=>albumOf(id,1);try{return f()}finally{A1=null}};  
function historia(){return zPlyt(()=>{const L=wsorted().filter(w=>w.end);
  return`<div class="sec"><div class="sh"><h2>Historia</h2></div>`+(L.length?`<div class="card">${L.slice(0,5).map(wierszH).join('')}<button class="row addrow" data-a="histAll" aria-label="Wszystkie (${L.length}): historia">Wszystkie (${L.length})</button></div>`
    :`<div class="card"><div class="empty">Tu będą Twoje treningi.</div><button class="row" data-a="hsNew"><div>Mam historię w innej aplikacji<small>Hevy, Strong albo FitNotes</small></div>${GO}</button></div>`)+`</div>`})}
const MIES=['Styczeń','Luty','Marzec','Kwiecień','Maj','Czerwiec','Lipiec','Sierpień','Wrzesień','Październik','Listopad','Grudzień'];
function historiaAll(){return zPlyt(()=>{const g={};for(const w of wsorted())if(w.end)(g[w.date.slice(0,7)]??=[]).push(w);
  return Object.entries(g).map(([k,l])=>`<h3 class="fh">${MIES[+k.slice(5)-1]} ${k.slice(0,4)}</h3><div class="card">${l.map(wierszH).join('')}</div>`).join('')})}

function bokInit(wybierz){let g=null;
  const dni=()=>[...document.querySelectorAll('.plb [data-a=trSel]')],cicho=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  addEventListener('touchstart',e=>{const p=e.target.closest&&e.target.closest('.plk');g=null;if(!p||e.touches.length>1||e.target.closest('.klu,.klp,pas-n'))return;const t=e.touches[0],D=dni(),i=D.findIndex(b=>b.hasAttribute('aria-expanded'));if(t.clientX<24||i<0)return;g={p,x:t.clientX,y:t.clientY,i,D,os:0,dx:0}},{passive:true});
  addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;if(!g.os){if(Math.hypot(dx,dy)<10)return;if(Math.abs(dx)<1.3*Math.abs(dy)){g=null;return}g.os=1}
    g.dx=dx;g.n=g.i+(dx<0?1:-1);g.p.style.transform=`translateX(${g.D[g.n]?dx:dx/5}px)`;g.D.forEach((b,k)=>b.classList.toggle('nad',k===g.n&&Math.abs(dx)>=64))},{passive:true});
  const koniec=ok=>{const o=g;g=null;if(!o||!o.os)return;o.D.forEach(b=>b.classList.remove('nad'));const b=o.D[o.n],s=Math.sign(o.dx);
    if(!ok||!b||Math.abs(o.dx)<64){o.p.style.transition=cicho()?'':'transform .18s';o.p.style.transform='';return}
    wybierz(b.dataset.id);const n=document.querySelector('.plk');if(n&&!cicho())n.animate([{transform:`translateX(${-s*innerWidth*.7}px)`},{transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.8,.3,1)'})};
  addEventListener('touchend',()=>koniec(1));addEventListener('touchcancel',()=>koniec(0))}
$29lam=lam,$29slowo=slowo,$29sztanga=sztanga,$29serTx=serTx,$29gryf=gryf,$29naGryf=naGryf,$29wiersz=wiersz,$29szb=szb,$29gotowe=gotowe,$29gora=gora,$29PGN=PGN,$29sledzone=sledzone,$29progres=progres,$29progresAll=progresAll,$29historia=historia,$29historiaAll=historiaAll,$29bokInit=bokInit})();
// ui/partie.js
let $30partieB,$30partieH,$30lezyT,$30wierszeO,$30ostatnioH,$30dawniejH,$30ostatnieH;
(()=>{const dshort=$0dshort,today=$0today,tydzien=$18tydzien,lezy=$18lezy,ostatnie=$20ostatnie,dawniej=$20dawniej,BWX=$13BWX,kg=$13kg,tgs=$13tgs,serTx=$29serTx;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),pol=x=>String(Math.round(x));
const wiersze=()=>tydzien().map(x=>({...x,z:x.zw==null?0:Math.round(x.zw)})).filter(x=>x.ile>0||x.z>0);
const partieB=()=>wiersze().length?'<button class="row addrow" data-a="seriePt">Serie na partię</button>':'';  
function partieH(){  
  const L=wiersze();
  const mx=Math.max(...L.map(x=>Math.max(Math.round(x.ile),x.z))),pr=x=>(x/mx*100).toFixed(1)+'%';
  return`<p class="fh">Ostatnie 7 dni</p><div class="card ptg">${L.map(x=>`<div class="row"><span>${x.n}</span><i class="pgb" aria-hidden="true"><u style="width:${pr(Math.round(x.ile))}"></u>${x.z?`<em style="left:${pr(x.z)}"></em>`:''}</i><b>${pol(x.ile)}</b><small>${x.z?'zwykle '+x.z:''}</small></div>`).join('')}</div>`}
const lezyT=w=>{const z=lezy(w);return z?` ${z.n}: ostatnio ${z.ile} dni temu, zwykle co ${z.zw}.`:''};
const rok=d=>dshort(d)+(d.slice(0,4)===today().slice(0,4)?'':' '+d.slice(0,4));
const wierszeO=(n,L)=>`<ul class="osl">${L.map(x=>`<li><span>${rok(x.date)}</span><b>${esc(serTx(n,x.sets))}</b></li>`).join('')}</ul>`;
const STR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
function ostatnioH(n,skip,naReke,on){const L=ostatnie(n,skip);if(!L.length)return'';const t='Ostatnio'+(naReke?' na rękę':'');
  if(L.length<2)return`<p>${t}${naReke?':':''} ${esc(serTx(n,L[0].sets))}</p>`;
  return`<button class="ost" data-a="ostat" data-n="${esc(n)}" aria-expanded="${!!on}"><span>${on?t:t+(naReke?': ':' ')+esc(serTx(n,L[0].sets))}</span>${STR}</button>${on?wierszeO(n,L):''}`}
const dawniejH=n=>{const x=dawniej(n);if(!x||ostatnie(n).some(o=>o.date===x.byl.date))return'';   const R=x.byl.r===x.jest.r&&x.byl.w>0&&x.jest.w>0&&!BWX.test(n),t=s=>R?kg(s.w)+'\u00a0kg':tgs(n,s.w,s.r),a=t(x.byl),b=t(x.jest);   return`<p class="dwn">${['Miesiąc','Dwa miesiące','Trzy miesiące'][x.mies-1]} temu <b>${esc(a)}</b>, teraz ${a===b?'tyle samo':`<b>${esc(b)}</b>`}</p>`};
const ostatnieH=n=>{const L=ostatnie(n);return L.length?wierszeO(n,L):''};
$30partieB=partieB,$30partieH=partieH,$30lezyT=lezyT,$30wierszeO=wierszeO,$30ostatnioH=ostatnioH,$30dawniejH=dawniejH,$30ostatnieH=ostatnieH})();
// ui/ruch.js
let $31calm,$31$,$31TAU,$31na,$31daj,$31bezLotu,$31Pole,$31napis;
(()=>{const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,$=s=>document.querySelector(s),TAU=Math.PI*2;
const Z={};const na=(n,f)=>{(Z[n]=Z[n]||[]).push(f)},daj=(n,o)=>{for(const f of Z[n]||[])f(o)};
const bezLotu=new Set();  

class Pole{  
  constructor(o){this.c=document.createElement('canvas');this.c.className=o.klasa;this.c.setAttribute('aria-hidden','true');Object.assign(this,{k:9,tl:.72,fale:[],W:0,H:0,n:0,raf:0,sy:0},o);this.x=this.c.getContext('2d')}
  rozmiar(){const W=this.c.clientWidth,H=this.c.clientHeight,d=Math.min(this.pel?2:3,devicePixelRatio||1);if(!W||!H)return false;if(W===this.W&&H===this.H)return true;
    const K=Math.ceil(W/this.s),R=Math.ceil(H/this.s),n=K*R,r=new Float32Array(n),v=new Float32Array(n);
    for(let y=0;y<R;y++)for(let x=0;x<K;x++)r[y*K+x]=x<this.K&&y<this.R?this.r[y*this.K+x]:this.n?this.min:0;  
    Object.assign(this,{W,H,K,R,n,r,v,t:new Float32Array(n).fill(this.min),od:null});this.d=d;this.wsz=1;this.c.width=W*d;this.c.height=H*d;this.x.setTransform(d,0,0,d,0,0);return true}
  cel(f){if(!this.rozmiar())return;for(let y=0,i=0;y<this.R;y++)for(let x=0;x<this.K;x++,i++)this.t[i]=f(x,y,i);calm()?this.stan():this.ruszaj()}
  fala(x,y,m=1){if(calm()||!this.W)return;this.fale.push({x,y,m,t:performance.now()});if(this.fale.length>5)this.fale.shift();this.ruszaj()}
  stan(){this.r.set(this.t);this.v.fill(0);this.wsz=1;this.rys(0)}
  ruszaj(){if(!this.raf){this.p=performance.now();this.raf=requestAnimationFrame(t=>this.klatka(t))}}
  klatka(T){this.raf=0;if(!this.c.isConnected)return;const dt=Math.min(.034,Math.max(.004,(T-this.p)/1000));this.p=T;let zyje=0,x0=1e4,x1=-1,y0=1e4,y1=-1;const K=this.K;const{r,v,t,n,od}=this,A=this.k*this.k*4,B=this.k*4*this.tl;
    for(let i=0;i<n;i++){if(od&&T<od[i]){zyje=1;continue}const d=t[i]-r[i];if(d<.01&&d>-.01&&v[i]<.05&&v[i]>-.05){if(r[i]===t[i]&&!v[i])continue;r[i]=t[i];v[i]=0}else{v[i]+=(d*A-v[i]*B)*dt;r[i]+=v[i]*dt;zyje=1}const x=i%K,y=(i-x)/K;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
    this.fale=this.fale.filter(f=>T-f.t<1100);if(this.fale.length||this.falo)this.wsz=1;this.falo=this.fale.length;if(this.wsz||x1>=0)this.rys(T,x0,x1,y0,y1);if(zyje||this.fale.length)this.raf=requestAnimationFrame(t=>this.klatka(t))}
  znaczki(){const M=this.max*1.5,b=Math.ceil(M*this.d)*2+2,n=Math.ceil(M*8)+1,a=document.createElement('canvas');a.width=b*n;a.height=b;const c=a.getContext('2d');c.fillStyle=this.kol;for(let i=0;i<n;i++){c.beginPath();c.arc(b*i+b/2,b/2,i/8*this.d,0,TAU);c.fill()}this.zn={a,b,d:this.d};return this.zn}  
  rys(T,x0,x1,y0,y1){const{x:c,s,K,R,r,max,fale}=this,h=s/2,M=max*1.5,z=Math.ceil((M-h)/s);if(this.wsz){this.wsz=0;x0=y0=0;x1=K-1;y1=R-1}  
    const ax=Math.floor(x0*s+h-M-1),ay=Math.floor(y0*s+h-M-1),aw=Math.ceil((x1-x0)*s+2*M+3),ah=Math.ceil((y1-y0)*s+2*M+3);c.save();c.beginPath();c.rect(ax,ay,aw,ah);c.clip();c.clearRect(ax,ay,aw,ah);x0=Math.max(0,x0-2*z);y0=Math.max(0,y0-2*z);x1=Math.min(K-1,x1+2*z);y1=Math.min(R-1,y1+2*z);
    const N=this.pel&&(this.zn&&this.zn.d===this.d?this.zn:this.znaczki()),nb=N&&N.b/N.d;c.fillStyle=this.kol;c.beginPath();
    const F=fale.map(f=>{const a=(T-f.t)/1000;return{x:f.x,y:f.y,R:a*520,m:f.m*Math.max(0,1-a/1.1)*max*.75}}).filter(f=>f.R>=0);
    for(let y=y0;y<=y1;y++)for(let x=x0,i=y*K+x0;x<=x1;x++,i++){let q=r[i];const X=x*s+h,Y=y*s+h;let dx=0,dy=0;
      for(const f of F){const a=X-f.x,b=Y-f.y,d=Math.sqrt(a*a+b*b)||1,u=(d-f.R)/34;if(u>-2.4&&u<2.4){const g=Math.exp(-u*u)*f.m;q+=g;dx+=a/d*g*1.6;dy+=b/d*g*1.6}}  
      if(q<.15)continue;if(q>M)q=M;if(N){c.drawImage(N.a,Math.round(q*8)*N.b,0,N.b,N.b,X+dx-nb/2,Y+dy-nb/2,nb,nb);continue}c.moveTo(X+dx+q,Y+dy);c.arc(X+dx,Y+dy,q,0,TAU)}
    if(!N)c.fill();c.restore()}}

let plansza=null;
const napis=(P,L,sr,dol)=>{  
  const k=L.join('|')+P.W+'x'+P.H+'d'+dol;if(plansza&&plansza.k===k)return plansza.m;const o=3,c=document.createElement('canvas');c.width=P.K*o;c.height=P.R*o;const x=c.getContext('2d',{willReadFrequently:true}),W=c.width,H=c.height*(sr?.6:dol?Math.min(.7,dol/P.H-.05):.7),y0=c.height*(sr?.2:.05),wys=H/L.length;x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';
  L.forEach((t,i)=>{x.font='400 100px Anton,Impact,sans-serif';const m=x.measureText(sr?t:t.replace(/\d/g,'0')),q=x.measureText('0'),h=q.actualBoundingBoxAscent,z=Math.min(W*.9/m.width,wys*.9/h);x.font=`400 ${100*z}px Anton,Impact,sans-serif`;x.fillText(t,W/2,y0+wys*i+(wys+h*z)/2)});
  const d=x.getImageData(0,0,c.width,c.height).data,m=new Float32Array(P.n);for(let y=0;y<P.R;y++)for(let X=0;X<P.K;X++){let s=0;for(let a=0;a<o;a++)for(let b=0;b<o;b++)s+=d[((y*o+a)*c.width+X*o+b)*4+3];m[y*P.K+X]=s/(255*o*o)}plansza={k,m};return m};
$31calm=calm,$31$=$,$31TAU=TAU,$31na=na,$31daj=daj,$31bezLotu=bezLotu,$31Pole=Pole,$31napis=napis})();
// ui/ruch-arkusz.js
(()=>{const calm=$31calm,$=$31$;
arkInit;
{const shade=$('#shade'),sh=$('#sheet');let byl=shade.classList.contains('on'),g=null,zam=()=>{};
new MutationObserver(()=>{const on=shade.classList.contains('on');if(on&&!byl&&!calm()&&!document.body.classList.contains('kb')){sh.animate([{transform:'translateY(48%)'},{transform:'none'}],{duration:300,easing:'cubic-bezier(.16,1,.3,1)'});shade.animate([{backgroundColor:'#0000'},{}],{duration:200})}if(!on)czysc();byl=on}).observe(shade,{attributes:true,attributeFilter:['class']});
const czysc=()=>{g=null;sh.style.transform='';sh.style.transition='';shade.style.background=''};
sh.addEventListener('touchstart',e=>{if(g&&g.on)return pusc({type:'touchcancel',timeStamp:e.timeStamp});const t=e.touches[0];g=e.touches.length===1&&!document.body.classList.contains('kb')&&sh.scrollTop<=0&&!e.target.closest('input,textarea,select:not(#mpo),pas-n,prz-n,hs-n,.kes,.stos canvas,.mwb')?{x:t.clientX,y:t.clientY,on:0,h:[],od:e.target.id==='mpo'?5:2}:null;if(g&&sh.style.transition){sh.style.transition=''}},{passive:true});
sh.addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;if(!g.on){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)||dy<-4||sh.scrollTop>0||!e.cancelable){g=null;return}if(dy>=g.od&&dy>=Math.abs(dx)){e.preventDefault();g.pd=1}if(dy<10)return;g.on=1;g.y=t.clientY}
  e.preventDefault();const y=Math.max(0,t.clientY-g.y);g.d=y;g.h.push([e.timeStamp,t.clientY]);while(g.h.length>2&&e.timeStamp-g.h[0][0]>90)g.h.shift();sh.style.transform=`translateY(${y}px)`;shade.style.background=`rgba(0,0,0,${(.73*(1-Math.min(1,y/sh.offsetHeight))).toFixed(3)})`},{passive:false});
const stuk=e=>{const t=e.changedTouches[0],c=e.target,l=c.closest('label');if(!e.cancelable||c.id==='mpo'||l&&l.control&&l.control.matches('textarea,select,input:not([type=checkbox]):not([type=radio]):not([type=file])'))return;
  e.preventDefault();const h=c.isConnected?c:document.elementFromPoint(t.clientX,t.clientY);if(h)h.dispatchEvent(new PointerEvent('click',{bubbles:true,cancelable:true,composed:true,view:window,detail:1,clientX:t.clientX,clientY:t.clientY,pointerType:'touch'}))};
const pusc=e=>{const q=g;g=null;if(!q)return;if(!q.on){if(q.pd&&e.type==='touchend')stuk(e);return}if(e.cancelable)e.preventDefault();const a=q.h[0],b=q.h[q.h.length-1],v=b&&b[0]>a[0]&&e.timeStamp-b[0]<70?(b[1]-a[1])/(b[0]-a[0]):0,H=sh.offsetHeight,out=e.type==='touchend'&&q.d+v*190>H*.38;
  if(calm()){czysc();if(out)zam();return}const T=out?Math.max(110,Math.min(240,(H-q.d)/Math.max(1.6,v))):320;sh.style.transition=`transform ${T}ms ${out?'cubic-bezier(.3,.2,.7,1)':'cubic-bezier(.2,1.25,.4,1)'}`;shade.style.transition=`background ${T}ms`;sh.style.transform=out?'translateY(102%)':'none';shade.style.background=out?'#0000':'';
  setTimeout(()=>{shade.style.transition='';if(out){zam();czysc()}else if(!g)czysc()},T)};
sh.addEventListener('touchend',pusc,{passive:false});sh.addEventListener('touchcancel',pusc);
arkInit=f=>{zam=f}}
})();
// core/cele.js
let $33SEXC,$33ACT,$33bmrOf,$33tdeeOf,$33rateOf,$33kcalFor,$33plan,$33WIEK,$33wiekOf,$33SRWZ,$33WZOD,$33fromProf,$33bandPocz,$33zwyczaj,$33zTygodnia,$33bandOf,$33dayNo,$33review,$33powod,$33NOTE,$33TXT;
(()=>{const SEXC={K:-161,M:5,X:-78};  
const ACT={siedze:1.50,troche:1.60,nogi:1.75,fizycznie:1.95};  
const TRB=0.02,TRMAX=0.12;  
const r50=x=>Math.round(x/50)*50,r5=x=>Math.round(x/5)*5;
const bmrOf=p=>10*p.w+6.25*p.h-5*p.age+SEXC[p.sex];
const tdeeOf=p=>bmrOf(p)*((ACT[p.act]||1.6)+Math.min(TRMAX,TRB*(p.nTr||0)));
function rateOf(goal,bmi,age){
  if(goal==='masa')return 0.25;
  if(goal==='red')return bmi<18.5?0:(bmi<20||age>=65)?-0.25:-0.5;
  return 0}
function kcalFor(est,w,rate,bmr){
  let delta=w*rate*11;  
  if(rate<0)delta=Math.max(delta,-0.25*est);
  if(rate>0)delta=Math.min(delta,0.15*est);
  const kcal=est+delta,floor=rate<0?Math.max(1200,bmr):0;
  return{kcal:r50(Math.max(kcal,floor)),floor:floor?r50(floor):0,atFloor:rate<0&&kcal<=floor}}
function plan(p){
  if(!Object.prototype.hasOwnProperty.call(SEXC,p.sex)||!(p.h>0)||!(p.w>0)||!(p.age>0))return{blocked:'brakprofilu'};
  const ageMin=p.ageMin??p.age;
  if(ageMin<18)return{blocked:'ponizej18'};
  if(p.preg)return{blocked:'ciaza'};
  const notes=[],bmi=p.w/(p.h/100)**2,bmr=bmrOf(p),tdeeF=tdeeOf(p),k=p.k||1,est=tdeeF*k;
  let goal=p.goal||'utrz';
  if(goal==='red'&&bmi<18.5){goal='utrz';notes.push('niedowaga')}
  const rate=rateOf(goal,bmi,p.age);
  if(goal==='red'&&rate===-0.25)notes.push(bmi<20?'bmi20':'65plus');
  if(goal==='masa'&&bmi>=30)notes.push('bmi30');
  const K=kcalFor(est,p.w,rate,bmr);
  if(K.atFloor)notes.push('podloga');
  const kcal=K.kcal,half=Math.max(100,r50(0.05*kcal));
  const ref=Math.min(p.w,25*(p.h/100)**2);  
  let pLo=1.6*ref,pHi=2.0*ref;
  if(p.age>=65)pLo=Math.max(pLo,1.2*p.w);
  pHi=Math.max(pHi,pLo);
  const pMid=(pLo+pHi)/2,fat=Math.max(0.30*kcal/9,0.5*ref),carb=(kcal-4*pMid-9*fat)/4;
  return{goal,rate,bmi:+bmi.toFixed(1),bmr:Math.round(bmr),tdeeF:Math.round(tdeeF),est:Math.round(est),
    kcal,band:[Math.max(K.floor,kcal-half),kcal+half],floor:K.floor,
    p:[r5(pLo),r5(pHi)],pm:r5(pMid),f:r5(fat),fMin:r5(Math.max(0.2*kcal/9,0.5*ref)),c:r5(Math.max(0,carb)),notes}}
const WIEK=[['17','Do 17',16],['18','18–29',24],['30','30–44',37],['45','45–64',54],['65','65+',70]];  
const wiekOf=age=>WIEK.filter(x=>age>=+x[0]).map(x=>x[0]).pop()||'17';
const SRWZ={K:165,M:178,X:172},WZOD={K:62,M:75,X:75};  
const fromProf=(pr,w,year)=>({sex:pr.sex,age:year-pr.by,ageMin:year-pr.by-1,h:pr.h||SRWZ[pr.sex],w,act:pr.act,nTr:pr.tr||0,goal:pr.goal,k:pr.k||1,preg:pr.preg||0});
const bandPocz=(kcal,floor=0)=>{const h=Math.max(200,r50(0.1*kcal));return[Math.max(floor,kcal-h),kcal+h]};
function zwyczaj(dni){const L=dni.filter(x=>x>0),m=L.length?med(L):0,O=L.filter(x=>x<=2.5*m).sort((a,b)=>b-a),n=Math.min(3,O.length),top=n?O.slice(0,n).reduce((a,x)=>a+x,0)/n:0,
  P=O.filter(x=>x>=Math.max(1000,0.7*top));return{ile:P.length,sr:P.length?Math.round(P.reduce((a,x)=>a+x,0)/P.length):0,dosc:P.length>=7,od:Math.max(1000,0.7*top),do:2.5*m}}
function zTygodnia(est,z,widac){if(!z.dosc||z.sr<0.75*est||widac==='red')return null;const d=z.sr-est;
  return Math.max(0.75*est,Math.min(1.25*est,est+0.85*(widac==='masa'?Math.min(0,d):d)))}
const bandOf=(kcal,floor=0)=>{const half=Math.max(100,r50(0.05*kcal));return[Math.max(floor,kcal-half),kcal+half]};
const dayNo=k=>Math.round(Date.UTC(+k.slice(0,4),+k.slice(5,7)-1,+k.slice(8,10))/864e5);
const med=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
function pewne(days,today,target,baza,gora){const r=[],od=(days.find(x=>x.kcal!=null)||{}).d;let s=0,prog=.35;
  for(const x of days){if(x.w!=null)r.push({d:x.d,w:x.w-s});if(x.kcal>=.5*target&&x.kcal<=2.5*target)s+=(x.kcal-baza)/7700;else if(x.kcal==null&&x.d>od&&x.d<today)prog+=.05}
  const L=(a,b)=>r.filter(x=>x.d>=a&&x.d<=b).map(x=>x.w).sort((a,b)=>a-b),q=(a,k)=>a[Math.floor(a.length*k)],p=L(-1e9,today-28);
  return!p.length||(gora?med(L(today-6,today))<q(p,.25)-prog:q(L(today-9,today),.3)>med(p)+prog)}
function review({days,today,since,prof,target,plannedRate}){
  const from=today-27;if(from<=since)return{kind:'zawczesnie'};
  const L=days.filter(x=>x.d>=from&&x.d<=today),Wd=L.filter(x=>x.w!=null),wk=x=>Math.floor((x.d-from)/7),weeks=new Set(Wd.map(wk));
  if(Wd.length<6||weeks.size<3)return{kind:'malowazen'};
  const P=[...weeks].sort().map(i=>[i,med(Wd.filter(x=>wk(x)===i).map(x=>x.w))]),Sl=[];
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)Sl.push((P[j][1]-P[i][1])/(P[j][0]-P[i][0]));
  const sw=med(Sl),b=med(P.map(([x,y])=>y-sw*x));
  const jump=P.some(([x,y],i)=>i>0&&x===P[i-1][0]+1&&Math.abs(y-P[i-1][1]-sw)>0.7);
  if(jump||P.some(([x,y])=>Math.abs(y-(b+sw*x))>0.7))return{kind:'woda',again:28};
  const slope=sw/7,pl=plan(prof),full=L.filter(x=>x.kcal!=null&&x.kcal>=0.7*target&&x.kcal<=2.5*target);
  const out={slopeKgWk:+(slope*7).toFixed(2),plannedKgWk:+(prof.w*plannedRate/100).toFixed(2)};
  if(full.length<24)return{kind:'info',...out};
  const sr=full.reduce((a,x)=>a+x.kcal,0)/full.length,obs=sr-slope*7700;
  const baza=pl.est+target-pl.kcal,step=Math.max(-200,Math.min(200,(obs-baza)/2)),ideal=target+obs-baza;
  out.sr=Math.round(sr/10)*10;  
  const ahead=pl.kcal<target?out.slopeKgWk<out.plannedKgWk-0.1:out.slopeKgWk>out.plannedKgWk+0.1;
  if(Math.abs(step)<100)return Math.abs(pl.kcal-target)<100||ahead||Math.abs(pl.kcal-ideal)>Math.abs(target-ideal)-50?{kind:'bezzmian',obs:Math.round(obs),...out}
    :{kind:'propozycja',obs:Math.round(obs),k:prof.k||1,from:target,to:pl.kcal,np:pl,masa:true,...out};
  const est=Math.max(1.2*pl.bmr,Math.min(2.5*pl.bmr,baza+step)),k=est/pl.tdeeF,np=plan({...prof,k});
  if((np.kcal-target)*step<=0)return{kind:'bezzmian',low:step<0&&np.notes.includes('podloga'),obs:Math.round(obs),...out};  
  if(!pewne(days,today,target,baza,step>0))return{kind:'bezzmian',woda:1,...out};  
  return{kind:'propozycja',obs:Math.round(obs),k:+k.toFixed(3),from:target,to:np.kcal,np,...out}}
function powod(v,cel){const a=v.slopeKgWk,b=v.plannedKgWk;
  if(v.woda)return`${Math.abs(a-b)>.1?' To może być woda, więc cel':' Cel'} ${cel} kcal na razie zostaje.`;
  if(v.kind==='bezzmian')return v.low||Math.abs(a-b)<=.1?'':Math.abs(v.sr-cel)>=100&&v.sr>cel===a>b?` Jesz średnio ${v.sr} kcal zamiast ${cel}, stąd różnica. Cel zostaje bez zmian.`:` To mała różnica, więc cel ${cel} kcal zostaje bez zmian.`;
  if(v.masa)return` Z Twojej dzisiejszej wagi wychodzi ${v.to} zamiast ${v.from} kcal, dlatego tyle proponujemy.`;
  const mniej=v.to<v.from;if(mniej?a>b+.1:a<b-.1)return'';const p=(v.from-v.obs)/1100;
  const co=b<0?mniej?p>-.05?'przestałaby spadać':'spadałaby wolniej niż w planie':'spadałaby szybciej niż w planie':b>0?mniej?'rosłaby szybciej niż w planie':p<.05?'przestałaby rosnąć':'rosłaby wolniej niż w planie':mniej?a<.05?'zaczęłaby rosnąć':'rosłaby szybciej':a>-.05?'zaczęłaby spadać':'spadałaby szybciej';
  return` Jesz jednak średnio ${v.sr} kcal, a nie ${v.from}. Przy ${v.from} waga ${co}, dlatego na razie proponujemy ${v.to}.`}
const NOTE={
  niedowaga:'Przy BMI poniżej 18,5 proponujemy utrzymanie wagi zamiast redukcji.',
  bmi20:'Przy BMI poniżej 20 tylko wolna redukcja.',
  '65plus':'Po 65. roku życia tylko wolna redukcja i więcej białka.',
  bmi30:'Przy BMI powyżej 30 przybieranie na masie warto ustalić z lekarzem.',
  podloga:'Cel jest na dolnej granicy, poniżej której nie schodzimy.'};
const TXT={
  red:'Gdy myśli o jedzeniu lub wadze zaczynają ciążyć, zrób przerwę od liczenia. Bezpłatna rozmowa: 116\u00a0123.',
  dla:'Szacunek dla zdrowych dorosłych. W ciąży, przy karmieniu, chorobie przewlekłej, stałych lekach i po 65. roku życia ustal cel z lekarzem.',
  ponizej18:'Wyliczenia są przygotowane dla dorosłych. Rosnący organizm potrzebuje innych zasad, więc nie proponujemy celu kalorii. Telefon zaufania dla dzieci i młodzieży: 116\u00a0111.',
  ciaza:'W ciąży i podczas karmienia piersią zapotrzebowanie jest inne, a odchudzanie nie jest wskazane. Cel ustal z lekarzem lub położną; dziennik i trening działają bez celu kalorii.',
  k800:'Diety poniżej 800 kcal prowadzi się pod opieką lekarza, więc takiego celu nie zapisujemy.',
  dolna:'Cel jest na dolnej granicy, niżej nie schodzimy. Sprawdź, czy wpisujesz wszystko (olej, napoje, porcje), albo dodaj trochę ruchu.'};
$33SEXC=SEXC,$33ACT=ACT,$33bmrOf=bmrOf,$33tdeeOf=tdeeOf,$33rateOf=rateOf,$33kcalFor=kcalFor,$33plan=plan,$33WIEK=WIEK,$33wiekOf=wiekOf,$33SRWZ=SRWZ,$33WZOD=WZOD,$33fromProf=fromProf,$33bandPocz=bandPocz,$33zwyczaj=zwyczaj,$33zTygodnia=zTygodnia,$33bandOf=bandOf,$33dayNo=dayNo,$33review=review,$33powod=powod,$33NOTE=NOTE,$33TXT=TXT})();
// core/kupione.js
let $34termin,$34kid,$34kupione,$34kupLista;
(()=>{const nz=$0nz,today=$0today,grp=$8grp,recents=$8recents;
const TERMIN={pieczywo:4,drob:4,mieso:4,ryby:4,wedliny:10,mleko:10,jogurty:10,twarogi:10,smietana:10,dania:10,jajka:21,sery:21,napoje:21,owoce:7,warzywa:7};
const TRWALE=/mrozon|puszk|puszce|konserw|suszon|suche|suchy|sucha/;
const termin=n=>TRWALE.test(nz(n))?60:TERMIN[grp(n)]||(grp(n)?60:14);  
const kid=n=>'k:'+nz(n).replace(/\s+/g,' ').trim();
const kupione=(t=today())=>Object.values(S.bought).filter(x=>x&&x.name&&x.x>=t&&!x.off);
function kupLista(meal,rc=null){  
  const K=kupione();if(!K.length)return[];rc=rc||recents(meal);const nr=new Map;rc.forEach((y,i)=>{const n=nz(y.name);if(!nr.has(n))nr.set(n,i)});
  return K.map(x=>{const i=nr.get(nz(x.name))??1e9,y=rc[i];return{...x,g:y?y.g:x.g,src:'kupione',kup:1,i}}).sort((a,b)=>a.i-b.i||(a.d<b.d?1:a.d>b.d?-1:0)||a.o-b.o)}
$34termin=termin,$34kid=kid,$34kupione=kupione,$34kupLista=kupLista})();
// core/zakupy.js
let $35naRzeczy,$35SEK,$35sekcja,$35jedn,$35jm,$35ilTxt,$35zwykle,$35wDomu,$35ile,$35lista,$35bialko,$35wszystkieL,$35pozycjeL,$35glowa,$35iloscL,$35nietknieta,$35odhacz,$35listaTxt;
(()=>{const bezNumerow=$0bezNumerow,czyste=$0czyste,nz=$0nz,r=$0r,shift=$0shift,today=$0today,day=$2day,tot=$2tot,BASE=$8BASE,grp=$8grp,short=$8short,stt=$8stt,unitsOf=$8unitsOf,zSieci=$8zSieci,bandOf=$33bandOf,kid=$34kid,termin=$34termin;
const naRzeczy=t=>{const L=bezNumerow(czyste(t)).split(/\s*(?:[;\n]|,(?!\d))\s*/),k=L.length>1&&L[L.length-1].match(/^(.+?) (?:i|oraz) (.+)$/i);if(k)L.splice(-1,1,k[1],k[2]);
  return L.map(v=>v.replace(/^(?:\[x?\]|[^a-zà-ỹ\d[]+|(?:do kupienia|kupić|kup|lista zakupów|zakupy)(?![a-zà-ỹ]))+/iu,'').replace(/([A-Za-zÀ-ÖØ-ỹ]*)[.…]+$/u,(c,w)=>/^(?:szt|op|opak|kg|g|l|ml)$/i.test(w)?c:w).replace(/\s+/g,' ').trim()).filter(Boolean).slice(0,60)};
const SEK=['Warzywa i owoce','Pieczywo','Mięso i ryby','Nabiał i jajka','Suche i puszki','Inne'];  
const SEKG={warzywa:0,owoce:0,pieczywo:1,drob:2,mieso:2,ryby:2,wedliny:2,mleko:3,jogurty:3,twarogi:3,sery:3,smietana:3,jajka:3,tluszcze:3};
const sekcja=n=>SEKG[grp(n)]??(grp(n)?4:5);
const G=st=>[/./,1,'g',st],OPAK={
  drob:[[/puszk/,150,'szt.',1],G(100)],mieso:[[/puszk/,300,'szt.',1],G(100)],
  ryby:[[/puszk|w sosie|w oleju|sardyn|szprot/,120,'szt.',1],[/wedzon/,1,'g',50],[/paluszk|pasta/,150,'opak.',1],G(100)],
  wedliny:[[/parowk/,250,'opak.',1],[/kabanos/,120,'opak.',1],[/pasztet/,130,'szt.',1],G(50)],
  jajka:[[/./,56,'szt.',1,10]],mleko:[[/puszk/,400,'szt.',1],[/./,1000,'l',1]],
  jogurty:[[/kefir|maslank|pitn/,400,'szt.',1]],
  twarogi:[[/wiejsk/,200,'×',1],[/smietank|topion|kanapk|puszyst|ricott|mascarp/,150,'opak.',1],[/homogen|wanil|owoc/,150,'×',1],[/./,250,'×',1]],
  sery:[[/mozz/,125,'×',1],[/feta|camemb|brie|ples/,150,'opak.',1],[/parmez|tart/,100,'opak.',1],G(50)],
  smietana:[[/./,200,'×',1]],tluszcze:[[/^(oliwa|olej)/,500,'but.',1],[/./,200,'×',1]],
  kasze:[[/ziemn|batat/,1000,'kg',.5],[/frytk/,750,'opak.',1],[/gnocch|kopytk|klusk|pyzy/,500,'opak.',1],[/./,500,'opak.',1]],platki:[[/musli|granol/,350,'opak.',1],[/./,500,'opak.',1]],
  pieczywo:[[/tost/,500,'opak.',1],[/tortill|wrap/,370,'opak.',1],[/wafl/,110,'opak.',1],[/chrupk/,170,'opak.',1],[/bagiet/,250,'szt.',1],[/bajgiel|grahamk/,85,'szt.',1],[/bulk|kajzer|rogal|pita/,60,'szt.',1],[/./,500,'szt.',1]],
  owoce:[[/puszk/,340,'szt.',1],[/mrozon/,450,'opak.',1],[/truskaw|malin|borowk|jagod|jezyn/,250,'opak.',1],[/awokad/,140,'szt.',1],[/winogr|sliwk|wisn|czeres/,1,'g',250],[/arbuz|melon/,1000,'kg',.5]],
  warzywa:[[/mrozon/,450,'opak.',1],[/puszk|konserw|passat|krojon/,240,'szt.',1],[/kiszon/,500,'opak.',1],[/salat|rukol|roszpon|szpinak|kielk/,100,'opak.',1],[/rzodk/,150,'pęcz.',1],[/brokul/,400,'szt.',1],[/kalafior|kapust/,700,'szt.',1],[/papryk/,150,'szt.',1],[/ogor/,180,'szt.',1],[/cukini|baklaz/,250,'szt.',1],[/cebul/,110,'szt.',1],[/czosn/,40,'szt.',1],[/pieczar/,250,'opak.',1],G(100)],
  straczkowe:[[/hummus/,200,'opak.',1],[/tofu|tempeh/,180,'opak.',1],[/such/,400,'opak.',1],[/./,240,'szt.',1]],
  orzechy:[[/maslo|krem|pasta/,350,'szt.',1],[/./,150,'opak.',1]],pestki:[[/./,150,'opak.',1]],pasty:[[/./,350,'szt.',1]],suszone:[[/./,150,'opak.',1]],
  odzywki:[[/./,700,'opak.',1]],dodatki:[[/./,350,'szt.',1]],sosy:[[/./,400,'szt.',1]],dania:[[/pierog|uszk/,400,'opak.',1],[/pizza/,350,'szt.',1],[/./,400,'szt.',1]]};
function jedn(f){  
  const n=nz(f.name),k=grp(f.name),x=(OPAK[k]||[]).find(a=>a[0].test(n)),por=r(f.g)||100;
  if(k==='jogurty'&&!x)return{g:por>=100&&por<175?150:200,u:'×',st:1,m:1};  
  if(k==='owoce'&&!x){const s=unitsOf(f.name).find(u=>u[0]==='szt.');return s&&s[1]>=60?{g:s[1],u:'szt.',st:1,m:1}:{g:1,u:'g',st:100,m:100}}
  if(!x)return{g:Math.min(500,Math.max(20,por)),u:'×',st:1,m:1};
  return{g:x[1],u:x[2],st:x[3],m:x[4]||x[3]}}
const jm=j=>j.u==='×'?'× '+j.g+'\u00a0g':j.u;
const ilTxt=(n,j)=>String(Math.round(n*100)/100).replace('.',',')+'\u00a0'+jm(j);

const SUROWE=[[/ryz.*basmati.*gotow/,'Ryż basmati suchy'],[/ryz.*brazow.*gotow/,'Ryż brązowy suchy'],[/ryz (bial\S* )?(u?gotow)/,'Ryż biały suchy'],[/makaron.*gotow/,'Makaron suchy'],[/kasza gryczan.*gotow/,'Kasza gryczana sucha'],[/kasza jagl.*gotow/,'Kasza jaglana sucha'],
  [/ziemniak.*(gotow|piecz|opiek)|puree ziemn/,'Ziemniaki',1],[/batat.*(gotow|piecz)/,'Bataty',1],[/^owsianka/,'Płatki owsiane',.15],[/^(jajko|jajka) (na|w|sadz|gotow)|^jajecznic|^omlet/,'Jajko'],
  [/(piers|filet).*kurcz.*(gotow|piecz|grill|smaz|dusz)/,'Pierś z kurczaka surowa'],[/indyk.*(gotow|piecz|grill|smaz|dusz)/,'Pierś z indyka surowa'],[/losos.*(gotow|piecz|grill|smaz)/,'Łosoś'],[/dorsz.*(gotow|piecz|grill|smaz)/,'Dorsz'],[/schab piecz/,'Schab wieprzowy'],[/wolowin.*mielon.*(smaz|piecz)/,'Wołowina mielona 10%']];
const wBazie=n=>BASE.find(f=>f.name===n);
const NIEK=/(^| )(kawa|herbat\S*|woda|yerba|piwo|wino|wodka|likier|drink|whisk\S*|napoj izo|bulion|kostka|sol|przypraw\S*)( |$)/,GOTOWE=/pierog|uszk|pizza|golabk|hummus|zupa.*(karton|sloik|puszk)/;
const KAPRYS=new Set(['slodycze','slone','napoje']);
const DLUGO=f=>termin(f.name)>=60||/^(oliwa|olej|miod|dzem|ketchup|musztard|majonez|maslo orzech)/.test(nz(f.name))||['odzywki','orzechy','pestki','pasty','platki','kasze','suszone','sosy','dodatki'].includes(grp(f.name))&&!/ziemn|batat|gnocch|kopytk/.test(nz(f.name));  

function zwykle(dzis=today()){  
  const m=new Map;let W=0,nd=0;
  for(let i=1;i<=28;i++){const it=day(shift(dzis,-i)).items.filter(x=>x.g>0);if(!it.length)continue;const w=.5**(i/14),byl=new Set;W+=w;nd++;
    for(const x of it){let f={name:x.name,kcal:x.kcal/x.g*100,p:x.p/x.g*100,f:x.f/x.g*100,c:x.c/x.g*100,g:x.g},g=x.g;const s=SUROWE.find(a=>a[0].test(nz(x.name))),b=s&&wBazie(s[1]);
      if(b){const q=s[2]||Math.max(.25,Math.min(1.6,f.kcal/b.kcal));g=x.g*q;f={...b,g}}
      const k=kid(f.name);let y=m.get(k);if(!y)m.set(k,y={f,sum:0,dni:0});y.sum+=g*w;if(!byl.has(k)){byl.add(k);y.dni++}}}
  return{L:[...m.values()].map(y=>({f:y.f,gd:y.sum/W,dni:y.dni})),dni:nd}}
function wDomu(f,gd,dzis=today()){  
  const b=S.bought[kid(f.name)];if(!b||b.off||b.x<dzis)return 0;let z=0;for(let d=b.d;d<=dzis;d=shift(d,1))for(const i of day(d).items)if(kid(i.name)===b.id)z+=i.g||0;
  return Math.max(0,(b.q||gd*7)-z)}
function ile(x,dni){  
  const j=x.j,brak=x.gd*dni-(x.dom||0),n=brak/j.g;if(n<(j.g===1?j.st*.4:.2))return 0;
  if(j.m>1&&j.g>1)return n<=6?6:Math.ceil((n-1)/j.m)*j.m;  
  const e=j.g===1?.3:.2;return Math.round(Math.max(1,Math.ceil(n/j.st-e))*j.st*100)/100}
function lista(dzis=today()){const dni=7;
  const z=zwykle(dzis),L=[],moze=[];if(z.dni<4)return{L,moze,dni:z.dni};
  for(const x of z.L){const n=nz(x.f.name),k=grp(x.f.name),marka=/\(/.test(x.f.name);
    if(zSieci(x.f.name)||NIEK.test(n)||(k==='dania'||stt(x.f.name)===2)&&!GOTOWE.test(n)&&!marka||!k&&!marka)continue;
    if(x.dni<2||x.dni/z.dni*dni<.45)continue;  
    const dom=wDomu(x.f,x.gd,dzis),p={id:kid(x.f.name),name:x.f.name,kcal:x.f.kcal,p:x.f.p,f:x.f.f,c:x.f.c,g:r(x.f.g),gd:x.gd,dom,j:jedn(x.f),sek:sekcja(x.f.name),cz:x.dni};
    if(KAPRYS.has(k)){moze.push({...p,kap:1});continue}
    if(DLUGO(x.f)&&!dom&&x.gd*dni<p.j.g*.8){moze.push(p);continue}  
    L.push(p)}
  const kol=(a,b)=>a.sek-b.sek||b.cz-a.cz||b.gd-a.gd;
  return{L:L.sort(kol),moze:moze.sort((a,b)=>(a.kap||0)-(b.kap||0)||b.cz-a.cz),dni:z.dni}}

const BIALKO=['Twaróg półtłusty','Skyr naturalny','Serek wiejski','Tofu naturalne'];
function bialko(dni=7,dzis=today(),maja=new Set()){
  const s=S.settings;if(!(s.kcal>0))return null;const lo=s.pr&&s.pr.length===2?s.pr[0]:s.p,hi=(s.band||bandOf(s.kcal))[1];if(!(lo>0))return null;
  const D=[];for(let i=1;i<=28;i++){const t=tot(day(shift(dzis,-i)).items);if(t.kcal>=.7*s.kcal&&t.kcal<=2.5*s.kcal)D.push(t)}if(D.length<5)return null;
  const sr=k=>D.reduce((a,x)=>a+x[k],0)/D.length,br=lo-sr('p'),kc=sr('kcal');if(br<8)return null;const g=Math.min(br,25),Z=zwykle(dzis).L,nabial=Z.some(x=>/^(jogurty|twarogi|sery|mleko)$/.test(grp(x.f.name))),tofu=Z.some(x=>/tofu/.test(nz(x.f.name)));
  const K=[...Z.map(x=>({f:x.f,zna:x.dni})),...BIALKO.map(n=>({f:wBazie(n),zna:0}))].filter(x=>x.f&&(nabial&&/^(jogurty|twarogi)$/.test(grp(x.f.name))||tofu&&/tofu/.test(nz(x.f.name)))&&x.f.p>=8&&x.f.p/x.f.kcal>=.09);
  let best=null;for(const{f,zna}of K){const kr=g/f.p*100;if(kr>300||kc+g/f.p*f.kcal>hi+50)continue;  
    const c=(zna?0:1)+f.kcal/f.p*.05+(maja.has(kid(f.name))?.3:0);if(!best||c<best.c)best={c,f,gd:kr}}
  if(!best)return null;const f=best.f,j=jedn(f),x={id:kid(f.name),name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c,g:r(f.g),gd:Math.min(best.gd,j.g>=100&&j.g<=250?j.g:200),dom:0,j,sek:sekcja(f.name),cz:0};
  return{x,br:r(br)}}

const wszystkieL=()=>Object.values(S.lista||{}).filter(x=>x&&x.id!=='_'&&typeof x.name==='string'&&(x.t||x.gd>=0&&x.j&&x.j.g>0&&x.j.st>0)).sort((a,b)=>a.sek-b.sek||a.o-b.o);
const pozycjeL=()=>wszystkieL().filter(x=>!x.m);  
const glowa=()=>{const g=(S.lista||{})._;return g&&g.dni>0&&/^\d{4}-\d\d-\d\d$/.test(g.d)?g:null};
const iloscL=x=>x.n!=null?x.n:ile(x,(glowa()||{}).dni||7);
const nietknieta=()=>{const g=glowa();return!!g&&g.sw===1&&!wszystkieL().some(x=>x.ok||x.t||x.n!=null)};
const co=x=>({name:x.name,kcal:r(x.kcal*10)/10,p:r(x.p*10)/10,f:r(x.f*10)/10,c:r(x.c*10)/10,g:x.g});
function odhacz(x,na,dzis=today()){  
  x.ok=na?1:0;if(x.t)return;
  if(na){x.b=S.bought[x.id]||0;const dni=(glowa()||{}).dni||7;S.bought[x.id]={id:x.id,...co(x),d:dzis,x:shift(dzis,Math.max(termin(x.name),grp(x.name)==='pieczywo'?4:Math.min(dni,10))),o:x.o,q:r(iloscL(x)*x.j.g),u:Date.now()}}
  else{if(x.b)S.bought[x.id]=x.b;else delete S.bought[x.id];delete x.b}}
function listaTxt(){  
  const L=pozycjeL().filter(x=>!x.ok&&(x.t||iloscL(x)>0));return'Zakupy\n'+SEK.map((s,i)=>{const a=L.filter(x=>x.sek===i);return a.length?'\n'+s+'\n'+a.map(x=>'- '+short(x.name)+(x.t?'':' '+ilTxt(iloscL(x),x.j))).join('\n')+'\n':''}).join('')}
$35naRzeczy=naRzeczy,$35SEK=SEK,$35sekcja=sekcja,$35jedn=jedn,$35jm=jm,$35ilTxt=ilTxt,$35zwykle=zwykle,$35wDomu=wDomu,$35ile=ile,$35lista=lista,$35bialko=bialko,$35wszystkieL=wszystkieL,$35pozycjeL=pozycjeL,$35glowa=glowa,$35iloscL=iloscL,$35nietknieta=nietknieta,$35odhacz=odhacz,$35listaTxt=listaTxt})();
// core/stol.js
let $36jedS,$36STOLY,$36wielkanoc,$36swieto,$36slowoStol,$36potrawy,$36ileNa,$36ustaw,$36dokladka,$36poTrochu,$36stan,$36zaleglyStol,$36prawda;
(()=>{const nz=$0nz,pd=$0pd,r1=$0r1,raz=$0raz,shift=$0shift,tot=$2tot,BASE=$8BASE;
const J={szt:['szt.','szt.','szt.','szt.'],tal:['talerz','talerze','talerzy','talerza'],lyz:['łyżka','łyżki','łyżek','łyżki'],kaw:['kawałek','kawałki','kawałków','kawałka'],
  szk:['szklanka','szklanki','szklanek','szklanki'],pla:['plaster','plastry','plastrów','plastra'],kro:['kromka','kromki','kromek','kromki'],lam:['lampka','lampki','lampek','lampki'],
  kie:['kieliszek','kieliszki','kieliszków','kieliszka'],gar:['garść','garście','garści','garści'],por:['porcja','porcje','porcji','porcji'],but:['butelka','butelki','butelek','butelki']};
const jedS=(u,n)=>J[u][n%1?3:n===1?0:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?1:2];
const P=`Barszcz z uszkami||330|tal|1|.5|zupa
Zupa grzybowa||350|tal|1|.5|zupa
Pierogi z kapustą i grzybami|Pierogi|40|szt|4|1|pierog
Karp smażony|Karp|150|kaw|1|.5|ryba
Śledź w oleju z cebulą|Śledź|40|kaw|2|1|ryba
Ryba po grecku||150|por|1|.5|ryba
Kapusta z grochem||50|lyz|3|1|miska
Sałatka jarzynowa||50|lyz|3|1|miska
Kutia||35|lyz|3|1|miska
Makowiec||50|kaw|1|.5|rolada
Sernik||100|kaw|1|.5|ciasto
Kompot z suszu||250|szk|1|.5|szklanka
Opłatek wigilijny|Opłatek|2|szt|1|1|oplatek
Śledź w śmietanie||40|lyz|3|1|ryba
Karp w galarecie||150|kaw|1|.5|ryba
Kapusta z grzybami||50|lyz|3|1|miska
Krokiety z kapustą i grzybami|Krokiet|120|szt|1|.5|rolada
Uszka z grzybami|Uszka|10|szt|8|1|pierog
Kluski z makiem||40|lyz|3|1|miska
Gołąbki z kaszą i grzybami|Gołąbek|150|szt|1|.5|rolada
Pierniki|Piernik|25|szt|2|1|piernik
Keks z bakaliami (placek)|Keks|50|kaw|1|.5|ciasto
Mandarynka||70|szt|2|1|mandarynka
Barszcz czerwony||250|szk|1|.5|zupa
Pasztecik z pieczarkami|Pasztecik|60|szt|1|1|pierog
Rosół z makaronem|Rosół|350|tal|1|.5|zupa
Żurek z kiełbasą i jajkiem|Żurek|350|tal|1|.5|zupa
Schab pieczony ze śliwką|Schab ze śliwką|80|pla|2|1|mieso
Karkówka pieczona||120|pla|1|.5|mieso
Udko z kurczaka ze skórą|Udko|150|szt|1|.5|mieso
Kotlet de volaille|De volaille|160|szt|1|.5|mieso
Kotlet schabowy panierowany|Schabowy|150|szt|1|.5|mieso
Bigos||60|lyz|4|1|miska
Ziemniaki gotowane z koperkiem|Ziemniaki|50|lyz|3|1|miska
Surówka z marchewki i jabłka|Surówka|50|lyz|2|1|miska
Szynka wieprzowa (wędlina)|Szynka|20|pla|3|1|mieso
Pasztet||30|pla|2|1|mieso
Nóżki wieprzowe gotowane (galareta)|Galareta z nóżek|100|kaw|1|.5|mieso
Jajko na twardo|Jajko|50|szt|1|.5|jajko
Jajko faszerowane||60|szt|2|1|jajko
Biała kiełbasa (bratwurst) pieczona|Biała kiełbasa|100|szt|1|.5|kielbasa
Chleb pszenny|Chleb|35|kro|2|1|chleb
Ćwikła||25|lyz|2|1|miska
Babka piaskowa|Babka|60|kaw|1|.5|ciasto
Mazurek kajmakowy|Mazurek|50|kaw|1|.5|ciasto
Tort śmietankowy|Tort|120|kaw|1|.5|tort
Tort czekoladowy||120|kaw|1|.5|tort
Ciasto z wiśniami||120|kaw|1|.5|ciasto
Koreczki (ser, szynka, oliwka)|Koreczki|12|szt|5|1|koreczek
Tatar wołowy|Tatar|100|por|1|.5|mieso|s
Chipsy ziemniaczane|Chipsy|25|gar|2|1|miska
Paluszki słone|Paluszki|20|gar|2|1|miska
Orzeszki ziemne smażone|Orzeszki|25|gar|2|1|miska
Pizza margherita|Pizza|100|kaw|2|1|pizza
Kiełbasa grillowana|Kiełbasa|100|szt|1|.5|kielbasa
Karkówka grillowana|Karkówka|130|szt|1|.5|mieso
Kaszanka smażona z cebulą|Kaszanka|120|szt|1|.5|kielbasa
Szaszłyk z karkówki|Szaszłyk|150|szt|1|.5|koreczek
Skrzydełka z kurczaka pieczone|Skrzydełka|40|szt|3|1|mieso
Sałatka grecka||50|lyz|4|1|miska
Ziemniaki pieczone ze skórką|Ziemniak z ognia|120|szt|2|1|mandarynka
Bagietka czosnkowa||30|kaw|2|1|chleb
Ketchup||15|lyz|1|1|miska
Pączek z nadzieniem|Pączek|70|szt|2|1|paczek
Pączek drożdżowy z lukrem|Pączek z lukrem|70|szt|1|1|paczek
Pączek z kremem||85|szt|1|1|paczek
Faworki (chrust)|Faworki|15|szt|4|1|chrust
Donut z lukrem|Donut|50|szt|1|1|paczek
Cola||250|szk|1|.5|szklanka
Sok pomarańczowy|Sok|250|szk|1|.5|szklanka
Prosecco||125|lam|1|.5|kieliszek|a
Wino wytrawne|Wino|150|lam|1|.5|kieliszek|a
Grzane wino|Grzaniec|200|szk|1|.5|szklanka|a
Wódka||50|kie|2|1|kieliszek|a
Piwo jasne|Piwo|500|but|1|.5|szklanka|a`;
const POT=raz(()=>{const POT=new Map,WAR=new Map(BASE.map(f=>[f.name,f]));for(const l of P.split('\n')){const[n,k,g,u,t,st,ic,fl]=l.split('|'),f=WAR.get(n);if(f)POT.set(k||n,{n,k:k||n,g:+g,u,t:+t,st:+st,ic,a:fl==='a',s:fl==='s',kcal:f.kcal,p:f.p,f:f.f,c:f.c})}return POT});
const T=(n,r,m,L,I,q,d)=>({n,r,m,L:L.split(', '),I:I?I.split(', '):[],q:q||'Co było na talerzu?',d:d||'Odłóż telefon. Jutro odhaczysz cały stół w pół minuty.'});
const STOLY={
  wigilia:T('Wigilia','Wigilia',2,'Barszcz z uszkami, Zupa grzybowa, Pierogi, Karp, Śledź, Ryba po grecku, Kapusta z grochem, Sałatka jarzynowa, Kutia, Makowiec, Sernik, Kompot z suszu',
    'Opłatek, Śledź w śmietanie, Karp w galarecie, Kapusta z grzybami, Krokiet, Uszka, Kluski z makiem, Gołąbek, Piernik, Keks, Mandarynka, Barszcz czerwony, Ziemniaki, Chleb, Wino'),
  swieta:T('Święta','Święta',1,'Rosół, Schab ze śliwką, Bigos, Szynka, Pasztet, Sałatka jarzynowa, Ziemniaki, Pierogi, Śledź, Sernik, Makowiec, Piernik',
    'Barszcz czerwony, Pasztecik, Karkówka pieczona, Udko, Schabowy, Galareta z nóżek, Jajko faszerowane, Surówka, Ćwikła, Chleb, Keks, Mandarynka, Tort, Kompot z suszu, Cola, Wino, Wódka'),
  wielkanoc:T('Wielkanoc','Wielkanoc',0,'Żurek, Biała kiełbasa, Jajko, Jajko faszerowane, Szynka, Pasztet, Sałatka jarzynowa, Ćwikła, Chleb, Babka, Mazurek, Sernik',
    'Rosół, Schab ze śliwką, Karkówka pieczona, Śledź, Galareta z nóżek, Ziemniaki, Surówka, Makowiec, Sok, Wino'),
  paczki:T('Tłusty czwartek','Pączki',3,'Pączek, Pączek z lukrem, Pączek z kremem, Faworki, Donut','','Ile było pączków?','Pączki odhaczysz jednym stuknięciem.'),
  grill:T('Grill','Grill',1,'Kiełbasa, Karkówka, Kaszanka, Szaszłyk, Skrzydełka, Chleb, Bagietka czosnkowa, Ziemniak z ognia, Sałatka grecka, Ketchup, Cola, Piwo',
    'Biała kiełbasa, Surówka, Sałatka jarzynowa, Chipsy, Paluszki, Sok, Wino, Wódka, Sernik'),
  impreza:T('Impreza','Impreza',2,'Koreczki, Jajko faszerowane, Sałatka jarzynowa, Śledź, Bigos, Pizza, Chipsy, Paluszki, Orzeszki, Cola, Prosecco, Wódka',
    'Barszcz czerwony, Pasztecik, Szynka, Tatar, Galareta z nóżek, Chleb, Tort, Sernik, Mandarynka, Sok, Wino, Piwo, Grzaniec'),
  urodziny:T('Urodziny','Urodziny',2,'Tort, Sernik, Sałatka jarzynowa, Koreczki, Jajko faszerowane, Pizza, Chipsy, Paluszki, Cola, Sok, Prosecco, Wino',
    'Tort czekoladowy, Ciasto z wiśniami, Rosół, Schab ze śliwką, De volaille, Ziemniaki, Surówka, Szynka, Śledź, Bigos, Orzeszki, Wódka, Piwo'),
  wesele:T('Wesele','Wesele',2,'Rosół, De volaille, Schab ze śliwką, Ziemniaki, Surówka, Tort, Barszcz czerwony, Pasztecik, Bigos, Sałatka jarzynowa, Szynka, Wódka',
    'Udko, Schabowy, Karkówka pieczona, Śledź, Tatar, Galareta z nóżek, Koreczki, Jajko faszerowane, Chleb, Sernik, Ciasto z wiśniami, Cola, Sok, Wino, Prosecco, Piwo')};
function wielkanoc(y){const a=y%19,b=y/100|0,c=y%100,d=b>>2,e=b%4,f=(b+8)/25|0,g=(b-f+1)/3|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,q=h+l-7*m+114;  
  return`${y}-0${q/31|0}-${String(q%31+1).padStart(2,'0')}`}
const STALE={'12-24':['wigilia'],'12-25':['swieta','Pierwszy dzień świąt'],'12-26':['swieta','Drugi dzień świąt'],'12-31':['impreza','Sylwester','Sylwester'],'05-01':['grill','Majówka','Majówka'],'05-03':['grill','Majówka','Majówka']};
function swieto(k){let s=STALE[k.slice(5)];
  if(!s){const w=wielkanoc(+k.slice(0,4));if(k===w)s=['wielkanoc'];else if(k===shift(w,1))s=['wielkanoc','Poniedziałek wielkanocny'];else if(k===shift(w,-52))s=['paczki']}
  const d=S.days[k],w=d&&STOLY[d.stol]?d.stol:'';if(w&&(!s||s[0]!==w))s=[w];
  return s?{t:s[0],n:s[1]||STOLY[s[0]].n,r:s[2]||STOLY[s[0]].r}:null}
const SLOWA=[[/^(wigili\w*|kolacja wigilijna)$/,'wigilia'],[/^(swieta|boze narodzenie)$/,'swieta'],[/^(wielkanoc\w*|swieconka)$/,'wielkanoc'],[/^tlusty czwartek$/,'paczki'],[/^(grill\w*|ognisko|majowka)$/,'grill'],
  [/^(imprez\w*|sylwest\w*|domowka|andrzejki|parapetowka)$/,'impreza'],[/^(urodzin\w*|imienin\w*|komuni\w*|chrzcin\w*|rocznic\w*)$/,'urodziny'],[/^(wesel\w*|poprawiny|slub)$/,'wesele']];
const slowoStol=q=>{const s=SLOWA.find(([w])=>w.test(nz(q).trim()));return s?s[1]:''};
const prof=()=>S.settings.prof||{},rok=()=>new Date().getFullYear();
const wolno=x=>{const p=prof();return!(x.a&&(p.preg||p.by&&rok()-p.by<=18)||x.s&&p.preg)};
function potrawy(t){const s=STOLY[t],w=L=>L.map(k=>POT().get(k)).filter(x=>x&&wolno(x));return{L:w(s.L),I:w(s.I)}}
const wpis=(k,t,x)=>((S.days[k]||{}).items||[]).find(i=>i.meal===STOLY[t].m&&i.name===x.n&&i.g>0);
const ileNa=(k,t,x)=>{const i=wpis(k,t,x);return i?Math.round(i.g/x.g*100)/100:0};
function ustaw(k,t,x,v,uid){const d=S.days[k]||(S.days[k]={id:k,items:[]}),i=wpis(k,t,x),g=v*x.g,w={g};for(const m of['kcal','p','f','c'])w[m]=x[m]*g/100;
  if(!(v>0)){if(i)d.items=d.items.filter(y=>y!==i)}else if(i)Object.assign(i,w);else d.items.push({id:uid(),meal:STOLY[t].m,name:x.n,...w});
  const{L,I}=potrawy(t);if([...L,...I].some(y=>wpis(k,t,y)))d.stol=t;else delete d.stol}
const dokladka=(x,v)=>v?v+(x.t<2?x.t:Math.max(x.st,Math.round(x.t/2))):x.t;  
const poTrochu=x=>Math.max(x.st,Math.floor(x.t/2/x.st)*x.st);
function stan(k,t){const{L,I}=potrawy(t),a=[...L,...I].filter(x=>wpis(k,t,x));return{n:a.length,z:L.length,kcal:a.reduce((s,x)=>s+wpis(k,t,x).kcal,0)}}
const dosc=(k,z)=>{for(let i=1,n=0;i<=14;i++){const d=shift(k,-i);if((S.days[d]||{}).stol)return false;if(z[d]&&++n>1)return true}return false};
function zaleglyStol(dzis){const z=S.settings.stol||{},cel=S.settings.kcal;if(!Object.keys(S.days).some(k=>k>=shift(dzis,-14)&&k<dzis&&S.days[k].items.length))return null;
  for(let i=1;i<4;i++){const k=shift(dzis,-i),s=swieto(k);if(z[k])return null;if(!s)continue;const d=S.days[k];if(d&&(d.stol||tot(d.items).kcal>=(cel>0?.7*cel:1200)))continue;return dosc(k,z)?null:{k,...s}}
  return null}
function prawda(dzis){const v=(S.days[dzis]||{}).weight,p=prof();if(!(v>0)||p.preg)return null;
  const o=Object.keys(S.days).filter(k=>k<dzis&&S.days[k].weight>0).sort().pop();if(!o)return null;const n=Math.round((pd(dzis)-pd(o))/864e5),kg=r1(v-S.days[o].weight);
  if(n>7||kg<.7||kg>5||kg*7700/n<1200)return null;
  const dni=[...Array(n)].map((_,i)=>S.days[shift(o,i)]).filter(d=>d&&d.items),st=dni.filter(d=>STOLY[d.stol]),x=POT().get(st.length&&st[st.length-1].stol==='paczki'?'Pączek':'Pierogi'),kcal=Math.round(kg*77)*100,
    byl=Math.round(dni.reduce((s,d)=>s+d.items.reduce((a,i)=>a+(i.name===x.n?i.g:0),0),0)/x.g);
  return{kg,od:o,kcal,szt:Math.round(kcal/(x.kcal*x.g/100)/10)*10,co:x.k,byl,st:st.map(d=>swieto(d.id).n),tl:st.reduce((s,d)=>s+stan(d.id,d.stol).kcal,0)/7700}}
$36jedS=jedS,$36STOLY=STOLY,$36wielkanoc=wielkanoc,$36swieto=swieto,$36slowoStol=slowoStol,$36potrawy=potrawy,$36ileNa=ileNa,$36ustaw=ustaw,$36dokladka=dokladka,$36poTrochu=poTrochu,$36stan=stan,$36zaleglyStol=zaleglyStol,$36prawda=prawda})();
// core/piec.js
let $37piec,$37mrozone,$37pieczone,$37piecUcz;
(()=>{const nz=$0nz;
const MRO=/mrozon|z zamrazarki|frozen/,
  NIE=/chips|chrup|wafl|flips|sos |sauce|stangen|przypraw|ciasto|spod |maka |ser do|krem|flavou?r|o smaku|smak |ziemniaczan.*pizz|corn|wypieki|makaron|bulk|rogal|pasta|placek|zapiekanka (ziemniacz|makaron)|slone|paluszki krab/,
  FIRMY=[[/gui?seppe|giuseppe/,13,220],[/ristorante/,11,220],[/feliciana/,13,200],[/don peppe/,12,200]];
function piec(n,o={}){
  const s=nz(n),mro=o.mro||MRO.test(s);if(NIE.test(s))return null;let w=null;
  if(/pizz|guseppe|ristorante|feliciana/.test(s)){const f=FIRMY.find(x=>x[0].test(s));if(f||mro||o.kod)w={co:'Pizza',m:f?f[1]:12,s:f?f[2]:220}}
  else if(/paluszki rybne|fish ?finger/.test(s))w={co:'Paluszki',m:13,s:220};
  else if(/nugget/.test(s)){if(mro)w={co:'Nuggetsy',m:15,s:200}}
  else if(/frytk|fries/.test(s)&&!/smazon|kebab|stek|zestaw|z sosem|burger/.test(s)){if(mro||o.kod||/z piekarnika|oven/.test(s))w={co:'Frytki',m:20,s:220}}
  else if(/bistro baguette|zapiekank/.test(s)){if(mro||/bistro/.test(s))w={co:'Zapiekanka',m:13,s:220}}
  if(!w)return null;const u=(S.settings.piec||{})[s];
  return u>0&&u<=120?{...w,m:u,moj:1}:w}
const mrozone=(txt,co)=>{const k={Pizza:'pizz',Frytki:'frytk',Nuggetsy:'nugget',Zapiekanka:'zapiekank'}[co];if(!k)return false;const re=new RegExp('mrozon\\S* (?:(?!(i|z|oraz|plus|do) )\\S+ )?'+k+'|'+k+'\\S* (?:(?!(i|z|oraz|plus|do) )\\S+ ){0,3}?(mrozon|z zamrazarki)');return String(txt||'').split(/[,;.\n]/).some(t=>re.test(nz(t)))};
function pieczone(L,txt){for(const x of L){const y=piec(x.name,x)||piec(x.name,{mro:1});if(y&&(piec(x.name,x)||mrozone(txt,y.co)))return{...y,name:x.name}}return null}
function piecUcz(n,m){const k=nz(n),b=S.settings.piec||{};S.settings.piec={...b,[k]:Math.max(1,Math.min(120,Math.round(m)))}}
$37piec=piec,$37mrozone=mrozone,$37pieczone=pieczone,$37piecUcz=piecUcz})();
// core/moje-miary.js
let $38LIMIT,$38miaraZ,$38uczMiary;
(()=>{const nz=$0nz;
const LIMIT=150;
const miaraZ=x=>!x.jed||/^(trochę|porcja|g)$/.test(x.jed)||x.gr||x.kc||x.cz<1||!(x.n>0)||/(^|[^a-z])(kilk|pare |paru )/.test(nz(x.txt))?null:[x.jed,x.n*(x.wlk||1)];
function uczMiary(mm,nazwa,mj,bylo,g){
  const jedna=mj&&g/mj[1],r=g/bylo,x=r<1?1/r:r;
  if(!(jedna>=.3&&jedna<=2000&&x>1.01&&x<=4)||Math.abs(x-Math.round(x))<.02&&x>1.5)return mm;
  const n=nz(nazwa),o={...mm},w={...o[n],[mj[0]]:Math.round(jedna*10)/10};delete o[n];o[n]=w;
  const K=Object.keys(o);while(K.length>LIMIT)delete o[K.shift()];return o}
$38LIMIT=LIMIT,$38miaraZ=miaraZ,$38uczMiary=uczMiary})();
// core/tluszcz.js
let $39ILE,$39dopisz,$39naucz,$39naStale;
(()=>{const nz=$0nz;
const ILE={m:5,o:5};
const CHLEB=/^(chleb(?! (tostowy|chrupki))|bagietka|bulka( (kajzerka|grahamka|pszenna|razowa|zytnia|wieloziarnista|wroclawska))?$)/,
  NA=/^(szynka|ser (zolty|gouda|edam|cheddar|salami|morski)|poledwica|salami|baleron|kabanos|kielbasa|wedlina|losos wedz|schab pieczony|pieczen|jajko|pomidor|ogorek|salata|rzodkiew|szczypior|papryka)/,
  TLUSTE=/^(maslo|margaryna|mix|smalec|ghee|majonez|oliwa|olej|hummus|pasztet|pasta|serek|ser (topiony|plesniowy)|twaro|camembert|brie|mozzarella|krem|nutella|dzem|konfitur|powidl|miod|awokado|guacamole|tzatziki|pesto|sos)/,
  SMAZ='(?:u|pod|przy|ob)?smazon[a-z]*',PIECZ=/^(ziemniaki|bataty?|marchew|cukinia|baklazan|kalafior|brokul|burak|dynia|papryka)/,
  WAGA=/\d ?(g|gr|gram\w*|dag|dkg|dek\w*)(?![a-z])/;
const wiersz=(f,g,dop,x)=>({name:f.name,g,kcal:f.kcal,p:f.p,f:f.f,c:f.c,n:1,jed:'',txt:'',sure:true,inne:[],il:false,dop,...x.k?{k:x.k}:{},...x.meal===undefined?{}:{meal:x.meal},...x.q===undefined?{}:{q:x.q}});
const SMAZY=/^(ryb|kurcz|piers|filet|ud[kz]|skrzyd|zeberk|mies|schab(?!owy)|kark|bocz|kielbas|indyk|kacz|losos|dorsz|pstrag|morszczuk|mintaj|tilap|halibut|makrel|sledz|krewet|parowk|golonk|poledwic|stek|ser$|serem$|halloumi|tofu|ziemniak|batat|pieczark|grzyb|cebul|papryk|cukini|baklazan|kalafior|brokul|marchew|burak|warzyw|dyni|jabl)/,NIEPIECZ=/^(jaj|kotlet|pierog|nalesnik|plack|klusk|kopytk)/,
  zg=(p,a)=>(/mi$/.test(a)?/mi$/:/[yi]m$/.test(a)?/[eyi]m$/:/ej$/.test(a)?/[yi]$/:/a$/.test(a)?/a$|^piers$/:/e$/.test(a)?/[oeiy]$|^(jajk|jabl|warzyw|udk|skrzydel|zeberk)\w*a$/:/[yi]$/.test(a)?/[bcdfghjklmnprstwz]$/:/./).test(p),
  zgoda=(P,a)=>{const p=P.split(' ').find(w=>SMAZY.test(w)||/^smaz/.test(a)&&NIEPIECZ.test(w));return!!p&&zg(p,a)};
function patelnia(x,t,przed){const n=nz(x.name),S=(nz(x.txt).match(/[a-z]+/g)||[]).filter(s=>!/smazon|pieczon|^(z|ze|na|patelni|piekarnika)$/.test(s)),w=`(?:${[...new Set([S.join(' '),S[0]])].join('|')})`;if(!S.length||x.f>=2&&/smaz|patel|panier|pieczon|frytk|plack|nalesn|racuch|omlet|jajeczn|jajk|kotlet/.test(n))return 0;
  if(/^(jajk|omlet|jajeczn|mielon|boczek|kielbas|kaszank|slonin)/.test(n)||x.kcal>250)return 0;  
  const P=nz(przed?.txt||'').trim(),jest=(A,za,s=t)=>{const m=new RegExp(`(?:^|[^a-z])(?:(${A}) ${w}|(${w}) (?:(${A})|${za}))(?![a-z])`).exec(s);if(!m)return false;
    if(m[1]){const e=P.endsWith(' '+m[1]);return!P||!((e||s.includes(P+' '+m[1])&&!/(smazon|pieczon)[a-z]*$/.test(P))&&zgoda(P,m[1]))||jest(A,za,s.slice(m.index+m[0].indexOf(m[1])+m[1].length))}
    return!m[3]||m[2].split(' ').some(p=>zg(p,m[3]))};
  return jest(SMAZ,'(?:z|ze|na) patelni')||PIECZ.test(n)&&x.f<2&&!/mundurk|folii|ognisk/.test(t)&&jest('pieczon[a-z]*','(?:z piekarnika|z airfryera)')}
const kromki=x=>/^bulka/.test(nz(x.name))?Math.max(1,Math.round(x.g/30)):x.g<26?.5:Math.round(x.g/35),  
  MASLO=/^maslo(?! (orzech|migdal|nerkow|kakao|shea|roslin|z ))/,OLEJ=/^(olej|oliwa)( |$)/;
function dopisz(L,zdanie,baza,moje){const t=nz(zdanie),ile={m:0,o:0,...moje},o=[],f=re=>baza.find(x=>re.test(nz(x.name)));
  if(/(^|[^a-z])(bez (masla|tluszczu|oleju|smarowania)|such(y|ego|a|ej|e) (chleb|bul|krom))/.test(t)||WAGA.test(t))return L;  
  for(let i=0;i<L.length;i++){const x=L[i];  
    o.push(x);if(x.brak||x.kc||x.gr||x.i)continue;const n=nz(x.name);
    if(CHLEB.test(n)&&ile.m>0&&!/czosn/.test(n+nz(x.txt))&&!/wegansk/.test(t)){let j=i+1,na=0,tl=0;for(;j<L.length&&!L[j].brak&&(L[j].ob==='z'||j>i+1);j++){const m=nz(L[j].name);if(TLUSTE.test(m))tl=1;else if(NA.test(m))na=na||!(/^kielbas/.test(m)&&/^bulka/.test(n));else break}  
      const kr=kromki(x);
      if(na&&!tl)o.push(wiersz(f(/^maslo$/),Math.round(ile.m*kr*10)/10,{r:'m',na:kr},x))}
    else if(ile.o>0&&patelnia(x,t,L[i-1])&&!L.some((y,j)=>j!==i&&!y.brak&&/^(olej|oliwa|maslo|smalec|margaryna|ghee)( |$)/.test(nz(y.name))&&(y.k===x.k&&y.meal===x.meal)))o.push(wiersz(ile.n&&baza.find(y=>y.name===ile.n)||f(/^olej rzepakowy$/),Math.max(ile.o<5?1:5,Math.round(ile.o*x.g/100)),{r:'o',na:x.g/100},x))}
  return o.length>L.length?o:L}
function naucz(L,zdanie,moje){let o=moje;const t=nz(zdanie),bez=r=>{if(o?.[r]>0){o={...o};delete o[r]}},ma=(r,y,na,nazwa)=>{if(o?.[r]===0||y.i||y.dop)return;const g=y.il||y.gp?Math.round(Math.min(y.g/na,30)*10)/10:o?.[r]||ILE[r];if(g>0&&(g!==o?.[r]||nazwa&&nazwa!==o.n))o={...o,[r]:g,...nazwa?{n:nazwa}:{}}};
  if(/(^|[^a-z])bez masla(?![a-z])/.test(t))bez('m');if(/(^|[^a-z])bez (oleju|tluszczu)(?![a-z])/.test(t))bez('o');
  L.forEach((x,i)=>{if(x.brak||x.kc||x.gr||x.i)return;
    if(CHLEB.test(nz(x.name)))for(let j=i+1;j<L.length&&!L[j].brak&&L[j].k===x.k&&L[j].meal===x.meal;j++){const m=nz(L[j].name);if(MASLO.test(m)){ma('m',L[j],kromki(x));break}if(!NA.test(m)&&!TLUSTE.test(m))break}
    else if(/(^|[^a-z])na ([a-z]+ ){0,2}(oleju|oliw(ie|y))(?![a-z])/.test(t)&&patelnia(x,t,L[i-1])){const y=L.slice(i+1).find(y=>!y.brak&&OLEJ.test(nz(y.name)));if(y)ma('o',y,x.g/100,y.name)}});
  return o}
const naStale=(moje,dop,g)=>({...moje,[dop.r]:Math.round(Math.min(g/dop.na,30)*10)/10});
$39ILE=ILE,$39dopisz=dopisz,$39naucz=naucz,$39naStale=naStale})();
// core/napoje.js
let $40dodaj,$40naucz,$40zmien;
(()=>{const nz=$0nz;
const RODZ=[['k',/^kawa/],['h',/^herbata(?! mroz)/]],DOD=/^(cukier|miod|syrop|smietank|mleko|napoj (owsian|sojow|migdal|kokos|ryzow))/,BIALE=/^(smietank|mleko|napoj)/,BEZ=/(^|[^a-z])(bez (cukru|miodu|niczego|dodatkow)|nieslodzon[a-z]*|gorzk[a-z]*)/;
const rodz=x=>x.brak||x.kc?0:(RODZ.find(r=>r[1].test(nz(x.name)))||[])[0],kubki=x=>x.n>1&&x.n%1===0?x.n:1,r1=v=>Math.round(v*10)/10;
const dodatki=(L,i)=>{const o=[];for(let j=i+1;j<L.length&&!L[j].brak&&!L[j].dop;j++){const n=nz(L[j].name);if(!DOD.test(n)||!(L[j].ob==='z'||/^cukier/.test(n)||/em$/.test(nz(L[j].txt))))break;o.push(L[j])}return o};
function dodaj(L,zdanie,moje){const t=nz(zdanie),o=[];
  L.forEach((x,i)=>{const k=!x.i&&rodz(x),s=nz(x.txt);if(/^mleko/.test(nz(x.name))&&/^mlekiem$/.test(s)&&!x.il&&L.slice(0,i).some(y=>rodz(y)==='k'))x={...x,g:Math.min(x.g,60)};  
    o.push(x);const m=k&&moje&&moje[k];if(!m||!m.length||BEZ.test(t)||/ ze? /.test(' '+s)||/cukrem|miodem/.test(nz(x.name))&&!/ ze? /.test(s)||dodatki(L,i).length)return;
    for(const[name,g,kcal,p,f,c]of m)if(!(BIALE.test(nz(name))&&/czarn/.test(s)))o.push({name,g:r1(g*kubki(x)),kcal,p,f,c,n:1,jed:'',txt:'',sure:true,inne:[],il:false,dop:{r:k,na:kubki(x),co:name},...x.k?{k:x.k}:{},...x.meal===undefined?{}:{meal:x.meal},...x.q===undefined?{}:{q:x.q}})});
  return o}
function naucz(L,zdanie,moje){let o=moje;const t=nz(zdanie);
  L.forEach((x,i)=>{const k=rodz(x);if(!k||x.gr)return;const d=dodatki(L,i);if(d.length)o={...o,[k]:d.map(y=>[y.name,r1(y.g/kubki(x)),y.kcal,y.p,y.f,y.c])};else if(BEZ.test(t)&&o&&o[k]){o={...o};delete o[k]}});
  for(const x of L)if(x.dop&&x.dop.co&&x.gp)o=zmien(o,x.dop,x.g);
  return o}
const zmien=(moje,dop,g)=>{const o={...moje},m=(o[dop.r]||[]).flatMap(y=>y[0]!==dop.co?[y]:g>0?[[y[0],r1(g/dop.na),...y.slice(2)]]:[]);if(m.length)o[dop.r]=m;else delete o[dop.r];return o};
$40dodaj=dodaj,$40naucz=naucz,$40zmien=zmien})();
// core/typowe.js
let $41historia,$41typowe,$41zwykle,$41ileInnych,$41zmiany,$41zamiast,$41srednio;
(()=>{const nz=$0nz,pd=$0pd;
const DOBA=864e5,NAUKA=14;
const norm=m=>{let s=0;for(const v of m.values())s+=v;if(s)for(const[k,v]of m)m.set(k,v/s);return m};
const licz=(H,w)=>{const m=new Map;for(const x of H){const v=w(x);if(v)m.set(x.z,(m.get(x.z)||0)+v)}return norm(m)};
const wolny=t=>t===0||t===6,sw=(a,c)=>Math.exp(-a/c);
const SPOSOBY=[
  H=>new Map([[H[H.length-1].z,1]]),
  (H,d)=>licz(H,x=>sw(d.n-x.n,14)),
  (H,d)=>licz(H,x=>x.t===d.t?sw(d.n-x.n,28):0),
  (H,d)=>licz(H,x=>wolny(x.t)===wolny(d.t)?sw(d.n-x.n,21):0),
  (H,d)=>{const o=H[H.length-1].z;return licz(H.slice(1).filter((x,i)=>H[i].z===o),x=>sw(d.n-x.n,28))}];
const dzien=k=>{const d=pd(k);return{n:Math.round(d.getTime()/DOBA),t:d.getDay()}};
function historia(meal,k,ile=60){  
  return Object.keys(S.days).filter(x=>x<k&&!S.days[x].stol).sort().slice(-ile).map(x=>{const it=S.days[x].items.filter(i=>i.meal===meal&&i.g>0);
    return it.length?{z:it.map(i=>nz(i.name)).sort().join('|'),k:x,it,...dzien(x)}:null}).filter(Boolean)}
function typowe(meal,k,ile=5){  
  const H=historia(meal,k),d=dzien(k),w=SPOSOBY.map(()=>0),m=new Map;if(!H.length)return[];
  for(let i=Math.max(3,H.length-NAUKA);i<H.length;i++){const G=H.slice(0,i);SPOSOBY.forEach((f,j)=>{w[j]+=Math.log(.05+.95*(f(G,H[i]).get(H[i].z)||0))})}
  const mx=Math.max(...w),dod=(q,v)=>{for(const[z,p]of q)m.set(z,(m.get(z)||0)+p*v)};
  SPOSOBY.forEach((f,j)=>dod(f(H,d),Math.exp(w[j]-mx)));dod(SPOSOBY[1](H,d),.05);
  const ost=new Map;for(const x of H)ost.set(x.z,x);
  return[...m].sort((a,b)=>b[1]-a[1]||(ost.get(a[0]).k<ost.get(b[0]).k?1:-1)).slice(0,ile).map(([z])=>({k:ost.get(z).k,it:ost.get(z).it}))}
function zwykle(meal,k){const d=dzien(k),H=historia(meal,k,42).map(x=>({...x,w:sw(d.n-x.n,28)*(wolny(x.t)===wolny(d.t)?2:1)})),W=H.reduce((a,x)=>a+x.w,0),m=new Map;
  for(const x of H){const o=m.get(x.z)||{n:0,w:0};o.n++;o.w+=x.w;o.it=x.it;o.k=x.k;m.set(x.z,o)}
  const Z=[...m.values()].filter(o=>o.n>2&&o.w>W*.12).sort((a,b)=>b.w-a.w).slice(0,2);if(Z.length||H.length<4)return Z.map(({k,it})=>({k,it}));
  const R=new Map;for(const x of H)for(const n of new Set(x.it.map(i=>nz(i.name)))){const o=R.get(n)||{w:0};o.w+=x.w;o.it=x.it.filter(i=>nz(i.name)===n);R.set(n,o)}
  const it=[...R.values()].filter(o=>o.w>=W/2).sort((a,b)=>b.w-a.w).flatMap(o=>o.it);return it.length?[{k:H[H.length-1].k,it}]:[]}
const ileInnych=(a,b)=>{const A=new Set(a.map(i=>nz(i.name))),B=new Set(b.map(i=>nz(i.name)));return Math.max([...A].filter(x=>!B.has(x)).length,[...B].filter(x=>!A.has(x)).length)};  
const swiezosc=(H,k)=>{const n=dzien(k).n;return H.map(x=>[x,sw(n-x.n,30)])};
function zmiany(meal,k,it,ile=2){const A=new Map(it.map(i=>[nz(i.name),i.name])),m=new Map;
  for(const[x,w]of swiezosc(historia(meal,k),k)){const B=new Map(x.it.map(i=>[nz(i.name),i])),d=[...B.keys()].filter(n=>!A.has(n)),u=[...A.keys()].filter(n=>!B.has(n));if(d.length>1||u.length>1||!(d.length+u.length)||!B.size||A.size<2&&u.length)continue;
    const q=(u[0]||'')+'|'+(d[0]||''),o=m.get(q)||{w:0};o.w+=w;o.z=u.length?A.get(u[0]):'';o.na=d.length?B.get(d[0]):null;m.set(q,o)}
  return[...m.values()].sort((a,b)=>b.w-a.w).slice(0,ile)}
function zamiast(meal,k,it,z,ile=4){const A=new Set(it.map(i=>nz(i.name))),q=nz(z),m=new Map;
  for(const[x,w]of swiezosc(historia(meal,k),k)){const N=x.it.map(i=>nz(i.name)),wsp=N.filter(n=>A.has(n)&&n!==q).length,raz=N.includes(q);for(const i of x.it){const n=nz(i.name);if(A.has(n))continue;const o=m.get(n)||{w:0};o.w+=w*(raz?.2:1)*(1+wsp);o.i=i;m.set(n,o)}}
  return[...m.values()].sort((a,b)=>b.w-a.w).slice(0,ile).map(o=>o.i)}
function srednio(meal,k,kcal,obce){  
  const L=obce?[]:historia(meal,k).slice(-14).map(x=>x.it.reduce((a,i)=>{for(const q in a)a[q]+=+i[q]||0;return a},{kcal:0,p:0,f:0,c:0})).filter(x=>x.kcal>50);
  const s=q=>L.reduce((a,x)=>a+x[q],0),K=4*s('p')+9*s('f')+4*s('c'),u=(q,w,d)=>Math.round(kcal*(L.length>3&&K?s(q)/K:d/w)*10)/10;
  return{kcal,p:u('p',4,.2),f:u('f',9,.35),c:u('c',4,.45)}}
$41historia=historia,$41typowe=typowe,$41zwykle=zwykle,$41ileInnych=ileInnych,$41zmiany=zmiany,$41zamiast=zamiast,$41srednio=srednio})();
// core/lodowka.js
let $42rola,$42udzialy,$42poraNa,$42lodowka,$42opis;
(()=>{const nz=$0nz,r=$0r,shift=$0shift,today=$0today,day=$2day,kolej=$2kolej,terazPos=$2terazPos,tot=$2tot,grp=$8grp,recents=$8recents,short=$8short,stt=$8stt,bandOf=$33bandOf,kupione=$34kupione;
const POR={
  drob:[[/pastrami|puszk/,'wedlina',40,60,90,10],[/watrob|serca|serce|zolad|podrob|szyj|smalec/,''],[/nugget|panier/,'cieple',100,150,200,50],[/wedzon|plastr/,'wedlina',40,60,90,10],[/pieczon|grill|gotowan/,'cieple',100,130,180,10],[/./,'cieple',120,150,220,10]],
  mieso:[[/watrob|boczek|slonin|ozor|serc|nerk|zolad|flak|mozg|tatar/,''],[/pieczon|grill|smazon/,'cieple',100,120,180,10],[/./,'cieple',100,150,200,10]],
  ryby:[[/pasta/,'smarowidlo',30,40,60,10],[/krabow|kawior|anchois|paprykarz|sushi/,''],[/sledz|sledzi/,'ryba',60,60,120,30],[/tunczyk(?!.*(swiez|stek|surow|grill|pieczon))|sardyn|szprot|w oleju|w sosie|puszk/,'puszka',80,120,120,40],[/wedzon/,'ryba',50,70,100,10],[/./,'cieple',120,150,220,10]],
  jajka:[[/bialko/,''],[/pasta/,'smarowidlo',30,40,60,10],[/jajeczn|omlet/,'jajka',150,150,250,50],[/./,'jajka',112,168,224,56,'szt.']],
  wedliny:[[/pasztet/,''],[/kabanos/,'przekaska',30,40,60,10],[/parowk/,'parowki',50,100,150,50,'szt.'],[/kielbas/,'parowki',70,100,150,10],[/./,'wedlina',40,60,90,10]],
  twarogi:[[/smietank|topion|kanapk|puszyst|mascarp|philadel/,'smarowidlo',20,30,40,10],[/homogen|wanil|danio|owoc|truskaw|czekol|stracc/,'miska',140,150,200,10],[/wiejsk|cottage/,'miska',150,200,200,50],[/./,'twarog',100,125,200,25]],
  jogurty:[[/kefir|maslank|pitn/,'picie',200,250,400,50],[/./,'miska',150,150,300,50]],
  sery:[[/tart|parmez/,'ser',10,20,40,10],[/mozz|feta|hallou/,'ser',30,50,60,10],[/camemb|brie|gorgonz|ples/,'ser',30,30,60,10],[/./,'ser',20,30,60,10]],
  straczkowe:[[/hummus/,'smarowidlo',30,40,60,10],[/tofu/,'cieple',100,150,200,10],[/such/,'cieple',50,70,90,10],[/./,'straczki',80,120,160,40]],
  pieczywo:[[/maka|tart|cynamon|lukr|maslan|slodk|rodzynk|czekolad|drozdz|brioch|chalk|zakwas|grzank/,''],[/ (z|ze) (kurcz|indyk|szynk|lososi|warzyw|jajk|ser)/,'danie',150,250,350,50],[/mini/,'pieczywo',30,40,60,10],[/tortill|wrap/,'tortilla',62,124,124,62,'szt.'],[/wafl/,'pieczywo',27,36,54,9,'szt.'],[/chrupk/,'pieczywo',30,40,60,10,'szt.'],[/tost/,'pieczywo',50,50,100,25,'kromki'],[/bajgiel/,'pieczywo',85,85,85,85,'szt.'],[/bagiet/,'pieczywo',50,80,120,10],
    [/bulk|kajzer|graham|rogal|pita/,'pieczywo',60,60,120,60,'szt.'],[/zytn|razow|pelnoz/,'pieczywo',80,80,160,40,'kromki'],[/./,'pieczywo',70,70,140,35,'kromki']],
  platki:[[/otreb/,''],[/musli|granol/,'platki',40,50,80,10],[/kukurydz/,'platki',30,40,60,10],[/./,'platki',40,50,80,10]],
  kasze:[[/frytk/,'dodatek',100,150,200,50],[/makaron (z|ze) |ryz (z|ze) |carbonar|chow mein|pyzy/,'danie',200,300,400,50],[/ziemn|batat/,'dodatek',150,250,350,50],[/gnocch|kopytk|pyzy|klusk/,'dodatek',150,200,250,50],[/ugotow|gotowan/,'dodatek',120,200,300,20],[/such|makaron|ryz|kasz|kuskus|bulgur|komos/,'dodatek',50,80,120,10]],
  warzywa:[[/bretonsk/,'danie',200,300,400,50],[/surowk/,'surowe',100,150,200,50],[/kukuryd|groszek/,'gotowane',80,80,120,40],[/cebul|czosn|(^| )por( |$)|seler|imbir|chrzan|szczyp|pietrusz|koper|przecier|koncentr|suszon|sok|puree|chips/,''],[/gotowan|smazon|duszon|grill|pieczon/,'gotowane',100,150,200,50],[/kiszon|konserw|marynow/,'surowe',60,100,150,50],[/salat|rukol|roszpon/,'surowe',30,30,50,20],[/rzodk/,'surowe',50,50,100,50],[/pomid.*(puszk|krojon)|passat/,'gotowane',100,100,200,100],
    [/ogor|pomid/,'surowe',100,100,150,50],[/papryk/,'surowe',80,80,160,80],[/pieczar/,'gotowane',100,150,150,50],[/kapust|burak|marchew/,'gotowane',100,150,200,50],[/./,'gotowane',150,200,250,50]],
  owoce:[[/cytryn|limonk|nadzien|sok|suszon|kandyz|dzem/,''],[/puszk|syrop|mus |mrozon/,'owoc',100,150,200,50],[/awokad/,'awokado',50,70,100,10],[/banan/,'owoc',120,120,120,120,'szt.'],[/jablk/,'owoc',180,180,180,180,'szt.'],[/grusz/,'owoc',170,170,170,170,'szt.'],[/pomaran|grejp/,'owoc',200,200,200,200,'szt.'],
    [/mandaryn/,'owoc',70,140,210,70,'szt.'],[/kiwi/,'owoc',75,75,150,75,'szt.'],[/brzoskw|nektar/,'owoc',150,150,150,150,'szt.'],[/arbuz|melon/,'owoc',200,300,300,100],[/./,'owoc',100,100,150,50]],
  mleko:[[/./,'mleko',200,250,300,50]],
  orzechy:[[/maslo|krem|pasta/,'orzechy',15,20,30,5],[/mleko|napoj|maka|czekolad|baton|ciast/,''],[/./,'orzechy',15,25,40,5]],pestki:[[/./,'orzechy',10,15,25,5]],pasty:[[/nutell|krem/,''],[/./,'orzechy',15,20,30,5]],
  tluszcze:[[/^maslo (z |migdal|nerkow|kokos|kakao)/,''],[/^maslo|^margar/,'maslo',5,10,10,5],[/^(oliwa|olej)/,'olej',5,10,15,5]],
  odzywki:[[/./,'odzywka',30,30,30,30]],
  slodycze:[[/baton.*(prot|bialk|high)|(prot|bialk).*baton/,'przekaska',50,60,60,10]],
  dania:[[/(kotlet|pulpet|klops|panier|nugget|kurczak grill|ryba smazon)(?!.* z (frytk|ziemn|ryz|warzyw))/,'cieple',100,150,200,10],[/sushi|kanapk|hot ?dog/,''],[/zupa|rosol|barszcz|zurek|krem/,'zupa',300,400,500,50],[/salatk/,'danie',150,200,300,50],[/burger/,'danie',200,220,250,50],[/pizza/,'danie',150,250,350,50],[/./,'danie',200,300,400,50]]};
const CIAZA=/(losos|pstrag|ryba).*wedzon|wedzon.*(losos|pstrag)|camemb|brie|gorgonz|ples|pasztet|watrob|tatar|sushi|surowym mlek/;
const NIE=/(^| )(piwo|wino|wodka|likier|kwas|fix|sok|nektar)( |$)|napoj energ|miesiaca|kubus|nachos|chips|nudle|zupka|instant|koncentrat|zageszcz|ferment|smietana|przypraw|maka |skrobi|w proszku|(imbir|gorczyc\w*|papryka.*) mielon|(^| )loj( |$)|kolendr|koper|lisc|nasiona gor|koktajl|croissant|strudel|placek|racuch|knedl|muffin|kruszon|marmolad|oranzad|sorbet|(^| )tarta |nugat|krokant|w cukrze|w miodzie|krem jaj|krem z|kasztan|kaszank|krokiet|lazank|kielk|leczo|skork|skwark|podgardl|nozki|mleko (kokos|czekolad)|edamam|mrozony jogurt|jogurt mrozon|preparowan|owsiank|(^| )sos (?!wlasn)|czekolad|(wolow|wieprz|drob|dorsz|indyk|kurczak).*(suszon|solon)|konserwa|beef jerky|na mleku|z jablk|maslo slonecz|krupnik/;
const GRAN={cieple:[60,420,8],wedlina:[60,480,12],ryba:[90,400,10],puszka:[60,330,12],jajka:[90,260,8],parowki:[100,420,8],przekaska:[250,650,15],smarowidlo:[70,450,2],miska:[35,180,3],twarog:[60,240,7],picie:[25,100,2],ser:[130,480,9],
  straczki:[60,220,4],tortilla:[200,360,5],pieczywo:[180,450,4],platki:[320,520,5],dodatek:[60,420,1],surowe:[5,120,0],gotowane:[10,130,0],owoc:[15,120,0],awokado:[120,220,1],mleko:[10,85,0],orzechy:[430,700,8],maslo:[300,800,0],olej:[780,930,0],odzywka:[300,480,55],zupa:[15,110,0],danie:[60,330,2]};
function rola(name,f){const n=nz(name);if(NIE.test(n))return null;const x=(POR[grp(name)]||[]).find(a=>a[0].test(n));if(!x||!x[1])return null;let[,k,min,typ,max,st,szt]=x;
  if(f){if(k==='straczki'&&f.kcal>250)[k,min,typ,max,st]=['cieple',50,70,90,10];  
    if(k==='dodatek'&&max===120&&f.kcal<250)[min,typ,max,st]=[120,200,300,20];  
    if(f.kcal<GRAN[k][0]||f.kcal>GRAN[k][1]||f.p<GRAN[k][2])return null}
  return{k,min,typ,max,st,szt}}

const WZORY=[  
  ['02',0,['miska,twarog','owoc','platki?','orzechy?']],
  ['0',.05,['miska','platki','orzechy?']],
  ['0',0,['platki','mleko','owoc?','odzywka?','orzechy?']],
  ['02',0,['wedlina,parowki','pieczywo','surowe?','ser?','maslo?']],
  ['02',0,['jajka','pieczywo','surowe?','maslo?']],
  ['02',.08,['twarog,smarowidlo','pieczywo','surowe?']],
  ['02',.1,['ser','pieczywo','surowe?','maslo?']],
  ['02',.05,['ryba','pieczywo','surowe?','maslo?']],
  ['02',.12,['puszka','pieczywo','surowe?']],
  ['12',0,['cieple','dodatek','gotowane,surowe?','olej?']],
  ['12',.08,['puszka,straczki','dodatek','gotowane,surowe?','olej?']],
  ['12',.05,['cieple,wedlina','tortilla','surowe?','ser?']],
  ['12',.12,['cieple','gotowane,surowe','olej?']],
  ['12',.06,['danie','surowe?']],
  ['12',.1,['zupa','pieczywo?']],
  ['3',0,['miska,twarog','owoc?']],
  ['3',.05,['przekaska','owoc?']],
  ['3',.05,['odzywka','mleko,owoc?']],
  ['3',.05,['picie','owoc?']],
  ['3',.1,['orzechy','owoc?']]];
const UDZIAL=[.25,.35,.3,.1,0],UDZIAL2=[.2,.32,.28,.08,.12];  
function udzialy(dzis=today()){  
  const a=[0,0,0,0,0],U=kolej(dzis).includes(4)?UDZIAL2:UDZIAL;let n=0;for(let i=1;i<=14;i++){const it=day(shift(dzis,-i)).items,t=tot(it).kcal;if(!(t>0)||new Set(it.map(x=>x.meal)).size<2)continue;n++;for(const x of it)if(a[x.meal]!=null)a[x.meal]+=x.kcal/t}
  return n<5?U:a.map((x,i)=>(x/n+U[i])/2)}
const poraNa=(k,h)=>terazPos(k,h)[0]??3;  

const klucz=n=>nz(n).replace(/\s+/g,' ').trim(),SWIEZE=new Set(['cieple','danie','zupa']);
const SKALA=new Set(['dodatek','platki','pieczywo','tortilla']);  
function polka(dzis,preg,kcal){  
  const rc=recents(-1),m=new Map(rc.map(x=>[klucz(x.name),x])),out=[];
  for(const b of kupione(dzis)){const q=rola(b.name,b),n=klucz(b.name);if(!q||preg===1&&CIAZA.test(n))continue;
    let wpisy=0,zj=0;for(let d=b.d;d<=dzis;d=shift(d,1)){const a=day(d).items.filter(i=>klucz(i.name)===n);if(a.length)wpisy++;for(const i of a)zj+=i.g||0}
    if(b.q?b.q-zj<q.min*.8:SWIEZE.has(q.k)&&stt(b.name)!==4&&wpisy>1)continue;  
    if(kcal>0&&SKALA.has(q.k)){const s=x=>Math.max(q.st,Math.round(x/q.st)*q.st);q.max=s(q.max*Math.max(1,Math.min(1.5,kcal/2500)));if(!q.szt)q.typ=s(q.typ*Math.max(.8,Math.min(1.3,kcal/2200)))}
    const w=m.get(n);if(w&&w.g>0&&!q.szt&&w.g>=q.min*.6&&w.g<=q.max*1.6){const g=Math.max(1,r(w.g));q.min=Math.min(q.min,g);q.max=Math.max(q.max,g);q.typ=g}  
    if(b.q){q.max=Math.min(q.max,Math.max(q.st,Math.floor((b.q-zj)/q.st)*q.st));q.typ=Math.min(q.typ,q.max);q.min=Math.min(q.min,q.max)}  
    const dni=Math.round((new Date(b.x)-new Date(dzis))/864e5);
    out.push({f:b,...q,moje:w?Math.min(3,w.cnt):0,dzis:day(dzis).items.some(i=>klucz(i.name)===n),dni})}
  return out}
const porcje=(x,cel)=>{if(!cel)return[x.typ];const a=new Set([x.typ]);for(let g=x.min;g<=x.max+.01;g+=x.st)a.add(g);return[...a].sort((p,q)=>p-q)};
function* skladniki(m,L){  
  const lepsze=(a,b)=>b.moje-a.moje||a.dzis-b.dzis||a.dni-b.dni||a.f.o-b.f.o;
  for(const[pory,kara,sl]of WZORY){if(!pory.includes(m===4?0:m))continue;  
    const M=sl.map((s,i)=>{const moze=s.endsWith('?'),k=new Set(s.replace('?','').split(',')),a=L.filter(x=>k.has(x.k)).sort(lepsze).slice(0,i?2:4);return a.length?a:moze?[null]:[]});
    if(M.some(a=>!a.length))continue;
    const idz=function*(i,z){if(i===M.length){yield{z:z.filter(Boolean),kara,puste:z.filter(x=>!x).length};return}for(const x of M[i])if(!x||!z.includes(x))yield*idz(i+1,[...z,x])};yield*idz(0,[])}}
const makro=(x,g)=>({kcal:x.f.kcal*g/100,p:x.f.p*g/100});
function dobierz(z,cel){  
  const P=z.map(x=>porcje(x,cel)),g=[];let best=null;
  const idz=(i,k,p,od)=>{if(cel&&k>cel.max)return;
    if(i===z.length){let c=od/z.length*.5;if(cel){c+=Math.abs(k-cel.kcal)/Math.max(cel.kcal,300);const d=cel.p-p;c+=d>0?d/Math.max(cel.p,25)*1.1:Math.min(.3,-d/100*.4)}
      if(!best||c<best.c-1e-9)best={c,g:[...g],kcal:k,p};return}
    for(const q of P[i]){g[i]=q;const m=makro(z[i],q);idz(i+1,k+m.kcal,p+m.p,od+1.6*((q-z[i].typ)/z[i].typ)**2)}};
  idz(0,0,0,0);return best}

function lodowka({h=new Date().getHours(),nie=[],ile=2,dzis=today()}={}){
  const it=day(dzis).items,m=poraNa(dzis,h),s=S.settings,t=tot(it),ma=s.kcal>0,pusty={m,L:[]},preg=s.prof&&s.prof.preg;
  let cel=null,lo=0,hi=0;const pLo=s.pr&&s.pr.length===2?s.pr[0]:s.p||0,pMid=s.pr&&s.pr.length===2?(s.pr[0]+s.pr[1])/2:s.p||0;
  if(ma){[lo,hi]=s.band||bandOf(s.kcal);if(hi-t.kcal<80||t.kcal>=lo&&t.p>=pLo)return pusty;  
    const u=udzialy(dzis),K=kolej(dzis),reszta=K.filter(x=>K.indexOf(x)>=K.indexOf(m)&&(x===m||!it.some(i=>i.meal===x))&&!(m===2&&x===3)),czesc=u[m]/reszta.reduce((a,x)=>a+u[x],0)||1,  
      naRaz=Math.max(.4,u[m]*1.3);  
    cel={kcal:Math.min(Math.max(0,s.kcal-t.kcal)*czesc,s.kcal*naRaz),p:Math.min(Math.max(0,pMid-t.p)*czesc,pMid*naRaz),max:hi-t.kcal}}
  else if(m===3)return pusty;  
  const L=polka(dzis,preg,s.kcal);if(!L.length)return pusty;
  const byly=new Set(nie.map(a=>a.map(klucz).sort().join('|'))),W=[];
  for(const{z,kara,puste}of skladniki(m,L)){if(m===3&&it.some(i=>i.meal===3&&klucz(i.name)===klucz(z[0].f.name)))continue;  
    if(byly.has(z.map(x=>klucz(x.f.name)).sort().join('|')))continue;
    const b=dobierz(z,cel);if(!b)continue;
    const termin=Math.min(...z.filter(x=>x.k!=='dodatek').map(x=>x.dni),30);
    W.push({z,b,c:b.c+kara+puste*.06-z.reduce((a,x)=>a+x.moje,0)/z.length*.05+z.filter((x,i)=>i&&x.dzis&&x.k!=='maslo'&&x.k!=='olej').length*.1+(z[0].dzis?.6:0)-(termin<=2?.08:termin<=5?.04:0)})}
  W.sort((a,b)=>a.c-b.c);const out=[];
  for(const w of W){if(out.length>=ile)break;if(cel&&m!==3&&w.b.kcal<Math.min(cel.kcal*.4,250))continue;  
    if(out.some(o=>o.z[0]===w.z[0]||o.z.filter(x=>w.z.includes(x)).length>Math.min(o.z.length,w.z.length)/2+.5))continue;out.push(w)}
  return{m,L:out.map(({z,b})=>({z,b,kcal:b.kcal,p:b.p,wcel:!!cel&&t.kcal+b.kcal>=lo&&t.kcal+b.kcal<=hi&&t.p+b.p>=pLo,
    it:z.map((x,i)=>{const g=b.g[i],f=x.f;return{name:f.name,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}})}))}}
const ODM={'szt.':n=>n+'\u00a0szt.',kromki:n=>n+'\u00a0'+(n===1?'kromka':n<5?'kromki':'kromek')};
const opis=i=>{const q=rola(i.name),n=q&&q.szt?i.g/q.st:0,na=short(i.name).replace(/ (surow[aey]|naturaln[aey])$/,'');  
  return na+'\u00a0'+(n&&Math.abs(n-Math.round(n))<.02?ODM[q.szt](Math.round(n)):r(i.g)+'\u00a0g')};
$42rola=rola,$42udzialy=udzialy,$42poraNa=poraNa,$42lodowka=lodowka,$42opis=opis})();
// ui/karta.js
let $43krotka,$43zestaw,$43propozycje,$43nastepnyPosilek,$43karta,$43calyDzien,$43wpiszProp,$43poprawki,$43popraw,$43kartaInit;
(()=>{const pl=$0pl,r=$0r,shift=$0shift,today=$0today,uid=$0uid,MEALS=$2MEALS,day=$2day,kolej=$2kolej,terazPos=$2terazPos,tot=$2tot,BASE=$8BASE,foodAlts=$8foodAlts,jak=$8jak,names=$8names,short=$8short,ileInnych=$41ileInnych,typowe=$41typowe,zamiast=$41zamiast,zmiany=$41zmiany,kupione=$34kupione,lodowka=$42lodowka,opis=$42opis;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let U={},ost={},po=null,lp=[];  
const TY=[0,1,2,3,4],Jak=k=>'J'+jak(k).slice(1);
const CECHA=/^(surow|such|ugotowan|gotowan|pieczon|smażon|duszon|grillowan|wędzon|panierowan|naturaln|śwież|domow|biał|żółt|czarn|pszenn|chud|półtłust|tłust|drobiow|kremow|mrożon|instant)(y|a|e|i)?$|%$/i;
const DWA=/^(masło|hot|ice|(ptasi|czekoladow|młod|grzan|biał|bit|czarn|czerwon|zielon|żółt|suszon|wegańsk|kruch|dzik|domow|śwież|pieczon|smażon|gotowan|duszon|wędzon|kiszon|marynowan|mrożon|słodk|mał|duż|gorąc|zimn)(y|a|e|i|ie)) /i;  
let ZNANE;
const krotka=(n,ile)=>{const s=short(n).replace(/ \([^)]*\)/g,'').split(',')[0].replace(/\s+/g,' ').trim()||n,m=/^(?:pierś|filet|udko|udka|udo|podudzie|polędwiczki) (?:z|ze) (kurczak|indyk)a/i.exec(s);if(m)return m[1][0].toUpperCase()+m[1].slice(1);const d=/^(?:kotlet|zupa) ([a-zà-ỹ]+[ya])(?= |$)/iu.exec(s);if(d)return d[1][0].toUpperCase()+d[1].slice(1);  
  const po=/^\S+ (?:po|de) \S+/.exec(s);if(po)return po[0];  
  const w=s.split(' '),swoj=!(ZNANE||(ZNANE=new Set(BASE.map(f=>f.name)))).has(n);if(swoj&&w.length<4)return s;  
  const i=w.findIndex((x,j)=>j&&/^(z|ze|na|w|we|do|bez|od|pod|dla)$/.test(x));if(swoj)return w.slice(0,i===1?4:i>1?Math.min(i,3):3).join(' ').replace(/( (z|ze|na|w|we|do|bez|i|\d+|[^A-Za-zÀ-ÖØ-ỹ\d]+))+$/u,'');return w.slice(0,i>0?i:w.length).filter((x,j)=>!j||!CECHA.test(x)&&x!=='typu').filter((x,j)=>j<(ile>2&&!DWA.test(s)?1:2)||/^(zero|light)$/i.test(x)).join(' ')};  
const zestaw=it=>{const N=new Set(it.map(i=>i.name));return N.size<2?names(it):names(it.map(i=>({name:krotka(i.name,N.size)}))).split(' · ').map((x,j)=>j?x.replace(/^\p{Lu}(?=\p{Ll})/u,c=>c.toLowerCase()):x).join(', ')};
function zLodowki(k){  
  if(k!==today()||!kupione().length)return{L:[]};return lodowka({nie:TY.flatMap(m=>typowe(m,k).map(t=>t.it.map(i=>i.name)))})}
function propozycje(k,m){  
  const T=typowe(m,k),a=T[0],b=a&&(T.slice(1).find(t=>ileInnych(a.it,t.it)>1)||T[1]),L=[a,b].filter(Boolean).map(t=>({l:Jak(t.k),tx:zestaw(t.it),cz:names(t.it),it:t.it,kcal:tot(t.it).kcal,k:t.k}));
  const z=zLodowki(k);if(z.m===m)L.splice(1,z.L.length?1:0,...z.L.map(t=>({l:'Z lodówki',tx:zestaw(t.it),cz:t.it.map(opis).join(' · '),it:t.it,kcal:t.kcal,lod:1})));
  if(L.length>1&&L[0].tx===L[1].tx)L.forEach(t=>t.tx=t.cz);  
  return L.slice(0,2)}
const zwykle=(m,k)=>{const D=Object.keys(S.days).filter(x=>x<k&&S.days[x].items.length&&!S.days[x].stol).sort().slice(-14);return D.length>0&&D.filter(x=>S.days[x].items.some(i=>i.meal===m)).length*2>=D.length};  
function nastepnyPosilek(k=today(),h=new Date().getHours()){  
  const it=day(k).items,je=m=>it.some(i=>i.meal===m),dz=k===today();
  for(const m of dz?terazPos(k,h):kolej(k))if(m!==3&&!je(m)&&(dz||zwykle(m,k)))return m;
  return!je(3)&&zwykle(3,k)?3:-1}
function karta(k,m){const L=ost[m]=propozycje(k,m);if(!L.length)return'';
  return`<div class="tpk" role="group" aria-label="Propozycje">${L.map((t,j)=>`<button class="tpc" data-a="prop" data-k="${k}" data-m="${m}" data-j="${j}"${t.lod?' data-z="lod"':''} aria-label="${esc(`${t.l}: ${t.cz}, ${r(t.kcal)} kcal`)}"><b class="tl">${esc(t.l)}</b><span class="tx">${esc(t.tx)}</span><span class="tk"><b>${r(t.kcal)}<small>kcal</small></b><i aria-hidden="true">${U.znak}</i></span></button>`).join('')}</div>`}
function calyDzien(k){const w=shift(k,-1),y=day(w);if(day(k).items.length||y.stol||new Set(y.items.map(i=>i.meal)).size<2)return'';
  ost.d=[{l:'Cały dzień '+jak(w),it:y.items,dzien:1}];return`<button class="tpd" data-a="prop" data-k="${k}" data-m="d" data-j="0">${esc(ost.d[0].l)} · ${r(tot(y.items).kcal)} kcal</button>`}
function wpiszProp(d){const m=+d.m,k=d.k,t=(ost[d.m]||[])[+d.j];if(!t)return;
  const dd=day(k,1),ids=t.it.map(i=>{const id=uid();dd.items.push({...i,id,meal:t.dzien?i.meal:m});return id});po=t.dzien?null:{k,m,ids};U.put('days',k);U.close();U.render();U.gone();
  U.toast((t.dzien?t.l:MEALS[m]+' '+t.l.split(' · ')[0].replace(/^./,x=>x.toLowerCase()))+': '+pl(ids.length,'produkt','produkty','produktów'),()=>{po=null;dd.items=dd.items.filter(i=>!ids.includes(i.id));U.put('days',k);U.render()});U.pokaz()}
function poprawki(k,m){if(!po||po.k!==k||po.m!==m)return'';lp=[];
  const w=day(k).items,it=w.filter(i=>po.ids.includes(i.id));if(!it.length||!po.ids.includes(w[w.length-1].id)){po=null;return''}
  if(po.z&&!it.some(i=>i.name===po.z)){po.byl=[...po.byl||[],[po.z]];po.z=null}  
  const N=[...new Set(it.map(i=>i.name))],z=po.z,K=N.map(n=>krotka(n,N.length)),kr=n=>{const a=K[N.indexOf(n)];return a&&K.filter(x=>x===a).length<2?a:short(n)};  
  if(z){const g=it.filter(i=>i.name===z),H=zamiast(m,k,it,z,8),swoja=n=>H.find(i=>i.name===n),jest=new Set([...N,...(po.byl||[]).filter(b=>b[1]!==z).map(b=>b[0])]);
    if(N.length>1)lp.push({t:'Bez: '+kr(z),z,na:null});const G=foodAlts(g[0]);for(const f of[...H.slice(0,2),...G.slice(0,3),...H.slice(2),...G.slice(3)])if(!jest.has(f.name)&&lp.length<7&&!lp.some(x=>x.t===short(f.name))){jest.add(f.name);lp.push({t:short(f.name),z,na:swoja(f.name)||f})}lp.splice(N.length>1?2:1,0,{t:'Szukaj',z,szuk:g[0]})}  
  else lp=[...(po.byl?[]:zmiany(m,k,it)).map(x=>({...x,t:!x.na?'Bez: '+kr(x.z):x.z?kr(x.z)+' → '+short(x.na.name):'+ '+short(x.na.name)})),...N.map(n=>({t:kr(n),wyb:n}))];
  return`<div class="chips tpz" role="group" aria-label="${z?'Zamiast: '+esc(short(z)):'Popraw posiłek'}">${z?`<span>${esc(kr(z))} →</span>`:''}${lp.map((x,j)=>`${x.wyb&&!lp[j-1]?.wyb?'<span>Zamień:</span>':''}<button data-a="pop" data-j="${j}"${x.wyb?` class="skl" aria-label="Zamień: ${esc(x.t)}"`:''}>${esc(x.t)}</button>`).join('')}</div>`}
function popraw(d){const x=lp[+d.j];if(!x||!po)return;if(x.szuk)return U.szukaj(x.szuk);if(x.wyb){po.z=x.wyb;U.render();U.gone();return U.pokaz()}
  const p=po,k=p.k,dd=day(k,1),old=dd.items.slice(),G=old.filter(i=>p.ids.includes(i.id)&&i.name===x.z),n=x.na;  
  const ile=G.length||1,nowe=n?(n.id?[{...n,id:uid(),meal:p.m}]:Array.from({length:ile},(_,j)=>{const g=G[j].g||100;return{id:uid(),meal:p.m,name:n.name,g,kcal:n.kcal*g/100,p:n.p*g/100,f:n.f*g/100,c:n.c*g/100}})):[];
  const ix=G.length?old.indexOf(G[0]):old.length;dd.items=old.filter(i=>!G.includes(i));dd.items.splice(ix,0,...nowe);po={k,m:p.m,byl:[...p.byl||[],[x.z,n&&n.name]],ids:[...p.ids.filter(id=>!G.some(i=>i.id===id)),...nowe.map(i=>i.id)]};U.put('days',k);U.render();U.gone();
  U.toast(!n?'Zdjęte: '+short(x.z):x.z?short(x.z)+' → '+short(n.name):'Dodano: '+short(n.name),()=>{const dod=dd.items.filter(i=>!old.includes(i)&&!nowe.includes(i));dd.items=[...old,...dod];po={...p,z:null};U.put('days',k);U.render()})}
function kartaInit(u){U=u}
$43krotka=krotka,$43zestaw=zestaw,$43propozycje=propozycje,$43nastepnyPosilek=nastepnyPosilek,$43karta=karta,$43calyDzien=calyDzien,$43wpiszProp=wpiszProp,$43poprawki=poprawki,$43popraw=popraw,$43kartaInit=kartaInit})();
// core/stoper.js
let $44PRZYG,$44MAX,$44faza,$44wazny,$44sygnal;
(()=>{const PRZYG=3,MAX=600;  
const faza=(st,t)=>t<st.t0?{odl:Math.ceil((st.t0-t)/1000)}:{sek:Math.floor((t-st.t0)/1000)};
const wazny=(st,w,t)=>{const e=st&&w&&w.id===st.id&&w.ex[st.e],s=e&&e.name===st.n&&e.sets[st.s];return!!s&&!s.done&&t-st.t0<=MAX*1000&&st.t0-t<=PRZYG*1000};  
const sygnal=(st,t)=>{const{sek}=faza(st,t);return!st.z&&st.cel>0&&sek>=st.cel?sek-st.cel<3?'teraz':'po':''};
$44PRZYG=PRZYG,$44MAX=MAX,$44faza=faza,$44wazny=wazny,$44sygnal=sygnal})();
// ui/stoper.js
let $45stoperInit,$45gdzieS,$45zgas,$45trzyma,$45reczne,$45startB,$45pasek,$45rys,$45rusz,$45koniec;
(()=>{const PRZYG=$44PRZYG,faza=$44faza,sygnal=$44sygnal,wazny=$44wazny,active=$2active,lsGet=$25lsGet,lsSet=$25lsSet;
let st=null,reka=null,o={},iv=0;try{st=JSON.parse(lsGet('fit.stoper')||'null')}catch(e){}  
const zap=()=>lsSet('fit.stoper',st?JSON.stringify(st):''),bieg=()=>{if(!iv)iv=setInterval(rys,200)};
const stoperInit=x=>{o=x;if(st)bieg()};  
const gdzieS=w=>{if(st&&!wazny(st,w,Date.now())){st=null;zap()}return st?[st.e,st.s]:null};  
const zgas=()=>{if(st){st=null;zap()}};
const trzyma=()=>{if(!st)return false;if(faza(st,Date.now()).odl){zgas();return false}const el=document.querySelector('.tr-sto');if(el){el.classList.remove('tr-mru');el.getBoundingClientRect();el.classList.add('tr-mru')}return true};
const reczne=s=>{if(reka===s)return;reka=s;const b=document.querySelector('.set.nx [data-a=stoS]');if(b&&s){b.dataset.a='tick';b.className='ok';b.setAttribute('aria-label','Seria zrobiona');b.innerHTML=o.IC.ok}};  
const startB=(s,at)=>reka===s?'':`<button class="ok tr-go" data-a="stoS" ${at} aria-label="Start stopera">${o.IC.play}</button>`;
const stan=()=>{const f=faza(st,Date.now());return f.odl?['Ustaw się',f.odl,'Anuluj',0]:[st.cel?`Cel ${st.cel} s`:'Czas',f.sek+' s','Koniec',st.cel>0&&f.sek>=st.cel]};
const pasek=()=>{const[a,b,c,k]=stan();return`<button class="tr-sto${k?' po':''}" data-a="stoK"><small>${a}</small><b class="num">${b}</b><small>${c}</small></button>`};
function rys(){if(!gdzieS(active())){clearInterval(iv);iv=0;if(document.querySelector('.tr-sto'))o.ekran();return}  
  const s=sygnal(st,Date.now());if(s){st.z=1;zap();if(s==='teraz')o.beep()}
  const el=document.querySelector('.tr-sto');if(!el)return;const[a,b,c,k]=stan(),x=el.children;[a,b,c].forEach((t,i)=>{if(x[i].textContent!==String(t))x[i].textContent=t});el.classList.toggle('po',!!k)}
function rusz(x){st={...x,t0:Date.now()+PRZYG*1000};reka=null;zap();bieg()}
function koniec(){if(!st)return;const f=faza(st,Date.now()),x=st;if(f.odl===PRZYG&&x.t0-Date.now()>PRZYG*1000-600)return;  
  zgas();o.stop(x,f.sek||0)}
$45stoperInit=stoperInit,$45gdzieS=gdzieS,$45zgas=zgas,$45trzyma=trzyma,$45reczne=reczne,$45startB=startB,$45pasek=pasek,$45rys=rys,$45rusz=rusz,$45koniec=koniec})();
// ui/przesun.js
let $46przes,$46pokazPrzes,$46przesInit;
(()=>{const SZ=92,DRUGI=44,W0=.024;  
let K={},g=null,ot=null;  
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,tx=x=>`translateX(${x}px)`;
const przes=(id,html)=>`<prz-n data-id="${id}">${html}</prz-n>`;
const rusza=el=>[el.firstElementChild,...el.querySelectorAll(':scope>.pzp>span')];
const gdzie=el=>el.sp?el.sp.f(performance.now()-el.sp.t0):el.x||0;  
function stop(el){if(!el.sp)return;clearTimeout(el.sp.tm);el.sp.an.forEach(a=>a.cancel());el.sp=null}
function strona(el,s){for(const b of el.querySelectorAll(':scope>.pzp'))b.style.visibility=+b.dataset.s===s?'visible':''}  
function ustaw(el,x){el.x=x;strona(el,Math.sign(x));for(const e of rusza(el))e.style.transform=x?tx(x):''}
function jedz(el,cel,v=0){const od=gdzie(el),a=od-cel,q=v+W0*a,z=Math.sign(a);stop(el);  
  const f=t=>{const d=(a+q*t)*Math.exp(-W0*t);return d*z<=0?cel:cel+d};let T=0;while(T<600&&Math.abs(f(T)-cel)>.4)T+=8;
  if(calm()||T<16){ustaw(el,cel);return 0}
  ustaw(el,cel);strona(el,Math.sign(cel||od));const k=[];for(let t=0;t<T;t+=8)k.push({transform:tx(f(t))});k.push({transform:tx(cel)});
  el.sp={f:t=>t<T?f(t):cel,t0:performance.now(),an:rusza(el).map(e=>e.animate(k,T)),tm:setTimeout(()=>{el.sp=null;ustaw(el,cel)},T)};return T}
function pola(el){if(el.querySelector(':scope>.pzp'))return;for(const s of[-1,1]){const b=document.createElement('button');b.type='button';b.className='pzp '+(s<0?'l':'r');b.dataset.s=s;b.innerHTML=`<span><i>${K[s<0?'l':'r'].html}</i></span>`;el.append(b)}}
const znak=(el,go)=>el.classList.toggle('go',!!go);
function zamknij(el,v){if(ot&&ot.el===el)ot=null;el.classList.remove('ot','trz');znak(el);jedz(el,0,v)}
function odslon(el,s,v){if(ot&&ot.el!==el)zamknij(ot.el);ot={el,s};el.classList.remove('trz');el.classList.add('ot');znak(el);jedz(el,s*SZ,v)}
function wykonaj(el,s,x,y,v=0){const k=K[s<0?'l':'r'],id=el.dataset.id;if(el.classList.contains('kon'))return;ot=null;el.classList.remove('trz','ot');
  if(!k.out){const od=gdzie(el);znak(el);k.go(id,x,y);const n=el.isConnected?el:[...document.querySelectorAll('prz-n')].find(e=>e.dataset.id===id);if(!n)return;
    if(n!==el){pola(n);ustaw(n,od)}jedz(n,0,Math.min(0,v*s)*s);return}
  el.classList.add('kon');znak(el,1);if(calm())return k.go(id,x,y);
  const T=jedz(el,s*el.offsetWidth,s*Math.max(1.4,v*s)),h=el.offsetHeight,zw=T*.45;el.animate([{height:h+'px'},{height:'0px'}],{duration:210,delay:zw,easing:'cubic-bezier(.3,0,.15,1)',fill:'both'});setTimeout(()=>k.go(id,x,y),zw+210)}
let nrP=0;
async function pokazPrzes(el){const n=++nrP,cz=ms=>new Promise(r=>setTimeout(r,ms));pola(el);
  for(const s of[-1,1]){await cz(500);if(n!==nrP||!el.isConnected)return;odslon(el,s);await cz(1100);if(n!==nrP||!ot||ot.el!==el)return;zamknij(el)}}
function down(el,t,x,y,id){nrP++;if(el.classList.contains('kon')||t.closest('pas-n'))return;const s=ot&&ot.el===el?ot.s:0,q=el.getBoundingClientRect();
  g={el,s,x0:x,y0:y,x,on:0,go:0,pole:s<0?x>q.right-SZ:s>0&&x<q.left+SZ,id,h:[[performance.now(),x]]}}  
const opor=n=>innerWidth*(1-1/(n*.55/innerWidth+1));  
function move(x,y,ev){if(!g)return;const dx=x-g.x0,dy=y-g.y0;
  if(!g.on){if(Math.abs(dy)>8&&Math.abs(dy)>=Math.abs(dx)||ev&&ev.cancelable===false){g=null;return}if(Math.abs(dx)<6||Math.abs(dx)<=Math.abs(dy))return;  
    g.on=1;g.x0+=Math.sign(dx)*6;pola(g.el);g.b=gdzie(g.el);stop(g.el);g.el.classList.add('trz');if(ot&&ot.el!==g.el)zamknij(ot.el)}
  if(ev&&ev.cancelable)ev.preventDefault();
  const n=performance.now();g.x=x;g.h.push([n,x]);while(g.h.length>2&&n-g.h[0][0]>90)g.h.shift();
  let p=g.b+x-g.x0;if(g.s){if(p*g.s<0)p=0}else if(Math.abs(p)>SZ)p=Math.sign(p)*(SZ+opor(Math.abs(p)-SZ));
  const go=g.s&&(x-g.x0)*g.s>DRUGI?1:0;if(go&&!g.go)try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}
  if(go!==g.go)znak(g.el,go);g.go=go;ustaw(g.el,p)}
function up(ok){const q=g;g=null;if(!q)return 0;const{el,s}=q;
  if(!q.on){if(!s||!ok)return 0;if(q.pole)wykonaj(el,s,q.x0,q.y0);else zamknij(el);return 1}  
  const a=q.h[0],b=q.h[q.h.length-1],v=performance.now()-b[0]<60&&b[0]>a[0]?Math.max(-4,Math.min(4,(b[1]-a[1])/(b[0]-a[0]))):0,p=el.x,z=p+v*150,d=(q.x-q.x0)*s;  
  if(!ok)s?odslon(el,s):zamknij(el);
  else if(!s){const k=Math.sign(p);z*k>SZ*.5?odslon(el,k,v):zamknij(el,v)}
  else if(q.go&&v*s>-.2||d>16&&d+v*s*150>SZ*.75)wykonaj(el,s,q.x,q.y0,v);
  else if(z*s<SZ*.7)zamknij(el,v);else odslon(el,s,v);
  return 1}
function przesInit(kinds){K=kinds;
  const obok=e=>{nrP++;if(ot&&!ot.el.isConnected)ot=null;if(ot&&!ot.el.contains(e.target))zamknij(ot.el)};addEventListener('touchstart',obok,{passive:true,capture:true});addEventListener('pointerdown',obok,true);
  customElements.define('prz-n',class extends HTMLElement{connectedCallback(){if(this.r)return;this.r=1;let zjedz=0;const T=e=>g&&g.el===this&&[...e.changedTouches].find(t=>t.identifier===g.id);
    this.addEventListener('touchstart',e=>{if(e.touches.length>1){if(g)up(0);return}const t=e.changedTouches[0];down(this,e.target,t.clientX,t.clientY,t.identifier)},{passive:true});
    this.addEventListener('touchmove',e=>{const t=T(e);if(t)move(t.clientX,t.clientY,e)},{passive:false});
    this.addEventListener('touchend',e=>{if(T(e)&&up(1)&&e.cancelable)e.preventDefault()},{passive:false});  
    this.addEventListener('touchcancel',e=>{if(T(e))up(0)});
    this.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;down(this,e.target,e.clientX,e.clientY);  
      const m=e=>move(e.clientX,e.clientY),u=e=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u);removeEventListener('pointercancel',u);if(up(e.type==='pointerup')){zjedz=1;setTimeout(()=>{zjedz=0})}};addEventListener('pointermove',m);addEventListener('pointerup',u);addEventListener('pointercancel',u)});
    this.addEventListener('click',e=>{const b=e.target.closest('.pzp');if(!zjedz&&!b)return;e.preventDefault();e.stopPropagation();if(!zjedz&&b)wykonaj(this,+b.dataset.s,e.clientX,e.clientY)},true)}})}
$46przes=przes,$46pokazPrzes=pokazPrzes,$46przesInit=przesInit})();
// ui/app.js
(async()=>{const ago=$0ago,badNum=$0badNum,czyste=$0czyste,d1=$0d1,dlabel=$0dlabel,dlugo=$0dlugo,dshort=$0dshort,e1=$0e1,mmss=$0mmss,monday=$0monday,nb=$0nb,num=$0num,nz=$0nz,pd=$0pd,pl=$0pl,r=$0r,r1=$0r1,same=$0same,shift=$0shift,today=$0today,uid=$0uid,MEALS=$2MEALS,active=$2active,blank=$2blank,day=$2day,fixS=$2fixS,kolej=$2kolej,lastSet=$2lastSet,setS=$2setS,tot=$2tot,trwaD=$2trwaD,wsorted=$2wsorted,BASE=$8BASE,DBV=$8DBV,FORMATS=$8FORMATS,OFF_FIELDS=$8OFF_FIELDS,favId=$8favId,favList=$8favList,favOn=$8favOn,foodAlts=$8foodAlts,gkey=$8gkey,grp=$8grp,grpd=$8grpd,isFav=$8isFav,jak=$8jak,offFood=$8offFood,prepFor=$8prepFor,prepLine=$8prepLine,recents=$8recents,short=$8short,unitsOf=$8unitsOf,naRaz=$9naRaz,regula=$9regula,typG=$9typG,dopelnij=$10dopelnij,zgadnij=$10zgadnij,BAR=$13BAR,BWX=$13BWX,CARDIO=$13CARDIO,EXLIB=$13EXLIB,LOADED=$13LOADED,MAIN=$13MAIN,NOBAR=$13NOBAR,PACKS=$13PACKS,WD=$13WD,WDL=$13WDL,WHY=$13WHY,sekT=$13sekT,whyT=$13whyT,zPlanu=$13zPlanu,alts=$13alts,best=$13best,bigStep=$13bigStep,cHabit=$13cHabit,cardios=$13cardios,cdist=$13cdist,exNote=$13exNote,exReps=$13exReps,goalTxt=$13goalTxt,hitT=$13hitT,holdOn=$13holdOn,jp=$13jp,kg=$13kg,lastSets=$13lastSets,ld=$13ld,mkEx=$13mkEx,nextPlan=$13nextPlan,nextT=$13nextT,noKg=$13noKg,oddW=$13oddW,packD=$13packD,plan12=$13plan12,poPrz=$13poPrz,range=$13range,regular=$13regular,restFor=$13restFor,sedzR=$13sedzR,routineEx=$13routineEx,sessions=$13sessions,stepFor=$13stepFor,tg=$13tg,tgo=$13tgo,tgs=$13tgs,tgso=$13tgso,trainOnly=$13trainOnly,warm=$13warm,cel=$13cel,kdOf=$13kdOf,week1=$13week1,work=$13work,cofnijNauke=$14cofnijNauke,ucz=$14ucz,pierwszy=$15pierwszy,DRUGI=$1DRUGI,INNY=$1INNY,naDrugi=$1naDrugi,wJezyku=$1wJezyku,ileNie=$11ileNie,nieOd=$11nieOd,odetnij=$11odetnij,sily=$11sily,wznow=$11wznow,zNie=$11zNie,naReke=$16naReke,PARTIE=$18PARTIE,exKod=$18kod,partie=$18partie,szukajCw=$19szukajCw,PAR={partieB:$30partieB,partieH:$30partieH,lezyT:$30lezyT,wierszeO:$30wierszeO,ostatnioH:$30ostatnioH,dawniejH:$30dawniejH,ostatnieH:$30ostatnieH},SS={para:$27para,porzadek:$27porzadek,rozlacz:$27rozlacz,polacz:$27polacz,przenies:$27przenies,nastepne:$27nastepne},RU={calm:$31calm,$:$31$,TAU:$31TAU,na:$31na,daj:$31daj,bezLotu:$31bezLotu,Pole:$31Pole,napis:$31napis},NOTE=$33NOTE,SRWZ=$33SRWZ,TXT=$33TXT,WIEK=$33WIEK,WZOD=$33WZOD,bandOf=$33bandOf,bandPocz=$33bandPocz,dayNo=$33dayNo,fromProf=$33fromProf,plan=$33plan,powod=$33powod,review=$33review,wiekOf=$33wiekOf,zTygodnia=$33zTygodnia,zwyczaj=$33zwyczaj,kid=$34kid,kupLista=$34kupLista,kupione=$34kupione,termin=$34termin,SEK=$35SEK,bialko=$35bialko,glowa=$35glowa,ilTxt=$35ilTxt,ile=$35ile,iloscL=$35iloscL,jedn=$35jedn,jm=$35jm,lista=$35lista,listaTxt=$35listaTxt,naRzeczy=$35naRzeczy,nietknieta=$35nietknieta,odhacz=$35odhacz,pozycjeL=$35pozycjeL,sekcja=$35sekcja,wszystkieL=$35wszystkieL,STOLY=$36STOLY,dokladka=$36dokladka,ileNa=$36ileNa,jedS=$36jedS,poTrochu=$36poTrochu,potrawy=$36potrawy,prawda=$36prawda,slowoStol=$36slowoStol,stan=$36stan,swieto=$36swieto,ustaw=$36ustaw,zaleglyStol=$36zaleglyStol,piec=$37piec,piecUcz=$37piecUcz,pieczone=$37pieczone,miaraZ=$38miaraZ,uczMiary=$38uczMiary,dopisz=$39dopisz,naStale=$39naStale,uczTl=$39naucz,doKawy=$40dodaj,uczKawy=$40naucz,kawaZm=$40zmien,label=$21label,prosto=$21prosto,setTxt=$21setTxt,PLY={count:$22count,albumOf:$22albumOf,paint:$22paint,tile:$22tile,shelf:$22shelf,big:$22big,tracks:$22tracks,stop:$22stop,play:$22play},TR={lam:$29lam,slowo:$29slowo,sztanga:$29sztanga,serTx:$29serTx,gryf:$29gryf,naGryf:$29naGryf,wiersz:$29wiersz,szb:$29szb,gotowe:$29gotowe,gora:$29gora,PGN:$29PGN,sledzone:$29sledzone,progres:$29progres,progresAll:$29progresAll,historia:$29historia,historiaAll:$29historiaAll,bokInit:$29bokInit},klockiInit=$28klockiInit,klZ=$28zakres,zmien=$28zmien,drgIn=$26drgIn,pas=$26pas,pasInit=$26pasInit,pasN=$26pasN,swoja=$26swoja,srednio=$41srednio,zwykle=$41zwykle,calyDzien=$43calyDzien,karta=$43karta,kartaInit=$43kartaInit,nastepnyPosilek=$43nastepnyPosilek,poprawki=$43poprawki,popraw=$43popraw,wpiszProp=$43wpiszProp,zestaw=$43zestaw,gdzieS=$45gdzieS,stoK=$45koniec,stoP=$45pasek,reczne=$45reczne,stoR=$45rusz,startB=$45startB,stoperInit=$45stoperInit,stoT=$45trzyma,stoX=$45zgas,pokazPrzes=$46pokazPrzes,przes=$46przes,przesInit=$46przesInit,polacz=$23polacz,toKopia=$23toKopia,NATIVE=$25NATIVE,del=$25del,flushNow=$25flushNow,loadLocal=$25loadLocal,lsGet=$25lsGet,lsSet=$25lsSet,persist=$25persist,put=$25put,startStore=$25startStore,store=$25store,wipeAll=$25wipeAll;
const taSama=m=>{if(m.VER!==VER)throw Error('część z wersji '+m.VER);return m};  
const MAM=new Set([...performance.getEntriesByType('resource').map(e=>e.name),...(window.szRazem||[])]);  
const pobierz=async(u,byl)=>{if(byl.has(u))return;byl.add(u);const q=await fetch(u,{signal:naCzas(6e4)});if(!q.ok)throw Error(u+' '+q.status);await Promise.all([...(await q.text()).matchAll(/from\s*'(\.[^']+)'/g)].map(m=>pobierz(new URL(m[1],u).href,byl)));MAM.add(u)};
const calosc=f=>NATIVE||!MAM.size||navigator.serviceWorker&&navigator.serviceWorker.controller?f():pobierz(new URL(String(f).match(/'([^']+)'/)[1],import.meta.url).href,new Set(MAM)).then(f);
const potem=(plik,wez)=>{let p=null;const ja=()=>{if(p)return p;const wolno=setTimeout(()=>toast('Wolna sieć, jeszcze wczytuję'),4000);return p=calosc(plik).then(m=>wez(taSama(m))).finally(()=>clearTimeout(wolno)).catch(e=>{p=null;if(up.v)toast('Jest nowa wersja. Odśwież i spróbuj jeszcze raz',upGo,'Odśwież');else toast('Nie wczytała się część Szlifu. Sprawdź internet',()=>ja().then(()=>$('#fl')?flist():zpRusz&&$('#zpt')?zpRusz():toast('Już jest, stuknij jeszcze raz'),()=>{}),'Spróbuj ponownie');throw e})};return ja};
let DANIE,dniZ,dzienZ,jednaSzt,kandydaci,nazwySieci,nicZj,posilek,przymiotnik,stem,wDaniu,alty,zamiastListy,zdanie,znane,zMenu,mowa,powtorki,sklad,poprawkaZ,bezNazwy,garnek,resztki,nazwaGarnka,resztkiZ,potoczne,saNotatki,surowe,przepis,jedna,oczysc,rozdaj,zJaj,ROZN,ROZW,ALE,odejmij,zamienNa,prosciej,jakTamto,czastki,naPotem,bezGadki,gadka,notka,skroty,slysze,niePokarm,rzadka,zwykle1,Baza,robota,gotowe,wTle,ileG,szukaj,TZ;
let ROZ=0;const rozum=potem(()=>import('./rozumie.js?v=1.66.0'),m=>{({DANIE,dniZ,dzienZ,jednaSzt,kandydaci,nazwySieci,nicZj,posilek,przymiotnik,stem,wDaniu,alty,zamiastListy,zdanie,znane,zMenu,mowa,powtorki,sklad,poprawkaZ,bezNazwy,garnek,resztki,nazwaGarnka,resztkiZ,potoczne,saNotatki,surowe,przepis,jedna,oczysc,rozdaj,zJaj,ROZN,ROZW,ALE,odejmij,zamienNa,prosciej,jakTamto,czastki,naPotem,bezGadki,gadka,notka,skroty,slysze,niePokarm,rzadka,zwykle1,Baza,robota,gotowe,wTle,ileG,szukaj,TZ}=m);const D0=dzienZ;dzienZ=(t,p)=>{const D=D0(t,p);return D&&S.settings.ds===0?D.map(d=>d.m===4?{...d,m:3}:d):D};ROZ=1});  
let dataZakupow,dodajKupione,pozycje,sprawdz,zrzut,MB,czytajZdjecie,kawalki,przygotuj,wPamieci,etykieta,gdzie,kadr,naTekst,wybierz,zTekstu,zapisz,OKO;
const aparat=potem(()=>import('./aparat.js?v=1.66.0'),m=>{({dataZakupow,dodajKupione,pozycje,sprawdz,zrzut,MB,czytajZdjecie,kawalki,przygotuj,wPamieci,etykieta,gdzie,kadr,naTekst,wybierz,zTekstu,zapisz,OKO}=m)});
const dajU=m=>{m.init({IC,INFO,LIM,ZDR,ZDRK,close,esc,gf,gone,hm,isNew,naDzis:()=>{cur=today()},naTrening:()=>{tab='trening'},nbx,posilekNa,potem,pusto:()=>A.ob(),render,rutyny,sheet,startScan,toast,up,upCheck,uwAdr,verCard,zA});Object.assign(A,m.akcje)};  
let zpRusz,zpWpis;const planT=potem(()=>import('./plan-tekst.js?v=1.66.0'),m=>{({zpRusz,zpWpis}=m);dajU(m)});  
let hsPlik,hsWpis;const histU=potem(()=>import('./historia.js?v=1.66.0'),m=>{({hsPlik,hsWpis}=m);dajU(m)});  
let SET;const ustU=potem(()=>import('./ustawienia.js?v=1.66.0'),m=>{SET=m.SET;dajU(m)});  
let wykW,tydzHtml,dlaczego;const liczby=potem(()=>import('./liczby.js?v=1.66.0'),m=>{({wykW,tydzHtml,dlaczego}=m)});  
let GRUPY,NOWE,nowsze;const nowosci=potem(()=>import('../core/nowosci.js?v=1.66.0'),m=>{({GRUPY,NOWE,nowsze}=m)});  
let zegar,stos;const zegM=potem(()=>import('./ruch-zegar.js?v=1.66.0'),m=>{({zegar}=m)}),stosM=potem(()=>import('./ruch-stos.js?v=1.66.0'),m=>{({stos}=m)});  
const ruchP=()=>setTimeout(()=>{for(const f of['zegar','stos'])import(`./ruch-${f}.js?v=1.66.0`).catch(()=>{})},900);  
const stosH=(id,vol)=>`<div class="stos" data-id="${id}"><canvas aria-hidden="true"></canvas><p><b>${r(vol).toLocaleString('pl')}</b><span>kg razem</span></p></div>`;
let sladOtw,sladyInit,bezSladow,saSlady;const sladow=potem(()=>import('./slady.js?v=1.66.0'),m=>{({otworz:sladOtw,sladyInit,bezSladow,saSlady}=m);Object.assign(A,m.akcje);sladStart()});  
let PT=null;const popr=potem(()=>import('./popraw-trening.js?v=1.66.0'),m=>{PT=m}),zPT=f=>PT?f():void popr().then(f,()=>{});  
let jak3;const opisy=potem(()=>import('../core/jak-cwiczenie.js?v=1.66.0'),m=>{jak3=m.jak});
let kes,kesAudio,kesD,kesG,kesHtml,kesInit,kesStart,kesT,kesZ;
let KES=0,kesP=null;const kesy=()=>kesP||(kesP=Promise.all([import('../core/kesy.js?v=1.66.0'),import('./kesy.js?v=1.66.0')]).then(([a,m])=>{taSama(a);taSama(m);kes=a.kes;({kesAudio,kesD,kesG,kesHtml,kesInit,kesStart,kesT,kesZ}=m);kesInit();KES=1}).catch(()=>{kesP=null})),zKes=f=>KES?f():void kesy().then(f);  
addEventListener('pointerdown',e=>{if(!KES&&e.target.closest&&e.target.closest('pas-n[data-k=g],[data-a=editItem],[data-a=pick]'))kesy()},{passive:true,capture:true});  
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const IC={cam:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5h4L9 5h6l1.5 2.5h4v11.5h-17z"/><circle cx="12" cy="13" r="3.6"/></svg>',mik:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>',qr:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3M20 14v2M14 20h2M19 19h1v1"/></svg>',play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15L19.5 12z" fill="currentColor"/></svg>',cal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 11h16M8 3v4M16 3v4"/></svg>',clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',l:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',r:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',gear:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.6"/><path d="M10.0 5.3L10.2 2.6L13.8 2.6L14.0 5.3L15.3 5.8L17.4 4.1L19.9 6.6L18.2 8.7L18.7 10.0L21.4 10.2L21.4 13.8L18.7 14.0L18.2 15.3L19.9 17.4L17.4 19.9L15.3 18.2L14.0 18.7L13.8 21.4L10.2 21.4L10.0 18.7L8.7 18.2L6.6 19.9L4.1 17.4L5.8 15.3L5.3 14.0L2.6 13.8L2.6 10.2L5.3 10.0L5.8 8.7L4.1 6.6L6.6 4.1L8.7 5.8z"/></svg>',x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',ok:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',ok2:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 13l4 4 8.5-9M11 16l1.2 1L22 7.5"/></svg>',food:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v7a2 2 0 0 0 4 0V3M8 12v9M17 3c-2 2-3 5-3 8h3zm0 8v10"/></svg>',gym:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18M6 7v10M18 7v10M3 9.5v5M21 9.5v5"/></svg>',chart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V4M4 20h16M8 15l4-5 3 3 4-6"/></svg>',plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',mi:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17.1l-5.7 3.1 1.2-6.3-4.7-4.4 6.4-.8z"/></svg>',st:'<svg class="st" viewBox="0 0 24 24" role="img" aria-label="Ulubiony"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17.1l-5.7 3.1 1.2-6.3-4.7-4.4 6.4-.8z"/></svg>',up:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>',down:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',sh:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7 8l5-5 5 5M5 12v9h14v-9"/></svg>',go:'<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',dots:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>'};

const VER='1.66.0';if(globalThis.szlif)throw Error('stoi już inna wersja');globalThis.szlif=VER;  
const ZDRK='Szlif to dziennik, nie porada medyczna. Przy chorobie, ciąży albo urazie najpierw zapytaj lekarza.';
const ZDR=['Aplikacja pomaga zapisywać jedzenie i treningi. Nie jest poradą medyczną ani dietetyczną i nie zastąpi lekarza, dietetyka ani trenera.',
  'Przed zmianą diety albo rozpoczęciem treningu skonsultuj się z lekarzem, zwłaszcza przy chorobach, w ciąży i po urazach.',
  'Kalorie i makro są orientacyjne, a cele treningowe to wyliczenia z Twojej historii. Gdy coś boli, przerwij ćwiczenie.'];
const KLOW='Poniżej 1200 kcal dziennie ustal dietę z lekarzem albo dietetykiem.';
const INFO={wydawca:'[WYDAWCA]',email:'[E-MAIL]'};
const LICS=[['barcode-detector, MIT','vendor/LICENSE-barcode-detector.txt'],['zxing-wasm, MIT','vendor/LICENSE-zxing-wasm.txt'],['ZXing-C++, Apache 2.0','vendor/LICENSE-zxing-cpp.txt'],
  ['onnxruntime-web, MIT','vendor/paragon/LICENSE-onnxruntime.txt'],['PaddleOCR (modele), Apache 2.0','vendor/paragon/LICENSE-modele.txt'],['TinyCLIP (model), MIT','vendor/oko/LICENSE.txt'],['MediaPipe Pose, Apache 2.0','vendor/poza/LICENSE.txt'],
  ['Anton, SIL OFL 1.1','fonts/OFL-Anton.txt'],['Barlow, SIL OFL 1.1','fonts/OFL-Barlow.txt'],['Barlow Condensed, SIL OFL 1.1','fonts/OFL-Barlow-Condensed.txt']];
for(const k of['fit.ai','fit.promo'])try{localStorage.removeItem(k)}catch(e){}  
loadLocal();  
let warned=0;
function warn(){if(warned++)return;setTimeout(()=>toast('Telefon nie zapisuje wpisów. Zrób ich kopię, zanim zamkniesz Szlif',()=>A.backup(),'Zrób kopię'),0)}
function softRender(){const a=document.activeElement;if(!$('#shade').classList.contains('on')&&!(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)))render()}
let booted=0;const prevV=lsGet('fit.verpl')||lsGet('fit.ver');  
const storeReady=startStore({warn,adopted:()=>{if(booted){if($('#sheet .zpw')&&!isNew())close();softRender()}},prev:prevV===VER?null:prevV||''});  
const dobaE=()=>today()+trwaD();let lastDay=dobaE(),tloOd=0,zNocy=0;  
const naDzis=()=>{dkS=dkS&&null;cur=trwaD();softRender()},arkOn=()=>$('#shade').classList.contains('on'),haslo=(t,mow)=>!t.trim()||!mow&&t.trim().split(/\s+/).length<3,pustyArk=()=>$('#wt')||$('#q')&&haslo($('#q').value,$('#q').rows)&&!swapItem&&!parItem&&!oko;  
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){tloOd=Date.now();whDrop();flushNow();szkicZ();stopScan();return}
  const noc=lastDay!==dobaE(),dlugo=Date.now()-tloOd>36e5;lastDay=dobaE();if(noc&&dlugo&&arkOn()&&pustyArk())close();
  if(!arkOn()){if(noc||dlugo)naDzis()}else if(noc){zNocy=1;render()}
  if(active()){closeStale();if(!active())softRender()}
  if(restEnd>Date.now()&&active())wake(true);  
  tick();  
});
addEventListener('pagehide',()=>{whDrop();flushNow();szkicZ()});

let tab='dieta',cur=trwaD();
const mowM=(t,g={})=>[['p','Białko'],['f','Tłuszcz'],['c','Węglowodany']].filter(x=>x[0]in t).map(([k,l])=>`${l} ${r(t[k])} g${g[k]?`, cel ${g[k]} g`:''}`).join('. ');  
const mp=t=>`<span class="mp" role="img" aria-label="${mowM(t)}"><span><b class="p">B</b> ${r(t.p)}</span><span><b class="f">T</b> ${r(t.f)}</span><span><b class="c">W</b> ${r(t.c)}</span></span>`;
function closeStale(){  
  const w=active();if(!w||w.keep)return;const la=lastSet(w);if(Date.now()-Math.max(w.start||0,la)<4*36e5)return;
  const full=JSON.parse(JSON.stringify(w)),back=()=>{S.workouts[full.id]={...full,keep:1};put('workouts',full.id);tab='trening';render()};
  odetnij(w);restEnd=0;lsSet('fit.rest',0);
  if(!w.ex.length){del('workouts',w.id);return toast('Usunięty pusty trening '+w.name+' z '+dshort(w.date),back)}
  w.end=la?la+12e4:w.start+Math.min(Date.now()-w.start,36e5);put('workouts',w.id);
  toast('Zapisany niezakończony trening '+w.name+(la?', ostatnia seria '+ago(la):' z '+dshort(w.date)),back)}
let tT;const tZa=ms=>{clearTimeout(tT);$('#toast').classList.remove('ga');tT=setTimeout(tKon,ms)},tKon=()=>{clearTimeout(tT);$('#toast').classList.add('ga');tT=setTimeout(()=>$('#toast').classList.remove('on','ga'),250)};
function toast(msg,undo,co){const t=$('#toast'),b=t.querySelector('button');t.classList.remove('pie');t.style.bottom='';if($('#toastp'))$('#toastp').remove();t.querySelector('span').textContent=msg;b.hidden=!undo;b.textContent=co||'Cofnij';b.onclick=e=>{if(e.detail&&fresh(b))return;undo();t.classList.remove('on')};b.onpointerdown=()=>tZa(2000);t.classList.add('on');tZa(co?9000:undo?6000:Math.max(2600,msg.length*65))}
for(const n of['click','touchmove'])$('#toast').addEventListener(n,e=>{if(!e.target.closest('button')&&!(n==='click'&&fresh($('#toast'))))tKon()},{passive:true});  
const POLE='textarea,input:not([type=checkbox],[type=radio],[type=range],[type=file],[type=date])';
let pisz=(p,all)=>{p.focus();if(all)p.select()},kbSpr=()=>{};
if(window.visualViewport){const vv=visualViewport,bo=document.body,ram=top!==self,ip='switch'in HTMLInputElement.prototype&&!ram;  
  let kon=0,raf=0,plan=0,y0=null,byl='',ost=null;
  const ch=()=>document.documentElement.clientHeight,pole=()=>{const a=document.activeElement;return a&&a.matches(POLE)&&vv.scale<1.01?a:null},mem=a=>'fit.kb'+(/numeric|decimal/.test(a.inputMode)?1:0),
    widac=(a,od)=>{const s=a.closest('#sheet');if(!s)return;const R=e=>e.getBoundingClientRect(),q=R(a),S=R(s),t=s.querySelector('.top'),g=(t?R(t).bottom:S.top)+(a.labels&&a.labels.length?30:6),d=S.bottom-82,  
        P=[...s.querySelectorAll(POLE)],i=P.indexOf(a),k=P.indexOf(od)>i?-1:1;let y0=q.top,y1=q.bottom;  
      for(const n of[k,2*k,-k,-2*k]){const b=P[i+n]&&R(P[i+n]),c=b&&b.top+b.height/2;if(b&&b.height)for(const y of n>0?[b.bottom,c+2]:[b.top,c-2])if(Math.max(y1,y)-Math.min(y0,y)<=d-g){y0=Math.min(y0,y);y1=Math.max(y1,y);break}}
      if(y1>d)s.scrollTop+=Math.max(0,Math.min(y1-d,q.top-g));else if(y0<g)s.scrollTop-=g-y0},
    uklad=(a,kb,kt)=>{const z=kb+' '+kt,od=ost;if(z===byl&&a===od&&bo.classList.contains('kb'))return;byl=z;ost=a;bo.style.setProperty('--kb',kb+'px');bo.style.setProperty('--kt',kt+'px');bo.classList.add('kb');widac(a,od)},
    kb=()=>{const a=pole(),h=a?Math.round(ch()-vv.height):0;  
      bo.classList.toggle('pis',!!a&&(ram||h>60||performance.now()<plan));
      if(a&&h>60){plan=0;if(+lsGet(mem(a))!==h)lsSet(mem(a),h);const kt=Math.max(0,Math.round(vv.offsetTop));return uklad(a,Math.max(0,h-kt),kt)}
      if(a&&performance.now()<plan)return;  
      bo.classList.remove('kb');if(!a&&y0!==null){const y=y0;y0=null;if(Math.abs(scrollY-y)>1)scrollTo(0,y)}},  
    petla=()=>{raf=0;kb();if(performance.now()<kon)raf=requestAnimationFrame(petla)};
  kbSpr=(ms=700)=>{kon=Math.max(kon,performance.now()+ms);kb();if(!raf)raf=requestAnimationFrame(petla)};  
  vv.addEventListener('resize',()=>kbSpr());vv.addEventListener('scroll',()=>kbSpr(300));
  document.addEventListener('focusin',e=>{if(!e.target.matches(POLE))return;if(y0===null&&e.target.closest('#sheet'))y0=scrollY;kbSpr(1200)});document.addEventListener('focusout',()=>setTimeout(kbSpr,60));
  if(ram){const f=pisz;pisz=(p,all)=>{bo.classList.add('pis');widac(p);f(p,all)}}
  if(ip){pisz=(p,all)=>{bo.classList.add('pis');if(p!==document.activeElement&&innerHeight>innerWidth&&p.closest('#sheet')){if(y0===null)y0=scrollY;
        if(ch()-vv.height>60)widac(p);else{plan=performance.now()+900;uklad(p,+lsGet(mem(p))||(ch()<800?[304,260]:[403,376])[+mem(p).slice(-1)],0)}}
      p.focus(p.closest('#sheet')?{preventScroll:true}:{});if(all)p.select();else if(!/numeric|decimal/.test(p.inputMode)){try{p.setSelectionRange(p.value.length,p.value.length)}catch(_){}p.scrollTop=p.scrollHeight}kbSpr(1300)};
    let k=null,jazda=-1e3;const sh=$('#sheet');sh.addEventListener('scroll',e=>{jazda=e.timeStamp},{passive:true});
    sh.addEventListener('touchstart',e=>{const t=e.touches[0];k=e.touches.length===1&&e.timeStamp-jazda>120?{x:t.clientX,y:t.clientY,t:e.timeStamp}:null},{passive:true});  
    sh.addEventListener('touchend',e=>{const q=k,t=e.changedTouches[0],l=e.target.closest('label,button'),p=e.target.closest(POLE)||l&&l.control;k=null;if(!q||!p||!p.matches(POLE)||p===document.activeElement||p.disabled||p.readOnly||e.defaultPrevented||!e.cancelable||e.timeStamp-q.t>450||Math.hypot(t.clientX-q.x,t.clientY-q.y)>10)return;
      e.preventDefault();if(fresh(p))return;pisz(p);gone(t.clientX,t.clientY)},{passive:false})}}
const spod=w=>document.querySelectorAll('#v,#nav,#rest,#upd,#nwp').forEach(x=>{x.inert=w});
function sheet(title,html,extra,back,cls){stopScan();PLY.stop();$('#sheet').className=cls||'';$('#sheet').innerHTML=`<div class="top">${back!=null?`<button class="ib" data-a="settings"${back?` data-s="${back}"`:''} aria-label="Wróć">${IC.l}</button>`:''}<h2${title?' id="sht"':''}>${esc(title)}</h2>${extra||''}<button class="ib" data-a="close" aria-label="Zamknij">${IC.x}</button></div>`+html;$('#shade').classList.add('on');spod(true);$('#sheet').scrollTop=0;$('#toast').classList.remove('on');PLY.paint($('#sheet'));brud=0;shut.t=performance.now()}  
const LIM={kg:999,r:600,g:5000,k100:950,kcal:10000,mac:1000,sets:30,min:600};
const unbad=()=>document.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
function wrong(l){const x=l.find(([el,,max,v])=>el&&badNum(v??el.value,max));if(!x)return false;
  x[0].setAttribute('aria-invalid','true');x[0].scrollIntoView({block:'center',behavior:calm()});toast(`Popraw liczbę: ${x[1]} od 0 do ${x[2]}`);return true}
const goalBad=()=>wrong([[$('#sk'),'kalorie',LIM.kcal],[$('#sp'),'białko',LIM.mac]]);
const setBad=(ei,si)=>wrong(['w','r'].map(f=>[document.querySelector(`input[data-f="${f}"][data-e="${ei}"][data-s="${si}"]`),f==='w'?'ciężar':'powtórzenia',f==='w'?LIM.kg:LIM.r]));
const shut={t:-1e3,p:-1e3,x:0,y:0,k:''},gone=(x=shut.x,y=shut.y)=>Object.assign(shut,{t:performance.now(),p:performance.now(),x,y,k:null});
let dot=0,dotK=0;document.addEventListener('touchstart',e=>{dot=e.timeStamp;dotK=document.body.classList.contains('kb')},{capture:true,passive:true});  
const zaSzybko=(el,n,p)=>shut.tk&&el&&el.closest('.set.nx')?p-shut.p<450||p-shut.t<200:n-shut.t<dwaR(el)||p-shut.p<300;
const dwaR=el=>!el?300:el.closest('.dz .pls,.dk [data-a=start]')?600:el.closest('.set.nx')?450:300;  
const fresh=(el,m=20)=>{const q=el.getBoundingClientRect();return performance.now()-shut.t<dwaR(el)&&shut.x>q.left-m&&shut.x<q.right+m&&shut.y>q.top-m&&shut.y<q.bottom+m};  
const close=()=>{if($('#shade').classList.contains('on'))gone();zNocy=0;stopScan();PLY.stop();swapItem=null;parItem=null;ety=null;oko=null;$('#shade').classList.remove('on');spod(false);$('#sheet').innerHTML='';$('#sheet').className='';kbSpr();szkicZ()},zamkn=()=>{const z=zNocy;close();if(z)naDzis()};

function head(){const d=cur===today();return`<div class="band di"><div class="bar"><h1><button data-a="kal" aria-label="${esc(dlabel(cur))}, ${dlugo(cur)}: kalendarz">${esc(dlabel(cur))}<small>${dshort(cur)}${IC.cal}</small></button></h1>${d?'':'<button class="plw" data-a="today">Dziś</button>'}${zeb()}</div>`}
const gf=g=>String(g<10?r1(g):r(g)).replace('.',','),gst=g=>g<=20?1:g<=60?5:10,  
  gsl=g=>[100,50,25,10,5,2,1].find(x=>x<=g/4)||1;  
const itm=id=>day(cur).items.find(i=>i.id===id);
function setG(i,g,m=1){const o={...i},k=cur;if(i.mj)i.mj=[i.mj[0],i.mj[1]*m];for(const x of['kcal','p','f','c'])i[x]=(o[x]||0)*g/o.g;i.g=g;put('days',k);render();return()=>{Object.assign(i,o);put('days',k);render()}}
function setK(i,v){const g=grpOf(i),o=g.map(x=>({...x})),k=cur,m=v/i.kcal;for(const x of g)for(const q of['kcal','p','f','c'])x[q]=(x[q]||0)*m;put('days',k);render();return()=>{g.forEach((x,j)=>Object.assign(x,o[j]));put('days',k);render()}}
const POSN=/^(sniad|obiad|kolac|lunch|posil|przek|breakfast|dinner|supper|snack|meal)[a-z]*$/;
function makroZ(n,v,meal=addMeal){if(!n||POSN.test(nz(n)))return srednio(meal,cur,v);
  const w=nz(n).split(/[^a-z]+/)[0],g=x=>stem(nz(x).replace(/^(kotlet|zupa) (?=[a-z])/,'').split(/[^a-z]+/)[0]),mi=MIASTO.test(nz(n));
  if(w.length>2){const f=szukaj(n,{moje:[...Object.values(S.foods),...recents(meal)].filter(f=>f.g>0&&!f.kc&&f.kcal>20),BASE}).L[0],m=f&&nz(f.name);
    if(f&&f.kcal>20&&!/przyprawa/.test(m)&&!(mi&&BASE.includes(f)&&f.kcal*f.g<3e4)&&(g(m)===g(n)||stem(m.split(/[^a-z]+/)[0])===stem(w)||mi&&m.split(/[^a-z]+/).some(x=>stem(x)===stem(w)))){const u=q=>r1((+f[q]||0)*v/f.kcal);return{kcal:v,p:u('p'),f:u('f'),c:u('c')}}}  
  return srednio(meal,cur,v,1)}
const SETKI={sto:100,dwieście:200,trzysta:300,czterysta:400,pięćset:500,sześćset:600,siedemset:700,osiemset:800,dziewięćset:900,tysiąc:1000},
  kalorie=s=>s.replace(/(^|\s)(sto|dwieście|trzysta|czterysta|pięćset|sześćset|siedemset|osiemset|dziewięćset|tysiąc)(\s+pięćdziesiąt)?(?=\s+(?:kcal|(?:kilo)?kalori))/gi,(_,a,b,c)=>a+(SETKI[b.toLowerCase()]+(c?50:0))).replace(/(\d)\s*(?:(?:kilo)?kalori[a-zęą]+|k?kal(?:or?)?(?![a-zà-ỹ]))/giu,'$1 kcal').replace(/^((?:na\s+)?(?:śniadanie|obiad|lunch|kolacj[aęi]|przekąsk[aęi]))\s+(\d{3,4})(?=\s*,|\s+(?:i|oraz|plus)\s)/i,'$1 $2 kcal');  
function samoK(raw,meal=addMeal){const m=raw.match(/^(.*?)[\s,:=~–-]*(\d{2,4})(?:[.,]\d+)?\s*(k?cal\w*\.?)?$/i),v=m?+m[2]:0;if(!m||swapItem||parItem||v<30||v>5000||!m[3]&&(m[1]&&!POSN.test(nz(m[1]))||v<100))return null;  
  const n=m[1].replace(/\s*\b(za|ok\.?|około|jakieś|z)$/i,'').trim();return{name:n?n[0].toUpperCase()+n.slice(1,80):MEALS[meal],...makroZ(n,v,meal),kc:1,tylko:!!m[3]}}
function delI(it){const d=day(cur,1),g=grpOf(it),pos=g.map(i=>d.items.indexOf(i)),nm=g[0].name;d.items=d.items.filter(i=>!g.includes(i));put('days',cur);render();
  toast('Usunięto: '+nm+(g.length>1?` (${g.length} szt.)`:''),()=>{g.forEach((i,j)=>d.items.splice(pos[j],0,i));put('days',d.id);render()})}
function x2(i){const d=day(cur,1),g=grpOf(i),n=g.length,nm=short(i.name);  
  if(n>1){if(2*n>50)return toast('Najwięcej 50 sztuk');const c=g.map(x=>({...x,id:uid()}));d.items.splice(d.items.indexOf(g[n-1])+1,0,...c);put('days',d.id);render();
    return toast(`${nm}: ${n} → ${2*n} szt.`,()=>{d.items=d.items.filter(x=>!c.includes(x));put('days',d.id);render()})}
  if(i.g>0){if(2*i.g>LIM.g)return toast(`Najwięcej ${LIM.g} g`);const a=gf(i.g),u=setG(i,2*i.g,2);return toast(`${nm}: ${a} → ${gf(i.g)} g`,u)}
  const o={...i};for(const x of['kcal','p','f','c'])i[x]=2*(o[x]||0);put('days',d.id);render();toast(`${nm}: ${r(o.kcal)} → ${r(i.kcal)} kcal`,()=>{Object.assign(i,o);put('days',d.id);render()})}
let dkS=null,dkI=0;  
let zaC=-1e3,zaK='';const dwaZ=k=>{const n=performance.now(),z=n-zaC<400&&zaK===k;if(!z){zaC=n;zaK=k}return z};  
const DKP=['Śniadanie','Obiad','Kolacja','Przekąska','Drugie śniadanie'],ileM=m=>day(cur).items.filter(i=>i.meal===m).length;
const wagi=()=>Object.keys(S.days).filter(k=>S.days[k].weight).sort(),nieWazy=()=>!wagi().length&&Object.keys(S.days).filter(k=>S.days[k].items.length).length>6,wazyS=()=>{const t=today();return wagi().filter(k=>k<t&&k>=shift(t,-7)).length>=3};  
const wDz=()=>cur<trwaD()?cur:today(),wRef=()=>{const k=Object.keys(S.days).filter(k=>k<=wDz()&&S.days[k].weight).sort().pop();return k?S.days[k].weight:lastW()};  
const wagaP=()=>{const w=day(wDz()).weight;if(!w&&!lastW())return dkBtn('data-a="wagaA"','+ Waga');return`<div class="pls row qa it">${wagi().length>1?`<button class="inne" data-a="wagaA">${IC.chart}Wykres</button>`:''}${pas('wt',d1(w||wRef()),'kg')}${w?'':`<button class="btn" data-a="wSame">Zapisz ${d1(wRef())}\u00a0kg</button>`}</div>`};  
const PRZ={q:[['dwa jajka i kawa z mlekiem','rosół i pierogi ruskie','dwie kanapki z szynką','banan i skyr','kanapka z serem i jabłko'],'rano dwa jajka, na obiad pierogi','kilo ziemniaków i schabowy na cztery osoby'],
  tzq:['ława 5 serii po 8, sto kilo','ława 5 serii po 8, sto kilo, ostatnia na 6','wczoraj przysiad 4 serie po 6, sto kilo']},CALY='cały plan zrobiony',
  przN=id=>+lsGet('fit.prz.'+id)||0,przDalej=id=>lsSet('fit.prz.'+id,String(przN(id)+1)),
  planCz=t=>{const o=calo(()=>TZ.lista(TZ.nowy(t,trSel),t),null);return o&&o.L.length>1&&o.L.every(x=>x.sure&&!x.brak&&!x.brakR)?o.L:null},
  planPrz=()=>{const L=ROZ&&planCz(CALY);if(!L)return[];for(const x of L.slice(0,6)){const n=label(x.name),k=x.sets.length-1,r=+x.sets[k].r,m=r>6?r-2:r-1;if(n.length>26||k<1||m<1||r>30)continue;  
    const t=`jak w planie, tylko ${/^\p{Lu}{2}/u.test(n)?n:n.toLowerCase()} ostatnia na ${m}`,Q=planCz(t);if(Q&&Q.length===L.length&&L.every(y=>{const q=Q.find(z=>z.name===y.name);return q&&q.sets.length===y.sets.length&&q.sets.every((s,i)=>s.w===y.sets[i].w&&+s.r===(y===x&&i===k?m:+y.sets[i].r))}))return[t,CALY]}return[CALY]},
  przyk=id=>{const n=przN(id),p=PRZ[id][n],t=id==='q'&&!n?p[addMeal]:id==='tzq'&&n<2?ROZ||!rutyny().some(r=>r.ex.length)?planPrz()[n]||p:'':p;return t?`Na przykład: „${t.replace(/ (z|i|na|po|5|4) /g,' $1\u00a0')}”`:' '};
const mowB=(m,x='')=>`<button class="ib mwb" data-a="mow" data-m="${m}"${x} aria-label="Powiedz, co było">${IC.mik}</button>`,mowP={t:'',at:0,n:0},ileW=()=>Object.values(S.days).reduce((a,d)=>a+(d.items?d.items.length:0),0);  
const mowT=()=>`<button class="ib mwb" data-a="tzMow" aria-label="Powiedz zrobiony trening">${IC.mik}</button>`;  
const okoB=m=>`<label class="ib mwb" role="button" for="okf" data-a="okoS" data-m="${m}" aria-label="Zrób zdjęcie jedzenia">${IC.cam}</label>`;  
const posilekP=m=>`<div class="pls"><button class="btn${m===4?' dl':''}" data-a="add" data-m="${m}">+ ${DKP[m]}</button>${okoB(m)}${mowB(m)}</div>`;  
const propL=()=>oko||swapItem||parItem||$('#sheet.mow')||ileM(addMeal)?'':karta(cur,addMeal);
const dkBtn=(a,t,x='')=>`<div class="pls"><button class="btn${t.length>24&&t[0]!=='<'?' dl':''}" ${a}>${t}</button>${x}</div>`,dkX=(a,l)=>`<button class="ib" ${a} aria-label="${l}">${IC.x}</button>`;
const zaczD=()=>{try{return JSON.parse(lsGet('fit.zacz'))||{}}catch(e){return{}}},zaczZ=k=>{const z=zaczD(),t=today();if(z[k]!==t)lsSet('fit.zacz',JSON.stringify({...z,[k]:t}))},
  wolnoZ=k=>{const z=zaczD(),t=today(),d=z[k];return d===t||!(d<t&&d>shift(t,-3))&&!Object.keys(z).some(q=>q!==k&&q!=='nowe'&&z[q]===t)};
function dodatek(np){const gotowe=np<0;let cz=null;const raz=d=>gotowe&&!wolnoZ(d.k)?(cz=cz||{...d,cz:1},0):{...d,r:1};  
  const zs=!(swieto(cur)&&day(cur).stol)&&zaleglyStol(cur);
  if(zs)return{k:'stol',n:'Stół',c:()=>dkBtn(`data-a="stol" data-k="${zs.k}"`,`<span>Co było na talerzu?<small>${esc(zs.n)}</small></span>`,dkX(`data-a="stPom" data-k="${zs.k}"`,'Pomiń')+okoB(gotowe?3:np)+mowB(gotowe?3:np,' data-dz="1"'))};  
  const kop=()=>({k:'kopia',n:'Kopia',c:()=>dkBtn('data-a="backup"','Zapisz kopię wpisów',dkX('data-a="nagLater"','Później'))});
  if(!gotowe&&kopiaZ()&&swiezo()&&wolnoZ('kopia'))return{...kop(),r:1,pr:1};  
  const trwa=zkTrwa(),lista=()=>{const L=zkWid(),n=L.filter(x=>x.ok).length;return{k:'zak',n:'Zakupy',c:()=>dkBtn('data-a="zak"',`Lista zakupów${n?` · ${n} z ${L.length}`:''}`)}};
  if(trwa&&!gotowe)return lista();  
  const ch=cHabit();if((gotowe||new Date().getHours()>=14)&&ch&&ch.ile>1&&ch.d===new Date().getDay()&&lsGet('fit.bas')!==today()&&!cardios().some(w=>w.date===today())){const d=raz({k:'basen',n:ch.name,c:()=>dkBtn(`data-a="cQuick" data-n="${esc(ch.name)}"`,`Zapisz: ${esc(ch.name)}, ${cmin||cPrev(ch.name)} min`,dkX('data-a="basX"','Pomiń'))});if(d)return d}  
  if(gotowe&&kopiaT()){const d=raz(kop());if(d)return d}
  const c=(gotowe||new Date().getHours()>=14)&&celStan(),q=c&&c.z?raz({k:'cel',n:'Cel',c:()=>dkBtn('data-a="celP"',celPyt(c))}):gotowe&&revNow()&&raz({k:'cel',n:'Cel',c:()=>dkBtn('data-a="kal"','Zobacz przegląd celu')});if(q)return q;
  if(trwa)return lista();
  return(gotowe||new Date().getHours()>=14||dkS==='zak')&&zakCard()&&raz({k:'zak',n:'Zakupy',c:()=>dkBtn('data-a="zak"','Ułóż listę zakupów')})||cz}
function dietaP(){const dz=cur===today(),np=nastepnyPosilek(cur),D=dz&&dodatek(np),W=cur<=today()&&!nieWazy(),h=new Date().getHours();
  const Q=[...(D?[D]:[]),...(W?[{k:'waga',n:'Waga',i:wagi().length>1&&'Waga: wykres i zapis',c:wagaP}]:[]),...kolej(cur).map(m=>({k:'m'+m,n:m===4?'Drugie':MEALS[m],l:MEALS[m],c:()=>posilekP(m)})),...(dz&&S.settings.slad?[{k:'tel',n:'Telefon',c:()=>dkBtn('data-a="slady"','Wklej notatkę')}]:[])];
  if(/^m/.test(dkS||'')&&ileM(+dkS[1])>dkI)dkS=null;
  const p=D&&(D.k==='stol'||D.pr||np<0&&!D.cz)?D.k:W&&dz&&h<11&&!day(cur).weight&&wazyS()&&lsGet('fit.wagZ')!==today()?'waga':'m'+(np<0?3:np),x=dkS===''?null:Q.find(q=>q.k===dkS)||Q.find(q=>q.k===p);  
  if(D&&D.r&&p===D.k&&x&&x.k===p)zaczZ(p);
  return`<div class="dk${x?'':' zw'}">${x?x.c():''}<div class="plb" role="group" aria-label="Co zapisać">${Q.map(q=>`<button data-a="dkSel" data-k="${q.k}" aria-pressed="${q===x}" aria-label="${q.i||esc(q.l||q.n)}">${q.i?IC.chart:''}${esc(q.n)}</button>`).join('')}</div></div>`}
function saveWt(v){if(dkS==='waga')dkS=null;const k=wDz(),d=day(k,1),o=d.weight;d.weight=v;put('days',k);render();toast((k===today()?'Waga na dziś: ':'Waga, '+dzienN(k).toLowerCase()+': ')+d1(v)+' kg',()=>{if(o)d.weight=o;else delete d.weight;put('days',k);render()})}
let cmin=0;const cPrev=n=>(cardios().filter(w=>w.name===n).sort((a,b)=>b.start-a.start)[0]||{min:45}).min;
const grpOf=i=>{const k=gkey(i),l=day(cur).items.filter(x=>gkey(x)===k);return l.includes(i)?l:[i]};
function rowItem(g){const i=g[0],n=g.length,t=tot(g);
  if(n===1&&i.g>0)return`<div class="row qa it"><button class="qx" data-a="editItem" data-id="${esc(i.id)}">${esc(i.name)}</button>${pas('g',gf(i.g),'g',`data-id="${esc(i.id)}"`)}<b class="kc">${r(t.kcal)}</b></div>`;  
  if(n===1&&i.kcal>0)return`<div class="row qa it"><button class="qx" data-a="editItem" data-id="${esc(i.id)}">${esc(i.name)}</button>${pas('kk',r(i.kcal),'kcal',`data-id="${esc(i.id)}"`)}</div>`;
  const row=`<button class="row" data-a="editItem" data-id="${esc(i.id)}"><div>${esc(i.name)}<small>${n>1?`<b class="nx">${n} ×</b> `:''}${i.g>0?r(i.g)+' g':''}</small></div>${n>4?`<span class="cnt">×${n}</span>`:''}<b>${r(t.kcal)}</b></button>`;
  return n>1?`<div class="stk">${row}${'<i aria-hidden="true"></i>'.repeat(Math.min(n,4)-1)}</div>`:row}
function vDieta(){
  const d=day(cur),t=tot(d.items),g=S.settings,hasK=g.kcal>0,C=2*Math.PI*56;
  const bar=(n,l,v,goal)=>`<div role="img" aria-label="${mowM({[n]:v},{[n]:goal})}"><div><span>${l}</span><span><b>${r(v)}</b>${goal>0?' / '+goal:''} g</span></div>${goal>0?`<i><u style="width:${Math.min(100,v/goal*100)}%"></u></i>`:''}</div>`;
  const cs=celStan(),[lo,hi]=hasK?(cs.band||g.band||bandOf(g.kcal)):[0,0],zone=!hasK?'':t.kcal<lo?'pod':t.kcal>hi?'nad':'w',prg=g.pr&&g.pr.length===2?g.pr:null,sw=swieto(cur),bez=zone==='nad'&&sw;  
  const pbar=()=>{const top=prg?prg[0]:g.p;if(!(top>0))return bar('p','Białko',t.p,0);return`<div><div><span>Białko</span><span><b>${r(t.p)}</b> / ${prg?prg[0]+'–'+prg[1]:g.p} g</span></div><i><u style="width:${Math.min(100,t.p/top*100)}%"></u></i></div>`};
  const mac=hasK?`${pbar()}<p class="m2"><em>Tłuszcz <b>${r(t.f)}</b>${g.f>0?' / '+g.f:''} g</em> <em>Węgl. <b>${r(t.c)}</b>${g.c>0?' / '+g.c:''} g</em></p>`:`<button class="setg" data-a="setGoal">Ustaw cel kalorii</button>${bar('p','Białko',t.p,g.p)}`;
  const big=!hasK?`<b class="num">${r(t.kcal)}</b><span>kcal zjedzone</span>`:zone==='pod'?`<b class="num">${r(g.kcal-t.kcal)}</b><span>kcal do celu</span>`:bez?`<b class="ok${sw.r.length>8?' dl':sw.r.length>6?' sr':''}">${sw.r}</b><span>${r(t.kcal)} kcal</span>`:zone==='w'?`<b class="ok">W celu</b><span>${r(t.kcal)} kcal</span>`:`<b class="num">${r(t.kcal-hi)}</b><span>ponad cel</span>`;
  let h=head()+`<div class="sum"><button class="ring" data-a="setGoal"><svg viewBox="0 0 132 132" aria-hidden="true"><circle cx="66" cy="66" r="56" fill="none" stroke="#ffffff40" stroke-width="11"/>${hasK?`<circle cx="66" cy="66" r="56" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C*(zone==='pod'?Math.min(1,t.kcal/g.kcal):1)} ${C}"/>`:''}</svg><div>${big}</div><span class="vh">${hasK?'Zmień cel kalorii':'Policz cel kalorii'}</span></button><div class="mac${hasK?'':' nog'}"${hasK?` role="img" aria-label="${mowM(t,{...g,p:prg?prg.join(' do '):g.p})}"`:''}>${mac}</div></div>${(c=>c&&`<div class="naCz">${c}</div>`)(calyDzien(cur))}</div>`;  
  const pod=(cur===today()?wagaCard():'')+(cur===today()&&zaleglyStol(cur)?'':stolRow());h+=pod;  
  kolej(cur).forEach(mi=>{const m=MEALS[mi],it=d.items.filter(i=>i.meal===mi);if(!it.length)return;  
    h+=`<div class="sec"><div class="sh"><h2>${m}</h2><span>${r(tot(it).kcal)} kcal</span><button class="ib shp" data-a="add" data-m="${mi}" aria-label="Dopisz: ${m}">${IC.plus}</button></div><div class="card">`+grpd(it).map(g=>przes(esc(g[0].id),rowItem(g))).join('')+`</div>${poprawki(cur,mi)}</div>`});
  return`<div class="dz${d.items.length||pod?'':' pusty'}">${h}${zakLink()}${dietaP()}</div>`;  
}
const kopiaT=()=>{const n=Object.values(S.days).filter(d=>d.items.length).length+Object.values(S.workouts).length;return!(n<5||Date.now()-(S.backupAt||0)<7*864e5||Date.now()<(S.nagAt||0))};
const kopiaZ=()=>{if(!kopiaT())return false;const t=today(),z=zaczD(),o=z.kopia,od=shift(t,-14);if(!o)lsSet('fit.zacz',JSON.stringify({...z,kopia:shift(t,-3)}));if(!o||o<t&&o>shift(t,-7))return false;
    return S.backupAt?S.backupAt<Date.now()-14*864e5:Object.keys(S.days).some(k=>k<=od&&S.days[k].items.length)||Object.values(S.workouts).some(w=>!w.imp&&w.date<=od)},
  swiezo=()=>[0,-1].some(n=>day(shift(today(),n)).items.some(i=>Math.abs(Date.now()-parseInt(String(i.id).slice(0,8),36))<6e5)),
  bezJedz=()=>![0,1,2,3,4,5,6].some(i=>day(shift(today(),-i)).items.length);
function nag(){
  if(!kopiaT()||!wolnoZ('kopia'))return'';zaczZ('kopia');
  return`<div class="sec"><div class="card nag">${S.backupAt?'Ostatnia kopia zapasowa ma ponad tydzień.':'Nie masz jeszcze kopii zapasowej.'}<div class="btns"><button class="btn sec2" data-a="nagLater">Później</button><button class="btn" data-a="backup">Zrób kopię</button></div></div></div>`;
}
function vTrening(){
  const a=active();if(a)return vWorkout(a);
  const nag1=trainOnly()||bezJedz()&&kopiaZ()?nag():'';  
  return TR.gora(trSel,n=>cmin||cPrev(n),zeb(),klI,klC,mowT(),trZap,trZw)+nag1+TR.progres(PAR.partieB())+TR.historia();
}
let klI=null,klC=false;  
let trZap=null;  
let trSel=null;  
let trZw=null;  
let ctype='Basen',cday=0;
let wUndoFn=null;
function wsum(w,undo){  
  const sets=w.ex.reduce((n,e)=>n+e.sets.length,0),vol=w.ex.reduce((n,e)=>n+e.sets.reduce((m,s)=>m+num(s.w)*num(s.r),0),0),min=Math.max(1,r((w.end-w.start)/60000)),bezC=w.end-w.start<6e4*3&&!lastSet(w);  
  const al=PLY.albumOf(w.id),prs=al?al.tracks.filter(t=>t.rec):w.ex.filter(e=>{const b=best(e.name,w.id),m=Math.max(0,...e.sets.filter(s=>!s.p&&num(s.w)>0).map(s=>e1(num(s.w),num(s.r))));return b>0&&m>b+.01});
  const wk=Object.values(S.workouts).filter(x=>x.end&&x.date>=monday()&&!x.kind).length,plan=Object.values(S.routines).filter(x=>x.d!=null).length,nx=nextPlan();wUndoFn=undo;
  const ts=w.ex.filter(e=>e.tr!=null&&e.sets.some(s=>!s.p)).map(e=>{const x=work(e);return{e,x,ok:!!x&&(e.why==='poprz'||hitT(x,e,ld(e.name)||0))&&!sily(w,e.name)}}),miss=ts.filter(t=>!t.ok);
  const zest=x=>[...new Set(x.ex.filter(e=>e.sets.length).map(e=>nz(e.name)))].sort().join('|');  
  const prev=wsorted().find(x=>x.end&&x.id!==w.id&&!x.imp&&!x.kind&&same(x.name,w.name)&&x.start<w.start),pv=prev&&zest(prev)===zest(w)&&prev.ex.reduce((n,e)=>n+e.sets.reduce((m,s)=>m+num(s.w)*num(s.r),0),0);
  const pr=pv>0&&vol>0&&!ileNie(w)?r((vol/pv-1)*100):0,cmp=Math.abs(pr)>4&&(pr>0||!poPrz(w.date))?` O ${Math.abs(pr)}% ${pr>0?'więcej':'mniej'} kg niż „${esc(w.name)}” ${dshort(prev.date)}.`:'';
  sheet('Trening zapisany',(vol>0?stosH(esc(w.id),vol):'')+`<div class="card"><div class="stat${bezC||vol>0?'':' s3'}">${bezC?'':`<div><b class="num">${min}</b><span>min</span></div>`}<div><b class="num">${sets}</b><span>${pl(sets,'seria','serie','serii').replace(/^\d+ /,'')}</span></div>${vol>0?'':'<div><b class="num">0</b><span>kg razem</span></div>'}</div><p class="cap">${wk?`Trening ${wk}${plan>=wk?' z '+plan:''} w tym tygodniu.`:''}${nx?' Następny: '+esc(nx)+'.':''}${cmp}${PAR.lezyT(w)}</p></div>`+restaT(w)+naukaT(w)+
    (ts.length?`<div class="card tr-ce" style="margin-top:10px"><div class="row"><div>Cele${miss.length?'':'<small>Następnym razem będą wyższe.</small>'}</div><b class="num" style="font-size:28px">${ts.length-miss.length}/${ts.length}</b></div>${miss.map(t=>`<div class="row"><div>${esc(t.e.name)}<small>cel ${tgo(t.e.name,{w:t.e.tw,r:t.e.tr,why:t.e.why})}, ${sily(w,t.e.name)?'zabrakło sił':'zrobione '+(t.x?tg(t.e.name,t.x.w,t.x.r):'nic')}</small></div></div>`).join('')}</div>`:'')+
    (prs.length?`${prs[1]?'<h3 class="fh" style="margin-top:20px">Nowe rekordy</h3><div class="card">':'<div class="card" style="margin-top:10px">'}${prs.map(e=>`<div class="row"><div>${prs[1]?esc(e.name):`Nowy rekord<small>${esc(e.name)}</small>`}</div>${e.top?`<b>${esc(setTxt(e.name,e.top.w,e.top.r))}</b>`:''}</div>`).join('')}</div>`:'')+
    (al?`<h3 class="fh" style="margin-top:20px">Płyta z tego treningu</h3>${PLY.big(al,1)}`:'')+
    `<button class="btn ghost wide" data-a="wUndo">Wróć do treningu</button><div class="sbar"><button class="btn wide" data-a="close">Gotowe</button></div>`);
  if(vol>0){const rk=new Set;for(const e of w.ex){const b=best(e.name,w.id),L=e.sets.filter(s=>!s.p&&num(s.w)>0),m=Math.max(0,...L.map(s=>e1(num(s.w),num(s.r))));if(b>0&&m>b+.01)rk.add(L.find(s=>e1(num(s.w),num(s.r))===m))}
    const L=w.ex.flatMap(e=>e.sets.map(s=>({w:num(s.w),r:num(s.r),rek:rk.has(s)})));stosM().then(()=>stos(w.id,L),()=>{})}
  if(miss.length)liczby().then(()=>{const e=$('#sheet .tr-ce'),z=e&&dlaczego(w);if(z)e.insertAdjacentHTML('beforeend',`<p class="cap tr-dl">${esc(z)}</p>`)},()=>{})}
let wCaly=null;
const zPl=n=>`Dopisz ${pl(n,'serię','serie','serii')} jak w planie`,zPlC=L=>esc([...new Set(L.map(x=>x.e))].map(e=>label(e.name)).join(', '));
let wNau=null;
function naukaT(w){if(!wNau||wNau.id!==w.id||!wNau.L.length)return'';const P=wNau.L.filter(x=>x.co==='p'),K=wNau.L.filter(x=>x.co==='k'),b=(k,t)=>`<button class="btn ghost" data-a="nauX" data-k="${k}" aria-label="Cofnij: ${t}">Cofnij</button>`,l=x=>esc(label(x.n));
  return`<div class="card tr-dop">${P.length?`<div class="row"><div>Przerwa taka, jak robisz<small>${P.map(x=>`${l(x)} ${mmss(x.z)} → ${mmss(x.na)}`).join(', ')}</small></div>${b('p','przerwa')}</div>`:''}${K.length?`<div class="row"><div>Skok ciężaru taki, jak robisz<small>${K.map(x=>`${l(x)} ${kg(x.z)} → ${kg(x.na)}\u00a0kg`).join(', ')}</small></div>${b('k','skok ciężaru')}</div>`:''}</div>`}
const zPlN=w=>w.ex.reduce((n,e)=>n+e.sets.filter(s=>s.p).length,0);
const plW=w=>w.imp?null:(rutyny().find(x=>same(x.name,w.name))||{}).ex;  
const nieN=w=>esc([...new Set((w.nie||[]).map(e=>label(e.name)))].join(', '));
const nieSk=w=>'Następnym razem ten sam cel'+(w.nie.some(e=>{const g=range(exReps(e)),t=nextT(e.name,g.lo,g.hi);return t&&/lzej|jakost/.test(t.why)})?' albo lżej.':'.');  
function restaT(w){const n=zPlN(w),N=ileNie(w),L=n||!wCaly||wCaly.id!==w.id?[]:zPlanu(wCaly),zs=N&&w.nie.every(e=>e.zs);
  return(n?`<div class="card tr-dop"><div class="row"><div>Dopisane z planu: ${pl(n,'seria','serie','serii')}</div><button class="btn ghost" data-a="zPlanuX" aria-label="Cofnij serie dopisane z planu">Cofnij</button></div></div>`:'')+
    (N?`<div class="card tr-dop"><div class="row"><div>Nieodhaczone: ${pl(N,'seria','serie','serii')}<small>${nieN(w)}<br>${zs?nieSk(w):'Pominięte? Nic nie stukaj.'}</small></div></div><div class="chips tr-nie">${L.length&&!zs?`<button data-a="zPlanu" aria-label="${N===1?'Zrobiona':'Zrobione'}: ${zPl(L.length).replace('D','d')}">${N===1?'Zrobiona':L.length<N?'Zrobione '+L.length:'Zrobione'}</button>`:''}<button data-a="nieSil" data-id="${esc(w.id)}" aria-pressed="${!!zs}">Zabrakło sił</button><button data-a="editW" data-id="${esc(w.id)}">Wpisz liczby</button></div></div>`:'')}
const serTx=TR.serTx;
let prK='',prM={};const prop=e=>{const w=active();if(!w||e.tw!=null||!noKg(e.name,'')||e.sets.some(s=>!noKg(e.name,s.w)))return 0;
  const k=w.id+w.ex.reduce((n,x)=>n+x.sets.filter(s=>s.done).length,0);if(k!==prK){prK=k;prM={}}return prM[e.name+exReps(e)]??=lastSets(e.name,w.id)?0:pierwszy(e.name,exReps(e))};
const prBierz=(w,ei)=>{const e=w.ex[ei],q=prop(e);if(q)e.sets.forEach((s,j)=>{if(!s.done)setVal(w,ei,j,'w',kg(q))})};
const skP=(e,s)=>noKg(e.name,s.w)?prop(e)?kg(prop(e))+'\u00a0kg':'– kg':String(s.w??'').trim()===''?jp(e.name):(BWX.test(e.name)&&num(s.w)>0?'+':'')+cm(s.w)+'\u00a0kg',skA=(e,s,i)=>{const nk=noKg(e.name,s.w),pk=nk&&prop(e),w=pk?kg(pk)+' kg':num(s.w)>0?cm(s.w)+' kg':'',r=String(s.r??''),l=w||!/^\d+$/.test(r)?r:jp(e.name)==='s'?pl(+r,'sekunda','sekundy','sekund'):pl(+r,'powtórzenie','powtórzenia','powtórzeń');return`Seria ${i+1}: ${[w,l].filter(Boolean).join(' × ')||'pusta'}${w&&!r?', bez powtórzeń':''}${pk?', propozycja':nk&&r?', brak ciężaru':''}${s.done?', zrobiona':''}`};  
const sk=(e,ei,si,on)=>{const s=e.sets[si];return`<button class="sk${s.done?' ok':''}${on?' on':''}${prop(e)?' pr':''}" data-a="setSel" data-e="${ei}" data-s="${si}"${on?' aria-current="true"':''} aria-label="${esc(skA(e,s,si))}"><small data-p="w">${esc(skP(e,s))}</small><b data-p="r">${esc(s.r)||'–'}</b>${s.done?IC.ok:''}</button>`};
const WHYX=new Set(['reczny','ciaza','trzymaj','nowy','lzej','jakost','powrot','znowu','zakres','przerwa','postoj','poprz','zprz','trudniej']);  
const wuT=e=>warm(e.name,num((e.sets.find(s=>!s.done)||e.sets[0]||{}).w)||prop(e),e.sets.some(s=>s.done));
const ssKl=(ex,i)=>{const j=SS.para(ex,i);return j<0?'':j>i?' tr-s1':' tr-s2'};  
function exRow(e,ei,L){const d=e.sets.filter(s=>s.done),k=d.length>0&&d.length===e.sets.length,s=e.sets.find(s=>!s.done)||e.sets[0]||{w:'',r:''};
  return`<button class="exz${k?' ok':''}${ssKl(L,ei)}" data-a="exOtw" data-e="${ei}"><span><b>${esc(label(e.name))}</b><small>${e.ss&&SS.para(L,ei)>=0?'superseria · ':''}${k?serTx(e.name,d):d.length?`${d.length} z ${e.sets.length}`:pl(e.sets.length,'seria','serie','serii')}</small></span>${k?IC.ok:`<i>${noKg(e.name,s.w)||!num(s.r)?'':tgs(e.name,num(s.w),s.r)}</i>${IC.go}`}</button>`}
let osX=null;  
let pod=null,podK=0;const zrS=w=>w.ex.reduce((n,e)=>n+e.sets.filter(s=>s.done).length,0);
const exPod=(w,e,ei)=>`<div class="ex pod"><button class="exn" data-a="exMenu" data-e="${ei}" aria-label="${esc(e.name)}, opcje"><span>${esc(e.name)}</span>${IC.dots}</button>${PAR.ostatnioH(e.name,w.id,naReke(e.name),osX===e.name)}${exNote(e.name)?`<p class="nt">${esc(exNote(e.name))}</p>`:''}<div class="ser">${e.sets.map((_,i)=>sk(e,ei,i)).join('')}<button class="sk pl" data-a="setAdd" data-e="${ei}" aria-label="Jeszcze jedna seria">${IC.plus}</button></div><p class="whh">Zrobione. Żeby poprawić, stuknij serię.</p></div>`;
function exOn(w,e,ei,si,soft){const l=lastSets(e.name,w.id),wu=wuT(e),s=e.sets[si],bwx=BWX.test(e.name),at=`data-e="${ei}" data-s="${si}"`,kon=e.sets.every(s=>s.done),zero=soft&&!noKg(e.name,''),q=prop(e),nr=naReke(e.name),stoI=!!gdzieS(w);  
  return`<div class="ex on"><button class="exn" data-a="exMenu" data-e="${ei}" aria-label="${esc(e.name)}, opcje"><span>${esc(e.name)}</span>${IC.dots}</button>${l?PAR.ostatnioH(e.name,w.id,nr,osX===e.name):`<p>${jp(e.name)==='s'?'Pierwszy raz':q?(nr?'Ciężar na próbę, na jedną rękę: zostaw siły na 1–2 powtórzenia':'Ciężar na próbę: zostaw siły na 1–2 powtórzenia'):(nr?'Pierwszy raz: ciężar na jedną rękę, zostaw siły na 1–2 powtórzenia':'Pierwszy raz: zostaw siły na 1–2 powtórzenia')}</p>`}${!l&&!exNote(e.name)&&prosto(e.name)?`<p class="nt tr-pr">${esc(prosto(e.name))}</p>`:''}`+
    (e.ss&&SS.para(w.ex,ei)>=0?`<p class="up">Superseria z: ${esc(label(w.ex[SS.para(w.ex,ei)].name))}</p>`:'')+
    `${e.jak||WHYX.has(e.why)?`<p class="up">${esc(whyT(e,e.name))}</p>`:''}${exNote(e.name)?`<p class="nt">${esc(exNote(e.name))}</p>`:''}<p class="wu" id="wu${ei}"${wu?'':' hidden'}>${wu}</p>`+
    `<div class="ser">${e.sets.map((_,i)=>sk(e,ei,i,i===si)).join('')}${kon?`<button class="sk pl" data-a="setAdd" data-e="${ei}" aria-label="Jeszcze jedna seria">${IC.plus}</button>`:''}</div>`+
    `${stoI?`<div class="set nx" ${at}>${stoP()}${dkT(e,ei,si,1)}</div>`:`<div class="set nx${s.done?' done':''}" ${at}><input inputmode="decimal" aria-label="${bwx?'Dociążenie w kg':nr?'Ciężar na jedną rękę w kg':'Ciężar w kg'}" placeholder="${q?kg(q):zero?'0':bwx?'+kg':'kg'}"${q?' class="z0 pr"':zero?' class="z0"':''} value="${esc(cm(s.w))}" data-f="w" ${at}><input inputmode="numeric" aria-label="${jp(e.name)==='s'?'Sekundy':'Powtórzenia'}" placeholder="${jp(e.name)}" value="${esc(s.r)}" data-f="r" ${at}>${jp(e.name)==='s'&&!s.done&&startB(s,at)||`<button class="ok" data-a="tick" ${at} aria-label="Seria zrobiona" aria-pressed="${!!s.done}">${IC.ok}</button>`}${soft?whIn(e,s):''}${dkT(e,ei,si)}</div>`}${uczS(e,s,soft&&!stoI,!zero&&!q&&noKg(e.name,s.w))}</div>`}
const uczS=(e,s,kolo,bezKg)=>{if(Object.values(S.workouts).filter(w=>w.end&&!w.kind&&!w.imp).length>2)return'';if(!s.done&&!bezKg&&e.sets.some(s=>s.done)&&!lsGet('fit.popr'))return'<p class="whh">Pomyłka? Stuknij zapisaną serię.</p>';
  return kolo&&!lsGet('fit.kolo')?`<p class="whh" id="whh">${bezKg?'Ustaw kg: stuknij liczbę albo przesuń palcem.':'Inna liczba? Stuknij sąsiednią albo przesuń palcem.'}</p>`:''};
function vWorkout(w){
  const cur=curS(w),soft=coarse(),n=w.ex.reduce((n,e)=>n+e.sets.length,0),z=zrS(w); if(z!==podK)pod=null;  
  return`<div class="band"><div class="bar wbr"><h1 class="wn${TR.slowo(w.name)>11?' dl':''}">${TR.lam(w.name)}<small><span id="el"></span>${n?` · ${z} z ${pl(n,'serii','serii','serii')}`:''}</small></h1></div></div>`+
    w.ex.map((e,ei)=>cur&&cur[0]===ei?exOn(w,e,ei,cur[1],soft):pod===e?exPod(w,e,ei):exRow(e,ei,w.ex)).join('')+
    `<div class="sec btns wkb"><button class="btn ghost" data-a="exAdd">+ Ćwiczenie</button>${cur||!w.ex.length?`<button class="btn sec2" data-a="finish">Zakończ</button>`:''}</div>`+
    (cur||!w.ex.length?'':`<div class="sec fin"><button class="btn wide" data-a="finish">Zakończ trening</button></div>`)}
const wKol=L=>{const t=e=>Math.min(...e.sets.map(s=>s.t||Infinity));return L.map((e,i)=>({e,i,t:t(e)})).sort((a,b)=>a.t-b.t||a.i-b.i).map(x=>x.e)};  
let selS=null;  
let odz=null;  
const wyn=s=>num(s.w)+'×'+num(s.r);
const coarse=()=>matchMedia('(pointer: coarse)').matches,cm=v=>String(v??'').replace('.',','),nil=v=>String(v??'').trim()==='';
const curS=w=>{const b=gdzieS(w);if(b)return b;const i=selS?w.ex.indexOf(selS.x):-1;if(i>=0&&w.ex[i].sets[selS.s])return[i,selS.s];
  for(let e=0;e<w.ex.length;e++)if(w.ex[e].sets.some(s=>!s.done)){const k=(SS.nastepne(w.ex,e)||{i:e}).i;return[k,w.ex[k].sets.findIndex(s=>!s.done)]}return null};
const nextS=(w,ei)=>{const n=SS.nastepne(w.ex,ei),x=n?w.ex[n.i]:[w.ex[ei],...w.ex.slice(ei+1)].find(e=>e&&e.sets.some(s=>!s.done));return x?{x,s:x.sets.findIndex(s=>!s.done)}:null};  
function whR(e,f,v){  
  const n=e.name;if(f==='r'){const none=nil(v);return{st:1,none,b:none?range(exReps(e)).lo||8:num(v)}}
  const st=stepFor(n),none=noKg(n,v),q=none?prop(e):0;return{st,none:none&&!q,b:q||none?q||(isBar(n)?40:st<=1?5:/hantl|młotkow|Arnolda/i.test(n)?10:20):num(v)}}
const isBar=n=>BAR.test(n)&&!NOBAR.test(n);
const WHMX={w:999,r:100},whAt=(b,st,n)=>r((n>0?Math.floor(b/st+1e-9)*st+n*st:n<0?Math.ceil(b/st-1e-9)*st+n*st:b)*100)/100;  
const whNb=(e,f,v)=>{const R=whR(e,f,v),a=whAt(R.b,R.st,-1),z=whAt(R.b,R.st,1);return R.none?['',kg(R.b)]:[a<(f==='r'?1:0)?'':kg(a),z>WHMX[f]?'':kg(z)]};  
function wuSet(e,ei){  
  const wu=$('#wu'+ei),x=wuT(e);if(wu&&wu.textContent!==x){wu.textContent=x;wu.hidden=!x}}
const obn=new WeakMap();
function zaNia(e,si){const s=e.sets[si],o=obn.get(s);if(o){for(const[x,r]of o.L)if(!x.done&&x.r===o.r)x.r=r;obn.delete(s)}
  const n=num(s.r);if(!s.done||!n||!(n<e.tr)||jp(e.name)==='s')return;
  const L=e.sets.slice(si+1).filter(x=>!x.done&&String(x.w)===String(s.w)&&num(x.r)>n).map(x=>[x,x.r]);if(L.length){for(const[x]of L)x.r=s.r;obn.set(s,{r:s.r,L})}}
function setVal(w,ei,si,f,v,src){  
  const e=w.ex[ei],show=j=>{const s=e.sets[j],k=document.querySelector(`.sk[data-e="${ei}"][data-s="${j}"]`),el=document.querySelector(`input[data-f="${f}"][data-e="${ei}"][data-s="${j}"]`);
    if(k){k.querySelector('[data-p=w]').textContent=skP(e,s);k.querySelector('[data-p=r]').textContent=s.r||'–';k.setAttribute('aria-label',skA(e,s,j))}if(el&&el!==src)el.value=cm(v)};
  let old=e.sets[si][f];if(f==='r'&&src){if(!num(v)&&num(old))src.dataset.ost=old;else if(!num(old))old=src.dataset.ost}  
  e.sets[si][f]=v;show(si);if(f==='r')reczne(e.sets[si]);
  if(f==='w'||num(v)&&num(old)&&e.tw==null&&!lastSets(e.name,w.id))for(let j=si+1;j<e.sets.length;j++){const x=e.sets[j];if(x.done||String(x[f])!==String(old))break;x[f]=v;show(j)}
  if(f==='r'&&e.sets[si].done){zaNia(e,si);for(let j=si+1;j<e.sets.length;j++)show(j)}
  if(f==='w')document.querySelectorAll('.ex.on .pr').forEach(x=>x.classList.remove('pr'));  
  if(f==='w'&&!wd)wuSet(e,ei);  
  const g=document.querySelector(`.set.nx[data-e="${ei}"][data-s="${si}"] .wh[data-w="${f}"]`);if(g)whNb(e,f,v).forEach((t,i)=>{g.children[i].textContent=t})}
const qVal=(e,f,x)=>f==='r'?String(r(x)):x>0||LOADED.test(e.name)&&!BWX.test(e.name)?kg(x):'';  
let pisD=0;const pisO=()=>document.querySelectorAll('.pis').forEach(e=>{if(!e.contains(document.activeElement)||document.activeElement.tagName!=='INPUT')e.classList.remove('pis')});
addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.pis'))pisD=1},true);for(const t of['pointerup','pointercancel'])addEventListener(t,()=>{if(pisD)setTimeout(()=>{pisD=0;pisO()},80)},true);
addEventListener('focusin',e=>{const r=e.target.tagName==='INPUT'&&e.target.closest('.set.nx');if(r&&coarse())r.classList.add('pis');
  if(r&&e.target.dataset.f==='r'){const w=active(),x=w&&w.ex[+r.dataset.e];if(x)reczne(x.sets[+r.dataset.s])}});  
addEventListener('focusout',e=>{if(!pisD)setTimeout(pisO);const t=e.target;if(t.closest('.zdg'))setTimeout(()=>{if(t.isConnected&&zd&&!$('.zdg input:focus'))zdRys()},350)});  
let zegO=null;const zegN=(a,b)=>zegO&&zegO[0]===a&&zegO[1]===b?zegO:zegO=[a,b];  
const allT=(e,ei,si)=>{const n=e.sets.filter(s=>!s.done).length;return e.sets[si].done||n<2?'':`<button class="all" data-a="tickAll" data-e="${ei}" aria-label="Zapisz ${pl(n,'serię','serie','serii')}: ${esc(short(e.name))}">${IC.ok2}Zapisz ${n}</button>`};  
const dkT=(e,ei,si,bez)=>`<div class="dkt"><b${label(e.name).length>17?' class="dl"':''}>${esc(label(e.name))}</b><span>${e.sets[si].done?'Poprawiasz serię '+(si+1):`Seria ${si+1} z ${e.sets.length}`}</span>${bez?'':allT(e,ei,si)}</div>`;  
function moveS(ei,si){  
  const w=active(),e=w&&w.ex[ei],c=w&&curS(w);if(!e||!e.sets[si]||c&&c[0]===ei&&c[1]===si||gdzieS(w)&&stoT())return false;
  const a=document.activeElement;if(a&&a.matches('.set input'))a.blur();if(e.sets[si].done)lsSet('fit.popr','1');selS={x:e,s:si,v:e.sets[si].done?wyn(e.sets[si]):''};pod=null;render();nxShow();return true}
const dolT=()=>Math.min(...['.dk','.set.nx','.fin','#rest','#nav'].flatMap(s=>[...document.querySelectorAll(s)]).filter(e=>!e.hidden&&(e.id||e.matches('.dk')||getComputedStyle(e).position==='fixed')).map(e=>e.getBoundingClientRect().top));  
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
const tpzShow=()=>{const e=$('.tpz'),t=$('#toast');if(!e)return;const y=e.getBoundingClientRect().bottom+8-Math.min(dolT(),t.classList.contains('on')?t.getBoundingClientRect().top:1e9);if(y>0)scrollBy({top:y,behavior:calm()})};
function nxShow(){const k=document.querySelector('.ex.pod')||document.querySelector('.ex.on');if(!k)return;const q=k.getBoundingClientRect(),g=parseFloat(getComputedStyle(k).scrollMarginTop)||0,over=q.bottom+14-dolT();  
  const y=q.top<g?q.top-g:over>0?Math.min(over,q.top-g):0;if(Math.abs(y)>1)scrollBy({top:y,behavior:calm()})}
function askS(d,t){if(!moveS(+d.e,+d.s))nxShow();const g=document.querySelector(`.set.nx .wh[data-w="${t}"]`);if(g){g.classList.remove('ask');g.getBoundingClientRect();g.classList.add('ask')}}  
function retarget(e){  
  const reps=exReps(e),old=e.tw;if(!(range(reps).hi>0&&e.tr!=null))return'';const ne=mkEx(e.name,e.sets.length,reps);
  e.sets.forEach((s,i)=>{if(!s.done&&ne.sets[i]&&num(s.w)===old){s.w=ne.sets[i].w;s.r=ne.sets[i].r}});Object.assign(e,{note:ne.note,tw:ne.tw,tr:ne.tr,why:ne.why,jak:ne.jak});
  return ne.tw!=null?', cel na dziś: '+tgo(e.name,{w:ne.tw,r:ne.tr,why:ne.why}):''}
const rfOpts=n=>{const y=today().slice(0,4),seen=new Set([today()]);return`<option value="${today()}">dziś (tylko nowe treningi)</option>`+sessions(n).filter(s=>!seen.has(s.date)&&seen.add(s.date)).slice(0,40).map(s=>`<option value="${s.date}">${dshort(s.date)}${s.date.slice(0,4)!==y?' '+s.date.slice(0,4):''}: ${tgs(n,s.w,s.r)}</option>`).join('')};  
function revNow(){const g=S.settings,pr=g.prof||{};
  if(!(g.kcal>0)||!g.band||!pr.at||pr.preg||(pr.next&&today()<pr.next))return null;
  const due=[shift(pr.at,35),pr.next||''].sort().pop(),n0=dayNo(today())-dayNo(due);if(n0<0)return null;
  const T0=shift(today(),-(n0%7));  
  const T=dayNo(T0),ws=[...Array(7)].map((_,i)=>day(shift(T0,-i)).weight).filter(x=>x>0),w=ws.length?ws.sort((a,b)=>a-b)[ws.length>>1]:lastW();  
  if(!w)return null;if(pr.goal==='red'&&!pr.h&&w<WZOD[pr.sex])return{kind:'wzrost',w};const P=fromProf(pr,w,new Date().getFullYear()),pl=plan(P);if(pl.blocked)return null;
  const days=[...Array(60)].map((_,i)=>{const k=shift(T0,i-59),x=S.days[k]||{},it=x.items||[];return{d:dayNo(k),w:x.weight>0?x.weight:null,kcal:it.length&&!x.stol?tot(it).kcal:null}});  
  const res=review({days,today:T,since:dayNo(pr.at)+7,prof:P,target:g.kcal,plannedRate:pl.rate});
  return['woda','info','bezzmian','propozycja'].includes(res.kind)?{...res,pl}:null}
const celNp=(np,k)=>{const g=S.settings,pr=g.prof;pr.k=+k.toFixed(3);pr.at=today();delete pr.next;delete pr.pocz;Object.assign(g,{kcal:np.kcal,p:np.pm,f:np.f,c:np.c,band:np.band,pr:np.p});put('settings','main');render();toast('Nowy cel: '+np.kcal+' kcal')};  
const wlasny=(kcal,p)=>{const g=S.settings;if(kcal===g.kcal&&p===g.p)return{kcal,p,f:g.f,c:g.c};const f=kcal>0?r(kcal*.3/45)*5:0;return{kcal,p,f,c:kcal>0?Math.max(0,r((kcal-4*p-9*f)/20)*5):0}};  
const zaNisko=(P,k)=>{const mn=P.bmi<18.5?Math.round(P.est/50)*50:0;if(k<mn)toast(`Przy BMI poniżej 18,5 cel nie może być niższy niż zapotrzebowanie, czyli około ${mn} kcal.`);return k<mn};  
function celStan(){const g=S.settings,pr=g.prof||{},y=new Date().getFullYear();
  if(!(g.kcal>0)){if(g.propNie||pr.preg||pr.by&&y-pr.by<19)return{};const z=zDni(10);return z.dosc?{z}:{}}
  if(!pr.pocz||!pr.at||dayNo(today())-dayNo(pr.at)>=14)return{};
  const P=fromProf(pr,lastW(),y),o=plan(P);if(o.blocked)return{};const z=zDni(10,pr.at),e=zTygodnia(o.est,z,pr.goal);if(!e)return{band:pr.pocz};
  const k=e/o.tdeeF,np=plan({...P,k});return Math.abs(np.kcal-g.kcal)<100?{}:{band:pr.pocz,np,k,z}}
const celPyt=c=>c.np?`Cel ${c.np.kcal} zamiast ${S.settings.kcal}?`:`Jesz średnio ${r(c.z.sr/10)*10} kcal`,celPS=c=>sheet('Cel z Twoich wpisów',`<p>Jesz średnio ${r(c.z.sr/10)*10} kcal. ${c.np?celPyt(c):'Co dalej?'}</p><div class="btns" style="margin-top:14px">${c.np?'<button class="btn sec2" data-a="poczOk" data-v="0">Zostaw</button><button class="btn" data-a="poczOk" data-v="1">Zmień</button>':OBG.map(([k,t])=>`<button class="btn sec2" data-a="cel" data-g="${k}">${t}</button>`).join('')}</div>${c.np?'':'<button class="btn ghost wide" data-a="propNie">Bez celu</button>'}`);
const kgw=x=>d1(Math.abs(x))+'\u00a0kg';
const trendTxt=v=>{const a=v.slopeKgWk,pl=v.plannedKgWk,dir=Math.abs(a)<0.05?'stoi w miejscu':(a<0?'spada o ':'rośnie o ')+kgw(a)+' tygodniowo';
  if(pl?Math.abs(a-pl)<=.1:Math.abs(a)<.05)return`Twoja waga ${dir}, zgodnie z planem.`;
  return`Twoja waga ${dir}, a plan zakłada ${pl?(pl<0?'spadek o ':'wzrost o ')+kgw(pl)+' tygodniowo':'utrzymanie wagi'}.`};
function revCard(v){if(!v)return'';
  const t=v.kind==='wzrost'?`Ważysz już ${d1(v.w)}\u00a0kg. Podaj wzrost, a policzymy, czy dalej chudnąć.`:v.kind==='woda'?'Waga w ostatnich tygodniach skacze bardziej, niż pozwala tłuszcz: to woda, sól albo glikogen. Cel zostaje, sprawdzimy go za 4 tygodnie.'
    :v.kind==='info'?trendTxt(v)+' Wpisuj posiłki przez 4 tygodnie, a aplikacja dopasuje cel do Twoich liczb.'
    :v.kind==='bezzmian'?trendTxt(v)+(v.low?` Cel ${S.settings.kcal} kcal zostaje. ${TXT.dolna}`:powod(v,S.settings.kcal)||` Cel ${S.settings.kcal} kcal pasuje, zostaje bez zmian.`)
    :trendTxt(v)+(powod(v)||` Proponujemy ${v.to} zamiast ${v.from} kcal.`)+((v.np.notes||[]).includes('podloga')?' '+TXT.dolna:'');
  return`<div class="sec"><div class="sh"><h2>Przegląd celu</h2></div><div class="card nag"><p class="cap" style="padding:0">${t}</p><div class="btns">${v.kind==='wzrost'?'<button class="btn sec2" data-a="cel">Podaj wzrost</button>':v.kind==='propozycja'?'<button class="btn sec2" data-a="revOk">Przyjmij</button><button class="btn sec2" data-a="revWait">Za 4 tygodnie</button>':'<button class="btn sec2" data-a="revWait">OK</button>'}</div></div></div>`}
const zakresW=()=>{const P=wagi().filter(k=>k<=today()).slice(-60),od=shift(today(),-182),N=P.filter(k=>k>=od);return N.length>1?N:P};  
const wagaZm=()=>{const L=zakresW(),w=lastW(),o=L.length>1?r1(w)-r1(S.days[L[0]].weight):0;return w?d1(w)+'\u00a0kg'+(L.length>1?' ('+(o>0?'+':'')+d1(o)+'\u00a0kg)':''):''};
const kalS=()=>sheet('Kalendarz',revCard(revNow())+regular(IC.go)+  
  `<div class="btns fit"><label class="btn sec2 inny">Inny dzień<input type="date" id="dzien" value="${cur}" max="${shift(today(),365)}" aria-label="Wybierz inny dzień"></label><button class="btn sec2" data-a="wagaA">${lastW()?'Waga '+wagaZm():'Zapisz wagę'}</button></div>`,'',null,'kal');
function render(){
  whDrop();$('#v').innerHTML=tab==='dieta'?vDieta():vTrening();
  $('#nav').innerHTML=[['dieta','Dieta',IC.food],['trening','Trening',IC.gym]].map(t=>`<button data-a="tab" data-t="${t[0]}" aria-current="${tab===t[0]}">${t[2]}${t[1]}</button>`).join('');
  tick();upBar();zakl();PLY.paint($('#v'));RU.daj('po',{tab,cur});
}
function zakl(x,st){const b=$('.plb'),c=b&&b.querySelector('[aria-expanded],[aria-pressed=true]');if(b&&x!=null)b.scrollLeft=x;if(!c)return;const r=b.getBoundingClientRect(),q=c.getBoundingClientRect(),l=q.left-r.left,p=q.right-r.right,[m,k,g]=st?[0,2,0]:[40,60,20],v=l<m?l-k:p>-m?Math.min(p+k,l-g):0;if(v)b.scrollLeft+=v}
let restEnd=+lsGet('fit.rest')||0,restLen=+lsGet('fit.restLen')||0,actx=null,resting=false,wl=null;
let wlp=false;
let ruch=0;addEventListener('pointerdown',()=>{ruch=Date.now();if(pc)try{actx=actx||new(window.AudioContext||window.webkitAudioContext);if(actx.state!=='running')actx.resume().catch(()=>{})}catch(e){}},true);  
async function wake(on){  
  if(wlp)return;wlp=true;
  try{if(on&&S.settings.awake!==0&&'wakeLock' in navigator&&!document.hidden){if(!wl||wl.released)wl=await navigator.wakeLock.request('screen')}
    else if(!on&&wl){const w=wl;wl=null;await w.release()}}catch(e){wl=null}finally{wlp=false}}
const dzwP=()=>setTimeout(()=>{try{actx=actx||new(window.AudioContext||window.webkitAudioContext);actx.resume()}catch(e){}},60);
const cicho=()=>document.hidden&&(IOS||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent));  
function ton(){const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;g.gain.value=.15;o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+.35)}
function beep(){try{if(!actx||cicho())return;if(actx.state==='running')return ton();const t=Date.now();Promise.resolve(actx.resume()).then(()=>{if(actx.state==='running'&&Date.now()-t<1e3&&!cicho())ton()}).catch(()=>{})}catch(e){}}
let pc=null;try{pc=JSON.parse(lsGet('fit.piec')||'null');if(!pc||!(Date.now()-pc.end<72e5))pc=null}catch(e){}
const pcD=()=>pc&&Date.now()>=pc.end,pcS=()=>lsSet('fit.piec',JSON.stringify(pc)),IOS=/iP(hone|ad|od)/.test(navigator.userAgent),aSes=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}};
const skrM=m=>'shortcuts://run-shortcut?name='+encodeURIComponent('Szlif minutnik')+'&input=text&text='+m;
function dzwon(){try{if(!actx||cicho())return;aSes('playback');if(actx.state!=='running'){actx.resume().catch(()=>{});return}  
  [0,.22,.44].forEach(d=>{const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime+d;o.type='triangle';o.frequency.value=1175;g.gain.setValueAtTime(.6,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+.21)});if(navigator.vibrate)navigator.vibrate(300)}catch(e){}}
function piecT(){const e=$('#piec');if(!pc){e.hidden=true;return}
  const d=pc.end-Date.now(),k=d<=0,s=Math.abs(k?Math.floor(d/1000):Math.ceil(d/1000));e.hidden=false;e.classList.toggle('end',k);e.inert=!k&&$('#v').inert;
  $('#piecl').textContent=pc.co;$('#piect').textContent=(k?'+':'')+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');$('#piecp').style.width=k?'0%':Math.min(100,d/pc.m/600)+'%';$('#piecm').hidden=k;$('#piecs').textContent=k?'Mam':'Stop';if(k&&d>-18e4)dzwon()}
function piecP(L,txt){if(pc||cur!==trwaD())return;const x=pieczone(L.map(i=>({name:i.name,get kod(){return DB&&DB.kodZ(i.name)||Object.values(S.foods).some(f=>f.code&&f.name===i.name)}})),txt);if(!x)return;
  const b=document.createElement('button');b.id='toastp';$('#toast').append(b);b.textContent=`Minutnik ${x.m} min`;b.onclick=e=>{if(e.detail&&fresh(b))return;A.piecOn({n:x.name,co:x.co,m:x.m,s:x.s})};b.onpointerdown=()=>tZa(4000);$('#toast').classList.add('pie');tZa(15000)}
function tick(){
  const a=active(),el=$('#el');if(a&&el){const s=Math.floor((Date.now()-a.start)/1000);el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
  piecT();const left=Math.ceil((restEnd-Date.now())/1000),rb=$('#rest');
  const over=Date.now()-restEnd,end=!(left>0)&&!!a&&restEnd>0&&over<18e4;  
  if(left>0&&a){rb.hidden=false;rb.classList.remove('end');$('#restl').textContent='Przerwa';$('#restt').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');$('#restp').style.width=(restLen>0?Math.max(0,Math.min(100,(restEnd-Date.now())/restLen*100)):0)+'%'}
  else if(end){rb.hidden=false;rb.classList.add('end');$('#restl').textContent='Koniec';$('#restt').textContent='+'+Math.floor(over/6e4)+':'+String(Math.floor(over/1e3)%60).padStart(2,'0');$('#restp').style.width='0%';if(resting&&over<3e3)beep()}  
  else{rb.hidden=true;rb.classList.remove('end')}
  resting=left>0&&!!a;if(pc&&!rb.hidden){if(pcD())rb.hidden=true;else $('#piec').hidden=true}document.body.classList.toggle('resting',resting||end||!!pc);
  if(a&&(resting||Date.now()-Math.max(ruch,restEnd)<9e5)||pc&&Date.now()-pc.end<18e4){if(!wl||wl.released)wake(true)}else if(wl)wake(false);  
}
setInterval(tick,1000);

stoperInit({IC,beep(){beep()},ekran(){render()},stop(x,sek){const w=active(),s=w&&w.ex[x.e].sets[x.s];if(!s||!sek){render();return nxShow()}s.r=String(sek);reczne(s);render();A.tick({e:String(x.e),s:String(x.s)})}});  
const up={v:'',dl:'',at:0,busy:0,err:0,no:'',touch:0};  
const vNew=(a,b)=>{const x=a.split('.'),y=b.split('.');for(let i=0;i<3;i++)if(+(x[i]||0)!==+(y[i]||0))return+(x[i]||0)>+(y[i]||0);return false};
const pageV=t=>(String(t).match(/ui\/app\.js\?v=(\d+\.\d+\.\d+)/)||[])[1]||'';
async function upGet(v){  
  const g='serviceWorker' in navigator&&await navigator.serviceWorker.getRegistration();if(!g||!g.active)return true;g.update().catch(()=>{});
  const chwila=ms=>new Promise(o=>setTimeout(o,ms));
  for(let i=0;i<40;i++){const p=await caches.match('./'),c=p?pageV(await p.text()):'';if(c&&!vNew(v,c)){for(let j=0;j<50&&(g.installing||g.waiting||g.active.state!=='activated');j++)await chwila(100);return true}await chwila(500)}  
  return false}
const naCzas=ms=>{const c=new AbortController;setTimeout(()=>c.abort(),ms);return c.signal};  
const dobierz=()=>{const s=navigator.serviceWorker&&navigator.serviceWorker.controller;if(s)s.postMessage({typ:'dobierz',baza:new URL('baza.txt?v='+DBV,location.href).href})};  
async function upCheck(force){
  if(NATIVE||up.busy||(!force&&Date.now()-up.at<6e5))return;up.busy=1;up.err=0;upDraw();
  try{const res=await fetch('./?u='+Date.now(),{cache:'no-store',signal:naCzas(12e3)}),v=res.ok?pageV(await res.text()):'';if(!v)throw new Error('brak numeru');up.at=Date.now();
    if(!vNew(v,VER)){up.v=up.dl='';dobierz()}
    else{up.dl=v;upDraw();if(await upGet(v)){up.v=v;up.dl=''}else up.at=0}
  }catch(e){up.err=1}
  up.busy=0;upDraw();upAuto()}
function upAuto(){if(up.v&&up.v!==up.no&&!up.touch&&!document.hidden&&!active()&&!par&&!$('#sdz')&&!$('#shade').classList.contains('on'))upGo()}  
function upGo(){lsSet('fit.upd',up.v);flushNow();location.reload()}
function upBar(){const on=!!up.v&&!active(),nw=nwI>=0&&!on&&!active();$('#upd').hidden=!on;$('#nwp').hidden=!nw;if(nw){const n=nwL.length;$('#nwt').textContent=`Co nowego: ${nwI+1}\u00a0z\u00a0${n}`;$('#nwp [data-a=nwGo]').textContent=nwI+1<n?'Dalej':'Koniec'}document.body.classList.toggle('upd',on||nw)}
function upDraw(){upBar();const c=$('#verc');if(c)c.innerHTML=verCard()}
const verCard=()=>`<b>Wersja ${VER}</b>`+(NATIVE?'':`<p class="cap" style="padding:4px 0 0" role="status">${up.v?`Nowa wersja ${up.v} jest gotowa.${active()?' Trening zostanie tak, jak jest.':''}`:up.dl?`Jest nowa wersja ${up.dl}, pobieram ją.`:up.busy?'Sprawdzam, czy jest nowsza.':up.err?'Nie udało się sprawdzić, pewnie brak internetu.':up.at?`To najnowsza wersja, sprawdzone o ${hm(up.at)}.`:''}</p><div class="btns">${up.v?'<button class="btn" data-a="upNow">Odśwież teraz</button>':`<button class="btn sec2" data-a="upCheckNow"${up.busy?' disabled':''}>Sprawdź teraz</button>`}</div>`);
function upStart(){if(NATIVE)return;const t=lsGet('fit.upd');if(t){lsSet('fit.upd','');if(vNew(t,VER))up.no=t}
  ['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{up.touch=1},{capture:true,passive:true}));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;up.touch=0;if(up.v)upAuto();else upCheck()});
  if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('controllerchange',()=>{if(up.dl&&!up.busy)upCheck(true);else if(up.at)dobierz()});
  setTimeout(upCheck,1500);setInterval(()=>{if(!document.hidden)upCheck()},18e5)}

let nwOd=lsGet('fit.nowe')||(prevV?'0':VER),nwS=[],nwI=-1,nwL=[];  
if(!lsGet('fit.nowe')&&!prevV)lsSet('fit.nowe',VER);
const nwMa=x=>x.k!=='uwagi'||!!uwAdr(),nwOk=()=>{nwOd=VER;lsSet('fit.nowe',VER)},nwIl=()=>NOWE?nowsze(nwOd).filter(nwMa).length:0;  
const zeb=()=>{const n=nwIl();return`<button class="ib${n?' kro':''}" data-a="settings" aria-label="${n?'Ustawienia, są nowości':'Ustawienia'}">${IC.gear}</button>`};
const nwR=new Set,nwPr=x=>x.k==='sedzia'&&!S.settings.sedz,nwGr=g=>NOWE.filter(x=>x.g===g&&nwMa(x)&&!(nwS.length<10&&nwS.includes(x))).sort((a,b)=>nwPr(b)-nwPr(a)),nwIle=(g,L)=>nwR.has(g)||L.length<5?L.length:3;  
const nwKol=()=>[...(nwS.length<10?nwS:[]),...GRUPY.flatMap(([g])=>{const L=nwGr(g);return L.slice(0,nwIle(g,L))})].filter(x=>NWG[x.k]);
const nwRow=x=>`<div class="row"><div>${esc(x.t)}<small>${esc(x.o)}</small><small class="gdz">${esc(x.w)}</small></div>${NWG[x.k]?`<button class="btn sec2" data-a="nwGo" data-k="${x.k}" aria-label="Pokaż: ${esc(x.t)}">Pokaż</button>`:''}</div>`;
const nwSek=(t,L,g)=>{const n=g?nwIle(g,L):L.length;return L.length?`<p class="fh">${t}</p><div class="card">${L.slice(0,n).map(nwRow).join('')}${n<L.length?`<button class="row" data-a="nwSt" data-g="${g}"><div>Starsze (${L.length-n})</div></button>`:''}</div>`:''};
const nwDod=m=>{const n=nastepnyPosilek();tab='dieta';cur=today();render();A.add({m:m??(n<0?3:n)})},nwSk=k=>{const b=lsGet('fit.skan')||'';nwDod();A.skan({k});lsSet('fit.skan',b)};  
const nwDk=s=>{tab='dieta';cur=today();for(let m=0;m<4;m++){dkS='m'+m;render();if($(s))return s}dkS=null;render();return s};  
const nwProp=s=>{for(const m of[0,1,2,3]){nwDod(m);if($(s))return s}close();return s};  
const NWG={
  pulpit(){dkS=null;tab='dieta';cur=today();render();return'#v .dk'},
  cel(){dkS=null;tab='dieta';cur=today();render();return'#v .ring'},
  karta(){return nwProp('#fl [data-a=prop]')},
  oko(){return nwDk('#v [data-a=okoS]')},
  wlasny(){nwDod();A.newFood();return'#etn'},
  menu(x){nwDod();const q=$('#q');q.value=x.q;q.dispatchEvent(new Event('input',{bubbles:true}));return'#q'},
  etykieta(){nwSk('etykieta');return'#sheet label.btn'},
  async palec(){nwDod();await kesy();portion({...BASE.find(f=>kes(f).r==='pizza')});return'#sheet .kes'},
  async porcje(){nwDod();await kesy();portion({...BASE.find(f=>f.kcal===884)});return'#sheet .kes'},  
  mail(){tab='dieta';cur=today();render();return'#v prz-n'},
  trening(){trSel=null;tab='trening';render();scrollTo(0,0);return'#v .plk'},
  podaj(){tab='trening';render();const x=rutyny()[0];if(!x){A.trPlus();return'#sheet [data-a=podSkan]'}A.editR({id:x.id});return'#sheet [data-a=podaj]'},  
  kciuk(){trSel=trZw=klI=null;tab='trening';render();scrollTo(0,0);return'#v .dk'},
  ruchomy(){trSel=null;klI=null;tab='trening';render();scrollTo(0,0);if($('.klk')){klI=0;klRys();return'#v .klk.on'}return'#v .plk'},
  plyty(){tab='trening';render();if(wsorted().some(w=>w.end&&!w.kind))A.histAll({v:'p'});return'#sheet .alb'},
  sila(){trSel=null;tab='trening';render();return'#v .pg'},
  trend(){tab='dieta';cur=today();render();A.wagaA();return'#sheet .wykW'},
  tydzien(){tab='dieta';cur=today();render();kalS();return'#sheet button.stat'},
  liczby(){tab='dieta';cur=today();render();A.wagaA();return'#sheet .nbv'},
  sedzia(){if(!S.settings.sedz){S.settings.sedz=1;put('settings','main');toast('Sędzia włączony. W treningu: ⋯ przy ćwiczeniu')}return NWG.kciuk()},  
  async dokoncz(){tab='trening';render();const w=wsorted().find(w=>w.end&&!w.kind);if(w){await popr();A.editW({id:w.id})}return $('#sheet .ewx .set:not(.done):not(.sethead)')?'#sheet .ewx .set:not(.done):not(.sethead)':'#sheet .tr-ewc'},  
  piec(x){return NWG.menu(x)},
  rece(){const r=rutyny().find(r=>r.ex.some(e=>naReke(e.name)));klI=null;trSel=r?r.id:null;tab='trening';render();scrollTo(0,0);if(r&&$('.klk')){klI=klPl().ex.findIndex(e=>naReke(e.name));klRys()}return'#v .klk.on'},
  superseria(){NWG.ruchomy();return $('#v .klk.on [data-a=ssX]')?'#v .klk.on [data-a=ssX]':'#v .klk.on [data-a=ssOt]'},
  async historia(){await ustU();SET.dane();return'#sheet [data-a=hsNew]'},
  async jezyk(){await ustU();SET.info();return'#sheet [data-a=lang]'},
  uwagi(){A.settings();return'#sheet .uwr'},
  przenies(){tab='dieta';cur=today();render();const i=day(cur).items[0];if(i)A.editItem({id:i.id,juz:1});return'#sheet .prz'},
  wagadn(){tab='dieta';cur=shift(today(),-1);dkS='waga';render();return'#v .dk'},
  partie(){NWG.trening();return'#v [data-a=seriePt]'},
  sciagnij(){nwDod();return'#sheet .top'},
  async drugie(){await ustU();SET.dieta();return'#sheet [data-a=dsT]'},
  przepis(){nwDod();return'#q'},
  tytul(){nwDod();return'#sheet h2'},
  async slady(){await ustU();SET.slady();return'#sheet [data-a=slady]'},
  zwin(){return NWG.pulpit()+' [aria-pressed=true]'},
  paragon(){nwSk('paragon');return'#sheet label.btn'},
  mow(){return nwDk('#v [data-a=mow]')},
  trmow(){NWG.kciuk();return'#v [data-a=tzMow]'},
  mniej(){return NWG.kciuk()},
  cardio(){return NWG.trmow()},
  ssmow(){return NWG.trmow()},
  inaczej(){return NWG.trmow()},
  dania(x){return NWG.stol(x)},
  zwykle(x){return NWG.zdanie(x)},
  spr(x){return NWG.zdanie(x)},
  polka(x){return NWG.zdanie(x)},
  smak(x){return NWG.zdanie(x)},
  notatka(x){return NWG.zdanie(x)},
  resztki(x){return NWG.zdanie(x)},
  kuchnia(x){return NWG.zdanie(x)},
  zdanie(x){nwDod();const q=$('#q');q.value=x.q;q.dispatchEvent(new Event('input',{bubbles:true}));return'#q'},
  dni(x){return NWG.zdanie(x)},
  lista(){tab='dieta';cur=today();dkS='zak';render();return'#v [data-a=zak]'},
  zkwklej(){return NWG.lista()},
  lodowka(){return nwProp('#fl [data-z=lod]')},
  plan(){tab='trening';render();A.zpNew();return'#zpt'},
  stol(x){nwDod();const q=$('#q');q.value=x.q;q.dispatchEvent(new Event('input',{bubbles:true}));return'#q'},  
  miejsca(x){return NWG.stol(x)},
  zamowienie(){return NWG.paragon()}
};
function tu(el){const sh=$('#sheet'),w=sh.contains(el),q=el.getBoundingClientRect();  
  if(w){const s=sh.getBoundingClientRect();if(q.top<s.top+60||q.bottom>s.bottom-20)sh.scrollTop+=q.top-s.top-s.height/3}else scrollTo({top:scrollY+q.top-innerHeight/3,behavior:calm()});
  document.querySelectorAll('.tu').forEach(e=>e.classList.remove('tu'));el.classList.add('tu');setTimeout(()=>el.classList.remove('tu'),3e3)}

const zkWid=()=>pozycjeL().filter(x=>x.t||x.ok||iloscL(x)>0),zkTrwa=()=>{const g=glowa();if(!g||shift(g.d,nietknieta()?1:Math.max(g.dni,7))<today())return false;const L=zkWid();return L.length>0&&L.some(x=>!x.ok)};
let zkN=null;  
function zkNowa(){const k=today()+S.savedAt;if(!zkN||zkN.key!==k)zkN={key:k,...lista()};return zkN}
let zkJ='';const zkJest=()=>{const k=today()+'|'+Object.keys(S.days).length;if(zkJ!==k&&zkNowa().L.length)zkJ=k;return zkJ===k};  
const zakLink=()=>cur===today()&&(dodatek(nastepnyPosilek(cur))||{}).k!=='zak'&&(zkWid().length||zkJest())?'<button class="zkl" data-a="zak">Lista zakupów</button>':'';  
function zakCard(){if(cur!==today()||zkTrwa())return false;const g=glowa();if(g&&!nietknieta()&&zkWid().length&&shift(g.d,g.dni-1)>today())return false;
  const L=zkNowa().L.filter(x=>ile(x,7)>0).sort((a,b)=>b.cz-a.cz);return L.length>=4}
const krotko=n=>short(n).replace(/ (surow[aey]|naturaln[aey]|such[aey]|biał[aey] such[aey])$/,'');
const zkIl=(x,dni)=>x.n!=null?x.n:ile(x,dni||glowa().dni),zkL=n=>String(Math.round(n*100)/100).replace('.',',');
function zkRow(x,teraz){const mr=!x.t&&x.sek===2&&glowa().dni>4&&/^(drob|mieso|ryby)$/.test(grp(x.name))&&termin(x.name)<=4&&zkIl(x)*x.j.g>=500;
  return`<div class="row qa zk${x.ok?' ok':''}${teraz?' teraz':''}" data-id="${esc(x.id)}"><button class="qx" data-a="zkOk" data-id="${esc(x.id)}" aria-pressed="${!!x.ok}"><span class="ptk">${IC.ok}</span><span><span class="pn2">${esc(krotko(x.name))}</span>${mr?'<small>część od razu zamroź</small>':''}</span></button>${drgIn()}${x.t?'':pas('zk',zkL(zkIl(x)),jm(x.j),`data-id="${esc(x.id)}"`)}</div>`}
const zkTyt=()=>{const L=zkWid(),n=L.filter(x=>x.ok).length;return n?`Zakupy ${n} z ${L.length}`:'Zakupy'};
const zkPut=()=>{put('lista');put('bought')};  
const zkRusz=()=>{const g=glowa();if(g)delete g.sw};  
let zkB=null,zkNie=0;  
function zakShow(top){const g=glowa();if(!g)return;const W=wszystkieL(),L=zkWid(),kosz=L.filter(x=>x.ok).length,maja=new Set(L.map(x=>x.id)),y=top?0:$('#sheet').scrollTop;
  zkB=!kosz&&!zkNie?bialko(g.dni,today(),maja):null;
  const jest=pozycjeL().filter(x=>!x.t&&!x.ok&&!(iloscL(x)>0)),sz=W.filter(x=>x.m&&!x.kap),kap=W.filter(x=>x.m&&x.kap),chip=x=>`<button data-a="zkPlus" data-id="${esc(x.id)}">+ ${esc(krotko(x.name))}</button>`;
  sheet(zkTyt(),`<div class="card"><div class="row qa it"><div class="qx">Na ile dni</div>${pas('zkd',g.dni,g.dni===1?'dzień':'dni')}</div></div>`+
    `<p class="cap" id="zkc">${!W.length?'Po kilku dniach wpisów lista ułoży się sama.':kosz&&kosz===L.length?'Wszystko w koszyku. Posiłki z tych rzeczy czekają na Diecie.':kosz?'Paragon niepotrzebny.':'Odhacz w sklepie. Paragon niepotrzebny.'}</p>`+
    (zkB?`<button class="row tpl" data-a="zkBialko"><div><b class="tl">Do celu brakuje ok. ${zkB.br} g białka dziennie</b>${esc(krotko(zkB.x.name))} ${ilTxt(ile(zkB.x,g.dni),zkB.x.j)}</div><span class="tpp" aria-hidden="true">${IC.plus}</span></button>`:'')+
    SEK.map((s,i)=>{const a=L.filter(x=>x.sek===i);return a.length?`<p class="fh">${s}</p><div class="card zkk">${a.map(x=>zkRow(x)).join('')}</div>`:''}).join('')+
    `<div class="zkd"><input id="zkq" placeholder="Dopisz, np. papier toaletowy" autocomplete="off" enterkeyhint="done" aria-label="Dopisz do listy" maxlength="60"><button class="btn" data-a="zkDop">Dodaj</button></div>`+
    (sz.length?`<label>Sprawdź w domu, czy jest</label><div class="chips zkh">${sz.map(chip).join('')}</div>`:'')+(jest.length?`<label>Pewnie jeszcze masz</label><div class="chips zkh">${jest.map(chip).join('')}</div>`:'')+(kap.length?`<label>Zachcianki</label><div class="chips zkh">${kap.map(chip).join('')}</div>`:'')+
    `${W.length?'<button class="btn ghost wide" data-a="zkOd" style="margin-top:14px">Ułóż listę od nowa</button>':''}`,`<button class="ib" data-a="zkWys" aria-label="Wyślij listę">${IC.sh}</button>`);
  if(y)$('#sheet').scrollTop=y}
function zkZrob(){const z=zkNowa();S.lista={_:{id:'_',d:today(),dni:(glowa()||{}).dni||7,sw:1}};let o=0;for(const x of z.L)S.lista[x.id]={...x,o:o++};for(const x of z.moze)S.lista[x.id]={...x,m:1,o:o++};zkNie=0;zkPut()}
let sT=null;  
const ST={zupa:'M3 11h18a9 9 0 0 1-18 0zM8.5 8c0-2 2-2 2-4M13.5 8c0-2 2-2 2-4',pierog:'M2.5 16a9.5 9.5 0 0 1 19 0zM6 12.6l1.6 1.3M9.6 10.2l.9 1.9M14.4 10.2l-.9 1.9M18 12.6l-1.6 1.3',ryba:'M2.5 12c4-6.5 10-6.5 14 0-4 6.5-10 6.5-14 0zM16.5 12L21.5 7.5v9zM7 11v.6M11 9.5c1 1.6 1 3.4 0 5',
  miska:'M3 12h18a9 8 0 0 1-18 0zM5.5 12c.3-3 2-4 3.5-3.5.5-2.4 4.5-2.4 5 0 2-.7 4 .5 4.5 3.5',rolada:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 12a1.6 1.6 0 1 1 1.7 1.7A3.8 3.8 0 1 1 9 9.7a5.9 5.9 0 1 1 8.6 5.6',ciasto:'M3 19v-6.5L14 6c4 0 7 3 7 6.5V19zM3 12.5h18M3 16h18',
  szklanka:'M6 3.5h12L16.5 20.5h-9zM6.6 9.5h10.8',kieliszek:'M7 3h10c.4 6-1.5 9-5 9s-5.4-3-5-9zM12 12v8M8 20.5h8',mieso:'M3.5 13.5C3.5 8 9 4.5 14 5s7 4 6 8.5-6 6.5-10.5 6.5-6-2.5-6-6.5zM14.5 9.2a1.7 1.7 0 1 0 .1 0',kielbasa:'M4 7a2.7 2.7 0 0 1 5.4 0c0 4.5 3 7.6 7.6 7.6a2.7 2.7 0 0 1 0 5.4C9.5 20 4 14.5 4 7z',
  jajko:'M12 3c4 0 6.5 6 6.5 10.5a6.5 6.5 0 0 1-13 0C5.5 9 8 3 12 3zM12 10.8a2.8 2.8 0 1 0 .1 0',paczek:'M12 3.5a8.5 8.5 0 1 0 .1 0M12 9.5a2.5 2.5 0 1 0 .1 0M7 9l1 .8M16 7.5l-.6 1M17 14l-1-.5M9 17l.5-1',chrust:'M3 7.5c7 0 11 9 18 9M3 16.5c7 0 11-9 18-9M3 7.5v9M21 7.5v9',chleb:'M6 19.5v-8C4 11 3.5 9.5 3.5 8.5 3.5 5.5 7 4 12 4s8.5 1.5 8.5 4.5c0 1-.5 2.5-2.5 3v8z',
  pizza:'M3.5 6C9 3 15 3 20.5 6L12 21.5zM10 9.5v.6M14 10.5v.6M12 14.5v.6',tort:'M4 20.5v-7h16v7zM6 13.5v-4h12v4M12 9.5V6M12 3v.6M4 17h16',piernik:'M12 20.5C4.5 15 3 11.5 3 8.7 3 6 5 4.5 7.3 4.5c2.2 0 3.9 1.3 4.7 3.3.8-2 2.5-3.3 4.7-3.3C19 4.5 21 6 21 8.7c0 2.8-1.5 6.3-9 11.8z',
  koreczek:'M12 2v20M7.5 5.5h9v4.5h-9zM7.5 14a4.5 3.2 0 1 0 9 0 4.5 3.2 0 1 0-9 0',mandarynka:'M12 7a7 7 0 1 0 .1 0M12 7c0-2.5 2-4 4.5-4 0 2.5-2 4-4.5 4zM9 12v.6M13 16v.6',oplatek:'M5 3.5h14v17H5zM12 7v10M8 9.5l8 5M16 9.5l-8 5'};
const stSvg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ST[n]||ST.miska}"/></svg>`;
const stP=()=>{const{L,I}=potrawy(sT.t);return[...L,...I.filter(x=>sT.wz.has(x.k)||ileNa(sT.k,sT.t,x))]},stX=n=>{const{L,I}=potrawy(sT.t);return[...L,...I].find(x=>x.k===n)};
const stTyt=()=>{const s=stan(sT.k,sT.t),n=(swieto(sT.k)||{}).t===sT.t?swieto(sT.k).n:STOLY[sT.t].n;return s.n?s.n>s.z?`${n}: ${pl(s.n,'danie','dania','dań')}`:`${n} ${s.n} z ${s.z}`:n};
function stTal(x,teraz){const v=ileNa(sT.k,sT.t,x);
  return`<div class="tal${v?' on':''}${teraz?' teraz':''}"><button data-a="stTal" data-n="${esc(x.k)}" aria-pressed="${!!v}">${v?`<b>${zkL(v)}</b><i>${jedS(x.u,v)}</i>`:stSvg(x.ic)}<span>${esc(x.k)}</span></button>${drgIn()}</div>`}
function stKon(){const s=stan(sT.k,sT.t),w=sT.t==='wigilia';return w&&s.n>=12?'<b>12 z 12</b>Szczęście na cały rok załatwione':w?'Puste nakrycie, jak co roku. Na danie, którego tu nie ma.':'Czegoś brakuje? Dostaw talerz.'}
function stBar(){const x=sT.o&&stX(sT.o),v=x?ileNa(sT.k,sT.t,x):0,s=stan(sT.k,sT.t);
  return`<div class="card"><div class="row qa it">${v?`<div class="qx">${esc(x.k)}<small>${r(x.kcal*x.g*v/100)} kcal</small></div>${pas('st',zkL(v),jedS(x.u,v))}<button class="ib" data-a="stZdej" aria-label="Zdejmij ze stołu: ${esc(x.k)}">${IC.x}</button>`:`<div class="qx">Stuknij, co było na talerzu.<small>Drugie stuknięcie to dokładka.</small></div>`}</div></div>`+
    (s.n||sT.t!=='wigilia'?`<button class="btn wide" data-a="stGot">Gotowe${s.n?' · '+r(s.kcal)+' kcal':''}</button>`:`<button class="btn wide" data-a="stTroche">Wszystkiego po trochu</button>`)}
function stolShow(top){const{I}=potrawy(sT.t),y=top?0:$('#sheet').scrollTop,P=stP(),jest=new Set(P.map(x=>x.k));
  sheet(stTyt(),`<div class="stol">${P.map(x=>stTal(x)).join('')}<div class="tal pus"><button data-a="stInne" aria-expanded="${!!sT.inne}">${IC.plus}<span>Inne danie</span></button></div><p class="stk2">${stKon()}</p></div>`+
    (sT.inne?`<div class="chips sti">${I.filter(x=>!jest.has(x.k)).map(x=>`<button data-a="stPlus" data-n="${esc(x.k)}">${esc(x.k)}</button>`).join('')}<button class="more" data-a="stSzuk">Szukaj innego</button></div>`:'')+
    `<div class="sbar">${stBar()}</div>`,'',null,'sst');
  if(y)$('#sheet').scrollTop=y}
function stOdsw(x){const i=stP().findIndex(y=>y.k===x.k),el=document.querySelectorAll('#sheet .tal')[i];  
  if(el)el.outerHTML=stTal(x,1);$('#sheet .stk2').innerHTML=stKon();$('#sheet .sbar').innerHTML=stBar();$('#sheet .top h2').textContent=stTyt();render();stSzcz()}
const stSzcz=()=>{const n=stan(sT.k,sT.t).n>=12,b=sT.t==='wigilia'&&n&&!sT.sz;sT.sz=n;if(b)$('#sheet').scrollTo({top:1e4,behavior:calm()})};  
const stUst=(x,v)=>{ustaw(sT.k,sT.t,x,v,uid);put('days',sT.k)};
const stW=(k,l,o,a='')=>`<div class="sec"><div class="row tpl qa"><button class="qx" data-a="stol" data-k="${k}"><b class="tl">${l}</b>${o}</button>${a||`<span class="tpp" aria-hidden="true">${IC.plus}</span>`}</div></div>`;
function stolRow(){const s=swieto(cur),w=stW;  
  if(s&&day(cur).stol){const q=stan(cur,s.t);return w(cur,`${s.n} · ${pl(q.n,'danie','dania','dań')}`,`${r(q.kcal)} kcal. Stuknij, żeby coś dopisać.`)}
  if(cur!==today())return s&&cur<today()?w(cur,s.n,STOLY[s.t].q):'';
  if(s&&Object.keys(S.days).some(k=>k>=shift(cur,-14)&&S.days[k].items.length))return w(cur,`Dziś · ${s.n}`,STOLY[s.t].d);
  const y=shift(cur,-1),b=day(y).stol&&swieto(y);return b?w(y,`Wczoraj · ${b.n} · ${r(stan(y,b.t).kcal)} kcal`,'Zapisane. Dziś zwykły dzień, nie ma czego odrabiać.'):''}
function stolSzuk(q){const t=slowoStol(q);return t&&!swapItem&&!parItem?`<button class="row tpl" data-a="stol" data-k="${cur}" data-t="${t}"><div><b class="tl">Cały stół: ${STOLY[t].n}</b>${STOLY[t].L.slice(0,4).join(' · ')} i więcej</div><span class="tpp" aria-hidden="true">${IC.plus}</span></button>`:''}
function wagaCard(){if(cur!==today()||(S.settings.stol||{})['w'+cur])return'';const p=prawda(cur);if(!p)return'';const co=p.co==='Pierogi'?'pierogów':'pączków';
  return`<div class="sec"><div class="card waz"><button class="ib" data-a="stWaga" aria-label="Zamknij">${IC.x}</button><h3>+${d1(p.kg)}\u00a0kg. Spokojnie.</h3><p>Żeby to był tłuszcz, trzeba by zjeść ok. <b>${p.szt} ${co}</b> ponad potrzeby.${p.byl?` Było ich ${p.byl}.`:''}</p><p>${p.st.length&&p.tl<p.kg*.8?`${p.st.length>1?'Wszystkie te stoły razem':`Cały stół (${esc(p.st[0])})`} to najwyżej ${d1(Math.max(.1,Math.ceil(p.tl*10)/10))}\u00a0kg tłuszczu. Reszta`:'Większość'} to woda i jedzenie w drodze. Zwykle schodzi w kilka dni.</p>${p.kg>=2?'<small>Gdy do tego puchną nogi albo brakuje tchu, zadzwoń do lekarza.</small>':''}</div></div>`}
let DB=null,dbP=null;
function loadDB(){
  if(dbP)return dbP;
  dbP=Promise.all([fetch('baza.txt?v='+DBV).then(res=>{if(!res.ok)throw 0;return res.arrayBuffer()}),rozum()]).then(([b])=>{
    DB=new Baza(b);if($('#fl')&&$('#q')&&$('#q').value.trim()&&!$('#kin'))mowZ?mowTrwa():$('#sheet.mow')?kiedy():flist();rozgrzej()}).catch(()=>{dbP=null});
  return dbP;
}
const loadDB8=()=>Promise.race([loadDB(),new Promise(ok=>setTimeout(ok,8000))]);  
let grzN=0,mowi=0;  
const proba=t=>{const z=zd;try{zdBox(t)}finally{zd=z}};
const rozgrzej=(od=300)=>{if(grzN)return;if(!ROZ)return void rozum().then(()=>rozgrzej(0),()=>{});grzN=1;setTimeout(()=>wTle(robota(u=>KA=KA||(u?kandZ():null),zdP,oJedz,proba),()=>{grzN=0;if(mowi>0)mowi=0;if($('#q,#tzq')&&!gotowe(KA))rozgrzej()},pisze=>!mowi&&(mowZ||pisze),1),od)};
const poczeka=f=>{if(!ROZ)return rozum().then(f,()=>{}),true;const a=performance.now();if(mowi<0||gotowe(KA)){if(mowi>0)mowi=0;return false}if(mowi&&a-mowi>4000){mowi=-1;return false}mowi=mowi||a;rozgrzej(0);clearTimeout(mowZ);mowZ=setTimeout(()=>{mowZ=0;if($('#q,#tzq'))f();else mowi=0},40);return true},
  kiedy=()=>{if($('#fl')&&$('#q')&&!poczeka(kiedy))flist()};

let cand=[],oncand=[],onQ='',addMeal=0,pick=null,newCode='';let adl=[],KA=null,zd=null,okoW=null;  
const kaK=()=>S.savedAt+'|'+addMeal+'|'+today();let kaKl='';const kandZ=()=>{kaKl=kaK();const rc=recents(addMeal,i=>i.gar).map(naRaz);return kandydaci([...rc,...kupLista(addMeal),...favList(rc),...Object.values(S.foods)],unitsOf,S.settings.mm,BASE)};
const uczN=(L,t,dop)=>{const a=S.settings.np,b=dop?kawaZm(a,dop,0):uczKawy(L,t,a);if(JSON.stringify(b)===JSON.stringify(a))return()=>{};S.settings.np=b;put('settings','main');return()=>{if(a)S.settings.np=a;else delete S.settings.np;put('settings','main')}};  
const uczT=(L,zd,t)=>{const a=S.settings.tl,c=L.reduce((m,[d,g])=>naStale(m,d,g),a),b=zd?uczTl(zd,t,c):c;if(b===a)return()=>{};S.settings.tl=b;put('settings','main');return()=>{if(a)S.settings.tl=a;else delete S.settings.tl;put('settings','main')}};
const uczM=L=>{const a=S.settings.mm,b=L.reduce((m,x)=>uczMiary(m,...x),a);if(b===a)return()=>{};S.settings.mm=b;put('settings','main');KA=null;return()=>{if(a)S.settings.mm=a;else delete S.settings.mm;put('settings','main');KA=null}};
function setFav(f,on,g){const id=favId(f.name);
  S.favs[id]=on?{name:f.name,kcal:r1(f.kcal),p:r1(f.p),f:r1(f.f),c:r1(f.c),g:Math.max(1,r(g||f.g||100)),...(f.code?{code:f.code}:{})}:{...(S.favs[id]||{}),name:f.name,off:1};put('favs',id)}
let swapAlts=[],swapItem=null,parItem=null;  
function swapBlock(i){swapAlts=foodAlts(i).slice(0,3);
  const n=grpOf(i).length;return`<div class="swap" style="margin-top:14px"><label>Zamień na, te same ${n>1?n+' × ':''}${r(i.g)} g</label><div class="chips">${swapAlts.map((a,j)=>`<button data-a="swapTo" data-j="${j}">${esc(short(a.name))}</button>`).join('')}<button class="more" data-a="swapAny">Szukaj innego</button></div></div>`}
function doSwap(i,f){  
  const k=cur,g=i.g||100,gs=grpOf(i),old=gs.map(x=>({name:x.name,kcal:x.kcal,p:x.p,f:x.f,c:x.c}));
  gs.forEach(x=>Object.assign(x,{name:f.name,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}));swapItem=null;put('days',k);close();render();
  toast('Zamienione na: '+short(f.name),()=>{gs.forEach((x,j)=>Object.assign(x,old[j]));put('days',k);render()})}
const piecB=f=>{const x=piec(f.name,{kod:f.code||DB&&DB.kodZ(f.name)});return x?`<button class="btn sec2 wide" data-a="piecOn" data-n="${esc(f.name)}" data-co="${x.co}" data-m="${x.m}" data-s="${x.s}">Minutnik ${x.m} min</button>${IOS?`<button class="btn ghost" data-a="piecI">${lsGet('fit.piecI')?'Dzwoni iPhone. Zmień':'Ma dzwonić przy zablokowanym'}</button>`:''}`:''};
function prepCard(f){const p=prepFor(f.name);
  if(!p)return'';
  return`<div class="card prep"><b>${p.own?'Twój sposób':'Przygotowanie'}</b>${p.ls.map(l=>`<p>${esc(prepLine(l))}</p>`).join('')}${p.x?`<p class="px">${esc(p.x)}</p>`:''}${p.own?'':'<p class="px">Typowe wartości, na opakowaniu może być inaczej.</p>'}${p.own?'<button class="btn ghost" data-a="prepDel">Usuń mój sposób</button>':''}${piecB(f)}</div>`}  
const prepShow=()=>{const c=$('#sheet .prep');if(c)c.scrollIntoView({block:'nearest'})};
const favBtn=name=>{const on=isFav(name);return`<button class="ib fav" data-a="fav" aria-pressed="${on}" aria-label="${on?'Usuń z ulubionych':'Dodaj do ulubionych'}">${IC.star}</button>`};
const MIASTO=/pizz|burger|kebab|ramen|pad thai|spaghetti|carbonar|burrit|gyros|falafel|risott|lasagn|lazani|zapiekan|(^| )(poke|pho|taco\w*|curry|sushi)( |$)|quesad|shawarm/;
const kcCh=L=>L.map(v=>`<button data-a="kcDod" data-v="${v}" aria-label="${v} kcal">${v}</button>`).join('')+'<button data-a="kcInna">Inna</button>',
  kcRow=(q,w)=>{if(!w||swapItem||parItem||/\d/.test(q)||!MIASTO.test(q))return'';const f=cand[0],k=f&&BASE.includes(f)?f.kcal*f.g/100:0;if(f&&!f.n&&!k)return'';const s=k>400?r(k/100)*100-200:300;return`<div class="kcr"><p>Znasz tylko kcal?</p><div class="chips">${kcCh([s,s+200,s+400])}</div></div>`};
const flPod=(el,g,k)=>{const s=el.parentNode.querySelector('#fl .qx small');if(s)s.textContent=`${gf(g)}\u00a0g · ${r(k)} kcal`};  
const rowFood=(f,i,o)=>{const g=swapItem&&swapItem.g||f.g||100,  
  b=`<div>${f.fav?IC.st:''}${esc(f.name)}${f.kup&&f.szuk?' <i class="kup">Kupione</i>':''}<small>${f.kc?r(f.kcal)+' kcal · makro orientacyjne':parItem?r(f.kcal)+' kcal na 100 g':`${gf(g)}\u00a0g · ${r(f.kcal*g/100)} kcal`}</small></div>`;
  return!o&&!swapItem&&!parItem?`<div class="row qa"><button class="qx" data-a="pick" data-i="${i}">${b}</button><button class="ib qadd" data-a="quick" data-i="${i}" aria-label="Dodaj od razu ${f.kc?r(f.kcal)+' kcal':gf(g)+' g'}: ${esc(f.name)}">${IC.plus}</button>${szukam()?'':drgIn()}</div>`
    :`<button class="row" data-a="pick" data-i="${i}"${o?' data-o="1"':''}>${b}</button>`};
const brakP=async o=>{try{return!await(o?o.wPamieci():wPamieci())}catch(e){return true}};  
const pobranie=()=>aparat().then(()=>wPamieci()).then(j=>{const m=$('#prm');if(m&&!j)m.textContent=` Przy pierwszym zdjęciu pobierze się do ${MB} MB, potem działa bez internetu.`});  
const skanTab=k=>`<div class="chips skt">${[['kod','Kod'],['paragon','Paragon'],['etykieta','Etykieta']].map(([a,t])=>`<button data-a="skan" data-k="${a}" aria-pressed="${a===k}">${t}</button>`).join('')}</div>`;
const onlyKod=()=>{const b=$('#sheet [data-a=skan]');if(b)b.textContent='Skanuj kod';$('#mpo')?.remove()};  
const drgBtn=b=>SW?`<span class="hw">${b}${drgIn()}</span>`:b;
const drg=()=>{if(!SW)try{if(navigator.vibrate)navigator.vibrate(8)}catch(_){}};
const szukam=()=>!!(($('#q')||{}).value||'').trim();  
let kupAll=0;  
function addedBox(){const L=adl.map(itm).filter(Boolean);return L.length?`<p class="fh">Dodane</p><div class="card" style="margin-bottom:16px">${L.map(i=>`<div class="row qa it"><div class="qx">${esc(i.name)}</div>${i.g>0?pas('g',gf(i.g),'g',`data-id="${esc(i.id)}"`)+`<b class="kc">${r(i.kcal)}</b>`:pas('kk',r(i.kcal),'kcal',`data-id="${esc(i.id)}"`)}</div>`).join('')}</div>`:''}
const calo=(f,x)=>{try{return f()}catch(e){zd=null;setTimeout(()=>{throw e});return x}};
const zSieci2=(w,zdSl='')=>{if(!DB)return w;const n=nazwySieci(w,DB.F,typG),o=n.map(x=>x.brak||x.kc||w.includes(x)||!niePokarm(x.txt,x.name,zdSl)?x:grZ(x));o.siec=n.siec;o.zest=n.zest;return o};  
let popW=null,popNie='';
const popZ=raw=>{popW=raw===popNie||raw.length<6||swapItem||parItem?null:poprawkaZ(raw,day(cur).items,t=>{KA=KA||kandZ();return zdP(t)});if(!popW)return'';const{stara:a,na:b}=popW,il=x=>x.g?`${gf(x.g)}\u00a0g`:`${r(x.kcal)}\u00a0kcal`;
  return`<div class="card"><div class="row"><div>${esc(b&&b.name!==a.name?`${short(a.name)} → ${short(b.name)}`:short(a.name))}<small>${popW.tak?`${il(a)}, tyle już jest na liście`:b?`było ${il(a)}, będzie ${il(b)}`:`${il(a)} · ${r(a.kcal)} kcal`}</small></div>${b?`<b class="kc">${r(b.kcal)}</b>`:''}</div></div><div class="zds"><button class="btn wide" data-a="popZap">${popW.tak?'Zostaw':b?'Popraw wpis':'Usuń wpis'}</button><button class="btn sec2 wide" style="margin-top:8px" data-a="popNowe">To coś nowego</button></div>`};
const grZ=x=>({brak:1,txt:x.txt,ob:x.ob,od:x.od,kan:x.kan,meal:x.meal,k:x.k});  
const bezSlow=(w,s='')=>{const t=nz(s),o=w.map(x=>x.brak||x.kc||!niePokarm(x.txt,x.name,s)?x:grZ(x)).filter((x,i,L)=>!x.brak||x.nic||(x.gr||x.szt)&&!/^(jedn[ao]|jeden)$/i.test(x.txt)||!(gadka(x.txt)||zwykle1(x.txt)||L[i+1]&&!L[i+1].brak&&niePokarm(x.txt)&&t.includes(nz(x.txt)+' '+nz(L[i+1].txt)))).map(x=>x.brak&&!x.nic&&!x.gr&&!x.szt?{...x,txt:bezGadki(x.txt)}:x);o.siec=w.siec;o.zest=w.zest;return o};
const zdP=s=>{const c=czastki(mowa(s));return c.zmien(bezSlow(powtorki(sklad(zMenu(c.txt,t=>zdanie(t,KA),BASE),c.txt),c.txt),c.txt))};  
const jedz=s=>{if(s.trim().length<6||/(^|[^a-z])(seri[aei]|powt|nogi|trening|cwicz|silown)/.test(nz(s)))return false;KA=KA||kandZ();const L=zdP(s),n=L.filter(x=>!x.brak&&x.sure).length;return n>1||n===1&&L.length===1};  
const WCZ=/^(?:(?:bylo|zjadl[ae]m|jadl[ae]m|mial[ea]m|znowu|znow|dzis|dzisiaj|dokladnie) +)*((?:caly dzien|wszystko) +)?(?:(?:to|tak)(?: samo)? +(?:co|jak)|to +z|jak) +(przed)?wczoraj(?:(?:[ ,]*(?:tylko|ale)?[ ,]*(bez) +| *(?:,|\+| i | plus | oraz ) *)(.+))?$/;
const rdz1=n=>stem(nz(n).split(/[^a-z]+/).find(w=>w.length>2)||'');
const ZWCZ=/^(?:(?:zjadl[ae]m|jadl[ae]m|mial[ea]m|byl[aoy]?|dzis|dzisiaj|znowu|znow) +)*(?:na (sniadanie|obiad|kolacje) +)?(?:reszt\w+ +(?:ze? +)?)?(?:(przed)?wczorajsz[a-z]+ +(sniadani|obiad|kolac)[a-z]*|(sniadani|obiad|kolac)[a-z]* +ze? +(przed)?wczoraj)$/,KT_POS={s:0,o:1,k:2};
const ZWK=/^(?:(?:bylo|byl[ay]?|zjadl[ae]m|jadl[ae]m|mial[ea]m|znowu|znow|dzis|dzisiaj) +)*((?:caly dzien|wszystko) +)?(?:standardow[oe]|zwykl[ey]$|(?:(?:(?:to|tak)(?: samo)?,? +)?(?:co|jak)|po) +(?:zwykle|zawsze|codziennie|co ?dzien|staremu))(?:(?:[ ,]*(?:tylko|ale)[ ,]*(bez) +|[ ,]+(bez) +|(?: *,)? *(?:\+| i | a potem | potem | a do tego | do tego | plus | oraz ) *)(.+))?$/,
  ZWP=/(^|[,;.] *|(?:^|[ ,])na )(?:(?:moj[ea]?|to|swoj[ea]?) +)*(?:zwykł[eya]|stał[eya]|standardow[eya]|typow[eya]|normaln[eya]|codzienn[eya]) +(śniadani[ea]|obiad|kolacj[aeę])(?=[.!]*$|,| (?:i|a potem|potem|plus|oraz|bez|a) )/gi,zwNa=s=>s.normalize('NFC').replace(/^(?:(?:no|wpisz|dodaj|zapisz)(?: mi)?,? +)+(?=(?:to|tak|co|jak|mo[jy]|na|zwykł|stał|standard|typow|normaln|codzien|śniad|obiad|kolacj)[a-zęął]*(?: |$))/i,'').replace(ZWP,'$1$2 jak zwykle');
const zPoz=(it,meal)=>{const o=[];for(const i of it){const y=o.find(x=>x.name===i.name&&x.i.g===i.g);if(y){y.g+=i.g;y.n++;continue}const u=q=>(+i[q]||0)*100/i.g;o.push({i,meal,name:i.name,g:i.g,n:1,kc:0,kcal:u('kcal'),p:u('p'),f:u('f'),c:u('c'),sure:true})}return o};
const zwPoz=meal=>{const Z=zwykle(meal,cur);if(!Z.length)return[];const[a,b]=Z.map(z=>zPoz(z.it,meal).map(x=>({...x,zw:1})));a[0].zwA=b;return a};
const prosc=t=>{if(!/wczoraj|zwykle|zawsze|codzien|staremu|co wiecz|co ran|co dnia|oddał|zostawił|odpuści|skończył|zepsuł|darował|znowu|znów|nie |zamiast |miejsce |miał|identyczn|bez |zabrakł/i.test(t))return t;KA=KA||kandZ();const p=prosciej(t,w=>stem(w),jednaR);return zGarn(p,addMeal,1)?p:jakTamto(p,x=>zdanie(x,KA).some(z=>!z.brak),addMeal)};
const jednaR=t=>{const z=zdanie(t,KA);return z.length===1&&!z[0].brak&&(z[0].name||true)};  
function rozniSie(s,meal){const n=nz(s),m=n.match(ROZW);if(!m||!ROZN.test(m[3])&&!ALE.test(m[3])||/^\S+ *$/.test(m[3]))return null;
  const L=/wczoraj/.test(n.slice(0,-m[3].length))?wczPoz(shift(cur,m[2]?-2:-1),m[1]?-1:meal):m[1]&&!/staremu/.test(n)?kolej(cur).flatMap(x=>zwPoz(x)):zwPoz(meal);if(!L.length)return null;L.forEach(x=>{x.zwA=null});
  return rozZ(L,s.slice(-m[3].length),meal,/wczoraj/.test(n)?'Wczoraj':MEALS[meal])}
const rozZ=(L,ko,meal,nikt)=>odejmij(L,ko,meal,nikt,{stem,rdz1,zd:t=>zdanie(t,KA),jednaR,zCz});
function wczPoz(d,zM,do_=-1){const o=[];for(const i of day(d).items){if(zM>=0&&i.meal!==zM||!(i.kcal>=0))continue;const ml=do_>=0?do_:i.meal,y=o.find(x=>x.meal===ml&&x.name===i.name&&x.i.g===i.g&&x.i.kcal===i.kcal);if(y){if(!y.kc){y.g+=i.g;y.n++}else o.push({...y});continue}
    const g=i.g>0?i.g:100,u=q=>(+i[q]||0)*100/g;o.push({i,meal:ml,name:i.name,g,n:1,kc:i.g>0?0:1,kcal:u('kcal'),p:u('p'),f:u('f'),c:u('c'),sure:true})}return o}
function jakWczoraj(t,meal){const s=t.trim().replace(/[.!]+$/,''),rz=rozniSie(s,meal),zk=nz(s).match(ZWK);if(rz)return rz;if(zk){const L=zk[1]?kolej(cur).flatMap(m=>zwPoz(m)):zwPoz(meal),b=zk[2]||zk[3];
    if(b)L.forEach(x=>{x.zwA=null});return zReszta(s,L.length?L:[{brak:1,nic:2,meal,txt:MEALS[meal]}],b,b&&!L.length?'':zk[4],meal,MEALS[meal])}
  const gw=zGarn(s,meal);if(gw)return gw;
  const z=nz(s).match(ZWCZ),m=z?[,,z[2]||z[5]]:nz(s).match(WCZ);if(!m)return null;const d=shift(cur,m[2]?-2:-1),zM=z?KT_POS[(z[3]||z[4])[0]]:meal;if(z&&z[1])meal=KT_POS[z[1][0]];const o=wczPoz(d,m[1]?-1:zM,z?meal:-1);
  if(!o.length)o.push({brak:1,nic:1,meal,txt:m[2]?'Przedwczoraj':'Wczoraj'});
  return zReszta(s,o,m[3],m[4],meal,m[2]?'Przedwczoraj':'Wczoraj')}
let zK='';const zGarn=(s,meal,sp)=>resztkiZ(s,meal,sp,{dzien:d=>day(shift(zK||cur,-d)).items,stem,MEALS,zCz,rozZ,dalej,danie:n=>/^(dania|drob|mieso|ryby)$/.test(grp(n))&&!/^(salatk|surowk|kanapk|tost)/.test(nz(n))||/lasagn|leczo| z sos|kielbas|kaszank/.test(nz(n))}),dalej=t=>dniZ(t)||dzienZ(t),naD=(k,f)=>{zK=k||'';try{return f()}finally{zK=''}};  
function zReszta(s,o,bez,kon,meal,nikt='Wczoraj'){let c=kon?s.slice(-kon.length):'',L=o;if(bez){c=c.split(/\s*(?:,|\+|\s(?:i|oraz|ani|plus)\s)\s*/i).filter((x,j)=>{const n=nz(x).replace(/^bez /,''),w=[rdz1(n),...zdanie(n,KA).filter(z=>z.name).map(z=>rdz1(z.name))],zo=L.filter(q=>!q.name||!nz(q.name).split(/[^a-z]+/).some(y=>y.length>2&&w.includes(stem(y)))),ten=zo.length<L.length;L=zo;return j&&!ten&&!/^bez /.test(nz(x))}).join(', ')}  
  return[...L,...c?zCz(c,meal):L.length?[]:[{brak:1,nic:1,meal,txt:nikt}]]}
const RODZAJ=/^(herbat|jogurt|skyr|serek|serki|ser|piw|parowk|platk|sok|baton|woda|lod|chips|napoj|kabanos|szynk|czekolad|waf|ciast|cukier|zelk|mlek|masl|kawa|makaron|chleb|zup|musli|granol|energet|shake|szejk|pierog|pierozk|nugget|tortil|hummus|ketchup|kefir|budyn|keks|paluszk|orzesz|twaro|smietan|dzem|kielbas|ryz|kasz|bocz|pasztet|tunczyk|losos|majonez|musztard|olej|oliw|poledwic|salami|ogork|fasol|kukurydz|passat|frytk)/,
  maWsz=(name,q)=>{const N=nz(name).split(/[^a-z]+/).map(stem);return nz(q).split(/[^a-z]+/).every(w=>w.length<3||N.includes(stem(w)))},
  zSzuk=(t,x0,oba,mar)=>{const m=nz(t).replace(/\b(7 up|7 days|4 move|3 bit)/,x=>x.replace(' ','')).match(/^(?:(\d{1,2}|dwa|dwie|trzy|cztery|piec|szesc|osiem) )?(.*?(?:[a-z]{3}|7up).*?)(?: (?:\d{1,2}|jedna|dwie|trzy|cztery|piec|szesc|siedem|osiem|dziewiec|dziesiec|kilka))?(?: (sztuk\w*|szt|kawal\w*|paczk\w|puszk\w|butelk\w|porcj\w))?$/);if(!m||/^owoc\S*$|slodki/.test(m[2])||!oba&&(niePokarm(t)||!x0&&DB&&rzadka(m[2],DB)&&!BASE.some(f=>nz(f.name)===m[2])))return null;
    const n=m[1]?+m[1]||{dwa:2,dwie:2,trzy:3,cztery:4,piec:5,szesc:6,osiem:8}[m[1]]:1,s=szukaj(m[2],{moje:[],BASE,L:DB,ile:x0?30:4,dosl:1});if(s.typo||!s.L.length||!(s.s<33))return null;
    const g0=f=>/^paczk/.test(m[3])&&/chips|lay|cheeto|dorito|pringles|crunchips/.test(nz(f.name))?140:f.n?typG(f):f.g,sam=!/ /.test(m[2])&&przymiotnik(m[2]),krotka=f=>(nz(f.name).replace(/\(.*/,'').match(/[a-z]{3,}/g)||[]).length<m[2].split(' ').length+2,
      L0=s.L.filter(f=>!/^[a-z]{4,} light$/.test(m[2])||nz(f.name).includes(stem(m[2].split(' ')[0]))).map(f=>({name:f.name,g:(n>3?1:n)*g0(f),kcal:f.kcal,p:f.p,f:f.f,c:f.c})),L=oba?L0.filter(f=>maWsz(f.name,m[2])&&krotka(f)).slice(0,3):x0?L0.filter(f=>f.kcal>x0.kcal/(/^piw/.test(nz(x0.name))&&!BEZ_ALK.test(nz(t))?1.3:3)&&f.kcal<x0.kcal*3):sam?L0.filter(f=>stem(nz(f.name).split(/[^a-z]+/)[0])===stem(m[2])):L0;if(!L.length)return null;
    const blisko=f=>{const d=x0&&!/^(serek|twarog|baton|ciast|wafel|cukier)/.test(nz(x0.name))?Math.abs(f.kcal-x0.kcal)/(x0.kcal||1):0;return(maWsz(f.name,mar||m[2])?0:9)+(d<=.12?1:d<=.35?2:3)-(x0&&nz(f.name).replace(/ \(.*/,'')===nz(x0.name)?1:0)};if(!oba){L.sort((a,b)=>blisko(a)-blisko(b));L.length=Math.min(L.length,4)}  
    const il=x0&&x0.il?{g:x0.g}:{};return{...L[0],...il,n:x0&&x0.il?x0.n:n>3?1:n,sure:false,szuk:1,inne:L.slice(1).map(f=>({...f,...il})),txt:t}},
  sama=x=>x.gr||x.szt?x.kan:x.txt,zIl=(f,x)=>{if(!x.gr&&!x.szt)return f;const gr=x.gr||(x.szt>4&&SMAR.test(nz(f.name))?x.szt:0),n=gr||x.szt>3&&f.g>60?1:x.szt,g=a=>gr||Math.max(1,Math.round(a*n));return{...f,g:g(f.g),n,ilz:1,inne:(f.inne||[]).map(a=>({...a,g:g(a.g)}))}},
  zIlosc=(x,y)=>{if(!y.ilt)return x;const z=zdanie(goly(x.txt)+' '+y.ilt,KA),q=z.length===1&&!z[0].brak?z[0]:y.gr?{g:y.gr,n:1}:null;return q?{...x,...q,ob:x.ob,nac:x.nac,pl:x.pl,txt:x.txt,il:true}:x},
  naBulke=(f,x,k)=>k&&x.ob==='z'&&f.g>30?{...f,g:Math.round(30*k)}:f;  
const SMAR=/\b(serek|almette|philadelphia|twaroz|maslo|lurpak|krem|nutella|past|hummus|dzem|konfitur|powidl|miod|majonez|ketchup|musztard|sos|pesto)/;  
const BEZ_ALK=/bezalk|\bfree\b|\b0[.,]0/,goly=t=>t.replace(/^(?:(?:\d+|dwa|dwie|trzy|cztery|pięć|jeden|jedna|jedno|mały|mała|małe|duży|duża|duże|pół|puszka|puszkę|paczka|paczkę|butelka|butelkę|szklanka|szklankę|g|ml|gram\S*)\s+)+/i,''),bezIl=t=>goly(t).replace(/[\s,]+\d+(?:[.,]\d+)?\s*(?:g|gr|gram\S*|ml|dag|deko|kg|l|litr\S*)?$/i,''),
  SMAKI=/^(jabl|miet|marchew|banan|malin|wisni|truskaw|pomarancz|cytryn|brzoskw|ananas|mango|grusz|porzecz|arbuz|melon|grejp|limonk|kiwi|jagod|borow|kokos|sliw|morel|czeres|winogron|granat|marakuj|poziom)/,SOKOWE=/^(tymbark|kubus|hortex|cappy|fortuna|tarczyn|caprio|frugo|lipton|nestea|oshee)/;
const fraza=(x,t)=>{const f=zSzuk(sama(x)+' z '+t),r=nz(sama(x)).split(' ')[0];return f&&nz(f.name).includes(r.slice(0,Math.max(4,r.length-1)))?f:null},  
  juzW=(f,x,t)=>maWsz(f.name,t)||(DANIE.test(nz(x.txt))||DANIE.test(nz(f.name)))&&wDaniu(nz(f.name),nz(t)),  
  naDanie=w=>{for(let i=0;i<w.length-1;i++){const x=w[i],lok=x.pel===false&&!x.il;if(!(x.brak||lok)||x.nic||x.gr||x.szt||x.pl||w[i+1].ob!=='z')continue;let j=i+1;while(!w[j].il&&!w[j].gr&&w[j+1]?.ob==='z')j++;
    const y=w[j],t=bezIl(y.txt),gy=t===goly(y.txt)||y.kc?0:y.brak?y.gr:y.il?y.g:0,z=gy>0&&!y.brak&&zdanie(t,KA);if(!gy||z&&(z.length!==1||z[0].brak))continue;
    const D=[...w.slice(i+1,j),{...y,...z?z[0]:{gr:0,ilt:''},ob:'z',il:false,txt:t}],f1=!lok&&fraza(x,D[0].txt),f=lok?x:f1||zSzuk(sama(x));if(!f)continue;  
    const por=q=>q.brak?(zSzuk(q.txt)||{g:50}).g:q.g,wol=new Set(D.filter((q,k)=>!(f1&&!k)&&!juzW(f,x,q.txt))),cz=q=>Math.min(por(q),f.g/2),razem=f.g+[...wol].reduce((a,q)=>a+cz(q),0),od=g=>Math.abs(Math.log(gy/g)),cale=Math.round(f.g*gy/razem);
    if(od(razem)<od(por(D[D.length-1]))||!wol.size&&od(f.g)<1.1&&!/\d ?(ml|l)$/i.test(y.txt))w=[...w.slice(0,i),lok?{...x,g:cale,n:1,jed:'',il:true}:{...x,gr:cale,kan:x.kan||nz(x.txt)},
      ...D.flatMap(q=>{const g=Math.max(1,Math.round(cz(q)*gy/razem));return wol.has(q)?{...q,g,gr:q.brak?g:0,n:1,jed:'',sure:false}:lok?[]:q}),...w.slice(j+1)]}return w};
const zBrak=w=>{w=naDanie(sklejD(w));const o=[],daj=(y,x)=>o.push(x.odw||x.za?{...y,odw:x.odw,za:x.za}:y),pol=(f,x)=>x.pl?{...f,g:Math.max(1,Math.round(f.g*x.pl)),n:1}:f;for(let i=0;i<w.length;i++){const x=w[i],y=w[i+1];
  const mr=x.brak?x:y&&y.brak&&y.ob===1&&RODZAJ.test(nz(goly(x.txt)))&&!x.il?y:null;
  if(mr&&!mr.nic&&!mr.gr){const p=mr===x?i+1:i+2;let k=p;while(w[k]&&w[k].ob===1&&!w[k].brak&&!w[k].kc&&SMAKI.test(nz(w[k].name))&&(k===p||!w[k-1].il))k++;const og=w[k-1],sok=SOKOWE.test(nz(goly(mr.txt)));
    if(k>p&&(sok||og.il||k>p+1||!/^(banan|jabl|grusz|pomarancz)/.test(nz(og.name)))){const sl=nz(w.slice(p,k).map(q=>bezIl(q.txt)).join(' ')).split(' ').filter(u=>u.length>2),t=(mr===x?'':goly(x.txt)+' ')+bezIl(mr.txt),rz=u=>u.slice(0,u.length>5?-2:4),szu=q=>{const f=zSzuk(t+' '+q);return f&&[f,...f.inne].filter(q=>sl.every(u=>nz(q.name).includes(rz(u))))},
      L=[szu(sl.join(' ')),szu(sl.map(rz).join(' '))].find(q=>q&&q.length)||(sok||mr===y&&og.il?[zSzuk(t)].filter(Boolean):[]);  
      if(L.length){const v={...L[0],n:1,inne:L.slice(1).map(q=>({...q,g:og.il?og.g:q.g})),sure:false,szuk:1,txt:t+' '+sl.join(' ')};daj(mr.szt?zIl(v,mr):og.il?{...v,g:og.g,il:true}:v,x);i=k-1;continue}}}
  const co=RODZAJ.test(nz(goly(x.txt)))?goly(x.txt):RODZAJ.test(x.kan||'')?x.kan:'';
  if(!x.brak&&y&&y.brak&&(y.ob===1||y.ob===2)&&co){const x1=zIlosc(x,y),t=y.ilt?y.kan:y.txt,f=zSzuk(co+' '+t,x1,0,t)||zSzuk(t,x1);if(y.ob===1||f&&maWsz(f.name,x.kan+' '+t)){daj(pol({...f?x1.il?f:x.nac?{...f,g:/^ser(ek|ki)/.test(nz(x.name))?Math.round(30*x.nac):x.g}:f:x1,sure:false,ilz:x1.il?1:0,txt:x.txt+' '+y.txt},y),x);i++;continue}}
  if(!x.brak&&x.okr){const f=zSzuk(bezIl(x.txt),x,1);daj(f?{...x.il?f:x.nac&&f.g>60?{...f,g:Math.min(f.g,x.g>60?50:x.g)}:pol(f,x),inne:[{name:x.name,g:x.g,kcal:x.kcal,p:x.p,f:x.f,c:x.c},...f.inne],txt:x.txt}:x,x);continue}
  if(!x.brak||x.nic){o.push(x);continue}
  if(y&&y.ob===1&&!y.brak&&!y.kc&&!x.za&&!x.szt&&!x.gr&&RODZAJ.test(nz(goly(y.txt)))){const m=sama(x),r=bezIl(y.txt),jest=t=>{const f=zSzuk(t,y,0,t);return f&&maWsz(f.name,t)?f:null},f=jest(r+' '+m),z=f||y.sure&&jest(r.split(' ')[0]+' '+m)&&y;if(z){daj(pol({...z,...y.nac?{g:y.g}:{},sure:false,ilz:y.il?1:0,txt:x.txt+' '+y.txt},y),x);i++;continue}}
  let f=null,k=0;const od=x.za&&o.filter(q=>q.odw===x.za).pop(),ro=od&&goly(od.txt).split(' ')[0];  
  if(ro&&RODZAJ.test(nz(ro))){f=zSzuk(ro+' '+sama(x));if(f&&!maWsz(f.name,ro+' '+sama(x)))f=null}
  if(!f&&y&&y.ob==='z'&&!y.il){f=fraza(x,y.txt);if(f)k=1}
  f=f||zSzuk(/^bowl$/i.test(x.txt)?'poke bowl':sama(x))||(x.rz?zSzuk(x.rz):null);if(f&&x.za&&przymiotnik(nz(sama(x)))&&nz(f.name).split(/[^a-z]+/)[0]!==nz(sama(x)))f=null;  
  if(!f){o.push(x);continue}
  while(w[i+k+1]&&w[i+k+1].ob==='z'&&(!w[i+k+1].il||/ (kawalek|porcja|talerz|miska)$/.test(nz(w[i+k+1].txt)))&&juzW(f,x,w[i+k+1].txt))k++;  
  daj(pol(x.gr||x.szt?zIl(f,x):naBulke(f,x,x.nac),x),x);i+=k}
  return o.filter(q=>!q.odw||!o.some(n=>n.za===q.odw&&!n.brak))};  
const szukD=t=>{const s=stem(nz(t).split(/[^a-z]+/)[0]);return BASE.find(f=>f.szuk&&stem(nz(f.name).split(/[^a-z]+/)[0])===s&&maWsz(f.name,t))},
  sklejD=w=>{const o=[];for(let i=0;i<w.length;i++){const x=w[i],y=w[i+1],f=y&&y.ob===1&&(x.brak||y.brak)&&!x.nic&&!y.il&&!y.pl&&!x.kc&&!y.kc&&szukD(goly(x.txt)+' '+y.txt);if(f){o.push({brak:true,ob:x.ob,txt:x.txt+' '+y.txt,kan:nz(goly(x.txt)+' '+y.txt),szt:x.szt||(x.il?x.n:0),gr:x.gr,pl:x.pl,za:x.za});i++}else o.push(x)}return o},
  daniaZ=(raw,zn)=>zn.length>1&&zn.every(x=>!x.brak)&&/ (z|ze|i|oraz|plus) |,|\+/.test(nz(raw))&&BASE.some(f=>f.szuk&&f.name===zn[0].name)&&maWsz(zn[0].name,goly(zn[0].txt))&&(!/^zup/.test(nz(zn[0].name))||/ i |,/.test(nz(raw))||/^(chleb|bulk|bagiet|grzank|ziemniak|jajk)/.test(nz(zn[1].name)))&&!BASE.some(f=>maWsz(f.name,raw));
function zCz(t,meal){const w=jakWczoraj(t,meal);if(w)return w;t=t.replace(/([^\s,]),? +jak +(?:zwykle|zawsze|co ?dzie[nń])(?=[\s,.!]*$)/i,'$1');  
 
  const o=[],zd1=s=>{if(/[A-Za-zÀ-ÖØ-ỹ\d]/u.test(s))for(const x of zBrak(zSieci2(zdP(s),s)))o.push({...x,meal})};let reszta=t,m;  
  while(m=reszta.match(/^(.*?\d[\s\d]*k?cal[a-z]*\.?)(?![a-zà-ỹ\d])\s*(?:[,;.+]|(?:i|oraz|plus|a)(?=\s)|$)?/iu)){
    let s=m[1],i=Math.max(s.lastIndexOf(','),s.lastIndexOf(';'),s.lastIndexOf('+'));if(!/\d/.test(s.slice(0,i)))i=-1;const przed=s.slice(0,Math.max(i,0));s=s.slice(i+1).trim();
    const y=s.match(/^(.*\d.*) (?:i|oraz|plus) (.*)$/i),k=samoK(y?y[2]:s,meal);if(!k||!k.tylko)break;  
    let nz1='';if(/^\d/.test(s)&&/[a-z.]$/i.test(m[0].trim())){const n=reszta.slice(m[0].length).match(/^(?!(?:z|za|w|na|u|i|oraz|plus|a)\s)[a-zà-ỹ][^,;+\d]*?(?=\s*(?:[,;+]|\s(?:i|oraz|plus)\s|$))/iu);if(n){nz1=n[0].trim();m[0]+=n[0]}}  
    if(nz1)Object.assign(k,samoK(nz1+' '+s,meal));
    zd1(przed);if(y)zd1(y[1]);o.push({...k,name:/^(U|W|Na) /.test(k.name)?MEALS[meal]+' '+k.name[0].toLowerCase()+k.name.slice(1):k.name,meal,g:100,sure:true});reszta=reszta.slice(m[0].length)}
  zd1(reszta);if(!o.length&&resztki(t))o.push({brak:1,meal,txt:t.trim()});return o}  
const inneDni=raw=>{const W=!swapItem&&!parItem&&raw.length>5&&dniZ(naPotem(raw));if(!W)return null;KA=KA||kandZ();if(zGarn(raw,addMeal,1))return null;const t=/dzi[sś]/i.test(raw)?trwaD():today(),L=W.map(w=>({txt:w.txt,k:w.dz===null?cur:w.dz||W.some(x=>x.dz===-1)?shift(today(),w.dz):t}));return L.some(w=>w.k!==cur)?L:null},
  bezPos=k=>(k>today()?[0,1,2]:[2,1]).find(m=>!day(k).items.some(i=>i.meal===m))??3,  
  dzienN=k=>dlabel(k)+(k<shift(today(),-1)||k>shift(today(),1)?', '+dshort(k):'');
const porK=raw=>{if(!/\d/.test(raw))return null;raw=notka(raw);if(inneDni(raw))return null;const D=dzienZ(raw);if(!D&&/\d.*\d\s*k?cal/i.test(raw)&&!swapItem&&!parItem){KA=KA||kandZ();if(zCz(raw,addMeal).length>1)return null}return!D||D.length<2&&D[0].m===addMeal&&!/^\d/.test(D[0].txt)?samoK(raw):D.length<2&&D[0].m===addMeal?samoK(D[0].txt):null};  
const konc=(a,b)=>{const A=short(a).split(' '),B=short(b).split(' ');let n=0;  
  while(n<A.length&&nz(A[n])===nz(B[n]||''))n++;if(n===A.length)return A.join(' ');while(n&&/^(na|ze?|we?|do|po|od|bez|i|dla|pod|o)$/i.test(A[n-1]))n--;return A.slice(n).join(' ')};
const zdInne=x=>{const w=x.kan||goly(x.txt||x.name),s=szukaj(w,{moje:[],BASE,L:DB,ile:8}),byl=new Set([nz(short(x.name))]),nowe=a=>{const n=nz(short(a.name));return a.kcal>=0&&!byl.has(n)&&byl.add(n)};  
  const L=[...s.typo?[]:s.L.map(f=>({name:f.name,g:x.il?x.g:f.n?typG(f):f.g,n:x.il?x.n:1,kcal:f.kcal,p:f.p,f:f.f,c:f.c})),...foodAlts({name:x.name,meal:x.meal??addMeal})],su=a=>/ (surow|such[aey])/.test(nz(a.name));
  return[...x.byl||[],...x.alt||[],...x.inne||[],...L.filter(a=>!su(a)),...L.filter(su)].filter(nowe).slice(0,5)};  
const ILE_T=/\d|(^| )(dw|trzy|czter|piec|szesc|siedem|osiem|pol |poltor|jeden|jedna|jedno)/,duzo=L=>L.filter(x=>x.il).length>1&&L.reduce((a,x)=>a+(x.brak?0:x.kcal*x.g/100),0)>1200;
let przM=['',null];const przZ=t=>{if(!ROZ||!t||swapItem||parItem)return null;if(przM[0]!==t)przM=[t,calo(()=>przepis(t),null)];return przM[1]};
function przBox(o,t){KA=KA||kandZ();const L=[],ta=n=>BASE.find(f=>f.name===n);for(const x of o.L){let f=x.name&&ta(x.name),g=x.g;if(x.szuk){const z=calo(()=>zCz(x.szuk,addMeal),[]);if(z.length===1&&!z[0].brak&&z[0].sure&&!z[0].kc&&/\d/.test(x.szuk)){f=surowe(z[0],BASE);g=f.g}}
    const p=f&&L.find(y=>y.name===(x.jako||f.name));if(p){p.g+=g;p.txt+=', '+x.txt}else L.push(f?{txt:x.txt,name:x.jako||f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c,g,n:1,sure:true,inne:[],il:true,gr:1,q:0,...x.jad?{jad:1}:{}}:{txt:x.txt.replace(/^[\s•*·–—-]+/,''),brak:true,q:0})}
  if(!L.some(x=>!x.brak))return'';let P=L;if(L.some(x=>/^Olej|^Smalec/.test(x.name)&&x.g>200))P=oczysc(L,t,BASE);zd=rozdaj(P,o.na||1,{por:1});alty(zd,1);zd.raw=t;zd.sam=zd.prz=true;zd.gar={0:{na:o.na,moje:1,z:1/(o.na||1),t,o:true,por:true}};return zdHtml()}
let garN=0;  
function garRozb(t,k,m,gar,d){const D0=d?null:dzienZ(t,k!==cur?1:0);if(D0&&D0.length>1)return D0.flatMap(x=>garRozb(x.txt,k,x.m>=0?x.m:m,gar,1));
  const G=garnek(t),s=G?G.txt:t,rs=resztki(s),D=!(rs&&(!rs.op&&!(rs.kon&&dalej(rs.kon))||naD(k,()=>zGarn(s,m,1))))&&dzienZ(s,k!==cur?1:0)||[{m,txt:s}],q=garN++,na0=G?G.na:0;
  let L=bezNazwy(D.flatMap(d=>naD(k,()=>zCz(d.txt,d.m>=0?d.m:m))).map(x=>({...x,k,q,...G?{gr:1}:{},il:x.il||!x.brak&&(ILE_T.test(nz(x.txt))||zJaj(x,s)||na0>1&&jedna(x))})),s);
  if(G)L=L.map(x=>x.brak||x.kc||x.il?x:na0>1&&/^pizza/.test(nz(x.name))?{...x,g:x.g*1.6,il:true}:G.moje!==1&&!G.czesc?{...x,g:Math.round(x.g*G.moje),n:1}:x);  
  if(!G)L=doKawy(dopisz(L,t,BASE,S.settings.tl),t,S.settings.np);
  const na=G?na0||(G.wie?+lsGet('fit.osob')||0:1):1,P=G?zGarnka(L,t):L;
  if(!L.some(x=>x.il)||na===1&&(G&&G.wie||!duzo(P)))return P;
  gar[q]={na,moje:G?G.moje:1,z:1,t,o:!!G,por:!!(G&&(G.wag||G.czesc))||/porcj|talerz/.test(nz(t)),wag:G&&G.wag};if(!na)return P;gar[q].z=gar[q].moje/na;return rozdaj(P,na,{...gar[q],z:1})}
const zGarnka=(L,t)=>oczysc(L.map(x=>x.ch?x:surowe(x,BASE)),t,BASE);
const JE=/(^|[^a-z])(kcal|kalori\w*|gram\w*|deko|dag|ml|litr\w*|sniadani\w*|obiad\w*|kolacj\w*|posilk\w*|posilek|przekask\w*|lunch\w*|deser\w*|podwieczor\w*|dokladk\w*|resztk\w*|(z|na)?jad\w*|zjem|jem|jesc|wypi\w*|pije|pic|pilem|pilam)(?![a-z])/,  
  oJedz=t=>{KA=KA||kandZ();const A=zCz(t,0),cale=A.every(x=>!x.brak),ile=n=>(nz(n).replace(/\(.*/,'').match(/[a-z]{3,}/g)||[]).length,L=A.filter(x=>!x.brak&&(!x.szuk||cale&&goly(x.txt).length>3&&ile(goly(x.txt))*3>=ile(x.name)&&maWsz(x.name,goly(x.txt))));return L.some(x=>x.sure)?2:L.length||JE.test(nz(t))?1:0},zNot=raw=>TZ.zNotatek(raw,oJedz),notO=()=>S.settings.kuch!==undefined||S.settings.kuchT!==undefined;
function dalejN(raw,tr){const N=zNot(raw),T=N.tr[0],n=nastepnyPosilek(trwaD());if(T&&(tr||!N.jedz.length))A.tzMow({...T,not:raw});else if(N.jedz.length){A.add({m:n<0?3:n});$('#q').value=raw;flist()}else return 0;return 1}  
const JUZN='Te notatki są już zapisane';
function kuchBox(raw){if(swapItem||parItem)return null;KA=KA||kandZ();const gar={};let L;garN=0;
  if(saNotatki(raw)){const{jedz:N,tr}=zNot(raw);L=N.flatMap(n=>garRozb(n.txt,n.k,n.m,gar));if(!N.length||tr.length&&!L.some(x=>!x.brak)){zd=[];zd.sam=true;return tr.length?obcy('To brzmi jak trening.','notTr','Zapisz w treningu'):'<div class="card"><div class="empty">Te notatki są już w dzienniku.</div></div>'}L.ts=N.reduce((a,n)=>n.ts>a?n.ts:a,'');if(tr.length)L.not=raw}
  else{const W=inneDni(raw)||[{txt:raw,k:cur}];if(!zdPot&&!W.some(w=>garnek(w.txt)))return null;L=W.flatMap(w=>garRozb(w.txt,w.k,w.k===cur?addMeal:bezPos(w.k),gar));
    const rs=W.length===1&&W[0].k!==cur&&L.some(x=>!x.brak)&&/(?:^|[ ,])dzi(?:ś|siaj)(?: (?:na|z?jadł[ae]m|śniadanie|obiad|kolację))* (?:resztę|resztki|to samo)(?: na (?:śniadanie|obiad|kolację))?[.!]*$/iu.exec(raw),rm=rs&&/ (ś|o|k)(?:niad|biad|olac)/i.exec(rs[0]);if(rs)L=[...L,...L.filter(x=>!x.brak).map(x=>({...x,k:cur,meal:rm?{ś:0,o:1,k:2}[rm[1]]:addMeal}))]}  
  if(!L.some(x=>!x.brak))return null;alty(L,gar);zd=L;zd.raw=raw;zd.gar=gar;zd.sam=true;return zdHtml()}
const garUw=x=>{const n=nz(x.name),t=x.n>1&&x.n%1===0&&x.g>0&&!x.ch&&!x.kc?`${x.n} × ${gf(x.g/x.n)} g`:x.dop?'dopisane':x.cs?x.cs>1?'z dokładką':'bez reszty':x.wsi?'tyle wsiąka':!x.jad?'':/^ziemniak/.test(n)?'bez obierek':/^(skrzydel|udk|podudz|zeberk)/.test(n)?'bez kości':'';return t&&`<small>${t}</small>`};  
const garMoje=()=>zd.gar&&zd.every(x=>x.brak||(zd.gar[x.q]||{}).na>1);  
const garHtml=q=>{const g=zd.gar&&zd.gar[q];if(!g)return'';if(g.wag)return`<div class="gar"><p>Twoje ${gf(g.wag[0])} z ${gf(g.wag[1])} g</p></div>`;const N=[1,2,3,4,5,6];if(zd.prz&&!g.na)N.push(8,10,12);if(g.na>6)N.push(g.na);return`<div class="gar"><p>${g.moje!==1?`Na ile porcji? Jesz ${d1(g.moje)}`:g.por?'Na ile porcji?':'Dla ilu osób?'}</p><div class="chips">${N.map(n=>`<button data-a="zdNa" data-q="${q}" data-n="${n}" aria-pressed="${g.na===n}" aria-label="${pl(n,'porcja','porcje','porcji')}">${n}</button>`).join('')}</div></div>`};
const zdrowe=n=>{KA=KA||kandZ();return!DB||DB.slowa.jest(n)||znane(n,KA)};  
function zdBox(raw,nic){  
  zd=null;if(raw.length<6&&!zdPot||swapItem||parItem)return'';if(nicZj(raw)){zd=[];zd.sam=true;return'<div class="card"><div class="empty">Nic do zapisania.</div></div>'}raw=naPotem(zwNa(potoczne(prosc(saNotatki(raw)?raw:notka(raw)))));if(/mieni/i.test(raw)&&!/(jak|co) (przed)?(wczoraj|zwykle)/i.test(raw)){KA=KA||kandZ();raw=zamienNa(raw,w=>stem(w),jednaR)}let zle=[];if($('#sheet.mow')||/\S\s+\S+\s+\S/.test(raw)){const y=slysze(raw,zdrowe);raw=y.t;zle=y.nowe}KA=KA||kandZ();const rk=resztki(raw),rg=rk&&!(rk.kon&&garnek(raw))&&zGarn(raw,addMeal,1),kb=rg?null:kuchBox(raw);if(kb!==null)return kb;const W=rg?null:inneDni(raw),D=rg?[{m:addMeal,txt:raw},0]:W?W.flatMap(w=>(dzienZ(w.txt,1)||[{m:-1,txt:w.txt}]).map(d=>({...d,k:w.k}))):dzienZ(raw)||(jakWczoraj(raw,addMeal)||/\d\s*k?cal/i.test(raw)&&zCz(raw,addMeal).some(x=>x.kc)?[{m:addMeal,txt:raw},0]:null);if(D)D.forEach(d=>{if(d&&/^\d{3,4}\.?$/.test(d.txt))d.txt=parseInt(d.txt)+' kcal'});  
  const dop=L=>doKawy(dopisz(L,raw,BASE,S.settings.tl),raw,S.settings.np),res=D?D.flatMap(d=>d?naD(d.k,()=>zCz(d.txt,d.m>=0?d.m:d.k&&d.k!==cur?bezPos(d.k):addMeal)).map(x=>d.k?{...x,k:d.k}:x):[]):zSieci2(zdP(raw),raw),zn=D?res:zBrak(res),dwie=!D&&zn.length===1&&zn[0].ilz||!D&&$('#sheet.mow')&&/,| i | oraz | plus |\+/.test(raw)&&zn.length>1&&zn.some(x=>!x.brak)||!D&&(/,| i | oraz | plus |\+/.test(raw)||res.some((x,i)=>i&&x.ob==='z')&&/^(chleb|bulk|bajg|tost)/.test(nz(res[0].name||'')))&&res.length>1&&res.some(x=>x.brak)&&zn.length>1&&zn.every(x=>!x.brak)&&!res.some(x=>x.brak&&/^\S+ow[aey]$/.test(x.txt))||!D&&(daniaZ(raw,zn)||zn.length>1&&zn.every(x=>!x.brak)&&res.some((x,i)=>i&&x.ob==='z'&&res[i-1].brak)),p=D?res.some(x=>!x.brak||x.nic)?W||D.length>1?2:1:0:res.some(x=>x.pz||x.cs)||zn.some(x=>x.za&&!x.brak)?2:posilek(raw,res)||(dwie||$('#sheet.mow')&&res.length>1&&res.every(x=>!x.brak)&&res.some(x=>x.sure)&&!res.some((x,i)=>i&&(x.ob==='z'||res.findIndex(y=>y.name===x.name)<i))?1:0),q=nz(raw),bg=nz(bezIl(raw)).trim(),jest=n=>{const i=n.indexOf(q);return i>=0&&!/[A-Za-zÀ-ÖØ-ỹ\d%]/u.test(n[i+q.length]||'')};
  if((nic?!zamiastListy(raw,res,nic):!p)||p===1&&(BASE.some(f=>jest(nz(f.name)))||Object.values(S.foods).some(f=>jest(nz(f.name)))||!nic&&DB&&(DB.jest(q,f=>jest(f.n))||bg!==q&&zn.length>1&&/ /.test(bg)&&DB.jest(bg,f=>f.n===bg||f.n.startsWith(bg+' (')))))return'';  
  const zt=dop(zn);if(zle.length)zt.forEach(x=>{if(!x.brak&&zle.some(w=>nz(x.txt||'').split(/[^a-z]+/).includes(w)))x.sl=1,x.sure=false});alty(zt);zd=zt;zd.raw=raw;zd.sam=D&&p>1;if(!D){zt.forEach(x=>{x.q=0;x.il=x.il||!x.brak&&ILE_T.test(nz(x.txt))});if(duzo(zt))zd.gar={0:{na:1,moje:1,z:1,t:raw}}}return zdHtml()}
const gd=x=>(x.k||cur)+'|'+(x.meal??addMeal);
const mpo=()=>`<select id="mpo" aria-label="Posiłek">${kolej(cur).map(m=>`<option value="${m}"${m===addMeal?' selected':''}>${MEALS[m]}</option>`).join('')}</select>`;
function mpZm(m){const h=$('#sheet h2'),t=MEALS[m];if($('#zdl'))for(const x of zd)if(x.meal===addMeal)x.meal=m;addMeal=m;KA=null;h.dataset.t=h.textContent=/^Dziś, /.test(h.dataset.t||h.textContent)?'Dziś, '+t.toLowerCase():t;flist()}
function zdTyt(jest){  
  const h=$('#sheet h2'),mp=$('#mpo');if(!h||parItem||swapItem)return;h.dataset.t??=h.textContent;const M=jest?[...new Set(zd.map(gd))]:[],D=[...new Set(M.map(m=>m.split('|')[0]))],[k,m]=(M[0]||'').split('|');
  const zw=!M.length||M.length===1&&M[0]===cur+'|'+addMeal;if(mp)mp.hidden=!zw;h.textContent=zw?h.dataset.t:M.length===1?(k!==cur?dzienN(k)+' · ':'')+MEALS[m]:D.length>2?'Kilka dni':D.map(dzienN).join(' i ')}
const zdG=(j,v)=>{const x=zd[+j];if(!x)return;if(x.g0)x.g0*=v/x.g;if(!x.alt||/ilość/.test(x.spr))x.sure=true;Object.assign(x,{gp:x.gp||x.g,g:v,ch:1,pw:1})},  
  zdWpis=el=>{const v=num(el.value),x=zd&&zd[+el.dataset.j];if(!x||!(v>0))return;if(v>LIM.g)return void(el.value=gf(x.g));zdG(el.dataset.j,v);el.closest('.row').querySelector('.kc').textContent=r(x.kcal*v/100);zdPam();const b=$('#zdl [data-a=zdAdd]');if(b)b.textContent=zdDod()};  
let zdZm=null;
const zdKl=()=>{const n={};for(const x of zd){const f=nz(x.txt||''),k=f+'|'+x.name;n[k]=(n[k]||0)+1;x.kl??=[f,x.name,n[k]]}return f=>zd.filter(x=>x.kl&&x.kl[0]===f).length},
  zdPam=(usu,na)=>{const a=nz(zd.txt||''),P=zdZm=zdZm||{W:new Map,na:{}},wez=(x,co)=>x.kl&&P.W.set(x.kl.join('|'),{x:co,a,kl:x.kl,sam:x.kl[0]&&zd.filter(y=>y!==x&&y.kl&&y.kl[0]===x.kl[0]).length===0});for(const x of zd)if(x.pw)wez(x,x);if(usu)wez(usu,0);if(na)P.na[na]={n:zd.gar[na].na,a}},
  zdZyje=t=>{if(!zdZm)return;const T=nz(t),od=e=>T.startsWith(e.a);if(!T){zdZm=null;return}for(const[k,e]of zdZm.W)if(!od(e)&&!(e.kl[0]&&T.split(e.kl[0]).length>e.kl[2]))zdZm.W.delete(k);for(const q in zdZm.na)if(!od(zdZm.na[q]))delete zdZm.na[q]},
  zdOs=(q,n)=>{const g=zd.gar[q],o=zd;let L=o.filter(x=>x.q==q),i=0;if(n>1&&!g.o){L=zGarnka(L,g.t);g.o=true}L=rozdaj(L,n,{...g,z:g.z});Object.assign(g,{na:n,z:g.moje/n});o.forEach((x,j)=>{if(x.q==q){o[j]=L[i++];if(!x.alt)o[j].sure=true}})};
function zdZost(){const ile=zdKl();if(!zdZm||zd.prz)return 0;let b=0;for(const q in zdZm.na)if((zd.gar||{})[q]&&zd.gar[q].na!==zdZm.na[q].n){zdOs(q,zdZm.na[q].n);b=1}
  const W=x=>x.kl&&(zdZm.W.get(x.kl.join('|'))||[...zdZm.W.values()].find(e=>e.sam&&e.kl[0]===x.kl[0]&&ile(x.kl[0])===1)),zost=zd.some(x=>!x.brak&&W(x)?.x!==0);  
  for(let i=zd.length;i--;){const x=zd[i],e=W(x);if(!e)continue;if(e.x){if((e.x.g0==null)!==(x.g0==null)||e.x.cz!==x.cz)continue;zd[i]={...e.x,k:x.k,meal:x.meal,q:x.q,kl:x.kl};b=1}else if(zost){zd.splice(i,1);b=1}}
  return b}
const zdRys=()=>{zd.popr=1;zdPam();$('#zdl').innerHTML=zdHtml();zdTyt(1)};  
const zwHtml=m=>{const j=zd.findIndex(x=>x.zwA&&gd(x)===m),b=j<0?null:zd[j].zwA,t=b&&esc(zestaw(b));return b?`<div class="chips zda"><button data-a="zdZw" data-j="${j}" data-n="${t}">Albo: ${t} · ${r(b.reduce((a,x)=>a+x.kcal*x.g/100,0))} kcal</button></div>`:''};  
const nieRoz=m=>{const L=zd.map((x,j)=>x.brak&&!x.nic&&!x.otw&&gd(x)===m?`<button data-a="zdBr" data-j="${j}">${esc(x.txt)}</button>`:'').join('');return L&&`<div class="chips zda nrz"><span>${zd.prz?'Niepoliczone:':'Nie rozumiem:'}</span>${L}</div>`};
const zdDod=()=>{const L=zd.filter(x=>!x.brak);return`Dodaj ${garMoje()?'swoją porcję':pl(L.length,'produkt','produkty','produktów')} · ${r(L.reduce((a,x)=>a+x.kcal*x.g/100,0))} kcal`};
function zdHtml(){const L=zd.filter(x=>!x.brak),k=x=>x.kcal*x.g/100;if(!L.length&&!zd.some(x=>x.nic))return'';
  const M=[...new Set(zd.map(gd))],dzien=M.length>1,inny=zd.some(x=>x.k&&x.k!==cur);  
  return M.map(m=>`${dzien?`<p class="fh">${inny?dzienN(m.split('|')[0])+' · ':''}${MEALS[m.split('|')[1]]}</p>`:''}${zd.gar?[...new Set(zd.filter(x=>gd(x)===m).map(x=>x.q))].map(garHtml).join(''):''}<div class="card">${zd.map((x,j)=>gd(x)!==m||x.brak&&!x.nic&&!x.otw?'':x.brak?`<div class="row"><div>${esc(x.txt)}<small>${x.nic===2?'jeszcze nie wiem, co zwykle jesz':x.nic===3?'nie było tego osobno w tamtym posiłku':x.nic?'nic tu nie ma':'nie znam, ile to mniej więcej kcal?'}</small></div></div>${x.nic?'':`<div class="chips zda">${[100,200,300,500,700].map(v=>`<button data-a="zdKc" data-j="${j}" data-v="${v}" aria-label="${v} kcal">${v}</button>`).join('')}</div>`}`:`<div class="row qa it">${x.kc?`<div class="qx">${esc(x.name)}</div>`:`<button class="qx" data-a="zdIn" data-j="${j}" aria-expanded="${!x.sure&&!!x.alt||!!x.inn}">${esc(x.name)}${x.sure||x.cs&&/ilość/.test(x.spr)?garUw(x):'<small>'+x.spr+'</small>'}</button>${pas('zd',gf(x.g),'g',`data-j="${j}"`)}`}<b class="kc">${r(k(x))}</b><button class="ib" data-a="zdDel" data-j="${j}" aria-label="Usuń: ${esc(x.name)}">${IC.x}</button></div>${x.sure&&!x.inn||!x.alt?x.sure||!x.ile?'':`<div class="chips zda">${x.ile.map(v=>`<button data-a="zdIl" data-j="${j}" data-v="${v}">${v} g</button>`).join('')}</div>`:`<div class="chips zda">${x.alt.map((a,i)=>`<button data-a="zdAlt" data-j="${j}" data-i="${i}" aria-label="${esc(short(a.name))}">${esc(konc(a.name,x.name))}</button>`).join('')}</div>`}`).join('')}${zwHtml(m)}${nieRoz(m)}</div>`).join('')+(L.length&&!Object.values(zd.gar||{}).some(g=>!g.na)?`<div class="zds">${zd.not?potemH('trening z tych notatek'):zdPot?potemH('trening',zdPot):''}<button class="btn wide" data-a="zdAdd">${zdDod()}</button></div>`:'')}
const LICZ=/\d+([.,]\d+)?|pół|półtor[aej]j?|jed(en|n[aąeo]|nego|nej)|dw(a|ie|óch|adzieścia)|trz(y|ech)|czter(y|ech)|pi[ęe](ć|ciu)|sze[śs](ć|ciu)|siedem|siedmiu|osiem|ośmiu|dziewi[ęe](ć|ciu)|dziesi[ęe](ć|ciu)|sto/iu,URWANE=RegExp(`(^|[\\s,])(${LICZ.source}|z|ze|i|na|do|w|we|po|a|ale|nie|oraz|bez|od|dla)[\\s,.]*$`,'iu'),bezU=t=>{while(URWANE.test(t))t=t.replace(URWANE,'');return t.trim()};
let mowZ=0,mowL='',zdPot='';const poleQ=()=>czyste(($('#q')||{}).value).trim(),rawQ=t=>(skroty?skroty(kalorie(t)):kalorie(t)).replace(/[\s.,;!…]+$/,''),mowJ=()=>{const v=poleQ(),m=$('#sheet.mow')&&!saNotatki(v)&&!przZ(v.trim())?TZ.mieszane(v,oJedz):null;zdPot=m?m.tr:'';return m?m.jedz:v},mowCo=trwa=>{const t=mowJ().trim(),u=przZ(t)?t:bezU(t);if(trwa||!LICZ.test(t.slice(u.length)))return u;const z0=zd,ok=calo(()=>zdBox(kalorie(t)),'')&&!zd.some(x=>x.brak&&!bezU(x.txt));zd=z0;return ok?t:u},mowTrwa=()=>{if(!$('#sheet.mow'))return;if(poczeka(mowTrwa)){if(ROZ&&!bezU(poleQ())){zd=null;cand=[];$('#fl').innerHTML=$('#on').innerHTML=''}return}flist(1);mowZ=setTimeout(()=>{mowZ=0;if($('#sheet.mow')){if(!$('#zdl')||mowCo()!==mowL)flist();pewne('#fl','zdAdd')}},700)},
  pewne=(l,a)=>{const b=$(`${l} [data-a=${a}]`);if(b&&!b.disabled&&!$(l+' .zda'))b.classList.add('bum')};  
let oko=null,okoM=0;
const okoL=()=>{const rc=recents(addMeal),W=[...rc,...Object.values(S.foods).map(f=>({...f,src:'moje',own:1})),...BASE],o=[];for(const n of oko.L){const q=nz(n),f=W.find(x=>nz(x.name)===q&&!x.kc);if(f)o.push({...f,g:f.g||typG(f)});if(o.length>4)break}return o};
function okoUcz(n){okoW=null;if(!oko||!oko.v||!$('#shade.on'))return;const b=lsGet('fit.oko')||'';lsSet('fit.oko',naTekst(zapisz(zTekstu(b),oko.v,n)));okoW=()=>{lsSet('fit.oko',b);okoW=null}}
async function okoFoto(file){
  A.add({m:okoM});const my=oko={v:null,L:[]},q=$('#q');let nowy=false;try{await aparat();nowy=!await OKO.wPamieci()}catch(e){}if(oko!==my||!q.isConnected)return;
  $('#sheet .top h2').textContent='Co to jest?';$('#sheet .btns').remove();q.placeholder='Coś innego? Wpisz';
  q.insertAdjacentHTML('beforebegin','<div class="pfo okz" id="okz"></div><p class="cap" id="oks" role="status" style="padding-left:0"></p>');flist();
  const st=$('#oks'),fo=$('#okz'),im=new Image,u=URL.createObjectURL(file),say=h=>{if(st.isConnected)st.innerHTML=h?'<span class="spin"></span> '+h:''};im.alt='Twoje zdjęcie';im.onerror=()=>{fo.hidden=true};im.onload=()=>URL.revokeObjectURL(u);im.src=u;fo.append(im);say('Patrzę');
  let v=null;try{v=await OKO.wektor(file,nowy?(a,z)=>say(a==null?'Patrzę':`Pobieram rozpoznawanie: ${r(a)} z ${r(z)} MB, tylko za pierwszym razem`):a=>{})}catch(e){}
  if(oko!==my)return;if(!v){oko=null;st.textContent=await brakP(OKO)?'Do pierwszego zdjęcia potrzebny jest internet. Wpisz albo powiedz, co to.':'Nie udało się obejrzeć zdjęcia. Wpisz albo powiedz, co to.';return flist()}
  const {W,nazwy}=await OKO.opisy(),jest=new Set;for(let i=0;i<60;i++)for(const x of day(shift(today(),-i)).items)jest.add(nz(x.name));
  const w=wybierz(v,W,nazwy,{jadl:n=>jest.has(nz(n)),znane:zTekstu(lsGet('fit.oko'))});if(oko!==my)return;
  my.v=v;my.L=w.nic?[]:w.L;st.textContent=w.nic==='paragon'?'To wygląda na paragon. Wczytasz go w Dodaj › Skanuj.':w.nic==='etykieta'?'To wygląda na etykietę. Wczytasz ją w Dodaj › Skanuj.':w.nic?'Nie widzę tu jedzenia. Wpisz albo powiedz, co to.':'';flist();if(!w.nic)drg()}
const bezWst=t=>{const n=t&&notka(t).trim();return n&&n.length>2&&n.length<t.length&&t.endsWith(n)&&/^(?:o |godz[a-zà-ỹ]*[. ]*)?\P{L}*$/iu.test(t.slice(0,-n.length))?n:t};  
let flN=0,flT=null;const reszta=(od,f)=>{const n=++flN,L=cand;if(L.length>od)requestAnimationFrame(()=>setTimeout(()=>{const k=$('#fl>.card:last-child');if(n===flN&&cand===L&&k)k.insertAdjacentHTML('beforeend',L.slice(od).map((x,j)=>f(x,od+j)).join(''))}))};
function flist(trwa){  
  if(!ROZ&&poleQ())return void rozum().then(()=>{if($('#fl')&&$('#q'))flist()},()=>{});
  clearTimeout(mowZ);mowZ=0;const mow=$('#sheet.mow'),zd0=zd,cand0=cand,txt=mow&&ROZ?mowCo(trwa):poleQ();
  zdZyje(txt);if(!mow)zdPot='';const prz=przZ(txt);if(mow&&txt&&!prz&&!zdPot&&!saNotatki(poleQ())&&TZ.czyTrening(poleQ())){zd=null;cand=[];$('#on').innerHTML='';$('#fl').innerHTML=obcy('To brzmi jak trening.','mowTr','Zapisz w treningu');return zdTyt()}  
  if(mow&&!txt){zd=null;cand=[];$('#fl').innerHTML=$('#on').innerHTML='';return zdTyt()}
  if(zd?.popr&&zd.txt===txt&&$('#zdl'))return $('.zdg input:focus')?0:zdRys();  
  if(prz){const h=przBox(prz,txt);if(h){cand=[];mowL=zd.txt=txt;$('#q').style.maxHeight='96px';$('#fl').innerHTML=`<div id="zdl">${h}</div>`;$('#on').innerHTML='';return zdTyt(1)}}
  const raw=bezWst(rawQ(txt)),pop=zdPot||!raw?'':calo(()=>popZ(raw),'');if(pop){zd=null;cand=[];mowL=txt;$('#fl').innerHTML=pop;$('#on').innerHTML='';return zdTyt()}
  if(trwa&&!zdPot&&/^(na )?(drugie śniadanie|śniadanie|obiad|kolacj[ęa]|przekąsk[ęi]|podwieczorek|lunch|deser)$/i.test(raw))return;  
  const kc=zdPot||!raw||saNotatki(raw)?null:calo(()=>porK(raw),null),q=nz(raw),zw=recents(addMeal,null,q||parItem||swapItem?'':cur),rc=zw.map(naRaz),own=Object.values(S.foods).map(f=>({...f,src:'moje',own:1}));
  const fv=favList(rc),kup=parItem?[]:kupLista(addMeal,q||swapItem?zw:null).map(f=>({...f,fav:isFav(f.name)?1:0,szuk:q?1:0})),nk=q?0:kup.length>10&&!kupAll?8:kup.length;  
  const il=q&&!kc&&!parItem&&!swapItem?ileG(raw):null;  
  const zb=kc||!raw?'':calo(()=>zdBox(raw),''),w=q&&!(zb&&(zd.sam||mow))?szukaj(il?il.t:raw,{moje:[...kup,...fv,...own,...rc],BASE,L:DB}):null,z=zb||(!kc&&w&&(!w.L.length||/\s\S/.test(raw)&&(!(w.s<33)||w.s>=25&&w.L.slice(0,3).every(f=>f.n)))?calo(()=>zdBox(raw,w),''):''),typo=w&&w.typo&&!z&&!kc&&(DB||!dbP),bylo=new Set;
  cand=w?w.typo&&!typo?[]:w.L:zb?[]:[...kup.slice(0,nk),...fv,...rc.slice(0,12),...own].filter(f=>{const n=nz(f.name);return!bylo.has(n)&&bylo.add(n)}).slice(0,60);
  if(kc)cand=[kc,...kc.tylko?[]:cand];
  cand=cand.map(f=>{if(il&&!f.kc)return{...f,g:il.g};if(f.n)return{...f,g:typG(f)};const s=q&&f.rc?jednaSzt(q,f,unitsOf(f.name)):0;return s?{...f,g:s}:f});  
  if(oko&&!q&&!parItem&&!swapItem){cand=okoL();$('#on').innerHTML='';$('#fl').innerHTML=addedBox()+(cand.length?`<div class="card">${cand.map((f,i)=>rowFood(f,i)).join('')}</div>`:'');return}
  const fromDB=q&&cand.some(f=>f.n),nf=q?0:nk+cand.slice(nk).filter(f=>f.fav).length,rows=(a,b)=>cand.slice(a,b).map((f,j)=>rowFood(f,a+j)).join(''),wid=txt===flT?cand.length:Math.max(nf,Math.ceil(screen.height/($('body.kb')?124:62)));flT=txt;  
  if(trwa&&(!z||zd.length&&(zd.at(-1).brak||!zd.at(-1).sure))){zd=zd0;cand=cand0;return}  
  if(z){mowL=zd.txt=txt;$('#fl').innerHTML=`<div id="zdl">${zdZost()?zdHtml():z}</div>`+(cand.length&&!zd.sam&&!$('#sheet.mow')&&!(zd.length>1&&zd.every(x=>x.sure))?`<p class="fh">Albo jeden produkt</p><div class="card">${rows(0,wid)}</div>`:'');$('#on').innerHTML='';if($('#fl>.card'))reszta(wid,rowFood);return zdTyt(1)}  
  zdTyt();
  $('#fl').innerHTML=stolSzuk(raw)+(q?'':addedBox()+propL())+(nf?(nk?`<p class="fh">Kupione ostatnio</p><div class="card">${rows(0,nk)}${nk<kup.length?`<button class="row" data-a="kupAll"><div>Pokaż wszystkie (${kup.length})</div></button>`:''}</div>`:'')+(nf>nk?`<p class="fh">Ulubione</p><div class="card">${rows(nk,nf)}</div>`:'')+`${cand.length>nf?`<p class="fh">Ostatnio jedzone</p><div class="card">${rows(nf,wid)}</div>`:''}`
    :cand.length?(typo?`<p class="cap fhint">Nic nie pasuje dokładnie. Podobne nazwy:</p>`:'')+`<div class="card">${rows(0,2)}${kcRow(q,w)}${rows(2,wid)}</div>`:!q?'':`<div class="card"><div class="empty">${DB?'Nie mam tego w telefonie.'+(swapItem||parItem?'':` Ile to mniej więcej kcal?<div class="chips" style="justify-content:center">${kcCh([300,500,700,900])}</div>`):'<span class="spin"></span> Wczytuję bazę produktów'}</div></div>`);reszta(wid,rowFood);
  if(onQ!==txt||!$('#on .empty,#on .card'))$('#on').innerHTML=(raw.length>1&&!kc?`<button class="btn sec2 wide" data-a="online">Szukaj w bazie online</button>`:'')+(fromDB?`<p class="cap" style="padding-left:0">Dane między innymi z Open Food Facts. Sprawdź z etykietą.</p>`:'');
}
let par=null;  
const parIle=()=>new Set(par.L.filter(l=>l.c>=0&&l.c!==null).map(l=>nz(l.m[l.c].name))).size;
const parDo=l=>l.sek==='spr'&&!l.ruszone,parZost=()=>par.L.filter(parDo).length,parNag=n=>n?'Do sprawdzenia: '+n:'Sprawdzone';  
function parRow(l,i){const f=l.c>=0&&l.c!==null?l.m[l.c]:null,open=l.sek==='spr'||par.open===i,mi=f?r(f.kcal)+' kcal na 100 g':l.c===-1?'Pominięte':'Wybierz produkt';
  const chips=open?`<div class="chips prc">${l.m.map((x,j)=>drgBtn(`<button data-a="parSet" data-i="${i}" data-j="${j}" aria-pressed="${l.c===j}">${esc(short(x.name))} <small>${r(x.kcal)}</small></button>`)).join('')}<button class="more" data-a="parFind" data-i="${i}">Szukaj</button>${drgBtn(`<button class="more" data-a="parSet" data-i="${i}" data-j="-1" aria-pressed="${l.c===-1}">Pomiń</button>`)}</div>`:'';
  const t=`<i class="ptk" aria-hidden="true">${l.c===-1?'':IC.ok}</i><div>${esc(f?f.name:l.n)}<small>${f?`<span class="pn2">${esc(l.n)}</span> · `:''}${mi}</small></div>`;
  return`<div class="prw${l.c===-1?' off':''}${parDo(l)?' do':''}${l.ruszone?' rus':''}" id="pr${i}">${l.sek==='spr'?`<div class="row">${t}</div>`:`<button class="row" data-a="parOpen" data-i="${i}" aria-expanded="${open}">${t}<em>${open?'Zwiń':'Zmień'}</em></button>`}${chips}</div>`}
function parBtn(){const n=parIle(),b=$('#parok');if(b){b.textContent=n?`Dodaj do kupionych (${n})`:'Nic nie wybrano';b.disabled=!n}const h=$('#parn');if(h)h.textContent=parNag(parZost())}
function parShow(top){if(!par)return A.skan();const sh=$('#sheet'),y=top==null?sh.scrollTop:top,G=k=>par.L.map((l,i)=>l.sek===k?parRow(l,i):'').join(''),np=par.L.filter(l=>l.sek==='pom').length,spr=G('spr'),ok=G('ok');
  sheet('Sprawdź zakupy',`${spr?`<p class="fh" id="parn" role="status"></p><div class="card">${spr}</div>`:''}${ok?`<p class="fh">Rozpoznane</p><div class="card">${ok}</div>`:''}${np?`<button class="btn ghost wide" data-a="parPom" aria-expanded="${!!par.pom}">Pominięte: ${np}</button>${par.pom?`<div class="card">${G('pom')}</div>`:''}`:''}<button class="btn ghost wide" data-a="skan" data-k="paragon">Dołóż kolejny paragon</button><div class="prs"><button class="btn wide" id="parok" data-a="parAdd"></button>${drgIn()}</div>`,'',null,'par');
  parBtn();sh.scrollTop=y}
async function parPhoto(file){  
  const st=$('#prst'),say=h=>{if(st.isConnected)st.innerHTML='<span class="spin"></span> '+h},lab=$('#prl');if(!st)return;if(lab)lab.hidden=true;$('#prw').hidden=true;say('Czytam zdjęcie');lsSet('fit.ocr','1');
  const fo=$('#prf2'),im=new Image(),u=URL.createObjectURL(file),bar=k=>fo.style.setProperty('--cz',k);im.alt='';im.onerror=()=>{fo.hidden=true};im.src=u;fo.replaceChildren(im,document.createElement('i'));bar(0);fo.hidden=false;
  let t='',err=0;try{await aparat();t=await czytajZdjecie(file,q=>{if(q.cz!=null)bar(q.cz);say(q.mb!=null?`Pobieram czytnik: ${r(q.mb)} z ${r(q.z)} MB, tylko za pierwszym razem`:`Czytam zdjęcie: ${r(q.cz*100)}%`)},undefined,zrzut)}catch(e){err=1}
  URL.revokeObjectURL(u);lsSet('fit.ocr','');if(!st.isConnected)return;if(t&&await parRead(t))return;
  fo.hidden=true;if(lab)lab.hidden=false;$('#prw').hidden=false;st.textContent=err?(await brakP()?'Do pierwszego zdjęcia potrzebny jest internet. Połącz się i wybierz zdjęcie jeszcze raz.':'Nie udało się odczytać zdjęcia. Spróbuj jeszcze raz albo wklej tekst z paragonu.'):'Nie widzę produktów na tym zdjęciu. Zrób je z bliska i w dobrym świetle.'}
const wpadaj=(box,co)=>{box.querySelectorAll(co).forEach((x,i)=>{if(i<14){x.style.setProperty('--i',i);x.classList.add('wp')}})};  
const parDraw=i=>{const el=$('#pr'+i);if(el)el.outerHTML=parRow(par.L[i],i);parBtn()};
function parPick(f){const i=parItem.i;parItem=null;if(!par||!par.L[i])return close();const l=par.L[i],k=l.m.findIndex(x=>nz(x.name)===nz(f.name));
  if(k>=0)l.c=k;else{l.m=[f,...l.m].slice(0,4);l.c=0}l.ruszone=1;parShow(par.y||0)}
async function parRead(t){  
  await aparat();if(!pozycje(t).length)return false;
  const st=$('#prst');if(st)st.innerHTML='<span class="spin"></span> Szukam produktów z paragonu';await loadDB8();await new Promise(ok=>setTimeout(ok,30));
  if(!$('#prst'))return true;  
  const L=sprawdz(t,DB,par?par.L:[]);par={L:[...(par?par.L:[]),...L],d:dataZakupow(t)||(par?par.d:''),open:-1,pom:0};parShow(0);wpadaj($('#sheet'),'.prw');drg();return true}
let ety=null,newName='';  
const ETY=[['ek','Kalorie','kcal','kcal',4.6],['ef','Tłuszcz','g','f',3.6],['ec','Węglowodany','g','c',3.6],['ep','Białko','g','p',3.6]];
const etyIn=(raz,cls='')=>`<label class="btn wide${cls}" for="etf" data-a="parFoto" style="margin:0 0 8px;cursor:pointer">${raz}</label><input id="etf" type="file" accept="image/*" capture="environment" hidden>`,
  etyGal=()=>`<label class="btn ghost wide" for="etg" data-a="parFoto" style="margin:0 0 8px;cursor:pointer">Wybierz z galerii</label><input id="etg" type="file" accept="image/*" hidden>`;
const etyRada='Zrób je z bliska i bez odblasku, tak żeby tabela wartości odżywczych wypełniała kadr.';
async function etyFoto(file){  
  const nm=(($('#etn')||$('#fn')||{}).value||'').trim();sheet('Etykieta','<div class="pfo" id="etz"></div><p class="cap" id="ets" role="status" style="padding-left:0"></p><div id="etb"></div>');
  const st=$('#ets'),fo=$('#etz'),im=new Image(),u=URL.createObjectURL(file),say=h=>{if(st.isConnected)st.innerHTML='<span class="spin"></span> '+h};im.alt='';im.onerror=()=>{fo.hidden=true};im.src=u;fo.append(im,document.createElement('i'));say('Czytam zdjęcie');lsSet('fit.ocr','1');
  let l=null,o=null;try{await aparat();l=await kawalki(file,q=>{if(q.cz!=null)fo.style.setProperty('--cz',q.cz);say(q.mb!=null?`Pobieram czytnik: ${r(q.mb)} z ${r(q.z)} MB, tylko za pierwszym razem`:`Czytam etykietę: ${r(q.cz*100)}%`)},undefined,kadr,gdzie);o=etykieta(l)}catch(e){}
  URL.revokeObjectURL(u);lsSet('fit.ocr','');if(!st.isConnected)return;
  if(o){ety={o,im:l.widok,nm};etyShow();drg();return}
  fo.hidden=true;newName=nm||newName;st.textContent=l?'Nie widzę tabeli na tym zdjęciu. '+etyRada:await brakP()?'Do pierwszego zdjęcia potrzebny jest internet. Połącz się i spróbuj jeszcze raz albo wpisz liczby.':'Nie udało się odczytać zdjęcia. Spróbuj jeszcze raz albo wpisz liczby.';
  $('#etb').innerHTML=etyIn('Zrób zdjęcie jeszcze raz')+etyGal()+'<button class="btn sec2 wide" data-a="newFood" data-k="1">Wpisz ręcznie</button>'}
const etyNazwa=()=>{const n='Z etykiety, '+dshort(today())+' '+hm(Date.now());let i=1;while(Object.values(S.foods).some(f=>f.name===n+(i>1?` (${i})`:'')))i++;return n+(i>1?` (${i})`:'')};  
const etyPor=n=>ety.o.porcje[0]||(n?regula(n,ety.o.kcal).g:100);  
function etyShow(){const{o,im}=ety,ml=o.ml?'ml':'g',inne=parItem||swapItem,nm=ety.nm||newName,G=[...new Set([...o.porcje,100])];  
  sheet(inne?'Etykieta':'Dodaj do: '+MEALS[addMeal],`<div class="etw" id="etw"></div><p class="cap" id="ett" style="padding-left:0" role="status">${o.spr.length?(o.spr.length>1?'Zaznaczonych liczb nie widać dobrze. Porównaj je ze zdjęciem.':'Zaznaczonej liczby nie widać dobrze. Porównaj ją ze zdjęciem.'):`Na 100 ${ml}. Porównaj ze zdjęciem.`}</p><div class="mr">${ETY.map(([id,lab,u,k,w])=>`<div class="mrr${o.spr.includes(k)?' spr':''}"><label for="${id}">${lab}${o.spr.includes(k)?'<b>sprawdź</b>':''}</label>${nbx(id,nbFmt(id,o[k]),lab,u,w)}</div>`).join('')}</div>${inne?'':`<div class="mrr etg"><label for="eg">Porcja</label>${nbx('eg',nbFmt('eg',etyPor(nm)),'Porcja',ml,3.6)}</div>${o.porcje.length>1?`<div class="chips">${G.map(g=>`<button data-a="etySet" data-g="${g}">${g} ${ml}</button>`).join('')}</div>`:''}`}<label for="etn">Nazwa, można pominąć</label><input id="etn" maxlength="90" autocomplete="off" value="${esc(nm)}" placeholder="np. Skyr waniliowy">${etyIn('Zrób zdjęcie jeszcze raz',' ghost')}<div class="sbar"><button class="btn wide" data-a="etyAdd" id="eta"></button>${drgIn()}</div>`,'',null,'ety');
  if(im){im.setAttribute('role','img');im.setAttribute('aria-label','Tabela ze zdjęcia');$('#etw').append(im)}else $('#etw').hidden=true;etyUpd();brud=1}
const RECK={ek:'kcal',ep:'p',ef:'f',ec:'c',eg:'g'};
let zgL=null;const zgBaza=()=>(zgL&&zgL.db===DB?zgL:zgL={db:DB,L:[...BASE,...(DB?DB.L:[])]}).L;
function wlShow(){const w=ety,inne=parItem||swapItem,rz=(id,lab,u,k)=>`<div class="mrr"><label for="${id}">${lab}</label>${nbx(id,'',lab,u,k,' ')}</div>`;
  sheet(w.id?'Popraw produkt':'Własny produkt',`<label for="etn">Nazwa</label><input id="etn" maxlength="90" autocomplete="off" value="${esc(w.nm)}" placeholder="np. Leczo z cukinią"><div id="wlp"><div class="mr">${inne||w.id?'':rz('eg','Porcja','g',3.6)}${rz('ek','Kalorie na 100 g','kcal',4.6)}</div><button class="wlm" data-a="wlMak" id="wlb"></button><div class="mr" id="wlr"${w.id?'':' hidden'}>${ETY.slice(1).reverse().map(([id,lab,u,,k])=>rz(id,lab,u,k)).join('')}</div></div><p class="cap" id="ett" style="padding-left:0" role="status"></p>${w.id?'':etyIn('Zrób zdjęcie etykiety',' ghost')+'<p class="cap" id="prm" style="padding:0"></p>'}<div class="sbar"><button class="btn wide" data-a="etyAdd" id="eta"></button>${drgIn()}</div>${w.id?`<button class="btn ghost wide" data-a="delFood" data-id="${esc(w.id)}">Usuń produkt z mojej bazy</button>`:''}`,'',null,'ety');
  wlLicz();if(!w.id)pobranie();if(!w.nm)pisz($('#etn'));if(!DB)loadDB().then(()=>{if(ety===w){w.dla=null;wlLicz()}})}
function wlLicz(src){const w=ety,n=$('#etn')&&$('#etn').value.trim();if(n==null)return;if(w.dla!==n){w.dla=n;w.z=n.length>1?zgadnij(n,zgBaza()):null}
  const z=w.z||{kcal:0,p:0,f:0,c:0,ile:0},o=dopelnij(z,w.rec),wie=o.kcal>0||w.rec.kcal!=null;w.o={porcje:[],kcal:o.kcal};o.g=w.rec.g??(z.ile?z.g:w.z?regula(n,wie?o.kcal:null).g:100);
  for(const[id,k]of Object.entries(RECK)){const el=$('#'+id);if(el&&id!==src&&w.rec[k]==null)el.value=id==='eg'||wie?nbFmt(id,o[k]):''}
  const T=['p','f','c'].map(k=>d1(num($('#e'+k).value)));$('#wlp').hidden=!n;$('#wlb').hidden=!wie||!$('#wlr').hidden;$('#wlb').innerHTML=`<span>Białko <b>${T[0]}</b> · tłuszcz <b>${T[1]}</b> · węgl. <b>${T[2]}</b> g</span><u>Popraw</u>`;  
  $('#ett').textContent=w.id?'Zmiana dotyczy następnych wpisów. Dni już zapisane zostają bez zmian.':!n?'':!z.ile?'Nie znam nic podobnego. Podaj kalorie, resztę dopasuję.':Object.keys(w.rec).some(k=>k!=='g')?'':z.pewne?'Zgadnięte z podobnych produktów.':'Zgadnięte, ale podobne rzeczy bardzo się różnią. Sprawdź kalorie.';etyUpd()}
const wlPola=()=>{for(const[id,k]of Object.entries(RECK))if($('#'+id)&&ety.rec[k]!=null)$('#'+id).value=nbFmt(id,ety.rec[k]);wlLicz()};
function etyUpd(id){if(!$('#eta'))return;if(id&&ety.wl){const el=$('#'+id);ety.rec[RECK[id]]=el.value.trim()?num(el.value):null;return wlLicz(id)}
  const m=id&&$('#'+id).closest('.spr');if(m){m.classList.remove('spr');m.querySelector('label b').remove()}  
  if(m&&!$('#sheet .spr'))$('#ett').textContent=`Na 100 ${ety.o.ml?'ml':'g'}. Porównaj ze zdjęciem.`;
  const g=$('#eg')&&num($('#eg').value);document.querySelectorAll('[data-a=etySet]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.g===g)));
  $('#eta').textContent=$('#eg')?`Dodaj ${gf(g)} ${ety.o.ml?'ml':'g'} · ${r(num($('#ek').value)*g/100)} kcal`:ety.id?'Zapisz':'Zapisz produkt';if(ety.wl){const el=$('#eta');if(!$('#etn').value.trim())el.textContent='Podaj nazwę';else if(!$('#ek').value.trim())el.textContent='Podaj kalorie na 100 g'}}
function mojaP(n,bez){const l=n.toLowerCase(),o=[];for(const k of Object.keys(S.days).sort().reverse().slice(0,45))for(const i of S.days[k].items)if(o.length<5&&i.g>0&&(!bez||i.id!==bez.id)&&i.name.toLowerCase()===l)o.push(i.g);return o.sort((a,b)=>a-b)[o.length>>1]||0}
const MNP=[[.5,'½'],[1,'1'],[1.5,'1½'],[2,'2']],porG=x=>num(gf(pick.por*x));
const porHtml=g=>{const b=MNP.map(([x,t])=>`<button class="ib" data-a="pmul" data-x="${x}" aria-label="${t} mojej porcji, ${gf(pick.por*x)} g">${t}</button>`);
  return`<div class="nb zpo">${b[0]}${b[1]}<span class="nbv" style="--w:4ch"><input id="g" inputmode="decimal" autocomplete="off" value="${gf(g)}"><i>g</i>${pasN('nb','data-t="g" data-l="Gramy" data-u="g"')}</span>${b[2]}${b[3]}</div>`};
function portion(f,edit,n0){
  if(parItem&&!edit)return parPick(f);
  if(swapItem&&!edit)return doSwap(swapItem,f);
  const n=n0||(edit?grpOf(edit).length:1),k=n<2&&KES?kes(f):null,m=mojaP(f.name,edit);pick={f,edit,n,por:m||f.g||100};  
  sheet(f.name,`${k?kesHtml():''}<label for="g" id="gl">${n>1?'Gramy na sztukę':m||edit?`Moja porcja: ${gf(pick.por)} g`:`Zwykła porcja: ${gf(pick.por)} g`}</label>${n>1?nbx('g',gf(f.g||100),'Gramy','g',4)+`<div class="szt"><label>Sztuki</label><button class="ib" data-a="nset" data-n="-1" aria-label="O jedną sztukę mniej">${IC.mi}</button><b id="nn" aria-live="polite">${n}</b><button class="ib" data-a="nset" data-n="1" aria-label="O jedną sztukę więcej">${IC.plus}</button></div>`:porHtml(f.g||100)}${k&&!lsGet('fit.kes')?'':pasH()}${k?'<div class="kmk"><div id="pv"></div><b id="pk" hidden></b></div>':'<div class="card" style="margin:14px 0"><div class="row"><div id="pv"></div><b id="pk"></b></div></div>'}<div class="btns sbar" style="margin-top:${k?0:-10}px">${edit?'<button class="btn sec2" data-a="delItem">Usuń</button>':''}<button class="btn" data-a="savePortion">${edit?'Zapisz':'Dodaj do: '+MEALS[addMeal]}</button></div>${edit?przH(edit)+swapBlock(edit):''}${prepCard(f)}${!edit&&kupione().some(x=>x.id===kid(f.name))?'<button class="btn ghost wide" data-a="kupDel">Usuń z kupionych</button>':''}${f.own&&!edit?`<button class="btn ghost wide" data-a="wlEdit" data-id="${esc(f.id)}">Popraw ten produkt</button>`:''}`,favBtn(f.name));
  if(k){kesStart($('#kes'),f,k,{g:num($('#g').value),wpis:!!edit,uzyte:!!lsGet('fit.kes'),hak:{dzw:()=>lsGet('fit.kesDzw')!=='0',pierwszy:()=>lsSet('fit.kes','1'),zmiana(g){$('#g').value=gf(g);pv()}}});kesAudio()}
  pv();
}
const jutroN=k=>k===today()?'Jutro':shift(k,1)===today()?'Dziś':'Następny dzień';
const calyN=['Całe śniadanie','Cały obiad','Cała kolacja','Wszystkie przekąski','Całe drugie śniadanie'];
const przH=e=>`<div class="prz" style="margin-top:14px"><label>Przenieś do</label><div class="chips">${kolej(cur).map(i=>i===e.meal?'':`<button data-a="przen" data-m="${i}">${MEALS[i]}</button>`).join('')}<button data-a="przen" data-m="w">${cur===today()?'Wczoraj':shift(cur,-1)===today()?'Dziś':'Dzień wcześniej'}</button><button data-a="przen" data-m="j">${jutroN(cur)}: kopia</button>${day(cur).items.filter(i=>i.meal===e.meal).length>grpOf(e).length?'<button class="more" data-a="przC" aria-pressed="false">'+calyN[e.meal]+'</button>':''}</div></div>`;  
const scaled=()=>{const g=num($('#g').value),f=pick.f;return{g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}};
function pv(){if(!$('#pv'))return;const s=scaled(),n=pick.n||1;
  $('#pv').innerHTML=(n>1?`<span class="pn">${n} × ${r(s.g)} g</span>`:'')+mp({p:s.p*n,f:s.f*n,c:s.c*n});$('#pk').textContent=r(s.kcal*n)+' kcal';if(KES)kesG(s.g);
  document.querySelectorAll('[data-a=pmul]').forEach(b=>b.setAttribute('aria-pressed',String(Math.abs(porG(+b.dataset.x)-s.g)<.05)));
  document.querySelectorAll('[data-a=nset]').forEach(b=>b.disabled=n===(b.dataset.n<0?1:50))}  
function addItems(list){okoUcz(list[0].name);const d=day(cur,1);for(const x of list)d.items.push({id:uid(),meal:addMeal,name:x.name,g:x.g,kcal:x.kcal,p:x.p,f:x.f,c:x.c});put('days',cur)}
const posilekNa=(m,L)=>{cur=trwaD();addMeal=m;const d=day(cur,1),n=d.items.length;addItems(L);tab='dieta';return[d,d.items.slice(n).map(i=>i.id)]};  
async function getJSON(url,soft,ms=20000){const c=new AbortController,t=setTimeout(()=>c.abort(),ms);try{const res=await fetch(url,{signal:c.signal});if(soft&&res.status===404)return null;if(!res.ok){const e=new Error('http');e.status=res.status;throw e}return await res.json()}finally{clearTimeout(t)}}

let scan=null;
const loadScript=src=>new Promise((res,rej)=>{const el=document.createElement('script');el.src=src;el.onload=res;el.onerror=()=>{el.remove();rej(new Error('script'))};document.head.appendChild(el)});
async function detector(){
  if('BarcodeDetector' in window){try{if((await BarcodeDetector.getSupportedFormats()).includes('ean_13'))return new BarcodeDetector({formats:FORMATS})}catch(e){}}
  if(!window.BarcodeDetectionAPI){
    await loadScript('vendor/barcode-detector.js');  
    BarcodeDetectionAPI.prepareZXingModule({overrides:{locateFile:(path,prefix)=>path.endsWith('.wasm')?'vendor/'+path:prefix+path}});
  }
  return new BarcodeDetectionAPI.BarcodeDetector({formats:FORMATS});
}
function stopScan(){if(!scan)return;try{scan.stream&&scan.stream.getTracks().forEach(t=>t.stop())}catch(e){}scan=null}
async function startScan(pod){  
  const me=scan={stream:null},say=t=>{const el=$('#scst');if(el&&scan===me)el.textContent=t};
  try{
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('cam');
    me.stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}});
    if(scan!==me){me.stream.getTracks().forEach(t=>t.stop());return}
    const v=$('#cam');v.srcObject=me.stream;await v.play().catch(()=>{});
    say('Ładuję czytnik kodów');
    const det=await detector(),cel=pod?'Nakieruj aparat na kod w drugim telefonie':'Nakieruj aparat na kod kreskowy';say(cel);
    while(scan===me){
      if(v.readyState>=2){let out=[];try{out=await det.detect(v)}catch(e){}
        const hit=!pod&&out.find(x=>/^\d{8,14}$/.test(x.rawValue)),od=!parItem&&!swapItem&&out.find(x=>x.format==='qr_code');if(hit&&scan===me)return lookup(hit.rawValue);
        if(od&&scan===me){try{await podM();const o=await POD.rozbierz(od.rawValue);if(scan===me){drg();return POD.odbior(o)}}catch(e){if(POD)say(e.message)}await new Promise(ok=>setTimeout(ok,900));say(cel)}}
      await new Promise(ok=>setTimeout(ok,180));
    }
  }catch(e){
    if(scan!==me)return;say(pod?(e&&e.message==='script'?'Czytnik kodów się nie załadował.':'Nie mam dostępu do aparatu.')+' Poproś o link i wklej go niżej.':e&&e.message==='script'?'Czytnik kodów się nie załadował. Wpisz cyfry spod kodu.':'Nie mam dostępu do aparatu. Wpisz cyfry spod kodu.');
    const c=$('.cam');if(c)c.hidden=true;stopScan();
  }
}
function kodBezSieci(code,znow){newCode=code;newName='';sheet('Nie znam tego kodu',`<p id="scst">Kodu ${esc(code)} nie ma w telefonie, a internet ${znow?'dalej ':''}nie odpowiada.</p><div class="btns" style="margin-top:14px"><button class="btn" data-a="kodZn" data-c="${esc(code)}">Spróbuj ponownie</button><button class="btn sec2" data-a="newFood" data-k="1">Wpisz ręcznie</button></div>`)}
async function lookup(code,znow){
  stopScan();const st=$('#scst'),c=$('.cam'),inp=$('#code');if(c)c.hidden=true;if(inp)inp.value=code;
  if(st)st.innerHTML='<span class="spin"></span> Szukam produktu '+esc(code);
  try{
    const own=Object.values(S.foods).find(f=>f.code===code);let nm='',f=own?{...own,src:'moje',own:1}:null;
    if(!f){await loadDB8();const d=DB&&DB.kod(code);if(d)f={...d,g:typG(d)}}
    if(!f){const j=await getJSON('https://world.openfoodfacts.org/api/v2/product/'+code+'.json?fields='+OFF_FIELDS,true,10000);f=j&&j.product?offFood({...j.product,code}):null;if(f)f.g=typG(f);else if(j&&j.product)nm=String(j.product.product_name_pl||j.product.product_name||'').trim().slice(0,90)}
    if(f&&!KES)await kesy();
    if(!$('#scst'))return;
    if(f)return portion(f);
    newCode=code;newName=nm;sheet('Nie znam tego kodu',`<p>${nm?`„${esc(nm)}” jest w bazie, ale bez wartości odżywczych.`:`Kodu ${esc(code)} nie ma w bazie.`} Zrób zdjęcie tabeli z etykiety, a przy następnym skanie produkt znajdzie się sam.</p><div style="margin-top:14px">${etyIn('Zrób zdjęcie etykiety')}${etyGal()}</div><div class="btns"><button class="btn sec2" data-a="scan">Skanuj ponownie</button><button class="btn sec2" data-a="newFood" data-k="1">Wpisz ręcznie</button></div>`);
  }catch(e){if(znow)await new Promise(ok=>setTimeout(ok,400));if($('#scst'))kodBezSieci(code,znow)}  
}

let POD=null;const podM=potem(()=>import('./podaj.js?v=1.66.0'),m=>{POD=m;dajU(m)}),zPod=f=>POD?f():void podM().then(f,()=>{}),podZ=t=>/#[Pp]=[^\s#]/.test(t);  
addEventListener('hashchange',()=>{if(podZ(location.hash))zPod(()=>POD.podStart())});
const robione=w=>w.ex.filter(e=>e.sets.some(s=>s.done));
const rutyny=()=>{const k=x=>x.d==null?9:(x.d+6)%7;return Object.values(S.routines).filter(x=>x.ex.length).sort((a,b)=>k(a)-k(b)||(a.o||0)-(b.o||0))};
const podPosl=()=>{const L=kolej(cur).map(i=>[MEALS[i],i]).filter(([,i])=>day(cur).items.some(x=>x.meal===i));return L.length?`<p class="fh" style="margin-top:22px">Ktoś je to samo? Pokaż kod</p><div class="chips">${L.map(([m,i])=>`<button data-a="podajJ" data-m="${i}">${m}</button>`).join('')}</div>`:''};
let npl=null;
const plId=()=>{const e=$('.pll');return e?e.dataset.id:''},klPl=()=>npl||S.routines[plId()];
const klRys=()=>{const p=$('.plb'),x=p?p.scrollLeft:0;klC=true;render();klC=false;const n=$('.plb');if(n)n.scrollLeft=x};
const klZap=x=>{SS.porzadek(x.ex);if(x.id&&S.routines[x.id])put('routines',x.id);klRys()};
const klCofnij=(txt,ids)=>{const st=ids.map(id=>[id,JSON.stringify(S.routines[id])]);return()=>toast(txt,()=>{for(const[id,j]of st){S.routines[id]=JSON.parse(j);put('routines',id)}klI=null;klRys()})};  
const klNowy=n=>{for(const x of Object.values(S.routines)){const e=x.ex.find(e=>same(e.name,n));if(e)return{name:n,sets:e.sets,reps:e.reps}}return{name:n,sets:3,reps:MAIN.test(n)?'5-8':'8-12'}};  
const NAZ=['Push','Pull','Nogi','Góra','Dół','Całe ciało'];
const plNazwa=x=>{const c={g:0,p:0,n:0};for(const e of x.ex){const w=exKod(e.name);if(w.includes('N'))c.n++;else if(w.includes('p'))c.p++;else if(w.includes('g'))c.g++}
  const n=c.n&&(c.g||c.p)?'Całe ciało':c.n?'Nogi':c.g&&c.p?'Góra':c.p?'Pull':c.g?'Push':'Trening',Z=Object.values(S.routines).filter(y=>y.id!==x.id).map(y=>y.name);for(const k of['',' B',' C',' D',' E'])if(!Z.some(y=>same(y,n+k)))return n+k;return n};
const planSh=id=>{const x=S.routines[id];if(!x)return;sheet('Nazwa i dzień',`<input id="rn" data-id="${esc(id)}" value="${esc(x.name)}" maxlength="60" aria-label="Nazwa planu"><div class="chips">${NAZ.map(n=>`<button data-a="plNaz" data-id="${esc(id)}" data-n="${n}" aria-pressed="${x.name===n}">${n}</button>`).join('')}</div><h3 class="fh" style="margin-top:20px">Dzień tygodnia</h3><div class="chips dni">${[1,2,3,4,5,6,0].map(d=>`<button data-a="plDz" data-id="${esc(id)}" data-n="${d}" aria-pressed="${x.d===d}" aria-label="${WDL[d]}">${WD[d]}</button>`).join('')}<button data-a="plDz" data-id="${esc(id)}" data-n="" aria-pressed="${x.d==null}">Bez dnia</button></div><button class="btn ghost wide" style="margin-top:18px" data-a="podaj">${IC.qr}Podaj plan</button><div class="btns"><button class="btn sec2" data-a="delR" data-id="${esc(id)}">Usuń plan</button><button class="btn" data-a="close">Gotowe</button></div>`)};
const klOt=t=>{exE=null;exCz='';sheet(t,`<div id="klw"></div>`+exPick('Dodaj','klWpis')+`<div class="btns sbar" id="klg"></div>`);klStan()};
const klStan=()=>{const x=klPl(),g=$('#klg');if(!g||!x)return;g.innerHTML=klZa!=null?'':`<button class="btn" data-a="klKon"${x.ex.length?'':' disabled'}>${npl?'Dalej':'Gotowe'}${x.ex.length?' · '+pl(x.ex.length,'ćwiczenie','ćwiczenia','ćwiczeń'):''}</button>`;$('#klw').innerHTML=npl&&x.ex.length?`<p class="klw">${x.ex.map(e=>esc(label(e.name))).join(' · ')}</p>`:''};
let klZa=null;  

const zA=x=>(x==='Strong'?'ze ':'z ')+x;  

let sedzCz=0;
function sedzOtw(ei){const w0=active(),e0=w0&&w0.ex[ei];if(sedzCz||$('#sdz')||!w0)return;sedzCz=1;
  try{actx=actx||new(window.AudioContext||window.webkitAudioContext);actx.resume();speechSynthesis.speak(new SpeechSynthesisUtterance(' '))}catch(e){}  
  const byl=new Map,p0=[restEnd,restLen];let ost=null;  
  const gdzie=r=>{const w=active(),c=w&&curS(w),i=w?[w.ex.indexOf(e0),c?c[0]:-1,...w.ex.keys()].find(i=>i>=0&&sedzR(w.ex[i].name)===r&&w.ex[i].sets.some(s=>!s.done&&!byl.has(s))):undefined;return i===undefined?null:{i,e:w.ex[i],n:w.ex[i].sets.findIndex(s=>!s.done&&!byl.has(s))}};
  const kgs=s=>num(s.w)>0?kg(num(s.w))+'\u00a0kg':'',opis=g=>{if(!g)return'';const s=g.e.sets[g.n];return[g.e.name,`seria ${g.n+1} z ${g.e.sets.length}`,kgs(s),num(s.r)?`cel ${s.r}`:''].filter(Boolean).join(' · ')};
  const tekst=()=>{const{g,s,bez,n}=ost,co=`${g.e.name}: ${kgs(s)?kgs(s)+'\u00a0×\u00a0':''}${n}`;return!n?'Nic nie wpisane.':bez?`${co}. Brakuje ciężaru: wpisz go potem i odhacz serię.`:`${co}. Wpisane, seria ${g.n+1} z ${g.e.sets.length}.`};
  calosc(()=>import('./sedzia.js?v=1.66.0')).then(m=>{sedzCz=0;m.sedzia({ac:actx,znam:lsGet('fit.sedz')==='1',naStart(){lsSet('fit.sedz','1')},
    ruchy:[...new Set(w0.ex.map(e=>sedzR(e.name)).filter(Boolean))],celDla:r=>opis(gdzie(r)),teraz(){const w=active(),c=w&&curS(w),e=w&&w.ex.includes(e0)&&e0.sets.some(s=>!s.done)?e0:c&&w.ex[c[0]];return e?sedzR(e.name):null},
    naSerie(n,k){ost=null;const g=gdzie(k.ruch);if(!g)return{tekst:'Wszystkie serie tego ćwiczenia są już zrobione, więc nic nie wpisuję.'};
      const s=g.e.sets[g.n],r0=s.r,bez=noKg(g.e.name,s.w);s.r=String(n);
      if(bez){put('workouts',active().id);render()}else{g.e.okw=num(s.w);render();A.tick({e:String(g.i),s:String(g.n)});if(!s.done){s.r=r0;render();return{tekst:'Tej serii nie dało się wpisać. Popraw ją w treningu.'}}}
      byl.set(s,r0);ost={g,s,bez,n,r0};const d=gdzie(k.ruch),c=curS(active());
      return{tekst:tekst(),wpisane:!bez,przerwa:restFor(g.e.name),nast:d?`Następna: ${opis(d)}. Po prostu zacznij.`:c&&!active().ex[c[0]].sets[c[1]].done&&active().ex[c[0]]!==g.e?`Dalej ${active().ex[c[0]].name}.`:'To była ostatnia seria.'}},
    naZmiane(n){const w=active();if(!ost||!w)return;const{s,bez,r0}=ost;ost.n=n;s.r=n?String(n):r0;if(!bez){s.done=n>0;if(n)s.t??=Date.now();else{delete s.t;selS={x:ost.g.e,s:ost.g.n}}}n?byl.set(s,r0):byl.delete(s);put('workouts',w.id);render();return{tekst:tekst()}},
    naKoniec(){render();nxShow();if(byl.size)toast(`Sędzia: ${pl(byl.size,'seria wpisana','serie wpisane','serii wpisanych')}`,()=>{const w=active();if(!w)return;byl.forEach((r,s)=>{s.done=false;delete s.t;s.r=r});[restEnd,restLen]=p0;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);selS=null;put('workouts',w.id);render()})}})})
    .catch(()=>{sedzCz=0;toast('Sędzia się nie wczytał. Sprawdź internet i spróbuj jeszcze raz')})}

const dietTxt=g=>g.kcal>0?`${g.kcal} kcal · B ${g.p} · T ${g.f} · W ${g.c}`:'Bez celu kalorii'+(g.p>0?` · białko ${g.p} g`:'');  
const hm=t=>{const d=new Date(t);return d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')};
const uwOk=v=>/^https:\/\/claude\.ai\/[\w/-]+$/.test(v),uwAdr=()=>{const v=lsGet('fit.uwagi')||'';return uwOk(v)?v:''};
const uwRow=()=>uwAdr()?`<a class="row uwr" style="color:inherit;text-decoration:none" href="${esc(uwAdr()+'#szlif-'+VER.replace(/\./g,'-')+'-'+tab)}" target="_blank" rel="noopener"><div>Zgłoś uwagę<small>Co się zepsuło albo wkurza</small></div>${IC.go}</a>`:'';
const isNew=()=>!Object.keys(S.workouts).length&&!Object.keys(S.routines).length&&!Object.values(S.days).some(d=>d.items&&d.items.length||d.weight);
const OBG=[['red','Schudnąć'],['utrz','Utrzymać'],['masa','Przybrać']];
const SEXL=[['K','Kobieta'],['M','Mężczyzna'],['X','Średnia z obu']];
const lastW=()=>{const k=Object.keys(S.days).filter(k=>S.days[k].weight).sort().pop();return k?S.days[k].weight:0};
const oddBw=v=>{const k=Object.keys(S.days).filter(k=>k<wDz()&&S.days[k].weight>0).sort().pop(),l=k?S.days[k].weight:0;return v>0&&l&&Math.abs(v-l)>l*.1?l:0};
const askBw=(v,l)=>sheet('Na pewno '+d1(v)+'\u00a0kg?',`<p class="cap" style="padding-left:0">Ostatnio waga wynosiła ${d1(l)}\u00a0kg.</p><div class="btns"><button class="btn sec2" data-a="wagaA" data-v="${v}">Popraw</button><button class="btn" data-a="saveW" data-ok="${v}">Tak, zapisz</button></div>`);
const askW=(e,d,v,mx)=>sheet('Na pewno '+kg(v)+'\u00a0kg?',`<p class="cap" style="padding-left:0">${esc(e.name)}: dotąd najwięcej było ${BWX.test(e.name)?'+':''}${kg(mx)}\u00a0kg.</p><div class="btns"><button class="btn sec2" data-a="tickNo" data-e="${d.e}" data-s="${d.s}">Popraw</button><button class="btn" data-a="tickOk" data-e="${d.e}" data-s="${d.s}"${d.all?' data-all="1"':''}>Tak, zapisz</button></div>`);
let ob=null;  
const trN=()=>{const W=Object.values(S.workouts).filter(w=>w.end&&w.date>shift(today(),-28)).length;return Math.min(6,Math.max(Object.values(S.routines).filter(x=>x.d!=null).length,r(W/4)))};  
const zDni=(n,od='')=>zwyczaj([...Array(n)].map((_,i)=>shift(today(),-1-i)).filter(k=>k>=od&&!day(k).stol).map(k=>tot(day(k).items).kcal));  
const oWzr=()=>ob.goal==='red'&&ob.sex&&ob.w>0&&ob.w<WZOD[ob.sex];  
function calcRead(){const v=id=>{const e=$('#'+id);return e?num(e.value):0};ob.w=r1(v('obw'));ob.h=oWzr()?r(v('obh')):ob.h0||r(v('obh'))}
const obBrak=()=>[!ob.goal&&'cel (np. schudnąć)',!ob.sex&&'płeć',!ob.age&&'wiek',!(ob.w>=30&&ob.w<=400)&&'wagę',oWzr()&&!(ob.h>=100&&ob.h<=250)&&'wzrost'].filter(Boolean);
function obBy(){const y=new Date().getFullYear(),a=y-(ob.by||0);return ob.by&&wiekOf(a)===ob.age&&!(ob.age==='18'&&a<19)?ob.by:y-WIEK.find(x=>x[0]===ob.age)[2]}  
function calcRes(){const z=ob.z;if(ob.age==='17')return{blocked:'ponizej18'};if(ob.preg&&ob.sex!=='M')return{blocked:'ciaza'};if(obBrak().length)return{blocked:'brakprofilu'};
  const wz=ob.h>=100&&ob.h<=250,P=fromProf({goal:ob.goal,sex:ob.sex,by:obBy(),h:wz?ob.h:0,act:ob.act,tr:ob.tr,k:z?1:ob.k},ob.w,new Date().getFullYear()),o=plan(P),e=z&&zTygodnia(o.est,z),k=e?+(e/o.tdeeF).toFixed(3):P.k,x=e?plan({...P,k}):o;
  return{...x,k,wl:!!e,notes:x.notes.filter(n=>wz||!n.startsWith('bmi'))}}
function calcUpd(){calcRead();const o=calcRes(),bl=o.blocked,nie=bl==='ponizej18'||bl==='ciaza',z=ob.z,b=obBrak();if(!$('#obt'))return;
  $('#obhb').hidden=!oWzr();for(const id of['obw','obh'])$('#'+id).placeholder=nbStart(id);  
  $('#obk').hidden=!!bl&&!ob.own;$('#obs').hidden=!bl||nie||!!ob.own;$('#obz').textContent=nie?'Zapisz bez celu':'Zapisz';if(!ob.own)$('#sk').value=bl?'':o.kcal;
  const pas=bl||ob.own||o.wl||o.k!==1?0:bandPocz(o.kcal,o.floor),bia=bl?'':` Białko ${o.p[0]}–${o.p[1]} g.`,L=nie?[bl==='ciaza'?TXT.ciaza:TXT.ponizej18]:ob.own?['Twoja liczba.']:bl?[]:
    [(!pas||!z||!z.ile?'':z.dosc?`Jesz średnio ${r(z.sr/10)*10} kcal. To za mało na cel, więc liczymy ze wzoru. `:`Za mało wpisów, żeby liczyć z nich cel: ${z.ile} z 7 pełnych dni. `)+(o.wl?`Z Twoich wpisów: średnio ${r(z.sr/10)*10} kcal dziennie.`:pas?`Na początek dobrze jest między ${pas[0]} a ${pas[1]}.`:'Policzone z Twojej wagi i wpisów.')+bia,...o.notes.map(n=>NOTE[n])];
  if(!nie&&(!bl||ob.own)){if(ob.goal==='red')L.push(TXT.red);L.push(TXT.dla)}$('#obt').innerHTML=L.map(x=>`<p class="cap">${x}</p>`).join('')}
const NB={kk:{st:50,min:10,max:5000,snap:1},obh:{st:1,min:100,max:250},obw:{st:.5,min:30,max:400,dec:1,snap:1},wt:{st:.1,min:20,max:400,dec:1},sk:{st:50,min:0,max:9950,snap:1},sp:{st:5,min:0,max:995,snap:1},
 pod:{st:10,min:10,max:300,snap:1},g:{st:gst,min:1,max:5000,snap:1,dec:1},eg:{st:gst,min:1,max:5000,snap:1,dec:1},ek:{st:1,min:0,max:LIM.k100},ef:{st:.1,min:0,max:100,dec:1},ec:{st:.1,min:0,max:100,dec:1},ep:{st:.1,min:0,max:100,dec:1},cmin:{st:5,min:5,max:600,snap:1},cdist:{get st(){return ctype==='Basen'?50:.5},get dec(){return ctype!=='Basen'},min:0,get max(){return ctype==='Basen'?30000:500},snap:1}};
const nbSt=(c,v)=>typeof c.st==='function'?c.st(v):c.st;
const DEFW={K:65,M:80,X:72},MAC0={sk:2000,sp:100};
const nbFmt=(id,v)=>id==='g'||id==='eg'?gf(v):NB[id].dec?d1(v):String(r(v));
const nbStart=id=>id==='wt'?wRef()||75:id==='obh'?SRWZ[ob&&ob.sex||'X']:id==='obw'?lastW()||DEFW[ob&&ob.sex||'X']:id==='g'?pick.f.g||100:id==='pod'?100:id==='cmin'?45:id==='cdist'?cLast()||(ctype==='Basen'?1000:5):MAC0[id]||0;  
const nbx=(id,v,lab,unit,w,ph)=>`<div class="nb"><button class="ib" data-a="nstep" data-t="${id}" data-n="-1" data-rep="1" aria-label="${lab}: mniej">${IC.mi}</button><span class="nbv" style="--w:${w}ch"><input id="${id}" inputmode="${NB[id].dec?'decimal':'numeric'}" autocomplete="off" value="${esc(v)}"${ph?` placeholder="${ph}"`:''}${id==='wt'?' aria-label="Waga dziś w kg"':id==='sk'?' aria-label="Cel w kcal dziennie"':id==='pod'?' aria-label="Moja porcja w procentach"':''}><i>${unit}</i>${pasN('nb',`data-t="${id}" data-l="${lab}" data-u="${unit}"`)}</span><button class="ib" data-a="nstep" data-t="${id}" data-n="1" data-rep="1" aria-label="${lab}: więcej">${IC.plus}</button></div>`;
function celMT(){const t=$('#zpt');if(!t)return;const g=S.settings,k=r(num($('#sk').value)),ten=k===g.kcal,na=ten&&celStan().band,[a,b]=na||ten&&g.band||bandOf(k),pr=g.pr&&r(num($('#sp').value))===g.p?g.pr:0;
  t.innerHTML=k>=800?`<p class="cap">${k<1200?KLOW:(na?`Na początek dobrze jest między ${a} a ${b}.`:`W celu od ${a} do ${b} kcal.`)+(pr?` Białko ${pr[0]}–${pr[1]} g.`:'')}</p>`:''}
function nbSync(el){brud=1;const id=el.id;if(id==='sk'||id==='sp')celMT();if(id==='g')pv();if(id==='pod')POD.podPv();if(id==='eg'||ETY.some(q=>q[0]===id))etyUpd(id);if(id==='cdist')document.querySelectorAll('[data-a=cdSet]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===num(el.value))));
  if(ob&&(id==='obw'||id==='obh'))calcUpd();if(ob&&id==='sk'){ob.own=num(el.value)>0;calcUpd()}}
const pasH=()=>lsGet('fit.zpr')||lsGet('fit.pas')==='9'?'':'<p class="cap zpr">Przesuń liczbę palcem w bok albo stuknij i wpisz.</p>',pasZn=()=>{lsSet('fit.zpr','1');document.querySelectorAll('.zpr').forEach(e=>e.remove())};  
const cLast=()=>{const w=cardios().filter(w=>w.name===ctype&&w.m>0).sort((a,b)=>b.start-a.start)[0];return w?ctype==='Basen'?r(w.m):r1(w.m/1000):0};
const cBody=()=>{const b=ctype==='Basen',u=b?'m':'km',n=b?'Metry':'Kilometry',l=cLast();
  return`<div class="mr" style="margin-top:12px"><div class="mrr"><label for="cmin">Minuty</label>${nbx('cmin',cPrev(ctype),'Minuty','min',3.4)}</div><div class="mrr"><label for="cdist" id="cdl">${n}</label>${nbx('cdist','',n,u,4.4,'brak')}</div></div><div class="chips">${[...new Set([l,...(b?[500,1000,1500,2000]:[3,5,10])])].filter(Boolean).map(x=>`<button data-a="cdSet" data-v="${x}" aria-pressed="false">${x===l?'ostatnio ':''}${nbFmt('cdist',x)}\u00a0${u}</button>`).join('')}</div>`};
let exE=null;  
const CZ=[['','Wszystkie'],['K','Klatka'],['P','Plecy'],['N','Nogi'],['B','Barki'],['R','Ręce'],['Z','Brzuch']];let exCz='';  
const exH=()=>Object.values(S.workouts).filter(x=>x.end&&!x.kind).sort((a,b)=>b.start-a.start).flatMap(x=>x.ex.map(e=>e.name));  
const zamN=(n,ex)=>{const H=exH(),al=alts(n),g=(partie(n)||{}).g,jest=new Set(ex.map(e=>nz(e.name))),m=new Map;for(const x of[...H.filter(x=>al.some(a=>same(a,x))),...al,...H.filter(x=>g&&(partie(x)||{}).g===g)]){const k=nz(x);if(!jest.has(k)&&!m.has(k))m.set(k,x)}return[...m.values()].slice(0,3)};
let exDo='';const exList=()=>{const ew=exDo==='ewWpis',w=ew?PT.E:active()||{id:'',ex:(klPl()||{ex:[]}).ex},cz=exCz,q=(($('#xn')||{}).value||'').trim(),on=new Set(w.ex.map(e=>nz(e.name))),uniq=L=>{const m=new Map;for(const n of L){const k=nz(n);if(!on.has(k)&&!m.has(k))m.set(k,n)}return[...m.values()]};
  const H=uniq(exH()),L=uniq([...H,...EXLIB]),B=L.slice(H.length),cg=n=>exKod(n)[0]||'';
  const row=(n,t)=>{const l=lastSets(n,w.id),b=l&&l.reduce((a,x)=>num(x.w)>num(a.w)||num(x.w)===num(a.w)&&num(x.r)>num(a.r)?x:a);return`<button class="row" data-a="${ew?'ewWez':exDo==='ssWpis'?'ssWez':active()?'exQuick':'klPick'}" data-n="${esc(n)}"${exE&&active()?` data-e="${w.ex.indexOf(exE)}"`:''}><div>${esc(n)}${t||b?`<small>${[t,b?'ostatnio '+tg(n,num(b.w),esc(b.r)):''].filter(Boolean).join(' · ')}</small>`:''}</div>${IC.go}</button>`};
  const kar=(h,L,w='')=>L.length?`${h?`<h3 class="fh">${h}</h3>`:''}<div class="card">${L.map(x=>row(...[].concat(x))).join('')}${w}</div>`:'';
  if(q){const O=szukajCw(q,L,H.length).slice(0,12);return O.length?kar('',O):`<p class="cap" style="padding-left:0">Nie ma na liście. Dodaj pod własną nazwą.</p>`}
  if(cz){const w=n=>exKod(n).includes(cz),P=PARTIE.filter(p=>p[2]===cz),b=B.filter(w);return kar('',H.filter(w))+(P.length<2?kar(H.some(w)?'Inne':'',b):P.map(([k,n])=>kar(n,b.filter(x=>(partie(x)||{}).g===k))).join('')+kar('Inne',b.filter(x=>!P.some(p=>p[0]===(partie(x)||{}).g))))}
  const al=exE?alts(exE.name):[],g=exE&&(partie(exE.name)||{}).g,pod=n=>al.some(a=>same(a,n)),ta=n=>!!g&&(partie(n)||{}).g===g,Z=exE?uniq([...H.filter(n=>pod(n)||ta(n)),...al,...(al.length?[]:EXLIB.filter(ta).slice(0,8))]).slice(0,12):[],W=new Set(Z);
  return kar('',Z.map(n=>[n,pod(n)?'podobne':'ta sama partia']))+kar(Z.length?'Robione':'',H.filter(n=>!W.has(n)).slice(0,8))+
    CZ.slice(1).map(([k,t])=>{const b=B.filter(n=>cg(n)===k&&!W.has(n));return kar(t,b.slice(0,3),b.length>3?`<button class="row addrow" data-a="exCzS" data-k="${k}" aria-label="Więcej: ${t} (${b.length-3})">Więcej (${b.length-3})</button>`:'')}).join('')};
const exCzH=()=>`<div class="czs" id="xcz">${CZ.map(([k,t])=>`<button data-a="exCzS" data-k="${k}" aria-pressed="${exCz===k}">${t}</button>`).join('')}</div>`;
const exCzU=k=>{exCz=k;const s=$('#xcz'),x=s.scrollLeft;s.outerHTML=exCzH();$('#xcz').scrollLeft=k?x:0};
const rosnie=t=>{if(CSS.supports('field-sizing','content'))return;t.style.height='0';t.style.height=t.scrollHeight+t.offsetHeight-t.clientHeight+'px'};
const obcy=(t,a,b)=>`<div class="card"><div class="empty">${t}</div></div><div class="btns sbar"><button class="btn" data-a="${a}">${b}</button></div>`;
const potemH=(co,t)=>`<span class="ptm">Potem ${co}${t?': '+esc(t):''}</span>`;  
const tzCisza=()=>{if($('#tzl .zpx'))TZ.cisza($('#tzq').value)};  
let tzW=null,tzT='',tzN=null,tzJe='',tzDn='';const tzRys=zyje=>{let v=tzT=$('#tzq').value;if(!ROZ){rozum().then(()=>{if($('#tzq'))tzRys(zyje)},()=>{});return null}tzJe=tzDn='';if(!v.trim())tzN=null;if(saNotatki(v)){tzT='';if(!dalejN(v,1)){$('#tzq').value='';toast(JUZN)}return null}const M=TZ.mieszane(v,oJedz);if(M){tzJe=M.jedz;v=M.tr}const D=!M&&!tzN&&TZ.dniT(v);if(D){v=D.shift();tzDn=D.join('\n')}const o=v.trim()?(tzW=TZ.nowy(v,trSel),TZ.lista(tzW,v)):null,pot=(M?potemH('jedzenie',M.jedz):D?potemH('trening',tzDn):'')+(o&&(+lsGet('fit.mow')||0)<3?TZ.podpP(o):'');if(zyje&&o){const n=document.createElement('div');n.innerHTML=TZ.rysuj(o,pot);const N=[...n.querySelectorAll('.zpx>.row,.tr-uw,[data-a=tzNowy]')];$('#tzl').querySelectorAll('.zpx>.row,.tr-uw,[data-a=tzNowy]').forEach((e,i)=>{e.innerHTML=N[i].innerHTML;e.disabled=N[i].disabled});return o}$('#tzl').innerHTML=o?TZ.rysuj(o,pot):jedz(v)?obcy('To brzmi jak jedzenie.','mowJe','Dodaj w diecie'):v.trim().length>12?'<p class="cap" style="padding-left:0">Jeszcze nic nie rozumiem. Potrzebne są ćwiczenie, serie i ciężar.</p>':!v&&notO()?'<div class="btns"><button class="btn sec2" data-a="kuchW">Podyktowane</button></div>':'';return o};  
const tzMowi=()=>{const q=$('#tzq');if(!q)return;tzT=q.value;if(poczeka(tzMowi))return;tzRys();const L=$('#tzl');if(!L)return;L.classList.add('trwa');clearTimeout(mowZ);mowZ=setTimeout(()=>{mowZ=0;L.classList.remove('trwa');tzCisza();pewne('#tzl','tzNowy')},700)};
const exPick=(b,d)=>(exDo=d,`${exCzH()}<input id="xn" placeholder="Szukaj albo wpisz własne" aria-label="Nazwa ćwiczenia" autocomplete="off" autocorrect="off" enterkeyhint="done"><div id="xl" style="margin-top:12px">${exList()}</div><button class="btn wide" style="margin-top:12px" id="xb" hidden data-a="${d}"${exE&&active()?` data-e="${active().ex.indexOf(exE)}"`:''}>${b}</button>`);
let ssE=null;const ssL=()=>((ssE!=null?active():klPl())||{}).ex,ssI=()=>ssE??klI;  
const ssZap=(f,t)=>{if(ssE!=null){const w=active(),b=JSON.stringify(w.ex),x=w.ex[ssE],i=x.sets.findIndex(s=>!s.done);f();selS=i<0?null:{x,s:i};put('workouts',w.id);close();render();nxShow();return toast(t,()=>{const x=active();if(!x||x.id!==w.id)return;x.ex=JSON.parse(b);selS=null;put('workouts',x.id);render()})}
  const x=klPl(),e=x.ex[klI],c=klCofnij(t,[x.id]);f();klI=x.ex.indexOf(e);close();klZap(x);c()};
const ewZm=i=>{const s=PT.wpisz(i.dataset.ew,i.value.trim().replace(',','.')),r=i.closest('.set');if(s&&r){r.classList.toggle('done',!!s.done);r.querySelector('.ok').setAttribute('aria-pressed',!!s.done)}};  
const wNaz=()=>wDz()===today()?'Waga dziś':'Waga, '+dzienN(wDz()).toLowerCase();
const wBox=(tw,lw)=>`<div class="wst">${nbx('wt',tw?d1(tw):lw?d1(lw):'',wNaz(),'kg',4.4,'kg')}<p class="cap" style="text-align:center;padding:4px 0 10px">${tw?wDz()===today()?'Dzisiejsza jest już zapisana.':'Już zapisana.':lw?'Ostatnia waga':''}${wagi().length<2?`${tw?' ':lw?'. ':''}Wykres po drugim ważeniu.`:''}</p><button class="btn wide" data-a="saveW">Zapisz wagę</button></div>`;
const chip=(k,v,t)=>`<button data-a="obSet" data-k="${k}" data-v="${v}" aria-pressed="${String(ob[k])===String(v)}"${/[a-ząćęłńóśźż]/i.test(t)?'':` aria-label="${t} lat"`}>${t}</button>`;
const A={
  skan(d){const k=d&&d.k||(parItem||swapItem?'kod':lsGet('fit.skan')||'kod');if(k==='kod')return A.scan();
    if(k==='etykieta'){newCode='';newName='';return sheet('Skanuj',skanTab(k)+etyIn('Zrób zdjęcie etykiety')+etyGal()+`<p class="cap" style="padding-left:0">${lsGet('fit.ocr')?'Ostatnio czytanie zdjęcia zostało przerwane. Jeśli to się powtórzy, wpisz liczby ręcznie. ':''}${etyRada} Zdjęcie zostaje w telefonie.<span id="prm"></span></p><button class="btn sec2 wide" data-a="newFood" data-k="1">Wpisz ręcznie</button>`),pobranie()}
    lsSet('fit.skan',k);loadDB();const n=par?par.L.length:0;
    sheet('Skanuj',`${skanTab('paragon')}${n?`<button class="btn wide" style="margin-bottom:10px" data-a="parBack">Wróć do sprawdzania (${n})</button>`:''}<div id="prl"><label class="btn wide" for="prf" data-a="parFoto" style="margin:0 0 8px;font-size:17px;cursor:pointer">Zrób albo wybierz zdjęcie</label></div><input id="prf" type="file" accept="image/*" hidden><div id="prw"><button class="btn sec2 wide" data-a="parPaste">Wklej tekst z paragonu</button></div><div id="prbox"></div><div class="pfo" id="prf2" hidden></div><p class="cap" id="prst" role="status" style="padding-left:0">${lsGet('fit.ocr')?'Ostatnio czytanie zdjęcia zostało przerwane. Jeśli to się powtórzy, wklej tekst z paragonu.':''}</p><p class="cap" style="padding-left:0">Paragon albo zrzut ekranu zamówienia. Zdjęcie zostaje w telefonie.<span id="prm"></span></p><details class="cap" style="padding-left:0"><summary>Jak skopiować tekst ze zdjęcia</summary>Otwórz zdjęcie paragonu w Zdjęciach, przytrzymaj palec na tekście, zaznacz całość i stuknij Kopiuj. Potem wróć tu i wklej.</details>`);
    pobranie()},
  parFoto(){aparat().then(()=>przygotuj()).catch(()=>{})},  
  parBack(){if(par)parShow(0)},
  async parPaste(){let t='';try{t=await navigator.clipboard.readText()}catch(e){}
    if(!$('#prbox'))return;if(t&&await parRead(t))return;
    $('#prbox').innerHTML=`<label for="prt">Wklej tutaj tekst z paragonu</label><textarea id="prt"></textarea><button class="btn wide" style="margin-top:8px" data-a="parGo">Czytaj</button>`;
    $('#prst').textContent=t?'W skopiowanym tekście nie widzę produktów.':'';pisz($('#prt'))},
  async parGo(){const t=$('#prt').value.trim();if(!t)return toast('Najpierw wklej tekst');if(!await parRead(t)&&$('#prst'))$('#prst').textContent='Nie widzę tu nazw produktów. Zaznacz na zdjęciu cały paragon i skopiuj jeszcze raz.'},
  parOpen(d){const i=+d.i,o=par.open;par.open=o===i?-1:i;if(o>=0&&o!==i)parDraw(o);parDraw(i);gone()},
  parSet(d){const l=par.L[+d.i];const bylo=parZost();l.c=+d.j;l.ruszone=1;drg();parDraw(+d.i);const el=$('#pr'+d.i);el.classList.add('teraz');
    if(bylo&&!parZost()){const b=$('#parok');b.classList.remove('bum');b.offsetWidth;b.classList.add('bum')}},
  parFind(d){const i=+d.i;par.y=$('#sheet').scrollTop;const n=par.L[i].n;A.add({m:addMeal});parItem={i};$('#sheet .top h2').textContent='Z paragonu: '+n;$('#sheet [data-a=newFood]').insertAdjacentHTML('afterend','<button data-a="parBack2">Wróć do paragonu</button>');onlyKod();flist();pisz($('#q'))},
  parBack2(){parItem=null;parShow(par&&par.y||0)},
  parPom(){par.pom=!par.pom;parShow();gone()},
  async parAdd(){const was=par;if(!was||!parIle())return;try{await aparat()}catch(e){return}  
    if(par!==was)return;const b={...S.bought},m={...S.par},n=dodajKupione(par.L,par.d);persist();par=null;drg();A.add({m:addMeal});wpadaj($('#fl .card'),'.row');
    toast('Dodano do kupionych: '+pl(n,'produkt','produkty','produktów'),()=>{S.bought=b;S.par=m;persist();par=was;parShow(0)})},
  kupAll(){kupAll=1;flist()},
  kupDel(){const k=kid(pick.f.name),x=S.bought[k];if(!x)return;S.bought[k]={...x,off:1};put('bought',k);A.add({m:addMeal});toast('Usunięto z kupionych: '+x.name,()=>{S.bought[k]=x;put('bought',k);if($('#fl'))flist()})},
  dkSel(d,el){if(dwaZ(d.k))return;const x=($('.plb')||{}).scrollLeft||0,z=el.getAttribute('aria-pressed')==='true';if(d.k==='waga')lsSet('fit.wagZ',z?today():'');
    dkS=z?'':d.k;dkI=/^m/.test(dkS)?ileM(+d.k[1]):0;render();zakl(x,el);const b=$('.dk [aria-pressed=true]');if(b)b.scrollIntoView({inline:'nearest',block:'nearest'})},
  kal(){kalS()},
  tydz(d){return liczby().then(()=>sheet('Tydzień',tydzHtml(d&&d.k,IC.l)),()=>{})},  
  idz(d){close();cur=d.k;$('#toast').classList.remove('on');dkS=dkS&&null;tab='dieta';render();scrollTo(0,0)},
  tab(d){if(tab!==d.t){trSel=trZw=dkS=null;$('#toast').classList.remove('on')}else if(d.t==='dieta'&&cur!==today())cur=trwaD();tab=d.t;render();scrollTo(0,0)},
  day(d){dkS=dkS&&null;$('#toast').classList.remove('on');cur=shift(cur,+d.n);render()},  
  close(d,el){if(el&&el.closest('.top')){if(doEW())return;if($('#tzq')){const N=tzN,t=tzT,ts0=S.settings.kuchT;tzT='';tzN=null;TZ&&TZ.czysc();if(N){S.settings.kuchT=N.ts;put('settings','main');close();return toast('Pominięty trening z notatek',()=>{S.settings.kuchT=ts0||'';put('settings','main');A.tzMow({...N,t})})}}if($('#sheet.mow'))mowP.t=''}zamkn()},  
  today(){dkS=null;cur=today();tab='dieta';render()},  
  add(d,el){addMeal=+d.m;newCode='';swapItem=null;parItem=null;kupAll=0;oncand=[];if(kaKl!==kaK())KA=null;if(!d.keep){adl=[];oko=null}loadDB();rozgrzej();sheet(MEALS[addMeal],`<input id="q" type="search" enterkeyhint="search" placeholder="Szukaj albo powiedz cały posiłek" aria-label="Szukaj produktu" autocomplete="off"><div class="btns" style="margin:10px 0"><button class="btn sec2" data-a="skan">Skanuj</button><button class="btn sec2" data-a="newFood">Własny produkt</button>${notO()?'<button class="btn sec2" data-a="kuchW">Podyktowane</button>':''}</div><div id="fl"></div><div id="on" style="margin-top:10px"></div>`,mpo());$('#q').addEventListener('paste',e=>{const t=(e.clipboardData?.getData('text/plain')||'').trim(),q=e.target,b=q.value.trim();if(!/\n/.test(t)||swapItem||parItem)return;  
      e.preventDefault();A.mow({m:addMeal,t:(b?b+'\n':'')+t})});flist();if(el&&!$('#fl .tpk')&&!cand.some(f=>f.cm||f.fav||f.src==='kupione'))pisz($('#q'))},  
  okoS(d){okoM=+d.m;aparat().then(()=>OKO.przygotuj()).catch(()=>{})},  
  mow(d){A.add({m:d.m});const q=$('#q'),t=document.createElement('textarea'),n=+lsGet('fit.mow')||0;t.id='q';t.className='mwq';t.rows=2;t.autocomplete='off';t.enterKeyHint='done';t.placeholder=przyk('q');t.setAttribute('aria-label','Powiedz, co było');
    $('#sheet').className='mow';$('#sheet .btns').remove();if(d.dz){const h=$('#sheet h2');h.dataset.t=h.textContent='Dziś, '+MEALS[addMeal].toLowerCase()}q.replaceWith(t);if(n<3)t.insertAdjacentHTML('afterend','<p class="mwh">Stuknij mikrofon na klawiaturze i mów</p>');t.value=d.t||(mowP.n===ileW()&&Date.now()-mowP.at<6e5?mowP.t:'');if(t.value){rosnie(t);kiedy()}if(!d.t)pisz(t)},
  async pick(d,el){const f=(d.o?oncand:cand)[+d.i],q=$('#q');if(!f)return;if(!d.o&&f.kc)return A.quick(d,el);if(!KES){await kesy();if(q&&!q.isConnected)return}portion({...f});if(pick)pick.q=q&&q.value},  
  quick(d,el){const f=cand[+d.i];if(!f)return;if(parItem)return parPick(f);if(swapItem)return doSwap(swapItem,f);const g=f.kc?0:f.g||100,dd=day(cur,1),il=f.kc?r(f.kcal)+' kcal':gf(g)+' g';  
    addItems([f.kc?{name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c}:{name:f.name,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}]);const it=dd.items[dd.items.length-1];render();adl=[it.id,...adl];
    drg();const q=$('#q');if(q&&q.value){q.dataset.b=q.value;q.value='';pisz(q);flist();gone();const sq=q.dataset.b;toast('Dodano: '+f.name+', '+il,()=>{const ix=dd.items.indexOf(it);if(ix>=0){okoW&&okoW();dd.items.splice(ix,1);put('days',dd.id);render();if($('#fl'))flist()}});return piecP([it],sq)}  
    if(el.nextElementSibling)el.nextElementSibling.remove();el.outerHTML=pas('g',gf(g),'g',`data-id="${esc(it.id)}"`);el=document.querySelector(`#fl pas-n[data-id="${it.id}"]`);el.classList.add('nowe');  
    toast('Dodano: '+f.name+', '+gf(g)+' g',()=>{const ix=dd.items.indexOf(it);if(ix>=0){okoW&&okoW();dd.items.splice(ix,1);put('days',dd.id);render()}
      if(el&&el.isConnected){flPod(el,g,f.kcal*g/100);el.outerHTML=`<button class="ib qadd" data-a="quick" data-i="${d.i}" aria-label="Dodaj od razu ${r(g)} g">${IC.plus}</button>${drgIn()}`}});piecP([it])},
  kcDod(d,el){const p=$('#kin');if(!d.v&&wrong([[p,'kalorie',5000]]))return;const v=d.v||r(num(p.value));if(!(v>=30))return toast('Podaj kalorie');if(!ROZ)return void rozum().then(()=>A.kcDod({v},el));
    const f=samoK(rawQ(poleQ())+' '+v+' kcal');if(!f)return;cand=[f];A.quick({i:0},el)},  
  kcInna(d,el){el.parentNode.innerHTML='<input id="kin" inputmode="numeric" autocomplete="off" aria-label="Kalorie" placeholder="kcal"><button data-a="kcDod">Dodaj</button>';pisz($('#kin'));gone()},  
  zdDel(d){const[x]=zd.splice(+d.j,1),L=zd;if(x&&x.kl)zdPam(x);if(x&&x.dop){const u=x.dop.co?uczN(0,0,x.dop):uczT([[x.dop,0]]);toast({m:'Masła już nie dopiszę',o:'Oleju już nie dopiszę',k:'Do kawy już tego nie dopiszę',h:'Do herbaty już tego nie dopiszę'}[x.dop.r],()=>{u();if(zd===L&&$('#zdl')){L.splice(+d.j,0,x);if(zdZm&&x.kl)zdZm.W.delete(x.kl.join('|'));zdRys()}})}gone();if(zd.some(x=>!x.brak))zdRys();else{$('#q').value='';flist()}},
  zdZw(d){const x=zd[+d.j],b=x&&x.zwA;if(!b)return;const g=gd(x),a=zd.filter(y=>y.zw&&gd(y)===g).map(y=>({...y,zwA:null})),n=b.map((y,i)=>({...y,k:x.k,zwA:i?null:a}));for(let i=zd.length-1;i>=0;i--)if(zd[i].zw&&gd(zd[i])===g)zd.splice(i,1);zd.splice(+d.j,0,...n);zdRys()},  
  zdNa(d){const n=+d.n;if(n>1&&!zd.prz)lsSet('fit.osob',n);zdOs(d.q,n);zdPam(0,d.q);zdRys()},
  zdAlt(d){const x=zd[+d.j],a=x&&x.alt[+d.i];if(!a)return;const{name,g,n,kcal,p,f,c}=x;Object.assign(x,{byl:[{name,g,n,kcal,p,f,c},...(x.byl||[]).filter(b=>b.name!==a.name)],name:a.name,g:zd.gar&&x.il||x.ch?x.g:a.g||x.g,n:a.g?a.n||n:n,kcal:a.kcal,p:a.p,f:a.f,c:a.c,sure:true,inn:0,gp:0,pw:1});zdRys()},
  zdIl(d){zdG(d.j,+d.v);zdRys()},
  zdIn(d){const x=zd[+d.j];if(!x)return;x.inn=x.sure&&x.inn?0:1;if(x.inn)x.alt=zdInne(x);if(x.inn&&!x.alt.length){x.inn=0;return toast('Nie znam nic podobnego. Usuń i powiedz inaczej')}zdRys()},  
  zdBr(d){zd[+d.j].otw=1;zdRys()},
  zdKc(d){const x=zd[+d.j],m=x.meal??addMeal,k=samoK(x.txt+' '+d.v+' kcal',m);if(!k)return;zd[+d.j]={...k,meal:m,k:x.k,g:100,sure:true,pw:1,kl:x.kl,txt:x.txt};zdRys()},  
  popNowe(){popNie=rawQ(poleQ());flist()},
  popZap(){if(!popW)return;if(popW.tak){popW=null;return close()}const{ids,na,stara}=popW,d=day(cur,1),byly=d.items,i=byly.findIndex(x=>ids.includes(x.id));popW=null;if(i<0)return flist();  
    const L=byly.filter(x=>!ids.includes(x.id)),{mj,g,name}=byly[i],um=na&&na.name===name&&ids.length===1&&na.g?uczM([[name,mj,g,na.g]]):()=>{};if(na)L.splice(byly.slice(0,i).filter(x=>!ids.includes(x.id)).length,0,{id:uid(),...na,...mj&&na.name===name&&ids.length===1?{mj}:{}});d.items=L;put('days',d.id);close();render();
    toast((na?'Poprawiono: ':'Usunięto: ')+short(na?na.name:stara.name),()=>{day(d.id,1).items=byly;put('days',d.id);um();render()})},  
  zdAdd(){const pot=zdPot;if(mowZ){if(!zd.prz&&bezU(mowJ())!==mowL)return flist();clearTimeout(mowZ);mowZ=0}if($('#sheet.mow')){lsSet('fit.mow',String((+lsGet('fit.mow')||0)+1));przDalej('q')}const L=zd.filter(x=>!x.brak),za=L.find(x=>!(x.g>0&&x.g<=LIM.g));if(za)return toast(`Popraw liczbę: ${short(za.name)} od 0 do ${LIM.g}\u00a0g`);const o=[],dni=new Set,um=uczM(L.filter(x=>x.gp&&!x.dop).map(x=>[x.name,miaraZ(x),x.gp,x.g])),ut=uczT(L.filter(x=>x.gp&&x.dop&&!x.dop.co).map(x=>[x.dop,x.g]),L,zd.raw||''),un=uczN(L,zd.raw||'');for(const x of L){const k=x.k||cur,dd=day(k,1),n=x.n>1&&x.n%1===0&&!x.ch?x.n:1,g=x.g/n,mj=miaraZ(x);for(let j=0;j<n;j++){const i={id:uid(),meal:x.meal??addMeal,name:x.name,...x.kc?{}:{g},...x.gr||x.cz<1?{gar:nazwaGarnka((zd.gar&&zd.gar[x.q]||{}).t||'')||1}:x.i&&x.i.gar?{gar:x.i.gar}:{},...mj?{mj:[mj[0],mj[1]/n]}:{},kcal:x.kcal*g/100,p:x.p*g/100,f:x.f*g/100,c:x.c*g/100};if(x.il)swoja('g|'+i.id);o.push(i);dd.items.push(i)}dni.add(k)}
    const ds1=S.settings.ds===undefined&&o.some(i=>i.meal===4);if(ds1){S.settings.ds=1;put('settings','main')}  
    for(const k of dni)put('days',k);const[k1]=dni,raw=zd.raw||'',ts0=S.settings.kuch,ts=zd.ts,not=zd.not;if(ts){S.settings.kuch=ts;put('settings','main')}zd=null;close();render();if(not)dalejN(not);else if(pot)A.tzMow({t:pot});toast((dni.size<2&&k1!==cur?dzienN(k1)[0].toUpperCase()+dzienN(k1).slice(1)+': dodano ':'Dodano: ')+pl(L.length,'produkt','produkty','produktów'),()=>{for(const k of dni){const dd=day(k,1);dd.items=dd.items.filter(i=>!o.includes(i));put('days',k)}um();ut();un();if(ds1){delete S.settings.ds;put('settings','main')}if(ts){S.settings.kuch=ts0||'';put('settings','main')}render()});if(!ts&&k1===trwaD())piecP(o,raw)},
  async slady(){let t='';try{t=await navigator.clipboard.readText()}catch(e){return toast('Nie wkleiło się. Stuknij jeszcze raz i wybierz „Wklej”')}try{await sladow()}catch(e){return}if(!saSlady(t))return toast('Najpierw skopiuj całą notatkę „Ślady”');await Promise.all([loadDB(),rozum()]);KA=null;if(!S.settings.slad){S.settings.slad={r:{},ok:[]};put('settings','main');render()}const w=sladOtw(t);if(w!==true)toast(w)},
  async kuchW(){let t='';try{t=await navigator.clipboard.readText();await Promise.all([sladow(),rozum()]);t=bezSladow(t)}catch(e){return toast('Nie wkleiło się. Stuknij jeszcze raz i wybierz „Wklej”')}if(!saNotatki(t))return toast('Nie ma czego wkleić. Powiedz coś do skrótu Szlif');const q=$('#q');if(!q||!zNot(t).jedz.length){if(dalejN(t,!q))return;if(!q)return toast(JUZN)}q.value=t;flist()},
  notTr(){dalejN($('#q').value,1)},
  fav(d,el){const f=pick&&pick.f;if(!f)return;gone();const on=!isFav(f.name),id=favId(f.name);
    if(on&&pick.ulu){S.favs[id]=pick.ulu;put('favs',id)}else{pick.ulu=on?null:S.favs[id];setFav(f,on,num(($('#g')||{}).value)||f.g||100)}
    el.setAttribute('aria-pressed',String(on));el.setAttribute('aria-label',on?'Usuń z ulubionych':'Dodaj do ulubionych');render()},  
  prepDel(){const m={...(S.settings.prep||{})};delete m[nz(pick.f.name)];S.settings.prep=m;put('settings','main');render();portion(pick.f,pick.edit,pick.n);prepShow()},
  pmul(d){$('#g').value=gf(pick.por*d.x);drg();pv()},
  kesD(){kesD()},kesT(){kesT()},kesZ(){lsSet('fit.kesDzw',lsGet('fit.kesDzw')==='0'?'1':'0');kesZ()},
  savePortion(){const s=scaled(),n=pick.n||1;if(wrong([[$('#g'),'gramy',LIM.g]]))return;if(s.g<=0)return toast('Podaj ilość w gramach');
    if(pick.edit){const d=day(cur,1),g=grpOf(pick.edit);if(n===g.length)uczM([[g[0].name,g[0].mj,g[0].g,s.g]]);g.forEach(i=>Object.assign(i,s));  
      for(let j=g.length;j<n;j++)d.items.push({...g[0],id:uid()});
      if(n<g.length){const rm=g.slice(n);d.items=d.items.filter(i=>!rm.includes(i))}
      put('days',cur)}
    else{const f=pick.f;  
      if(f.src==='online'&&!Object.values(S.foods).some(x=>(f.code&&x.code===f.code)||same(x.name,f.name))){const id=uid();S.foods[id]={id,u:Date.now(),name:f.name,kcal:r1(f.kcal),p:r1(f.p),f:r1(f.f),c:r1(f.c),g:s.g,...(f.code?{code:f.code}:{})};put('foods',id)}
      const dd=day(cur,1),n0=dd.items.length;addItems(Array.from({length:n},()=>({name:f.name,...s})));const added=dd.items.slice(n0);
      adl=[...added.map(i=>i.id),...adl];render();A.add({m:addMeal,keep:1});const q=$('#q');if(q)pisz(q);  
      toast('Dodano: '+f.name+', '+gf(s.g)+' g'+(n>1?' × '+n:''),()=>{okoW&&okoW();dd.items=dd.items.filter(i=>!added.includes(i));put('days',dd.id);render();if($('#fl'))flist()});return piecP(added,pick.q)}
    close();render()},
  nset(d){pick.n=Math.max(1,Math.min(50,(pick.n||1)+(+d.n)));$('#nn').textContent=pick.n;$('#gl').textContent=pick.n>1?'Gramy na sztukę':'Ilość w gramach';pv()},
  kkSave(){const i=pick&&pick.edit;if(!i||wrong([[$('#kk'),'kalorie',5000]]))return;const v=num($('#kk').value);if(!(v>0))return toast('Podaj kalorie');close();setK(i,v)},
  editItem(d){const i=day(cur).items.find(i=>i.id===d.id);if(!i)return;
    if(!(i.g>0)&&i.kcal>0){pick={f:i,edit:i,n:1};return sheet(i.name,`<label for="kk">Kalorie</label>${nbx('kk',String(r(i.kcal)),'Kalorie','kcal',5)}<div class="btns sbar" style="margin-top:14px"><button class="btn ghost" data-a="delItem">Usuń</button><button class="btn" data-a="kkSave">Zapisz</button></div>${przH(i)}`)}
    const g=i.g||100;addMeal=i.meal;const na=v=>(v||0)/g*100,f=()=>portion({name:i.name,g,kcal:na(i.kcal),p:na(i.p),f:na(i.f),c:na(i.c)},i);d.juz?f():zKes(f)},  
  delItem(){const i=pick.edit;close();delI(i)},
  przC(d,el){el.setAttribute('aria-pressed',String(el.getAttribute('aria-pressed')!=='true'))},
  przen(d){const e=pick.edit,D=day(cur,1),k=cur,g0=$('#g'),g=g0?num(g0.value):0,u=e&&pick.n===1&&e.g>0&&g>0&&g<=LIM.g&&g!==num(gf(e.g))?setG(e,g,2):null,  
      cp=$('#sheet [data-a=przC][aria-pressed=true]'),L=cp?D.items.filter(i=>i.meal===e.meal):grpOf(e),co=cp?MEALS[e.meal]:short(e.name),m0=e.meal;close();
    if(d.m==='j'){const j=shift(k,1),J=day(j,1),N=L.map(i=>({...i,id:uid()}));J.items.push(...N);put('days',j);render();return toast(`Skopiowane na ${jutroN(k).toLowerCase()}: ${cp?co.toLowerCase():co}`,()=>{J.items=J.items.filter(i=>!N.includes(i));put('days',j);if(u)u();render()})}
    if(d.m==='w'){const j=shift(k,-1),J=day(j,1),P=D.items.slice();D.items=D.items.filter(i=>!L.includes(i));J.items.push(...L);put('days',k);put('days',j);render();return toast(`${co} → ${dzienN(j)}`,()=>{J.items=J.items.filter(i=>!L.includes(i));D.items=P;put('days',j);put('days',k);if(u)u();render()})}
    for(const i of L)i.meal=+d.m;put('days',k);render();toast(`${co} → ${MEALS[+d.m]}`,()=>{for(const i of L)i.meal=m0;put('days',k);if(u)u();render()})},
  startT(d){tab='trening';A.start(d)},
  kuchOn(){if(S.settings.kuch===undefined){S.settings.kuch='';put('settings','main');toast('Przycisk jest w „Dodaj”')}close();render()},
  sladOff(){const s=S.settings.slad,z=()=>{put('settings','main');render()};delete S.settings.slad;close();z();toast('Dzień z telefonu wyłączony',()=>{S.settings.slad=s;z()})},
  kuchOff(){delete S.settings.kuch;delete S.settings.kuchT;put('settings','main');close();render()},
  prop:wpiszProp,pop:popraw,
  zak(){const g=glowa();if(nietknieta()&&zkNowa().L.length||!zkTrwa()&&!(g&&shift(g.d,g.dni-1)>today()&&zkWid().length))zkZrob();zakShow(1);render()},
  stol(d){const k=d.k||cur,t=d.t||(swieto(k)||{}).t;if(!STOLY[t])return;sT={k,t,o:'',wz:new Set,inne:0,sz:stan(k,t).n>=12};stolShow(1)},
  stTal(d){const x=stX(d.n);if(!x)return;const v=ileNa(sT.k,sT.t,x);if(v>=50)return;stUst(x,dokladka(x,v));sT.o=x.k;drg();stOdsw(x)},
  stZdej(){const x=stX(sT.o);if(!x)return;const v=ileNa(sT.k,sT.t,x),t=sT;stUst(x,0);stOdsw(x);gone();toast('Zdjęte: '+x.k,()=>{if(sT!==t)return;stUst(x,v);stOdsw(x)})},
  stTroche(){const t=sT,L=potrawy(sT.t).L;for(const x of L)ustaw(sT.k,sT.t,x,poTrochu(x),uid);put('days',sT.k);sT.o='';stolShow();$('#sheet .stol').classList.add('po');drg();gone();render();stSzcz();
    toast('Na talerzu: '+pl(L.length,'danie','dania','dań'),()=>{if(sT!==t)return;for(const x of L)ustaw(t.k,t.t,x,0,uid);put('days',t.k);stolShow();render()})},
  stInne(){sT.inne=!sT.inne;stolShow();gone();if(sT.inne)$('.sti').scrollIntoView({block:'center',behavior:calm()})},
  stPlus(d){const x=stX(d.n);if(!x)return;sT.wz.add(x.k);stUst(x,x.t);sT.o=x.k;sT.inne=0;stolShow();gone();drg();render();stSzcz()},
  stSzuk(){const{k,t}=sT;cur=k;close();render();A.add({m:STOLY[t].m});const q=$('#q');if(q)pisz(q)},
  stGot(){close();render()},
  stPom(d){S.settings.stol={...S.settings.stol,[d.k]:1};put('settings');render();gone();toast('Pominięte. Dzień zostaje, jaki jest.',()=>{const z={...S.settings.stol};delete z[d.k];if(Object.keys(z).length)S.settings.stol=z;else delete S.settings.stol;put('settings');render()})},
  stWaga(){S.settings.stol={...S.settings.stol,['w'+today()]:1};put('settings');render();gone()},
  zkOk(d,el){const x=S.lista[d.id];if(!x)return;odhacz(x,!x.ok);zkPut();drg();gone();const w=el.closest('.zk');w.outerHTML=zkRow(x,x.ok);$('#sheet .top h2').textContent=zkTyt();const L=zkWid();
    $('#zkc').textContent=L.every(x=>x.ok)?'Wszystko w koszyku. Posiłki z tych rzeczy czekają już na Diecie.':'Odhaczone jest od razu w „Kupione ostatnio”. Paragon niepotrzebny.';render()},
  zkPlus(d){const x=S.lista[d.id];if(!x)return;zkRusz();delete x.m;if(!(iloscL(x)>0))x.n=x.j.m>1&&x.j.g>1?6:Math.max(x.j.st,x.j.g===1?200:0);zkPut();zakShow();gone();toast('Na liście: '+krotko(x.name)+' '+ilTxt(iloscL(x),x.j))},
  zkBialko(){if(!zkB)return;const g=glowa(),sw=g.sw;zkRusz();const x=zkB.x,o=S.lista[x.id],z=o?{...o}:null;zkNie=1;S.lista[x.id]=o?{...o,m:0,n:iloscL(o)+ile(x,glowa().dni)}:{...x,o:Object.keys(S.lista).length};zkPut();zakShow();gone();
    toast('Na liście: '+krotko(x.name)+' '+ilTxt(iloscL(S.lista[x.id]),x.j),()=>{if(z)S.lista[x.id]=z;else delete S.lista[x.id];if(sw)g.sw=sw;zkNie=0;zkPut();zakShow()})},  
  zkDop(){const q=$('#zkq'),L=naRzeczy(q.value);if(!L.length)return pisz(q);const R=[...recents(0),...favOn(),...BASE];for(const v of L){const n=nz(v),f=R.find(f=>nz(f.name)===n||nz(krotko(f.name))===n),o=Object.keys(S.lista).length;
    if(f){const id=kid(f.name),x=S.lista[id];if(x){delete x.m;if(!(iloscL(x)>0))x.n=x.j.st}else{const j=jedn(f);S.lista[id]={id,name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c,g:f.g,gd:0,dom:0,j,n:j.m>1&&j.g>1?j.m:j.g===1?Math.max(j.st,200):j.st,sek:sekcja(f.name),o}}}
    else S.lista['t:'+n]={id:'t:'+n,name:v[0].toUpperCase()+v.slice(1),t:1,sek:5,o}}
    zkPut();zakShow();pisz($('#zkq'))},
  async zkWys(){zkRusz();zkPut();const text=listaTxt();try{if(navigator.share)return await navigator.share({text})}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(text);toast('Lista skopiowana')}catch(e){toast('Nie udało się wysłać listy')}},
  zkOd(){const b=S.lista;zkZrob();zakShow(1);gone();toast('Lista ułożona od nowa',()=>{S.lista=b;zkPut();zakShow(1)})},
  swapTo(d){const a=swapAlts[+d.j];if(a&&pick&&pick.edit)doSwap(pick.edit,a)},
  swapAny(){const i=pick&&pick.edit;if(!i)return;A.add({m:i.meal});swapItem=i;$('#sheet .top h2').textContent='Zamień: '+short(i.name);onlyKod()},
  newFood(d){const q=$('#q');if(!(d&&d.k))newName=q&&!zd?q.value.trim().slice(0,90):'';  
    if(newName)newName=newName[0].toUpperCase()+newName.slice(1);ety={wl:1,nm:newName,rec:{}};wlShow()},
  wlEdit(d){const f=S.foods[d.id];if(!f)return;ety={wl:1,id:f.id,nm:f.name,rec:{kcal:r(f.kcal),p:f.p,f:f.f,c:f.c}};wlShow();wlPola()},
  wlMak(){$('#wlr').hidden=false;wlLicz()},
  etySet(d){$('#eg').value=nbFmt('eg',+d.g);etyUpd('eg')},
  etyAdd(){if(ety.wl)for(const i of['#etn','#ek'])if(!$(i).value.trim()){if(document.activeElement===$(i))toast($('#eta').textContent);return pisz($(i))}
    const v=k=>num($('#e'+k).value),kc=v('k'),p=v('p'),f=v('f'),c=v('c'),eg=$('#eg');
    if(wrong([[$('#ek'),'kalorie na 100 g',LIM.k100],[$('#ef'),'tłuszcz na 100 g',100],[$('#ec'),'węglowodany na 100 g',100],[$('#ep'),'białko na 100 g',100],...(eg?[[eg,'porcja w gramach',LIM.g]]:[])]))return;
    if(p+f+c>102)return toast('Białko, tłuszcz i węglowodany to razem najwyżej 100 g w 100 g produktu');if(eg&&num(eg.value)<=0)return toast('Podaj ilość w gramach');
    const nm=$('#etn').value.trim();if(ety.id){const x=S.foods[ety.id];Object.assign(x,{u:Date.now(),name:nm,kcal:kc,p,f,c});ety=null;put('foods',x.id);return zKes(()=>portion({...x,own:1}))}
    const id=uid(),g=eg?num(eg.value):etyPor(nm),x=S.foods[id]={id,u:Date.now(),name:nm||etyNazwa(),kcal:kc||p*4+c*4+f*9,p,f,c,g,...(newCode?{code:newCode}:{})};newCode=newName='';ety=null;put('foods',id);
    if(!eg)return zKes(()=>portion({...x,own:1}));  
    const dd=day(cur,1),k=cur,it=(addItems([{name:x.name,g,kcal:x.kcal*g/100,p:p*g/100,f:f*g/100,c:c*g/100}]),dd.items[dd.items.length-1]);adl=[it.id,...adl];render();drg();A.add({m:addMeal,keep:1});
    toast('Dodano: '+x.name+', '+r(g)+' g',()=>{dd.items=dd.items.filter(i=>i!==it);put('days',k);delete S.foods[id];del('foods',id);render();if($('#fl')){KA=null;flist()}})},
  delFood(d){const f=S.foods[d.id];del('foods',d.id);close();toast('Usunięto produkt: '+f.name,()=>{S.foods[d.id]=f;put('foods',d.id)})},
  async online(){
    const q=poleQ(),box=$('#on'),il=ROZ?ileG(q):null,znow=/nie odpowiada/.test(box.textContent);if(q.length<2)return;onQ=q;
    box.innerHTML='<div class="empty"><span class="spin"></span> Szukam w bazie online</div>';const wolno=setTimeout(()=>{const e=$('#on .empty');if($('#on')===box&&e&&$('#on .spin'))e.append('. Internet jest słaby, to potrwa')},6000);
    try{
      const u=h=>'https://'+h+'.openfoodfacts.org/cgi/search.pl?search_terms='+encodeURIComponent(il?il.t:q)+'&search_simple=1&action=process&json=1&page_size=30&sort_by=unique_scans_n&fields='+OFF_FIELDS;
      const moje=()=>$('#on')===box&&poleQ()===q,pyt=async h=>{for(let i=0;;i++)try{return await getJSON(u(h))}catch(e){if(!(e.status===429||e.status>=500)||i>1||!moje())throw e;await new Promise(z=>setTimeout(z,2000));if(!moje())throw e}};  
      let j=await pyt('pl');if(!j||!(j.products||[]).length)j=await pyt('world');
      if($('#on')!==box||poleQ()!==q)return;
      oncand=((j&&j.products)||[]).map(offFood).filter(Boolean).slice(0,30).map(f=>({...f,g:il?il.g:typG(f)}));
      box.innerHTML=oncand.length?`<div class="card">${oncand.map((f,i)=>rowFood(f,i,1)).join('')}</div><p class="cap" style="padding-left:0">Dane z otwartej bazy Open Food Facts. Porównaj wartości z etykietą.</p>`:`<div class="empty">Baza online też go nie zna. Dodaj własny produkt.</div>`;
    }catch(e){  
      if(znow)await new Promise(ok=>setTimeout(ok,400));  
      if($('#on')===box)box.innerHTML=`<div class="empty">${e&&e.status?'Baza online nie szuka teraz po nazwie. Zeskanuj kod albo dodaj własny produkt.':`Baza online ${znow?'dalej ':''}nie odpowiada. Sprawdź internet.`}</div>${e&&e.status?'<button class="btn wide" data-a="scan">Skanuj kod</button>':''}<button class="btn sec2 wide" data-a="online">Spróbuj ponownie</button>`}finally{clearTimeout(wolno)}
  },
  scan(){newCode='';if(!parItem&&!swapItem)lsSet('fit.skan','kod');sheet('Skanuj',`${parItem||swapItem?'':skanTab('kod')}<div class="cam"><video id="cam" playsinline autoplay muted></video><i></i></div><p class="cap" id="scst" style="padding-left:0">Uruchamiam aparat</p><label for="code">Albo wpisz cyfry spod kodu</label><div style="display:flex;gap:8px"><input id="code" inputmode="numeric" autocomplete="off" placeholder="np. 5900512300108"><button class="btn" data-a="codeGo">Szukaj</button></div>${parItem||swapItem?'':podPosl()}`);startScan()},
  kodZn(d){lookup(d.c,1)},
  codeGo(){const t=$('#code').value;if(podZ(t))return zPod(()=>POD.odbiorT(t));const c=t.replace(/\D/g,'');if(c.length<8||c.length>14)return toast('Kod ma od 8 do 14 cyfr');lookup(c)},
  podaj(){zPod(()=>POD.podaj())},podajJ(d){const k=cur;zPod(()=>POD.podajJ(k,+d.m))},podSkan(){zPod(()=>POD.podSkan())},  
  prog(d){const e=routineEx().find(e=>same(e.name,d.n)),p=e&&plan12(e.name,e.lo,e.hi);if(!p)return;const w1=week1(e.name),st=stepFor(e.name);
    const bwx=BWX.test(e.name),main=MAIN.test(e.name),big=bigStep(e.name,p.w,st),nwk=p.out.find(o=>o.why==='nowy'),sk=kg(st)+'\u00a0kg',sek=jp(e.name)==='s',jeden=sek?'trochę dłużej':'o jedno więcej';
    const kon=p.out.findIndex((o,i)=>i>0&&p.out.slice(i).every(x=>x.w===o.w&&x.r===o.r&&x.why===o.why)),plask=kon>0&&kon<11&&['trzymaj','ciaza','trudniej'].includes(p.out[kon].why);  
    const row=(o,i)=>plask&&i>kon?'':o.why==='dalej'?(p.out[i-1].why==='dalej'?'':`<div class="row"><div>od ${dshort(shift(w1,i*7))}<small>co tydzień ${sek?'trochę dłużej':'o jedno powtórzenie więcej'} niż ostatnio</small></div><b>${tgso(e.name,o)}</b></div>`)  
      :`<div class="row"><div>od ${dshort(shift(w1,i*7))}${(t=>t?`<small>${t}</small>`:'')(!i?whyT({...p,...p.out[0]},e.name):o.why==='nowy'?'nowy ciężar':plask&&i===kon?(o.why==='trudniej'?'dalej tyle samo albo trudniejsza wersja':'i dalej tyle samo'):i===1&&p.po?WHY[o.why]:'')}</div><b>${tgo(e.name,o)}</b>${o.why!=='nowy'&&o.w+p.o>0&&(!bwx||p.o)&&!sek?`<em>maks ${r(e1(o.w+p.o,o.r))}</em>`:''}</div>`;
    const gora=sek?`po ${e.hi} sekundach`:`po ${e.hi} powtórzeniach`,co='Co tydzień '+(!sek?'jedno powtórzenie więcej':Math.min(e.lo,p.out[0].r)>=30?'o 5 sekund dłużej':'o 2 sekundy dłużej'+(e.hi>30?', a od 30 sekund o 5':'')),
      rule=p.stoi&&!p.hold&&!p.nw?(p.out.every(o=>o.w===p.out[0].w&&o.r===p.out[0].r)?`Ciężar i ${sek?'czas':'powtórzenia'} zostają takie same.`:`Ciężar stoi, a ${sek?`czas rośnie najwyżej do ${e.hi} sekund`:`powtórzenia rosną najwyżej do ${e.hi}`}.`):p.stoi||p.nw?co+`, aż do ${e.hi}${sek?' sekund':''}.`+(p.nw?' Potem trudniejsza wersja'+(sek?'.':' albo wolniejszy ruch.'):''):(main?`Dopóki wracasz do dawnej formy, co tydzień dokładasz ${sk} przy tych samych powtórzeniach. Potem c`+co.slice(1):co)+
      `, a ${gora} ${sk} więcej${big?'':' i znowu '+(sek?sekT(e.lo):e.lo)}.`+(big&&!nwk?` To duży skok (ponad 20% ciężaru), więc wtedy robisz ${sek?'tyle sekund':'tyle powtórzeń'}, ile dasz radę, i od tego wyniku znowu co tydzień ${jeden}.`:''),
      uw=(p.hold&&!p.nw?'Trzymasz ciężar, więc kilogramy same nie rosną (wyłączysz to na treningu w menu ⋯ przy ćwiczeniu).</p><p class="cap" style="padding-left:0">':p.stoi&&!p.nw?'W ciąży kilogramy same nie rosną.</p><p class="cap" style="padding-left:0">':nwk?`Skok z ${kg(nwk.w-st)} na ${kg(nwk.w)}\u00a0kg to ponad 20% ciężaru, więc wtedy robisz ${sek?'tyle sekund':'tyle powtórzeń'}, ile dasz radę, i od tego wyniku znowu co tydzień ${jeden}.</p><p class="cap" style="padding-left:0">`:'')+`Gdy coś boli albo technika się sypie, zostań przy ${p.nw?'łatwiejszej wersji':'lżejszym ciężarze'}.`,
      wiecej='Gdy cel nie wyjdzie, następnym razem jest ten sam'+(main?(p.stoi||p.nw?'':', a wracanie do formy zwalnia: przez 4 treningi rosną powtórzenia, nie kilogramy')+(p.nw?'. Dwa razy z rzędu bez celu: lżejszy tydzień.':'. Dwa razy z rzędu bez celu: lżejszy tydzień, a po nim powrót do ciężaru sprzed niego.'):'. Dwa razy z rzędu bez celu: cel to Twój ostatni wynik'+(p.nw?'.':', bez zdejmowania ciężaru.'))+
      '</p><p class="cap" style="padding-left:0">Rozpiska przelicza się po każdym treningu, więc zawsze startuje od Twojego ostatniego wyniku.'+(p.stoi||p.nw?'':' Gdy nie chcesz więcej kilogramów, włącz na treningu „Trzymaj ciężar” w menu ⋯ przy ćwiczeniu.');
    sheet(e.name,`<p class="cap" style="padding-left:0">${esc(e.day)}, ${goalTxt(e.sets,e.lo+'-'+e.hi)}.${p.rec?' Rekord: szacowany maks '+r(p.rec)+'\u00a0kg'+(p.o?' z masą ciała ('+d1(p.o)+'\u00a0kg)':'')+'.':''}${bwx&&!p.o?' Zapisz wagę ciała w Diecie, a policzę też powrót do dawnej formy z obciążeniem.':''}</p>${PAR.dawniejH(e.name)}${PAR.ostatnieH(e.name)}<h3 class="fh" style="margin-top:20px">Cele na 12 tygodni</h3><div class="card">${p.out.map(row).join('')}</div><p class="cap" style="padding-left:0">${uw}</p><details class="chg"><summary>Skąd te cele</summary><p class="cap" style="padding-left:0">Cel dotyczy wszystkich serii roboczych. ${rule}</p><p class="cap" style="padding-left:0">${wiecej}</p></details>${MAIN.test(e.name)?(p.rf?`<p class="cap" style="padding-left:0">Rekord liczy się od ${p.rf===today()?'dziś':dshort(p.rf)+(p.rf.slice(0,4)!==today().slice(0,4)?' '+p.rf.slice(0,4):'')}, bez starszych wyników.</p><button class="btn ghost wide" data-a="recFrom" data-n="${esc(e.name)}" data-on="0">Wróć do dawnego rekordu</button>`:p.rec?`<details class="chg"><summary>Licz rekord od nowa</summary><p class="cap" style="padding-left:0">Po kontuzji albo zmianie techniki. Starsze wyniki przestają się wtedy liczyć do celów.</p><div class="rfx"><label for="rfd">Od dnia</label><select id="rfd">${rfOpts(e.name)}</select></div><button class="btn ghost wide" data-a="recFrom" data-n="${esc(e.name)}" data-on="1">Licz od tego dnia</button></details>`:''):''}`)},
  recFrom(d){const k=nz(d.n),rf={...(S.settings.rf||{})},v=($('#rfd')||{}).value||'';if(d.on==='1')rf[k]=/^\d{4}-\d\d-\d\d$/.test(v)&&v<=today()?v:today();else delete rf[k];S.settings.rf=rf;put('settings','main');render();A.prog({n:d.n});
    toast(d.on==='1'?'Rekord liczy się od '+(rf[k]===today()?'dziś':dshort(rf[k])):'Wrócił dawny rekord')},
  progAll(){sheet('Progres',TR.progresAll())},
  seriePt(){sheet('Serie na partię',PAR.partieH())},
  ostat(d,el){osX=osX===d.n?null:d.n;const w=active(),b=el||$('.ost');if(!w||!b)return;const n=document.createElement('div');n.innerHTML=PAR.ostatnioH(d.n,w.id,naReke(d.n),osX===d.n);const[x,l]=n.children;if(b.nextElementSibling&&b.nextElementSibling.matches('.osl'))b.nextElementSibling.remove();b.setAttribute('aria-expanded',x.getAttribute('aria-expanded'));b.firstElementChild.innerHTML=x.firstElementChild.innerHTML;if(l)b.after(l)},  
  trSel(d,el){const zw=!!$('.tr .zw');if(el&&dwaZ(d.id))return;
    if(el&&el.hasAttribute('aria-expanded')){trZw=zw?null:d.id;return klRys()}  
    trSel=d.id;trZw=zw&&!el?d.id:null;klI=null;const x=($('.plb')||{}).scrollLeft||0;render();zakl(x,el)},  
  trPlus(){sheet('Nowy plan',`<div class="card"><button class="row" data-a="zpNew"><div>Powiedz albo wklej swój plan<small>jedno zdanie albo całe notatki</small></div>${IC.go}</button><button class="row" data-a="presets"><div>Gotowe plany<small>od 3 do 6 dni w tygodniu</small></div>${IC.go}</button><button class="row" data-a="podSkan"><div>Plan z drugiego telefonu<small>zeskanuj kod, który ktoś Ci pokazuje</small></div>${IC.go}</button></div>`)},
  presets(){sheet('Gotowe plany',TR.gotowe(4))},
  addPack(d){const p=PACKS[+d.i],nowe=[],D=packD(p,Object.keys(S.routines).length?null:new Date().getDay());  
    const ma=x=>Object.values(S.routines).find(q=>same(q.name,x.name)||x.s&&same(q.name,x.s));p.days.forEach((x,i)=>{if(ma(x))return;const id=uid()+i;S.routines[id]={id,o:Date.now()+i,c:today(),name:x.name,...(x.d!=null?{d:D[i]}:{}),ex:x.ex.map(e=>({name:e[0],sets:e[1],reps:e[2]}))};put('routines',id);nowe.push(id)});
    trSel=nowe[0]||(ma(p.days[0])||{}).id;klI=null;close();render();
    toast(nowe.length?'Plan dodany: '+pl(nowe.length,'trening','treningi','treningów'):'Ten plan masz już na liście',nowe.length?()=>{for(const id of nowe)delete S.routines[id];persist();trSel=null;render()}:undefined)},
  zpNew(){sheet('Nowy plan',`<label for="zpt">Powiedz, wpisz albo wklej plan</label><textarea id="zpt" rows="3" autocomplete="off" placeholder="np. poniedziałek: ława 4x6, przysiad 3x8"></textarea><div id="zpl"></div>`);pisz($('#zpt'));planT().then(()=>zpRusz(),()=>{})},  
  hsNew(){histU().then(()=>A.hsNew(),()=>{})},  
  dsT(){S.settings.ds=S.settings.ds?0:1;put('settings','main');render();SET.dieta();gone()},  
  hsDel(d){const L=Object.values(S.workouts).filter(w=>w.imp===d.n);L.forEach(w=>delete S.workouts[w.id]);persist();render();SET.dane();toast('Usunięto '+pl(L.length,'trening','treningi','treningów')+' '+zA(d.n),()=>{L.forEach(w=>{S.workouts[w.id]=w});persist();render();if($('#sheet [data-a=imp]'))SET.dane()})},
  editR(d){if(d.id)return planSh(d.id);npl={name:'',ex:[]};klZa=null;klOt('Nowy plan')},  
  plNaz(d){const x=S.routines[d.id];if(!x)return;x.name=d.n;put('routines',x.id);klRys();$('#rn').value=d.n;document.querySelectorAll('[data-a=plNaz]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===d.n))},
  plDz(d){const x=S.routines[d.id];if(!x)return;if(d.n==='')delete x.d;else x.d=+d.n;put('routines',x.id);klRys();document.querySelectorAll('[data-a=plDz]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===d.n))},
  delR(d){const x=S.routines[d.id];if(!x)return;del('routines',x.id);klI=null;close();render();toast('Usunięto plan',()=>{S.routines[x.id]=x;put('routines',x.id);render()})},
  klOpen(d){const i=+d.i;klI=klI===i?null:i;klRys();const e=$('.klk.on');if(e){const q=e.getBoundingClientRect(),dol=dolT()-8;if(q.bottom>dol)scrollBy({top:Math.min(q.bottom-dol,q.top-10),behavior:'smooth'})}},
  klZam(d){const x=klPl(),e=x&&x.ex[klI];if(!e)return;const t=klCofnij('Zamienione na: '+d.n,[x.id]);x.ex[klI]={...e,name:d.n};delete x.ex[klI].kg;delete x.ex[klI].kd;klZap(x);t()},
  klInne(){const x=klPl(),e=x&&x.ex[klI];if(!e)return;klZa=klI;exE=e;exCz='';sheet('Zamień: '+label(e.name),exPick('Zamień','klWpis'))},
  klDel(){const x=klPl(),e=x&&x.ex[klI];if(!e)return;const t=klCofnij('Usunięto: '+label(e.name),[x.id]);x.ex.splice(klI,1);klI=null;klZap(x);t()},
  klAdd(){npl=null;klZa=null;klI=null;klRys();klOt('Dodaj ćwiczenie')},
  klPick(d){if(klZa!=null){klI=klZa;klZa=null;close();return A.klZam({n:d.n})}const x=klPl();if(!x||x.ex.some(e=>same(e.name,d.n)))return;
    x.ex.push(klNowy(d.n));if(!npl)klZap(x);const q=$('#xn');if(q)q.value='';$('#xb').hidden=true;$('#xl').innerHTML=exList();klStan();gone();toast('Dodane: '+label(d.n))},
  klWpis(){const n=$('#xn').value.trim();if(!n)return toast('Podaj nazwę ćwiczenia');const x=klPl();if(klZa==null&&x&&x.ex.some(e=>same(e.name,n)))return toast('To ćwiczenie już jest w planie');A.klPick({n})},
  klKon(){if(!npl)return close();const id=uid(),x={o:Date.now(),c:today(),...npl,id};x.name=plNazwa(x);npl=null;S.routines[id]=x;put('routines',id);trSel=id;klI=null;tab='trening';render();planSh(id)},
  pgSet(d){let w=TR.sledzone();const n=d.n;if(w.some(x=>same(x,n))){if(w.length<2)return toast('Zostaw choć jedno');w=w.filter(x=>!same(x,n))}else{if(w.length>=TR.PGN)return toast('Najwyżej '+TR.PGN+'. Najpierw odznacz jedno.');w=[...w,n]}S.settings.pgs=w;put('settings','main');render();const y=$('#sheet').scrollTop;A.progAll();$('#sheet').scrollTop=y;gone()},
  start(d){const x=d.id&&S.routines[d.id],id=uid();
    S.workouts[id]={id,date:today(),start:Date.now(),name:x?x.name:'Trening',ex:x?x.ex.map(e=>mkEx(e.name,+e.sets||1,e.reps,e)):[]};put('workouts',id);$('#toast').classList.remove('on');render();scrollTo(0,0);if(!x)A.exAdd()},  
  tick(d,el){const w=active(),e=w.ex[+d.e],s=e.sets[+d.s],ok=()=>toast(restEnd>Date.now()?'Poprawione, przerwa liczy się dalej':'Poprawione');
    if(s.done&&selS&&selS.x===e&&selS.s===+d.s&&selS.v&&selS.v!==wyn(s)&&num(s.r)&&!noKg(e.name,s.w)&&!badNum(s.w,LIM.kg)&&!badNum(s.r,LIM.r)){gone();selS=nextS(w,+d.e);const a=document.activeElement;if(a&&a.blur)a.blur();render();nxShow();return ok()}
    if(!s.done&&noKg(e.name,s.w)&&!prop(e)){askS(d,'w');return toast((coarse()?'Ustaw ciężar palcem w polu kg':'Wpisz ciężar')+(isBar(e.name)?'':' (0, gdy bez ciężaru)'))}  
    if(!s.done&&!num(s.r)){askS(d,'r');return toast(jp(e.name)==='s'?'Ustaw, ile sekund':coarse()?'Ustaw powtórzenia palcem w polu powt.':'Wpisz liczbę powtórzeń')}
    if(!s.done&&(badNum(s.w,LIM.kg)||badNum(s.r,LIM.r))){moveS(+d.e,+d.s);setBad(+d.e,+d.s);return}
    if(!s.done)prBierz(w,+d.e);  
    if(!s.done&&!(num(s.w)<=e.okw)){const mx=oddW(e.name,num(s.w),e.tw);if(mx)return askW(e,d,num(s.w),mx)}  
    const pr=!s.done&&num(s.w)>0&&best(e.name,w.id)>0&&e1(num(s.w),num(s.r))>Math.max(best(e.name,w.id),...e.sets.filter(x=>x.done).map(x=>e1(num(x.w),num(x.r))),0)+.01;
    const po=!s.done&&!!odz&&odz.s===s&&Date.now()-odz.at<(odz.v===wyn(s)?2e4:6e4);if(s.done)odz={s,t:s.t,v:wyn(s),at:Date.now()};
    s.done=!s.done;gone();if(s.done)s.t=po&&odz.t||Date.now();else delete s.t;selS=s.done?nextS(w,+d.e):{x:e,s:+d.s};
    if(s.done&&selS&&selS.x===e&&nil(e.sets[selS.s].r))e.sets[selS.s].r=s.r;  
    zaNia(e,+d.s);
    put('workouts',w.id);
    if(s.done){dzwP();if(!po){const j=SS.para(w.ex,+d.e);restLen=!w.ex.some(x=>x.sets.some(s=>!s.done))||(SS.nastepne(w.ex,+d.e)||{}).bez?0:Math.max(restFor(e.name),j<0?0:restFor(w.ex[j].name))*1000;restEnd=restLen&&Date.now()+restLen;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);if(!restLen)tick()}wake(true);if(pr)toast('Nowy rekord: '+e.name);else if(po)ok()}
    document.activeElement&&document.activeElement.blur&&document.activeElement.blur();render();if(s.done){RU.daj('seria',{ei:+d.e,w:num(s.w),r:num(s.r),rek:pr});ruchP()}
    const f=!curS(w)&&$('.fin');if(f&&!coarse())f.scrollIntoView({behavior:calm(),block:'center'});else nxShow()},
  stoS(d){const w=active(),e=w.ex[+d.e],s=e.sets[+d.s];if(noKg(e.name,s.w)&&!prop(e))return A.tick(d);
    dzwP();stoR({id:w.id,n:e.name,e:+d.e,s:+d.s,cel:num(s.r)});restEnd=0;lsSet('fit.rest',0);wake(true);render();nxShow()},
  stoK(){stoK()},
  tickOk(d){const w=active(),e=w&&w.ex[+d.e],s=e&&e.sets[+d.s];close();if(!s||s.done)return;e.okw=num(s.w);d.all?A.tickAll(d):A.tick(d)},
  tickNo(d){close();askS(d,'w')},
  tickAll(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return;whDrop();  
    const L=e.sets.filter(s=>!s.done),at=s=>({e:d.e,s:String(e.sets.indexOf(s))}),v=s=>e1(num(s.w),num(s.r));if(!L.length)return;
    const miss=L.find(s=>noKg(e.name,s.w)&&!prop(e)||!num(s.r)||badNum(s.w,LIM.kg)||badNum(s.r,LIM.r));if(miss)return A.tick(at(miss));  
    const pw=prop(e)&&L.map(s=>s.w);prBierz(w,+d.e);
    const h=L.reduce((a,s)=>num(s.w)>num(a.w)?s:a),mx=num(h.w)<=e.okw?0:oddW(e.name,num(h.w),e.tw);if(mx)return askW(e,{...at(h),all:1},num(h.w),mx);  
    const pb=best(e.name,w.id),t=L.reduce((a,s)=>v(s)>v(a)?s:a),pr=num(t.w)>0&&pb>0&&v(t)>Math.max(pb,...e.sets.filter(s=>s.done).map(v),0)+.01;
    const p0=[restEnd,restLen];L.slice(0,-1).forEach(s=>{s.done=true;s.t=Date.now()});A.tick(at(L[L.length-1]));
    toast((pr?'Nowy rekord! ':'')+e.name+': '+pl(L.length,'seria zapisana','serie zapisane','serii zapisanych'),()=>{L.forEach((s,i)=>{s.done=false;delete s.t;if(pw)s.w=pw[i]});[restEnd,restLen]=p0;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);selS=null;put('workouts',w.id);render()})},
  wSame(){const w=wRef();if(w)saveWt(w)},
  cQuick(d){const min=cmin||cPrev(d.n),id=uid(),date=trwaD(),dz=date===today(),end=dz?Date.now():+pd(date)+19*36e5;cmin=0;S.workouts[id]={id,kind:'cardio',name:d.n,date,start:end-min*6e4,end,min,ex:[]};put('workouts',id);render();gone();toast('Zapisano'+(dz?'':' na wczoraj')+': '+d.n+', '+min+' min',()=>{del('workouts',id);render()})},
  setSel(d){moveS(+d.e,+d.s)},
  exOtw(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return;const i=e.sets.findIndex(s=>!s.done);if(i>=0||!e.sets.length)return moveS(+d.e,Math.max(i,0));  
    const a=document.activeElement;if(a&&a.matches('.set input'))a.blur();if(selS&&selS.x.sets[selS.s]?.done)selS=null;pod=e;podK=zrS(w);render();nxShow()},  
  setAdd(d){const w=active(),e=w.ex[+d.e],l=e.sets[e.sets.length-1];if(e.sets.every(s=>s.done))selS={x:e,s:e.sets.length};e.sets.push({w:l?l.w:'',r:l?l.r:'',done:false});put('workouts',w.id);render();nxShow()},
  exCzS(d){$('#xn').value='';$('#xb').hidden=true;exCzU(d.k);$('#xl').innerHTML=exList();if(d.k)$('#sheet').scrollTop=0},  
  exAdd(){exE=null;exCz='';sheet('Dodaj ćwiczenie',exPick('Dodaj','exSave'))},
  tzMow(d){TZ&&TZ.czysc();sheet('Powiedz trening',`<textarea id="tzq" class="mwq" rows="2" autocomplete="off" enterkeyhint="done" aria-label="Co było na treningu" placeholder="${przyk('tzq')}"></textarea>${(+lsGet('fit.mow')||0)<3?'<p class="mwh">Stuknij mikrofon na klawiaturze i mów</p>':''}<div id="tzl"></div>`,'',null,'tr-mow');const q=$('#tzq');if(d&&d.t)tzN=d.ts?d:null;q.value=d&&d.t||tzT;const dalej=()=>{const o=tzRys();tzCisza();if(tzN&&o&&o.L.length+o.C.length&&[...o.L,...o.C].every(x=>x.ten)){S.settings.kuchT=tzN.ts;put('settings','main')}};if(ROZ)dalej();else rozum().then(()=>{if($('#tzq')===q){q.placeholder=przyk('tzq');dalej()}},()=>{});rozgrzej();if(q.value)rosnie(q);if(!(d&&d.t))pisz(q)},
  tzNowy(){const o=tzRys();if(!o||!o.ile&&!o.cile&&!o.pz)return;const x=TZ.nowyZapis(tzW,o),je=tzJe,dn=tzDn,t0=je?TZ.mieszane(tzT,oJedz).tr:tzT,N=tzN,ts0=S.settings.kuchT;TZ.czysc();tzT='';tzN=null;if(N){S.settings.kuchT=N.ts;put('settings','main')}lsSet('fit.mow',String((+lsGet('fit.mow')||0)+1));przDalej('tzq');for(const c of x.cid)put('workouts',c);if(x.id){put('workouts',x.id);trZap=x.id;trSel=(Object.values(S.routines).find(q=>q.name===x.name)||{}).id||null}close();render();if(N&&N.not)dalejN(N.not,1);else if(dn)A.tzMow({t:dn});else if(je){cur=trwaD();const n=nastepnyPosilek(cur);A.mow({m:n<0?3:n,t:je})}
    toast(x.tx||(x.pr?'Nowy rekord: '+x.pr+'. ':'')+(x.przed?'Dopisane do: ':'Zapisane: ')+x.name+(x.id?', '+pl(o.ile,'seria','serie','serii')+(x.co?', '+x.co:''):''),()=>{for(const c of x.cid)del('workouts',c);if(x.przed){S.workouts[x.id]=x.przed;put('workouts',x.id)}else if(x.id)del('workouts',x.id);if(N){S.settings.kuchT=ts0||'';put('settings','main')}const nast=$('#tzq');if(!nast){tzT=t0;tzN=N}render();if(nast&&(N||dn))A.tzMow({...N,t:t0})})},  
  mowTr(){const t=$('#q').value;mowP.t='';A.tzMow({t})},
  mowJe(){const t=tzT;tzT='';cur=trwaD();const n=nastepnyPosilek(cur);A.mow({m:n<0?3:n,t})},
  tzP(d){TZ.popraw(d.k,d.b!=null?{byl:!!d.b}:d.n?{name:d.n}:d.o?{odc:d.o}:{kg:+d.w});const y=$('#sheet').scrollTop;tzRys();$('#sheet').scrollTop=y;gone()},
  exQuick(d){$('#xn').value=d.n;d.e!=null?A.exSwapSave(d):A.exSave()},
  jakCw(d){const n=active().ex[+d.e].name;opisy().then(()=>{const o=jak3(n);if(o)sheet(n,`<div class="jkc"><p>${esc(o[0])}</p><p>${esc(o[1])}</p><p><b>Częsty błąd:</b> ${esc(o[2])}</p></div>`)}).catch(()=>{})},
  exNote(d){const w=active(),e=w.ex[+d.e];sheet('Notatka: '+e.name,`<textarea id="exn" aria-label="Notatka" rows="3" maxlength="200" placeholder="np. siedzisko 4, chwyt szeroki">${esc(exNote(e.name))}</textarea><button class="btn wide" style="margin-top:12px" data-a="exNoteSave" data-e="${d.e}">Zapisz</button>`)},
  exNoteSave(d){const w=active(),e=w.ex[+d.e],v=$('#exn').value.trim().slice(0,200),m={...(S.settings.exn||{})};if(v)m[nz(e.name)]=v;else delete m[nz(e.name)];S.settings.exn=m;put('settings','main');close();render();toast(v?'Notatka zapisana':'Notatka usunięta')},
  exSwap(d){const w=active(),e=w.ex[+d.e],dn=e.sets.filter(s=>s.done).length;exE=e;exCz='';
    sheet('Zamień: '+e.name,`${dn?`<p class="cap" style="padding-left:0">Zrobione serie (${dn}) zostają przy tym ćwiczeniu.</p>`:''}${exPick('Zamień','exSwapSave')}`)},
  exSwapSave(d){const name=(d.n||$('#xn').value).trim();if(!name)return toast('Podaj nazwę ćwiczenia');const w=active(),i=+d.e,e=w.ex[i];if(!e)return close();
    if(same(name,e.name))return close();const before=JSON.parse(JSON.stringify(w.ex)),dn=e.sets.filter(s=>s.done),n=Math.max(1,e.sets.length-dn.length),reps=exReps(e),l=lastSets(name,w.id);
    const ne=range(reps).hi>0?mkEx(name,n,reps):{name,sets:[...Array(n)].map((_,i)=>{const x=l&&(l[i]||l[l.length-1]);return{w:x?x.w:'',r:x?x.r:'',done:false}})};  
    if(e.ss)ne.ss=e.ss;if(dn.length){e.sets=dn;delete e.ss;w.ex.splice(i+1,0,ne)}else w.ex[i]=ne;SS.porzadek(w.ex);
    selS={x:ne,s:0};put('workouts',w.id);close();render();nxShow();toast((Object.values(S.routines).some(r=>r.name===w.name)?'Tylko na dziś: ':'Zamienione na: ')+name,()=>{w.ex=before;selS=null;put('workouts',w.id);render()})},  
  exSave(){const name=$('#xn').value.trim();if(!name)return toast('Podaj nazwę ćwiczenia');const w=active(),l=lastSets(name,w.id);
    w.ex.push({name,sets:(l||[{w:'',r:''},{w:'',r:''},{w:'',r:''}]).map(s=>({w:s.w,r:s.r,done:false}))});put('workouts',w.id);close();render()},
  sedz(d){close();sedzOtw(+d.e)},
  exMenu(d){const w=active(),e=w.ex[+d.e];sheet(e.name,`<div class="swap"><label>Zamień na</label><div class="chips">${zamN(e.name,w.ex).map(n=>`<button data-a="exSwapSave" data-e="${d.e}" data-n="${esc(n)}" aria-label="Zamień na: ${esc(n)}">${esc(label(n))}</button>`).join('')}<button class="more" data-a="exSwap" data-e="${d.e}">Inne z listy</button></div></div><div class="btns" style="flex-direction:column;margin-top:16px">${EXLIB.some(x=>same(Array.isArray(x)?x[0]:x.name||x,e.name))?`<button class="btn sec2" data-a="jakCw" data-e="${d.e}">Jak to zrobić</button>`:''}<button class="btn sec2" data-a="${e.ss?'ssX':'ssOt'}" data-e="${d.e}">${e.ss?'Rozłącz superserię':'Superseria'}</button>${holdOn(e.name)||lastSets(e.name,w.id)?`<button class="btn sec2" data-a="exHold" data-e="${d.e}">Trzymaj ciężar: ${holdOn(e.name)?'tak':'nie'}</button>`:''}<button class="btn sec2" data-a="exNote" data-e="${d.e}">${exNote(e.name)?'Zmień notatkę':'Dodaj notatkę'}</button>${S.settings.sedz&&sedzR(e.name)&&e.sets.some(s=>!s.done)?`<button class="btn sec2" data-a="sedz" data-e="${d.e}">Sędzia (próba)</button>`:''}</div>`)},
  ssOt(d){ssE=d.e!=null?+d.e:null;const L=ssL(),i=ssI();if(!L||!L[i])return;const K=n=>exKod(n),k=K(L[i].name),p=/p/.test(k)?'g':/g/.test(k)?'p':'',w=e=>{const q=K(e.name);return p&&q.includes(p)?/R/.test(k)===/R/.test(q)?0:1:2};
    const o=L.map((e,j)=>({e,j})).filter(({e,j})=>j!==i&&!e.ss&&(ssE==null||e.sets.some(s=>!s.done))).sort((a,b)=>w(a.e)-w(b.e)||a.j-b.j);
    sheet('Superseria: '+label(L[i].name),`<p class="cap" style="padding-left:0">Serie na zmianę, przerwa dopiero po obu ćwiczeniach.</p><div class="card">${o.map(({e,j})=>`<button class="row" data-a="ssZ" data-i="${j}"><div>${esc(label(e.name))}</div>${IC.go}</button>`).join('')}<button class="row" data-a="ssInne"><div>Inne z listy</div>${IC.go}</button></div>`)},
  ssZ(d){const L=ssL(),i=ssI(),a=L&&L[i],b=L&&L[+d.i];if(!a||!b)return close();ssZap(()=>SS.polacz(L,i,+d.i,uid()),'Superseria: '+label(a.name)+' i '+label(b.name))},
  ssInne(){const L=ssL(),e=L&&L[ssI()];if(!e)return close();exE=null;exCz=/R/.test(exKod(e.name))?'R':'';sheet('Superseria: '+label(e.name),exPick('Dodaj','ssWpis'))},
  ssWpis(){const n=$('#xn').value.trim();if(!n)return toast('Podaj nazwę ćwiczenia');A.ssWez({n})},
  ssWez(d){const L=ssL(),i=ssI(),a=L&&L[i],w=ssE!=null&&active();if(!a)return close();let j=L.findIndex(e=>same(e.name,d.n));if(j===i)return toast('To jest to samo ćwiczenie');
    ssZap(()=>{if(j<0){const k=klNowy(d.n),n=w?a.sets.length:+a.sets||3;j=L.push(w?mkEx(d.n,n,k.reps):{...k,sets:n})-1}SS.polacz(L,i,j,uid())},'Superseria: '+label(a.name)+' i '+label(d.n))},
  ssX(d){ssE=d.e!=null?+d.e:null;const L=ssL(),i=ssI();if(L&&L[i])ssZap(()=>SS.rozlacz(L,i),'Superseria rozłączona')},
  exHold(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return close();const k=nz(e.name),m={...(S.settings.hold||{})};  
    if(m[k])delete m[k];else m[k]=1;S.settings.hold=m;put('settings','main');
    const msg=retarget(e);put('workouts',w.id);close();render();toast((m[k]?'Trzymasz ciężar: '+(jp(e.name)==='s'?'rośnie tylko czas':'rosną tylko powtórzenia'):'Ciężar znowu rośnie sam')+msg)},
  finish(d,el){const w=active();if(w&&gdzieS(w))stoK();const full=JSON.parse(JSON.stringify(w)),S0=w.ex.flatMap(e=>e.sets),n=S0.filter(s=>!s.done).length,L=n<S0.length?[]:zPlanu(w);  
    if(el&&n&&n<S0.length&&!(performance.now()-konT<6e3)){konT=performance.now();toast('Nieodhaczone: '+pl(n,'seria','serie','serii')+'. Przytrzymaj „Zakończ” albo stuknij jeszcze raz');
      const t=$('#toast'),a=t.getBoundingClientRect(),b=el.getBoundingClientRect();if(a.top<b.bottom&&a.bottom>b.top)t.style.bottom=innerHeight-b.top+8+'px';return}konT=NaN;  
    if(L.length)return sheet('Nic nie odhaczone',`<button class="btn sec2 wide tr-dop" data-a="zPlanuA">${zPl(L.length)}<small>${zPlC(L)}</small></button><button class="btn sec2 wide" style="margin-top:10px" data-a="zNic">Nie zapisuj treningu</button>`);
    A.zapisz(w,full)},
  zPlanuA(){close();const w=active();if(w)A.zapisz(w,JSON.parse(JSON.stringify(w)),1)},
  zNic(){close();const w=active();if(w)A.zapisz(w,JSON.parse(JSON.stringify(w)))},
  zPlanu(d,x){x=x===true;const f=wCaly,w=f&&S.workouts[f.id];if(!w||!w.end)return close();const b=x?new Set:new Set(zPlanu(f).map(q=>q.s));  
    w.ex=wKol(f.ex.map(e=>({...e,sets:e.sets.filter(s=>s.done||b.has(s)).map(s=>s.done?{...s}:{...s,done:true,p:1})})).filter(e=>e.sets.length));zNie(w,nieOd(f.ex.map(e=>({...e,sets:e.sets.filter(s=>!b.has(s))}))));
    if(!w.ex.length)return A.wUndo();put('workouts',w.id);render();const sh=$('#sheet'),y=sh.scrollTop,un=wUndoFn;wsum(w,un);sh.scrollTop=y;gone();if(!x)drg()},
  nieSil(d){const w=S.workouts[d.id];if(!w||!w.nie)return;const zs=!w.nie.every(e=>e.zs);w.nie=w.nie.map(({zs:_,...e})=>zs?{...e,zs:1}:e);put('workouts',w.id);render();const sh=$('#sheet'),y=sh.scrollTop;wsum(w,wUndoFn);sh.scrollTop=y;gone()},  
  nauX(d){if(!wNau)return;const L=wNau.L.filter(x=>x.co===d.k),w=S.workouts[wNau.id];cofnijNauke(L);wNau.L=wNau.L.filter(x=>x.co!==d.k);put('settings','main');render();if(w){const sh=$('#sheet'),y=sh.scrollTop;wsum(w,wUndoFn);sh.scrollTop=y}toast('Zostaje jak było')},
  zPlanuX(){A.zPlanu(0,true)},
  zapisz(w,full,p){stoX();wCaly=full;odetnij(w);w.ex=wKol(w.ex);restEnd=0;
    if(!w.ex.length&&!p){del('workouts',w.id);render();return toast('Trening bez serii nie został zapisany',()=>{S.workouts[full.id]=full;put('workouts',full.id);render()})}
    const la=lastSet(w);delete w.keep;w.end=la&&Date.now()-la>36e5?la+12e4:Date.now();  
    put('workouts',w.id);const{rx,stp,nau}=S.settings;wNau={id:w.id,L:ucz(w)};const L=wNau.L.length;if(L)put('settings','main');
    wUndoFn=()=>{if(L){Object.assign(S.settings,{rx,stp,nau});put('settings','main')}S.workouts[full.id]=full;put('workouts',full.id);close();render()};if(p)return A.zPlanu();render();scrollTo(0,0);wsum(w,wUndoFn)},
  wUndo(){const f=wUndoFn;wUndoFn=null;if(f)f()},
  histAll(d){const p=!!d&&d.v==='p';sheet('Historia treningów',`<div class="chips" style="margin:0 0 14px"><button data-a="histAll" data-v="l" aria-pressed="${!p}">Lista</button><button data-a="histAll" data-v="p" aria-pressed="${p}">Okładki</button></div>${p?`<p class="cap" style="padding:0 0 12px">Każdy trening to okładka i utwór z Twoich serii. Stuknij, żeby posłuchać.</p>${PLY.shelf()}`:TR.historiaAll()}`)},
  grajP(d){PLY.play(d.id,toast);gone()},
  showW(d){const w=S.workouts[d.id];if(!w)return;if(w.kind)return sheet(w.name,`<p class="cap" style="padding-left:0">${esc(dlabel(w.date))}, ${dshort(w.date)} · ${w.min}\u00a0min${w.m?' · '+cdist(w):''}</p><div class="btns" style="margin-top:12px"><button class="btn sec2" data-a="delW" data-id="${esc(w.id)}">Usuń</button></div>`);const al=PLY.albumOf(w.id);sheet(w.name,`<p class="cap" style="padding-left:0">${esc(dlabel(w.date))}, ${dshort(w.date)}${w.imp===true||w.imp===1?' · '+'przepisane z notatek':[w.end-w.start>6e4&&r((w.end-w.start)/60000)+' min',w.imp&&esc(zA(w.imp)),zPlN(w)&&pl(zPlN(w),'seria','serie','serii')+' z planu'].filter(Boolean).map(x=>' · '+x).join('')}</p>${al?PLY.tracks(al,1):`<div class="card">${w.ex.map(e=>`<div class="row"><div>${esc(e.name)}<small>${naReke(e.name)?'na rękę ':''}${e.sets.map(s=>tg(e.name,num(s.w),esc(s.r))).join(' · ')}</small></div></div>`).join('')}</div>`}${ileNie(w)?`<div class="card tr-dop"><button class="row" data-a="editW" data-id="${esc(w.id)}"><div>${w.nie.every(e=>e.zs)?'Zabrakło sił':'Nieodhaczone'}: ${pl(ileNie(w),'seria','serie','serii')}<small>${nieN(w)}</small></div>${IC.go}</button></div>`:''}${!active()&&Date.now()-lastSet(w)<4*36e5?`<button class="btn sec2 wide" style="margin-top:12px" data-a="wWroc" data-id="${esc(w.id)}">Wróć do treningu</button>`:!active()&&robione(w).length&&!rutyny().some(x=>same(x.name,w.name))?`<button class="btn wide" style="margin-top:12px" data-a="jeszcze" data-id="${esc(w.id)}">Zrób jeszcze raz</button>`:''}<div class="btns" style="margin-top:12px"><button class="btn sec2" data-a="editW" data-id="${esc(w.id)}">Popraw serie</button><button class="btn sec2" data-a="delW" data-id="${esc(w.id)}">Usuń trening</button></div>${al?`<h3 class="fh" style="margin-top:24px">Płyta z tego treningu</h3>${PLY.big(al)}`:''}`)},
  editW(d){const w=S.workouts[d.id];if(w)zPT(()=>{PT.otworz(w,plW(w));A.ewRys()})},
  wWroc(d){zPT(()=>{const w=S.workouts[d.id];if(!w||!w.end||active())return close();const b=JSON.stringify(w);PT.otworz(w,plW(w));wznow(w,PT.E.ex);selS=null;put('workouts',w.id);close();render();scrollTo(0,0);toast('Trening trwa dalej',()=>{S.workouts[w.id]=JSON.parse(b);put('workouts',w.id);render()})})},
  ewRys(y){const w=S.workouts[PT.E.id];if(!w)return close();
    sheet('Popraw: '+w.name,`<p class="cap" style="padding-left:0">${esc(dlabel(w.date))}, ${dshort(w.date)}</p>${PT.rysuj()}<button class="btn ghost wide" style="margin-top:10px" data-a="ewCw">+ Ćwiczenie</button><div class="sbar"><button class="btn wide" data-a="saveEW" data-id="${esc(w.id)}">Zapisz zmiany</button></div>`);if(y!=null)$('#sheet').scrollTop=y},
  ewOk(d){const e=PT.E.ex[+d.e],s=e.sets[+d.s],b=s.done?'':PT.brak(e,s);if(b){pisz($(`[data-ew="${d.e}:${d.s}:${b}"]`),1);return toast(b==='w'?'Wpisz ciężar':jp(e.name)==='s'?'Wpisz, ile sekund':'Wpisz liczbę powtórzeń')}s.done=!s.done;gone();A.ewRys($('#sheet').scrollTop)},
  ewSer(d){PT.seriaNowa(+d.e);gone();A.ewRys($('#sheet').scrollTop)},
  ewSil(d){const e=PT.E.ex[+d.e];e.zs?delete e.zs:e.zs=1;gone();A.ewRys($('#sheet').scrollTop)},
  ewCw(){exE=null;exCz='';sheet('Dodaj ćwiczenie',exPick('Dodaj','ewWpis'))},
  ewWpis(){const n=$('#xn').value.trim();if(!n)return toast('Podaj nazwę ćwiczenia');A.ewWez({n})},
  ewWez(d){const i=PT.dodaj(d.n);gone();A.ewRys();const x=document.querySelectorAll('.ewx')[i];if(x)x.scrollIntoView({block:'center'})},
  saveEW(d){const w=S.workouts[d.id];if(!w||!PT.E||PT.E.id!==w.id)return;
    if(wrong([...document.querySelectorAll('[data-ew]')].map(i=>[i,i.getAttribute('aria-label'),i.dataset.ew.endsWith('w')?LIM.kg:LIM.r])))return;
    const n=PT.wynik(w);if(!n.ex.length)return toast('Zostaw choć jedną serię albo usuń cały trening');
    S.workouts[w.id]=n;put('workouts',w.id);close();render();toast('Zapisano zmiany',()=>{S.workouts[w.id]=w;put('workouts',w.id);render()})},
  cardio(d){const last=cardios().sort((a,b)=>b.start-a.start);ctype=d&&d.n||last[0]&&last[0].name||'Basen';if(!CARDIO.includes(ctype))ctype='Basen';cday=trwaD()===today()?0:-1;
    sheet('Basen i cardio',`<div class="chips" style="margin-top:0">${CARDIO.map(t=>`<button data-a="ctype" data-n="${t}" aria-pressed="${t===ctype}">${t}</button>`).join('')}</div><div id="cbd">${cBody()}</div>
      <label>Kiedy</label><div class="chips"><button data-a="cday" data-v="0" aria-pressed="${!cday}">Dziś</button><button data-a="cday" data-v="-1" aria-pressed="${!!cday}">Wczoraj</button></div>
      <button class="btn wide" style="margin-top:14px" data-a="cardioSave">Zapisz</button>`)},
  ctype(d){ctype=d.n;document.querySelectorAll('[data-a=ctype]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.n===ctype)));$('#cbd').innerHTML=cBody()},
  cdSet(d){const i=$('#cdist');i.value=num(i.value)===+d.v?'':nbFmt('cdist',+d.v);nbSync(i)},  
  cday(d){cday=+d.v;document.querySelectorAll('[data-a=cday]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===cday)))},
  cardioSave(){if(wrong([[$('#cmin'),'minuty',LIM.min],[$('#cdist'),ctype==='Basen'?'metry':'kilometry',ctype==='Basen'?30000:500]]))return;const min=r(num($('#cmin').value));if(!(min>0&&min<=600))return toast('Podaj czas w minutach');
    const dv=num($('#cdist').value),m=dv>0?(ctype==='Basen'?r(dv):r(dv*1000)):0,date=shift(today(),cday),id=uid(),end=cday?+pd(date)+19*36e5:Date.now();  
    S.workouts[id]={id,kind:'cardio',name:ctype,date,start:end-min*6e4,end,min,...(m?{m}:{}),ex:[]};put('workouts',id);close();render();
    toast('Zapisano: '+ctype+', '+min+' min',()=>{del('workouts',id);render()})},
  jeszcze(d){const w=S.workouts[d.id];if(!w||active())return;const L=robione(w),id=uid();S.workouts[id]={id,date:today(),start:Date.now(),name:w.name,ex:L.map(e=>{const z=e.sets.filter(s=>s.done),q=exReps(e),l=lastSets(e.name)||z;return range(q).hi>0?mkEx(e.name,z.length,q):{name:e.name,sets:z.map((_,i)=>{const s=l[i]||l[l.length-1];return{w:s.w,r:s.r,done:false}})}})};put('workouts',id);close();tab='trening';$('#toast').classList.remove('on');render();scrollTo(0,0)},  
  delW(d){const w=S.workouts[d.id];del('workouts',w.id);close();render();toast('Usunięto trening',()=>{S.workouts[w.id]=w;put('workouts',w.id);render()})},
  restAdd(){if(restEnd<Date.now()){restEnd=Date.now();restLen=0}restEnd+=30000;restLen+=30000;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);tick()},
  async zegar(d,el){const q=el.getBoundingClientRect();try{await zegM()}catch(e){return}zegar(()=>{const w=active(),c=w&&curS(w);if(!w||!restEnd)return{ms:null};if(!c)return{ms:restEnd-Date.now(),len:restLen,nast:null};const e=w.ex[c[0]],s=e.sets[c[1]];
    return{ms:restEnd-Date.now(),len:restLen,nast:zegN(short(e.name),(num(s.w)?kg(num(s.w))+' × ':'')+(s.r||'?'))}},q.left+q.width/2,q.top+q.height/2)},
  restSkip(){restEnd=0;lsSet('fit.rest',0);tick()},
  piecOn(d){const m=+d.m;if(lsGet('fit.piecI')){$('#toast').classList.remove('on');location.href=skrM(m);return}
    try{actx=actx||new(window.AudioContext||window.webkitAudioContext);actx.resume()}catch(e){}
    pc={co:d.co,name:d.n,m,end:Date.now()+m*6e4};pcS();close();tick();toast(`${d.co}: ${m} min w ${d.s}°C. Zadzwoni, gdy Szlif zostanie na ekranie`,IOS?()=>A.piecI():null,'A przy zablokowanym?');if(IOS)$('#toast').classList.add('pie')},
  piecM(d){if(!pc)return;const v=+d.v;if(v<0&&pc.end-Date.now()<=6e4)return;if(pcD()){pc.end=Date.now();aSes('auto')}pc.end+=v*6e4;pc.m=Math.max(1,pc.m+v);pcS();piecUcz(pc.name,pc.m);put('settings','main');tick()},  
  piecS(){pc=null;lsSet('fit.piec','');aSes('auto');tick()},
  piecI(){const on=lsGet('fit.piecI');sheet('Minutnik iPhone’a',`<p class="cap" style="padding:0 0 8px">Szlif w tle nie może zadzwonić. Minutnik iPhone’a może, także przy zablokowanym ekranie. Szlif włączy go przez skrót, który składasz raz:</p><ol class="kst"><li>W aplikacji Skróty stuknij + i nazwij skrót „Szlif minutnik”.</li><li>Wyszukaj „minutnik” (po angielsku „Start Timer”) i dodaj czynność Zegara, która go włącza.</li><li>W miejscu liczby minut wybierz dane wejściowe skrótu (po angielsku „Shortcut Input”).</li></ol><a class="btn sec2 wide" href="${skrM(1)}">Wypróbuj na 1 minutę</a><button class="btn wide" style="margin-top:10px" data-a="piecIz" data-v="${on?'':1}">${on?'Wróć do minutnika w Szlifie':'Działa, używaj go'}</button>`)},
  piecIz(d){lsSet('fit.piecI',d.v);close();if(d.v&&pc){const m=Math.max(1,Math.round((pc.end-Date.now())/6e4));A.piecS();location.href=skrM(m)}else toast(d.v?'Od teraz włącza się minutnik iPhone’a':'Od teraz odlicza Szlif')},
  wagaA(e){const w=day(wDz()).weight;sheet(wDz()===today()?'Waga':wNaz(),(wagi().length>1?`<div class="card wykW" style="margin-bottom:14px;min-height:170px"></div>`:'')+wBox(w,wRef()));if(e&&e.v)$('#wt').value=d1(+e.v);if(wagi().length>1)liczby().then(()=>{const b=$('#sheet .wykW');if(b)b.innerHTML=wykW(zakresW())},()=>{})},
  saveW(d){const v=d&&d.ok?+d.ok:num($('#wt').value);if(v<20||v>400)return toast('Podaj wagę w kilogramach');const lw=oddBw(v);if(lw&&!(d&&d.ok))return askBw(v,lw);close();saveWt(v)},
  uwZap(){const v=$('#uwadr').value.trim().split(/[?#]/)[0];if(v&&!uwOk(v))return toast('Wklej cały adres, od https://claude.ai/');lsSet('fit.uwagi',v);toast(v?'Adres zapisany':'Adres usunięty');A.settings()},
  async nowe(d){await nowosci();for(const x of nowsze(nwOd))if(nwMa(x)&&!nwS.includes(x))nwS.push(x);nwOk();render();
    sheet('Co nowego',nwSek('Nowe',nwS.length<10?nwS:[])+GRUPY.map(([g,t])=>nwSek(t,nwGr(g),g)).join(''),'',d&&d.u?'':null,'nws')},
  nwSt(d,el){const L=nwGr(d.g);nwR.add(d.g);el.outerHTML=L.slice(3).map(nwRow).join('');gone()},
  async nwGo(d){if(d.k)nwL=nwKol().filter(x=>x.k===d.k||!nwPr(x));nwI=d.k?nwL.findIndex(x=>x.k===d.k):nwI+1;const x=nwL[nwI];close();$('#toast').classList.remove('on');if(!x)return A.nwEnd();const s=await NWG[x.k](x),el=$(s);upBar();if(!el)return toast(x.b||x.w);tu(el);if(x.k==='mail')pokazPrzes(el)},
  nwEnd(){nwI=-1;upBar()},
  settings(d){const sec=d&&d.s,u=ustU();if(sec)return void u.then(()=>SET[sec](),()=>{});u.catch(()=>{});const g=S.settings;
    sheet('Ustawienia',`<div class="card">${[['dieta','Dieta',dietTxt(g)],
      ['dane','Dane',(store.ok?'':'Zapis nie działa · ')+'Kopia '+(S.backupAt?ago(S.backupAt):'jeszcze nie zrobiona')],
      ['info','O aplikacji',`Wersja ${VER}${up.v?', gotowa nowsza':up.at&&!up.dl?', najnowsza':''} · prywatność`]].map(([k,t,x])=>`<button class="row" data-a="settings" data-s="${k}"><div>${t}<small>${esc(x)}</small></div>${IC.go}</button>`).join('')}<button class="row" data-a="nowe" data-u="1"><div>Co nowego<i class="krw"${nwIl()?'':' hidden'}></i>${nwIl()?`<small>${pl(nwIl(),'nowa rzecz','nowe rzeczy','nowych rzeczy')}</small>`:''}</div>${IC.go}</button>${uwRow()}</div>`)},
  ob(d){const demo=!!(d&&d.demo),z=demo?' data-demo="1"':'';  
    sheet('',`<div class="wel zpw"><div>${demo?'<p class="obs">Podgląd, nic się nie zapisze</p>':''}<h1 id="sht">Trening i makro. Wystarczy.</h1><p>Bez konta. Wpisy zostają w telefonie.</p></div><button class="btn wide" data-a="obGo" data-t="dieta"${z}>Zapisz posiłek</button><button class="btn wide" data-a="obGo" data-t="trening"${z}>Zacznij trening</button>${demo?'':'<button class="btn ghost wide" data-a="lang">English version</button>'}<p class="wz">${ZDRK}</p></div>`,'',undefined,'full')},
  obGo(d){close();if(d.demo)return toast('To był podgląd. Twoje dane są bez zmian.');lsSet('fit.zdr',String(Date.now()));if(d.t==='trening'){tab='trening';render()}else nwDod()},
  cel(d){const pr=S.settings.prof||{},y=new Date().getFullYear(),w=lastW(),ma=S.settings.kcal>0;  
    ob={goal:d.g||pr.goal,sex:pr.sex,age:pr.by?wiekOf(y-pr.by):'',by:pr.by,h:pr.h||0,h0:pr.h||0,w:w||0,act:pr.act||'troche',tr:trN()||pr.tr||0,k:pr.k||1,preg:pr.preg||0,z:ma?null:zDni(10)};
    const grp=(l,k,L)=>`${l?`<label>${l}</label>`:''}<div class="chips zpc" role="group" aria-label="${l||'Cel'}">${L.map(([v,t])=>chip(k,v,t)).join('')}</div>`;
    sheet('Cel kalorii',`${grp('','goal',OBG)}${grp('Płeć, tylko do wzoru','sex',SEXL)}${grp('Wiek','age',WIEK)}${ma||ob.preg||d.s?`<div id="obpg"${ob.sex==='M'?' hidden':''}>${grp('Ciąża lub karmienie piersią','preg',[[0,'Nie'],[1,'Ciąża'],[2,'Karmię']])}</div>`:''}<div class="mr"><div class="mrr"><label for="obw">Waga</label>${nbx('obw',w?d1(w):'','Waga','kg',4.4,' ')}</div><div class="mrr" id="obhb" hidden><label for="obh">Wzrost</label>${nbx('obh',ob.h||'','Wzrost','cm',3.4,' ')}</div></div>${pasH()}<div id="obk">${nbx('sk','','Cel','kcal dziennie',4.6,'?')}</div><div id="obt"></div><div class="sbar"><button class="btn wide" data-a="calcSave" id="obz">Zapisz</button><button class="btn ghost wide" data-a="celM" id="obs">Wpisz własne kcal</button></div>`);
    calcUpd()},
  nstep(d){const c=NB[d.t],el=$('#'+d.t);if(!c||!el)return;let v=num(el.value);const n=+d.n,lo=n<0&&v>0?Math.min(c.min,v):c.min;  
    const st=nbSt(c,v);if(!(v>0)&&!ETY.some(q=>q[0]===d.t))v=nbStart(d.t)+(d.t==='obw'||d.t==='obh'?n*c.st:0);else v=c.snap?(n>0?Math.floor(v/st+1e-9)*st+st:Math.ceil(v/st-1e-9)*st-st):r1(v+st*n);
    el.value=nbFmt(d.t,Math.min(c.max,Math.max(lo,v)));nbSync(el)},
  obSet(d){ob[d.k]=d.k==='preg'?+d.v:d.v;ob.own=0;if(d.k==='sex'){const pg=$('#obpg');if(pg)pg.hidden=d.v==='M';if(d.v==='M')ob.preg=0}
    document.querySelectorAll('#sheet [data-a=obSet]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===String(ob[b.dataset.k]))));calcUpd()},  
  calcSave(){calcRead();const o=calcRes(),nie=o.blocked==='ponizej18'||o.blocked==='ciaza',k=nie?0:num($('#sk').value),g=S.settings,b=obBrak();if(!nie&&goalBad())return;
    if(!nie&&!(k>0))return toast('Podaj jeszcze: '+b.join(', '));if(!nie&&k<800)return toast(TXT.k800);
    if(!o.blocked&&ob.h&&zaNisko(o,k))return;const lw=ob.w&&oddBw(ob.w);if(lw&&ob.okw!==ob.w){ob.okw=ob.w;return toast('Waga '+d1(ob.w)+'\u00a0kg? Ostatnio było '+d1(lw)+'\u00a0kg. Popraw ją albo zapisz jeszcze raz')}
    const pr={act:ob.act,tr:ob.tr},wz=!o.blocked&&Math.abs(k-o.kcal)<100;if(ob.goal)pr.goal=ob.goal;if(ob.sex)pr.sex=ob.sex;if(ob.age)pr.by=obBy();if(ob.h>=100&&ob.h<=250)pr.h=ob.h;
    if(ob.preg&&ob.sex!=='M')pr.preg=ob.preg;const m=o.blocked?ob.k:o.k;if(m!==1)pr.k=m;  
    if(nie)Object.assign(g,{kcal:0,p:0,f:0,c:0,band:null,pr:null});
    else if(o.blocked)Object.assign(g,wlasny(r(k),g.p),{band:null,pr:null});
    else{Object.assign(g,wz&&k===o.kcal?{kcal:k,p:o.pm,f:o.f,c:o.c}:wlasny(r(k),o.pm),{band:bandOf(r(k),o.floor),pr:o.p});if(wz){pr.at=today();if(o.k===1)pr.pocz=bandPocz(r(k),o.floor)}}  
    g.prof=pr;put('settings','main');if(ob.w>=30&&ob.w<=400&&ob.w!==lastW()){day(today(),1).weight=ob.w;put('days',today())}
    ob=null;close();render();toast(nie?'Bez celu kalorii':'Cel: '+r(k)+' kcal'+(k<1200?'. '+KLOW:''))},
  async lang(){  
    try{const res=await fetch(DRUGI+'?u='+Date.now(),{cache:'no-store',signal:naCzas(8e3)});if(!res.ok||!(await res.text()).includes('<html lang="'+INNY+'"'))throw 0}catch(e){return toast('Nie mogę teraz zmienić języka. Sprawdź internet.')}
    naDrugi(S);persist();flushNow();location.href=DRUGI},
  privacy(){ustU().then(()=>A.privacy(),()=>{})},  
  upNow(){upGo()},
  upCheckNow(){upCheck(true)},
  wipeAsk(){sheet('Usunąć wszystkie dane?',`<p class="cap" style="padding-left:0">Z tego urządzenia zniknie cały dziennik, treningi, plany i ustawienia${NATIVE?', także kopie dzienne z folderu Kopie':''}. Tego nie da się cofnąć.</p><p class="cap" style="padding-left:0">Kopia zapasowa: ${S.backupAt?ago(S.backupAt):'jeszcze nie zrobiona'}.</p><div class="btns"><button class="btn sec2" data-a="backup">Zrób kopię</button><button class="btn" data-a="wipe">Usuń wszystko</button></div>`)},
  async wipe(){  
    restEnd=0;restLen=0;par=null;try{wake(false)}catch(e){}
    await wipeAll();  
    setS(blank());cur=today();tab='dieta';close();render();tick();toast('Wszystkie dane usunięte z tego urządzenia')},
  lic(){sheet('Teksty licencji',`<div class="card">${LICS.map(([t],i)=>`<button class="row" data-a="licShow" data-i="${i}"><div>${esc(t)}</div></button>`).join('')}</div>`)},
  licShow(d){const[t,f]=LICS[+d.i]||[];if(!f)return;sheet(t,'<p class="cap" id="lct" style="padding-left:0"><span class="spin"></span> Wczytuję</p>');fetch(f,{signal:naCzas(6e3)}).then(r=>{if(!r.ok)throw new Error(r.status);return r.text()})
    .then(x=>{if($('#lct'))sheet(t,`<pre class="lic">${esc(x)}</pre><button class="btn sec2 wide" data-a="lic">Wróć do listy</button>`)}).catch(()=>{if($('#lct')){A.lic();toast('Nie mogę otworzyć tego pliku bez internetu')}})},
  setGoal(d){S.settings.kcal>0?A.celM():A.cel({s:d&&d.s})},  
  celM(){const g=S.settings,k=g.kcal>0;ob=null;
    sheet('Cel kalorii',`<div id="obk" class="zpz">${nbx('sk',k?g.kcal:'','Cel','kcal dziennie',4.6,'?')}</div>${pasH()}<div id="zpt"></div><div class="mr"><div class="mrr"><label for="sp">Białko</label>${nbx('sp',g.p>0?g.p:'','Białko','g',3.6,'?')}</div></div><div class="sbar"><button class="btn wide" data-a="saveS">Zapisz</button></div><div class="btns zpg"><button class="btn ghost" data-a="cel" data-s="1">${k?'Policz od nowa':'Policz za mnie'}</button>${k?'<button class="btn ghost" data-a="celN">Bez celu</button>':''}</div>`);
    celMT()},
  celN(){$('#sk').value=$('#sp').value='';A.saveS()},
  propNie(){close();S.settings.propNie=1;put('settings','main');render()},
  celP(){const c=celStan();if(c.z)celPS(c)},
  poczOk(d){close();const c=celStan(),pr=S.settings.prof;if(!pr)return;if(+d.v&&c.np)celNp(c.np,c.k);else{delete pr.pocz;put('settings','main');render()}},
  revOk(){close();const v=revNow();if(!v||v.kind!=='propozycja')return render();celNp(v.np,v.k)},
  revWait(){close();const pr=S.settings.prof,v=revNow();if(!pr)return;pr.next=shift(today(),v&&v.woda?14:28);put('settings','main');render()},
  saveS(){const o={},el=id=>$('#'+id),bylo=JSON.parse(JSON.stringify(S.settings)),cof=()=>{S.settings=bylo;put('settings','main');render()};let k=0;
    if(goalBad())return;
    if(el('sk')){k=num(el('sk').value);if(k>0&&k<800)return toast(TXT.k800);
      const pr=S.settings.prof||{},P=k>0&&pr.sex&&pr.by&&pr.h&&lastW()?plan(fromProf(pr,lastW(),new Date().getFullYear())):null;
      if(P&&!P.blocked&&zaNisko(P,k))return;
      const g=S.settings,p=r(num(el('sp').value));
      if(r(k)!==g.kcal||p!==g.p){if(g.kcal>0&&!k)o.propNie=1;Object.assign(o,wlasny(r(k),p),{band:null,pr:k&&p===g.p&&g.pr||null});if(g.prof){delete g.prof.at;delete g.prof.pocz}}  
    }
    Object.assign(S.settings,o);put('settings','main');close();render();if(k!==bylo.kcal||k&&k<1200)toast(k?'Cel: '+r(k)+' kcal'+(k<1200?'. '+KLOW:''):'Bez celu kalorii',cof)},
  basX(){lsSet('fit.bas',today());dkS=null;render();gone();toast('Pominięte na dziś',()=>{lsSet('fit.bas','');render()})},
  nagLater(){S.nagAt=Date.now()+3*864e5;persist();render()},
  async backup(){
    const json=JSON.stringify(S),name='szlif-'+today(),done=()=>{S.backupAt=Date.now();persist();close();render();toast('Kopia gotowa. Trzymaj ją w Plikach albo na dysku.')};
    for(const[ext,type]of[['.json','application/json'],['.txt','text/plain']]){
      try{const f=new File([json],name+ext,{type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return done()}}catch(e){if(e&&e.name==='AbortError')return}
    }
    try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));a.download=name+'.json';document.body.appendChild(a);a.click();a.remove();done()}
    catch(e){sheet('Kopia danych',`<p class="cap" style="padding-left:0">Zaznacz całość, skopiuj i zachowaj w Notatkach.</p><textarea readonly style="min-height:200px">${esc(json)}</textarea>`)}
  },
  imp(){sheet('Wczytaj kopię',`<label class="btn sec2 wide" for="imf" id="imn" style="margin:0;font-size:17px;cursor:pointer">Wybierz plik z kopią</label><input id="imf" type="file" hidden><label for="imt">Albo wklej treść kopii</label><textarea id="imt" style="min-height:120px"></textarea><button class="btn wide" style="margin-top:12px" data-a="impGo">Wczytaj i połącz z obecnymi danymi</button>`)},
  async impGo(){let f=$('#imf').files[0],t='';
    try{t=f?await f.text():$('#imt').value;if(!t.trim())return toast(f?'Ten plik jest pusty. Wybierz inną kopię':'Najpierw wybierz plik albo wklej kopię');const o=JSON.parse(t);if(!toKopia(o))throw 0;
      const{stan,n}=polacz(S,wJezyku(o)),was=JSON.stringify(S),po=x=>{setS(x);fixS();persist();render()};  
      po(stan);close();toast('Wczytano '+pl(n,'wpis','wpisy','wpisów'),()=>po(JSON.parse(was)));
    }catch(e){if(/[,;\t]/.test(t.slice(0,300).split('\n')[0])&&!/^\s*[{[]/.test(t)&&await histU().then(async()=>hsPlik(f?await f.arrayBuffer():t),()=>true))return;  
      toast(/^\s*\{/.test(t)?'Ta kopia jest uszkodzona, nic się nie zmieniło. Wybierz inną':'To nie jest kopia ze Szlifu. Wybierz plik „szlif” z datą')}
  }
};
let rep=null;  
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('[data-rep]');if(!b||e.button>0)return;if(rep)clearTimeout(rep.t);
  const o=rep={b,n:0,t:0},go=()=>{if(rep!==o||!b.isConnected)return;o.n++;A[b.dataset.a](b.dataset,b);o.t=setTimeout(go,o.n<6?150:60)};o.t=setTimeout(go,450)});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{if(rep)clearTimeout(rep.t)}));
let konT=NaN,trz=null;document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.wkb [data-a=finish]');trz=null;if(!b||e.button>0)return;trz={b,t:performance.now()};b.classList.add('tr-trz')});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{const o=trz;trz=null;if(!o)return;o.b.classList.remove('tr-trz');if(ev==='pointercancel'||performance.now()-o.t<500||!o.b.isConnected||document.elementFromPoint(e.clientX,e.clientY)!==o.b)return;
  Object.assign(shut,{t:performance.now()+300,x:e.clientX,y:e.clientY,k:''});setTimeout(()=>{if(active())A.finish()},60)}));
const SW='switch'in HTMLInputElement.prototype;
let wd=null;
const whSw=()=>SW?'<input type="checkbox" switch tabindex="-1" aria-hidden="true">':'',whIn=(e,s)=>['w','r'].map(f=>{const n=whNb(e,f,s[f]);return`<div class="wh" data-w="${f}" aria-hidden="true"><i>${n[0]}</i><i>${n[1]}</i><em${f==='w'&&naReke(e.name)?' class="tr-rk"':''}>${f==='r'?jp(e.name):BWX.test(e.name)?'+kg':naReke(e.name)?'kg na<br>rękę':'kg'}</em>${whSw()}</div>`}).join('');
const whVal=(o,n)=>whAt(o.b,o.st,n),whSet=o=>{setVal(o.w,o.ei,o.si,o.f,qVal(o.e,o.f,whVal(o,o.n)));whTick(o)};
const whPx=(run,dy)=>{const a=Math.abs(run);return run*dy<0||a<48?24:a<168?15:9};  
const whOb=(g,y)=>{const q=g.getBoundingClientRect(),k=y<q.top+28?0:y>q.bottom-28?1:-1;return k<0||!g.children[k].textContent?0:k?1:-1};  
const whT=(o,e)=>Array.from(e.changedTouches).find(t=>t.identifier===o.id);
document.addEventListener('touchstart',e=>{if(wd&&!Array.from(e.touches).some(t=>t.identifier===wd.id))whDrop();
  const t0=!wd&&e.target.closest?e.target:null,g=t0&&(t0.closest('.wh')||t0.matches('.set.nx.pis>input[data-f]')&&t0.parentNode.querySelector(`.wh[data-w=${t0.dataset.f}]`)),row=g&&g.closest('.set'),w=row&&active();if(!w)return;  
  const ei=+row.dataset.e,si=+row.dataset.s,x=w.ex[ei],s=x&&x.sets[si];if(!s)return;const f=g.dataset.w,{st,none,b}=whR(x,f,s[f]),t=e.changedTouches[0],k=1e-9;
  const o=wd={g,row,w,e:x,ei,si,f,b,st,none,id:t.identifier,y:t.clientY,t0:performance.now(),pos:0,run:0,n:0,on:0,ob:t0.closest('.wh')?whOb(g,t.clientY):0,
    lo:Math.ceil((f==='r'?1:0)/st-k)-Math.ceil(b/st-k),hi:Math.floor(WHMX[f]/st+k)-Math.floor(b/st+k)};o.ht=setTimeout(()=>{if(wd===o&&!o.on)whOpen(o)},260)},{passive:true});
document.addEventListener('touchmove',e=>{const o=wd,t=o&&whT(o,e);if(!t)return;let dy=o.y-t.clientY;
  if(!o.on){if(Math.abs(dy)<6)return;dy-=Math.sign(dy)*5;whOpen(o)}  
  o.run+=o.run*dy<0?dy*5:dy;o.pos=Math.min(o.hi+.35,Math.max(o.lo-.35,o.pos+dy/whPx(o.run,dy)));
  const n=Math.min(o.hi,Math.max(o.lo,r(o.pos)));if(n!==o.n&&Math.abs(o.pos-o.n)>.6){o.n=n;whSet(o)}  
  o.y=t.clientY;whDraw(o)},{passive:true});
function whOpen(o){  
  clearTimeout(o.ht);o.on=1;const q=o.g.getBoundingClientRect(),d=o.dr=document.createElement('div'),vv=window.visualViewport;
  d.className='drum';d.setAttribute('aria-hidden','true');d.innerHTML=`<i>${o.f==='r'?jp(o.e.name):BWX.test(o.e.name)?'+kg':'kg'}</i>`+'<b></b>'.repeat(5);o.bs=d.querySelectorAll('b');
  const st=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--st'))||0;d.style.left=r(o.f==='w'?q.right+6:q.left-138)+'px';d.style.top=r(Math.max((vv?vv.offsetTop:0)+st+6,q.top-166))+'px';
  document.body.append(d);o.in=o.row.querySelector(`input[data-f="${o.f}"]`);o.in.classList.add('dw');o.g.style.color='var(--bg)';if(o.none)whSet(o);whDraw(o)}
function whDraw(o){o.g.style.setProperty('--wy',(o.pos*18).toFixed(1)+'px');o.bs.forEach((b,j)=>{const i=o.n+j-2,a=i-o.pos,u=Math.abs(a);b.textContent=i<o.lo||i>o.hi?'':kg(whVal(o,i));b.style.transform=`translateY(${(a*46).toFixed(1)}px) scale(${(1-.52*Math.min(1,u)).toFixed(3)})`;b.style.opacity=(j===2?1:Math.max(0,Math.min(.5,.8-.4*u))).toFixed(2)})}
function whClose(o){  
  clearTimeout(o.ht);clearTimeout(o.tt);wd=null;if(!o.on)return;const a=document.activeElement;
  o.in.classList.remove('dw');o.g.style.cssText='';put('workouts',o.w.id);if(a&&a.matches('.set input'))a.blur();if(o.f==='w')wuSet(o.e,o.ei);if(o.run&&!lsGet('fit.kolo')){lsSet('fit.kolo','1');const h=$('#whh');if(h)h.remove()}}
function whDrop(){const o=wd;if(!o)return;whClose(o);if(o.dr)o.dr.remove()}  
const whEnd=e=>{const o=wd,t=o&&whT(o,e);if(!t)return;
  if(!o.on&&e.type==='touchend'&&shut.k!==''&&performance.now()-shut.t<dwaR(o.g)&&Math.hypot(t.clientX-shut.x,t.clientY-shut.y)<20){whClose(o);if(e.cancelable)e.preventDefault();return}  
  const ob=!o.on&&e.type==='touchend'&&o.row.isConnected&&o.ob;
  if(ob){whOpen(o);o.dr.getBoundingClientRect();o.run=ob;if(!o.none){o.n=ob;whSet(o)}}  
  whClose(o);
  if(o.on){o.pos=o.n;o.dr.classList.add('off');whDraw(o);o.g.style.cssText='';setTimeout(()=>o.dr.remove(),320);if(!o.run&&e.cancelable)e.preventDefault()}
  else if(e.type==='touchend'&&o.row.isConnected){e.preventDefault();const i=o.row.querySelector(`input[data-f="${o.f}"]`);if(coarse()&&o.row.matches('.set.nx'))o.row.classList.add('pis');i.focus();i.select()}  
  if(SW)setTimeout(()=>{const s=o.g.isConnected&&!(ob&&wd&&wd.g===o.g)&&o.g.querySelector('input');if(s)s.outerHTML=whSw()},ob?400:0)};  
document.addEventListener('touchend',whEnd,{passive:false});document.addEventListener('touchcancel',whEnd);
function whTick(o){  
  if(!SW){try{if(navigator.vibrate)navigator.vibrate(8)}catch(_){}return}
  const s=o.g.querySelector('input'),left=o.t0+230-performance.now();if(!s)return;if(left>0){o.tt=o.tt||setTimeout(()=>{o.tt=0;if(wd===o)whTick(o)},left);return}
  o.sd=!o.sd;s.style.left=o.sd?'-300%':'300%';s.getBoundingClientRect()}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]'),k=el?JSON.stringify(el.dataset):'',n=performance.now(),p=dot>0&&dot<=n&&n-dot<5e3?dot:n;dot=0;  
  if(e.target.id==='okf')return;  
  if(e.detail){if(zaSzybko(el,n,p)&&k!==shut.k&&Math.hypot(e.clientX-shut.x,e.clientY-shut.y)<20)return e.preventDefault();Object.assign(shut,{t:n,p,x:e.clientX,y:e.clientY,k,tk:el&&el.dataset.a==='tick'})}
  if(e.target.matches('#shade,#shade>i')){const k=dotK;dotK=0;if(!k||!wpisane()&&!($('#q')||{value:''}).value.trim())odsun();return}  
  if(!el)return;if(rep&&rep.b===el&&rep.n){rep=null;return}rep=null;unbad();if(A[el.dataset.a])A[el.dataset.a](el.dataset,el);
  if(e.detail){shut.t=performance.now();shut.p=p}  
});
document.addEventListener('input',e=>{
  const t=e.target;t.removeAttribute('aria-invalid');if(t.matches('#sheet :is(input,textarea):not(#q,#tzq,#rn,#xn,#code,#zkq,[type=file],[type=checkbox])'))brud=1;if(t.className==='mwq')rosnie(t);
  if(zpWpis&&zpWpis(t))return;
  if(t.id==='zpt')return void planT().then(()=>zpRusz(),()=>{});  
  if(t.id==='rn'){const x=S.routines[t.dataset.id],n=t.value.trim();if(x&&n){x.name=n;put('routines',x.id);klRys();document.querySelectorAll('[data-a=plNaz]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n))}return}
  if(t.dataset.hn!=null)return hsWpis(t);
  if(t.id==='q'){if(t.rows)Object.assign(mowP,{t:t.value,at:Date.now(),n:ileW()});if(t.value)$('#toast').classList.remove('on');t.rows?mowTrwa():flist()}else if(t.id==='g')pv();  
  else if(t.closest('.zdg'))zdWpis(t);
  else if(t.id==='etn'&&ety&&ety.wl)wlLicz('etn');
  else if(NB[t.id])nbSync(t,t);
  else if(t.id==='tzq')tzMowi();else if(t.dataset.tz){TZ.popraw(t.dataset.k,{[t.dataset.tz]:num(t.value)||0});tzRys(1)}  
  else if(t.id==='xn'){if(exCz&&t.value.trim())exCzU('');$('#xl').innerHTML=exList();$('#xb').hidden=!t.value.trim()}
  else if(t.dataset.ew)ewZm(t);
  else if(t.dataset.f){const w=active(),f=t.dataset.f,v=t.value.replace(',','.'),s=w&&((w.ex[+t.dataset.e]||{}).sets||[])[+t.dataset.s];if(s&&!(s.done&&badNum(v,f==='w'?LIM.kg:LIM.r))){setVal(w,+t.dataset.e,+t.dataset.s,f,v,t);put('workouts',w.id)}}  
});
$('#okf').addEventListener('cancel',()=>OKO&&OKO.zwolnij());  
document.addEventListener('change',e=>{if(e.target.id==='mpo')return mpZm(+e.target.value);
  const t=e.target;
  if(t.dataset.f){const w=active(),e=+t.dataset.e,s=+t.dataset.s,f=t.dataset.f;
    if(w&&w.ex[e]&&w.ex[e].sets[s]&&w.ex[e].sets[s].done&&setBad(e,s)){setVal(w,e,s,f,(t.dataset.was||'').replace(',','.'));t.removeAttribute('aria-invalid')}  
    t.dataset.was=t.value;if(w)put('workouts',w.id)}
  else if(t.id==='dzien'){if(/^20\d\d-\d\d-\d\d$/.test(t.value)){t.blur();A.idz({k:t.value})}}
  else if(t.id==='imf'){const f=t.files&&t.files[0];$('#imn').textContent=f?f.name:'Wybierz plik z kopią'}
  else if(t.id==='hsf'){const f=t.files&&t.files[0];t.value='';if(f)f.arrayBuffer().then(hsPlik)}
  else if(t.id==='okf'){const f=t.files&&t.files[0];t.value='';if(f)okoFoto(f)}
  else if(t.id==='etf'||t.id==='etg'){const f=t.files&&t.files[0];t.value='';if(f)etyFoto(f)}
  else if(t.id==='prf'){const f=t.files&&t.files[0];t.value='';if(f)parPhoto(f)}
});
document.addEventListener('paste',e=>{const q=e.target,t=q.id==='zkq'&&(e.clipboardData?.getData('text/plain')||'').trim();if(t&&/\n/.test(t)){e.preventDefault();q.value=[q.value.trim(),...naRzeczy(t)].filter(Boolean).join(', ')}});  
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;if(e.target.id==='q'){const mow=e.target.rows;if(mow)e.preventDefault();e.target.blur();if(!zd&&!mow)A.online()}else if(e.target.id==='code')A.codeGo();else if(e.target.id==='zkq')A.zkDop();else if(e.target.id==='tzq'||e.target.dataset.tz){e.preventDefault();e.target.blur()}else if(e.target.id==='kin')A.kcDod({},e.target);else if(e.target.closest('.zdg'))e.target.blur()});  
document.addEventListener('focusin',e=>{const t=e.target;if(t.dataset&&t.dataset.f)t.dataset.was=t.value;  
  if(t.matches&&t.matches('input[inputmode=numeric],input[inputmode=decimal]')){t.select();setTimeout(()=>{if(document.activeElement===t)try{t.select()}catch(_){}},0)}});  
const inSh=el=>!!el.closest('#sheet'),wDif=v=>{const x=r1(v-r1(wRef()));return x?(x>0?'+':'−')+d1(Math.abs(x))+' kg':'bez zmian'};
const zkX=el=>S.lista[el.dataset.id];
pasInit({
  g:{u:'g',min:1,max:2000,st:gsl,val:el=>(itm(el.dataset.id)||{}).g,name:el=>short(itm(el.dataset.id).name),side:(el,v)=>{const i=itm(el.dataset.id);return r((i.kcal||0)*v/i.g)+' kcal'},live(el,v){const i=itm(el.dataset.id),b=el.parentNode.querySelector('.kc');if(b&&i)b.textContent=r((i.kcal||0)*v/i.g);if(i)flPod(el,v,(i.kcal||0)*v/i.g)},
    save(el,v){pasZn();const i=itm(el.dataset.id),um=uczM([[i.name,i.mj,i.g,v]]),u=setG(i,v),s=inSh(el);toast(short(i.name)+': '+gf(v)+' g',()=>{u();um();if(s&&el.isConnected){el.querySelector('b').textContent=gf(i.g);const b=el.parentNode.querySelector('.kc');if(b)b.textContent=r(i.kcal);flPod(el,i.g,i.kcal)}})},
    tap(el,x,y){if(fresh(el))return;A.editItem({id:el.dataset.id,juz:1});const g=$('#g');if(g)pisz(g,1);gone(x,y)}},  
  zd:{u:'g',min:1,max:2000,st:gsl,sam:el=>{const x=zd[+el.dataset.j];return x&&x.il},val:el=>zd[+el.dataset.j].g,name:el=>short(zd[+el.dataset.j].name),side:(el,v)=>r(zd[+el.dataset.j].kcal*v/100)+' kcal',live(el,v){el.parentNode.querySelector('.kc').textContent=r(zd[+el.dataset.j].kcal*v/100)},save(el,v){A.zdIl({j:el.dataset.j,v})},
    tap(el,x,y){const j=el.dataset.j,q=zd[+j];if(!q||fresh(el))return;zd.popr=1;el.outerHTML=`<span class="zdg"><input data-j="${j}" inputmode="decimal" autocomplete="off" aria-label="Gramy: ${esc(q.name)}" value="${gf(q.g)}"><i>g</i></span>`;pisz($(`.zdg [data-j="${j}"]`),1);gone(x,y)}},
  kk:{u:'kcal',min:10,max:5000,st:()=>50,val:el=>r((itm(el.dataset.id)||{}).kcal),name:el=>short(itm(el.dataset.id).name),side:()=>'',save(el,v){const i=itm(el.dataset.id),u=setK(i,v),s=inSh(el);toast(short(i.name)+': '+r(v)+' kcal',()=>{u();if(s&&el.isConnected)el.querySelector('b').textContent=r(i.kcal)})},
    tap(el,x,y){if(fresh(el))return;A.editItem({id:el.dataset.id});const g=$('#kk');if(g)pisz(g,1);gone(x,y)}},
  wt:{u:'kg',min:20,max:400,st:()=>.1,val:()=>wRef(),name:wNaz,side:(el,v)=>wDif(v),live(el,v){const b=el.parentNode.querySelector('[data-a=wSame]');el.querySelector('b').textContent=d1(v);if(b)b.innerHTML=v===wRef()?`Zapisz ${d1(v)}\u00a0kg`:`${d1(v)}\u00a0kg<small>Puść i zapisz</small>`},save(el,v){saveWt(v)},tap(el,x,y){if(fresh(el))return;A.wagaA();const w=$('#wt');if(w)w.focus();gone(x,y)}},
  nb:{of(el){const id=el.dataset.t,c=NB[id],i=$('#'+id),was=i.value,b=num(was)>0?num(was):nbStart(id);  
    return{u:el.dataset.u,min:c.min,max:c.max,st:v=>nbSt(c,v),val:()=>b,name:()=>el.dataset.l,side:(_,v)=>id==='g'?r(pick.f.kcal*v/100*(pick.n||1))+' kcal':id==='eg'?r(num($('#ek').value)*v/100)+' kcal':id==='wt'&&lastW()?wDif(v):id==='pod'?POD.podKc(v):'',live(_,v){i.value=v===b&&was?was:nbFmt(id,v);nbSync(i)},save(){pasZn()},tap(_,x,y){if(!fresh(el)){pasZn();pisz(i,1);gone(x,y)}}}}},
  ew:{of(el){const f=el.dataset.f,w=f.endsWith('w'),i=$(`input[data-ew="${f}"]`),was=i.value,b=num(was);
    return{u:w?'kg':'powt.',min:0,max:w?LIM.kg:100,st:()=>+el.dataset.st,val:()=>b,name:()=>el.dataset.l,live(_,v){i.value=v===b?was:cm(Math.round(v*100)/100);ewZm(i)},save(){},tap(){if(!fresh(el))pisz(i,1)}}}},
  kl:{of(el){const f=el.dataset.f,x=klPl(),e=x&&x.ex[klI];if(!e)return{val:()=>-1};  
    const z=klZ(e),t=cel(e),b=f==='s'?+e.sets||1:f==='lo'?z.lo:f==='hi'?z.hi:t?t.w:TR.gryf(e.name)?20:10,st=f==='w'?stepFor(e.name):1;
    const na=v=>{const n=zmien(e,f,v);if(f==='w')n.kd=kdOf(e.name);return n},pokaz=(n)=>{const c=cel(n),q=TR.wiersz(n,c),k=$('.klk.on');if(!k)return;k.querySelector('.plr b').innerHTML=q.cel;k.querySelector('.plr small').textContent=q.pod;
      const y=klZ(n);for(const g of['lo','hi'])if(g!==f)k.querySelector(`[data-f=${g}] b`).textContent=y[g];if(f==='w'&&TR.naGryf({...n,t:c})){const s=$('.szb');if(s){s.innerHTML=TR.szb({...n,t:c});s.closest('.plk').classList.add('cicho')}}};
    const save=(_,v)=>{x.ex[klI]=na(v);klZap(x)};
    return{u:f==='w'?'kg':f==='s'?'':'powt.',min:f==='w'?0:1,max:f==='w'?LIM.kg:f==='s'?10:100,st:v=>f!=='w'&&f!=='s'&&v>=30?5:st,val:()=>b,name:()=>f==='s'?'Serie':f==='w'?label(e.name):'Powtórzenia '+(f==='lo'?'od':'do'),
      live(_,v){pokaz(v===b?e:na(v));if(v===b&&f==='w'&&!t)el.querySelector('b').textContent='–'},save,
      tap(_,px){if(fresh(el))return;const q=el.getBoundingClientRect(),d=px<q.left+q.width/2?-1:1,s=f!=='w'&&f!=='s'&&b+d>=30?5:st,v=f==='w'&&!t?b:Math.round((b+d*s)*100)/100;if(v>=this.min&&v<=this.max)save(_,v)}}}},
  zk:{u:'',min:0,max:5000,st:(v,el)=>zkX(el).j.st,val:el=>iloscL(zkX(el)),name:el=>krotko(zkX(el).name),side:(el,v)=>v?(zkX(el).j.u==='g'||zkX(el).j.u==='kg'?'':'ok. '+gf(v*zkX(el).j.g)+' g'):'nie kupuję',
    save(el,v){const x=zkX(el),o={...x},k=S.bought[x.id]&&{...S.bought[x.id]};x.n=v;if(x.ok&&S.bought[x.id]&&v>0){S.bought[x.id].q=r(v*x.j.g);S.bought[x.id].u=Date.now()}zkPut();if(v)return;if(x.ok)odhacz(x,0);zkPut();zakShow();render();toast('Bez: '+krotko(x.name),()=>{delete x.n;Object.assign(x,o);if(o.ok&&k)S.bought[x.id]=k;zkPut();zakShow();render()})}},  
  zkd:{u:'dni',min:1,max:14,st:()=>1,val:()=>glowa().dni,name:()=>'Zakupy na',live(el,v){for(const e of document.querySelectorAll('#sheet pas-n[data-k=zk]')){const x=zkX(e);if(x&&x.n==null&&!x.ok)e.querySelector('b').textContent=zkL(ile(x,v))}},save(el,v){glowa().dni=v;zkPut();zakShow();render()}},
  st:{of(el){const x=stX(sT.o);return{jed:v=>jedS(x.u,v),u:'',min:0,max:50,st:()=>x.st,val:()=>ileNa(sT.k,sT.t,x),name:()=>x.k,side:(_,v)=>r(x.kcal*x.g*v/100)+' kcal',live(_,v){el.querySelector('i').textContent=jedS(x.u,v)},
    save(_,v){stUst(x,v);stOdsw(x)}}}},
  min:{u:'min',min:5,max:600,st:()=>5,val:el=>+el.querySelector('b').textContent,name:()=>'Czas',save(el,v){cmin=v;render()},tap(el,x,y){if(fresh(el))return;A.cardio({n:(cHabit()||{}).name});gone(x,y)}}  
});
TR.bokInit(id=>{gone();A.trSel({id})});
{let g=null;  
  addEventListener('touchstart',e=>{const b=e.target.closest&&e.target.closest('.di'),t=e.touches[0];g=b&&e.touches.length===1&&t.clientX>=24?{b,x:t.clientX,y:t.clientY,dx:0,os:0}:null},{passive:true});
  addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;if(!g.os){if(Math.hypot(dx,dy)<10)return;if(Math.abs(dx)<1.3*Math.abs(dy)){g=null;return}g.os=1}g.dx=dx;for(const c of g.b.children)c.style.transform=`translateX(${dx}px)`},{passive:true});
  const k=ok=>{const o=g;g=null;if(!o||!o.os)return;if(ok&&Math.abs(o.dx)>=64){gone();A.day({n:o.dx<0?1:-1});const n=$('.di');if(n&&calm()!=='auto')for(const c of n.children)c.animate([{transform:`translateX(${-Math.sign(o.dx)*innerWidth*.7}px)`},{transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.8,.3,1)'})}else for(const c of o.b.children){c.style.transition='transform .18s';c.style.transform=''}};
  addEventListener('touchend',()=>k(1));addEventListener('touchcancel',()=>k(0))}
klockiInit({
  miejsce(a,b){const x=S.routines[plId()];if(!x)return;SS.przenies(x.ex,a,b);klI=null;klZap(x)},
  plan(i,id){const x=S.routines[plId()],y=S.routines[id];if(!x||!y)return;const e=x.ex[i];if(y.ex.some(z=>same(z.name,e.name)))return toast(label(e.name)+' już jest w „'+y.name+'”');
    const t=klCofnij(label(e.name)+' przeniesione do „'+y.name+'”',[x.id,y.id]);x.ex.splice(i,1);delete e.ss;y.ex.push(e);put('routines',y.id);klI=null;klZap(x);t()}});
function tekst(){let k=1;try{if(navigator.maxTouchPoints&&CSS.supports('font','-apple-system-body')){const e=document.createElement('i');e.id='sysf';e.style.cssText='font:-apple-system-body;-webkit-text-size-adjust:100%;position:absolute;visibility:hidden';document.body.append(e);k=Math.min(1.35,parseFloat(getComputedStyle(e).fontSize)/17||1);e.remove()}}catch(_){}
  const d=document.documentElement,on=k>1.04;d.classList.toggle('duzy',on);on?d.style.setProperty('--tx',r(k*100)+'%'):d.style.removeProperty('--tx')}
const sladDz=k=>k===today()&&S.routines[trSel]||Object.values(S.routines).find(q=>q.d===pd(k).getDay())||null,sladTr=(k,id)=>{const p=id?S.routines[id]:sladDz(k);if(!p||!p.ex.length||Object.values(S.workouts).some(w=>w.date===k&&!w.kind))return null;
  const ile=Math.round((pd(today())-pd(k))/864e5),t=(ile?ile+' dni temu, ':'')+p.ex[0].name+' jak w planie, reszta jak w planie';TZ.czysc();const w=TZ.nowy(t,p.id),o=TZ.lista(w,t);return o.ile?{name:w.name,ile:o.ile,w,o}:null};
const sladStart=()=>sladyInit({sheet,close:()=>close(),render,toast,dzien:dzienN,znak:IC.ok,zapisz:()=>put('settings','main'),trening:sladTr,
  zdanie(t,m){addMeal=m;KA=kandZ();return zCz(potoczne(t),m).filter(x=>!x.brak&&x.g>0&&x.g<=LIM.g).flatMap(x=>{const n=x.n>1&&x.n%1===0&&!x.ch?x.n:1,g=x.g/n;return Array.from({length:n},()=>({name:x.name,...x.kc?{}:{g},kcal:x.kcal*g/100,p:x.p*g/100,f:x.f*g/100,c:x.c*g/100}))})},  
  propozycje:x=>({zabka:['hot dog z parówką z Żabki','kawa latte','kanapka z kurczakiem'],mcdonalds:['Big Mac','cheeseburger','frytki średnie']})[x.kl]||(/kebab/i.test(x.nazwa)?['kebab w bułce','kebab w tortilli','kebab na talerzu']:/pizz/i.test(x.nazwa)?['pizza margherita','pizza pepperoni','pół pizzy']:/kaw|cafe|coffee/i.test(x.nazwa)?['kawa latte','cappuccino','sernik']:['woda 500 ml','kawa latte','kanapka z serem']),
  wpisz(it,k,m){const dd=day(k,1),n=it.map(i=>({...i,id:uid(),meal:m}));dd.items.push(...n);put('days',k);return()=>{const e=day(k,1);e.items=e.items.filter(i=>!n.some(x=>x.id===i.id));put('days',k)}},
  bylTrening:k=>Object.values(S.workouts).some(w=>w.date===k&&w.end&&!w.kind),
  waga(v,k){const d=day(k,1),o=d.weight;d.weight=v;put('days',k);return()=>{const e=day(k,1);if(o)e.weight=o;else delete e.weight;put('days',k)}},
  jakisTrening:k=>Object.values(S.workouts).some(w=>w.date===k),  
  treningi(k){const d=sladDz(k),R=Object.values(S.routines).filter(q=>q.ex.length).sort((a,b)=>(b===d)-(a===d)||(a.o||0)-(b.o||0)).slice(0,5).map(q=>({n:q.name,id:q.id})),c={};for(const w of cardios())c[w.name]=(c[w.name]||0)+1;const C=(Object.keys(c).length?Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,2):['Basen']).map(n=>({n,min:cPrev(n)})),h=cHabit();
    return h&&h.ile>1&&h.d===pd(k).getDay()?[...C.sort((a,b)=>(b.n===h.name)-(a.n===h.name)),...R]:[...R,...C]},
  zapiszCar(c,k,m){const id=uid(),st=pd(k).getTime()+m*6e4;S.workouts[id]={id,kind:'cardio',name:c.name,date:k,start:st,end:st+c.min*6e4,min:c.min,ex:[]};put('workouts',id);return()=>del('workouts',id)},
  zapiszTr(k,id){const t=sladTr(k,id);if(!t)return()=>{};const x=TZ.nowyZapis(t.w,t.o);TZ.czysc();put('workouts',x.id);return()=>del('workouts',x.id)}});
let brud=0;const wpisane=()=>{const g=$('#g'),t=$('#tzq');return $('#sheet [data-a=saveEW]')?PT.zmiana():!!(brud||t&&t.value.trim()||g&&g.value!==g.defaultValue)},
  doEW=()=>$('#xn')&&exDo==='ewWpis'&&(A.ewRys(),1);  
const odsun=()=>{if(doEW())return;
  const sh=$('#sheet'),n=wpisane()&&[...sh.childNodes],kl=sh.className,y=sh.scrollTop,st=[ety,swapItem,parItem],q=$('#q'),t=q&&$('#zdl')&&!$('#sheet.mow')&&!swapItem&&!parItem&&zd&&zd.length?q.value:'',m=addMeal,k=cur;zamkn();
  if(t)toast('Posiłek nie jest zapisany',()=>{tab='dieta';cur=k;render();A.add({m});$('#q').value=t;flist()},'Wróć');
  else if(n)toast('Zamknięte bez zapisu',()=>{if(cur!==k){cur=k;render()}[ety,swapItem,parItem]=st;sh.className=kl;sh.replaceChildren(...n);$('#shade').classList.add('on');spod(true);sh.scrollTop=y;brud=1;shut.t=performance.now()},'Wróć')};
let szT=0,szO=0;const szkicT=()=>{if(!szT&&!szO)szT=setTimeout(()=>{szT=0;szkicZ()},500)};
function szkicZ(){if(!booted)return;const e=$('#sheet :is(#q,textarea:is(#tzq,#zpt,#exn))'),t=e?e.value:'',n=$('#etn'),z=$('#sheet [data-a=exNoteSave]'),ew=$('#sheet [data-a=saveEW]')||$('#xn')&&exDo==='ewWpis',
  x=ew?PT.zmiana()&&{r:'ew',w:PT.E}:parItem||$('#sheet.par')?{r:'par'}:swapItem?0:n&&ety&&ety.wl&&(brud||!ety.id&&n.value.trim())?{r:'wl',w:{wl:1,id:ety.id,nm:n.value,rec:ety.rec},k:newCode}
    :t.trim()&&(e.id!=='exn'||t!==e.defaultValue)&&{r:e.id,t,mow:$('#sheet').className==='mow',n:e.id==='tzq'?tzN:null,s:trSel,e:z&&z.dataset.e};
  if(x||par)lsSet('fit.szkic',JSON.stringify({...x,p:par,m:addMeal,d:cur,j:today(),at:Date.now()}));else if(lsGet('fit.szkic'))lsSet('fit.szkic','')}
new MutationObserver(szkicT).observe($('#sheet'),{childList:true,subtree:true});document.addEventListener('input',()=>{szO=0;szkicT()});
document.addEventListener('click',e=>{if(e.target.type==='file')szkicZ()},true);  
const szkicW=()=>{const s=lsGet('fit.szkic');if(!s)return 0;lsSet('fit.szkic','');try{return szkicP(JSON.parse(s),s)}catch(e){console.error(e);close();return 0}},szkicP=(x,s)=>{if(!(Date.now()-x.at<864e5))return 0;
  szO=1;par=x.p||null;const k=x.r,w=active();if(!k||k==='exn'&&!(w&&w.ex[x.e])||k==='ew'&&!S.workouts[x.w.id]||k==='q'&&x.j!==today()&&haslo(x.t,x.mow))return 0;
  addMeal=x.m;if(/^(q|wl|par)$/.test(k)){tab='dieta';cur=x.d;zNocy=+(cur!==today())}else{tab='trening';trSel=x.s}render();  
  if(k==='par')parShow(0);else if(k==='wl'){newCode=x.k;ety=x.w;wlShow();wlPola();if(['p','f','c'].some(f=>ety.rec[f]!=null))$('#wlr').hidden=false;brud=1}
  else if(k==='ew')zPT(()=>{const w=S.workouts[x.w.id];PT.otworz(w,plW(w));PT.E.ex=x.w.ex;A.ewRys()});else if(k==='tzq')A.tzMow({...x.n,t:x.t});else if(k==='q'&&x.mow){Object.assign(mowP,{t:x.t,at:Date.now(),n:ileW()});A.mow({m:x.m,t:x.t})}
  else{k==='q'?A.add({m:x.m}):k==='zpt'?A.zpNew():A.exNote({e:x.e});const e=$('#'+k);e.value=x.t;if(k==='q')flist();else brud=1}
  if(document.activeElement)document.activeElement.blur();if(document.hidden)lsSet('fit.szkic',s);return 1};
arkInit(()=>{odsun();shut.t=shut.p=-1e3});  
kartaInit({render,toast,gone,close,put,pokaz:tpzShow,szukaj:i=>{pick={edit:i};A.swapAny()},znak:IC.ok});
przesInit({  
  l:{html:IC.x+'Usuń',out:1,go(id,x,y){const i=itm(id);if(i)delI(i);gone(x,y)}},
  r:{html:'<b>×2</b>Podwój',go(id,x,y){const i=itm(id);if(!i)return;x2(i);gone(x,y);const e=[...document.querySelectorAll('#v prz-n')].find(e=>e.dataset.id===id),b=e&&e.querySelector('.gr');if(b)b.classList.add('nowe')}}
});
tekst();await storeReady;booted=1;if($('#sheet.wst')){$('#sheet').className='';$('#sheet').innerHTML='';$('#shade').classList.remove('on')}closeStale();tab=active()||trainOnly()?'trening':'dieta';render();const pierwszyRaz=()=>{if(!szkicW()&&!lsGet('fit.zdr')&&!active()&&isNew())A.ob()};if(podZ(location.hash))podM().then(()=>POD.podStart()||pierwszyRaz(),pierwszyRaz);else pierwszyRaz();if(restEnd>Date.now()&&active())wake(true);  
if(prevV!==VER)lsSet('fit.verpl',VER);
(nwOd===VER?Promise.resolve():nowosci()).then(()=>{const z=$('#v [data-a=settings]');if(nwIl()&&z)z.outerHTML=zeb();
  if(prevV!==VER&&S.savedAt&&!arkOn()&&!$('#toast').classList.contains('on')){if(nwIl()&&zaczD().nowe!==today()){zaczZ('nowe');toast('Masz teraz Szlif '+VER,()=>A.nowe({}),'Co nowego')}else toast('Masz teraz Szlif '+VER+'. Wpisy są na miejscu.')}},()=>{});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tekst()});
upStart();
if('serviceWorker' in navigator&&(location.protocol==='https:'||/^(localhost|127\.0\.0\.1)$/.test(location.hostname)))(window.szRazem&&window.caches?caches.open('dieta-trening-v2').then(c=>c.put('./razem',new Response('1'))):Promise.resolve()).catch(()=>{}).then(()=>navigator.serviceWorker.register('sw.js')).catch(()=>{});
})();
export{START,$31$ as $,$8BASE as BASE,$13BWX as BWX,$12CW as CW,$5DANIA as DANIA,$13EXLIB as EXLIB,$17HAN as HAN,$1LANG as LANG,$13MAIN as MAIN,$2MEALS as MEALS,$21MIESM as MIESM,$0MND as MND,$17N as N,$31Pole as Pole,S,$31TAU as TAU,$33TXT as TXT,$13WD as WD,$13WDL as WDL,$33WZOD as WZOD,$2adopt as adopt,$0ago as ago,$25beforeUpdate as beforeUpdate,$13best as best,$0bezNumerow as bezNumerow,$0bezSmieci as bezSmieci,$2blank as blank,$33bmrOf as bmrOf,$31calm as calm,$13cardios as cardios,$13cdist as cdist,$0d1 as d1,$2day as day,$33dayNo as dayNo,$25del as del,$13domyslny as domyslny,$0dshort as dshort,$0e1 as e1,$8favOn as favOn,$33fromProf as fromProf,$13goalTxt as goalTxt,$8grp as grp,$8grpAt as grpAt,$13hitT as hitT,$13jp as jp,$13kg as kg,$34kid as kid,$17ktore as ktore,$34kupLista as kupLista,$34kupione as kupione,$21label as label,$13lastSets as lastSets,$13ld as ld,$25lsGet as lsGet,$25lsSet as lsSet,$9miary as miary,$13mkEx as mkEx,$0monday as monday,$16naReke as naReke,$8names as names,$31napis as napis,$8near as near,$13nextT as nextT,$13noKg as noKg,$0num as num,$0nz as nz,$0nzCaly as nzCaly,$0nzWiele as nzWiele,$13oddW as oddW,$26pasN as pasN,$0pd as pd,$25persist as persist,$0pl as pl,$33plan as plan,$13plany as plany,$27porzadek as porzadek,$25put as put,$0r as r,$0r1 as r1,$13range as range,$8recents as recents,$9regula as regula,$33review as review,$0same as same,$2setS as setS,$0shift as shift,$8short as short,$11sily as sily,$13stepFor as stepFor,$25store as store,$34termin as termin,$13tg as tg,$13tgo as tgo,$0today as today,$2tot as tot,$2trwaD as trwaD,$9typG as typG,$8typoAlts as typoAlts,$0uid as uid,$8unitsOf as unitsOf,$8vocab as vocab,$1wJezyku as wJezyku,$13work as work,$2wsorted as wsorted,$0yr as yr,$11zDomyslem as zDomyslem,$11zNie as zNie,$0zPamiecia as zPamiecia,$33zwyczaj as zwyczaj};
