// Test: który trening jest następny (nextPlan, missed, domyslny). Zrobiony do trzech dni przed terminem nie wraca od razu, a po przerwie nic nie jest do nadrobienia. Bez przeglądarki. node tests/nastepny.js
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
(async () => {
const ROOT = path.join(__dirname, '..'), V = (fs.readFileSync(path.join(ROOT, 'core/trening.js'), 'utf8').match(/\?v=([\w.]+)/) || [])[1], imp = f => import(pathToFileURL(path.join(ROOT, f)).href + (V ? '?v=' + V : ''));
const RD = Date; let teraz = 0; globalThis.Date = class extends RD { constructor(...a) { a.length ? super(...a) : super(teraz); } static now() { return teraz; } };
const [Tr, St] = await Promise.all([imp('core/trening.js'), imp('core/state.js')]);
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
// 14 grudnia 2026 to poniedziałek; dzień: numer dnia grudnia
const dzis = n => { teraz = +new RD(2026, 11, n, 18); }, d2 = n => '2026-12-' + String(n).padStart(2, '0');
const FBW = [['Całe ciało A', 1], ['Całe ciało B', 3], ['Całe ciało C', 5]];
const stan = (plany, zrobione, kiedy) => { dzis(kiedy); St.setS({ settings: {}, days: {}, foods: {}, favs: {}, routines: Object.fromEntries(plany.map(([name, d], i) => ['r' + i, { id: 'r' + i, o: i, c: '2026-11-01', name, ...(d == null ? {} : { d }), ex: [] }])),
  workouts: Object.fromEntries(zrobione.map(([name, n], i) => { const t = +new RD(2026, 11, n, 17); return ['w' + i, { id: 'w' + i, date: d2(n), start: t, end: t + 36e5, name, ex: [] }]; })) }); };
const nazwa = () => (St.S.routines[Tr.domyslny()] || { name: Tr.domyslny() }).name, zal = () => Tr.missed().map(x => x.name).join();
stan(FBW, [['Całe ciało A', 14]], 14); ok(Tr.nextPlan() === 'środa, Całe ciało B' && nazwa() === 'Całe ciało B', 'zwykły tydzień: po poniedziałku środa');
stan(FBW, [['Całe ciało A', 14], ['Całe ciało B', 15]], 15); ok(Tr.nextPlan() === 'piątek, Całe ciało C' && nazwa() === 'Całe ciało C', 'środowy trening zrobiony we wtorek: następny jest piątkowy, a nie „jutro” ten sam (' + Tr.nextPlan() + ')');
dzis(16); ok(nazwa() === 'Całe ciało C' && !zal(), 'w środę też nie wraca'); dzis(17); ok(!zal(), 'i nie jest „do nadrobienia”');
stan(FBW, [['Całe ciało A', 13]], 13); ok(Tr.nextPlan() === 'środa, Całe ciało B', 'poniedziałkowy zrobiony w niedzielę: następny jest środowy'); dzis(15); ok(!zal(), 'a we wtorek nic nie jest do nadrobienia');
stan(FBW, [['Całe ciało C', 14]], 14); ok(Tr.nextPlan() === 'środa, Całe ciało B', 'zaległy piątkowy zrobiony w poniedziałek zajmuje jego miejsce: następny jest środowy'); dzis(15); ok(!zal(), 'a we wtorek nie ma nic do nadrobienia, bo tydzień miałby cztery treningi'); dzis(18); ok(nazwa() === 'Całe ciało C', '4 dni przed terminem to jeszcze poprzedni tydzień: w piątek normalnie stoi C');
stan(FBW, [['Całe ciało A', 7], ['Całe ciało B', 9], ['Całe ciało C', 11], ['Całe ciało A', 12]], 12); ok(Tr.nextPlan() === 'środa, Całe ciało B', 'poniedziałkowy zrobiony w sobotę z wyprzedzeniem: następny jest środowy (' + Tr.nextPlan() + ')');
stan(FBW, [['Całe ciało B', 9], ['Całe ciało C', 11], ['Całe ciało A', 12]], 12); ok(Tr.nextPlan() === 'poniedziałek, Całe ciało A' && nazwa() === 'Całe ciało A', 'zaległy poniedziałkowy odrobiony w sobotę: następny poniedziałek zostaje (' + Tr.nextPlan() + ')');
dzis(14); ok(nazwa() === 'Całe ciało A' && !zal(), 'i w poniedziałek stoi na plakacie'); dzis(15); ok(zal() === 'Całe ciało A', 'a opuszczony jest do nadrobienia');
stan(FBW, [['Całe ciało B', 9], ['Całe ciało C', 11], ['Całe ciało A', 13]], 13); ok(Tr.nextPlan() === 'środa, Całe ciało B', 'odrobiony w niedzielę: tego samego nie ma dzień po dniu, następny jest środowy');
stan(FBW, [['Całe ciało A', 12]], 12); for (const x of Object.values(St.S.routines)) x.c = '2026-12-12'; ok(Tr.nextPlan() === 'środa, Całe ciało B', 'nowy plan zaczęty w sobotę od poniedziałkowego: następny jest środowy');
// zamiana kolejności: czwartek Góra, piątek Dół
const GD = [['Góra', 4], ['Dół', 5]];
stan(GD, [['Dół', 17]], 17); ok(Tr.nextPlan() === 'Góra, do nadrobienia', 'w czwartek zrobiony piątkowy: Góra nie znika (' + Tr.nextPlan() + ')'); dzis(18); ok(nazwa() === 'Góra' && zal() === 'Góra', 'i w piątek stoi na plakacie');
stan(GD, [['Góra', 18]], 18); ok(Tr.nextPlan() === 'Dół, do nadrobienia', 'w piątek odrobiony czwartkowy: Dół nie znika (' + Tr.nextPlan() + ')'); dzis(19); ok(nazwa() === 'Dół' && zal() === 'Dół', 'i w sobotę stoi na plakacie');
// zamiana o cztery dni i więcej, po całym poprzednim tygodniu: zrobiony wcześniej nie wraca w swoim dniu, a ten zamieniony czeka
const PT = [['Całe ciało A', 7], ['Całe ciało B', 9], ['Całe ciało C', 11]], GSO = [['Góra', 2], ['Dół', 6]];
stan(FBW, [...PT, ['Całe ciało C', 14]], 14); ok(Tr.nextPlan() === 'Całe ciało A, do nadrobienia', 'w poniedziałek zrobiony piątkowy: A czeka (' + Tr.nextPlan() + ')');
stan(FBW, [...PT, ['Całe ciało C', 14], ['Całe ciało A', 15], ['Całe ciało B', 16]], 18); ok(nazwa() === 'Całe ciało A' && !zal(), 'i w piątek C nie wraca drugi raz w tym tygodniu (' + nazwa() + ')');
stan(GSO, [['Góra', 8], ['Dół', 12], ['Dół', 15]], 15); ok(Tr.nextPlan() === 'Góra, do nadrobienia', 'we wtorek zrobiony sobotni Dół: następna jest Góra (' + Tr.nextPlan() + ')'); dzis(19); ok(nazwa() === 'Góra', 'a gdy nikt jej nie odrobił, w sobotę stoi Góra, nie drugi Dół');
stan(FBW, [['Całe ciało C', 7], ['Całe ciało A', 9], ['Całe ciało B', 11], ['Całe ciało C', 14]], 18); ok(nazwa() !== 'Całe ciało C', 'zamiana co tydzień działa tak samo (' + nazwa() + ')');
stan(GD, [['Bez planu', 17]], 17); dzis(18); ok(zal() === '', 'trening spoza planu zrobiony w czwartek dalej zastępuje czwartkowy');
stan([['A', 1], ['B', 1], ['C', 4]], [['A', 14]], 14); ok(Tr.nextPlan() === 'czwartek, C', 'dwa plany na poniedziałek to wybór: po A następny jest czwartkowy (' + Tr.nextPlan() + ')'); dzis(15); ok(zal() === '', 'i B nie jest do nadrobienia');
stan(GD, [['Góra', 17]], 17); teraz = +new RD(2026, 11, 18, 0, 14); ok(Tr.nextPlan() === 'dziś, Dół', 'skończony po północy: następny jest dzisiejszy (' + Tr.nextPlan() + ')');
stan([['Góra A', 1], ['Dół A', 2], ['Góra B', 4], ['Dół B', 5]], [['Dół A', 15]], 15); ok(Tr.nextPlan() === 'Góra A, do nadrobienia', 'opuszczony poniedziałek, wtorek zrobiony: następny to ten do nadrobienia, tak jak na plakacie w środę');
stan([['FBW', 1], ['FBW', 3], ['FBW', 5]], [['FBW', 14]], 15); ok(Tr.nextPlan() === 'jutro, FBW', 'trzy plany o tej samej nazwie: poniedziałkowy nie zabiera środowego');
stan([['Góra', 3]], [['Góra', 15]], 15); ok(Tr.nextPlan() === '' && nazwa() === 'Góra', 'jeden plan w tygodniu, zrobiony dzień wcześniej: bez „jutro”, na plakacie dalej stoi');
stan([['Push'], ['Pull'], ['Legs']], [['Push', 14], ['Pull', 15]], 16); ok(nazwa() === 'Legs' && Tr.nextPlan() === '', 'plany bez dni dalej idą po kolei');
stan(FBW, [], 16); ok(nazwa() === 'Całe ciało B' && zal() === 'Całe ciało A', 'opuszczony poniedziałek dalej jest do nadrobienia');
// powrót po przerwie: co najmniej tydzień i dwa opuszczone terminy to przerwa, a nie zaległość
const UL = [['Góra A', 1], ['Dół A', 2], ['Góra B', 4], ['Dół B', 5]];
stan(FBW, [['Całe ciało C', 11], ['Całe ciało A', 14], ['Całe ciało B', 16]], 20); ok(zal() === 'Całe ciało C' && nazwa() === 'Całe ciało C', '4 dni i jeden opuszczony: w tym samym tygodniu dalej jest do nadrobienia');
dzis(24); ok(!zal() && nazwa() === 'Całe ciało B', '8 dni: nic nie jest do nadrobienia, na plakacie ostatni, który przepadł (' + nazwa() + ', ' + zal() + ')');
dzis(26); ok(!zal() && nazwa() === 'Całe ciało C', '10 dni, sobota: trzy terminy tego tygodnia przepadły, a zaległości nie ma');
dzis(30); ok(!zal() && nazwa() === 'Całe ciało B', '14 dni, środa: jest dzisiejszy, a poniedziałkowy nie jest zaległy');
stan(FBW, [['Całe ciało A', 14], ['Całe ciało B', 16], ['Całe ciało C', 26]], 26); ok(Tr.nextPlan() === 'poniedziałek, Całe ciało A' && !zal() && nazwa() === 'Całe ciało A', 'po pierwszym treningu: następny jest poniedziałkowy, a tamte dni nie wracają (' + Tr.nextPlan() + ')');
dzis(29); ok(zal() === 'Całe ciało A', 'a opuszczony już po powrocie jest zwykłą zaległością');
stan(UL, [['Góra A', 14], ['Dół A', 15], ['Dół A', 29]], 29); ok(Tr.nextPlan() === 'czwartek, Góra B', 'powrót we wtorek: po Dole A czwartkowa Góra B, bez poniedziałkowej Góry A (' + Tr.nextPlan() + ')'); dzis(30); ok(!zal() && nazwa() === 'Góra B', 'i nazajutrz też nic zaległego');
stan(FBW, [['Całe ciało B', 16]], 26); { const t = +new RD(2026, 11, 20, 17); St.S.workouts.c = { id: 'c', kind: 'cardio', name: 'Basen', date: d2(20), start: t, end: t + 36e5, min: 40, ex: [] }; } ok(!zal(), 'basen w środku nie przerywa przerwy od treningu siłowego');
stan([['Całość', 1]], [['Całość', 7], ['Całość', 14]], 22); ok(zal() === 'Całość', 'raz w tygodniu: jeden opuszczony termin po 8 dniach to dalej zaległość'); dzis(29); ok(!zal() && nazwa() === 'Całość', 'a dwa opuszczone to przerwa');
console.log(fails ? fails + ' FAILED' : 'ALL PASSED'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error('CRASH', e); process.exit(2); });
