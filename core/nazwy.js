/* Krótka lista nazw (podstawowa, dwa tysiące) jako jeden napis, nazwa pod nazwą, bez ogonków. To 50 KB: przejrzenie całej trwa kilka mikrosekund, więc spisu słów nie ma, a układa się od razu.
   Używa jej szukanie (core/szukaj.js) i czytanie zdań (core/zdanie.js). Bez DOM. Test: tests/spis.js. */
import {nzCaly} from './util.js?v=1.65.0';
export const bezOgonkow=B=>nzCaly(B.map(f=>f.name).join('\n')).split('\n'); // nz dla wszystkich nazw naraz
const lit=c=>c>96&&c<123,znakS=c=>lit(c)||c>47&&c<58||c===44||c===37; // z czego jest słowo w szukaniu: mała litera, cyfra, przecinek, procent
export class Nazwy{
  constructor(N){const P=this.P=new Uint32Array(N.length+1);let p=1;for(let i=0;i<N.length;i++){P[i]=p;p+=N[i].length+1}P[N.length]=p;this.N=N;this.J='\n'+N.join('\n')+'\n'}
  ktora(p,a=0){const P=this.P;let b=P.length-1;while(b-a>1){const s=a+b>>1;if(P[s]<=p)a=s;else b=s}return a} // w której nazwie leży miejsce p
  // f(i): nazwy, w których stoi w; osobno: tylko gdy tuż obok nie ma znaku, dla którego osobno(znak) jest prawdą
  gdzie(w,f,osobno){const{J,P}=this;let i=0;for(let p=J.indexOf(w);p>=0;p=J.indexOf(w,p)){if(osobno&&(osobno(J.charCodeAt(p-1))||osobno(J.charCodeAt(p+w.length)))){p++;continue}i=this.ktora(p,i);f(i);p=P[i+1]}}
  cale(w,f){this.gdzie(w,f,znakS)} // jako całe słowo
  numer(n){const J=this.J,x=n+'\n';for(let p=J.indexOf(x);p>=0;p=J.indexOf(x,p+1))if(J.charCodeAt(p-1)===10)return this.ktora(p);return-1}
  od(w,f){for(let p=this.J.indexOf('\n'+w);p>=0;p=this.J.indexOf('\n'+w,p+1))f(this.ktora(p+1))} // nazwy, które zaczynają się od w
  ma(w){return this.J.includes(w)}
  // słowa z samych liter, od trzech w górę, które mają w sobie w; pocz: tylko zaczynające się od w
  slowaZ(w,pocz,f){const J=this.J;for(let p=J.indexOf(w);p>=0;){let a=p,b=p+w.length;if(!pocz||!znakS(J.charCodeAt(p-1))){while(znakS(J.charCodeAt(a-1)))a--;while(znakS(J.charCodeAt(b)))b++;const x=J.slice(a,b);if(x.length>2&&/^[a-z]+$/.test(x))f(x)}p=J.indexOf(w,b)}}
  // słowa o jedną pomyłkę od w (komentarz przy bliskie w core/baza.js)
  bliskie(w){const o=new Set,daj=x=>{o.add(x)};if(w.length>3&&/^[a-z]+$/.test(w)){const h=w.length>>1;this.slowaZ(w.slice(0,h),1,daj);this.slowaZ(w.slice(0,h-1)+w[h]+w[h-1],1,daj);this.slowaZ(w.slice(h),0,daj)}return[...o]}}
