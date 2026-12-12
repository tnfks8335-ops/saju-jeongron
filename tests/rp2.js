const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1100}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('http://t.test/**',r=>{const f=path.join(require('path').join(__dirname,'..','site'),decodeURIComponent(new URL(r.request().url()).pathname));if(fs.existsSync(f))r.fulfill({body:fs.readFileSync(f)});else r.abort();});
await p.goto('http://t.test/index.html');await p.waitForTimeout(1500);await p.click('.cd[data-k=report]');await p.waitForTimeout(9000);
const pg=await p.$$('#rpPrev .pg');console.log('pages',pg.length,errs);
console.log(await p.evaluate(()=>[...document.querySelectorAll('#rpPrev .pg .bd')].map((x,i)=>x.scrollHeight>x.clientHeight+2?i+1:0).filter(Boolean)));
for(const i of [19,20,21,22,23]) await pg[i].screenshot({path:`/tmp/rq${i+1}.png`});
await b.close();})();
