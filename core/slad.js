/* Ślady: telefon sam zapisuje zdarzenia (płatność, wejście na siłownię, przyłożenie do naklejki), a Szlif układa z nich dzień. Bez DOM i bez sieci.
   Automatyzacje iPhone'a dopisują do notatki „Ślady” datę i to, co się stało. Notatka dzieli się po datach, a nie po wierszach, bo schowek potrafi zgubić końce wierszy. Zapis od daty do daty to:
     Sklep 12 14,98 zł     (data, sprzedawca, kwota; każda zmienna może stać w swoim wierszu, a sprzedawcy może nie być)
     MultiSport            (otwarta aplikacja: przy wejściu trzeba w niej pokazać kod, ale otwiera się ją też w domu, więc to tylko pytanie)
     ślad naklejka | miarka odżywki i 300 ml mleka     ślad miejsce | siłownia | wejście     ślad waga | 80,4     ślad ekran | (tekst zrzutu, może mieć wiele wierszy) |
   Naklejka niesie zwykłe zdanie, więc umie wszystko, co wpis zdaniem. Płatność nie mówi, co ktoś zjadł, ale kto płaci w tym samym miejscu tę samą kwotę, prawie zawsze kupił to samo: kwota jest podpisem zamówienia.
   Reguł nikt nie pisze: powstają z odpowiedzi. R = {klucz miejsca: {k: {kwota: {n, it}}, nie: 1 gdy to nie jedzenie}}. Ślad, którego Szlif nie zna, jest pytaniem, a nie wpisem. */
import {nz,shift} from './util.js?v=1.66.0';
// daty z iPhone'a: „14 lis 2026, 20:15”, „14.11.2026, 20:15”, „14 Nov 2026 at 20:15”, „Nov 14, 2026 at 8:15 PM”, „14/11/2026, 20:15”; _ to odstęp w wierszu, bo iPhone wstawia też twarde spacje
const MIES=['sty','lut','mar','kwi','maj','cze','lip','sie','wrz','paz','lis','gru'],EN=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'],_='[^\\S\\n]',
  EN_D=new RegExp(`(?:(\\d{1,2})${_}([a-z]{3,9})|([a-z]{3,9})${_}(\\d{1,2})),?${_}(\\d{4}),?(?:${_}at)?${_}(\\d{1,2}):(\\d{2})(?:${_}?([ap])\\.?m\\.?(?![a-z]))?`,'gi'),
  PL_D=new RegExp(`(\\d{1,2})(?:\\.(\\d{1,2})\\.|${_}([a-ząćęłńóśźż]{3,12})\\.?${_})(\\d{4})(?:${_}?r\\.)?,?(?:${_}o)?${_}(\\d{1,2}[:.]\\d{2})(?!\\d)`,'gi'),
  KR_D=new RegExp(`\\b(\\d{1,2})/(\\d{1,2})/(\\d{4}|\\d{2}),?${_}(\\d{1,2}):(\\d{2})(?:${_}?([ap])\\.?m\\.?(?![a-z]))?`,'gi'), // z „PM” pierwszy jest miesiąc, bez „PM” dzień, chyba że liczba na to nie pozwala
  dd=n=>String(n).padStart(2,'0'),h24=(g,x)=>x?g%12+(/p/i.test(x)?12:0):g,
  iso=t=>String(t??'').normalize('NFC').replace(/\r\n?/g,'\n')
    .replace(EN_D,(c,d,m,n,e,r,g,mi,x)=>{const k=EN.indexOf((m||n).slice(0,3).toLowerCase())+1;return k?`${r}-${dd(k)}-${dd(d||e)} ${dd(h24(+g,x))}:${mi}`:c})
    .replace(KR_D,(c,a,b,r,g,mi,x)=>{const m1=x?+a<=12:+b>12,d=m1?b:a,m=m1?a:b;return+m>0&&+m<=12?`${r.length<4?'20'+r:r}-${dd(m)}-${dd(d)} ${dd(h24(+g,x))}:${mi}`:c})
    .replace(PL_D,(c,d,m,n,r,g)=>{const k=m?+m:MIES.indexOf(n.toLowerCase()==='maja'?'maj':nz(n).slice(0,3))+1;return k>0?`${r}-${dd(k)}-${dd(d)} ${g}`:c});
const DATA='(\\d{4}-\\d\\d-\\d\\d)[ T]+(\\d{1,2})[:.](\\d\\d)(?::\\d\\d(?:[+-]\\d\\d:\\d\\d)?)?',DATY=new RegExp(DATA,'g'),
  EKRAN=new RegExp(DATA+'\\s*ślad\\s+ekran\\s*\\|([^|]*)\\|?','giu'), // tekst zrzutu ma własne daty, więc wychodzi z notatki, zanim się ją podzieli
  SLAD=/^[\s,;|–-]*ślad\s+(płatność|miejsce|naklejka|waga)\s*\|\s*([^|\n]*?)\s*(?:\|\s*([^|\n]*?)\s*)?(?=\n|$)/iu,
  MULTI=/^[\s,;|–-]*(?:(?:ślad\s+)?miejsce[\s|]*)?multi ?sport[^\n\d]*(?=\n|$)/iu,
  LICZBA='(?:\\d{1,3}(?:[.,\\u00a0\\u202f]\\d{3})+|\\d+)(?:[.,]\\d{1,2})?',WALUTA='(?:€|\\$|£|zł|PLN|EUR|USD|GBP|CHF|CZK|Kč|SEK|NOK|DKK|HUF|RON|UAH)',
  kwota=l=>`(?:${WALUTA}\\s?${l}|${l}\\s?${WALUTA})`,PLATNOSC=[LICZBA,LICZBA.replace('.,','., ')].map(l=>new RegExp(`^(.*?)[\\s,;|–-]*(${kwota(l)})$`,'iu')), // „12 204,50 zł”: zwykła spacja dzieli tysiące tylko wtedy, gdy w zapisie nie ma twardej, bo może też stać za numerem sklepu
  GOLA=/^\d+[.,]\d\d$/,NAGA=/^(.*[A-Za-zÀ-ÖØ-ỹ].*?)[\s,;|–-]+(\d+[.,]\d\d)$/u,PLIK=/\ufffc|(^|\s)attachment(?:\.txt)?(?=\s|$)/gi;
/* co stoi po dacie: [rodzaj, co, reszta] albo null. Kwota wstawiona wprost do notatki zostaje w niej plikiem, a kopiowanie go gubi, więc w notatce „Ślady” (nota) sama nazwa to płatność bez kwoty; gdzie indziej to zwykłe zdanie */
function czytaj(r,nota){const t=r.slice(0,400);if(MULTI.test(t))return['miejsce','MultiSport','karta'];const s=SLAD.exec(t);if(s)return[s[1],s[2],s[3]||''];
  const [a='',b='']=t.replace(PLIK,' ').split('\n').map(x=>x.replace(/^[\s,;|–-]+|[\s,;|–-]+$/g,'')).filter(Boolean),m=PLATNOSC[/[\u00a0\u202f]/.test(a)?0:1].exec(a)||nota&&NAGA.exec(a),sama=x=>GOLA.test(x)||(m=>m&&!m[1])(PLATNOSC[1].exec(x));
  if(m||GOLA.test(a))return['płatność',m?m[1]:'',m?m[2]:a];if(a.length>80||!/[A-Za-zÀ-ÖØ-ỹ]/u.test(a))return null;return sama(b)?['płatność',a,b]:nota?['płatność',a,'']:null}
const zapisy=t=>{const D=[...t.matchAll(DATY)],od=D.length?t.slice(0,D[0].index):'',nota=/(^|\n)\s*[śs]lady\s*(\n|$)/i.test(od)||/\ufffc|(^|\s)attachment\.txt(?=\s|$)/i.test(t);
  return D.map((m,i)=>{const po=m.index+m[0].length,r=t.slice(po,D[i+1]?D[i+1].index:t.length);return{m,r,s:czytaj(r,nota)}})};
export const saSlady=t=>{const n=iso(t);return new RegExp(EKRAN.source,'iu').test(n)||zapisy(n.replace(EKRAN,'')).some(z=>z.s)};
// reszta to notatki podyktowane, dla core/kuchnia.js: odpadają tylko pewne ślady, bo „kebab za 25 zł” to też jedzenie
export const bezSladow=t=>{const n=iso(t).replace(EKRAN,''),Z=zapisy(n);return((Z.length?n.slice(0,Z[0].m.index):n)+Z.filter(z=>!SLAD.test(z.r)&&!MULTI.test(z.r)).map(z=>z.m[0]+z.r).join('')).replace(/\n{2,}/g,'\n').trim()};
// „14,98 zł”, „PLN 14.98”, „1 204,50”, „1,204.50”: grosze; null, gdy bank nie podał kwoty
export const grosze=t=>{const m=/\d[\d\s.,]*/.exec(String(t??''));if(!m)return null;const l=m[0].replace(/[\s.,]+$/,''),g=/[.,](\d{1,2})$/.exec(l);return+(g?l.slice(0,-g[0].length):l).replace(/\D/g,'')*100+(g?+g[1].padEnd(2,'0'):0)};
const SIEC=[['zabka',/zabka/,'Żabka'],['mcdonalds',/mc ?donald/,"McDonald's"],['kfc',/(^| )kfc/,'KFC'],['orlen',/orlen/,'Orlen'],['biedronka',/biedronka|jeronimo/,'Biedronka'],['lidl',/lidl/,'Lidl']],
  SKLEP=/biedronka|jeronimo|lidl|auchan|carrefour|kaufland|(^| )dino|netto|aldi|stokrotka|lewiatan|delikatesy|frisco|spolem|intermarche|leclerc|selgros|makro|tesco|sainsbury|rewe|edeka|billa|migros|(^| )(coop|spar)( |$)|conad|monoprix|mercadona|superm|hiperm|hyperm/,
  OBCE=/rossmann|hebe|apteka|empik|(^| )(ztm|mpk|pkp|bp|shell)( |$)|intercity|(^| )uber(?! ?eats)|(^| )bolt(?! ?food)|netflix|spotify|allegro|media ?expert|decathlon|castorama|leroy|parking|poczta|inpost|apple\.com|google|(^| )metro( |$)|taxi|wizz|ryanair|lufthansa|booking|farmac|pharmac|tyton|tobacc|tabac|muzeum|museu|museo/;
export function miejsce(nazwa){if(!/[A-Za-zÀ-ÖØ-ỹ\d]/u.test(nazwa||''))return{kl:'?',nazwa:'Płatność bez nazwy',rodz:'je'};const n=nz(nazwa).replace(/[^a-z\d. ]+/g,' ').replace(/\s+/g,' ').trim(),s=SIEC.find(x=>x[1].test(n));
  const slowa=n.split(' ').filter(w=>!/\d/.test(w)&&w.length>1&&!/^(sp|spolka|zo|z\.o\.o\.?|o\.o\.?|oo|s\.a\.?|sa|pl|polska|nr|k|ul)\.?$/.test(w));
  const kl=s?s[0]:slowa.slice(0,3).join(' ')||n||'?',czyste=String(nazwa).split(/\s+/).filter(w=>/[A-Za-zÀ-ÖØ-ỹ]/u.test(w)&&!/\d/.test(w)).join(' ')||String(nazwa),ladna=/[a-z]/.test(czyste)?czyste:czyste.toLowerCase().replace(/(^|\s)[A-Za-zÀ-ÖØ-ỹ](?=[A-Za-zÀ-ÖØ-ỹ])/gu,x=>x.toUpperCase());
  return{kl,nazwa:s?s[2]:ladna.trim(),rodz:SKLEP.test(n)?'sklep':OBCE.test(n)?'obce':'je'}}
const pora=h=>h<4?3:h<11?0:h<17?1:2;
/* Zrzut zamówienia (Glovo, Wolt, strona knajpy) zamieniony na tekst: rzeczy to wiersze z liczbą sztuk („2x Margherita”) albo z ceną obok lub w następnym wierszu. Opłaty, adres i przyciski odpadają. */
const KWOTA=/(?:€|eur|pln|zł)?\s?\d+[.,]\d{2}\s?(?:€|eur|pln|zł)?\s*$/i,SMIEC=/dostaw|sum[aęy]|razem|serwis|usług|opłat|opakowa|torb|rabat|zniżk|promoc|napiwek|zapłac|zapłat|zamów|adres|koszyk|kurier|kaucj|status|odbi[oó]r|minut|\bmin\b|podsumowanie|płatno|subtotal|total|delivery|fee|env[ií]o/i;
export function zEkranu(t){const W=String(t??'').normalize('NFC').split(/\n+/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean),O=[];
  W.forEach((w,i)=>{const n=/^(\d{1,2}) ?[x×] ?(?=[a-zà-ỹ])/iu.exec(w),cena=KWOTA.test(w),dalej=!cena&&W[i+1]&&KWOTA.test(W[i+1])&&!/[A-Za-zÀ-ÖØ-ỹ]{3}/u.test(W[i+1].replace(/pln|eur/gi,''));if(!n&&!cena&&!dalej)return;
    const nazwa=w.slice(n?n[0].length:0).replace(KWOTA,'').replace(/[\s.·•–-]+$/,'').trim();if(!/[A-Za-zÀ-ÖØ-ỹ]{3}/u.test(nazwa)||SMIEC.test(nazwa))return;O.push((n&&+n[1]>1?n[1]+' ':'')+nazwa.toLowerCase())});return O}
/* slady(tekst, ok, dziś): zdarzenia jeszcze nieobsłużone (ok: ich id), od najstarszego. Wejście i wyjście z siłowni to jeden ślad, gdy między nimi minęło od 20 minut do 5 godzin; samo wejście czeka. */
export function slady(tekst,ok=[],dzis=''){const O=[],L=[],ile={},T=iso(tekst),od=dzis?shift(dzis,-14):'',kiedy=m=>+m[2]>23||+m[3]>59||dzis&&m[1]>dzis?null:{k:m[1],g:dd(m[2])+':'+m[3],min:m[2]*60+ +m[3]};
  for(const m of T.matchAll(EKRAN)){const z=kiedy(m),R=z?zEkranu(m[4]):[];if(R.length)L.push({...z,id:[z.k,z.g,'e',nz(R.join()).slice(0,60)].join('|'),t:'ekran',co:R.join(', ')})}
  for(const {m,s} of zapisy(T.replace(EKRAN,''))){const z=s&&kiedy(m);if(!z)continue;const [ro,co,x]=s,r=nz(ro)[0],b=[z.k,z.g,r,co,x].join('|');ile[b]=(ile[b]||0)+1;L.push({...z,id:b+(ile[b]>1?'#'+ile[b]:''),t:{p:'plac',m:'miejsce',n:'nak',w:'waga'}[r],co,x})}
  L.sort((a,b)=>a.k+a.g<b.k+b.g?-1:a.k+a.g>b.k+b.g?1:0);let we=null;
  for(const s of L){if(s.k<od)continue; // notatka rośnie, a zapamiętane ślady wygasają po 14 dniach (swieze): starsze nie mogą wrócić jako nowe
    if(s.t==='miejsce'){if(/^karta/.test(nz(s.x))){const p=O.find(x=>x.t==='multi'&&x.k===s.k);if(p){if(p.ids.includes(s.id)||ok.includes(s.id))continue;p.ids.push(s.id);p.g=s.g;p.min=s.min}else if(!ok.includes(s.id))O.push({...s,t:'multi',ids:[s.id]});continue}if(/^we|^przy/.test(nz(s.x)))we=s;else if(we&&we.k===s.k&&nz(we.co)===nz(s.co)&&s.min-we.min>=20&&s.min-we.min<=300){O.push({...we,do:s.g,ile:s.min-we.min,ids:[we.id,s.id]});we=null}continue}
    if(s.t==='plac'){const p=miejsce(s.co);O.push({...s,...p,gr:grosze(s.x),m:pora(Math.floor(s.min/60))})}else if(s.t==='waga'){const kg=parseFloat(s.co.replace(',','.'));if(kg>=30&&kg<=300)O.push({...s,kg:Math.round(kg*10)/10})}else if(s.co)O.push({...s,m:pora(Math.floor(s.min/60))})}
  const juz=new Set(ok),R=[];
  // iPhone zapisuje każde przyłożenie karty, także odrzucone. Ta sama kwota w ciągu 5 minut to jeden zakup z kilkoma próbami (ids), także pod różnymi nazwami, bo bywa, że każde przyłożenie ma inną nazwę sklepu. Liczy się ostatnia nazwa, bo dopiero ostatnia próba przeszła; arkusz mówi o tym wprost i pozwala policzyć każdą osobno
  for(const s of O){if(juz.has(s.id))continue;const p=s.t==='plac'&&R.findLast(x=>x.t==='plac'&&x.k===s.k&&x.gr===s.gr);if(p&&s.min-p.ost<=5){const n=s.kl==='?'?{}:{kl:s.kl,nazwa:s.nazwa,rodz:s.rodz,co:s.co};Object.assign(p,n,{ids:[...p.ids,s.id],ost:s.min})}else R.push(s.t==='plac'?{...s,ids:[s.id],ost:s.min}:s)}
  // zaraz po niej inna kwota: poprzednia mogła być odrzucona, a iPhone tego nie mówi, więc arkusz daje przycisk „Karta odrzucona”
  const P=R.filter(s=>s.t==='plac');P.forEach((s,i)=>{const n=P[i+1];if(n&&n.k===s.k&&n.min-s.ost<=5)s.przed=1});return R}
/* Co Szlif wie o płatności: {co: 'zna', it}, {co: 'nie'} (zakupy albo coś poza jedzeniem) lub {co: 'pyta', inne: zestawy z tego miejsca za inną kwotę, najczęstsze pierwsze}. */
export function wie(s,R={}){const m=R[s.kl];if(s.kl==='?'){const z=m&&m.k&&m.k[s.gr];return{co:'pyta',inne:z?[z.it]:[]}} // bez nazwy ta sama kwota może być z innego sklepu, więc to tylko podpowiedź
  if(m&&m.nie)return{co:'nie'};const z=m&&s.gr!=null&&m.k&&m.k[s.gr];if(z)return{co:'zna',it:z.it,n:z.n};
  if(!m&&s.rodz!=='je')return{co:'nie'};return{co:'pyta',inne:m&&m.k?Object.values(m.k).sort((a,b)=>b.n-a.n).map(x=>x.it).slice(0,3):[]}}
const sklad=it=>it.map(i=>nz(i.name)+Math.round(i.g||i.kcal)).sort().join('|');
export function naucz(R,s,it){if(s.t!=='plac')return R;const m={...R[s.kl]};if(!it&&s.kl==='?')return R;if(!it)return{...R,[s.kl]:{...m,nie:1}};delete m.nie;if(s.gr!=null){const b=(m.k||{})[s.gr];m.k={...m.k,[s.gr]:{n:b&&sklad(b.it)===sklad(it)?b.n+1:1,it:it.map(({id,meal,...i})=>i)}}}return{...R,[s.kl]:m}}
export const swieze=(ok,dzis)=>ok.filter(id=>(Date.parse(dzis)-Date.parse(id.slice(0,10)))/864e5<15); // starsze wiersze znikają z notatek, więc nie trzeba ich pamiętać
