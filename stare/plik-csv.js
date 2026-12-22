// Historia z innej aplikacji: czy „Wybierz plik CSV” otwiera Pliki i czy plik .csv da się wybrać. Plik (zmyślony) leży w folderze aplikacji testowej „Na moim iPhonie”.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot,sh,UDID}=P,{tap,klik}=G,GAL='claude/wersja-1270',fs=require('fs');
await P.palec.jest(240000);await P.strona.jest(240000);await G.pytanie();await P.serwuj(GAL);await G.laduj();await G.dane();await G.laduj();await G.bezAparatu();await sleep(300);
const D=i=>{const d=new Date(Date.now()-i*864e5);return d.getDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]+' '+d.getFullYear()},
  W=['title,start_time,end_time,description,exercise_title,superset_id,exercise_notes,set_index,set_type,weight_kg,reps,distance_km,duration_seconds,rpe'];
for(const i of[40,33,26])for(const[e,w]of[['Bench Press (Barbell)',80-i/10],['Lat Pulldown (Cable)',60],['Squat (Barbell)',100]])for(const s of[0,1,2])W.push(`Upper,"${D(i)}, 17:00","${D(i)}, 18:00",,${e},,,${s},${s?'normal':'warmup'},${w},8,,,`);
let gdzie='';try{const dom=sh(`xcrun simctl get_app_container ${UDID} pl.szlif.test.Host data`);if(!dom)throw new Error('brak folderu aplikacji');gdzie=dom+'/Documents';fs.mkdirSync(gdzie,{recursive:true});fs.writeFileSync(gdzie+'/szlif-test.csv',W.join('\n'));log('plik w '+gdzie.split('/').slice(-3).join('/'))}catch(e){log('PLIKU NIE MA GDZIE ZAPISAĆ '+e.message)}
const lab=async()=>[...new Set([...String(await pilot('drzewo')||'').matchAll(/label: '([^']*)'/g)].map(m=>m[1]).filter(Boolean))],
  stuknij=async(re,n)=>{const L=await lab(),t=L.find(x=>re.test(x));log(n+': '+(t?'jest „'+t+'”':'NIE MA, na ekranie '+L.slice(0,40).join(' | ')));if(!t)return false;const b=await pilot('natywny',{t,ms:3});if(!b)return false;await G.xy(b.x,b.y);await sleep(2200);return true};
await klik('[data-a=settings]',700);await klik('#sheet [data-s=dane]',700);await klik('[data-a=hsNew]',900);await shot('csv-arkusz');await tap('label[for=hsf]',0,{po:2000,wid:false});await shot('csv-menu');
await stuknij(/^(choose files?|browse|wybierz pliki?)$/i,'wybór pliku');await shot('csv-pliki');
if(!(await lab()).some(x=>/szlif-test/i.test(x))){for(const re of[/^(browse|przeglądaj)$/i,/^(on my iphone|na moim iphonie)/i,/^host/i]){if((await lab()).some(x=>/szlif-test/i.test(x)))break;await stuknij(re,'folder')}await shot('csv-folder')}
await stuknij(/szlif-test/i,'plik');await sleep(1200);await shot('csv-wynik');
log('po wyborze',await js(()=>({tytul:document.querySelector('#sheet .top h2')?.textContent||'',tekst:(document.querySelector('#hsb')||document.querySelector('#sheet')).innerText.replace(/\s+/g,' ').slice(0,260),blad:document.querySelector('#hsm')?.textContent||''})));
if(await js(()=>!!document.querySelector('[data-a=hsSave]'))){await tap('[data-a=hsSave]',0,{po:1200});await shot('csv-dodane');log('dodane',await js(()=>document.querySelector('#sheet').innerText.replace(/\s+/g,' ').slice(0,300)))}
await G.bledy();
};
