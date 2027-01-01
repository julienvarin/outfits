import numpy as np
from PIL import Image
def side(a,short,end=1):
    """a: mask, left sleeve on the left. -> armpit x,y, shoulder x,y, sleeve end x,y, sleeve width"""
    h,w=a.shape;c=w//2;ax=ay=None
    runs=lambda r:(lambda d:(np.where(d==1)[0],np.where(d==-1)[0]))(np.diff(np.r_[0,r.astype(int),0]))
    for y in range(int(h*.15),h):
        s,e=runs(a[y,:c])
        if len(s)>=2 and s[-1]-e[-2]>=max(2,w*.004) and all(a[min(h-1,y+q),c] for q in(0,)):ax,ay=(e[-2]+s[-1])/2,y;break
    l=np.array([np.argmax(a[y]) if a[y].any() else w for y in range(h)])
    if ax is None or short:
        # short sleeves: the body side starts where the outline jumps in
        d=l[10:]-l[:-10];y=int(np.argmax(d[int(h*.15):int(h*.65)])+h*.15);y0=min(h-1,y+12)
        if ax is None or ay>y0:ax,ay=float(l[y0]),y0-8
    body=ax
    # sleeve: everything left of the armpit, from the shoulder to its end
    m=a[:, :max(2,int(ax))].copy();m[int(h*end):]=False;ys=np.where(m.any(1))[0];yb=ys[-1]
    if short:
        low=int(np.argmin(l[:int(ay)+1]));tipx,tipy=(l[low]+ax)/2,(low+yb)/2
    else:
        r=np.where(m[max(0,yb-int(h*.012))])[0];tipx,tipy=(r[0]+r[-1])/2,yb
    sx=ax+w*.02;sy=int(np.argmax(a[:,int(sx)]));ym=int(ay+(tipy-ay)*.35) if not short else int(ay*.8);r=np.where(m[ym])[0];sw=(r[-1]-r[0]) if len(r) else w*.1
    return [float(v) for v in(ax/w,ay/h,sx/w,sy/h,tipx/w,tipy/h)]+[float(sw/w)]
def tops(path,short,end=1):
    im=Image.open(path).convert('RGBA');a=np.asarray(im)[...,3]>128;h,w=a.shape;L=side(a,short,end);R=side(a[:,::-1],short,end)
    hem=(h-np.argmax(a[::-1,w//2]))/h
    return dict(w=w,h=h,L=L,R=R,hem=float(hem))
