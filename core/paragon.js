/* Rdzeń: paragon. Z tekstu paragonu (zdjęcie odczytane w telefonie albo wklejka) wyciąga nazwy produktów, rozwija skróty z kas
   i dopasowuje je do produktów, które są w telefonie. Bez DOM i bez sieci.
   Kolejność: pozycje(tekst) → nieJedzenie(nazwa) → dopasuj(nazwa, indeks(listy)); całość robi sprawdz(tekst, DB).
   Na końcu „Kupione ostatnio” (S.bought) i pamięć poprawek (S.par): zapisują się tylko nazwy, wartości i daty, nigdy tekst paragonu ani zdjęcie.
   Test: tests/paragon.js. */
import {nz,r,r1,shift,today} from './util.js?v=1.25.4';
import {S} from './state.js?v=1.25.4';
import {BASE,favOn,grp,recents,typG} from './foods.js?v=1.25.4';
import {DANIA} from './dania.js?v=1.25.4';

/* ---------- linie paragonu ---------- */
const L='A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż';
// ilość × cena, np. „1 x4,99”, „0,350 x 6,99”; czytnik zdjęć myli 1 z i oraz l
const ILE=/(?:^|\s)\S{0,3}?([il]|\d{1,3}(?:[.,]\s?\d{1,3})?)\s*(?:szt\.?|kg)?\s*[x×*✕]\s*(\d{1,4}\s?[.,]\s?\d{2})/i;
// linie, które na paragonie nie są produktem
const POMIN=/^(opust|[oö]pus[tf]|rabat|sprzed|sp\s*:|ptu|suma|razem|do zap|rozlicz|karta|got[oó]wka|reszta|p[lł]atno|zap[lł]a|opakowania|puszka kauc|butelka kauc|kaucja|wydania|zwrot|nip\b|nr\b|nr:|paragon|niefiskal|fiskal|kasa|kasjer|#|biedronka|codziennie|jeronimo|lidl|kaufland|auchan|carrefour|zabka|żabka|dino|sp\. z|spółka|ul\b|ul\.|al\.|sklep|data|godz|numer|transakc|dziekuj|dziękuj|zapraszam|www|tel\b|bdo|mastercard|visa|blik|kwota|podsuma|oszcz|zniżk|kod |autoryz|terminal|sp[lł]ata|moja biedr|kupon|promocja|pln|v?at\b|stawka|netto|brutto|opodatk|cena|ilość|warto[sś][cć]|nazwa)/i;
const FIRMA=/(sp\.?\s*z\s*o\.?\s*o|s\.a\.|\b\d{2}-\d{3}\b|\bul\.|kasjer|pln\b|codziennie ni|markety|polska s|\bnip\b|suma ptu|zwrotn|kaucj)/i;
const KONIEC=/^(opusty|suma|razem|sp\s*:|sprzed[aż]|ptu|do zap|rozlicz|podsuma)/i;
const START=/paragon\s*f?[il1]?sk\S*|niefiskaln\S*/i;
const czysc=s=>s.replace(/[|_~=•·]+/g,' ').replace(/\s+/g,' ').trim();
const litery=s=>(s.match(new RegExp('['+L+']','g'))||[]).length;
function nazwa(l){ // sama nazwa: bez ilości, ceny i litery VAT na końcu
  const k=l.match(ILE);let s=k?l.slice(0,k.index):l;
  s=s.replace(/\s+-?\d{1,4}[.,]\d{2}\s*[A-G0-9]?$/,'').replace(/\s+-?\d{1,4}[.,]\d{2}\s*[A-G]?$/,'').replace(/\s+[A-G]$/,'');
  s=s.replace(/\s+(?=\S*\d)(?!\d+([.,]\d+)?\s*(g|kg|ml|l|m|szt|%)\b)[\dA-Za-z]{1,9}$/i,m=>/^\s+\d*[A-Za-z]?\d*$/.test(m)||/^\s+[0oOQDvabiI18]+$/.test(m)?'':m);
  return s.replace(/\s+[\dA-Zi]$/,'').trim();
}
function linie(t){ // jedna długa linia (kopiowanie bez końców linii): cięcie po każdej cenie z literą VAT
  let a=String(t??'').replace(/\r/g,'').replace(/\u00a0|\t/g,' ').split('\n').map(czysc).filter(Boolean);
  if(a.length<4&&t.length>200)a=a.flatMap(x=>x.replace(START,m=>'\n'+m+'\n').replace(/([x×*]\s*\d{1,4}[.,]\d{2}\s+-?\d{1,4}[.,]\d{2}\s?[A-G]?)(?=\s|$)/gi,'$1\n')
    .replace(/\s(OPUSTY?\b|SUMA\b|PTU\b|SPRZEDA|Sp:)/g,'\n$1').replace(/(OPUST\s+-\d+[.,]\d{2}\s?[A-G]?\s+\d+[.,]\d{2})\s/g,'$1\n').split('\n')).map(czysc).filter(Boolean);
  return a;
}
export function pozycje(t){ // nazwy produktów w kolejności z paragonu, bez rabatów, kaucji, podatku i płatności
  const a=linie(t),od=a.findIndex(l=>START.test(l)),out=[];
  a.forEach((l,i)=>{
    if(i<=od||POMIN.test(l)||FIRMA.test(l))return;
    const n=nazwa(l);if(litery(n)<3||/^\d{4}-\d{2}-\d{2}|^\d{2}[.-]\d{2}[.-]\d{4}/.test(n))return;
    out.push({i,n})});
  const kon=a.findIndex((l,i)=>i>od&&KONIEC.test(l)&&i>(out[0]?out[0].i:0));
  return out.filter(x=>kon<0||x.i<kon).map(x=>x.n);
}
export function dataZakupow(t){ // 'RRRR-MM-DD' z paragonu albo ''
  const s=String(t??''),a=s.match(/\b(20\d\d)[-.\/](\d\d)[-.\/](\d\d)\b/),b=s.match(/\b(\d\d)[-.\/](\d\d)[-.\/](20\d\d)\b/),[y,m,d]=a?a.slice(1):b?[b[3],b[2],b[1]]:[];
  return y&&+m>0&&+m<13&&+d>0&&+d<32?y+'-'+m+'-'+d:'';
}

/* ---------- skróty z kas ---------- */
// zlepki: „SerekWanil200g” → „Serek Wanil 200g”
const rozetnij=s=>s.replace(/([a-ząćęłńóśźż])([A-ZĄĆĘŁŃÓŚŹŻ])/g,'$1 $2').replace(/([A-ZĄĆĘŁŃÓŚŹŻ])([A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż])/g,'$1 $2').replace(/([A-Za-ząćęłńóśźż])(\d)/g,'$1 $2');
// frazy: po kolei, zanim nazwa zostanie pocięta na słowa
const FRAZY=[
  // surowe mięso; plastry, wędzone i pieczone zostają, jak są
  [/^(?!.*(plast|wedz|piecz|kanap|grill|panier))((kos|pask|mies|swiez|kawal)\w*\s+)*f[i1l]l?(et)?\w{0,3}\s+(z\s+)?(pie\w*\s+)?(z\s+)?ku\w*/,'piers z kurczaka surowa'],
  [/^(?!.*(plast|wedz|piecz|kanap|grill|panier))kur\w*\s+(z\s+)?(filet\w*|piers\w*)(\s+z)?(\s+piers\w*)?/,'piers z kurczaka surowa'],
  [/^(?!.*(plast|wedz|piecz|kanap|grill|panier))((kos|pask|mies|swiez|kawal)\w*\s+)*fil?(et)?\w{0,3}\s+(z\s+)?(pie\w*\s+)?(z\s+)?ind\w*/,'filet z indyka'],
  [/\bser(ek)?\s*[wli](iej\w*)?\b(?=\s|$)/,'serek wiejski'],
  [/\bjog\w*\s+p(it\w*)?\s+/,'jogurt pitny '],
  [/\bnap\w*\s+ener\w*/,'napoj energetyczny'],
  [/\bjaja\s+sciol\w*.*/,'jajko'],
  [/\bpom\w*\s+cherr\w*.*/,'pomidory koktajlowe'],
  [/\bjabl\w* (gala|ligol|golden|jonagol\w*|szampion|champion|lobo|gloster|idared)\b.*/,'jablko'],
  [/\bhp\b/,'high protein']];
const SKROTY={bat:'baton',ener:'energetyczny',orz:'orzechy',makad:'makadamia',wysokobia:'wysokobialkowy',wysokobialk:'wysokobialkowy',polt:'poltlusty',poltl:'poltlusty',
  nat:'naturalny',natu:'naturalny',natur:'naturalny',wan:'wanilia',stra:'stracciatella',stracc:'stracciatella',nies:'niesolone',praz:'prazone',lusk:'luskane',smiet:'smietana',paro:'parowki',krok:'krokiety',piecz:'pieczarki',
  bocz:'boczek',wedz:'wedzony',pekin:'pekinska',mak:'makaron',pom:'pomidory',tlocz:'tloczony',ziel:'zielone',kisz:'kiszone',amer:'amerykanska',pelnoziar:'pelnoziarnisty',owoc:'owocowy',miel:'mielona',
  daw:'dawtona',sl:'slodki',mroz:'mrozone',wol:'wolowe',wp:'wieprzowe',wiep:'wieprzowe',wieprz:'wieprzowe',jaja:'jajko',jajka:'jajko',grapefruit:'grejpfrut',banany:'banan',pomidorki:'pomidory',
  sw:'swiezy',jog:'jogurt',czek:'czekolada',kurcz:'kurczaka',kurc:'kurczaka',ku:'kurczaka',zytn:'zytni',gorsk:'gorskie'};
// marki i dopiski, których nie ma w nazwach w bazie: usuwane, gdy zostaje choć jedno inne słowo
const MARKI=new Set(['oetker','dr','gusep','tao','bakdor','bak','dor','bakador','luk','pus','pet','but','dz','klc','kfav','pilos','premium','mojk','l','sam','flex','zos','lisn','fr','k','m','pi']);
// słowa z paragonu, które nic nie mówią o produkcie (spójniki, marki sklepów, odmiany, „świeże”, „luz”)
const STOP=new Set(['z','w','i','na','do','o','a','s','luz','kg','szt','uht','auch','auchan','alesto','ektos','laciate','kraina','wedlin','extra','ekstra','swiezy','swieza','swieze','myta','myte','myty','szklarniowe','szklarniowy','gruntowe','gruntowy','jadalne','krajowe','krajowy','chiquita','konferencja','klasa']);
// słowa z początku nazwy, które nie są produktem: idą na koniec („High Protein jogurt” to jogurt)
const DOPISEK=new Set(['high','protein','eko','bio','mini','maxi','big','xxl','light','vege','wege','vegan']);
// krótkie, ale całe słowa: „mus” to nie „musli”, „ser” to nie „serek”
const CALE=new Set(['mus','sok','ser','ryz','por','rum','gin','lody','woda','kawa','miod','piwo','wino','olej','maka','kasza','maslo','mleko']);
// stan, którego nie ma na paragonie, a który zmienia produkt: „Pomidory” to nie „Pomidory suszone”
const STAN=/^(susz|maryn|chips|puszk|proszk|kandyz|konserw|kisz|prepar|granul|instant)/,STAN2=/^(smaz|piecz|panier|gotowan|ugotowan|wedzon|dusz|grill|mrozon)/;
// kolor i odmiana ważą mniej niż sama rzecz: „Cebula czerwona” to przede wszystkim cebula
const KOLOR=/^(czerwon|zolt|bial|zielon|czarn|fiolet|rozow)/;
// typowe pomyłki czytnika zdjęć: 0 w środku słowa, ł czytane jako t, W jako u, M jako N
const popraw=s=>s.replace(/^(jab|migda|mas|broku)t(?=[kyo]|\b)/i,'$1ł').replace(/(\s)f[1l](?=\s+pie)/i,'$1fi').replace(/[×✕]/g,'x').replace(/([a-zA-Z]{2})0(?=[a-zA-Z]{2})/g,'$1o').replace(/^Tu(?=a)/,'Tw').replace(/^(Orz)N(?=ak)/,'$1M')
  .replace(/([a-z])a?[tł]y[tł]usk/i,'$1ałyŁusk').replace(/o[.,]5\W?/i,' ');
export function rozwin(n){
  let t=nz(rozetnij(popraw(n))).replace(/[.,/](?=\D|$)/g,' ').replace(/\s+/g,' ').trim();for(const[re,na]of FRAZY)t=t.replace(re,na);
  const w=t.split(' ').map(x=>SKROTY[x]||x),b=w.filter(x=>!MARKI.has(x));
  return(b.some(x=>/[a-z]{3}/.test(x))?b:w).join(' ');
}
/* chemia, kosmetyki, karma, prasa: na ekranie sprawdzenia odłożone na bok, nie wyrzucone */
const NIEJ=/^(work(i|ow)?\b|torb|reklamow|siatk|kaucj|opakow|butelka zwr|puszka kauc|tabl\w* do|kaps\w* do|domestos|ludwik|fairy|lenor|persil|vizir|ariel|rec\w* pap|foli?a?\b|zel (p|do|int)|wklad|pampers|maszynk|bater|patyczk|platki kosm|krem (do |niv|naw)|mleczko (do|czys)|woda (utlen|toal|perf|dest|demin|kol)|karma|kwiat|bukiet|roz[ay] ciet|karta pod|dolad|gazet|czasop|kubek|patelni|garnek|choink|lampk|skarpet|rajstop|wkladki)|\b(plyn|proszek do|coccolino|pap\w* (toal|do p)|papier(?! ryz)|k recznik|recznik|serwetk|zmywak|gabk|gabeczk|scierecz|scierk|szampon|mydl|dezod|antyp|szczotecz|podpask|tampon|pieluch|wacik|golark|zarowk|znicz|swiec[ae]|zapalni|zapalk|papieros|zwirek|whiskas|pedigree|felix|doniczk|dlugopis|zeszyt|prezerw|durex|odswiez|zapach)|chustecz|do (pran|zmyw|naczyn|zeb|rak\b|twarz|ciala|wlos|mycia|szyb|podlog|czysz|kapiel|golen|butow|plukan|higien|wc)/;
export const nieJedzenie=n=>NIEJ.test(nz(rozetnij(n)).replace(/[.\-]/g,' ').replace(/\s+/g,' ').trim());
/* wielkość jednej sztuki z nazwy, g albo ml: „72g” 72, „0,5l” 500, „3x34g” 34, „1kg” 1000; bez niej 0 */
export function sztuka(n){
  const m=String(n).match(/(?:\d+\s*[xX×*]\s*)?(\d+(?:[.,]\d+)?)\s*([kK]?[gG]|[mM]?[lL])(?![a-ząćęłńóśźż%])/);if(!m)return 0;
  const v=parseFloat(m[1].replace(',','.')),u=m[2].toLowerCase(),g=u==='kg'||u==='l'?v*1000:v;return g>=5&&g<=5000?Math.round(g):0;
}

/* ---------- dopasowanie do produktów ---------- */
function slowa(s,par){ // słowa nazwy bez polskich znaków; par: nazwa z paragonu (bez liczb i słów bez znaczenia)
  let t=nz(s).replace(/#/g,'a').replace(/(\d+)[.,](\d+)\s*%/g,' $1.$2% ').replace(/(^|[^\d.])(\d+)\s*%/g,'$1 $2% ').replace(/\d+([.,]\d+)?\s*(g|kg|ml|l|szt)\b/g,' ').replace(/\b\d+x\d*\b/g,' ')
    .replace(/(\d)\.(\d)/g,'$1D$2').replace(/[^a-zA-Z0-9%]+/g,' ').replace(/(\d)D(\d)/g,'$1.$2').trim().split(' ').filter(Boolean);
  return par?t.filter(x=>!/^\d+$/.test(x)&&!STOP.has(x)):t;
}
export function lev(a,b){let p=Array.from({length:b.length+1},(_,j)=>j);
  for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}
  return p[b.length]}
const rdz=t=>t.length>=5?t.replace(/(ami|ach|owie|y|i|a|e|o|u)$/,''):t;
const rdzP=t=>t.length>=4?t.replace(/(owego|owej|owych|owym|owe|owa|ego|emu|ich|ych|ymi|ym|im|ie|ej|ow|ami|ach|om|em|a|u|y|i|e|o)$/,''):t;
function zgoda(r,c){ // na ile słowo z paragonu r pasuje do słowa produktu c, 0..1
  if(r===c)return 1;
  if(r.length>=5&&c.length>=5&&rdz(r)===rdz(c))return .97;
  if(r.length>=4&&c.length>=4){const a=rdzP(r);if(a.length>=3&&a===rdzP(c))return .96}
  if(CALE.has(r))return 0;
  if(r.length>=2&&c.startsWith(r))return r.length>=3?.95:.6;
  if(r.length>=5||r.length===4&&c.length<=6){if(lev(r,c.slice(0,r.length))<=1)return .75;if(r.length>=6&&Math.abs(r.length-c.length)<=2&&lev(r,c)<=2)return .7}
  if(c.length>=3&&r.startsWith(c)&&c.length>=r.length-2)return .8;
  return 0;
}
/* listy: [[produkty, premia], ...]. Produkt: {name, n?}; n (nz) może mieć po nazwie dodatkowe polskie słowa.
   Marka z nawiasu i dodatkowe słowa pomagają trafić, ale ich brak na paragonie nie szkodzi. */
export function indeks(listy){
  const P=[],T=new Map,H=new Map,by={};
  for(const[l,pr]of listy)for(const f of l){
    const id=P.length,g=slowa(f.name.replace(/\([^)]*\)/g,' ')),x=slowa((f.name.match(/\(([^)]*)\)/)||[])[1]||'');
    if(f.n){const k=nz(f.name).length;if(f.n.length>k)x.push(...slowa(f.n.slice(k)))}
    P.push({f,g,x,pr});
    for(const w of new Set([...g,...x])){let p=T.get(w);if(!p)T.set(w,p=[]);p.push(id)}
    if(g[0])H.set(g[0],(H.get(g[0])||0)+1)}
  for(const[w,p]of T)(by[w[0]]=by[w[0]]||[]).push([w,p,H.get(w)||0]); // [słowo, produkty, ile nazw się od niego zaczyna]
  return{P,by,a:new Float32Array(P.length),b:new Float32Array(P.length)};
}
export function dopasuj(n,ix,k=3){ // [{f, s}], najlepsze pierwsze, bez powtórzonych nazw
  const t=rozwin(n),R=slowa(t,1);if(!R.length)return[];
  for(let i=R.length;i>1&&DOPISEK.has(R[0]);i--)R.push(R.shift());
  // główne słowo: pierwsze, od którego zaczyna się dość nazw w bazie („Princes tuńczyk” to tuńczyk)
  const {P,by,a,b}=ix,ile=R.map(r=>{let s=0;for(const[w,,h]of by[r[0]]||[])if(h&&zgoda(r,w)>=.9)s+=h;return s}),mx=Math.max(...ile),g0=Math.max(0,ile.findIndex((x,i)=>x>=mx*.1&&x>0&&!DOPISEK.has(R[i])));
  const W=R.map((r,i)=>r.length*(i===g0?1.6:KOLOR.test(r)?.5:1)),sum=W.reduce((x,y)=>x+y,0),ruszone=[],gr=grp(R.join(' '));
  // zgrubnie: suma najlepszych zgodności słów z całej bazy
  R.forEach((r,i)=>{const q=[];
    for(const[w,p]of by[r[0]]||[]){const v=zgoda(r,w);if(v)for(const id of p){if(!b[id])q.push(id);if(b[id]<v)b[id]=v}}
    for(const id of q){if(!a[id])ruszone.push(id);a[id]+=b[id]*W[i];b[id]=0}});
  const c=ruszone.map(id=>[a[id]/sum-.025*Math.max(0,P[id].g.length-R.length)+P[id].pr,id]).sort((x,y)=>y[0]-x[0]).slice(0,200);for(const id of ruszone)a[id]=0;
  // dokładnie: jedno słowo produktu tylko raz, główne słowo najważniejsze, kara za słowa produktu, których nie ma na paragonie, i za inną grupę
  const out=[];
  for(const[,id]of c){const x=P[id],u=new Set;let s=0,p1=0,obc=0;
    R.forEach((r,i)=>{let m=0,z=-1;x.g.forEach((w,j)=>{if(!u.has(j)&&w[0]===r[0]){const v=zgoda(r,w);if(v>m){m=v;z=j}}});
      if(z>=0)u.add(z);if(m<.8)for(const w of x.x)if(w[0]===r[0]){const v=.8*zgoda(r,w);if(v>m)m=v}
      s+=m*W[i];if(i===g0){p1=m;obc=z<0}}); // obc: główne słowo tylko w dopisanych polskich słowach
    if(p1<.6){if(R.length<2||s/sum<.4)continue;s-=.25*W[g0]}
    const q=x.q??=grp(x.f.name),st=x.g.reduce((m,w,j)=>u.has(j)?m:Math.max(m,STAN.test(w)?.2:STAN2.test(w)?.08:0),0);
    out.push({f:x.f,s:s/sum-.025*Math.max(0,x.g.length-u.size)+x.pr+(u.has(0)?.03:0)-(gr&&q&&gr!==q?.12:0)-(obc?.05:0)-st})}
  out.sort((x,y)=>y.s-x.s);
  const byl=new Set;return out.filter(o=>{const q=nz(o.f.name.replace(/\([^)]*\)/g,'')).trim();return!byl.has(q)&&byl.add(q)}).slice(0,k);
}

/* ---------- ekran sprawdzenia: linie paragonu z propozycjami ---------- */
export const PEWNE=.8,MOZE=.5; // od PEWNE produkt jest „Rozpoznany” (trafność ok. 97%), od MOZE najlepsza propozycja jest zaznaczona
const DAN=new Set(DANIA.split('\n').map(l=>nz(l.split('|')[0])));
export function listy(DB){ // własne, ulubione, kupione i jedzone wygrywają z bazą; na paragonie rzadko jest gotowe danie domowe
  const moje=[...recents(0),...Object.values(S.foods),...favOn(),...Object.values(S.bought).filter(x=>x&&x.name)];
  return[[moje,.11],[BASE.filter(f=>!DAN.has(nz(f.name))),.06],[BASE.filter(f=>DAN.has(nz(f.name))),-.02],[DB?DB.L:[],0]]}
// czytnik zdjęć myli pojedyncze znaki, więc klucz jest zgrubny, a trafienie dopuszcza jedną pomyłkę (dwie w długiej nazwie), ale nie w liczbach
export const klucz=n=>nz(n).replace(/[^a-z0-9]/g,'').replace(/o/g,'0').replace(/[il]/g,'1');
const cyfry=n=>(String(n).match(/\d+/g)||[]).join(' ');
export function pamiec(n){ // {f} albo {no:1} z wcześniejszego sprawdzania; undefined, gdy tej nazwy jeszcze nie było
  const k=klucz(n);if(S.par[k])return S.par[k];let b,bd=9;const c=cyfry(n);
  for(const q in S.par){const x=S.par[q];if(!x||Math.abs(q.length-k.length)>2||cyfry(x.n)!==c)continue;const d=lev(q,k);if(d<=(k.length>=12?2:1)&&d<bd){b=x;bd=d}}
  return b}
export function sprawdz(tekst,DB,byly=[]){ // [{n, m:[propozycje], c: numer wybranej albo -1 (pominięta) albo null, sek:'spr'|'ok'|'pom'}]
  const maja=new Set(byly.map(l=>klucz(l.n))),out=[];let ix;
  for(const n of pozycje(tekst)){const k=klucz(n);if(maja.has(k))continue;maja.add(k);
    const z=pamiec(n),nie=nieJedzenie(n),m=dopasuj(n,ix??=indeks(listy(DB)),3),f=m.map(x=>x.f);
    if(z&&z.f){const i=f.findIndex(x=>nz(x.name)===nz(z.f.name));if(i>=0)f.splice(i,1);f.unshift(z.f);f.length=Math.min(3,f.length);out.push({n,m:f,c:0,sek:'ok'})}
    else if(z&&z.no||nie)out.push({n,m:f,c:-1,sek:'pom'});
    else{const s=m[0]?m[0].s:0;out.push({n,m:f,c:s>=MOZE?0:null,sek:s>=PEWNE?'ok':'spr'})}}
  return out}

/* ---------- kupione ostatnio ----------
   S.bought['k:'+nazwa] = {name, kcal, p, f, c, g, code?, d dzień zakupu, x do kiedy na liście, o kolejność z paragonu, u}. Bez ilości. */
const TERMIN={pieczywo:4,drob:4,mieso:4,ryby:4,wedliny:10,mleko:10,jogurty:10,twarogi:10,smietana:10,dania:10,jajka:21,sery:21,napoje:21,owoce:7,warzywa:7};
const PORCJA={jogurty:350,twarogi:200,napoje:500,slodycze:75,slone:50,odzywki:100,dania:450};
const TRWALE=/mrozon|puszk|puszce|konserw|suszon|suche|suchy|sucha/;
export const termin=n=>TRWALE.test(nz(n))?60:TERMIN[grp(n)]||(grp(n)?60:14); // ile dni rzecz zostaje na liście
export function porcja(f,linia){ // ostatnio jedzona, potem cała sztuka z paragonu, gdy tyle się zjada na raz, potem zwykła porcja produktu
  const x=recents(0).find(y=>nz(y.name)===nz(f.name));if(x)return r(x.g);
  const g=sztuka(linia);return g&&g<=(PORCJA[grp(f.name)]||50)?g:r(typG(f))}
export const kid=n=>'k:'+nz(n).replace(/\s+/g,' ').trim();
export const kupione=(t=today())=>Object.values(S.bought).filter(x=>x&&x.name&&x.x>=t&&!x.off);
const czyste=(f,g)=>({name:f.name,kcal:r1(f.kcal),p:r1(f.p),f:r1(f.f),c:r1(f.c),g,...(f.code?{code:f.code}:{})});
export function dodajKupione(L,data){ // zapisuje zatwierdzone linie i poprawki; zwraca liczbę produktów
  const t=today(),d=data&&data<=t&&data>=shift(t,-7)?data:t,u=Date.now(),byly=new Set;
  L.forEach((l,o)=>{const f=l.c>=0&&l.c!==null?l.m[l.c]:null;
    if(l.ruszone&&(f||l.c===-1)){const g=f&&czyste(f,porcja(f,l.n));S.par[klucz(l.n)]={id:klucz(l.n),n:l.n,u,...(g?{f:g}:{no:1})}}
    if(!f)return;const k=kid(f.name);if(byly.has(k))return;byly.add(k);const x=shift(d,termin(f.name)),j=shift(t,1);
    S.bought[k]={id:k,...czyste(f,porcja(f,l.n)),d,x:x>j?x:j,o,u}});
  for(const k in S.bought)if(S.bought[k].x<shift(t,-30))delete S.bought[k]; // dawno po terminie
  return byly.size}
export function kupLista(meal){ // kolejność: co zwykle trafia do posiłku, potem najnowszy zakup, potem kolejność z paragonu
  const rc=recents(meal),ix=n=>{const i=rc.findIndex(y=>nz(y.name)===nz(n));return i<0?1e9:i};
  return kupione().map(x=>{const y=rc[ix(x.name)];return{...x,g:y?y.g:x.g,src:'kupione',kup:1,i:ix(x.name)}}).sort((a,b)=>a.i-b.i||(a.d<b.d?1:a.d>b.d?-1:0)||a.o-b.o)}
