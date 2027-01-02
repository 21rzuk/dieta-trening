/* Rdzeń: stół. Święta i imprezy, w które nikt nie siedzi z telefonem przy talerzu. Aplikacja zna kalendarz, następnego dnia pyta, co było na stole,
   a jedno stuknięcie to zwykła porcja. W taki dzień koło pokazuje tylko, ile zjedzone, bez „ponad cel”.
   Potrawa jest zwykłym wpisem w dzienniku (ten sam posiłek i ta sama nazwa), więc stół czyta się z dziennika i nie ma osobnego zapisu.
   days[k].stol = nazwa stołu, gdy coś z niego wpisano. S.settings.stol[k] = 1: „Pomiń” przy tym dniu.
   prawda(): skok wagi po takim dniu przeliczony na to, ile trzeba by zjeść, żeby był tłuszczem. Bez DOM. Test: tests/stol.js. */
import {nz,pd,r1,raz,shift} from './util.js?v=1.67.0';
import {S,tot} from './state.js?v=1.67.0';
import {BASE} from './foods.js?v=1.67.0';

// jednostka: 1, 2–4, 5 i więcej, ułamek
const J={szt:['szt.','szt.','szt.','szt.'],tal:['talerz','talerze','talerzy','talerza'],lyz:['łyżka','łyżki','łyżek','łyżki'],kaw:['kawałek','kawałki','kawałków','kawałka'],
  szk:['szklanka','szklanki','szklanek','szklanki'],pla:['plaster','plastry','plastrów','plastra'],kro:['kromka','kromki','kromek','kromki'],lam:['lampka','lampki','lampek','lampki'],
  kie:['kieliszek','kieliszki','kieliszków','kieliszka'],gar:['garść','garście','garści','garści'],por:['porcja','porcje','porcji','porcji'],but:['butelka','butelki','butelek','butelki']};
export const jedS=(u,n)=>J[u][n%1?3:n===1?0:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?1:2];
/* nazwa w bazie|na talerzu|gramy jednej|jednostka|zwykła porcja|krok|rysunek|a: alkohol, s: surowe mięso
   Porcje: pieróg 40 g, uszko 10 g, kawałek karpia 150 g, łyżka kapusty i sałatki 50 g, plaster makowca 50 g. */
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
/* stół: n nazwa, r napis w kole, m posiłek, L potrawy od razu na stole, I „Inne danie”, q pytanie następnego dnia, d tekst w sam dzień */
const T=(n,r,m,L,I,q,d)=>({n,r,m,L:L.split(', '),I:I?I.split(', '):[],q:q||'Co było na talerzu?',d:d||'Odłóż telefon. Jutro odhaczysz cały stół w pół minuty.'});
export const STOLY={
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
/* ---------- kalendarz ---------- */
export function wielkanoc(y){const a=y%19,b=y/100|0,c=y%100,d=b>>2,e=b%4,f=(b+8)/25|0,g=(b-f+1)/3|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,q=h+l-7*m+114; // Meeus
  return`${y}-0${q/31|0}-${String(q%31+1).padStart(2,'0')}`}
const STALE={'12-24':['wigilia'],'12-25':['swieta','Pierwszy dzień świąt'],'12-26':['swieta','Drugi dzień świąt'],'12-31':['impreza','Sylwester','Sylwester'],'05-01':['grill','Majówka','Majówka'],'05-03':['grill','Majówka','Majówka']};
// jaki stół stoi tego dnia: {t rodzaj, n nazwa, r napis w kole}; dzień z wpisanym stołem ma swój, choćby kalendarz mówił co innego
export function swieto(k){let s=STALE[k.slice(5)];
  if(!s){const w=wielkanoc(+k.slice(0,4));if(k===w)s=['wielkanoc'];else if(k===shift(w,1))s=['wielkanoc','Poniedziałek wielkanocny'];else if(k===shift(w,-52))s=['paczki']}
  const d=S.days[k],w=d&&STOLY[d.stol]?d.stol:'';if(w&&(!s||s[0]!==w))s=[w];
  return s?{t:s[0],n:s[1]||STOLY[s[0]].n,r:s[2]||STOLY[s[0]].r}:null}
const SLOWA=[[/^(wigili\w*|kolacja wigilijna)$/,'wigilia'],[/^(swieta|boze narodzenie)$/,'swieta'],[/^(wielkanoc\w*|swieconka)$/,'wielkanoc'],[/^tlusty czwartek$/,'paczki'],[/^(grill\w*|ognisko|majowka)$/,'grill'],
  [/^(imprez\w*|sylwest\w*|domowka|andrzejki|parapetowka)$/,'impreza'],[/^(urodzin\w*|imienin\w*|komuni\w*|chrzcin\w*|rocznic\w*)$/,'urodziny'],[/^(wesel\w*|poprawiny|slub)$/,'wesele']];
export const slowoStol=q=>{const s=SLOWA.find(([w])=>w.test(nz(q).trim()));return s?s[1]:''};
/* ---------- potrawy na stole ---------- */
const prof=()=>S.settings.prof||{},rok=()=>new Date().getFullYear();
const wolno=x=>{const p=prof();return!(x.a&&(p.preg||p.by&&rok()-p.by<=18)||x.s&&p.preg)};
export function potrawy(t){const s=STOLY[t],w=L=>L.map(k=>POT().get(k)).filter(x=>x&&wolno(x));return{L:w(s.L),I:w(s.I)}}
const wpis=(k,t,x)=>((S.days[k]||{}).items||[]).find(i=>i.meal===STOLY[t].m&&i.name===x.n&&i.g>0);
export const ileNa=(k,t,x)=>{const i=wpis(k,t,x);return i?Math.round(i.g/x.g*100)/100:0};
// ile sztuk, łyżek, talerzy: tworzy, zmienia albo zdejmuje zwykły wpis w dzienniku
export function ustaw(k,t,x,v,uid){const d=S.days[k]||(S.days[k]={id:k,items:[]}),i=wpis(k,t,x),g=v*x.g,w={g};for(const m of['kcal','p','f','c'])w[m]=x[m]*g/100;
  if(!(v>0)){if(i)d.items=d.items.filter(y=>y!==i)}else if(i)Object.assign(i,w);else d.items.push({id:uid(),meal:STOLY[t].m,name:x.n,...w});
  const{L,I}=potrawy(t);if([...L,...I].some(y=>wpis(k,t,y)))d.stol=t;else delete d.stol}
export const dokladka=(x,v)=>v?v+(x.t<2?x.t:Math.max(x.st,Math.round(x.t/2))):x.t; // pierwsze stuknięcie to zwykła porcja, następne drugi talerz albo kawałek, a z kilku sztuk połowa
export const poTrochu=x=>Math.max(x.st,Math.floor(x.t/2/x.st)*x.st);
export function stan(k,t){const{L,I}=potrawy(t),a=[...L,...I].filter(x=>wpis(k,t,x));return{n:a.length,z:L.length,kcal:a.reduce((s,x)=>s+wpis(k,t,x).kcal,0)}}
// dwa pominięcia z rzędu w dwa tygodnie: kto nie chce wpisywać świąt, nie jest pytany po każdym kolejnym dniu. Wejście zostaje na Diecie w sam dzień święta
const dosc=(k,z)=>{for(let i=1,n=0;i<=14;i++){const d=shift(k,-i);if((S.days[d]||{}).stol)return false;if(z[d]&&++n>1)return true}return false};
// o który dzień dziś zapytać: ostatnie święto z trzech dni, którego nie ma w dzienniku; „Pomiń” zamyka też starsze
export function zaleglyStol(dzis){const z=S.settings.stol||{},cel=S.settings.kcal,od=shift(dzis,-14);if(!Object.keys(S.days).some(k=>k>=od&&k<dzis&&S.days[k].items.length))return null;
  for(let i=1;i<4;i++){const k=shift(dzis,-i),s=swieto(k);if(z[k])return null;if(!s)continue;const d=S.days[k];if(d&&(d.stol||tot(d.items).kcal>=(cel>0?.7*cel:1200)))continue;return dosc(k,z)?null:{k,...s}}
  return null}
/* ---------- prawda o wadze ----------
   Kilogram tłuszczu to ok. 7700 kcal ponad potrzeby. Skok od 0,7 kg w najwyżej tydzień, na który trzeba by ponad 1200 kcal dziennie na plusie, to w większości woda i jedzenie w drodze.
   W badaniu 1500 kcal ponad potrzeby przez 3 dni dało +0,7 kg i było to całe woda, a waga wracała średnio po 5 dniach (PMC4237876). Nie w ciąży, bo tam waga ma rosnąć. */
export function prawda(dzis){const v=(S.days[dzis]||{}).weight,p=prof();if(!(v>0)||p.preg)return null;
  const o=Object.keys(S.days).filter(k=>k<dzis&&S.days[k].weight>0).sort().pop();if(!o)return null;const n=Math.round((pd(dzis)-pd(o))/864e5),kg=r1(v-S.days[o].weight);
  if(n>7||kg<.7||kg>5||kg*7700/n<1200)return null;
  const dni=[...Array(n)].map((_,i)=>S.days[shift(o,i)]).filter(d=>d&&d.items),st=dni.filter(d=>STOLY[d.stol]),x=POT().get(st.length&&st[st.length-1].stol==='paczki'?'Pączek':'Pierogi'),kcal=Math.round(kg*77)*100,
    byl=Math.round(dni.reduce((s,d)=>s+d.items.reduce((a,i)=>a+(i.name===x.n?i.g:0),0),0)/x.g);
  return{kg,od:o,kcal,szt:Math.round(kcal/(x.kcal*x.g/100)/10)*10,co:x.k,byl,st:st.map(d=>swieto(d.id).n),tl:st.reduce((s,d)=>s+stan(d.id,d.stol).kcal,0)/7700}} // tl: ile kg najwyżej dałyby same stoły, gdyby w całości były ponad potrzeby
