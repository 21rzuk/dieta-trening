// Żywe kropki w czarnym pasie: poziom to zjedzona część dnia, idzie za palcem między dniami, a w spoczynku nic się nie rysuje.
require('./ruch-pomoc')('ruch-kropki',async({p,ok,w,js,ciag,pusc,tap,trening,cicho,rog})=>{
  await js(()=>{window.__r=0;const a=CanvasRenderingContext2D.prototype.clearRect;CanvasRenderingContext2D.prototype.clearRect=function(...q){if(this.canvas.className==='ras')window.__r++;return a.apply(this,q)}});
  const jasno=()=>js(()=>{const c=document.querySelector('.ras');if(!c||!c.width)return-1;const x=c.getContext('2d'),H=c.height,W=c.width,R=[];for(let i=0;i<10;i++){const d=x.getImageData(0,H*i/10|0,W,H/10|0).data;let s=0;for(let j=3;j<d.length;j+=4)s+=d[j]>20?1:0;R.push(s/(d.length/4))}const m=Math.min(...R);return R.filter(v=>v>m*1.8).length});
  await w(1500);const a=await jasno();ok(a>=1&&a<=5,'dziś, ok. 25% dnia: kropki sięgają '+a+' z 10 pasów');
  const n=await js(()=>window.__r);await w(1200);ok(await js(()=>window.__r)===n,'w spoczynku nie ma ani jednej klatki');
  const q=await rog('.di h1');await ciag(80,q.y+90,330,q.y+90,{ms:300,pusc:false});await w(100);const po=await js(()=>window.__r);ok(cicho?po===n:po>n,cicho?'przy przesuwaniu dnia kropki stoją':'przy przesuwaniu dnia kropki idą za palcem');await pusc();await w(1600);
  ok(/Wczoraj/.test(await p.locator('.di h1').textContent()),'przesunięcie zmienia dzień');const b=await jasno();ok(b>a,'wczoraj, ok. 75% dnia: '+b+' z 10 pasów');
  await tap('[data-t=dieta]');await p.reload();await w(1500);const c=await jasno();await ciag(180,q.y+90,215,q.y+90,{ms:200});await w(1500);ok(/Dziś/.test(await p.locator('.di h1').textContent())&&await jasno()===c,'za krótkie przesunięcie: ten sam dzień i ten sam poziom');
  await trening();await tap('.set.nx [data-a=tick]',1800);ok(await jasno()>=4,'w przerwie kropki pokazują, ile jej zostało');await tap('#rest [data-a=restSkip]',1800);ok(await jasno()<=1,'po „Pomiń” opadają')});
