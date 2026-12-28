from shot import *
import base64,io,os
from PIL import Image
OUT='/home/claude/eng/ui/'; os.makedirs(OUT,exist_ok=True)
def run(jobs):
    p=serve('/home/claude/eng')
    with sync_playwright() as pw:
        b=pw.chromium.launch(args=ARGS); pg=b.new_page(viewport={'width':900,'height':600}); pg.on('pageerror',lambda e:print('ERR',str(e)[:600])); pg.goto(f'http://127.0.0.1:{p}/dev.html'); pg.evaluate("DEV.view([],{w:10,h:10})")
        for n,js in jobs.items():
            try: u=pg.evaluate(js); Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).save(OUT+n+'.png')
            except Exception as e: print(n,str(e)[:300])
        b.close()
if __name__=='__main__':
    run({'plank_red':"UIX.plank('red')",'plank_wood':"UIX.plank('wood')",'plate':"UIX.plate()",'panel':"UIX.panel()",'slot':"UIX.slot()",'bar':"UIX.bar()",'beam':"UIX.beam()",'w1':"UIX.item({weapon:'vaxe'})",'h1':"UIX.item({helm:['horn','#868D93']})",'c3':"UIX.item({coins:3})"})
    bg=Image.new('RGB',(1300,1500),'#4a4036'); y=10
    for n,pos in dict(plank_red=(10,10),plank_wood=(10,220),plate=(10,430),bar=(10,630),beam=(10,720),panel=(10,950),slot=(760,950),w1=(760,1210),h1=(1020,1210),c3=(1020,950)).items():
        i=Image.open(OUT+n+'.png').convert('RGBA'); bg.paste(i,pos,i)
    bg.save(OUT+'sheet.jpg')
