// 명예의 전당 1·2·3위: 왕좌에 앉은 모습을 한 장면으로 그려 그림 한 장으로 돌려준다 (화면에서 다시 그리지 않으니 깜박이지 않는다)
import * as THREE from 'three';
import { loadHuman } from './human.js';
import { buildFighter } from './fighter.js';
import { loadMoves, Actor, POSES, pose, MO } from './anim.js';
import { envMap } from './env.js';
import { mesh, iron, wood, weapon } from './gear.js';
import { tmat } from './tiles.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), D=Math.PI/180;
const MET=['#e0a83a','#b9c3cc','#b8703a'], CLO=['#7d1712','#23354f','#3d4a26'];
const SEAT=.285; // 앉는 자리 높이 (전사 키 1 기준)
function sit(i,F){ const o=pose(), id=POSES.idle._o; o.q.forEach((q,k)=>q.copy(id.q[k])); const S=(n,x,y=0,z=0)=>o.q[MO.bones.indexOf(n)].setFromEuler(new THREE.Euler(x*D,y*D,z*D,'YXZ')); const w=F?1:15;
  S('pelvis',-7); S('spine_01',2); S('spine_02',4); S('spine_03',4,[0,5,-5][i]); S('neck_01',3); S('head',2,[0,7,-7][i],[0,-2,2][i]); S('thigh_l',-80,w); S('thigh_r',-80,-w); S('calf_l',86); S('calf_r',86); S('foot_l',1); S('foot_r',1); o.r=[0,1,0,0]; return {_o:o}; }
function throne(i){ const g=new THREE.Group(), m=iron(MET[i],.3), w=wood(['#4a2a16','#3c2a1e','#4b3019'][i]), w2=wood('#2a180d'), c=new THREE.MeshStandardMaterial({color:CLO[i],roughness:.92}), fur=tmat('fur',['#5b4634','#6d655c','#4c3a28'][i],{rough:1,bump:3}); const box=(x,y,z,p,mt,r)=>g.add(mesh(new THREE.BoxGeometry(x,y,z),mt,p,r)), top=[1.12,1.0,.96][i];
  box(.46,.05,.27,[0,SEAT-.035,-.085],w); box(.42,SEAT-.06,.22,[0,(SEAT-.06)/2,-.09],w2); box(.47,.03,.30,[0,.015,-.08],w); box(.40,.018,.25,[0,SEAT-.003,-.082],fur); box(.45,.014,.012,[0,SEAT-.036,.052],m); box(.44,.01,.01,[0,.034,.07],m);
  // 등받이: 뾰족한 아치
  const s=new THREE.Shape(); s.moveTo(-.2,SEAT-.05); s.lineTo(-.2,top-.2); s.quadraticCurveTo(-.17,top-.05,0,top); s.quadraticCurveTo(.17,top-.05,.2,top-.2); s.lineTo(.2,SEAT-.05); const bk=(k,d,z,mt)=>{ const q=new THREE.Shape(s.getPoints(18).map(p=>new THREE.Vector2(p.x*k,SEAT+(p.y-SEAT)*(k+(1-k)*.45)))); g.add(mesh(new THREE.ExtrudeGeometry(q,{depth:d,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),mt,[0,0,z])); }; bk(1.06,.022,-.236,m); bk(1,.034,-.226,w); bk(.76,.012,-.19,c);
  [-1,1].forEach(q=>{ const x=q*.222; g.add(mesh(new THREE.CylinderGeometry(.021,.027,top-.1,12),w,[x,(top-.1)/2,-.2])); [.12,SEAT+.12,top-.2].forEach(y=>g.add(mesh(new THREE.TorusGeometry(.026,.007,8,18),m,[x,y,-.2],[Math.PI/2,0,0]))); 
    // 기둥 끝: 안으로 말린 용머리 장식
    const cv=new THREE.CatmullRomCurve3([V(x,top-.11,-.2),V(x+q*.012,top-.05,-.2),V(x+q*.045,top-.01,-.185),V(x+q*.08,top-.03,-.165),V(x+q*.07,top-.068,-.155),V(x+q*.045,top-.055,-.155)]); g.add(mesh(new THREE.TubeGeometry(cv,26,.015,9),m)); g.add(mesh(new THREE.SphereGeometry(.018,12,10),m,[x+q*.045,top-.055,-.155]));
    // 팔걸이
    const ay=SEAT+.155; box(.052,.03,.33,[q*.226,ay,-.045],w); g.add(mesh(new THREE.CylinderGeometry(.03,.03,.056,18),w,[q*.226,ay-.004,.12],[0,0,Math.PI/2])); g.add(mesh(new THREE.CylinderGeometry(.018,.018,.06,16),m,[q*.226,ay-.004,.12],[0,0,Math.PI/2])); box(.036,.19,.036,[q*.226,SEAT+.055,.03],w2); [.1,.0,-.1].forEach(z=>g.add(mesh(new THREE.SphereGeometry(.008,8,6),m,[q*.253,ay,z]))); });
  if(i===0){ g.add(mesh(new THREE.CylinderGeometry(.062,.062,.018,28),w,[0,top-.035,-.172],[Math.PI/2,0,0])); g.add(mesh(new THREE.TorusGeometry(.062,.009,8,30),m,[0,top-.035,-.168])); g.add(mesh(new THREE.SphereGeometry(.022,16,10),m,[0,top-.035,-.166])); }
  return g; }
export async function thrones(st,list,W,H){
  await Promise.all([loadHuman(),loadMoves()]); st.init(); const r=st.r, s=new THREE.Scene(); s.environment=st.s.environment; s.environmentIntensity=.5; const gone=[];
  const k=new THREE.DirectionalLight('#ffe3bd',3); k.position.set(-1.6,3,2.6); k.castShadow=true; k.shadow.mapSize.setScalar(2048); Object.assign(k.shadow.camera,{left:-1.3,right:1.3,top:1.6,bottom:-.6,near:.1,far:8}); k.shadow.bias=-.0006; k.shadow.normalBias=.008; k.shadow.radius=3; const a=new THREE.DirectionalLight('#ff8a3c',2.2); a.position.set(2.4,1.6,-1.6); const b=new THREE.DirectionalLight('#ff9a50',1.6); b.position.set(-2.6,1.4,-1.4); s.add(k,a,b,new THREE.HemisphereLight('#d8c6ae','#4a3020',.9));
  const X=[0,-.62,.62], Y=[.2,.1,.03], Z=[.1,-.04,-.04], st1=tmat('leather','#6b625a',{rough:1,bump:3}), dais=(x,y,z,w,d)=>{ s.add(mesh(new THREE.BoxGeometry(w,y+.25,d),st1,[x,(y-.25)/2,z])); };
  for(let i=0;i<3;i++){ dais(X[i],Y[i],Z[i]+.1,.6,.84); if(i===0) dais(0,Y[0]*.5,Z[0]+.24,.6,.84); const t=throne(i); t.position.set(X[i],Y[i],Z[i]); s.add(t); }
  for(let i=0;i<Math.min(3,list.length);i++){ const {h,vis,dead}=list[i]; try{ const f=await buildFighter(h,{q:'high',vis,sit:1,fist:.45}); gone.push(f); const A=new Actor(f); A.lookW=0; A.scale=1; if(dead){ f.u.uPale.value=.8; f.u.uDirt.value=.5; }
      const P=sit(i,f.F); A.base.set(X[i],Y[i],Z[i]); A.play(P,{fade:0}); A.update(.001); const py=A.wpos('pelvis').y-Y[i]-.058, pz=A.wpos('pelvis').z-Z[i]; A.y=0; A.base.set(X[i],Y[i]+SEAT-py,Z[i]-.075-pz); // 엉덩이를 자리에, 등을 등받이에
      const ay=Y[i]+SEAT+.2; ['l','r'].forEach((q,n)=>{ if(f.stump.arm[q==='r'?0:1]) return; const sg=q==='l'?1:-1; A.ik.push({chain:['upperarm_'+q,'lowerarm_'+q,'hand_'+q],target:V(X[i]+sg*.222,ay,Z[i]+.055),w:1}); }); A.play(P,{fade:0}); A.update(.001); A.update(.001);
      ['l','r'].forEach(q=>{ if(f.stump.arm[q==='r'?0:1]) return; const at=n=>V(...f.heads[f.boneIndex(n+'_'+q)]), hd=at('hand'), I=at('index_01'), K=at('pinky_01'), fw=I.clone().add(K).multiplyScalar(.5).sub(hd).normalize(), ac=I.clone().sub(K); ac.addScaledVector(fw,-ac.dot(fw)).normalize(); const B=(x,y)=>new THREE.Matrix4().makeBasis(x,y,V().crossVectors(x,y)), sg=q==='l'?-1:1, F=V(0,-.3,1).normalize(), from=B(fw,ac), to=B(F,V(sg,0,0)); const qw=new THREE.Quaternion().setFromRotationMatrix(to.multiply(from.invert())), b=f.bone('hand_'+q), pq=b.parent.getWorldQuaternion(new THREE.Quaternion()).invert(); b.quaternion.copy(pq.multiply(qw)); b.updateMatrixWorld(true); }); // 손바닥을 팔걸이에 얹는다
      const lo=Math.min(...['foot_l','foot_r'].map(n=>A.wpos(n).y))-f.radius.foot_l/f.H; if(lo>Y[i]+.03){ const fz=(A.wpos('foot_l').z+A.wpos('foot_r').z)/2; s.add(mesh(new THREE.BoxGeometry(.3,lo-Y[i],.24),wood('#3a2415'),[X[i],(lo+Y[i])/2,fz+.05])); } // 다리가 짧으면 발받침
      const wk=h.weapon&&h.weapon.kind; if(f.wpn){ f.wpn.visible=false; const w=weapon(wk), bb=new THREE.Box3().setFromObject(w), c=.055, g=new THREE.Group(); w.scale.setScalar(c); w.position.y=-bb.min.y*c; if(wk==='sword'){ w.rotation.x=Math.PI; w.position.y=bb.max.y*c; } g.add(w); const q=i===1?-1:1; g.position.set(X[i]+q*.272,Y[i],Z[i]+.2); g.rotation.set(-.13,-Math.PI/2+q*.35,0,'YXZ'); if(i===0) g.position.z+=.02; s.add(g); }
      s.add(f.root); }catch(e){ console.warn('왕좌 그리기 실패',e); } }
  const c=new THREE.PerspectiveCamera(17,W/H,.1,30), tall=1.62, wide=2.08, d=Math.max(tall,wide/(W/H))/2/Math.tan(17*Math.PI/360); c.position.set(0,1.02,d); c.lookAt(0,.62,0);
  r.setSize(W,H,false); st.W=st.Hh=0; r.render(s,c); const cv=document.createElement('canvas'); cv.width=W; cv.height=H; cv.getContext('2d').drawImage(r.domElement,0,0);
  s.traverse(o=>{ if(o.isMesh&&!gone.some(f=>f.meshes.includes(o))) o.geometry.dispose(); }); gone.forEach(f=>f.dispose()); k.shadow.map&&k.shadow.map.dispose(); return cv; }
