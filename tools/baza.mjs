/* Układa produkty.txt w baza.txt, gotową do szukania od razu po pobraniu (czyta ją core/baza.js, opis układu: docs/start.md).
   node tools/baza.mjs            po każdej zmianie produkty.txt, a potem nowe DBV w core/foods.js
   node tools/baza.mjs --sprawdz  czy baza.txt pasuje do produkty.txt (robi to też tests/spis.js) */
import fs from 'fs';import path from 'path';import {fileURLToPath,pathToFileURL} from 'url';
const R=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),V=fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)[1],I=f=>import(pathToFileURL(path.join(R,f)).href+'?v='+V);
const{nz,nzCaly}=await I('core/util.js'),{stem}=await I('core/zdanie.js'),{sama}=await I('core/szukaj.js'),{Baza,ZNAK,slowaN}=await I('core/baza.js');
/* produkty.txt na obiekty, wiersz po wierszu: wzór, z którym test porównuje to, co czyta telefon. n: nazwa bez ogonków z polskimi słowami, nb: sama nazwa, gdy są też słowa */
export function czytaj(t=fs.readFileSync(path.join(R,'produkty.txt'),'utf8')){const L=[];for(const l of t.split('\n')){if(!l||l[0]==='#')continue;const a=l.split('|');if(a.length<6)continue;const nb=nzCaly(a[1]);
  L.push({code:a[0],name:a[1],kcal:+a[2],p:+a[3],f:+a[4],c:+a[5],g:+a[6]||100,n:nb+(a[7]?' '+nzCaly(a[7]):''),...(a[7]?{nb}:{}),...(a[8]?{firma:nb.slice(nb.lastIndexOf('('))+' '+a[7],cala:+a[8]}:{}),src:''})}return L}
/* Jedno słowo znaczy w bazie coś dopiero, gdy zaczyna się od niego kilka nazw albo to marka w nawiasie (rzadka w core/nazwa.js). Słowa i rdzenie (z ~ na początku), które mają więcej niż dwie nazwy. */
function czeste(L){const H=new Map,P=new Map,d=(k,n)=>H.set(k,(H.get(k)||0)+n);
  for(const f of L){const n=f.nb||f.n,e=n.trimEnd(),p=e.endsWith(')')?e.lastIndexOf('('):-1,b=p>=0&&!e.slice(p+1,-1).includes(')'),g=(b?n.slice(0,p):n).match(/[a-z0-9]+/);if(g)P.set(g[0],(P.get(g[0])||0)+1);if(b)for(const m of e.slice(p+1,-1).match(/[a-z0-9]+/g)||[])d(m,1)}
  for(const[w,n]of P){d(w,n);d('~'+stem(w),n)}return[...H].filter(x=>x[1]>2).map(x=>x[0]).sort()}
export function uloz(L){const n=L.length,fir=L.filter(f=>f.firma).length,blad=m=>{throw Error(m)};
  if(L.slice(0,fir).some(f=>!f.firma))blad('produkty z piekarni i sieci mają stać na początku (tools/miejsca.py)');
  if(n>65535)blad('ranga nie mieści się w 16 bitach');
  const kody=new Float64Array(n),rangi=new Uint16Array(n),licz=new Uint8Array(n*10),sam=new Uint8Array(n),N=[],nazP=new Uint32Array(Math.ceil(n/8)),T=new Map;let o=0;
  L.map((f,r)=>[f,r]).sort(([a,x],[b,y])=>a.n<b.n?-1:a.n>b.n?1:x-y).forEach(([f,r],i)=>{rangi[i]=r;if(f.code&&!/^\d{1,15}$/.test(f.code))blad('kod '+f.code);if(f.code)kody[i]=+('1'+f.code);
    [f.kcal,f.p,f.f,f.c,f.g].forEach((x,k)=>{const y=Math.round(x*10);if(y/10!==x||y<0||y>65535)blad(`${f.name}: ${x} nie jest na jedno miejsce po przecinku`);licz[i+2*k*n]=y&255;licz[i+(2*k+1)*n]=y>>8});
    const pl=f.nb?f.pl:'',b=Buffer.from(f.name+(pl||f.firma?'|'+pl:'')+(f.firma?'|'+f.cala:''));if(i%8===0)nazP[i>>3]=o;o+=b.length+1;N.push(b,Buffer.from('\n'));
    const s=sama(f.name);if(s&&f.n.startsWith(s))sam[i]=Math.min(255,s.split(' ').length);
    const z=f.n.replace(/\([^)]*\)?/g,m=>' '.repeat(m.length)),pierw=(slowaN(z).find(w=>/[a-z0-9,%]/.test(w))||''),gdzie=pierw?z.indexOf(pierw):-1;let q=0;
    for(const w of slowaN(f.n)){const k=f.n.indexOf(w,q),pierwsze=k===gdzie;q=k+w.length;let a=T.get(w);if(!a)T.set(w,a=[]);const y=a[a.length-1];if(y&&y[0]===i)y[1]||=pierwsze;else a.push([i,pierwsze])}});
  const obce=w=>/[^\0-\xff]/.test(w),W=[...T.keys()].sort((a,b)=>obce(a)-obce(b)||(a<b?-1:1)),obP=W.findIndex(obce)<0?W.length:W.findIndex(obce),ile=new Uint16Array(W.length),dl=new Uint8Array(W.length),B=[];
  W.forEach((w,k)=>{const a=B.length;let p=-1;for(const[i,z]of T.get(w)){let d=(i-p)*2+(z?1:0);p=i;while(d>127){B.push(d&127|128);d>>=7}B.push(d)}if(B.length-a>65535||w.length>255)blad('za długie: '+w);ile[k]=B.length-a;dl[k]=w.length});
  const u8=x=>new Uint8Array(x.buffer,x.byteOffset,x.byteLength),S=Buffer.from('\n'+W.slice(0,obP).join('\n')+'\n','latin1'),O=Buffer.from(W.slice(obP).join('\n')),C=Buffer.from('\n'+czeste(L).join('\n')+'\n','latin1'),D=Buffer.concat(N),
    H=new Uint32Array([ZNAK,n,fir,W.length,obP,S.length,O.length,B.length,D.length,C.length,0,0,0,0,0,0]);
  return Buffer.concat([H,kody,nazP,rangi,ile,dl,licz,sam,S,O,Uint8Array.from(B),D,C].map(u8))}
const surowe=()=>{const L=czytaj(),P=fs.readFileSync(path.join(R,'produkty.txt'),'utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>l.split('|')).filter(a=>a.length>5);L.forEach((f,i)=>{f.pl=P[i][7]||''});return L};
export const nowa=()=>uloz(surowe());
/* to, co czyta telefon; też dla testów */
export const baza=(b=fs.readFileSync(path.join(R,'baza.txt')))=>new Baza(new Uint8Array(b).buffer);
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const b=nowa(),p=path.join(R,'baza.txt'),ta=fs.existsSync(p)&&fs.readFileSync(p).equals(b);
  if(process.argv.includes('--sprawdz')){console.log(ta?'baza.txt pasuje do produkty.txt':'baza.txt jest stara: node tools/baza.mjs, potem nowe DBV w core/foods.js');process.exit(ta?0:1)}
  fs.writeFileSync(p,b);console.log(ta?'bez zmian':'zapisane',b.length,'bajtów. Zmienione? Nowe DBV w core/foods.js')}
