#!/usr/bin/env python3
"""CC0 인체 자료(MakeHuman) → 게임용 압축 파일(human/). 원본은 저장소에 없음. 사용법은 HANDOFF.md 참고.
   SRC  = github.com/ffunch/vrm-avatar-maker 의 web/assets (CC0 자료, MIT 도구)
   TGT  = github.com/makehumancommunity/makehuman 의 makehuman/data/targets (CC0)"""
import sys,os,json,gzip,shutil,glob
import numpy as np
from PIL import Image
SRC,TGT,OUT=sys.argv[1:4]
os.makedirs(OUT+'/items',exist_ok=True); os.makedirs(OUT+'/tex',exist_ok=True)
for f in ['base.json','base.bin.gz','macros.json','macros.bin.gz','modifiers.json','modifiers.bin.gz','faces.json','faces.bin.gz','rig.json','skin.bin.gz']:
    shutil.copy(f'{SRC}/{f}',f'{OUT}/{f}')
m=json.load(open(OUT+'/macros.json')); m.pop('more',None); m['targets']={k:v for k,v in m['targets'].items() if k+':g' in m['layout']}; json.dump(m,open(OUT+'/macros.json','w'),separators=(',',':'))
# 추가 모양(눈 간격, 턱, 역삼각형 상체 등)
Qn=0.000125; buf=bytearray(); lay={}; names=[]
for p in sorted(glob.glob(TGT+'/**/*.target',recursive=True)):
    n=os.path.relpath(p,TGT)[:-7]; idx=[];d=[]
    for l in open(p):
        if l.startswith('#') or not l.strip(): continue
        a=l.split(); idx.append(int(a[0])); d.append([float(x) for x in a[1:4]])
    o=np.argsort(idx); idx=np.array(idx)[o]; d=np.array(d)[o]
    g=np.diff(np.concatenate([[-1],idx])).astype('<u2'); q=np.clip(np.round(d/Qn),-32767,32767).astype('<i2')
    for k,arr in ((':g',g),(':d',q.ravel())):
        while len(buf)%4: buf.append(0)
        lay[n+k]=[len(buf),int(arr.size),'H' if k==':g' else 'h']; buf+=arr.tobytes()
    names.append(n)
json.dump(dict(targets=names,layout=lay,quant=Qn),open(OUT+'/extra.json','w'),separators=(',',':')); gzip.open(OUT+'/extra.bin.gz','wb',9).write(bytes(buf))
ITEMS='''short01 short02 short03 short04 culturalibre_hair_05 cortu_short_messy_hair afro01 cortu_strawberry_cloud_hair cortu_shaggy_green_hair bob01 bob02 cortu_straight_bangs faydaen_hair_1 long01 ponytail01 braid01 toigo_blunt_bob
beard_goatee beard_short rehmanpolanski_beard_viking rehmanpolanski_moustache_viking
eyebrow001 eyebrow003 eyebrow006 eyebrow008 eyebrow010 eyebrow012 eyelashes01 low-poly teeth_front tongue01
rehmanpolanski_viking_tunic rehmanpolanski_viking_boots rehmanpolanski_viking_pants culturalibre_skull_helmet culturalibre_minotaur_horns donitz_monk_robe_hood toigo_harem_pants toigo_wool_pants toigo_basic_tucked_t-shirt'''.split()
info={}
def tex(name,size,q=82):
    f=f'{SRC}/textures/{name}'; im=Image.open(f); a=im.mode=='RGBA'
    im=im.resize((size,size),Image.LANCZOS) if im.size[0]>size else im
    o=os.path.splitext(name)[0]+'.webp'
    im.save(f'{OUT}/tex/{o}','WEBP',quality=q,method=6)
    arr=np.asarray(im.convert('RGBA')).astype(float)/255; lin=arr[...,:3]**2.2; w=(arr[...,3]>0.4).astype(float)
    avg=(lin*w[...,None]).sum((0,1))/max(1,w.sum()); info[o]=[round(float(x),4) for x in avg]
    return o
for it in ITEMS:
    j=json.load(open(f'{SRC}/items/{it}.json')); shutil.copy(f'{SRC}/items/{it}.bin.gz',f'{OUT}/items/{it}.bin.gz')
    if j.get('texture'): j['texture']=tex(j['texture'],512 if it.startswith(('eyebrow','eyelash','teeth','tongue')) else 1024)
    json.dump(j,open(f'{OUT}/items/{it}.json','w'),separators=(',',':'))
for r in 'african asian caucasian'.split():
    for g in 'male female'.split():
        for a in ('young','middleage','old'): tex(f'skin_{a}_{r}_{g}.jpg',1024,84)
for e in 'brown brownlight blue green grey ice deepblue lightblue'.split(): tex(f'eye_{e}.jpg',512)
json.dump(info,open(OUT+'/tex.json','w'),separators=(',',':'))
