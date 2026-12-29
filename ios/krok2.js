// Krok 2: kopia z „Szlif” do Plików i z powrotem w „Czysty”
const rok=require('../tests/rok-dane'),{isDeepStrictEqual:rowne}=require('util');
const bez=S=>{const o=JSON.parse(JSON.stringify(S));for(const k of['savedAt','backupAt','nagAt'])delete o[k];if(o.settings)delete o.settings.u;return o};
module.exports=async(P,G)=>{const{dotyk,pilot,shot,log,sleep,strona}=P;
  const S=rok(Date.now(),{dni:365,treningi:150});S.savedAt=Date.now()+1e3;S.settings.uwaga='zażółć 🍌';S.backupAt=1;
  await G.ikona('Szlif');await G.wklej(8123,S);const A=await G.stan(8123);log('w „Szlif”: dni',Object.keys(A.days).length,'treningów',Object.keys(A.workouts).length,'znaków',JSON.stringify(A).length);
  await G.dane(8123);await shot('dane');await G.dotknij(8123,'#sheet [data-a=backup]',3500);await shot('okno-kopii');await G.drzewo(G.WEB,'okno-kopii');
  await dotyk([{x:200,y:530,t:0},{x:200,y:150,t:.5}]);await sleep(5000);await shot('okno-rozwiniete');
  let app=G.WEB;for(const a of[G.WEB,G.SB,G.SAF])if((await G.znajdz(a,'Save to Files',2)).length){app=a;break}log('okno należy do',app);
  await G.tap(app,'Save to Files',{dy:62});await sleep(3500);await shot('zapisz');await G.drzewo(app,'zapisz');
  await G.tap(app,'Save');await sleep(3000);await shot('po-zapisie');log('komunikat',await strona(8123,()=>[document.querySelector('#toast')&&document.querySelector('#toast').innerText,JSON.parse(localStorage['fit.v1']).backupAt>1]));
  await G.ikona('Czysty');await strona(8124,()=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999')});const B0=await G.stan(8124);log('„Czysty” przed',B0&&[Object.keys(B0.days).length,Object.keys(B0.workouts).length]);
  await G.dane(8124);await G.klik(8124,'#sheet [data-a=imp]');await sleep(700);await shot('wczytaj');await G.dotknij(8124,'#imn',2000);await shot('wybor');await G.drzewo(G.WEB,'wybor');
  const m=await G.znajdz(app,'Choose Files?|Browse',2);log('menu',m);if(m.length){await G.xy(m[0].x,m[0].y);await sleep(3500);await shot('pliki');await G.drzewo(app,'pliki')}
  await G.tap(app,'szlif-.*',{i:0});await sleep(2500);await shot('wybrany');const o=await G.znajdz(app,'Open|Done',1);log('otwórz',o);if(o.length){await G.xy(o[0].x,o[0].y);await sleep(2000)}
  log('plik',await strona(8124,()=>{const f=document.querySelector('#imf').files[0];return f?[f.name,f.size,f.type]:null}));
  await G.dotknij(8124,'[data-a=impGo]',2500);await shot('wczytane');const B=await G.stan(8124);log('komunikat',await strona(8124,()=>document.querySelector('#toast').innerText));
  const a=bez(A),b=bez(B),r=Object.keys({...a,...b}).filter(k=>!rowne(a[k],b[k]));log('# WRÓCIŁO WSZYSTKO',!r.length,r,r.includes('settings')?[a.settings,b.settings]:'')};
