// Cel kalorii i makro (core/cele.js) na 16 osobach przykładowych działu żywieniowego: wyniki muszą się zgadzać
// z ich wzorcowym cel.js (wersja 2, 20 gru 2026). Uruchom: node tests/cele.js
const fails=[];const ok=(c,m)=>{if(!c){fails.push(m);console.log('FAIL '+m)}};
(async()=>{
const V=(require('fs').readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1];
const C=await import('../core/cele.js?v='+V);
const P=[
 ["Mężczyzna 30 l., 180 cm, 77,1 kg, trochę ruchu, 5 treningów, redukcja",{ sex: 'M', age: 30, h: 180, w: 77.1, act: 'troche', nTr: 5, goal: 'red', lvl: 3 },{"kcal": 2550, "band": [2400, 2700], "p": [125, 155], "f": 85, "c": 305, "bmr": 1751, "tdeeF": 2977, "goal": "red", "notes": []}],
 ["Kobieta 30 l., 165 cm, 65 kg, biuro, 3 treningi, redukcja",{ sex: 'K', age: 30, h: 165, w: 65, act: 'siedze', nTr: 3, goal: 'red', lvl: 1 },{"kcal": 1800, "band": [1700, 1900], "p": [105, 130], "f": 60, "c": 200, "bmr": 1370, "tdeeF": 2138, "goal": "red", "notes": []}],
 ["Mężczyzna 30 l., 180 cm, 80 kg, biuro, 3 treningi, redukcja",{ sex: 'M', age: 30, h: 180, w: 80, act: 'siedze', nTr: 3, goal: 'red', lvl: 1 },{"kcal": 2350, "band": [2250, 2450], "p": [130, 160], "f": 80, "c": 265, "bmr": 1780, "tdeeF": 2777, "goal": "red", "notes": []}],
 ["Kobieta 45 l., 155 cm, 52 kg, biuro, 2 treningi, redukcja",{ sex: 'K', age: 45, h: 155, w: 52, act: 'siedze', nTr: 2, goal: 'red', lvl: 0 },{"kcal": 1400, "band": [1300, 1500], "p": [85, 105], "f": 45, "c": 150, "bmr": 1103, "tdeeF": 1698, "goal": "red", "notes": []}],
 ["Kobieta 60 l., 150 cm, 48 kg, biuro, 0 treningów, redukcja",{ sex: 'K', age: 60, h: 150, w: 48, act: 'siedze', nTr: 0, goal: 'red', lvl: 0 },{"kcal": 1200, "band": [1200, 1300], "p": [75, 95], "f": 40, "c": 125, "bmr": 957, "tdeeF": 1435, "goal": "red", "notes": ["podloga"]}],
 ["Kobieta 24 l., 170 cm, 55 kg (BMI 19), redukcja",{ sex: 'K', age: 24, h: 170, w: 55, act: 'troche', nTr: 4, goal: 'red', lvl: 1 },{"kcal": 2100, "band": [2000, 2200], "p": [90, 110], "f": 70, "c": 270, "bmr": 1332, "tdeeF": 2237, "goal": "red", "notes": ["bmi20"]}],
 ["Kobieta 22 l., 168 cm, 50 kg (BMI 17,7), redukcja",{ sex: 'K', age: 22, h: 168, w: 50, act: 'troche', nTr: 3, goal: 'red', lvl: 1 },{"kcal": 2100, "band": [2000, 2200], "p": [80, 100], "f": 70, "c": 280, "bmr": 1279, "tdeeF": 2123, "goal": "utrz", "notes": ["niedowaga"]}],
 ["Mężczyzna 35 l., 178 cm, 110 kg (BMI 34,7), redukcja",{ sex: 'M', age: 35, h: 178, w: 110, act: 'siedze', nTr: 2, goal: 'red', lvl: 0 },{"kcal": 2550, "band": [2400, 2700], "p": [125, 160], "f": 85, "c": 305, "bmr": 2043, "tdeeF": 3145, "goal": "red", "notes": []}],
 ["Kobieta 38 l., 164 cm, 92 kg (BMI 34,2), redukcja",{ sex: 'K', age: 38, h: 164, w: 92, act: 'siedze', nTr: 2, goal: 'red', lvl: 0 },{"kcal": 1950, "band": [1850, 2050], "p": [110, 135], "f": 65, "c": 220, "bmr": 1594, "tdeeF": 2455, "goal": "red", "notes": []}],
 ["Mężczyzna 20 l., 182 cm, 66 kg, początkujący, masa",{ sex: 'M', age: 20, h: 182, w: 66, act: 'troche', nTr: 4, goal: 'masa', lvl: 0 },{"kcal": 3050, "band": [2900, 3200], "p": [105, 130], "f": 100, "c": 415, "bmr": 1703, "tdeeF": 2860, "goal": "masa", "notes": []}],
 ["Kobieta 28 l., 168 cm, 60 kg, staż 4 lata, masa",{ sex: 'K', age: 28, h: 168, w: 60, act: 'troche', nTr: 4, goal: 'masa', lvl: 3 },{"kcal": 2450, "band": [2350, 2550], "p": [95, 120], "f": 80, "c": 320, "bmr": 1349, "tdeeF": 2266, "goal": "masa", "notes": []}],
 ["Mężczyzna 50 l., 176 cm, 85 kg, magazyn, utrzymanie",{ sex: 'M', age: 50, h: 176, w: 85, act: 'fizycznie', nTr: 3, goal: 'utrz', lvl: 2 },{"kcal": 3450, "band": [3300, 3600], "p": [125, 155], "f": 115, "c": 465, "bmr": 1705, "tdeeF": 3427, "goal": "utrz", "notes": []}],
 ["Kobieta 68 l., 160 cm, 70 kg, 2 treningi, redukcja",{ sex: 'K', age: 68, h: 160, w: 70, act: 'troche', nTr: 2, goal: 'red', lvl: 0 },{"kcal": 1750, "band": [1650, 1850], "p": [100, 130], "f": 60, "c": 190, "bmr": 1199, "tdeeF": 1966, "goal": "red", "notes": ["65plus"]}],
 ["Osoba, wzór średni, 30 l., 172 cm, 70 kg, redukcja",{ sex: 'X', age: 30, h: 172, w: 70, act: 'troche', nTr: 3, goal: 'red', lvl: 1 },{"kcal": 2200, "band": [2100, 2300], "p": [110, 140], "f": 75, "c": 260, "bmr": 1547, "tdeeF": 2568, "goal": "red", "notes": []}],
 ["Kobieta 30 l., 165 cm, 65 kg, ciąża",{ sex: 'K', age: 30, h: 165, w: 65, act: 'siedze', nTr: 2, goal: 'utrz', preg: 1 },{"blocked": "ciaza"}],
 ["Nastolatek 16 l., 175 cm, 70 kg, redukcja",{ sex: 'M', age: 16, h: 175, w: 70, act: 'troche', nTr: 3, goal: 'red' },{"blocked": "ponizej18"}],
];
for(const[name,inp,exp]of P){const o=C.plan(inp);
  for(const k of Object.keys(exp))ok(JSON.stringify(o[k])===JSON.stringify(exp[k]),name+': '+k+' '+JSON.stringify(o[k])+' zamiast '+JSON.stringify(exp[k]));
  if(!o.blocked){ok(Math.abs(o.pm*4+o.f*9+o.c*4-o.kcal)<=40,name+': makro daje kalorie celu ('+(o.pm*4+o.f*9+o.c*4)+' a '+o.kcal+')');
    ok(o.goal!=='red'||o.kcal>=Math.max(1200,Math.round(o.bmr/50)*50),name+': redukcja nie schodzi poniżej max(BMR, 1200)')}}
// profil z aplikacji: rok urodzenia, wzrost, ruch, treningi, cel; wiek do blokady liczony ostrożnie (rok − rok urodzenia − 1)
const pr={sex:'M',by:1996,h:180,act:'troche',tr:5,goal:'red'},q=C.fromProf(pr,77.1,2026);
ok(q.age===30&&q.ageMin===29&&q.nTr===5&&C.plan(q).kcal===2550,'fromProf: 30 lat, 5 treningów, 2550 kcal');
ok(C.plan(C.fromProf({...pr,by:2008},70,2026)).blocked==='ponizej18','rocznik 2008 w 2026: może mieć 17 lat, więc bez celu');
ok(C.plan(C.fromProf({...pr,by:2007},70,2026)).blocked===undefined,'rocznik 2007 w 2026: dorosły');
ok(C.plan({sex:'M',age:30,h:180,act:'troche'}).blocked==='brakprofilu','bez wagi: brak propozycji');
ok(C.plan(C.fromProf({sex:'X',by:1996,h:172,act:'troche',tr:3,goal:'red'},70,2026)).kcal>0,'wzór średni działa');
// pasmo na ekranie Diety: plan() i bandOf() liczą to samo; własny cel bez podłogi
for(const[name,inp]of P){const o=C.plan(inp);if(!o.blocked)ok(JSON.stringify(o.band)===JSON.stringify(C.bandOf(o.kcal,o.floor)),name+': pasmo z bandOf '+JSON.stringify(C.bandOf(o.kcal,o.floor))+' a z planu '+JSON.stringify(o.band))}
ok(JSON.stringify(C.bandOf(2200))==='[2100,2300]'&&JSON.stringify(C.bandOf(2500))==='[2350,2650]'&&JSON.stringify(C.bandOf(1300,1200))==='[1200,1400]','bandOf: ±5%, co najmniej ±100 kcal, dół nie niżej niż podłoga');
ok(C.dayNo('2026-12-21')-C.dayNo('2026-12-20')===1&&C.dayNo('2027-03-29')-C.dayNo('2027-03-27')===2&&C.dayNo('2027-01-01')-C.dayNo('2026-12-31')===1,'dayNo: kolejne dni, też przy zmianie czasu i roku');
// ciąża i karmienie z profilu (prof.preg 1 i 2) wyłączają cel; mnożnik k z przeglądu zmienia cel
ok(C.fromProf({...pr,preg:1},77.1,2026).preg===1&&C.plan(C.fromProf({...pr,sex:'K',preg:1},65,2026)).blocked==='ciaza'&&C.plan(C.fromProf({...pr,sex:'K',preg:2},65,2026)).blocked==='ciaza','ciąża i karmienie piersią: bez celu kalorii');
ok(C.fromProf(pr,77.1,2026).k===1&&C.plan(C.fromProf({...pr,k:0.93},77.1,2026)).kcal<2550,'mnożnik k z przeglądu obniża cel ('+C.plan(C.fromProf({...pr,k:0.93},77.1,2026)).kcal+' kcal)');
ok(C.TXT.ciaza&&C.TXT.k800&&C.TXT.dolna&&!/[łl]eś\b|[łl]aś\b|\bsam[aio]?\b/.test(C.TXT.ciaza+C.TXT.k800+C.TXT.dolna),'nowe teksty bez form rodzajowych');
// przegląd co 4 tygodnie na wymyślonych danych: 40 dni, waga co dzień (lub co drugi dzień)
{const M=C.fromProf(pr,77.1,2026),pl=C.plan(M),T=C.dayNo('2027-02-10');
 const mk=(o)=>{const out=[];for(let i=39;i>=0;i--){const d=T-i,w=o.w0+o.kgWk/7*(39-i)+(o.jump&&i>=7&&i<=13?1.5:0)+((d%3)-1)*0.15;
   out.push({d,w:o.every&&i%o.every?null:+w.toFixed(1),kcal:o.kcal==null?null:o.kcal+((d%5)-2)*40})}return out};
 const rv=(o,since=T-40)=>C.review({days:mk(o),today:T,since,prof:M,target:2550,plannedRate:pl.rate});
 let v=rv({w0:77.1,kgWk:-0.39,kcal:2550},T-20);ok(v.kind==='zawczesnie','przegląd: za wcześnie po zmianie celu ('+v.kind+')');
 v=rv({w0:77.1,kgWk:-0.39,kcal:2550,every:6});ok(v.kind==='malowazen','przegląd: za mało ważeń ('+v.kind+')');
 v=rv({w0:77.1,kgWk:-0.39,kcal:2550,jump:1});ok(v.kind==='woda'&&v.again===28,'przegląd: tydzień z wagą wyżej o 1,5 kg to woda, czekamy 4 tygodnie ('+v.kind+')');
 v=rv({w0:77.1,kgWk:-0.39,kcal:null});ok(v.kind==='info'&&v.slopeKgWk<-0.3&&v.slopeKgWk>-0.5&&v.plannedKgWk===-0.39,'przegląd: bez dziennika tylko trend wagi ('+v.kind+' '+v.slopeKgWk+' kg/tydz.)');
 v=rv({w0:77.1,kgWk:-0.39,kcal:2550});ok(v.kind==='bezzmian','przegląd: waga spada jak w planie, cel bez zmian ('+v.kind+(v.obs?' '+v.obs+' kcal':'')+')');
 v=rv({w0:77.1,kgWk:0,kcal:2550});ok(v.kind==='propozycja'&&v.k<1&&v.to<2550&&v.to>=2550-250&&v.np.kcal===v.to,'przegląd: waga stoi przy 2550 kcal, propozycja niżej ('+v.kind+' '+v.to+' kcal, k '+v.k+')');
 v=rv({w0:77.1,kgWk:-0.9,kcal:2550});ok(v.kind==='propozycja'&&v.k>1&&v.to>2550,'przegląd: waga spada za szybko, propozycja wyżej ('+v.kind+' '+v.to+' kcal)');
 v=rv({w0:77.1,kgWk:0,kcal:1200});ok(v.kind==='info','przegląd: dni poniżej 70% celu to niepełny dziennik, tylko trend ('+v.kind+')');
 v=rv({w0:77.1,kgWk:-0.39,kcal:1680});ok(v.kind==='info','przegląd: dziennik bez kolacji (66% celu) nie obniża celu, choć waga spada jak w planie ('+v.kind+')');
 v=rv({w0:77.1,kgWk:0,kcal:1900});ok(v.kind==='propozycja','przegląd: dni z 75% celu się liczą, także z dwóch wpisów ('+v.kind+')');
 // powód zmiany, gdy samo tempo wagi jej nie tłumaczy (zgłoszenie testera z 23 gru: „spada o 0,4, a plan zakłada 0,4. Proponujemy mniej”)
 v=rv({w0:77.1,kgWk:-0.39,kcal:2100});let t=C.powod(v,2550);ok(v.kind==='propozycja'&&v.to<2550&&v.sr===2100&&/^ Jesz jednak średnio 2100 kcal, a nie 2550\. Przy 2550 waga (przestałaby spadać|spadałaby wolniej niż w planie), dlatego na razie proponujemy \d+\.$/.test(t),'powód: waga spada jak w planie, bo ktoś je mniej niż cel ('+t+')');
 v=rv({w0:77.1,kgWk:0,kcal:2550});ok(C.powod(v,2550)==='','powód: waga stoi, tempo tłumaczy zmianę, bez dopisku');
 v=rv({w0:77.1,kgWk:-0.39,kcal:2550});ok(C.powod(v,2550)==='','powód: tempo i cel się zgadzają, bez dopisku');
 v=rv({w0:77.1,kgWk:-0.75,kcal:2150});t=C.powod(v,2550);ok(v.kind==='bezzmian'&&t===' Jesz średnio 2150 kcal zamiast 2550, stąd różnica. Cel zostaje bez zmian.','powód: waga spada szybciej, bo ktoś je mniej, więc cel zostaje ('+v.kind+t+')');
 v=rv({w0:77.1,kgWk:-0.24,kcal:2550});t=C.powod(v,2550);ok(v.kind==='bezzmian'&&t===' To mała różnica, więc cel 2550 kcal zostaje bez zmian.','powód: mała różnica tempa ('+v.kind+t+')');
 // ślepa próba z 29 gru: cel 2300, choć wzór daje 2550; waga spada jak w planie przy ok. 2200 kcal. Szlif mówił „przy 2300 spadałaby szybciej” i radził 2400, a przy 2300 spadałaby wolniej
 const rc=(target,o)=>C.review({days:mk(o),today:T,since:T-40,prof:M,target,plannedRate:pl.rate});
 v=rc(2300,{w0:77.1,kgWk:-0.39,kcal:2200});ok(pl.kcal===2550&&v.kind==='bezzmian'&&C.powod(v,2300)==='','przegląd: cel niższy od wzoru, waga zgodnie z planem, średnia blisko celu: nic nie proponujemy ('+v.kind+(v.to?' '+v.to:'')+')');
 // propozycja nigdy nie oddala od tego, co wychodzi z wpisów, a zdanie „przy X waga…” zgadza się z tym samym wyliczeniem
 {const zle=[];for(const target of[1900,2100,2300,2550,2800,3000])for(const kcal of[1800,2000,2200,2400,2600,2800])for(const kgWk of[-0.8,-0.6,-0.39,-0.2,0,0.2]){v=rc(target,{w0:77.1,kgWk,kcal});if(v.kind!=='propozycja')continue;
   const id=C.kcalFor(v.obs,M.w,pl.rate,pl.bmr).kcal,t=C.powod(v,target),p=(target-v.obs)/1100;if(Math.abs(v.to-id)>Math.abs(target-id)||/szybciej/.test(t)&&p>=v.plannedKgWk||/wolniej|przestałaby/.test(t)&&p<=v.plannedKgWk)zle.push([target,kcal,kgWk,v.to,id,t])}
  ok(!zle.length,'przegląd: 216 układów celu, jedzenia i tempa, propozycja zawsze bliżej tego, co wychodzi z wpisów, i zdanie zgodne z liczbą'+(zle.length?' ('+zle.length+': '+zle[0]+')':''))}
 // symulacja z 21 gru: literówka w jedzeniu, cel na dolnej granicy, cel idzie za masą
 const dd=mk({w0:77.1,kgWk:-0.39,kcal:2550});dd[25].kcal=25000;v=C.review({days:dd,today:T,since:T-40,prof:M,target:2550,plannedRate:pl.rate});
 ok(v.kind==='bezzmian','przegląd: jeden dzień 25000 kcal to literówka, cel bez zmian ('+v.kind+(v.to?' '+v.to:'')+')');
 const F=C.fromProf({sex:'K',by:1966,h:150,act:'siedze',tr:0,goal:'red'},48,2026),fp=C.plan(F);v=C.review({days:mk({w0:48,kgWk:0,kcal:1200}),today:T,since:T-40,prof:F,target:fp.kcal,plannedRate:fp.rate});
 ok(fp.kcal===1200&&v.kind==='bezzmian'&&v.low,'przegląd: cel na dolnej granicy zostaje, bez „1200 zamiast 1200” ('+v.kind+' '+(v.to||'')+')');
 const G={...M,w:67},gp=C.plan(G),gv=kgWk=>C.review({days:mk({w0:67-kgWk*4,kgWk,kcal:gp.est+kgWk*1100}),today:T,since:T-40,prof:G,target:2550,plannedRate:gp.rate});
 v=gv(-0.25);ok(gp.kcal<=2450&&v.kind==='propozycja'&&v.to===gp.kcal&&v.k===1&&C.powod(v,2550).startsWith(' Z Twojej dzisiejszej wagi wychodzi '+v.to+' zamiast 2550 kcal'),'przegląd: po spadku masy z 77 do 67 kg cel idzie za masą ('+v.kind+' '+v.from+' → '+v.to+')');
 v=gv(-0.8);ok(v.kind==='bezzmian','przegląd: waga spada szybciej niż w planie, więc cel nie idzie w dół ('+v.kind+')');
}
for(const k of Object.keys(C.NOTE))ok(C.NOTE[k]&&!/[łl]eś\b|[łl]aś\b/.test(C.NOTE[k]),'tekst bez form rodzajowych: '+k);
console.log(fails.length?'FAILED '+fails.length:'ALL PASSED');process.exit(fails.length?1:0);
})().catch(e=>{console.error('CRASH',e);process.exit(2)});
