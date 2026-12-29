// Krok 2: kopia z „Szlif” do Plików i z powrotem w „Czysty”
const rok=require('../tests/rok-dane'),{isDeepStrictEqual:rowne}=require('util');
const bez=S=>{const o=JSON.parse(JSON.stringify(S));for(const k of['savedAt','backupAt','nagAt'])delete o[k];if(o.settings)delete o.settings.u;return o};
module.exports=async(P,G)=>{const{dotyk,pilot,shot,log,sleep,strona,sh,UDID}=P;
  const S=rok(Date.now(),{dni:365,treningi:150});S.savedAt=Date.now()+1e3;S.settings.uwaga='zażółć 🍌';S.backupAt=1;
  try{sh(`xcrun simctl terminate ${UDID} com.apple.mobilesafari`)}catch(e){}await sleep(1000);
  await G.ikona('Szlif');await strona(8123,()=>1);const A=await G.stan(8123);log('w „Szlif”',A&&[Object.keys(A.days).length,Object.keys(A.workouts).length]);
  await G.ikona('Czysty');await strona(8124,()=>1);log('z ikony',await strona(8124,()=>[navigator.standalone,location.href]));
  await strona(8124,async()=>{localStorage.clear();await new Promise(k=>{const q=indexedDB.open('fit',1);q.onsuccess=()=>{const z=q.result.transaction('kv','readwrite');z.objectStore('kv').clear();z.oncomplete=k}});localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');location.reload()}).catch(()=>{});await sleep(5000);
  const B0=await G.stan(8124);log('„Czysty” przed',B0&&[Object.keys(B0.days).length,Object.keys(B0.workouts).length]);
  let app=G.WEB;await G.dane(8124);await G.klik(8124,'#sheet [data-a=imp]');await sleep(700);await shot('wczytaj');await G.dotknij(8124,'#imn',2000);await shot('wybor');await G.drzewo(G.WEB,'wybor');
  const m=await G.znajdz(app,'Choose Files?|Browse|.*File.*',2);log('menu',m);if(m.length){await G.xy(m[0].x,m[0].y);await sleep(5000);await shot('pliki');await G.drzewo(app,'pliki')}
  const f=await G.znajdz(app,'szlif-.*',2);log('plik na liście',f);if(f.length)await G.xy(f[0].x,f[0].y);else await G.xy(75,260);await sleep(3500);await shot('wybrany');
  log('plik',await strona(8124,()=>{const f=document.querySelector('#imf').files[0];return f?[f.name,f.size,f.type]:null}));
  await G.dotknij(8124,'[data-a=impGo]',2500);await shot('wczytane');const B=await G.stan(8124);log('komunikat',await strona(8124,()=>document.querySelector('#toast').innerText));
  const a=bez(A),b=bez(B),r=Object.keys({...a,...b}).filter(k=>!rowne(a[k],b[k]));log('# WRÓCIŁO WSZYSTKO',!r.length,r,r.includes('settings')?[a.settings,b.settings]:'')};
