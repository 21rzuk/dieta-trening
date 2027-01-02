// Wymyślone osoby, w których rolę wchodzi tester. Dane liczone od podanego dnia, zawsze takie same.
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');

module.exports=function osoby(now,zRokiem){ // zRokiem: dokłada osobę „rok” (tempo.js)
  const D=n=>{const d=new Date(now);d.setDate(d.getDate()+n);return iso(d)};
  const T=(n,h=18)=>{const d=new Date(now);d.setDate(d.getDate()+n);d.setHours(h,0,0,0);return +d};
  let id=0;const uid=p=>p+(++id);
  // [nazwa, gramy, kcal, białko, tłuszcz, węglowodany na 100 g]
  const P={skyr:['Skyr naturalny',150,64,12,0,4],banan:['Banan',120,89,1.1,.3,23],migdaly:['Migdały',30,579,21,50,22],kurczak:['Pierś z kurczaka surowa',150,110,23,1.5,0],
    ryz:['Ryż biały suchy',80,360,7,.6,79],brokul:['Brokuł',150,34,2.8,.4,7],twarog:['Twaróg półtłusty',200,133,18,4.7,3.7],jajko:['Jajko',56,143,12.5,9.7,.7],
    chleb:['Chleb żytni razowy',70,230,6,1.5,46],ser:['Ser gouda',40,356,25,27,2],pizza:['Mrożona pizza margherita',330,240,9,8,32],
    dlugi:['Jogurt pitny proteinowy o smaku wanilii z dodatkiem kolagenu i witaminy D bez cukru',330,71,8.5,0,9]};
  const item=(k,meal)=>{const[name,g,kcal,p,f,c]=P[k],m=g/100;return{id:uid('i'),meal,name,g,kcal:kcal*m,p:p*m,f:f*m,c:c*m}};
  const jedzenie=(ile,extra=[])=>{const days={};for(let n=-ile;n<0;n++)days[D(n)]={id:D(n),u:1,weight:+(82-(ile+n)*.05).toFixed(1),
    items:[item('skyr',0),item('banan',0),item('migdaly',0),item('kurczak',1),item('ryz',1),item('brokul',1),item('jajko',2),item('jajko',2),item('jajko',2),item(n%3?'twarog':'dlugi',3),...extra.map(k=>item(k,3))]};return days};
  const PLAN={gora:['Góra A',[['Wyciskanie sztangi na ławce',3,'6-10',80],['Wiosłowanie sztangą',3,'8-12',70],['Podciąganie',3,'5-8',0],['Wznosy bokiem',3,'12-20',10]]],
    dol:['Dół A',[['Przysiad ze sztangą',3,'5-8',100],['Martwy ciąg rumuński',3,'8-10',90],['Wspięcia na palce stojąc',4,'10-15',60]]]};
  const plany=()=>Object.fromEntries(Object.entries(PLAN).map(([k,[name,ex]],i)=>[k,{id:k,u:1,o:i,c:D(-60),name,d:(new Date(now).getDay()+i)%7,ex:ex.map(([name,sets,reps])=>({name,sets,reps}))}]));
  const treningi=ile=>{const w={};for(let t=1;t<=ile;t++)Object.values(PLAN).forEach(([name,ex],i)=>{const n=-7*t+i,k='w'+t+'_'+i;
    w[k]={id:k,u:1,date:D(n),start:T(n,17),end:T(n,18),name,ex:ex.map(([name,sets,,kg])=>({name,sets:Array.from({length:sets},(_,s)=>({w:kg?String(kg-Math.floor(t/3)*2.5):'0',r:String(8-(s>1?1:0)),done:true,t:T(n,17)+s*18e4}))}))}});return w};
  const basen=ile=>Object.fromEntries(Array.from({length:ile},(_,i)=>['b'+i,{id:'b'+i,u:1,kind:'cardio',name:'Basen',date:D(-7*(i+1)),start:T(-7*(i+1),19),end:T(-7*(i+1),19)+27e5,min:45,ex:[]}])); // co tydzień w ten sam dzień, więc aplikacja pyta „Basen?”
  const cel={kcal:2500,p:160,f:80,c:280};
  return[
    ...(zRokiem?[{id:'rok',opis:'Rok wpisów: 365 dni jedzenia, 104 treningi, 26 basenów, dziś po śniadaniu',ekran:[393,852],iphone:336,tryb:'dark',
      stan:{settings:{...cel,promo:0,band:[2350,2650],pr:[140,180],prof:{goal:'red',sex:'M',by:1995,h:180,act:'troche',tr:2,at:D(-10)}},days:{...jedzenie(365,['dlugi']),[D(0)]:{id:D(0),u:1,weight:64,items:[item('skyr',0),item('banan',0)]}},routines:plany(),workouts:{...treningi(52),...basen(26)}}}]:[]),
    {id:'nowa',opis:'Nowa osoba, pierwszy raz w aplikacji',ekran:[390,844],tryb:'light',nowa:1,stan:null},
    {id:'trening',opis:'Tylko trenuje, mały iPhone SE, tryb ciemny',ekran:[375,667],iphone:304,tryb:'dark',stan:{settings:{promo:0},routines:plany(),workouts:treningi(8)}},
    {id:'dieta',opis:'Tylko liczy kalorie, 30 dni wpisów, pisze na klawiaturze iPhone’a',ekran:[402,874],iphone:336,tryb:'light',stan:{settings:{...cel},days:jedzenie(30),favs:{}}},
    {id:'wszystko',opis:'Dieta i trening od pół roku, duży iPhone, cel ze wzoru, tryb ciemny',ekran:[430,932],iphone:346,tryb:'dark',
      stan:{settings:{...cel,promo:1,band:[2350,2650],pr:[140,180],prof:{goal:'red',sex:'M',by:1995,h:180,act:'troche',tr:4,at:D(-40)}},days:jedzenie(60,['dlugi','twarog']),routines:plany(),workouts:{...treningi(24),...basen(6)}}},
    {id:'balagan',opis:'Bałagan w danych: stary zapis, puste pola, trening niezakończony wczoraj, mały ekran, klawiatura iPhone’a i brak zgody na aparat i schowek',ekran:[375,667],iphone:304,tryb:'light',aparat:false,schowek:false,
      stan:{settings:{kcal:2000},days:{[D(-1)]:{id:D(-1),items:[{id:'b1',meal:0,name:'Zupa',g:0,kcal:300},{id:'b2',meal:1,name:'Kotlet <b>mamy</b> & "reszta"',g:200,kcal:500,p:30,f:20,c:20}]},[D(-3)]:{id:D(-3),items:[],weight:81}},
        routines:{x:{id:'x',name:'Bardzo długa nazwa planu treningowego na poniedziałek i czwartek',ex:[{name:'Moje własne ćwiczenie na maszynie w rogu siłowni',sets:'3',reps:'10'},{name:'Plank',sets:3,reps:''}]}},
        workouts:{z:{id:'z',date:D(-1),start:T(-1,17),name:'Góra A',ex:[{name:'Wyciskanie sztangi na ławce',sets:[{w:'80',r:'8',done:true,t:T(-1,17)},{w:'',r:'',done:false}]}]},
          p:{id:'p',date:D(-9),start:T(-9,17),end:T(-9,18),name:'Pusty',ex:[]},c:{id:'c',kind:'cardio',name:'Basen',date:D(-5),start:T(-5,17),end:T(-5,18),min:45,m:1000,ex:[]}}}},
    // tylko: ta osoba bierze udział jedynie w zwiedzaniu ekranów (ekrany.js), bo otwiera coś, czego inni nie widzą
    {id:'aktualizacja',tylko:'ekrany',opis:'Wraca po aktualizacji z 1.20.0 i widzi, co nowego',ekran:[390,844],iphone:336,tryb:'light',ls:{'fit.ver':'1.20.0','fit.nowe':''},stan:{settings:{...cel,promo:0},days:jedzenie(10),routines:plany(),workouts:{...treningi(3),h1:{id:'h1',u:1,date:D(-60),start:T(-60,17),end:T(-60,18),name:'Push',imp:'Strong',ex:[{name:'Wyciskanie sztangi na ławce',sets:[{w:'70',r:'8',done:true}]}]}}},start:[[],['settings','settings s=dane'],['settings','settings s=dane','hsNew']]},
    {id:'tylko-trening',tylko:'ekrany',opis:'Pierwszy trening bez planu',ekran:[375,667],iphone:304,tryb:'dark',stan:{settings:{promo:0},workouts:Object.fromEntries(Object.entries(treningi(1)).slice(0,1))}},
    // Miejsca, które widać tylko przy pewnych danych. start: drogi (klucze przycisków), od których ta osoba zaczyna; ostatni przycisk każdej jest sprawdzany jak każdy inny, więc kilka kroków po kolei („odpowiedz, zapisz”) to po prostu dłuższa droga
    {id:'bez-celu',tylko:'ekrany',opis:'Dwa tygodnie wpisów bez celu, trzy jajka na śniadanie, waga skoczyła po weekendzie',ekran:[390,844],iphone:336,tryb:'light',start:[[],['?dkSel k=m0','add','prop j=0 m=0','editItem'],['?tab t=postep','?kal'],['?dkSel k=cel','celP']],
      stan:{settings:{promo:0},days:{...jedzenie(14),[D(-1)]:{id:D(-1),u:1,weight:80,items:[...['jajko','jajko','jajko'].map(k=>item(k,0)),item('kurczak',1),item('ryz',1)]},[D(0)]:{id:D(0),u:1,weight:81.5,items:[]}}}},
    {id:'pierwsze-dni',tylko:'ekrany',opis:'Dziesiąty dzień z celem ze wzoru, a je więcej: aplikacja proponuje inną liczbę',ekran:[390,844],iphone:336,tryb:'dark',start:[[],['?dkSel k=cel','celP']],
      stan:{settings:{kcal:2600,p:140,f:85,c:320,band:[2350,2850],pr:[125,160],promo:0,prof:{goal:'utrz',sex:'M',by:1995,act:'troche',tr:0,at:D(-10),pocz:[2340,2860]}},days:jedzenie(12,['ryz','ryz','ryz','migdaly','migdaly','twarog','twarog'])}},
    {id:'przeglad',tylko:'ekrany',opis:'Chudnie z celem ze wzoru, bez podanego wzrostu, waga już niska',ekran:[390,844],iphone:336,tryb:'light',start:[['?tab t=postep','?kal']],
      stan:{settings:{kcal:1700,p:110,f:55,c:190,band:[1600,1800],pr:[95,125],promo:0,prof:{goal:'red',sex:'K',by:1995,act:'troche',tr:0,at:D(-40)}},days:Object.fromEntries(Object.entries(jedzenie(40)).map(([k,d],i)=>[k,{...d,weight:+(63-i*.09).toFixed(1)}]))}},
    {id:'nauka',tylko:'ekrany',opis:'Kończy trening z dłuższymi przerwami i własnym krokiem ciężaru, jedna seria nieodhaczona, Sędzia włączony',ekran:[390,844],iphone:336,tryb:'dark',start:[['tab t=trening','finish'],['tab t=trening','exMenu','sedz'],['tab t=trening','?tickAll','exOtw']],
      stan:{settings:{promo:0,sedz:1},routines:plany(),workouts:Object.fromEntries([[-14,62],[-7,64],[0,66]].map(([n,kg])=>['n'+n,{id:'n'+n,u:1,date:D(n),start:T(n,17),...(n?{end:T(n,18)}:{}),name:'Góra A',ex:[['Wyciskanie sztangi na ławce','6-10',80],['Wiosłowanie sztangą','8-12',kg]].map(([name,reps,w],e)=>(
        {name,reps,goal:'3 × '+reps,sets:[0,1,2].map(i=>n||e||i<2?{w:String(w),r:'8',done:true,t:T(n,17)+e*9e5+i*27e4}:{w:String(w),r:'8',done:false})}))}]))}},
    {id:'zakupy',tylko:'ekrany',opis:'Po dużych zakupach z paragonem',ekran:[390,844],iphone:336,tryb:'light',start:[[],['add'],['add','pick']],
      stan:{settings:{...cel,promo:0},days:jedzenie(10),bought:Object.fromEntries([...Object.keys(P),'dlugi'].concat(['Serek wiejski','Bułka grahamka','Pomidor','Makaron pełnoziarnisty']).slice(0,13).map((k,o)=>{const[name,g,kcal,p,f,c]=P[k]||[k,100,120,6,3,16],n='k:'+name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');return[n,{id:n,name,g,kcal,p,f,c,d:D(-1),x:D(6),o,u:1}]}))}},
    {id:'wlasny-produkt',tylko:'ekrany',opis:'Ma tylko jeden własny produkt i własny sposób przygotowania',ekran:[375,667],iphone:304,tryb:'light',start:[['add','pick']],
      stan:{settings:{promo:0,prep:{'leczo babci':{m:'Garnek',s:'mały ogień',d:'40 min'}}},foods:{f1:{id:'f1',u:1,name:'Leczo babci',kcal:85,p:3.5,f:5,c:6.5,g:350}}}},
    // zostan: ta osoba klika dalej tylko na tych ekranach, żeby nie zwiedzać od nowa całej aplikacji
    {id:'telefon',tylko:'ekrany',opis:'Wkleja notatkę „Ślady” od tygodnia, jedno miejsce Szlif już zna',ekran:[390,844],iphone:336,tryb:'light',start:[['settings','settings s=dieta','settings s=slady','?sladOff'],...[[],['sladPr v=p','sladZap'],['sladNie','sladZap'],['sladOdrz','sladZap'],['sladPr v=t','sladZap'],['sladRazy','sladPr v=p','sladZap']].map(k=>['?dkSel k=tel','slady',...k])],zostan:/^Arkusz: Dzień z telefonu/,
      stan:{settings:{...cel,slad:{r:{'kawiarnia zorza':{k:{1200:{n:3,it:[{name:'Kawa latte',g:250,kcal:110,p:6,f:4,c:11}]}}}},ok:[],h:{}}},days:{...jedzenie(14),[D(0)]:{id:D(0),u:1,items:[item('jajko',0),item('jajko',0)]}},routines:plany(),workouts:treningi(4)}},
    {id:'multisport',tylko:'ekrany',opis:'W notatce „Ślady” ma tylko otwarcia aplikacji MultiSport: wczorajsze i sprzed pół godziny',ekran:[375,667],iphone:304,tryb:'dark',start:[['?dkSel k=tel','slady'],['?dkSel k=tel','slady','sladNie','sladZap']],zostan:/^Arkusz: Dzień z telefonu/,
      schowek:{slady:'Ślady\n'+[-1,0].map(n=>D(n).split('-').reverse().join('.')+(n?', 18:10':', '+String(new Date(now-18e5).getHours()).padStart(2,'0')+':'+String(new Date(now-18e5).getMinutes()).padStart(2,'0'))+' MultiSport').join('\n')},
      stan:{settings:{...cel,slad:{r:{},ok:[],h:{}}},days:jedzenie(5),routines:plany(),workouts:{...Object.fromEntries(Object.entries(treningi(4)).filter(([,w])=>w.date!==D(-1))),...basen(3)}}},
    {id:'mrozonka',tylko:'ekrany',opis:'Mrożona pizza na obiad, dwa zwykłe śniadania do wyboru, za mało białka i telefon bez internetu',ekran:[390,844],iphone:336,tryb:'dark',siec:false,
      start:[['editItem','piecOn'],['editItem','piecI'],['editItem','piecI','piecIz'],['?dkSel k=zak','zak','zkBialko'],['add',['#q','śniadanie jak zwykle'],'zdZw'],['add',['#q','opakowanie fety'],'zdIl'],['add','skan',['#code','59000010'],'codeGo','kodZn']],zostan:/^Arkusz: (Nie znam tego kodu|Minutnik)/,
      stan:{settings:{kcal:1900,p:160,f:60,c:190,promo:0},days:{...Object.fromEntries(Object.entries(jedzenie(20)).map(([k,d],i)=>[k,i%2?{...d,items:[item('chleb',0),item('ser',0),...d.items.filter(x=>x.meal)]}:d])),[D(0)]:{id:D(0),u:1,items:[item('pizza',1)]}}}},
    {id:'po-swietach',tylko:'ekrany',opis:'Drugi dzień świąt rano, a Wigilii i pierwszego dnia nie ma w dzienniku',ekran:[375,667],iphone:304,tryb:'light',now:+new Date(new Date(now).getFullYear(),11,26,10),start:[[],['stPom'],['stol']],zostan:/^Dieta$/,
      stan:{settings:{...cel,promo:0},days:jedzenie(10)}},
    {id:'dyktuje',tylko:'ekrany',opis:'Mówi trening skrótami i wkleja notatki podyktowane w ciągu dnia',ekran:[390,844],iphone:336,tryb:'light',start:[['tab t=trening','tzMow',['#tzq','przysiad 120 5, ława 8 8 7, wyciskanie hantli 3x10 20'],'tzP'],['tab t=trening','tzMow','kuchW'],['add','kuchW']],zostan:/^Arkusz: Powiedz trening/,
      stan:{settings:{...cel,promo:0,kuch:''},days:jedzenie(5),routines:plany(),workouts:treningi(3)}},
    {id:'link-z-posilkiem',tylko:'ekrany',opis:'Pierwszy raz w aplikacji, w Safari, z linku od znajomego',ekran:[390,844],iphone:336,tryb:'light',nowa:1,safari:1,stan:null,sciezka:'#p=1AGuIWzEsMSxbIkRvbW93ZSBsZWN6byIsMzUwLDMxMCwxNCwxOCwyMl0sWyJSecW8IGJpYcWCeSBzdWNoeSIsODAsMjg4LDUuNiwwLjUsNjMuMl1dz'},
    {id:'link-z-planem',tylko:'ekrany',opis:'Ma swoje plany i dostaje link z planem kolegi',ekran:[375,667],iphone:304,tryb:'dark',stan:{settings:{promo:0},routines:plany(),workouts:treningi(2)},sciezka:'#p=1AShvizbQiVZyP7y5KFEhP0UhOz8nNT1TScdIJ9pAx1hHyUzX0EApVidayTexuKoyL1GhXKEoP71UoTgxJ1MJpAAkHRsLAAz'},
  ].map(o=>({now:+now,...o}));
};
module.exports.iso=iso;
