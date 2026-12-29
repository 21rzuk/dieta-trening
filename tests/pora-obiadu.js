// O 17 Szlif podstawia obiad, dopóki go nie ma, a zwyczaj człowieka wygrywa z zegarem (core/state.js naKolacje, ui/karta.js, core/lodowka.js). Dane wymyślone. node tests/pora-obiadu.js
const path=require('path'),R=path.join(__dirname,'..');let zle=0;const ok=(b,t)=>{console.log((b?'ok   ':'FAIL ')+t);if(!b)zle++};
(async()=>{globalThis.localStorage={getItem(){return null},setItem(){}};
const U=f=>import(require('url').pathToFileURL(path.join(R,f)).href+'?v='+require('fs').readFileSync(path.join(R,'sw.js'),'utf8').match(/const V = '([0-9.]+)'/)[1]),st=await U('core/state.js'),{poraNa}=await U('core/lodowka.js'),{nastepnyPosilek}=await U('ui/karta.js'),{dk}=await U('core/util.js');
const dz=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d},it=(n,h,meal)=>{const d=dz(n);d.setHours(h,20);return{id:d.getTime().toString(36)+'abcd',meal,name:'Jogurt',g:100,kcal:60,p:5,f:2,c:5}};
const stan=(dni,dzis=[])=>{const days={};for(const[n,L]of[...dni,[0,dzis]])days[dk(dz(n))]={id:dk(dz(n)),items:L.map(([h,m])=>it(n,h,m))};st.setS({...st.blank(),days})},cykl=(ile,L)=>Array.from({length:ile},(_,i)=>[-1-i,L]);
const jest=(h,m,t)=>{const a=nastepnyPosilek(dk(new Date()),h),b=st.terazPos?poraNa(dk(new Date()),h):poraNa(st.day(dk(new Date())).items,h);ok(a===m&&b===m,`${t}: ${h}:00 → ${st.MEALS[a]}, z lodówki ${st.MEALS[b]}`)};
stan([]);jest(9,0,'nowa osoba');jest(12,1,'nowa osoba');jest(16,1,'nowa osoba');jest(17,1,'nowa osoba');jest(18,2,'nowa osoba');jest(21,2,'nowa osoba');
stan([],[[13,1]]);jest(17,2,'obiad już wpisany');jest(14,2,'obiad już wpisany');
stan(cykl(10,[[8,0],[14,1],[17,2]]));jest(17,2,'kto o 17 je kolację');jest(16,1,'kto o 17 je kolację');
stan(cykl(10,[[8,0],[17,1],[20,2]]));jest(17,1,'kto o 17 je obiad');jest(18,2,'kto o 17 je obiad');
stan(cykl(10,[[8,0],[14,1],[20,2]]));jest(17,1,'kto zapomniał wpisać obiad');
stan(cykl(10,[[8,0],[19,2]]));jest(17,2,'kto obiadu nie jada');
stan(cykl(10,[[21,0],[21,1],[21,2]]));jest(17,1,'kto wpisuje cały dzień wieczorem');
{const s=st.S;for(const d of Object.values(s.days))for(const i of d.items)i.id='x';jest(17,1,'stare id bez godziny')}
if(st.terazPos){const ds=(dni,dzis)=>{stan(dni,dzis);st.S.settings.ds=1};ds([]);jest(9,0,'z drugim śniadaniem');jest(11,4,'z drugim śniadaniem');jest(14,1,'z drugim śniadaniem');jest(17,1,'z drugim śniadaniem');jest(18,2,'z drugim śniadaniem');
ds([],[[8,0],[11,4]]);jest(17,1,'drugie śniadanie zjedzone, obiadu nie ma');ds([],[[8,0],[11,4],[14,1]]);jest(17,2,'drugie śniadanie i obiad zjedzone');ds(cykl(10,[[8,0],[11,4],[14,1],[17,2]]));jest(17,2,'z drugim śniadaniem, kolacja o 17')}
console.log(zle?zle+' ŹLE':'wszystko dobrze');process.exit(zle?1:0)})().catch(e=>{console.error(e);process.exit(2)});
