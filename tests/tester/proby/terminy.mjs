// 60 tysięcy symulowanych dni na sześciu planach, z opuszczonymi, odrobionymi i zamienionymi treningami: czy obiecany następny trening zgadza się z tym, co jest nazajutrz, czy odrobiony nie zabiera następnego terminu i czy po zamianie kolejności żaden nie znika z tygodnia.
// node tests/tester/proby/terminy.mjs /folder/wersji
import fs from 'fs';import {pathToFileURL} from 'url';const R=process.argv[2],V='?v='+fs.readFileSync(R+'/core/trening.js','utf8').match(/\?v=([\w.]+)/)[1];
const Praw=Date;let teraz=+new Praw('2026-09-07T18:00:00');globalThis.Date=class extends Praw{constructor(...a){a.length?super(...a):super(teraz)}static now(){return teraz}};globalThis.localStorage={getItem(){return null},setItem(){}};
const imp=f=>import(pathToFileURL(R+'/core/'+f).href+V),[T,St,Ut]=await Promise.all([imp('trening.js'),imp('state.js'),imp('util.js')]);
const PL={gd4:[['Góra A',1],['Dół A',2],['Góra B',4],['Dół B',5]],ppl3:[['Push',1],['Pull',3],['Nogi',5]],raz:[['Całe ciało',1]],dwa:[['Góra',2],['Dół',6]],ppl6:[['Push',1],['Pull',2],['Nogi',3],['Push 2',4],['Pull 2',5],['Nogi 2',6]],fbw3:[['FBW',1],['FBW',3],['FBW',5]]};
let z=7;const los=()=>{z=(z+0x6D2B79F5)|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};const B=new Map,zlicz=(k,op)=>{if(!B.has(k))B.set(k,{n:0,op});B.get(k).n++};let dni=0;
for(const[pn,P]of Object.entries(PL))for(const szansa of[1,.8,.6,.4])for(const wolne of[0,.3,.8])for(const zamiana of[0,.4])for(let los_=0;los_<6;los_++){
  teraz=+new Praw('2026-09-07T18:00:00');const S={settings:{},days:{},foods:{},favs:{},workouts:{},routines:Object.fromEntries(P.map(([n,d],i)=>['r'+i,{id:'r'+i,name:n,d,o:i,ex:[{name:'Przysiad ze sztangą',sets:3,reps:'5-8'}],c:'2026-09-01'}]))};St.setS(S);let obietnica=null,hist=[],zam=null,wyp=null;
  for(let k=0;k<70;k++,teraz+=864e5){dni++;const t=Ut.today(),dow=new Date().getDay(),id=T.domyslny(),x=S.routines[id],term=P.filter(p=>p[1]===dow).map(p=>p[0]),W=Object.values(S.workouts),ost=n=>W.filter(w=>w.name===n).map(w=>w.date).sort().pop(),gdzie=()=>`${pn}, ${Math.round(szansa*100)}%/${Math.round(wolne*100)}%, ${t}: ${hist.slice(-9).join(' ')}`;
    // 1. obietnica z wczoraj: „jutro, X”
    if(obietnica&&(!x||x.name!==obietnica))zlicz('obiecane „jutro”, a dziś co innego',gdzie()+` | obiecane ${obietnica}, jest ${x&&x.name}`);
    // 2. w swoim dniu nie wraca to, co zrobione wczoraj
    if(x&&new Set(P.map(p=>p[0])).size>1&&x.d===dow&&ost(x.name)===Ut.shift(t,-1))zlicz('to samo co wczoraj',gdzie()+' | '+x.name);
    // 3. w dniu terminu, gdy ten trening był ostatnio ponad 3 dni temu i jeszcze przed tym tygodniem, ma być on
    for(const n of term){const o=ost(n);if((!o||o<Ut.shift(t,-3)&&o<Ut.monday())&&(!x||x.name!==n))zlicz('w swoim dniu nie ma swojego treningu',gdzie()+` | termin ${n}, jest ${x&&x.name}`)}
    // 4. odrobiony po terminie nie zabiera następnego terminu
    for(const n of term){const o=ost(n);if(o&&o<=Ut.shift(t,-2)&&(!x||x.name!==n)){const p7=Ut.shift(t,-7),zal=o>Ut.shift(t,-4)&&!W.some(w=>w.name===n&&w.date>=Ut.shift(t,-10)&&w.date<o);if(zal)zlicz('odrobiona zaległość zabrała termin',gdzie()+` | termin ${n}, ostatnio ${o}, jest ${x&&x.name}`)}}
    // 6. zamieniony trening (w jego dniu zrobiony inny z planu) wraca jako zaległy w pierwszy dzień, który nie ma swojego treningu.
    //    Nie wraca, gdy ten inny odrabiał opuszczony termin z poprzedniego tygodnia (zal7): zajmuje wtedy ten dzień, bo inaczej treningów byłoby więcej niż w planie
    // 8. trening zrobiony w tym tygodniu z wyprzedzeniem nie wraca w swoim dniu
    if(wyp&&(dow===1||W.some(w=>w.name===wyp&&w.date===t)))wyp=null;if(wyp&&term.includes(wyp)&&x&&x.name===wyp)zlicz('zrobiony wcześniej w tym tygodniu wraca w swoim dniu',gdzie()+' | '+wyp);
    if(zam&&(dow===1||W.some(w=>w.name===zam.n&&w.date>=Ut.monday())))zam=null;
    if(zam&&!term.some(n=>!T.tuz(n,t))&&!W.some(w=>w.date===t)){if(!T.missed().some(m=>m.name===zam.n))zlicz('zamieniony trening zniknął z tygodnia',gdzie()+` | ${zam.n} z ${zam.d}, dziś proponuje ${x&&x.name}`);zam=null}
    const zal=T.missed().length,cw=term.length?los()<szansa:zal&&los()<wolne;
    // ktoś w dniu z planem wybiera inny trening z tego tygodnia: zaległy albo późniejszy
    const inny=zamiana&&cw&&x&&x.d===dow&&los()<zamiana&&Object.values(S.routines).find(y=>y.name!==x.name&&!W.some(w=>w.name===y.name&&w.date>=Ut.monday()));
    if(inny){S.workouts['w'+k]={id:'w'+k,date:t,start:teraz,end:teraz+36e5,name:inny.name,ex:[]};hist.push(t.slice(8)+inny.name.slice(0,1)+inny.name.slice(-1)+'!');const pozniej=(inny.d+6)%7>(dow+6)%7,zal7=pozniej&&!W.some(w=>w.name===inny.name&&w.date>=Ut.shift(Ut.monday(),-7));wyp=pozniej&&!zal7?inny.name:null;zam=zal7?null:{n:x.name,d:t}}
    else if(cw&&x){S.workouts['w'+k]={id:'w'+k,date:t,start:teraz,end:teraz+36e5,name:x.name,ex:[]};hist.push(t.slice(8)+x.name.slice(0,1)+x.name.slice(-1))}else hist.push(t.slice(8)+'–');
    const np=T.nextPlan(),m=/^jutro, (.*)$/.exec(np),nad=/^(.*), do nadrobienia$/.exec(np);obietnica=m?m[1]:nad?nad[1]:null;
    // 7. po treningu mówi o odległym dniu, choć w tym tygodniu jest jeszcze coś do zrobienia
    if(cw&&x&&dow&&!m&&!nad){teraz+=864e5;const z7=T.missed()[0];teraz-=864e5;if(z7)zlicz('podsumowanie pomija trening do nadrobienia',gdzie()+` | mówi „${np}”, a jutro do nadrobienia ${z7.name}`)}
    // 5. po treningu nie proponuje tego samego na jutro
    if(cw&&x&&!inny){const id2=T.domyslny(),y=S.routines[id2];if(y&&new Set(P.map(p=>p[0])).size>1&&y.name===x.name&&y.d===(dow+1)%7)zlicz('po treningu proponuje ten sam na jutro',gdzie()+' | '+y.name)}
  }}
console.log(R,'dni:',dni);for(const[k,v]of B)console.log(`${v.n}× ${k}\n      np. ${v.op}`);if(!B.size)console.log('nic do zgłoszenia');
