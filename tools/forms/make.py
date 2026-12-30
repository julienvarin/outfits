# Turns product photos of plain garments into one base per form: grey = light and folds, alpha = outline.
import numpy as np,json,sys,os,onnxruntime as ort
from PIL import Image,ImageFilter,ImageDraw
from scipy import ndimage as nd
sys.path.insert(0,'.')
import importlib.util
sp=importlib.util.spec_from_file_location('w','worn.py');w=importlib.util.module_from_spec(sp);sp.loader.exec_module(w)
S=None;LA=None
def seg(im,cls):
    global S
    S=S or ort.InferenceSession('data/segq.onnx')
    # a white patch on the edge lets the studio background trim it
    return w.cut(im,cls,S)[0]
def flood(im,th=244):
    a=np.asarray(im,'f4');bg=(a.min(2)>th);L,n=nd.label(bg);b=np.unique(np.concatenate([L[0],L[-1],L[:,0],L[:,-1]]));bg=np.isin(L,b[b>0]);fg=nd.binary_opening(~bg,iterations=2);L,n=nd.label(fg);s=nd.sum(fg,L,range(1,n+1));fg=nd.binary_fill_holes(L==1+np.argmax(s)) if n else fg
    return fg
def cutflood(im,th=244,holes=False):
    fg=flood(im,th);al=np.clip(nd.gaussian_filter(nd.binary_erosion(fg,iterations=2).astype('f4'),1.2),0,1)
    if holes: al*=1-np.clip(nd.gaussian_filter((nd.binary_opening(np.asarray(im,'f4').min(2)>248,iterations=3)).astype('f4'),1.2),0,1)
    o=Image.fromarray(np.dstack([np.asarray(im),(al*255).astype('u1')]),'RGBA');return o.crop(o.getchannel('A').point(lambda v:255*(v>40)).getbbox())
def lama(rgb,mask):
    global LA
    LA=LA or ort.InferenceSession('data/lama.onnx');n=[i.name for i in LA.get_inputs()];h,wd=mask.shape
    a=np.asarray(Image.fromarray(rgb).resize((512,512),3),'f4').transpose(2,0,1)[None]/255;m=(np.asarray(Image.fromarray((mask*255).astype('u1')).resize((512,512),0))>127).astype('f4')[None,None]
    o=LA.run(None,{n[0]:a,n[1]:m})[0][0].transpose(1,2,0);o=o*255 if o.max()<2 else o
    o=np.asarray(Image.fromarray(o.clip(0,255).astype('u1')).resize((wd,h),3));k=nd.gaussian_filter(mask.astype('f4'),2)[...,None];return (rgb*(1-k)+o*k).astype('u1')
T='tpl/im/'
# form: (file, how, classes, side to mirror, fix boxes as fractions, target spread, size scale x, y)
F={
 'tee':('012._708','f',0,'L',[],.15),'sweat':('r3_933','f',0,'L',[],.16),'long':('r3_933','f',0,'L',[],.13),'hoodie':('r3_906','f',0,'L',[],.17),
 'polo':('r2_875','f',0,'L',[],.13),'knit-polo':('r2_876','f',0,'L',[],.14),'fleece':('r1_1086','f',0,'L',[],.16),'rain':('012._703','f',0,'L',[],.17),
 'shirt':('000._1176','s',[4,7],'L',[],.14),'jacket':('r7_536','s',[4,7],'L',[],.17),'chore':('r4_2','s',[4,7],'L',[],.17),
 'trousers':('000._1000','s',[6,5],'L',[],.16),'trousers-slim':('012._50','s',[6,5],'L',[],.14),'trousers-baggy':('024._1048','s',[6,5],'R',[],.17),'cargo':('r1_966','s',[6,5],'L',[],.17),'jeans':('000._1018','s',[6,5],'L',[],.17),
 'shorts':('012._797','f',0,'L',[],.13),'shorts-long':('012._707','f',0,'R',[],.15),
 'cap':('012._1160','f',0,None,[],.17),'beanie':('r5_496','f',0,'L',[],.15),'socks':('012._1231','f',0,None,[],.13),'sneakers':('024._425','f',0,None,[],.17),'boots':('r20_872','f',0,None,[],.2),'loafers':('000._269','f',0,None,[],.2),'clogs':('r18_762','f',0,None,[],.17),
 'bag':('000._174','fh',0,None,[],.17),'tote':('k24_177','fh',0,None,[],.15)}
def cutall(names):
    os.makedirs('tpl/cut',exist_ok=True)
    for k in names:
        f,how,cls=F[k][:3];im=Image.open(T+f+'.jpg').convert('RGB');im.thumbnail((1350,1800))
        o=seg(im,cls) if how=='s' else cutflood(im,holes='h' in how);o.save(f'tpl/cut/{k}.png')
if __name__=='__main__':
    names=sys.argv[1:] or list(F);cutall(names)
    W=Image.new('RGB',(9*260,3*330),(120,160,150));D=ImageDraw.Draw(W)
    for i,k in enumerate(F):
        im=Image.open(f'tpl/cut/{k}.png');im.thumbnail((250,300));W.paste(im,(i%9*260,i//9*330),im);D.text((i%9*260+4,i//9*330+308),k,fill='white')
    W.save('tpl/G.png')
