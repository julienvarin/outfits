import sys;sys.path.insert(0,'/home/user/w/tpl');sys.path.insert(0,'/home/user/w')
import numpy as np,json,os
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
from make import lama
# clean: boxes (fractions x0,y0,x1,y1) to repaint; mid: mirror axis (fraction); side; split: two cloth colours levelled; spread: how strong folds are
C={
 'tee':dict(side='L',spread=.13,calm=.15,clean=[(.2,.95,.32,1),(.38,0,.62,.055)]),'sweat':dict(side='L',spread=.16),'long':dict(src='sweat',side='L',spread=.13,sx=.93,clean=[(.4,.085,.6,.21),(.24,.76,.76,.83),(.24,.83,.3,.94),(0,.85,.16,.9)]),
 'hoodie':dict(side='L',spread=.15,calm=.6),'polo':dict(side='L',spread=.11),'knit-polo':dict(side='L',spread=.12),
 'fleece':dict(calm=.6,side='L',spread=.14,split=1),'rain':dict(side='L',spread=.17,clean=[(.22,.33,.5,.47)]),
 'shirt':dict(er=4,side='L',spread=.12,neck=1),'jacket':dict(side='L',spread=.15,neck=1,mid=.522,er=3),'chore':dict(side='L',spread=.16,neck=1,mid=.475,er=3),
 'trousers':dict(side='L',spread=.14,hip=1,hem=.035),'trousers-slim':dict(side='L',spread=.12,hem=.012,er=2),'trousers-baggy':dict(side='L',spread=.14,sx=1.08,hem=.035),'cargo':dict(side='L',spread=.15,hip=1,hem=.05),
 'shorts':dict(side='L',spread=.1),'shorts-long':dict(calm=.6,side='R',spread=.13),
 'cap':dict(side='R',spread=.15,clean=[(.33,.35,.65,.56)]),'beanie':dict(calm=.55,side='L',spread=.13,split=1,clean=[(.36,.78,.66,.95)]),'socks':dict(spread=.1,clean=[(0,0,.9,.06),(.05,.08,.48,.17),(.48,.03,.9,.2)]),
 'sneakers':dict(spread=.15,clean=[(.25,.33,.41,.62)]),'boots':dict(spread=.22),'loafers':dict(spread=.22),'clogs':dict(spread=.15,clean=[(.06,.32,.2,.46)]),'bag':dict(side='R',spread=.13),'tote':dict(side='L',spread=.1,smooth=1)}
os.makedirs('site/forms',exist_ok=True);info={}
def one(k,c):
    im=Image.open(f"tpl/cut/{c.get('src',k)}.png").convert('RGBA');a=np.array(im);h,w=a.shape[:2];rgb=a[...,:3].copy();al=a[...,3].astype('f4')/255
    if c.get('er'):
        g=nd.binary_opening(al>.6,iterations=3);L0,n0=nd.label(g);g=L0==1+np.argmax(nd.sum(g,L0,range(1,n0+1)));g=nd.binary_erosion(nd.binary_closing(g,iterations=3),iterations=c['er']);al=np.clip(nd.gaussian_filter(g.astype('f4'),1.3),0,1)
    if c.get('hem'):
        for x in range(w):
            col=np.where(al[:,x]>.5)[0]
            if len(col) and col[-1]>h*.8:
                e=int(h*(1-c['hem']));al[e:,x]=0
        al[:]=np.where(np.arange(h)[:,None]>h*.7,nd.gaussian_filter(al,1.2),al)
    # paint the inside colour outwards so edges never pick up the background
    idx=nd.distance_transform_edt(al<.97,return_distances=False,return_indices=True);solid=rgb[idx[0],idx[1]]
    if c.get('clean'):
        m=np.zeros((h,w),bool)
        for x0,y0,x1,y1 in c['clean']:m[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]=1
        solid=lama(solid,m)
    L=(solid@[.3,.59,.11]).astype('f4')
    if c.get('smooth'):
        body=al>.5;y0=int(h*.4);t=L.copy();B=nd.gaussian_filter(np.where(body,L,0),38)/np.maximum(nd.gaussian_filter(body.astype('f4'),38),1e-3);r=np.random.default_rng(3);n=nd.gaussian_filter(r.normal(size=(h,w)),(.6,1.6))+nd.gaussian_filter(r.normal(size=(h,w)),(1.6,.6))
        L=np.where(np.arange(h)[:,None]>y0,B*(1+.035*n/n.std()),nd.gaussian_filter(L,6)*0+np.median(B[body]))*1.
    if c.get('hip'): # hands left holes at the hips: straighten the outer edge between waist and thigh
        ys=np.arange(h);l=np.array([np.argmax(al[y]>.5) if (al[y]>.5).any() else w for y in ys]);y0,y1=int(.03*h),int(.47*h);line=np.interp(ys,[y0,y1],[l[y0],l[y1]]);bow=line-np.sin(np.clip((ys-y0)/(y1-y0),0,1)*np.pi)*w*.035
        for y in range(y0,y1):
            x=int(max(0,min(l[y],bow[y])));al[y,x:min(l[y]+6,w//2)]=1
        warm=(rgb[...,0].astype('f4')-rgb[...,2]);med=np.median(warm[al>.9]);bad=(np.abs(warm-med)>17)|(a[...,3]<250);z=np.zeros_like(bad);z[y0:y1,:int(w*.26)]=1;bad=nd.binary_dilation(bad&z,iterations=9);solid=lama(solid,bad);L=(solid@[.3,.59,.11]).astype('f4')
    if c.get('split'):
        sat=solid.max(2).astype('f4')-solid.min(2);g=nd.binary_closing(nd.binary_opening((sat>70),iterations=2),iterations=4);g=nd.gaussian_filter(g.astype('f4'),1.5)
        m1=np.median(L[(g>.9)&(al>.9)]);m0=np.median(L[(g<.1)&(al>.9)]);L=L/(m0*(1-g)+m1*g)*150
    side=c.get('side')
    if side:
        mid=int(round(w*c.get('mid',.5)));f=(lambda z:z[:,:mid]) if side=='L' else (lambda z:z[:,::-1][:,:w-mid]);H=lambda z:np.concatenate([f(z),f(z)[:,::-1]],1)
        L,al=H(L),H(al);h,w=L.shape
    ok=al>.95;med=np.median(L[ok]);s=np.log(np.maximum(L,3)/med);sd=nd.gaussian_filter(np.where(ok,s,0),3)[ok].std();s*=min(3,c['spread']/sd) ;s=np.clip(s,-1.5,.42)
    if c.get('calm'):
        sm=nd.gaussian_filter(np.where(ok,s,0),2.6)/np.maximum(nd.gaussian_filter(ok.astype('f4'),2.6),.05);s=np.where(ok,sm+(s-sm)*c['calm'],s)
    if c.get('neck'):
        # the inside of the back collar, in shade
        top=np.array([np.argmax(al[:,x]>.5) if (al[:,x]>.5).any() else h for x in range(w)]);cx=w//2;half=int(w*.2);lx=cx-half+np.argmin(top[cx-half:cx]);y=top[lx]+int(h*.012)
        M=Image.new('L',(w,h));ImageDraw.Draw(M).polygon([(lx,y),(cx-(cx-lx)//2,y+int(h*.012)),(cx,y+int(h*.018)),(w-lx-(cx-lx)//2,y+int(h*.012)),(w-lx,y),(w-lx,y+int(h*.3)),(lx,y+int(h*.3))],fill=255)
        M=np.array(M.filter(ImageFilter.GaussianBlur(1.2))).astype('f4')/255;ins=np.zeros((h,w),bool)
        for x in range(lx,w-lx):ins[:top[x]+3,x]=1
        M*=ins;yy=np.arange(h)[:,None];sh=-.62+.25*np.exp(-((yy-y)/(h*.03))**2);s=s*al+(1-al)*np.where(M>0,sh,s);al=np.maximum(al,M)
    v=(np.exp(s)*150).clip(0,255);o=Image.fromarray(np.dstack([v,v,v,al*255]).astype('u1'),'RGBA')
    if c.get('sx'):o=o.resize((int(w*c['sx']),h),Image.LANCZOS)
    o=o.crop(o.getchannel('A').point(lambda q:255*(q>30)).getbbox());o.thumbnail((760,900),Image.LANCZOS);o.save(f'site/forms/{k}.webp',quality=86,alpha_quality=92,method=6);info[k]=[o.width,o.height];return o
def tint(o,hexc):
    c=np.array([int(hexc[i:i+2],16) for i in(1,3,5)])/255;c=np.where(c>.04045,((c+.055)/1.055)**2.4,c/12.92);a=np.asarray(o).astype('f4');v=(a[...,:1]/150)**1.9*c;v=np.clip(v,0,1);v=np.where(v>.0031308,1.055*v**(1/2.4)-.055,12.92*v)*255;return Image.fromarray(np.dstack([v,a[...,3]]).astype('u1'),'RGBA')
if __name__=='__main__':
    ks=sys.argv[1:] or list(C);W=Image.new('RGB',(9*280,3*340),'white');cols=['#efeee8','#1d1f27','#2546a8','#b98f66','#c23a34','#9cc3dc','#2c4a3e']
    for i,k in enumerate(ks):
        o=tint(one(k,C[k]),cols[i%7]);o.thumbnail((264,320));W.paste(o,(i%9*280+8,i//9*340+5),o)
    W.save('tpl/J.png');json.dump(info,open('tpl/info.json','w'));print(info)
