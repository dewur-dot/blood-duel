import gzip,json,numpy as np
A='/home/claude/work/vrm-avatar-maker/web/assets/'
K={'f':np.float32,'I':np.uint32,'h':np.int16,'H':np.uint16}
def lb(f): return gzip.open(A+f+'.gz').read()
def view(buf,l):
    o,c,k=l[:3]; b=np.frombuffer(buf,np.uint8,c*(4 if k in'fI' else 2),o)
    if len(l)>3 and l[3] in('planes','xyz'):
        v=(b[:c].astype(np.uint16)|(b[c:].astype(np.uint16)<<8)).astype(K[k])
        return v.reshape(3,-1).T.ravel() if l[3]=='xyz' else v
    return np.frombuffer(b.tobytes(),K[k])
base=json.load(open(A+'base.json')); bb=lb('base.bin'); rest=view(bb,base['layout']['positions']).reshape(-1,3)
mac=json.load(open(A+'macros.json')); mb=lb('macros.bin'); mo=json.load(open(A+'modifiers.json')); mob=lb('modifiers.bin')
rig=json.load(open(A+'rig.json')); sk=lb('skin.bin')
JI=view(sk,rig['layout']['joints']).reshape(-1,4); JW=view(sk,rig['layout']['weights']).reshape(-1,4)
def tgt(name):
    L,b=(mac['layout'],mb) if name+':g' in mac['layout'] else (mo['layout'],mob)
    return np.cumsum(view(b,L[name+':g']).astype(np.int64))-1, view(b,L[name+':d']).reshape(-1,3)*mac['quant']
def body(stack):
    P=rest.copy()
    for n,w in stack:
        i,d=tgt(n); P[i]+=d*w
    return P
def ref(kind,P):
    return P[rig['cubes'][kind['cube']]].mean(0) if 'cube' in kind else P[kind['mean']].mean(0)
def joints(P): return np.array([ref(b['head'],P) for b in rig['bones']]),np.array([ref(b['tail'],P) for b in rig['bones']])
NAMES=[b['name'] for b in rig['bones']]
if __name__=='__main__':
    P=body([('caucasian-male-young',1),('universal-male-young-averagemuscle-averageweight',1)])
    H,T=joints(P)
    print('gap starts at',view(mb,mac['layout']['caucasian-male-young:g'])[:4])
    for n,h,t in zip(NAMES,H,T):
        if not n[-4:-2] in('01','02','03') or 'spine' in n or 'neck' in n: print(n,h.round(2),t.round(2))
