import cv2, numpy as np, subprocess, sys, math
from PIL import Image, ImageDraw, ImageFont
W,H,FPS=1080,1920,30; DUR=60.0; S='s1/'
FB='/home/claude/dekkane/fonts/DUBAI-BOLD.TTF'
imgs={i:cv2.imread(f'{S}{i:02d}.jpg') for i in range(1,14)}
# (start, image, from(cx,cy,zoom), to(cx,cy,zoom))
SH=[(0,1,(.42,.55,1.08),(.38,.58,1.35)),(2.9,1,(.36,.6,1.9),(.36,.6,2.15)),
(5.3,2,(.68,.40,1.52),(.66,.38,1.62)),(8.1,2,(.68,.64,1.6),(.68,.40,1.55)),
(10.8,3,(.5,.5,1.05),(.48,.42,1.25)),(13.2,3,(.42,.3,1.75),(.42,.3,1.95)),(14.95,3,(.5,.62,1.9),(.52,.62,2.1)),
(16.4,4,(.5,.5,1.2),(.5,.48,1.05)),(19.0,4,(.5,.36,1.7),(.5,.36,1.95)),
(22.6,5,(.5,.5,1.05),(.5,.55,1.25)),(25.2,5,(.68,.8,1.9),(.72,.8,2.1)),
(27.6,6,(.5,.5,1.3),(.5,.5,1.06)),(29.8,6,(.5,.4,1.5),(.5,.4,1.65)),
(32.0,7,(.5,.5,1.05),(.5,.42,1.25)),(34.9,7,(.5,.27,1.8),(.5,.27,2.0)),
(37.0,8,(.5,.5,1.2),(.5,.52,1.06)),
(39.7,9,(.5,.5,1.05),(.48,.42,1.25)),(41.75,9,(.68,.5,1.9),(.7,.5,2.1)),
(43.65,10,(.5,.52,1.08),(.5,.42,1.4)),
(46.0,11,(.5,.5,1.05),(.5,.45,1.2)),(47.7,11,(.36,.42,1.8),(.36,.42,2.0)),
(49.15,12,(.5,.5,1.08),(.45,.55,1.3)),(52.15,12,(.68,.45,1.9),(.68,.45,2.05)),
(53.4,13,(.5,.45,1.05),(.5,.38,1.3)),(55.1,13,(.52,.28,1.7),(.52,.28,2.0))]
CUT={0,5.3,10.8,16.4,22.6,27.6,32.0,37.0,39.7,43.65,46.0,49.15,53.4}
# speech segments: * marks the key words
SEG=[(0,2.48,'كان دائماً يصفّر | في الدقيقة *الأخيرة…*'),(3.32,4.72,'إلّا في *تلك المباراة*'),
(5.84,6.87,'*الكابتن سامي*'),(7.14,9.19,'درّب أولاد الحيّ | *عشرين سنة*'),(9.95,10.6,'*مجّاناً*'),
(11.16,12.55,'وكان *آدم* أفضلهم'),(13.42,14.71,'ولدٌ *بلا أب*'),(15.19,16.0,'و*بلا حذاء*'),
(16.86,21.03,'وكلّ تمرين كان | ينتهي بنفس الجملة | *طالما هناك دقيقة…*'),(21.74,22.5,'*هناك أمل*'),
(22.96,25.05,'كان يدفع | من *معاشه الصغير*'),(25.4,27.04,'لكي لا يلعب | أحدٌ *حافياً*'),
(28.12,31.44,'وفي سنتهم الأولى | وصلوا إلى *نهائيّ المدينة!*'),
(32.49,33.48,'لكنّ الكابتن'),(33.75,35.01,'كان يخفي *سرّاً*'),(35.97,36.8,'عن *الجميع*'),
(37.48,38.31,'يوم *النهائيّ*'),(38.7,39.5,'*انتظروه…*'),(40.21,40.9,'دقيقة'),(41.28,42.3,'عشر دقائق'),(42.71,43.5,'*نصف ساعة*'),
(43.98,45.7,'ركض آدم | إلى *بيته*'),(46.51,47.5,'الباب *مفتوح*'),(48.15,49.0,'والبيت *فارغ*'),
(49.52,51.74,'وعلى الطاولة | وجد *الصفّارة*'),(52.41,53.2,'و*رسالة*'),(53.97,54.8,'وما قرأه…'),(55.35,57.0,'غيّر *كلّ شيء*')]
def text_img(txt,size,col=(255,255,255),key=(255,196,46),sw=12):
    f=ImageFont.truetype(FB,size); parts=[];k=False
    for p in txt.split('*'):
        if p: parts.append((p,k))
        k=not k
    full=''.join(p for p,_ in parts); d0=ImageDraw.Draw(Image.new('L',(8,8)))
    w=int(d0.textlength(full,font=f,direction='rtl'))+80; h=int(size*1.75)
    im=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(im)
    pos=[]; x=w-40
    for p,k in parts:
        pw=d.textlength(p,font=f,direction='rtl'); x-=pw; pos.append((x,p,k))
    for x,p,k in pos: d.text((x,int(size*.12)+6),p,font=f,direction='rtl',fill=(0,0,0,200),stroke_width=sw,stroke_fill=(0,0,0,220))
    for x,p,k in pos: d.text((x,int(size*.12)),p,font=f,direction='rtl',fill=(key if k else col)+(255,))
    a=np.array(im); return a[...,[2,1,0,3]]
CAP=[]
for a,b,t in SEG:
    ch=[c.strip() for c in t.split('|')]; L=[len(c.replace('*','')) for c in ch]; tot=sum(L); x=a
    for c,l in zip(ch,L):
        e=x+(b-a)*l/tot; CAP.append([x,e,text_img(c,112)]); x=e
for i in range(len(CAP)-1): CAP[i][1]=min(CAP[i][1]+.45,CAP[i+1][0])
END=[text_img('*الجزء 2 غداً*',130), text_img('ماذا كُتب في الرسالة؟',74)]
def blit(fr,im,cx,cy,sc=1,al=1):
    if sc!=1: im=cv2.resize(im,None,fx=sc,fy=sc,interpolation=cv2.INTER_LINEAR)
    if im.shape[1]>1000: im=cv2.resize(im,None,fx=1000/im.shape[1],fy=1000/im.shape[1],interpolation=cv2.INTER_AREA)
    h,w=im.shape[:2]; x=int(cx-w/2); y=int(cy-h/2); r=fr[y:y+h,x:x+w]
    a=(im[...,3:4].astype(np.float32)/255*al); r[:]=(r*(1-a)+im[...,:3]*a).astype(np.uint8)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32); d=np.sqrt(((xx-W/2)/(W*.75))**2+((yy-H/2)/(H*.68))**2)
vg=np.clip(1-.62*np.clip(d-.45,0,1)**1.3,0,1); vg=cv2.merge([(vg*255).astype(np.uint8)]*3)
rng=np.random.default_rng(3); grain=[cv2.merge([cv2.resize(rng.integers(0,15,(H//2,W//2),dtype=np.uint8),(W,H))]*3) for _ in range(5)]
P=rng.random((46,5)); dot=np.zeros((64,64),np.uint8); cv2.circle(dot,(32,32),9,255,-1); dot=cv2.GaussianBlur(dot,(0,0),7)
def shot(t,i):
    s,im,a,b=SH[i]; e=SH[i+1][0] if i+1<len(SH) else DUR
    p=min(1,max(0,(t-s)/(e-s))); q=p*.75+(.5-.5*math.cos(p*math.pi))*.25
    cx,cy,z=[u+(v-u)*q for u,v in zip(a,b)]
    amp=9 if im==10 else 2.2
    cx+=amp*math.sin(t*(11 if im==10 else 1.3))/W; cy+=amp*math.sin(t*(17 if im==10 else 1.7)+1)/H
    if s not in CUT: z*=1+.05*math.exp(-(t-s)*9)
    hw=.5/z; cx=min(1-hw,max(hw,cx)); cy=min(1-hw,max(hw,cy))
    M=np.float32([[z,0,W/2-cx*W*z],[0,z,H/2-cy*H*z]])
    return cv2.warpAffine(imgs[im],M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def frame(t):
    i=max(k for k in range(len(SH)) if SH[k][0]<=t+1e-6); fr=shot(t,i)
    if i>0 and SH[i][0] in CUT and t-SH[i][0]<.3: fr=cv2.addWeighted(fr,(t-SH[i][0])/.3,shot(t,i-1),1-(t-SH[i][0])/.3,0)
    warm=SH[i][1] not in (7,9,11)
    for a,b,v,s,ph in P:   # floating dust
        x=int((a*W+40*math.sin(t*.6+ph*9))%W); y=int((b*H-t*(14+40*v))%H); r=10+int(26*s)
        x0,y0=x-r,y-r
        if x0<0 or y0<0 or x0+2*r>W or y0+2*r>H: continue
        m=cv2.resize(dot,(2*r,2*r)).astype(np.float32)/255*(.25+.25*math.sin(t*1.5+ph*20))
        roi=fr[y0:y0+2*r,x0:x0+2*r]; c=np.float32([120,190,255] if warm else [255,215,180])
        roi[:]=np.clip(roi+m[...,None]*c*.7,0,255).astype(np.uint8)
    fr=cv2.multiply(fr,vg,scale=1/255.); g=grain[int(t*FPS)%5]; fr=cv2.subtract(cv2.add(fr,g),(7,7,7,0))
    for a,b,im in CAP:
        if a<=t<b:
            k=min(1,(t-a)/.13); blit(fr,im,W/2,1370,.82+.18*k+.05*math.sin(k*math.pi),min(1,k*1.6))
    if t>=57.3:
        k=min(1,(t-57.3)/.5); fr=cv2.convertScaleAbs(fr,alpha=1-.72*k); blit(fr,END[1],W/2,830,1,k); blit(fr,END[0],W/2,1010,.9+.1*k,k)
    if t<.12: pass
    return fr
if __name__=='__main__':
    if sys.argv[1]=='t':
        for t in map(float,sys.argv[2].split(',')): cv2.imwrite(f'{S}t_{t:05.1f}.png',cv2.resize(frame(t),(270,480),interpolation=cv2.INTER_AREA))
    else:
        a,b,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        p=subprocess.Popen(f'ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p {o}.tmp.mp4'.split(),stdin=subprocess.PIPE)
        for n in range(a,b): p.stdin.write(cv2.cvtColor(frame(n/FPS),cv2.COLOR_BGR2RGB).tobytes())
        p.stdin.close(); assert p.wait()==0; import os; os.rename(o+'.tmp.mp4',o+'.mp4')
