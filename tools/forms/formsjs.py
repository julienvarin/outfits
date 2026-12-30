import json,os,numpy as np
from PIL import Image
T={'tee':['tee','tee-boxy','long','polo'],'shirt':['shirt'],'knit':['sweat','hoodie','knit-polo','fleece'],'jacket':['jacket','chore','rain'],'trousers':['trousers','trousers-slim','leggings','trousers-baggy','cargo'],'jeans':[],'shorts':['shorts','shorts-long'],'shoes':['sneakers','boots','loafers','clogs'],'socks':['socks'],'hat':['beanie','cap','trapper'],'glasses':['glasses'],'bag':['bag','tote']}
os.makedirs('site/forms/s',exist_ok=True);F={}
for t,l in T.items():
    for k in l:
        o=Image.open(f'site/forms/{k}.webp').convert('RGBA');w,h=o.size;f={'w':w,'h':h,'type':t};a=np.asarray(o)[...,3]>128
        if t in('tee','shirt','knit','jacket'):
            hw=w//2;first=None
            if k in('tee','tee-boxy','polo'):
                l0=np.array([np.argmax(a[y]) if a[y].any() else w for y in range(h)]);d=l0[12:]-l0[:-12];y=int(np.argmax(d[int(h*.15):int(h*.6)])+h*.15);y0=y+10;ax,ay=l0[y0],y0-4
                low=[y for y in range(h//2) if l0[y]<w*.02];cy=(max(low) if low else y);cx=(l0[cy]+ax)/2;tip=(cx,(cy+ay)/2)
            else:
                for y in range(int(h*.2),h):
                    r=a[y,:hw];d=np.diff(np.r_[0,r.astype(int),0]);n=(d==1).sum()
                    if n>=2:
                        e=np.where(d==-1)[0][0];s=np.where(d==1)[0][1]
                        if s-e>4:ax,ay=(e+s)/2,y;break
                ys=[y for y in range(h) if a[y,:int(ax*.8)].any()];yb=ys[-1]-8;r=np.where(a[yb,:int(ax)])[0];tip=(r.mean(),yb)
            sx=ax+w*.045;sy=np.argmax(a[:,int(sx)]);ang=float(np.degrees(np.arctan2(sx-tip[0],tip[1]-sy)))
            f['sleeve']=[round(float(v),3) for v in(ax/w,ay/h,sx/w,sy/h,ang)]
        M={'tee':[.255,.42,.27,.07,30],'tee-boxy':[.255,.42,.27,.07,33],'polo':[.2,.4,.23,.12,20]};f.update({'sleeve':M[k]} if k in M else {})
        if k=='sneakers':f['trim']=[['#f3f2ee',[[0,.53],[.1,.64],[.25,.735],[.4,.83],[.55,.885],[.7,.865],[.85,.82],[1,.72],[1.02,1.02],[-.02,1.02]]]]
        F[k]=f;s=o.copy();s.thumbnail((230,260),Image.LANCZOS);s.save(f'site/forms/s/{k}.webp',quality=84,method=6)
open('site/forms.js','w').write('// The fixed shapes every piece is drawn on. forms/<name>.webp holds only light and folds, forms/s/ the small ones.\n// sleeve: armpit x, y, shoulder x, y (fractions of the picture) and the angle the left sleeve hangs at; the right one is its mirror.\n// trim: parts with a colour of their own, such as a white sole.\nconst FORMS = {\n'+''.join(f"  {json.dumps(k)}: {json.dumps(v)},\n" for k,v in F.items())+'};\n')
print(open('site/forms.js').read())
