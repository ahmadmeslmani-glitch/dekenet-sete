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

g=np.linspace(0,1,K); G=((g[:,None]+g[None,:])/2)[...,None]; yy,xx=np.mgrid[0:K,0:K]/K
gls=cv2.resize(cv2.GaussianBlur(cv2.resize(dots,(270,270),interpolation=cv2.INTER_AREA),(0,0),12),(K,K))[...,None]/255
H=lambda h:np.array([int(h[j:j+2],16) for j in (0,2,4)],float)
# bg1,bg2, letter1,letter2, dot1,dot2, glow
V=[('7B2FF7','2A0E8F','FFFFFF','E6DCFF','FFD84D','FF9F1C',.35),
('FF7A18','E8214F','FFFFFF','FFF0E2','FFE66B','FFD02E',.3),
('0FB5A6','05595B','FFFFFF','DDF7F2','FFC145','FF8A3D',.3),
('1B3FAE','0A1445','FFFFFF','D9E6FF','3FE0FF','19A7FF',.6),
('FFD447','FFB300','17131F','2B2140','E5263C','C4123A',0),
('FBF4E8','F1E2C8','14213D','23386B','F2542D','D9300F',0)]
ims=[]
for v in V:
    b1,b2,l1,l2,d1,d2=map(H,v[:6]); o=b1*(1-G)+b2*G
    if v[6]: o=o*(1-gls*v[6])+d1*gls*v[6]
    t2=np.clip((yy-.3)/.5,0,1)[...,None]; t3=np.clip((yy-.2)/.16,0,1)[...,None]
    A=body[...,None]/255; o=o*(1-A)+(l1*(1-t2)+l2*t2)*A; A=dots[...,None]/255; o=o*(1-A)+(d1*(1-t3)+d2*t3)*A
    ims.append(Image.fromarray(o.clip(0,255).astype(np.uint8)).resize((1080,1080),Image.LANCZOS))
m=Image.new('L',(1080,1080),0); ImageDraw.Draw(m).ellipse([0,0,1079,1079],fill=255)
z=Image.new('RGB',(1380,1080),'white'); dd=ImageDraw.Draw(z); f=ImageFont.truetype(F,60)
for k,im in enumerate(ims):
    im.save(f's1/logo_{k+1}.jpg',quality=92); p=Image.new('RGB',(1080,1080),'white'); p.paste(im,(0,0),m)
    x,y=40+(k%3)*450,30+(k//3)*530; z.paste(p.resize((400,400),Image.LANCZOS),(x,y)); dd.text((x+200,y+450),str(k+1),font=f,fill=(30,30,40),anchor='mm')
z.save('/mnt/user-data/outputs/osa_ai/osa_ai_colors.jpg',quality=90)
