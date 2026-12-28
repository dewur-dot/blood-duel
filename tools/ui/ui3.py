from ui1 import *
from t2 import kits
def K(i,helm=True): 
    k=dict(kits[i]); 
    if not helm: k.pop('helm',None)
    return k
P=[(K(0),'axe',4,3,'#8A6A3A','m'),(K(1),'club',3,20,'#2E1F14','m'),(K(2),None,6,1,'#8E3B1E','m'),(K(3),'axe',4,3,'#C8A765','m'),(K(4,False),None,0,4,'#5A3C25','f'),(K(5,False),'sword',7,3,'#8C8C88','m'),(K(0),'club',3,21,'#17130F','m'),(K(5),None,5,2,'#8A6A3A','m')]
hs=[hero(dict(muscle=7,build=5+i%4),vis=v,weapon=w,beard=b,hairStyle=hs_,hairColor=c,sex=s,tunic=['#7A2E2A','#3b4a5c','#6a5a2a','#4a5a3a'][i%4],id=i) for i,(v,w,b,hs_,c,s) in enumerate(P)]
for i in (0,6): hs[i]['o']['vis']['top']=dict(hs[i]['o']['vis']['top'],col=['#7A2E2A','#3b4a5c'][i>0])
mv=[('cheer',1.9,2.7),('cheer',0,.45),('cheer',1.2,1.9),('chop',0,.28),('cheer',2.0,2.9),('chop',.05,.3),('cheer',2.1,2.6),('cheer',.2,.9)]
Jb={'crowdA':"UIX.crowd(%s,%s)"%(json.dumps(hs),json.dumps(mv)),
 'bg_home':"UIX.backdrop({w:1080,h:1920,cam:[0,1.02,5.6],at:[0,1.0,0],fov:34,crowd:false,exp:.62,sun:.5})",
 'bg_storm':"UIX.backdrop({w:1080,h:1920,cam:[-1.6,1.1,5.2],at:[.2,1.05,0],fov:34,crowd:false,exp:.55,sun:.5,weather:'snow'})"}
if __name__=='__main__':
    run(Jb); i=Image.open(OUT+'crowdA.png').convert('RGBA'); b=Image.new('RGB',i.size,'#665'); b.paste(i,(0,0),i); b.save(OUT+'crowdA.jpg'); a,c=[Image.open(OUT+n+'.png').convert('RGB').resize((450,800)) for n in('bg_home','bg_storm')]; o=Image.new('RGB',(910,800)); o.paste(a,(0,0)); o.paste(c,(460,0)); o.save(OUT+'bgs.jpg'); print(i.size)
