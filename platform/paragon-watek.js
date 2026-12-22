/* Osobny wątek czytnika zdjęć paragonu (uruchamia go paragon-zdjecie.js): pobiera modele i liczy, żeby ekran się nie zacinał.
   Wiadomości: {typ:'start', pliki, maks} → {ile, z} (postęp w bajtach) → {id, ok:1}; {typ:'linie'|'litery', dane, dims} → {id, ok:1, dane, dims}. */
let sesje=null,ort=null;
/* onnxruntime rezerwuje do 4 GB pamięci współdzielonej i Safari na iPhonie potrafi odmówić. Limit 1 GB, a przy odmowie po połowie.
   Bardzo małe maksima (sprawdzanie możliwości przeglądarki) przechodzą bez zmian. */
function limit(maks){
  const M=WebAssembly.Memory;
  WebAssembly.Memory=function(d){if(!d.shared||d.maximum<=4096)return new M(d);let e;
    for(let m=Math.min(d.maximum,maks);m>=Math.max(d.initial,2048);m=Math.floor(m/2))try{return new M({...d,maximum:m})}catch(x){e=x}
    throw e||new RangeError('pamięć')};
  WebAssembly.Memory.prototype=M.prototype;
}
async function pobierz(adres,bajty,postep){ // serwer kompresuje pliki, więc postęp z odebranych bajtów, nie z Content-Length
  const r=await fetch(adres);if(!r.ok)throw new Error(adres+' '+r.status);
  const o=new Uint8Array(bajty),c=r.body.getReader();let i=0;
  for(;;){const{done,value}=await c.read();if(done)break;if(i+value.length>bajty)throw new Error('rozmiar '+adres);o.set(value,i);i+=value.length;postep(value.length)}
  if(i!==bajty)throw new Error('rozmiar '+adres);return o;
}
async function start({pliki,maks}){
  limit(maks);const z=pliki.linie[1]+pliki.litery[1]+pliki.wasm[1];let ile=0,byl=0;
  const p=n=>{ile+=n;if(ile-byl>2e5||ile===z){byl=ile;postMessage({ile,z})}};
  const [m,a,b,w]=await Promise.all([import(pliki.ort),pobierz(...pliki.linie,p),pobierz(...pliki.litery,p),pobierz(...pliki.wasm,p)]);
  ort=m;Object.assign(ort.env.wasm,{wasmPaths:{mjs:pliki.mjs},wasmBinary:w,numThreads:1});
  const o={executionProviders:['wasm'],enableCpuMemArena:false,enableMemPattern:false};
  sesje={linie:await ort.InferenceSession.create(a,o),litery:await ort.InferenceSession.create(b,o)};
  ort.env.wasm.wasmBinary=undefined;
}
onmessage=async({data:q})=>{
  try{
    if(q.typ==='start'){await start(q);return postMessage({id:q.id,ok:1})}
    const w=await sesje[q.typ].run({x:new ort.Tensor('float32',q.dane,q.dims)}),t=Object.values(w)[0],dane=new Float32Array(t.data);
    postMessage({id:q.id,ok:1,dane,dims:t.dims},[dane.buffer]);
  }catch(e){postMessage({id:q.id,blad:String(e&&e.message||e)})}
};
