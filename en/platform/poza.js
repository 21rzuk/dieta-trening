/* Model Pose z MediaPipe (Apache 2.0): z obrazu podaje 33 punkty ciała, w całości w urządzeniu. Obraz nigdzie nie jest wysyłany ani zapisywany.
   Pliki (15 MB) pobierają się przy pierwszym użyciu, potem są w pamięci i działają bez internetu.
   przygotuj(postep) oddaje {widzi(płótno)} → {landmarks, worldLandmarks}. Błąd z siec:1 to przerwane pobieranie, inny: urządzenie nie daje rady. */
const PV='p1',VP=new URL('../../vendor/poza/',import.meta.url).href,url=n=>VP+n+'?v='+PV; // zmień PV po podmianie plików w vendor/poza
const PLIKI=[[url('vision_bundle.js'),137735],[url('vision_wasm_internal.js'),204284],[url('vision_wasm_internal.wasm'),9574032],[url('poza-lite.task'),5777746]],Z=PLIKI.reduce((a,p)=>a+p[1],0);
export const MB=Math.round(Z/1048576);
export const wPamieci=async()=>{try{return(await Promise.all(PLIKI.map(p=>caches.match(p[0])))).every(Boolean)}catch(e){return false}}; // czy pliki są już pobrane
// najkrótszy moduł z instrukcją SIMD: bez niej model nie ruszy, więc nie ma po co pobierać
const SIMD=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);
const siec=e=>Object.assign(new Error(e),{siec:1});
async function pobierz([adres,bajty],postep){ // postęp z odebranych bajtów, bo serwer kompresuje pliki i Content-Length bywa mniejsze
  let r;try{r=await fetch(adres)}catch(e){throw siec(adres)}
  if(!r.ok||!r.body)throw siec(adres+' '+r.status);
  const o=new Uint8Array(bajty),c=r.body.getReader();let i=0;
  for(;;){let q;try{q=await c.read()}catch(e){throw siec(adres)}
    if(q.done)break;if(i+q.value.length>bajty)throw siec('rozmiar '+adres);o.set(q.value,i);i+=q.value.length;postep(q.value.length)}
  if(i!==bajty)throw siec('rozmiar '+adres);return o;
}
let mod=null,L=null,slucha=null,pora=0;
export function przygotuj(postep){
  slucha=postep;clearTimeout(pora);
  return mod??=(async()=>{
    if(typeof WebAssembly!=='object'||!WebAssembly.validate(SIMD))throw new Error('bez SIMD');
    let ile=0;const p=n=>{ile+=n;slucha&&slucha(ile/1048576,Z/1048576)};
    const [,,wasm,model]=await Promise.all(PLIKI.map(x=>pobierz(x,p)));
    const m=await import(PLIKI[0][0]),w=URL.createObjectURL(new Blob([wasm],{type:'application/wasm'}));
    try{L=await m.PoseLandmarker.createFromOptions({wasmLoaderPath:PLIKI[1][0],wasmBinaryPath:w},{baseOptions:{modelAssetBuffer:model,delegate:'CPU'},runningMode:'VIDEO',numPoses:1,
      canvas:document.createElement('canvas'),minPoseDetectionConfidence:.5,minTrackingConfidence:.5})} // zwykłe płótno, bo w Safari OffscreenCanvas nie ma WebGL
    finally{URL.revokeObjectURL(w)}
    let T=0;return{widzi(c){T=Math.max(T+1,performance.now());return L.detectForVideo(c,T)}}; // czas musi rosnąć
  })().catch(e=>{mod=null;throw e});
}
export function zwolnij(){slucha=null;clearTimeout(pora);pora=setTimeout(()=>{const l=L;if(!l)return;mod=L=null;try{l.close()}catch(e){}},12e4)} // dwie minuty po zamknięciu oddaje pamięć telefonu; pliki zostają pobrane
