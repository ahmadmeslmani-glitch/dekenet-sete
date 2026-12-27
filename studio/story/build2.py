import cv2, numpy as np, subprocess, sys, math
from PIL import Image, ImageDraw, ImageFont
W,H,FPS=1080,1920,30; DUR=60.0; S='s2/'
FB='/home/claude/dekkane/fonts/DUBAI-BOLD.TTF'
imgs={i:cv2.imread(f'{S}{i:02d}.jpg') for i in range(1,14)}
# (start, image, from(cx,cy,zoom), to(cx,cy,zoom))
SH=[(0,1,(.42,.55,1.08),(.38,.58,1.35)),(3.1,1,(.36,.6,1.9),(.36,.6,2.15)),
(5.5,2,(.5,.5,1.05),(.5,.42,1.25)),(7.4,2,(.5,.38,1.4),(.5,.38,1.55)),
(11.4,3,(.55,.5,1.05),(.6,.45,1.3)),(13.7,3,(.64,.44,1.35),(.64,.44,1.5)),
(15.8,4,(.5,.5,1.05),(.5,.42,1.25)),(17.7,4,(.5,.36,1.8),(.5,.36,2.0)),
(19.75,5,(.5,.5,1.05),(.5,.45,1.25)),(22.55,5,(.52,.28,1.8),(.52,.28,2.0)),
(25.3,6,(.5,.65,1.42),(.5,.65,1.5)),(26.5,6,(.5,.25,1.6),(.5,.25,1.75)),
(28.3,7,(.5,.5,1.05),(.5,.47,1.2)),(32.4,7,(.6,.72,1.5),(.62,.76,1.85)),
(34.7,8,(.5,.5,1.05),(.5,.48,1.2)),(36.35,8,(.47,.35,1.6),(.47,.37,1.85)),
(38.45,9,(.5,.5,1.05),(.48,.48,1.2)),(40.6,9,(.4,.45,1.6),(.38,.5,1.85)),
(43.3,10,(.5,.55,1.05),(.5,.45,1.2)),(45.1,10,(.5,.36,1.8),(.5,.36,2.0)),
(46.3,11,(.5,.5,1.05),(.5,.45,1.25)),(47.7,11,(.52,.45,1.5),(.52,.45,1.65)),
(50.1,12,(.5,.5,1.06),(.5,.42,1.4)),(51.5,12,(.5,.36,1.8),(.5,.36,2.0)),
(52.8,13,(.45,.55,1.05),(.4,.55,1.2)),(54.5,13,(.32,.54,1.6),(.3,.54,1.8))]
CUT={0,5.5,11.4,15.8,19.75,25.3,28.3,34.7,38.45,43.3,46.3,50.1,52.8}
# speech segments: * marks the key words
SEG=[(0,2.62,'كان دائماً يصفّر | في الدقيقة *الأخيرة…*'),(3.56,4.85,'إلّا في *تلك المباراة*'),
(5.87,7.0,'وفي *الرسالة* كتب'),(7.73,8.5,'إذا *لم آتِ…*'),(9.1,10.68,'العبوا كأنّي *موجود*'),
(11.88,13.21,'كان الكابتن | في *المستشفى*'),(14.06,15.3,'ولم يخبر *أحداً*'),
(16.2,17.43,'عاد *آدم* | إلى الملعب'),(17.97,19.26,'وقرّر أن *يلعبوا*'),
(20.15,22.16,'كان الخصم | فريق *الأغنياء*'),(22.9,24.47,'*لم يخسر* | منذ سنتين'),
(25.67,26.08,'*هدف*'),(26.84,27.78,'ثمّ *هدفٌ آخر*'),
(28.71,29.37,'في الاستراحة'),(30.3,31.81,'أراد الجميع | *الاستسلام*'),
(32.79,34.42,'حتّى وجدوا | في *حقيبته*'),(35.07,35.85,'*هذه الصورة*'),
(36.67,38.02,'كان لاعباً *محترفاً*'),(38.8,40.18,'باع كلّ *ميدالياته*'),(40.92,42.61,'ليشتري لهم | *أحذيتهم*'),
(43.66,44.5,'في تلك اللحظة'),(45.31,45.8,'*وقفوا*'),
(46.6,47.08,'*هدف!*'),(47.91,49.56,'اثنان | *مقابل واحد*'),
(50.5,52.28,'الدقيقة | *التاسعة والثمانون*'),(53.07,53.97,'*سقط آدم*'),(54.7,56.0,'ولم *يتحرّك*')]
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
END=[text_img('*الجزء 3 غداً*',130), text_img('هل ينهض آدم؟',96)]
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
    amp=9 if im==12 else 2.2
    cx+=amp*math.sin(t*(11 if im==12 else 1.3))/W; cy+=amp*math.sin(t*(17 if im==12 else 1.7)+1)/H
    if s not in CUT: z*=1+.05*math.exp(-(t-s)*9)
    hw=.5/z; cx=min(1-hw,max(hw,cx)); cy=min(1-hw,max(hw,cy))
    M=np.float32([[z,0,W/2-cx*W*z],[0,z,H/2-cy*H*z]])
    return cv2.warpAffine(imgs[im],M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def frame(t):
    i=max(k for k in range(len(SH)) if SH[k][0]<=t+1e-6); fr=shot(t,i)
    if i>0 and SH[i][0] in CUT and t-SH[i][0]<.3: fr=cv2.addWeighted(fr,(t-SH[i][0])/.3,shot(t,i-1),1-(t-SH[i][0])/.3,0)
    warm=SH[i][1] not in (3,5,6,12,13)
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
