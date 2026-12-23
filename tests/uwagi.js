// Test: „Zgłoś uwagę” w Ustawieniach pojawia się dopiero po wklejeniu adresu strony na uwagi, a adres niesie wersję i zakładkę. Dane są wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/uwagi.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),CHROME=process.env.CHROME||'/usr/bin/google-chrome';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{const scheme=process.argv[2]||'light',b=await chromium.launch({...(fs.existsSync(CHROME)?{executablePath:CHROME}:{}),args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:390,height:844},colorScheme:scheme,hasTouch:true})).newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>localStorage.setItem('fit.zdr','1'));
await p.goto('http://localhost:8123/');await p.waitForTimeout(700);
const akcja=async s=>{await p.locator(s).first().click();await p.waitForTimeout(450)},link=p.locator('#sheet a:has-text("Zgłoś uwagę")');
await akcja('#nav [data-t=trening]');await akcja('[data-a=settings]');
ok(await link.count()===0,'bez adresu nie ma „Zgłoś uwagę”');
await akcja('#sheet [data-s=info]');await akcja('#sheet [data-s=zaaw]');await akcja('#sheet [data-s=uwagi]');
if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/uwagi-adres.png'});
await p.fill('#uwadr','https://example.com/x');await akcja('[data-a=uwZap]');
ok(await p.evaluate(()=>localStorage.getItem('fit.uwagi'))===null,'obcy adres nie wchodzi');
await p.fill('#uwadr',' https://claude.ai/artifact/Przyklad123#stare ');await akcja('[data-a=uwZap]');
const h=await link.getAttribute('href');
ok(/^https:\/\/claude\.ai\/artifact\/Przyklad123#szlif-\d+-\d+-\d+-trening$/.test(h),'adres z wersją i zakładką: '+h);
if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/uwagi-'+scheme+'.png'});
await akcja('#sheet [data-s=info]');await akcja('#sheet [data-s=zaaw]');await akcja('#sheet [data-s=uwagi]');await p.fill('#uwadr','');await akcja('[data-a=uwZap]');
ok(await link.count()===0,'pusty adres chowa przycisk');
ok(!errs.length,'bez błędów strony '+errs.join('; '));
await b.close();console.log(fails?`FAILED: ${fails}`:'ALL PASSED');process.exit(fails?1:0)})();
