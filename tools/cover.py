# 가로 그림 → 3:4 세로 카드 표지(900x1200). 그림 부분만 잘라 한지 바탕 왼쪽 아래에 앉히고 가장자리를 번지게 한다.
# 사용: python3 cover.py 원본.png 결과.webp --art x0 y0 x1 y1 --paper x0 y0 x1 y1
#   --art   : 원본에서 그림이 있는 사각형(픽셀)
#   --paper : 원본에서 빈 한지만 있는 사각형(바탕으로 늘려 씀). 가장자리 어두운 테두리는 피해서 고른다.
import argparse
from PIL import Image,ImageFilter
import numpy as n
ap=argparse.ArgumentParser();ap.add_argument('src');ap.add_argument('out')
ap.add_argument('--art',nargs=4,type=int,required=True);ap.add_argument('--paper',nargs=4,type=int,required=True)
ap.add_argument('--feather',type=int,default=55);ap.add_argument('--bottom',type=int,default=50)
a=ap.parse_args();W,H=900,1200
def paper(img):
  x=n.asarray(img).reshape(-1,3).astype(float);L=x.mean(1);return n.median(x[L>n.percentile(L,40)],0)
im=Image.open(a.src).convert('RGB');p=im.crop(tuple(a.paper))
s0=max(W/p.size[0],H/p.size[1]);bg=p.resize((int(p.size[0]*s0)+1,int(p.size[1]*s0)+1),Image.LANCZOS).crop((0,0,W,H))
art=im.crop(tuple(a.art));g=paper(p)/paper(art);art=Image.fromarray(n.clip(n.asarray(art).astype(float)*g,0,255).astype(n.uint8))
aw,ah=art.size;land=aw>ah;s=min((820 if land else 610)/aw,1130/ah);nw,nh=int(aw*s),int(ah*s);art=art.resize((nw,nh),Image.LANCZOS)
fe=int(a.feather*s);m=Image.new('L',(nw,nh),0);m.paste(255,(fe,fe,nw-fe,nh-fe));m=m.filter(ImageFilter.GaussianBlur(fe*0.7))
bg.paste(art,(10,H-nh-a.bottom),m);bg.save(a.out,quality=82);print(a.out)
