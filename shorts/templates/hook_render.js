// node hook_render.js jobs.json  — 사주정론 쇼츠 썸네일(후킹형). 그림 경로는 jobs.json 이 있는 폴더 기준.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const T=fs.readFileSync(path.join(__dirname,'hook_thumb.html'),'utf8');
const jf=path.resolve(process.argv[2]);const dir=path.dirname(jf);const jobs=JSON.parse(fs.readFileSync(jf,'utf8'));
const hl=s=>s.replace(/\*\*([^*]+)\*\*/g,'<em>$1</em>');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const j of jobs){
 const v={IMG:path.resolve(dir,j.img),POS:j.pos||'center',PILL:j.pill,L1:hl(j.l1),L2:hl(j.l2),S1:j.s1||122,S2:j.s2||150,
  BT:j.badge[0],BN_T:j.badge[1],BN:j.bn||(j.badge[1].length>2?96:130),BY:j.badge[2]||'',BOT:hl(j.bot)};
 let h=T;for(const k of Object.keys(v))h=h.split('__'+k+'__').join(v[k]);
 const tmp=path.join(dir,'_hook.html');fs.writeFileSync(tmp,h);
 await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
 const r=await p.evaluate(()=>['.pill','.l1','.l2','.badge','.bot'].map(s=>{const e=document.querySelector(s).getBoundingClientRect();return [s,Math.round(e.top),Math.round(e.bottom),Math.round(e.left),Math.round(e.right)]}));
 const bad=r.filter(x=>x[1]<270||x[2]>1650||x[3]<0||x[4]>1080);
 await p.screenshot({path:path.resolve(dir,j.out),type:'jpeg',quality:93});
 console.log(j.out,bad.length?'규격 밖: '+JSON.stringify(bad):'규격 OK');fs.unlinkSync(tmp);}
await b.close()})();
