/* Model Pose z MediaPipe (Apache 2.0): z obrazu podaje 33 punkty ciała, w całości w urządzeniu. Obraz nigdzie nie jest wysyłany ani zapisywany.
   Pliki (15 MB) pobierają się przy pierwszym użyciu, potem są w pamięci i działają bez internetu.
   przygotuj(postep) oddaje {widzi(płótno, sekunda filmu albo nic)} → {landmarks, worldLandmarks}. Błąd z siec:1 to przerwane pobieranie, inny: urządzenie nie daje rady. */
const PV='p1',VP=new URL('../vendor/poza/',import.meta.url).href,url=n=>VP+n+'?v='+PV; // zmień PV po podmianie plików w vendor/poza
const PLIKI=[[url('vision_bundle.js'),137735],[url('vision_wasm_internal.js'),204284],[url('vision_wasm_internal.wasm'),9574032],[url('poza-lite.task'),5777746]],Z=PLIKI.reduce((a,p)=>a+p[1],0);
export const MB=Math.round(Z/1048576);
export const wPamieci=async()=>{try{return(await Promise.all(PLIKI.map(p=>caches.match(p[0])))).every(Boolean)}catch(e){return false}}; // czy pliki są już pobrane
// najkrótszy moduł z instrukcją SIMD: bez niej model nie ruszy, więc nie ma po co pobierać
const SIMD=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);
const siec=e=>Object.assign(new Error(e),{siec:1});
const naCzas=p=>{let t;return Promise.race([p,new Promise((_,nie)=>{t=setTimeout(()=>nie(new Error('cisza w sieci')),2e4)})]).finally(()=>clearTimeout(t))}; // 20 s bez jednego bajtu: sieć wisi
async function pobierz([adres,bajty],postep){ // postęp z odebranych bajtów, bo serwer kompresuje pliki i Content-Length bywa mniejsze
  let r;try{r=await naCzas(fetch(adres))}catch(e){throw siec(adres)}
  if(!r.ok||!r.body)throw siec(adres+' '+r.status);
  const o=new Uint8Array(bajty),c=r.body.getReader();let i=0;
  for(;;){let q;try{q=await naCzas(c.read())}catch(e){throw siec(adres)}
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
    return widz(L);
  })().catch(e=>{mod=null;throw e});
}
/* Model szuka postaci na całym obrazie tylko raz, potem śledzi ją na wycinku ustawionym według poprzedniej klatki. W głębokim przysiadzie umie ten wycinek obrócić
   i przez sekundę widzi człowieka na opak, a powtórzenie ginie. Tułów, który obrócił się szybciej, niż umie człowiek, to właśnie ten błąd: taka klatka wypada,
   model dostaje czarny obraz i od następnej szuka postaci od nowa. */
function widz(L){
  let T=0,F=0,B=0,po=null,cz=null; // T: czas dla modelu, musi rosnąć. Film ma własny (F), bo słabszy telefon ogląda go wolniej
  const czarny=c=>{if(!cz||cz.width!==c.width||cz.height!==c.height){cz=document.createElement('canvas');cz.width=c.width;cz.height=c.height;cz.getContext('2d').fillRect(0,0,c.width,c.height)}return cz};
  const tulow=w=>{const o=f=>(w[11][f]+w[12][f]-w[23][f]-w[24][f])/2,x=o('x'),y=o('y'),z=o('z');return Math.acos(Math.max(-1,Math.min(1,-y/(Math.hypot(x,y,z)||1))))*180/Math.PI};
  return{widzi(c,film){
    if(film===undefined)T=Math.max(T+1,performance.now());else{if(film<F||film>F+5)B=T+33-film*1e3;F=film;T=Math.max(T+1,B+film*1e3)}
    const r=L.detectForVideo(c,T),w=r.worldLandmarks[0];if(!w){po=null;return r}
    const k=tulow(w);if(po&&T-po.T<300&&Math.abs(k-po.k)>Math.max(28,(T-po.T)*.25)){po=null;L.detectForVideo(czarny(c),++T);return{landmarks:[],worldLandmarks:[]}}
    po={T,k};return r}}
}
export function zwolnij(){slucha=null;clearTimeout(pora);pora=setTimeout(()=>{const l=L;if(!l)return;mod=L=null;try{l.close()}catch(e){}},12e4)} // dwie minuty po zamknięciu oddaje pamięć telefonu; pliki zostają pobrane
