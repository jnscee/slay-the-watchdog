# 13.3 UI 텍스처 생성기 — 블랙 앤 네이비 빅토리아풍. 래스터(WebP)로 출력한다.
import sys,math,numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageChops
out=sys.argv[1]
SS=4
def stroke_path(draw,pts,w,fill=255):
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        draw.line([(x0,y0),(x1,y1)],fill=fill,width=int(w))
    for x,y in pts[::3]:
        draw.ellipse([x-w/2,y-w/2,x+w/2,y+w/2],fill=fill)
def bez(p0,p1,p2,p3,n=60):
    return [tuple((1-t)**3*np.array(p0)+3*(1-t)**2*t*np.array(p1)+3*(1-t)*t*t*np.array(p2)+t**3*np.array(p3)) for t in np.linspace(0,1,n)]
def spiral(cx,cy,r0,turns,ang0,sign=1,n=120,k=.22):
    pts=[]
    for i in range(n):
        t=i/(n-1)*turns*2*math.pi
        r=r0*math.exp(-k*t)
        a=ang0+sign*t
        pts.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    return pts
def colorize(mask,c_dark,c_light,emboss=True):
    m=np.asarray(mask,dtype=np.float32)/255
    h,w=m.shape
    g=np.linspace(0,1,h)[:,None]*np.ones((1,w))
    if emboss:
        sh=np.roll(np.roll(m,2,0),2,1);hl=np.roll(np.roll(m,-2,0),-2,1)
        light=np.clip(.55+.6*(m-sh)-.35*(m-hl)+.25*np.sin(g*9),0,1)
    else: light=np.full_like(m,.6)
    cd=np.array(c_dark,np.float32);cl=np.array(c_light,np.float32)
    rgb=cd[None,None,:]*(1-light[...,None])+cl[None,None,:]*light[...,None]
    return np.dstack([rgb,m*255]).clip(0,255).astype(np.uint8)

# 1) damask tile: ogee lattice + fleur, navy on black
def damask(size=320):
    S=size*SS;img=Image.new('L',(S,S),0);d=ImageDraw.Draw(img)
    w=3.2*SS
    # ogee lattice: two families of S-curves
    for ox in (0,S):
        for sgn in (1,-1):
            pts=[]
            for i in range(241):
                y=i/240*S;x=ox+sgn*(S/2)*(.5-.5*math.cos(math.pi*y/(S/2)))*(1 if y<=S/2 else 1)
                x=ox+sgn*(S/2)*math.sin(math.pi*y/S)**1.6
                pts.append((x,y))
            stroke_path(d,pts,w)
    # fleur at centre and corners
    def fleur(cx,cy,s):
        petal=[bez((cx,cy+.2*s),(cx-.55*s,cy-.1*s),(cx-.15*s,cy-.55*s),(cx,cy-.95*s))]
        for p in petal:
            stroke_path(d,p,w*1.1);stroke_path(d,[(2*cx-x,y) for x,y in p],w*1.1)
        for sg in (1,-1):
            stroke_path(d,bez((cx,cy+.1*s),(cx+sg*.5*s,cy+.05*s),(cx+sg*.75*s,cy-.35*s),(cx+sg*.55*s,cy-.55*s)),w)
            stroke_path(d,spiral(cx+sg*.5*s,cy-.45*s,.14*s,1.2,math.pi/2,-sg),w*.8)
            stroke_path(d,bez((cx,cy+.25*s),(cx+sg*.3*s,cy+.4*s),(cx+sg*.55*s,cy+.35*s),(cx+sg*.62*s,cy+.15*s)),w*.8)
        d.ellipse([cx-.07*s,cy-.05*s,cx+.07*s,cy+.09*s],fill=255)
        stroke_path(d,[(cx,cy+.2*s),(cx,cy+.55*s)],w)
        d.polygon([(cx,cy+.75*s),(cx-.09*s,cy+.58*s),(cx,cy+.5*s),(cx+.09*s,cy+.58*s)],fill=255)
    fleur(S/2,S/2,S*.26)
    for cx,cy in [(0,0),(S,0),(0,S),(S,S)]: fleur(cx,cy,S*.18)
    img=img.resize((size,size),Image.LANCZOS)
    m=np.asarray(img,np.float32)/255
    rng=np.random.default_rng(7);noise=rng.normal(0,1,(size,size)).astype(np.float32)
    noise=np.asarray(Image.fromarray(((noise*20)+128).clip(0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8)),np.float32)/255-.5
    base=np.array([7,9,16],np.float32);navy=np.array([24,36,72],np.float32);sheen=np.array([46,62,110],np.float32)
    rgb=base+noise[...,None]*10
    rgb=rgb*(1-m[...,None])+(navy+(sheen-navy)*np.clip(noise[...,None]*2+.4,0,1))*m[...,None]
    Image.fromarray(rgb.clip(0,255).astype(np.uint8)).save(f'{out}/ui-damask.webp',quality=88,method=6)

# 2) gilt 9-slice frame (corner 64px of 256)
def frame(size=256,c=64):
    S=size*SS;C=c*SS;img=Image.new('L',(S,S),0);d=ImageDraw.Draw(img)
    o=8*SS;i2=15*SS
    d.rectangle([o,o,S-o,S-o],outline=255,width=int(2.6*SS))
    d.rectangle([i2,i2,S-i2,S-i2],outline=255,width=int(1.2*SS))
    def corner(flipx,flipy):
        T=lambda x,y:(S-x if flipx else x,S-y if flipy else y)
        P=lambda pts:[T(x,y) for x,y in pts]
        stroke_path(d,P(spiral(30*SS,30*SS,20*SS,1.6,math.pi*1.25,1,k=.25)),2.2*SS)
        stroke_path(d,P(bez((12*SS,46*SS),(22*SS,40*SS),(26*SS,30*SS),(30*SS,30*SS))),2*SS)
        stroke_path(d,P(bez((46*SS,12*SS),(40*SS,22*SS),(30*SS,26*SS),(30*SS,30*SS))),2*SS)
        stroke_path(d,P(bez((15*SS,58*SS),(24*SS,52*SS),(22*SS,64*SS),(15*SS,62*SS))),1.5*SS)
        stroke_path(d,P(bez((58*SS,15*SS),(52*SS,24*SS),(64*SS,22*SS),(62*SS,15*SS))),1.5*SS)
        x,y=T(30*SS,30*SS);r=3.4*SS;d.ellipse([x-r,y-r,x+r,y+r],fill=255)
        x,y=T(8*SS,8*SS);r=5*SS;d.polygon([(x,y-r),(x+r,y),(x,y+r),(x-r,y)],fill=255)
    for fx in (0,1):
        for fy in (0,1): corner(fx,fy)
    img=img.resize((size,size),Image.LANCZOS)
    rgba=colorize(img,(92,64,26),(255,228,160))
    Image.fromarray(rgba,'RGBA').save(f'{out}/ui-frame.webp',quality=92,method=6,lossless=False)

# 3) ornamental divider 512x48
def divider(w=512,h=48):
    W,H=w*SS,h*SS;img=Image.new('L',(W,H),0);d=ImageDraw.Draw(img);cy=H/2
    stroke_path(d,[(10*SS,cy),(W/2-60*SS,cy)],1.6*SS);stroke_path(d,[(W/2+60*SS,cy),(W-10*SS,cy)],1.6*SS)
    for sg in (1,-1):
        cx=W/2
        stroke_path(d,bez((cx,cy),(cx+sg*20*SS,cy-16*SS),(cx+sg*44*SS,cy-14*SS),(cx+sg*58*SS,cy)),2*SS)
        stroke_path(d,bez((cx,cy),(cx+sg*20*SS,cy+16*SS),(cx+sg*44*SS,cy+14*SS),(cx+sg*58*SS,cy)),2*SS)
        stroke_path(d,spiral(cx+sg*70*SS,cy-6*SS,9*SS,1.4,math.pi/2,sg),1.6*SS)
        stroke_path(d,spiral(cx+sg*70*SS,cy+6*SS,9*SS,1.4,-math.pi/2,-sg),1.6*SS)
        x=cx+sg*(W/2-14*SS);r=4*SS;d.polygon([(x,cy-r),(x+r,cy),(x,cy+r),(x-r,cy)],fill=255)
    r=7*SS;d.polygon([(W/2,cy-r*1.4),(W/2+r,cy),(W/2,cy+r*1.4),(W/2-r,cy)],fill=255)
    img=img.resize((w,h),Image.LANCZOS)
    Image.fromarray(colorize(img,(98,70,30),(255,230,168)),'RGBA').save(f'{out}/ui-divider.webp',quality=92,method=6)

# 4) plate texture for buttons/panels: navy velvet with fine engraving lines
def plate(w=512,h=256):
    rng=np.random.default_rng(3)
    n=rng.normal(0,1,(h,w)).astype(np.float32)
    n=np.asarray(Image.fromarray((n*30+128).clip(0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)),np.float32)/255-.5
    y=np.linspace(-1,1,h)[:,None];x=np.linspace(-1,1,w)[None,:]
    vign=1-.45*(x**2*.6+y**2)
    lines=.5+.5*np.sin((x*w*.9+y*h*.4)*.55)
    a=np.array([10,16,34],np.float32);b=np.array([30,46,92],np.float32)
    t=np.clip(.35+n*.9+.08*lines,0,1)*vign
    rgb=a+(b-a)*t[...,None]
    Image.fromarray(rgb.clip(0,255).astype(np.uint8)).save(f'{out}/ui-plate.webp',quality=86,method=6)
damask();frame();divider();plate()
print('ok')
