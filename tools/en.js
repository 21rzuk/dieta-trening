// Składa angielską wersję aplikacji (katalog en/) z polskiego kodu. Polski kod jest jedynym źródłem: po każdej zmianie wystarczy
//   node tools/en.js            zbuduj en/ (wypisze polskie teksty bez tłumaczenia; zostają wtedy po polsku)
//   node tools/en.js --sprawdz  nic nie zapisuje; kod wyjścia 1, gdy brakuje tłumaczeń albo en/ jest nieaktualne
//   node tools/en.js --osobno KATALOG   komplet razem z fontami i bazą w jednym katalogu, np. na podgląd
// Tłumaczenia: i18n/en.json (teksty: klucz to polski tekst z kodu, wstawki {0}, twarda spacja ~; kod: napisy, które nie są tekstem;
// bez: takie same po angielsku; porcje: miary domowe; produkty: nazwy z wbudowanej bazy). Zamiana nazw w danych: i18n/jezyk.en.js.
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const { scan, put } = require('./en-teksty.js');
const root = path.join(__dirname, '..'), arg = process.argv.slice(2), check = arg.includes('--sprawdz');
const solo = arg.includes('--osobno') ? path.resolve(arg[arg.indexOf('--osobno') + 1]) : '';
const PRE = solo ? '' : '../', dst = solo || path.join(root, 'en');
const rd = f => fs.readFileSync(path.join(root, f), 'utf8'), D = JSON.parse(rd('i18n/en.json')), ign = new Set([...D.kod, ...D.bez]);
const VER = rd('ui/app.js').match(/const VER='([\d.]+)'/)[1], stamp = (rd('i18n/products-en.txt').match(/As of (\S+?)\.? /) || [])[1];
const out = {}, miss = [], used = new Set();
const die = m => { console.error(m); process.exit(1); };

// Paragon, posiłek i plan jednym zdaniem, „Z lodówki”, lista zakupów i stół znają tylko polskie nazwy, więc po angielsku ich nie ma: ani na ekranie, ani w plikach.
// Zostaje „Kupione ostatnio”, bo zakupy dodane po polsku są we wspólnych danych, i czytnik zdjęć, bo etykiety czyta w każdym języku (core/etykieta.js).
const POMIN = ['core/jezyk.js', 'core/zdanie.js', 'core/kuchnia.js', 'core/czesc.js', 'core/tluszcz.js', 'core/czastka.js', 'core/notka.js', 'core/slysze.js', 'core/nazwa.js', 'core/napoje.js', 'core/plan-zdanie.js', 'core/paragon-nazwy.js', 'core/lodowka.js', 'core/zakupy.js', 'core/stol.js', 'core/pizza.js', 'core/poprawka.js', 'core/mowa.js', 'core/sklad.js', 'core/trening-zdanie.js', 'core/poprawka-trening.js', 'core/cardio-zdanie.js', 'core/uslyszane.js', 'ui/zdanie-trening.js', 'core/oko.js', 'core/oko-dania.js', 'platform/oko.js'];

// Kod bez tekstów na ekran, kopiowany bez tłumaczenia: słownik angielskich nazw ćwiczeń na polskie nazwy Szlifu, etykieta, czytnik zdjęć
// i jedzenie palcem (słowa i angielskie rzeczowniki wstawiają LATKI z i18n/kesy.en.js).
const KOPIA = ['core/cwiczenia-en.js', 'core/etykieta.js', 'core/kesy.js', 'core/zgadnij.js', 'platform/paragon-zdjecie.js', 'platform/paragon-watek.js', 'ui/kesy-rys.js', 'platform/poza.js', 'ui/sedzia-wyglad.js'];

// Miejsca, w których angielska wersja działa inaczej niż polska. Każde musi wystąpić w kodzie dokładnie raz (albo tyle razy, ile podano).
const LATKI = {
  'core/foods.js': [
    ["import {S} from", "import {plFood} from './jezyk.js?v=" + VER + "';\nimport {S} from"],
    ["export const grpAt=n=>{const s=nz(n)", "export const grpAt=n=>{const s=nz(plFood(n))"],
    ["const danie=n=>{const s=nz(n)", "const danie=n=>{const s=nz(plFood(n))"],
    ["const potrawa=n=>{const s=nz(n)", "const potrawa=n=>{const s=nz(plFood(n))"],
    ["const slodkie=n=>{const s=nz(n)", "const slodkie=n=>{const s=nz(plFood(n))"],
    ["export const stt=n=>{const s=nz(n)", "export const stt=n=>{const s=nz(plFood(n))"],
    ["return{own:1,ls:[o]};const s=nz(n);", "return{own:1,ls:[o]};n=plFood(n);const s=nz(n);"],
    [/export const DBV='[^']*'/, "export const DBV='en-" + stamp + "'"],
    ["code,product_name,product_name_pl,", "code,product_name,product_name_en,"],
    ["p.product_name_pl||p.product_name", "p.product_name_en||p.product_name"]],
  'core/szukaj.js': [ // bez polskiej odmiany i polskiej mowy potocznej: liczba mnoga i tyle
    [/import \{stem,zdrob\} from [^\n]*/, "const zdrob=()=>[],stem=w=>w.length<4?w:w.replace(/(ies|y)$/,'').replace(/(o|s|x|ch|sh)es$/,'$1').replace(/([^s])s$/,'$1');"],
    [/Object\.fromEntries\(Object\.entries\(\{'kurczak'[\s\S]*?\)\);/, '{};'],
    [/const MALE=[^,]*,/, 'const MALE=/^(with|and|of|in|a|the)$/,']],
  'core/miary.js': [["const nzp=n=>nz(n);", "import {plFood} from './jezyk.js?v=" + VER + "';\nconst nzp=n=>nz(plFood(n));"]],
  'core/kesy.js': [ // angielskie słowa i rzeczowniki; produkty z listy idą przez polski odpowiednik nazwy
    [/\/\* słowa: s = [\s\S]*?\n\n(?=\/\* rysunek: n części)/, "import {plFood} from './jezyk.js?v=" + VER + "';\n" + rd('i18n/kesy.en.js') + '\n'],
    ["const s=nz(f.name).replace(/\\([^)]*\\)?/g,' ').trim(),kon=", "const s=nz(plFood(f.name)).replace(/\\([^)]*\\)?/g,' ').trim(),kon="],
    ["let id='',bi=1e9;for(", "let id=ang(f),bi=1e9;if(POC.has(f.name))for("],
    [/export const forma=[^\n]*/, "export const forma=(x,s)=>s[x>1.13?1:0];"],
    ["return'prawie '+k.c", "return'almost '+k.c"],
    ["`${y} z ${k.z} ${k.s[2]}`", "`${y} of ${k.z} ${k.s[1]}`"],
    ["m:x.m||'kęs'", "m:x.m||'a bite'"]],
  'core/zgadnij.js': [[/'bez dla ze [^']*'/, "'with and the for from new homemade home made mom style flavor flavored fresh piece serving'"]],
  'core/trening.js': [
    ["import {S,day,wsorted} from", "import {wz} from './jezyk.js?v=" + VER + "';\nimport {S,day,wsorted} from"],
    ["WDL[d].toLowerCase()", "WDL[d]"],
    ["['Pn','Wt','Śr','Cz','Pt','So','Nd']", "['Mo','Tu','We','Th','Fr','Sa','Su']"]], // kalendarz: 'So' to sobota
  'core/paragon.js': [
    [/import \{DANIA\}[^\n]*\n[\s\S]*?(?=export const kid=)/, ''],
    [/const czyste=[\s\S]*?(?=export function kupLista)/, '']],
  'core/plyty.js': [ // wzorce na polskim odpowiedniku nazwy, a historia dalej liczona po nazwie z danych
    ["const DAY = 864e5", "import {plEx} from './jezyk.js?v=" + VER + "';\nconst npl = s => nz(plEx(s));\nconst DAY = 864e5"],
    ["['piątki', 'piątek']", "['piątki', 'piątki']"], // „piątek” to w słowniku dzień tygodnia
    [".test(nz(", ".test(npl(", 17],
    ["const part = n => { n = nz(n);", "const part = n => { n = npl(n);"],
    ["n = nz(t.name), w = t.top.w", "n = npl(t.name), w = t.top.w"],
    ["/^(OHP|T-)/", "/^(OHP|T-|EZ|Arnold|Bulgarian|French|Pallof|Romanian|Russian)/"],
    ["/^(na|z|ze|w|do|i|o|od|przy|the)$/i", "/^(on|with|to|in|for|at|and|of|from|the|a)$/i"],
    ["toLocaleUpperCase('pl')", "toLocaleUpperCase('en')"]],
  'core/historia.js': [ // słownik ćwiczeń z obcych plików prowadzi do polskich nazw: tu od razu na angielskie; z nazw po polsku rozpoznaje tylko te z Hevy
    [/import \{ktore\}[^\n]*\n/, ''],
    [/    if\(!o&&\/\[ąć[^\n]*\n/, ''],
    ["import {zAng,zPl} from './cwiczenia-en.js?v=" + VER + "';", "import {enEx,wz} from './jezyk.js?v=" + VER + "';\nimport {zAng as zA,zPl as zP} from './cwiczenia-en.js?v=" + VER + "';\nconst naEn=o=>o&&{...o,n:enEx(o.n),alt:o.alt.map(enEx)},zAng=n=>naEn(zA(n)),zPl=n=>naEn(zP(n));"]],
  'core/podaj.js': [["dieta-trening/'", "dieta-trening/en/'"]],
  'core/nowosci.js': [[/\/\* tylko po polsku[\s\S]*?\/\* koniec polskich \*\/\n/, ''], [",...POLSKIE", '']],
  'ui/albumy.js': [
    ["(w.imp==='Strong'?'ze ':'z ')", "'from '"],
    ["/^(Dziś|Wczoraj)$/", "/^(Today|Yesterday)$/"],
    ["'bit11.mp3?v=1'", "'" + PRE + "bit11.mp3?v=1'"]],
  'core/rece.js': [["const PARA=", "import {plEx} from './jezyk.js?v=" + VER + "';\nconst PARA="], ["PARA.test(n)&&!NIE.test(n)", "PARA.test(plEx(n))&&!NIE.test(plEx(n))"]],
  'core/pierwszy.js': [["import {S,active}", "import {plEx} from './jezyk.js?v=" + VER + "';\nimport {S,active}"], ['x[0].test(n)', 'x[0].test(plEx(n))']],
  'ui/trening.js': [
    ["(w.imp==='Strong'?'ze ':'z ')", "'from '"],
    ['WD[d].toLowerCase()).join', 'WD[d]).join'],
    ['data-a="zpNew">Mam swój plan', 'data-a="editR">Mam swój plan'],
    ["const boj=", "import {plEx} from '../core/jezyk.js?v=" + VER + "';\nconst boj="], ["BOJE.findIndex(re=>re.test(n))", "BOJE.findIndex(re=>re.test(plEx(n)))"]],
  'ui/okladki.js': [
    ["const url = f => new URL('../fonts/'", "import {wz} from '../core/jezyk.js?v=" + VER + "';\nconst url = f => new URL('../" + PRE + "fonts/'"],
    ["/^Podciąganie/.test(a.sub", "/^Pull-up/.test(a.sub"]],
  'platform/paragon-zdjecie.js': [["'../vendor/paragon/'", "'../" + PRE + "vendor/paragon/'"]],
  'platform/poza.js': [["'../vendor/poza/'", "'../" + PRE + "vendor/poza/'"]],
  'ui/karta.js': [ // „Z lodówki” zna tylko polskie nazwy
    [/import \{kupione\}[^\n]*\nimport \{lodowka[^\n]*\n/, ''],
    [/function zLodowki[\s\S]*?(?=export function propozycje)/, ''],
    [/  const z=zLodowki[^\n]*\n/, ''],
    ["?1:2)||", '?3:4)||'], ['|dla)$/', '|dla|with|in|on|of)$/'], // po angielsku najważniejsze słowo stoi na końcu („Chicken breast”)
    [".replace(/^./,x=>x.toLowerCase())", '']],
  'ui/tasma.js': [["/nog/i.test(type)", "/leg|nog/i.test(type)"]], // rodzaj treningu z nazwy: „Legs”
  'ui/app.js': [
    // plan z tekstu zna tylko polskie nazwy ćwiczeń: „Nowy plan” od razu otwiera edytor
    [/import \{planZ\}[^\n]*\n/, ''],
    ['data-a="zpNew"><div>Powiedz albo wklej swój plan<small>jedno zdanie albo całe notatki</small>', 'data-a="editR"><div>Ułóż ręcznie<small>ćwiczenia, serie i powtórzenia</small>'],
    [/\/\* -+ plan z tekstu -+[\s\S]*?(?=\/\* -+ historia z innej aplikacji -+)/, ''],
    ["WDL[x.d].toLowerCase()", "WDL[x.d]"],
    [/  \/\/ tylko po polsku \(POLSKIE[\s\S]*?(?=\};\nfunction tu)/, ''],
    ["(x==='Strong'?'ze ':'z ')", "'from '"],
    [/  zpNew\(\)\{[\s\S]*?(?=  hsNew\(\))/, ''],
    [/  if\(zp&&zpPole\(t\)\)return;\n/, ''],
    // bez paragonu, posiłku zdaniem, „Z lodówki” i listy zakupów (POMIN)
    ["import {dataZakupow,dodajKupione,kid,kupLista,kupione,pozycje,sprawdz,zrzut,termin} from", "import {kid,kupLista,kupione} from"],
    [/import \{DANIE,dniZ,dzienZ,jednaSzt,kandydaci,nazwySieci,nicZj,posilek,przymiotnik,stem,wDaniu,zamiastListy,zdanie,znane\}[^\n]*\n/, "const stem=w=>w.replace(/e?s$/,'');\nconst jednaSzt=(q,f)=>{const w=x=>nz(x).split(/[^a-z]+/)[0];return f.raz>1&&f.gs>=15&&w(q)===w(f.name)&&!/s$/.test(w(q))?f.gs:0}; // egg: jedno, eggs: tyle, co ostatnio\n"],
    [/import \{SEK,bialko[^\n]*\n/, ''],
    // gotowanie głosem i skrót na iPhone'a znają tylko polskie słowa
    [/import \{bezNazwy,garnek[^\n]*\n/, ''],
    [/import \{jedna,oczysc[^\n]*\n/, ''],
    [/import \{dopisz,naStale[^\n]*\nimport \{czastki,naPotem\}[^\n]*\nimport \{dodaj as doKawy[^\n]*\nimport \{bezGadki[^\n]*\nimport \{slysze[^\n]*\nimport \{niePokarm[^\n]*\n/, ''], [/\/\/ tłuszcz dopisany[^\n]*\nconst uczN=[^\n]*\nconst uczT=[^\n]*\n/, ''],
    [/  kuchnia\(\)\{const on=[\s\S]*?(?=  dieta\(\)\{const g)/, ''],
    ["${SKROT?`<button class=\"row\" data-a=\"settings\" data-s=\"kuchnia\"><div>Mów bez otwierania<small>Skrót na iPhone’a</small></div>${IC.go}</button>`:''}", ''],
    [/const SKROT=[^\n]*\n/, ''],
    [/  kuchOn\(\)[^\n]*\n  kuchOff\(\)[^\n]*\n/, ''],
    [/\$\{notO\(\)\?'[^']*':''\}/, ''],
    ["kc=zdPot||saNotatki(raw)?null:calo(", "kc=calo("], ["pop=zdPot?'':calo(", "pop=calo("],
    // trening powiedziany jednym zdaniem też zna tylko polskie słowa
    [/import \* as TZ [^\n]*\n/, ''], [/const mowT=[^\n]*\n/, "const mowT=()=>'';\n"], [/const tzCisza=[^\n]*\n/, ''], [/let tzW=null[^\n]*\n/, ''], [/  close\(d,el\)[^\n]*\n/, '  close,\n'], [/const obcy=[^\n]*\n/, ''], [/const jedz=[^\n]*\n/, ''], [/  if\(!mow\)zdPot=[^\n]*\n/, ''], [/const potemH=[^\n]*\n/, ''],
    [/  \/\* Zrobiony trening mówiony[\s\S]*?  tzP\(d\)[^\n]*\n/, ''], [/  else if\(t\.id==='tzq'\)[^\n]*\n/, ''],
    ["else if(e.target.id==='tzq'||e.target.dataset.tz){e.preventDefault();e.target.blur()}", ''],
    // stół zna polskie święta i polskie potrawy
    [/import \{STOLY,[^\n]*\n/, ''],
    [/  const zs=!\(swieto\(cur\)[^\n]*\n  if\(zs\)[^\n]*\n  const trwa=zkTrwa\(\)[^\n]*\n  if\(trwa&&!gotowe\)[^\n]*\n/, ''],
    ["  if(trwa)return lista();\n", ''],
    ["return(gotowe||new Date().getHours()>=14||dkS==='zak')&&zakCard()?{k:'zak',n:'Zakupy',c:()=>dkBtn('data-a=\"zak\"','Ułóż listę zakupów')}:null}", "return null}"],
    ["  const pod=(cur===today()?wagaCard():'')+(cur===today()&&zaleglyStol(cur)?'':stolRow());h+=pod; // dzisiejsze święto albo karta po skoku wagi\n", "  const pod='';\n"],
    ["stolSzuk(raw)+", ''],
    [",sw=swieto(cur),bez=zone==='nad'&&sw; // bez: w święto bez „ponad cel”, sama liczba", ";"],
    [/:bez\?`<b class="ok[^\n]*?kcal<\/span>`(?=:zone==='w')/, ''],
    [/\/\* -+ zakupy [\s\S]*?(?=let DB=null)/, ''],
    [/const zkX=[^\n]*\n/, ''],
    [/  zk:\{[\s\S]*?(?=  min:\{u:'min')/, ''],
    ["if(d.k==='zak'){dkS='zak';return A.zak()}", ''],
    ['${zakLink()}', ''],
    [/  zak\(\)\{const g[\s\S]*?(?=  swapTo\(d\))/, ''], // akcje listy zakupów i stołu
    [/const kandZ=[^\n]*\n/, ''],
    ["['paragon','Paragon'],", ''],
    // rozpoznawanie dań ze zdjęcia zna tylko polskie nazwy
    [/import \{naTekst,wybierz[^\n]*\n/, ''], [/import \* as OKO[^\n]*\n/, ''], [/const okoB=[^\n]*\n/, "const okoB=()=>'';\n"], [/  okoS\(d\)[^\n]*\n/, ''], ['okoUcz(list[0].name);', ''], [/  else if\(t\.id==='okf'\)[^\n]*\n/, ''], [/  if\(oko&&!q&&!parItem[^\n]*\n/, ''], ['{adl=[];oko=null}', 'adl=[];'], ['ety=null;oko=null;', 'ety=null;'],
    [/import \{zMenu\}[^\n]*\n/, ''], [/import \{mowa,powtorki\}[^\n]*\n/, ''], [/import \{sklad\}[^\n]*\n/, ''], [/import \{poprawkaZ\}[^\n]*\n/, ''], [/  popNowe\(\)[\s\S]*?(?=  zdAdd\(\))/, ''], [/\/\* Co można powiedzieć:[\s\S]*?(?=const mowB=)/, ''], [/const mowB=[^\n]*\n/, "const mowB=()=>'';\n"], ["if(t.rows)Object.assign(mowP,{t:t.value,at:Date.now(),n:ileW()});", ''], [/  \/\* Mówienie: [\s\S]*?pisz\(t\)\},\n/, ''],
    [/const zSieci2=[\s\S]*?(?=function flist\(trwa\))/, "const zdBox=()=>'',popZ=()=>'',zdTyt=()=>0,porK=raw=>samoK(raw);\n"],
    [/function flist\(trwa\)[^\n]*\n[^\n]*\n/, 'function flist(){\n'], [/  if\(mow&&!txt\)[^\n]*\n/, ''], ['raw=kalorie(txt)', "raw=kalorie(($('#q')?.value||'').trim())"], [/  if\(trwa&&\([^\n]*\n/, ''], ['if(z){mowL=txt;', 'if(z){'], ['cand=[];mowL=txt;', 'cand=[];'], // czekanie na koniec mówienia
    ['mowZ?mowTrwa():', ''], ['t.rows?mowTrwa():', ''], [/if\(mowZ\)\{if\(bezU[^{}]*mowZ=0\}/, ''],
    [/\/\* -+ paragon: [\s\S]*?(?=\/\* -+ własny produkt ze zdjęcia etykiety)/, 'const par=null;\n'],
    ["if(parItem&&!edit)return parPick(f);", ""],
    [/    lsSet\('fit\.skan',k\);loadDB\(\);[\s\S]*?(?=  parFoto\(\))/, '    A.scan()},\n'],
    [/  parBack\(\)\{[\s\S]*?(?=  kupAll\(\))/, ''],
    ["if(parItem)return parPick(f);", ""],
    [/  zdDel\(d\)\{[\s\S]*?(?=  fav\(d,el\))/, ''],
    ["if(!parItem&&!swapItem)lsSet('fit.skan','kod');", ""],
    [/  else if\(t\.id==='prf'\)[^\n]*\n/, ''],
    [/  zd:\{u:'g'[^\n]*\n/, ''],
    ["import {DRUGI,INNY,naDrugi,wJezyku} from", "import {DRUGI,INNY,naDrugi,plEx,wJezyku,wz} from"],
    ["ui\\/app\\.js", "ui\\/app-en\\.js"],
    ["'produkty.txt?v='", "'" + PRE + "i18n/products-en.txt?v='"],
    [/<p class="cap"[^>]*>Piekarnie i sieci z gotowym jedzeniem.*?<\/p>/, ''], // tych firm nie ma w products-en.txt
    ["'polityka.html'", "'" + PRE + "polityka.html'", 2],
    // gazetek z promocjami po angielsku nie ma
    ["JSON.parse(lsGet('fit.promo')||'null')", "null"],
    ["if(Date.now()-promoAt<36e5)return;", "return;"],
    [/<div class="card nag" style="margin-top:18px"><b>Promocje z gazetek<\/b>.*?<\/button>'}<\/div><\/div>/, ""],
    ["getJSON(u('pl'))", "getJSON(u('world'))"],
    ["if(!j||!(j.products||[]).length)j=await getJSON(u('world'));", ""],
    // partie w wyborze ćwiczenia: wzorce EXW na polskim odpowiedniku nazwy
    ["EXW.findIndex(([re])=>re.test(nz(n)))", "EXW.findIndex(([re])=>re.test(nz(plEx(n))))"],
    ["EXW.filter(([re])=>re.test(k))", "EXW.filter(([re])=>re.test(nz(plEx(k))))"]],
};
// wzorce na polskie nazwy ćwiczeń: test na polskim odpowiedniku nazwy; nowe wzorce w core/trening.js wchodzą tu same
const naCw = (f, re) => f === 'core/historia.js' && /pomocą/.test(re) || f === 'ui/okladki.js' && /sztang|\^Podc/.test(re) || f === 'core/trening.js' && /\p{L}{3}/u.test(re.replace(/\\u[\da-f]{4}/g, '')) || f === 'ui/app.js' && /hantl|sztang/.test(re) && !/siedzac|na modl/.test(re); // te dwa są w EXW, patrz LATKI

function latki(f, s) {
  for (const [a, b, n = 1] of LATKI[f] || []) {
    const c = typeof a === 'string' ? s.split(a).length - 1 : (s.match(new RegExp(a.source, 'g')) || []).length;
    if (c !== n) die(`${f}: łatka angielskiej wersji nie pasuje (${c} zamiast ${n}): ${a}\nPopraw LATKI w tools/en.js`);
    s = typeof a === 'string' ? s.split(a).join(b) : s.replace(a, () => b);
  }
  return s;
}
// miary w tabeli rysunków muszą się nazywać tak, jak je podaje angielskie core/miary.js
const kesy = s => s.replace(/\bm:\[[^\]]*\]|\bU\['[^']+'\]/g, x => x.replace(/'([^']+)'/g, (a, k) => { if (!D.porcje[k]) miss.push('porcje: ' + k); return `'${D.porcje[k] || k}'`; }));
function nowa(key, raw) { // najpierw z brzegowymi spacjami (' W' to waty, 'W' to węglowodany)
  if (raw && raw !== key && raw in D.teksty) { used.add(raw); return D.teksty[raw]; }
  if (key in D.teksty) { used.add(key); return D.teksty[key]; }
}
function kod(f, s) {
  s = latki(f, s);
  const dane = []; // duże listy danych idą osobno
  for (const m of s.matchAll(/export const (BASE|PODST|JEDN|DANIA)=`([^`]*)`/g)) dane.push([m.index, m.index + m[0].length, m[1]]);
  const { seg, re } = scan(s, dane), ed = [];
  for (const [a, b, k] of dane) ed.push({ s: a, e: b, f: () => s.slice(a, b).split('\n').map((l, i, L) => lista(l, k, i, L.length)).join('\n') });
  for (const o of seg) {
    const raw = o.ex.length ? o.key : (s.slice(o.s, o.e) === '' ? '' : (s[o.s - 1] === ' ' ? ' ' : '') + o.key + (s[o.e] === ' ' ? ' ' : ''));
    if (/^(vendor|fonts)\//.test(o.key)) { ed.push({ s: o.s, e: o.e, f: () => PRE + o.key }); continue; }
    // 'trening' to raz identyfikator zakładki, a raz tekst: pl(n,'trening',...) ma w słowniku klucz „pl(trening”
    const en = 'pl(' + o.key in D.teksty && /\bpl\([^;]{1,90},'$/.test(s.slice(Math.max(0, o.s - 95), o.s)) ? nowa('pl(' + o.key) : nowa(o.key, raw);
    if (en != null) ed.push({ s: o.s, e: o.e, f: render => put(s, o, en, ([a, b]) => render(a, b)) });
    else if (!ign.has(o.key) && !/^(\d{4}-\d\d-\d\d|en-\d|i18n\/)/.test(o.key) && !/^(\.\.\/|\.\/)/.test(o.key)) miss.push(`${f}:${o.line} ${JSON.stringify(o.key)}`);
  }
  for (const o of re) if (naCw(f, o.src)) ed.push({ s: o.s, e: o.e, f: () => 'wz(' + o.src + ')' });
  // przecinek dziesiętny → kropka, porządek alfabetyczny i liczby po angielsku
  for (const [a, b] of [[".replace('.',',')", ".replace(',','.')"], [".replace('.', ',')", ".replace(',', '.')"], ["localeCompare(b,'pl')", "localeCompare(b,'en')"], ["localeCompare(b.name,'pl')", "localeCompare(b.name,'en')"], ["toLocaleString('pl')", "toLocaleString('en')"]])
    for (let i = s.indexOf(a); i >= 0; i = s.indexOf(a, i + 1)) ed.push({ s: i, e: i + a.length, f: () => b });
  ed.sort((a, b) => a.s - b.s || b.e - a.e);
  const render = (a, b) => { let r = '', at = a; for (const x of ed) { if (x.s < at || x.e > b) continue; r += s.slice(at, x.s) + x.f((p, q) => p === x.s && q === x.e ? s.slice(p, q) : render(p, q)); at = x.e; } return r + s.slice(at, b); };
  return render(0, s.length);
}
function porcje(t) { return t.split(';').map(x => { const i = x.lastIndexOf(':'); if (i < 0) return x; const k = x.slice(0, i); if (!D.porcje[k]) miss.push('porcje: ' + k); return (D.porcje[k] || k) + x.slice(i); }).join(';'); }
function lista(l, k, i, n) {
  const m = l.match(/^(export const \w+=`)?([^|]*)(\|[^`]*)(`?)$/); if (!m) return l;
  const en = D.produkty[m[2]]; if (!en) miss.push(`${k}: ${m[2]}`);
  const p = m[3].split('|'); if (k === 'JEDN') p[1] = porcje(p[1]); else if (p[6]) p[6] = porcje(p[6]);
  return (m[1] || '') + (en || m[2]) + p.join('|') + m[4];
}
function html(s) {
  const t = k => { if (k in D.teksty) { used.add(k); return D.teksty[k]; } miss.push('index.html ' + JSON.stringify(k)); return k; };
  // link z „Podaj” od kogoś z angielskim Szlifem: kto ma już polskiego, zostaje w swoim
  const wroc = solo ? '' : "<script>try{if(/^#[Pp]=/.test(location.hash)&&localStorage.getItem('fit.v1')&&localStorage.getItem('fit.lang')!=='en')location.replace('../'+location.hash)}catch(e){}</script>\n";
  s = s.replace(/<script>try\{[^<]*fit\.lang[^<]*<\/script>\n/, () => wroc).replace('<html lang="pl">', '<html lang="en">').replace('src="ui/app.js?', 'src="ui/app-en.js?')
    .replace(/(["(])(fonts|icons)\/(?=[\w-]+\.(woff2|png))/g, '$1' + PRE + '$2/')
    .replace(/(<meta name="description" content=")([^"]*)/, (a, b, c) => b + t(c));
  const i = s.indexOf('<body>');
  return s.slice(0, i) + s.slice(i).replace(/>([^<>\n]*\p{L}[^<>\n]*)</gu, (a, k) => '>' + (/^\+30 s$/.test(k) ? k : t(k)) + '<').replace(/( aria-label=")([^"]*\p{L}[^"]*)/gu, (a, b, k) => b + t(k));
}
function sw(s) {
  const z = (a, b) => { if (s.split(a).length !== 2) die('sw.js: brak ' + a); s = s.replace(a, () => b); };
  z("const CACHE = 'dieta-trening-v2'", "const CACHE = 'szlif-en-v1'");
  z("const MODS = ['ui/app.js'", "const MODS = ['ui/app-en.js', 'core/nazwy.js'");
  for (const f of POMIN.slice(1)) z(`, '${f}'`, '');
  z("html.includes('ui/app.js?v='", "html.includes('ui/app-en.js?v='");
  z("k !== CACHE && !k.startsWith('szlif-en')", "k !== CACHE && k.startsWith('szlif-en')"); // polska wersja ma swoją pamięć
  z(" && !/\\/(en|lot)\\/(index\\.html)?$/.test(url.pathname)", " && !!url.pathname.startsWith(new URL('./', location).pathname)");
  z("'polityka.html', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'", ['polityka.html', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'].map(x => `'${PRE + x}'`).join(', '));
  z("'vendor/barcode-detector.js', 'vendor/zxing_reader.wasm'", `'${PRE}vendor/barcode-detector.js', '${PRE}vendor/zxing_reader.wasm'`);
  z("'fonts/' + f", `'${PRE}fonts/' + f`);
  return '// Angielska wersja; plik składa tools/en.js z sw.js\n' + s;
}

(async () => {
  const mods = ['core', 'platform', 'ui'].flatMap(d => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.js')).map(f => d + '/' + f));
  for (const f of mods) if (!POMIN.includes(f)) out[f === 'ui/app.js' ? 'ui/app-en.js' : f] = !KOPIA.includes(f) ? kod(f, rd(f)) : f === 'core/kesy.js' ? kesy(latki(f, rd(f))) : latki(f, rd(f));
  out['core/jezyk.js'] = rd('i18n/jezyk.en.js').replace('?v=0.0.0', '?v=' + VER);
  out['index.html'] = html(rd('index.html'));
  out['sw.js'] = sw(rd('sw.js'));
  const man = JSON.parse(rd('manifest.webmanifest'));
  man.lang = 'en'; man.scope = solo ? './' : '../'; man.description = D.teksty[man.description] || man.description; man.icons.forEach(i => i.src = PRE + i.src);
  out['manifest.webmanifest'] = JSON.stringify(man, null, 2) + '\n';

  // pary nazw do zamiany w danych: te same listy z polskich i angielskich modułów, pozycja po pozycji
  const imp = f => import(pathToFileURL(path.join(root, f)).href), T = await imp('core/trening.js'), F = await imp('core/foods.js'), C = await imp('core/cwiczenia-en.js');
  const tl = k => { if (!(k in D.teksty) && !ign.has(k)) miss.push('nazwa: ' + k); return D.teksty[k] || k; };
  const cw = [...new Set([...T.EXLIB, ...T.ALT.flatMap(x => x[1]), ...T.PACKS.flatMap(p => p.days.flatMap(d => d.ex.map(e => e[0]))), ...Object.values(C.POZA)])].map(n => [n, tl(n)]);
  const plany = [...new Set([...T.PACKS.flatMap(p => p.days.map(d => d.name)), ...T.CARDIO, ...D.plany])].map(n => [n, tl(n)]);
  const je = Object.entries(D.produkty), sp = F.PMETH.map(n => [n, tl(n)]);
  const dl = Object.values(T.WHY).map(n => [n, tl(n)]), cel = [['Cel na dziś: ', tl('Cel na dziś:') + ' '], [T.AMR, tl(T.AMR)], ['masa ciała', tl('masa ciała')]];
  const nz = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').trim();
  for (const [co, L] of Object.entries({ cw, plany, je, sp })) { // zamiana musi działać w obie strony i drugi raz nic nie zmieniać
    const pl = new Map, en = new Map;
    for (const [a, b] of L) { if (pl.has(nz(a)) || en.has(nz(b))) die(`${co}: zdublowana nazwa ${a} / ${b} (${en.get(nz(b))})`); pl.set(nz(a), b); en.set(nz(b), a); }
    for (const [a, b] of L) if (nz(a) !== nz(b) && pl.has(nz(b))) die(`${co}: angielska nazwa ${b} (${a}) jest też polską nazwą czegoś innego`);
  }
  const js = L => '[\n' + L.map(x => JSON.stringify(x)).join(',\n') + ']';
  out['core/nazwy.js'] = `/* Pary nazw [po polsku, po angielsku] do zamiany w danych (core/jezyk.js). Plik składa tools/en.js. */\nexport const CW=${js(cw)};\nexport const PLANY=${js(plany)};\nexport const JEDZENIE=${js(je)};\nexport const SPOSOBY=${js(sp)};\nexport const DLACZEGO=${js(dl)};\nexport const CEL=${js(cel)};\n`;

  const zbedne = Object.keys(D.teksty).filter(k => !used.has(k) && ![...cw, ...plany, ...sp, ...dl].some(x => x[0] === k));
  if (arg.includes('--zbedne')) console.log(zbedne.join('\n'));
  if (miss.length) console.log(`Bez angielskiego tłumaczenia (${miss.length}), dopisz do i18n/en.json:\n` + miss.join('\n'));
  const have = f => { try { return fs.readFileSync(path.join(dst, f), 'utf8'); } catch (e) { return null; } };
  const zm = Object.keys(out).filter(f => have(f) !== out[f]);
  if (check) { if (zm.length) console.log('en/ nieaktualne: ' + zm.join(', ')); else if (!miss.length) console.log('en/ aktualne, wszystko przetłumaczone'); process.exit(zm.length || miss.length ? 1 : 0); }
  for (const f of zm) { fs.mkdirSync(path.dirname(path.join(dst, f)), { recursive: true }); fs.writeFileSync(path.join(dst, f), out[f]); }
  if (solo) for (const f of ['fonts', 'icons', 'vendor', 'bit11.mp3', 'polityka.html', 'i18n/products-en.txt']) fs.cpSync(path.join(root, f), path.join(dst, f), { recursive: true });
  console.log(`en/ ${VER}: ${Object.keys(out).length} plików, zmienionych ${zm.length}; tekstów ${used.size}, nieużywanych tłumaczeń ${zbedne.length}`);
})();
