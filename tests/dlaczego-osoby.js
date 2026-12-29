// Wymyślone osoby do tests/dlaczego.js: 26 tygodni treningu z celami z prawdziwego silnika (nextT), jedzenia i wagi. Od tygodnia Z siła staje, a razem z nią zmienia się (albo nie) coś jeszcze.
// Zwraca, co zdanie powiedziałoby po każdym treningu od tygodnia Z. co: 'nic', 'jedzenie' (o ile kcal mniej), 'treningi' (połowa treningów)
module.exports=({T,U,St,D,zegar})=>(ziarno,co='nic',ile=0,sciana=true)=>{
  let z=ziarno*7919+13;const R=()=>(z=(z*48271)%2147483647)/2147483647;for(let i=0;i<5;i++)R();
  const N=()=>Math.sqrt(-2*Math.log(R()||1e-9))*Math.cos(6.2832*R()),W={},DN={},SKLAD=[['Wyciskanie sztangi na ławce','5-8',70],['Wiosłowanie sztangą','6-8',60],['Przysiad ze sztangą','5-8',90],['Wyciskanie żołnierskie (OHP)','6-10',42],['Martwy ciąg','3-5',110]];
  const Z=14+Math.floor(R()*5),TYG=26,na=2+Math.floor(R()*4),kc=1900+R()*1300,bi=1.3+R()*.8,wg=70+R()*25,sd=200+R()*250,pelny=.65+R()*.33,wazy=.25+R()*.7,opusc=R()*.2,wzr=.003+R()*.006,plan=[[1,4],[1,3,5],[1,2,4,5],[1,2,3,5,6]][na-2],trend=(R()-.6)*.4;
  St.setS({settings:{prof:{sex:'M',by:1990,h:180}},days:DN,routines:{},foods:{},favs:{},workouts:W});const sila={};SKLAD.forEach(x=>sila[x[0]]=x[2]*1.22*(1+R()*.3));
  const d0=new Date(2026,0,5,18),dz=n=>{const d=new Date(d0);d.setDate(d.getDate()+n);return d};let woda=0,masa=wg,tydz=0;const wyn=[];let staje=0,ktory=0;
  for(let i=0;i<TYG*7;i++){const t=dz(i),k=U.dk(t),wk=i/7|0,dw=(t.getDay()+6)%7,po=wk>=Z;if(!dw)tydz=N()*130;zegar(+t);
    const mniej=po&&co==='jedzenie'?ile:0,je=Math.max(900,kc+tydz+(dw>4?200:-80)+N()*sd-mniej);masa+=trend/7-mniej/7700;woda=.7*woda+N()*.4;
    const q=R();if(q<pelny||R()<.7){const f=q<pelny?1:.5+R()*.3,b=wg*bi*(je/kc)*(1+N()*.12);DN[k]={id:k,items:[{kcal:je*f*.4,p:b*f*.4},{kcal:je*f*.6,p:b*f*.6}]}}
    if(R()<wazy)(DN[k]=DN[k]||{id:k,items:[]}).weight=Math.round((masa+woda)*10)/10;
    // siła rośnie do tygodnia Z, potem stoi (ściana) albo spada, gdy jest mniej jedzenia lub treningu
    if(!dw)for(const n in sila)sila[n]*=1+(po?sciana?co==='nic'?0:-.008:wzr:wzr);
    if(!plan.includes(dw+1)||R()<opusc||po&&co==='treningi'&&R()<.5)continue;
    const w={id:'t'+i,date:k,start:+t-36e5,end:+t,name:'T',ex:[]};for(const j of[0,1,2]){const[n,reps]=SKLAD[(ktory*3+j)%5],e=T.mkEx(n,3,reps),s=sila[n]*(1+N()*.02);const{lo}=T.range(reps),kg=e.tw??Math.floor(sila[n]/(1+lo/30)/2.5-1)*2.5;
      const moze=Math.floor((s/kg-1)*30),r=Math.max(1,e.tr!=null?Math.min(e.tr,moze):lo);e.sets=e.sets.map(()=>({w:String(kg),r:String(r),done:true}));w.ex.push(e)}
    ktory++;W[w.id]=w;if(wk>=Z&&wk<Z+8){const s=D.stoi(w);if(s)staje++;wyn.push({tyg:wk-Z,s,t:D.dlaczego(w)})}}
  return{wyn,staje}};
