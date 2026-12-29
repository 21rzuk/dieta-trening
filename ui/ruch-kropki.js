/* ---------- żywe kropki w czarnym pasie ----------
   Dieta: sięgają tak wysoko, jak pełny jest dzień; przy przesuwaniu dnia palcem poziom przechodzi w poziom sąsiedniego dnia. Przerwa w treningu: poziom opada razem z czasem.
   Dotknięcie, zapisana seria i zdarzenie „fala” puszczają po nich falę. */
import {Pole,calm,na,$} from './ruch.js?v=1.51.1';
const ras=new Pole({klasa:'ras',s:7,min:1,max:3.1,kol:'rgba(255,255,255,.2)'});let poz=0,poz0=0;
const poziom=(p,ch=0)=>{poz=p;ras.cel((x,y)=>{const Y=(y+.5)/ras.R,g=1-p+Math.sin(x*.21+ch)*.035*(p>0&&p<1);const u=(Y-g)*ras.R/3.2;return ras.min+(u<=0?0:u>=1?1:u)*(1.9)})}; // miękka krawędź na trzy rzędy, lekko pofalowana
function wstaw(p){ // po każdym narysowaniu ekranu: ta sama tablica wraca do nowego paska, więc kropki płyną dalej, zamiast zaczynać od nowa
  const b=$('#v .band:not(.plain)');if(!b){return}b.classList.add('zr');b.prepend(ras.c);poziom(poz0=Math.max(0,Math.min(1,p)))}
export const ustawPoziom=p=>{if(ras.c.isConnected&&Math.abs(p-poz)>.004)poziom(Math.max(0,Math.min(1,p)))};
export const przeciag=(a,b,k,dx)=>{if(ras.c.isConnected&&!calm())poziom(a+(b-a)*Math.min(1,k),dx*.03)}; // palec przesuwa dzień: poziom idzie do sąsiedniego dnia
function falaZ({el,m=1}){const q=el&&el.getBoundingClientRect(),b=ras.c.isConnected&&ras.c.getBoundingClientRect();if(q&&b)ras.fala(q.left+q.width/2-b.left,q.top+q.height/2-b.top,m)}
addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.band.zr');if(b){const q=ras.c.getBoundingClientRect();ras.fala(e.clientX-q.left,e.clientY-q.top,.55)}},true);
addEventListener('resize',()=>{if(ras.c.isConnected)poziom(poz)});
na('fala',falaZ);
na('seria',()=>{if(!calm())setTimeout(()=>{if(ras.c.isConnected)ras.fala(ras.W/2,ras.H+10,1.3)},$('.sztg')?300:0)}); // ze sztangą fala czeka, aż ciężar spadnie
export const kropkiInit=f=>{na('po',()=>wstaw(f()))};export const kropkiWroc=()=>poziom(poz0);
