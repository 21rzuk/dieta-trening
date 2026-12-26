// W święta i trzy dni po nich na dole Diety najpierw stoi pytanie o świąteczny stół (core/stol.js), więc test o czym innym nie widzi swojego ekranu.
// require('./zwykly-dzien') mówi, o ile dni cofnąć datę testu, żeby trafić na zwykły dzień (pełne tygodnie, poza świętami 0). Zegara Node'a nie zmienia, bo rozstraja to zegar Playwrighta.
const D=Date,DZ=864e5,dd=n=>String(n).padStart(2,'0'),md=d=>dd(d.getMonth()+1)+'-'+dd(d.getDate());
const wielkanoc=y=>{const a=y%19,b=y/100|0,c=y%100,d=b>>2,e=b%4,f=(b+8)/25|0,g=(b-f+1)/3|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,q=h+l-7*m+114;return new D(y,(q/31|0)-1,q%31+1,12)};
const swieto=d=>/^(12-2[4-6]|12-31|05-0[13])$/.test(md(d))||[0,1,-52].some(n=>md(new D(+wielkanoc(d.getFullYear())+n*DZ))===md(d));
let ile=0;while([0,1,2,3].some(n=>swieto(new D(D.now()-(ile+n)*DZ))))ile+=7;
module.exports=ile;
