// Udawany iPhone, działa w środku strony. Chrome nie ma trzech rzeczy, od których zależy, co na telefonie trafia pod palec:
// przełącznika Safari, który aplikacja kładzie na przyciskach i liczbach dla drgnięcia, klawiatury zakrywającej dół strony i kursora, który zostaje w polu po stuknięciu w przycisk.
module.exports=K=>{ // K: wysokość klawiatury w px
  Object.defineProperty(HTMLInputElement.prototype,'switch',{value:false,writable:true});
  const prz=e=>e.target.matches&&e.target.matches('input[switch]');
  addEventListener('touchstart',e=>{if(prz(e))e.preventDefault()},{passive:false,capture:true});addEventListener('touchend',e=>{if(prz(e)&&!e.defaultPrevented)e.target.click()});
  addEventListener('mousedown',e=>{if(!e.target.closest('input,textarea,select,label,summary'))e.preventDefault()},true);
  const vv=visualViewport,klaw=document.createElement('div');let h=0;Object.defineProperty(vv,'height',{configurable:true,get:()=>innerHeight-h});
  klaw.id='klaw';klaw.style.cssText=`position:fixed;left:0;right:0;bottom:0;height:${K}px;z-index:2147483647;background:#9a9a9a`;
  const licz=()=>{const a=document.activeElement,on=!!a&&a.matches('textarea,input:not([type=checkbox],[type=radio],[type=range],[type=file],[type=date])')&&!a.readOnly;if(on===!!h)return;h=on?K:0;if(on)document.documentElement.append(klaw);else klaw.remove();
    if(on&&!a.closest('#sheet')){const q=a.getBoundingClientRect();if(q.bottom>innerHeight-K-10)scrollBy(0,q.bottom-innerHeight+K+60)}vv.dispatchEvent(new Event('resize'))}; // pole na stronie Safari samo przewija nad klawiaturę
  addEventListener('focusin',()=>setTimeout(licz,20));addEventListener('focusout',()=>setTimeout(licz,20));addEventListener('DOMContentLoaded',()=>setInterval(licz,100)); // pole potrafi też zniknąć razem z arkuszem
};
