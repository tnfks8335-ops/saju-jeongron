# site/src.html 의 엔진 자리(/*@@ENGINE@@*/ 등)에 engine*.js 를 넣어 site/index.html 을 만든다.
import os
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','site')
s=open(os.path.join(d,'src.html'),encoding='utf-8').read()
for i,f in [('','engine.js'),('2','engine2.js'),('3','engine3.js')]:
    s=s.replace(f'/*@@ENGINE{i}@@*/',open(os.path.join(d,f),encoding='utf-8').read())
open(os.path.join(d,'index.html'),'w',encoding='utf-8').write(s)
print('site/index.html', len(s))
