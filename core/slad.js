/* Ślady: telefon sam zapisuje zdarzenia (płatność, wejście na siłownię, przyłożenie do naklejki), a Szlif układa z nich dzień. Bez DOM i bez sieci.
   Automatyzacje skrótu „Szlif” dopisują do tych samych notatek, co dyktowanie, wiersze „RRRR-MM-DD GG:MM ślad rodzaj | co | reszta”:
     ślad miejsce | MultiSport | karta (samo „MultiSport” po dacie też wystarczy)
     ślad waga | 80,4     ślad ekran | (tekst zrzutu, może mieć wiele wierszy) |
     ślad płatność | ZABKA Z8234 K.2 | 14,98     ślad miejsce | siłownia | wejście     ślad naklejka | miarka odżywki i 300 ml mleka
   Naklejka niesie zwykłe zdanie, więc umie wszystko, co wpis zdaniem. Płatność nie mówi, co ktoś zjadł, ale kto płaci w tym samym miejscu tę samą kwotę, prawie zawsze kupił to samo: kwota jest podpisem zamówienia.
   Reguł nikt nie pisze: powstają z odpowiedzi. R = {klucz miejsca: {k: {kwota: {n, it}}, nie: 1 gdy to nie jedzenie}}. Ślad, którego Szlif nie zna, jest pytaniem, a nie wpisem. */
import {nz,shift} from './util.js?v=1.50.0';
const W=/(\d{4}-\d\d-\d\d)[ T]+(\d{1,2})[:.](\d\d)(?::\d\d)?\s*ślad\s+(płatność|miejsce|naklejka|waga)\s*\|\s*([^|\n]*?)\s*(?:\|\s*([^|\n]*?)\s*)?(?=\n|$|\s\d{4}-\d\d-\d\d[ T]+\d{1,2}[:.]\d\d)/giu;
// skrót złożony ręcznie wstawia datę po polsku („14 lis 2026, 20:15”, „14.11.2026, 20:15”) i kwotę z walutą
const MIES=['sty','lut','mar','kwi','maj','cze','lip','sie','wrz','paz','lis','gru'],
  EN=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'],h24=(g,m,x)=>String(x?+g%12+(/p/i.test(x)?12:0):+g).padStart(2,'0')+':'+m, // iPhone po angielsku: „14 Nov 2026 at 20:15”, „Nov 14, 2026 at 8:15 PM”
  ang=t=>t.replace(/(?:(\d{1,2}) ([a-z]{3,9})|([a-z]{3,9}) (\d{1,2})),? (\d{4}),?(?: at)? (\d{1,2}):(\d{2})(?: ?([ap])\.?m\.?(?![a-z]))?/gi,(c,d,m,n,e,r,g,mi,x)=>{const k=EN.indexOf((m||n).slice(0,3).toLowerCase())+1;return k?`${r}-${String(k).padStart(2,'0')}-${(d||e).padStart(2,'0')} ${h24(g,mi,x)}`:c}),
  iso=t=>ang(String(t??'').normalize('NFC').replace(/[\u00a0\u202f]/g,' ')).replace(/(\d{1,2})(?:\.(\d{1,2})\.| ([a-ząćęłńóśźż]{3,12})\.? )(\d{4})(?: ?r\.)?,?(?: o)? (\d{1,2}[:.]\d{2})(?!\d)/gi,(c,d,m,n,r,g)=>{const k=m?+m:MIES.indexOf(n.toLowerCase()==='maja'?'maj':nz(n).slice(0,3))+1;return k>0?`${r}-${String(k).padStart(2,'0')}-${d.padStart(2,'0')} ${g}`:c});
const EK=/(\d{4}-\d\d-\d\d)[ T]+(\d{1,2})[:.](\d\d)(?::\d\d)?\s*ślad\s+ekran\s*\|([^|]*)\|?/giu,
  // automatyzacja z trzema zmiennymi (data, sprzedawca, kwota) nie ma słów „ślad płatność”: poznaje się ją po kwocie z walutą na końcu
  LI='(?:\\d{1,3}(?: \\d{3})+|\\d+)(?:[.,]\\d{1,2})?',WAL=`(?:(?:€|EUR|PLN|zł|USD|\\$|£|GBP)\\s?${LI}|${LI}\\s?(?:€|EUR|PLN|zł|USD|\\$|£|GBP))`,
  GOLA=new RegExp(`(\\d{4}-\\d\\d-\\d\\d[ T]+\\d{1,2}[:.]\\d\\d(?::\\d\\d)?)[ \\t,;|–-]*(?!\\s*ślad)([^|\\n]*?\\p{L}[^|\\n]*?)[ \\t,;|–-]*(${WAL})(?=\\s*(?:\\n|$|\\d{4}-\\d\\d-\\d\\d))`,'giu'),
  // sprzedawca bywa pusty, a zmienne mogą stać każda w swoim wierszu
  DATA='(\\d{4}-\\d\\d-\\d\\d[ T]+\\d{1,2}[:.]\\d\\d(?::\\d\\d)?)',KON='(?=[ \\t]*(?:\\n|$|\\d{4}-\\d\\d-\\d\\d))',
  PUSTA=new RegExp(`${DATA}[\\s,;|–-]*(${WAL}|\\d+[.,]\\d\\d)${KON}`,'giu'),
  PION=new RegExp(`${DATA}[ \\t]*\\n+[ \\t]*([^|\\n]*\\p{L}[^|\\n]*?)[ \\t]*\\n+[ \\t]*(${WAL})${KON}`,'giu'),
  // otwarta aplikacja MultiSport: przy wejściu trzeba w niej pokazać kod, ale otwiera się ją też w domu, więc to tylko pytanie
  MULTI=new RegExp(`${DATA}[ \\t,;|–-]*(?:(?:ślad )?miejsce[ |]*)?multi ?sport[^\\n\\d]*?${KON}`,'giu'),
  // kwota wstawiona wprost do notatki zostaje w niej plikiem, a kopiowanie gubi plik: w notatce „Ślady” sama data z nazwą to płatność bez kwoty
  NOTATKA=/^\s*ślady\s*(?:\n|$)|\ufffc|^\s*attachment(?:\.txt)?\s*$/imu,
  SAMA=new RegExp(`${DATA}[ \\t]+(?!\\s*ślad)([^|\\n]*\\p{L}[^|\\n]*?)[ \\t]*(?=\\n|$)`,'giu'),
  bezPlikow=t=>String(t??'').replace(/\r\n?/g,'\n').replace(/\ufffc/g,'').replace(/^\s*attachment(?:\.txt)?\s*$/gim,''),
  norm=t=>{const n=norm0(bezPlikow(t));return NOTATKA.test(String(t??'').normalize('NFC'))?n.replace(SAMA,'$1 ślad płatność | $2 | '):n},
  norm0=t=>iso(t).replace(MULTI,'$1 ślad miejsce | MultiSport | karta').replace(PUSTA,'$1 ślad płatność | | $2').replace(PION,'$1 ślad płatność | $2 | $3').replace(GOLA,'$1 ślad płatność | $2 | $3');
export const saSlady=t=>{const n=norm(t);return new RegExp(W.source,'iu').test(n)||new RegExp(EK.source,'iu').test(n)};
export const bezSladow=t=>norm(t).replace(EK,'').replace(W,'').replace(/\n{2,}/g,'\n').trim(); // reszta to notatki podyktowane, dla core/kuchnia.js
// „14,98 zł”, „PLN 14.98”, „1 204,50”: grosze; null, gdy bank nie podał kwoty
export const grosze=t=>{const m=/(\d[\d\s\u00a0]*)(?:[.,](\d{1,2}))?(?!\d)/.exec(String(t??''));return m?+m[1].replace(/\D/g,'')*100+(m[2]?+m[2].padEnd(2,'0'):0):null};
const SIEC=[['zabka',/zabka/,'Żabka'],['mcdonalds',/mc ?donald/,"McDonald's"],['kfc',/(^| )kfc/,'KFC'],['orlen',/orlen/,'Orlen'],['biedronka',/biedronka|jeronimo/,'Biedronka'],['lidl',/lidl/,'Lidl']],
  SKLEP=/biedronka|jeronimo|lidl|auchan|carrefour|kaufland|(^| )dino|netto|aldi|stokrotka|lewiatan|delikatesy|frisco|spolem|intermarche|leclerc|selgros|makro|tesco|sainsbury|rewe|edeka|billa|migros|(^| )(coop|spar)( |$)|conad|monoprix|mercadona|superm|hiperm|hyperm/,
  OBCE=/rossmann|hebe|apteka|empik|(^| )(ztm|mpk|pkp|bp|shell)( |$)|intercity|(^| )uber(?! ?eats)|(^| )bolt(?! ?food)|netflix|spotify|allegro|media ?expert|decathlon|castorama|leroy|parking|poczta|inpost|apple\.com|google|(^| )metro( |$)|taxi|wizz|ryanair|lufthansa|booking|farmac|pharmac|tyton|tobacc|tabac|muzeum|museu|museo/;
export function miejsce(nazwa){if(!/[\p{L}\d]/u.test(nazwa||''))return{kl:'?',nazwa:'Płatność bez nazwy',rodz:'je'};const n=nz(nazwa).replace(/[^a-z\d. ]+/g,' ').replace(/\s+/g,' ').trim(),s=SIEC.find(x=>x[1].test(n));
  const slowa=n.split(' ').filter(w=>!/\d/.test(w)&&w.length>1&&!/^(sp|spolka|zo|z\.o\.o\.?|o\.o\.?|oo|s\.a\.?|sa|pl|polska|nr|k|ul)\.?$/.test(w));
  const kl=s?s[0]:slowa.slice(0,3).join(' ')||n||'?',czyste=String(nazwa).split(/\s+/).filter(w=>/\p{L}/u.test(w)&&!/\d/.test(w)).join(' ')||String(nazwa),ladna=/[a-z]/.test(czyste)?czyste:czyste.toLowerCase().replace(/(^|\s)\p{L}(?=\p{L})/gu,x=>x.toUpperCase());
  return{kl,nazwa:s?s[2]:ladna.trim(),rodz:SKLEP.test(n)?'sklep':OBCE.test(n)?'obce':'je'}}
const pora=h=>h<4?3:h<11?0:h<17?1:2;
/* Zrzut zamówienia (Glovo, Wolt, strona knajpy) zamieniony na tekst: rzeczy to wiersze z liczbą sztuk („2x Margherita”) albo z ceną obok lub w następnym wierszu. Opłaty, adres i przyciski odpadają. */
const KWOTA=/(?:€|eur|pln|zł)?\s?\d+[.,]\d{2}\s?(?:€|eur|pln|zł)?\s*$/i,SMIEC=/dostaw|sum[aęy]|razem|serwis|usług|opłat|opakowa|torb|rabat|zniżk|promoc|napiwek|zapłac|zapłat|zamów|adres|koszyk|kurier|kaucj|status|odbi[oó]r|minut|\bmin\b|podsumowanie|płatno|subtotal|total|delivery|fee|env[ií]o/i;
export function zEkranu(t){const W=String(t??'').normalize('NFC').split(/\n+/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean),O=[];
  W.forEach((w,i)=>{const n=/^(\d{1,2}) ?[x×] ?(?=\p{L})/iu.exec(w),cena=KWOTA.test(w),dalej=!cena&&W[i+1]&&KWOTA.test(W[i+1])&&!/\p{L}{3}/u.test(W[i+1].replace(/pln|eur/gi,''));if(!n&&!cena&&!dalej)return;
    const nazwa=w.slice(n?n[0].length:0).replace(KWOTA,'').replace(/[\s.·•–-]+$/,'').trim();if(!/\p{L}{3}/u.test(nazwa)||SMIEC.test(nazwa))return;O.push((n&&+n[1]>1?n[1]+' ':'')+nazwa.toLowerCase())});return O}
/* slady(tekst, ok, dziś): zdarzenia jeszcze nieobsłużone (ok: ich id), od najstarszego. Wejście i wyjście z siłowni to jeden ślad, gdy między nimi minęło od 20 minut do 5 godzin; samo wejście czeka. */
export function slady(tekst,ok=[],dzis=''){const O=[],L=[],ile={},T=norm(tekst),od=dzis?shift(dzis,-14):'';
  for(const m of T.matchAll(EK)){const h=+m[2],mi=+m[3];if(h>23||mi>59||dzis&&m[1]>dzis)continue;const g=String(h).padStart(2,'0')+':'+m[3],R=zEkranu(m[4]);if(R.length)L.push({id:[m[1],g,'e',nz(R.join()).slice(0,60)].join('|'),k:m[1],g,min:h*60+mi,t:'ekran',co:R.join(', ')})}
  for(const m of T.replace(EK,'').matchAll(W)){const h=+m[2],mi=+m[3];if(h>23||mi>59||dzis&&m[1]>dzis)continue;const g=String(h).padStart(2,'0')+':'+m[3],b=[m[1],g,nz(m[4])[0],m[5],m[6]||''].join('|');ile[b]=(ile[b]||0)+1;
    L.push({id:b+(ile[b]>1?'#'+ile[b]:''),k:m[1],g,min:h*60+mi,t:{p:'plac',m:'miejsce',n:'nak',w:'waga'}[nz(m[4])[0]],co:m[5],x:m[6]||''})}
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
