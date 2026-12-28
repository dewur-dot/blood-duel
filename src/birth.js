// 탄생: 돌처럼 굳은 몸이 한 부위씩 이리저리 바뀌다가 '팡' 하고 정해지는 과정
import { buildFighter, shapeKey, applyShape } from './fighter.js';
import { loadHuman } from './human.js';
import { loadMoves, Actor } from './anim.js';
const rest=()=>new Promise(r=>setTimeout(r,12)), sm=t=>t*t*(3-2*t);
const SPIN=.15, HOLD=.38; // 한 번 바뀌는 시간, 정해진 뒤 보여주는 시간 (초)
/** 미리 준비: 무거운 계산은 전부 여기서 조금씩 나눠 한다. d={h, g0, steps:[{name,cam,geo,cands:[{g,txt}],fin:{g,txt}}], hairs:[h,h]} */
export async function prepBirth(d,studio){
  await Promise.all([loadHuman(),loadMoves()]); await rest(); const mk=async h=>{ const f=await buildFighter(h,{q:'high',vis:{}}); await rest(); const a=new Actor(f); a.scale=1; a.lookW=0; a.play('idle',{fade:0}); return a; };
  const B=new Birth(d); B.a=await mk(d.h); for(const h of d.hairs) B.hair.push(await mk(h));
  const f=B.a.f; B.k0=shapeKey(f,d.g0); await rest(); for(const s of d.steps){ if(!s.geo) continue; for(const c of [...s.cands,s.fin]){ c.k=shapeKey(f,c.g); await rest(); } }
  d.steps.forEach(s=>s.cands.concat(s.fin).forEach(c=>{ if(c.g.eyeColor&&s.eye) c.tex=f.eyeTex(c.g.eyeColor).t; }));
  if(studio&&!studio.paused){ B.reset(); studio.warm(B); await rest(); B.hair.forEach(a=>studio.warm({actor:a,zoom:1})); }
  B.reset(); return B; }
export class Birth{
  constructor(d){ this.d=d; this.hair=[]; this.zoom=0; this.zt=0; this.h=.8; this.ht=.8; this.kick=0; this.i=-1; this.done=false; }
  get actor(){ return this.show||this.a; }
  reset(){ const f=this.a.f, u=f.u; this.fin={tint:u.uTint.value.clone(),scalp:u.uScalp.value,stub:u.uStub.value,tat:u.uTat.value,scar:u.uScar.value,eye:f.meshes.find(m=>m.userData.it&&m.userData.it.id==='low-poly')}; if(this.saved) this.fin=this.saved; else { this.saved=this.fin; this.fin.eyeMap=this.fin.eye&&this.fin.eye.material.map; } this.ka=this.kb=this.k0; this.t=1; applyShape(f,this.k0,this.k0,1); u.uTat.value=0; u.uScar.value=0; u.uScalp.value=0; u.uStub.value=0; u.uPale.value=1; u.uTint.value.setRGB(.95,.95,.97); this.hairOn(false); f.stumps.forEach(s=>this.stump(s,false)); }
  hairOn(v){ const f=this.a.f; f.meshes.forEach(m=>{ if(m.userData.tag==='hair') m.visible=v; }); f.extra.visible=v; }
  stump(s,on){ s.b.scale.setScalar(on?.001:1); s.add.forEach(m=>m.visible=on); }
  play(cb){ this.cb=cb; this.run=true; this.wait=.5; }
  to(c){ const f=this.a.f, u=f.u, s=this.s; if(c.k){ this.ka=this.kb; this.kb=c.k; this.t=0; } if(s.skin){ u.uPale.value=0; this.tf=u.uTint.value.clone(); this.tt=f.tintOf(c.g.skin); this.tk=0; } if(c.tex&&this.fin.eye) this.fin.eye.material.map=c.tex; if(s.tall) this.ht=c.tall; }
  next(){ this.i++; const s=this.s=this.d.steps[this.i]; if(!s){ this.end(); return; } this.j=0; this.zt=s.cam; this.cb.step(this.i,s); this.lead=Math.abs(this.zoom-this.zt)>.3?.34:.05; this.c=null; }
  lock(){ const f=this.a.f, u=f.u, s=this.s, F=this.fin; this.show=null; if(s.skin) this.tt=F.tint; if(s.key==='body') u.uTat.value=F.tat; if(s.key==='face') u.uScar.value=F.scar; if(s.key==='arm') f.stumps.forEach(x=>x.arm&&this.stump(x,true)); if(s.key==='leg') f.stumps.forEach(x=>!x.arm&&this.stump(x,true)); if(s.eye&&F.eye) F.eye.material.map=F.eyeMap; if(s.hair){ this.hairOn(true); u.uScalp.value=F.scalp; u.uStub.value=F.stub; } this.kick=1; this.hold=HOLD; this.cb.lock(this.i,s); }
  end(){ this.run=false; this.done=true; const u=this.a.f.u; u.uTint.value.copy(this.fin.tint); this.zt=0; this.ht=1; this.cb.done(); }
  finish(){ // 바로 보기: 마지막 모습으로 건너뜀
    const f=this.a.f,u=f.u,F=this.fin, l=this.d.steps.filter(s=>s.geo).pop(); this.show=null; this.tk=1; this.tt=null; applyShape(f,l.fin.k,l.fin.k,1); this.ka=this.kb=l.fin.k; this.t=1; u.uPale.value=0; u.uTint.value.copy(F.tint); u.uTat.value=F.tat; u.uScar.value=F.scar; u.uScalp.value=F.scalp; u.uStub.value=F.stub; if(F.eye) F.eye.material.map=F.eyeMap; this.hairOn(true); f.stumps.forEach(s=>this.stump(s,true)); this.run=false; this.done=true; this.zt=0; this.ht=1; this.h=1; }
  tick(dt){ this.zoom+=(this.zt-this.zoom)*(1-Math.exp(-dt*6)); this.h+=(this.ht-this.h)*(1-Math.exp(-dt*9)); this.kick=Math.max(0,this.kick-dt*3.2);
    if(this.t<1){ this.t=Math.min(1,this.t+dt/SPIN); applyShape(this.a.f,this.ka,this.kb,sm(this.t)); }
    if(this.tt&&this.tk<1){ this.tk=Math.min(1,this.tk+dt/SPIN); this.a.f.u.uTint.value.lerpColors(this.tf,this.tt,this.tk); }
    if(!this.run) return; if(this.wait>0){ this.wait-=dt; if(this.wait<=0) this.next(); return; }
    if(this.lead>0){ this.lead-=dt; if(this.lead<=0) this.nextC=0; return; }
    if(this.hold>0){ this.hold-=dt; if(this.hold<=0) this.next(); return; }
    this.nextC-=dt; if(this.nextC>0) return; const s=this.s; if(this.last){ this.last=false; this.lock(); return; }
    const c=this.j<s.cands.length?s.cands[this.j]:s.fin; if(s.hair&&c!==s.fin&&this.hair.length){ this.show=this.hair[this.j%this.hair.length]; } else this.to(c); this.cb.spin(c.txt,c===s.fin); this.last=c===s.fin; this.j++; this.nextC=s.hair&&c===s.fin?.01:SPIN+(this.last?0:.05); }
  dispose(keep){ this.hair.forEach(a=>a.f.dispose()); this.hair=[]; if(!keep) this.a.f.dispose(); }
}
