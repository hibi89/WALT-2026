import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import zoom
np.random.seed(766)
w,h=2560,1440
x=np.arange(w)[None,:]/w;y=np.arange(h)[:,None]/h
def noise(s,r=1):
 a=np.random.normal(size=(s,int(s*r*1.77)))
 return zoom(a,(h/s,w/a.shape[1]),order=1)
def fb(s,n,r=1,p=.62):
 return sum(noise(s*2**k,r)*p**k for k in range(n))
def color(c):return np.array(c,dtype=float)
def mix(a,b,t):return a+(b-a)*np.clip(t,0,1)[...,None]
sky=mix(color([4,10,24]),color([32,65,97]),y**1.5*1.65)
neb=fb(6,7)
dust=np.exp(-((x+y*.71-.99+.032*neb)/.17)**2)
sky=sky+((.25+np.maximum(0,neb+1.0)**1.8)*dust)[...,None]*color([4,6,9])
sky+=mix(color([0,0,0]),color([37,19,36]),np.exp(-((x+y*.77-1.13)/.21)**2)*(1+neb*.2))
haze=fb(35,5,.10)
sky=mix(sky,color([230,144,109]),np.exp(-((y-.756+haze*.006)/.126)**2-((x-.6)/.43)**2)*.91)
sky+=np.exp(-((y-.759)/.046)**2-((x-.60)/.17)**2)[...,None]*color([100,76,42])
sky*=np.minimum(1,.65+x*.66)[...,None]
for i in range(16500):
 a,b=np.random.randint(w),np.random.randint(int(h*.74))
 if np.random.random()>.26+dust[b,a]:continue
 v=min(235,np.random.exponential(45)+15)
 sky[b,a]+=v
 if v>128:sky[max(b-1,0):b+2,max(a-1,0):a+2]+=v*.18
for j,base in enumerate([.736,.761,.789,.824,.885,.948]):
 profile=np.zeros(w)
 for k in range(9):
  n=6*2**k
  profile+=np.interp(x[0],np.linspace(0,1,n),np.random.randn(n))*.018*.64**k
 edge=base+profile-(.12+.015*j)*abs((x-.59)*1.65)**1.45
 if j==4:edge-=.11*np.exp(-((x-.24)/.15)**2)
 d=y-edge
 shade=np.maximum(0,1-d*12)*np.maximum(0,fb(19,5,2.6)+.25)
 rock=color([[88,76,92],[59,61,83],[33,46,67],[19,34,51],[9,20,34],[4,11,21]][j])
 layer=rock+shade[...,None]*color([10,10,12])*(1-j*.18)
 layer+=np.exp(-((x-.59)/.19)**2)[...,None]*color([105,68,40])*(1-j*.195)
 if j>=3:
  for i in range(0,w,2):
   m=int(edge[0,i]*h)
   if j==3 and np.random.random()<.18:layer[m+np.random.randint(6,45),i:i+2]=[252,176,93]
   if j>=4:
    size=int(np.random.exponential(4))+2
    for z in range(size):d[m-z,i:i+1+int((size-z)*.2)]=1
 sky=np.where((d>0)[...,None],layer,sky)
sky+=np.random.normal(0,2.05,(h,w,1))
im=Image.fromarray(np.clip(sky,0,255).astype('uint8'))
im.save('WaltSky/night.webp',quality=94)


