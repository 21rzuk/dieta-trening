/* Reguła, która zaczyna pracę dopiero, gdy w tekście jest choć jedno z jej słów.
   Szlif ma setki reguł na zdania („nie dojadłem”, „do wczoraj piłam”, „pół na pół”), a jedno zdanie dotyczy kilku. Przeglądarka układa wzór przy pierwszym użyciu, także wtedy, gdy nie ma czego znaleźć,
   i to było prawie całe opóźnienie pierwszego zdania. WZ(/wzór/giu) albo WZ('wzór','giu') działa w replace, match, matchAll, search, test i exec jak zwykły wzór, tylko najpierw patrzy, czy słowa są w tekście.
   Słowa bierze sam z wzoru (slowa): z „nie (?:doj|zj)ad[łl]” robi „nie dojadł”, „nie dojadl”, „nie zjadł”, „nie zjadl”. Gdy nie da się ich ustalić, reguła pracuje zawsze.
   Do wzorów na całe zdanie. Do pojedynczych słów zwykły wzór jest szybszy. Test: tests/wzor.js, liczby: docs/start.md, „Pierwsze zdanie”. */
const PUSTY=[''],ILE=24; // więcej możliwych słów naraz nie ma sensu: sprawdzanie ich kosztuje więcej niż wzór
const najkr=L=>{let m=99;for(const x of L)if(x.length<m)m=x.length;return m},ocena=L=>L?Math.min(najkr(L),5)*100-L.length:-1,lepsze=(a,b)=>!b||a&&ocena(a)>=ocena(b)?a:b,bezPow=L=>L.length<2?L:[...new Set(L)];
const LITERY=/[a-z\d]/i,ZNAK=/[\\[()|]/g,KLASA=/(?:[^\]\\]|\\[^])*\]/y,wsz=(L,ile)=>{const s=new Set;for(const x of L){if(!x)return null;for(const y of x)s.add(y)}return s.size>ile?null:[...s]};
/* Lista słów, z których choć jedno musi być w tekście (małymi literami), albo null. Każdy kawałek wzoru oddaje e: wszystkie teksty, które pasują dokładnie, gdy jest ich mało, i w: słowa, bez których nie pasuje. */
export function slowa(z){z=z.toLowerCase()===z?z:z.replace(/\\?[^\\]/g,c=>c[0]==='\\'?c:c.toLowerCase());let p=0;
  const kon=(od,kreska)=>{let g=0;for(ZNAK.lastIndex=od;ZNAK.test(z);){const k=ZNAK.lastIndex,c=z[k-1];if(c==='\\')ZNAK.lastIndex=k+1;else if(c==='['){KLASA.lastIndex=k;KLASA.test(z);ZNAK.lastIndex=KLASA.lastIndex}else if(c==='(')g++;else if(c===')'){if(!g--)return k-1}else if(!g&&kreska)return k-1}return z.length}, // gdzie kończy się ten nawias albo ta gałąź
  albo=()=>{let s=ciag();if(z[p]!=='|')return s;const E=[s.e],W=[s.w];while(z[p]==='|'){p++;s=ciag();E.push(s.e);W.push(s.w)}return{e:wsz(E,120),w:wsz(W,120)}},
  ciag=()=>{let e=[''],w=null,caly=true;const koniec=()=>{if(najkr(e)>0)w=lepsze(w,e)};
    for(;p<z.length;){const c=z[p];if(c==='|'||c===')')break;if(w&&w.length<9&&najkr(w)>3){p=kon(p,1);return{e:null,w}} // dość wyraźne słowo już jest, reszta ciągu niczego nie zmieni
      const n=c==='('?nawias():c==='['?klasa():c==='\\'?uk():{e:c==='^'||c==='$'?PUSTY:c==='.'?null:[c],w:null};if(c!=='('&&c!=='['&&c!=='\\')p++;
      const q=z[p];if(q==='*'||q==='+'||q==='?'||q==='{'&&/^\{\d/.test(z.slice(p,p+2))){let od=q==='+'?1:0;if(q==='{'){od=parseInt(z.slice(p+1));p=z.indexOf('}',p)}p++;if(z[p]==='?')p++;if(q==='?'){n.e=n.e&&['',...n.e];n.w=null}else{n.w=od?lepsze(n.w,n.e&&najkr(n.e)>0?n.e:null):null;n.e=null}}
      if(n.w)w=lepsze(w,n.w);const N=n.e;
      if(N&&N.length===1){if(N[0])for(let k=0;k<e.length;k++)e[k]+=N[0]}else if(N&&e.length*N.length<=ILE){const o=[];for(const a of e)for(const b of N)o.push(a+b);e=bezPow(o)}
      else{koniec();caly=false;e=N&&N.length<=ILE?N.slice():['']}}
    koniec();return{e:caly?e:null,w}},
  nawias=()=>{const k=kon(p+1),q=z[k+1];if(q==='*'||q==='?'&&k-p>30||q==='{'&&z[k+2]==='0'){p=k+1;return{e:null,w:null}} // może go nie być, więc nic nie mówi
    p++;if(z[p]!=='?'){const n=albo();p++;return n}const a=z[p+1],b=z[p+2];if(a===':'){p+=2;const n=albo();p++;return n}
    if(a==='!'||a==='<'){if(a==='<'&&b!=='='&&b!=='!'){p=z.indexOf('>',p)+1;const n=albo();p++;return n}p=k+1;return{e:PUSTY,w:null}}
    p+=2;const n=albo();p++;return{e:PUSTY,w:lepsze(n.w,n.e&&najkr(n.e)>0?n.e:null)}},
  klasa=()=>{let L=[];if(z[++p]==='^'){L=null;p++}for(;z[p]!==']';)if(z[p]==='\\'){const d=z[p+1];p+=2;if(LITERY.test(d)){L=null;if(z[p]==='{')p=z.indexOf('}',p)+1}else L&&L.push(d)}else if(z[p+1]==='-'&&z[p+2]!==']'){L=null;p+=3}else{L&&L.push(z[p]);p++}
    p++;return{e:L,w:null}},
  uk=()=>{const d=z[p+1];p+=2;if(d==='b')return{e:PUSTY,w:null};if(!LITERY.test(d))return{e:[d],w:null};if(d==='n')return{e:['\n'],w:null};
    if(d==='u'&&z[p]!=='{'||d==='x'){const k=d==='u'?4:2,x=String.fromCharCode(parseInt(z.slice(p,p+k),16)).toLowerCase();p+=k;return{e:[x],w:null}}
    if(z[p]==='{'&&(d==='p'||d==='P'||d==='u'))p=z.indexOf('}',p)+1;else if(d==='k')p=z.indexOf('>',p)+1;else if(d<='9')while(z[p]>='0'&&z[p]<='9')p++;return{e:null,w:null}};
  const g=albo();return p<z.length||!g.w?null:g.w}
let tekst='',male='';
class Wzor{constructor(z,f,re){this.source=z;this.flags=f;this.re=re;this.s=undefined}
  get w(){return this.re||(this.re=new RegExp(this.source,this.flags))}
  ma(t){if(this.s===undefined)this.s=slowa(this.source);if(!this.s)return true;if(t!==tekst){tekst=t;male=t.toLowerCase()}for(const x of this.s)if(male.includes(x))return true;return false}
  exec(t){t=String(t);if(this.ma(t))return this.w.exec(t);if(this.re)this.re.lastIndex=0;return null}
  test(t){return this.exec(t)!==null}
  get lastIndex(){return this.w.lastIndex}set lastIndex(n){this.w.lastIndex=n}
  [Symbol.replace](t,na){return this.ma(t)?t.replace(this.w,na):t}
  [Symbol.match](t){return this.ma(t)?t.match(this.w):null}
  [Symbol.matchAll](t){return this.ma(t)?t.matchAll(this.w):[].values()}
  [Symbol.split](t,n){return this.ma(t)?t.split(this.w,n):[t]}
  [Symbol.search](t){return this.ma(t)?t.search(this.w):-1}}
const M={}; // ten sam wzór to ta sama reguła, także gdy składa się go w środku funkcji; jak nowy wzór zaczyna wtedy szukać od początku
export const WZ=(z,f='')=>{let re;if(typeof z!=='string'){re=z;f=z.flags;z=z.source}const m=M[f]||(M[f]=new Map);let w=m.get(z);if(!w)m.set(z,w=new Wzor(z,f,re));else if(w.re)w.re.lastIndex=0;return w};
export const wszystkieWz=()=>Object.values(M).flatMap(m=>[...m.values()]); // dla testu
