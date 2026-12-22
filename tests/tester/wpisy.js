// Co tester wpisuje w pola i jakie pliki podaje. Każdy tekst to osobna droga, więc jedno pole może prowadzić na kilka ekranów.
// Nowe pole działa bez dopisywania (liczba dostaje 100, tekst „test”), ale nie otworzy wtedy tego, co zależy od treści. Pola bez wpisu wypisuje koniec przebiegu.
const path=require('path'),plik=(name,mimeType,t)=>({name,mimeType,buffer:Buffer.from(t)});
module.exports={
  '#q':['ser','jajko, banan, skyr i ryż','pizza','pizza 700 kcal','wigilia','zupa, chleb i trochę sera','zzzz'],
  '#fn':['Domowe leczo'],'#fk':['100'],'#etn':['Domowe leczo'],
  '#zpt':['push: ława 4x6, OHP 3x8, rozpiętki 3x12'],
  '#prt':['SerekWiejski200g C 1 x2,99 2,99C\nJogNaturalny400g C 2 x3,49 6,98C\nBanany luz C 0,850 x5,99 5,09C\nZorblax Kwiku 90g B 1 x4,00 4,00B\nPapierToaletowy A 1 x12,99 12,99A'],
  '#wt':['81,4','120'],'input f=w':['100','300'], // druga liczba: aplikacja ma zapytać, czy na pewno
  '#ait':['ryż z kurczakiem'],'#aik':['sk-ant-zmyslony'],
  '#dzien':['2026-12-18'],
  '#code':['5900951311505','59000010','123'], // jest w bazie, nie ma go nigdzie, za krótki
  '#hsf':[plik('historia.csv','text/csv','Date,Workout Name,Duration,Exercise Name,Set Order,Weight,Reps\n'+['05','12'].flatMap(d=>['Bench Press (Barbell)','Leg Curl (Machine)','Squat (Barbell)'].map(e=>`2026-01-${d} 18:00:00,Test,1h,${e},1,80,8`)).join('\n'))],
  '#etf':[{plik:path.join(__dirname,'../etykieta-mala.jpg')}], // plik: czytanie zdjęcia trwa kilka sekund, więc dalej idą już tylko przyciski, bez pól i strzałek
};
// To samo dla wersji angielskiej (--start=en/); reszta pól bez zmian
module.exports.en={'#q':['cheese','egg, banana, skyr and rice','pizza','pizza 700 kcal','soup, bread and some cheese','zzzz'],'#fn':['Homemade chili'],'#etn':['Homemade chili'],'#zpt':['push: bench 4x6, OHP 3x8, fly 3x12'],'#ait':['rice with chicken']};
