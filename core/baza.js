/* Duża baza produktów (baza.txt) gotowa do szukania od razu po pobraniu. Układa ją tools/baza.mjs z produkty.txt, raz, przy budowaniu: telefon niczego nie czyta wiersz po wierszu,
   tylko patrzy w bajty. Produkt zamienia się w obiekt dopiero, gdy ma się pokazać na ekranie. Bez DOM. Test: tests/spis.js, opis układu pliku: docs/start.md.
   Spis ma dwa piętra: słowa (dwadzieścia parę tysięcy różnych, 0,2 MB zamiast 1,4 MB nazw) i przy każdym słowie lista produktów. Szukany kawałek wystarczy więc znaleźć w słowach.
   Lista słowa: odstępy między numerami produktów, po 7 bitów w bajcie; najniższy bit: to słowo zaczyna nazwę.
   W pliku produkty leżą po kolei nazwami, bo sąsiedzi są wtedy podobni i plik po spakowaniu jest o jedną szóstą mniejszy. Kolejność z produkty.txt (najpierw piekarnie i sieci, potem od najpopularniejszych) to ranga:
   wszystko, co stąd wychodzi, liczy się rangami. */
import {nz,nzCaly} from './util.js?v=1.65.0';
import {stem} from './zdanie.js?v=1.65.0';
export const ZNAK=0x315a5342; // „BSZ1” na początku pliku; inny układ to inny znak i inna nazwa pliku
export const slowaN=n=>n.match(/[\p{L}\p{N},%]+/gu)||[]; // z czego składa się nazwa bez ogonków
const lit=c=>c>96&&c<123,TD=new TextDecoder,TL=new TextDecoder('latin1'),OBCE=/[^\0-\xff]/;
/* Słownik: J to słowa jedno pod drugim, ułożone alfabetycznie, P[i]: gdzie zaczyna się i-te. Przeglądarka przeszukuje taki napis w ułamku milisekundy. */
class Slownik{
  constructor(J,P,n){this.J=J;this.P=P;this.n=n;this.pocz=new Map}
  slowo(i){return this.J.slice(this.P[i],this.P[i+1]-1)}
  od(w){let a=0,b=this.n;while(a<b){const s=a+b>>1;if(this.slowo(s)<w)a=s+1;else b=s}return a} // pierwsze słowo nie wcześniejsze niż w
  zakres(w,f){for(let i=this.od(w);i<this.n&&this.J.startsWith(w,this.P[i]);i++)f(i)} // słowa, które zaczynają się od w
  numer(w){const i=this.od(w);return i<this.n&&this.slowo(i)===w?i:-1}
  ma(w){return this.J.includes(w)}
  // f(i, całe): każde słowo, które ma w sobie w
  gdzie(w,f){const{J,P,n}=this;for(let p=J.indexOf(w),i=0;p>=0;p=J.indexOf(w,P[i])){let b=i+1,s=1;while(b<n&&P[b]<=p){i=b;s*=2;b=Math.min(n,i+s)}while(b-i>1){const s=i+b>>1;if(P[s]<=p)i=s;else b=s}f(i,P[i]===p&&P[i+1]-1===p+w.length);if(++i>=n)return}}
  // słowa o tym samym rdzeniu i dwóch pierwszych literach
  formy(w){const d=w.slice(0,2);let F=this.pocz.get(d);if(!F){this.pocz.set(d,F=new Map);this.zakres(d,i=>{const x=this.slowo(i);if(x.length>2&&/^[a-z]+$/.test(x)){const s=stem(x),a=F.get(s);if(a)a.push(x);else F.set(s,[x])}})}return F.get(stem(w))||[]}
  // stoi w którejś nazwie całe (obok może być liczba)
  jest(w){if(!/^[a-z]+$/.test(w))return false;if(this.numer(w)>=0)return true;const J=this.J;for(let p=J.indexOf(w);p>=0;p=J.indexOf(w,p+1))if(!lit(J.charCodeAt(p-1))&&!lit(J.charCodeAt(p+w.length)))return true;return false}
  // Skąd typoAlts bierze słowa o jedną pomyłkę dalej: pomyłka jest w drugiej połowie, więc zgadza się początek, albo w pierwszej, więc zgadza się koniec, albo to dwie zamienione litery na środku.
  bliskie(w){const o=[];if(w.length<4||!/^[a-z]+$/.test(w))return o;const h=w.length>>1,daj=i=>{const x=this.slowo(i);if(x.length>2&&/^[a-z]+$/.test(x))o.push(x)};this.zakres(w.slice(0,h),daj);this.zakres(w.slice(0,h-1)+w[h]+w[h-1],daj);this.gdzie(w.slice(h),daj);return o}}
/* Lista podstawowa: dwa tysiące nazw to 50 KB, które przegląda się całe w kilkanaście mikrosekund, więc spisu słów nie ma wcale. Nazwy stoją jedna pod drugą w jednym napisie. */
const znakS=c=>lit(c)||c>47&&c<58||c===44||c===37; // z czego jest słowo: mała litera, cyfra, przecinek, procent
export class Nazwy{
  constructor(B){const J=this.J='\n'+nzCaly(B.map(f=>f.name).join('\n'))+'\n',N=this.N=J.slice(1,-1).split('\n'),P=this.P=new Uint32Array(N.length+1);let p=1;N.forEach((n,i)=>{P[i]=p;p+=n.length+1});P[N.length]=p}
  // f(i): nazwy, w których stoi w; cale: tylko jako całe słowo; od: tylko na początku nazwy
  gdzie(w,f,cale){const{J,P}=this;let i=0;for(let p=J.indexOf(w);p>=0;p=J.indexOf(w,p)){if(cale&&(znakS(J.charCodeAt(p-1))||znakS(J.charCodeAt(p+w.length)))){p++;continue}i=this.ktora(p,i);f(i);p=P[i+1]}}
  ktora(p,a=0){const P=this.P;let b=P.length-1;while(b-a>1){const s=a+b>>1;if(P[s]<=p)a=s;else b=s}return a}
  numer(n){const J=this.J,x=n+'\n';for(let p=J.indexOf(x);p>=0;p=J.indexOf(x,p+1))if(J.charCodeAt(p-1)===10)return this.ktora(p);return-1}
  odS(w,f){for(let p=this.J.indexOf('\n'+w);p>=0;p=this.J.indexOf('\n'+w,p+1))f(this.ktora(p+1))} // nazwy, które zaczynają się od w
  ma(w){return this.J.includes(w)}
  // słowa z samych liter, od trzech w górę, które mają w sobie w; pocz: tylko zaczynające się od w
  slowaZ(w,pocz,f){const J=this.J;for(let p=J.indexOf(w);p>=0;){let a=p,b=p+w.length;if(!pocz||!znakS(J.charCodeAt(p-1))){while(znakS(J.charCodeAt(a-1)))a--;while(znakS(J.charCodeAt(b)))b++;const x=J.slice(a,b);if(x.length>2&&/^[a-z]+$/.test(x))f(x)}p=J.indexOf(w,b)}}
  formy(w){const o=new Set,s=stem(w);this.slowaZ(w.slice(0,2),1,x=>{if(!o.has(x)&&stem(x)===s)o.add(x)});return[...o]}
  bliskie(w){const o=new Set,daj=x=>{o.add(x)};if(w.length>3&&/^[a-z]+$/.test(w)){const h=w.length>>1;this.slowaZ(w.slice(0,h),1,daj);this.slowaZ(w.slice(0,h-1)+w[h]+w[h-1],1,daj);this.slowaZ(w.slice(h),0,daj)}return[...o]}}
/* „coca-cola”, „m&m”: w słowniku stoją kawałki, a cały zapis sprawdza się w nazwie */
export const kawalki=w=>{const K=slowaN(w);return K.length===1&&K[0]===w?null:K};

export class Baza{
  constructor(buf){const H=new Uint32Array(buf,0,16);if(H[0]!==ZNAK)throw Error('baza');const[,n,fir,t,,dS,dO,dL,dN,dC]=H;let o=64;const b=(T,ile)=>{const x=new T(buf,o,ile);o+=x.byteLength;return x};
    this.n=n;this.fir=fir; // ile produktów; ile z piekarni i sieci, mają najniższe rangi
    this.kody=b(Float64Array,n);this.nazP=b(Uint32Array,Math.ceil(n/8));const R=this.rangi=b(Uint16Array,n),ile=b(Uint16Array,t),dl=b(Uint8Array,t);this.licz=b(Uint8Array,n*10);this.sam=b(Uint8Array,n); // licz: pięć liczb razy 10, osobno młodsze i starsze bajty; sam: z ilu słów jest sama marka („pepsi” 1, „red bull” 2)
    const S=b(Uint8Array,dS);this.obce=b(Uint8Array,dO);this.obP=H[4];this.listy=b(Uint8Array,dL);this.nazwy=b(Uint8Array,dN);this.cz=b(Uint8Array,dC);
    const P=new Uint32Array(H[4]+1),Q=this.Q=new Uint32Array(t+1);let p=1,q=0;for(let i=0;i<t;i++){if(i<=H[4])P[i]=p;Q[i]=q;p+=dl[i]+1;q+=ile[i]}if(H[4]===t)P[t]=p;Q[t]=q;
    this.slowa=new Slownik(TL.decode(S),P,H[4]);this.pam=new Map;this.w=Math.ceil(n/32);this.poz=new Uint16Array(n);for(let i=0;i<n;i++)this.poz[R[i]]=i}
  get(r){let x=this.pam.get(r);if(!x){const i=this.poz[r];this.pam.set(r,x=this.obiekt(i,TD.decode(this.nazwy.subarray(...this.gdzieN(i)))))}return x}
  gdzieN(i){const B=this.nazwy;let p=this.nazP[i>>3];for(let k=i&7;k;k--)p=B.indexOf(10,p)+1;return[p,B.indexOf(10,p)]}
  obiekt(i,l,z=nzCaly(l)){const[name,pl,cala]=l.split('|'),[nb,nl]=z.split('|'),L=this.licz,n=this.n,c=this.kody[i],ile=k=>(L[i+2*k*n]+256*L[i+(2*k+1)*n])/10;
    return{code:c?String(c).slice(1):'',name,kcal:ile(0),p:ile(1),f:ile(2),c:ile(3),g:ile(4),n:nb+(pl?' '+nl:''),...(pl?{nb}:{}),...(cala?{firma:nb.slice(nb.lastIndexOf('('))+' '+pl,cala:+cala}:{}),src:''}}
  // wszystko naraz: tylko tam, gdzie porównuje się z każdym produktem (paragon, podpowiedź do własnego produktu)
  get L(){if(!this.cale){const N=TD.decode(this.nazwy).split('\n'),Z=nzCaly(N.join('\n')).split('\n');this.cale=Array.from(this.poz,(i,r)=>{let x=this.pam.get(r);if(!x)this.pam.set(r,x=this.obiekt(i,N[i],Z[i]));return x})}return this.cale}
  kod(c){const i=/^\d{1,15}$/.test(c)?this.kody.indexOf(+('1'+c)):-1;return i<0?undefined:this.get(this.rangi[i])}
  // nazwy piekarni i sieci bez ogonków, po kolei: jeden napis naraz zamiast obiektu na każdą
  get nF(){if(!this.nazF){const B=this.nazwy,K=[];for(let r=0;r<this.fir;r++)K.push(this.gdzieN(this.poz[r]));const X=new Uint8Array(K.reduce((s,[a,b])=>s+b-a+1,0)).fill(10);let p=0;for(const[a,b]of K){X.set(B.subarray(a,b),p);p+=b-a+1}this.nazF=nzCaly(TD.decode(X)).split('\n').slice(0,-1).map(l=>{const[nb,nl]=l.split('|');return nb+(nl?' '+nl:'')})}return this.nazF}
  get F(){return this.siec??=Array.from({length:this.fir},(_,i)=>this.get(i))}
  lista(k,f){const{rangi:R,listy:B}=this;for(let q=this.Q[k],e=this.Q[k+1],i=-1;q<e;){let x=B[q++],d=x&127;for(let s=7;x>127;s+=7){x=B[q++];d|=(x&127)<<s}i+=d>>1;f(R[i],d&1)}} // f(ranga, czy to słowo zaczyna nazwę) dla każdego produktu ze słowem k
  obce2(w,f){(this.obT??=TD.decode(this.obce).split('\n')).forEach((x,i)=>{if(f(x))w(this.obP+i)})} // cyrylica i znaki, które nie mieszczą się w jednym bajcie
  /* Zestawy produktów to bity na rangach. zbior: produkty ze słowem w (także w środku innego słowa): w: wszystkie, p: gdy to słowo zaczyna nazwę, c: gdy stoi całe. odmiany dokłada te, w których stoi całe któreś z odm.
     pierwsze: tylko nazwy, które zaczynają się od w albo odmiany, bez zaglądania w środek innych słów, i f: piekarnie i sieci z odmianą gdziekolwiek; null, gdy trzeba użyć zbior */
  zbior(w){const W=new Uint32Array(this.w),P=new Uint32Array(this.w),C=new Uint32Array(this.w),K=kawalki(w),daj=(k,c)=>this.lista(k,(r,p)=>{const b=1<<r,j=r>>5;W[j]|=b;if(p)P[j]|=b;if(c)C[j]|=b});
    if(K){let A=null;for(const k of K){const z=this.zbior(k).w;A=A?A.map((x,i)=>x&z[i]):z}if(A)numery(A,r=>{if(this.get(r).n.includes(w)){W[r>>5]|=1<<r;P[r>>5]|=1<<r}})}
    else{if(!OBCE.test(w))this.slowa.gdzie(w,daj);this.obce2(k=>daj(k,1),x=>x.includes(w))}return{w:W,p:P,c:C}}
  odmiany(z,odm){const o={w:z.w.slice(),p:z.p.slice(),c:z.c.slice()};for(const x of odm){const k=this.slowa.numer(x);if(k>=0)this.lista(k,(r,p)=>{const b=1<<r,j=r>>5;o.w[j]|=b;o.c[j]|=b;if(p)o.p[j]|=b})}return o}
  pierwsze(w,odm){if(kawalki(w)||OBCE.test(w))return null;const P=new Uint32Array(this.w),f=new Uint8Array(this.fir),daj=k=>this.lista(k,(r,p)=>{if(p)P[r>>5]|=1<<r});
    this.slowa.zakres(w,daj);this.obce2(daj,x=>x.startsWith(w));for(const x of odm){const k=this.slowa.numer(x);if(k>=0)this.lista(k,(r,p)=>{if(p)P[r>>5]|=1<<r;if(r<this.fir)f[r]=1})}return{P,f}}
  ma(w){return kawalki(w)||OBCE.test(w)?this.zbior(w).w.some(Boolean):this.slowa.ma(w)}
  // czy jest produkt, w którego nazwie stoi całe q (bez ogonków, może być kilka słów) i na który zgadza się f
  jest(q,f){let A=null;for(const w of q.split(/\s+/))if(w){const{w:b}=this.zbior(w);if(A)for(let i=0;i<b.length;i++)A[i]&=b[i];else A=b}return!!A&&numery(A,i=>f(this.get(i)))}
  kodZ(name){return this.jest(nz(name),f=>!!f.code&&f.name===name)} // czy produkt o tej nazwie ma kod kreskowy
  czeste(w){return(this.czT??=TL.decode(this.cz)).includes('\n'+w+'\n')}}
/* numery z zaznaczonych bitów po kolei, aż f powie dość */
export const numery=(A,f)=>{for(let j=0;j<A.length;j++)for(let x=A[j];x;x&=x-1)if(f(j*32+31-Math.clz32(x&-x)))return true;return false};
