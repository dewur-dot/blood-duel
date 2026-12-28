import sys,json,http.server,threading,functools,os
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def serve(d,port=0):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(Q,directory=d)); threading.Thread(target=s.serve_forever,daemon=True).start(); return s.server_port
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
def shots(jobs):
    p=serve('/home/claude/eng')
    with sync_playwright() as pw:
        b=pw.chromium.launch(args=ARGS); pg=b.new_page(viewport={'width':1600,'height':1000}); pg.on('console',lambda m:print('C',m.text[:700]) if m.type in('error','warning') and 'GPU stall' not in m.text else 0); pg.on('pageerror',lambda e:print('ERR',str(e)[:900]))
        pg.goto(f'http://127.0.0.1:{p}/dev.html')
        for out,hs,o in jobs:
            print(out,pg.evaluate('([h,o])=>DEV.view(h,o)',[hs,o])); pg.locator('canvas').screenshot(path=out,type='jpeg',quality=90)
        b.close()
G=dict(sex='m',eth='eu',skin=2,eyeColor='#4A7AA8',hairColor='#8A6A3A',hairStyle=1,age=30,beard=0,uw='#5B2A2A',bulk=0,expr='stern',scar=False,tattoo=0,armOk=[True,True],legOk=[True,True],tunic='#7A2E2A',pants='#4A3A2A',furC='#6E6256')
P=dict((k,5.5) for k in 'build headSize faceW faceLen jaw eyeSize eyeSpace eyeTilt eyeHeight brow browTilt noseSize noseWidth noseHeight mouthW lip mouthHeight smile earSize hairVol neck shoulder armLen legLen muscle'.split())
def hero(p={},vis=None,weapon=None,**g):
    return dict(h=dict(id=str(g)+str(p),name='x',g={**G,**g,'p':{**P,**p}},weapon=dict(kind=weapon) if weapon else None,outfit={}),o=dict(vis=vis or {}))
