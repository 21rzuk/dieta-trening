// Co tester wpisuje w pola i jakie pliki podaje. Każdy tekst to osobna droga, więc jedno pole może prowadzić na kilka ekranów.
// Nowe pole działa bez dopisywania (liczba dostaje 100, tekst „test”), ale nie otworzy wtedy tego, co zależy od treści. Pola bez wpisu wypisuje koniec przebiegu.
const path=require('path'),plik=(name,mimeType,t)=>({name,mimeType,buffer:Buffer.from(t)});
const PARAGON='SerekWiejski200g C 1 x2,99 2,99C\nJogNaturalny400g C 2 x3,49 6,98C\nBanany luz C 0,850 x5,99 5,09C\nZorblax Kwiku 90g B 1 x4,00 4,00B\nPapierToaletowy A 1 x12,99 12,99A';
module.exports={
  '#q':['ser','jajko, banan, skyr i ryż','pizza','pizza 700 kcal','wigilia','zupa, chleb i trochę sera','zzzz','jajko, banan i zorblax','mrożona pizza i cola','nie, trzy jajka'],
  '#fn':['Domowe leczo'],'#fk':['100'],'#etn':['Domowe leczo'],
  '#zpt':['push: ława 4x6, OHP 3x8, rozpiętki 3x12'],
  '#tzq':['ława 5x8 100 kilo, przysiad 3x5 120'],
  '#wt':['81,4','120'],'input f=w':['100','300'], // druga liczba: aplikacja ma zapytać, czy na pewno
  '#dzien':['2026-12-18'],
  '#prt':[PARAGON], // pole z paragonem pokazuje się dopiero, gdy telefon nie pozwala czytać schowka (osoba „balagan”)
  '#code':['5900951311505','59000010','123'], // jest w bazie, nie ma go nigdzie, za krótki
  '#hsf':[plik('historia.csv','text/csv','Date,Workout Name,Duration,Exercise Name,Set Order,Weight,Reps\n'+['05','12'].flatMap(d=>['Bench Press (Barbell)','Leg Curl (Machine)','Squat (Barbell)'].map(e=>`2026-01-${d} 18:00:00,Test,1h,${e},1,80,8`)).join('\n'))],
  '#etf':[{plik:path.join(__dirname,'etykieta-dwie.jpg')}], // zmyślone chrupki z dwiema porcjami do wyboru. Czytanie zdjęcia trwa kilka sekund, więc dalej idą już tylko przyciski, bez pól i strzałek
};
// To samo dla wersji angielskiej (--start=en/); reszta pól bez zmian
module.exports.en={'#q':['cheese','egg, banana, skyr and rice','pizza','pizza 700 kcal','soup, bread and some cheese','zzzz'],'#fn':['Homemade chili'],'#etn':['Homemade chili'],'#zpt':['push: bench 4x6, OHP 3x8, fly 3x12']};
// Co leży w schowku, gdy ktoś stuka dany przycisk „Wklej…”: paragon, notatka „Ślady” z iPhone'a (układ wierszy z tests/slad.js) i link od znajomego. Sklepy, kwoty i numery są zmyślone, a daty liczone od podanego dnia
module.exports.schowek=now=>{const d=(n,g,t)=>{const x=new Date(now);x.setDate(x.getDate()+n);return`${x.getDate()} ${'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[x.getMonth()]} ${x.getFullYear()} at ${g} ${t}`};
  const n=k=>{const x=new Date(now);x.setDate(x.getDate()+k);return x.toLocaleDateString('sv')};
  return{parPaste:PARAGON,kuchW:`${n(-1)} 19:10 pizza\n${n(0)} 08:05 dwie kromki chleba z serem i kawa\n${n(0)} 17:20 ława 4x8 100 kilo`, // notatki ze skrótu iPhone'a (tests/kuchnia-app.js)
    podWklej:'https://przyklad.pl/#p=1AGuIWzEsMSxbIkRvbW93ZSBsZWN6byIsMzUwLDMxMCwxNCwxOCwyMl0sWyJSecW8IGJpYcWCeSBzdWNoeSIsODAsMjg4LDUuNiwwLjUsNjMuMl1dz',
    slady:['Ślady',d(-3,'13:05','Bar Pod Strzechą 24,90\u00a0zł'),d(-3,'13:06','Bar Pod Strzechą 24,90\u00a0zł'), // dwa przyłożenia karty, jeden zakup
      d(-2,'08:12','Kiosk Port 3'),'\ufffc',d(-2,'18:10','MultiSport'),d(-1,'12:40','Bistro Fala 15,00\u00a0zł'),d(-1,'12:41','Bistro Fala 18,00\u00a0zł'), // sama nazwa bez kwoty; pierwsza karta odrzucona
      d(-1,'16:20','Lidl 45,10\u00a0zł'),d(-1,'20:15','ślad ekran | 2x Margherita 64,00 zł\nCola 8,00 zł |'),d(0,'07:30','ślad waga | 80,4'),d(0,'08:05','ślad naklejka | miarka odżywki i 300 ml mleka'),d(0,'09:40','Kawiarnia Zorza 12,00\u00a0zł'),d(0,'17:40','MultiSport')].join('\n')}};
