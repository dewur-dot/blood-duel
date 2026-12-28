import numpy as np,json,gzip
from retarget import *
from bvh import load
def aimface(name,ref,joint):
    """접촉 순간 손/발이 뻗은 방향을 정면(+z)으로"""
    m=load(name); N=m['names']; v=m['P'][N.index(joint)][ref]-m['P'][0][ref]; return np.arctan2(v[0],v[2])
LH,RH,LF,RF='LeftHand','RightHand','LeftFoot','RightFoot'
# 이름: (파일, 시작, 끝, 정면 기준, 옵션)  정면 기준: ('aim',프레임,관절) 또는 ('hip',프레임)
C=dict(
 idle=('79_94',4,52,('hip',20),{'pp':1,'cal':20}), flex=('79_94',57,150,('hip',20),{'cal':20}),
 guard=('14_01',556,573,('aim',536,LH),{'pp':1}),
 jab=('14_01',528,549,('aim',536,LH),dict(c=536,e='hand_l')), cross=('14_01',234,253,('aim',242,RH),dict(c=242,e='hand_r')),
 cross2=('144_20',137,157,('aim',146,RH),dict(c=146,e='hand_r')), hook=('14_01',388,418,('aim',406,RH),dict(c=407,e='hand_r')), hookl=('14_01',409,436,('aim',421,LH),dict(c=420,e='hand_l')),
 combo=('14_01',528,556,('aim',536,LH),dict(c=536,e='hand_l',c2=541,e2='hand_r')),
 kickl=('143_24',61,95,('aim',77,LF),dict(c=77,e='foot_l')), kickr=('143_24',139,171,('aim',157,RF),dict(c=157,e='foot_r')),
 fly=('90_06',96,126,('aim',106,RF),dict(c=106,e='foot_r',air=1)),
 chop=('02_07',90,132,('aim',103,LH),dict(c=101,e='hand_r')), slash=('02_07',196,240,('aim',218,LH),dict(c=215,e='hand_r')), slash2=('02_07',262,302,('aim',281,LH),dict(c=279,e='hand_r')),
 run=('09_01',1,23,('path',0),dict(loop=1)), fallback=('90_18',16,75,('hip',16),{}), slip=('90_17',78,125,('hip',78),{}),
 getup=('77_18',31,137,('hip',134),{}), duck=('76_03',194,240,('hip',194),{}), lean=('76_03',46,70,('hip',50),{}), block=('76_03',40,62,('hip',50),{}),
 limp=('77_20',62,119,('path',0),dict(loop=1)), throwr=('111_33',40,67,('aim',55,RH),dict(c=55,e='hand_r')), curl=('79_72',7,120,('hip',7),{'cal':7}), cheer=('79_69',26,130,('hip',26),{'cal':20}), hurt=('77_18',133,168,('hip',150),{'pp':1}))
out={}; buf=bytearray()
def put(a):
    global buf
    while len(buf)%4: buf.append(0)
    o=len(buf); buf+=a.tobytes(); return [o,int(a.size)]
for k,(n,a,b,f,o) in C.items():
    c=clip(n,a,b,face=f[1] if f[0]=='hip' else a,air=bool(o.get('air')),cal=o.get('cal'))
    if f[0]!='hip':
        m=load(n); N=m['names']
        if f[0]=='aim': th=aimface(n,f[1],f[2])
        elif f[0]=='path2': v=m['P'][0][f[2]]-m['P'][0][f[1]]; th=np.arctan2(v[0],v[2])
        else: v=m['P'][0][b]-m['P'][0][a]; th=np.arctan2(v[0],v[2])
        # clip()이 이미 골반 기준으로 돌려 놓은 것을 되돌려 새 정면으로
        lh,rh=N.index('LeftUpLeg'),N.index('RightUpLeg'); v=m['P'][lh][a]-m['P'][rh][a]; t0=np.arctan2(-v[2],v[0])
        Y=ry(t0-th); qp=quat(np.einsum('ij,njk->nik',Y,mat(c['q'][:,0]))); c['q'][:,0]=qp; c['root']=c['root']@Y.T
    q=c['q'].copy(); r=c['root'].copy()
    if o.get('loop'): # 끝을 처음과 이어지게
        w=np.linspace(0,1,len(q))[:,None,None]; d=q[0][None]*np.sign((q[0]*q[-1]).sum(-1))[None,:,None]; q=q+(d-q[-1][None])*w**3; q/=np.linalg.norm(q,axis=-1,keepdims=True)
    e=dict(n=len(q),q=put(np.round(q*32767).astype('<i2')),r=put(np.round(np.concatenate([r,c['clr'][:,None]],1)*4000).astype('<i2')))
    if 'c' in o: e['c']=round((o['c']-a)/30,3); e['e']=o['e']
    if 'c2' in o: e['c2']=round((o['c2']-a)/30,3); e['e2']=o['e2']
    for z in('pp','loop','air'):
        if o.get(z): e[z]=1
    out[k]=e; print(k,e['n'],e.get('c'),'root',r[-1].round(2))
O='/home/claude/blood-duel/human/'
json.dump(dict(fps=30,bones=BONES,parents=PAR,clips=out),open(O+'moves.json','w'),separators=(',',':')); gzip.open(O+'moves.bin.gz','wb',9).write(bytes(buf)); print(len(buf))
