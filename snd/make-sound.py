# 녹음(CC0)을 겹치고 다듬어 게임 소리를 만든다 → out/*.wav → core.bin / battle.bin
import subprocess,numpy as np,glob,json,struct,os,sys
from scipy import signal
SR=44100; S='/home/claude/snd/src/'; O='/home/claude/snd/out/'; rng=np.random.default_rng(7)
K=S+'kenney.nl/kenney_impactsounds/Audio/'; R=S+'kenney.nl/kenney_rpgaudio/Audio/'; F=S+'fm/package/sounds/'; H=S+'haymaker/public/audio/sfx/'; C=S+'3d-fighter/assets/audio/ambience/'; I=S+'im/'
AN=S+'VCSL/Idiophones/Struck Idiophones/Anvil/'; GO=S+'VCSL/Idiophones/Struck Idiophones/Gong 1/'; DI=S+'VCSL/Aerophones/Lip Aerophones/Didgeridoo/'; TR=S+'VCSL/Membranophones/Struck Membranophones/Timpani 1/Roll/'; GD=S+'VSCO-2-CE/VSCO 1 Percussion/drums/other/ethnic/giant/'; HN=S+'VSCO-2-CE/Brass/F Horn/sus/'; TU=S+'VSCO-2-CE/Brass/Tuba/sus/'
_c={}
def ld(f,ch=1,ss=None,t=None):
    k=(f,ch,ss,t)
    if k not in _c:
        a=['ffmpeg','-v','error']+(['-ss',str(ss)] if ss is not None else [])+['-i',f]+(['-t',str(t)] if t else [])+['-ac',str(ch),'-ar',str(SR),'-f','f32le','-']; x=np.frombuffer(subprocess.run(a,capture_output=True).stdout,np.float32).astype(np.float64)
        assert len(x)>100,f; _c[k]=x.reshape(-1,ch).T if ch>1 else x
    return _c[k].copy()
def on(x,th=.06,pre=.002): # 소리가 터지는 순간부터
    m=np.abs(x) if x.ndim==1 else np.abs(x).max(0); i=np.argmax(m>th*m.max()); return x[...,max(0,i-int(pre*SR)):]
def pit(x,r): # r>1 높게·짧게
    n=int(x.shape[-1]/r); p=np.arange(n)*r; b=np.arange(x.shape[-1]); return np.interp(p,b,x) if x.ndim==1 else np.stack([np.interp(p,b,c) for c in x])
def semi(x,s): return pit(x,2**(s/12))
def lp(x,f,o=2): return signal.sosfilt(signal.butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return signal.sosfilt(signal.butter(o,f,'high',fs=SR,output='sos'),x)
def pk(x,f,g,q=1.): # 종 모양 음색 조절
    A=10**(g/40); w=2*np.pi*f/SR; al=np.sin(w)/(2*q); b=[1+al*A,-2*np.cos(w),1-al*A]; a=[1+al/A,-2*np.cos(w),1-al/A]; return signal.lfilter(np.array(b)/a[0],np.array(a)/a[0],x)
def fo(x,t,k=2.): # 끝을 자연스럽게 줄인다
    n=min(int(t*SR),x.shape[-1]); y=x[...,:n].copy(); y*=np.clip(1-np.linspace(0,1,n),0,1)**k if k!=0 else 1; return y
def fade(x,a=.003,b=.02):
    x=x.copy(); n=int(a*SR); m=int(b*SR); x[...,:n]*=np.linspace(0,1,n); x[...,-m:]*=np.linspace(1,0,m); return x
def nz(x,p=1.): return x/(np.abs(x).max()+1e-9)*p
def db(g): return 10**(g/20)
def mix(*L,n=None): # (소리, dB, 시작초)
    L=[(l+(0,))[:3] if len(l)<3 else l for l in L]; T=max(int(t*SR)+l.shape[-1] for l,g,t in L); T=n or T; st=any(l.ndim>1 for l,_,_ in L); o=np.zeros((2,T)) if st else np.zeros(T)
    for l,g,t in L:
        l=l.copy(); q=min(int(.012*SR),l.shape[-1]//4); l[...,-q:]*=np.linspace(1,0,q); i=int(t*SR); e=min(T,i+l.shape[-1]); 
        if e>i: o[...,i:e]+=l[...,:e-i]*db(g)
    return o
def sat(x,d=1.5): return np.tanh(x*d)/np.tanh(d)
def sub(f0,f1,t,k=5): n=int(t*SR); u=np.linspace(0,1,n); f=f1+(f0-f1)*np.exp(-u*k*2); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-u*k)*np.minimum(1,np.arange(n)/60)
def ir(t,dark=3500,pre=.012,early=6): # 울림: 가까운 반사 + 잦아드는 잔향
    n=int(t*SR); o=[]
    for c in range(2):
        x=rng.standard_normal(n)*np.exp(-np.linspace(0,6.9,n)); x=lp(x,dark,1); x=hp(x,120,1); y=np.concatenate([np.zeros(int(pre*SR)),x*.35/np.sqrt((x[:2000]**2).mean())*.05])
        for _ in range(early): i=int(rng.uniform(.004,.06)*SR); y[i]+=rng.uniform(.25,.7)*rng.choice([-1,1])*.5
        o.append(y)
    return np.stack(o)
HALL=ir(2.6,2600); VAL=ir(1.5,3200,.03,8); ROOM=ir(.55,4500,.006,10)
def rev(x,I_,wet,tail=None): # dry 1 + wet
    d=x if x.ndim>1 else np.stack([x,x]); w=np.stack([signal.fftconvolve(d[c],I_[c]) for c in (0,1)]); w*=np.sqrt((d**2).sum()/((w**2).sum()+1e-12)); o=w*db(wet); o[:,:d.shape[1]]+=d; n=int(tail*SR) if tail else o.shape[1]; o=o[:,:n]; m=min(int(.25*SR),n); o[:,-m:]*=np.linspace(1,0,m); return o
def mono(x): return x.mean(0) if x.ndim>1 else x
OUT={}
def put(name,x,peak=.95,rms=None,pack='battle',loop=0,br=80,g=0):
    x=nz(np.atleast_1d(x),peak)
    if rms is not None: r=20*np.log10(np.sqrt((x**2).mean())); x=sat(x*db(rms-r),1.) if rms>r else x*db(rms-r); x=nz(x,min(peak,np.abs(x).max()))
    OUT[name]=dict(x=x*db(g),pack=pack,loop=loop,br=br)
def loopify(x,L,xf=1.2,lead=.15): # L초마다 되풀이되게: 끝을 처음에 겹치고 앞뒤에 여분을 붙인다 (mp3 여백이 있어도 끊기지 않음)
    n=int(L*SR); m=int(xf*SR); assert x.shape[-1]>=n+m,(x.shape,n,m); y=x[...,:n].copy(); a=np.sqrt(np.linspace(0,1,m)); y[...,:m]=y[...,:m]*a+x[...,n:n+m]*np.sqrt(1-np.linspace(0,1,m)); p=int(lead*SR); return np.concatenate([y[...,-p:],y,y[...,:p*2]],-1)
k=lambda n,i:on(ld(K+f'{n}_{i:03d}.ogg')); h=lambda n:on(ld(H+n+'.ogg'))
# ---------- 맨몸 타격 ----------
for i in range(5):
    p=semi(k('impactPunch_medium',i),-1.5); b=lp(h(f'kick_heavy_{i%3+1}'),900); s=hp(k('impactSoft_medium',(i+2)%5),900); put(f'punch{i}',fo(sat(mix((nz(p),0),(nz(b),-4),(nz(s),-9),(sub(130,52,.16),-7)),1.7),.34,1.4),g=-1)
for i in range(4):
    p=semi(k('impactPunch_heavy',i),-3); b=h(f'kick_heavy_{i%3+1}'); w=lp(k('impactWood_heavy',i),1400); x=sat(mix((nz(p),0),(nz(b),-1),(nz(w),-12),(sub(110,38,.34,4),-2.5),(nz(hp(k('impactGeneric_light',i),1800)),-14)),2.2); put(f'heavy{i}',mono(rev(fo(x,.5,1.3),ROOM,-17,.7)))
# ---------- 무기 ----------
sw=[(ld(I+'658736.mp3',1,None,None))]; X=sw[0]; e=np.abs(X); w=int(.02*SR); en=e[:len(e)//w*w].reshape(-1,w).max(1); pkx=[]; j=0
while j<len(en):
    if en[j]>.45: pkx.append((en[j:j+3].max(),j*w)); j+=60
    else: j+=1
pkx.sort(reverse=True); cl=[on(X[max(0,i-900):i+int(1.5*SR)]) for _,i in pkx[:14]]
print('칼 소리 후보',len(pkx))
sl=[on(ld(R+f)) for f in ('knifeSlice.ogg','knifeSlice2.ogg','chop.ogg')]; wh=[on(ld(H+f'whoosh_light_{i}.ogg'),.02) for i in (1,2,3,4)]
for i in range(4):
    ring=hp(fo(cl[i*2],.6,2.2),1500); th=nz(semi(k('impactPunch_heavy',i),-2)); x=mix((nz(ring),-10),(nz(fo(sl[i%3],.22,1)),-3),(nz(fo(sl[2],.22,1)),-5,.012),(th,-1,.008),(nz(lp(h(f'kick_heavy_{i%3+1}'),700)),-3,.008),(sub(120,45,.2),-7,.008)); put(f'blade{i}',mono(rev(fo(sat(x,1.7),.95,1.2),ROOM,-19,1.05)))
for i in range(3): put(f'clash{i}',mono(rev(fo(nz(cl[i*2+1]),1.3,1.2),VAL,-16,1.6)),g=-3)
for i in range(3): # 뼈: 마른 나무 쪼개지는 소리 + 살 속 둔탁함
    a=semi(k('impactPlank_medium',i),2); b=semi(k('impactWood_light',i),4); c=semi(k('impactMining',i),3); x=mix((nz(hp(a,500)),-2),(nz(hp(b,1200)),-5,.028),(nz(hp(b,1600)),-8,.055),(nz(hp(c,900)),-9,.012),(nz(k('impactPunch_heavy',i)),-3),(sub(90,40,.2),-7)); put(f'bone{i}',fo(sat(x,2.),.45,1.3))
for i in range(4): put(f'whoosh{i}',fade(semi(wh[i],-2 if i%2 else -4)),g=-7,pack='core')
for i in range(3): put(f'swing{i}',fade(semi(mix((nz(wh[i]),0),(nz(fo(hp(cl[i],2500),.5,2)),-26,.03)),-6)),g=-6)
for i in range(3):
    x=mix((nz(h(f'body_fall_{i+1}')),0),(nz(lp(k('impactSoft_heavy',i),900)),-2),(sub(85,34,.3,4),-3),(nz(ld(R+'cloth%d.ogg'%(i+1))),-14)); put(f'fall{i}',fo(sat(x,1.8),.65,1.1))
for i in range(4): put(f'step{i}',fo(lp(k('footstep_grass',i),3800),.3,1),g=-14)
for i in range(4): put(f'snow{i}',fo(lp(k('footstep_snow',i),5200),.32,1),g=-13)
for i in range(2): put(f'splat{i}',fo(sat(mix((nz(lp(sl[2],2600)),0),(nz(semi(k('impactSoft_medium',i),-4)),-2),(nz(hp(semi(sl[i],-5),700)),-10)),1.6),.3,1.3),g=-5)
for i in range(3): put(f'block{i}',fo(mix((nz(h(f'block_{i+1}')),0),(nz(lp(k('impactPunch_medium',i),1500)),-6)),.35),g=-6)
# ---------- 사람 ----------
for i in range(5): put(f'hurt{i}',pk(hp(h(f'grunt_hurt_{i+1}'),110),220,3),g=-7)
for i in range(5): put(f'effort{i}',pk(hp(h(f'grunt_effort_{i+1}'),110),240,3),g=-10)
for i in range(2): put(f'groan{i}',mono(rev(hp(h(f'ko_groan_{i+1}'),100),ROOM,-18)),g=-7)
wc=on(ld(I+'621336.mp3'),.1); wc=wc[:int(4.2*SR)]; a=fade(wc[:int(2.9*SR)],.02,.5); x=mix((nz(a),0),(nz(semi(a,-3)),-5,.015),(nz(semi(a,-7)),-8,.03)); x=pk(pk(hp(x,120),260,4),2600,3); put('roar0',mono(rev(sat(nz(x),2.4),HALL,-11,4.2)),pack='core',g=-2)
bt=ld(I+'563011.mp3')
for i in range(4):
    r=ld(C+f'crowd/crowd_roar_{i+1}.ogg'); b=fade(semi(bt[int((1+i*4)*SR):int((6.5+i*4 if i<3 else 17.9)*SR)],-2),.5,1.6); x=mix((nz(on(r,.12)),0),(nz(lp(b,4200)),-7)); x=x[:int(5*SR)]; x=fade(pk(x,320,3),.05,2.2); put(f'cheer{i}',mono(rev(x,VAL,-12,5)),br=72,g=-4)
for i,n in enumerate((1,2,4)): put(f'ooh{i}',fade(semi(on(ld(C+f'crowd/crowd_ooh_{n}.ogg'),.1),-2.5),.04,.5),br=64,g=-7)
for i,n in enumerate((2,1)): put(f'gasp{i}',fade(semi(on(ld(C+f'crowd/crowd_gasp_{n}.ogg'),.1),-2),.03,.4)[:int(2.4*SR)],br=64,g=-8)
# ---------- 하늘 ----------
t1=ld(F+'cinematic-hits/cinematic-thunder-massive.flac'); t2=ld(F+'cinematic-hits/cinematic-thunder-big.flac'); td=ld(H+'thunder_distant_1.ogg')
crk=nz(hp(rng.standard_normal(int(.35*SR))*np.exp(-np.linspace(0,9,int(.35*SR))),1500))
for i,t in enumerate((t1,t2)): put(f'thunder{i}',fade(sat(mix((nz(on(t)),0),(crk,-9),(nz(fade(td[int(1.2*SR):int(5.5*SR)],.1,1.5)),-6,.35)),1.6)[:int(4.7*SR)],.001,2.2),pack='core' if i==0 else 'battle')
# ---------- 북·뿔나팔·징·모루 ----------
g=lambda n:on(ld(GD+n)); M=[g('mallet/EthnicLargeMallet_hit_ff_1.wav'),g('mallet/EthnicLargeMallet_hit_ff_2.wav'),g('mallet/EthnicLargeMallet_hit_f_1.wav')]; ST=[g('sticks/EthnicLargeSticks_hit_fff_1.wav'),g('sticks/EthnicLargeSticks_hit_f_1.wav'),g('sticks/EthnicLargeSticks_hit_f_2.wav')]; HA=[g('hand/EthnicLargeHand_hit_ff_1.wav'),g('hand/EthnicLargeHand_hit_f_1.wav'),g('hand/EthnicLargeHand_hit_mp_1.wav'),g('hand/EthnicLargeHand_hit_mp_3.wav')]
big=lambda i,p=-3:mix((nz(semi(M[i%3],p)),0),(nz(ST[i%3]),-9),(sub(70,38,.5,4),-5))
for i in range(3): put(f'drum{i}',mono(rev(fo(sat(big(i),1.5),1.2,1.2),HALL,-14,1.9)),pack='core')
hn=lambda f,s,L:fade(on(ld(f),.08)[:int(L*SR)] if s==0 else semi(on(ld(f),.08)[:int(L*2**(s/12)*SR)],s),.05,.7)
def horn(L=2.6,s=0,sw=1):
    v=[(HN+'MOHorn_sus_A#1_v3_1.wav',0,0),(HN+'MOHorn_sus_D2_v4_1.wav',3,-4),(TU+'Tuba3_sus_A#0_v3_rr1_Mid.wav',0,-3),(TU+'Tuba3_sus_F1_v3_rr1_Mid.wav',0,-6)]; n=int(L*SR); o=np.zeros(n)
    for f,p,gg in v:
        a=on(ld(f),.08); need=int(L*SR*2**((p+s)/12))+SR//5; a=np.pad(a,(0,max(0,need-len(a)))); q=np.minimum(1,np.arange(n)/(.28*SR)); r=2**((p+s-(1-q)*1.6*sw)/12); pos=np.cumsum(r); o+=nz(np.interp(pos,np.arange(len(a)),a))*db(gg)
    e=np.minimum(1,np.arange(n)/(.16*SR))*np.minimum(1,(n-np.arange(n))/(.6*SR)); return pk(sat(nz(o)*e,1.9),700,2)
put('horn0',mono(rev(horn(2.7),HALL,-7,4.6)),pack='core',br=88,g=-3)
hz=horn(2.2,7,.6); put('win0',mono(rev(mix((nz(horn(2.6)),-2,.02),(nz(hz),-5,.62),(sat(big(0),1.5),0,0),(big(1),-3,.3),(sat(big(2),1.6),0,.62),(nz(fade(on(ld(GO+'gong_fff.wav'))[:int(4*SR)],.001,2.5)),-13,.62)),HALL,-10,5.4)),br=88,g=-1)
lo=horn(3,-7,1); u=np.linspace(0,1,len(lo)); lo=np.interp(np.cumsum(1-.13*u**2),np.arange(len(lo)),lo); put('lose0',mono(rev(mix((nz(fade(lo,.02,.8)),-2,.1),(big(0,-6),-1,0),(nz(fade(on(ld(GO+'gong_mf.wav'))[:int(4*SR)],.001,2.5)),-10,0),(big(1,-7),-5,1.1)),HALL,-9,5)),br=80,g=-3)
A3=[on(ld(AN+f'Anvil_Hit{i}_v3_rr1_Mid.wav')) for i in (1,2,3)]; A1=[on(ld(AN+f'Anvil_Hit{i}_v1_rr1_Mid.wav')) for i in (1,2,3)]
spk=lambda:nz(hp(rng.standard_normal(int(.7*SR))*(rng.random(int(.7*SR))<.004)*np.exp(-np.linspace(0,5,int(.7*SR))),2500))
for i in range(3): put(f'anvil{i}',mono(rev(sat(mix((nz(semi(A3[i],-2)),-1),(big(i),-1),(spk(),-15,.02),(nz(k('impactMetal_heavy',i)),-9),(sub(95,36,.4,4),-3)),1.6),HALL,-13,2.3)),pack='core',br=88)
for i in range(3): put(f'tick{i}',fo(mix((nz(hp(semi(A1[i],7),1800)),-8),(nz(semi(k('impactMining',i),5)),-4),(nz(ld(R+'metalClick.ogg')),-10)),.16,1.6),pack='core',g=-11)
put('gong0',fade(rev(on(ld(GO+'gong_fff.wav'))[:int(4.4*SR)],HALL,-16,4.6).mean(0),.001,2.2),pack='core',br=80,g=-3)
# ---------- 탄생 ----------
fire=ld(I+'501417.mp3',1,20,40); dr=on(ld(DI+'Didgeridoo1_Sus2_Main.wav')); dr2=on(ld(DI+'Didgeridoo1_Sus3_Main.wav')); wind=ld(I+'558840.mp3',1,10,40)
L=9.; x=mix((nz(semi(np.tile(fade(dr[int(1*SR):int(11.5*SR)],.8,.8),2),-5)),-4),(nz(lp(fire[:int(12*SR)],7000)),-9),(nz(wind[:int(12*SR)]),-12),n=int(10.6*SR)); put('forge0',loopify(x,L),pack='core',loop=L,br=72,g=-8)
rs=ld(F+'risers-and-fallers/riser-4s-strong.flac'); ro=on(ld(TR+'Timpani2_Roll_v5_rr1_Sum.wav'))[:int(4*SR)]; gr=nz(on(ld(GO+'gong_fff.wav'))[:int(3.6*SR)][::-1]); up=np.linspace(0,1,len(ro))**2.2
put('riser0',fade(mix((nz(ro*up),0),(nz(lp(rs[:int(4*SR)],6000)),-10),(gr*np.linspace(0,1,len(gr))**2,-7,.4),(nz(fo(semi(dr2[SR:int(5.5*SR)],-3),4,0))*1.,-10),n=int(4*SR)),.2,.03)[int(1.6*SR):],pack='core',br=88,g=-4)
ig=ld(F+'reverse-whooshes/reverse-whoosh-medium-strong.flac'); tg=len(ig)/SR-.03; put('ignite0',mono(rev(mix((nz(ig),-7),(nz(fire[int(4*SR):int(6*SR)])*np.exp(-np.linspace(0,4,int(2*SR))),-6,tg),(sub(80,30,1.1,4),-1,tg),(big(0),-1,tg),(nz(lp(rng.standard_normal(int(1.4*SR)),1400)*np.exp(-np.linspace(0,5,int(1.4*SR)))),-6,tg)),HALL,-12,3.2)),pack='core',g=-1)
rk=[semi(k('impactMining',i),-5) for i in range(5)]; db_=[(nz(semi(k('impactMining',int(rng.integers(5))),float(rng.uniform(-2,6)))),float(rng.uniform(-24,-13)),float(.08+rng.random()**1.6*1.3)) for _ in range(26)]
slm=on(ld(F+'cinematic-hits/cinematic-slam-massive.flac')); put('shatter0',mono(rev(sat(mix((nz(slm),0),(nz(rk[0]),-3),(nz(rk[1]),-4,.03),(nz(rk[2]),-6,.07),(sub(75,28,.9,4),-3),(nz(k('impactPlate_heavy',1)),-13),*db_),1.7),HALL,-13,3.4)),pack='core',br=88)
put('crack0',fo(sat(mix((nz(rk[3]),0),(nz(hp(rk[4],1200)),-4,.05),*[(a_,c_-2,b_*.4) for a_,c_,b_ in db_[:9]]),1.6),.8,1.2),pack='core',g=-8)
put('crack1',fo(sat(mix((nz(semi(rk[1],2)),0),(nz(hp(rk[2],1200)),-5,.04),*[(a_,c_-2,b_*.4) for a_,c_,b_ in db_[9:18]]),1.6),.8,1.2),pack='core',g=-8)
put('boom0',fade(mono(rev(mix((nz(on(ld(F+'booms-and-bass/boom-drop-strong.flac'))),0),(big(0,-5),-3)),HALL,-14,2.6))),pack='core',g=-1)
put('heart0',lp(mix((nz(lp(M[0],220)),0),(nz(lp(M[1],180)),-4,.26)),260)[:int(.9*SR)],pack='core',g=-3)
# ---------- 화면·물건 ----------
fw=on(ld(F+'foley/foley-wood-touch.flac')); put('tap0',fo(lp(mix((nz(fw),0),(nz(lp(HA[2],900)),-9)),5200),.16,1.2),pack='core',g=-13); put('tap1',fo(lp(mix((nz(semi(fw,-2)),0),(nz(lp(HA[3],900)),-9)),4600),.16,1.2),pack='core',g=-13)
put('page0',fade(semi(on(ld(R+'handleSmallLeather.ogg'),.04),-2))[:int(.5*SR)],pack='core',g=-12); put('page1',fade(semi(on(ld(R+'handleSmallLeather2.ogg'),.04),-2))[:int(.5*SR)],pack='core',g=-12)
c1=on(ld(R+'handleCoins.ogg')); c2=on(ld(R+'handleCoins2.ogg')); put('coin0',mono(rev(mix((nz(c1),0),(nz(c2),-5,.09),(nz(ld(R+'dropLeather.ogg')),-10,.16)),ROOM,-20)),pack='core',g=-6); put('coin1',mono(rev(mix((nz(c2),0),(nz(c1),-6,.07)),ROOM,-20)),pack='core',g=-6)
put('equip0',mix((nz(ld(R+'clothBelt.ogg')),-2),(nz(on(ld(R+'metalLatch.ogg'))),-7,.16)),pack='core',g=-8); put('equip1',mix((nz(ld(R+'beltHandle1.ogg')),-2),(nz(ld(R+'cloth2.ogg')),-5,.08)),pack='core',g=-8)
put('draw0',mono(rev(mix((nz(on(ld(R+'drawKnife1.ogg'),.03)),0),(nz(hp(fo(cl[3],.9,2),2200)),-13,.12)),ROOM,-17)),pack='core',g=-6)
put('no0',fo(mix((nz(lp(HA[0],500)),0),(nz(lp(k('impactWood_medium',2),900)),-5,.0),(nz(lp(HA[1],400)),-3,.12)),.42,1),pack='core',g=-8)
# ---------- 되풀이되는 바탕 ----------
cr=ld(C+'arena_crowd.ogg'); cc=ld(C+'crowd/crowd_cheering_loop.ogg'); x=mix((nz(semi(cr,-2)[:int(17*SR)]),0),(nz(lp(semi(cc,-3)[:int(17*SR)],3200)),-9)); put('crowd0',loopify(pk(hp(x,120),300,2),14.5),loop=14.5,br=64,g=-8)
put('rain0',loopify(nz(ld(C+'rain.ogg')[:int(11*SR)]),9),loop=9.,br=64,g=-10); put('wind0',loopify(nz(ld(H.replace('sfx/','loops/')+'amb_wind_soft.ogg')[:int(13*SR)])*.6+nz(wind[:int(13*SR)]),11),loop=11.,br=56,g=-9)
bpm=96; bt_=60/bpm; bars=4; L=bars*4*bt_; n=int(L*SR); o=np.zeros(n+SR*3)
def hit(x,b,gg): i=int(b*bt_*SR+rng.normal(0,.004)*SR); i=max(0,i); o[i:i+len(x)]+=x[:len(o)-i]*db(gg+rng.uniform(-1,1))
for br_ in range(bars):
    B=br_*4
    for b,gg in ((0,0),(1.5,-4),(2,-2),(3.5,-5)): hit(nz(big(int(rng.integers(3)))),B+b,gg)
    for s in range(16): hit(nz(HA[int(rng.integers(4))]),B+s/4,-13 if s%4 else -10) if s%2==0 or rng.random()<.45 else None
    for b in (1,3): hit(nz(ST[int(rng.integers(3))]),B+b,-8)
    if br_==3:
        for q in range(8): hit(nz(ST[q%3]),B+2+q/4,-15+q*1.3)
o=o[:n]+np.pad(o[n:],(0,n-len(o[n:]))); w_=rev(np.concatenate([o,o]),HALL,-15).mean(0)[n:2*n]; p=int(.15*SR); w_=sat(nz(w_),2.2); put('drums0',np.concatenate([w_[-p:],w_,w_[:2*p]]),loop=L,br=88,g=-4)
# ---------- 저장 ----------
import wave
for f in glob.glob(O+'*'): os.remove(f)
P={'core':[], 'battle':[]}
for nme,d in OUT.items():
    x=np.clip(d['x'],-1,1); (np.int16(x*32767)).tofile(O+nme+'.raw'); subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i',O+nme+'.raw','-c:a','libmp3lame','-b:a',f"{d['br']}k",'-ar',str(SR),O+nme+'.mp3'],check=True); os.remove(O+nme+'.raw'); P[d['pack']].append((nme,open(O+nme+'.mp3','rb').read(),d['loop'],round(len(x)/SR,2)))
D='/home/claude/blood-duel/snd/'; os.makedirs(D,exist_ok=True)
for p,l in P.items():
    idx=[]; off=0; body=b''
    for nme,b,lo_,du in l: idx.append([nme,off,len(b)]+([round(lo_,4)] if lo_ else [])); off+=len(b); body+=b
    j=json.dumps(idx,separators=(',',':')).encode(); open(D+p+'.bin','wb').write(struct.pack('<I',len(j))+j+body); print(p,len(l),'개',round((len(j)+off)/1024),'KB')
