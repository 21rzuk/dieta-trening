// Dyktowanie po polsku na iPhonie nie stawia przecinków, więc „schabowy ziemniaki kompot” ma dać to samo co „schabowy, ziemniaki, kompot”. Bez przeglądarki.
// node tests/bez-przecinkow.js        każda para zwykłych rzeczy, 1200 złożonych posiłków i zdania z tests/bez-przecinkow.txt
const fs=require('fs'),path=require('path');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
globalThis.localStorage={getItem(){return null},setItem(){}};
(async()=>{
const R=path.join(__dirname,'..'),V='?v='+(fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V);
const{zdanie,kandydaci}=await I('zdanie.js'),{BASE,unitsOf}=await I('foods.js'),{mowa,powtorki}=await I('mowa.js'),{zMenu}=await I('pizza.js'),{sklad}=await I('sklad.js'),{czastki}=await I('czastka.js');
const K=kandydaci(BASE,unitsOf),czytaj=t=>{const c=czastki(mowa(t));return c.zmien(powtorki(sklad(zMenu(c.txt,x=>zdanie(x,K),BASE),c.txt),c.txt))}; // tak samo jak zdP w ui/app.js
const kc=L=>L.reduce((a,x)=>a+(x.brak?0:x.kcal*x.g/100),0),znane=L=>L.filter(x=>!x.brak).length,wsp=L=>L.map(x=>x.brak?'? '+x.txt:x.name+' '+Math.round(x.g)),jak=L=>wsp(L).sort().join(' + ');

// 1. pary: gdy bez przecinka jest mniej rzeczy i mniej kalorii, coś zniknęło bez słowa
const N=`zupa;rosół;żurek;barszcz;krupnik;pomidorowa;ogórkowa;kotlet;schabowy;mielony;stek;kurczak;indyk;ryba;łosoś;dorsz;gulasz;bigos;gołąbki;pierogi;naleśniki;placki ziemniaczane;ziemniaki;ryż;kasza;makaron;frytki;surówka;sałatka;mizeria;buraczki;kapusta;ogórek;pomidor;papryka;brokuły;marchewka;chleb;bułka;kanapka;tost;bagietka;grahamka;kajzerka;rogalik;croissant;masło;ser;szynka;kiełbasa;parówki;pasztet;twaróg;serek wiejski;jogurt;skyr;kefir;mleko;płatki owsiane;owsianka;musli;jajko;jajecznica;omlet;kawa;kawa z mlekiem;herbata;woda;sok;cola;piwo;wino;kompot;kakao;ciasto;sernik;szarlotka;ciastko;pączek;czekolada;baton;lody;chipsy;orzechy;banan;jabłko;gruszka;pomarańcza;truskawki;winogrona;pizza;burger;kebab;sushi;tortilla;zapiekanka;lasagne;hummus;awokado;tuńczyk`.split(';');
const sam=N.filter(n=>!znane(czytaj(n))||czytaj(n).some(x=>x.brak));ok(!sam.length,`każda z ${N.length} rzeczy jest znana sama${sam.length?': nie '+sam.join(', '):''}`);
const Z=[];let par=0;for(const a of N)for(const b of N){if(a===b)continue;par++;const w=czytaj(a+' '+b),p=czytaj(a+', '+b);if(znane(w)<znane(p)&&kc(w)<kc(p)*.97)Z.push(a+' '+b)}
// siedem z nich to jedna rzecz nazwana dwa razy: „ryba łosoś”, „kanapka grahamka”, „makaron lasagne” (core/sklad.js), a sześć kolejnych to dodatki do pizzy: „pizza szynka”, „pizza papryka”; „sok marchewka” to sok marchwiowy; od 1.64.0 siedem nazw z opakowań (core/paczka.js): „pierogi ser”, „chleb bagietka”, „ser twaróg”, „lody czekolada”, „chipsy papryka”, „pizza kurczak”, „zapiekanka ser”
ok(Z.length<=100,`${par} par bez przecinka: rzecz znika w ${Z.length} (dania takie jak „makaron truskawki”), granica 100${Z.length>100?': '+Z.join(', '):''}`);
const MUSI='kotlet ziemniaki;zupa chleb;ciasto kawa;stek ziemniaki;schabowy pomidorowa;karkówka pomidorowa;kawa pomidorowa;kiełbasa ogórkowa;sałatka stek;surówka ryż;kanapka jogurt;kanapka schabowy;ciasto schabowy;zupa makaron;zupa schabowy;kotlet ryż;kotlet kasza;stek frytki sałatka'.split(';').filter(q=>{const w=q.split(' ');return znane(czytaj(q))<Math.min(2,w.length)});
ok(!MUSI.length,`pary, które padały w 1.44.0, mają obie rzeczy${MUSI.length?': nie '+MUSI.join(', '):''}`);

// 2. całe posiłki, z ilością i bez niej; losowane zawsze tak samo
let z=20261223;const los=n=>{z=(z*1103515245+12345)%2147483648;return Math.floor(z/2147483648*n)};
const P=`rosół;żurek;zupa ogórkowa;pomidorowa;schabowy;dwa kotlety;stek;karkówka;udko z kurczaka;kurczak;łosoś;dwa gołąbki;bigos;gulasz;pierogi ruskie;sześć pierogów;naleśniki z serem;ziemniaki;pieczone ziemniaki;ryż;sto gramów ryżu;kasza;frytki;puree;surówka;łyżka surówki;mizeria;buraczki;kapusta zasmażana;kiszony ogórek;ogórek;pomidor;dwie kromki chleba;dwie kromki;bułka;dwie bułki;masło;ser żółty;dwa plasterki sera;szynka;trzy plasterki szynki;dwie parówki;twaróg;serek wiejski;jogurt;kefir;szklanka mleka;owsianka;jajka na miękko;dwa jajka;jajecznica;omlet;kawa;dwie kawy;kawa z mlekiem;herbata z cytryną;zielona herbata;sok pomarańczowy;cola zero;piwo;kompot;woda;sernik;szarlotka;dwa pączki;kawałek ciasta;czekolada;lody waniliowe;banan;dwa jabłka;gruszka;winogrona;garść orzechów;łyżka miodu`.split(';');
let dobre=0,zgub=[];for(let i=0;i<1200;i++){const L=[];for(let n=2+los(4);L.length<n;){const x=P[los(P.length)];if(!L.includes(x))L.push(x)}const w=czytaj(L.join(' ')),p=czytaj(L.join(', '));if(jak(w)===jak(p))dobre++;else if(znane(w)<znane(p)&&kc(w)<kc(p)*.97)zgub.push(L.join(' ')+' → '+wsp(w).join(' + '))}
ok(dobre>=1168,`1200 posiłków: bez przecinków to samo co z nimi w ${dobre} (granica 1168)`);
ok(zgub.length<=14,`coś znika w ${zgub.length} z nich (granica 14)${zgub.length>14?': '+zgub.slice(0,8).join('; '):''}`);

// 3. zdania zapisane z wynikiem, który ktoś przejrzał
const S=fs.readFileSync(path.join(__dirname,'bez-przecinkow.txt'),'utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>l.split('|')),zle=S.filter(([q,o])=>wsp(czytaj(q)).join(' + ')!==o);
ok(S.length>100&&!zle.length,`${S.length} zdań wychodzi tak, jak zapisano`);for(const[q,o]of zle.slice(0,12))console.log(`       „${q}” → ${wsp(czytaj(q)).join(' + ')||'nic'}, miało być ${o}`);
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
