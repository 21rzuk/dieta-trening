// Zegar testera, działa w środku strony. Czas aplikacji stoi, dopóki tester go nie przesunie (__Z.idz): przerwa między seriami mija w milisekundę,
// a dwa stuknięcia dzieli zawsze dokładnie tyle samo, także na zajętym komputerze. Prawdziwe zostają tylko sieć, pamięć telefonu i rysowanie.
module.exports=t0=>{
  const D=Date,st=setTimeout.bind(window),raf=requestAnimationFrame.bind(window),L=new Map(),mc=new MessageChannel(),czeka=[],kiedy=new WeakMap();let teraz=0,nr=0;
  try{teraz=+sessionStorage.__teraz||0;addEventListener('pagehide',()=>{sessionStorage.__teraz=teraz})}catch(e){} // po zamknięciu i ponownym otwarciu aplikacji czas idzie dalej, a nie od początku
  let trwa=0; // rzeczy z telefonu, które naprawdę chwilę trwają: pamięć podręczna, czytanie odpowiedzi, krój pisma, ściskanie
  for(const[o,k]of[['CacheStorage','match'],['Response','text'],['Response','json'],['Response','arrayBuffer'],['FontFace','load'],['ReadableStreamDefaultReader','read']]){const q=window[o]&&window[o].prototype,f=q&&q[k];if(f)q[k]=function(...a){const w=f.apply(this,a),koniec=()=>{trwa--};trwa++;Promise.resolve(w).then(koniec,koniec);return w}}
  for(const[o,k,...z]of[['IDBFactory','open','success','error'],['IDBDatabase','transaction','complete','abort']]){const q=window[o].prototype,f=q[k];q[k]=function(...a){const w=f.apply(this,a);trwa++;let raz=0;for(const x of z)w.addEventListener(x,()=>{if(!raz++)trwa--});return w}}
  mc.port1.onmessage=()=>czeka.shift()();const chwila=()=>new Promise(r=>{czeka.push(r);mc.port2.postMessage(0)}),oddech=async()=>{await chwila();for(let i=0;trwa>0&&i<400;i++){await new Promise(r=>st(r,2));await chwila()}}; // między zdarzeniami strona dokańcza to, co zaczęła
  const dodaj=(f,ms,a,co)=>{L.set(++nr,{f,a,co,t:teraz+Math.max(0,+ms||0)});return nr},usun=n=>{L.delete(n)};
  window.setTimeout=(f,ms,...a)=>dodaj(f,ms,a);window.setInterval=(f,ms,...a)=>dodaj(f,ms,a,Math.max(1,+ms||1));window.clearTimeout=window.clearInterval=window.cancelAnimationFrame=usun;
  window.requestAnimationFrame=f=>dodaj(()=>f(teraz),16-teraz%16,[]);performance.now=()=>teraz;
  window.Date=class Date extends D{constructor(...a){if(a.length)super(...a);else super(t0+teraz)}static now(){return t0+Math.floor(teraz)}};
  Object.defineProperty(Event.prototype,'timeStamp',{configurable:true,get(){let t=kiedy.get(this);if(t==null)kiedy.set(this,t=teraz);return t}});
  const konce=()=>{for(const a of document.getAnimations())try{a.finish()}catch(e){}}; // ruch na ekranie kończy się od razu; ten bez końca zostaje
  let jedzie=0;
  // płynne przewijanie szłoby prawdziwym czasem: tu ekran stoi jeszcze 100 ms, a potem jest od razu na miejscu, więc szybkie drugie stuknięcie trafia w stary widok, jak w telefonie
  for(const[o,k]of[[Element.prototype,'scrollIntoView'],[Element.prototype,'scrollTo'],[Element.prototype,'scrollBy'],[window,'scrollTo'],[window,'scrollBy']]){const f=o[k];o[k]=function(a,...r){if(!a||a.behavior!=='smooth')return f.call(this,a,...r);jedzie++;dodaj(()=>{jedzie--;f.call(this,{...a,behavior:'instant'})},100,[])}}
  window.__Z={konce,jedzie:()=>jedzie>0,czekaj:ms=>new Promise(r=>st(r,ms)),klatka:()=>new Promise(r=>raf(()=>st(r,0))), // klatka: przeglądarka naprawdę ułożyła i narysowała ekran (tempo.js)
   
    // telefon w kieszeni: aplikacja w tle stoi, a po powrocie zaległe zegary odzywają się raz, a nie za każdą przespaną sekundę
    async skok(ms){let ukryta=true;Object.defineProperty(document,'hidden',{configurable:true,get:()=>ukryta});Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>ukryta?'hidden':'visible'});
      document.dispatchEvent(new Event('visibilitychange',{bubbles:true}));dispatchEvent(new Event('pagehide'));await oddech();teraz+=ms;for(const x of L.values())if(x.t<teraz)x.t=teraz;ukryta=false;
      document.dispatchEvent(new Event('visibilitychange',{bubbles:true}));dispatchEvent(new Event('pageshow'));dispatchEvent(new Event('focus'));await this.idz(300)},async idz(ms){const cel=teraz+ms;
    for(;;){let n=0,x;for(const[k,y]of L)if(y.t<=cel&&(!x||y.t<x.t)){n=k;x=y}if(!x)break;teraz=Math.max(teraz,x.t);if(x.co)x.t+=x.co;else L.delete(n);try{x.f(...x.a)}catch(e){reportError(e)}await oddech()}
    teraz=cel;await oddech();konce();await oddech()}};
};
