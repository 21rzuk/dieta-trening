/* Język aplikacji: wersja angielska (źródło: i18n/jezyk.en.js, do en/core/jezyk.js kopiuje ją tools/en.js).
   Dane użytkownika są wspólne z polską wersją, więc nazwy z naszych list (ćwiczenia, plany, produkty, sposoby przygotowania) zamieniają się
   przy wczytaniu na angielskie, a przed powrotem do polskiej na polskie. Własne nazwy użytkownika zostają bez zmian.
   Listy par nazw są w nazwy.js (generowane). Wzorce w core/foods.js i core/trening.js są pisane pod polskie nazwy, dlatego sprawdzają
   polski odpowiednik: plFood(nazwa) i plEx(nazwa). */
import {CW,PLANY,JEDZENIE,SPOSOBY,DLACZEGO,CEL} from './nazwy.js?v=1.45.0';
export const LANG='en',INNY='pl',DRUGI='../';
try{localStorage.setItem('fit.lang','en')}catch(e){} // od teraz ikona aplikacji otwiera wersję angielską (index.html)
const nz=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0142/g,'l').trim(); // jak nz w util.js
const pary=(L,a,b)=>new Map(L.map(x=>[nz(x[a]),x[b]]));
const mk=(a,b)=>({cw:pary(CW,a,b),pl:pary([...PLANY,...CW.filter(x=>x[2])],a,b),je:pary(JEDZENIE,a,b),sp:pary(SPOSOBY,a,b),dl:DLACZEGO.map(x=>[x[a],x[b]]).sort((x,y)=>y[0].length-x[0].length),cel:CEL.map(x=>[x[a],x[b]])});
const NAEN=mk(0,1),NAPL=mk(1,0);
const obj=o=>o&&typeof o==='object'?Object.values(o).filter(x=>x&&typeof x==='object'):[];
const zam=(m,n)=>typeof n==='string'&&m.get(nz(n))||n;
function klucze(o,m){ // obiekt z kluczami nz(nazwa)
  if(!o||typeof o!=='object')return;for(const k of Object.keys(o)){const n=m.get(nz(k)),q=n&&nz(n);if(q&&q!==k){if(!(q in o))o[q]=o[k];delete o[k]}}}
function nota(t,M){ // „Cel na dziś: 60 kg × 6, o jedno powtórzenie więcej” zapisane w trwającym treningu
  if(typeof t!=='string'||!t.startsWith(M.cel[0][0]))return t;let s=t;const w=M.dl.find(x=>s.endsWith(', '+x[0]));if(!w)return t;
  s=s.slice(0,-w[0].length)+w[1];for(const[a,b]of M.cel)s=s.replace(a,b);
  const kr=M===NAEN?[/(\d),(\d)/g,'$1.$2']:[/(\d)\.(\d)/g,'$1,$2'];return s.replace(kr[0],kr[1])}
function zmien(o,M){if(!o||typeof o!=='object')return o;
  for(const d of obj(o.days))if(Array.isArray(d.items))for(const i of d.items)if(i)i.name=zam(M.je,i.name);
  for(const f of obj(o.foods))f.name=zam(M.je,f.name);
  if(o.favs&&typeof o.favs==='object')for(const k of Object.keys(o.favs)){const f=o.favs[k];if(!f||!f.name)continue;const n=zam(M.je,f.name);if(n===f.name)continue;
    const q='f:'+nz(n).replace(/\s+/g,' ');f.name=n;if(q===k)continue;const old=o.favs[q];if(!old||(f.u||0)>=(old.u||0)){o.favs[q]=f;if(f.id)f.id=q}delete o.favs[k]}
  if(o.bought&&typeof o.bought==='object')for(const k of Object.keys(o.bought)){const x=o.bought[k];if(!x||!x.name)continue;const n=zam(M.je,x.name);if(n===x.name)continue; // „Kupione ostatnio”: klucz jak kid() w core/paragon.js
    const q='k:'+nz(n).replace(/\s+/g,' ');x.name=n;if(q===k)continue;const old=o.bought[q];if(!old||(x.u||0)>=(old.u||0)){o.bought[q]=x;x.id=q}delete o.bought[k]}
  for(const x of obj(o.routines)){x.name=zam(M.pl,x.name);if(Array.isArray(x.ex))for(const e of x.ex)if(e)e.name=zam(M.cw,e.name)}
  for(const w of obj(o.workouts)){w.name=zam(M.pl,w.name);if(Array.isArray(w.ex))for(const e of w.ex)if(e){e.name=zam(M.cw,e.name);if(e.note)e.note=nota(e.note,M)};if(Array.isArray(w.nie))for(const e of w.nie)if(e)e.name=zam(M.cw,e.name)}
  const g=o.settings;if(g&&typeof g==='object'){for(const k of['exn','rx','stp','hold','rf'])klucze(g[k],M.cw);klucze(g.prep,M.je);if(g.imN&&typeof g.imN==='object')for(const k of Object.keys(g.imN))g.imN[k]=zam(M.cw,g.imN[k]);for(const p of obj(g.prep))if(p.m)p.m=zam(M.sp,p.m)}
  return o}
export const enEx=n=>zam(NAEN.cw,n); // polska nazwa ćwiczenia z naszych list -> angielska
export const wJezyku=o=>zmien(o,NAEN);
export const naDrugi=o=>{try{localStorage.setItem('fit.lang','pl')}catch(e){}return zmien(o,NAPL)};
// Polski odpowiednik nazwy dla wzorców. Nazw spoza list (wpisane ręcznie, z bazy sklepowej) dotyczą słowa kluczowe.
const SLC=[[/smith/,'maszyna smitha'],[/barbell|bench press|\brow\b.*bar/,'sztanga'],[/dumbbell|\bdb\b/,'hantle'],[/arnold/,'Arnolda'],[/overhead press|military press|\bohp\b/,'OHP'],[/bench/,'na ławce'],[/incline/,'na skosie'],
  [/romanian|deadlift|\brdl\b/,'Martwy ciąg'],[/hip thrust/,'Hip thrust'],[/split squat|lunge/,'Przysiad bułgarski'],[/squat/,'Przysiad'],[/pull-?ups?|chin-?ups?/,'Podciąganie'],[/push-?ups?/,'Pompki'],[/\bdips?\b/,'Dipy'],[/pulldown/,'Ściąganie'],
  [/\brows?\b/,'Wiosłowanie'],[/lateral raise|side raise/,'Wznosy bokiem'],[/rear delt|reverse fly/,'Odwrotne rozpiętki'],[/\bfly(es)?\b|pec deck/,'Rozpiętki'],[/face pull/,'Face pull'],[/hammer/,'młotkowe'],[/leg curl/,'Uginanie nóg'],[/preacher/,'Uginanie na modlitewniku'],[/curl/,'Uginanie ramion'],
  [/leg press/,'Wypychanie na suwnicy'],[/leg extension/,'Prostowanie nóg'],[/skull ?crusher|french press/,'francuskie'],[/pushdown|triceps extension|kickback/,'Prostowanie ramion'],[/cable|pulley/,'wyciąg'],[/machine/,'maszyna'],[/kettlebell/,'kettlebell'],[/landmine/,'Landmine'],[/press/,'wyciskanie'],[/\bez\b/,'EZ']];
const SLF=[[/peanut butter|almond butter|nut butter/,'maslo orzechowe'],
  // po trochu: przyprawy, sosy, smarowidła (porcje w core/miary.js); po angielsku rzeczownik stoi na końcu nazwy, przed marką w nawiasie
  ...[['soy sauce|tamari','sos sojowy'],['hot sauce|sriracha|tabasco','sos tabasco'],['dressing|vinaigrette|dip','dressing'],['vinegar','ocet'],['pesto','pesto'],['hazelnut spread|nutella|chocolate spread','krem czekoladowy'],['tahini','tahini'],['margarine','margaryna'],['lard|ghee','smalec'],
    ['syrup|molasses','syrop'],['jelly|preserves|marmalade|fruit spread','dzem'],['whipped cream','bita smietana'],['creamer','zabielacz'],['salt','sol'],['seasoning|spice (?:mix|blend)|spices','przyprawa'],['cinnamon','cynamon'],['turmeric','kurkuma'],['cumin','kumin'],['oregano','oregano'],['basil','bazylia'],
    ['sugar','cukier'],['sweetener|stevia','slodzik'],['cocoa','kakao'],['flour','maka'],['bread ?crumbs','bulka tarta'],['bouillon|stock cubes?','kostka bulion'],['baking (?:powder|soda)','proszek do pieczenia'],['raisins|sultanas','rodzynki'],['dried cranberries','zurawina suszona'],['dates','daktyle'],['olives','oliwki'],['capers','kapary'],
    ['parmesan|parmigiano|pecorino','parmezan'],['feta','feta'],['salami|pepperoni|chorizo','salami'],['crackers?','krakersy'],['pretzels?','precelki'],['popcorn','popcorn'],['creatine|bcaa','kreatyna']].map(([w,p])=>[new RegExp('\\b(?:'+w+')(?: powder| ground)? *(?:\\(|,|$)'),p]),
  [/^(?!.*\b(?:bell|red|green|yellow|sweet) pepper).*\bpepper(?: powder| ground)? *(?:\(|,|$)/,'pieprz'], // „black pepper”, a nie „red pepper”; bez patrzenia wstecz, bo iPhone sprzed iOS 16.4 nie wczytałby całej aplikacji
  [/instant noodle|ramen/,'zupka instant ramen'],[/^(.* )?soup\b/,'zupa'],[/lasagn/,'lasagne'],[/pizza/,'pizza'],[/burger/,'burger'],[/nugget/,'nuggetsy'],[/fish (finger|stick)/,'paluszki rybne'],
  [/french fries|oven chips|\bfries\b/,'frytki'],[/potato chips|crisps|tortilla chips|nachos/,'chipsy'],[/chocolate/,'czekolada'],[/protein bar|cereal bar|granola bar|\bbar\b/,'baton'],[/cookie|biscuit/,'ciastka'],[/ice cream/,'lody'],[/candy|gumm(y|ies)/,'zelki'],[/\bcake\b|brownie|muffin/,'ciasto'],
  [/oat milk|oat drink/,'napoj owsiany'],[/almond milk|almond drink/,'napoj migdalowy'],[/soy milk|soya drink/,'napoj sojowy'],[/protein powder|whey|casein|isolate/,'odzywka wpc'],[/\bmilk\b/,'mleko'],[/skyr/,'skyr'],[/yogh?urt/,'jogurt'],[/kefir/,'kefir'],[/cottage cheese|cream cheese/,'serek'],[/sour cream|heavy cream|whipping cream/,'smietana'],[/cheese|cheddar|mozzarella/,'ser'],
  [/\bjuice\b/,'sok'],[/\bcola\b|soda|lemonade/,'cola'],[/\bcoffee\b/,'kawa'],[/\btea\b/,'herbata'],[/\bbeer\b/,'piwo'],[/\bwine\b/,'wino'],[/\bwater\b/,'woda'],
  [/chicken breast/,'piers z kurczaka'],[/chicken thigh|drumstick|chicken leg/,'udko z kurczaka'],[/chicken wing/,'skrzydelka z kurczaka'],[/chicken/,'kurczak'],[/turkey/,'indyk'],[/ground beef|minced beef|beef mince/,'wolowina mielona'],[/ground pork|minced pork|pork mince/,'mieso mielone wieprzowe'],[/steak|sirloin|ribeye/,'stek'],[/\bbeef\b/,'wolowina'],[/pork (chop|loin)/,'schab'],[/\bpork\b/,'wieprzowina'],[/bacon/,'boczek'],[/\bham\b/,'szynka'],[/hot ?dog|frankfurter/,'parowki'],[/sausage/,'kielbasa'],
  [/smoked/,'wedzony'],[/salmon/,'losos'],[/\bcod\b/,'dorsz'],[/pollock/,'mintaj'],[/tuna/,'tunczyk'],[/mackerel/,'makrela'],[/shrimp|prawn/,'krewetki'],[/\beggs?\b/,'jajko'],
  [/\bbread\b|toast/,'chleb'],[/\b(roll|bun)s?\b/,'bulka'],[/bagel/,'bajgiel'],[/tortilla|\bwrap\b/,'tortilla'],[/oatmeal|\boats\b/,'platki owsiane'],[/granola/,'granola'],[/cereal|corn ?flakes/,'platki'],[/couscous/,'kuskus'],[/quinoa/,'quinoa'],[/\brice\b/,'ryz'],[/pasta|spaghetti|penne|fusilli|noodle|macaroni/,'makaron'],[/sweet potato/,'bataty'],[/potato/,'ziemniaki'],
  [/chickpea/,'ciecierzyca'],[/green beans/,'fasolka'],[/\bbeans?\b/,'fasola'],[/lentil/,'soczewica'],[/tofu/,'tofu'],[/hummus/,'hummus'],[/broccoli/,'brokul'],[/cauliflower/,'kalafior'],[/spinach/,'szpinak'],[/tomato/,'pomidor'],[/cucumber/,'ogorek'],[/carrot/,'marchew'],[/mushroom/,'pieczarki'],[/mixed vegetables|vegetable mix/,'mieszanka warzyw'],
  [/almond/,'migdaly'],[/\bnuts?\b|cashew|walnut|hazelnut/,'orzechy'],[/seeds?\b/,'nasiona'],[/banana/,'banan'],[/apple/,'jablko'],[/orange/,'pomarancza'],[/strawberr/,'truskawki'],[/blueberr/,'borowki'],[/raspberr/,'maliny'],[/grape/,'winogrona'],[/avocado/,'awokado'],[/olive oil/,'oliwa'],[/\boil\b/,'olej'],[/\bbutter\b/,'maslo'],[/ketchup/,'ketchup'],[/mayo/,'majonez'],[/mustard/,'musztarda'],[/sauce/,'sos'],[/\bjam\b/,'dzem'],[/honey/,'miod'],
  [/canned|tinned/,'z puszki'],[/pickled/,'kiszony'],[/frozen/,'mrozony'],[/dried/,'suszony'],[/roasted|baked/,'pieczony'],[/grilled/,'z grilla'],[/fried/,'smazony'],[/cooked|boiled/,'ugotowany'],[/\braw\b|uncooked/,'surowy']];
const slowa=(L,n)=>{const s=nz(n),o=L.filter(([re])=>re.test(s)).map(x=>x[1]);return o.length?o.join(' '):n};
const memo=(M,L)=>{const m=new Map;return n=>{const k=String(n??'');if(!m.has(k))m.set(k,M.get(nz(k))||(/[ąćęłńóśźż]/i.test(k)?k:slowa(L,k)));return m.get(k)}};
export const plEx=memo(NAPL.cw,SLC),plFood=memo(NAPL.je,SLF);
export const wz=re=>({test:n=>re.test(plEx(n))}); // wzorzec na nazwę ćwiczenia pisany po polsku
