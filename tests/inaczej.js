// „Jak w planie, tylko ława ostatnia seria 7”: mówi się samo to, co było inaczej, a resztę ćwiczenia bierze plan (core/inaczej.js). Dane wymyślone.
// Bez przeglądarki: zdania z listy ZD i te same zdania urwane w pół słowa. W przeglądarce: lista, przerwy na oddech, zapis, „jak ostatnio”, i to, że bez „jak w planie” nic się nie dopowiada.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/inaczej.js [light|dark]   ZDJ=folder zapisuje zrzuty
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const path=require('path'),{pathToFileURL}=require('url'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const LA='Wyciskanie sztangi na ławce',WI='Wiosłowanie sztangą',BI='Uginanie ramion ze sztangą',TR='Prostowanie ramion na wyciągu',WZ='Wznosy bokiem';
// zdanie => co ma wyjść; „-” to ćwiczenie opuszczone, a czego tu nie ma, zostaje jak w planie. Plan: L 3x8 80, W 3x10 60, B 3x12 30, T 3x12 25, Z 4x15 8. Zdania ułożone do testu, więc to nie jest trafność na ludziach.
const PL=[['L',LA,3,80,8],['W',WI,3,60,10],['B',BI,3,30,12],['T',TR,3,25,12],['Z',WZ,4,8,15]].map(([k,name,s,w,r])=>({k,name,s,w,r})),ZD=`
zrobiłem wszystko według planu tylko ostatnia seria na ławie sześć powtórzeń => L 80x8 80x8 80x6
plan zrobiony w całości, jedynie w wiośle ostatnie dwie serie po osiem => W 60x10 60x8 60x8
trening jak w planie, z wyjątkiem bicepsa, tam było 32,5 kilo => B 32.5x12 32.5x12 32.5x12
wszystko jak trzeba, na ławie poszło 82,5 => L 82.5x8 82.5x8 82.5x8
jak w planie tylko triceps 12 11 10 i bez wznosów => T 25x12 25x11 25x10; Z -
cały plan zrobiony oprócz wznosów => Z -
cały plan bez bicepsa i tricepsa => B -; T -
zgodnie z planem, dołożyłem jedną serię ławy => L 80x8 80x8 80x8 80x8
jak w planie, plus jedna dodatkowa seria wiosła => W 60x10 60x10 60x10 60x10
jak w planie, tylko o jedną serię mniej na wznosach => Z 8x15 8x15 8x15
ława 80 8 8 6 reszta jak w planie => L 80x8 80x8 80x6
ława cztery serie, wiosło 62,5, reszta jak w planie => L 80x8 80x8 80x8 80x8; W 62.5x10 62.5x10 62.5x10
na ławie w trzeciej serii siedem, a reszta zgodnie z planem => L 80x8 80x8 80x7
ostatnia seria ławy 5, reszta jak w planie => L 80x8 80x8 80x5
w ostatniej serii na ławie weszło tylko 6, reszta jak w planie => L 80x8 80x8 80x6
ostatnia na ławie nie weszła, reszta jak w planie => L 80x8 80x8
jak w planie, ale ława lżej, 75 kilo => L 75x8 75x8 75x8
jak w planie, ławę zrobiłem na 77,5 po 8 => L 77.5x8 77.5x8 77.5x8
wszystko według planu, ława ciężej o 2,5 kilo => L 82.5x8 82.5x8 82.5x8
według planu, biceps 2,5 kilo mniej => B 27.5x12 27.5x12 27.5x12
jak w planie, tylko pierwsza seria ławy 9 => L 80x9 80x8 80x8
jak w planie, wiosło 10, 10, 8 => W 60x10 60x10 60x8
jak w planie tylko wiosło 10 10 8 biceps 12 11 9 => W 60x10 60x10 60x8; B 30x12 30x11 30x9
cały trening zrobiony, tylko w bicepsie zabrakło dwóch powtórzeń w ostatniej => B 30x12 30x12 30x10
zrobione wszystko poza ostatnią serią tricepsa => T 25x12 25x12
odpuściłem wznosy, reszta jak w planie => Z -
wznosy odpuszczone, ława 85 na 5, reszta normalnie => L 85x5 85x5 85x5; Z -
wczoraj jak w planie, tylko ława ostatnia 6 => L 80x8 80x8 80x6
jak w planie, tylko ława 3x5 90 => L 90x5 90x5 90x5
jak w planie, tylko ława 5x5 => L 80x5 80x5 80x5 80x5 80x5
jak w planie, tylko jeszcze jedna seria ławy na 6 => L 80x8 80x8 80x8 80x6
jak w planie, a biceps na 25 kilo po 15 => B 25x15 25x15 25x15
reszta jak w planie, tylko wiosło ostatnia seria 55 kilo na 10 => W 60x10 60x10 55x10
jak w planie, ława dwie serie po 8 i jedna 6 => L 80x8 80x8 80x6
jak w planie, zamiast ósemek na ławie szóstki => L 80x6 80x6 80x6
jak w planie tylko wznosy trzy serie nie cztery => Z 8x15 8x15 8x15
plan cały, wiosło druga i trzecia seria po 9 => W 60x10 60x9 60x9
wszystko poszło jak w planie poza wiosłem, wiosło 55 kilo => W 55x10 55x10 55x10
jak w planie, na ławie jedno powtórzenie mniej w ostatniej => L 80x8 80x8 80x7
jak w planie, ława każda seria po 7 => L 80x7 80x7 80x7
jak w planie tylko na wiośle ostatnia seria osiem => W 60x10 60x10 60x8
zrobione jak w planie, w tricepsie druga seria 10, trzecia 9 => T 25x12 25x10 25x9
cały plan wjechał, tylko ława ostatnia pięć => L 80x8 80x8 80x5
wszystko weszło tak jak miało, a ławę podbiłem na 82,5 => L 82.5x8 82.5x8 82.5x8
plan zrobiony bez ostatniej serii wznosów => Z 8x15 8x15 8x15
ława trzy razy siedem, reszta z planu => L 80x7 80x7 80x7
wiosło 65 na 8, reszta tak jak w planie => W 65x8 65x8 65x8
biceps po dychu, a reszta jak w planie => B 30x10 30x10 30x10
trening według planu, ale skróciłem wznosy do dwóch serii => Z 8x15 8x15
reszta jak w planie, a ława 80, 80, 85 => L 80x8 80x8 85x8
jak w planie, ale nie zrobiłem wznosów i ostatniej serii tricepsa => T 25x12 25x12; Z -
jak w planie tylko ławka 8 8 5 => L 80x8 80x8 80x5
jak w planie, bez ostatniej serii na bicepsie i tricepsie => B 30x12 30x12; T 25x12 25x12
ława i wiosło ostatnie serie po 6, reszta jak w planie => L 80x8 80x8 80x6; W 60x10 60x10 60x6
wszystko jak w planie z tym że biceps 27,5 => B 27.5x12 27.5x12 27.5x12
wszystko zgodnie z planem, jedynie wznosy zamiast czterech serii trzy => Z 8x15 8x15 8x15
dziś plan w stu procentach => 
wczoraj zrobiłem cały plan, na ławie druga seria 7 a trzecia 5 => L 80x8 80x7 80x5
jak w planie, triceps na 22,5 bo łokieć => T 22.5x12 22.5x12 22.5x12
ława 5 serii, triceps 2 serie, reszta jak w planie => L 80x8 80x8 80x8 80x8 80x8; T 25x12 25x12
jak w planie, wiosło pierwsze dwie serie 60, ostatnia 65 => W 60x10 60x10 65x10
jak w planie, na bicepsie w drugiej i trzeciej serii po 10 powtórzeń => B 30x12 30x10 30x10
ława 82 i pół, reszta jak w planie => L 82.5x8 82.5x8 82.5x8
jak w planie plus na koniec dodatkowa seria ławy 10 powtórzeń => L 80x8 80x8 80x8 80x10
wszystko zrobiłem oprócz tricepsa => T -
jak w planie tylko w ławie ostatnia siódemka => L 80x8 80x8 80x7
wszystko jak w planie, wiosło weszło 10 10 9 => W 60x10 60x10 60x9
zrobiony cały plan, na tricepsie dodałem dwa i pół kilo => T 27.5x12 27.5x12 27.5x12
ława osiem osiem sześć, wiosło sześćdziesiąt pięć, reszta jak w planie => L 80x8 80x8 80x6; W 65x10 65x10 65x10
trening jak w planie tylko bez ostatniej serii ławy => L 80x8 80x8
cały plan zrobiony tylko triceps odpuściłem => T -
wszystko jak w planie, wznosy po 12 => Z 8x12 8x12 8x12 8x12
jak w planie, z wyjątkiem ławy, 8 7 6 => L 80x8 80x7 80x6
biceps 35 kilo na 8, wznosy bez ostatniej serii, a poza tym jak w planie => B 35x8 35x8 35x8; Z 8x15 8x15 8x15
zrobiłem plan, w ławie dwie ostatnie serie po 6 => L 80x8 80x6 80x6
plan zrobiony, tylko że ława 77,5 => L 77.5x8 77.5x8 77.5x8
jak w planie, wiosło pierwsza seria 12 reszta normalnie => W 60x12 60x10 60x10
jak w planie, ława ostatnia seria 9 powtórzeń, wiosło ostatnia seria 12 => L 80x8 80x8 80x9; W 60x10 60x10 60x12
jak w planie ale zrezygnowałem z wznosów => Z -
na bicepsie jedna seria więcej, reszta zgodnie z planem => B 30x12 30x12 30x12 30x12
jak w planie, triceps tylko dwie serie => T 25x12 25x12
całość jak w planie, ława ósemka, ósemka, piątka => L 80x8 80x8 80x5
jak w planie, na ławie zamiast 80 było 85 => L 85x8 85x8 85x8
wszystko prócz wznosów jak w planie => Z -
ława nie weszła ostatnia seria, reszta jak w planie => L 80x8 80x8
dobra jak w planie tylko na ławie w ostatniej serii siedem nie czekaj sześć => L 80x8 80x8 80x6
trening według planu ale ława nie poszła w trzeciej serii zrobiłem tylko pięć => L 80x8 80x8 80x5
jak w planie, triceps, kurde, jedną serię mniej, bo mnie łokieć bolał => T 25x12 25x12
wszystko zrobione jak w planie, a nie, wznosów jednak nie zrobiłem => Z -
jak w planie ale bicepsa zrobiłam cztery serie, nie trzy => B 30x12 30x12 30x12 30x12
jak w planie, a na ławie na koniec jeszcze jedna seria dziewięćdziesiąt na trzy => L 80x8 80x8 80x8 90x3
jak w planie no tylko że ostatnia seria tricepsa to było dziesięć a ostatnia bicepsa jedenaście => B 30x12 30x12 30x11; T 25x12 25x12 25x10
jak w planie z wyjątkiem pierwszej serii na ławie gdzie zrobiłem dziesięć => L 80x10 80x8 80x8
jak w planie, tylko że nie osiemdziesiąt a siedemdziesiąt siedem i pół na ławie => L 77.5x8 77.5x8 77.5x8
jak w planie, ławę skończyłem po dwóch seriach, wiosło całe, biceps też, tricepsa już nie ruszałem => L 80x8 80x8; W plan; B plan; T -
jak w planie yyy ława ostatnia seria yyy siedem chyba => L 80x8 80x8 80x7
jak w planie no i wiosło no wiosło to trzecia seria osiem => W 60x10 60x10 60x8
jak w planie, bez trzeciej serii ławy => L 80x8 80x8
jak w planie, wiosło odpuściłem po drugiej serii => W 60x10 60x10
jak w planie, wiosło przerwałem po dwóch seriach => W 60x10 60x10
jak w planie minus ostatnia seria tricepsa => T 25x12 25x12
reszta jak w planie, ale na ławie spadłem na 75 w ostatniej serii => L 80x8 80x8 75x8
jak w planie, ława pod koniec 6 powtórzeń => L 80x8 80x8 80x6
jak w planie, zamiast trzech serii tricepsa cztery => T 25x12 25x12 25x12 25x12
jak w planie, jedynie na tricepsie odjąłem 5 kilo => T 20x12 20x12 20x12
według planu poszło, nie zdążyłem tylko zrobić trzeciej serii bicepsa => B 30x12 30x12
na bicepsie zabrakło mi czasu na ostatnią serię a tak to jak w planie => B 30x12 30x12
po pierwszej serii bicepsa dałem sobie spokój bo łokieć bolał, pozostałe ćwiczenia według planu => B 30x12
ze wznosami bokiem stanęło na trzeciej serii, dalej już nie robiłam, reszta jak w planie => Z 8x15 8x15 8x15
wszystko według planu, w dwóch ostatnich seriach bicepsa zszedłem na 27,5 kilo => B 30x12 27.5x12 27.5x12
trening jak w planie tylko na ostatnią serię bicepsa zdjąłem pięć kilo => B 30x12 30x12 25x12
ostatnia seria na ławie i na wiośle po siedem powtórzeń, reszta jak w planie => L 80x8 80x8 80x7; W 60x10 60x10 60x7
zrobiłem trening według planu, jedynie w ostatniej serii wznosów dobiłem do dwudziestu powtórzeń => Z 8x15 8x15 8x15 8x20
trening poszedł według planu, z tym że wznosy zrobiłem w sześciu seriach => Z 8x15 8x15 8x15 8x15 8x15 8x15
według planu, tylko do wszystkich serii wznosów wziąłem hantle o kilogram cięższe => Z 9x15 9x15 9x15 9x15
z ławy zszedłem o 7,5 kilo w każdej serii, reszta jak w planie => L 72.5x8 72.5x8 72.5x8
triceps wyleciał bo wyciąg był zajęty, a pozostałe ćwiczenia według planu => T -
ani jednej serii tricepsa nie zrobiłem, reszta jak w planie => T -
bicepsa dzisiaj zero, na ławie powtórzenia 8 7 6, reszta jak w planie => L 80x8 80x7 80x6; B -
biceps trzydzieści, trzydzieści dwa i pół, trzydzieści pięć kilo, po dwanaście powtórzeń, reszta jak w planie => B 30x12 32.5x12 35x12
Dzień dobry, wszystko zrobiłem jak w planie, jedynie w wyciskaniu na ławce zmniejszyłem ciężar o dziesięć kilogramów we wszystkich seriach. => L 70x8 70x8 70x8
zabrakło mi czasu, więc z wiosła zrobiłem tylko jedną serię, a wznosy robiłem po dwanaście powtórzeń, poza tym jak w planie => W 60x10; Z 8x12 8x12 8x12 8x12
jak w planie, tylko ostatniego seta na wiośle odpuściłem, bo chwyt mi puszczał => W 60x10 60x10
wznosy po dwadzieścia powtórzeń, reszta jak w planie, i jeszcze ława cała była cięższa o dwa i pół kilo => L 82.5x8 82.5x8 82.5x8; Z 8x20 8x20 8x20 8x20
siema, trening jak w planie, tylko na ławie dorzuciłem piątkę i wszystkie serie poszły na 85 kilo => L 85x8 85x8 85x8
Prostowanie ramion na wyciągu zakończyłem po pierwszej serii, pozostałe ćwiczenia wykonałem zgodnie z planem. => T 25x12
przerwałam wiosło po pierwszej serii, bo złapał mnie skurcz, a cała reszta według planu => W 60x10
zrobiłem o jedną serię wznosów mniej, poza tym wszystko zgodnie z planem => Z 8x15 8x15 8x15
dołożyłam sobie na wiośle dwa i pół kilo, reszta jak w planie => W 62.5x10 62.5x10 62.5x10
w trzeciej serii wiosła wyciągnąłem tylko osiem powtórzeń, a tak to wszystko jak w planie => W 60x10 60x10 60x8
wznosy zrobiłem z dziesięcioma kilogramami zamiast ośmiu, reszta jak w planie => Z 10x15 10x15 10x15 10x15
jak w planie, ława o pięć kilo więcej i o dwa powtórzenia mniej => L 85x6 85x6 85x6
zrobiłem wszystko według planu, tylko w drugiej i trzeciej serii wiosła było po osiem powtórzeń => W 60x10 60x8 60x8
na wznosach machnąłem tylko jedną serię, reszta jak w planie => Z 8x15
`.trim().split('\n').map(l=>l.split(/ => ?/));
(async()=>{
const imp=f=>import(pathToFileURL(path.join(__dirname,'../'+f)).href),{trZ}=await imp('core/trening-zdanie.js'),{zPlanu}=await imp('core/inaczej.js');
{const zle=[];for(const[t,ma]of ZD){const o=trZ(t,{plan:PL}),J=o.ex.map(x=>{const p=PL.find(q=>q.name===x.name),B=p?Array.from({length:p.s},()=>({w:p.w,r:p.r})):[];return(p?p.k:x.name||x.raw)+' '+(x.brak?'-':x.plan?'plan':zPlanu(x,B).sets.map(s=>s.w+'x'+s.r).join(' '))+(x.sure||x.brak?'':'?')}),s=L=>L.sort().join('; ');
    if(s(J)!==s(ma.split('; '))||o.reszta!==1||o.pom.length)zle.push(`${t}: ${s(J)} ${o.pom.join()}`)}
  ok(!zle.length&&ZD.length>80,`${ZD.length-zle.length} z ${ZD.length} zdań ułożonych do testu ${zle.slice(0,5).join(' | ')}`);
  let n=0,e0='';for(const[t]of ZD)for(let i=1;i<t.length;i+=3){n++;try{const o=trZ(t.slice(0,i),{plan:PL});for(const x of o.ex)zPlanu(x,[{w:80,r:8}])}catch(e){e0=e0||t.slice(0,i)+': '+e.message}}ok(!e0,`litera po literze bez wywrotki: ${n} ${e0}`);
  { // drugi plan: „martwy ciąg” to rumuński, bo innego w planie nie ma, a „o jedną więcej” to seria
    const PB=[['Przysiad ze sztangą',4,100,5],['Martwy ciąg rumuński',3,90,8],['Uginanie nóg leżąc',3,35,12],['Plank',3,null,45]].map(([name,s,w,r])=>({name,s,w,r})),zl=[];
    for(const[t,ma]of[['jak w planie, tylko odpuściłam martwy ciąg bo plecy','Martwy ciąg rumuński -'],['jak w planie, martwy poszedł lżej, osiemdziesiąt','Martwy ciąg rumuński 80x8 80x8 80x8'],
      ['jak w planie, przysiad o jedną serię mniej a martwy o jedną więcej','Przysiad ze sztangą 100x5 100x5 100x5; Martwy ciąg rumuński 90x8 90x8 90x8 90x8'],['zrobiłam wszystko jak w planie tylko w przysiadach doszła piąta seria','Przysiad ze sztangą 100x5 100x5 100x5 100x5 100x5'],
      ['jak w planie, przysiad zrobiony, martwy zrobiony, uginanie nóg tylko raz','Przysiad ze sztangą plan; Martwy ciąg rumuński plan; Uginanie nóg leżąc 35x12'],['jak w planie, ale plank tylko dwa razy','Plank x45 x45'],['jak w planie, a martwy ciąg sumo 3x5 100','Martwy ciąg sumo 100x5 100x5 100x5']]){
      const o=trZ(t,{plan:PB}),j=o.ex.map(x=>{const p=PB.find(q=>q.name===x.name),B=p?Array.from({length:p.s},()=>({w:p.w,r:p.r})):[];return x.name+' '+(x.brak?'-':x.plan?'plan':zPlanu(x,B).sets.map(s=>(s.w??'')+'x'+s.r).join(' '))}).join('; ');if(j!==ma)zl.push(t+': '+j)}
    ok(!zl.length,'drugi plan: nogi, martwy ciąg rumuński, plank '+zl.join(' | '))}
  { // trzeci plan, hantle: goła liczba bliska ciężarowi i daleka od powtórzeń to ciężar, a gdy pasuje jedno i drugie, lista pyta („?” i drugie odczytanie)
    const PC=[['Wyciskanie hantli na skosie',4,26,10],['Uginanie ramion z hantlami',3,14,10],['Prostowanie ramion na wyciągu',3,25,12],['Wznosy bokiem',4,8,15],['Podciąganie na drążku',3,null,8]].map(([name,s,w,r])=>({name,s,w,r})),zl=[],D=`
hantle na skosie ostatnia 28 => 26x10 26x10 26x10 28x10
hantle na skosie ostatnia seria 24 => 26x10 26x10 26x10 24x10
hantle na skosie ostatnia dwadzieścia osiem => 26x10 26x10 26x10 28x10
hantle na skosie ostatnia seria cięższa, 28 => 26x10 26x10 26x10 28x10
hantle na skosie w ostatniej wziąłem 28 => 26x10 26x10 26x10 28x10
hantle na skosie druga 28, trzecia 30, czwarta 24 => 26x10 28x10 30x10 24x10
hantle na skosie dwie ostatnie 28 => 26x10 26x10 28x10 28x10
hantle na skosie dwie ostatnie 28 i 30 => 26x10 26x10 28x10 30x10
hantle na skosie jeszcze jedna seria 28 => 26x10 26x10 26x10 26x10 28x10
hantle na skosie 26 26 28 28 => 26x10 26x10 28x10 28x10
hantle na skosie ostatnia 28 8 => 26x10 26x10 26x10 28x8
hantle na skosie ostatnia 28, 8 powtórzeń => 26x10 26x10 26x10 28x8
hantle na skosie ostatnia 28 po 8 => 26x10 26x10 26x10 28x8
hantle na skosie ostatnia 28 razy 6 => 26x10 26x10 26x10 28x6
hantle na skosie ostatnia 8 => 26x10 26x10 26x10 26x8
hantle na skosie ostatnia 15 => 26x10 26x10 26x10 26x15
hantle na skosie ostatnia 28 powtórzeń => 26x10 26x10 26x10 26x28
hantle na skosie dwie ostatnie 9 i 8 => 26x10 26x10 26x9 26x8
triceps na wyciągu pierwsze dwie 12, 11 => 25x12 25x11 25x12
triceps na wyciągu ostatnia 20 => 25x12 25x12 20x12 ? 25x12 25x12 25x20
biceps hantlami ostatnia 12 => 14x10 14x10 14x12 ? 14x10 14x10 12x10
biceps hantlami ostatnia 16 => 14x10 14x10 16x10 ? 14x10 14x10 14x16
biceps hantlami ostatnia 8 => 14x10 14x10 14x8
biceps hantlami ostatnia 12 powtórzeń => 14x10 14x10 14x12
biceps hantlami 10 9 8 => 14x10 14x9 14x8
biceps hantlami 14 12 10 => 14x14 14x12 14x10 ? 14x12 14x10
wznosy ostatnia 10 => 8x15 8x15 8x15 8x10
wznosy 8 15,15,12 => 8x15 8x15 8x12
podciąganie ostatnia 10 => x8 x8 x10`.trim().split('\n').map(l=>l.split(' => ')),op=S=>S.map(s=>(s.w??'')+'x'+s.r).join(' ');
    for(const[t,ma]of D){const o=trZ('cały plan, tylko '+t,{plan:PC}),x=o.ex[0],p=x&&PC.find(q=>q.name===x.name),z=p&&zPlanu(x,Array.from({length:p.s},()=>({w:p.w,r:p.r}))),j=z?op(z.sets)+(z.alt?' ? '+op(z.alt):''):'nic';if(o.ex.length!==1||o.pom.length||j!==ma)zl.push(t+': '+j)}
    ok(!zl.length,`hantle: kilogramy czy powtórzenia, ${D.length-zl.length} z ${D.length} `+zl.join(' | '));
    const zw=[['hantle na skosie 4x10 26, ostatnia 28','26x10 26x10 26x10 28x10'],['hantle na skosie 26 na 10, ostatnia 28','26x10 28x10'],['hantle na skosie 4x10 26, ostatnia 8','26x10 26x10 26x10 26x8'],['ława 3x8 80, dwie ostatnie 7 i 6','80x8 80x7 80x6']].map(([t,ma])=>[t,ma,op(trZ(t,{plan:PC}).ex[0].sets)]).filter(([,ma,j])=>j!==ma);ok(!zw.length,'to samo w zwykłym zdaniu, bez planu '+zw.join(' | '))}
  {const zl=[];for(const t of['jak w kilo 5 mniej, reszta jak w planie','Biceps pięć kilo mniej. zgodnie bez ostatniej serii. Reszta Triceps planem., reszta jak w planie'])try{trZ(t,{plan:PL})}catch(e){zl.push(t+': '+e.message)}ok(!zl.length,'różnica przy nazwie, której nie ma: bez wywrotki '+zl.join())}
  ok(!trZ('dzień dobry, wszystko jak w planie',{plan:PL}).ex.length&&trZ('dzień dobry 3x10 60',{plan:PL}).ex.length===1,'„dzień dobry” na początku to powitanie, a z liczbami ćwiczenie');
  const bez=['ława 8 8 7','ława ostatnia seria 7','ława 85','ława 5x5 100, wiosło 4x8 80, wszystko weszło','ława jak w planie, wiosło 65'].filter(t=>trZ(t,{plan:PL}).reszta||trZ(t,{plan:PL}).ex.some(x=>x.rp));ok(!bez.length,'bez „jak w planie” dla całego treningu nic się nie dopowiada '+bez.join(' | '))}

const NOW=new Date('2026-12-16T18:00:00+01:00').getTime(),T=d=>new Date(NOW+d*864e5).toLocaleDateString('sv',{timeZone:'Europe/Warsaw'}),L=[[LA,3,'5-8',80,6],[WI,3,'8-10',60,9],[BI,3,'8-12',30,10],[TR,3,'10-12',25,11],[WZ,4,'12-15',8,13]]; // cele na dziś: 7, 10, 11, 12, 14
const SEED=()=>({settings:{kcal:2500,p:160,f:80,c:280,promo:0},days:{},foods:{},routines:{g:{id:'g',name:'Góra',o:1,d:3,c:'2026-11-01',ex:L.map(([name,sets,reps])=>({name,sets,reps}))}},
  workouts:{g1:{id:'g1',name:'Góra',date:T(-7),start:NOW-7*864e5,end:NOW-7*864e5+3e6,ex:L.map(([name,s,,w,r])=>({name,sets:Array.from({length:s},(_,i)=>({w:String(w),r:String(r),done:true,t:NOW-7*864e5+i}))}))}}});
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[];
const otworz=async(w=390,h=844)=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block',locale:'pl-PL',timezoneId:'Europe/Warsaw'}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(s=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',s)},JSON.stringify({...SEED(),savedAt:NOW}));await p.clock.install({time:NOW});await p.goto(U);await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(600);
  const tap=async l=>{await p.locator(l).first().tap();await p.clock.runFor(900)},txt=l=>p.evaluate(l=>(document.querySelector(l)?.innerText||'').replace(/\s+/g,' '),l);await tap('#nav [data-t=trening]');
  return{p,c,tap,txt,mow:async t=>{await p.locator('#tzq').count()&&await tap('#sheet .top [data-a=close]');await tap('[data-a=tzMow]');let z='';for(const k of t.split('|')){z+=k;await p.locator('#tzq').fill(z);await p.clock.runFor(900)}}, // „|” to chwila ciszy
    op:n=>p.evaluate(n=>[...document.querySelectorAll('#tzl .tr-zd')].map(e=>e.innerText.replace(/\s+/g,' ')).find(x=>x.startsWith(n))||'',n),zdj:async n=>{if(process.env.ZDJ)await p.screenshot({path:`${process.env.ZDJ}/${n}-${arg}.png`})},
    ost:()=>p.evaluate(()=>{const w=Object.values(JSON.parse(localStorage['fit.v1']).workouts).filter(w=>w.id!=='g1').at(-1);return w?w.name+': '+w.ex.map(e=>e.name+' '+e.sets.map(s=>s.w+'x'+s.r).join(' ')).sort().join('; '):''})}};
{const{c,tap,txt,mow,op,ost,zdj}=await otworz();
  await mow('jak w planie, tylko ława ostatnia seria 5');ok(/80 × 7, 7, 5 Reszta jak w planie/.test(await op(LA))&&/60 × 10, 10, 10 Jak w planie/.test(await op(WI))&&/^Zapisz 16 serii$/i.test(await txt('[data-a=tzNowy]')),'jedna różnica, reszta z planu: '+await op(LA));ok(!/Nie zapisze|Sprawdź/.test(await txt('.tr-uw')),'nic do dopisania');await zdj('z-planu-lista');
  await mow('ława 8 8 6|, reszta jak w planie');ok(/80 × 8, 8, 6 Ciężar z planu/.test(await op(LA)),'„reszta jak w planie” po oddechu: '+await op(LA));
  await mow('cały plan zrobiony|, tylko ława ostatnia 7|, bez wznosów');ok(/80 × 7, 7, 7 Reszta jak w planie/.test(await op(LA))&&await op(WZ)===''&&/Bez: Wznosy/.test(await txt('.tr-bez')),'różnice po kolei, z oddechem między nimi: '+await op(LA));
  await mow('jak w planie|, tylko ława 85|, ława było 82,5');ok(/82,5 × 7, 7, 7 Poprawione, było 85/.test(await op(LA)),'poprawka głosem działa dalej: '+await op(LA));
  await mow('jak w planie, tylko wznosy 10');ok(/8 × 10, 10, 10, 10/.test(await op(WZ))&&/Raczej 10 × 14, 14, 14, 14/.test(await op(WZ))&&/Sprawdź: Wznosy/.test(await txt('.tr-uw')),'jedna liczba, która może być ciężarem: pyta: '+await op(WZ));await tap('#tzl [data-o]');ok(/^Wznosy bokiem 10 × 14, 14, 14, 14/.test(await op(WZ)),'jedno stuknięcie zmienia ją na ciężar: '+await op(WZ));
  await mow('jak w planie, tylko biceps ostatnia 25');ok(/30 × 11, 11 · 25 × 11/.test(await op(BI))&&!/Raczej/.test(await op(BI))&&!/Sprawdź/.test(await txt('.tr-uw')),'liczba bliska ciężarowi to kilogramy, bez pytania: '+await op(BI));
  await mow('jak w planie, tylko triceps ostatnia 20');ok(/20 × 12/.test(await op(TR))&&/Raczej 25 × 12, 12, 20/.test(await op(TR))&&/Sprawdź: Prostowanie/.test(await txt('.tr-uw')),'może być jedno i drugie: pyta: '+await op(TR));await tap('#tzl [data-o]');ok(/25 × 12, 12, 20/.test(await op(TR)),'jedno stuknięcie zmienia na powtórzenia: '+await op(TR));
  await mow('jak w planie, tylko ława słabo');ok(/80 × 7, 7, 7/.test(await op(LA))&&/nie wiem, co było inaczej/.test(await op(LA))&&/Sprawdź: Wyciskanie/.test(await txt('.tr-uw')),'różnica bez liczby: prosi o sprawdzenie: '+await op(LA));await zdj('z-planu-sprawdz');
  await mow('jak ostatnio, tylko ława 82,5');ok(/82,5 × 6, 6, 6 Serie i powtórzenia z ostatniego razu/.test(await op(LA))&&/60 × 9, 9, 9 Jak ostatnio/.test(await op(WI)),'„jak ostatnio”: '+await op(LA));
  await mow('ława 8 8 6');ok(/dopisz, żeby się zapisało/.test(await op(LA)),'bez „jak w planie” ciężaru nikt nie zgaduje: '+await op(LA));await c.close()}
{const{p,c,tap,mow,ost}=await otworz(320,568);await mow('wszystko weszło, tylko na wiośle ostatnia 8, wznosy 3 serie, a zamiast bicepsa dipy 3x10');ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#sheet').scrollWidth<=innerWidth),'320 px: nic nie wystaje w bok');
  await tap('[data-a=tzNowy]');const s=await ost();ok(s===`Góra: Pompki na poręczach x10 x10 x10; ${TR} 25x12 25x12 25x12; ${WI} 60x10 60x10 60x8; ${LA} 80x7 80x7 80x7; ${WZ} 8x14 8x14 8x14`,'zapisany trening: '+s);await c.close()}
{const{p,c,tap,txt}=await otworz();await tap('.dk [data-a=start]');const prz=()=>p.evaluate(()=>+JSON.parse(localStorage['fit.rest']||'0')>Date.now()),zr=()=>p.evaluate(()=>{dispatchEvent(new Event('pagehide'));return Object.values(JSON.parse(localStorage['fit.v1']).workouts).find(w=>!w.end).ex.flatMap(e=>e.sets).filter(s=>s.done).length});let przed=0;
  for(let i=0;i<16;i++){await p.locator('.set.nx .ok').first().tap();await p.clock.runFor(900);if(i===14)przed=await prz()}ok(await zr()===16&&przed&&!await prz(),'po ostatniej serii całego treningu przerwa już nie rusza, po przedostatniej tak');ok(/Zakończ/i.test(await txt('.fin')||await txt('#v')),'zostaje „Zakończ”');await c.close()}
ok(!errs.length,'bez błędów na stronie '+errs.join('; '));await b.close();console.log(fails?`\n${fails} do poprawy`:'\nwszystko dobrze');process.exit(fails?1:0)})();
