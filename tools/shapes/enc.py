import torch,json,sys,gc
from diffusers import Flux2KleinPipeline
P=json.load(open('/tmp/gen/prompts.json'))
p=Flux2KleinPipeline.from_pretrained('/tmp/gen/m',transformer=None,vae=None,torch_dtype=torch.bfloat16)
out={}
import os
if os.path.exists('/tmp/gen/emb.pt'):out=torch.load('/tmp/gen/emb.pt')
for k,t in P.items():
    if k in out and out[k]['t']==t:continue
    with torch.no_grad():e=p.encode_prompt(prompt=t,device='cpu',num_images_per_prompt=1,max_sequence_length=256)
    out[k]={'e':e[0],'t':t}
torch.save(out,'/tmp/gen/emb.pt');print(len(out),e[0].shape)
