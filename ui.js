/* 출시판 화면: 친구에게 결투장을 던지고 싸우는 데 집중한 새 화면.
   index.html 의 옛 화면 함수들을 같은 이름으로 덮어쓴다. (게임 규칙·능력치·결투 계산은 index.html 그대로)
   전쟁터·발할라·부활·국가 전쟁은 지우지 않고 game-config.js 의 features 스위치로 숨겨 둔 상태. */
const CFG=window.BLOOD_DUEL_CONFIG||{}, FT=CFG.features||{}, PAY=CFG.pay||{}, PRODUCTS=(CFG.products||[]).filter(p=>FT.sellGold||!p.gold), BIZ=CFG.business||{};
let V5=!!(window.BDE&&BDE.ok); // 새 3D 엔진을 쓸 수 있는가
const SND=V5?BDE.Sound:{play(){},unlock(){},set(){},drums(){},stopDrums(){},loop(){},stop(){},quiet(){},room(){},battle(){},prefetch(){},swell(){}};
document.body.classList.add('v5');
{ const h=document.createElement('div'); h.id='hall'; h.setAttribute('aria-hidden','true'); h.innerHTML='<div class="hin"><i class="fl a"></i><i class="fl b"></i></div>'; document.body.prepend(h); }
if(S.gfx&&!S.gfx.v5){ S.gfx={q:IS_PHONE?'mid':'high',mode:'3d',v5:1}; saveState(); } // 새 엔진에 맞춰 그래픽 설정을 한 번 새로 잡음
if(S.sound===undefined) S.sound=true; SND.set(S.sound);
if(S.vibe===undefined) S.vibe=true;
if(!S.rivals||typeof S.rivals!=='object') S.rivals={};
if(!Array.isArray(S.hist)) S.hist=[];
/* ---------- 새 시즌: 전사와 전적은 처음부터, 산 물건과 골드는 그대로 ---------- */
const SEASON=CFG.season||{no:2};
function newSeason(){ // 이미 이번 시즌이면 아무것도 안 한다
  if((S.season||2)>=SEASON.no) return false; const had=!!(S.hero||S.yard.length||S.fights||(SEASON.wipe&&(S.gold||S.owned.length)));
  if(had&&SEASON.wipe) try{ localStorage.setItem(KEY+'-before'+SEASON.no,JSON.stringify(S)); }catch(e){} // 되돌릴 때를 위한 보관
  if(had) S.past=[{no:S.season||2,hero:S.hero,yard:(S.yard||[]).slice(0,10),fights:S.fights}].concat(S.past||[]).slice(0,3); // 지난 시즌 전사는 지우지 않고 따로 보관
  const own=S.owned; if(S.hero){ if(S.hero.weapon&&S.hero.weapon.kind&&!own.includes('w:'+S.hero.weapon.kind)) own.push('w:'+S.hero.weapon.kind); (S.hero.loot||[]).concat(Object.entries(S.hero.outfit||{}).filter(x=>x[1]).map(x=>x[0]+':'+x[1])).forEach(k=>{ if(!own.includes(k)) own.push(k); }); }
  if(S.pendingDuel){ S.dropId=S.pendingDuel; } Object.assign(S,{season:SEASON.no,hero:null,yard:[],fights:0,board:[],hist:[],pendingDuel:null,pendingTo:'',pendingReplay:null,duels:[],handledDuels:[],mercies:0}); if(SEASON.wipe) Object.assign(S,{gold:0,owned:[],rivals:{},offer:0}); if(had) S.seasonNote=1; saveState(); return true;
}
newSeason();
const vib=p=>{ if(S.vibe) try{ navigator.vibrate&&navigator.vibrate(p); }catch(e){} };
const josa=(w,a,b)=>{ const c=String(w).charCodeAt(String(w).length-1); return w+((c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28)?a:b); }; // 이/가, 을/를

/* ---------- 옷차림 → 새 엔진 ---------- */
const TOPV={5:['vest','fur'],1:['cloth','tunic'],2:['vest','leather'],6:['cloth','quilt'],7:['cloth','leather'],8:['mail','scale'],3:['mail','mail'],9:['mail','scale'],4:['plate','mail'],10:['plate','mail']};
const BOTV={3:['loin','fur'],1:['pants','pants'],4:['pants','fur'],2:['pants','leather'],5:['pants','quilt'],6:['pants','leather'],7:['pants','leather'],8:['pants','mail'],9:['pants','scale'],10:['pants','mail'],11:['grass','cloth'],12:['grass','cloth']};
function vis5(h){
  const o=h.outfit||{}, g=h.g||{}, t=gearOf('top',o.top), b=gearOf('bottom',o.bottom), m=gearOf('helm',o.helm), v={};
  if(t){ const k=TOPV[t.id]||['cloth','tunic']; v.top={kind:k[0],tile:k[1],col:t.col==='tunic'?(g.tunic||'#7A6A50'):t.col,metal:t.met?1:0,tier:t.tier}; }
  if(b){ const k=BOTV[b.id]||['pants','pants']; v.bottom={kind:k[0],tile:k[1],col:b.col==='pants'?(g.pants||'#4A3A2A'):b.col,metal:b.met?1:0,tier:b.tier}; if(b.col2) v.bottom.greave=b.col2; }
  if(m) v.helm={style:m.style,col:m.col};
  if(o.boots) v.boots=1; if(o.fur) v.fur=1;
  return v;
}
if(V5){ BDE.vis=vis5; bustCanvas=(h,w,hh)=>BDE.bust(h,w,hh); }

/* ---------- 3D 그림 칸 ---------- */
ui.nameGift=true;
const E3=new Map(); let E3N=0;
const TH=new Map(); // 작은 초상화는 한 번 그려서 그림으로 보관
const heroKey=(h,m,dead)=>m+(dead?'x':'')+JSON.stringify([h.id||h.name,h.g,h.outfit||{},h.weapon&&h.weapon.kind]);
function e3(h,mode,o={}){
  if(!V5) return mode==='idle'||mode==='birth'?`<div class="old2d">${fig3d(h,o.dead,300,'idle')}</div>`:drawPortrait(Object.assign({},h,{flag:''}),!!o.dead);
  const k=heroKey(h,mode,o.dead), id='e'+(++E3N);
  if(mode==='thumb'){ if(TH.has(k)) return `<img class="e3d ready" alt="" src="${TH.get(k)}">`; const n=TK.has(k)?TK.get(k):(TK.set(k,'t'+TK.size),TK.get(k)); if(!TQ.some(x=>x.k===k)) TQ.push({k,n,h,dead:!!o.dead}); thumbRun(); return `<img class="e3d ready" alt="" data-th="${n}" src="${BLANK}">`; }
  E3.set(id,{h,mode,k,dead:!!o.dead,static:!!o.static}); return `<canvas class="e3d" data-e="${id}"${o.id?` id="${o.id}"`:''} aria-label="${esc(h.name||'전사')}"></canvas><span class="ldg">${mode==='thumb'?'':'전사를 부르는 중…'}</span>`;
}
function mount5(keep){
  document.querySelectorAll('canvas.e3d[data-e]').forEach(cv=>{ const d=E3.get(cv.dataset.e); if(!d) return; E3.delete(cv.dataset.e);
    const old=keep&&keep.get(d.k); if(old){ keep.delete(d.k); old.id=cv.id; cv.replaceWith(old); return; } // 화면을 다시 그려도 움직이던 전사는 그대로
    cv._k=d.k; BDE.mount(cv,{h:d.h,mode:d.mode,dead:d.dead,static:d.static,onReady:()=>{ if(d.mode==='birth'&&ui.onBirth) ui.onBirth(); },
      onFail:()=>{ const s=cv.nextElementSibling; if(s) s.textContent=''; cv.outerHTML=drawPortrait(Object.assign({},d.h,{flag:''}),d.dead); if(d.mode==='birth'&&ui.onBirth) ui.onBirth(); },
      onShout:()=>{ SND.play('roar',.8,{rate:d.h.g&&d.h.g.sex==='f'?1.24:1}); vib([30,30,60]); const b=cv.closest('.dhs'); if(b){ b.classList.remove('shout'); void b.offsetWidth; b.classList.add('shout'); } }}); });
  E3.clear();
}
/* 작은 얼굴 그림: 뒤에서 한 명씩 그려 그림 파일로 바꿔 끼운다. 화면에 그림판을 여러 개 두지 않아 깜박이지 않는다 */
const TK=new Map(), TQ=[], BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='; let thOn=false;
async function thumbRun(){ if(thOn) return; thOn=true; await new Promise(r=>setTimeout(r,120));
  while(TQ.length){ if(view==='battle'||view==='rolling'||BDE.studio.paused||ui.throneBusy||document.hidden){ await new Promise(r=>setTimeout(r,500)); continue; }
    const q=TQ.shift(); const els=()=>document.querySelectorAll(`img[data-th="${q.n}"]`); if(!els().length) continue; let s=null; try{ s=await BDE.thumb(q.h,q.dead); }catch(e){ console.warn('얼굴 그리기 실패',e); } if(!s) continue;
    TH.set(q.k,s); if(TH.size>140) TH.delete(TH.keys().next().value); els().forEach(x=>{ x.src=s; x.removeAttribute('data-th'); }); await new Promise(r=>setTimeout(r,70)); } thOn=false; }

/* ---------- 공통 틀 ---------- */
const IC={
  duel:'<path d="M4 3l9 9M3 4l1-1 3 .5M11.5 13.5l2-2 2 2-2 2zM15 15l5 5M20 3l-9 9M21 4l-1-1-3 .5M12.500 13.500l-2-2-2 2 2 2zM9 15l-5 5" />',
  me:'<path d="M5 11C5 6 8 3 12 3s7 3 7 8v2H5zM12 3v14M9 13v4l3 4 3-4v-4M5 13l1 5M19 13l-1 5"/>',
  shop:'<path d="M4 9h16l-1.300 11H5.300zM8 9V7a4 4 0 0 1 8 0v2M9 14h6"/>',
  rank:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 5H3.500c0 4 1.500 5.500 4 6M17 5h3.500c0 4-1.500 5.500-4 6M12 14v4M8 21h8M9.500 18h5"/>',
  gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>'
};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
topbar=function(){ return `<header class="top"><span class="brand">피의 결투</span><span class="topr"><span class="gpill" aria-label="골드 ${S.gold||0}"><i></i>${Math.round(S.gold||0).toLocaleString('ko-KR')}</span><button class="icbtn" data-act="tab" data-t="set" aria-label="설정">${icon('gear')}</button></span></header>`; };
function curNav(){ if(view==='rank'||view==='detail') return 'rank'; if(view==='card'||view==='home') return ui.tab==='shop'?'shop':ui.tab==='me'||ui.tab==='record'?'me':ui.tab==='set'?'':'duel'; return 'duel'; }
function navHtml(){ const c=curNav(); return `<nav class="bnav" aria-label="메뉴"><div>${[['duel','결투'],['me','전사'],['shop','상점'],['rank','명예의 전당']].map(([k,l])=>`<button data-act="x-nav" data-n="${k}" class="${c===k?'on':''}"${c===k?' aria-current="page"':''}>${icon(k)}${l}</button>`).join('')}</div></nav>`; }
const isNew=()=>!S.hero&&!S.fights&&!S.yard.length&&!(S.past||[]).length;
const NONAV=['battle','rolling','born','incoming','war','valhalla','nation'];

render=function(){
  if(view==='battle'&&ui.playing&&ui.playing===ui.rep&&$('#stage')) return; // 싸우는 중에는 화면을 처음부터 다시 그리지 않는다
  if((view==='rolling'&&ui.rolling||view==='born')&&$('#br3')) return; // 태어나는 중에는 다시 그리지 않는다
  if(!FT.valhalla&&view==='valhalla'||!FT.war&&view==='war') view=S.hero?'card':'home';
  clearTimeout(ui.timer); (ui.tms||[]).forEach(clearTimeout); ui.tms=[];
  if(ui.b5){ ui.b5.dispose(); ui.b5=null; } if(view!=='battle'){ ui.playing=null; SND.quiet(); if(V5) BDE.studio.resume(); }
  const keep=new Map(); if(V5&&view!=='battle') document.querySelectorAll('canvas.e3d').forEach(c=>{ if(c._k&&c._s&&!c._s.failed) keep.set(c._k,c); });
  const nobody=!S.hero&&(view==='home'||view==='card')&&(ui.tab||'stat')==='stat';
  const nav=!NONAV.includes(view)&&!isNew();
  app.innerHTML=(nobody?homeView():(views[view]||cardView)())+(nav?navHtml():'');
  document.body.classList.toggle('nobody',nobody&&isNew()); document.body.classList.toggle('full',!nav);
  document.body.classList.toggle('bview',view==='battle'); document.body.dataset.v=view==='battle'?'fight':['rolling','born'].includes(view)?'birth':nobody?'gate':(view==='card'||view==='home')&&curNav()==='duel'?'home':'page'; document.body.classList.toggle('v5',V5||view!=='battle'); document.body.classList.toggle('b2d',view==='battle'&&!V5);
  if(S.resetNotice&&!ui.notice){ ui.notice='세상이 다시 시작됐다. 모든 전사가 초기화되었다. (골드와 쿠폰은 그대로)'; S.resetNotice=0; saveState(); }
  const quiet=['battle','war','born','rolling','nation'].includes(view), top=h=>{ const t=app.querySelector('.top'); t?t.insertAdjacentHTML('afterend',h):app.insertAdjacentHTML('afterbegin',h); };
  if(S.pendingDuel&&!quiet&&view!=='invite'&&!(view==='card'&&curNav()==='duel')) top(`<section class="pendbar"><span>${S.pendingTo?esc(S.pendingTo)+'에게 ':''}보낸 결투장의 답을 기다리는 중</span><button class="linkbtn" data-act="cancelduel">거두기</button></section>`);
  if((ui.coupons||[]).length&&!(view==='card'&&ui.tab==='set')&&!quiet&&view!=='incoming'){ const c=ui.coupons[0];
    top(`<section class="inbox cpban"><b>${c.pay?'후원 고맙습니다':c.gift?'운영자가 선물을 보냈다':'후원 고맙습니다'}: ${couponTxt(c)}</b>${c.note&&!c.pay?`<i>"${esc(c.note)}"</i>`:''}<div><button class="btn primary" data-act="useCoupon" data-code="${esc(c.id)}">바로 받는다</button>${ui.coupons.length>1?`<button class="btn" data-act="couponGo">모두 보기 (${ui.coupons.length})</button>`:''}</div></section>`); }
  if((ui.inbox||[]).length&&S.hero&&!S.noInvite&&!quiet&&view!=='incoming'){ const it=ui.inbox[0];
    top(`<section class="inbox"><b>${esc(josa(it.name,'이','가'))} 너에게 결투장을 던졌다!</b>${it.letter?`<i>"${esc(it.letter)}"</i>`:''}${ui.inbox.length>1?`<span>외 ${ui.inbox.length-1}장 더</span>`:''}<div><button class="btn primary" data-act="inboxOpen" data-id="${it.id}">열어 본다</button><button class="btn" data-act="inboxNo" data-id="${it.id}">거절</button><button class="linkbtn" data-act="inboxBlock" data-id="${it.id}">차단</button></div></section>`); }
  if(ui.notice&&view!=='battle') top(`<section class="card note" role="status">${esc(ui.notice)} <button class="linkbtn" data-act="dismissnotice">닫기</button></section>`);
  const vk=view+'|'+(view==='card'||view==='home'?ui.tab||'stat':''); if(ui.vk!==vk){ ui.vk=vk; try{ window.scrollTo(0,0); }catch(_){} }
  if(V5&&view!=='battle') mount5(keep); else if(!V5) mount3d();
  if(!S.hero&&['home','card','incoming'].includes(view)&&V5&&window.DuelOnline) setTimeout(prepNext,350);
  if(view!=='battle'&&S.pendingReplay){ S.pendingReplay=null; saveState(); }
  { const t=document.querySelector('.scats .sct.on'), c=t&&t.parentElement; if(c&&c.scrollWidth>c.clientWidth) c.scrollLeft=t.offsetLeft-c.offsetLeft-(c.clientWidth-t.offsetWidth)/2; }
  if(view==='card'&&(ui.tab==='set'||(ui.tab==='shop'&&ui.scat==='name'))&&window.DuelOnline&&DuelOnline.watchCoupons) DuelOnline.watchCoupons(); // 쿠폰은 볼 일이 있을 때만 지켜본다
  if(view==='invite') warmInvite(300); // 카톡 카드를 미리 만들어 둔다
  if(view==='card'&&ui.tab==='shop'){ // 산 직후·골드 부족은 어디를 보고 있든 눈앞에 뜨게
    if(ui.askEquip){ const q=ui.askEquip; ui.askEquip=null; sheet(`<h2>${esc(q.name)}</h2><p>${fmtG(q.price)}로 샀다. 전사가 죽어도 네 것이다.</p><button class="btn primary" id="eqY">바로 장착</button><button class="linkbtn" data-x="1">나중에</button>`,(e,ov)=>{ if(e.target.id!=='eqY'||!S.hero) return; ov.remove(); if(q.k==='w') S.hero.weapon={...WEAPONS[q.i]}; else { const c=CLOTHES[q.i]; S.hero.outfit[c.slot]=c.id; } sync(S.hero,true); saveState(); SND.play('blade',.5); render(); }); SND.play('coin'); }
    else if(/모자라다/.test(ui.msg||'')){ const m=ui.msg; ui.msg=''; sheet(`<h2>골드가 모자라다</h2><p>${esc(m.replace(/ 더 죽이고 와라\.$/,''))}</p><p>결투에서 이기면 10~100골드를 얻는다. 킬이 많은 상대일수록 많이 준다. 연승하면 더 받고, 10연승부터는 두 배다.</p><button class="btn" data-x="1">닫기</button>`); } }
  if(S.gotName&&S.hero&&!quiet&&view!=='incoming'&&!document.querySelector('.sheet5')){ const n=S.gotName; S.gotName=0; saveState(); // 쿠폰이 들어오면 바로 쓰러 가게
    sheet(`<h2>이름변경 쿠폰이 도착했어요!</h2><p>쿠폰 ${n}장이 들어왔어요. 지금 가진 쿠폰은 모두 ${S.renameT||0}장이에요.</p><button class="cta" id="nmGo"><b>이름 바꾸러 가기</b></button><button class="linkbtn" data-x="1">나중에</button>`,(e,ov)=>{ if(!e.target.closest('#nmGo')) return; ov.remove(); ui.notice=''; ui.msg=ui.nameMsg=''; view='card'; ui.tab='shop'; ui.scat='name'; render(); const f=$('#nameInput'); if(f){ f.scrollIntoView({block:'center'}); f.focus(); } }); }
  if(view==='battle'){ ui.b3=null; ui.brk={}; try{ window.scrollTo(0,0); }catch(e){} play(); }
};

/* ---------- 첫 화면: 전사가 없을 때 ---------- */
homeView=function(){
  const last=S.yard[0], portal=`<button class="bigroll seal" data-act="roll" aria-label="전사로 태어나기"><img alt="" src="img/ui/seal.webp"><svg class="rune6" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 20V80M50 52L28 27M50 52L72 27"/></svg></button><button class="cta" data-act="roll"><b>${last?'다시 태어난다':'전사로 태어난다'}</b></button>`;
  return (isNew()?'':topbar())+`<section class="birth b5">${S.seasonNote?`<h1 class="ttl s5">시즌 ${SEASON.label||SEASON.no}</h1><p class="ttls">세상이 다시 시작됐다. 모두 새 전사로 태어난다. ${SEASON.wipe?'골드와 물건도 처음부터다. 쓰지 않은 이름변경 쿠폰은 그대로다.':'골드와 산 물건은 그대로다.'}</p>`:isNew()?`<h1 class="ttl">피의 결투</h1><p class="ttls">전사로 태어나 친구에게 결투장을 던져라. 받으면 싸우고, 지면 죽는다.</p>`:last?`<p class="ttls"><b>${esc(last.name)}</b>, ${last.wins}킬을 남기고 쓰러졌다.<br>무기와 옷, 골드는 그대로 남아 있다.</p>`:''}${portal}${ui.revenge?`<p class="ttls">태어나는 대로 <b>${esc(ui.revenge.name)}</b>에게 복수할 수 있다.</p>`:''}${isNew()?`<button class="linkbtn" data-act="x-restore">하던 게임이 있다 (복구 코드)</button>`:''}</section>`;
};

/* ---------- 결투 (홈) ---------- */
const LETTERS=['덤벼라. 겁나면 도망치든가.','네 이빨을 세어 주마.','오늘 까마귀가 배부르겠군.','도끼가 굶주렸다. 이리 와라.','발할라에 네 자리를 맡아 뒀다.'];
const rivalList=()=>Object.entries(S.rivals).map(([uid,r])=>Object.assign({uid},r)).sort((a,b)=>b.t-a.t);
function rivalRow(r){ return `<div class="riv"><span class="pt">${e3(Object.assign({name:r.name},r.h),'thumb')}</span><div><b class="n">${esc(r.name)}</b><span class="wl"><i class="w">${r.w}승</i> <i class="l">${r.l}패</i>${r.d?` ${r.d}무`:''}</span></div><button class="btn primary" data-act="x-rematch" data-uid="${esc(r.uid)}"${S.pendingDuel?' disabled':''}>${r.last==='l'?'복수':'한판 더'}</button></div>`; }
function duelHome(){
  const h=S.hero, rv=rivalList(), rev=ui.revenge&&!S.pendingDuel?ui.revenge:null;
  const side=`<div class="two">${rev?`<button class="btn" data-act="invite">친구에게 보내기</button>`:rv.length?`<button class="btn" data-act="x-rivals">맞수 ${rv.length}명</button>`:''}<button class="btn" data-act="accept"${rev||rv.length?'':' style="grid-column:1/3"'}>연습 결투</button></div>`;
  const act=S.pendingDuel?`<div class="wait6"><p><b>${S.pendingTo?esc(S.pendingTo)+'의 답을 기다린다':'친구의 답을 기다린다'}</b>받는 순간 바로 결투가 시작된다</p><div class="two">${S.pendingTo?'<button class="btn" data-act="accept">연습 결투</button>':'<button class="btn primary" data-act="invite">다시 보내기</button>'}<button class="btn" data-act="cancelduel">거두기</button></div></div>`
    :`<button class="cta" ${rev?`data-act="x-rematch" data-uid="${esc(rev.uid)}"`:'data-act="invite"'}><b>${rev?`${esc(rev.name)}에게 복수한다`:'결투장 던지기'}</b></button>${side}`;
  return topbar()+`<section class="home6"><header class="who"><div><h1 class="${winCls(h.wins)}">${esc(h.name)}</h1><p>${flg(h)}${esc(h.nick)}, ${fmtH(h.cm)}</p></div><div class="kills"><b>${h.wins}</b><span>처치</span></div></header><div class="stand">${e3(h,'idle')}</div><div class="acts6">${act}</div></section>`;
}
function rivalsSheet(){ sheet(`<h2>피를 본 사이</h2><div class="rlist">${rivalList().map(rivalRow).join('')}</div><button class="linkbtn" data-x="1">닫기</button>`,(e,ov)=>{ const b=e.target.closest('[data-act="x-rematch"]'); if(!b) return; ov.remove(); const r=S.rivals[b.dataset.uid]; if(S.hero) DuelOnline.sendTo({uid:b.dataset.uid,name:r.name}); }); mount5(); }

/* ---------- 전사 ---------- */
function meView(){
  const h=S.hero; if(!h) return `<p class="note center">전사가 없다. 먼저 태어나라.</p><button class="btn primary" data-act="x-nav" data-n="duel">태어나러 간다</button>`+graves();
  const best=Math.max(h.wins,...S.yard.map(y=>y.wins||0),0), box=(n,l)=>`<div class="rec"><b>${n}</b><span>${l}</span></div>`;
  return profile(h,{kills:h.wins,weapon:true,mine:true})+
    `<section class="card panel"><h2>전적</h2><div class="recs">${box(S.fights||0,'벌인 결투')}${box(best,'최다 처치')}${box(S.yard.length,'묻힌 전사')}</div>${S.hist.length?S.hist.slice(0,10).map(x=>`<div class="his"><b class="${x.o}">${{w:'승리',l:'패배',d:'무승부'}[x.o]}</b><div>${esc(x.n)}</div><span>${new Date(x.t).toLocaleDateString('ko-KR',{month:'numeric',day:'numeric'})}</span>${x.id?`<button class="btn sm" data-act="x-watch" data-id="${x.id}">다시 보기</button>`:''}</div>`).join(''):''}</section>`+graves();
}
function graves(){ if(!S.yard.length) return ''; return `<div class="sec"><h2>묘지</h2><span>${S.yard.length}명</span></div>`+S.yard.slice(0,8).map(y=>`<div class="riv"><span class="pt dead">${e3({g:y.g,name:y.name,cm:y.cm,outfit:{},weapon:null},'thumb',{dead:true})}</span><div><b class="n">${esc(y.name)}</b><span class="wl">${y.wins}킬 · ${esc(String(y.cause).slice(0,46))}</span></div><span></span></div>`).join(''); }
profile=function(h,opts){
  const alive=opts.alive!==false;
  const slot=opts.mine?`<label class="flagslot${h.flag?' has':''}" title="내 국기 설정"><span>${h.flag?flagSvg(h.flag,'flgbig'):'국기'}</span><select id="flagSel" aria-label="내 국기">${'<option value="">국기 없음</option>'+FLAGS.map(f=>`<option value="${f}"${h.flag===f?' selected':''}>${f} ${FLAGN[f]||''}</option>`).join('')}</select></label>`:'';
  return `<section class="dh"><div class="dhs">${e3(h,'idle',{dead:!alive})}<div class="dhn"><div><h1 class="${winCls(opts.kills)}">${opts.mine?'':flg(h)}${esc(h.name)}</h1><p>${esc(h.nick||'')}, ${fmtH(h.cm)}, ${fmtKg(h.kg)}${opts.status?`, ${opts.status}`:''}</p></div>${slot||`<div class="kills"><b>${opts.kills}</b><span>처치</span></div>`}</div></div></section>`+
    `<section class="card hero">${h.tags&&h.tags.length?`<div class="tags">${h.tags.map(t=>`<span class="tag${t[1]?' rare':''}">${t[0]}</span>`).join('')}</div>`:''}${opts.weapon?`<div class="wrow">${weaponLine(h)}</div>`:''}<div class="wrow">${outfitLine(h)}</div>${statSheet(h)}</section>`+
    `<details class="card"><summary>타고난 생김새 (1~10)</summary>${looksSheet(h)}</details>`;
};

/* ---------- 상점 ---------- */
itemIcon=c=>`<img class="ico" alt="" src="img/ui/${c.slot}_${c.id}.webp">`; weaponIcon=k=>`<img class="ico" alt="" src="img/ui/w_${k}.webp">`;
SHOPCATS.splice(0,SHOPCATS.length,['weapon','무기'],['armor','방어구'],['name','이름']); if(FT.sellGold) SHOPCATS.unshift(['gold','골드']);
const ARMCATS=[['helm','투구'],['top','상의'],['bottom','하의'],['etc','장화·모피']];
const COIN=n=>`<img class="ico" alt="" src="img/ui/coin${Math.min(4,n)}.webp">`;
const won=n=>Number(n).toLocaleString('ko-KR')+'원';
const goldRow=(p,i=0)=>`<button class="prod" data-act="x-buy" data-p="${p.id}">${p.gold?COIN(i+1):`<span class="ico nmseal">이름</span>`}<span>${p.gold?`<b>${p.gold.toLocaleString('ko-KR')} 골드${p.tag?`<i class="tg">${esc(p.tag)}</i>`:''}</b><em>${esc(p.name)}</em>${p.rename?`<em>이름변경 쿠폰 ${p.rename}장</em>`:''}`:`<b>${esc(p.name)}</b><em>전사 이름을 한 번 바꾼다</em>`}</span><span class="pr">${won(p.price)}</span></button>`;
function goldShop(){ return `<p class="note">골드로 무기와 옷을 산다. 산 물건은 전사가 죽어도 네 것으로 남는다.</p>`+PRODUCTS.map(goldRow).join('')+legalLine(); }
const helpMail=()=>String((window.BLOOD_DUEL_SUPPORT||{}).mail||'');
// 후원 기록: 환불을 요청할 때 적어 보낼 고유번호를 여기서 확인한다
const paidHtml=()=>(ui.paid||[]).length||helpMail()?`<section class="card panel nm6"><h2>내 후원 기록</h2>${(ui.paid||[]).length?`<ul class="paid6">${ui.paid.slice().reverse().map(x=>`<li><b>${esc(x.id)}</b><span>${x.at?new Date(x.at).toLocaleDateString('ko-KR'):''} ${x.refunded?'환불됨':x.used?'이름 바꾸는 데 씀':'쿠폰 안 씀'}</span></li>`).join('')}</ul>`:'<p>아직 후원 기록이 없어요.</p>'}${helpMail()?`<p>환불을 요청할 때는 위의 고유번호(BD로 시작하는 번호)와 보낸 금액을 메일로 보내 주세요. <a href="./legal.html#refund">환불 안내</a></p>`:''}</section>`:'';
function legalLine(){ const b=BIZ; return `<p class="legal">${b.company?`${esc(b.company)} · 대표 ${esc(b.owner)} · 사업자등록번호 ${esc(b.regNo)}${b.mailOrderNo?` · 통신판매업 ${esc(b.mailOrderNo)}`:''}<br>${esc(b.address)} · ${esc(b.phone)} · ${esc(b.email)}<br>`:''}${b.rating?`${esc(b.rating)}<br>`:''}<a href="./legal.html#terms">이용약관</a> · <a href="./legal.html#privacy">개인정보 처리방침</a>${helpMail()?' · <a href="./legal.html#refund">환불 안내</a>':''} · <a href="./legal.html#odds">뽑기 확률</a></p>`; }
shopHtml=function(){
  const h=S.hero, o=h.outfit||{}; let sc=ui.scat||'weapon'; if(ARMCATS.some(c=>c[0]===sc)){ ui.arm=sc; sc='armor'; } if(!SHOPCATS.some(c=>c[0]===sc)) sc='weapon'; ui.scat=sc; const cat=sc==='armor'?(ui.arm||'helm'):sc; let ty=ui.tryOn; if(ty&&(ty.k==='w')!==(cat==='weapon')) ty=ui.tryOn=null;
  const tabs=`<div class="scats">${SHOPCATS.map(([k,l])=>`<button class="sct${sc===k?' on':''}" data-act="scat" data-c="${k}">${l}</button>`).join('')}</div>`+(sc==='armor'?`<div class="subs6" role="group" aria-label="방어구 종류">${ARMCATS.map(([k,l])=>`<button class="${cat===k?'on':''}" aria-pressed="${cat===k}" data-act="x-arm" data-c="${k}">${l}</button>`).join('')}</div>`:'');
  if(cat==='gold') return tabs+`<section class="gold5">${goldShop()}</section>`;
  const nm=PRODUCTS.find(p=>!p.gold&&p.rename);
  if(cat==='name') return tabs+`<section class="card panel nm6"><h2>게임을 후원해주시면 이름변경 쿠폰을 드려요!</h2><p>한 번에 1,000원씩 후원하실 때마다 쿠폰 1장을 드려요. 쿠폰 1장으로 전사 이름을 한 번 바꿀 수 있어요.</p>${nm?`<button class="cta" data-act="x-buy" data-p="${nm.id}"><b>${won(nm.price)} 후원하기</b></button>`:''}${S.ask?`<p class="note">입금을 기다리고 있어요. 입금자명: <b>${esc(S.ask.id)}</b></p>`:''}</section>
    <section class="card panel nm6"><h2>이름 바꾸기</h2><p>지금 이름은 <b>${esc(h.name)}</b>, 가진 쿠폰은 <b>${S.renameT||0}장</b>이에요.</p><div class="namerow"><input id="nameInput" maxlength="12" placeholder="새 이름 (2~12자)" autocomplete="off" aria-label="새 이름" value="${esc(ui.nameTry||'')}"><button class="btn" data-act="rename">바꾸기</button></div><p class="nmsg" id="nameMsg" role="status">${esc(ui.nameMsg||'')}</p></section>${paidHtml()}
    <section class="card panel nm6"><h2>후원 전에 꼭 읽어 주세요</h2>
      <h3>전사가 죽으면</h3><ul><li><b>죽은 전사는 되살릴 수 없어요.</b> 결투에서 지고 상대가 살려주지 않으면 그 전사는 끝이에요.</li><li>쿠폰으로 바꾼 이름도 전사와 함께 사라져요. 새 전사의 이름을 지으려면 쿠폰이 새로 필요해요.</li><li>쓰지 않은 쿠폰, 골드, 무기, 방어구는 전사가 죽어도 그대로 남아요.</li></ul>
      <h3>쓸 수 없는 이름</h3><ul><li>욕설, 음란한 말, 혐오 표현이 들어간 이름은 쓸 수 없어요. 글자 사이에 숫자나 띄어쓰기를 넣어도 막혀요.</li><li>운영자나 관리자로 보이는 이름은 쓸 수 없어요.</li><li>다른 사람이 쓰고 있는 이름은 쓸 수 없어요. 띄어쓰기나 영어 대소문자만 다른 이름도 같은 이름으로 봐요.</li><li>한글, 영어, 숫자, 띄어쓰기로 2자부터 12자까지 쓸 수 있어요.</li></ul>
      <h3>쿠폰을 쓸 때</h3><ul><li>이름이 바뀌었을 때만 쿠폰이 줄어요. 쓸 수 없는 이름이면 쿠폰은 그대로예요.</li><li>보낸 결투장의 답을 기다리는 동안에는 바꿀 수 없어요.</li><li>결투에서 도망치면 다음에 이길 때까지 이름이 '비겁한 겁쟁이'로 바뀌어요.</li><li>쿠폰은 지금 쓰는 기기에 저장돼요. 설정에서 복구 코드를 만들어 두면 폰을 바꿔도 되찾을 수 있어요.</li></ul></section>`;
  const show=ty?Object.assign({},h,{outfit:Object.assign({},o,ty.k==='c'?{[CLOTHES[ty.i].slot]:CLOTHES[ty.i].id}:{}),weapon:ty.k==='w'?Object.assign({},WEAPONS[ty.i]):h.weapon}):h;
  const list=cat==='weapon'?WEAPONS.map((w,i)=>({k:'w',i,name:w.name,ic:weaponIcon(w.kind),t:[1,3,5,7,9][i]||0,off:w.off,key:'w:'+w.kind,price:w.price,on:!!(h.weapon&&h.weapon.kind===w.kind),v:w.atk})):CLOTHES.map((c,i)=>({k:'c',i,name:c.name,ic:itemIcon(c),t:c.tier,slot:c.slot,key:c.slot+':'+c.id,price:c.price,on:o[c.slot]===c.id,v:c.def})).filter(x=>cat==='etc'?(x.slot==='boots'||x.slot==='fur'):x.slot===cat).sort((a,b)=>a.t-b.t);
  const slots=list.filter(x=>!x.off).map(x=>{ const own=!x.price||owns(x.key), sel=ty&&ty.k===x.k&&ty.i===x.i; return `<button class="slot${sel?' sel':''}${x.on?' eq':''}${own?' own':''}" data-act="x-try" data-k="${x.k}" data-i="${x.i}" style="--tc:${TIER_C(x.t)}" aria-pressed="${!!sel}">${x.ic}<b>${x.name}</b><em>${x.on?'착용 중':own?'보유':Math.round(x.price).toLocaleString('ko-KR')}</em></button>`; }).join('');
  const cur=ty&&list.find(x=>x.k===ty.k&&x.i===ty.i); let bar;
  if(cur){ const now=list.find(x=>x.on&&(cat!=='etc'||x.slot===cur.slot)), d=cur.v-(now?now.v:0), own=!cur.price||owns(cur.key), st=cat==='weapon'?'공격':'맷집';
    bar=`<div class="buyb"><div><b>${cur.name}</b><span>${st} +${cur.v}${cur.on?'':d?` <i class="${d>0?'up':'dn'}">${d>0?'지금보다 '+d+' 높다':'지금보다 '+(-d)+' 낮다'}</i>`:''}</span></div>${cur.on?`<button class="btn" data-act="${cur.k==='w'?'unequip':'strip'}" data-i="${cur.i}">벗기</button>`:`<button class="btn primary" data-act="${cur.k==='w'?'buy':'wear'}" data-i="${cur.i}">${own?'장착':`<img alt="" src="img/ui/coin1.webp">${Math.round(cur.price).toLocaleString('ko-KR')}`}</button>`}</div>`; }
  else bar=`<div class="buyb idle"><div><b>공격 +${h.weapon?h.weapon.atk:0} 맷집 +${outfitDef(h)}</b><span>물건을 누르면 입어 볼 수 있다</span></div></div>`;
  return `<section class="shop6"><div class="shead"><div class="fit">${e3(show,'idle')}</div>${tabs}</div><div class="slots6">${slots}</div></section>${bar}`;
};

/* ---------- 결제 ---------- */
function sheet(html,on){ document.querySelectorAll('.sheet5').forEach(x=>x.remove()); const ov=document.createElement('div'); ov.className='sheet5'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.innerHTML=`<div>${html}</div>`; document.body.append(ov); ov.addEventListener('click',e=>{ if(e.target===ov||e.target.closest('[data-x]')){ ov.remove(); return; } on&&on(e,ov); }); return ov; }
/* 이름변경권: 신청 번호를 입금자명으로 적어 보내면 저절로 지급 */
function askSheet(p){
  const A=window.BLOOD_DUEL_SUPPORT||{}, acct=String(A.account||'');
  const ov=sheet(`<h2>${won(p.price)} 후원하기</h2><p>아래 계좌로 <b>${won(p.price)}</b>을 보내 주시면 이름변경 쿠폰 1장이 자동으로 들어와요. 입금자명을 그대로 적어 주셔야 해요.</p>
    <div class="askl"><small>보낼 곳</small><b>${esc(A.bank||'')} ${esc(acct)}</b><em>${esc(A.holder||'')}</em><button class="btn sm" id="askAc" data-cp="${esc(acct.replace(/[^0-9]/g,''))}" disabled>계좌 복사</button></div>
    <div class="askl hot"><small>입금자명</small><b id="askId">…</b><em>받는 분 통장 표시에 적어 주세요</em><button class="btn sm" id="askCp" data-cp="" disabled>복사</button></div>
    <p class="note" id="askMsg" role="status">번호를 받고 있어요.</p><p class="note">죽은 전사는 되살릴 수 없고, 바꾼 이름도 함께 사라져요. 미성년자는 부모님 허락을 먼저 받아 주세요.</p><button class="linkbtn" data-x="1">닫기</button>`,(e,o)=>{ const b=e.target.closest('[data-cp]'); if(!b||!b.dataset.cp) return; const t=b.textContent, ok=()=>{ b.textContent='복사됨'; setTimeout(()=>b.textContent=t,1300); }; try{ navigator.clipboard.writeText(b.dataset.cp).then(ok,()=>prompt('복사하세요',b.dataset.cp)); }catch(_){ prompt('복사하세요',b.dataset.cp); } if(b.id==='askAc') askWarn(o.querySelector('#askId').textContent,p); });
  ov.classList.add('askw'); const m=ov.querySelector('#askMsg');
  DuelOnline.ask().then(id=>{ ov.querySelector('#askId').textContent=id; const c=ov.querySelector('#askCp'); c.dataset.cp=id; c.disabled=ov.querySelector('#askAc').disabled=false; m.innerHTML='<i class="dot"></i>입금을 기다리고 있어요. 들어오면 이 화면으로 바로 와요. 창을 닫아도 괜찮아요.'; }).catch(e=>{ console.error(e); m.textContent='번호를 받지 못했어요. 잠시 뒤에 다시 열어 주세요.'; });
}
/* 계좌를 복사하면 은행 앱으로 가기 전에 입금자명과 금액을 한 번 더 크게 알린다 */
function askWarn(id,p){ const w=document.createElement('div'); w.className='sheet5 askw mid6'; w.setAttribute('role','alertdialog'); w.setAttribute('aria-modal','true'); w.setAttribute('aria-labelledby','awT');
  w.innerHTML=`<div><h2 id="awT">입금자명을 꼭 확인하세요!</h2><p>계좌번호를 복사했어요. 보낼 때 입금자명을 이렇게 바꿔 주세요.</p><strong class="bigid">${esc(id)}</strong><p class="only6">꼭 <b>${won(p.price)}</b>만 보내 주세요. ${won(p.price)}보다 많이 후원하면 이름변경 쿠폰이 자동으로 들어오지 않아요.</p><button class="cta" data-x="1"><b>확인했어요</b></button></div>`;
  document.body.append(w); w.addEventListener('click',e=>{ if(e.target.closest('[data-x]')) w.remove(); }); w.querySelector('.cta').focus({preventScroll:true}); }
/* 이름 검사: 글자 → 비속어 → 중복 (서버) */
const nameBad=v=>{ const t=v.normalize('NFKC').toLowerCase(), k=t.replace(/[^가-힣a-z]/g,'');
  if(!/^[가-힣A-Za-z0-9 ]+$/.test(v)) return '한글, 영어, 숫자, 띄어쓰기만 쓸 수 있어요.'; if(t.replace(/ /g,'').length<2) return '이름은 2자 이상이어야 해요.';
  if(/운영자|관리자|운영진|admin|비겁한겁쟁이/.test(k)) return '운영자로 보이거나 게임에서 따로 쓰는 이름은 쓸 수 없어요.';
  if(/씨발|시발(?!점)|씨팔|시팔|쉬발|씨바|시바(?=새|놈|년|$)|쓰발|썅|쌍년|쌍놈|개새|개색|새끼|쌔끼|병신|븅신|빙신|지랄|염병|좆|존나|씹|보지|자지|섹스|쎅스|섹파|야동|포르노|창녀|창년|갈보|걸레|강간|윤간|딸딸이|자위(?!대)|느금|니애미|니에미|니미|애미|에미뒤|엠창|미친놈|미친년|개년|개놈|한남충|한녀|김치녀|된장녀|맘충|급식충|일베|쪽바리|짱깨|짱개|깜둥이|검둥이|장애인새|히틀러|자살|fuck|fuk|shit|bitch|asshole|dickhead|nigg|cunt|porn|sex|pussy|penis|vagina|rape|slut|whore|hitler/.test(k)) return '욕설이나 음란한 말, 혐오 표현은 쓸 수 없어요.'; return ''; };
async function renameHero(b){
  const v=(($('#nameInput')||{}).value||'').normalize('NFC').replace(/\s+/g,' ').trim().slice(0,12), say=m=>{ ui.nameMsg=m; const e=$('#nameMsg'); if(e) e.textContent=m; }; ui.nameTry=v; const h=S.hero; if(!h) return;
  if(S.pendingDuel) return say('보낸 결투장의 답을 기다리는 동안에는 바꿀 수 없어요.'); if(!v) return say('새 이름을 적어 주세요.'); if(v===h.name) return say('지금 이름과 같아요.');
  const bad=nameBad(v); if(bad) return say(bad); if(!(S.renameT>0)) return say('이름변경 쿠폰이 없어요. 위에서 후원하시면 드려요.');
  b.disabled=true; say('쓸 수 있는 이름인지 확인하고 있어요.');
  let r; try{ r=await DuelOnline.claimName(v); }catch(e){ console.warn('이름 확인 실패',e&&e.code||e); r='error'; } b.disabled=false;
  if(r!=='ok') return say(r==='taken'?'이미 다른 사람이 쓰고 있는 이름이에요. 쿠폰은 그대로예요.':'지금은 확인하지 못했어요. 쿠폰은 그대로니 잠시 뒤에 다시 해 주세요.');
  if(S.hero!==h||!(S.renameT>0)) return; S.renameT--; if(window.DuelOnline&&DuelOnline.spendPaid) DuelOnline.spendPaid(); h.name=v; delete h.realName; sync(h,true); saveState(); ui.nameTry=''; ui.nameMsg=`이제 '${v}'예요. 남은 쿠폰은 ${S.renameT}장이에요.`; SND.play('coin'); if(view==='card') render();
}
function buySheet(id){
  const p=PRODUCTS.find(x=>x.id===id); if(!p) return; const gets=[p.gold?`${p.gold.toLocaleString('ko-KR')} 골드`:'',p.rename?`이름변경 쿠폰 ${p.rename}장`:''].filter(Boolean).join(' + ');
  if(!PAY.enabled&&!p.gold&&p.rename&&p.price===1000) return askSheet(p);
  if(!PAY.enabled) return sheet(`<h2>${esc(p.name)}</h2><p><b>${gets}</b> · ${won(p.price)}</p><p>카드 결제는 준비 중이다. 지금은 계좌이체로 신청하면, 운영자가 입금을 확인한 뒤 이 게임 화면으로 바로 보내 준다.</p><a class="btn primary" href="${SUPPORT_URL}?amount=${p.price}${p.gold?'':'&item=name'}">계좌이체로 신청하기</a><button class="linkbtn" data-x="1">닫기</button>`);
  sheet(`<h2>${esc(p.name)}</h2><p><b>${gets}</b></p><p>결제 금액 <b>${won(p.price)}</b> (부가세 포함)</p>
    <label class="ck"><input type="checkbox" id="payOk"><span>구매 내용을 확인했고 결제에 동의한다. 미성년자는 부모님(법정대리인)의 동의가 필요하며, 동의 없이 결제하면 취소할 수 있다.</span></label>
    <button class="btn primary" id="payGo" disabled>${won(p.price)} 결제하기</button><p class="note" id="payMsg" role="status"></p><button class="linkbtn" data-x="1">그만둔다</button>`,(e,ov)=>{
      if(e.target.id==='payOk') ov.querySelector('#payGo').disabled=!e.target.checked;
      if(e.target.id==='payGo'){ const b=e.target, m=ov.querySelector('#payMsg'); b.disabled=true; m.textContent='결제창을 여는 중…'; DuelOnline.pay(p).catch(er=>{ console.error(er); m.textContent=er&&er.code==='USER_CANCEL'?'결제를 취소했다.':'결제창을 열지 못했다. 잠시 뒤 다시 시도해라.'; b.disabled=false; }); } });
}

/* ---------- 설정 ---------- */
settingsHtml=function(){
  const seg=(act,cur,l)=>`<span class="seg" role="group">${l.map(([v,t])=>`<button data-act="${act}" data-v="${v}" class="${String(cur)===String(v)?'on':''}" aria-pressed="${String(cur)===String(v)}">${t}</button>`).join('')}</span>`;
  return (ui.isAdmin?`<a class="btn adminbtn" href="./support.html?admin">운영자 · 입금 확인 페이지</a>`:'')+
  `<section class="card panel"><h2>설정</h2><div class="setl"><div>소리${seg('x-snd',!!S.sound,[[true,'켬'],[false,'끔']])}</div><div>진동${seg('x-vib',!!S.vibe,[[true,'켬'],[false,'끔']])}</div>${V5?`<div>그래픽${seg('x-q',S.gfx.q,[['high','높음'],['mid','보통'],['low','낮음']])}</div>`:''}<div>결투장 받기${seg('x-inv',!S.noInvite,[[true,'받음'],[false,'거부']])}</div></div>${(S.blocked||[]).length?`<button class="linkbtn" data-act="unblock">차단한 ${S.blocked.length}명 모두 풀기</button>`:''}</section>`+
  `<section class="card panel"><h2>내 골드와 물건 지키기</h2>${S.saveCode?`<p class="note">이 코드가 있으면 폰을 바꾸거나 다른 앱에서 열어도 골드, 무기, 옷, 전사를 되찾을 수 있다. 남에게 보여주지 마라.</p><div class="bcode" id="bcode">${esc(S.saveCode.replace(/(.{4})(?=.)/g,'$1-'))}</div><button class="btn" data-act="x-copycode">복구 코드 복사</button><p class="note" id="saveMsg">${esc(ui.saveMsg||(S.saveAt?'자동 저장되고 있다.':'저장을 준비하는 중…'))}</p>`:`<p class="note">지금은 이 브라우저에만 저장된다. 브라우저 기록을 지우면 산 물건까지 사라진다. 복구 코드를 만들어 두면 안전하다.</p><button class="btn primary" data-act="x-mkcode">복구 코드 만들기</button><p class="note" id="saveMsg">${esc(ui.saveMsg||'')}</p>`}<button class="linkbtn" data-act="x-restore">다른 기기의 복구 코드 입력</button></section>`+
  `<section class="card panel"><h2>쿠폰</h2><div class="redeem"><input id="codeRedeem" maxlength="16" placeholder="쿠폰 코드" autocomplete="off" autocapitalize="characters" aria-label="쿠폰 코드"><button class="btn" data-act="redeem">받기</button></div><div class="note" id="redeemMsg" role="status">${esc(ui.rmsg||'')}</div>${couponList()}</section>`+
  `<section class="card panel"><div class="setl"><a href="./legal.html#terms">이용약관</a><a href="./legal.html#privacy">개인정보 처리방침</a>${helpMail()?'<a href="./legal.html#refund">환불 안내</a>':''}<a href="./legal.html#odds">뽑기 확률</a><a href="./legal.html#credits">만든 것과 빌린 것</a></div></section>`+
  `<section class="card panel"><h2>처음부터 다시</h2><p class="note">전사, 묘지, 전적이 모두 사라진다. 골드와 산 물건, 쿠폰은 남는다.</p>${ui.confirmReset?`<div class="confirm"><button class="btn danger" data-act="reset">모두 지운다</button><button class="btn" data-act="noreset">취소</button></div>`:`<button class="btn" data-act="askreset">처음부터 다시 하기</button>`}</section>`;
};
function restoreSheet(){ sheet(`<h2>복구 코드 입력</h2><p>예전 기기의 설정 화면에 있던 20자리 코드다.${S.hero?' 지금 이 기기의 전사와 골드는 그 기록으로 바뀐다.':''}</p><input id="rsIn" maxlength="28" placeholder="ABCD-EFGH-…" autocomplete="off" autocapitalize="characters" aria-label="복구 코드"><button class="btn primary" id="rsGo">되찾기</button><p class="note" id="rsMsg" role="status"></p><button class="linkbtn" data-x="1">닫기</button>`,(e,ov)=>{ if(e.target.id!=='rsGo') return; const m=ov.querySelector('#rsMsg'), v=ov.querySelector('#rsIn').value.toUpperCase().replace(/[^A-Z0-9]/g,''); if(v.length!==20){ m.textContent='20자리를 모두 적어라.'; return; } e.target.disabled=true; m.textContent='찾는 중…';
    DuelOnline.restore(v).then(ok=>{ if(ok){ ov.remove(); ui.notice='기록을 되찾았다.'; ui.tab='stat'; view=S.hero?'card':'home'; render(); } else { m.textContent='그런 코드는 없다. 다시 확인해라.'; e.target.disabled=false; } }).catch(er=>{ console.error(er); m.textContent='서버에 연결하지 못했다. 잠시 뒤 다시 시도해라.'; e.target.disabled=false; }); }); }

cardView=function(){
  const t=ui.tab||'stat';
  if(t==='shop') return topbar()+(S.hero?shopHtml():(FT.sellGold&&ui.scat==='gold'?`<section class="card panel shop2"><h2>골드</h2>${goldShop()}</section>`:`<p class="note center">물건을 걸칠 몸이 없다. 먼저 태어나라.</p><button class="btn primary" data-act="x-nav" data-n="duel">태어나러 간다</button>`));
  if(t==='me'||t==='record') return topbar()+meView();
  if(t==='set') return topbar()+settingsHtml();
  return S.hero?duelHome():homeView();
};
views.card=views.home=()=>cardView();

/* ---------- 명예의 전당 ---------- */
/* 1~3등은 왕좌에 앉은 모습(3D 장면 한 장), 4등부터는 줄로 */
const THR=new Map(); // 같은 세 사람이면 다시 그리지 않는다
const thrKey=l=>l.map(e=>heroKey(e,'thr',!e.alive)).join('|');
async function throneRun(l){ const k=thrKey(l); if(THR.has(k)||ui.throneBusy) return; ui.throneBusy=true; let s=null;
  try{ if(BDE.studio.paused) BDE.studio.resume(); const cv=await BDE.thrones(l.map(e=>({h:e,dead:!e.alive})),1080,880); s=cv.toDataURL('image/webp',.9); }catch(e){ console.warn('왕좌 그리기 실패',e); } ui.throneBusy=false; THR.set(k,s||''); if(THR.size>6) THR.delete(THR.keys().next().value);
  const im=$('#thrImg'); if(view==='rank'&&im&&im.dataset.k===hash5(k)){ if(s){ im.onload=()=>im.classList.add('on'); im.src=s; } } else if(view==='rank'){ const t=rankTop(); if(t.length) throneRun(t); } }
const hash5=s=>{ let h=5381; for(let i=0;i<s.length;i++) h=(h*33^s.charCodeAt(i))>>>0; return h.toString(36); };
const rankAll=()=>{ const valh=ui.realm==='valh', all=ui.season===1&&FT.season1?(ui.board1||[]):boardList(); return all.filter(e=>valh?!e.alive:e.alive).slice(0,30); }, rankTop=()=>rankAll().slice(0,3);
function rankBody(){
  const list=rankAll(), myId=S.hero&&S.hero.id, top=list.slice(0,3); if(!list.length) return `<p class="note center">${ui.boardErr?'명부를 불러오지 못했다. 인터넷을 확인해라.':ui.board?'아직 아무도 없다.':'명부를 펼치는 중…'}</p>`;
  const seat=i=>{ const e=top[i]; return e?`<button class="seat6 s${i+1}" data-act="detail" data-id="${e.id}"><i>${i+1}</i><b class="${winCls(e.kills)}">${esc(e.name)}</b><span>${e.flag?flagSvg(e.flag,'flgrow'):''}${e.kills}킬${e.id===myId?', 나':''}</span></button>`:`<div class="seat6 none s${i+1}"><i>${i+1}</i><b>빈 왕좌</b></div>`; };
  const k=thrKey(top), im=V5?`<div class="thr6"><img id="thrImg" alt="왕좌에 앉은 1등, 2등, 3등" data-k="${hash5(k)}" class="${THR.get(k)?'on':''}" src="${THR.get(k)||BLANK}">${[1,0,2].map(i=>top[i]?`<button class="hit6" data-act="detail" data-id="${top[i].id}" aria-label="${esc(top[i].name)} 자세히 보기"></button>`:'<span></span>').join('')}</div>`:`<div class="thr6 flat">${[1,0,2].map(i=>top[i]?`<div>${drawPortrait(Object.assign({},top[i],{flag:''}),!top[i].alive)}</div>`:'<span></span>').join('')}</div>`;
  const rows=list.slice(3).map((e,i)=>`<button class="rrow${e.id===myId?' me':''}" data-act="detail" data-id="${e.id}"><span class="rk">${i+4}</span><span class="pt">${e3(e,'thumb',{dead:!e.alive})}</span><span class="rf">${e.flag?flagSvg(e.flag,'flgrow'):'<i class="noflag"></i>'}</span><span class="rn"><b class="${winCls(e.kills)}">${esc(e.name)}</b><em>${esc(e.nick||'')}${e.id===myId?', 나':''}</em></span><span class="rkl"><b>${e.kills}</b>킬</span></button>`).join('');
  if(V5) setTimeout(()=>{ if(view==='rank') throneRun(top); },60); return `<section class="pod6">${im}<div class="seats6">${seat(1)}${seat(0)}${seat(2)}</div></section><section class="rank5">${rows}</section>`; }
// 명부가 도착했을 때: 바뀐 게 없으면 그대로 두고, 바뀌었으면 명단만 갈아 끼운다 (화면 전체를 다시 그리면 번쩍인다)
const rankSig=()=>hash5(rankAll().map(e=>e.id+e.kills+e.name+(e.flag||'')+JSON.stringify([e.outfit,e.weapon&&e.weapon.kind])).join('|')+(ui.realm||'')+(ui.boardErr?1:0)+(ui.board?1:0));
ui.rankRefresh=()=>{ const w=$('#rankw'); if(!w){ render(); return; } const s=rankSig(); if(w.dataset.s===s) return; w.dataset.s=s; w.innerHTML=rankBody(); };
rankView=function(){
  const valh=ui.realm==='valh', tabs=`<div class="subt"><button class="${valh?'':'on'}" data-act="realm" data-r="live">살아있는 전사</button><button class="${valh?'on':''}" data-act="realm" data-r="valh">쓰러진 전설</button></div>`;
  return topbar()+`<div class="sec"><h2>명예의 전당</h2><span>시즌 ${SEASON.label||SEASON.no}${SEASON.since?`, ${SEASON.since} 시작`:''}</span></div>`+tabs+`<div id="rankw" data-s="${rankSig()}">${rankBody()}</div>`;
};
views.rank=()=>rankView();

/* ---------- 결투장 보내기 / 받기 ---------- */
let warmT=0; function warmInvite(ms){ clearTimeout(warmT); warmT=setTimeout(()=>{ if(view==='invite'&&S.hero&&window.DuelOnline&&DuelOnline.prepareKakao) DuelOnline.prepareKakao(); },ms); }
document.addEventListener('input',e=>{ if(e.target.id==='letter'){ ui.letter=e.target.value.slice(0,200); warmInvite(900); } });
views.invite=inviteView=function(){
  const h=S.hero; if(!h) return homeView(); const L=ui.letter||'';
  return topbar()+`<section class="duelcard">${e3(h,'bust',{static:true})}<div class="cap"><h1 class="${winCls(h.wins)}">${flg(h)}${esc(h.name)}</h1><p>${fmtH(h.cm)} · ${h.wins}킬</p><p class="q" id="lq">${L?esc(L):'한마디를 적거나 골라라'}</p></div></section>`+
    `<div class="lets">${LETTERS.map((t,i)=>`<button data-act="x-let" data-i="${i}" class="${L===t?'on':''}">${t}</button>`).join('')}</div>`+
    `<label class="sr" for="letter">친구에게 할 말</label><textarea id="letter" maxlength="200" rows="2" placeholder="직접 쓰기 (200자까지)">${esc(L)}</textarea>`+
    `<button class="cta kk" data-act="x-send" data-s="kakao"><b>카카오톡으로 보내기</b><span>친구를 고르면 결투장 카드가 간다</span></button>`+
    `<div class="two">${navigator.share?'<button class="btn" data-act="x-send" data-s="share">다른 앱으로</button>':''}<button class="btn"${navigator.share?'':' style="grid-column:1/3"'} data-act="copycode">링크 복사</button></div>`+
    `<div class="note center" id="sendmsg" role="status">${esc(ui.msg||'먼저 받는 한 사람과 싸운다.')}</div><textarea id="codeshow" rows="3" readonly style="display:none" aria-label="결투 링크"></textarea>`+
    `<details class="card codebox"><summary>친구에게 받은 링크 열기</summary><textarea id="codeIn" rows="2" placeholder="받은 메시지를 그대로 붙여넣기" autocomplete="off" aria-label="결투 링크"></textarea><div class="note" id="codemsg">${esc(ui.codemsg||'')}</div><button class="btn" data-act="joincode">결투장 열기</button></details>`;
};
function cmpHtml(a,b){ const L=[['키',fmtH(a.cm),fmtH(b.cm),a.cm,b.cm],['체력',a.maxhp,b.maxhp],['근력',a.st.str,b.st.str],['속도',a.st.spd,b.st.spd],['맷집',a.st.def+outfitDef(a),b.st.def+outfitDef(b)],['무기',a.weapon?a.weapon.name:'맨주먹',b.weapon?b.weapon.name:'맨주먹',a.weapon?a.weapon.atk:0,b.weapon?b.weapon.atk:0]];
  return `<section class="card cmp"><div><b>${esc(a.name)}</b><span>대</span><b>${esc(b.name)}</b></div>${L.map(([n,x,y,p,q])=>{ p=p??x; q=q??y; return `<div><b class="${p>q?'hi':''}">${x}</b><span>${n}</span><b class="${q>p?'hi':''}">${y}</b></div>`; }).join('')}</section>`; }
views.incoming=incomingView=function(){
  const f=ui.incoming; if(!f) return cardView();
  const pay=S.hero?winPay(S.hero,f,streakOf(S.hero)+1):null;
  return `<header class="top"><span class="brand">피의 결투</span></header><section class="duelcard">${e3(f,'bust')}<div class="cap"><h1 class="${winCls(f.wins)}">${flg(f)}${esc(f.name)}</h1><p>${esc(f.nick)} · ${fmtH(f.cm)} · ${f.wins}킬</p>${f.letter?`<p class="q">${esc(f.letter).replace(/\n/g,'<br>')}</p>`:`<p class="q">너에게 결투를 신청한다.</p>`}</div></section>`+
    (S.hero?cmpHtml(S.hero,f)+`<p class="note center">이기면 <b class="gold">${fmtG(pay.total)}</b>${pay.pct?` (${pay.n}연승 +${pay.pct}%)`:''}</p>`+(S.pendingDuel?`<p class="note center">여기서 죽으면 보내 둔 결투장은 자동으로 거둬진다.</p>`:'')+`<button class="cta" data-act="acceptin"><b>덤벼라</b><span>지면 ${esc(josa(S.hero.name,'은','는'))} 죽는다. 산 물건은 남는다</span></button>`
      :`<button class="cta" data-act="roll"><b>전사로 태어나 맞선다</b><span>설치도 가입도 없이 바로 시작</span></button>`)+
    `<div class="note center" id="sendmsg" role="status">${esc(ui.msg||'')}</div><button class="linkbtn" data-act="declinein">꽁무니를 뺀다</button>`;
};
views.detail=detailView;

/* ---------- 탄생: 한 부위씩 이리저리 바뀌다가 정해진다 ---------- */
const lv=(v,a)=>v>=8?a[2]:v<=3?a[0]:a[1];
const BSTEPS=[ // key, 이름, 그 부위의 유전자, 카메라(0 전신 ~ 1 얼굴), 설명
  ['body','몸통',['build','muscle','bulk','shoulder','neck','headSize','bust','uw','tattoo'],0,g=>g.bulk>2.5||g.p.muscle>=9?'근육 덩어리':g.p.build>=8?'산더미 같은 거구':g.p.build<=3?'말라깽이':g.p.shoulder>=8?'떡 벌어진 어깨':'다부진 몸'],
  ['arm','팔',['armLen','armOk','armPose'],0,g=>g.armOk&&g.armOk.includes(false)?'외팔이':lv(g.p.armLen,['짧은 팔','단단한 팔','무릎까지 오는 팔'])],
  ['leg','다리',['legLen','legOk','legPose'],0,g=>g.legOk&&g.legOk.includes(false)?'외다리':lv(g.p.legLen,['짧은 다리','튼튼한 다리','긴 다리'])],
  ['tall','키',['cm'],0,g=>fmtH(g.cm)],
  ['skin','피부',['skin','freck'],.45,g=>g.freck?'주근깨 난 피부':g.skin<=2?'눈처럼 흰 피부':g.skin<=4?'볕에 그을린 피부':g.skin<=6?'구릿빛 피부':'밤처럼 짙은 피부'],
  ['face','얼굴형',['faceW','faceLen','jaw','scar'],1,g=>g.scar?'흉터 있는 얼굴':g.p.jaw>=8?'돌 같은 턱':g.p.faceLen>=7?'긴 얼굴':g.p.faceW>=7?'넓적한 얼굴':g.p.faceW<=3?'갸름한 얼굴':'반듯한 얼굴'],
  ['eye','눈',['eyeSize','eyeSpace','eyeTilt','eyeHeight','eyeColor','brow','browTilt','mono','oddEye','eye2'],1,g=>g.p.eyeSize>=8?'부리부리한 눈':g.p.eyeSize<=3?'가는 눈':g.p.eyeTilt>=7?'치켜뜬 눈':g.p.eyeTilt<=3?'처진 눈':'매서운 눈'],
  ['nose','코',['noseSize','noseWidth','noseHeight'],1,g=>g.p.noseSize>=7?'주먹코':g.p.noseWidth>=7?'넓은 코':g.p.noseSize<=3?'작은 코':'곧은 코'],
  ['mouth','입',['mouthW','lip','mouthHeight','smile','expr'],1,g=>g.p.lip>=7?'두툼한 입술':g.p.mouthW>=7?'큰 입':g.p.mouthW<=3?'작은 입':'굳게 다문 입'],
  ['ear','귀',['earSize'],1,g=>lv(g.p.earSize,['작은 귀','둥근 귀','커다란 귀'])],
  ['hair','머리카락',['hairStyle','hairColor','hairVol','beard','khat'],.82,g=>(HAIRN[g.hairStyle]||'')+(g.beard?` · ${BEARDN[g.beard]}`:'')]
];
const CP=o=>JSON.parse(JSON.stringify(o));
function birthPlan(h){ // 전사 한 명의 탄생 순서표. 정해진 부위는 굳히고, 아직 안 정해진 부위는 전부 한꺼번에 뒤섞는다
  const F=h.g, put=(g,src,keys)=>{ keys.forEach(k=>{ if(k in F.p) g.p[k]=src.p[k]; else if(k in src) g[k]=CP(src[k]); }); return g; };
  const g0=CP(F); Object.keys(g0.p).forEach(k=>g0.p[k]=5.5); g0.p.muscle=5; Object.assign(g0,{bulk:0,expr:'calm',armOk:[true,true],legOk:[true,true],cm:175}); let cur=g0; const steps=[];
  const wild=(g,r,[key,,keys,cam],big,side)=>{ const geo=!['tall','skin','hair'].includes(key); if(geo) keys.forEach(k=>{ if(k in r.p) r.p[k]=cam?(big?(side?RI(9,12):RI(-1,2)):RI(1,10)):(big?(side?RI(8,10):RI(1,3)):RI(2,9)); }); if(key==='body') r.bulk=big?(side&&F.sex!=='f'?R(0,3):0):0; if(key==='skin') r.skin=side?RI(6,10):RI(1,4); return put(g,r,keys); };
  BSTEPS.forEach((st,i)=>{ const [key,name,keys,cam,say]=st, geo=!['tall','skin','hair'].includes(key), cands=[]; let side=Math.random()<.5;
    for(let n=0;n<(key==='hair'?2:4);n++){ side=!side; const g=CP(cur); wild(g,newGenes(F.sex,F.eth),st,true,side); BSTEPS.slice(i+1).forEach(x=>wild(g,newGenes(F.sex,F.eth),x,false,Math.random()<.5)); cands.push({g,txt:say(g),tall:tallOf(key==='tall'?(side?RI(195,235):RI(60,150)):g.cm),all:BSTEPS.map((x,j)=>j<i?'':x[4](g))}); }
    cur=put(CP(cur),F,keys); steps.push({key,name,cam,geo,skin:key==='skin',eye:key==='eye',hair:key==='hair',tall:key==='tall',cands,fin:{g:cur,txt:say(cur),tall:tallOf(F.cm)}}); });
  const hs=steps[steps.length-1].cands.map(c=>Object.assign({},h,{g:c.g})); return {h,g0,steps,hairs:hs,gold:(h.tags||[]).some(t=>t[1]),rush:()=>ui.ignite};
}
const tallOf=cm=>Math.max(.34,Math.min(1.14,.93*Math.pow(cm/175,.6)));
/* 다음에 태어날 전사를 첫 화면에서 미리 만들어 둔다. 버튼을 누른 뒤에는 보여주기만 하면 되니 버벅이지 않는다 */
function prepNext(){ if(!V5||S.hero||ui.next||ui.rolling||!S.natAsked) return; const h=newHero(S.flag); if(h.g.cm) h.cm=h.g.cm; const n=ui.next={h,flag:S.flag};
  if(window.DuelOnline&&DuelOnline.nameTaken) (async()=>{ for(let i=0;i<4&&await DuelOnline.nameTaken(h.name);i++) h.name=nameFor(S.flag||pick(FLAGS),h.g.sex); })().catch(()=>{}); // 남이 쿠폰으로 지은 이름과 겹치면 다시 짓는다
  n.p=BDE.prepBirth(birthPlan(h)).then(b=>n.b=b).catch(e=>{ console.warn('탄생 준비 실패',e); n.bad=true; }); }
function birthHtml(h,shown){ return `<section class="br3${shown?' shown':''}" id="br3">${!V5?`<div class="e3d ready old2d">${drawChar(h,false,360)}</div>`:shown?e3(h,'birth'):`<canvas class="e3d" id="bcv" aria-label="태어나는 전사"></canvas>`}<div class="flash"></div>${shown?birthInfo(h):`<ol class="forge" id="forge" aria-hidden="true">${BSTEPS.map(x=>`<li><small>${x[1]}</small><b></b></li>`).join('')}</ol><div class="fate" id="fate" aria-live="polite"><small>신들이 뼈를 던진다</small></div><button class="linkbtn" data-act="skiproll">바로 본다</button>`}</section>`; }
function birthInfo(h){ return `<div class="info"><h1>${flg(h)}${esc(h.name)}</h1><p>${esc(h.nick)}, ${fmtH(h.cm)}, ${fmtKg(h.kg)}</p>${h.tags&&h.tags.length?`<div class="tags">${h.tags.slice(0,6).map(t=>`<span class="tag${t[1]?' rare':''}">${t[0]}</span>`).join('')}</div>`:'<br>'}<button class="cta" data-act="bornok"><b>${ui.incoming?`${esc(ui.incoming.name)}에게 간다`:'세상에 나간다'}</b></button></div>`; }
views.rolling=()=>birthHtml(ui.rollFin,false); views.born=bornView=()=>S.hero?birthHtml(S.hero,true):homeView();
/* 버튼을 누르면: 룬이 달아오르다(준비가 덜 됐으면 여기서 기다림) 번쩍 → 탄생. 움직임은 모두 CSS라 끊기지 않는다 */
async function igniteThen(go){
  if(ui.ignite) return; ui.ignite=true; prepNext(); const n=ui.next, b=document.querySelector('.bigroll'), t0=performance.now(); if(b) b.classList.add('lit'); SND.unlock(); SND.play('drum'); SND.play('heart',.9,{at:.35}); SND.play('riser',.5,{at:.1,rate:1.5}); vib([50,60,50,60,90]);
  if(n&&n.p) await Promise.race([n.p,new Promise(r=>setTimeout(r,25000))]); const left=850-(performance.now()-t0); if(left>0) await new Promise(r=>setTimeout(r,left));
  const w=document.createElement('div'); w.className='whiteout'; document.body.append(w); SND.play('boom'); SND.play('drum'); await new Promise(r=>setTimeout(r,170)); ui.ignite=false; go(); setTimeout(()=>w.remove(),900);
}
/* 태어나기 전에 국적을 한 번 묻는다. 고른 나라에 맞춰 생김새와 이름이 정해진다 */
function startRoll(){ if(ui.rolling||ui.ignite) return; if(S.natAsked){ igniteThen(roll); return; } view='nation'; render(); try{ window.scrollTo(0,0); }catch(_){} }
views.nation=nationView=function(){ const l=FLAGS.slice().sort((a,b)=>a==='🇰🇷'?-1:b==='🇰🇷'?1:(FLAGN[a]||'').localeCompare(FLAGN[b]||'','ko'));
  return `<section class="nat6"><h1>국적을 골라라</h1><p>고른 나라에 맞춰 생김새와 이름이 정해진다. 국기는 나중에 전사 화면에서 바꿀 수 있다.</p><div class="natgrid">${l.map(f=>`<button class="natbtn" data-act="setnat" data-f="${f}">${flagSvg(f,'flgnat')}<span>${FLAGN[f]||''}</span></button>`).join('')}</div><button class="linkbtn" data-act="back">돌아가기</button></section>`; };
roll=function(){
  if(ui.rolling) return; prepNext(); const n=ui.next; ui.next=null; ui.rolling=true; ui.tab='stat';
  const h=n?n.h:newHero(S.flag); h.flag=S.flag||''; if(h.g.cm) h.cm=h.g.cm; ui.rollFin=h; view='rolling'; render(); try{ window.scrollTo(0,0); }catch(e){}
  const el=()=>$('#fate'), nameIt=()=>{ const f=el(); if(!f) return; const c=[...h.name]; f.className='fate name'; f.innerHTML=`<small>신들이 부르는 이름</small><b id="bnm" aria-label="${esc(h.name)}">${c.map(x=>`<i aria-hidden="true">${x===' '?'&nbsp;':esc(x)}</i>`).join('')}</b>`; f.style.setProperty('--n',c.length); const q=f.querySelectorAll('i'); let i=0;
    const nx=()=>{ if(!ui.rolling) return; if(i>=c.length){ ui.rollT=setTimeout(doneRoll,700); return; } q[i].className='in'; const last=i===c.length-1; i++; if(c[i-1]!==' '){ SND.play('anvil',last?1:.7,{rate:last?.82:1+(i%3)*.03}); if(last) SND.play('drum',1); if(ui.birth) ui.birth.hammer(last?1.4:.8); vib(last?[30,30,90]:26); } ui.rollT=setTimeout(nx,c.length>7?190:300); }; ui.rollT=setTimeout(nx,250); };
  if(n&&n.b&&!n.bad){ const b=ui.birth=n.b, box=$('#br3'), li=()=>document.querySelectorAll('#forge li'), flash=c=>{ const f=box&&box.querySelector('.flash'); if(!f) return; f.className='flash'; void f.offsetWidth; f.className='flash '+c; }; BDE.studio.paused=false; BDE.studio.roll($('#bcv'),b); SND.loop('forge',.55,2); SND.loop('wind',.18,2);
    b.play({ step:(i,s)=>{ const f=el(); if(f) f.innerHTML=`<small>${s.name}</small><b class="spin">&nbsp;</b>`; const d=li()[i]; if(d) d.className='on'; if(i===0&&box) box.classList.add('go'); SND.play('whoosh',.4); },
      spin:(c,j,last)=>{ const q=el()&&el().querySelector('b'); if(q) q.textContent=c.txt; if(c.all) li().forEach((x,k)=>{ if(c.all[k]&&x.className!=='ok') x.lastChild.textContent=c.all[k]; }); SND.play('tick',last?1.1:.75,{rate:.9+j*.035}); if(j%3===0) vib(8); },
      lock:(i,s)=>{ const f=el(); if(f) f.innerHTML=`<small>${s.name}</small><b class="lock">${esc(s.fin.txt)}</b>`; const d=li()[i]; if(d){ d.className='ok'; d.lastChild.textContent=s.fin.txt; } flash('hit'); SND.play('anvil',s.cam>.8?.8:1,{rate:.9+i*.022}); if(s.cam<.5) SND.play('crack',.8); if(s.hair) SND.play('ignite',.7); vib([34,20,16]); },
      fx:k=>{ if(k==='crack'){ SND.play('crack',1); SND.play('heart',1); vib(30); } else if(k==='shatter'){ flash('big'); SND.play('shatter',1); SND.play('boom',.8); vib([60,30,90]); } else if(k==='rise'){ const f=el(); if(f) f.innerHTML=''; if(box) box.classList.add('up'); SND.play('riser',1); [0,.75,1.35,1.75].forEach(t=>SND.play('heart',1,{at:t})); vib([30,220,30,180,30,140,30,100,30]); }
        else if(k==='boom'){ flash('bolt'); SND.play('thunder',1); SND.play('shatter',.75); SND.play('boom',1); vib([140,40,180]); } else if(k==='roar'){ const f=h.g.sex==='f'; SND.play('roar',1,{rate:f?1.24:Math.max(.86,Math.min(1.12,Math.pow(178/(h.cm||178),.35)))}); SND.play('horn',.7,{at:.15}); if(b.d.gold) SND.play('gong',.8,{at:.05}); vib([50,30,120]); } }, done:nameIt }); return; }
  if(n&&!n.b&&V5) n.p.then(()=>{ if(n.b) n.b.dispose(); }); // 준비가 끝내 안 되면 글자로만
  const F=[['키',fmtH(h.cm)],['몸무게',fmtKg(h.kg)],...(h.tags||[]).slice(0,2).map(t=>['타고난 것',t[0]])]; let i=0; const nx=()=>{ if(!ui.rolling) return; const f=el(); if(!f) return; if(i>=F.length){ nameIt(); return; } const x=F[i++]; f.innerHTML=`<small>${x[0]}</small><b class="lock">${esc(x[1])}</b>`; SND.play('anvil',.8); ui.rollT=setTimeout(nx,800); }; nx();
};
doneRoll=function(){
  if(!ui.rolling) return; delete S.seasonNote; clearTimeout(ui.rollT); S.hero=ui.rollFin; ui.rollFin=null; ui.rolling=false; view='born'; if(S.nameKey&&window.DuelOnline&&DuelOnline.freeName) DuelOnline.freeName(); sync(S.hero,true); saveState(); const B=ui.birth; ui.birth=null; const cut=B&&B.st!=='end'; SND.play('boom'); if(cut){ SND.play('thunder',.8); SND.play('roar',.9,{at:.2,rate:S.hero.g.sex==='f'?1.24:1}); } else if(!B) SND.play('horn'); else SND.play('drum'); SND.loop('forge',.32,2); vib([40,40,140]);
  if(B){ B.finish(); BDE.studio.adopt(S.hero,B.a); B.dispose(true); }
  const b=$('#br3'); if(!b||!B&&V5){ render(); return; } ['#fate','#forge'].forEach(q=>{ const x=$(q); if(x) x.remove(); }); const sk=b.querySelector('.linkbtn'); if(sk) sk.remove(); const fl=b.querySelector('.flash'); if(fl) fl.className='flash'; b.classList.add('shown'); b.insertAdjacentHTML('beforeend',birthInfo(S.hero));
};

/* ---------- 결투 ---------- */
const old={battleView,play,skip,finish,mercyDecide,setHp,pop};
views.battle=battleView=function(){
  if(!V5) return old.battleView(); const r=ui.rep;
  const side=(id,h)=>`<div class="${id==='A'?'l':'r'}"><div class="nm">${esc(h.name)}</div><div class="hpbar"><u id="hu${id}"></u><i id="hp${id}"></i></div><div class="stbar"><i id="st${id}" style="width:100%"></i></div><div class="wd"><small id="hp${id}v"></small><span id="wd${id}"></span></div></div>`;
  return `<section class="fs" id="stage"><canvas class="st5" id="st5"></canvas><div class="hitv" id="hitv"></div><div class="wxflash" id="wxflash"></div><div class="fxl" id="fx"></div><header class="fh">${side('A',r.me)}<div class="vs"></div>${side('B',r.foe)}</header><div class="fcap" id="fcap" aria-live="polite"></div><div class="fbtn" id="fbtn"><button data-act="x-spd" class="${S.fast?'on':''}" aria-pressed="${!!S.fast}">2배속</button><button data-act="skip">바로 끝장내기</button></div>
    <div class="fload" id="fload"><div class="vsn"><span>${esc(r.me.name)}</span><i>대</i><span>${esc(r.foe.name)}</span></div><div class="lbar"><i></i></div><p>${esc(r.label||pick(FIGHT_LINES))}</p></div></section><div class="after" id="after"></div>`;
};
setHp=function(a,b){ if(!V5) return old.setHp(a,b); const r=ui.rep; [['A',a,r.me.maxhp],['B',b,r.foe.maxhp]].forEach(([id,v,m])=>{ const i=$('#hp'+id), u=$('#hu'+id), t=$('#hp'+id+'v'); if(!i||v==null) return; const w=Math.max(0,Math.min(100,v/m*100)); i.style.width=u.style.width=w+'%'; i.classList.toggle('low',v/m<.3); t.textContent=`${Math.max(0,Math.round(v))} / ${m}`; }); };
pop=function(text,id,cls,dy){ if(!V5||!ui.b5) return V5?null:old.pop(text,id,cls,dy); const fx=$('#fx'); if(!fx||!text) return; const p=ui.b5.project(id==='A'?ui.b5.A:ui.b5.B), W=fx.clientWidth, H=fx.clientHeight, d=document.createElement('div'); d.className=cls; d.textContent=text; fx.appendChild(d);
  const w=d.offsetWidth, x=Math.max(8,Math.min(W-w-8,p.x-w/2+RI(-14,14))), y=Math.max(110,Math.min(H-150,p.y-30)); d.style.left=x+'px'; d.style.top=y+'px'; d.style.setProperty('--dx',(id==='A'?-1:1)*RI(14,34)+'px'); setTimeout(()=>d.remove(),1000); };
function cap(e){ const c=$('#fcap'); if(c) c.innerHTML=`<p class="${esc(e.kind)}">${esc(e.text||'')}</p>`; }
function impact5(e){ // 주먹이 닿는 순간: 말풍선 대신 숫자, 화면 충격, 진동으로만 알린다
  if(e.hpA!=null) setHp(e.hpA,e.hpB); if(e.sA!=null) setSt(e.sA,e.sB); const t=e.target||e.by, kill=e.kind==='kill', big=e.kind==='crit'||kill;
  if(e.dmg&&t) pop(String(e.dmg),t,'dmgn'+(big?' big':''),0); if(e.self) pop(String(e.self),e.by,'dmgn',0);
  if(e.brk&&t){ const w=$('#wd'+t); if(w) w.insertAdjacentHTML('beforeend',`<i>${e.brk.t==='arm'?'팔':'다리'} 골절</i>`); }
  if(big||e.brk){ const h=$('#hitv'); if(h){ h.className='hitv'; void h.offsetWidth; h.className='hitv '+(t==='A'?'me':'foe')+(kill?' kill':''); } }
  if(big||e.brk) vib(kill?[60,40,160]:55); else if(e.dmg) vib(14);
}
const fightLook=h=>Object.assign({},h,{g:Object.assign({},h.g,{expr:['snarl','grin','gape'].includes(h.g.expr)?h.g.expr:'angry'})});
play=async function(){
  if(!V5) return old.play(); const r=ui.rep, t0=performance.now(); ui.playing=r; ui.done5=false; shown=0; SND.quiet(); const sndReady=SND.battle(); setHp(r.hp0||r.me.maxhp,r.hpB0||r.foe.maxhp);
  BDE.studio.free(); const we=r.log.find(x=>x.kind==='weather'), w=we?we.w:'clear';
  const loser=r.draw||r.fled?null:r.win?'B':'A', mercy=loser&&(r.replay?(r.kneel?loser:false):r.mercy==='ask'||r.mercy==='spared'?'B':r.sparedMe||r.fate?'A':false);
  let B; try{ B=new BDE.Battle($('#st5'),{me:fightLook(r.me),foe:fightLook(r.foe),visA:vis5(r.me),visB:vis5(r.foe),weather:w,mercy,q:S.gfx.q||'mid'}); ui.b5=B; await Promise.race([B.init(),new Promise((_,j)=>setTimeout(()=>j(new Error('느림')),60000))]); if(!B.ok) return; }
  catch(e){ console.error('새 결투장 실패, 옛 화면으로',e); if(ui.b5!==B||ui.rep!==r) return; try{ B&&B.dispose(); }catch(_){} ui.b5=null; ui.playing=null; V5=false; document.body.classList.remove('v5'); render(); return; }
  await new Promise(q=>setTimeout(q,Math.max(0,1300-(performance.now()-t0)))); await Promise.race([sndReady,new Promise(q=>setTimeout(q,1500))]); if(ui.b5!==B) return;
  const L=$('#fload'); if(L){ L.classList.add('out'); setTimeout(()=>L.remove(),600); }
  B.rate=S.fast?2.1:1.05; B.start(); SND.play('horn',.62); SND.room(.16); SND.drums(.42); SND.loop('crowd',.4,1.5); if(['rain','storm'].includes(w)) SND.loop('rain',w==='storm'?.75:.6,1.5); if(['snow','storm','cloudy'].includes(w)) SND.loop('wind',w==='cloudy'?.25:.55,1.5); if(w==='storm') SND.play('thunder',.45,{at:1.6}); B.intro(2.4); if(ui.skipQ){ ui.skipQ=false; skip(); return; }
  const step=()=>{ if(ui.b5!==B||ui.done5) return; if(shown>=r.log.length){ B.after(.7,finish); return; } const e=r.log[shown++]; cap(e); if(e.kind==='bolt'||(e.kind==='kill'&&!e.by&&/벼락/.test(e.text||''))) flash5(); let d=1; try{ d=B.event(e,()=>impact5(e)); }catch(er){ console.error(er); impact5(e); } B.after(Math.max(d,.5)+.12,step); };
  B.after(1.15,step);
};
function flash5(){ const f=$('#wxflash'); if(f){ f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); } }
skip=function(){
  if(!V5) return old.skip(); const B=ui.b5, r=ui.rep; if(!B||!B.ok||!B.run){ ui.skipQ=true; return; } if(ui.done5) return;
  let k=r.log.length-1; while(k>0&&!['kill','flee','peace'].includes(r.log[k].kind)) k--; if(shown>k) return; const rest=r.log.slice(shown,k); shown=r.log.length; const L=$('#fload'); if(L) L.remove();
  B.cut(rest); const p=[...r.log].slice(0,k).reverse().find(x=>x.hpA!=null); if(p) setHp(p.hpA,p.hpB); const e=r.log[k]; B.after(.25,()=>{ cap(e); const d=B.event(e,()=>impact5(e)); B.after(Math.max(d,.8)+.5,finish); }); const b=$('#fbtn'); if(b) b.innerHTML='';
};
mercyDecide=function(spare,r){
  r=r||ui.rep; if(!V5) return old.mercyDecide(spare,r); if(!r||r.mercy!=='ask') return; clearInterval(ui.mercyT);
  r.mercy=spare?'spared':'killed'; const me=S.hero&&S.hero.id===r.me.id?S.hero:null;
  if(spare){ r.ransom=r.war?RI(20,50):RI(3,12); S.gold=(S.gold||0)+r.ransom; S.mercies=(S.mercies||0)+1; if(me&&S.mercies>=5&&me.tags&&!me.tags.some(t=>t[0]==='자비로운 자')) me.tags.push(['자비로운 자',0]); }
  else if(me) r.plunder=plunderHelm(me,r.foe);
  if(me) sync(me,true); if(r.duelId&&window.DuelOnline&&DuelOnline.mercy) DuelOnline.mercy(r.duelId,spare); saveState();
  const B=ui.b5; if(view!=='battle'||ui.rep!==r||!B) return; const a=$('#after'); if(a) a.innerHTML=''; try{ window.scrollTo({top:0,behavior:'smooth'}); }catch(_){}
  B.mercy(spare,()=>{ vib(spare?20:[60,40,200]); B.after(spare?1.2:1.6,()=>finish()); });
};
finish=function(){
  const r=ui.rep, after=$('#after'); if(!after) return; if(!V5||!ui.b5||r.war) return old.finish(); const B=ui.b5;
  if(S.pendingReplay){ S.pendingReplay=null; saveState(); } SND.stopDrums(); ui.done5=true; const fb=$('#fbtn'); if(fb) fb.innerHTML='';
  const log=`<details class="blog"><summary>싸움 기록 다시 읽기</summary><div class="log">${r.log.map(e=>`<p class="${esc(e.kind)}">${esc(e.text||'')}</p>`).join('')}</div></details>`;
  const lift=v=>{ const st=$('#stage'); if(st) st.classList.add('done'); const l0=B.lift||0; B.tween(1,k=>{ B.lift=l0+(v-l0)*k*k*(3-2*k); B.lowT=.5; }); };
  const put=h=>{ lift(.115); after.innerHTML=h; if(!document.querySelector('.blog')) after.insertAdjacentHTML('afterend',log); };
  const V=(c,b,s)=>`<div class="verdict ${c}"><b>${b}</b><span>${s}</span></div>`;
  if(r.replay){ // 지난 결투 다시 보기: 보상도 죽음도 없다
    if(r.kneel&&!r.knelt&&(B.A.beg||B.B.beg)){ r.knelt=1; B.mercy(r.spared,()=>{ if(ui.b5===B) B.after(r.spared?1.2:1.6,()=>finish()); }); return; }
    if(!r.draw&&!(B.A.beg||B.B.beg)) B.win(r.win?'A':'B'); const w=r.win?r.me:r.foe, l=r.win?r.foe:r.me, W=esc(josa(w.name,'이','가')), Lo=esc(josa(l.name,'을','를'));
    put(V(r.draw?'draw':!r.mine||r.win?'win':'lose',r.draw?'무승부':!r.mine?`${esc(w.name)}의 승리`:r.win?'이긴 결투':'진 결투',r.draw?'둘 다 살아서 돌아갔다.':r.fled?`${esc(josa(l.name,'이','가'))} 꽁무니를 뺐다.`:r.spared?`${W} ${Lo} 살려줬다.`:`${W} ${Lo} 쓰러뜨렸다.`)+`<button class="cta" data-act="x-again"><b>다시 본다</b></button><div class="two"><button class="btn" data-act="x-brag">결과 자랑하기</button><button class="btn" data-act="back">돌아간다</button></div>`); return; }
  if(r.fate){ // 졌다: 상대가 목숨을 정할 때까지 무릎 꿇고 기다린다
    lift(.09);
    after.innerHTML=`<div class="verdict mercyq"><b>${esc(josa(r.foe.name,'이','가'))} 너의 목숨을 저울질하고 있다</b><span>살려줄지, 벨지는 이긴 자가 정한다. 길어도 3분이면 끝난다.</span></div><div class="lbar wide"><i></i></div>`; const id=r.fate;
    DuelOnline.fate(id).then(sp=>{ r.fate=null; r.sparedMe=sp?1:0; if(ui.rep!==r||view!=='battle'||!ui.b5) return; after.innerHTML=''; ui.b5.mercy(sp,()=>{ vib(sp?30:[60,40,240]); if(ui.b5) ui.b5.after(1.5,()=>finish()); }); }).catch(e=>{ console.error(e); after.innerHTML=`<p class="note center">서버에 연결하지 못했다. 다시 열면 결과가 나온다.</p><button class="btn" data-act="back">돌아간다</button>`; }); return; }
  if(r.win&&r.mercy==='ask'&&r.at&&Date.now()-r.at>170000){ mercyDecide(false,r); return; } // 너무 늦으면 정할 수 없다
  if(r.win&&r.mercy==='ask'){ lift(.09); mercyAsk(r,after); return; }
  if(!r.draw&&!(B.A.beg||B.B.beg)) B.win(r.win?'A':'B');
  if(!r.win&&r.sparedMe&&B.A.beg) B.mercy(true);
  const foe=esc(r.foe.name), again=r.foeUid?`<button class="btn primary" data-act="x-rematch" data-uid="${esc(r.foeUid)}">${r.win?'한판 더 신청한다':'다시 덤빈다'}</button>`:'';
  const share=r.practice?'':`<button class="btn" data-act="x-brag">결과 자랑하기</button>`;
  if(r.practice){ put(V(r.draw?'draw':r.win?'win':'lose',r.draw?'무승부':r.win?'연습에서 이겼다':r.fled==='A'?'연습에서 도망쳤다':'연습에서 졌다','연습이라 아무도 죽지 않는다. 진짜 피는 친구와 봐라.')+`<button class="cta" data-act="invite"${S.pendingDuel?' hidden':''}><b>친구에게 결투장 던지기</b></button><div class="two"><button class="btn" data-act="accept">다시 연습</button><button class="btn" data-act="back">돌아간다</button></div>`); return; }
  if(r.draw){ put(V('draw','무승부',(r.log.find(e=>e.kind==='peace')||{}).broken?'둘 다 뼈가 부러져 절뚝이며 떠났다. 다음엔 끝장을 보자.':'칼을 거뒀다. 오늘은 아무도 죽지 않았다.')+again+`<div class="two">${share}<button class="btn" data-act="back">돌아간다</button></div>`); return; }
  if(!r.win&&r.sparedMe){ put(V('honor','목숨을 건졌다',`${esc(josa(r.foe.name,'이','가'))} 칼끝을 목에 댔다가 거뒀다. "다음엔 없다."`)+again+`<div class="two">${share}<button class="btn" data-act="back">돌아간다</button></div>`); return; }
  let h='';
  if(r.win){
    const g=r.gain||{}, nmOf=k=>(SGROUPS.flatMap(x=>x[1]).find(x=>x[0]===k)||[])[1]||k, k=g.learn, top=Object.entries(g).filter(([q,v])=>Number.isFinite(v)&&!['bulk','streak'].includes(q)&&SKEYS.includes(q)).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([q,v])=>`${nmOf(q)} +${v}`);
    h+=V('win',r.fled?`${foe}, 꽁무니를 뺐다`:r.vline||(r.vline=pick(WIN_LINES)),`${r.wins}킬${k?` · ${g[k]>0?`놈에게서 ${nmOf(k)} +${g[k]}`:`놈에게 배울 건 없었다`}`:top.length?' · '+top.join(' · '):''}${r.gold?` · <b class="gold">+${fmtG(r.gold)}</b>${r.pay&&r.pay.pct?` (${r.pay.n}연승 +${r.pay.pct}%)`:''}`:''}`);
    if(r.mercy==='spared') h+=V('mercy','목숨은 살려줬다',`${foe}, 이마를 찧으며 기어서 도망쳤다.${r.ransom?` 몸값 +${r.ransom} 골드`:''}`);
    if(g.honor) h+=V('honor','이름을 되찾았다',`겁쟁이의 오명을 피로 씻었다. 다시 ${esc(g.honor)}(이)라 불린다.`);
    if(r.plunder){ const it=gearOf(r.plunder.slot,r.plunder.id); if(it) h+=`<div class="plunder">${itemIcon(it)}<div><b>놈의 투구를 빼앗았다</b><span><i class="tierb" style="background:${TIER_C(it.tier)}">${it.tier}</i>${esc(it.name)} · ${r.plunder.worn?'바로 썼다':'창고에 넣었다'}</span></div></div>`; }
    h+=again+`<div class="two">${share}<button class="btn" data-act="back">돌아간다</button></div>`;
  } else if(r.fled==='A') h+=V('lose','도망쳤다. 살긴 살았다.',"이제부터 너의 이름은 '비겁한 겁쟁이'다. 이겨서 이름을 되찾아라.")+again+`<div class="two">${share}<button class="btn" data-act="back">돌아간다</button></div>`;
  else { if(r.foeUid) ui.revenge={uid:r.foeUid,name:r.foe.name};
    h+=V('lose','전사했다',`${esc(r.me.name)}, ${r.me.wins}킬을 남기고 쓰러졌다. 산 무기와 옷, 골드는 그대로 남아 있다.`)+`<button class="cta" data-act="roll"><b>${r.foeUid?'다시 태어나 복수한다':'다시 태어난다'}</b></button><div class="two">${share}<button class="btn" data-act="back">돌아간다</button></div>`; }
  put(h);
  if(r.win&&r.gain&&r.gain.loot&&!r.gachaShown){ r.gachaShown=1; setTimeout(()=>{ if(ui.rep===r) gacha(r.gain.loot); },900); }
};
function brag(){ const r=ui.rep; if(!r) return; const t=r.draw?`${r.me.name}, ${josa(r.foe.name,'과','와')} 끝장을 못 봤다`:r.win?`${josa(r.me.name,'이','가')} ${josa(r.foe.name,'을','를')} ${r.fled?'쫓아냈다':r.mercy==='spared'?'무릎 꿇리고 살려줬다':'쓰러뜨렸다'}`:`${josa(r.me.name,'이','가')} ${r.foe.name}에게 졌다. 복수할 자를 찾는다`; const url=baseUrl(), text=`⚔ 피의 결투\n${t}`;
  if(navigator.share) navigator.share({title:'피의 결투',text,url}).catch(()=>{}); else { const b=document.querySelector('[data-act="x-brag"]'); try{ navigator.clipboard.writeText(text+'\n'+url).then(()=>{ if(b) b.textContent='복사했다. 붙여넣어라'; }); }catch(e){} } }

/* ---------- 누르기 ---------- */
['pointerdown','touchend','click'].forEach(n=>document.addEventListener(n,()=>{ if(S.sound) SND.unlock(); },{capture:true,passive:true}));
app.addEventListener('click',e=>{ // 숨긴 기능은 어떤 길로도 열리지 않게
  const b=e.target.closest&&e.target.closest('[data-act]'); if(!b) return; const a=b.dataset.act;
  if((['war','warSkip','warGen'].includes(a)&&!FT.war)||(['valhalla','altar'].includes(a)&&!FT.valhalla)||(['revive','revask','revno'].includes(a)&&!FT.revive)||(a==='season'&&!FT.season1)){ e.stopImmediatePropagation(); return; }
  if(a==='x-nav'||a==='tab'||a==='scat'||a==='x-arm'||a==='back') SND.play('page'); else if(a==='equipyes'||a==='x-try') SND.play((a==='x-try'?b.dataset.k==='w':ui.askEquip&&ui.askEquip.k==='w')?'draw':'equip',.8); else if(a==='challenge'||a==='practice'||a==='x-rematch'||a==='x-again') SND.play('drum',.8); else if(a==='x-send') SND.play('horn',.45); else if(!['roll','setnat','buy','wear'].includes(a)) SND.play('tap'); if(a==='buy'||a==='wear'){ const g0=S.gold, o0=JSON.stringify([S.hero&&S.hero.weapon,S.hero&&S.hero.outfit]); setTimeout(()=>SND.play(S.gold<g0?'coin':JSON.stringify([S.hero&&S.hero.weapon,S.hero&&S.hero.outfit])!==o0?(a==='buy'?'draw':'equip'):'no'),0); }
  if(a==='roll'){ e.stopImmediatePropagation(); if(ui.rolling||ui.ignite||(S.pendingDuel&&S.hero)) return; startRoll(); }
  if(a==='setnat'&&!S.hero){ e.stopImmediatePropagation(); const d=b.dataset; if(!FLAGS.includes(d.f)||ui.ignite) return; S.flag=d.f; S.natAsked=1; saveState(); if(ui.next&&ui.next.flag!==d.f){ const o=ui.next; ui.next=null; if(o.p) o.p.then(()=>{ if(o.b) o.b.dispose(); }); } view=ui.incoming?'incoming':'home'; ui.tab='stat'; render(); try{ window.scrollTo(0,0); }catch(_){} igniteThen(roll); return; }
  if(a==='rename'){ e.stopImmediatePropagation(); renameHero(b); return; }
  if(a==='reset'){ e.stopImmediatePropagation(); if(S.pendingDuel) return; if(S.hero&&window.DuelOnline&&DuelOnline.retire) DuelOnline.retire(S.hero.id); const k={}; ['natAsked','flag','nameKey','refunds','cpAt','swept','season','past','gold','owned','renameT','redeemed','gfx','sound','vibe','fast','saveCode','saveRev','saveAt','rivals','ask','noInvite','blocked'].forEach(x=>{ if(S[x]!==undefined) k[x]=S[x]; }); S=Object.assign({hero:null,yard:[],fights:0,board:[],seeded:true,flag:'',duels:[],handledDuels:[],hist:[],rivals:{}},k); ui.confirmReset=false; ui.tab='stat'; ui.revenge=null; view='home'; saveState(); render(); }
  if(a==='bornok'){ e.stopImmediatePropagation(); if(FT.nation&&!S.flag){ view='nation'; } else view=ui.incoming?'incoming':'card'; ui.tab='stat'; render(); window.scrollTo(0,0); }
  if(['scat','tab'].includes(a)) ui.tryOn=null;
  if(a==='scat'||a==='tab') ui.msg=''; if(a==='tab') view=S.hero?'card':'home';
},true);
app.addEventListener('input',e=>{ if(e.target.id==='letter'){ const q=$('#lq'); if(q) q.textContent=e.target.value||'한마디를 적거나 골라라'; } });
app.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]'); if(!b||!b.dataset.act.startsWith('x-')) return; const a=b.dataset.act.slice(2), d=b.dataset;
  if(a==='nav'){ ui.msg=''; ui.tryOn=null; ui.askEquip=null; ui.confirmReset=false; if(d.n==='rank'){ view='rank'; ui.season=2; } else { view=S.hero?'card':'home'; ui.tab={duel:'stat',me:'me',shop:'shop'}[d.n]; if(d.n==='shop'&&ui.scat==='gold') ui.scat='weapon'; } render(); window.scrollTo(0,0); if(d.n==='rank'&&window.DuelOnline) DuelOnline.loadBoard(2); }
  else if(a==='arm'){ ui.arm=d.c; ui.tryOn=null; ui.msg=''; render(); }
  else if(a==='gold'&&FT.sellGold){ view=S.hero?'card':'home'; ui.tab='shop'; ui.scat='gold'; ui.msg=''; render(); window.scrollTo(0,0); }
  else if(a==='try'){ if(d.k==='w'){ const w=WEAPONS[+d.i]; ui.tryOn={k:'w',i:+d.i,name:w.name}; } else { const c=CLOTHES[+d.i]; ui.tryOn={k:'c',i:+d.i,name:c.name}; } const y=scrollY; render(); window.scrollTo(0,y); }
  else if(a==='untry'){ ui.tryOn=null; render(); }
  else if(a==='buy') buySheet(d.p);
  else if(a==='rivals') rivalsSheet();
  else if(a==='again'){ ui.rep=Object.assign({},ui.rep,{knelt:0}); render(); try{ window.scrollTo(0,0); }catch(_){} }
  else if(a==='watch'){ b.disabled=true; b.textContent='여는 중'; DuelOnline.watchAgain(d.id); }
  else if(a==='rematch'){ if(!S.hero){ const r=S.rivals[d.uid]||{}; ui.revenge={uid:d.uid,name:r.name||'그 자'}; startRoll(); return; } const r=S.rivals[d.uid]||ui.revenge||{}; ui.revenge=null; ui.tab='stat'; b.disabled=true; view='card'; DuelOnline.sendTo({uid:d.uid,name:r.name||'상대'}); }
  else if(a==='let'){ ui.letter=LETTERS[+d.i]; const y=scrollY; render(); window.scrollTo(0,y); }
  else if(a==='send'){ const t=$('#letter'); if(t) ui.letter=t.value.slice(0,200); const m=$('#sendmsg'); if(m) m.textContent='결투장을 쓰는 중…'; DuelOnline.send(d.s==='kakao'?'kakao':'share'); }
  else if(a==='spd'){ S.fast=!S.fast; saveState(); b.classList.toggle('on',S.fast); b.setAttribute('aria-pressed',S.fast); if(ui.b5) ui.b5.rate=S.fast?2.1:1.05; }
  else if(a==='brag') brag();
  else if(a==='snd'){ S.sound=d.v==='true'; SND.set(S.sound); saveState(); render(); if(S.sound){ SND.unlock(); SND.play('drum'); } }
  else if(a==='vib'){ S.vibe=d.v==='true'; saveState(); render(); vib(40); }
  else if(a==='q'){ S.gfx.q=d.v; saveState(); render(); }
  else if(a==='inv'){ if(window.DuelOnline) DuelOnline.setNoInvite(d.v!=='true'); }
  else if(a==='mkcode'){ b.disabled=true; b.textContent='만드는 중…'; DuelOnline.makeSave().then(()=>render()).catch(er=>{ console.error(er); ui.saveMsg='만들지 못했다. 인터넷을 확인하고 다시 눌러라.'; render(); }); }
  else if(a==='copycode'){ const c=$('#bcode').textContent; const ok=()=>{ b.textContent='복사했다. 안전한 곳에 붙여넣어라'; }; try{ navigator.clipboard.writeText('피의 결투 복구 코드 '+c).then(ok,()=>{}); }catch(er){} }
  else if(a==='restore') restoreSheet();
});
if(ui.incoming) ui.tab='stat';
setTimeout(()=>SND.prefetch('core'),1200); setTimeout(()=>SND.prefetch('battle'),6000);
render();
if(V5) BDE.load().then(()=>{ if(!S.hero) prepNext(); }).catch(e=>console.warn('전사 자료 미리 받기 실패',e));
