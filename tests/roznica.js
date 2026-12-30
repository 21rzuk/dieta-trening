// „To co wczoraj, tylko zamiast banana jabłko”: czy zdjęta rzecz znika z listy (core/roznica.js i prawdziwe okno „Dodaj”). Zdania i dane zmyślone.
// Najpierw serwer na 8123 (python3 -m http.server 8123 w katalogu aplikacji), potem: node tests/roznica.js
require('./dzien'); // „dziś” także wtedy, gdy test idzie nocą
const{chromium}=require('playwright');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const URL0=process.env.URL0||'http://localhost:8123/';
// posiłek (0 śniadanie, 1 obiad, 2 kolacja) | zdanie | co ma być na liście, po kolei („~” na początku: rzecz, której w tamtym posiłku nie było; „=150”: tyle gramów, „=” na początku: cała nazwa, a nie jej początek)
const Z=`0|to co wczoraj, tylko zamiast banana jabłko|Owsianka na mleku, Kawa z mlekiem, Jabłko
0|to co wczoraj tylko zamiast banana jabłko a zamiast kawy herbata|Owsianka na mleku, Jabłko, Herbata czarna
0|jak zwykle ale jabłko zamiast banana|Owsianka na mleku, Kawa z mlekiem, Jabłko
0|jak wczoraj, banana zamieniłem na jabłko|Owsianka na mleku, Kawa z mlekiem, Jabłko
1|jak zwykle bez surówki|Pierś z kurczaka pieczona, Ryż biały ugotowany
1|jak wczoraj ale surówki nie jadłem|Pierś z kurczaka pieczona, Ryż biały ugotowany
1|powtórz wczorajszy obiad tylko bez ryżu|Pierś z kurczaka pieczona, Surówka z marchewki
1|obiad z wczoraj ale kurczaka zastąpił schabowy|Ryż biały ugotowany, Surówka z marchewki, Kotlet schabowy panierowany
1|jak wczoraj, nie ryż tylko kasza|Pierś z kurczaka pieczona, Surówka z marchewki, Kasza gryczana ugotowana
2|to co wczoraj bez szynki i sera, za to z jajkiem|Chleb żytni, Pomidor, Jajko
2|to co wczoraj ale szynka mi się zepsuła i wziąłem jajko|Chleb żytni, Ser żółty, Pomidor, Jajko
2|kolacja taka jak wczoraj, sera tylko nie dawaj|Chleb żytni, Szynka, Pomidor
2|tak jak wczoraj tylko chleb bez szynki|Chleb żytni, Ser żółty, Pomidor
0|jak wczoraj tylko pół banana|Owsianka na mleku, Kawa z mlekiem, Banan
1|jak wczoraj tylko do ryżu dołożyłem masło|Pierś z kurczaka pieczona, Ryż biały ugotowany, Surówka z marchewki, Masło
1|jak wczoraj bez buraczków|Pierś z kurczaka pieczona, Ryż biały ugotowany, Surówka z marchewki, ~buraczków
0|to co wczoraj i jogurt bez cukru|Owsianka na mleku, Banan, Kawa z mlekiem, Jogurt naturalny
0|to co wczoraj i banan|Owsianka na mleku, Banan, Kawa z mlekiem, Banan
0|jak wczoraj ale kawa bez mleka|Owsianka na mleku, Banan, Kawa
0|jak zwykle kawa|Kawa z mlekiem
1|schabowy ziemniaki i mizeria, ziemniaki zamieniłem na frytki|Kotlet schabowy panierowany, Frytki, Mizeria
1|burger z colą frytki oddałem koledze|Burger domowy, Cola
1|miał być kurczak ale wyszła pizza|Pizza margherita
2|sałatka grecka i zamiast bułki dwa wafle ryżowe|Sałatka grecka, Wafle ryżowe
1|schabowy z ziemniakami połowę ziemniaków zostawiłem|Kotlet schabowy panierowany, Ziemniaki
1|zamiast tego banan i orzechy|Banan, Orzechy włoskie
1|oddałem frytki koledze a zjadłem burgera|Burger domowy
1|wczoraj zjadłem kurczaka bez ryżu|Pierś z kurczaka pieczona
0|kawa bez mleka i cukru|Kawa czarna
0|jak wczoraj ale kawa czarna|Owsianka na mleku, Banan, Kawa czarna
0|jak wczoraj, ale kawa była zimna|Owsianka na mleku, Banan, Kawa z mlekiem
0|owsianka na wodzie zamiast na mleku|=Owsianka na wodzie
2|skończył się chleb, zjadłem jajecznicę|Jajecznica
1|jak wczoraj, ale kurczak smażony|Ryż biały ugotowany, Surówka z marchewki, Pierś z kurczaka smażona=150
1|jak wczoraj, ale kurczak był suchy|Pierś z kurczaka pieczona=150, Ryż biały ugotowany, Surówka z marchewki
1|jak wczoraj ale więcej ryżu, 300 g|Pierś z kurczaka pieczona, Surówka z marchewki, Ryż biały ugotowany=300
1|jak wczoraj, ryżu nie dojadłem|Pierś z kurczaka pieczona, Ryż biały ugotowany=150, Surówka z marchewki
1|jak wczoraj, tylko brązowy ryż i herbata|Pierś z kurczaka pieczona, Surówka z marchewki, Ryż brązowy ugotowany=200, Herbata czarna
2|jak wczoraj, tylko chleb pszenny|Szynka, Ser żółty, Pomidor, Chleb pszenny=80
2|jak wczoraj, tylko jedna kromka chleba|Szynka, Ser żółty, Pomidor, Chleb żytni=40
2|jak wczoraj, i jeszcze chleb pszenny|Chleb żytni=80, Szynka, Ser żółty, Pomidor, Chleb pszenny
2|jak wczoraj, tylko sok pomidorowy|Chleb żytni, Szynka, Ser żółty, Pomidor, Sok pomidorowy
1|jak wczoraj bez surówki i coli|Pierś z kurczaka pieczona, Ryż biały ugotowany, ~coli
2|jak wczoraj, bez szynki, masła i pomidora|Chleb żytni, Ser żółty, ~masła
0|jak wczoraj bez szynki i sera|Owsianka na mleku, Banan, Kawa z mlekiem, ~szynki, ~sera
2|jak wczoraj, odpuściłem szynkę i masło|Chleb żytni, Ser żółty, Pomidor, ~masło
2|jak wczoraj bez pomidora i zielonej sałaty|Chleb żytni, Szynka, Ser żółty, ~zielonej sałaty
1|jak wczoraj bez surówki i gotowanych ziemniaków|Pierś z kurczaka pieczona, Ryż biały ugotowany, ~gotowanych ziemniaków
1|jak wczoraj bez surówki i colę|Pierś z kurczaka pieczona, Ryż biały ugotowany, Cola
1|jak wczoraj bez ryżu, ziemniaki i cola|Pierś z kurczaka pieczona, Surówka z marchewki, Ziemniaki, Cola
2|jak wczoraj bez szynki i parówka|Chleb żytni, Ser żółty, Pomidor, Parówk
1|schabowy z ziemniakami i surówką, surówkę i ziemniaki zostawiłem|=Kotlet schabowy panierowany
1|kurczak curry z ryżem, ryżu nie ruszyłem|=Kurczak curry
1|rosół z makaronem, makaron zostawiłem|=Rosół
1|kurczak, ryż i brokuły, brokuły odpuściłem|=Pierś z kurczaka pieczona, =Ryż biały ugotowany
1|burger, frytki i cola, frytki oddałem synowi|=Burger domowy, =Cola`.split('\n').map(l=>l.split('|'));
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block',locale:'pl-PL'});
await c.addInitScript(()=>{localStorage.removeItem('fit.szkic');if(localStorage.getItem('fit.v1'))return;const D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  const P=[[0,'Owsianka na mleku',300,110],[0,'Banan',120,89],[0,'Kawa z mlekiem',250,20],[1,'Pierś z kurczaka pieczona',150,165],[1,'Ryż biały ugotowany',200,130],[1,'Surówka z marchewki',120,60],[2,'Chleb żytni',80,250],[2,'Szynka',40,110],[2,'Ser żółty',40,350],[2,'Pomidor',120,18]],days={};let u=0;
  for(let i=1;i<=14;i++)days[D(-i)]={id:D(-i),items:P.map(([meal,name,g,k])=>({id:'d'+ ++u,meal,name,g,kcal:k*g/100,p:1,f:1,c:1}))};
  localStorage.setItem('fit.v1',JSON.stringify({settings:{kcal:2300,p:140,f:75,c:260},days,foods:{},routines:{},workouts:{},savedAt:1}));localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.pas','9')});
const p=await c.newPage();let zle=0;p.on('pageerror',e=>{zle++;console.log('     '+e.message)});await p.goto(URL0);await p.waitForTimeout(1200);
for(const[m,t,ma]of Z){await p.reload();const D=p.locator(`[data-a=dkSel][data-k=m${m}]`);if(await D.getAttribute('aria-pressed')!=='true')await D.tap(); // o tej godzinie może już być otwarty, a wtedy stuknięcie by go zwinęło
  await p.locator('.dk [data-a=add]').tap();await p.waitForTimeout(350);await p.fill('#q',t);await p.waitForTimeout(1200);
  const L=await p.evaluate(()=>[...document.querySelectorAll('#zdl .row')].map(r=>{const n=r.querySelector('.nm,.n,b,strong')||r;const g=r.querySelector('pas-n b');return r.innerText.split('\n')[0].trim()+(g?'='+g.innerText.replace(/\D+/g,''):'')}));
  const chce=ma.split(', ');ok(L.length===chce.length&&chce.every((x,i)=>x[0]==='~'?L[i].includes(x.slice(1)):x[0]==='='?L[i].split('=')[0]===x.slice(1):L[i].startsWith(x.split('=')[0])&&(!x.includes('=')||L[i].endsWith('='+x.split('=')[1]))),`„${t}” → ${L.join(', ')}${L.length===chce.length?'':'   (miało być: '+ma+')'}`)}
ok(!zle,'bez błędów na stronie');await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})()
