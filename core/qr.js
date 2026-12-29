/* Rdzeń: kod QR z tekstu, bez zależności. Kod składa się z kawałków: zwykły tekst (bajty) i część z samych cyfr, wielkich liter i $%*+-./: (o połowę ciaśniejsza).
   qr([tekst, tekst…]) = {n: bok, v: wersja, d: Uint8Array n×n, 1 = czarne pole}; null, gdy tekst się nie mieści. Korekcja M, a gdy to za dużo, L.
   Bez DOM. Test: tests/podaj.js (każdy kod czyta prawdziwy czytnik z vendor/). */
export const VER='1.53.0'; // porównuje ją ui/app.js (taSama)
const EK={L:[7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],M:[10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28]}, // bajty korekcji w bloku
  BL={L:[1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],M:[1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49]}; // bloki
const AN='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
const surowe=v=>{let r=(16*v+128)*v+64;if(v>1){const a=Math.floor(v/7)+2;r-=(25*a-10)*a-55;if(v>6)r-=36}return r}; // pola na dane i korekcję
const pojemnosc=(v,k)=>(surowe(v)>>3)-EK[k][v-1]*BL[k][v-1];
const mnoz=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=z<<1^(z>>>7)*0x11D;z^=(y>>>i&1)*x}return z};
function dzielnik(n){const o=new Uint8Array(n);o[n-1]=1;let q=1;for(let i=0;i<n;i++){for(let j=0;j<n;j++){o[j]=mnoz(o[j],q);if(j+1<n)o[j]^=o[j+1]}q=mnoz(q,2)}return o}
function reszta(d,g){const o=new Uint8Array(g.length);for(const b of d){const f=b^o[0];o.copyWithin(0,1);o[o.length-1]=0;for(let i=0;i<g.length;i++)o[i]^=mnoz(g[i],f)}return o}
export function qr(teksty,maks=40){
  const seg=[].concat(teksty).map(t=>[...t].every(c=>AN.includes(c))?{a:1,t}:{a:0,b:new TextEncoder().encode(t)}),
    dl=v=>seg.reduce((s,x)=>{const n=x.a?x.t.length:x.b.length,l=x.a?v<10?9:v<27?11:13:v<10?8:16;return s+4+l+(x.a?(n>>1)*11+n%2*6:n*8)},0);
  let v=0,k='M';for(k of['M','L']){for(v=1;v<=maks&&dl(v)>pojemnosc(v,k)*8;v++);if(v<=maks&&(v<=16||k==='L'))break}if(v>maks)return null; // powyżej wersji 16 ważniejsze są duże pola niż większa korekcja
  const bity=[],dod=(x,n)=>{for(let i=n-1;i>=0;i--)bity.push(x>>>i&1)};
  for(const x of seg){if(x.a){dod(2,4);dod(x.t.length,v<10?9:v<27?11:13);for(let i=0;i<x.t.length;i+=2)i+1<x.t.length?dod(AN.indexOf(x.t[i])*45+AN.indexOf(x.t[i+1]),11):dod(AN.indexOf(x.t[i]),6)}else{dod(4,4);dod(x.b.length,v<10?8:16);for(const b of x.b)dod(b,8)}}
  const P=pojemnosc(v,k)*8;dod(0,Math.min(4,P-bity.length));dod(0,(8-bity.length%8)%8);for(let p=236;bity.length<P;p^=253)dod(p,8);
  const dane=new Uint8Array(P/8);bity.forEach((b,i)=>dane[i>>3]|=b<<7-(i&7));
  const nb=BL[k][v-1],ne=EK[k][v-1],cale=surowe(v)>>3,krotkie=nb-cale%nb,kd=Math.floor(cale/nb)-ne,g=dzielnik(ne),bl=[];for(let i=0,p=0;i<nb;i++){const n=kd+(i<krotkie?0:1),d=dane.subarray(p,p+n);p+=n;bl.push({d,e:reszta(d,g)})}
  const kod=[];for(let i=0;i<=kd;i++)for(const b of bl)if(i<b.d.length)kod.push(b.d[i]);for(let i=0;i<ne;i++)for(const b of bl)kod.push(b.e[i]);
  const n=v*4+17,d=new Uint8Array(n*n),f=new Uint8Array(n*n),st=(x,y,c)=>{if(x<0||y<0||x>=n||y>=n)return;d[y*n+x]=c?1:0;f[y*n+x]=1}; // f: pola stałe
  for(let i=0;i<n;i++){st(6,i,i%2===0);st(i,6,i%2===0)}
  for(const[a,b]of[[3,3],[n-4,3],[3,n-4]])for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const q=Math.max(Math.abs(x),Math.abs(y));st(a+x,b+y,q!==2&&q!==4)}
  const po=[];if(v>1){const a=Math.floor(v/7)+2,s=Math.floor((v*8+a*3+5)/(a*4-4))*2;po.push(6);for(let i=0,p=n-7;i<a-1;i++,p-=s)po.splice(1,0,p)}
  po.forEach((a,i)=>po.forEach((b,j)=>{const m=po.length-1;if(i===0&&j===0||i===0&&j===m||i===m&&j===0)return;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)st(a+x,b+y,Math.max(Math.abs(x),Math.abs(y))!==1)}));
  const opis=m=>{const q=(k==='L'?1:0)<<3|m;let e=q;for(let i=0;i<10;i++)e=e<<1^(e>>>9)*0x537;const b=(q<<10|e)^0x5412,z=i=>b>>>i&1;
    for(let i=0;i<=5;i++)st(8,i,z(i));st(8,7,z(6));st(8,8,z(7));st(7,8,z(8));for(let i=9;i<15;i++)st(14-i,8,z(i));for(let i=0;i<8;i++)st(n-1-i,8,z(i));for(let i=8;i<15;i++)st(8,n-15+i,z(i));st(8,n-8,1)};opis(0);
  if(v>6){let e=v;for(let i=0;i<12;i++)e=e<<1^(e>>>11)*0x1F25;const b=v<<12|e;for(let i=0;i<18;i++){const a=n-11+i%3,c=Math.floor(i/3);st(a,c,b>>>i&1);st(c,a,b>>>i&1)}}
  for(let i=0,r=n-1;r>=1;r-=2){if(r===6)r=5;for(let w=0;w<n;w++)for(let j=0;j<2;j++){const x=r-j,y=(r+1&2)===0?n-1-w:w;if(!f[y*n+x]&&i<kod.length*8){d[y*n+x]=kod[i>>3]>>>7-(i&7)&1;i++}}}
  const MA=[(x,y)=>(x+y)%2,(x,y)=>y%2,x=>x%3,(x,y)=>(x+y)%3,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2,(x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2];
  const maska=m=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!f[y*n+x]&&MA[m](x,y)===0)d[y*n+x]^=1};
  const kara=()=>{let s=0,c=0;const W=[1,0,1,1,1,0,1];for(const o of[0,1])for(let y=0;y<n;y++){let r=0,p=-1;for(let x=0;x<n;x++){const q=o?d[x*n+y]:d[y*n+x];if(q===p){r++;if(r===5)s+=3;else if(r>5)s++}else{p=q;r=1}
        if(x<=n-7&&W.every((w,i)=>(o?d[(x+i)*n+y]:d[y*n+x+i])===w)){const cz=a=>a<0||a>=n||!(o?d[a*n+y]:d[y*n+a]);if([1,2,3,4].every(i=>cz(x-i)))s+=40;if([7,8,9,10].every(i=>cz(x+i)))s+=40}}}
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){c+=d[y*n+x];if(x&&y&&d[y*n+x]===d[y*n+x-1]&&d[y*n+x]===d[(y-1)*n+x]&&d[y*n+x]===d[(y-1)*n+x-1])s+=3}
    return s+Math.max(0,Math.ceil(Math.abs(c*20-n*n*10)/(n*n))-1)*10};
  let naj=0,ile=1/0;for(let m=0;m<8;m++){maska(m);opis(m);const s=kara();if(s<ile){ile=s;naj=m}maska(m)}maska(naj);opis(naj);
  return{n,v,k,d}}
