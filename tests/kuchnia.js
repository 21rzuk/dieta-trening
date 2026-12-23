// Gotowanie głosem (core/kuchnia.js): czyja porcja, sucha i ugotowana, notatki ze skrótu. Bez przeglądarki. Uruchom: node tests/kuchnia.js [-v]
const fs=require('fs'),V=(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+'?v='+V);
let fails=0;const ok=(c,m)=>{if(!c||process.argv[2]==='-v'||!m.startsWith('  '))console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};globalThis.localStorage={getItem(){return null},setItem(){}};
(async()=>{const{bezNazwy,garnek,podziel,potoczne,surowe,notatki,saNotatki}=await I('kuchnia.js'),{zdanie,kandydaci}=await I('zdanie.js'),{BASE,unitsOf}=await I('foods.js'),{nz}=await I('util.js'),KA=kandydaci(BASE,unitsOf);
let n=0,dobre=0;for(const l of fs.readFileSync(__dirname+'/kuchnia.txt','utf8').split('\n')){if(!l.trim()||l[0]==='#')continue;n++;const[q,r]=l.split(' => '),[nm,w]=r.split(' | '),g=garnek(potoczne(q)),L=g?podziel(bezNazwy(zdanie(g.txt,KA)).map(x=>surowe(x,BASE)),g.na,g.moje):[],W=w.split('; ').map(x=>{const m=x.match(/^(.*) (\S+) (\S+)$/);return[new RegExp(m[1]),+m[2],+m[3]]}),
  d=g&&g.na+'/'+g.moje===nm&&L.length===W.length&&W.every(([re,a,b])=>L.some(x=>!x.brak&&re.test(nz(x.name))&&x.g>=a&&x.g<=b));if(d)dobre++;ok(d,`  ${q}\n         ${g?g.na+'/'+g.moje+' „'+g.txt+'”':'null'}: ${L.map(x=>x.brak?'BRAK '+x.txt:x.name+' '+x.g).join(', ')}`)}
ok(dobre===n,`zdania z kuchni: ${dobre} z ${n}`);
let z=0;for(const q of['pizza na dwie osoby','kawa i banan','zjadłem jedną porcję lodów','200 g kurczaka i ryż','dwie kanapki z serem','sushi na dwie osoby','sałatka dla dwojga','ryż na mleku','zjadłem pół pizzy','jajka na miękko, dwie kromki chleba','dwa kotlety, ziemniaki','placki dla dzieci i kawa'])if(!garnek(q))z++;else if(!/osob|dwoj/.test(q))ok(false,'  zwykły wpis wzięty za garnek: '+q);
ok(z>=9,'zwykłe wpisy nie są garnkiem');
const T='2026-12-23 08:05 dwie kromki chleba z serem\n2026-12-23 17:40 dwa filety cztery bułki\n2026-12-23 17:52 na cztery osoby\n2026-12-23 21:30 garść orzechów\n',N=notatki(T);
ok(N.map(x=>x.m+' '+x.txt).join(' | ')==='0 dwie kromki chleba z serem | 2 dwa filety cztery bułki, na cztery osoby | 2 garść orzechów','notatki: '+N.map(x=>x.m+' '+x.txt).join(' | '));
ok(notatki(T.replace(/\n/g,'')).length===3,'bez końców wierszy (wklejone w pole) to samo');ok(notatki(T,N[1].ts).length===1&&notatki(T,N[2].ts).length===0,'drugi raz ta sama notatka nie wchodzi');
{const M=notatki('2026-12-23 17:40 ryż\n2026-12-23 17:50 ława 5x8\n2026-12-23 17:55 dwa filety','','',t=>/ława/.test(t));ok(M.map(x=>x.t?'T '+x.txt:x.txt).join('|')==='ryż, dwa filety|T ława 5x8','notatka o treningu stoi osobno')}
ok(!saNotatki('kawa 12:30 i banan')&&saNotatki(T)&&notatki('2026-13-40 25:99 kawa').length===0&&notatki('2026-12-25 10:00 kawa','','2026-12-23').length===0,'zwykły tekst i zła data to nie notatki');
ok(potoczne('dwa filety cztery bułki')==='dwa piersi z kurczaka cztery bułki'&&['filet z dorsza','filet rybny','filety śledziowe','dwa filety łososia'].every(x=>potoczne(x)===x),'filet bez dopisku to kurczak');
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
