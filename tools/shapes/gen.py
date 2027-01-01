import torch,sys,time,json
from diffusers import Flux2KleinPipeline
torch.set_num_threads(4)
p=Flux2KleinPipeline.from_pretrained('/tmp/gen/m',text_encoder=None,tokenizer=None,torch_dtype=torch.bfloat16)
E=torch.load('/tmp/gen/emb.pt');import os;os.makedirs('/tmp/gen/o',exist_ok=True)
for a in sys.argv[1:]:
    k,W,H,seeds=a.split(':')
    for s in seeds.split(','):
        t=time.time();im=p(prompt_embeds=E[k]['e'],width=int(W),height=int(H),num_inference_steps=4,guidance_scale=1.0,generator=torch.Generator().manual_seed(int(s))).images[0]
        im.save(f'/tmp/gen/o/{k}_{s}.png');print(k,s,round(time.time()-t,1),flush=True)
