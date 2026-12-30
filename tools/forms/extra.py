import sys;sys.path.insert(0,'/home/user/w/tpl')
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
from base import tint
r=np.random.default_rng(4)
def save(k,v,al):
    o=Image.fromarray(np.dstack([v,v,v,al]).clip(0,255).astype('u1'),'RGBA');o=o.crop(o.getchannel('A').point(lambda q:255*(q>30)).getbbox());o.thumbnail((760,900),Image.LANCZOS);o.save(f'site/forms/{k}.webp',quality=88,alpha_quality=92,method=6);return o
# boxy tee: the same tee, wider and shorter
t=Image.open('site/forms/tee.webp');t=t.resize((760,int(t.height*.84)),Image.LANCZOS);t.save('site/forms/tee-boxy.webp',quality=88,method=6)
# glasses: straightened left half, mirrored, lens reflections calmed
g=Image.open('site/clothes/sunnies_cat.webp').convert('RGBA');g=g.resize((760,int(760*g.height/g.width)),Image.LANCZOS);a=np.asarray(g).astype('f4');h,w=a.shape[:2];L=a[...,:3].mean(2);m=w//2;H=lambda z:np.concatenate([z[:,:m],z[:,:m][:,::-1]],1)
L=H(L);al=H(a[...,3]);yy,xx=np.mgrid[:h,:w];lens=nd.binary_opening(nd.gaussian_filter(L,5)>62,iterations=6);lens=nd.gaussian_filter(nd.binary_dilation(nd.binary_closing(lens,iterations=12),iterations=5).astype('f4'),2)
L=np.minimum(L,78);smooth=52+30*(1-yy/h);L=L*(1-lens)+smooth*lens;save('glasses',np.clip(75+L*.9,0,245),al)
# tote: canvas bag with two straps, woven grain, soft creases, stitched top
W,Hh=760,1000;S=2;img=Image.new('L',(W*S,Hh*S));d=ImageDraw.Draw(img);p=lambda *q:[(x*S,y*S) for x,y in q]
def strap(off,y0):
    pts=[(230+off,360)]+[(230+off+(300-2*off)*(.5-.5*np.cos(np.pi*u)),360-(330-y0)*np.sin(np.pi*u)**.62) for u in np.linspace(0,1,60)]+[(530-off,360)];return pts
def line(pts,wd):
    q=Image.new('L',(W*S,Hh*S));dd=ImageDraw.Draw(q);dd.line(p(*pts),fill=255,width=wd*S,joint='curve');return np.asarray(q.resize((W,Hh),3)).astype('f4')/255
back,front=line(strap(16,40),34),line(strap(0,0),36)
top=[(60+640*u,342+7*np.sin(u*np.pi)) for u in np.linspace(0,1,30)];right=[(700+10*np.sin(u*np.pi),342+610*u) for u in np.linspace(0,1,20)];bot=[(692-624*u,952+9*np.sin(u*np.pi)) for u in np.linspace(0,1,30)];left=[(68-16*np.sin(u*np.pi)-8*u*0,952-610*u) for u in np.linspace(0,1,20)]
d.polygon(p(*top,*right,*bot,*left),fill=255);body=np.asarray(img.resize((W,Hh),3)).astype('f4')/255
yy,xx=np.mgrid[:Hh,:W].astype('f4');n=lambda s:(lambda z:z/z.std())(nd.gaussian_filter(r.normal(size=(Hh,W)),s))
weave=.012*n((.5,2.2))+.012*n((2.2,.5))
fold=.05*n((120,38))+.028*n((60,14))+.03*np.sin((xx-380)/90+np.sin(yy/150)*.8)*np.clip((yy-380)/500,0,1)
edge=nd.distance_transform_edt(body>.5);s=weave+fold-.30*np.exp(-edge/13)-.10*np.exp(-edge/60)-.08*np.clip((yy-800)/150,0,1)
seam=.13*np.exp(-((yy-388-7*np.sin((xx-60)/640*np.pi))/2.2)**2)*(1+.6*np.sin(xx*.9))-.10*(np.abs(yy-392)<1.2);s=s-seam
b=.9*np.exp(s);sf=lambda m:np.exp(weave-.22*np.exp(-nd.distance_transform_edt(m>.5)/5))
v=np.where(front>.02,sf(front)*.97,0)*1.;v=b*body+(1-body)*np.where(front>.4,sf(front)*.96,sf(back)*.72)
al=np.maximum(body,np.maximum(front,back));save('tote',v*158,al*255)
# trapper: the beanie's knit without its cuff, a turned-up brow and two ear flaps
bn=np.asarray(Image.open('site/forms/beanie.webp').convert('RGBA')).astype('f4');h,w=bn.shape[:2];cut=int(h*.70)
crown=bn[:cut];W2,H2=w+60,int(h*1.28);v=np.zeros((H2,W2));al=np.zeros((H2,W2));kn=bn[int(h*.42):int(h*.62),int(w*.2):int(w*.8),0];kn=kn/nd.gaussian_filter(kn,25)
tile=np.tile(np.concatenate([np.concatenate([kn,kn[:,::-1]],1),np.concatenate([kn,kn[:,::-1]],1)[::-1]],0),(8,2))[:H2,:W2]
v[:cut,30:30+w]=crown[...,0];al[:cut,30:30+w]=crown[...,3]
def shape(pts,sh=0):
    global v,al
    q=Image.new('L',(W2,H2));ImageDraw.Draw(q).polygon(pts,fill=255);q=np.asarray(q.filter(ImageFilter.GaussianBlur(9)).point(lambda z:max(0,min(255,int((z-110)*7))))).astype('f4')/255
    e=nd.distance_transform_edt(q>.5);n=150*tile*np.exp(sh-.38*np.exp(-e/14)+.06*np.minimum(e/60,1));drop=nd.shift(nd.gaussian_filter(q,9),(9,0));v=v*(1-.35*drop);v=v*(1-q)+n*q;al=np.maximum(al,q*255)
c=W2/2
for sgn in(-1,1):shape([(c+sgn*(w*.5),h*.6),(c+sgn*(w*.525),h*.9),(c+sgn*(w*.45),h*1.24),(c+sgn*(w*.33),h*1.26),(c+sgn*(w*.25),h*1.02),(c+sgn*(w*.24),h*.7)],-.1)
shape([(c-w*.515,h*.50),(c,h*.55),(c+w*.515,h*.50),(c+w*.53,h*.80),(c,h*.86),(c-w*.53,h*.80)],.02)
save('trapper',v,al)
# leggings: the slim trousers, each leg narrowed towards the ankle
sl=np.asarray(Image.open('site/forms/trousers-slim.webp').convert('RGBA')).astype('f4');h,w=sl.shape[:2];out=np.zeros_like(sl)
def runs(r):
    d=np.diff(np.r_[0,(r>90).astype(int),0]);return [(a,b) for a,b in zip(np.where(d==1)[0],np.where(d==-1)[0]) if b-a>12]
gap=next(y for y in range(int(h*.2),h) if len(runs(sl[y,:,3]))>=2)
for y in range(h):
    t=np.clip((y-gap)/(h*.95-gap),0,1);k=.93-.27*t**.8+.05*np.exp(-((t-.55)/.13)**2) # a little calf
    rr=runs(sl[y,:,3]);legs=rr if y>=gap and len(rr)==2 else [(0,w)]
    for a,b in legs:
        a0,b0=(0,(rr[0][1]+rr[1][0])//2) if len(legs)==2 and a==rr[0][0] else ((rr[0][1]+rr[1][0])//2,w) if len(legs)==2 else (0,w)
        c=(a+b)/2 if len(legs)==2 else w/2; kk=k if len(legs)==2 else .93
        c2=w/2+(c-w/2)*(.93 if len(legs)==2 else 1); 
        xs=np.arange(w);src=(xs-c2)/kk+c;m=(src>=a0)&(src<=b0-1)
        for ch in range(4):
            v=np.interp(src,np.arange(w),sl[y,:,ch]);out[y,:,ch]=np.where(m&(v>=out[y,:,ch]) if ch==3 else m,v,out[y,:,ch])
g=out[...,0];ok=out[...,3]>200;sm=nd.gaussian_filter(np.where(ok,g,150),3);g=np.where(ok,150+(sm-150)*.8+(g-sm)*.25,g) # stretchy cloth: fewer creases
save('leggings',g,out[...,3])
if __name__=='__main__':
    O=Image.new('RGB',(2250,620),'white');x=0
    for k,c in [('tee-boxy','#f1efe9'),('glasses','#1b1b1e'),('tote','#f3f0e6'),('leggings','#3a4a60'),('trapper','#8d888d'),('beanie','#7a4f38'),('tote','#1d1f27')]:
        o=tint(Image.open(f'site/forms/{k}.webp'),c);o.thumbnail((310,600));O.paste(o,(x,5),o);x+=316
    O.save('tpl/K.png')
