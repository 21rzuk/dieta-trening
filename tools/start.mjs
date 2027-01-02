/* Składa ui/start.js: cały kod potrzebny przy otwarciu (ui/app.js i wszystko, co importuje na górze) w jednym pliku. node tools/start.mjs [katalog repo]
   Po co: każdy moduł to osobne pytanie do sw.js i osobne oczekiwanie, a było ich 47 przy każdym otwarciu. Źródła zostają w osobnych plikach, ui/start.js nikt nie pisze ręką.
   Kiedy: tools/wersja.js robi to sam przy zmianie numeru wersji. Kto zmienia kod startu po tym, puszcza narzędzie jeszcze raz; tests/start-plik.js mówi, gdy plik jest starszy niż źródła.
   Kto go używa: index.html na serwerze i na 127.0.0.1. Na localhost (praca, testy) i w podglądach idą osobne pliki. Opis: docs/start.md, „Jeden plik startu”.
   Jak: każdy moduł zostaje w swojej funkcji z niezmienioną treścią (bez komentarzy), więc nazwy się nie zderzają. Import to zwykła stała wzięta z modułu, który policzył się wcześniej. Zmienne, które moduł zmienia (export let S), leżą na samej górze pliku i widzą je wszyscy.
   ui/app.js czeka w środku na dane (await), więc jego funkcja jest async, a reszta pliku na nią nie czeka.
   Moduły wczytywane po stuknięciu dalej piszą import {nz} from '../core/util.js?v=…', a importmap w index.html kieruje ten adres do ui/start.js. Dlatego start oddaje na końcu wszystko, czego one chcą. */
import fs from 'fs';import path from 'path';import {createRequire} from 'module';import {fileURLToPath,pathToFileURL} from 'url';
const acorn=createRequire(import.meta.url)('./acorn/acorn.js');
const kod=(s,f,c)=>{try{return acorn.parse(s,{ecmaVersion:'latest',sourceType:'module',onComment:c})}catch(e){throw Error(f+': '+e.message)}};
const nazwy=p=>p.type==='Identifier'?[p.name]:p.type==='ObjectPattern'?p.properties.flatMap(q=>nazwy(q.value||q.argument)):p.type==='ArrayPattern'?p.elements.filter(Boolean).flatMap(nazwy):p.type==='AssignmentPattern'?nazwy(p.left):nazwy(p.argument);
/* Moduły, które tylko liczą na stałych tekstach i nie zaglądają do telefonu: wykonują się tutaj, a do pliku idzie gotowy wynik. Telefon czyta go (JSON.parse) kilka razy szybciej, niż składa. */
const POLICZ=['core/wbudowane.js'];
const wynik=x=>x instanceof Map?`new Map(${wynik([...x])})`:`JSON.parse('${JSON.stringify(x).replace(/[\\'\u2028\u2029]/g,c=>c<' '||c>'~'?'\\u'+c.charCodeAt().toString(16):'\\'+c)}')`;
export async function zloz(R){const M=new Map,POL=new Map;for(const f of POLICZ)if(fs.existsSync(path.join(R,f)))POL.set(f,await import(pathToFileURL(path.join(path.resolve(R),f)).href+'?start='+fs.statSync(path.join(R,f)).mtimeMs));
  const czyt=f=>fs.readFileSync(path.join(R,f),'utf8'),cel=(f,u)=>path.posix.join(path.posix.dirname(f),u.split('?')[0]),blad=t=>{throw Error(t)};
  const wez=f=>{if(M.has(f))return M.get(f);const kom=[],s=czyt(f),t=kod(s,f,kom),m={f,s,kom,t,nr:-1,exp:new Map,zmienne:new Set};M.set(f,m); // najpierw to, co moduł importuje: w tej samej kolejności liczyłaby je przeglądarka
    for(const n of t.body){if(n.type==='ImportDeclaration')wez(cel(f,n.source.value)).nr<0&&blad(`${f} i ${n.source.value} importują się w kółko`);else if(/^Export(All|Default)/.test(n.type)||n.type==='ExportNamedDeclaration'&&n.source)blad(f+': w kodzie startu tylko export {…}, export const, let, function, class');
      else if(n.type==='ExportNamedDeclaration'){const d=n.declaration;if(!d)for(const x of n.specifiers){if(t.body.some(q=>/^(let|var)$/.test(q.kind)&&q.declarations.some(v=>nazwy(v.id).includes(x.local.name))))blad(`${f}: „${x.local.name}” się zmienia, więc export let zamiast export {…}`);m.exp.set(x.exported.name,x.local.name)}else for(const x of d.id?[d.id.name]:d.declarations.flatMap(v=>nazwy(v.id))){m.exp.set(x,x);if(d.kind==='let'||d.kind==='var')m.zmienne.add(x)}}}
    m.nr=kolej.length;kolej.push(m);return m},kolej=[];
  wez('ui/app.js');const wsp=new Map,G=[],id=(m,x)=>m.zmienne.has(x)?x:'$'+m.nr+x;
  for(const m of kolej)for(const x of m.zmienne)wsp.has(x)?blad(`„export let ${x}” jest w ${m.f} i w ${wsp.get(x)}`):wsp.set(x,m.f);
  // co biorą stąd moduły wczytywane po stuknięciu
  const chca=new Map;for(const d of['core','platform','ui'])for(const g of fs.readdirSync(path.join(R,d)).filter(g=>g.endsWith('.js'))){const f=d+'/'+g;if(M.has(f)||f==='ui/start.js')continue;
    for(const n of kod(czyt(f),f).body)if(n.source){const z=M.get(cel(f,n.source.value));if(!z)continue;if(n.type!=='ImportDeclaration'||n.specifiers.some(x=>x.type!=='ImportSpecifier'))blad(`${f}: z modułów startu tylko import {…}, a jest ${n.source.value}`);
      for(const x of n.specifiers){const i=x.imported.name,b=chca.get(i);if(!z.exp.has(i))blad(`${f} chce z ${z.f} czegoś, czego tam nie ma: ${i}`);if(b&&b!==z)blad(`„${i}” jest w ${z.f} i w ${b.f}, a części wczytywane po stuknięciu chcą obu. Zmień nazwę jednego`);chca.set(i,z)}}}
  // spisy, z których powstał policzony wynik, nie są już potrzebne, chyba że ktoś jeszcze o nie prosi
  const idzie=new Set,tak=f=>{if(idzie.has(f))return;idzie.add(f);if(!POL.has(f))for(const n of M.get(f).t.body)if(n.type==='ImportDeclaration')tak(cel(f,n.source.value))};tak('ui/app.js');for(const z of chca.values())tak(z.f);
  for(const m of kolej){if(!idzie.has(m.f))continue;
    if(POL.has(m.f)){G.push(`// ${m.f}, policzone przy składaniu\nconst ${[...m.exp.keys()].map(x=>id(m,x)+'='+wynik(POL.get(m.f)[x])).join()};\n`);continue}
    const Z=[],wez1=[],app=m.f==='ui/app.js';
    for(const c of m.kom){let a=c.start,b=c.end;while(/[ \t]/.test(m.s[a-1]))a--;if(a===0||m.s[a-1]==='\n'){while(/[ \t]/.test(m.s[b]))b++;if(m.s[b]==='\n')Z.push([a,b+1,'']);else Z.push([c.start,c.end,' '])}else Z.push([c.start,c.end,m.s.slice(c.start,c.end).includes('\n')?'\n':' '])}
    for(const n of m.t.body){if(n.type==='ImportDeclaration'){const z=M.get(cel(m.f,n.source.value));Z.push([n.start,n.end,'']);
        for(const x of n.specifiers)if(x.type==='ImportNamespaceSpecifier')wez1.push(`${x.local.name}={${[...z.exp.keys()].map(k=>z.zmienne.has(k)?`get ${k}(){return ${k}}`:`${k}:${id(z,k)}`).join()}}`);
          else{if(x.type!=='ImportSpecifier'||!z.exp.has(x.imported.name))blad(`${m.f} chce z ${z.f} czegoś, czego tam nie ma: ${x.local.name}`);if(z.zmienne.has(x.imported.name))x.local.name===x.imported.name||blad(`${m.f}: „${x.imported.name}” się zmienia, więc trzeba je brać pod tą samą nazwą`);else wez1.push(x.local.name+'='+id(z,x.imported.name))}}
      else if(n.type==='ExportNamedDeclaration'){const d=n.declaration;if(!d)Z.push([n.start,n.end,'']);else if(d.kind==='let'||d.kind==='var'){if(d.declarations.some(v=>v.id.type!=='Identifier'))blad(m.f+': export let tylko z jedną nazwą naraz');Z.push([n.start,d.declarations[0].start,''])}else Z.push([n.start,d.start,''])}}
    Z.sort((a,b)=>a[0]-b[0]);let o='',k=0;for(const[a,b,x]of Z)if(a>=k){o+=m.s.slice(k,a)+x;k=b}o=(o+m.s.slice(k)).trim();
    const stale=[...m.exp].filter(([x])=>!m.zmienne.has(x));
    G.push(`// ${m.f}\n`+(stale.length?`let ${stale.map(([x])=>id(m,x)).join()};\n`:'')+(app?'(async()=>{':'(()=>{')+(wez1.length?`const ${wez1.join()};\n`:'')+o+`\n${stale.map(([x,l])=>id(m,x)+'='+l).join()}})();\n`)}
  const v=(M.get('ui/app.js').s.match(/const VER='([\d.]+)'/)||[])[1],w=`/* Plik złożony przez tools/start.mjs z ${kolej.length} modułów. Nie zmieniać ręką: zmiany robi się w źródłach. */\nconst START='${v}';\nlet ${[...wsp.keys()].join()};\n`+G.join('')+`export{START,${[...chca].sort().map(([x,z])=>z.zmienne.has(x)?x:id(z,x)+' as '+x).join()}};\n`;
  kod(w,'ui/start.js');return{kod:w,moduly:kolej.map(m=>m.f)}}
if(process.argv[3]==='--sprawdz'){const R=process.argv[2];if(fs.readFileSync(path.join(R,'ui/start.js'),'utf8')!==(await zloz(R)).kod){console.log('ui/start.js jest starszy niż źródła');process.exit(1)}console.log('aktualny')}
else if(process.argv[1]&&import.meta.url===pathToFileURL(fs.realpathSync(process.argv[1])).href){const R=process.argv[2]||path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),{kod:w,moduly}=await zloz(R);fs.writeFileSync(path.join(R,'ui/start.js'),w);console.log(`ui/start.js: ${moduly.length} modułów, ${Math.round(Buffer.byteLength(w)/1024)} KB`)}
