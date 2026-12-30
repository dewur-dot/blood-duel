// 게임(index.html)이 쓰는 새 3D 엔진의 문: window.BDE
import { loadHuman, setBase } from './human.js';
import { loadMoves } from './anim.js';
import { Battle } from './battle.js';
import { Studio } from './studio.js';
import { Sound } from './sound.js';
import { prepBirth } from './birth.js';
import { thrones } from './throne.js';
const me=document.currentScript, src=me?me.src:'', m=/^(.*\/)?engine\.js(?:\?v=(\w+))?/.exec(src); setBase((m&&m[1]||'./')+'human/',m&&m[2]);
let ok=false; try{ const c=document.createElement('canvas'), g=c.getContext('webgl2'); ok=!!g; const x=g&&g.getExtension('WEBGL_lose_context'); if(x) x.loseContext(); }catch(e){}
const studio=new Studio();
window.BDE={ ok, Battle, Sound, studio, vis:()=>({}), load:()=>Promise.all([loadHuman(),loadMoves()]), mount:(cv,d)=>studio.mount(cv,Object.assign({vis:window.BDE.vis(d.h)},d)), bust:(h,w,hh)=>studio.bust(h,w,hh,window.BDE.vis(h)), prepBirth:d=>prepBirth(d,studio), thumb:(h,dead)=>studio.thumb(h,dead,window.BDE.vis(h)), thrones:(l,w,h)=>thrones(studio,l.map(x=>({h:x.h,dead:x.dead,vis:window.BDE.vis(x.h)})),w,h), tick:n=>{ if(ok) try{ studio.tick(n); }catch(e){ console.error(e); } } };
