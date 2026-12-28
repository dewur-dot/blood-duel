from shot import *
T=lambda **k:dict(top=k)
kits=[dict(top=dict(kind='cloth',tile='tunic',col='#7A2E2A',tier=2),bottom=dict(kind='pants',tile='pants',col='#4A3A2A',tier=2),boots=1),
dict(top=dict(kind='vest',tile='fur',col='#6B4E33',tier=1),bottom=dict(kind='loin',col='#6B4E33',tier=1),helm=dict(style='bear',col='#4E3A2A')),
dict(top=dict(kind='mail',tile='mail',col='#8B9298',metal=1,tier=7),bottom=dict(kind='pants',tile='leather',col='#4A3322',tier=4),helm=dict(style='spect',col='#8E959B'),fur=1),
dict(top=dict(kind='mail',tile='scale',col='#9C7A3C',metal=1,tier=6),bottom=dict(kind='pants',tile='quilt',col='#A89878',tier=5),helm=dict(style='horn',col='#868D93')),
dict(top=dict(kind='plate',tile='mail',col='#A3AAB0',metal=1,tier=9),bottom=dict(kind='pants',tile='mail',col='#A3AAB0',metal=1,greave='#C2C8CC',tier=10),helm=dict(style='steel',col='#B8BFC4')),
dict(top=dict(kind='vest',tile='leather',col='#4A3322',tier=3),bottom=dict(kind='pants',tile='pants',col='#3B3F42',tier=2),helm=dict(style='hood',col='#5A4030'))]
W=['vaxe','club','axe','maul','sword','axe']
hs=[hero(dict(muscle=8,build=6),vis=v,weapon=w,beard=[4,3,2,4,0,7][i],hairStyle=[3,20,1,3,1,3][i],hairColor=['#8A6A3A','#2E1F14','#8E3B1E','#C8A765','#17130F','#8C8C88'][i],id=i) for i,(v,w) in enumerate(zip(kits,W))]
if __name__=="__main__": shots([('t2.jpg',hs,dict(w=1600,h=800,gap=.5,cam=[-1.2,.62,6],at=[0,.5,0],fov=14.5)),
('t2c.jpg',[hero(dict(muscle=m,build=b),bulk=k,uw='#1E1E22') for m,b,k in [(1,3,0),(4,5,0),(7,6,0),(10,6,0),(10,8,3),(10,9,6.5),(6,10,0),(2,1,0)]],dict(w=1600,h=700,gap=.42,cam=[-1.2,.62,6],at=[0,.5,0],fov=14))])
