const {chromium}=require('playwright');const fs=require('fs');
const T=fs.readFileSync(__dirname+'/table_thumb.html','utf8');
const jobs=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const j of jobs){
 const head=j.head.map(h=>`<th>${h}</th>`).join('');
 const rows=j.rows.map(r=>`<tr class="${r.cls||''}"><td><div class="nm">${r.nm}</div><div class="yr">${r.yr}</div></td><td class="g">${r.g}</td><td class="c">${r.c}</td></tr>`).join('');
 let h=T.replace('TITLE',j.title).replace('SUB',j.sub).replace('HEAD',head).replace('ROWS',rows).replace('ROWH',j.rowh);
 fs.writeFileSync(__dirname+'/_.html',h);
 await p.goto('file://'+__dirname+'/_.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
 await p.screenshot({path:j.out,type:'jpeg',quality:92});}
await b.close()})();
