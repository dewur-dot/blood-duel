# 피의 결투 · 인수인계 문서 (2026-10-22)

이 문서는 다른 AI(ChatGPT 등)나 사람이 이 게임 작업을 이어받을 때 **기존 파일을 망가뜨리지 않고** 이어서 작업할 수 있도록 정리한 것이다. 작업을 시작하기 전에 끝까지 읽을 것.

## ★ 2026-12-28 큰 변경: 출시판 (이 부분이 아래 옛 설명보다 우선)

- **화면은 `ui.js` + `ui.css`.** `index.html`의 옛 화면 함수(render, cardView, shopHtml, battleView, play, finish 등)를 같은 이름으로 덮어쓴다. 화면을 고칠 때는 `ui.js`를 고친다. 결투 계산(`fight`), 능력치, 장비 목록, 상태 `S`는 그대로 `index.html`에 있다.
- **3D는 `engine.js`(`window.BDE`).** 직접 고치지 말고 `src/*.js`를 고친 뒤 다시 묶는다.
  ```bash
  npm i three@0.183.2 fflate esbuild   # 저장소 밖 폴더에 설치하고 NODE_PATH 지정
  esbuild src/main.js --bundle --minify --format=iife --target=es2019 --charset=utf8 --outfile=engine.js
  ```
  `src/human.js` 몸 만들기, `fighter.js` 옷·피부, `gear.js` 무기·투구, `anim.js` 동작, `battle.js` 결투 연출, `arena.js` 결투장, `studio.js` 전사 그림, `sound.js` 소리. 모델·동작 자료는 `human/`, 만드는 도구는 `tools/`.
- WebGL2가 안 되는 기기는 자동으로 옛 화면(`V5=false`)으로 돌아간다. 옛 코드를 지우지 말 것.
- **숨긴 기능 스위치: `game-config.js`의 `features`.** 전쟁터, 발할라, 부활, 국가 전쟁, 시즌 1은 코드가 남아 있고 false라서 안 보일 뿐이다. 다시 켜면 버튼을 `ui.js`에 다시 놓아야 하는 것이 있다(전쟁터·발할라 입구).
- 상품·사업자 정보·결제 스위치도 `game-config.js`. 상품을 바꾸면 `functions/products.json`도 같이 바꾸고 `node functions/test.js`.
- 결제 서버 `functions/`, 켜는 순서 `LAUNCH.md`. 약관·확률 `legal.html`.
- 복구 코드: `saves/{20자리 코드}` 문서. `online.js`의 `cloudPush/restore`.
- 맞수: `S.rivals[uid]`. 결투가 끝나면 `online.js`의 `noteRival`이 기록하고, 홈에서 한 번 눌러 `DuelOnline.sendTo`.
- 진 사람은 싸움을 보고 무릎 꿇은 채 상대의 판결을 기다린다(최대 3분): `online.js`의 `fate`.
- **시즌**: `game-config.js`의 `season.no`를 올리면 다음 접속 때 모든 전사가 초기화된다(`ui.js`의 `newSeason`, 지난 전사는 `S.past`에 보관). 규칙에 `heroes<번호>`를 같이 만들고 지난 시즌 칸은 읽기 전용으로 바꾼다. 규칙을 아직 게시하지 않았으면 `online.js`가 `heroes2`에서 시즌 시작 뒤 태어난 전사만 골라 보여준다.
- **탄생 연출**: `ui.js`의 `birthPlan`(순서·문구) + `src/birth.js`(3D). 첫 화면에서 다음 전사를 미리 만들어 두고(`prepNext`) 버튼을 누르면 보여주기만 한다.
- **서 있는 자세**는 촬영 기록이 아니라 평균 자세 + 숨쉬기(`src/anim.js`의 `calm`, `update`). 촬영 기록을 그대로 틀면 몸이 떨린다.
- 외형의 무작위 갈래는 `geneKey(g)`로만 정한다. 이름이나 id를 쓰면 보낸 사람과 받은 사람 화면에서 모습이 달라진다.
- 캐시: 파일을 바꾸면 `index.html`의 `?v=` 숫자를 올린다. `engine.js?v=`는 `human/` 자료의 버전도 겸한다.

---

## 0. 가장 먼저 지킬 규칙 (파일 손상 방지)

1. **`index.html`을 통째로 다시 쓰지 말 것.** 약 4,400줄, 470KB짜리 단일 파일이다. AI가 전체를 다시 출력하면 중간이 잘리거나 "...기존 코드..." 같은 생략이 들어가서 게임이 통째로 망가진다. **반드시 바꿀 부분만 찾아서 고치는 방식**(검색 후 치환, 패치)으로 수정한다.
2. 수정 전후로 **파일 크기와 줄 수를 비교**한다. 갑자기 크게 줄었다면 무언가 잘린 것이니 커밋하지 말고 되돌린다.
   ```bash
   wc -l index.html online.js scenes.js; ls -l index.html
   ```
3. 수정한 뒤에는 **문법 검사**를 한다 (Node.js 필요).
   ```bash
   node -e "new Function(require('fs').readFileSync('online.js','utf8'));console.log('online ok')"
   node -e "new Function(require('fs').readFileSync('scenes.js','utf8'));console.log('scenes ok')"
   node -e "const s=require('fs').readFileSync('index.html','utf8');[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));console.log('index ok')"
   ```
4. **안전 복구 지점**: 이 문서를 만든 시점의 상태를 브랜치 `backup-2026-10-22`로 남겨 두었다. **이 브랜치는 절대 수정하지 말 것.** 망가지면 이렇게 되돌린다.
   ```bash
   git fetch origin backup-2026-10-22
   git checkout origin/backup-2026-10-22 -- index.html online.js scenes.js   # 파일만 되돌리기
   ```
   GitHub 웹에서도 저장소 → 브랜치 선택 → `backup-2026-10-22`에서 그때 파일을 볼 수 있다.
5. 한글 문자열이 많다. 파일 인코딩은 **UTF-8**을 유지할 것 (BOM 없이).
6. `firestore.rules`를 바꾸면 `rules.txt`도 **똑같이** 맞출 것 (운영자가 rules.txt를 복사해 Firebase 콘솔에 붙여넣는다).

---

## 1. 저장소와 주소

| 항목 | 위치 |
|---|---|
| 게임 저장소 | https://github.com/dewur-dot/blood-duel (브랜치 `main`) |
| 게임 주소 (GitHub Pages) | https://dewur-dot.github.io/blood-duel/ |
| 규칙 복사용 | https://dewur-dot.github.io/blood-duel/rules.txt |
| 후원 페이지 | https://dewur-dot.github.io/blood-duel/support.html (운영자용: `support.html?admin`) |
| 주소 보정용 저장소 | https://github.com/dewur-dot/dewur-dot.github.io — `index.html`과 `404.html`이 잘못된 경로를 전부 `/blood-duel/`로 넘겨준다 (`?invite=`와 `#duel-id=`를 그대로 유지). **건드릴 필요 없음.** |
| Firebase 프로젝트 | `blood-duel` (Cloud Firestore + 익명 로그인) |
| 카카오 JavaScript 키 | `363a5ec461b3de7d399600c177f25fdf` (카카오 개발자 콘솔에 `https://dewur-dot.github.io`가 "JavaScript SDK 도메인"과 "제품 링크 관리 웹 도메인" 둘 다에 등록돼 있어야 함) |

**배포 방식**: `main` 브랜치에 push하면 GitHub Pages가 1~2분 안에 자동 배포한다. 빌드 과정 없음, 순수 HTML/JS.

---

## 2. 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 게임 본체. CSS, UI, 전투 엔진, 3D 렌더러(WebGL 직접 구현), 저장, 모든 화면이 한 파일에 있다. |
| `online.js` | Firebase 연동: 결투장 보내기/받기, 실시간 결과 감시, 랭킹, 쿠폰, 자비 결정, 사망 처리, 카카오 공유. `window.DuelOnline`으로 내보냄. |
| `scenes.js` | 2D 캔버스 장면: 전쟁터(`War`), 발할라(`Valhalla`, 부활의 제단 화산 장면 포함). `window.BDScenes`로 내보냄. 사람 그리기는 index.html의 3D 함수에 위임(`opt.render3d`). |
| `support.html` | 후원(공물) 신청 페이지와 운영자 페이지(입금 확인 → 쿠폰 코드 발급, 선물 쿠폰 만들기). |
| `support-config.js` | 계좌 정보, 골드 환산, **운영자 ID 목록** (`admins`). |
| `firebase-config.js` | Firebase 웹 설정 (공개해도 되는 값). |
| `firestore.rules` / `rules.txt` | Firestore 보안 규칙. 두 파일은 내용이 같아야 한다. |
| `README.md` | 예전 설명 (일부 낡음). |
| `.nojekyll` | GitHub Pages가 파일을 가공하지 않게 함. 지우지 말 것. |

### 캐시 무효화 (중요)
`index.html`이 스크립트를 `online.js?v=10221039`처럼 버전 번호를 붙여 부른다. `online.js`나 `scenes.js`를 고치면 **반드시 버전 번호도 올려야** 사용자 휴대폰이 새 파일을 받는다.
```bash
V=$(TZ=Asia/Seoul date +%m%d%H%M)
sed -i "s#online.js?v=[0-9]*#online.js?v=$V#; s#scenes.js?v=[0-9]*#scenes.js?v=$V#" index.html
```
(`support-config.js?v=`도 같은 방식, 해당 파일을 고쳤을 때만.)

---

## 3. 데이터 구조

### 개인 진행 상황: 브라우저 localStorage
- 키: `piui-gyeoldu-v4`, 전역 객체 `S`에 담겨 `saveState()`로 저장.
- 주요 필드: `hero`(현재 전사), `yard`(묘지/발할라, 최대 60), `gold`, `owned`, `renameT`(이름변경 쿠폰 수), `pendingDuel`(내가 보낸 대기 중 결투장 id), `duels`, `handledDuels`, `pendingReplay`, `offer`(부활 제물 수), `noInvite`, `blocked`, `flag`, `board`.
- 화면 상태는 전역 `view`(문자열)와 `ui` 객체. `render()`가 전체를 다시 그린다.

### 서버: Cloud Firestore 컬렉션
| 컬렉션 | 용도 |
|---|---|
| `duels` | 결투장. `status`: pending/accepted/declined/cancelled. `ownerUid`, `ownerHeroId`, `targetUid`(랭킹에서 직접 보낸 경우), `challenger`, `recipient`, `result`, `spared`(자비). |
| `heroes2` | 랭킹(시즌2). 문서 id = 전사 id. `alive`, `kills`, `uid`, `hero`(압축 데이터). 이긴 쪽이 결투 증거로 `alive:false` 처리 가능. |
| `heroes` | 시즌1 랭킹 (읽기 전용 보관). |
| `codes` | 쿠폰 코드. 운영자만 생성. `uid`(받을 사람), `to`(게임 안에서 선물한 경우), `gold`, `rename`, `redeemedBy`(한 번만 사용). |
| `donations` / `contacts` | 후원 신청과 연락처 (운영자만 열람). |
| `prefs` | 결투장 받기 거부/차단 설정 (`prefs/{uid}`). |

**운영자 ID** (Firebase 익명 로그인 uid): `W8sKysNV3Whf4WXSzkocqIvYSdg2`(휴대폰), `56b5mfSkMIfsefIvXC5UEeHyHPp2`(PC 브라우저). `support-config.js`의 `admins`와 `firestore.rules`의 `isAdmin()` **두 곳 모두**에 있어야 한다.

---

## 4. index.html 주요 함수 지도 (줄 번호는 대략, 검색해서 찾을 것)

| 함수 | 내용 |
|---|---|
| `fight(A,B)` (~612) | 전투 엔진. 날씨(맑음/흐림/비/폭풍/눈/폭염/봄), 번개, 미끄러짐, 출혈, 골절, 도주, 낭심 차기, 무승부 등. 한 결투 최대 30라운드. |
| `calcStats`, `newHero`, `grow` (~1067~1137) | 능력치 계산, 새 전사 생성, 승리 후 성장. |
| `build3`, `g3render`, `pose3` (~2567~2760) | 자체 WebGL 3D 사람 렌더러. **GL 버퍼 캐시를 지우면 "거대한 살덩이" 버그가 생긴다** — 캐시에서 참조만 빼고 버퍼는 삭제하지 말 것. |
| `loadState`/`saveState` (~2788) | 저장. |
| `settingsHtml` (~2991) | '오딘에게 청원' 탭: 후원, 쿠폰 입력, 받은 쿠폰, 결투장 받기 설정, 초기화. |
| `rankView`, `detailView` (~3048) | 명예의 전당(시즌, 현생/발할라, 국가 전쟁), 전사 상세(결투장 던지기, 운영자 쿠폰 내리기). |
| `baseUrl` (~3078) | 결투장 링크 기준 주소. github.io에서는 항상 `https://dewur-dot.github.io/blood-duel/`. |
| `render` (~3174) | 전체 화면 그리기 + 상단 배너(쿠폰 도착, 받은 결투장, 대기 중 결투장). |
| `warpIn`, `roll` | '생명을 얻는다' 연출과 새 전사 만들기. |
| `practiceFoe`, `newWar`, `warRun`, `war3d` | 연습 결투(하/중/상), 전쟁터(배 → 상륙 → 난전 → 적장 1:1). |
| `vhPose`, `vh3dRender`, `altarDrop`, `valhallaView`, `valhallaRun` | 발할라와 부활의 제단 (제물 3명 → 1명 부활). |
| `startFight`, `bury`, `reviveYard` | 결투 시작, 사망 처리(묘지로), 부활. `bury()`는 보낸 결투장을 자동 회수(`DuelOnline.dropPending`)한다. |
| `mercyAsk` | 이긴 쪽이 살려줄지 결정 (1분 지나면 자동 처형). |
| `sendDuel` | 결투장 던지기 (카카오톡 / 다른 앱 / 복사 선택). |
| 클릭 처리 | `data-act="..."` 속성으로 분기. `else if(a==='액션이름')` 형태. 클릭한 요소 변수 이름은 **`b`** (`b.dataset...`). |

---

## 5. 게임 규칙 요약 (기획 의도, 바꾸지 말 것)

- **체력 비례 피해 금지.** 한 방 피해 상한은 공격자 힘 기준: `(14+str*0.32)*(치명타?1.4:1)+무기`. 번개, 전쟁 피해는 고정 범위.
- 키는 **미터 단위로 표시** (예: 1.75m). 최대 5m. 거인은 느리지만 파괴력과 사거리가 크고, 작은 전사는 민첩하다. 무적은 없다.
- 연승 보상: 1승 투구, 3승 갑옷, 5승 바지, 10승 무기 뽑기. 5승마다 무작위 능력치 +2. 이름 색은 5/10/20/30/50승에서 바뀐다.
- 연습 결투는 죽지 않고 보상도 없다.
- 전쟁 보상은 지금 입은 등급의 장비, 30% 확률로 +2.
- 부활의 제단: 제물 3명을 바치면 1명 부활. 제물로 바친 전사는 영원히 사라진다.
- 문체: **야만적이고 사실적인 바이킹 말투** (유치한 표현 금지). 예: "놔라!! 이 비겁한 놈!!"

---

## 6. 작업 방식 (운영자 = 사용자 선호)

- 사용자는 **"자동으로 만들면 업로드"** 방식을 원한다: 수정이 끝나면 commit 후 `main`에 push. (사용자가 "업로드하지 마"라고 하면 멈춤.)
- 빨리 끝내기보다 **완성도**를 원한다.
- Firestore 규칙은 **부분 수정 안내 말고 전체를 줄 것**. `rules.txt`를 갱신하고 사용자에게 https://dewur-dot.github.io/blood-duel/rules.txt 를 복사해 Firebase 콘솔 → Firestore → 규칙에 붙여넣고 '게시'하라고 안내.
- 사용자는 한국어를 쓰고, 비개발자다. 단계별로 쉽게 설명할 것.

### 커밋/배포 순서
```bash
cd blood-duel
# 1) 수정 (부분 치환만)
# 2) 문법 검사 (0번의 명령)
# 3) online.js/scenes.js를 고쳤으면 캐시 버전 올리기 (2번의 명령)
git add -A && git commit -m "무엇을 바꿨는지" && git push
```

### 테스트 방법 (Claude가 쓰던 방식)
- Playwright + Chromium으로 `index.html`을 로컬에서 열고, Firebase는 가짜 모듈(mock)로 바꿔 끼워 두세 개의 브라우저를 동시에 띄워 결투 흐름을 확인했다. (이 테스트 스크립트들은 저장소에 없다.)
- 간단히는 GitHub Pages에 올린 뒤 **PC 브라우저 한 개 + 휴대폰 한 개**로 결투장 주고받기를 직접 해보면 된다.
- 콘솔에서 바로 상태 보기: 개발자도구에서 `view`, `S`, `ui` 전역 변수 확인 가능.

---

## 7. 최근 작업 (2026-10-21 ~ 22)

1. **부활의 제단**을 별도 화산 장면으로: 화산 폭발, 용암, 불덩이 비, 번개. 왼쪽 '제물의 제단'(0/3), 오른쪽 '부활의 제단'(빛기둥). 전사들은 위쪽에 두 줄로 모여 불규칙하게 함성, 머리 위에 이름. 끌어다 제단에 놓는다.
2. **운영자 쿠폰을 게임 안에서 지급**: 명예의 전당 → 전사 상세 → "운영자 · 쿠폰 내리기". 받은 사람은 실시간 배너 + '오딘에게 청원'의 "받은 쿠폰"에서 "사용하기".
3. **결투 먹통 버그 수정** (B가 보낸 결투장이 대기 중인데 B 전사가 죽어서 '생명을 얻는다'가 잠김, A가 남의 결투장을 받으면 A가 보낸 결투장이 취소됨):
   - 전사가 죽으면 보낸 결투장을 서버에서도 자동 취소.
   - 전사가 없으면 잠금 없음, "결투장 거두기" 항상 표시.
   - 시작할 때 묶인 결투장 자동 정리.
   - 결투장을 받아도 내가 보낸 결투장은 유지.
   - 죽은 전사가 보낸 결투장은 열면 "결투장을 보낸 전사는 이미 죽었다".
   - 공유창이 안 닫혀도 20초 뒤 보내기 잠금 해제.
4. **결투장 링크 404 수정**: 링크를 항상 정확한 주소로 만들고, `dewur-dot.github.io` 저장소의 넘겨주기 페이지로 잘린 주소도 게임으로 연결.

## 8. 남은 일 / 확인할 것

- 사용자가 `rules.txt`의 최신 규칙을 Firebase 콘솔에 게시했는지 확인 필요 (prefs, 직접 결투장, spared, heroes2 사망 처리, 운영자 2명). 게시 안 됐으면 결투장 직접 보내기 등에서 "권한 없음" 오류가 난다.
- 테스트하다 랭킹에 올라간 테스트 전사 "핫토리 히로시", "이반 소콜로프"가 있다. 지우려면 Firebase 콘솔 → Firestore → `heroes2`에서 직접 삭제.
- 랭킹은 `heroes2`를 통째로 읽는다(현재 약 260개). 사용자가 많아지면 Firestore 무료 한도(하루 읽기 5만)에 걸릴 수 있다 → 상위 N개만 읽도록 바꾸는 것을 고려.
- 카카오톡 안 브라우저에서 서버 응답이 멈추는 경우를 대비한 시간 초과 안내(예: "연결이 끊겼다, 다시 눌러라")는 아직 넣지 않았다.

## 2026-12-28 화면 새 단장 (재질 UI·움직이는 관중·기본 옷)
- `skin.css`: 나무·쇠·가죽 재질과 글꼴(함렛, Gothic A1). `ui.css` 다음에 읽혀 덮어쓴다. `img/ui/`의 그림은 게임의 3D 모형을 직접 찍은 것(만드는 스크립트: `tools/ui/`, 화면 쪽 코드: `src/devui.js`).
- `body.dataset.v`(fight|birth|gate|home|page)로 화면별 배경 `#hall`을 바꾼다.
- 상점은 `.shop6`(고정된 입어보기 + `.slots6` 칸 + 아래 `.buyb` 구매 막대). 옛 `.slots/.slot` 규칙과 이름이 겹치지 않게 할 것.
- 타격 표시는 피해 숫자만. '퍽' 같은 글자는 사용자가 유치하다고 해서 뺐다. 되살리지 말 것.
- 관중: `human/tex/crowd.webp`는 8명×12동작. `src/arena.js`가 프레임을 섞어 숨쉬기·함성·환호를 만든다.
- 기본 옷: 여자는 민소매 겉옷+치마폭(`skirt`)+허리띠, 남자는 허벅지까지 오는 바지. `decent`/`refit`(src/human.js)가 가슴 끝을 매끈한 곡면으로 바꾼다. 결제·심의 때문에 필요한 것이니 빼지 말 것. 옷 아래 살은 그리지 않는다.
- 투구 가리개는 노르웨이 예르문부 투구(10세기) 모양(`src/gear.js` guard/nasal/brows). 뿔 투구는 역사 고증이 아니라 게임용 상상이다.
- 투구·옷 모형을 바꾸면 `tools/ui/ui2.py`로 상점 그림도 다시 찍어야 한다.
- 이름변경 쿠폰(`rename1`, 5,000원, gold 0)은 `game-config.js`와 `functions/products.json`에 같이 있다. 계좌이체 신청은 한마디 앞에 `[이름변경 쿠폰]` 표시를 붙여 구분하고, 운영자 페이지가 알아서 골드 대신 쿠폰을 준다.
- Firestore 규칙은 2026-12-28 14:10에 시즌 3용으로 게시했다.
- 카톡 공유(2026-12-29): 휴대폰은 누른 직후가 아니면 카톡 창을 막는다. 보내기 화면을 열 때 카드 그림을 미리 만들고(`warmInvite`), 늦어지거나 안 열리면 '카카오톡 열기'를 한 번 더 누르는 창을 띄운다(`kakaoShare`). `sendDefault`는 꼭 누른 순간에 바로 불러야 한다.
- 아이폰에서 카카오 SDK `sendDefault`는 '카카오톡이 실행되지 않나요?' 내려받기 페이지로 빠진다(비동기 뒤 유니버설 링크). 휴대폰은 `talkUrl`로 `kakaolink://send` 주소를 미리 만들어 `<a>`로 달고 직접 누르게 한다. PC와 카톡 안 브라우저는 SDK 그대로.
- 끝난 결투 링크는 `online.js`의 `replay`가 싸움을 다시 보여준다(`ui.rep.replay`, 보상·죽음 없음, 누구나 볼 수 있음). 전적의 '다시 보기'는 `S.hist[].id`로 `watchAgain`을 부른다.
- 이름변경권 1,000원 자동 지급(2026-12-29): 손님 신청 `asks/BD12345` → 입금자명 BD12345로 송금 → 운영자 아이폰 단축어(iOS 27 카카오뱅크 알림)가 `pays/BD12345`를 만든다(본문 `{"fields":{"k":{"stringValue":"비밀 문구"}}}`, 규칙이 sha256 지문으로 확인) → 게임이 `codes/AUTOBD12345`를 만들어 바로 쓴다. 비밀 문구는 저장소에 절대 적지 않는다(운영자 아이폰에만 있음). 잃어버리면 새 문구를 만들고 규칙의 지문을 바꾼다. 입금자명이 틀린 건은 support.html?admin의 '이름변경권 1,000원 신청'에서 '입금 확인'.
- 2026-12-30: 국적은 태어나기 전에 한 번 묻는다(`startRoll`, `S.natAsked`), `newHero(국적)`이 생김새와 이름을 맞춘다. 골드 판매는 `features.sellGold:false`로 숨김(사용자 요청: 오로지 후원). 상점은 무기/방어구(소분류 `ui.arm`)/이름 3칸. 이름은 `nameBad`(비속어·사칭)와 `names/<정리한 이름>` 문서(중복)로 검사하고, 통과했을 때만 쿠폰을 쓴다. 새로 태어나면 `freeName`이 이름을 놓아준다.
- 2026-12-30(2): 명예의 전당 1~3등은 `src/throne.js`가 왕좌 장면을 한 장으로 그려 `#thrImg`에 넣는다(`throneRun`, 같은 세 사람이면 `THR`에서 꺼내 씀). 작은 얼굴은 `thumbRun`이 뒤에서 한 명씩 그림 파일로 만든다. 명부가 도착하면 `ui.rankRefresh`가 명단만 바꾼다(전체 `render()`를 부르면 번쩍인다). 배경 흐림은 실시간 필터 대신 `img/ui/hall-blur.webp`.
- 이름변경 쿠폰을 쓰면 `S.gotName`이 켜지고 다음 화면에서 '이름 바꾸러 가기' 창이 뜬다. 나눠 줄 쿠폰 10장은 규칙에 지문만 있다. 원문은 저장소에 적지 않는다.
- 2026-12-30(3): 5초마다 버벅이던 원인은 입금 확인(`claim`)의 Firestore `set`. 거절될 쓰기도 기기 안에서는 잠깐 성공한 것처럼 보여 `watchCoupons`가 화면을 두 번씩 다시 그렸다. 거절될 수 있는 쓰기는 `runTransaction`으로 하고, 구독에서는 `metadata.hasPendingWrites`를 건너뛴다.
- 2026-12-30(4) 승리 골드: `winPay` 기본 10 + 상대 킬×10(최대 100), 연승 보너스 이긴 판마다 +10%(2연승 20%, 10연승부터 +100%, 최대 200골드). 연승은 `S.hero.streak`, 지고 살아나거나 도망치면 0, 무승부는 그대로. 하루 최대치와 같은 상대 제한은 사용자가 넣지 말라고 했다.
- 2026-12-30(5): 환불 안내는 사용자 요청으로 모두 지움(뽑기 확률은 남긴다). 시작 골드 0. 계좌 복사를 누르면 `askWarn`이 입금자명을 크게 다시 보여준다.
- 2026-12-30(6) 시즌 4 = 전체 리셋(사용자 요청). `season.wipe:true`면 `newSeason()`이 전사·전적·골드·물건·맞수를 지운다. 남기는 것: 쓰지 않은 이름변경 쿠폰, 쓴 쿠폰 기록, 설정, 복구 코드, 국적 답(`natAsked`: 국적은 평생 한 번만 묻는 게 맞다, 고치지 말 것). 지우기 전 기록은 각 기기 localStorage `piui-gyeoldu-v4-before4`, 서버 명단은 `heroes3`(읽기 전용)에 남아 있다. 지난 시즌에 보낸 미답 결투장은 `oldDuel`로 무효.
- 2026-12-30(7) 환불: `support-config.js`의 `mail`을 채우면 환불 안내(약관 `#refund`, 설정, 상점)가 나타난다. 후원 쿠폰 문서 `codes/AUTO<번호>`에 이름을 바꾸면 `usedAt`(`spendPaid`), 운영자가 환불 처리하면 `refundedAt`이 적히고 손님 게임에서 쿠폰 1장이 빠진다(`settleRefund`). 운영자는 support.html?admin의 '고유번호로 찾기'로 확인.
- 읽기 아끼기: 명예의 전당은 `alive`+`kills` 복합 색인(heroes4)으로 40명씩, 2분에 한 번. 시즌을 올리면 새 컬렉션에도 색인을 만들어야 한다(없으면 200명 통째로 읽는 방식으로 돌아감). 입금 확인 간격 5초→20초→2분.
- 2026-12-30(8): 화면 시즌 번호는 `season.label`(3), 저장 칸은 `no`(4). 읽기 절약: 구경꾼(전사 없음)은 0번, 명부 20명·10분 기억(localStorage `bd-board-4`), 판결은 구독, 쿠폰 구독은 후원자이거나 설정/이름 화면을 열 때, 전사 저장은 바뀐 때만. 나눔 쿠폰(NM으로 시작 16자)은 기기당 1장.
- 2026-12-31: 랭킹에 같은 전사가 둘이던 문제. 복구 코드로 기기를 옮기면 새 번호로 다시 올리던 것을, 같은 문서를 넘겨받게 바꿈(`moves/{전사번호}`에 코드를 내면 규칙이 전사 문서의 `sv`=코드 sha256과 대조). 버린 전사는 `retire`로 지움(살아 있는 내 것만), 예전 판 찌꺼기는 `sweep`이 한 번 치움. 명단은 `oneEach`가 같은 전사를 하나만 보여줌. 국적 답은 초기화해도 남는다.
- 2026-12-31(2): 한 전사는 한 곳에서만. 나중에 연 쪽이 잡고(`settle`) 먼저 켠 쪽은 `lock()`으로 잠긴다. 같은 브라우저 탭은 localStorage `bd-tab`, 다른 기기는 전사 문서 uid 구독(`seat`, 복구 코드가 있을 때만). 잠기면 저장·랭킹 쓰기를 모두 멈춘다(`ui.locked`). 기록을 불러왔을 때 서버에 이미 죽은 전사면 되살리지 않는다.
- 2026-12-31(3) 소리: 합성음을 버리고 실제 녹음(CC0)을 섞은 묶음 `snd/core.bin`·`snd/battle.bin`으로 바꿈. 재생기는 `src/sound.js`(`play(이름,세기,{pan,rate,at})`, `loop/stop`, `swell`, `room`, `quiet`, `battle()`=결투 묶음 풀기). 묶음을 새로 만들면 `VER`를 올린다. 출처 `snd/CREDITS.md`, 섞는 방법 `snd/make-sound.py`(원본 녹음은 저장소에 없음). 결투에서는 `battle.js`의 `snd/cry/crowd`만 쓴다.
- 2026-12-31(3) 탄생: `src/ritual.js`(룬 제단 장면, 불씨·벼락·돌조각)와 `src/birth.js`(순서·카메라 `CAM`·박자 `FAST/SHORT/HAIR`). 후보마다 아직 안 정해진 부위를 전부 뒤섞는다(`ui.js`의 `birthPlan`). 사용자가 좋아한 핵심이니 단순하게 줄이지 말 것. 화면을 떠나면 `close()`가 제단을 치운다. 느린 폰은 `studio.js`가 선명도를 낮춘다.
