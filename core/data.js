/* Data w notatce: „Push 28.12”, „28.12.2026 owsianka”, „2026-12-28”, „pon. 28 grudnia”. Mówi, którego dnia to było. Bez DOM.
   Dawniej „28.12” bywało serią 28 kg na 12, rok gramami owsianki, a wszystko trafiało do dzisiaj.
   zDatami(tekst, {trening, dzis}) zamienia datę (z dniem tygodnia obok) na jeden znak, który niesie liczbę dni od dzisiaj; ZNAK go znajduje, dniOd czyta. Znak nie jest literą ani cyfrą, więc reszta czytnika go nie widzi. */
export const ZNAK=/[\ue600-\uefff]/g,dniOd=z=>z.charCodeAt(0)-0xef00;
const MC=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'],bezO=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),MCB=MC.map(bezO);
// za datą nie stoi miara ani dalszy ciąg liczby: „1.05 l”, „10.12 km”, „22.10x5” to nie daty
const JEDN='(?!\\d|[.,:/-]\\d|\\s*(?:%|×|(?:kg|g|gr|gram[a-zà-ỹ]*|dag|dkg|ml|l|litr[a-zà-ỹ]*|szt[a-zà-ỹ]*|zł|km|m|min[a-zà-ỹ]*|h|godz[a-zà-ỹ]*|sek[a-zà-ỹ]*|x|razy|na|kcal|powt[a-zà-ỹ]*|seri[aei])(?![a-zà-ỹ])))',R='(?: ?r(?:oku|[.])?(?![a-zà-ỹ]))?';
const DATA=new RegExp('(?:(20\\d\\d)-(\\d\\d?)-(\\d\\d?)|(\\d\\d?)([./-])(\\d\\d?)\\5(20\\d\\d|\\d\\d)'+R+'|(\\d\\d?)([./])(0[1-9]|1[0-2])|(\\d\\d?)[. ]+('+MC.join('|')+'|'+MCB.join('|')+')(?![a-zà-ỹ])(?: (20\\d\\d)'+R+')?)[.]?'+JEDN,'giu');
const TYG='(?:poniedzia|wtor|środ|śród|srod|czwart|piąt|piat|sobot|niedziel)[a-zà-ỹ]*|(?:pon|wt|śr|sr|czw|pt|sob|ndz?|niedz)(?![a-zà-ỹ])',
  TYG0=new RegExp('(^|[^a-zà-ỹ])(?:(?:we?|na) +)?\\(?(?:'+TYG+')[.,)]* *$','iu'),TYG1=new RegExp('^[ ,]*\\(?(?:'+TYG+')[.)]*','iu');
// słowa, które mogą stać przed samą datą w nagłówku
const NAD='we?|ze?|na|dnia|dzień|dzien|data|wczoraj|przedwczoraj|dziś|dzisiaj|jedzenie|dieta|jadłospis|menu|posiłki|dziennik|jadł[ae]m|zjadł[ae]m|co',NAT=NAD+'|trening|sesja|siłownia|siłka|push|pull|legs?|upper|lower|fbw|full|body|góra|dół|nogi|klata|klatka|plecy|barki|ręce|[a-d]',
  przed=(n,r)=>new RegExp('(?:^|[\\n,;(])\\s*(?:(?:'+n+')[\\s:,.(–-]+)*'+r+'$','iu'),PJ=przed(NAD,''),PT=przed(NAT,''),TYLKO=new RegExp('^[\\s:.,)(–-]*(?:(?:'+NAT+')[\\s:.,)(–-]*)*$','iu');
const TOK=/(?:^|[\n,;])\s*([01]?\d|2[0-3])([.:])([0-5]\d)(?!\d)/g;
// [{a, b, dz}]: gdzie stoi data (z dniem tygodnia obok) i ile to dni od dziś; dz: null, gdy datę trzeba tylko zdjąć ze zdania
export function daty(t,{trening=0,dzis=new Date}={}){const D0=new Date(dzis.getFullYear(),dzis.getMonth(),dzis.getDate()),T=[...t.matchAll(TOK)].map(m=>({a:m.index+m[0].search(/\d/),v:+m[1]*60+ +m[3],s:m[2],m:m[3]})),O=[];let od=0;
  const dni=(d,m,r)=>{const q=new Date(r,m-1,d);return q.getMonth()===m-1&&q.getDate()===d?Math.round((q-D0)/864e5):null},
    // bez roku: najbliższy taki dzień, a trening zawsze miniony
    ile=(d,m,r)=>{if(r)return dni(d,m,r<100?2000+r:r);const y=D0.getFullYear(),L=[y,y-1,y+1].map(y=>dni(d,m,y)).filter(x=>x!==null&&x<=(trening?0:60));return L.length?L.reduce((a,b)=>Math.abs(b)<Math.abs(a)?b:a):null};
  for(const m of t.matchAll(DATA)){if(m.index<od||/[\d.,:/-]/.test(t[m.index-1]||' ')&&/\d/.test(t[m.index-2]||''))continue;
    const a=m.index,b=a+m[0].length,w=t.slice(t.lastIndexOf('\n',a-1)+1,a).replace(TYG0,'$1'),po=t.slice(b).split('\n')[0].replace(TYG1,''),rok=+(m[1]||m[7]||m[13]||0),d=+(m[3]||m[4]||m[8]||m[11]),mc=m[12]?(MC.indexOf(m[12].toLowerCase())+1||MCB.indexOf(bezO(m[12]))+1):+(m[2]||m[6]||m[10]);
    const pewna=rok||m[12],dz=ile(d,mc,rok),sam=TYLKO.test(w)&&TYLKO.test(po),mam=dz=>{O.push(dz===null?{a,b,dz}:{a:od+t.slice(od,a).replace(TYG0,'$1').length,b:t.length-t.slice(b).replace(TYG1,'').length,dz});od=O[O.length-1].b};
    if(dz===null)continue;
    if(trening?/\d/.test(w)||w.length>25||!pewna&&d<24&&!PT.test(w):!pewna&&(!PJ.test(t.slice(0,a).replace(TYG0,'$1'))&&!(d>23&&!po.trim())||m[9]==='/'&&d<mc&&!sam))continue;
    // „8.30 kawa, 12.10 obiad” to godziny: obok jest inna, o innych minutach i we właściwej kolejności
    const h=!pewna&&d<24&&m[9]==='.'&&(T.some(x=>x.a!==a&&x.m!==m[10]&&(x.s==='.'||!sam)&&(x.a<a?x.v<d*60+mc:x.v>d*60+mc))||!trening&&d>4&&/[05]$/.test(m[10])&&/[A-Za-zÀ-ÖØ-ỹ]/u.test(po));
    if(h||dz>(trening?0:pewna?60:14)||dz<(pewna?-2200:trening||sam||d>23?-180:-31)){if(pewna||trening&&sam)mam(null);continue} // rok bez sensownego dnia też nie może zostać gramami
    mam(dz)}
  return O}
export function zDatami(t,o){let s='',od=0;for(const x of daty(t,o)){s+=t.slice(od,x.a)+(x.dz===null?' ':String.fromCharCode(0xef00+x.dz));od=x.b}return od?s+t.slice(od):t}
