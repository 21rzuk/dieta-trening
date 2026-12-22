// Wymyślone osoby, w których rolę wchodzi tester. Dane liczone od podanego dnia, zawsze takie same.
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');

module.exports=function osoby(now){
  const D=n=>{const d=new Date(now);d.setDate(d.getDate()+n);return iso(d)};
  const T=(n,h=18)=>{const d=new Date(now);d.setDate(d.getDate()+n);d.setHours(h,0,0,0);return +d};
  let id=0;const uid=p=>p+(++id);
  // [nazwa, gramy, kcal, białko, tłuszcz, węglowodany na 100 g]
  const P={skyr:['Skyr naturalny',150,64,12,0,4],banan:['Banan',120,89,1.1,.3,23],migdaly:['Migdały',30,579,21,50,22],kurczak:['Pierś z kurczaka surowa',150,110,23,1.5,0],
    ryz:['Ryż biały suchy',80,360,7,.6,79],brokul:['Brokuł',150,34,2.8,.4,7],twarog:['Twaróg półtłusty',200,133,18,4.7,3.7],jajko:['Jajko',56,143,12.5,9.7,.7],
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
    {id:'nowa',opis:'Nowa osoba, pierwszy raz w aplikacji',ekran:[390,844],tryb:'light',nowa:1,stan:null},
    {id:'trening',opis:'Tylko trenuje, mały iPhone SE, tryb ciemny',ekran:[375,667],iphone:304,tryb:'dark',stan:{settings:{promo:0},routines:plany(),workouts:treningi(8)}},
    {id:'dieta',opis:'Tylko liczy kalorie, 30 dni wpisów, promocje włączone, pisze na klawiaturze iPhone’a',ekran:[390,844],iphone:336,tryb:'light',stan:{settings:{...cel,promo:1},days:jedzenie(30),favs:{}}},
    {id:'wszystko',opis:'Dieta i trening od pół roku, duży iPhone, cel ze wzoru, tryb ciemny',ekran:[430,932],iphone:346,tryb:'dark',
      stan:{settings:{...cel,promo:1,prof:{goal:'red',sex:'M',by:1995,h:180,act:'troche',tr:4,at:D(-40)}},days:jedzenie(60,['dlugi','twarog']),routines:plany(),workouts:{...treningi(24),...basen(6)}}},
    {id:'balagan',opis:'Bałagan w danych: stary zapis, puste pola, trening niezakończony wczoraj, mały ekran, klawiatura iPhone’a i brak zgody na aparat',ekran:[375,667],iphone:304,tryb:'light',aparat:false,
      stan:{settings:{kcal:2000},days:{[D(-1)]:{id:D(-1),items:[{id:'b1',meal:0,name:'Zupa',g:0,kcal:300},{id:'b2',meal:1,name:'Kotlet <b>mamy</b> & "reszta"',g:200,kcal:500,p:30,f:20,c:20}]},[D(-3)]:{id:D(-3),items:[],weight:81}},
        routines:{x:{id:'x',name:'Bardzo długa nazwa planu treningowego na poniedziałek i czwartek',ex:[{name:'Moje własne ćwiczenie na maszynie w rogu siłowni',sets:'3',reps:'10'},{name:'Plank',sets:3,reps:''}]}},
        workouts:{z:{id:'z',date:D(-1),start:T(-1,17),name:'Góra A',ex:[{name:'Wyciskanie sztangi na ławce',sets:[{w:'80',r:'8',done:true,t:T(-1,17)},{w:'',r:'',done:false}]}]},
          p:{id:'p',date:D(-9),start:T(-9,17),end:T(-9,18),name:'Pusty',ex:[]},c:{id:'c',kind:'cardio',name:'Basen',date:D(-5),start:T(-5,17),end:T(-5,18),min:45,m:1000,ex:[]}}}},
    // tylko: ta osoba bierze udział jedynie w zwiedzaniu ekranów (ekrany.js), bo otwiera coś, czego inni nie widzą
    {id:'aktualizacja',tylko:'ekrany',opis:'Wraca po aktualizacji z 1.20.0 i widzi, co nowego',ekran:[390,844],iphone:336,tryb:'light',ls:{'fit.ver':'1.20.0'},stan:{settings:{...cel,promo:0},days:jedzenie(10),routines:plany(),workouts:treningi(3)}},
    {id:'tylko-trening',tylko:'ekrany',opis:'Pierwszy trening bez planu',ekran:[375,667],iphone:304,tryb:'dark',stan:{settings:{promo:0},workouts:Object.fromEntries(Object.entries(treningi(1)).slice(0,1))}},
  ].map(o=>({...o,now:+now}));
};
module.exports.iso=iso;
