const {chromium}=require('playwright');const fs=require('fs');
const T=fs.readFileSync('t.html','utf8');
const jobs=[
 {o:'쇼츠1_이직취업운.jpg',ART:'work.webp',POS:'left bottom',PILL:'2027 정미년 · 이직·취업운',MAIN:'일이 <em>풀리는</em> 띠<br>세 가지',SUB:'말띠 · 호랑이띠 · 토끼띠'},
 {o:'쇼츠2_인간관계.jpg',ART:'today.webp',POS:'left bottom',PILL:'2027 정미년 · 인간관계 주의',MAIN:'사람을 <em>가려</em><br>만나세요',SUB:'97년생 소띠 · 96년생 쥐띠'},
];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const j of jobs){let h=T;for(const k of ['ART','POS','PILL','MAIN','SUB'])h=h.split(k).join(j[k]);fs.writeFileSync('_.html',h);
await p.goto('file://'+process.cwd()+'/_.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
await p.screenshot({path:j.o,type:'jpeg',quality:92});}
await b.close()})();
