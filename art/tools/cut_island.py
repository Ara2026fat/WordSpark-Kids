import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
src, name = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB'); a = np.asarray(im).astype(np.float32)
h,w,_ = a.shape
corners = np.concatenate([a[:60,:60].reshape(-1,3),a[:60,-60:].reshape(-1,3),a[-60:,:60].reshape(-1,3),a[-60:,-60:].reshape(-1,3)])
bg = np.median(corners,axis=0)
d = np.sqrt(((a-bg)**2).sum(2))
lo,hi = 14.0, 34.0
alpha = np.clip((d-lo)/(hi-lo),0,1)
m = alpha>0.5
lab,n = ndi.label(m)
sizes = ndi.sum(m,lab,range(1,n+1)); keep = 1+int(np.argmax(sizes))
core = (lab==keep) if len(sys.argv)>3 else ndi.binary_fill_holes(lab==keep)
core = ndi.binary_dilation(core,iterations=3)
alpha = np.where(core,alpha,0)
alpha = alpha if len(sys.argv)>3 else np.where(ndi.binary_erosion(core,iterations=6),1.0,alpha)
# decontaminate edge colour toward navy
al = alpha[...,None]
fg = np.where(al>0.02,(a-(1-al)*bg)/np.maximum(al,0.02),a)
fg = np.clip(fg,0,255)
out = np.dstack([fg,alpha*255]).astype(np.uint8)
img = Image.fromarray(out,'RGBA')
bb = img.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()
pad=16; bb=(max(0,bb[0]-pad),max(0,bb[1]-pad),min(w,bb[2]+pad),min(h,bb[3]+pad))
img = img.crop(bb)
img.save(f'{name}.png')
s = 1024/max(img.size); img2 = img.resize((round(img.width*s),round(img.height*s)),Image.LANCZOS)
img2.save(f'/home/claude/wordspark-kids/art/app/island-{name}.webp',quality=90,method=6)
print(name,img.size,img2.size,bg)
# preview on app-like gradient
prev = Image.new('RGBA',img2.size,(90,50,130,255)); prev.alpha_composite(img2); prev.convert('RGB').save(f'/home/claude/prev-{name}.jpg',quality=88)
