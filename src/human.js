// 사람 몸 만들기: 유전자(g) → 실제 인체 메시(MakeHuman CC0) + 뼈대 + 옷 + 머리카락.
// 옷 맞춤 방식(.mhclo)과 압축 풀기는 ffunch/vrm-avatar-maker(MIT)의 avatar-core.js를 참고해 새로 썼다.
import * as THREE from 'three';
import { gunzipSync } from 'fflate';

const TYPED={f:Float32Array,I:Uint32Array,h:Int16Array,H:Uint16Array};
const view=(b,[o,c,k])=>new TYPED[k](b,o,c);
let BASE='./human/', VER='';
export const setBase=(b,v)=>{ BASE=b; VER=v?'?v='+v:''; };
async function get(url,n=3){ for(let i=1;;i++){ try{ const r=await fetch(BASE+url+VER); if(r.ok) return r; throw new Error(r.status+' '+url); }catch(e){ if(i>=n) throw e; await new Promise(r=>setTimeout(r,400*i)); } } }
export const getJSON=u=>get(u).then(r=>r.json());
export async function getBin(u){ const b=new Uint8Array(await (await get(u+'.gz')).arrayBuffer()); const o=b[0]===0x1f&&b[1]===0x8b?gunzipSync(b):b; return o.buffer.byteLength===o.byteLength?o.buffer:o.slice().buffer; }
function unplane(buf,layout){
  for(const [o,c,,flag] of Object.values(layout)){ if(flag!=='planes'&&flag!=='xyz') continue;
    const u=new Uint8Array(buf,o,c*2), k=u.slice();
    if(flag==='planes') for(let i=0;i<c;i++){ u[i*2]=k[i]; u[i*2+1]=k[c+i]; }
    else { const n=c/3; for(let a=0;a<3;a++) for(let i=0;i<n;i++){ const f=a*n+i,t=(i*3+a)*2; u[t]=k[f]; u[t+1]=k[c+f]; } } }
  return buf;
}
function sparse(buf,L,n){ const g=view(buf,L[n+':g']), idx=new Uint32Array(g.length); for(let i=0,v=-1;i<g.length;i++) idx[i]=v+=g[i]; return {idx,d:view(buf,L[n+':d'])}; }

export const H={ready:null,ok:false};
export function loadHuman(){
  if(H.ready) return H.ready;
  H.ready=(async()=>{
    const [bi,bb,mi,mb,oi,ob,xi,xb,fi,fb,rig,sb,tex]=await Promise.all([getJSON('base.json'),getBin('base.bin'),getJSON('macros.json'),getBin('macros.bin'),getJSON('modifiers.json'),getBin('modifiers.bin'),getJSON('extra.json'),getBin('extra.bin'),getJSON('faces.json'),getBin('faces.bin'),getJSON('rig.json'),getBin('skin.bin'),getJSON('tex.json')]);
    [[bb,bi],[mb,mi],[ob,oi],[xb,xi],[fb,fi],[sb,rig]].forEach(([b,i])=>unplane(b,i.layout));
    const T={}; const add=(b,i)=>Object.keys(i.layout).forEach(k=>{ if(k.endsWith(':g')) T[k.slice(0,-2)]=sparse(b,i.layout,k.slice(0,-2)); });
    add(mb,mi); add(ob,oi); add(xb,xi);
    const FT={}; Object.keys(fi.layout).forEach(k=>{ if(k.endsWith(':g')) FT[k.slice(0,-2)]=sparse(fb,fi.layout,k.slice(0,-2)); });
    Object.assign(H,{N:bi.vertexCount,quant:mi.quant,T,FT,rig,tex,rest:view(bb,bi.layout.positions),src:view(bb,bi.layout.source),uv:view(bb,bi.layout.uv),idx:view(bb,bi.layout.indices),
      joints:view(sb,rig.layout.joints),weights:view(sb,rig.layout.weights),bones:rig.bones,bi:Object.fromEntries(rig.bones.map((b,i)=>[b.name,i])),ok:true});
    return H;
  })();
  H.ready.catch(()=>{ H.ready=null; });
  return H.ready;
}

/* ---------- 유전자 → 모양 ---------- */
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), nz=p=>((p||5.5)-5.5)/4.5;
const RACE={eu:{caucasian:1},ea:{asian:1},sea:{asian:.82,african:.18},me:{caucasian:.82,asian:.08,african:.1},sa:{caucasian:.62,african:.22,asian:.16},la:{caucasian:.52,asian:.38,african:.1},af:{african:1},pi:{asian:.5,african:.38,caucasian:.12}};
export const skinRace=e=>e==='af'?'african':(e==='ea'||e==='sea'||e==='pi')?'asian':'caucasian';
function part(v){ return v<0.5?[['min',1-v*2],['average',v*2]]:[['average',2-v*2],['max',v*2-1]]; }
export function shapeOf(h){
  const g=h.g, p=g.p, F=g.sex==='f', S=[], sx=F?'female':'male', bulk=g.bulk||0;
  const race=RACE[g.eth]||RACE.eu; for(const r in race) S.push([`${r}-${sx}-young`,race[r]]);
  const pm=p.muscle||5, mu=F?cl(.28+.055*pm,.2,.84):cl(.1+.095*pm,.12,1)-(p.build>8&&pm<8?.18:0), over=F?0:cl((pm-7)*.07,0,.21)+cl(bulk*.075,0,.5);
  const we=cl(.5+nz(p.build)*(F?.34:.5),.05,1);
  for(const [a,wa] of part(mu)) for(const [b,wb] of part(we)) if(wa*wb>.005) S.push([`universal-${sx}-young-${a}muscle-${b}weight`,wa*wb]);
  const wx=we>.8?(we-.8)*2.6:we<.3?-(.3-we)*2.2:0; if(wx&&!bulk) S.push([`universal-${sx}-young-averagemuscle-${wx>0?'max':'min'}weight`,Math.abs(wx)],[`universal-${sx}-young-averagemuscle-averageweight`,-Math.abs(wx)]);
  // 이상적인 비율(넓은 어깨·긴 다리) + 역삼각형 상체
  const lean=1-cl((we-.72)/.28,0,1);
  S.push([`macrodetails/proportions/${sx}-young-${mu>.75?'max':'average'}muscle-averageweight-idealproportions`,((F?.5:.55)*lean+.06)*cl(mu*1.5,.2,1)]);
  if(!F){ S.push(['torso/torso-vshape-incr',.25*lean*cl(mu,.3,1)+bulk*.05],['torso/torso-muscle-pectoral-incr',.18*mu+bulk*.1],['torso/torso-muscle-dorsi-incr',bulk*.16]); if(we<.62) S.push(['stomach/stomach-tone-incr',cl(mu-.45,0,.55)]); }
  if(we>.85&&mu<.85) S.push(['stomach/stomach-pregnant-incr',(we-.85)*3.2],['neck/neck-double-incr',(we-.85)*3]);
  if(over>.01){ S.push([`universal-${sx}-young-maxmuscle-averageweight`,over],[`universal-${sx}-young-averagemuscle-averageweight`,-over]); }
  // 얼굴
  const two=(k,dn,up,q=1)=>{ const v=nz(p[k])*q; const l=v<0?dn:up; if(l&&Math.abs(v)>.02) [].concat(l).forEach(t=>S.push([t,Math.abs(v)])); };
  const lr=(t)=>[t.replace('/','/l-'),t.replace('/','/r-')], K=.62;
  two('faceW','head/head-scale-horiz-decr','head/head-scale-horiz-incr',K); two('faceLen','head/head-scale-vert-decr','head/head-scale-vert-incr',K*.8);
  two('jaw',['chin/chin-width-decr','chin/chin-triangle'],['chin/chin-width-incr','head/head-square'],.55);
  two('eyeSize',lr('eyes/eye-scale-decr'),lr('eyes/eye-scale-incr'),K*.9); two('eyeSpace',lr('eyes/eye-trans-in'),lr('eyes/eye-trans-out'),K*.7);
  two('eyeTilt',lr('eyes/eye-corner1-down'),lr('eyes/eye-corner1-up'),K); two('eyeHeight',lr('eyes/eye-trans-up'),lr('eyes/eye-trans-down'),K*.5);
  two('noseSize','nose/nose-volume-decr','nose/nose-volume-incr',.8); two('noseSize','nose/nose-scale-depth-decr','nose/nose-scale-depth-incr',.4);
  two('noseWidth','nose/nose-scale-horiz-decr','nose/nose-scale-horiz-incr',.65); two('noseHeight','nose/nose-scale-vert-incr','nose/nose-scale-vert-decr',.5);
  two('mouthW','mouth/mouth-scale-horiz-decr','mouth/mouth-scale-horiz-incr',.7); two('lip',['mouth/mouth-upperlip-volume-decr','mouth/mouth-lowerlip-volume-decr'],['mouth/mouth-upperlip-volume-incr','mouth/mouth-lowerlip-volume-incr'],.6);
  two('mouthHeight','mouth/mouth-trans-up','mouth/mouth-trans-down',.5); two('smile','mouth/mouth-angles-down','mouth/mouth-angles-up',.6);
  two('earSize',lr('ears/ear-scale-decr'),lr('ears/ear-scale-incr'),.8); two('browTilt','eyebrows/eyebrows-angle-down','eyebrows/eyebrows-angle-up',.8);
  if(!F) S.push(['eyebrows/eyebrows-angle-up',.25],['cheek/l-cheek-bones-incr',.35],['cheek/r-cheek-bones-incr',.35]);
  const age=g.age||30; if(age>42) S.push(['head/head-age-incr',cl((age-42)/40,0,1)],['mouth/mouth-laugh-lines-in',cl((age-42)/40,0,.8)],...lr('eyes/eye-bag-incr').map(t=>[t,cl((age-42)/45,0,.8)]));
  if(we<.35) S.push(['head/head-fat-decr',.5]); else if(we>.8) S.push(['head/head-fat-incr',(we-.8)*4]);
  // 표정
  const ex={angry:[['browDownLeft',.9],['browDownRight',.9],['mouthPressLeft',.4],['mouthPressRight',.4]],stern:[['browDownLeft',.55],['browDownRight',.55]],snarl:[['browDownLeft',1],['browDownRight',1],['ey_eh_uh_04',.55],['cheekSquintLeft',.7],['cheekSquintRight',.7]],smirk:[['mouthSmileLeft',.6],['browDownRight',.3]],grin:[['mouthSmileLeft',.7],['mouthSmileRight',.7],['cheekSquintLeft',.5],['cheekSquintRight',.5]],sad:[['browInnerUp',.6],['mouthFrownLeft',.7],['mouthFrownRight',.7]],calm:[]}[g.expr]||[['browDownLeft',.4],['browDownRight',.4]];
  return {S,ex,mu,we,F};
}
export function propOf(g){ const p=g.p, m=(p,lo,hi)=>lo*Math.pow(hi/lo,(p-1)/9);
  return {leg:m(p.legLen,.84,1.19),arm:p.armLen>=10?1.3:m(p.armLen,.86,1.16),head:m(p.headSize,.88,1.2),sh:m(p.shoulder,.88,1.16),neck:m(p.neck,.78,1.24)}; }

function morph(stack,face){
  const P=new Float32Array(H.rest);
  for(const [n,w] of stack){ const t=H.T[n]; if(!t||!w) continue; const s=w*H.quant, d=t.d; for(let i=0;i<t.idx.length;i++){ const v=t.idx[i]*3; P[v]+=d[i*3]*s; P[v+1]+=d[i*3+1]*s; P[v+2]+=d[i*3+2]*s; } }
  for(const [n,w] of face){ const t=H.FT[n]; if(!t) continue; const s=w*H.quant; for(let i=0;i<t.idx.length;i++){ const v=t.idx[i]*3; for(let k=0;k<3;k++) P[v+k]+=t.d[i*3+k]*s; } }
  return P;
}
const mean=(P,l)=>{ const o=[0,0,0]; l.forEach(i=>{ for(let k=0;k<3;k++) o[k]+=P[i*3+k]/l.length; }); return o; };
const jref=(P,r)=>r.cube?mean(P,H.rig.cubes[r.cube]):mean(P,r.mean);
/** 팔·다리·목 길이와 어깨너비를 뼈 기준으로 늘리고 줄인다 (피부가 자연스럽게 따라옴) */
function proportion(P,q){
  const B=H.bones, n=B.length, h=B.map(b=>jref(P,b.head)), t=B.map(b=>jref(P,b.tail)), nh=[], M=[];
  B.forEach((b,i)=>{
    const s=b.name, d=[0,1,2].map(k=>t[i][k]-h[i][k]), l=Math.hypot(...d)||1; let along=1, uni=1, sx=1;
    if(/^(thigh|calf)/.test(s)) along=q.leg; else if(/^(upperarm|lowerarm)/.test(s)) along=q.arm; else if(s==='neck_01') along=q.neck; else if(/^(head|eye_)/.test(s)) uni=q.head; else if(/^clavicle/.test(s)) along=q.sh; else if(s==='spine_03') sx=1+(q.sh-1)*.6; else if(s==='spine_02') sx=1+(q.sh-1)*.3;
    const u=d.map(x=>x/l), m=[]; for(let r=0;r<3;r++) for(let c=0;c<3;c++) m.push((r===c?uni:0)+(along-1)*u[r]*u[c]); m[0]*=sx; M.push(m);
    if(b.parent<0) nh.push(h[i].slice()); else { const pm=M[b.parent], v=[0,1,2].map(k=>h[i][k]-h[b.parent][k]); nh.push([0,1,2].map(r=>nh[b.parent][r]+pm[r*3]*v[0]+pm[r*3+1]*v[1]+pm[r*3+2]*v[2])); }
  });
  const J=H.joints, W=H.weights, O=new Float32Array(P.length);
  for(let v=0;v<H.N;v++){ const x=P[v*3],y=P[v*3+1],z=P[v*3+2]; let ox=0,oy=0,oz=0,ws=0;
    for(let k=0;k<4;k++){ const w=W[v*4+k]; if(!w) continue; const b=J[v*4+k], a=h[b], m=M[b], e=nh[b], dx=x-a[0],dy=y-a[1],dz=z-a[2]; ws+=w;
      ox+=w*(e[0]+m[0]*dx+m[1]*dy+m[2]*dz); oy+=w*(e[1]+m[3]*dx+m[4]*dy+m[5]*dz); oz+=w*(e[2]+m[6]*dx+m[7]*dy+m[8]*dz); }
    if(ws<.5){ O[v*3]=x; O[v*3+1]=y; O[v*3+2]=z; } else { O[v*3]=ox/ws; O[v*3+1]=oy/ws; O[v*3+2]=oz/ws; } }
  return {P:O,heads:nh};
}

/* ---------- 텍스처 ---------- */
const TL=new THREE.TextureLoader(), TC=new Map();
export function tex(name,srgb=true){ const k=name+srgb; if(TC.has(k)) return TC.get(k);
  const e={t:null,p:null}; e.p=new Promise((res,rej)=>{ e.t=TL.load(BASE+'tex/'+name+VER,t=>res(t),undefined,()=>rej(new Error('tex '+name))); });
  e.t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace; e.t.flipY=true; e.t.anisotropy=4; TC.set(k,e); e.p.catch(()=>TC.delete(k)); return e; }
const lin=h=>new THREE.Color(h);

/* ---------- 옷·머리카락 항목 ---------- */
const IC=new Map();
export function loadItem(id){ if(!IC.has(id)){ const p=(async()=>{ const [info,b]=await Promise.all([getJSON(`items/${id}.json`),getBin(`items/${id}.bin`)]); const L=info.layout; unplane(b,L);
    return {id,info,source:view(b,L.source),uv:view(b,L.uv),idx:view(b,L.indices),refs:view(b,L.refs),w:view(b,L.weights),off:view(b,L.offsets),hides:view(b,L.delete)}; })(); IC.set(id,p); p.catch(()=>IC.delete(id)); } return IC.get(id); }
function fitItem(it,P){ const sc=it.info.scale, ax=(a,k)=>sc[a]?Math.abs(P[sc[a][0]*3+k]-P[sc[a][1]*3+k])/sc[a][2]:1, s=[ax('x',0),ax('y',1),ax('z',2)], n=it.info.vertexCount, O=new Float32Array(n*3), r=it.refs,w=it.w,o=it.off;
  for(let i=0;i<n;i++) for(let k=0;k<3;k++) O[i*3+k]=w[i*3]*P[r[i*3]*3+k]+w[i*3+1]*P[r[i*3+1]*3+k]+w[i*3+2]*P[r[i*3+2]*3+k]+o[i*3+k]*s[k];
  return O; }
function itemSkin(it){ if(it.skin) return it.skin; const n=it.info.vertexCount, J=new Uint16Array(n*4), W=new Float32Array(n*4);
  for(let i=0;i<n;i++){ const m=new Map(); for(let k=0;k<3;k++){ const v=it.refs[i*3+k], w=Math.max(0,it.w[i*3+k]); for(let q=0;q<4;q++){ const x=H.weights[v*4+q]*w; if(x>0) m.set(H.joints[v*4+q],(m.get(H.joints[v*4+q])||0)+x); } }
    const l=[...m].sort((a,b)=>b[1]-a[1]).slice(0,4), s=l.reduce((a,x)=>a+x[1],0)||1; l.forEach(([j,x],q)=>{ J[i*4+q]=j; W[i*4+q]=x/s; }); }
  return it.skin={J,W}; }

/* ---------- 기하 ---------- */
export function geom(P,J,W,source,uv,idx,rest){
  const n=source.length, p=new Float32Array(n*3), j=new Uint16Array(n*4), w=new Float32Array(n*4), r=rest?new Float32Array(n*3):null;
  for(let i=0;i<n;i++){ const s=source[i]; for(let k=0;k<3;k++){ p[i*3+k]=P[s*3+k]; if(r) r[i*3+k]=rest[s*3+k]; } for(let k=0;k<4;k++){ j[i*4+k]=J[s*4+k]; w[i*4+k]=W[s*4+k]; } }
  const G=new THREE.BufferGeometry(); G.setAttribute('position',new THREE.BufferAttribute(p,3)); G.setAttribute('uv',new THREE.BufferAttribute(uv,2)); G.setAttribute('skinIndex',new THREE.BufferAttribute(j,4)); G.setAttribute('skinWeight',new THREE.BufferAttribute(w,4)); if(r) G.setAttribute('aRest',new THREE.BufferAttribute(r,3));
  // 법선: 이어진 원래 꼭짓점 기준으로 계산해 UV 솔기에 금이 안 가게
  const nv=P.length/3, NN=new Float32Array(nv*3); for(let i=0;i<idx.length;i+=3){ const a=source[idx[i]]*3,b=source[idx[i+1]]*3,c=source[idx[i+2]]*3; const ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2]; const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx; for(const q of [a,b,c]){ NN[q]+=x; NN[q+1]+=y; NN[q+2]+=z; } }
  const no=new Float32Array(n*3); for(let i=0;i<n;i++){ const s=source[i]*3, l=Math.hypot(NN[s],NN[s+1],NN[s+2])||1; no[i*3]=NN[s]/l; no[i*3+1]=NN[s+1]/l; no[i*3+2]=NN[s+2]/l; }
  G.setAttribute('normal',new THREE.BufferAttribute(no,3)); G.setIndex(new THREE.BufferAttribute(idx,1)); return G; }

/** 이웃 꼭짓점 표 (한 번만 만든다) */
function near(){ if(H.adj) return H.adj; const L=Array.from({length:H.N},()=>new Set()), s=H.src, ix=H.idx; for(let i=0;i<ix.length;i+=3){ const a=s[ix[i]],b=s[ix[i+1]],c=s[ix[i+2]]; L[a].add(b).add(c); L[b].add(a).add(c); L[c].add(a).add(b); } return H.adj=L.map(x=>[...x]); }
/** pick(x,y,z)로 고른 곳을 n번 매끈하게. 돌출된 살결이 옷에 배어 나오지 않게 할 때 쓴다. P를 직접 고치지 않고 새로 만든다 */
export function soften(P,pick,n){ const A=near(), O=new Float32Array(P), l=[]; for(const v of new Set(H.src)) if(pick(H.rest[v*3],H.rest[v*3+1],H.rest[v*3+2])) l.push(v); const T=new Float32Array(l.length*3); for(let q=0;q<n;q++){ l.forEach((v,i)=>{ const a=A[v]; for(let k=0;k<3;k++){ let m=0; for(const w of a) m+=O[w*3+k]; T[i*3+k]=O[v*3+k]*.35+m/a.length*.65; } }); l.forEach((v,i)=>{ O[v*3]=T[i*3]; O[v*3+1]=T[i*3+1]; O[v*3+2]=T[i*3+2]; }); } return O; }
/* 여자 가슴은 옷 입은 몸답게 둥글고 매끈하게. 기준 몸의 (x,y) 평면에서 넓은 붓(가우스 가중 1차 회귀)으로 앞면을 다시 칠한다.
   점 간격에 휘둘리지 않게 점마다 맡은 넓이로 무게를 준다. 살결·골·주름은 사라지고 큰 곡선만 남는다 */
let CH=null;
function chestMap(){ if(CH) return CH; const R=H.rest, s=H.src, ix=H.idx, ar=new Float32Array(H.N);
  for(let i=0;i<ix.length;i+=3){ const a=s[ix[i]]*3,b=s[ix[i+1]]*3,c=s[ix[i+2]]*3, t=Math.abs((R[b]-R[a])*(R[c+1]-R[a+1])-(R[c]-R[a])*(R[b+1]-R[a+1])); ar[a/3]+=t; ar[b/3]+=t; ar[c/3]+=t; }
  const V=[...new Set(s)].filter(v=>R[v*3+2]>.12&&Math.abs(R[v*3])<2&&R[v*3+1]>1.7&&R[v*3+1]<5.3), st=(a,b,x)=>{ const t=Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); }, S=.4, L=[];
  for(const v of V){ const x=R[v*3], y=R[v*3+1], z=R[v*3+2], k=st(1.72,1.3,Math.abs(x))*st(2.1,2.75,y)*st(5.2,4.2,y)*st(.2,.55,z); if(k<.004) continue;
    let w0=0,wx=0,wy=0,xx=0,xy=0,yy=0; const n=[]; for(const u of V){ const dx=R[u*3]-x, dy=R[u*3+1]-y, d=dx*dx+dy*dy; if(d>S*S*7) continue; const w=ar[u]*Math.exp(-d/(2*S*S)); if(w<1e-7) continue; n.push([u,w,dx,dy]); w0+=w; wx+=w*dx; wy+=w*dy; xx+=w*dx*dx; xy+=w*dx*dy; yy+=w*dy*dy; }
    // 1차 회귀의 상수항 = Σ c·P 가 되는 계수 c
    const A=xx*yy-xy*xy, B=xy*wy-wx*yy, C=wx*xy-xx*wy, D=w0*A+wx*B+wy*C; L.push([v,k,Int32Array.from(n,q=>q[0]),Float32Array.from(n,q=>q[1]*(A+B*q[2]+C*q[3])/D)]); }
  return CH=L; }
export function refit(P,times=1){ let O=P; for(let q=0;q<times;q++){ const Q=new Float32Array(O); for(const [v,k,n,c] of chestMap()){ let x=0,y=0,z=0; for(let i=0;i<n.length;i++){ const u=n[i]*3, w=c[i]; x+=O[u]*w; y+=O[u+1]*w; z+=O[u+2]*w; } Q[v*3]+=(x-O[v*3])*k; Q[v*3+1]+=(y-O[v*3+1])*k; Q[v*3+2]+=(z-O[v*3+2])*k; } O=Q; } return O; }
export const decent=(P,F)=>F?refit(P,2):P;
export { morph, proportion, fitItem, itemSkin, lin, jref, nz };
