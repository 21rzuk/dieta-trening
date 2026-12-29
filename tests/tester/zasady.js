// Zasady ustalone przy zgłoszeniach, które następna wersja mogłaby po cichu złamać. Tester sprawdza je po każdym stuknięciu na każdym ekranie (ekrany.js), a złamana zasada to błąd, więc zatrzymuje wgranie (mozna.js).
// Nowa zasada to jeden wpis: od: wersja, w której weszła, gdy(x): których stuknięć dotyczy, sprawdz(x): '' albo zdanie, co jest nie tak.
// x: a i k: akcja i klucz stukniętego przycisku, wl: był już wybrany, z i na: ekran przed stuknięciem i po nim, L: przyciski po nim (akcje() w strona.js), dol0 i dol: pasek na dole ({g: góra, h: wysokość, wyb: któraś zakładka wybrana}),
//    s0 i s: zapis przed i po, toast: {on, cofnij, txt}, jeszczeRaz(): stuka to samo drugi raz, powoli, i oddaje pasek
const zakladka=x=>/^(dkSel|trSel)$/.test(x.a),wpisy=s=>Object.values(s.days||{}).flatMap(d=>(d.items||[]).map(i=>({...i,dzien:d.id}))),treningi=s=>Object.keys(s.workouts||{}).sort().join(),
  nowe=x=>{const byly=new Set(wpisy(x.s0).map(i=>i.id));return wpisy(x.s).filter(i=>!byly.has(i.id))};
module.exports=[
  {id:'pasek-zwija-sie',od:'1.49.0',gdy:x=>x.wl&&zakladka(x)&&!!x.dol0,sprawdz:async x=>{if(!x.dol||x.dol.wyb||x.dol.h>x.dol0.h-20)return'wybrana zakładka stuknięta jeszcze raz nie zwija swojego paska';const d=await x.jeszczeRaz();
    return!d||!d.wyb||Math.abs(d.h-x.dol0.h)>2?`trzecie stuknięcie nie rozwija paska z powrotem (${d?d.h:0} px, było ${x.dol0.h})`:''}},
  {id:'zakladka-tylko-przelacza',od:'1.49.1',gdy:zakladka,sprawdz:x=>x.na!==x.z?`zakładka na dole otwiera „${x.na}”`:''},
  {id:'start-nie-znika',od:'1.49.2',gdy:x=>x.na==='Trening'&&x.L.some(y=>y.a==='trSel'&&y.roz&&!/cardio/.test(y.k)),sprawdz:x=>x.L.some(y=>y.a==='start'&&y.zId)?'':'na plakacie jest plan, a nie ma „Start”'},
  {id:'pasek-nie-skacze',od:'1.50.0',gdy:x=>x.a==='dkSel'&&!x.wl&&!!x.dol0&&x.dol0.wyb,sprawdz:x=>!x.dol||Math.abs(x.dol.g-x.dol0.g)>2?`po zmianie zakładki pasek zaczyna się na ${x.dol?x.dol.g:'?'} px, a zaczynał na ${x.dol0.g}, więc lista nad nim skacze`:''},
  {id:'propozycja-wpisuje-calosc',od:'1.50.0',gdy:x=>x.a==='prop'&&/^Arkusz: Dodaj/.test(x.z),sprawdz:x=>{const N=nowe(x);return/^Arkusz: Dodaj/.test(x.na)?'karta z propozycją nie zamyka listy „Dodaj”':!N.length?'karta z propozycją niczego nie wpisuje':new Set(N.map(i=>i.dzien+i.meal)).size>1?'propozycja jednego posiłku wpisuje się do kilku':!x.toast.on||!x.toast.cofnij?'po karcie z propozycją nie ma „Cofnij”':''}},
  {id:'telefon-najpierw-pyta',od:'1.51.0',gdy:x=>/^slad/.test(x.a)&&!/^slad(Zap|Off)$/.test(x.a),sprawdz:x=>nowe(x).length||treningi(x.s)!==treningi(x.s0)?'„Dzień z telefonu” wpisuje coś przed „Zapisz”':''},
  {id:'telefon-da-sie-cofnac',od:'1.51.0',gdy:x=>x.a==='sladZap',sprawdz:x=>(nowe(x).length||treningi(x.s)!==treningi(x.s0))&&!(x.toast.on&&x.toast.cofnij)?'po „Zapisz” w „Dniu z telefonu” nie ma „Cofnij”':''},
];
