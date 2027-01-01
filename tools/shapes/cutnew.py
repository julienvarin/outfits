# turns a generated grey shop picture (/tmp/gen/o/<form>_<seed>.png) into a shape: forms/<form>.webp, light and folds only, no background
import sys,os,json;import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
G=nd.gaussian_filter
LEVEL=set('tee tee-boxy tank long polo sweat hoodie knit-polo fleece cardigan sherpa trousers trousers-slim leggings trousers-baggy cargo shorts shorts-long'.split())
def level(v,al):
    # every hem that ends near the bottom becomes one flat line: columns are stretched a little over the last part
    h,w=al.shape;m=al>128;b=np.where(m.any(0),h-1-np.argmax(m[::-1],0),0);hem=b>h*.93;out_v,out_a=v.copy(),al.copy();lb,n=nd.label(hem)
    for i in range(1,n+1):
        x=np.where(lb==i)[0]
        if len(x)<w*.05:continue
        B=b[x].astype('f4');T=float(np.percentile(B,85));d=T-B;keep=d<h*.045;r=np.where(keep)[0];x=x[r[0]:r[-1]+1];B=b[x].astype('f4');d=np.clip(T-B,-h*.045,h*.045);z=h*.16;Y=np.arange(h)
        for j,c in enumerate(x):
            src=Y-d[j]*np.clip((Y-(T-z))/z,0,1)**1.5 if abs(d[j])>.2 else Y.astype('f4');src=np.minimum(src,B[j]-2.5);V=np.interp(src,Y,v[:,c]);A=np.interp(src,Y,al[:,c]);q=Y>T-z;out_v[q,c]=V[q];out_a[q,c]=np.where(Y[q]<=T,A[q],0)
    return out_v,out_a
SHOES=json.load(open('/home/user/w/tpl/shoes.json'))
ERASE={'tote':[[0,.994],[.03,.991],[.08,.993],[.14,.99],[.205,.978],[.25,.985],[.5,.986],[.7,.985],[.82,.983],[.87,.988],[.91,.993],[.938,.992],[.941,.975],[.934,.947],[.93,.925],[1,.925],[1,1],[0,1]]}
PATCH={'shorts':[.896,.555,.921,.627],'coat':[.442,.039,.574,.061],'cardigan':[.458,.046,.537,.076],'dress-long':[.462,.022,.552,.0445],'dress-long-tee':[.457,.026,.558,.045],'dress-long-sleeves':[.452,.022,.537,.039],'shirt':[.447,.05,.532,.083],'shirt-short':[.462,.053,.534,.086],'knit-polo':[.463,.056,.543,.079],'polo':[.475,.054,.537,.077],'fleece':[.47,.093,.518,.109],'hoodie':[.478,.19,.53,.212]}   # neck labels to paint out: x0,y0,x1,y1 as fractions of the finished shape
def unlabel(o,b):
    a=np.asarray(o).astype('f4').copy();h,w=a.shape[:2];x0,y0,x1,y1=int(b[0]*w),int(b[1]*h),int(b[2]*w),int(b[3]*h);t=np.linspace(0,1,x1-x0)[None,:];L=a[y0:y1,x0-6:x0,0].mean(1)[:,None];R=a[y0:y1,x1:x1+6,0].mean(1)[:,None];f=G(L*(1-t)+R*t,(3,3));a[y0:y1,x0:x1,:3]=f[...,None];return Image.fromarray(a.clip(0,255).astype('u1'),'RGBA')
def cut(k,seed='1',src=None,holes=250,lo=None,out='/home/user/w/new/forms',spread=None,bgmin=243,most=900):
    a=np.asarray(Image.open(f'/tmp/gen/o/{src or k}_{seed}.png').convert('RGB')).astype('f4');L=a@[.3,.59,.11]
    h,w=L.shape;bg=L>bgmin;lab,n=nd.label(bg);edge=np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]]));o=np.isin(lab,edge[edge>0])
    if n:
        ids=np.arange(1,n+1);sz=nd.sum(bg,lab,ids);mn=nd.mean(L,lab,ids);o|=np.isin(lab,ids[(sz>holes)&(mn>250)])
    fg=nd.binary_opening(~o,iterations=1);lb,m=nd.label(fg);sz=nd.sum(fg,lb,range(1,m+1));fg=np.isin(lb,1+np.where(sz>sz.max()*.02)[0])
    # soft contact shadows under the garment: pale and smooth
    Z=SHOES.get(src or k) or SHOES.get(k);part=None
    if Z:   # shoes: nothing below the sole (its shadow), the sole in one piece and with a colour of its own
        from PIL import ImageDraw
        def poly(p):
            q=Image.new('L',(w,h));ImageDraw.Draw(q).polygon([tuple(z) for z in p],fill=1);return np.asarray(q)>0
        fg&=~poly([[0,Z['under'][0][1]]]+Z['under']+[[w,Z['under'][-1][1]],[w,h],[0,h]]);
        if 'floor' in Z:fg&=~((np.arange(h)[:,None]>Z['floor'][0])&(L>Z['floor'][1]))   # a shadow that touches the lugs
        if 'sole' in Z:
            part=poly(Z['sole']+Z['under'][::-1])
            if Z.get('own'):part&=fg
            else:fg|=part
        lb,m=nd.label(fg);sz=nd.sum(fg,lb,range(1,m+1));fg=lb==1+np.argmax(sz)
    laces=None
    if Z and 'laces' in Z:laces=np.any([poly(q) for q in Z['laces']],0);laces=nd.binary_opening(laces&(L>150),iterations=1);f0=nd.binary_fill_holes(fg|laces);laces=nd.binary_propagation(laces,mask=laces|(f0&~fg)|(nd.binary_dilation(laces,iterations=2)&f0&(L>238)));laces=(G(laces.astype('f4'),1.6)>.5)&f0;fg=f0
    al=np.clip((G(nd.binary_erosion(fg,iterations=1).astype('f4'),2.0)-.42)/.36,0,1)
    i=nd.distance_transform_edt(~nd.binary_erosion(fg,iterations=3),return_distances=False,return_indices=True);S=L[i[0],i[1]]
    ok=al>.95;med=np.median(S[ok]);s=np.log(np.maximum(S,6)/med)
    if spread:
        sd=s[ok].std();s*=min(2.5,spread/sd)
    lens=a[...,2]-a[...,0]>8 if k=='glasses' else None
    if lens is not None:lens=nd.binary_fill_holes(nd.binary_opening((L<130)&lens,iterations=3));part=lens
    if part is not None:q=part&ok;s=np.where(part,np.clip((s-np.median(s[q]))*(.8 if k!='sneakers' else 2),-.9,.3)-.02,s)
    if Z and 'wipe' in Z:   # lettering moulded in the sole
        W=poly(Z['wipe']);L=np.where(W,np.clip(L,205,255),L);L=np.where(W,G(L,5),L)
    if Z and laces is None:no=np.zeros((h,w),bool)
    else:no=laces
    if Z and Z.get('calm'):   # mesh without glitter, a sole in one dark material, laces with a little shade of their own
        up=ok&~part&~no;m0=up.astype('f4');lo=G(s*m0,2.2)/np.maximum(G(m0,2.2),.02);s=np.where(up,(lo-np.median(lo[up]))*.8+(s-lo)*.3,s)
        pm=part.astype('f4');ls=np.log(np.maximum(L,8));pl=G(ls*pm,7)/np.maximum(G(pm,7),.02);s=np.where(part,np.clip(.3*(ls-pl),-.3,.12)+np.where(G((L>120)*pm,1)>.5,.16,-.08),s);s=np.where(no,np.clip(np.log(np.maximum(L,90)/250),-.4,.0)*1.1,s)
    if Z and 'soft' in Z:s=np.where(part,s,np.where(s>-.6,s*Z['soft'][0],s+.6-.6*Z['soft'][0])+Z['soft'][1])   # smooth leather without a metal shine
    tan=(a[...,0]-a[...,2]>22)&fg if k=='heels' else None
    s=np.where(s>.3,.3+(s-.3)*.5,s);v=(np.exp(np.clip(s,-1.9,.5))*150).clip(0,255)
    al=al*255
    if Z and Z.get('flip'):v,al,part=[q[:,::-1] for q in(v,al,part)]
    if k in LEVEL:v,al=level(v,al)
    full=np.zeros((h,w,4),'f4')
    for M,c in((part,Z and Z.get('color') or '#2a2c33'),(tan,'#c79a75'),(laces,'#ece9e4')):
        if M is None:continue
        e=np.clip(G(nd.binary_dilation(M,iterations=1).astype('f4'),1)*1.15,0,1)*255;full=np.where(M[...,None]|(e>full[...,3])[...,None],np.dstack([np.full((h,w),int(c[i:i+2],16)) for i in(1,3,5)]+[e]),full)
    if k=='shorts':   # shorter legs: the part below the crotch takes half its height
        m=al>128;c=w//2;cols=m[:,int(w*.3):int(w*.7)];rows=np.where(cols.any(1))[0];y1=rows[-1];y0=next(y for y in range(int((rows[0]+y1)/2),y1) if not cols[y].all());y0+=4;n=int((y1-y0)*.5)
        im=lambda z:np.vstack([z[:y0],np.asarray(Image.fromarray(z[y0:y1+6].astype('f4'),'F').resize((w,n),Image.LANCZOS)),np.zeros((h,w),'f4')])[:h];v,al=im(v),im(al).clip(0,255)
    o=Image.fromarray(np.dstack([v,v,v,al]).astype('u1'),'RGBA');box=o.getchannel('A').point(lambda q:255*(q>30)).getbbox();o=o.crop(box);wide={'trousers-baggy':1.1,'sneakers':1.08}.get(k,1);o=o.resize((round(o.width*wide),o.height),Image.LANCZOS);f=min(760/o.width,1040/o.height)
    o=o.resize((round(o.width*f),round(o.height*f)),Image.LANCZOS)
    if k in ERASE:
        from PIL import ImageDraw
        a_=o.getchannel('A');ImageDraw.Draw(a_).polygon([(x*o.width,y*o.height) for x,y in ERASE[k]],fill=0);o.putalpha(a_.filter(ImageFilter.GaussianBlur(.6)));o=o.crop(o.getbbox())
    if k in PATCH:o=unlabel(o,PATCH[k])
    os.makedirs(out,exist_ok=True);o.save(f'{out}/{k}.webp',quality=90,alpha_quality=94,method=6)
    if full.any():Image.fromarray(full.clip(0,255).astype('u1'),'RGBA').crop(box).resize(o.size,Image.LANCZOS).save(f'{out}/{k}-parts.webp',quality=90,method=6)
    return o,round(float(s[ok].std()),3)
if __name__=='__main__':
    for x in sys.argv[1:]:   # form, or form=picture:seed
        k,_,f=x.partition('=');f,_,s=(f or k).partition(':');o,sd=cut(k,s or '1',src=f);print(k,o.size,sd)
