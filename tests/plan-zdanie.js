// „Nowy plan” z tekstu (core/plan-zdanie.js): jedno zdanie z mikrofonu albo wklejone notatki → gotowe dni z ćwiczeniami. Wszystkie plany wymyślone na potrzeby testu.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/plan-zdanie.js [light|dark]   (samo czytanie tekstu, bez przeglądarki: node tests/plan-zdanie.js silnik)
const fs=require('fs');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const arg=process.argv[2]||'light',WD=['nd','pn','wt','śr','cz','pt','sb'];
// zapis wyniku: „pn Push: Ćwiczenie 4x6, Inne? 3x12 / wt …”; „?” = aplikacja prosi o sprawdzenie nazwy, „//” = pominięte
const opis=o=>o.dni.map(d=>[d.wd!=null?WD[d.wd]:'',d.name||''].filter(Boolean).join(' ')+': '+d.ex.map(e=>`${e.name}${e.sure?'':'?'} ${e.s??'-'}x${e.r??e.czas??'-'}`).join(', ')).join(' / ')+(o.pom.length?' // '+o.pom.join('; '):'');
const L='Wyciskanie sztangi na ławce',O='Wyciskanie żołnierskie (OHP)',S='Przysiad ze sztangą',D='Podciąganie na drążku',M='Martwy ciąg',R=M+' rumuński',H='Wyciskanie hantli na skosie',P='Pompki na poręczach',T='Prostowanie ramion na wyciągu',W='Wspięcia na palce',push=`Push: ${L} 4x6, ${O} 3x8, Rozpiętki na bramie? 3x12`;
const Z=[
 // od fizjoterapeuty: podobne słowo to jeszcze nie to samo ćwiczenie
 ['martwy robak 3x10, deska bokiem 3x30 s, unoszenie nogi bokiem 3x12, przysiad przy ścianie 3x30 s, rozciąganie łydki 2x30 s',': Dead bug 3x10, Plank bokiem 3x30 s, Unoszenie nogi bokiem 3x12, Przysiad przy ścianie 3x30 s // Rozciąganie łydki 2 x 30'],['martwy ciąg 5x5, plank 3x45 s, wznosy bokiem 3x12, unoszenie nóg w zwisie 3x12, przysiad 4x6',`: ${M} 5x5, Plank 3x45 s, Wznosy bokiem 3x12, Unoszenie nóg w zwisie 3x12, ${S} 4x6`],
 // dyktowane: bez przecinków, liczby słowami
 ['push: ława 4x6, OHP 3x8, rozpiętki 3x12',push],['push ława 4x6 OHP 3x8 rozpiętki 3x12',push],['Push ława cztery razy sześć OHP trzy razy osiem rozpiętki trzy razy dwanaście',push],
 ['Poniedziałek klata i triceps ława cztery serie po sześć skos hantlami trzy po dziesięć triceps na wyciągu trzy po dwanaście środa plecy i biceps podciąganie cztery po osiem wiosłowanie sztangą trzy po dziesięć biceps hantlami trzy po dwanaście piątek nogi przysiad cztery po sześć rdl trzy po osiem łydki cztery po piętnaście',
  `pn Klata i triceps: ${L} 4x6, ${H} 3x10, ${T} 3x12 / śr Plecy i biceps: ${D} 4x8, Wiosłowanie sztangą 3x10, Uginanie ramion z hantlami 3x12 / pt Nogi: ${S} 4x6, ${R} 3x8, ${W} 4x15`],
 ['dzisiaj robię plecy, trzy serie ściągania drążka po dziesięć, cztery serie wiosłowania na maszynie po dwanaście i dwie serie bicepsa na modlitewniku po piętnaście','Plecy: Ściąganie drążka wyciągu 3x10, Wiosłowanie na maszynie 4x12, Uginanie na modlitewniku 2x15'],
 ['trzy razy w tygodniu robię przysiad pięć na pięć ława pięć na pięć i wiosło sztangą pięć na pięć',`: ${S} 5x5, ${L} 5x5, Wiosłowanie sztangą 5x5`],
 ['4 serie ławki po 8, 3 serie OHP po 10, 3 serie dipów po 12',`: ${L} 4x8, ${O} 3x10, ${P} 3x12`],
 ['Dzień pierwszy klatka ława cztery po osiem brama trzy po dwanaście dzień drugi plecy drążek cztery po osiem',`Dzień pierwszy klatka: ${L} 4x8, Rozpiętki na bramie 3x12 / Dzień drugi plecy: ${D} 4x8`],
 ['nogi: przysiady cztery serie osiem do dziesięciu, wspięcia na palce cztery serie po dwadzieścia',`Nogi: ${S} 4x8-10, ${W} 4x20`],
 ['ława, ohp, dipy, wznosy bokiem',`: ${L} -x-, ${O} -x-, ${P} -x-, Wznosy bokiem -x-`],
 // notatki: listy, dni, tabelki, pogrubienia, kilogramy
 ['Pon - push\n1. Wyciskanie na ławce płaskiej 4 x 6-8\n2. Wznosy 4 x 15\nŚr - pull\n1. Podciąganie 4 x 8\n2. Wiosło hantlem 3 x 10\nPt - legs\n1. Siady 4 x 6\n2. Suwnica 3 x 12',`pn Push: ${L} 4x6-8, Wznosy bokiem 4x15 / śr Pull: ${D} 4x8, Wiosłowanie hantlem 3x10 / pt Legs: ${S} 4x6, Wypychanie na suwnicy 3x12`],
 ['Dzień 1 push\n- bench press 5x5\n- incline db press 3x8-12\n\nDzień 2 pull\n- pull ups 4x max\n- face pulls 3x15-20',`Dzień 1 push: ${L} 5x5, ${H} 3x8-12 / Dzień 2 pull: ${D} 4xmax, Face pull 3x15-20`],
 ['FBW A: przysiad 3x5, wyciskanie leżąc 3x5, martwy ciąg 1x5. FBW B: przysiad 3x5, OHP 3x5',`FBW A: ${S} 3x5, ${L} 3x5, ${M} 1x5 / FBW B: ${S} 3x5, ${O} 3x5`],
 ['Trening A\nPrzysiad 60kg 3x8\nPlank 3x45s\nTrening B\nMartwy ciąg 80kg 3x5\nPodciąganie 3xmax',`Trening A: ${S} 3x8, Plank 3x45 s / Trening B: ${M} 3x5, ${D} 3xmax`],
 ['Plan FBW 3x w tygodniu\nA\nPrzysiad 3x8\nŁawa 3x8\nB\nMartwy ciąg 3x5\nOHP 3x8',`Trening A: ${S} 3x8, ${L} 3x8 / Trening B: ${M} 3x5, ${O} 3x8`],
 ['PUSH\nŁawa 4x6\nPULL\nPodciąganie 4x8\nLEGS\nSiad 4x6\nRDL 3x8',`PUSH: ${L} 4x6 / PULL: ${D} 4x8 / LEGS: ${S} 4x6, ${R} 3x8`],
 ['Ćwiczenie;Serie;Powtórzenia\nŁawa;4;6-8\nDipy;3;8-10',`: ${L} 4x6-8, ${P} 3x8-10`],['Wyciskanie sztangi leżąc\t4\t6-8\t120s\nWznosy bokiem\t4\t12-15\t60s',`: ${L} 4x6-8, Wznosy bokiem 4x12-15`],
 ['**Dzień 1 – Push (klatka, barki, triceps)**\n1. **Wyciskanie sztangi na ławce płaskiej** – 4 serie × 6–8 powtórzeń\n   - Przerwa: 2–3 min\n2. **Wznosy hantli bokiem** – 4 × 12–15\n\nWskazówki:\n- Pij dużo wody.',`Dzień 1 - Push: ${L} 4x6-8, Wznosy bokiem 4x12-15`],
 ['Trening A\nA1. Przysiad ze sztangą 4 x 8 tempo 3010 przerwa 90s\nA2. Podciąganie 4 x max przerwa 90s\nB1. Wykroki z hantlami 3 x 10/strona',`Trening A: ${S} 4x8, ${D} 4xmax, Wykroki z hantlami 3x10`],
 ['Ławka 5x5 @80%\nMartwy ciąg 3x3 RPE 8\nOHP 3x8 (RIR 2)\nDipy 3x10 +10kg',`: ${L} 5x5, ${M} 3x3, ${O} 3x8, ${P} 3x10`],['przysiad 100kgx5x5, ława 80kgx5x5',`: ${S} 5x5, ${L} 5x5`],
 ['Bench Press (Barbell)\nSet 1: 80 kg x 8\nSet 2: 80 kg x 8\nSet 3: 80 kg x 7',`: ${L} 3x7-8`],['wyciskanie leżąc 12 10 8 6, pompki diamentowe 3x15',`: ${L} 4x6-12, Pompki diamentowe 3x15`],
 // czego nie zna albo nie jest pewne: pyta, a tego, co nie jest ćwiczeniem, nie dodaje
 ['Góra: bic 3x12, tric 3x12',`Góra: Uginanie ramion ze sztangą? 3x12, ${T}? 3x12`],['1. Rozgrzewka 10 min bieżnia\n2. Przysiad 4x8\n3. Rozciąganie',`: ${S} 4x8 // Rozgrzewka 10 min bieżnia; Rozciąganie`],
 ['kup mleko i chleb',' // Kup mleko i chleb'],['poniedziałek push wtorek pull środa nogi',''],['','']];
(async()=>{
const V='?v='+(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],{planZ}=await import('../core/plan-zdanie.js'+V),{EXLIB}=await import('../core/trening.js'+V);

/* ---------- silnik ---------- */
let zle=0;for(const[t,w]of Z){const j=opis(planZ(t));if(j!==w){zle++;console.log('     „'+t.replace(/\n/g,' | ').slice(0,90)+'”\n     jest:   '+j+'\n     miało:  '+w)}}ok(!zle,`${Z.length-zle} z ${Z.length} planów odczytane co do ćwiczenia, serii i dnia`);
const x=EXLIB.filter(n=>{const d=planZ(n+' 3x10').dni,e=d.length===1&&d[0].ex.length===1&&d[0].ex[0];return!(e&&e.name===n&&e.sure&&e.s===3&&e.r==='10')});ok(!x.length,'każda nazwa z listy ćwiczeń ('+EXLIB.length+') wpisana w całości zostaje sobą '+x.join('; '))
let c=0;for(const t of['x'.repeat(5e3),'3x'.repeat(2e3),'\n'.repeat(3e3),'ława '.repeat(1500),'<img src=x onerror=alert(1)> 3x8','12-'.repeat(1500),'🏋️ 4x8 💪','- - - -\n***\n()()'])try{let m=1e9;for(let i=0;i<3&&m>1500;i++){const a=performance.now();planZ(t);m=Math.min(m,performance.now()-a)}if(m>1500){c++;console.log('     '+Math.round(m)+' ms: '+t.slice(0,20))}}catch(e){c++;console.log('     '+e.message)}ok(!c,'śmieci zamiast planu: bez błędu i bez zawieszenia');
const dl=Array.from({length:40},(_,i)=>`Dzień ${i+1}\n`+['Ława 4x6','Wiosło sztangą 4x8','OHP 3x8','Siady 4x6'].join('\n')).join('\n'),a0=Date.now(),od=planZ(dl);ok(od.dni.length===40&&od.dni.every(d=>d.ex.length===4)&&Date.now()-a0<1500,'40 dni naraz: '+(Date.now()-a0)+' ms');
if(arg==='silnik'){console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)}

/* ---------- ekran ---------- */
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[],ctx=await b.newContext({viewport:{width:375,height:667},hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block'});
await ctx.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify({settings:{promo:0,ob:1},days:{},foods:{},favs:{},routines:{r1:{id:'r1',name:'Push',ex:[{name:L,sets:3,reps:'5-8'}]}},workouts:{},savedAt:1}));
await ctx.route(x=>/openfoodfacts|anthropic/.test(x.hostname),r=>r.abort());
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{errs.push('okno: '+d.message());d.dismiss()});await p.goto(process.env.URL0||'http://localhost:8123/');await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(400);
const tap=require('./stuk')(p),wait=(n=120)=>p.waitForTimeout(n),plany=()=>p.evaluate(()=>Object.values(JSON.parse(localStorage['fit.v1']).routines)),zapis=async n=>(await plany()).filter(r=>r.name===n).map(r=>(r.d??'-')+' '+r.ex.map(e=>e.name+' '+e.sets+'x'+e.reps).join(', ')).join(' / '),l=()=>p.locator('#zpl').innerText().then(t=>t.replace(/\u00a0/g,' ')),wiersz=t=>p.locator('.zpx',{hasText:t}),nowy=async()=>{if(await p.locator('[data-a=trPlus]').count())await tap('[data-a=trPlus]');await tap('[data-a=zpNew]');await wait(350)},szer=async()=>p.evaluate(()=>document.querySelector('#sheet').scrollWidth<=document.querySelector('#sheet').clientWidth);
await tap('#nav [data-t=trening]');await nowy();ok(await p.evaluate(()=>document.activeElement.id==='zpt')&&await p.locator('#zpl [data-a=editR]').count()===1&&!await p.locator('[data-a=zpSave]').count(),'„Nowy plan”: kursor od razu w polu, pod nim „Ułóż ręcznie”');
{const w=(await p.getAttribute('#zpt','placeholder')).replace(/^np\. /,'');ok(opis(planZ(w))===`pn: ${L} 4x6, ${S} 3x8`,'przykład w pustym polu odczytuje się bez pytań: '+w)}
await p.fill('#zpt','kup mleko');ok(/Nie widzę tu jeszcze ćwiczeń/.test(await l()),'tekst bez ćwiczeń: podpowiedź, jak pisać');
await p.fill('#zpt','push: ława 4x6, OHP 3x8, rozpiętki 3x12');ok(/Zapisz 3 ćwiczenia/i.test(await l())&&!await p.locator('#zpl [data-a=editR]').count()&&await p.inputValue('[data-zn="0"]')==='Push'&&await szer(),'zdanie: trzy ćwiczenia, nazwa planu z tekstu, jeden „Zapisz”');
ok(/sprawdź, czy o to chodzi/.test(await wiersz('Rozpiętki').innerText())&&!/sprawdź/.test(await wiersz(L).innerText()),'przy niepewnej nazwie prośba o sprawdzenie, przy pewnej nie');
await wiersz('Rozpiętki').locator('.zda button',{hasText:'maszynie'}).tap();await wait();ok(/Rozpiętki na maszynie/.test(await l())&&!/sprawdź/.test(await l()),'podpowiedź pod ćwiczeniem zamienia nazwę');
// poprawki przeżywają dalsze dyktowanie
await wiersz(O).locator('.row').tap();await wait(350);await p.locator('[data-a=zpSer][data-n="1"]').tap();await p.locator('[data-a=zpRep][data-n="5-8"]').tap();await wait();ok(/4 × 5–8/.test(await wiersz(O).innerText()),'serie i powtórzenia z przycisków');
await p.fill('#zpt','push: ława 4x6, OHP 3x8, rozpiętki 3x12, dipy 3xmax. środa pull podciąganie 4x8, ława 2x10');await wait();
ok(/4 × 5–8/.test(await wiersz(O).innerText())&&/Rozpiętki na maszynie/.test(await l())&&/Zapisz 2 dni · 6 ćwiczeń/i.test(await l())&&await p.locator('[data-zw="1"]').inputValue()==='3','dalszy tekst: poprawki zostają, dochodzi drugi dzień ze środą');
await wiersz(P).locator('.row').tap();await wait(350);await p.locator('[data-a=zpDel]').tap();await wait();ok(!(await l()).includes(P),'usunięcie ćwiczenia');await p.locator('#toast button').tap();await wait();ok((await l()).includes(P),'Cofnij: ćwiczenie wraca');
await p.locator('.zpx.on [data-a=zpOpen]').first().tap().catch(()=>{});await p.selectOption('[data-zw="0"]','1');await p.fill('[data-zn="1"]','Plecy <b>&');await wait();await p.locator('[data-a=zpSave]').tap();await wait(300);
ok(await zapis('Push 2')===`1 ${L} 4x6, ${O} 4x5-8, Rozpiętki na maszynie 3x12, ${P} 3xmax`&&await zapis('Plecy <b>&')===`3 ${D} 4x8, ${L} 2x10`,'zapis: dwa plany z dniami; zajęta nazwa dostaje numer („Push 2”), stary „Push” bez zmian');
ok(await zapis('Push')===`- ${L} 3x5-8`&&(await p.locator('#v').textContent()).includes('Plecy <b>&'),'nazwa ze znakami HTML pokazuje się jako tekst');
await p.locator('#toast button').tap();await wait();ok((await plany()).length===1,'Cofnij po zapisie: oba nowe plany znikają');
// czas zamiast powtórzeń, brak liczb, własna nazwa
await wait(350);await nowy();await p.fill('#zpt','brzuch: plank 3x1 min, ława');await wait();ok(/wstawione jest 3 × 8–12/.test(await l())&&/60 s/.test(await wiersz('Plank').innerText()),'minuty zapisane jako sekundy, brak liczb: 3 × 8–12 z dopiskiem');
await wiersz(L).locator('.row').tap();await wait(350);await p.fill('#zpi','Moja maszyna <i>');await p.locator('[data-a=zpOpen]',{hasText:'Gotowe'}).tap();await wait();await p.locator('[data-a=zpSave]').tap();await wait(300);ok(await zapis('Brzuch')==='- Plank 3x60 s, Moja maszyna <i> 3x8-12','własna nazwa ćwiczenia wchodzi do planu');
// wklejone notatki chowają klawiaturę
await wait(350);await nowy();await p.evaluate(()=>{const t=document.querySelector('#zpt');t.value='A\nPrzysiad 3x8\nŁawa 3x8\nB\nMartwy ciąg 3x5\nOHP 3x8';t.dispatchEvent(new Event('input',{bubbles:true}));t.dispatchEvent(new Event('paste',{bubbles:true}))});await wait(200);
ok(await p.evaluate(()=>document.activeElement.id!=='zpt')&&/2 dni · 4 ćwiczenia/i.test(await l()),'po wklejeniu klawiatura się chowa, widać gotowe dni');await p.locator('#sheet .top [data-a=close]').tap();await wait(350);ok((await plany()).length===2,'zamknięcie bez zapisu nic nie dodaje');
// układanie z listy zostaje
await nowy();await p.locator('[data-a=editR]',{hasText:'Ułóż ręcznie'}).tap();await wait(350);await p.locator('.czs [data-k=Z]').tap();await wait();await p.locator('#xl [data-n=Plank]').tap();await wait(350);await p.locator('[data-a=klKon]').tap();await wait(350);await p.fill('#rn','Ręczny');await p.locator('#sheet .btns [data-a=close]').tap();await wait(300);ok((await zapis('Ręczny')).startsWith('- Plank 3x'),'„Ułóż ręcznie”: ćwiczenia z listy, potem nazwa');
ok(!errs.length,'bez błędów strony '+errs.join('; '));await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
