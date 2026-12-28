from ui3 import *
run({'hall':"UIX.hall()",'hall2':"UIX.hall({cam:[1.2,1.2,5.2],at:[.5,1.25,-1.5],seed:9,fire:7})"})
o=Image.new('RGB',(1500,800),'#544'); 
for n,x in(('hall',0),('hall2',460)): o.paste(Image.open(OUT+n+'.png').convert('RGB').resize((450,800)),(x,0))
for n,y,w,h in(('plank_red',10,560,117),('panel',150,560,560)): i=Image.open(OUT+n+'.png').convert('RGBA').resize((w,h)); o.paste(i,(925,y),i)
o.save(OUT+'bgs.jpg')
