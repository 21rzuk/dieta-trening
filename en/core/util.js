/* Rdzeń: liczby, daty i drobne pomocnicze. Bez DOM i bez localStorage, więc działa też w Node (testy) i w każdej powłoce. */
for(const P of[Array.prototype,String.prototype])P.at||Object.defineProperty(P,'at',{configurable:true,writable:true,value(i){i=Math.trunc(i)||0;return this[i<0?i+this.length:i]}}); // iPhone sprzed iOS 15.4 nie zna .at()
export const r=x=>Math.round(x||0), r1=x=>Math.round((x||0)*10)/10, d1=x=>String(r1(x)).replace(',','.'), num=v=>{const n=parseFloat(String(v??'').replace(',','.'));return isFinite(n)?n:0};
// Tekst z pola, którego nie wolno zapisać jako liczby: minus, litery, dwa przecinki albo więcej niż max. Puste pole jest w porządku.
export const badNum=(v,max)=>{const s=String(v??'').trim();return s!==''&&!(/^(\d+([.,]\d*)?|[.,]\d+)$/.test(s)&&num(s)<=max)};
export const pl=(n,a,b,c)=>n+' '+(n===1?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c);
export const nz=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0142/g,'l');
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
export const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
export const today=()=>dk(new Date()), pd=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)};
export const shift=(k,n)=>{const d=pd(k);d.setDate(d.getDate()+n);return dk(d)};
export const DN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
export const dlabel=k=>k===today()?'Today':k===shift(today(),-1)?'Yesterday':k===shift(today(),1)?'Tomorrow':DN[pd(k).getDay()];
export const dshort=k=>{const d=pd(k);return d.getDate()+' '+MN[d.getMonth()]};
export const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
export const e1=(w,rp)=>w*(1+rp/30);
export const same=(a,b)=>a.trim().toLowerCase()===b.trim().toLowerCase();
export const ago=t=>{const d=new Date(t),hm=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0');return(dk(d)===today()?'today':dshort(dk(d)))+' at '+hm};
export const monday=()=>shift(today(),-((new Date().getDay()+6)%7));
export const yr=a=>{const f=a[0],l=a[a.length-1];if(f&&l&&f.k&&l.k&&f.k.slice(0,4)!==l.k.slice(0,4)){f.x+=' '+f.k.slice(0,4);l.x+=' '+l.k.slice(0,4)}return a}; // rok na osi, gdy wykres obejmuje dwa lata
export const zl=v=>(Math.round(v*100)/100).toFixed(2).replace(',','.')+' PLN';
export const nb=t=>t.replace(/(\d) (?=(kg|g|ml|l|szt)\b)/g,'$1\u00a0'); // liczba nie odrywa się od jednostki
export const usd=x=>x<.01?'less than 0.01 USD':'about '+x.toFixed(2).replace(',','.')+' USD';
