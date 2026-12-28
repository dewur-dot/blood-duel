import numpy as np, json, gzip
from bvh import load
import mh
BONES=['pelvis','spine_01','spine_02','spine_03','neck_01','head','clavicle_l','upperarm_l','lowerarm_l','hand_l','clavicle_r','upperarm_r','lowerarm_r','hand_r','thigh_l','calf_l','foot_l','ball_l','thigh_r','calf_r','foot_r','ball_r']
PAR=[-1,0,1,2,3,4,3,6,7,8,3,10,11,12,0,14,15,16,0,18,19,20]
SRC=dict(pelvis='Hips',spine_01='LowerBack',spine_02='Spine',spine_03='Spine1',neck_01='Neck1',head='Head')
for s,S in(('l','Left'),('r','Right')):
    SRC.update({f'clavicle_{s}':S+'Shoulder',f'upperarm_{s}':S+'Arm',f'lowerarm_{s}':S+'ForeArm',f'hand_{s}':S+'Hand',f'thigh_{s}':S+'UpLeg',f'calf_{s}':S+'Leg',f'foot_{s}':S+'Foot',f'ball_{s}':S+'ToeBase'})
P=mh.body([('caucasian-male-young',1),('universal-male-young-averagemuscle-averageweight',1)])
RH,RT=mh.joints(P); RH=dict(zip(mh.NAMES,RH)); RT=dict(zip(mh.NAMES,RT))
def unit(v): return v/np.linalg.norm(v)
def minrot(a,b):
    a,b=unit(a),unit(b); v=np.cross(a,b); c=a@b; K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+K+K@K/(1+c)
def ry(a): c,s=np.cos(a),np.sin(a); return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def quat(R): # n,3,3 -> n,4 xyzw
    from math import sqrt
    out=[]
    for m in R:
        t=np.trace(m)
        if t>0: s=sqrt(t+1)*2; q=[(m[2,1]-m[1,2])/s,(m[0,2]-m[2,0])/s,(m[1,0]-m[0,1])/s,s/4]
        else:
            i=int(np.argmax(np.diag(m))); j,k=(i+1)%3,(i+2)%3; s=sqrt(max(1e-9,m[i,i]-m[j,j]-m[k,k]+1))*2; q=[0]*4
            q[i]=s/4; q[j]=(m[j,i]+m[i,j])/s; q[k]=(m[k,i]+m[i,k])/s; q[3]=(m[k,j]-m[j,k])/s
        q=np.array(q); q/=np.linalg.norm(q)
        if out and q@out[-1]<0: q=-q
        out.append(q)
    return np.array(out)
def mat(q):
    x,y,z,w=np.moveaxis(q,-1,0); return np.moveaxis(np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]),(0,1),(-2,-1))
def align(m):
    N=m['names']; src=lambda b,e:m['P'][N.index(e)][0]-m['P'][N.index(b)][0]
    A={b:np.eye(3) for b in BONES}
    for s,S in(('l','Left'),('r','Right')):
        u,f,h=f'upperarm_{s}',f'lowerarm_{s}',f'hand_{s}'
        A[u]=minrot(RT[u]-RH[u],src(S+'Arm',S+'ForeArm'))
        A[f]=minrot(A[u]@(RT[f]-RH[f]),src(S+'ForeArm',S+'Hand'))@A[u]
        A[h]=minrot(A[f]@(RT[h]-RH[h]),src(S+'ForeArm',S+'Hand'))@A[f]
        t,c=f'thigh_{s}',f'calf_{s}'
        A[t]=minrot(RT[t]-RH[t],src(S+'UpLeg',S+'Leg')); A[c]=minrot(A[t]@(RT[c]-RH[c]),src(S+'Leg',S+'Foot'))@A[t]
    return A
def smooth(x,k=1):
    return x
def clip(name,a,b,face=None,air=False,cal=None):
    m=load(name); N=m['names']; A=align(m); fr=np.arange(a,b+1)
    G={b_:np.einsum('nij,jk->nik',m['G'][N.index(SRC[b_])][fr]@m['G'][N.index(SRC[b_])][0].T,A[b_]) for b_ in BONES}
    ff=face if face is not None else a
    lh,rh=N.index('LeftUpLeg'),N.index('RightUpLeg'); ls,rs=N.index('LeftArm'),N.index('RightArm')
    v=m['P'][lh][ff]-m['P'][rh][ff]; th=np.arctan2(-v[2],v[0]) # left = +x when facing +z
    Y=ry(-th)
    G={k:np.einsum('ij,njk->nik',Y,g) for k,g in G.items()}
    if cal is not None: # 이 배우는 마커 때문에 무릎이 뒤로 꺾여 보임 → 똑바로 선 순간을 기준으로 다리를 다시 맞춤
        for s_,S in(('l','Left'),('r','Right')):
            pv=None
            for bn,jn,nx in((f'thigh_{s_}',S+'UpLeg',S+'Leg'),(f'calf_{s_}',S+'Leg',S+'Foot')):
                g=lambda f:Y@m['G'][N.index(jn)][f]
                d=Y@(m['P'][N.index(nx)][cal]-m['P'][N.index(jn)][cal]); d=unit(d); d=unit(np.array([d[0]*.8,d[1],.06 if bn[0]=='t' else -.08]))
                r0=RT[bn]-RH[bn]; Ad=minrot(r0,d) if pv is None else minrot(pv@r0,d)@pv; pv=Ad
                G[bn]=np.array([g(f)@g(cal).T@Ad for f in fr])
    leg=np.linalg.norm(m['P'][lh][0]-m['P'][N.index('LeftLeg')][0])+np.linalg.norm(m['P'][N.index('LeftLeg')][0]-m['P'][N.index('LeftFoot')][0])
    H=m['P'][0][fr]; root=np.einsum('ij,nj->ni',Y,H-np.array([H[0,0],0,H[0,2]]))/leg
    toes=[N.index(x) for x in('LeftToeBase','RightToeBase','LeftFoot','RightFoot')]; T0=[m['P'][t][0][1]-min(m['P'][toes[0]][0][1],m['P'][toes[1]][0][1]) for t in toes]
    allj=m['P'][:,1:,1]; floor=np.percentile(np.min([m['P'][t][1:,1]-o for t,o in zip(toes,T0)],0),8)
    clr=np.min([m['P'][t][fr,1]-o for t,o in zip(toes,T0)],0)-floor
    clr=np.clip(clr/leg-0.03,0,None) if air else np.zeros(len(fr))
    L=[]
    for i,bn in enumerate(BONES):
        g=G[bn]; p=PAR[i]; L.append(quat(g if p<0 else np.einsum('nji,njk->nik',G[BONES[p]],g)))
    return dict(q=np.array(L).transpose(1,0,2),root=root,clr=clr,leg=leg)
