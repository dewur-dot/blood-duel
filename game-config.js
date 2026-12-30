// 게임 전체 스위치. true/false만 바꾸면 기능이 켜지고 꺼집니다. (코드는 지우지 않고 숨겨 둔 상태)
window.BLOOD_DUEL_CONFIG = {
  // 시즌. no 를 올리면 다음에 게임을 열 때 모든 전사가 새로 태어난다 (골드·물건·쿠폰·맞수는 유지).
  // firestore.rules 에 heroes<번호> 칸도 함께 만들어야 한다. start 는 시즌 시작 시각(밀리초).
  // wipe 가 true 면 골드·물건·맞수까지 모두 처음으로 (쓰지 않은 이름변경 쿠폰만 남는다). 지우기 전 기록은 그 기기에 따로 보관한다.
  // no 는 저장 칸 번호, label 은 화면에 보이는 시즌 번호 (2026-12-30: 리셋하고 화면은 시즌 3으로 다시 시작)
  season: { no: 4, label: 3, start: 1798617782996, since: '2026.12.30', wipe: true },
  features: {
    war: false,        // 전쟁터 (배 → 상륙 → 난전 → 적장)
    valhalla: false,   // 발할라 연회장 + 부활의 제단
    revive: false,     // 운영자 되살리기
    nation: false,     // 국가 전쟁 순위
    sellGold: false,   // 골드 판매 (끄면 상점에는 이름변경 쿠폰 후원만 보인다)
    season1: false     // 명예의 전당 시즌 1
  },
  // 결제: 토스페이먼츠 계약이 끝나고 서버(functions/)를 올리면 enabled 를 true 로.
  // false 인 동안에는 계좌이체 신청(support.html)으로 안내합니다.
  pay: {
    enabled: false,
    clientKey: '',     // 토스페이먼츠 '클라이언트 키' (공개해도 되는 키: test_ck_… 또는 live_ck_…). 시크릿 키는 절대 여기 적지 마세요.
    api: ''            // 결제 서버 주소 예: https://asia-northeast3-blood-duel.cloudfunctions.net
  },
  // 파는 상품. 금액을 바꾸면 functions/products.json 도 똑같이 바꿔야 합니다 (서버가 금액을 다시 확인함).
  products: [
    { id: 'g1000',  name: '골드 한 줌',     gold: 1000,  price: 1000 },
    { id: 'g5000',  name: '골드 자루',       gold: 7000,  price: 5000,  tag: '40% 덤' },
    { id: 'g10000', name: '약탈자의 궤짝',   gold: 14000, price: 10000, rename: 1, tag: '40% 덤' },
    { id: 'g30000', name: '왕의 보물 더미',  gold: 45000, price: 30000, rename: 2, tag: '50% 덤' },
    { id: 'rename1', name: '이름변경 쿠폰',   gold: 0,     price: 1000,  rename: 1 }
  ],
  // 사업자 정보: 유료 판매 화면에 표시해야 하는 정보. 등록이 끝나면 채우세요. 비어 있으면 '준비 중'으로 나옵니다.
  business: { company: '', owner: '', regNo: '', mailOrderNo: '', address: '', phone: '', email: '', rating: '' }
};
