from ui1 import *
from t2 import kits
C=json.dumps
J={'plank_red':"UIX.plank('red')",'panel':"UIX.panel()"}
for w in ['club','axe','sword','maul','vaxe']: J['i_w_'+w]="UIX.item({weapon:'%s'})"%w
HL=dict(zip([2,3,4,5,6,7,8,9,10,1],[('bowl','#8A6238'),('hood','#5A4030'),('bear','#4E3A2A'),('cap','#6A4428'),('dome','#A8813E'),('spangen','#7E868C'),('nasal','#8E959B'),('spect','#8E959B'),('horn','#868D93'),('steel','#B8BFC4')])); HL[11]=('flower','#5E8A3A')
for i,(s,c) in HL.items(): J[f'i_helm_{i}']=f"UIX.item({{helm:['{s}','{c}']}})"
for n in (1,2,3,4): J[f'coin{n}']=f"UIX.item({{coins:{n}}})"
TOP={5:('vest','fur','#6B4E33',0,1),1:('cloth','tunic','#7A2E2A',0,2),2:('vest','leather','#6a4a32',0,3),6:('cloth','quilt','#B9AA88',0,4),7:('cloth','leather','#5A3A22',0,5),8:('mail','scale','#9C7A3C',1,6),3:('mail','mail','#8B9298',1,7),9:('mail','scale','#6F767C',1,8),4:('plate','mail','#A3AAB0',1,9),10:('plate','mail','#5B6166',1,10)}
BOT={3:('loin','fur','#6B4E33',0,1),1:('pants','pants','#6a5238',0,2),4:('pants','fur','#7A6450',0,3),2:('pants','leather','#5a4030',0,4),5:('pants','quilt','#A89878',0,5),6:('pants','leather','#6A4a2a',0,6),7:('pants','leather','#4A3322',0,7,'#9C7A3C'),8:('pants','mail','#8B9298',1,8),9:('pants','scale','#6F767C',1,9,'#5B6166'),10:('pants','mail','#A3AAB0',1,10,'#C2C8CC'),11:('grass','cloth','#4E7A2E',0,0),12:('grass','cloth','#2E3A1C',0,0)}
def H(v): return C(hero(dict(muscle=8,build=6),vis=v))
for i,t in TOP.items(): J[f'i_top_{i}']="UIX.cloth(%s,'top')"%H(dict(top=dict(kind=t[0],tile=t[1],col=t[2],metal=t[3],tier=min(5,t[4])),noU=1))
for i,t in BOT.items():
    d=dict(kind=t[0],tile=t[1],col=t[2],metal=t[3],tier=1); 
    if len(t)>5: d['greave']=t[5]
    J[f'i_bottom_{i}']="UIX.cloth(%s,'bottom')"%H(dict(bottom=d,noU=1))
J['i_boots_1']="UIX.cloth(%s,'boots')"%H(dict(boots=1,noU=1)); J['i_fur_1']="UIX.cloth(%s,'fur')"%H(dict(fur=1,noU=1))
if __name__=='__main__':
    sel=sys.argv[1:]; run({k:v for k,v in J.items() if not sel or any(k.startswith(x) for x in sel)})
    ks=[k for k in J if os.path.exists(OUT+k+'.png') and k[:5] not in('plank','panel')]; W=10; o=Image.new('RGB',(W*170,(len(ks)+W-1)//W*170),'#2a211a')
    for n,k in enumerate(ks): i=Image.open(OUT+k+'.png').convert('RGBA').resize((160,160),Image.LANCZOS); o.paste(i,(n%W*170+5,n//W*170+5),i)
    o.save(OUT+'icons.jpg')
