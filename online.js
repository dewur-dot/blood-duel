(function(){
  'use strict';
  const config=window.BLOOD_DUEL_FIREBASE_CONFIG;
  let ready, checking=false, sending=false, sendingAt=0;
  const busy=()=>{ if(sending&&Date.now()-sendingAt<20000) return true; sending=true; sendingAt=Date.now(); return false; }; // 공유창이 안 닫혀도 20초 뒤엔 풀림
  if(config&&config.projectId&&window.firebase){
    try{
      firebase.initializeApp(config);
      ready=firebase.auth().signInAnonymously().then(()=>firebase.firestore());
    }catch(error){ ready=Promise.reject(error); }
  }else ready=Promise.reject(new Error('온라인 결투 설정이 아직 완료되지 않았습니다.'));

  // 시즌마다 명예의 전당 저장 칸이 다르다. 새 규칙을 아직 게시하지 않았으면 예전 칸을 쓰되, 이번 시즌에 태어난 전사만 보여준다
  const SEASON=(window.BLOOD_DUEL_CONFIG||{}).season||{no:2,start:0}, OLDC='heroes2'; let HC=OLDC;
  const boardReady=ready.then(db=>{ if(SEASON.no>2) HC='heroes'+SEASON.no; return db; }); // 규칙(heroes<번호>)을 먼저 게시한 뒤 시즌을 올릴 것 boardReady.catch(()=>{});
  const bornAt=id=>{ const t=parseInt(String(id).slice(0,8),36); return Number.isFinite(t)?t:0; };
  const clone=value=>JSON.parse(JSON.stringify(value));
  const remember=id=>{
    if(!S.duels.includes(id)){ S.duels.push(id); S.duels=S.duels.slice(-100); saveState(); }
  };
  const say=message=>{
    ui.msg=message;
    const el=document.getElementById('sendmsg')||document.getElementById('codemsg');
    if(el&&el.offsetParent) el.textContent=message; // 접힌 칸 안에 있으면 안 보이니 위쪽 알림으로
    else { ui.notice=message; render(); }
  };
  const reason=error=>{
    console.error('온라인 결투 오류',error);
    if(!config||!config.projectId) return '온라인 결투 설정이 아직 완료되지 않았습니다.';
    if(error&&error.code==='resource-exhausted') return '오늘은 사람이 너무 많이 몰려 결투 서버가 꽉 찼습니다. 오후 5시가 지나면 다시 열립니다. 전사와 골드는 그대로 있습니다.';
    if(error&&error.code==='permission-denied') return '결투 저장 권한이 없습니다. Firebase 인증과 보안 규칙을 확인해 주세요.';
    return '결투 서버에 연결하지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.';
  };
  const clearLink=()=>{ try{ const q=String(location.search||'').replace(/^\?/,'').split('&').filter(x=>x&&!/^invite=/.test(x)).join('&'); history.replaceState(null,'',location.pathname+(q?'?'+q:'')); }catch(_){} };

  const xml=value=>String(value??'').replace(/[&<>"']/g,char=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'
  })[char]);
  // 초상화는 무거우니 차림새가 같으면 다시 그리지 않는다 (한마디만 바꿀 때 빠르게)
  let bustC={key:'',p:null};
  function bustOf(hero){ if(typeof bustCanvas!=='function') return Promise.resolve(null); const key=JSON.stringify([hero.id,hero.g,hero.outfit,hero.weapon&&hero.weapon.kind,hero.cm,hero.wounds]);
    if(bustC.key!==key||!bustC.p){ const p=Promise.resolve().then(()=>bustCanvas(hero,680,850)).catch(()=>null); bustC={key,p}; p.then(c=>{ if(!c&&bustC.p===p) bustC.p=null; }); } return bustC.p; }
  async function profileShareFile(hero){
    if(typeof File==='undefined'||typeof drawPortrait!=='function') return null;
    const bust=await bustOf(hero);
    const portrait=bust?'':drawPortrait(hero,false).replace('<svg ','<svg x="70" y="40" width="440" height="550" ');
    const stats=hero.st||{}, say=(ui.letter||'').replace(/\s+/g,' ').trim(), L=[]; // 편지는 세 줄까지
    { let t=''; for(const w of (say||'덤비든가, 도망치든가.').split(' ')){ let q=w; if((t+' '+q).trim().length>17&&t){ L.push(t); t=''; } while(q.length>17){ L.push(q.slice(0,17)); q=q.slice(17); } t=(t+' '+q).trim(); } if(t) L.push(t); if(L.length>3){ L.length=3; L[2]=L[2].slice(0,15)+'…'; } }
    const stat=(x,n,v)=>`<text x="${x}" y="470" fill="#a8957f" font-size="24" font-family="sans-serif">${n}</text><text x="${x}" y="512" fill="#f0e6d2" font-size="36" font-weight="700" font-family="sans-serif">${xml(v)}</text>`;
    const nm=String(hero.name||''), ns=nm.length>8?50:66;
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
      <defs><radialGradient id="bg" cx="24%" cy="46%" r="78%"><stop stop-color="#7a4a28"/><stop offset=".45" stop-color="#2e1c12"/><stop offset="1" stop-color="#0d0a08"/></radialGradient></defs>
      <rect width="1200" height="630" fill="url(#bg)"/>${portrait}
      <text x="590" y="92" fill="#ff9a54" font-size="27" font-weight="700" font-family="serif" letter-spacing="8">피의 결투장</text>
      <text x="588" y="${ns>60?170:160}" fill="#fff3df" font-size="${ns}" font-weight="800" font-family="serif">${xml(nm)}</text>
      <text x="590" y="212" fill="#d9b48c" font-size="26" font-family="sans-serif">${xml([hero.nick||'이름 없는 전사',`${hero.wins||0}킬`].join(' · '))}</text>
      <rect x="590" y="246" width="5" height="${L.length*50+4}" fill="#d8482a"/>
      ${L.map((l,k)=>`<text x="618" y="${286+k*50}" fill="#ffd9b0" font-size="36" font-weight="700" font-family="serif">${xml(l)}</text>`).join('')}
      ${stat(590,'키',typeof fmtH==='function'?fmtH(hero.cm):hero.cm+'cm')}${stat(780,'체력',hero.maxhp||stats.hp||0)}${stat(930,'근력',stats.str||0)}${stat(1070,'속도',stats.spd||0)}
      <text x="590" y="580" fill="#ff7d55" font-size="28" font-weight="800" font-family="sans-serif">눌러서 결투를 받아라</text>
    </svg>`;
    const image=new Image();
    const source=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
    try{
      await new Promise((resolve,reject)=>{ image.onload=resolve; image.onerror=reject; image.src=source; });
      const canvas=document.createElement('canvas'); canvas.width=1200; canvas.height=630;
      canvas.getContext('2d').drawImage(image,0,0);
      if(bust) { const x=canvas.getContext('2d'), t=document.createElement('canvas'); t.width=bust.width; t.height=bust.height; const y=t.getContext('2d'); y.drawImage(bust,0,0); y.globalCompositeOperation='destination-out'; const g=y.createLinearGradient(0,t.height*.78,0,t.height); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(0,0,0,1)'); y.fillStyle=g; y.fillRect(0,0,t.width,t.height); x.drawImage(t,24,-22,540,675); }
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png',.92));
      return blob?new File([blob],`${String(hero.name||'blood-duel').replace(/[^\w가-힣-]+/g,'-')}-결투장.png`,{type:'image/png'}):null;
    }catch(_){ return null; }
    finally{ URL.revokeObjectURL(source); }
  }

  // 카카오톡으로 보내기 (PC·폰 모두): 카카오 공유 SDK를 필요할 때만 불러옴
  const KAKAO_KEY='363a5ec461b3de7d399600c177f25fdf';
  let kakaoReady=null;
  function loadKakao(){ if(kakaoReady) return kakaoReady; kakaoReady=new Promise((res,rej)=>{ if(window.Kakao){ res(window.Kakao); return; } const s=document.createElement('script'); s.src='https://t1.kakaocdn.net/kakao_js_sdk/2.8.4/kakao.min.js'; s.crossOrigin='anonymous'; s.onload=()=>res(window.Kakao); s.onerror=()=>{ kakaoReady=null; rej(new Error('kakao-load')); }; document.head.appendChild(s); }); return kakaoReady; }
  // 모바일 공유처럼 내 초상화 + 결투장 문구 카드를 카카오 이미지 서버에 올려서 씀 (미리 올려둬서 버튼 누르면 바로 열림)
  let kakaoImg={key:'',p:null};
  function prepareKakao(){ if(!S.hero) return null; const key=S.hero.id+'|'+(ui.letter||'')+'|'+S.hero.name; if(kakaoImg.key===key&&kakaoImg.p) return kakaoImg.p;
    const p=(async()=>{ try{ const K=await loadKakao(); if(!K.isInitialized()) K.init(KAKAO_KEY); const file=await profileShareFile(S.hero); if(!file) return null; const res=await K.Share.uploadImage({file:[file]}); return res&&res.infos&&res.infos.original&&res.infos.original.url||null; }catch(e){ console.warn('카카오 이미지 올리기 실패',e); return null; } })();
    kakaoImg={key,p}; p.then(u=>{ if(!u&&kakaoImg.p===p) kakaoImg.p=null; }); // 실패는 기억하지 않고 다음에 다시 해 본다
    return p; }
  /* 카톡 창은 '방금 손가락으로 눌렀을 때'만 열린다. 준비(서버 저장, 그림 올리기)가 길어지면 휴대폰이 조용히 막으므로,
     그때는 준비를 끝낸 뒤 버튼을 한 번 더 누르게 한다 */
  // 휴대폰: 카카오 SDK는 서버에 한 번 물어본 뒤 주소를 옮기는데, 아이폰은 그걸 '직접 누른 것'으로 안 쳐서 앱 대신 '카카오톡이 실행되지 않나요?' 내려받기 페이지로 보낸다.
  // 그래서 앱을 여는 주소를 미리 만들어 진짜 링크로 달아 두고, 손가락으로 직접 누르게 한다 (SDK 2.8.4가 만드는 주소와 같은 모양)
  const MOB=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1), INTALK=/KAKAOTALK/i.test(navigator.userAgent);
  async function talkUrl(tpl){
    const KA=`sdk/2.8.4 os/javascript sdk_type/javascript lang/${navigator.language} device/${String(navigator.platform||'').replace(/ /g,'_')} origin/${encodeURIComponent(location.origin)} app_key/${KAKAO_KEY}`;
    const res=await fetch('https://kapi.kakao.com/v2/api/kakaolink/talk/template/default?link_ver=4.0&template_object='+encodeURIComponent(JSON.stringify(tpl)),{headers:{KA,Authorization:'KakaoAK '+KAKAO_KEY}}); if(!res.ok) throw new Error('kakao '+res.status);
    const j=await res.json(), q={appkey:KAKAO_KEY,appver:'1.0',linkver:'4.0',extras:{KA},template_json:j.template_msg,template_args:j.template_args,template_id:j.template_id};
    return 'kakaolink://send?'+Object.keys(q).map(k=>encodeURIComponent(k)+'='+encodeURIComponent(typeof q[k]==='object'?JSON.stringify(q[k]):q[k])).join('&'); }
  async function kakaoShare(link,hero,letter,t0){
    const wait=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
    const K=await Promise.race([loadKakao(),new Promise((_,no)=>setTimeout(()=>no(new Error('카카오 연결 시간 초과')),8000))]); if(!K.isInitialized()) K.init(KAKAO_KEY);
    const img=await wait(Promise.resolve(prepareKakao()).catch(()=>null),8000), to={mobileWebUrl:link,webUrl:link}, info=`${typeof fmtH==='function'?fmtH(hero.cm):''} · ${hero.wins||0}킬 · 덤비든가 도망치든가`, title=`⚔ ${hero.name}의 결투 신청`;
    const go=()=>K.Share.sendDefault(img?{objectType:'feed',content:{title,description:letter?`"${letter.slice(0,80)}"`:info,imageUrl:img,imageWidth:1200,imageHeight:630,link:to},buttons:[{title:'결투장 열기',link:to}]}
      :{objectType:'text',text:`${title}\n${letter?`"${letter.slice(0,120)}"\n`:''}${info}`,link:to,buttonTitle:'결투장 열기'});
    let href=''; if(MOB&&!INTALK){ const l2={mobile_web_url:link,web_url:link}, b=[{title:'결투장 열기',link:l2}]; // 주소를 못 만들면 SDK로
      href=await wait(talkUrl(img?{object_type:'feed',content:{title,description:letter?`"${letter.slice(0,80)}"`:info,image_url:img,image_width:1200,image_height:630,link:l2},buttons:b}:{object_type:'text',text:`${title}\n${letter?`"${letter.slice(0,120)}"\n`:''}${info}`,link:l2,button_title:'결투장 열기'}).catch(e=>{ console.warn('카톡 주소 만들기 실패',e); return ''; }),6000)||''; }
    const ask=(h,t)=>sheet(`<h2>${h}</h2><p>${t}</p>${href?`<a class="cta kk" id="kkGo" href="${xml(href)}"><b>카카오톡 열기</b></a>`:'<button class="cta kk" id="kkGo" type="button"><b>카카오톡 열기</b></button>'}${MOB&&navigator.share?'<button class="btn" id="kkSh" type="button">안 열리면 다른 방법으로 보내기</button>':''}<button class="btn" id="kkCp" type="button">링크 복사</button><p class="note" id="kkMsg" role="status"></p><button class="linkbtn" data-x="1">닫기</button>`,(e,ov)=>{ const m=ov.querySelector('#kkMsg');
      if(e.target.closest('#kkSh')){ navigator.share({text:`${title}\n${letter?`"${letter}"\n`:''}\n${link}`}).catch(()=>{}); }
      else if(href&&e.target.closest('#kkGo')){ m.textContent='카카오톡에서 친구를 골라 보내라. 안 열리면 아래 방법을 써라.'; }
      else if(e.target.closest('#kkGo')){ try{ go(); m.textContent='친구를 골라 보내라. 안 열리면 링크를 복사해서 붙여넣어라.'; }catch(er){ console.warn('카카오 공유 실패',er); m.textContent='카카오톡을 열지 못했다. 링크를 복사해서 붙여넣어라.'; } }
      else if(e.target.closest('#kkCp')){ const no=()=>{ m.innerHTML=''; const i=document.createElement('textarea'); i.readOnly=true; i.rows=3; i.value=link; m.append(i); i.select(); }; try{ navigator.clipboard.writeText(link).then(()=>{ m.textContent='링크를 복사했다. 대화방에 붙여넣어라.'; },no); }catch(_){ no(); } } });
    const ua=navigator.userActivation, fresh=Date.now()-t0<(ua?3500:800)&&(!ua||ua.isActive);
    if(MOB&&!INTALK||!fresh){ ask('결투장이 준비됐다','눌러서 카카오톡을 열고 친구를 골라라.'); return; }
    let left=false; const gone=()=>{ left=true; }; window.addEventListener('blur',gone); document.addEventListener('visibilitychange',gone); window.addEventListener('pagehide',gone);
    try{ go(); }finally{ setTimeout(()=>{ window.removeEventListener('blur',gone); document.removeEventListener('visibilitychange',gone); window.removeEventListener('pagehide',gone); if(!left&&!document.hidden&&view==='invite'&&S.pendingDuel) ask('카카오톡이 안 열렸나?','한 번 더 눌러 보거나, 링크를 복사해서 대화방에 붙여넣어라.'); },2500); }
  }
  async function send(copyOnly){
    if(!S.hero){ say('먼저 전사를 만들어 주세요.'); return; }
    if(busy()){ say('결투장을 보내는 중이다. 잠시 뒤 다시 눌러라.'); return; }
    const t0=Date.now(); if(copyOnly==='kakao') prepareKakao();
    try{
      const db=await ready;
      const uid=firebase.auth().currentUser.uid;
      const collection=db.collection('duels');
      const letter=ui.letter||'';
      // 아직 답이 없는 결투장이 있을 때: 문구가 같으면 그 결투장을 다시 공유하고,
      // 문구를 바꿨으면 이전 결투장을 취소하고 새 문구로 새 결투장을 만든다.
      if(S.pendingDuel){
        const oldRef=collection.doc(S.pendingDuel);
        const current=await oldRef.get();
        if(!current.exists||current.data().status!=='pending'){
          S.pendingDuel=null; saveState(); await checkDuels();
          say('이전 결투가 처리되었습니다. 결과를 확인한 뒤 다시 보내세요.'); return;
        }
        const oldLetter=unpackDuel(current.data().challenger)?.letter||'';
        if(oldLetter!==letter||current.data().targetUid){
          const oldId=S.pendingDuel;
          try{
            await db.runTransaction(async transaction=>{
              const shot=await transaction.get(oldRef);
              if(!shot.exists||shot.data().status!=='pending') throw new Error('already-decided');
              transaction.update(oldRef,{status:'cancelled',decidedAt:firebase.firestore.FieldValue.serverTimestamp()});
            });
          }catch(error){
            if(error&&error.message==='already-decided'){
              S.pendingDuel=null; saveState(); await checkDuels();
              say('이전 결투가 처리되었습니다. 결과를 확인한 뒤 다시 보내세요.'); return;
            }
            throw error;
          }
          if(!S.handledDuels.includes(oldId)) S.handledDuels.push(oldId);
          S.pendingDuel=null; saveState();
        }
      }
      const ref=S.pendingDuel?collection.doc(S.pendingDuel):collection.doc();
      if(!S.pendingDuel){
        await ref.set({version:1,status:'pending',ownerUid:uid,ownerHeroId:S.hero.id,
          challenger:packDuel(S.hero,letter),createdAt:firebase.firestore.FieldValue.serverTimestamp()});
        S.pendingDuel=ref.id; S.pendingTo=''; saveState(); render();
      }
      remember(ref.id);
      const link=baseUrl()+'?invite='+ref.id+'#duel-id='+ref.id;
      const intro=`⚔ ${S.hero.name}의 결투 신청`+(ui.letter?`\n\n"${ui.letter}"`:'');
      const message=intro+`\n\n${link}`;
      if(copyOnly==='kakao'){
        try{ await kakaoShare(link,S.hero,letter,t0); say('결투장을 썼다. 카카오톡에서 친구를 골라 보내라.'); return; }
        catch(error){ console.warn('카카오 공유 실패',error); const why=String(error&&(error.message||error.msg||error)||''); try{ await navigator.clipboard.writeText(message); }catch(_){}
          say('카카오톡 보내기를 열지 못했다'+(why?` (${why.slice(0,80)})`:'')+'. 대신 결투 링크를 복사해 뒀으니 카톡에 붙여넣어라.'); return; }
      }
      if(copyOnly==='share') copyOnly=false;
      if(!copyOnly&&navigator.share){
        try{
          const file=await profileShareFile(S.hero);
          const payload=file&&navigator.canShare&&navigator.canShare({files:[file]})
            ?{title:'피의 결투',text:intro,url:link,files:[file]}
            :{title:'피의 결투',text:message};
          await navigator.share(payload);
          say('결투장을 보냈다. 상대가 받으면 이 화면에서 바로 결투가 시작된다.');
          return;
        }
        catch(error){ if(error&&error.name==='AbortError'){ say('보내기를 그만뒀다. 결투장은 써 두었으니 다시 보낼 수 있다.'); return; } }
      }
      try{ await navigator.clipboard.writeText(copyOnly?link:message); say('결투 링크를 복사했다. 대화방에 붙여넣어라.'); }
      catch(_){ showCode(copyOnly?link:message); say('아래 결투 링크를 직접 복사해 보내라.'); }
    }catch(error){ say(reason(error)); }
    finally{ sending=false; }
  }

  const oldDuel=d=>bornAt(d.ownerHeroId)<(SEASON.start||0); // 지난 시즌 전사가 보낸, 아직 답하지 않은 결투장은 무효
  async function open(id){
    if(!/^[A-Za-z0-9]{20}$/.test(id)){ say('결투 링크가 올바르지 않습니다.'); return; }
    try{
      const db=await ready;
      const shot=await db.collection('duels').doc(id).get();
      if(!shot.exists){ clearLink(); closedDuel('찾을 수 없는 결투장입니다'); return; }
      const data=shot.data();
      if(data.status!=='pending'){
        clearLink();
        if(data.status==='accepted'&&(applyResult(id,data,true)||replay(id,data))) return;
        closedDuel('이미 초대가 종료된 결투장입니다');
        return;
      }
      if(data.ownerUid===firebase.auth().currentUser.uid){ say('네가 보낸 결투장이다. 친구가 이 링크를 열어야 한다.'); return; }
      if(oldDuel(data)){ clearLink(); closedDuel('지난 시즌에 보낸 결투장이라 더는 받을 수 없다'); return; }
      const challenger=unpackDuel(data.challenger);
      if(!challenger){ say('결투장 데이터를 읽지 못했습니다.'); return; }
      remember(id);
      ui.incoming=challenger; ui.duelId=id; view='incoming'; render(); window.scrollTo(0,0);
    }catch(error){ say(reason(error)); }
  }

  const flipLog=log=>log.map(entry=>{
    const e={...entry};
    if(e.by==='A') e.by='B'; else if(e.by==='B') e.by='A';
    if(e.target==='A') e.target='B'; else if(e.target==='B') e.target='A';
    [e.hpA,e.hpB]=[entry.hpB,entry.hpA];
    [e.sA,e.sB]=[entry.sB,entry.sA];
    return e;
  });

  // 이미 끝난 결투를 다시 보여준다. 결과는 처음 한 번만 반영했으니 여기서는 보기만 한다 (죽고 다시 태어났거나, 구경꾼이어도 볼 수 있다)
  function replay(id,data){
    const r=data.result; if(!r||!Array.isArray(r.log)||!r.log.length) return false; const uid=firebase.auth().currentUser.uid, own=data.ownerUid===uid, a=unpackDuel(data.challenger), b=unpackDuel(data.recipient); if(!a||!b) return false;
    const me=own?a:b, foe=own?b:a, my=own?'B':'A', draw=!!r.draw; [me,foe].forEach(h=>{ h.hp=h.maxhp; });
    ui.rep={me,foe,log:own?flipLog(r.log):r.log,win:!draw&&r.winner===my,draw,fled:r.fled?(r.fled===my?'A':'B'):null,replay:id,mine:own||data.recipientUid===uid,spared:data.spared===true,kneel:!draw&&!r.fled&&r.winner==='A'&&typeof data.spared==='boolean',label:'지난 결투를 되살리는 중'};
    ui.notice=''; ui.duelId=null; ui.incoming=null; view='battle'; render(); try{ window.scrollTo(0,0); }catch(_){} return true; }
  async function watchAgain(id){ try{ const db=await ready, sh=await db.collection('duels').doc(id).get(); if(sh.exists&&sh.data().status==='accepted'&&replay(id,sh.data())) return; closedDuel('이 결투는 기록이 남아 있지 않다'); }catch(e){ ui.notice=reason(e); render(); } }
  async function heroDead(db,heroId){ if(!heroId) return false; try{ const sh=await db.collection(HC).doc(heroId).get(); return sh.exists&&sh.data().alive===false; }catch(_){ return false; } }
  const FATE_MS=180000; // 이긴 자가 목숨을 정할 수 있는 시간. 지나면 벤 것으로 친다
  const fateLeft=d=>{ const t=d.decidedAt&&d.decidedAt.toMillis?d.decidedAt.toMillis():0; return Math.min(FATE_MS,FATE_MS-(Date.now()-t)); };
  // 판결 기다리기 → 정해지면 내 전사의 생사를 기록하고 true(살았다)/false(죽었다)
  async function fate(id){
    const db=await ready, ref=db.collection('duels').doc(id); let d=null;
    await new Promise(done=>{ let off=null,t=null,end=false; const fin=()=>{ if(end) return; end=true; clearInterval(t); if(off) off(); done(); }; // 1.5초마다 읽던 것을 바뀔 때만 받게 (한 판에 최대 120번 → 2번)
      off=ref.onSnapshot(s=>{ d=s.exists?s.data():null; if(!d||typeof d.spared==='boolean') fin(); },()=>{}); if(end) off(); t=setInterval(()=>{ if(d&&fateLeft(d)<=0) fin(); },1000); });
    if(!d) return false; const spared=d.spared===true; applyResult(id,Object.assign({},d,{spared}),false); S.pendingReplay=null; saveState(); return spared;
  }
  // 싸워 본 상대: 다음부터 링크 없이 한 번 눌러 바로 결투장을 던질 수 있게 기억
  function noteRival(uid,h,o,id){
    if(!uid) return; const m=S.rivals=S.rivals||{}, r=m[uid]||(m[uid]={w:0,l:0,d:0}); r[o]++; r.last=o; r.t=Date.now(); r.name=h.name;
    r.h={id:h.name+uid.slice(0,5),g:h.g,cm:h.cm,outfit:h.outfit,weapon:h.weapon?{kind:h.weapon.kind,name:h.weapon.name}:null};
    Object.entries(m).sort((a,b)=>b[1].t-a[1].t).slice(30).forEach(([k])=>delete m[k]);
    S.hist=[{n:h.name,o,t:Date.now(),id}].concat(S.hist||[]).slice(0,20);
  }
  function applyResult(id,data,show){
    if(S.handledDuels.includes(id)) return false;
    const uid=firebase.auth().currentUser.uid;
    const isOwner=data.ownerUid===uid;
    const isRecipient=data.recipientUid===uid;
    if(!isOwner&&!isRecipient) return false;
    const expectedId=isOwner?data.ownerHeroId:data.recipientHeroId;
    if(!S.hero||S.hero.id!==expectedId){
      S.handledDuels.push(id); saveState();
      ui.notice='이 결투의 전사는 현재 전사와 다릅니다. 이전 전사의 결과는 반영하지 않았습니다.';
      if(show) render();
      return false;
    }
    const result=data.result;
    if(!result||!Array.isArray(result.log)) return false;
    const me=S.hero;
    const opponent=unpackDuel(isOwner?data.recipient:data.challenger);
    if(!opponent) return false;
    const isDraw=!!result.draw;
    const won=!isDraw&&(isOwner?result.winner==='B':result.winner==='A');
    const myIdX=isOwner?'B':'A';
    // 내가 졌고 이긴 쪽(받은 사람)이 아직 살려줄지 정하는 중이면(최대 1분) 잠시 기다림
    let spared=false;
    if(isOwner&&!won&&!isDraw&&result.fled!==myIdX){
      if(data.spared===true) spared=true;
      else if(data.spared===undefined&&show&&fateLeft(data)>0){ // 이긴 쪽이 아직 정하지 않았다: 싸움부터 보여주고, 무릎 꿇은 채 판결을 기다린다
        ui.rep={me:clone(me),foe:opponent,log:flipLog(result.log),win:false,draw:false,fled:null,fate:id,foeUid:data.recipientUid}; ui.duelId=null; ui.incoming=null; view='battle'; render(); return true; }
    }
    const myId=isOwner?'B':'A', iFled=result.fled===myId, theyFled=!!result.fled&&!iFled;
    const rep={me:clone(me),foe:opponent,log:isOwner?flipLog(result.log):result.log,
      win:won,draw:isDraw,sparedMe:spared?1:0,broke:null,gain:null,fled:result.fled?(isOwner?(result.fled==='A'?'B':'A'):result.fled):null};
    if(isDraw||spared){ if(spared) me.streak=0; me.hp=me.maxhp; sync(me,true); }
    else if(won){ rep.gain=grow(me,opponent); rep.gold=typeof winGold==='function'?winGold(me,opponent,rep):0; if(theyFled) rep.plunder=null; else if(isRecipient&&show){ rep.mercy='ask'; rep.duelId=id; rep.at=Date.now(); } else { rep.plunder=typeof plunderHelm==='function'?plunderHelm(me,opponent):null; if(isOwner) markDead(data.recipientHeroId,id); } rep.wins=me.wins; sync(me,true); }
    else if(iFled&&typeof cowardize==='function'){ cowardize(me); sync(me,true); }
    else{
      const last=result.log[result.log.length-1];
      bury(me,last?last.text:'전사');
    }
    S.fights++;
    rep.foeUid=isOwner?data.recipientUid:data.ownerUid; noteRival(rep.foeUid,opponent,isDraw?'d':won?'w':'l',id);
    if(S.pendingDuel===id) S.pendingDuel=null;
    S.pendingReplay=rep;
    S.handledDuels.push(id); saveState();
    ui.duelId=null; ui.incoming=null; clearLink();
    if(show){ ui.rep=rep; view='battle'; render(); }
    return true;
  }

  async function accept(){
    const id=ui.duelId;
    if(!id||!S.hero){ say('먼저 전사를 만들어 주세요.'); return; }
    const button=document.querySelector('[data-act="acceptin"]');
    if(button){ button.disabled=true; button.textContent='결투 준비 중…'; }
    try{
      const db=await ready;
      const outgoingId=S.pendingDuel;
      if(outgoingId&&outgoingId!==id){
        const outgoingRef=db.collection('duels').doc(outgoingId);
        const outgoingShot=await outgoingRef.get();
        if(outgoingShot.exists){
          const outgoing=outgoingShot.data();
          if(outgoing.status==='accepted'){
            applyResult(outgoingId,outgoing,true);
            throw new Error('outgoing-decided');
          }
          if(outgoing.status!=='pending'){ if(!S.handledDuels.includes(outgoingId)) S.handledDuels.push(outgoingId); S.pendingDuel=null; saveState(); }
        } else { S.pendingDuel=null; saveState(); }
        // 내가 보낸 결투장은 그대로 둔다. 이 결투에서 죽으면 그때 거둬진다.
      }
      const ref=db.collection('duels').doc(id);
      const shot=await ref.get();
      if(!shot.exists||shot.data().status!=='pending') throw new Error('already-decided');
      const data=shot.data();
      if(data.ownerUid===firebase.auth().currentUser.uid) throw new Error('own-duel');
      const opponent=unpackDuel(data.challenger);
      if(!opponent) throw new Error('bad-challenge');
      if(await heroDead(db,data.ownerHeroId)){ try{ await ref.update({status:'declined',decidedAt:firebase.firestore.FieldValue.serverTimestamp()}); }catch(_){ } throw new Error('dead-owner'); }
      const me=clone(S.hero), a=clone(me), b=clone(opponent);
      a.hp=a.maxhp; b.hp=b.maxhp;
      a.st.def+=outfitDef(me); b.st.def+=outfitDef(opponent);
      const outcome=fight(a,b);
      const recipient=packDuel(me,'');
      const result={winner:outcome.winner,log:outcome.log}; if(outcome.fled) result.fled=outcome.fled; if(outcome.draw) result.draw=true;
      await db.runTransaction(async transaction=>{
        const current=await transaction.get(ref);
        if(!current.exists||current.data().status!=='pending') throw new Error('already-decided');
        transaction.update(ref,{status:'accepted',recipientUid:firebase.auth().currentUser.uid,
          recipientHeroId:me.id,recipient,result,decidedAt:firebase.firestore.FieldValue.serverTimestamp()});
      });
      applyResult(id,{...data,status:'accepted',recipientUid:firebase.auth().currentUser.uid,
        recipientHeroId:me.id,recipient,result},true);
    }catch(error){
      if(error.message==='outgoing-decided') say('먼저 도착한 결투 결과를 확인해 주세요.');
      else if(error.message==='already-decided'){ clearLink(); closedDuel('이미 초대가 종료된 결투장입니다'); }
      else if(error.message==='dead-owner'){ clearLink(); closedDuel('결투장을 보낸 전사는 이미 죽었다'); }
      else say(reason(error));
      if(button){ button.disabled=false; button.textContent='덤벼라'; }
    }
  }

  async function decline(){
    const id=ui.duelId;
    if(!id) return;
    try{
      const db=await ready, ref=db.collection('duels').doc(id);
      await db.runTransaction(async transaction=>{
        const current=await transaction.get(ref);
        if(!current.exists||current.data().status!=='pending') throw new Error('already-decided');
        if(current.data().ownerUid===firebase.auth().currentUser.uid) throw new Error('own-duel');
        transaction.update(ref,{status:'declined',recipientUid:firebase.auth().currentUser.uid,
          decidedAt:firebase.firestore.FieldValue.serverTimestamp()});
      });
      S.handledDuels.push(id); saveState();
      ui.duelId=null; ui.incoming=null; clearLink();
      ui.notice='꽁무니를 뺐다. 오늘은 살았다.';
      view=S.hero?'card':'home'; render();
    }catch(error){ if(error.message==='already-decided'){ clearLink(); closedDuel('이미 초대가 종료된 결투장입니다'); } else say(reason(error)); }
  }

  async function checkDuels(){
    if(checking||view==='battle'||ui.duelId) return;
    checking=true;
    try{
      const db=await ready;
      if(S.pendingReplay){ ui.rep=S.pendingReplay; view='battle'; render(); return; }
      for(const id of [...S.duels]){
        if(S.handledDuels.includes(id)) continue;
        const shot=await db.collection('duels').doc(id).get();
        if(!shot.exists) continue;
        const data=shot.data();
        if(data.status==='accepted'&&applyResult(id,data,true)) return;
        if(data.status==='declined'||data.status==='cancelled'){
          if(S.pendingDuel===id) S.pendingDuel=null;
          S.handledDuels.push(id); saveState();
          if(data.ownerUid===firebase.auth().currentUser.uid){ ui.notice=data.status==='declined'?'상대가 결투를 거절하고 꽁무니를 뺐다.':'결투장이 거둬졌다.'; render(); }
        }
      }
    }catch(error){ console.error('결투 결과 확인 실패',error); }
    finally{ checking=false; }
  }

  // 보낸 결투장이 서버에서 아직 대기 중인지 확인. 이미 끝났으면 묶임을 풀고 결과는 checkDuels가 처리
  async function stillPending(){
    const id=S.pendingDuel; if(!id) return false;
    try{ const db=await ready, sh=await db.collection('duels').doc(id).get();
      if(sh.exists&&sh.data().status==='pending'&&(!S.hero||sh.data().ownerHeroId===S.hero.id)) return true;
      if(sh.exists&&sh.data().status==='pending') dropPending(); else if(S.pendingDuel===id){ S.pendingDuel=null; saveState(); }
      return false; }catch(_){ return true; } }
  // 전사가 죽거나 바뀌면 그 전사가 보낸 결투장은 서버에서도 거둬들이고 묶임을 푼다
  function dropPending(){
    const id=S.pendingDuel; if(!id) return; S.pendingDuel=null; S.pendingTo=''; saveState();
    ready.then(db=>{ const ref=db.collection('duels').doc(id); return db.runTransaction(async t=>{ const sh=await t.get(ref); if(sh.exists&&sh.data().status==='pending') t.update(ref,{status:'cancelled',decidedAt:firebase.firestore.FieldValue.serverTimestamp()}); }); }).catch(e=>console.warn('결투장 거두기 실패',e&&e.code||e));
  }
  async function cancel(){
    if(!S.pendingDuel) return;
    try{
      const db=await ready, id=S.pendingDuel, ref=db.collection('duels').doc(id);
      await db.runTransaction(async transaction=>{
        const shot=await transaction.get(ref);
        if(!shot.exists||shot.data().status!=='pending') throw new Error('already-decided');
        transaction.update(ref,{status:'cancelled',decidedAt:firebase.firestore.FieldValue.serverTimestamp()});
      });
      S.pendingDuel=null; S.handledDuels.push(id); saveState();
      ui.notice='보낸 결투장을 거뒀다.'; render();
    }catch(error){
      if(error.message==='already-decided'){ await checkDuels(); if(S.pendingDuel){ ui.notice='상대가 이미 답했다. 결과를 불러오는 중이다…'; render(); } }
      else { // 서버가 거부해도 묶여 있지 않게: 상태를 다시 보고, 대기 중이 아니면 내 쪽에서 풀어줌
        try{ const db=await ready, shot=await db.collection('duels').doc(S.pendingDuel).get(); if(!shot.exists||shot.data().status==='cancelled'||shot.data().status==='declined'){ S.handledDuels.push(S.pendingDuel); S.pendingDuel=null; saveState(); ui.notice='보낸 결투장을 거뒀다.'; render(); return; } }catch(_){ }
        say(reason(error)); }
    }
  }
  /* 랭킹: 실제로 플레이한 전사들 */
  const pushT={}, pushed={};
  /* 한 전사는 한 곳에서만: 나중에 연 쪽이 전사를 잡고, 먼저 열려 있던 쪽은 잠긴다.
     - 같은 브라우저의 다른 탭: localStorage 신호
     - 다른 기기·브라우저(복구 코드): 전사 문서의 uid가 바뀌는 것을 지켜본다 */
  const TAB=Math.random().toString(36).slice(2); let settling=false, seatId=null, seatOff=null;
  function lock(kind){ if(ui.locked) return; if(kind==='device') dropPending(); ui.locked=kind; if(seatOff){ seatOff(); seatOff=null; }
    Object.values(pushT).forEach(clearTimeout); clearTimeout(saveT); document.querySelectorAll('.sheet5').forEach(x=>x.remove());
    const w=document.createElement('div'); w.className='sheet5 mid6 lock6'; w.setAttribute('role','alertdialog'); w.setAttribute('aria-modal','true');
    w.innerHTML=`<div><h2>${kind==='tab'?'다른 창에서 게임을 켰다':'다른 기기에서 이 전사로 하고 있다'}</h2><p>한 전사는 한 곳에서만 움직일 수 있다. 여기서 이어 하면 다른 쪽이 멈춘다.</p><button class="cta" type="button"><b>여기서 이어 하기</b></button></div>`;
    document.body.append(w); w.querySelector('.cta').onclick=()=>location.reload(); }
  window.addEventListener('storage',e=>{ if(e.key==='bd-tab'&&e.newValue&&e.newValue!==TAB) lock('tab'); });
  try{ localStorage.setItem('bd-tab',TAB); }catch(_){}
  function seat(){ if(ui.locked||settling||!S.saveCode||!S.hero||seatId===S.hero.id) return; const id=seatId=S.hero.id; if(seatOff){ seatOff(); seatOff=null; }
    boardReady.then(db=>{ if(seatId!==id||ui.locked) return; const me=firebase.auth().currentUser.uid; seatOff=db.collection(HC).doc(id).onSnapshot(s=>{ if(s.metadata&&s.metadata.hasPendingWrites) return; const d=s.exists?s.data():null; if(d&&d.uid&&d.uid!==me&&!settling&&S.hero&&S.hero.id===id) lock('device'); },()=>{ seatId=null; }); }); }
  setInterval(seat,3000);
  // 기록을 불러온 뒤 전사를 내 것으로 잡는다. 이미 죽은 전사면 되살리지 않는다
  async function settle(){ if(!S.hero) return; settling=true; try{ const db=await boardReady, me=firebase.auth().currentUser.uid, id=S.hero.id; let d=null; const s=await db.collection(HC).doc(id).get(); d=s.exists?s.data():null;
      if(!S.hero||S.hero.id!==id) return;
      if(d&&d.alive===false&&!S.pendingDuel&&view!=='battle'){ const h=S.hero; S.yard.unshift({name:h.name,g:h.g,cm:h.cm,outfit:h.outfit,wins:h.wins,flag:h.flag||'',cause:'전사',t:Date.now()}); S.hero=null; saveState(); view='home'; ui.notice=`${h.name}은(는) 이미 결투에서 죽었다.`; render(); return; }
      if(d&&d.uid!==me) try{ await takeHero(id); }catch(e){ if(S.hero&&S.hero.id===id){ S.hero.id=Date.now().toString(36)+Math.random().toString(36).slice(2,7); saveState(); } }
      delete pushed[id]; pushHero(S.hero,true,true); await new Promise(r=>setTimeout(r,1500)); }catch(e){ console.warn('전사 잡기 실패',e&&e.code||e); }finally{ settling=false; seatId=null; seat(); } }
  const sha=async t=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))),x=>x.toString(16).padStart(2,'0')).join('');
  const takeHero=async id=>{ const db=await boardReady; await db.collection('moves').doc(id).set({uid:firebase.auth().currentUser.uid,code:S.saveCode}); };
  // 버린 전사는 명예의 전당에서 뺀다 (내 것이고 살아 있을 때만 지워진다)
  function retire(id){ if(!id) return; clearTimeout(pushT[id]); delete pushed[id]; boardReady.then(db=>db.collection(HC).doc(id).delete()).catch(e=>console.warn('버린 전사 지우기 실패',e&&e.code||e)); if(ui.board) ui.board=ui.board.filter(x=>x.id!==id); }
  // 예전 판에서 남은 내 옛 전사를 한 번 치운다
  async function sweep(){ if(S.swept||ui.locked) return; try{ const db=await boardReady, me=firebase.auth().currentUser.uid, qs=await db.collection(HC).where('uid','==',me).where('alive','==',true).get(); qs.forEach(d=>{ if(!S.hero||d.id!==S.hero.id) retire(d.id); }); S.swept=1; saveState(); }catch(e){ console.warn('옛 전사 정리 실패',e&&e.code||e); } }
  // 같은 전사가 둘이면(예전 판에서 기기를 옮긴 경우) 나중 기록만 보여준다
  function oneEach(l){ const m=new Map(); l.forEach(e=>{ const g=Object.assign({},e.g); delete g.bulk; const k=e.name+'|'+e.cm+'|'+JSON.stringify(g), o=m.get(k); if(!o||(e.t||0)>(o.t||0)) m.set(k,e); }); return l.filter(e=>[...m.values()].includes(e)); }
  function pushHero(h,alive,now){
    if(!h||!h.id||ui.locked) return;
    const data={hero:packDuel(h,''),name:String(h.name||'').slice(0,20),kills:Math.max(0,h.wins|0),alive:!!alive};
    const sig=JSON.stringify([data.hero,data.name,data.kills,data.alive,S.saveCode||'']); if(pushed[h.id]===sig){ clearTimeout(pushT[h.id]); return; }
    clearTimeout(pushT[h.id]);
    pushT[h.id]=setTimeout(async()=>{
      try{
        const db=await boardReady, uid=firebase.auth().currentUser.uid;
        const sv=S.saveCode?await sha(S.saveCode):'';
        await db.collection(HC).doc(h.id).set({...data,uid,...(sv?{sv}:{}),updatedAt:firebase.firestore.FieldValue.serverTimestamp()}); pushed[h.id]=sig;
      }catch(error){
        if(error&&error.code==='permission-denied'&&S.saveCode&&!settling&&S.hero&&S.hero.id===h.id){ lock('device'); return; } // 다른 기기가 이 전사를 이어받았다
        console.warn('랭킹 저장 실패',error&&error.code||error); }
    },alive&&!now?3000:0);
  }
  // 시즌 2 = heroes2, 시즌 1 기록은 heroes 컬렉션에 따로 보관 (읽기 전용)
  // 무료 한도(하루 5만 번 읽기)를 아낀다: 보고 있는 쪽(살아있는/쓰러진)만 20명씩, 10분 안에는 (새로고침해도) 다시 읽지 않는다
  const boardAt={}, boardPart={}, BK='bd-board-'+SEASON.no; try{ const c=JSON.parse(localStorage.getItem(BK)||'null'); if(c) [true,false].forEach(v=>{ if(c[v]&&Date.now()-c[v].at<6e5){ boardAt[v]=c[v].at; boardPart[v]=c[v].l; } }); if(boardPart[true]||boardPart[false]) ui.board=(boardPart[true]||[]).concat(boardPart[false]||[]); }catch(_){}
  async function loadBoard(season){
    const old=season===1, live=ui.realm!=='valh';
    if(!old&&Date.now()-(boardAt[live]||0)<6e5&&ui.board){ if(view==='rank'&&ui.rankRefresh) ui.rankRefresh(); return; }
    try{
      const db=await boardReady;
      let part=null; if(!old&&HC!==OLDC) try{ part=await db.collection(HC).where('alive','==',live).orderBy('kills','desc').limit(20).get(); }catch(e){ if(!e||e.code!=='failed-precondition') throw e; console.warn('색인이 아직 없다. 통째로 읽는다'); }
      const qs=part||await (!old&&HC===OLDC&&SEASON.start?db.collection(HC).where(firebase.firestore.FieldPath.documentId(),'>=',SEASON.start.toString(36)).limit(400):db.collection(old?'heroes':HC).orderBy('kills','desc').limit(200)).get(); // 현생·발할라로 나눠 보여주려고 넉넉히
      const list=[];
      qs.forEach(doc=>{ if(!old&&HC===OLDC&&bornAt(doc.id)<SEASON.start) return; const d=doc.data(), h=d&&unpackDuel(d.hero); if(!h) return;
        list.push({id:doc.id,name:h.name,flag:h.flag||'',nick:h.nick,g:h.g,st:h.st,cm:h.cm,kg:h.kg,outfit:h.outfit,weapon:h.weapon,tags:h.tags,kills:Math.max(0,d.kills|0),alive:d.alive!==false,uid:d.uid||'',t:(d.updatedAt&&d.updatedAt.seconds)||0}); });
      if(!old) list.splice(0,list.length,...oneEach(list));
      if(old){ ui.board1=list; ui.board1Err=false; } else { boardAt[live]=Date.now(); if(part){ boardPart[live]=list; try{ const o={}; [true,false].forEach(v=>{ if(boardPart[v]) o[v]={at:boardAt[v],l:boardPart[v]}; }); localStorage.setItem(BK,JSON.stringify(o)); }catch(_){} ui.board=(boardPart[true]||[]).concat((boardPart[false]||[]).filter(x=>!(boardPart[true]||[]).some(y=>y.id===x.id))); } else { boardAt[!live]=Date.now(); ui.board=list; } ui.boardErr=false; }
    }catch(error){ console.warn('랭킹 불러오기 실패',error&&error.code||error); if(old) ui.board1Err=true; else ui.boardErr=true; }
    if(view==='rank'){ if(ui.rankRefresh) ui.rankRefresh(); else render(); }
  }
  /* 후원 보상 코드: 서버에서 한 번만 쓸 수 있게 확인 */
  async function redeem(code){
    const show=m=>{ ui.rmsg=m; const e=document.getElementById('redeemMsg'); if(e) e.textContent=m; };
    if(!/^[A-Z0-9]{8,16}$/.test(code||'')){ show('코드를 다시 확인해라. 영어 대문자와 숫자다.'); return; }
    if(/^NM.{14}$/.test(code)&&(S.redeemed||[]).some(x=>/^NM.{14}$/.test(x))){ show('나눔 쿠폰은 한 사람에 한 장만 쓸 수 있어요. 다른 사람에게 양보해 주세요.'); return; }
    show('쿠폰을 확인하는 중…');
    try{
      const db=await ready, ref=db.collection('codes').doc(code), uid=firebase.auth().currentUser.uid;
      const data=await db.runTransaction(async t=>{
        const shot=await t.get(ref);
        if(!shot.exists) throw new Error('no-code');
        const d=shot.data(); if(d.redeemedBy) throw new Error('used');
        t.update(ref,{redeemedBy:uid,redeemedAt:firebase.firestore.FieldValue.serverTimestamp()});
        return d;
      });
      const g=Math.max(0,data.gold|0), r=data.rename===true?1:Math.max(0,data.rename|0);
      S.gold=(S.gold||0)+g; S.renameT=(S.renameT||0)+r; S.redeemed=(S.redeemed||[]).concat(code).slice(-50); saveState();
      ui.rmsg=`받았다. ${[g?`+${g.toLocaleString('ko-KR')} 골드`:'',r?`이름변경 쿠폰 +${r}장`:''].filter(Boolean).join(', ')}`; if(data.donationId==='pay') ui.notice=`후원 고맙습니다! ${ui.rmsg}`; ui.coupons=(ui.coupons||[]).filter(c=>c.id!==code); if(r){ S.gotName=(S.gotName||0)+r; saveState(); if(ui.nameGift) ui.notice=''; } cloudPush(true); render();
    }catch(error){
      show(error.message==='no-code'?'그런 코드는 없다.':error.message==='used'?'이미 누군가 써버린 코드다.':reason(error));
    }
  }
  /* ---- 게임 안에서 바로 결투장 보내기 (랭킹에서 상대를 골라) + 받기 거부·차단 ---- */
  async function prefsOf(db,uid){ try{ const s=await db.collection('prefs').doc(uid).get(); return s.exists?s.data():{}; }catch(_){ return {}; } }
  async function sendTo(target){
    if(!S.hero){ say('먼저 전사를 만들어 주세요.'); return; }
    if(!target||!target.uid){ say('이 전사에게는 결투장을 보낼 수 없다.'); return; }
    if(S.pendingDuel&&!(await stillPending())){ await checkDuels(); if(!S.hero) return; }
    if(S.pendingDuel){ ui.notice='이미 보낸 결투장이 있다. 답을 받거나 위의 "결투장 거두기"로 취소한 뒤에 다시 던져라.'; render(); return; }
    if(busy()){ ui.notice='결투장을 보내는 중이다. 잠시 뒤 다시 눌러라.'; render(); return; }
    try{
      const db=await ready, uid=firebase.auth().currentUser.uid;
      if(target.uid===uid){ ui.notice='자기 자신에게 결투장을 던질 순 없다.'; render(); return; }
      const pf=await prefsOf(db,target.uid);
      if(pf.noInvite||(Array.isArray(pf.blocked)&&pf.blocked.includes(uid))){ ui.notice=`${target.name||'그 전사'}는 결투장을 받지 않는다.`; render(); return; }
      const ref=db.collection('duels').doc();
      await ref.set({version:1,status:'pending',ownerUid:uid,ownerHeroId:S.hero.id,targetUid:target.uid,
        challenger:packDuel(S.hero,ui.letter||''),createdAt:firebase.firestore.FieldValue.serverTimestamp()});
      S.pendingDuel=ref.id; S.pendingTo=target.name||''; remember(ref.id); saveState();
      ui.notice=''; ui.tab='stat'; view=S.hero?'card':'home'; render();
    }catch(error){ ui.notice=reason(error); render(); }
    finally{ sending=false; }
  }
  // 나에게 온 결투장 실시간 확인
  let inboxOff=null;
  async function watchInbox(){
    try{
      const db=await ready, uid=firebase.auth().currentUser.uid; if(inboxOff) return;
      inboxOff=db.collection('duels').where('targetUid','==',uid).where('status','==','pending').onSnapshot(qs=>{
        const list=[]; qs.forEach(doc=>{ const d=doc.data(), h=unpackDuel(d.challenger); if(h&&!oldDuel(d)&&!(S.blocked||[]).includes(d.ownerUid)) list.push({id:doc.id,name:h.name,owner:d.ownerUid,letter:h.letter||''}); });
        const before=(ui.inbox||[]).map(x=>x.id).join(); ui.inbox=S.noInvite?[]:list;
        if(ui.inbox.map(x=>x.id).join()!==before&&view!=='battle'&&view!=='war') render();
      },error=>console.warn('받은 결투장 확인 실패',error&&error.code||error));
    }catch(error){ console.warn('받은 결투장 확인 실패',error); }
  }
  /* 운영자가 게임 안에서 특정 전사에게 쿠폰을 내림 → 받은 사람은 '받은 쿠폰'에서 바로 사용 */
  const paying={};
  const mine6=()=>(ui.paid||[]).filter(x=>!x.used&&!x.refunded&&(S.redeemed||[]).includes(x.code));
  // 이름을 바꿔 쿠폰이 줄면 먼저 공짜 쿠폰을 쓴 것으로 치고, 모자라면 오래된 후원 쿠폰부터 '씀'으로 표시한다
  function spendPaid(){ const m=mine6(); for(let n=m.length-(S.renameT||0);n>0;n--){ const x=m.shift(); x.used=true; ready.then(db=>db.collection('codes').doc(x.code).update({usedAt:firebase.firestore.FieldValue.serverTimestamp()})).catch(e=>console.warn('쿠폰 사용 표시 실패',e&&e.code||e)); } }
  // 운영자가 환불 처리한 쿠폰은 거둔다
  function settleRefund(){ let n=0; (ui.paid||[]).forEach(x=>{ if(!x.refunded||!(S.redeemed||[]).includes(x.code)||(S.refunds||[]).includes(x.code)) return; S.refunds=(S.refunds||[]).concat(x.code).slice(-50); if(!x.used&&S.renameT>0) S.renameT--; ui.notice=`후원 ${x.id}번이 환불 처리되어 이름변경 쿠폰 1장이 빠졌어요.`; n++; }); if(n) saveState(); return n; }
  let couponOff=null;
  async function watchCoupons(){
    try{ const db=await ready, uid=firebase.auth().currentUser.uid; if(couponOff) return;
      couponOff=db.collection('codes').where('uid','==',uid).onSnapshot(qs=>{
        const list=[], paidL=[]; qs.forEach(doc=>{ if(doc.metadata&&doc.metadata.hasPendingWrites) return; const d=doc.data(); if(d.ask) paidL.push({code:doc.id,id:d.ask,at:((d.createdAt&&d.createdAt.seconds)||0)*1000,used:!!d.usedAt,refunded:!!d.refundedAt}); if(d.redeemedBy||d.refundedAt) return; if(d.donationId==='gift'&&d.to!==uid) return; list.push({id:doc.id,gold:d.gold|0,rename:d.rename===true?1:(d.rename|0),pay:d.donationId==='pay',note:d.note||'',gift:d.donationId==='gift',at:(d.createdAt&&d.createdAt.seconds)||0}); });
        paidL.sort((a,b)=>a.at-b.at); const pb=JSON.stringify(ui.paid||[]); ui.paid=paidL; const took=settleRefund(); spendPaid(); list.sort((a,b)=>b.at-a.at); const before=(ui.coupons||[]).map(x=>x.id).join(); ui.coupons=list; const paid=list.find(x=>x.pay&&!(S.redeemed||[]).includes(x.id)); if(paid&&!paying[paid.id]){ paying[paid.id]=1; redeem(paid.id); } // 카드로 산 골드는 바로 지갑에
        if((took||list.map(x=>x.id).join()!==before||(JSON.stringify(paidL)!==pb&&view==='card'&&ui.tab==='shop'&&ui.scat==='name'&&document.activeElement!==document.getElementById('nameInput')))&&view!=='battle'&&view!=='war') render();
      },error=>console.warn('받은 쿠폰 확인 실패',error&&error.code||error));
    }catch(error){ console.warn('받은 쿠폰 확인 실패',error); }
  }
  /* 이름변경권 자동 지급: 신청 번호(BD12345)를 입금자명으로 적어 1,000원을 보내면, 운영자 아이폰이 입금 알림을 보고 pays에 기록한다. 기록이 생기면 규칙이 쿠폰 만들기를 허락한다 */
  async function ask(){
    if(S.ask&&Date.now()-S.ask.at<7*864e5) return S.ask.id; const db=await ready, uid=firebase.auth().currentUser.uid;
    for(let i=0;;i++){ const b=new Uint32Array(1); crypto.getRandomValues(b); const id='BD'+String(10000+b[0]%90000);
      try{ await db.collection('asks').doc(id).set({uid,name:String(S.hero&&S.hero.name||'').slice(0,20),amount:1000,createdAt:firebase.firestore.FieldValue.serverTimestamp()}); S.ask={id,at:Date.now()}; saveState(); watchCoupons(); askLoop(); return id; }
      catch(e){ if(i>=3||!e||e.code!=='permission-denied') throw e; } } } // 이미 쓰인 번호면 다른 번호로
  let askT=0, askBusy=false;
  async function claim(){ if(!S.ask||askBusy) return false; askBusy=true; const id=S.ask.id, uid=firebase.auth().currentUser&&firebase.auth().currentUser.uid;
    try{ const db=await ready; const me=uid||firebase.auth().currentUser.uid; await db.runTransaction(async t=>{ t.set(db.collection('codes').doc('AUTO'+id),{uid:me,to:me,donationId:'pay',ask:id,gold:0,rename:1,redeemedBy:null,createdAt:firebase.firestore.FieldValue.serverTimestamp()}); }); // 그냥 set을 쓰면 거절되기 전에 쿠폰이 잠깐 생긴 것처럼 보여 5초마다 화면을 두 번 다시 그린다
      if(S.ask&&S.ask.id===id) S.ask=null; saveState(); document.querySelectorAll('.sheet5.askw').forEach(x=>x.remove()); if(view==='card') render(); return true; }
    catch(e){ if(!e||e.code!=='permission-denied') console.warn('입금 확인 실패',e&&e.code||e); return false; } finally{ askBusy=false; } }
  function askLoop(){ clearTimeout(askT); if(!S.ask) return; if(Date.now()-S.ask.at>7*864e5){ S.ask=null; saveState(); return; } const age=Date.now()-Math.max(S.ask.at,S.ask.seen||0); // 처음 3분은 5초마다, 15분까지 20초, 그 뒤엔 2분마다 (확인 한 번이 읽기 두 번이라 아낀다)
    askT=setTimeout(async()=>{ if(!document.hidden) await claim(); askLoop(); },age<18e4?5000:age<9e5?20000:120000); }
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&S.ask){ S.ask.seen=Date.now(); claim(); askLoop(); } });
  ready.then(()=>{ if(S.ask){ S.ask.seen=Date.now(); claim(); askLoop(); } }).catch(()=>{});
  /* 이름 중복 막기: names/<정리한 이름>을 먼저 만든 사람이 임자. 명예의 전당에 살아 있는 같은 이름도 막는다 */
  const nameKey=v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[^0-9a-z가-힣]/g,'').slice(0,24);
  async function nameTaken(v,uid0){ const db=await ready; await boardReady; const uid=uid0||firebase.auth().currentUser.uid, k=nameKey(v); if(!k) return false;
    const [d,q]=await Promise.all([db.collection('names').doc(k).get(),db.collection(HC).where('name','==',v).limit(8).get()]); if(d.exists&&d.data().uid!==uid) return true;
    let t=false; q.forEach(x=>{ const y=x.data(); if(y.alive&&y.uid!==uid) t=true; }); return t; }
  async function claimName(v){ const db=await ready, uid=firebase.auth().currentUser.uid, k=nameKey(v); if(!k) return 'error'; if(await nameTaken(v,uid)) return 'taken';
    if(S.nameKey!==k){ const ref=db.collection('names').doc(k), cur=await ref.get(); if(!cur.exists){ try{ await ref.set({uid,at:firebase.firestore.FieldValue.serverTimestamp()}); }catch(e){ if(e&&e.code==='permission-denied') return 'taken'; throw e; } } const old=S.nameKey; S.nameKey=k; if(old) db.collection('names').doc(old).delete().catch(()=>{}); }
    return 'ok'; }
  async function freeName(){ const k=S.nameKey; if(!k) return; S.nameKey=''; saveState(); try{ const db=await ready; await db.collection('names').doc(k).delete(); }catch(e){ console.warn('이름 놓아주기 실패',e&&e.code||e); } }
  async function giveCoupon(toUid,gold,rename,note){
    const db=await ready, A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b=new Uint32Array(12); crypto.getRandomValues(b); const code=Array.from(b,x=>A[x%A.length]).join('');
    await db.collection('codes').doc(code).set({uid:toUid,to:toUid,donationId:'gift',gold:Math.max(0,gold|0),rename:!!rename,note:String(note||'').slice(0,60),redeemedBy:null,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
    return code; }
  async function declineId(id,block){
    try{
      const db=await ready, uid=firebase.auth().currentUser.uid, ref=db.collection('duels').doc(id);
      const item=(ui.inbox||[]).find(x=>x.id===id);
      await db.runTransaction(async tr=>{ const cur=await tr.get(ref); if(!cur.exists||cur.data().status!=='pending') return; tr.update(ref,{status:'declined',recipientUid:uid,decidedAt:firebase.firestore.FieldValue.serverTimestamp()}); });
      if(block&&item&&item.owner){ S.blocked=Array.from(new Set((S.blocked||[]).concat(item.owner))).slice(-200); saveState(); await savePrefs(); }
      ui.inbox=(ui.inbox||[]).filter(x=>x.id!==id); ui.notice=block?`${item?item.name:'그 자'}를 차단했다. 다시는 결투장을 못 던진다.`:'결투장을 찢어버렸다.'; render();
    }catch(error){ ui.notice=reason(error); render(); }
  }
  async function savePrefs(){
    try{ const db=await ready, uid=firebase.auth().currentUser.uid; await db.collection('prefs').doc(uid).set({noInvite:!!S.noInvite,blocked:(S.blocked||[]).slice(-200)}); }
    catch(error){ console.warn('설정 저장 실패',error&&error.code||error); }
  }
  async function setNoInvite(on){ S.noInvite=!!on; saveState(); if(on) ui.inbox=[]; render(); await savePrefs(); }
  async function unblockAll(){ S.blocked=[]; saveState(); render(); await savePrefs(); }
  const isLocked=action=>!!S.pendingDuel&&!!S.hero&&['roll','reset','buy','wear','rename'].includes(action); // 연습 결투는 아무것도 안 바뀌니 대기 중에도 가능
  // 이긴 사람(결투장을 받은 쪽)이 진 사람을 살려줄지 기록 (한 번만)
  async function mercy(id,spare){
    try{ const db=await ready; await db.collection('duels').doc(id).update({spared:!!spare}); }
    catch(error){ console.warn('자비 기록 실패',error&&error.code||error); }
    if(!spare){ try{ const db=await ready, shot=await db.collection('duels').doc(id).get(); const d=shot.exists&&shot.data(); if(d) markDead(d.ownerHeroId,id); }catch(_){} }
  }
  // 내가 죽인 상대를 명예의 전당에서 바로 '전사'로 표시 (상대가 게임을 안 열어도)
  async function markDead(heroId,duelId){
    if(!heroId||!duelId) return;
    try{ const db=await ready; await db.collection(HC).doc(heroId).update({alive:false,killedIn:duelId,updatedAt:firebase.firestore.FieldValue.serverTimestamp()}); }
    catch(error){ console.warn('상대 전사 표시 실패',error&&error.code||error); }
    if(ui.board){ const e=ui.board.find(x=>x.id===heroId); if(e) e.alive=false; }
  }
  /* ---- 복구 코드: 골드·물건·전사를 서버에도 저장해 두고, 다른 기기에서 되찾는다 ---- */
  let DEV=''; try{ DEV=localStorage.getItem('bd-dev')||''; if(!DEV){ DEV=randCode(12); localStorage.setItem('bd-dev',DEV); } }catch(_){ DEV=randCode(12); }
  function randCode(n){ const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b=new Uint32Array(n); crypto.getRandomValues(b); return Array.from(b,x=>A[x%A.length]).join(''); }
  let saveT=null, saving=false;
  const packSave=()=>{ const o=Object.assign({},S); ['ask','board','pendingReplay','pendingDuel','pendingTo','duels','handledDuels','saveCode','saveRev','saveAt','gfx'].forEach(k=>delete o[k]); o.uid=firebase.auth().currentUser.uid; o.yard=(o.yard||[]).slice(0,30); return JSON.stringify(o); };
  function cloudPush(now){ if(!S.saveCode||ui.locked) return; clearTimeout(saveT); saveT=setTimeout(()=>doSave().catch(e=>{ console.warn('서버 저장 실패',e&&e.code||e); ui.saveMsg='서버에 저장하지 못했다. 인터넷이 되면 다시 저장한다.'; }),now?300:6000); }
  async function doSave(){ if(ui.locked) return; if(saving){ cloudPush(); return; } saving=true; try{ const db=await ready, ref=db.collection('saves').doc(S.saveCode), rev=Math.max(Date.now(),(S.saveRev||0)+1);
      const other=await db.runTransaction(async t=>{ const s=await t.get(ref); if(s.exists&&s.data().dev!==DEV&&s.data().rev>(S.saveRev||0)) return s.data(); t.set(ref,{data:packSave(),dev:DEV,rev,at:firebase.firestore.FieldValue.serverTimestamp()}); return null; });
      if(other){ lock('device'); return; } // 다른 기기가 더 나중 기록을 남겼다
      S.saveRev=rev; S.saveAt=Date.now(); ui.saveMsg=''; rawSave(); } finally{ saving=false; } }
  const rawSave0=saveState, rawSave=()=>{ if(!ui.locked) rawSave0(); }; saveState=function(){ rawSave(); cloudPush(view==='battle'); }; // 저장될 때마다 서버에도
  function load(d,code){ const o=JSON.parse(d.data), me=firebase.auth().currentUser.uid, was=S.hero&&S.hero.id, wasCode=S.saveCode; const keep={gfx:S.gfx,board:[],seeded:true,duels:[],handledDuels:[],pendingDuel:null,pendingTo:'',pendingReplay:null};
    if(S.pendingDuel) dropPending(); S=Object.assign({hero:null,yard:[],fights:0,flag:'',owned:[],gold:0,renameT:0,rivals:{},hist:[]},o,keep,{saveCode:code,saveRev:d.rev,saveAt:Date.now()}); delete S.uid; if(typeof newSeason==='function') newSeason(); rawSave();
    if(was&&(!S.hero||S.hero.id!==was)&&(!wasCode||wasCode===code)) retire(was);
  }
  async function makeSave(){ await ready; if(!S.saveCode){ S.saveCode=randCode(20); S.saveRev=0; try{ await doSave(); }catch(e){ S.saveCode=null; throw e; } if(S.hero) pushHero(S.hero,true); } else await doSave(); }
  async function restore(code){ const db=await ready, s=await db.collection('saves').doc(code).get(); if(!s.exists) return false; load(s.data(),code); await doSave().catch(()=>{}); await settle(); return true; }
  async function pullSave(){ if(!S.saveCode) return; try{ const db=await ready, s=await db.collection('saves').doc(S.saveCode).get(); if(s.exists&&s.data().dev!==DEV&&s.data().rev>(S.saveRev||0)&&view!=='battle'&&!ui.rolling){ load(s.data(),S.saveCode); ui.notice='다른 기기에서 이어서 한 기록을 불러왔다.'; view=S.hero?'card':'home'; render(); await doSave().catch(()=>{}); } }catch(_){} }

  /* ---- 카드 결제 (토스페이먼츠). 금액 확인과 승인은 서버(functions/)가 하고, 여기서는 창만 연다 ---- */
  const PAYC=(window.BLOOD_DUEL_CONFIG||{}).pay||{};
  const callPay=async(path,body)=>{ await ready; const token=await firebase.auth().currentUser.getIdToken(); const r=await fetch(PAYC.api.replace(/\/$/,'')+'/'+path,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify(body)}); const j=await r.json().catch(()=>({})); if(!r.ok) throw Object.assign(new Error(j.message||'결제 서버 오류'),{code:j.code||r.status}); return j; };
  let tossP=null; const loadToss=()=>tossP||(tossP=new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='https://js.tosspayments.com/v2/standard'; s.onload=()=>ok(window.TossPayments); s.onerror=()=>{ tossP=null; no(new Error('결제창 불러오기 실패')); }; document.head.appendChild(s); }));
  async function pay(p){
    await makeSave(); // 산 물건을 잃지 않게 복구 코드부터
    const [T,o]=await Promise.all([loadToss(),callPay('order',{product:p.id})]); const here=location.origin+location.pathname;
    const w=T(PAYC.clientKey).widgets({customerKey:T.ANONYMOUS}); await w.setAmount({value:o.amount,currency:'KRW'});
    const win=await w.renderPaymentWindow({orderName:o.name});
    await new Promise((ok,no)=>{ win.on('cancel',()=>{ try{ win.destroy(); }catch(_){} no(Object.assign(new Error('취소'),{code:'USER_CANCEL'})); });
      win.on('paymentRequest',()=>{ Promise.resolve(w.requestPayment({orderId:o.orderId,orderName:o.name,successUrl:here+'?pay=ok',failUrl:here+'?pay=fail'})).then(ok,no); }); });
  }
  async function payReturn(){
    const q=new URLSearchParams(location.search), st=q.get('pay'); if(!st) return; const v={paymentKey:q.get('paymentKey'),orderId:q.get('orderId'),amount:+q.get('amount')};
    try{ history.replaceState(null,'',location.pathname); }catch(_){}
    if(st!=='ok'){ ui.notice=q.get('code')==='PAY_PROCESS_CANCELED'?'결제를 취소했다. 돈은 나가지 않았다.':'결제하지 못했다. 돈은 나가지 않았다.'; render(); return; }
    ui.notice='결제를 확인하는 중…'; render();
    for(let i=0;i<4;i++){ try{ await callPay('confirm',v); ui.notice='결제가 끝났다. 골드를 넣는 중…'; render(); return; } catch(e){ console.error('결제 확인',e); if(typeof e.code==='string'){ ui.notice='결제가 승인되지 않았다: '+e.message; render(); return; } await new Promise(r=>setTimeout(r,1500*(i+1))); } }
    ui.notice='결제 확인이 늦어지고 있다. 이 화면을 닫지 말고 잠시 뒤 새로고침해라. 골드가 오지 않으면 주문번호 '+v.orderId+'를 알려 달라.'; try{ localStorage.setItem('bd-pay',JSON.stringify(v)); }catch(_){} render();
  }
  async function payRetry(){ let v=null; try{ v=JSON.parse(localStorage.getItem('bd-pay')||'null'); }catch(_){} if(!v||!PAYC.enabled) return; try{ await callPay('confirm',v); localStorage.removeItem('bd-pay'); }catch(e){ if(typeof e.code==='string') localStorage.removeItem('bd-pay'); } }
  if(PAYC.enabled){ payReturn(); payRetry(); }

  window.DuelOnline={retire,spendPaid,watchCoupons,nameTaken,claimName,freeName,ask,claim,watchAgain,fate,makeSave,restore,pay,dropPending,prepareKakao,send,open,accept,decline,cancel,checkDuels,isLocked,pushHero,loadBoard,redeem,giveCoupon,mercy,sendTo,declineId,setNoInvite,unblockAll};
  // 시작: 복구 코드가 있으면 최신 기록을 받고 전사를 잡은 뒤에 결투를 확인한다
  const begun=(async()=>{ if(!S.saveCode){ if(S.hero) pushHero(S.hero,true); return; } await Promise.race([(async()=>{ await pullSave(); await settle(); })(),new Promise(r=>setTimeout(r,8000))]); })().catch(e=>console.warn('시작 확인 실패',e&&e.code||e)); begun.then(sweep);
  if(S.dropId){ S.pendingDuel=S.dropId; delete S.dropId; dropPending(); } // 지난 시즌에 보내 둔 결투장은 거둔다
  ready.then(()=>{ const ad=((window.BLOOD_DUEL_SUPPORT||{}).admins)||[]; const u=firebase.auth().currentUser; if(u&&ad.includes(u.uid)){ ui.isAdmin=true; if(view==='card'&&ui.tab==='set') render(); } }).catch(()=>{});
  const match=/#(?:[^#]*&)?duel-id=([A-Za-z0-9]{20})/.exec(location.hash);
  begun.then(()=>{ if(ui.locked) return; if(match) open(match[1]); else checkDuels(); });
  let focusAt=Date.now(); window.addEventListener('focus',()=>{ if(Date.now()-focusAt<60000) return; focusAt=Date.now(); checkDuels(); }); // 보낸 결투장은 watch가 실시간으로 받으니 가끔이면 된다
  // 보낸 결투장을 실시간으로 지켜봄: 상대가 수락·거절하면 새로고침 없이 바로 결과로 넘어감
  let watchId=null, unwatch=null, duelReady=false;
  async function watch(){
    const id=S.pendingDuel||null;
    if(id===watchId) return;
    if(unwatch){ try{ unwatch(); }catch(e){} unwatch=null; }
    watchId=id; if(!id) return;
    try{
      const db=await ready; if(watchId!==id) return;
      unwatch=db.collection('duels').doc(id).onSnapshot(shot=>{
        const d=shot.exists?shot.data():null; if(!d||d.status==='pending') return;
        duelReady=true; checkDuels();
      },error=>console.warn('결투장 지켜보기 실패',error&&error.code||error));
    }catch(error){ console.warn('결투장 지켜보기 실패',error); }
  }
  setInterval(()=>{ watch(); if(duelReady&&view!=='battle'&&!ui.duelId&&S.pendingDuel){ checkDuels(); } if(!S.pendingDuel) duelReady=false; },2000);
  watch(); // 전사가 없는 구경꾼은 서버를 읽지 않는다. 받은 결투장은 전사가 태어난 뒤부터, 쿠폰은 후원했거나 반나절에 한 번만 본다
  const inboxT=setInterval(()=>{ if(S.hero){ clearInterval(inboxT); watchInbox(); } },1000); if(S.hero){ clearInterval(inboxT); watchInbox(); }
  if(S.ask||(S.redeemed||[]).some(x=>/^AUTO/.test(x))||(S.hero&&Date.now()-(S.cpAt||0)>432e5)){ S.cpAt=Date.now(); saveState(); watchCoupons(); }
  setTimeout(async()=>{ if(S.pendingDuel&&!(await stillPending())) checkDuels(); },2500); // 예전에 묶인 결투장 풀기
  // 예전에 내가 죽인 상대들도 한 번 훑어서 명예의 전당에 '전사'로 표시
  setTimeout(async()=>{ if(S.retroDead2) return; try{ const db=await ready, uid=firebase.auth().currentUser.uid;
    for(const id of (S.handledDuels||[]).slice(-40)){ try{ const sh=await db.collection('duels').doc(id).get(); if(!sh.exists) continue; const d=sh.data(); if(d.status!=='accepted'||!d.result||d.result.draw||d.spared===true) continue;
      if(d.ownerUid===uid&&d.result.winner==='A'&&d.recipientHeroId) await markDead(d.recipientHeroId,id);
      else if(d.recipientUid===uid&&d.result.winner==='B') await markDead(d.ownerHeroId,id); }catch(_){} }
    S.retroDead2=1; saveState(); }catch(_){} },6000);
  setTimeout(()=>{ loadKakao().catch(()=>{}); },4000); // 버튼 누를 때 바로 뜨게 미리 불러둠 (팝업 차단 방지)
})();
