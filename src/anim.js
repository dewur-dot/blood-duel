// 움직임: 실제 사람의 모션 캡처(CMU) + 맞았을 때 튕기는 스프링 + 손발을 목표에 정확히 닿게 하는 IK
import * as THREE from 'three';
import { getJSON, getBin } from './human.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), Q=()=>new THREE.Quaternion();
export const MO={ready:null};
export function loadMoves(){ return MO.ready||(MO.ready=(async()=>{ const [j,b]=await Promise.all([getJSON('moves.json'),getBin('moves.bin')]); MO.bones=j.bones; MO.par=j.parents; MO.fps=j.fps; MO.clips={}; for(const k in j.clips){ const c=j.clips[k]; MO.clips[k]=Object.assign({},c,{q:new Int16Array(b,c.q[0],c.q[1]),r:new Int16Array(b,c.r[0],c.r[1]),dur:(c.n-1)/j.fps}); } for(const k in MO.clips) smooth(MO.clips[k],SOFT[k]||(MO.clips[k].e?.75:1.3)); calm(); return MO; })()); }
// 촬영 기록에 섞인 잔떨림을 시간축으로 다듬는다 (숫자 = 앞뒤로 섞는 폭, 프레임)
const SOFT={guard:2.2,hurt:2.2,idle:3,limp:1.8,run:1};
function smooth(c,sg){ const n=c.n, R=Math.ceil(sg*2.5), w=[]; for(let i=-R;i<=R;i++) w.push(Math.exp(-i*i/(2*sg*sg))); const at=i=>c.loop?((i%(n-1))+(n-1))%(n-1):c.pp?(i=((i%(2*n-2))+2*n-2)%(2*n-2),i>n-1?2*n-2-i:i):Math.max(0,Math.min(n-1,i)); const q=new Float32Array(c.q.length), r=new Float32Array(c.r.length);
  for(let f=0;f<n;f++){ for(let b=0;b<NB;b++){ const o=(f*NB+b)*4; let x=0,y=0,z=0,v=0; for(let i=-R;i<=R;i++){ const p=(at(f+i)*NB+b)*4, d=c.q[o]*c.q[p]+c.q[o+1]*c.q[p+1]+c.q[o+2]*c.q[p+2]+c.q[o+3]*c.q[p+3], g=d<0?-w[i+R]:w[i+R]; x+=c.q[p]*g; y+=c.q[p+1]*g; z+=c.q[p+2]*g; v+=c.q[p+3]*g; } const l=Math.hypot(x,y,z,v)||1; q[o]=x/l; q[o+1]=y/l; q[o+2]=z/l; q[o+3]=v/l; } let W=0; for(let i=-R;i<=R;i++){ const p=at(f+i)*4; W+=w[i+R]; for(let a=0;a<4;a++) r[f*4+a]+=c.r[p+a]*w[i+R]; } for(let a=0;a<4;a++) r[f*4+a]/=W; }
  c.q=q; c.r=r; }
/** 가만히 선 자세: 서 있는 기록 전체의 평균 자세로 굳히고, 움직임은 숨쉬기만 (update 의 breathe) */
function calm(){ const c=MO.clips.idle, o=pose(), n=c.n; for(let b=0;b<NB;b++){ let x=0,y=0,z=0,v=0; for(let f=0;f<n;f++){ const p=(f*NB+b)*4, d=c.q[b*4]*c.q[p]+c.q[b*4+1]*c.q[p+1]+c.q[b*4+2]*c.q[p+2]+c.q[b*4+3]*c.q[p+3], g=d<0?-1:1; x+=c.q[p]*g; y+=c.q[p+1]*g; z+=c.q[p+2]*g; v+=c.q[p+3]*g; } o.q[b].set(x,y,z,v).normalize(); } for(let a=0;a<4;a++){ let r=0; for(let f=0;f<n;f++) r+=c.r[f*4+a]; o.r[a]=r/n/4000; } o.r[0]=o.r[2]=0; const up=(n,x)=>{ const q=o.q[MO.bones.indexOf(n)]; _a.setFromEuler(_e.set(x,0,0)); q.premultiply(_a); }; up('spine_01',-.03); up('spine_02',-.05); up('spine_03',-.05); up('neck_01',.05); up('head',.04); /* 구부정하지 않게 가슴을 편다 */ POSES.idle={_o:o}; delete MO.clips.idle; }
const NB=22, sm=t=>{ t=Math.max(0,Math.min(1,t)); return t*t*(3-2*t); };
const _a=Q(),_b=Q(),_c=Q(),_v=V(),_w=V(),_u=V(),_m=new THREE.Matrix4(), _e=new THREE.Euler();
/** 클립의 t초 자세를 out.q(NB개 쿼터니언)와 out.r(뿌리 위치, 다리 길이 단위)에 담는다 */
function sample(c,t,out){ let f; const n=c.n-1; f=t*MO.fps; if(c.loop){ f=((f%n)+n)%n; } else if(c.pp){ f=n*(1-Math.cos(Math.PI*f/n))/2; } else f=Math.max(0,Math.min(n,f));
  const i=Math.floor(f), k=f-i, j=Math.min(n,i+1); for(let b=0;b<NB;b++){ const x=(i*NB+b)*4,y=(j*NB+b)*4; _a.set(c.q[x],c.q[x+1],c.q[x+2],c.q[x+3]).normalize(); _b.set(c.q[y],c.q[y+1],c.q[y+2],c.q[y+3]).normalize(); out.q[b].slerpQuaternions(_a,_b,k); }
  for(let a=0;a<4;a++) out.r[a]=(c.r[i*4+a]*(1-k)+c.r[j*4+a]*k)/4000; return out; }
const pose=()=>({q:Array.from({length:NB},Q),r:[0,1.1,0,0]});
/** 손으로 짠 자세: 관절별 회전(도) [앞으로 숙임 x, 좌우 돌림 y, 옆 기울임 z]. 기준은 똑바로 선 자세 */
export const POSES={};
function eulerPose(d){ const o=pose(); MO.bones.forEach((n,i)=>{ const e=d[n]; if(e) o.q[i].setFromEuler(new THREE.Euler(e[0]*Math.PI/180,(e[1]||0)*Math.PI/180,(e[2]||0)*Math.PI/180,'YXZ')); else o.q[i].identity(); }); o.r=d.root||[0,1.1,0,0]; return o; }

export class Actor{
  constructor(f){ this.f=f; this.cur=pose(); this.from=pose(); this.out=pose(); this.clip=null; this.t=0; this.speed=1; this.fade=0; this.ft=1; this.base=V(); this.yaw=0; this.scale=1; this.spr={}; ['spine','neck','pelvis'].forEach(k=>this.spr[k]={p:V(),v:V()}); this.ik=[]; this.look=null; this.lookW=0; this.rootK=1; this.off=V(); this.offFrom=V(); this.y=0; this.lie=0; this.tremble=0; this.roll=0; this.slump=0;
    this.idx=MO.bones.map(n=>f.bone(n)); this.play('guard',{fade:0}); this.t=Math.random()*3; }
  play(name,o={}){ const c=typeof name==='string'?MO.clips[name]:null; const P=c?null:(typeof name==='string'?POSES[name]:name); if(!c&&!P) return; for(let i=0;i<NB;i++) this.from.q[i].copy(this.out.q[i]); for(let i=0;i<4;i++) this.from.r[i]=this.out.r[i]; this.offFrom.copy(this.off);
    this.clip=c; this.name=typeof name==='string'?name:'pose'; this.pose=P?(P._o||(P._o=eulerPose(P))):null; this.t=o.t||0; this.speed=o.speed??1; this.fade=o.fade??.18; this.ft=0; this.rootK=o.root??1; this.end=o.end; this.onEnd=o.onEnd||null; this.hold=o.hold; this.t0=o.t||0; return this; }
  hit(kind,power=1,side=0){ const s=this.spr, p=power; if(kind==='head'){ s.neck.v.x-=9*p; s.neck.v.y+=side*9*p; s.neck.v.z+=side*3*p; s.spine.v.x-=4*p; s.spine.v.y+=side*4*p; } else if(kind==='gut'){ s.spine.v.x+=9*p; s.neck.v.x+=5*p; s.pelvis.v.x-=2.5*p; } else if(kind==='leg'){ s.pelvis.v.z+=(side||1)*4*p; s.spine.v.z-=(side||1)*3*p; s.spine.v.x+=2*p; } else { s.spine.v.x-=5*p; s.spine.v.y+=side*7*p; s.neck.v.x-=5*p; } }
  update(dt){ const f=this.f, o=this.out;
    if(this.clip){ this.t+=dt*this.speed; sample(this.clip,this.t,this.cur); const lim=this.end??this.clip.dur; if(!this.clip.loop&&!this.clip.pp&&this.t>=lim){ if(this.end!=null) this.t=lim; const e=this.onEnd; if(e){ this.onEnd=null; e(); } } } else { this.t+=dt; for(let i=0;i<NB;i++) this.cur.q[i].copy(this.pose.q[i]); for(let i=0;i<4;i++) this.cur.r[i]=this.pose.r[i]; }
    this.ft+=dt; const w=this.fade>0?sm(this.ft/this.fade):1; for(let i=0;i<NB;i++) o.q[i].slerpQuaternions(this.from.q[i],this.cur.q[i],w); for(let i=0;i<4;i++) o.r[i]=this.from.r[i]+(this.cur.r[i]-this.from.r[i])*w;
    // 스프링
    for(const k in this.spr){ const s=this.spr[k], K=k==='neck'?170:130, D=k==='neck'?15:13; const n=Math.max(1,Math.ceil(dt/.008)), h=dt/n; for(let i=0;i<n;i++){ s.v.addScaledVector(s.p,-K*h).multiplyScalar(Math.exp(-D*h)); s.p.addScaledVector(s.v,h); } const m=k==='neck'?.75:.6; s.p.clampLength(0,m); }
    for(let i=0;i<NB;i++) this.idx[i].quaternion.copy(o.q[i]);
    const add=(n,s,g)=>{ const b=f.bone(n); _a.setFromEuler(new THREE.Euler(s.p.x*g,s.p.y*g,s.p.z*g)); b.quaternion.premultiply(_a); };
    add('spine_01',this.spr.spine,.35); add('spine_02',this.spr.spine,.35); add('spine_03',this.spr.spine,.35); add('neck_01',this.spr.neck,.5); add('head',this.spr.neck,.6); add('pelvis',this.spr.pelvis,.5);
    if(this.slump){ _a.setFromEuler(new THREE.Euler(this.slump*.35,0,0)); f.bone('spine_02').quaternion.premultiply(_a); f.bone('neck_01').quaternion.premultiply(_a); }
    // 숨쉬기: 들숨은 조금 빠르고 날숨은 길게. 가슴이 부풀고 어깨가 살짝 오르내릴 뿐, 다른 곳은 움직이지 않는다
    { this.bp=(this.bp||0)+dt*(this.breath||(this.name==='idle'?1.5:2.2)); const s0=Math.sin(this.bp+.35*Math.sin(this.bp)), br=s0*(this.name==='idle'?.017:.012*(this.breathA||1)); const tw=(n,x,z)=>{ _a.setFromEuler(_e.set(x,0,z||0)); f.bone(n).quaternion.premultiply(_a); }; tw('spine_02',-br*.5); tw('spine_03',-br); tw('neck_01',br*1.1); tw('clavicle_l',0,br*1.5); tw('clavicle_r',0,-br*1.5); tw('upperarm_l',br*.6,-br*1.3); tw('upperarm_r',br*.6,br*1.3); }
    if(this.tremble){ const q=this.tremble; _a.setFromEuler(new THREE.Euler(Math.sin(performance.now()/23)*.03*q,Math.sin(performance.now()/31)*.03*q,0)); f.bone('spine_01').quaternion.premultiply(_a); }
    // 뿌리: 위치와 바닥 붙이기
    const L=f.leg, pel=f.bone('pelvis'), rt=f.bones[0]; this.off.set(o.r[0]*L*this.rootK,0,o.r[2]*L*this.rootK);
    const R=rt.userData.rest; rt.position.copy(R); const pr=pel.userData.rest; pel.position.set(pr.x,pr.y,pr.z);
    f.root.position.copy(this.base); f.root.rotation.set(0,this.yaw,0); f.root.scale.setScalar(this.scale); f.body.position.set(0,0,0);
    f.root.updateMatrixWorld(true); const s=this.scale/f.H; // 월드/뼈 단위
    let lo=1e9; const inv=1/s; const by=this.base.y; for(const n of (this.lowSet||LOW)){ const b=f.bone(n), y=(b.matrixWorld.elements[13]-by)*inv, r=f.radius[n]??RAD[n]??.5; if(y-r<lo) lo=y-r; }
    rt.position.y=R.y-lo+(o.r[3]||0)*L+this.y; rt.position.x=R.x+this.off.x; rt.position.z=R.z+this.off.z; rt.updateMatrixWorld(true);
    // 상대를 바라보기
    if(this.look&&this.lookW>0){ const hd=f.bone('head'); hd.getWorldPosition(_v); _w.copy(this.look).sub(_v); f.root.worldToLocal(_u.copy(this.look)); hd.parent.getWorldQuaternion(_a).invert(); _w.applyQuaternion(_a); const y=Math.atan2(_w.x,_w.z), p=-Math.atan2(_w.y,Math.hypot(_w.x,_w.z)); _b.setFromEuler(new THREE.Euler(Math.max(-.5,Math.min(.55,p)),Math.max(-1,Math.min(1,y)),0,'YXZ')); hd.quaternion.slerp(_b,this.lookW*.8); hd.updateMatrixWorld(true); }
    // 손으로 짠 자세는 두 발을 땅에 붙인다
    if(this.pose&&PLANT.has(this.name)&&this.ft>.02) for(const q of ['l','r']){ if(f.stump.leg[q==='r'?0:1]) continue; const b=f.bone('foot_'+q), p=b.getWorldPosition(V()), g=this.base.y+(f.radius['foot_'+q]??f.radius.foot_l)*s; if(p.y>g+.004*this.scale){ p.y=g; this.solve({chain:['thigh_'+q,'calf_'+q,'foot_'+q],target:p,w:Math.min(1,this.ft/.12)}); } }
    for(const k of this.ik) if(k.w>0) this.solve(k);
  }
  /** 두 마디 IK: chain=[위뼈,아래뼈,끝뼈], 끝뼈가 target에 닿게 */
  solve(k){ const f=this.f,[A,B,C]=k.chain.map(n=>f.bone(n)); const a=A.getWorldPosition(V()), b=B.getWorldPosition(V()), c=C.getWorldPosition(V()); const l1=a.distanceTo(b), l2=b.distanceTo(c), t=c.clone().lerp(k.target,k.w), d=t.clone().sub(a); const D=Math.max(Math.abs(l1-l2)*1.01,Math.min((l1+l2)*.998,d.length())); d.normalize();
    const ab=b.clone().sub(a), pole=ab.clone().addScaledVector(d,-ab.dot(d)); if(pole.lengthSq()<1e-8) pole.set(0,-1,0).addScaledVector(d,d.y); pole.normalize(); const ca=(l1*l1+D*D-l2*l2)/(2*l1*D), sa=Math.sqrt(Math.max(0,1-ca*ca)); const nb=a.clone().addScaledVector(d,l1*ca).addScaledVector(pole,l1*sa), nc=a.clone().addScaledVector(d,D);
    const rot=(X,from,to)=>{ _a.setFromUnitVectors(from.normalize(),to.normalize()); X.getWorldQuaternion(_b); _b.premultiply(_a); X.parent.getWorldQuaternion(_c).invert(); X.quaternion.copy(_c.multiply(_b)); X.updateMatrixWorld(true); };
    rot(A,b.clone().sub(a),nb.clone().sub(a)); const b2=B.getWorldPosition(V()), c2=C.getWorldPosition(V()); rot(B,c2.sub(b2),nc.clone().sub(b2)); }
  wpos(n,o=V()){ return this.f.bone(n).getWorldPosition(o); }
}
const PLANT=new Set(['grab','butt0','butt1','ram0','ram1','fold','reel','drag','groin','dive']);
const LOW=['foot_l','foot_r','ball_l','ball_r','pelvis','spine_03','head','calf_l','calf_r','hand_l','hand_r','lowerarm_l','lowerarm_r'];
const RAD={foot_r:.7,ball_r:.35,calf_l:.45,calf_r:.45,hand_l:.25,hand_r:.25,lowerarm_l:.35,lowerarm_r:.35};
/** 접촉 순간(초)에 끝뼈가 몸 기준 어디에 있는지 미리 계산 (다가설 거리 재기) */
export function reachAt(actor,name,end){ const c=MO.clips[name], f=actor.f, P=pose(); sample(c,c.c,P); const sv=actor.idx.map(b=>b.quaternion.clone()); actor.idx.forEach((b,i)=>b.quaternion.copy(P.q[i])); let bone=f.bone(end||c.e), m=new THREE.Matrix4(); const ch=[]; for(let b=bone;b&&b!==f.body;b=b.parent) ch.unshift(b); m.identity(); for(const b of ch){ const p=b===f.bones[0]?V(P.r[0]*f.leg,0,P.r[2]*f.leg):b.userData.rest; m.multiply(_m.compose(p,b.quaternion,V(1,1,1))); } actor.idx.forEach((b,i)=>b.quaternion.copy(sv[i])); const e=m.elements; return V(e[12],e[13],e[14]).multiplyScalar(actor.scale/f.H); }
export { sample, pose, eulerPose, sm };
