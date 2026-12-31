// 전사 한 명을 통째로 조립: 피부·얼굴·머리카락·수염·옷·갑옷·무기
import * as THREE from 'three';
import { H, loadHuman, shapeOf, propOf, morph, proportion, tex, loadItem, fitItem, itemSkin, geom, skinRace, soften, decent, refit } from './human.js';
import { weapon, helmet, hat, mesh, iron, wood, hide } from './gear.js';
import { tile, tmat } from './tiles.js';

const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const SKINT=['#F6DCCB','#EFC9AE','#E5B48F','#D79F76','#C48560','#A96B47','#8A5336','#5E3624','#46291C','#362117'];
const hash=s=>{ let h=2166136261; for(const c of String(s)){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return (h>>>0)/4294967296; };

/* ---------- 재질 ---------- */
export const NOISE=`float h3(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.55+vn(p*2.1)*.3+vn(p*4.3)*.15;}
float scalpD(vec3 r){float hl=r.z>.95?mix(7.62,7.98,smoothstep(.95,1.3,r.z)):r.z>.62?mix(6.95,7.62,smoothstep(.62,.95,r.z)):r.z>.1?mix(7.32,6.95,smoothstep(.45,.62,r.z)):mix(6.45,7.32,smoothstep(-.12,.1,r.z));return r.y-hl;}`;
/** 피부: 피부색 맞춤 + 속옷 + 두피(짧게 깎은 머리) + 까칠한 수염 + 문신 + 흉터 + 피·흙 */
function skinMat(g,u,q){
  const m=new THREE.MeshPhysicalMaterial({map:u.map,roughness:.56,metalness:0,sheen:.35,sheenRoughness:.55,sheenColor:new THREE.Color('#ff9a7a').multiplyScalar(.35),specularIntensity:.55});
  if(q!=='low'){ m.bumpMap=u.map; m.bumpScale=2.2; }
  m.onBeforeCompile=s=>{ Object.assign(s.uniforms,u.u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aRest;varying vec3 vR;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=aRest;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vR;uniform vec3 uTint,uUw,uHair;uniform float uFem,uScalp,uScalpMode,uStub,uTat,uScar,uBlood,uBloodF,uDirt,uWet,uBrkA,uBrkB,uPale;uniform sampler2D uBeard;float gCloth=0.,gBl=0.;\n${NOISE}`)
    .replace('#include <map_fragment>',`#include <map_fragment>
      diffuseColor.rgb*=uTint; vec3 r=vR; float ax=abs(r.x); float n1=fbm(r*3.1), n2=fbm(r*9.);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.1,.86,.8),smoothstep(.55,.85,n1)*.35);
      // 두피
      float sd=scalpD(r); float ear=step(.755,ax)*step(6.75,r.y)*step(r.y,7.55); float sc=smoothstep(-.03,.06,sd+(n2-.5)*.12)*(1.-ear)*step(6.3,r.y);
      if(uScalpMode>.5&&uScalpMode<1.5) sc*=1.-smoothstep(7.35,7.65,r.y+(n2-.5)*.2); if(uScalpMode>1.5&&uScalpMode<2.5) sc*=mix(.45,1.,step(ax,.42)); if(uScalpMode>2.5) sc*=1.-smoothstep(-.3,.25,r.z);
      diffuseColor.rgb=mix(diffuseColor.rgb,uHair*(.75+.5*h3(floor(r*70.))),sc*uScalp);
      // 수염 그림자
      if(uStub>0.){ float b=texture2D(uBeard,vMapUv).r; diffuseColor.rgb=mix(diffuseColor.rgb,uHair*(.8+.4*h3(floor(r*90.))),smoothstep(.15,.75,b)*uStub); }
      // 문신
      if(uTat>.5&&r.y<6.1){ float t=0.; if(uTat<1.5){ float d=abs(sin(r.y*7.+sin(r.z*5.)*1.3)); t=step(1.75,ax)*step(3.6,r.y)*step(d,.33);} else if(uTat<2.5){ vec2 q=r.xy-vec2(.62*sign(r.x),4.1); float a=atan(q.y,q.x),l=length(q); t=step(.1,r.z)*step(l,.75)*step(abs(sin(a*3.+l*13.)),.38);} else { float d=min(abs(fract(r.y*1.1+ax*.8)-.5),abs(fract(r.y*1.1-ax*.8)-.5)); t=step(r.z,.35)*step(2.2,r.y)*step(r.y,5.3)*step(ax,1.35)*step(d,.07);} diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.16,.22,.32),t*.82); }
      // 흉터
      if(uScar>.5){ float e=abs((r.x-.33)*.9+(r.y-7.2)*.35+(n2-.5)*.05); float f=smoothstep(.045,.0,e)*step(6.75,r.y)*step(r.y,7.75)*step(.6,r.z); float c=smoothstep(.06,0.,abs(r.x*.7+(r.y-3.6)*.6+.2+(n2-.5)*.12))*step(2.6,r.y)*step(r.y,4.6)*step(.4,r.z); f=max(f,c*.8); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.26,.2)*(.4+length(uTint)*.35),f*.75); }
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33)))*vec3(.92,.98,1.),uPale);
      if(uBrkA>.5||uBrkB>.5){ float side=step(0.,r.x); float a=uBrkA>.5?1.:0.; }
      // 흙
      float dm=smoothstep(.62-uDirt*.4,.95-uDirt*.4,fbm(r*vec3(2.2,1.7,2.2)+7.)+smoothstep(-2.,-8.,r.y)*.25)*uDirt; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.085,.05),dm*.75);
      // 피: 얼굴에서 흘러내려 가슴까지
      float run=fbm(vec3(r.x*5.,r.y*.9,r.z*3.)+3.), sp=fbm(r*6.+11.); float face=smoothstep(5.9,6.9,r.y)*smoothstep(.2,.8,r.z)*smoothstep(8.1,7.4,r.y); float body=smoothstep(.0,.6,r.z)*smoothstep(1.2,5.2,r.y)*step(r.y,6.2);
      gBl=max(smoothstep(.70-uBloodF*.42,.76-uBloodF*.42,run)*face*step(.02,uBloodF),smoothstep(.80-uBlood*.42,.86-uBlood*.42,max(run*body*1.04,sp*.9*mix(.66,1.,smoothstep(.44,.62,fbm(r*.8+23.))))))*step(.02,uBlood+uBloodF); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.006,.004)*(.7+.6*sp),gBl*.93);
      // 속옷
      float wl=uFem>.5?.92+.12*sin(ax*1.5):1.32+.05*sin(ax*2.), ll=uFem>.5?-.15+ax*.62:-1.15-.12*sin(r.z*2.); gCloth=smoothstep(ll-.012,ll+.012,r.y)*smoothstep(wl+.012,wl-.012,r.y)*step(ax,2.4);
      if(uFem>.5){ float bt=4.32-ax*.1, bb=3.02; float br=smoothstep(bb-.012,bb+.012,r.y)*smoothstep(bt+.012,bt-.012,r.y)*step(ax,1.62); gCloth=max(gCloth,br); }
      float band=gCloth*step(wl-.22,r.y)*step(r.y,2.); vec3 uc=uUw*(.82+.3*vn(r*vec3(46.,46.,46.)))*(1.+band*.35); diffuseColor.rgb=mix(diffuseColor.rgb,uc,gCloth);`)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.32,uWet*.7);roughnessFactor=mix(roughnessFactor,.18,gBl);roughnessFactor=mix(roughnessFactor,.92,gCloth);')
    // 피부 안에서 번지는 붉은 빛(그림자 경계)
    .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
      { float a=1.-gCloth; reflectedLight.directDiffuse*=mix(vec3(1.),vec3(1.06,.98,.95),a); float l=clamp(dot(reflectedLight.directDiffuse,vec3(.4)),0.,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.20,.045,.02)*a*exp(-l*16.)*.55*smoothstep(.02,.3,dot(diffuseColor.rgb,vec3(.33))); }`); };
  m.customProgramCacheKey=()=>'skin4'; return m;
}
/** 머리카락·수염·눈썹: 원래 그림의 밝기만 남기고 원하는 색으로 */
function hairMat(texName,col,o={}){
  const t=tex(texName), a=H.tex[texName]||[.1,.1,.1], L=.3*a[0]+.59*a[1]+.11*a[2];
  const m=new THREE.MeshStandardMaterial({map:t.t,alphaTest:o.cut??.42,side:THREE.DoubleSide,roughness:o.rough??.5,metalness:0}); if(o.blend){ m.alphaTest=.06; m.transparent=true; m.depthWrite=false; }
  const c=new THREE.Color(col); m.userData.p=t.p;
  m.onBeforeCompile=s=>{ s.uniforms.uH={value:c}; s.uniforms.uL={value:Math.sqrt(Math.max(.002,L))}; s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uH;uniform float uL;').replace('#include <map_fragment>',`#include <map_fragment>\n{ float l=sqrt(max(0.,dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))))/uL; diffuseColor.rgb=(uH+.004)*clamp(.35+.65*l*l,.15,2.3); }`); };
  m.customProgramCacheKey=()=>'hair2'; return m;
}
const HAIR={ m:{1:['short02','short01','short03'],2:['culturalibre_hair_05','cortu_short_messy_hair'],3:['long01','faydaen_hair_1'],4:['braid01'],5:['short04'],6:['short04'],8:['ponytail01'],9:['long01'],13:['short04'],14:['long01'],15:['ponytail01'],19:['afro01','cortu_strawberry_cloud_hair'],20:['cortu_shaggy_green_hair','faydaen_hair_1']},
  f:{1:['bob02','short04'],2:['bob01','toigo_blunt_bob','bob02'],3:['long01','cortu_straight_bangs','faydaen_hair_1'],4:['braid01'],5:['ponytail01'],6:['short01'],8:['ponytail01'],9:['long01'],14:['long01'],15:['ponytail01'],18:['braid01'],19:['afro01','cortu_strawberry_cloud_hair'],20:['cortu_shaggy_green_hair','faydaen_hair_1']} };
const SLICK=[5,8,10,11,12,13,14,17,18]; // 뒤로 바짝 넘긴 머리
const BROW=['eyebrow006','eyebrow001','eyebrow003','eyebrow010','eyebrow008'];
const EYE={'#3A2415':'brown','#6A4420':'brown','#8A6A2F':'brownlight','#4E6E3E':'green','#4A7AA8':'blue','#7F8B94':'grey','#2A1A10':'brown'};

/** 쉬는 자세 좌표 r로 경계를 잘라 내는 재질. cond: GLSL 조건(참이면 버림). n=잔털 무늬 값 */
function cut(m,cond,more=''){ const old=m.onBeforeCompile; m.onBeforeCompile=(s,r)=>{ if(old) old.call(m,s,r); s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aRest;varying vec3 vR;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=aRest;'); s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vR;'+NOISE).replace('#include <map_fragment>',`#include <map_fragment>\n{ vec3 r=vR; float ax=abs(r.x), n=vn(r*vec3(24.,7.,24.))-.5; if(${cond}) discard; }`+more); }; const k0=m.customProgramCacheKey?m.customProgramCacheKey():''; m.customProgramCacheKey=()=>'cut'+cond+more+k0; return m; }

// 껍데기 꼭짓점: 살 위로 t만큼. soft가 있으면 바탕을 매끈하게 다듬되 살보다 안쪽으로 들어가지 않게 민다
function puff(P,N,S,o){ const rest=H.rest, O=new Float32Array(P.length), B=o.soft?(o.fit?refit(soften(P,o.pick,o.soft)):soften(P,o.pick,o.soft)):P; for(const v of S){ const i=v*3, k=typeof o.t==='function'?o.t(rest[i],rest[i+1],rest[i+2]):o.t; let d=0; if(o.soft){ d=(B[i]-P[i])*N[i]+(B[i+1]-P[i+1])*N[i+1]+(B[i+2]-P[i+2])*N[i+2]; } const e=k+Math.max(0,-d); for(let q=0;q<3;q++) O[i+q]=B[i+q]+N[i+q]*e; } return O; }
/* 몸 표면을 살짝 부풀린 껍데기 (바지·갑옷·가죽끈 등). pick(rest,점번호)로 덮을 곳을 고르고, 무늬가 늘어나지 않게 둘레 방향으로 새 UV를 만든다 */
function shell(P,N,o){
  const rest=H.rest, src=H.src, ix=H.idx, on=new Map(), S=[], I=[], uv=[]; const J=H.joints,W=H.weights;
  const keep=new Uint8Array(H.N); for(let i=0;i<src.length;i++){ const v=src[i]; if(!keep[v]) keep[v]=o.pick(rest[v*3],rest[v*3+1],rest[v*3+2])?2:1; }
  for(let i=0;i<ix.length;i+=3){ const t=[src[ix[i]],src[ix[i+1]],src[ix[i+2]]]; if(t.some(v=>keep[v]!==2)) continue; t.forEach(v=>{ if(!on.has(v)){ on.set(v,S.length); S.push(v); } I.push(on.get(v)); }); }
  const O=puff(P,N,S,o);
  const ts=o.tile||1; S.forEach(v=>{ const x=rest[v*3],y=rest[v*3+1],z=rest[v*3+2], ax=Math.abs(x); let a,b;
    if(ax>1.72&&y>1.2){ const t=((ax-1.68)*1.45+(5.25-y)*1.76)/2.28, px=ax-1.68-t*.636, py=5.25-y-t*.772; a=Math.atan2(z-.13,px*.77-py*.64); a=Math.abs(a)*.62; b=t; }   // 팔
    else if(y<.1){ const c=1.1+(.49-y)*.118; a=Math.abs(Math.atan2(ax-c,z-.2))*.95; b=y; }  // 다리
    else { a=Math.abs(Math.atan2(x,z-.3))*1.45; b=y; }
    uv.push(a*ts,b*ts); });
  const G=geom(O,J,W,Uint32Array.from(S),new Float32Array(uv),Uint32Array.from(I),rest); G.userData.sh={o,S:Uint32Array.from(S),I:Uint32Array.from(I)}; return G;
}
/** 경계를 부호 거리로 잘라 매끈하게 마감하고, 가장자리 안쪽에 박음질한 단을 그린다 */
function hem(m,d){ return cut(m,'false',`{ vec3 r=vR; float ax=abs(r.x), d=${d}; if(d>0.) discard; float w=fwidth(d)+.004; diffuseColor.rgb*=mix(1.,.62,smoothstep(-.115-w,-.115,d)*(1.-smoothstep(-.1,-.1+w,d)))*mix(1.,.8,smoothstep(-.03-w,-.03,d)); }`); }
/** 골반 둘레를 재서 만드는 짧은 치마폭. 허벅지를 따라 움직인다 */
const SKN=48,SKR=9;
function skirtPos(P){ const R=H.rest, V=[...new Set(H.src)], my=(a,b)=>{ let s=0,n=0; for(const v of V) if(R[v*3+1]>a&&R[v*3+1]<b&&Math.abs(R[v*3])<2.2){ s+=P[v*3+1]; n++; } return s/n; };
  const yT=my(1.38,1.62), yB=my(-2.0,-1.7), O=new Float32Array((SKN+1)*SKR*3), hp=V.filter(v=>Math.abs(R[v*3])<2.35&&R[v*3+1]<2&&R[v*3+1]>-2.2); let cz=0; hp.forEach(v=>cz+=P[v*3+2]/hp.length);
  const prev=new Float32Array(SKN+1);
  for(let j=0;j<SKR;j++){ const u=j/(SKR-1), y=yT+(yB-yT)*u, band=hp.filter(v=>Math.abs(P[v*3+1]-y)<.34), rr=[];
    for(let i=0;i<=SKN;i++){ const a=i/SKN*6.28318, dx=Math.sin(a), dz=Math.cos(a); let r=0; for(const v of band){ const x=P[v*3],z=P[v*3+2]-cz; const d=(x*dx+z*dz)-.55*Math.abs(x*dz-z*dx); if(d>r) r=d; } rr.push(r); }
    for(let i=0;i<=SKN;i++){ let r=0; for(let q=-2;q<=2;q++) r+=rr[(i+q+SKN)%SKN]/5; r=Math.max(r+.13,prev[i]*(j?1.004:0)); prev[i]=r; const a=i/SKN*6.28318, f=1+u*u*.035*Math.sin(a*11+.6)+u*.03, o=(j*(SKN+1)+i)*3; O[o]=Math.sin(a)*r*f; O[o+1]=y+(j===SKR-1?.05*Math.sin(a*7+1):0); O[o+2]=cz+Math.cos(a)*r*f; } }
  return O; }
function skirt(P,sit){ const n=(SKN+1)*SKR, J=new Uint16Array(n*4), W=new Float32Array(n*4), I=[], uv=new Float32Array(n*2), S=Uint32Array.from({length:n},(_,i)=>i), b=H.bi;
  for(let j=0;j<SKR;j++) for(let i=0;i<=SKN;i++){ const v=j*(SKN+1)+i, u=j/(SKR-1), s=Math.sin(i/SKN*6.28318), k=sit?Math.min(1,Math.max(0,(u-.05)*3.2)):Math.min(.82,Math.max(0,(u-.12)*1.05)), l=.5+.5*Math.max(-1,Math.min(1,s*1.9)); J.set([b.pelvis,b.thigh_l,b.thigh_r,0],v*4); W.set([1-k,k*l,k*(1-l),0],v*4); uv[v*2]=i/SKN*6; uv[v*2+1]=-u*2.4; if(j&&i){ const a=v-1,c=v-SKN-1,d=c-1; I.push(d,a,c,c,a,v); } }
  const idx=Uint32Array.from(I), G=geom(skirtPos(P),J,W,S,uv,idx); G.userData.re={f:skirtPos,S,I:idx}; return G; }
function vnormals(P){ const N=new Float32Array(P.length), s=H.src, ix=H.idx; for(let i=0;i<ix.length;i+=3){ const a=s[ix[i]]*3,b=s[ix[i+1]]*3,c=s[ix[i+2]]*3; const ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx; for(const q of [a,b,c]){ N[q]+=x; N[q+1]+=y; N[q+2]+=z; } } for(let i=0;i<N.length;i+=3){ const l=Math.hypot(N[i],N[i+1],N[i+2])||1; N[i]/=l; N[i+1]/=l; N[i+2]/=l; } return N; }

/** 같은 전사는 누구 화면에서나 똑같이: 이름표·번호가 아니라 타고난 값으로만 갈래(머리 모양 종류 등)를 정한다 */
export const geneKey=g=>Object.keys(g.p).sort().map(k=>Math.round(g.p[k])).join('.')+'|'+[g.sex,g.eth,g.skin,g.hairStyle|0,g.beard|0,g.age|0].join('.');
export async function buildFighter(h,opt={}){
  await loadHuman();
  const g=h.g, F=g.sex==='f', q=opt.q||'high', sh=shapeOf(h), seed=hash(geneKey(g)), vo=opt.vis||{};
  const pr0=proportion(morph(sh.S,opt.expr||sh.ex),propOf(g)), heads=pr0.heads, P=decent(pr0.P,F);
  let ymin=1e9,ymax=-1e9; for(const v of H.src){ const y=P[v*3+1]; if(y<ymin) ymin=y; if(y>ymax) ymax=y; }
  const root=new THREE.Group(), body=new THREE.Group(); root.add(body);
  // 뼈대: 모든 뼈의 쉬는 자세 = 회전 없음
  const B=H.bones.map((b,i)=>{ const o=new THREE.Bone(); o.name=b.name; const p=b.parent<0?[0,0,0]:heads[b.parent]; o.position.set(heads[i][0]-p[0],heads[i][1]-p[1],heads[i][2]-p[2]); o.userData.rest=o.position.clone(); return o; });
  H.bones.forEach((b,i)=>{ if(b.parent>=0) B[b.parent].add(B[i]); }); body.add(B[0]); B[0].updateMatrixWorld(true);
  const inv=heads.map(p=>new THREE.Matrix4().makeTranslation(-p[0],-p[1],-p[2])), skel=new THREE.Skeleton(B,inv);
  let tag=''; const waits=[], bone=n=>B[H.bi[n]], meshes=[];
  const addSkin=(G,m,o={})=>{ const s=new THREE.SkinnedMesh(G,m); s.bind(skel,new THREE.Matrix4()); s.frustumCulled=false; s.castShadow=o.cast!==false; s.receiveShadow=true; if(o.order) s.renderOrder=o.order; body.add(s); meshes.push(s); s.userData.tag=tag; if(m.userData.p) waits.push(m.userData.p); return s; };
  const N=vnormals(P), hides=[];
  /* 옷 */
  const o=h.outfit||{}, topS=vo.top, botS=vo.bottom, items=[];
  const putItem=async(id,mk,o2={})=>{ const it=await loadItem(id); if(o2.hide!==false) hides.push(it.hides); if(id==='rehmanpolanski_viking_tunic'){ const l=[]; for(const v of new Set(H.src)){ const x=Math.abs(H.rest[v*3]), y=H.rest[v*3+1]; if(x>.95&&x<2.9&&y>3.6&&y<5.7) l.push(v); } hides.push(l); /* 어깨 솔기 틈으로 살이 비치지 않게 */ } const sk=itemSkin(it), fp=fitItem(it,P); if(o2.push){ /* 살짝 바깥으로 */ } const G=geom(fp,sk.J,sk.W,it.source,it.uv,it.idx); if(o2.rest){ const R=fitItem(it,H.rest), a=new Float32Array(it.source.length*3); for(let i=0;i<it.source.length;i++) for(let q=0;q<3;q++) a[i*3+q]=R[it.source[i]*3+q]; G.setAttribute('aRest',new THREE.BufferAttribute(a,3)); } if(o2.uvs) G.setAttribute('uv',new THREE.BufferAttribute(cylUV(it,o2.uvs),2)); const sk2=addSkin(G,mk(it),o2); sk2.userData.it=it; return sk2; };
  // 옷 메시에 갑옷 무늬를 입힐 때 쓰는 둘레 UV (기준 몸에 맞춘 좌표로 계산)
  const cylUV=(it,ts)=>{ const R=fitItem(it,H.rest), n=it.source.length, u=new Float32Array(n*2); for(let i=0;i<n;i++){ const s=it.source[i]*3,x=R[s],y=R[s+1],z=R[s+2],ax=Math.abs(x); let a,b; if(ax>1.8&&y>1.8){ const t=((ax-1.68)*1.45+(5.25-y)*1.76)/2.28,px=ax-1.68-t*.636,py=5.25-y-t*.772; a=Math.abs(Math.atan2(z-.13,px*.77-py*.64))*.8; b=t; } else { a=Math.abs(Math.atan2(x,z-.3))*1.6; b=y; } u[i*2]=a*ts; u[i*2+1]=b*ts; } return u; };
  const texMat=(it,col,k={})=>{ const t=tex(it.info.texture), m=new THREE.MeshStandardMaterial({map:t.t,roughness:k.rough??.9,metalness:0,side:THREE.DoubleSide}); if(q!=='low'){ m.bumpMap=t.t; m.bumpScale=2.5; } if(col){ const a=H.tex[it.info.texture], L=Math.max(.02,.3*a[0]+.59*a[1]+.11*a[2]), c=new THREE.Color(col); m.onBeforeCompile=s=>{ s.uniforms.uC2={value:c}; s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uC2;').replace('#include <map_fragment>',`#include <map_fragment>\n{ float l=dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))/${L.toFixed(4)}; diffuseColor.rgb=mix(diffuseColor.rgb,uC2*clamp(l,.15,2.6)*1.35,.86); }`); }; m.customProgramCacheKey=()=>'cloth'+L.toFixed(4); } m.userData.p=t.p; return m; };
  const torso=(x,y,z)=>Math.abs(x)<1.62&&y>.7&&y<5.55&&!(y>5.0&&Math.abs(x)<.75-(y-5)*.2&&z>.2), belt=(col,met)=>{ addSkin(shell(P,N,{pick:(x,y,z)=>y>.7&&y<1.95&&Math.abs(x)<2,t:met?.2:.17,tile:.5}),cut(hide(col),'r.y<1.08||r.y>1.5')); const b=mesh(new THREE.TorusGeometry(.3,.07,8,20),iron('#b08a48',.3),null,null,[1,.8,1]); const s=bone('spine_01'); const zf=frontZ(P,1.3); b.position.set(0,-.0+(1.3-1.19),zf-heads[H.bi.spine_01][2]+.2); s.add(b); };
  const frontZ=(P,y)=>{ let z=-9; for(const v of H.src){ if(Math.abs(H.rest[v*3+1]-y)<.16&&Math.abs(H.rest[v*3])<.25) z=Math.max(z,P[v*3+2]); } return z; };
  if(topS){ const c=topS.col, t=topS.tile;
    if(topS.kind==='vest'){ const fur=t==='fur'; addSkin(shell(P,N,{pick:(x,y,z)=>Math.abs(x)<2.1&&y>.3&&y<5.9,t:fur?.17:.12,tile:.45}),cut(tmat(t,c,{rough:.9,bump:fur?5:2,side:THREE.DoubleSide}),`(r.z>0.&&ax<.13+max(0.,r.y-2.6)*.17+n*${fur?'.2':'.02'}&&r.y>${fur?'.0':'1.9'})||r.y<.82+n*${fur?'.5':'.03'}||ax+max(0.,(r.y-4.2))*-.12>1.5+n*${fur?'.18':'.02'}||r.y>5.62-ax*.12+n*.1`));
      if(!fur){ for(let i=0;i<4;i++){ const y=1.2+i*.62; } belt('#2c1b10'); } else addSkin(shell(P,N,{pick:(x,y,z)=>y>4.2&&y<6&&Math.abs(x)<2.2,t:(x,y,z)=>.3+.12*Math.sin(x*17+z*7)*Math.cos(y*13),tile:.7}),cut(tmat('fur',c,{rough:1,bump:6,side:THREE.DoubleSide}),'r.y<4.75+n*.35-smoothstep(.2,.9,r.z)*.6||ax>1.6+n*.2||(r.z>.1&&ax<.36+n*.2)')); }
    else if(topS.kind==='cloth'&&t==='tunic'){ await putItem('rehmanpolanski_viking_tunic',it=>texMat(it,c)); }
    else { await putItem('rehmanpolanski_viking_tunic',()=>tmat(t,c,{metal:topS.metal?.6:0,rough:topS.metal?.5:.85,bump:topS.metal?2.4:2,side:THREE.DoubleSide}),{uvs:t==='mail'?.95:t==='scale'?.62:.55}); if(topS.kind!=='plate') belt('#3a2416',topS.metal);
      if(topS.kind==='plate'){ const lite=k=>'#'+new THREE.Color(c).lerp(new THREE.Color('#dfe5ea'),.3).multiplyScalar(k).getHexString(), pl=(k,r)=>{ const m=iron(lite(k),r); m.metalness=.62; m.envMapIntensity=2.2; return m; }, pm=()=>pl(1,.34); // 흉갑·견갑
        addSkin(shell(P,N,{pick:(x,y,z)=>Math.abs(x)<1.75&&y>1.6&&y<5.6,t:(x,y,z)=>.36+(z>0?.12*Math.exp(-x*x*3)*Math.exp(-Math.pow(y-3.9,2)):0),tile:.35}),cut(pm(),'r.y<2.05||ax>1.42||r.y>5.15-smoothstep(.9,.2,ax)*.45')); addSkin(shell(P,N,{pick:(x,y,z)=>Math.abs(x)<2.1&&y>.1&&y<2.6,t:(x,y)=>.33+.07*Math.abs(Math.sin(y*5.2)),tile:.35}),cut(pl(.78,.38),'r.y<.55||r.y>2.12'));
        ['l','r'].forEach((s,i)=>{ const sg=i?-1:1, b=bone('upperarm_'+s); [0,1,2].forEach(k=>{ const e=mesh(new THREE.SphereGeometry(1,24,12,0,6.3,0,1.35),k?pl(.85,.34):pm(),[sg*(.02+k*.3),.02-k*.34,.0],[0,0,-sg*(.5+k*.14)],[.98-k*.1,.62,.98-k*.08]); e.material.side=THREE.DoubleSide; b.add(e); }); addSkin(shell(P,N,{pick:(x,y,z)=>x*sg>3.25&&y<3.4&&y>2.3&&Math.abs(x)<4.25,t:.16,tile:.35}),pm()); }); } } }
  if(topS&&(topS.kind==='cloth'||topS.kind==='mail')) ['l','r'].forEach((s,i)=>{ const sg=i?-1:1; addSkin(shell(P,N,{pick:(x,y,z)=>x*sg>3.25&&y<3.4&&Math.abs(x)<4.2&&y>2.4,t:.075,tile:.5}),hide(topS.tier>5?'#3c2517':'#4a3222')); });
  let coverUw=false;
  if(botS){ const c=botS.col; coverUw=true;
    if(botS.kind==='loin'||botS.kind==='grass'){ coverUw=false; const n=botS.kind==='grass'?46:0, gr=new THREE.Group(), pel=bone('pelvis'), ph=heads[H.bi.pelvis];
      addSkin(shell(P,N,{pick:(x,y,z)=>y>.0&&y<1.9&&Math.abs(x)<2.2,t:.13,tile:.6}),cut(tmat(n?'cloth':'fur',c,{rough:1,bump:n?1:4,side:THREE.DoubleSide}),'r.y>1.36+n*.1||r.y<.45+n*.4'));
      const ring=a=>{ let r=0; const dx=Math.sin(a),dz=Math.cos(a); for(const v of H.src){ if(Math.abs(H.rest[v*3+1]-.8)<.2&&Math.abs(H.rest[v*3])<2.1){ const x=P[v*3]-ph[0],z=P[v*3+2]-ph[2]; const d=x*dx+z*dz; if(d>r&&Math.abs(x*dz-z*dx)<.35) r=d; } } return r+.12; };
      const m=tmat(n?'leather':'fur',c,{rough:1,bump:n?1:4,side:THREE.DoubleSide});
      if(n) for(let i=0;i<n;i++){ const a=i/n*6.283, r=ring(a), l=2.1+.5*Math.sin(i*7.1); const w=new THREE.PlaneGeometry(.34,l,1,3); gr.add(mesh(w,m,[Math.sin(a)*(r+.04*(i%3)),.1-l/2,Math.cos(a)*(r+.04*(i%3))],[.05*(i%3),a,.08*Math.sin(i*3)])); }
      else [0,Math.PI].forEach(a=>{ const w=new THREE.PlaneGeometry(1.5,2.3,6,8), p=w.attributes.position; for(let i=0;i<p.count;i++){ const x=p.getX(i),y=p.getY(i); p.setZ(i,-x*x*.22+.06*Math.sin(x*6)); if(y<-1.1) p.setY(i,y+.22*Math.sin(x*5+1)); } w.computeVertexNormals(); gr.add(mesh(w,m,[Math.sin(a)*ring(a),-.95,Math.cos(a)*ring(a)],[0,a,0])); });
      pel.add(gr); }
    else { if(botS.tile==='pants') await putItem('rehmanpolanski_viking_pants',it=>texMat(it,c)); else { addSkin(shell(P,N,{pick:(x,y,z)=>y<1.9&&y>-7.4&&Math.abs(x)<3,t:(x,y)=>y>-.6?.13:.17,tile:botS.tile==='mail'?.75:.5}),cut(tmat(botS.tile,c,{metal:botS.metal?.6:0,rough:botS.metal?.5:.88,bump:2.4,side:THREE.DoubleSide}),'r.y>1.4||r.y<-6.95')); }
      if(botS.greave) { addSkin(shell(P,N,{pick:(x,y,z)=>y<-3.6&&y>-7.4,t:.27,tile:.35}),cut(iron(botS.greave,.3),'r.y>-4.15||r.y<-7.0')); ['l','r'].forEach(s=>bone('calf_'+s).add(mesh(new THREE.SphereGeometry(.62,18,12),iron(botS.greave,.28),[0,.05,.52],null,[1,1,.55]))); } } }
  /* 기본으로 입는 아마포 속옷: 그림이 아니라 진짜 천. 무엇을 벗어도 이 옷은 남는다 */
  { const LIN={'#E7DCCF':'#8a7a60','#D9D3CA':'#857a68','#1C1A1D':'#2b272c','#1E1E22':'#2a2a31'}, uw=LIN[(g.uw||'').toUpperCase()]||g.uw||'#2a2a31', cl=()=>tmat('cloth',uw,{rough:.95,bump:2.2,side:THREE.DoubleSide});
    if(!vo.noU&&(!botS||botS.kind==='loin'||botS.kind==='grass')) addSkin(shell(P,N,{pick:(x,y,z)=>y<1.8&&y>-3.1&&Math.abs(x)<2.7,t:(x,y)=>.075+.05*Math.max(0,Math.min(1,(-y-.6)/1.4)),tile:1.1,soft:18}),hem(cl(),F&&!botS&&(!topS||topS.kind==='vest')?'max(r.y-1.4,-1.35-r.y)':'max(r.y-1.4,-2.0-r.y)'));
    if(!vo.noU&&F&&(!topS||topS.kind==='vest')){
      // 어깨까지 덮는 민소매 겉옷 + 골반을 감싸는 치마폭 + 새끼줄 허리띠. 목둘레와 진동은 박음질 단으로 마감
      addSkin(shell(P,N,{pick:(x,y,z)=>y>.7&&y<6.1&&Math.abs(x)<2.45,t:topS?.05:.115,tile:1.1,soft:topS?0:12,fit:1}),hem(cl(),'max(max(1.15-r.y,ax-(1.62-smoothstep(3.4,4.6,r.y)*.12+smoothstep(4.7,5.4,r.y)*.12)),(r.y-(r.z>.2?4.72:5.0)-pow(ax/.86,4.)*.62)*.9)'));
      if(!botS){ const G=skirt(P,opt.sit); addSkin(G,tmat('cloth',uw,{rough:.95,bump:2.2,side:THREE.DoubleSide})); if(!topS) addSkin(shell(P,N,{pick:(x,y,z)=>y>.7&&y<2.2&&Math.abs(x)<2.2,t:.2,tile:.7,soft:20}),hem(hide('#4a3222'),'max(1.32-r.y,r.y-1.56)')); } }
  }
  if(vo.boots||(botS&&botS.kind==='pants'&&botS.tier>=5)||(topS&&topS.tier>=6)) await putItem('rehmanpolanski_viking_boots',it=>texMat(it,null));
  if(vo.fur) addSkin(shell(P,N,{pick:(x,y,z)=>y>3.9&&y<6.1&&Math.abs(x)<2.6,t:(x,y,z)=>.42+.16*Math.sin(x*21+z*9)*Math.cos(y*17),tile:.7}),cut(tmat('fur',g.furC||'#6E6256',{rough:1,bump:6,side:THREE.DoubleSide}),'r.y<4.5+n*.5||r.y>5.85+n*.1||ax>2.15+n*.3||(r.z>.7&&ax<.16+n*.2)'));
  /* 피부 */
  const A=g.age||30, bucket=A<38?'young':A<58?'middleage':'old', sn=`skin_${bucket}_${skinRace(g.eth)}_${F?'female':'male'}.webp`, st=tex(sn), av=H.tex[sn], tgt=new THREE.Color(SKINT[(g.skin||3)-1]);
  waits.push(st.p); const hc=new THREE.Color(g.hairColor||'#2E1F14'); const hs=g.hairStyle|0, helm=!!vo.helm, kh=!helm&&(g.khat|0), covered=helm||kh;
  const tint=new THREE.Color(Math.pow(tgt.r/av[0],.72),Math.pow(tgt.g/av[1],.72),Math.pow(tgt.b/av[2],.72)); const bald=hs===0;
  const u={uTint:{value:tint},uUw:{value:new THREE.Color('#2a2622')},uHair:{value:hc.clone().multiplyScalar(.8)},uFem:{value:F?1:0},uScalp:{value:bald?(A<45?.0:.12):hs===21?.86:hs===7?.8:.9},uScalpMode:{value:hs===7?1:hs===6?0:hs===16?3:0},uStub:{value:[0,.42,.8,.75,.7,0,.12,.1][g.beard|0]||0},uTat:{value:g.tattoo|0},uScar:{value:g.scar?1:0},uBlood:{value:0},uBloodF:{value:0},uDirt:{value:0},uWet:{value:0},uBrkA:{value:0},uBrkB:{value:0},uPale:{value:0},uBeard:{value:tex('mask_beard.webp',false).t}};
  if(topS&&F) u.uFem.value=1; const sm=skinMat(g,{map:st.t,u},q);
  // 옷에 가려진 살은 빼고 만든다
  // 옷 아래 살은 아예 그리지 않는다: 세게 움직여도 살이 천을 뚫고 비치지 않게
  if(!vo.noU){ const l=[], sh=!botS||botS.kind==='loin'||botS.kind==='grass', up=F&&(!topS||topS.kind==='vest'); for(const v of new Set(H.src)){ const x=Math.abs(H.rest[v*3]), y=H.rest[v*3+1], z=H.rest[v*3+2]; if(sh&&x<2.4&&y<1.12&&y>(F&&up&&!botS?-1.05:-1.7)||up&&x<1.62&&y>1.05&&y<(z>.2?4.62:4.85)) l.push(v); } if(l.length) hides.push(l); }
  let idx=H.idx; if(hides.length){ const hd=new Uint8Array(H.N); hides.forEach(l=>{ for(const v of l) hd[v]=1; }); const out=[]; for(let i=0;i<idx.length;i+=3){ if(hd[H.src[idx[i]]]&&hd[H.src[idx[i+1]]]&&hd[H.src[idx[i+2]]]) continue; out.push(idx[i],idx[i+1],idx[i+2]); } idx=Uint32Array.from(out); }
  const skin=addSkin(geom(P,H.joints,H.weights,H.src,H.uv,idx,H.rest),sm);
  /* 얼굴 */
  const eyeT=c=>`eye_${EYE[(c||'').toUpperCase()]||EYE[c]||'brown'}.webp`;
  await putItem('low-poly',it=>{ const t=tex(eyeT(g.eyeColor)); const m=new THREE.MeshPhysicalMaterial({map:t.t,roughness:.12,clearcoat:.8,clearcoatRoughness:.06}); m.userData.p=t.p; return m; },{cast:false});
  await putItem('eyelashes01',it=>hairMat(it.info.texture,'#0d0906',{blend:true}),{cast:false,order:3});
  await putItem('teeth_front',it=>{ const t=tex(it.info.texture); const m=new THREE.MeshStandardMaterial({map:t.t,roughness:.35}); m.userData.p=t.p; return m; },{cast:false});
  await putItem(BROW[Math.max(0,Math.min(4,Math.round(((g.p.brow||5)-1)/9*4)))],it=>hairMat(it.info.texture,A>66?'#a8a49c':hc.clone().multiplyScalar(.62).getStyle(),{blend:true}),{cast:false,order:2});
  /* 머리통 치수 */
  let hx=0,hz0=9,hz1=-9,hy=-9; const hb=H.bi.head, hd=heads[hb]; for(const v of H.src){ const x=H.rest[v*3],y=H.rest[v*3+1]; if(y>7.45){ hy=Math.max(hy,P[v*3+1]); if(Math.abs(x)<.8){ hx=Math.max(hx,Math.abs(P[v*3])); hz0=Math.min(hz0,P[v*3+2]); hz1=Math.max(hz1,P[v*3+2]); } } }
  let by=0,bn=0; for(const v of H.src){ if(Math.abs(H.rest[v*3+1]-7.66)<.06){ by+=P[v*3+1]; bn++; } } by/=bn||1;
  const k={c:[0,by-hd[1],(hz0+hz1)/2-hd[2]],rx:hx,ry:hy-by,rz:(hz1-hz0)/2}, head=bone('head');
  /* 머리카락 */
  tag='hair'; const hcS=g.hairColor||'#2E1F14', extra=new THREE.Group(); head.add(extra);
  const list=(F?HAIR.f:HAIR.m)[hs]; const hm=()=>new THREE.MeshStandardMaterial({map:tile('fur'),bumpMap:tile('fur',true),bumpScale:2,color:hc.clone().multiplyScalar(1.5),roughness:.5});
  if(!bald&&hs!==21&&hs!==7&&hs!==16&&list&&!(covered&&['afro01','cortu_strawberry_cloud_hair'].includes(list[0]))&&!(covered&&/^short|cortu_short|cultural/.test(list[Math.floor(seed*list.length)]))){ const id=list[Math.floor(seed*list.length)]; await putItem(id,it=>covered?cut(hairMat(it.info.texture,hcS),'r.y>7.5'):hairMat(it.info.texture,hcS),{hide:false,rest:covered}); }
  const up=!covered, slick=()=>{ const m=hm(); m.map=tile('strand'); m.bumpMap=tile('strand',true); m.bumpScale=3; m.onBeforeCompile=s=>{ s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aRest;varying vec3 vR;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=aRest;'); s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vR;'+NOISE).replace('#include <map_fragment>','#include <map_fragment>\nif(scalpD(vR)+(vn(vR*22.)-.5)*.14<.02) discard;'); }; m.customProgramCacheKey=()=>'slick'; return m; };
  if(up&&SLICK.includes(hs)||hs===16&&up){ if(hs!==16&&!list) addSkin(shell(P,N,{pick:(x,y,z)=>y>6.3&&!(Math.abs(x)>.74&&y<7.56&&y>6.7),t:.085,tile:1.2}),slick());
    const bun=(y,z,r,sx=1)=>extra.add(mesh(new THREE.SphereGeometry(r,18,14),hm(),[0,k.c[1]+k.ry*y,k.c[2]+z],null,[sx,1,1]));
    const loop=(x,y,z,r,th,rx=0,ry=0)=>extra.add(mesh(new THREE.TorusGeometry(r,th,10,26),hm(),[x,k.c[1]+k.ry*y,k.c[2]+z],[rx,ry,0]));
    const tie=(c,y,z,r)=>extra.add(mesh(new THREE.TorusGeometry(r,.06,8,18),new THREE.MeshStandardMaterial({color:c,roughness:.6}),[0,k.c[1]+k.ry*y,k.c[2]+z],[Math.PI/2,0,0]));
    if(hs===5||hs===13||hs===17){ extra.add(mesh(new THREE.CylinderGeometry(.2,.26,.5,14),hm(),[0,k.c[1]+k.ry*1.12,k.c[2]-.1])); bun(1.42,-.1,hs===17?.3:.38,1); tie(hs===13?'#b3221c':'#2a1a10',1.1,-.1,.27); if(hs===17) addSkin(shell(P,N,{pick:(x,y,z)=>y>7.55&&y<8.02,t:.13,tile:1.6}),tmat('cloth','#141210',{side:THREE.DoubleSide})); }
    if(hs===8||hs===12){ loop(0,1.45,-.35,.42,.15,.3,Math.PI/2); tie('#c9a33a',1.08,-.25,.26); } if(hs===10){ [-1,1].forEach(s=>loop(s*k.rx*.62,1.32,-.1,.36,.13,0,s*.5)); } if(hs===11){ bun(.15,-k.rz*1.05,.5,1.25); extra.add(mesh(new THREE.CylinderGeometry(.045,.045,1.9,8),iron('#c9a33a',.25),[0,k.c[1]+k.ry*.25,k.c[2]-k.rz*1.1],[0,0,1.3])); } if(hs===12) bun(1.0,-.55,.52,1.3);
    if(hs===14){ bun(1.12,-.25,.3); extra.add(mesh(new THREE.CylinderGeometry(.34,.28,.36,14,1,true),iron('#d5dade',.2),[0,k.c[1]+k.ry*1.12,k.c[2]-.25])); }
    if(hs===16||hs===18){ const gb=new THREE.Group(); for(let i=0;i<15;i++) gb.add(mesh(new THREE.SphereGeometry(.24-.007*i,10,8),hm(),[(i%2?.07:-.07),-i*.26,-.1-Math.sin(Math.min(1,i/4))*.25],null,[1,1.1,.8])); if(hs===18) gb.add(mesh(new THREE.BoxGeometry(.6,.8,.08),new THREE.MeshStandardMaterial({color:'#b3221c',roughness:.7}),[0,-4.0,-.4])); gb.position.set(0,k.c[1]-k.ry*.35,k.c[2]-k.rz*.98); if(hs===16) extra.add(gb); } }
  /* 수염 */
  const bd=g.beard|0, bm=id=>putItem(id,it=>hairMat(it.info.texture,hcS,{cut:.35}),{hide:false}); if(bd===3) await bm('beard_short'); if(bd===4||bd===7) await bm('rehmanpolanski_beard_viking'); if(bd===6) await bm('beard_goatee'); if(bd===5||bd===6||bd===4) await bm('rehmanpolanski_moustache_viking');
  if(helm) extra.add(helmet(vo.helm.style,vo.helm.col,k)); else if(kh){ const o2=hat(kh,k); if(o2) extra.add(o2); }
  tag=''; /* 무기 */
  let wpn=null; const wk=h.weapon&&h.weapon.kind; const ws=(g.armOk||[1,1])[0]?'r':'l';
  const HD=heads[H.bi['hand_'+ws]], a=heads[H.bi['index_01_'+ws]], b2=heads[H.bi['pinky_01_'+ws]], upv=V3(a[0]-b2[0],a[1]-b2[1],a[2]-b2[2]).normalize(), fd=V3((a[0]+b2[0])/2-HD[0],(a[1]+b2[1])/2-HD[1],(a[2]+b2[2])/2-HD[2]), pn=V3().crossVectors(upv,fd).normalize();
  if(wk&&wk!=='tank'){ wpn=weapon(wk); fd.addScaledVector(upv,-fd.dot(upv)); const x=fd.clone().normalize(), z=V3().crossVectors(x,upv).normalize(); wpn.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,upv,z)); wpn.position.copy(fd).multiplyScalar(.95).addScaledVector(pn,ws==='r'?.24:-.24); bone('hand_'+ws).add(wpn); }
  /* 주먹 쥐기 */
  const fist=(s,amt)=>{ const I=heads[H.bi['index_01_'+s]], K=heads[H.bi['pinky_01_'+s]], ax=V3(I[0]-K[0],I[1]-K[1],I[2]-K[2]).normalize(), sg=s==='l'?1:-1; ['index','middle','ring','pinky'].forEach(f=>[1.25,1.75,1.0].forEach((r,i)=>bone(`${f}_0${i+1}_${s}`).quaternion.setFromAxisAngle(ax,-sg*r*amt))); const T=heads[H.bi['thumb_01_'+s]], T2=heads[H.bi['thumb_02_'+s]], td=V3(T2[0]-T[0],T2[1]-T[1],T2[2]-T[2]).normalize(), hp=heads[H.bi['hand_'+s]], fw=V3((I[0]+K[0])/2-hp[0],(I[1]+K[1])/2-hp[1],(I[2]+K[2])/2-hp[2]).normalize(), pal=V3().crossVectors(ax,fw).normalize().multiplyScalar(sg), t1=V3().crossVectors(td,pal.clone().addScaledVector(fw,.6)).normalize(); [.35,.55,.75].forEach((r,i)=>bone(`thumb_0${i+1}_${s}`).quaternion.setFromAxisAngle(t1,r*amt)); };
  fist('l',opt.fist??1); fist('r',opt.fist??1);
  /* 없는 팔다리: 끝을 접고 붕대·나무다리를 단다 */
  const ok=g.armOk||[true,true], lk=g.legOk||[true,true], stump={arm:[!ok[0],!ok[1]],leg:[!lk[0],!lk[1]]}; const rag=()=>tmat('cloth','#b7a487',{rough:1,bump:2});
  const stumps=[]; ['r','l'].forEach((s,i)=>{ if(stump.arm[i]){ const b=bone('lowerarm_'+s); b.scale.setScalar(.001); const w=mesh(new THREE.SphereGeometry(.46,14,12),rag(),b.position.toArray(),null,[1,1.1,1]); bone('upperarm_'+s).add(w); stumps.push({arm:1,b,add:[w]}); } if(stump.leg[i]){ const b=bone('calf_'+s), L=heads[H.bi['calf_'+s]][1]-ymin; b.scale.setScalar(.001); const th=bone('thigh_'+s), n0=th.children.length; th.add(mesh(new THREE.CylinderGeometry(.62,.5,1.1,16),hide('#3a2517'),[b.position.x,b.position.y+.15,b.position.z])); const p=wood('#7b5634'); th.add(mesh(new THREE.CylinderGeometry(.3,.16,L,12),p,[b.position.x,b.position.y-L/2,b.position.z])); th.add(mesh(new THREE.CylinderGeometry(.24,.26,.25,12),iron('#5a5f65'),[b.position.x,b.position.y-L+.12,b.position.z])); stumps.push({arm:0,b,add:th.children.slice(n0)}); } });
  body.scale.setScalar(1/(ymax-ymin)); body.position.y=0;
  const leg=Math.abs(heads[H.bi.thigh_l][1]-heads[H.bi.foot_l][1]);
  await Promise.all(waits.map(p=>p.catch(()=>null)));
  const out={extra,stumps,tintOf:n=>{ const c=new THREE.Color(SKINT[(n||3)-1]); return new THREE.Color(Math.pow(c.r/av[0],.72),Math.pow(c.g/av[1],.72),Math.pow(c.b/av[2],.72)); },eyeTex:c=>tex(eyeT(c)),root,body,bones:B,bone,boneIndex:n=>H.bi[n],heads,skel,skin,u,wpn,head,k,leg,ymin,ymax,H:ymax-ymin,F,stump,meshes,h,radius:{pelvis:.95,spine_03:.95,head:.95,foot_l:Math.max(.4,heads[H.bi.foot_l][1]-ymin),ball_l:Math.max(.2,heads[H.bi.ball_l][1]-ymin)},
    dispose(){ meshes.forEach(m=>{ m.geometry.dispose(); m.material.dispose(); }); skel.dispose&&skel.dispose(); body.traverse(o=>{ if(o.isMesh&&!o.isSkinnedMesh){ o.geometry.dispose(); o.material.dispose&&o.material.dispose(); } }); }};
  return out;
}

/** 다른 유전자로 몸을 빚었을 때의 꼭짓점·뼈 위치 (탄생 화면이 이 값들 사이를 부드럽게 오간다) */
export function shapeKey(f,g){
  const sh=shapeOf({g}), pr0=proportion(morph(sh.S,sh.ex),propOf(g)), heads=pr0.heads, P=decent(pr0.P,g.sex==='f'); let ymin=1e9,ymax=-1e9; for(const v of H.src){ const y=P[v*3+1]; if(y<ymin) ymin=y; if(y>ymax) ymax=y; }
  const one=(Q,src,idx)=>{ const n=src.length, nv=Q.length/3, NN=new Float32Array(nv*3), p=new Float32Array(n*3), no=new Float32Array(n*3); for(let i=0;i<idx.length;i+=3){ const a=src[idx[i]]*3,b=src[idx[i+1]]*3,c=src[idx[i+2]]*3, ux=Q[b]-Q[a],uy=Q[b+1]-Q[a+1],uz=Q[b+2]-Q[a+2],vx=Q[c]-Q[a],vy=Q[c+1]-Q[a+1],vz=Q[c+2]-Q[a+2], x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx; NN[a]+=x;NN[a+1]+=y;NN[a+2]+=z;NN[b]+=x;NN[b+1]+=y;NN[b+2]+=z;NN[c]+=x;NN[c+1]+=y;NN[c+2]+=z; }
    for(let i=0;i<n;i++){ const s=src[i]*3, l=Math.hypot(NN[s],NN[s+1],NN[s+2])||1; for(let k=0;k<3;k++){ p[i*3+k]=Q[s+k]; no[i*3+k]=NN[s+k]/l; } } return {p,n:no}; };
  const Nv=vnormals(P), parts=[]; f.meshes.forEach(m=>{ if(m===f.skin) parts.push([m,one(P,H.src,m.geometry.index.array)]); else if(m.userData.it&&m.userData.tag!=='hair'){ const it=m.userData.it; parts.push([m,one(fitItem(it,P),it.source,it.idx)]); } else if(m.geometry.userData.sh){ const h=m.geometry.userData.sh; parts.push([m,one(puff(P,Nv,h.S,h.o),h.S,h.I)]); } else if(m.geometry.userData.re){ const h=m.geometry.userData.re; parts.push([m,one(h.f(P),h.S,h.I)]); } });
  return {heads,parts,H:ymax-ymin,leg:Math.abs(heads[H.bi.thigh_l][1]-heads[H.bi.foot_l][1]),rf:Math.max(.4,heads[H.bi.foot_l][1]-ymin),rb:Math.max(.2,heads[H.bi.ball_l][1]-ymin)};
}
/** a에서 b로 t(0~1)만큼 빚은 모습을 전사에게 입힌다 */
export function applyShape(f,a,b,t){
  const u=1-t; a.parts.forEach(([m,x],i)=>{ const y=b.parts[i][1], P=m.geometry.attributes.position, N=m.geometry.attributes.normal, p=P.array, n=N.array; if(t>=1){ p.set(y.p); n.set(y.n); } else for(let k=0;k<p.length;k++){ p[k]=x.p[k]*u+y.p[k]*t; n[k]=x.n[k]*u+y.n[k]*t; } P.needsUpdate=N.needsUpdate=true; });
  const L=(p,q)=>p*u+q*t, hd=a.heads.map((h,i)=>[0,1,2].map(k=>L(h[k],b.heads[i][k]))); H.bones.forEach((bn,i)=>{ const o=bn.parent<0?[0,0,0]:hd[bn.parent], B=f.bones[i]; B.position.set(hd[i][0]-o[0],hd[i][1]-o[1],hd[i][2]-o[2]); B.userData.rest.copy(B.position); f.skel.boneInverses[i].makeTranslation(-hd[i][0],-hd[i][1],-hd[i][2]); });
  f.leg=L(a.leg,b.leg); f.H=L(a.H,b.H); f.body.scale.setScalar(1/f.H); f.radius.foot_l=L(a.rf,b.rf); f.radius.ball_l=L(a.rb,b.rb);
}
