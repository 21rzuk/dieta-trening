// „Jak to zrobić” (core/jak-cwiczenie.js): każde ćwiczenie z katalogu ma opis, żaden nie jest za długi i każdy jest napisany tak samo. Bez przeglądarki: node tests/jak-cwiczenie.js
const fs=require('fs'),R=__dirname+'/../';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{
const VER=(fs.readFileSync(R+'ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+'?v='+VER);
const {CW}=await I('cwiczenia.js'),{JAK,jak}=await I('jak-cwiczenie.js'),L=[...JAK],zle=f=>L.filter(([n,x])=>f(x,n)).map(([n])=>n).join(', '),po=(t,f)=>{const z=zle(f);ok(!z,t+(z?': '+z:''))};
const brak=CW.filter(n=>!JAK.has(n)),nad=L.map(x=>x[0]).filter(n=>!CW.includes(n));
ok(!brak.length&&L.length===CW.length,`opis ma ${CW.length-brak.length} z ${CW.length} ćwiczeń${brak.length?', brakuje: '+brak.join(', '):''}`);ok(!nad.length,'żaden opis nie jest do ćwiczenia spoza katalogu '+nad.join(', '));
const surowe=fs.readFileSync(R+'core/jak-cwiczenie.js','utf8').split('`')[1].trim().split('\n');ok(surowe.length===L.length,`każde ćwiczenie opisane raz (${surowe.length} wierszy)`);
ok(L.every(([n],i)=>n===CW[i]),'kolejność jak w katalogu');
po('trzy części: ustawienie, ruch, błąd',x=>x.length!==3||x.some(z=>!z||z!==z.trim()));
po('część ma najwyżej 100 znaków (bez „Potem druga strona.”), cały opis z etykietą błędu 230',x=>x.some(z=>z.replace(' Potem druga strona.','').length>100)||x.slice(0,2).join(' ').length+(' Częsty błąd: '+x[2]).length>230);
po('ustawienie i ruch to pełne zdania',x=>x.slice(0,2).some(z=>!/^[A-ZĄĆĘŁŃÓŚŹŻ].*\.$/.test(z)));
po('błąd zaczyna się małą literą i nie ma kropki, bo stoi po „Częsty błąd:”',x=>!/^[a-ząćęłńóśźż].*[^.]$/.test(x[2]));
po('bez form męskich i żeńskich i bez pauz',x=>/\p{L}+(łeś|łaś|łbyś|łabyś)(?!\p{L})|powinien|powinna|gotowy|gotowa|[—;!]/u.test(x.join(' ')));
po('bez porad zdrowotnych',x=>/kontuzj|uraz|ból|boli|zdrow|lekarz|fizjo|kręgosłup|bezpiecz/i.test(x.join(' ')));
po('w nawiasach i skrótach nic się nie chowa',x=>/[()]|np\.|itd|itp|tzw/.test(x.join(' ')));
ok(/ Potem druga strona\.$/.test(jak('Wiosłowanie hantlem')[1])&&!/druga strona/.test(jak('Plank')[1]),'ćwiczenie na jedną stronę mówi, że jest i druga');
ok(jak(' Plank ')===JAK.get('Plank')&&jak('Moje własne ćwiczenie')===null&&jak('')===null&&jak()===null,'własne ćwiczenie nie dostaje cudzego opisu');
const stat=fs.readdirSync(R+'ui').filter(f=>/(^|\n)\s*(import|export)[^;(]*from\s*'[^']*jak-cwiczenie\.js/.test(fs.readFileSync(R+'ui/'+f,'utf8')));ok(!stat.includes('app.js'),'plik nie wczytuje się przy otwarciu');
console.log(fails?`${fails} FAILED`:'Wszystko OK');process.exit(fails?1:0)})();
