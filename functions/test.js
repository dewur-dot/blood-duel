// 토스와 Firestore를 흉내 내서 결제 서버를 시험한다: node functions/test.js
const assert = require('assert'), core = require('./core');
global.window = {}; require('../game-config.js'); assert.deepStrictEqual(require('./products.json'), window.BLOOD_DUEL_CONFIG.products, 'products.json 과 game-config.js 의 상품이 다르다');
const D = {}; const doc = (c, id) => ({ k: c + '/' + id, get: async () => { const v = D[c + '/' + id]; return { exists: !!v, data: () => ({ ...v }) }; }, create: async d => { assert(!D[c + '/' + id]); D[c + '/' + id] = d; } });
const db = { collection: c => ({ doc: id => doc(c, id) }), runTransaction: f => f({ get: r => r.get(), update: (r, d) => Object.assign(D[r.k], d), set: (r, d) => { D[r.k] = d; } }) };
let n = 0, calls = [], reply; const rand = k => String(++n).padStart(k, 'A').toUpperCase();
const api = core({ db, secret: () => 'test_sk', rand, now: () => 1, fetch: async (u, o) => { calls.push([u, o]); const [status, j] = reply(u, o); return { status, ok: status < 300, json: async () => j }; } });
const codes = () => Object.keys(D).filter(k => k.startsWith('codes/')).length;
const fails = async (p, code) => { try { await p; } catch (e) { assert.strictEqual(e.code, code); return; } assert.fail('막혀야 하는데 통과했다: ' + code); };
(async () => {
  const o = await api.order('me', { product: 'g5000', amount: 1 }); assert.strictEqual(o.amount, 5000); await fails(api.order('me', { product: 'zz' }), 'NO_PRODUCT');
  const good = { paymentKey: 'pk', orderId: o.orderId, amount: 5000 }, done = { status: 'DONE', orderId: o.orderId, totalAmount: 5000 };
  reply = () => [200, done];
  await fails(api.confirm('me', { ...good, amount: 100 }), 'AMOUNT_MISMATCH'); await fails(api.confirm('thief', good), 'NOT_YOURS'); assert.strictEqual(calls.length, 0, '검사에 걸린 결제는 토스를 부르면 안 된다');
  reply = () => [500, {}]; await fails(api.confirm('me', good), undefined); assert.strictEqual(codes(), 0);
  reply = u => /confirm$/.test(u) ? [400, { code: 'REJECT_CARD_PAYMENT', message: '한도 초과' }] : [200, { status: 'ABORTED' }]; await fails(api.confirm('me', good), 'REJECT_CARD_PAYMENT'); assert.strictEqual(codes(), 0);
  reply = u => /confirm$/.test(u) ? [400, { code: 'ALREADY_PROCESSED_PAYMENT' }] : [200, done]; await api.confirm('me', good); assert.strictEqual(codes(), 1);
  await api.confirm('me', good); assert.strictEqual(codes(), 1, '골드는 한 번만'); const c = Object.entries(D).find(([k]) => k.startsWith('codes/'))[1]; assert.strictEqual(c.gold, 7000); assert.strictEqual(c.uid, 'me');
  assert.strictEqual(calls.at(-2)[1].headers.Authorization, 'Basic ' + Buffer.from('test_sk:').toString('base64')); console.log('결제 서버 시험 통과');
})().catch(e => { console.error(e); process.exit(1); });
