// Zdanie o jedzeniu wpisywane litera po literze: na żadnej literze rozbiór nie może się wywrócić, bo lista w „Dodaj” stanęłaby na tym, co było wcześniej. Bez przeglądarki.
// node tests/litery.js        zdania z zdanie-kcal.txt, dzien-lista.txt i zdrobnienia.txt; raz bez historii, raz u kogoś, kto od trzech tygodni je to samo.
const fs=require('fs'),path=require('path');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
globalThis.localStorage={getItem(){return null},setItem(){}};
(async()=>{
const R=path.join(__dirname,'..'),V='?v='+(fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V);
const{zdanie,posilek,kandydaci,dzienZ,indeks}=await I('zdanie.js'),{BASE,unitsOf,recents}=await I('foods.js'),St=await I('state.js'),{shift,today}=await I('util.js');
St.setS({settings:{},days:{},foods:{},favs:{},workouts:{},routines:{},bought:{}});
const pusta=kandydaci([...BASE],unitsOf);let u=0;
const jadl=(meal,name,g,ile=1)=>Array.from({length:ile},()=>{const b=BASE.find(f=>f.name===name);if(!b)throw new Error('nie ma w bazie: '+name);return{id:'l'+(++u),meal,name,g,kcal:b.kcal*g/100,p:b.p*g/100,f:b.f*g/100,c:b.c*g/100}});
for(let i=1;i<=21;i++){const d=shift(today(),-i);St.S.days[d]={id:d,items:[...jadl(0,'Owsianka na wodzie',300),...jadl(0,i%3?'Banan':'Jabłko',120),...jadl(1,'Pierś z kurczaka surowa',200),...jadl(1,'Ryż biały suchy',100),...(i%2?jadl(1,'Pierogi ruskie',28,8):jadl(1,'Brokuł',250)),
  ...jadl(2,'Jajko',56,2),...jadl(2,'Chleb żytni',80),...jadl(3,'Kawa z mlekiem',200),...jadl(3,i%4?'Serek wiejski':'Bułka kajzerka',i%4?200:30)]}}
const zHist=kandydaci([...recents(2),...BASE],unitsOf),czytaj=f=>fs.readFileSync(path.join(__dirname,f),'utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>l.split('|')[0].split('>>').pop().replace(/\\n/g,'\n').trim());
const Z=[...new Set([...czytaj('zdanie-kcal.txt'),...czytaj('dzien-lista.txt'),...czytaj('zdrobnienia.txt').map(w=>'banan i '+w),'kawa i kanapka z serkiem','banan i kanapka z jajkiem','na śniadanie kawka i kanapeczka z serkiem, na obiad ramen, na kolację jak wczoraj','burger z colesławem i bekonem','pizza z colonadą i serem','kebab z ryżykiem i cebulą, zupa z kaszką i boczkiem'])];
for(const[K,opis]of[[pusta,'bez historii'],[zHist,'z historią']]){indeks(K);const zle=[];let n=0;for(const s of Z)for(let i=3;i<=s.length;i++){const q=s.slice(0,i);n++;try{const D=dzienZ(q);if(D)for(const d of D)zdanie(d.txt,K);else posilek(q,zdanie(q,K))}catch(e){zle.push(`„${q}”: ${e.message}`)}}
  ok(!zle.length,`${opis}: ${Z.length} zdań, ${n} napisów po drodze, bez wywrotki${zle.length?' ('+zle.length+', np. '+zle.slice(0,3).join('; ')+')':''}`)}
const w=q=>zdanie(q,zHist).map(x=>x.brak?'? '+x.txt:x.name+' '+Math.round(x.g)).join(', ');
for(const[q,o]of[['kawa i kanapka z serkiem','Kawa z mlekiem 200, Chleb żytni 80, Serek wiejski 200'],['banan i kanapka z jajkiem','Banan 120, Chleb żytni 80, Jajko 56'],['jajko i banan','Jajko 56, Banan 120'],['jajka i banan','Jajko 112, Banan 120']])ok(w(q)===o,`u kogoś, kto je dwa jajka i dwie kromki: „${q}” → ${w(q)}`);
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
