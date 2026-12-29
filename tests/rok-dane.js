// Zmyślony rok w Szlifie: dziennik z codziennymi wpisami, treningi, cardio, własne produkty, ulubione, zakupy i ślady z telefonu.
// require('./rok-dane')(teraz, {dni, treningi, rzeczy}) zwraca gotowy stan do localStorage['fit.v1']; te same liczby dają zawsze te same dane.
const fs=require('fs'),path=require('path');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const los=z=>()=>{z=z+0x6D2B79F5|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}; // mulberry32
const PLANY=[['Góra A',1,[['Wyciskanie sztangi na ławce','6-8',80],['Wiosłowanie sztangą','8-10',70],['Wyciskanie żołnierskie (OHP)','6-8',45],['Podciąganie','6-10',0],['Uginanie ramion ze sztangielkami','10-12',14],['Prostowanie ramion na wyciągu','10-12',25]]],
  ['Dół A',2,[['Przysiad ze sztangą','5-8',100],['Martwy ciąg rumuński','8-10',90],['Wykroki ze sztangielkami','10-12',20],['Uginanie nóg leżąc','10-12',45],['Wspięcia na palce stojąc','12-15',60],['Plank','30-60',0]]],
  ['Góra B',4,[['Wyciskanie sztangielek na skosie','8-10',30],['Ściąganie drążka wyciągu górnego','8-10',60],['Rozpiętki na bramie','12-15',15],['Wznosy bokiem','12-20',10],['Uginanie ramion ze sztangą','8-10',35],['Wyciskanie francuskie','10-12',30]]],
  ['Dół B',5,[['Martwy ciąg','4-6',130],['Wyciskanie nogami na suwnicy','10-12',160],['Prostowanie nóg na maszynie','12-15',50],['Hip thrust','8-10',100],['Unoszenie nóg w zwisie','10-15',0],['Wspięcia na palce siedząc','12-20',40]]]];
module.exports=function rok(teraz=Date.now(),{dni=365,treningi=150,rzeczy=15,ziarno=7}={}){
  const L=los(ziarno),li=(a,b)=>a+Math.floor(L()*(b-a+1)),D=n=>{const d=new Date(teraz);d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d},T=(n,h,m=0)=>+D(n).setHours(h,m,0,0);
  let nr=0;const id=()=>'m'+(++nr).toString(36).padStart(5,'0')+Math.floor(L()*2176782336).toString(36).padStart(6,'0'); // tak długie jak w aplikacji
  const W=fs.readFileSync(path.join(__dirname,'..','produkty.txt'),'utf8').split('\n').slice(2).filter(w=>w.split('|').length>6),
    P=Array.from({length:220},()=>{const[code,name,kcal,p,f,c,g]=W[Math.floor(L()*W.length)].split('|');return{code,name,kcal:+kcal||0,p:+p||0,f:+f||0,c:+c||0,g:+g||100}}),
    zipf=()=>P[Math.min(P.length-1,Math.floor(Math.pow(L(),2.2)*P.length))], // kilkadziesiąt rzeczy wraca ciągle, reszta czasem
    rzecz=(x,meal,g)=>{const m=g/100;return{id:id(),meal,name:x.name,g,...(L()<.25?{mj:['szt.',1]}:{}),kcal:x.kcal*m,p:x.p*m,f:x.f*m,c:x.c*m}};
  const S={settings:{setup:1,kcal:2500,p:160,f:80,c:280,rest:90,restM:150,awake:1,prof:{goal:'utrz',sex:'M',by:1995,h:180,act:'troche',tr:4,at:iso(D(-dni))},u:teraz},days:{},foods:{},routines:{},workouts:{},favs:{},bought:{},par:{},lista:{},savedAt:teraz,backupAt:9e12};
  let sn=[];for(let n=-dni;n<0;n++){const k=iso(D(n)),items=[];
    if(n===-dni||L()<.4)sn=Array.from({length:4},()=>[zipf(),li(3,40)*5]); // śniadanie często takie samo jak poprzednio
    for(const[x,g]of sn)items.push(rzecz(x,0,g));
    for(let i=4;i<rzeczy+li(-2,2);i++)items.push(rzecz(zipf(),i<8?1:i<12?2:3,li(3,60)*5));
    S.days[k]={id:k,items,u:T(n,21),...(L()<.75?{weight:Math.round((82-(n+dni)*4/dni+L()-.5)*10)/10}:{})}}
  PLANY.forEach(([name,d,ex],i)=>{S.routines['r'+i]={id:'r'+i,u:1,o:i,c:iso(D(-dni)),name,d,ex:ex.map(([name,reps])=>({name,sets:4,reps}))}});
  for(let t=0;t<treningi;t++){const n=-Math.max(1,Math.round((t+1)*dni/(treningi+1))),[name,,ex]=PLANY[t%4],k=id(),st=T(n,17,li(0,50)),zysk=(dni+n)/dni;
    S.workouts[k]={id:k,u:st+36e5,rid:'r'+t%4,name,date:iso(D(n)),start:st,end:st+37e5+li(0,900)*1e3,ex:ex.map(([name,reps,kg],e)=>({name,reps,sets:Array.from({length:4},(_,s)=>({w:kg?String(Math.round(kg*(.85+zysk*.3)/2.5)*2.5):'0',r:String(+reps.split('-')[0]+li(0,3)),done:true,t:st+(e*4+s)*145e3+li(0,40)*1e3}))}))}}
  for(let t=0;t<Math.round(dni/9);t++){const n=-t*9-3,k=id(),st=T(n,19);S.workouts[k]={id:k,u:st,kind:'cardio',name:t%3?'Basen':'Bieganie',date:iso(D(n)),start:st,end:st+27e5,min:45,ex:[]}}
  for(let i=0;i<40;i++){const x=P[i*4],k=id();S.foods[k]={id:k,u:1,name:x.name+' domowy '+i,kcal:x.kcal,p:x.p,f:x.f,c:x.c,g:x.g}}
  for(let i=0;i<30;i++){const x=P[i*5];S.favs['f'+i]={id:'f'+i,name:x.name,kcal:x.kcal,p:x.p,f:x.f,c:x.c,g:x.g}}
  for(let i=0;i<120;i++){const x=P[(i*7)%P.length],n='k:'+x.name.toLowerCase();S.bought[n]={id:n,name:x.name,kcal:x.kcal,p:x.p,f:x.f,c:x.c,g:x.g,d:iso(D(-i%40)),x:iso(D(6-i%40)),o:i,u:1}}
  for(let i=0;i<60;i++)S.par['sklep '+i]={id:'sklep '+i,n:'SKLEP TOWAR '+i,u:1,no:1};
  S.settings.slad={r:Object.fromEntries(Array.from({length:30},(_,i)=>['bar '+i,{k:Object.fromEntries(Array.from({length:4},(_,j)=>[1000+i*37+j*250,{n:3,it:[{name:P[i+j].name,g:100,kcal:P[i+j].kcal,p:P[i+j].p,f:P[i+j].f,c:P[i+j].c}]}]))}])),ok:Array.from({length:80},(_,i)=>`${iso(D(-i%14))}|1${i%10}:05|p|Bar ${i%30} 24,20 zł|`),h:Object.fromEntries(Array.from({length:60},(_,i)=>[iso(D(-i)),[{kl:'bar '+i%30,nazwa:'Bar '+i%30}]]))};
  return S};
