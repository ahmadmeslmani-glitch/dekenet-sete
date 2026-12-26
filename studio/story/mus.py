import numpy as np, wave
SR=48000; T=60; N=SR*T; o=np.zeros(N+SR*6); rng=np.random.default_rng(1)
f=lambda m:440*2**((m-69)/12)
def add(s,at,g=1): i=int(at*SR); j=min(len(o),i+len(s)); o[i:j]+=s[:j-i]*g
def piano(m,d=4,v=.2):
    t=np.arange(int(SR*d))/SR; s=sum(a*np.sin(2*np.pi*f(m)*h*(1+.0004*h*h)*t)*np.exp(-t*(.9+.55*h)) for h,a in [(1,1),(2,.45),(3,.2),(4,.1),(5,.05)])
    return s*v*np.minimum(1,t/.006)
def pad(ch,d,v):
    t=np.arange(int(SR*d))/SR; e=np.minimum(1,t/1.5)*np.minimum(1,(d-t)/1.5); s=0
    for m in ch:
        for dt in (-.4,.4): s=s+np.sin(2*np.pi*(f(m)+dt)*t+.5*np.sin(2*np.pi*4.6*t)*.3)+.3*np.sin(2*np.pi*2*(f(m)+dt)*t)
    return s*e*v
CH=[[57,60,64],[53,57,60],[48,55,64],[55,59,62]]; MEL=[76,72,71,74,72,69,71,67]; t=0;b=0
while t<T:
    c=CH[b%4]; sad=32<=t<56; hap=27<=t<32
    add(pad(c,6,.022 if not hap else .035),t-.3 if t else 0)
    add(piano(c[0]-12,4.5,.2),t)
    for k in range(5): add(piano(([c[0],c[1],c[2],c[1]+12,c[2]])[k]+(12 if hap else 0),3,.085),t+k*.8)
    if b%2==0 or hap: add(piano(MEL[b%8],4,.13),t+.4)
    else: add(piano(MEL[b%8]-(12 if sad else 0),4,.1),t+1.6)
    t+=4;b+=1
m=o.copy(); o[:]=0
def whistle(d,g):
    t=np.arange(int(SR*d))/SR; tr=.6+.4*np.sign(np.sin(2*np.pi*38*t)); tr=np.convolve(tr,np.ones(200)/200,'same')
    s=np.sin(2*np.pi*2850*t+3*np.sin(2*np.pi*38*t))+.4*np.sin(2*np.pi*3100*t)+.15*rng.standard_normal(len(t))
    return s*tr*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.12)*g
def boom(g):
    t=np.arange(int(SR*2.2))/SR; return np.sin(2*np.pi*(38*t+18*(1-np.exp(-t*7))/7*2))*np.exp(-t*2.4)*g
def whoosh(g):
    n=int(SR*.5); x=np.cumsum(rng.standard_normal(n)); x-=np.convolve(x,np.ones(600)/600,'same'); x/=abs(x).max(); return x*np.hanning(n)*g
add(whistle(.35,.13),2.5);add(boom(.55),2.95)
for s in (5.3,10.8,16.4,22.6,27.6,37.0,43.65): add(whoosh(.16),s-.2)
add(whistle(.7,.1),16.35)
add(boom(.4),14.95)
for k in range(5): add(boom(.26)[:SR//4]*np.linspace(1,0,SR//4),32.1+k*.95); add(boom(.2)[:SR//4]*np.linspace(1,0,SR//4),32.38+k*.95)
for k in range(8):
    n=int(SR*.03); add(np.sin(2*np.pi*(2300 if k%2 else 1900)*np.arange(n)/SR)*np.exp(-np.arange(n)/SR*170)*.22,39.75+k*.5)
for k in range(9): n=int(SR*.07); add(np.convolve(rng.standard_normal(n),np.ones(30)/30,'same')*np.hanning(n)*.8,43.7+k*.26)
add(boom(.5),48.1);add(boom(.45),52.35);add(boom(.8),55.3)
# simple reverb on music
ir=rng.standard_normal(int(SR*2.2))*np.exp(-np.arange(int(SR*2.2))/SR*3.2); ir/=np.sqrt((ir**2).sum())
L=len(m); n=1<<(L+len(ir)).bit_length(); wet=np.fft.irfft(np.fft.rfft(m,n)*np.fft.rfft(ir,n),n)[:L]
mix=(m*.8+wet*.35)[:N]; tt=np.arange(N)/SR
mix*=np.interp(tt,[0,1,55.2,55.4,57,58.5,60],[.6,1,1,.35,1,1,0]); mix=mix/abs(mix).max()*.55
z=mix+o[:N]; z=z/max(1,abs(z).max()/.95)
w=wave.open('s1/bed.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((z*32767).astype('<i2').tobytes());w.close()
