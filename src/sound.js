// 소리: 파일 없이 그 자리에서 합성한다 (주먹, 칼, 뼈, 함성, 북, 천둥)
let ac=null, out=null, nb=null, on=true, crowd=null, drum=null;
const ctx=()=>{ if(!ac){ const A=window.AudioContext||window.webkitAudioContext; if(!A) return null; ac=new A(); const cp=ac.createDynamicsCompressor(); cp.threshold.value=-14; out=ac.createGain(); out.gain.value=on?.8:0; out.connect(cp); cp.connect(ac.destination); nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate); const d=nb.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; } if(ac.state==='suspended') ac.resume().catch(()=>{}); return ac; };
const env=(g,t,a,p,d)=>{ g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(p,t+a); g.gain.exponentialRampToValueAtTime(.0001,t+a+d); };
function noise(t,type,f0,f1,q,a,p,d){ const s=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain(); s.buffer=nb; s.loop=true; f.type=type; f.Q.value=q; f.frequency.setValueAtTime(f0,t); f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+a+d); env(g,t,a,p,d); s.connect(f); f.connect(g); g.connect(out); s.start(t,Math.random()); s.stop(t+a+d+.05); }
function tone(t,type,f0,f1,a,p,d){ const o=ac.createOscillator(), g=ac.createGain(); o.type=type; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+a+d); env(g,t,a,p,d); o.connect(g); g.connect(out); o.start(t); o.stop(t+a+d+.05); }
const S={
  punch(t,k){ tone(t,'sine',150,48,.002,.75*k,.13); noise(t,'bandpass',1500,380,.8,.001,.55*k,.07); },
  heavy(t,k){ tone(t,'sine',120,34,.002,1*k,.26); noise(t,'lowpass',1800,160,.7,.001,.8*k,.16); noise(t+.012,'bandpass',2600,900,1.4,.001,.35*k,.06); },
  blade(t,k){ noise(t,'highpass',2600,4200,.7,.002,.35*k,.12); [2140,3270,4710].forEach((f,i)=>tone(t,'triangle',f,f*.985,.002,.09*k/(i+1),.5)); noise(t+.02,'lowpass',1400,200,.8,.001,.7*k,.15); },
  bone(t){ for(let i=0;i<4;i++) noise(t+i*.022,'bandpass',2100-i*260,900,5,.001,.8,.028); },
  whoosh(t,k){ noise(t,'bandpass',420,1500,1.3,.08,.32*k,.13); },
  fall(t,k){ tone(t,'sine',82,30,.003,.9*k,.3); noise(t,'lowpass',700,90,.6,.004,.7*k,.28); },
  step(t){ noise(t,'lowpass',420,110,.8,.003,.22,.07); },
  splat(t){ noise(t,'bandpass',900,260,1.2,.002,.5,.12); },
  thunder(t){ noise(t,'lowpass',3000,120,.5,.004,1,.4); noise(t+.12,'lowpass',420,46,.6,.05,.95,2.2); },
  cheer(t,k){ noise(t,'bandpass',620,820,.8,.28,.26*k,1.5); noise(t,'bandpass',1250,1000,1.1,.35,.14*k,1.3); for(let i=0;i<5;i++) tone(t+Math.random()*.3,'sawtooth',150+Math.random()*130,120+Math.random()*90,.18,.018*k,.9); },
  drum(t,k){ tone(t,'sine',96,40,.002,.85*k,.42); noise(t,'lowpass',500,100,.7,.001,.3*k,.09); },
  horn(t){ [98,147,196].forEach((f,i)=>{ tone(t,'sawtooth',f*.96,f,.22,.085/(i+1),1.4); }); },
  coin(t){ [1320,1980].forEach((f,i)=>tone(t+i*.07,'triangle',f,f,.002,.16,.28)); },
  tap(t){ noise(t,'bandpass',1800,900,2,.001,.14,.03); }
};
export const Sound={ play(n,k=1){ if(!on||!S[n]) return; try{ const c=ctx(); if(c) S[n](c.currentTime+.005,k); }catch(e){} }, unlock(){ try{ ctx(); }catch(e){} }, set(v){ on=!!v; if(out) out.gain.value=on?.8:0; if(!on) this.stopDrums(); }, get on(){ return on; },
  drums(){ if(!on||drum||!ctx()) return; let i=0; const P=[1,0,.45,0,.8,.35,.5,0]; drum=setInterval(()=>{ const k=P[i++%8]; if(k&&document.visibilityState!=='hidden') this.play('drum',k*.42); },290); }, stopDrums(){ clearInterval(drum); drum=null; } };
