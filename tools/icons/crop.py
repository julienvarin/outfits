import glob,os
from PIL import Image
fs=sorted(glob.glob('out/*.png'));W=Image.new('RGB',(4*300,3*300),'white')
os.makedirs('img',exist_ok=True)
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGBA');a=im.split()[3].point(lambda v:255 if v>12 else 0);x0,y0,x1,y1=a.getbbox();s=int(max(x1-x0,y1-y0)*1.06)
    o=Image.new('RGBA',(s,s),(0,0,0,0));o.paste(im.crop((x0,y0,x1,y1)),((s-(x1-x0))//2,(s-(y1-y0))//2));o=o.resize((256,256),Image.LANCZOS)
    o.save('img/'+os.path.basename(f)[:-4]+'.webp',quality=88,method=6);W.paste(o,(i%4*300+22,i//4*300+22),o)
W.save('sheet.png')
