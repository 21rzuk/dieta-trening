// Czy zmiana w rozpoznawaniu zdań czegoś nie zepsuła: node tests/tester/proby/zdania.mjs /stara /nowa [lista.txt …]
// Te same zdania idą przez obie wersje, bez przeglądarki, ok. 15 s. Każdy produkt z podstawowej bazy musi dać się wpisać tak samo jak wcześniej, sam i obok innych.
// Bez list bierze zdania z tests/*.txt nowej wersji i wypisuje, co się zmieniło: to do przeczytania, bo zmiana bywa poprawą. Kod 1: jakaś nazwa jest gorsza.
import fs from 'fs';import path from 'path';globalThis.localStorage={getItem(){return null},setItem(){}};
const[STARA,NOWA,...LISTY]=process.argv.slice(2);if(!NOWA){console.log('node tests/tester/proby/zdania.mjs /stara /nowa [lista.txt …]');process.exit(2)}
const wczyt=async R=>{R=path.resolve(R);const V='?v='+(fs.readFileSync(R+'/ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import(R+'/core/'+f+V),Z=await I('zdanie.js'),F=await I('foods.js'),St=await I('state.js');
  const lista=days=>{St.setS({settings:{},days,foods:{},favs:{},workouts:{},routines:{},recipes:{},bought:{}});const rc=F.recents(1);return Z.kandydaci([...rc,...F.favList(rc),...F.BASE],F.unitsOf)};let K=lista({});
  return{z:q=>{try{return Z.zdanie(q,K)}catch(e){return[{brak:1,txt:'WYWROTKA '+e.message}]}},kto:days=>{K=lista(days)},posilek:(q,w)=>!!Z.posilek(q,w),dni:Z.dniZ,dzien:Z.dzienZ,BASE:F.BASE}};
const a=await wczyt(STARA),b=await wczyt(NOWA),T=L=>L.map(x=>x.brak?`[? ${x.txt}]`:`${x.name} ${Math.round(x.g*10)/10} g${x.sure?'':' ?'}`).join(' + ')||'(nic)',naz=[...new Set(b.BASE.map(f=>f.name))];let gorzej=0;
const porownaj=(tyt,L)=>{let oa=0,ob=0;const zle=[];for(const[q,N,g]of L){const r=v=>{const w=v.z(q);return[w.length===N.length&&N.every(n=>w.some(x=>!x.brak&&x.name.toLowerCase()===n.toLowerCase()&&(!g||x.name.toLowerCase()!==N[0].toLowerCase()||Math.abs(x.g-g)<1))),w]},[x]=r(a),[y,w]=r(b);oa+=x;ob+=y;if(x&&!y)zle.push(`„${q}” → ${T(w)}`)}
  console.log(`${tyt}: dobrze było ${oa}, jest ${ob} z ${L.length}; gorszych ${zle.length}`);zle.slice(0,25).forEach(x=>console.log('   GORZEJ '+x));gorzej+=zle.length};
// każda nazwa w trzech ustawieniach
porownaj('nazwa, ilość i coś po przecinku',naz.map(n=>[`${n.toLowerCase()} 150 g, banan`,[n,'Banan'],150]));
porownaj('ilość, nazwa i coś po „i”',naz.map(n=>[`150 g ${n.toLowerCase()} i banan`,[n,'Banan'],150]));
porownaj('coś i nazwa',naz.map(n=>[`banan i ${n.toLowerCase()}`,[n,'Banan'],0]));
// nazwy losowo złożone w zdania (zawsze te same)
let s=7;const los=n=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return Math.floor(((t^t>>>14)>>>0)/4294967296*n)},kr=naz.filter(n=>n.length<26&&!/[(),%]/.test(n)).map(n=>n.toLowerCase()),x=()=>kr[los(kr.length)],ile=f=>Array.from({length:900},f);
porownaj('trzy rzeczy z gramami',ile(()=>{const N=[x(),x(),x()];return[`${N[0]} 100 g, ${N[1]} 200 g, ${N[2]}`,N,100]}));
porownaj('na obiad trzy rzeczy',ile(()=>{const N=[x(),x(),x()];return[`na obiad ${N[0]}, ${N[1]} i ${N[2]}`,N,0]}));
porownaj('dwa razy coś i 50 g',ile(()=>{const N=[x(),x()];return[`dwa razy ${N[0]} i 50 g ${N[1]}`,N,0]}));
// ktoś poprawia się w trakcie mówienia, a słowo „domowy” nie odcina ilości
porownaj('coś, nie, coś innego',ile(()=>{const N=[x(),x()];return[`${N[0]}, nie, ${N[1]}`,[N[1]],0]}));
porownaj('coś, nie to, tylko tamto',ile(()=>{const N=[x(),x(),x()];return[`${N[2]}, nie ${N[0]}, tylko ${N[1]}`,[N[2],N[1]],0]}));
porownaj('200 g domowego czegoś',ile(()=>{const N=[x(),x()];return[`200 g domowego ${N[0]} i ${N[1]}`,N,200]}));
// samo wpisywanie nazwy, litera po literze, ma zostać szukaniem, a nie posiłkiem zasłaniającym wyniki
{const nowe=new Map;let n=0;for(const d of naz.map(n=>n.toLowerCase()))for(let i=3;i<=d.length;i++){const q=d.slice(0,i),p=v=>v.posilek(q,v.z(q));n++;if(!nowe.has(q)&&p(b)&&!p(a))nowe.set(q,d)}
  console.log(`początki nazw: ${n}, nowych, które wyglądają na posiłek: ${nowe.size}`);[...nowe].slice(0,25).forEach(([q,d])=>console.log(`   „${q}” (${d}) → ${T(b.z(q))}`))}
// zdania złożone jak mówione: ilość, rzecz znana albo nie, „z” i dodatek, dzielenie na pół. Na listach nie ma wszystkich połączeń, a jedno wywrócone zdanie gasi cały wpis
{const z=L=>L[los(L.length)],moze=(p,f)=>los(100)<p?f():'',NZ=['almette','hajduczek','nduja','pastrami','bieluch','danio','oshee','sosem od mamy','goudą wędzoną','wędliną z lidla','kimczi','surimi','czymś'],
  DOD=['serem','szynką','masłem','dżemem','kurczakiem','ryżem','ziemniakami','surówką','jajkiem','pomidorem','twarogiem','mlekiem','miodem','bananem','sosem','śmietaną','łososiem','awokado','makaronem','frytkami','warzywami','rodzynkami'],G=['kanapka','chleb','bułka','tosty','bajgiel','sałatka','szejk','zupa','2 kotlety','makaron','ryż','kurczak','owsianka','jogurt','pizza','burger','naleśniki','pierogi','jajecznica','tortilla','kawa','piwo','sok','ciasto'],
  IL=()=>z([()=>String(1+los(15)),()=>10*(1+los(40))+z([' g','g',' gram','',' ml','']),()=>z(['pół','półtora','ćwierć','dwa','kilka','duży','mała','cały','1/2','0,5']),()=>z(['łyżka','2 łyżki','pół szklanki','talerz','miska','garść','dwie kromki','3 plastry','kubek','puszka','kawałek','dwie porcje'])])(),
  KON=['na pół','na pół z żoną','na spółkę z bratem','na dwie osoby','na wynos','na zimno','bez cukru','po 100 g','po 2 plastry','każda z masłem','razem 300 g','około 200 g'],
  PRZY=['domowy','domowej','świeże','świeżych','zimne','gorąca','mocna','pyszny','gruba','cienki','pełna','cała','słaba','ulubionego','wczorajsze','dojrzałe'],
  rzecz=()=>{let q=moze(45,()=>IL()+' ')+moze(15,()=>z(PRZY)+' ')+z([()=>x(),()=>z(G),()=>z(G),()=>z(NZ)])()+moze(10,()=>z([' ',', '])+z(PRZY));for(let k=los(3);k>0;k--)q+=z([' z ',' z ',' i ',', ',' oraz ',' bez ',' na '])+moze(20,()=>IL()+' ')+z([()=>z(DOD),()=>z(DOD),()=>z(NZ),()=>x()])();return q+moze(35,()=>z([' ',', '])+IL())+moze(25,()=>' '+z(KON))},w=new Map;
  for(let n=0;n<6000;n++){let q=moze(30,()=>z(['na śniadanie ','na obiad ','kolacja: ','zjadłem ','nie ','nie jadłem ','chciałem ','miał być ','zamiast ']))+rzecz();for(let k=los(3);k>0;k--)q+=z([', ',' i ',' plus ','\n',' a potem ',' ',', nie, ',' nie ',' a nie ',', nie ',', znaczy ',' to znaczy ',', przepraszam, ',' zamiast ',' tylko ',', ale nie ',' ani ',', czyli ',' a raczej ',', nie jadłem ',' i druga ',' i jeszcze jedno, ',', potem drugi i ',' oba ',' ten ',' i drugie danie '])+rzecz();const o=b.z(q),e=o.length===1&&/^WYWROTKA/.test(o[0].txt||'')?o[0].txt:o.some(x=>!x.brak&&!(x.g>0&&x.g<1e6))?'bez gramów':'';if(e&&(!w.has(e)||w.get(e).length>q.length))w.set(e,q)}
  console.log(`6000 zdań złożonych jak mówione: rodzajów wywrotek ${w.size}`);for(const[e,q]of w){gorzej++;console.log(`   ${e}: „${q}”`)}}
// opowiadanie o kilku dniach (dziś środa, 23 grudnia): każda rzecz ma trafić do swojego dnia i posiłku, także gdy dzień stoi po jedzeniu („pizza wczoraj na kolację, owsianka dziś”)
if(a.dni&&b.dni){const z=L=>L[los(L.length)],DNI=[['wczoraj',-1],['przedwczoraj',-2],['dziś',0],['dzisiaj',0],['w poniedziałek',-2],['w sobotę',-4],['w niedzielę',-3],['dwa dni temu',-2],['jutro',1]],POS=[['na śniadanie',0],['na obiad',1],['na kolację',2],['rano',0],['wieczorem',2],['w południe',1]],
  J=['pizza','owsianka','rosół','schabowy z ziemniakami','kawa','banan','dwa jajka','chleb z masłem','kebab','piwo','jogurt','twaróg','sernik','pierogi','makaron z sosem'],zle=[];let oa=0,ob=0,n=0;
  const trafia=(v,q,X)=>{try{const M=(v.dni(q,new Date(2026,11,23,12))||[{dz:null,txt:q}]).flatMap(o=>(v.dzien(o.txt,1)||[{m:null,txt:o.txt}]).map(m=>({...m,dz:o.dz})));return X.every(([j,d,p])=>{const o=M.find(o=>o.txt.includes(j));return o&&(d===undefined||o.dz===d)&&(p==null||o.m===p)})}catch(e){return false}};
  while(n<6000){const X=[],pula=[...J];let q='',dz=null,styl='';for(let i=0,k=1+los(4);i<k;i++){const d=(!i||los(3)<2)&&(i||los(4))?z(DNI):null,p=los(4)?z(POS):null,r=Array.from({length:1+los(2)},()=>pula.splice(los(pula.length),1)[0]),jed=r.join(z([', ',' i '])),t=los(4);if(d)dz=d[1];
      q+=(i?z([', ',', a ',' a ','. ','; ',', potem ']):'')+(t===0&&d&&p?`${p[0]} ${d[0]} ${z(['zjadłem ','była ','','',''])}${jed}`:t===1&&(d||p)?[jed,d&&d[0],p&&p[0]].filter(Boolean).join(' '):[d&&d[0],p&&p[0],jed].filter(Boolean).join(' '));styl+=t===1&&(d||p)?'S':'P';r.forEach(j=>X.push([j,dz,p&&p[1]]))}
    if(X.every(x=>x[1]===null))continue;n++;if(/S/.test(styl)&&/P/.test(styl))X.forEach(x=>x.length=1); // raz dzień przed jedzeniem, raz po nim: nie wiadomo, o co chodziło, byle nic nie zginęło
    const x=trafia(a,q,X),y=trafia(b,q,X);oa+=x;ob+=y;if(x&&!y)zle.push(q)}
  console.log(`6000 opowiadań o kilku dniach: wszystko na swoim miejscu było w ${oa}, jest w ${ob}; gorszych ${zle.length}`);zle.slice(0,10).forEach(q=>console.log('   GORZEJ „'+q+'”'));gorzej+=zle.length}
// zdania z list: wypisane tylko te, które wychodzą inaczej
const pliki=LISTY.length?LISTY:fs.readdirSync(path.join(NOWA,'tests')).filter(f=>/^(zdanie-kcal|dzien-lista|ilosci|zdrobnienia|sztuki)\.txt$/.test(f)).map(f=>path.join(NOWA,'tests',f)),Q=new Set(pliki.flatMap(f=>fs.readFileSync(f,'utf8').split('\n')).filter(l=>l.trim()&&!/^#/.test(l)).map(l=>l.split('|')[0].split('>>').pop().trim().replace(/\\n/g,'\n')));
const inne=new Set;let r=0;const rozne=(q,kto)=>{const p=T(a.z(q)),n=T(b.z(q));if(/WYWROTKA/.test(n))gorzej++;if(p===n||inne.has(q))return;inne.add(q);r++;console.log(`„${q}”${kto}\n   było: ${p}\n   jest: ${n}`)};
for(const q of Q)rozne(q,'');console.log(`${Q.size} zdań z list, inaczej wychodzi ${r}`);
// to samo u ludzi, którzy mają już historię: ich porcje i nazwy mają pierwszeństwo, więc wychodzi co innego niż na pustym telefonie
r=0;const ZWYKLE=/^(jajk|jajecz|chleb|bułka|tost|skyr|jogurt|twaróg|serek|ser |masło|szynka|pierś|kurczak|ryż|makaron|ziemniak|kasza|pomidor|ogórek|banan|jabłko|kawa|mleko|płatki|owsianka|odżywka|piwo|wino|sok|zupa|kotlet|łosoś|tuńczyk|pierogi|naleśniki|pizza|burger|kebab|frytki|sałatka|surówka|kiełbasa|kanapka|chipsy|ciast)/i,zwykle=b.BASE.filter(f=>f.g>0&&ZWYKLE.test(f.name)),dzis=Date.UTC(2026,11,22);
for(let o=0;o<20;o++){const je=Array.from({length:32},()=>zwykle[los(zwykle.length)]),days={};for(let d=0;d<18;d++){const id=new Date(dzis-d*864e5).toISOString().slice(0,10);
    days[id]={id,items:Array.from({length:10},(_,k)=>{const m=k/3|0,f=je[m*8+los(8)],g=f.g*[.5,1,1,1,2][los(5)],u=x=>x*g/100;return{id:id+k,name:f.name,g,kcal:u(f.kcal),p:u(f.p),f:u(f.f),c:u(f.c),meal:m}})}}
  a.kto(days);b.kto(days);for(const q of Q)rozne(q,` (osoba ${o+1} z historią)`)}
console.log(`u 20 zmyślonych osób z historią inaczej wychodzi jeszcze ${r}`);
process.exit(gorzej?1:0);
