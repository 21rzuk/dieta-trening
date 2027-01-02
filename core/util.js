/* Rdzeń: liczby, daty i drobne pomocnicze. Bez DOM i bez localStorage, więc działa też w Node (testy) i w każdej powłoce. */
for(const P of[Array.prototype,String.prototype])P.at||Object.defineProperty(P,'at',{configurable:true,writable:true,value(i){i=Math.trunc(i)||0;return this[i<0?i+this.length:i]}}); // iPhone sprzed iOS 15.4 nie zna .at()
export const r=x=>Math.round(x||0), r1=x=>Math.round((x||0)*10)/10, d1=x=>String(r1(x)).replace('.',','), num=v=>{if(typeof v==='number')return isFinite(v)?v:0;if(typeof v!=='string')v=String(v??'');const n=parseFloat(v.indexOf(',')<0?v:v.replace(',','.'));return isFinite(n)?n:0};
export const tys=n=>n<1e4?String(n):String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0'); // 12 345 jak w toLocaleString('pl'), które za pierwszym razem trwa 9 ms
// Tekst z pola, którego nie wolno zapisać jako liczby: minus, litery, dwa przecinki albo więcej niż max. Puste pole jest w porządku.
export const badNum=(v,max)=>{const s=String(v??'').trim();return s!==''&&!(/^(\d+([.,]\d*)?|[.,]\d+)$/.test(s)&&num(s)<=max)};
export const pl=(n,a,b,c)=>n+' '+(n===1?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c);
/* Wynik funkcji tekst → coś zostaje w pamięci: te same nazwy i słowa wracają tysiące razy. Długie teksty (notatki, cała lista produktów) liczą się za każdym razem. */
export const zPamiecia=(f,ile=8000,M=new Map)=>s=>{if(typeof s==='string'&&s.length>160)return f(s);let x=M.get(s);if(x===undefined){x=f(s);if(M.size>=ile)M.clear();M.set(s,x)}return x};
export const nzCaly=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0142/g,'l');const NZ=new Map;export const nz=zPamiecia(nzCaly,8000,NZ);
/* Wiele nazw naraz: jeden długi tekst przechodzi przez przeglądarkę raz, zamiast dwa tysiące razy po kilkanaście liter. nz() zna je potem od ręki. */
export const nzWiele=L=>{const N=nzCaly(L.join('\n')).split('\n');for(let i=0;i<L.length;i++)NZ.set(L[i],N[i]);return N};
/* Tekst wklejony z Notatek, ze strony albo z wiadomości: twarda spacja to zwykła spacja, znaki bez szerokości znikają, a „ą” złożone z dwóch znaków (tak kopiuje Mac) to jedna litera, a długa pauza (iPhone robi ją z dwóch myślników) to zwykła półpauza.
   czyste() zdejmuje też tabulator i obrazek przy słowach („pizza 🍕”). */
export const bezSmieci=s=>String(s??'').normalize('NFC').replace(/[\u00a0\u2000-\u200a\u202f\u205f\u3000]/g,' ').replace(/[\u2012\u2014\u2015\u2212]/g,'–').replace(/[\u00ad\u200b\u200c\u2060\ufeff]/g,'');
const OBRAZKI=/[\p{Extended_Pictographic}\u{1f1e6}-\u{1f1ff}\u{1f3fb}-\u{1f3ff}\ufe0f\u200d\u20e3]+/gu;
export const czyste=s=>{const t=bezSmieci(s).replace(/\t/g,' ');if(!/[A-Za-zÀ-ÖØ-ỹ]/u.test(t))return t;const o=t.replace(OBRAZKI,' ');return/\p{Ll}/u.test(o)||(o.match(/[A-Za-zÀ-ÖØ-ỹ]{3,}/gu)||[]).length<2?o:o.toLowerCase()}; // same wielkie litery (menu, naciśnięty Caps Lock) czytają się jak małe
/* Lista z numerami: „1. ”, „2. ”, „3) ” liczą po kolei, więc to numery wierszy, a nie ilości. Bez tego „1. przysiad 4x6 95⏎2. wiosło 3x8 70” miało przy każdym ćwiczeniu dodatkową serię, a „1) 2 jajka” dawało półtora jajka.
   przed: znak, przed którym numer ma zniknąć. Numeracja może zacząć się od nowa przy następnym ćwiczeniu albo posiłku. */
export const bezNumerow=(t,przed=/\S/)=>{let n=0,ile=0;const o=t.replace(/(^|\n|[,;] )([^\S\n]*)(\d{1,2})[.)][^\S\n]+(?=(\S))/g,(c,a,s,k,z)=>{if(+k!==n+1&&+k!==1)return c;n=+k;ile++;return przed.test(z)?a+s:c});return ile>1?o:t};
/* Wartość liczona dopiero, gdy ktoś o nią zapyta, i tylko raz: const X=raz(()=>…), potem X(). Dla spisów, których nie potrzebuje pierwszy ekran. */
export const raz=f=>{let x;return()=>x===undefined?x=f():x};
/* Kolejność alfabetyczna jak localeCompare('pl'), które za pierwszym razem trwa 6 ms: odstępy i znaki, cyfry, litery; wielkość liter dopiero przy remisie */
const ABC='aąbcćdeęfghijklłmnńoópqrsśtuvwxyzźż',litera=z=>{const i=ABC.indexOf(z);return i<0?z>='0'&&z<='9'?+z+100:z<'\x7f'?' _-,;:!?.\'"()[]{}@*/\\&#%`^+<=>|~$'.indexOf(z):(k=>k<0?300+z.charCodeAt(0):k+200)(ABC.indexOf(z.normalize('NFD')[0])):i+200};
export const abc=(a,b)=>{const x=a.toLowerCase(),y=b.toLowerCase(),n=Math.min(x.length,y.length);for(let i=0;i<n;i++)if(x[i]!==y[i]){const d=litera(x[i])-litera(y[i]);if(d)return d}return x.length-y.length||(a===b?0:a>b?-1:1)};
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
export const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
export const today=()=>dk(new Date()), pd=k=>new Date(+k.slice(0,4),k.slice(5,7)-1,+k.slice(8));
export const shift=(k,n)=>{const d=pd(k);d.setDate(d.getDate()+n);return dk(d)};
export const DN=['niedziela','poniedziałek','wtorek','środa','czwartek','piątek','sobota'],MN=['sty','lut','mar','kwi','maj','cze','lip','sie','wrz','paź','lis','gru'];
export const dlabel=k=>k===today()?'Dziś':k===shift(today(),-1)?'Wczoraj':k===shift(today(),1)?'Jutro':DN[pd(k).getDay()];
export const dshort=k=>{const d=pd(k);return d.getDate()+' '+MN[d.getMonth()]};
export const MND=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'],dlugo=k=>{const d=pd(k);return d.getDate()+' '+MND[d.getMonth()]}; // w podpisach dla czytnika ekranu: „sty” przeczytałby po literach
export const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
export const e1=(w,rp)=>w*(1+rp/30);
export const mala=zPamiecia(s=>s.trim().toLowerCase());
export const same=(a,b)=>a===b||mala(a)===mala(b);
export const ago=t=>{const d=new Date(t),hm=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0');return(dk(d)===today()?'dziś':dshort(dk(d)))+' o '+hm};
export const monday=()=>shift(today(),-((new Date().getDay()+6)%7));
export const yr=a=>{const f=a[0],l=a[a.length-1];if(f&&l&&f.k&&l.k&&f.k.slice(0,4)!==l.k.slice(0,4)){f.x+=' '+f.k.slice(0,4);l.x+=' '+l.k.slice(0,4)}return a}; // rok na osi, gdy wykres obejmuje dwa lata
export const nb=t=>t.replace(/(\d) (?=(kg|g|ml|l|szt)\b)/g,'$1\u00a0'); // liczba nie odrywa się od jednostki
