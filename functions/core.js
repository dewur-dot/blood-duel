// 결제 서버의 핵심 (Firebase와 떼어 놓아서 혼자 시험할 수 있음)
// 1) order  : 상품을 고르면 서버가 금액을 정해 주문을 만든다. 금액은 절대 브라우저가 정하지 않는다.
// 2) confirm: 토스 인증이 끝나면 주문 금액과 맞춰 보고 승인한 뒤, 골드 쿠폰을 딱 한 번 만든다. 게임이 그 쿠폰을 바로 받는다.
const PRODUCTS = require('./products.json');
const bad = (code, message, status = 400) => Object.assign(new Error(message), { code, status });

module.exports = function core({ db, fetch, secret, rand, now }) {
  const auth = () => 'Basic ' + Buffer.from(secret() + ':').toString('base64');
  const orders = () => db.collection('orders'), codes = () => db.collection('codes');

  async function order(uid, body) {
    const p = PRODUCTS.find(x => x.id === (body && body.product));
    if (!p) throw bad('NO_PRODUCT', '없는 상품이다.');
    const orderId = 'bd-' + rand(24);
    await orders().doc(orderId).create({ uid, product: p.id, name: p.name, amount: p.price, gold: p.gold, rename: p.rename || 0, code: rand(16), status: 'ready', createdAt: now() });
    return { orderId, amount: p.price, name: p.name };
  }

  async function toss(path, body, key) {
    const r = await fetch('https://api.tosspayments.com/v1/payments/' + path, {
      method: body ? 'POST' : 'GET',
      headers: Object.assign({ Authorization: auth(), 'Content-Type': 'application/json' }, key ? { 'Idempotency-Key': key } : {}),
      body: body ? JSON.stringify(body) : undefined
    });
    const j = await r.json().catch(() => ({}));
    if (r.status >= 500) throw Object.assign(new Error('토스 서버 오류'), { status: 502 }); // 코드가 없는 오류 = 게임이 잠시 뒤 다시 시도
    return { ok: r.ok, j };
  }

  async function confirm(uid, body) {
    const { paymentKey, orderId, amount } = body || {};
    if (typeof paymentKey !== 'string' || paymentKey.length > 200 || !/^bd-[A-Z0-9]{24}$/.test(orderId || '')) throw bad('BAD_REQUEST', '결제 정보가 올바르지 않다.');
    const ref = orders().doc(orderId), shot = await ref.get();
    if (!shot.exists) throw bad('NO_ORDER', '주문을 찾을 수 없다.', 404);
    const o = shot.data();
    if (o.uid !== uid) throw bad('NOT_YOURS', '다른 사람의 주문이다.', 403);
    if (o.status === 'paid') return { ok: true };
    if (Number(amount) !== o.amount) throw bad('AMOUNT_MISMATCH', '결제 금액이 주문과 다르다. 승인하지 않았다.');

    let r = await toss('confirm', { paymentKey, orderId, amount: o.amount }, orderId);
    if (!r.ok) { // 이미 승인된 결제일 수 있으니 토스에 다시 물어본다
      const q = await toss(encodeURIComponent(paymentKey), null);
      if (!(q.ok && q.j.status === 'DONE')) throw bad(r.j.code || 'PAY_FAILED', r.j.message || '결제가 승인되지 않았다.');
      r = q;
    }
    const pay = r.j;
    if (pay.status !== 'DONE' || pay.orderId !== orderId || pay.totalAmount !== o.amount) throw bad('PAY_CHECK_FAILED', '승인 결과가 주문과 다르다. 문의해 달라.');

    await db.runTransaction(async t => {
      const cur = await t.get(ref); if (cur.data().status === 'paid') return;
      t.update(ref, { status: 'paid', paymentKey, method: pay.method || '', receipt: (pay.receipt && pay.receipt.url) || '', paidAt: now() });
      t.set(codes().doc(o.code), { uid, to: uid, donationId: 'pay', orderId, gold: o.gold, rename: o.rename, redeemedBy: null, createdAt: now() });
    });
    return { ok: true };
  }
  return { order, confirm };
};
