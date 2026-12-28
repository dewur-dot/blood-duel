// 조명 + 금속에 비치는 하늘(환경맵)
import * as THREE from 'three';
export function envMap(renderer,{sky='#8fa3b8',hor='#e8b98a',gnd='#2a1d14',sun=3}={}){
  const s=new THREE.Scene(), g=new THREE.SphereGeometry(10,24,16), c=[], p=g.attributes.position, a=new THREE.Color(sky),b=new THREE.Color(hor),d=new THREE.Color(gnd);
  for(let i=0;i<p.count;i++){ const y=p.getY(i)/10, q=y>0?b.clone().lerp(a,Math.pow(y,.5)):b.clone().multiplyScalar(.6).lerp(d,Math.min(1,-y*4)); c.push(q.r,q.g,q.b); }
  g.setAttribute('color',new THREE.Float32BufferAttribute(c,3)); s.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));
  const l=new THREE.Mesh(new THREE.SphereGeometry(1.6,12,8),new THREE.MeshBasicMaterial({color:new THREE.Color('#ffe2b8').multiplyScalar(sun*4)})); l.position.set(-5,6,5); s.add(l);
  const r=new THREE.Mesh(new THREE.BoxGeometry(.6,6,3),new THREE.MeshBasicMaterial({color:new THREE.Color('#9fc0e8').multiplyScalar(sun)})); r.position.set(8,2,-3); s.add(r);
  const pm=new THREE.PMREMGenerator(renderer), t=pm.fromScene(s,.03).texture; pm.dispose(); return t; }
