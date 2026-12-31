// 탄생: 룬 제단 위, 속불이 비치는 돌덩이가 사람 꼴로 요동친다. 아직 안 정해진 부위는 한꺼번에 마구 뒤섞이고, 망치가 떨어질 때마다 한 부위씩 굳는다
import * as THREE from 'three';
import { buildFighter, shapeKey, applyShape } from './fighter.js';
import { loadHuman } from './human.js';
import { loadMoves, Actor } from './anim.js';
import { Ritual, stoneMat } from './ritual.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), rest=()=>new Promise(r=>setTimeout(r,12)), sm=t=>{ t=Math.max(0,Math.min(1,t)); return t*t*(3-2*t); }, L=(a,b,k)=>a+(b-a)*k;
// 뒤섞이는 박자(초): 빠르게 돌다가 점점 느려지며 멈춘다
const FAST=[.065,.065,.07,.08,.1,.13,.19], SHORT=[.065,.07,.09,.125,.18], HAIR=[.1,.1,.13,.17,.24];
// 부위마다 카메라가 다르게 파고든다. h=화면에 담는 높이, y=바라보는 높이(키 비율) 또는 머리에서의 차이, a=옆으로 도는 각도(시작→끝), c=카메라 높낮이, k=정해진 뒤 머무는 시간
const CAM={ intro:{h:2.5,y:.5,a:[-.9,-.3],c:-.28}, body:{h:1.62,y:.55,a:[.75,.15],c:-.2,k:.5}, arm:{h:1.12,y:.7,a:[-.85,-.35],c:-.08,k:.46}, leg:{h:1.18,y:.33,a:[.75,.3],c:-.2,k:.46}, tall:{h:1.95,y:.56,a:[.1,-.15],c:-.42,k:.52}, skin:{h:1.06,y:.74,a:[-.5,-.1],c:.02,k:.62},
  face:{h:.47,hd:-.01,a:[.55,.2],c:.0,k:.4}, eye:{h:.27,hd:.035,a:[.12,-.05],c:.0,k:.4}, nose:{h:.3,hd:.015,a:[1.0,.72],c:-.02,k:.36}, mouth:{h:.27,hd:-.03,a:[-.42,-.2],c:-.015,k:.36}, ear:{h:.4,hd:.01,a:[-1.0,-1.25],c:.0,k:.36}, hair:{h:.72,hd:.0,a:[-.9,.5],c:.05,k:.62},
  rise:{h:2.3,y:.52,a:[.5,-.2],c:-.1}, boom:{h:1.5,y:.56,a:[-.12,.12],c:-.36}, end:{h:1.72,y:.53,a:[.12,.3],c:-.2} };
/** 미리 준비: 무거운 계산은 전부 여기서 조금씩 나눠 한다. d={h, g0, steps:[{key,name,geo,cands:[{g,txt,tall}],fin}], hairs:[h,h], gold} */
export async function prepBirth(d,studio){
  await Promise.all([loadHuman(),loadMoves()]); await rest(); const mk=async h=>{ const f=await buildFighter(h,{q:'high',vis:{}}); await rest(); const a=new Actor(f); a.scale=1; a.lookW=0; a.play('idle',{fade:0}); return a; };
  const B=new Birth(d); B.a=await mk(d.h); for(const h of d.hairs) B.hair.push(await mk(h));
  const f=B.a.f; B.k0=shapeKey(f,d.g0); await rest(); for(const s of d.steps){ if(d.rush&&d.rush()&&s.cands.length>2) s.cands.length=2; if(s.geo) for(const c of [...s.cands,s.fin]){ c.k=shapeKey(f,c.g); await rest(); } }
  d.steps.forEach(s=>s.cands.concat(s.fin).forEach(c=>{ if(c.g.eyeColor) c.tex=f.eyeTex(c.g.eyeColor).t; }));
  if(studio&&!studio.paused){ B.open(studio); B.reset(); studio.warm(B); await rest(); B.flesh(true); studio.warm(B); await rest(); for(const a of B.hair){ B.show=a; studio.warm(B); await rest(); } B.show=null; }
  B.reset(); return B; }
export class Birth{
  constructor(d){ this.d=d; this.own=true; this.hair=[]; this.i=-1; this.done=false; this.h=.9; this.ht=.9; this.cam=new THREE.PerspectiveCamera(32,1,.03,40); this.sh=0; this.pun=0; this.drag=0; this.ct=0; this.shot=CAM.intro; this.look=V(0,.5,0); this.H=2.5; this.A=-.9; this.Cy=-.28; this.shift=.09; this.shiftT=.09; this.calm=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches); this.now=0; this.q=[]; }
  get actor(){ return this.show||this.a; }
  open(st){ st.init(); this.rit=new Ritual(st.s.environment,{gold:this.d.gold}); this.stone=stoneMat(); }
  get F(){ return this.fin; }
  reset(){ const f=this.a.f, u=f.u; if(!this.fin){ const eye=f.meshes.find(m=>m.userData.it&&m.userData.it.id==='low-poly'); this.fin={tint:u.uTint.value.clone(),scalp:u.uScalp.value,stub:u.uStub.value,tat:u.uTat.value,scar:u.uScar.value,eye,eyeMap:eye&&eye.material.map,skin:f.skin.material}; this.cloth=f.meshes.filter(m=>m!==f.skin&&m!==eye&&m.userData.tag!=='hair'&&m.material.color).map(m=>({m,c:m.material.color.clone(),lash:!!m.userData.it&&/lash|brow|teeth/.test(m.userData.it.id)})); }
    this.ka=this.kb=this.k0; this.t=1; applyShape(f,this.k0,this.k0,1); u.uTat.value=0; u.uScar.value=0; u.uScalp.value=0; u.uStub.value=0; u.uPale.value=0; this.hairOn(false); f.stumps.forEach(s=>this.stump(s,false)); this.flesh(false); }
  flesh(v){ const f=this.a.f, F=this.fin; this.isFlesh=v; f.skin.material=v||!this.stone?F.skin:this.stone; this.cloth.forEach(o=>{ if(o.lash) o.m.visible=v; else if(v) o.m.material.color.copy(o.c); else o.m.material.color.copy(o.c).multiplyScalar(.4).lerp(new THREE.Color('#211a16'),.5); }); if(F.eye) F.eye.material.color.set(v?'#ffffff':'#14100e'); }
  hairOn(v){ const f=this.a.f; f.meshes.forEach(m=>{ if(m.userData.tag==='hair') m.visible=v; }); f.extra.visible=v; }
  stump(s,on){ s.b.scale.setScalar(on?.001:1); s.add.forEach(m=>m.visible=on); }
  after(t,f){ this.q.push({t:this.now+t,f}); }
  play(cb){ this.cb=cb; this.run=true; const r=this.rit; r.heatT=.45; this.go('intro'); this.a.slump=.55; this.after(.5,()=>{ this.shake(.5); r.wave(); cb.fx('crack'); }); this.after(.95,()=>{ this.shake(.7); r.wave(.012,1.2); r.sparks(V(0,.1,.1),24,.7); cb.fx('crack'); }); this.after(1.25,()=>this.next()); }
  go(n){ this.shot=CAM[n]; this.ct=0; }
  shake(k){ if(!this.calm) this.sh=Math.max(this.sh,k); }
  at(){ const a=this.actor, k=this.s&&this.s.key; if(k==='arm') return a.wpos('lowerarm_l').lerp(a.wpos('lowerarm_r'),Math.random()<.5?0:1); if(k==='leg') return a.wpos('calf_l').lerp(a.wpos('calf_r'),.5); if(CAM[k]&&CAM[k].hd!=null) return a.wpos('head').add(V(0,CAM[k].hd,.06)); return a.wpos('spine_03'); }
  to(c,dt){ const f=this.a.f, u=f.u; if(c.k){ this.ka=this.kb; this.kb=c.k; if(dt>.12){ this.t=0; this.td=Math.min(.1,dt*.5); } else { this.t=1; applyShape(f,c.k,c.k,1); } } if(this.isFlesh&&!this.skinSet) u.uTint.value.copy(f.tintOf(c.g.skin)); if(c.tex&&this.fin.eye&&!this.eyeSet) this.fin.eye.material.map=c.tex; if(!this.tallSet&&c.tall){ this.ht=c.tall; if(dt<.12) this.h=L(this.h,c.tall,.75); } }
  next(){ this.i++; const s=this.s=this.d.steps[this.i], r=this.rit; if(!s){ this.finale(); return; } this.go(s.key); this.beat=s.hair?HAIR:s.geo&&CAM[s.key].hd!=null?SHORT:FAST; this.j=0; this.cb.step(this.i,s); r.heatT=.45+this.i*.035; r.spinV=.25+this.i*.05; this.stone.userData.u.uPart.value=this.i;
    if(s.skin){ // 돌 껍데기가 터지고 살이 드러난다
      r.shards(this.a,90,1.05); this.flesh(true); r.burst(this.a.wpos('spine_03'),2.2,1.25); r.sparks(this.a.wpos('spine_02'),90,1.5,.4); r.wave(.012,1.5); r.wave(.6,.75,1); this.shake(1.5); this.a.slump=0; this.a.hit('chest',1.6,.6); this.a.u; this.cb.fx('shatter'); this.nc=.34; } else this.nc=.14; this.st='spin'; }
  lock(){ const f=this.a.f, u=f.u, s=this.s, F=this.fin, r=this.rit, k=s.key; this.show=null; if(k==='skin'){ this.skinSet=true; u.uTint.value.copy(F.tint); u.uTat.value=F.tat; } if(k==='tall') this.tallSet=true; if(k==='face') u.uScar.value=F.scar; if(k==='arm') f.stumps.forEach(x=>x.arm&&this.stump(x,true)); if(k==='leg') f.stumps.forEach(x=>!x.arm&&this.stump(x,true)); if(k==='eye'){ this.eyeSet=true; if(F.eye) F.eye.material.map=F.eyeMap; } if(s.hair){ this.hairOn(true); u.uScalp.value=F.scalp; u.uStub.value=F.stub; }
    const p=this.at(), z=CAM[k].h; r.rune(this.i); r.burst(p,z*.9,1); r.sparks(p,z<.6?34:52,z<.6?.42:1,.25,z<.6?.42:1); r.wave(.012,k==='tall'?1.5:1); if(k==='tall') r.wave(.012,.7); this.pun=1; this.shake(z<.6?.35:1); this.stone.userData.u.uHot.value=1.6; this.a.hit(z<.6?'head':k==='leg'?'leg':'chest',z<.6?.16:.7,this.i%2?.5:-.5); this.st='hold'; this.nc=CAM[k].k; this.cb.lock(this.i,s); }
  /** 마무리: 룬이 돌고 → 벼락 → 포효 → 이름 */
  finale(){ const r=this.rit; this.s=null; this.st='fin'; this.go('rise'); r.heatT=1.25; r.up=2.6; r.beamT=.5; r.liftT=1; this.cb.fx('rise'); this.shiftT=.04; const D=2.15; for(let i=0;i<7;i++) this.after(.25+i*.27,()=>{ r.wave(.012,.5+i*.12); this.shake(.12+i*.07); r.spinV=1+i*1.1; }); this.after(D-.5,()=>{ this.a.slump=.9; this.a.play('hurt',{fade:.4,speed:.5}); });
    this.after(D,()=>{ this.go('boom'); this.H*=.8; r.strike(); r.shards(this.a,60,1.5); r.wave(.012,1.9); r.wave(.6,1.1,1); r.blow=1; r.sparks(V(0,.08,0),150,2,.9); r.burst(V(0,.6,.1),3.2,1.4); this.shake(2.4); this.a.slump=0; this.a.hit('chest',1.2); this.cb.fx('boom'); this.hero(); });
    this.after(D+.22,()=>{ r.strike(R1(),-.7); }); this.after(D+.5,()=>{ this.cb.fx('roar'); this.shake(.8); r.wave(.8,.9,1); }); this.after(D+1.0,()=>{ r.heatT=.8; r.up=1.2; r.spinV=.35; r.beamT=.26; }); this.after(D+1.75,()=>{ this.go('end'); this.st='end'; this.cb.done(); }); }
  /** 이름 한 글자가 박힐 때 */
  hammer(k=1){ const r=this.rit; r.wave(.012,.8*k); r.sparks(V(0,.02,.5),34,1.1*k,.5); r.flash=Math.max(r.flash,.12); this.shake(.75*k); this.pun=.7; }
  finish(){ // 바로 보기: 마지막 모습으로 건너뜀
    const f=this.a.f,u=f.u,F=this.fin, l=this.d.steps.filter(s=>s.geo).pop(), skip=this.st!=='end', r=this.rit; this.q=[]; this.show=null; if(l.fin.k){ applyShape(f,l.fin.k,l.fin.k,1); this.ka=this.kb=l.fin.k; } this.t=1; this.flesh(true); u.uTint.value.copy(F.tint); u.uTat.value=F.tat; u.uScar.value=F.scar; u.uScalp.value=F.scalp; u.uStub.value=F.stub; if(F.eye) F.eye.material.map=F.eyeMap; this.hairOn(true); f.stumps.forEach(s=>this.stump(s,true)); this.run=false; this.done=true; this.ht=1; this.st='end'; this.go('end'); this.shiftT=.17; if(r){ r.heatT=.75; r.up=1; r.spinV=.3; r.beamT=.26; r.blow=1; r.runes.forEach(m=>m.userData.on=1); if(skip){ this.h=1; this.a.slump=0; this.hero(); this.after(3.4,()=>this.a.play('idle',{fade:.9})); r.strike(); r.wave(.012,1.7); r.sparks(V(0,.08,0),120,1.8,.8); r.shards(this.a,60,1.3); this.shake(1.8); this.H=2; this.A=.1; } else { this.hammer(1.3); this.after(1.8,()=>this.a.play('idle',{fade:.9})); } } }
  /** 두 팔을 벌려 포효하고 허리에 손을 얹는다 */
  hero(){ this.a.play('cheer',{fade:.2,t:.12,speed:.62,end:1.32}); }
  tick(dt){ this.now+=dt; for(let i=0;i<this.q.length;i++) if(this.q[i].t<=this.now){ const f=this.q[i].f; this.q.splice(i--,1); f(); }
    if(this.st==='fin'||this.st==='end') this.ht=1; this.h+=(this.ht-this.h)*(1-Math.exp(-dt*13)); if(this.t<1){ this.t=Math.min(1,this.t+dt/this.td); applyShape(this.a.f,this.ka,this.kb,sm(this.t)); }
    const w=this.stone&&this.stone.userData.u; if(w){ w.uT.value=this.now; w.uHot.value+=((this.st==='spin'?.75:0)-w.uHot.value)*(1-Math.exp(-dt*5)); w.uHeat.value=.35+.25*Math.sin(this.now*2.1)+(this.i<0?.5*Math.min(1,this.now):.35); }
    if(this.run&&(this.st==='spin'||this.st==='hold')){ this.nc-=dt; if(this.nc<=0){ if(this.st==='hold') this.next(); else { const s=this.s, n=this.beat.length; if(this.j>n) this.lock(); else { const last=this.j===n, c=last?s.fin:s.cands[(this.j+(this.j/s.cands.length|0))%s.cands.length], b=last?.17:this.beat[this.j]; if(s.hair){ if(!last&&this.hair.length) this.show=this.hair[this.j%this.hair.length]; else this.show=null; if(last){ this.j++; this.lock(); return; } } else this.to(c,b); if(!s.hair&&this.j%2===0) this.a.hit('chest',.12,this.j%4?1:-1); this.cb.spin(c,this.j,last); this.j++; this.nc=b; } } } }
    this.sh=Math.max(0,this.sh-dt*3.4*Math.max(.35,this.sh)); this.pun=Math.max(0,this.pun-dt*4.5); this.ct+=dt; this.rit&&this.rit.update(dt); }
  render(ren,w,h){ const c=this.cam, a=this.actor, r=this.rit, S=this.shot, dt=Math.min(.1,this.now-(this.ln||0)); this.ln=this.now; const e=S===CAM.boom?11:S.hd!=null?7.5:5, k=1-Math.exp(-dt*e), p=1-Math.exp(-this.ct*.9), sc=a.scale;
    if(a.f.root.parent!==r.s){ [this.a,...this.hair].forEach(x=>{ if(x.f.root.parent===r.s) r.s.remove(x.f.root); }); r.s.add(a.f.root); }
    const tgt=S.hd!=null?a.wpos('head').add(V(0,(S.hd+.03)*sc,.02*sc)):V(0,S.y*(S===CAM.tall?1:sc),0); if(S.hd!=null) tgt.y=Math.max(.1,tgt.y); this.look.lerp(tgt,k); this.H=L(this.H,S.h*(S.hd!=null?sc:1),k); this.A=L(this.A,L(S.a[0],S.a[1],p),k); this.Cy=L(this.Cy,S.c*(S.hd!=null?sc:1),k); const sT=S.hd!=null?.03:this.shiftT; r.near=L(r.near||0,S.hd!=null?1:S===CAM.skin?.5:0,k); r.clear(this.A+this.drag); this.shift+=(sT-this.shift)*(1-Math.exp(-dt*4)); c.aspect=w/h; const wide=S.hd!=null?.6:.5, D=this.H/2/Math.tan(c.fov*Math.PI/360)*Math.max(1,wide/c.aspect)*(1-.07*this.pun*this.pun), yaw=this.A+this.drag, n=this.now*37, q=this.sh*this.sh*.012*Math.min(1.6,D);
    c.position.set(this.look.x+Math.sin(yaw)*D,Math.max(.045,this.look.y+this.Cy*Math.min(1,D/2.6)),this.look.z+Math.cos(yaw)*D); c.position.x+=Math.sin(n)*q; c.position.y+=Math.sin(n*1.31+1)*q; c.lookAt(this.look.x+Math.sin(n*.9)*q*.5,this.look.y+Math.cos(n*1.1)*q*.5,this.look.z); c.rotateZ(Math.sin(n*.7)*q*.6); c.setViewOffset(w,h,0,Math.round(this.shift*h),w,h); c.updateProjectionMatrix(); r.beam.forEach(m=>m.rotation.y=yaw); r.size(h,c.fov); ren.render(r.s,c); }
  /** 화면을 떠날 때 제단을 치운다 (전사는 남긴다) */
  close(){ if(!this.rit) return; const r=this.rit; [this.a,...this.hair].forEach(x=>{ if(x.f.root.parent===r.s) r.s.remove(x.f.root); }); r.dispose(); this.stone.dispose(); this.rit=null; }
  dispose(keep){ this.hair.forEach(a=>{ a.f.root.removeFromParent(); a.f.dispose(); }); this.hair=[]; if(!keep){ if(this.fin) this.a.f.skin.material=this.fin.skin; this.a.f.dispose(); this.close(); } }
}
const R1=()=>(Math.random()<.5?-1:1)*(.45+Math.random()*.3);
