"""Retalla els fulls 3x3 (Higgsfield, 30-12-2026) i els deixa als seus llocs. Ús: python3 assets/_fulls/retalla.py (des de music_sports)"""
from PIL import Image, ImageDraw, ImageFilter
import glob
N=[['bandera','claqueta','corona','escut','estadi','llapis','llibre','megafon','micro'],
   ['onada','pilota','ploma','puzzle',None,'tambor','trofeu','trompeta','var']]
for f,ns in enumerate(N,1):
    im=Image.open(f'assets/_fulls/full{f}_icones.png').convert('RGBA')
    im.putalpha(im.getchannel('A').point(lambda v:0 if v<14 else 255 if v>240 else v))
    c=im.width/3
    for i,n in enumerate(ns):
        if not n: continue   # mans: semblen resar, no picar
        cel=im.crop((round(i%3*c),round(i//3*c),round((i%3+1)*c),round((i//3+1)*c)))
        b=cel.getchannel('A').getbbox(); assert b[0]>0 and b[1]>0 and b[2]<cel.width and b[3]<cel.height,n
        cel=cel.crop(b); k=220/max(cel.size); cel=cel.resize((round(cel.width*k),round(cel.height*k)),Image.LANCZOS)
        o=Image.new('RGBA',(256,256)); o.paste(cel,((256-cel.width)//2,(256-cel.height)//2)); o.save(f'assets/sprites/icon_{n}.png',optimize=True)
# portades: (x0,y0,x1,y1) sobre la imatge original de 2688x1520
P=Image.open('assets/_fulls/full3_portades.png').convert('RGB'); s=2688/2575
def peg(dst,src):   # tapa una taca de cel amb un tros de cel veí, vora difuminada
    w,h=dst[2]-dst[0],dst[3]-dst[1]; m=Image.new('L',(w,h)); ImageDraw.Draw(m).ellipse((8,8,w-8,h-8),fill=255)
    P.paste(P.crop((src[0],src[1],src[0]+w,src[1]+h)),dst[:2],m.filter(ImageFilter.GaussianBlur(5)))
peg((2060,535,2130,610),(1975,535)); peg((2152,592,2196,642),(2152,548))
for n,b in dict(cursa=(871,3,1703,464),tunel=(3,496,840,957),pancarta=(871,496,1703,957),capo=(1735,496,2572,957),
                llibreta=(3,988,840,1453),far=(871,988,1703,1288),derbi=(1735,988,2572,1453)).items():
    q=P.crop([round(v*s) for v in b]); q.save(f'games/_comu/img/dib_{n}.webp',quality=84,method=6)
# icones velles amb caixa blanca: es buida des de les vores
for f in glob.glob('assets/icons/*.png'):
    im=Image.open(f).convert('RGBA'); px=im.load(); w,h=im.size; st=[(x,y) for x in range(w) for y in (0,h-1)]+[(x,y) for y in range(h) for x in (0,w-1)]; vist=set(); ch=0
    while st:
        x,y=st.pop()
        if (x,y) in vist or not(0<=x<w and 0<=y<h): continue
        vist.add((x,y)); r,g,b,a=px[x,y]
        if a<40 or min(r,g,b)>236:
            if a: ch+=1; px[x,y]=(r,g,b,0)
            st+=[(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
    if ch: im.save(f,optimize=True); print(f.split('/')[-1],ch)
