import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
F='/home/claude/dekkane/fonts/DUBAI-BOLD.TTF'; K=2160
def layer(): im=Image.new('L',(K,K),0); return im,ImageDraw.Draw(im)
L,d=layer(); d.text((K/2,K*.5),'ق',font=ImageFont.truetype(F,1750),fill=255,anchor='mm',direction='rtl'); a=np.array(L)
n,lab,st,_=cv2.connectedComponentsWithStats((a>127).astype(np.uint8)); b=1+np.argmax(st[1:,4])
body=np.where(lab==b,a,0).astype(np.uint8)
inv=(body<128).astype(np.uint8); n2,l2,s2,c2=cv2.connectedComponentsWithStats(inv)
holes=[i for i in range(1,n2) if s2[i,0]>0 and s2[i,1]>0]; h=max(holes,key=lambda i:s2[i,4]); hx,hy,hw,hh,_=s2[h]; print('body',st[b],'hole',s2[h])
body[cv2.dilate((l2==h).astype(np.uint8),np.ones((9,9)))>0]=255
bx,by,bw,bh,_=st[b]
# play triangle with rounded corners
cx,cy=hx+hw*.45,hy+hh*.5; r=max(hw,hh)*.56
T,t=layer(); pts=[(cx-r*.62,cy-r*.86),(cx-r*.62,cy+r*.86),(cx+r*.95,cy)]; t.polygon(pts,fill=255); rr=int(r*.13)
for i in range(3): t.line([pts[i],pts[(i+1)%3]],fill=255,width=2*rr)
for p in pts: t.ellipse([p[0]-rr,p[1]-rr,p[0]+rr,p[1]+rr],fill=255)
body=np.minimum(body,255-np.array(T))
# dots: circle + AI spark
D,q=layer(); R=bw*.1; dy=by-R*2.3; q.ellipse([cx-R*2.6-R,dy-R,cx-R*2.6+R,dy+R],fill=255)
u=np.linspace(0,2*np.pi,720); sr=R*1.9; sx,sy=cx+R*1.1,dy
q.polygon([(sx+sr*np.sign(np.cos(v))*abs(np.cos(v))**3.0,sy+sr*np.sign(np.sin(v))*abs(np.sin(v))**3.0) for v in u],fill=255); dots=np.array(D)
# centre everything
al=np.maximum(body,dots); ys,xs=np.where(al>50); s=K*.62/max(xs.max()-xs.min(),ys.max()-ys.min())
M=np.float32([[s,0,K/2-s*(xs.min()+xs.max())/2],[0,s,K/2-s*(ys.min()+ys.max())/2]]); w=lambda m:cv2.warpAffine(m,M,(K,K),flags=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC)
body,dots=w(body),w(dots)
g=np.linspace(0,1,K); G=((g[:,None]+g[None,:])/2)[...,None]
bgc=np.array([30,14,20])*(1-G)+np.array([7,7,12])*G
yy,xx=np.mgrid[0:K,0:K]/K; bgc=bgc+np.exp(-((xx-.5)**2+(yy-.46)**2)/.07)[...,None]*np.array([46,14,14])
gl=cv2.resize(cv2.GaussianBlur(cv2.resize(dots,(270,270),interpolation=cv2.INTER_AREA),(0,0),12),(K,K))[...,None]/255*.75
bgc=bgc*(1-gl)+np.array([235,60,40])*gl
t2=np.clip((yy-.3)/.5,0,1)[...,None]; ivory=np.array([255,252,245])*(1-t2)+np.array([232,214,190])*t2
t3=np.clip((yy-.2)/.16,0,1)[...,None]; red=np.array([255,112,64])*(1-t3)+np.array([222,32,44])*t3
A=body[...,None]/255; o=bgc*(1-A)+ivory*A; A=dots[...,None]/255; o=o*(1-A)+red*A
im=Image.fromarray(o.clip(0,255).astype(np.uint8)).resize((1080,1080),Image.LANCZOS); im.save('/mnt/user-data/outputs/osa_ai/osa_ai_profile.jpg',quality=92)
m=Image.new('L',(1080,1080),0); ImageDraw.Draw(m).ellipse([0,0,1079,1079],fill=255); p=Image.new('RGB',(1080,1080),'white'); p.paste(im,(0,0),m)
z=Image.new('RGB',(860,600),'white'); z.paste(p.resize((560,560),Image.LANCZOS),(20,20)); z.paste(p.resize((150,150),Image.LANCZOS),(640,120)); z.paste(p.resize((56,56),Image.LANCZOS),(690,360)); z.save('/tmp/q.jpg')
