from t2 import kits
from shot import *
import base64,io
from PIL import Image
hs=[hero(dict(muscle=7,build=5+i%4),vis={**kits[i%6],**({} if i%2 else {'helm':None})},weapon=['axe','club',None,'axe',None,'sword','club',None][i],beard=[4,3,6,4,0,7,3,5][i],hairStyle=[3,20,1,3,4,3,21,2][i],hairColor=['#8A6A3A','#2E1F14','#8E3B1E','#C8A765','#5A3C25','#8C8C88','#17130F','#8A6A3A'][i],sex='f' if i==4 else 'm',id=i) for i in range(8)]
poses=[('cheer',2.6),('cheer',.35),('flex',.9),('idle',.5),('cheer',2.7),('flex',1.2),('cheer',2.5),('idle',1)]
p=serve('/home/claude/eng')
with sync_playwright() as pw:
    b=pw.chromium.launch(args=ARGS); pg=b.new_page(viewport={'width':1400,'height':600}); pg.on('pageerror',lambda e:print('ERR',str(e)[:900])); pg.goto(f'http://127.0.0.1:{p}/dev.html')
    u=pg.evaluate('([h,p])=>DEV.crowd(h,p)',[hs,poses]); b.close()
im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((1600,240),Image.LANCZOS); im.save('/home/claude/blood-duel/human/tex/crowd.webp',quality=82); bg=Image.new('RGB',im.size,'#665'); bg.paste(im,(0,0),im); bg.save('crowd.jpg')
