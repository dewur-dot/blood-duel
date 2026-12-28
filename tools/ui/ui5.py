from ui2 import J
from ui3 import *
run({'hall':"UIX.hall({exp:.74})",'hall2':"UIX.hall({cam:[1.2,1.2,5.2],at:[.5,1.25,-1.5],seed:9,fire:9,exp:.7})",'seal':'UIX.seal()','metal':"UIX.tileImg('metal')",'crowdA':Jb['crowdA'],**{k:v for k,v in J.items() if k.startswith(('i_top','i_boots','i_fur','i_bottom_3','i_bottom_1'))}})
D='/home/claude/blood-duel/img/ui/'; import glob
def sv(n,o,size=None,q=84,crop=False,alpha=True):
    i=Image.open(OUT+n+'.png'); i=i.convert('RGBA' if alpha else 'RGB')
    if crop:
        b=i.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox(); i=i.crop(b); m=int(max(i.size)*1.06); c=Image.new('RGBA',(m,m)); c.paste(i,((m-i.width)//2,(m-i.height)//2)); i=c
    if size: i=i.resize(size,Image.LANCZOS)
    i.save(D+o+'.webp',quality=q,method=6)
sv('hall','hall',(900,1600),74,alpha=False); sv('hall2','hall2',(720,1280),70,alpha=False)
for n,o in dict(plank_red='btn-red',plank_wood='btn-wood',plate='btn-iron',bar='bar').items(): sv(n,o)
sv('panel','panel',(480,480)); sv('slot','slot',(200,200)); sv('beam','beam',(900,165)); sv('seal','seal',(520,520)); sv('metal','metal',(200,200),80,alpha=False)
for f in glob.glob(OUT+'i_*.png'): n=os.path.basename(f)[:-4]; sv(n,n[2:],(176,176),84,True)
for k in(1,2,3,4): sv(f'coin{k}',f'coin{k}',(150,150),84,True)
i=Image.open(OUT+'crowdA.png'); i.save('/home/claude/blood-duel/human/tex/crowd.webp',quality=78,method=6); print(i.size); os.system('du -sh '+D+' /home/claude/blood-duel/human/tex/crowd.webp; ls '+D+' | wc -l')
