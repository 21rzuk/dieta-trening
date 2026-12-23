/* Twoja kawa: kto raz powie „kawa z mlekiem i łyżeczką cukru”, temu samo „kawa” dopisuje cukier osobnym wierszem. Bierze się to tylko z tego, co ktoś sam powiedział, nigdy z domysłu.
   Samo mleko siedzi w nazwie („Kawa z mlekiem”) i pamięta je historia. Zapis: S.settings.np {k: kawa, h: herbata: [[nazwa, g na kubek, kcal, białko, tłuszcz, węgle]…]}. Bez DOM. */
import {nz} from './util.js?v=1.44.1';
const RODZ=[['k',/^kawa/],['h',/^herbata(?! mroz)/]],DOD=/^(cukier|miod|syrop|smietank|mleko|napoj (owsian|sojow|migdal|kokos|ryzow))/,BIALE=/^(smietank|mleko|napoj)/,BEZ=/(^|[^a-z])(bez (cukru|miodu|niczego|dodatkow)|nieslodzon[a-z]*|gorzk[a-z]*)/;
const rodz=x=>x.brak||x.kc?0:(RODZ.find(r=>r[1].test(nz(x.name)))||[])[0],kubki=x=>x.n>1&&x.n%1===0?x.n:1,r1=v=>Math.round(v*10)/10;
// dodatki tuż za napojem: cukier zawsze, reszta tylko, gdy ktoś powiedział „z miodem”, a nie „kawa, mleko”
const dodatki=(L,i)=>{const o=[];for(let j=i+1;j<L.length&&!L[j].brak&&!L[j].dop;j++){const n=nz(L[j].name);if(!DOD.test(n)||!(L[j].ob==='z'||/^cukier/.test(n)||/em$/.test(nz(L[j].txt))))break;o.push(L[j])}return o};
export function dodaj(L,zdanie,moje){const t=nz(zdanie),o=[];
  L.forEach((x,i)=>{const k=!x.i&&rodz(x),s=nz(x.txt);if(/^mleko/.test(nz(x.name))&&/^mlekiem$/.test(s)&&!x.il&&L.slice(0,i).some(y=>rodz(y)==='k'))x={...x,g:Math.min(x.g,60)}; // „kawa z cukrem i mlekiem”: mleko do kawy, a nie szklanka
    o.push(x);const m=k&&moje&&moje[k];if(!m||!m.length||BEZ.test(t)||/ ze? /.test(' '+s)||/cukrem|miodem/.test(nz(x.name))&&!/ ze? /.test(s)||dodatki(L,i).length)return;
    for(const[name,g,kcal,p,f,c]of m)if(!(BIALE.test(nz(name))&&/czarn/.test(s)))o.push({name,g:r1(g*kubki(x)),kcal,p,f,c,n:1,jed:'',txt:'',sure:true,inne:[],il:false,dop:{r:k,na:kubki(x),co:name},...x.k?{k:x.k}:{},...x.meal===undefined?{}:{meal:x.meal},...x.q===undefined?{}:{q:x.q}})});
  return o}
// po „Dodaj”: to, co ktoś powiedział teraz, jest na następny raz; „bez cukru” kasuje. Zwraca ten sam obiekt, gdy nic nowego
export function naucz(L,zdanie,moje){let o=moje;const t=nz(zdanie);
  L.forEach((x,i)=>{const k=rodz(x);if(!k||x.gr)return;const d=dodatki(L,i);if(d.length)o={...o,[k]:d.map(y=>[y.name,r1(y.g/kubki(x)),y.kcal,y.p,y.f,y.c])};else if(BEZ.test(t)&&o&&o[k]){o={...o};delete o[k]}});
  for(const x of L)if(x.dop&&x.dop.co&&x.gp)o=zmien(o,x.dop,x.g);
  return o}
// zmiana ilości palcem albo krzyżyk (0)
export const zmien=(moje,dop,g)=>{const o={...moje},m=(o[dop.r]||[]).flatMap(y=>y[0]!==dop.co?[y]:g>0?[[y[0],r1(g/dop.na),...y.slice(2)]]:[]);if(m.length)o[dop.r]=m;else delete o[dop.r];return o};
