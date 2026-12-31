// 소리: 실제 녹음(CC0)을 겹쳐 만든 묶음 두 개를 받아서 쓴다. snd/core.bin(화면·탄생) 과 snd/battle.bin(결투). 출처와 만드는 법은 snd/CREDITS.md
let ac=null, master=null, amb=null, wet=null, on=true, battleP=null, coreP=null; const B={}, raw={}, last={}, loops={};
const VER='12311'; // 묶음을 새로 만들면 올린다
const L=async p=>{ if(raw[p]) return raw[p]; const r=await fetch(`./snd/${p}.bin?v=${VER}`); if(!r.ok) throw new Error('소리 '+r.status); const b=await r.arrayBuffer(), n=new DataView(b).getUint32(0,true), idx=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))); return raw[p]={b,o:4+n,idx}; };
const dec=(c,ab)=>new Promise((ok,no)=>{ const p=c.decodeAudioData(ab,ok,no); if(p&&p.catch) p.catch(no); });
async function load(p){ const {b,o,idx}=await L(p), c=ac; if(!c) return; let i=0; const work=async()=>{ while(i<idx.length){ const [n,s,z,lp]=idx[i++], m=/^(\D+)(\d+)$/.exec(n); if(B[m[1]]&&B[m[1]][+m[2]]) continue; try{ const a=await dec(c,b.slice(o+s,o+s+z)); a._l=lp||0; (B[m[1]]=B[m[1]]||[])[+m[2]]=a; const w=wait[m[1]]; if(w){ delete wait[m[1]]; w(); } }catch(e){ console.warn('소리 풀기 실패',n,e); } } }; await Promise.all([work(),work(),work()]); }
const wait={};
function ctx(){ if(!ac){ const A=window.AudioContext||window.webkitAudioContext; if(!A) return null; ac=new A({latencyHint:'interactive'});
    const lim=ac.createDynamicsCompressor(); lim.threshold.value=-9; lim.knee.value=6; lim.ratio.value=8; lim.attack.value=.002; lim.release.value=.16; master=ac.createGain(); master.gain.value=on?.9:0; master.connect(lim); lim.connect(ac.destination);
    amb=ac.createGain(); amb.connect(master);
    // 골짜기에 울리는 잔향 (결투장에서만 살짝)
    const n=ac.sampleRate*1.3|0, ir=ac.createBuffer(2,n,ac.sampleRate); for(let k=0;k<2;k++){ const d=ir.getChannelData(k); let l=0; for(let i=0;i<n;i++){ const t=i/n, r=(Math.random()*2-1)*Math.pow(1-t,3.2)*(i<n*.02?0:1); l+=(r-l)*(.5-.35*t); d[i]=l; } } const cv=ac.createConvolver(); cv.buffer=ir; wet=ac.createGain(); wet.gain.value=.0; const wi=ac.createGain(); wi.gain.value=1; wet.connect(cv); cv.connect(master);
    coreP=load('core').catch(e=>console.warn('소리 받기 실패',e)); if(battleP==='want') Sound.battle(); }
  if(ac.state!=='running') ac.resume().catch(()=>{}); return ac; }
const pickV=n=>{ const a=(B[n]||[]).filter(Boolean); if(!a.length) return null; if(a.length===1) return a[0]; let i; do i=Math.random()*a.length|0; while(a[i]===last[n]); return last[n]=a[i]; };
const VAR={punch:.05,heavy:.04,blade:.05,bone:.05,whoosh:.09,swing:.08,fall:.06,step:.1,snow:.1,splat:.08,block:.06,hurt:.05,effort:.05,clash:.05,tick:.05,tap:.04,anvil:.02,drum:.02,coin:.04,cheer:.03,ooh:.03}; // 매번 높낮이를 조금씩 바꿔 같은 소리로 들리지 않게
let live=0;
export const Sound={
  /** play(이름, 세기, {pan, rate, at}) */
  play(n,k=1,o={}){ if(!on) return; const c=ctx(); if(!c) return; if(c.state!=='running'){ if(!o.re&&!document.hidden) c.resume().then(()=>this.play(n,k,Object.assign({},o,{re:1}))).catch(()=>{}); return; } const b=pickV(n); if(!b||live>26) return; try{ const s=c.createBufferSource(), g=c.createGain(), v=VAR[n]||0, t=c.currentTime+(o.at||0); s.buffer=b; s.playbackRate.value=(o.rate||1)*(1+(Math.random()*2-1)*v); g.gain.value=Math.min(1.5,k)*(v?.9+Math.random()*.2:1); let out=g; if(o.pan&&c.createStereoPanner){ const p=c.createStereoPanner(); p.pan.value=Math.max(-.7,Math.min(.7,o.pan)); g.connect(p); out=p; } s.connect(g); out.connect(master); if(wet) out.connect(wet); live++; s.onended=()=>{ live--; out.disconnect(); if(out!==g) g.disconnect(); }; s.start(t); return s; }catch(e){ return; } },
  /** 바탕 소리를 되풀이한다. 다시 부르면 크기만 바뀐다 */
  loop(n,k=.5,fade=1.2,rate=1){ if(!on) return; const c=ctx(); if(!c) return; const e=loops[n]; if(e){ e.k=k; if(e.g){ e.g.gain.cancelScheduledValues(c.currentTime); e.g.gain.setTargetAtTime(k,c.currentTime,Math.max(.03,fade/3)); } return; } const q=loops[n]={k}; const go=()=>{ if(loops[n]!==q) return; const b=pickV(n), s=c.createBufferSource(), g=c.createGain(); s.buffer=b; s.loop=true; s.loopStart=.12; s.loopEnd=.12+(b._l||b.duration-.3); s.playbackRate.value=rate; g.gain.value=0; g.gain.setTargetAtTime(q.k,c.currentTime,Math.max(.03,fade/3)); s.connect(g); g.connect(amb); s.start(0,.12); q.s=s; q.g=g; }; if(pickV(n)) go(); else wait[n]=go; },
  stop(n,fade=.8){ const q=loops[n]; if(!q) return; delete loops[n]; delete wait[n]; if(q.s){ const t=ac.currentTime; q.g.gain.cancelScheduledValues(t); q.g.gain.setTargetAtTime(0,t,Math.max(.02,fade/4)); q.s.stop(t+fade*1.6); setTimeout(()=>{ try{ q.g.disconnect(); }catch(e){} },fade*1800); } },
  /** 관중이 달아오르는 정도: 잠깐 커졌다가 돌아온다 */
  swell(k=.5,t=1.6){ const q=loops.crowd; if(!q||!q.g) return; const c=ac.currentTime, g=q.g.gain; g.cancelScheduledValues(c); g.setTargetAtTime(Math.min(1.1,q.k+k),c,.12); g.setTargetAtTime(q.k,c+t,.8); },
  duck(k=.35,t=1){ if(!amb) return; const c=ac.currentTime; amb.gain.cancelScheduledValues(c); amb.gain.setTargetAtTime(k,c,.05); amb.gain.setTargetAtTime(1,c+t,.5); },
  room(k){ if(wet) wet.gain.setTargetAtTime(k,ac.currentTime,.2); },
  battle(){ if(!ac){ battleP='want'; L('battle').catch(()=>{}); return Promise.resolve(); } return battleP&&battleP!=='want'?battleP:battleP=load('battle').catch(e=>{ battleP=null; console.warn('결투 소리 받기 실패',e); }); },
  prefetch(p='core'){ if(on) L(p).catch(()=>{}); },
  unlock(){ try{ ctx(); }catch(e){} }, get on(){ return on; },
  set(v){ on=!!v; if(master) master.gain.value=on?.9:0; if(!on) Object.keys(loops).forEach(n=>this.stop(n,.05)); },
  drums(k=.5){ this.loop('drums',k,1.5); }, stopDrums(){ this.stop('drums',1.2); },
  quiet(){ Object.keys(loops).forEach(n=>this.stop(n,1)); this.room(0); }
};
document.addEventListener('visibilitychange',()=>{ if(!ac) return; if(document.hidden) ac.suspend().catch(()=>{}); else ac.resume().catch(()=>{}); });
