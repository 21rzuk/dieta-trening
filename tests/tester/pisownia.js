// Zapis nie zmienia posiłku: te same zdania z kropką na końcu, twardą spacją, obrazkiem, wielkimi literami, znaczkami i numerami z Notatek. Wynik każdej odmiany ma być taki jak zdania bez zmian.
//   node tests/tester/pisownia.js [folder] [ile zdań: 150] [ziarno: 1] [--pokaz=6]
// Bierze zdania z zdania.txt, za każdym ziarnem inne. Reszta różnic zwykle ma powód („burger bułka, wołowina, ser” z przecinkami to przepis na burgera), dlatego pod liczbami są przykłady.
const path=require('path'),{czytaj,porownaj,opisz,lista}=require('./zdania.js'),R=path.join(__dirname,'../..'),arg=process.argv.slice(2).filter(a=>!a.startsWith('--')),[folder=R,ile='150',ziarno='1']=arg,pokaz=+(process.argv.find(a=>a.startsWith('--pokaz='))||'=3').split('=')[1];
let z=+ziarno;const los=()=>(z=(z*1103515245+12345)&0x7fffffff)/0x7fffffff;
const JED='(kg|dag|dkg|g|gr|ml|l|szt|cm)(?![\\p{L}])',r=(s,f='giu')=>new RegExp(s,f),bezO=s=>s.replace(/ł/g,'l').replace(/Ł/g,'L').normalize('NFD').replace(/[\u0300-\u036f]/g,''),duza=s=>s.replace(/^\s*\S/,c=>c.toUpperCase());
const czesci=q=>q.split(/,(?!\d)\s*|\s*⏎\s*/).map(x=>x.trim()).filter(Boolean),wiele=q=>/,(?!\d)/.test(q)&&!/⏎|:|\(|zamiast|bez |oprócz|jak /.test(q),wiersze=f=>q=>wiele(q)?czesci(q).map(f).join(' ⏎ '):null,zam=(w,na)=>q=>r(w).test(q)?q.replace(r(w),na):null;
const ODMIANY={
  'duża pierwsza litera':duza,'same wielkie':q=>q.toUpperCase(),'bez ogonków':bezO,'z Maca („ą” z dwóch znaków)':q=>q.normalize('NFD'),
  'kropka na końcu':q=>/[.!?…]$/.test(q)?null:q+'.','wielokropek na końcu':q=>/[.!?…]$/.test(q)?null:q+'…','obrazek na końcu':q=>q+' 😋','spacje na końcu':q=>q+'  ',
  'twarde spacje':zam(' ','\u00a0'),'znak razy':zam('(\\d) ?x(?=[ \\d])','$1×'),'ułamek jednym znakiem':zam('(^|\\s)1/2(?!\\d)','$1½'),'długa pauza':zam(' - ',' — '),
  'jednostka bez spacji':zam('(\\d) '+JED,'$1$2'),'jednostka ze spacją':zam('(\\d)'+JED,'$1 $2'),'gr zamiast g':zam('(\\d) ?g(?!\\p{L})','$1 gr'),
  'wiersze':wiersze(x=>x),'wiersze z myślnikiem':wiersze(x=>'- '+duza(x)),'wiersze z kropką':wiersze(x=>'• '+x),'wiersze z numerami':wiersze((x,i)=>(i+1)+'. '+x),'wiersze z ptaszkiem':wiersze(x=>'✓ '+x),'kropka i duża litera':q=>wiele(q)?czesci(q).map(duza).join('. '):null};
(async()=>{const W=lista(path.join(__dirname,'zdania.txt')).filter(q=>q.length>3&&q.length<160),Z=[];while(Z.length<+ile&&W.length)Z.push(W.splice(Math.floor(los()*W.length),1)[0]);
  const Q=[...Z],skad=[];for(const[n,f]of Object.entries(ODMIANY))for(const q of Z){const v=f(q);if(v!=null&&v!==q){skad.push([n,q,Q.length]);Q.push(v)}}
  const{W:X,bledy,wersja}=await czytaj(path.resolve(folder),Q,3),bylo=new Map(Z.map((q,i)=>[q,X[i]])),L={};
  for(const[n,q,i]of skad){const l=L[n]||(L[n]={ile:0,R:[]}),x=porownaj(bylo.get(q),X[i],q);l.ile++;if(x)l.R.push(`„${Q[i].replace(/\u00a0/g,'·')}” ${opisz(X[i])} zamiast ${opisz(bylo.get(q))}`)}
  const zle=Object.values(L).reduce((a,l)=>a+l.R.length,0);
  for(const[n,l]of Object.entries(L)){console.log(`${String(l.R.length).padStart(4)} z ${String(l.ile).padEnd(4)} ${n}`);for(const x of l.R.slice(0,pokaz))console.log('            '+x.slice(0,300))}
  for(const e of bledy.slice(0,5))console.log('BŁĄD w kodzie: '+e.slice(0,200));
  console.log(`\nSzlif ${wersja}: ${Z.length} zdań w ${skad.length} odmianach zapisu, inaczej ${zle}.`);process.exit(bledy.length?1:0)})();
