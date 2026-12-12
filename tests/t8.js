const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();
for(const [w,n] of [[1000,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:1100}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('http://t.test/**',r=>{const f=path.join(require('path').join(__dirname,'..','site'),decodeURIComponent(new URL(r.request().url()).pathname));if(fs.existsSync(f))r.fulfill({body:fs.readFileSync(f)});else r.abort();});
await p.goto('http://t.test/index.html');await p.waitForTimeout(2000);
await (await p.$('#book')).screenshot({path:'/tmp/k'+n+'.png'});
for(const k of ['money','work','kids','move','year','match','today']){await p.click(`.cd[data-k=${k}]`);await p.waitForTimeout(800);
 const sw=await p.evaluate(()=>document.documentElement.scrollWidth);if(sw>w)errs.push(k+' overflow '+sw);
 if(['money','work','kids','move'].includes(k)&&w==1000)await (await p.$('#chap')).screenshot({path:'/tmp/k'+k+'.png'});
 if(k==='move'&&w==390)await (await p.$('#chap')).screenshot({path:'/tmp/kmovem.png'});}
await p.screenshot({path:'/tmp/ktop'+n+'.png'});
console.log(n,errs);}
await b.close();})();
