# writes site/forms.js and site/forms/s from site/forms; the first shapes (old/forms) give the places that stored prints were measured on
import json,os,sys,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import geom
T={'tee':['tee','tee-boxy','tank','long','polo'],'shirt':['shirt','shirt-short'],'knit':['sweat','hoodie','knit-polo','fleece','cardigan'],'jacket':['jacket','chore','rain','sherpa','coat'],'trousers':['trousers','trousers-slim','leggings','trousers-baggy','cargo'],'shorts':['shorts','shorts-long'],'dress':['dress','dress-tee','dress-sleeves','dress-long','dress-long-tee','dress-long-sleeves'],'skirt':['skirt','skirt-long'],'shoes':['sneakers','sneakers-classic','boots','hikers','loafers','clogs','sandals','heels'],'socks':['socks'],'hat':['cap','beanie','trapper'],'scarf':['scarf'],'glasses':['glasses'],'bag':['tote','bag','backpack']}
SHORT=('tee','tee-boxy','polo','shirt-short','dress-tee','dress-long-tee');NONE=('tank','dress','dress-long')
# length in cm of the whole picture, from cuts.md, so that sizes agree with each other and with the figure
CM=dict(tee=69,**{'tee-boxy':64},tank=68,long=69,polo=69,sweat=67,hoodie=78,cardigan=67,shirt=76,**{'knit-polo':66,'shirt-short':75},fleece=70,jacket=64,chore=75,rain=78,sherpa=70,coat=108,trousers=104,leggings=92,cargo=104,shorts=43,skirt=48,dress=92,**{'trousers-slim':101,'trousers-baggy':105,'shorts-long':54,'skirt-long':82,'dress-tee':92,'dress-sleeves':92,'dress-long':125,'dress-long-tee':125,'dress-long-sleeves':125})
PIT=json.load(open('tpl/armpit.json'))   # height of the armpit read by eye, where the arm touches the body
r=lambda l:[round(float(v),3) for v in l]
names=[k for v in T.values() for k in v] ;F={};END={'coat':.645,'dress-tee':.26,'dress-long-tee':.2,'dress-sleeves':.635,'dress-long-sleeves':.515}   # where sleeves end that are shorter than the piece
os.makedirs('site/forms/s',exist_ok=True)
for t,l in T.items():
    for k in l:
        p=f'site/forms/{k}.webp';o=Image.open(p).convert('RGBA');f={'w':o.width,'h':o.height,'type':t}
        if k in CM:f['cm']=CM[k]
        if t in('tee','shirt','knit','jacket','dress') and k not in NONE:
            n=geom.tops(p,k in SHORT,END.get(k,1));q=geom.tops(f'old/forms/{k}.webp',k in SHORT);
            for e in(n['L'],n['R']):e[1]=PIT.get(k,e[1])
            f['sides']=[r(n['L']),r(n['R'])];f['hem']=round(n['hem'],3)
            f['was']={'w':q['w'],'h':q['h'],'side':r(q['L']),'hem':round(q['hem'],3)}
        if os.path.exists(f'site/forms/{k}-parts.webp'):f['parts']=True
        F[k]=f;s=o.copy();s.thumbnail((230,260),Image.LANCZOS);s.save(f'site/forms/s/{k}.webp',quality=86,method=6)
open('site/forms.js','w').write('''// The fixed shapes every piece is drawn on. forms/<name>.webp holds only light and folds, forms/s/ the small ones.
// cm: how long the piece is, the same size chart as the 3D figure.
// sides: the left and the right sleeve (the right one measured from the right): armpit x, y, shoulder x, y, end x, y, width, as fractions of the picture. hem: where the body ends.
// was: the same places on the first shapes, which is where stored prints were measured.
// parts: areas with a colour of their own, such as a sole or a lens, kept in forms/<name>-parts.webp.
const FORMS = {
'''+',\n'.join(f'  {json.dumps(k)}: {json.dumps(v)}' for k,v in F.items())+'\n};\n')
print(len(F),'shapes')
