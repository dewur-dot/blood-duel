import numpy as np, glob, re
from functools import lru_cache
def rot(ax,a):
    c,s=np.cos(a),np.sin(a); z=np.zeros_like(c); o=np.ones_like(c)
    M={'X':[[o,z,z],[z,c,-s],[z,s,c]],'Y':[[c,z,s],[z,o,z],[-s,z,c]],'Z':[[c,-s,z],[s,c,z],[z,z,o]]}[ax]
    return np.moveaxis(np.array(M),-1,0)
@lru_cache(8)
def load(name,fps=30):
    p=glob.glob(f'/home/claude/work/cmu/data/*/{name}.bvh')[0]
    L=open(p).read().split('\n'); J=[];st=[];i=0;chn=0
    while not L[i].startswith('MOTION'):
        t=L[i].split()
        if t and t[0] in('ROOT','JOINT'): J.append(dict(n=t[1],p=st[-1] if st else -1)); cur=len(J)-1
        elif t and t[0]=='End': J.append(dict(n=J[cur]['n']+'_end',p=cur,ch=[],ci=0)); cur=len(J)-1
        elif t and t[0]=='{': st.append(cur)
        elif t and t[0]=='}': st.pop(); cur=st[-1] if st else 0
        elif t and t[0]=='OFFSET': J[cur]['o']=np.array([float(x) for x in t[1:4]])
        elif t and t[0]=='CHANNELS': J[cur]['ch']=t[2:]; J[cur]['ci']=chn; chn+=int(t[1])
        i+=1
    ft=float(L[i+2].split()[-1]); D=np.array([[float(x) for x in l.split()] for l in L[i+3:] if l.strip()])
    T=D[:1]; step=round(1/fps/ft); D=np.concatenate([T,D[1::step]])  # frame0 = Tpose
    n=len(D); G=[None]*len(J); P=[None]*len(J)
    for k,j in enumerate(J):
        off=np.repeat(j['o'][None],n,0).copy(); R=np.repeat(np.eye(3)[None],n,0)
        for q,c in enumerate(j['ch']):
            v=D[:,j['ci']+q]
            if c.endswith('position'): off['XYZ'.index(c[0])] if 0 else off.__setitem__((slice(None),'XYZ'.index(c[0])),v+(0))
            else: R=R@rot(c[0],np.radians(v))
        if j['p']<0: G[k]=R; P[k]=off
        else: G[k]=G[j['p']]@R; P[k]=P[j['p']]+np.einsum('nij,nj->ni',G[j['p']],off)
    names=[j['n'] for j in J]
    return dict(names=names,par=[j['p'] for j in J],G=np.array(G),P=np.array(P),fps=fps)  # [joint,frame,...]
