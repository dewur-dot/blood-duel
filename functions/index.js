// 피의 결투 결제 서버 (Firebase Functions). 올리는 법은 LAUNCH.md 참고.
const { onRequest } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');
const admin = require('firebase-admin');
const crypto = require('crypto');
const core = require('./core');
admin.initializeApp();
const TOSS = defineSecret('TOSS_SECRET_KEY'); // 시크릿 키는 파일에 적지 않고 firebase functions:secrets:set 으로만 넣는다
const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const api = core({ db: admin.firestore(), fetch, secret: () => TOSS.value().trim(), now: () => admin.firestore.FieldValue.serverTimestamp(),
  rand: n => Array.from({ length: n }, () => A[crypto.randomInt(A.length)]).join('') });
const ORIGINS = ['https://blood-duel.web.app', 'https://blood-duel.firebaseapp.com', 'https://dewur-dot.github.io']; // 자체 도메인을 붙이면 여기에 추가

const door = work => onRequest({ region: 'asia-northeast3', secrets: [TOSS], cors: ORIGINS, maxInstances: 5 }, async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ code: 'METHOD' }); return; }
  let uid;
  try { uid = (await admin.auth().verifyIdToken((req.get('Authorization') || '').replace(/^Bearer /, ''))).uid; }
  catch (e) { res.status(401).json({ code: 'AUTH', message: '로그인을 확인하지 못했다. 게임을 새로고침해라.' }); return; }
  try { res.json(await work(uid, req.body)); }
  catch (e) { if (!e.code || typeof e.code !== 'string') { console.error(e); res.status(e.status || 500).json({ message: '잠시 뒤 다시 시도해라.' }); } else res.status(e.status || 400).json({ code: e.code, message: e.message }); }
});
exports.order = door((u, b) => api.order(u, b));
exports.confirm = door((u, b) => api.confirm(u, b));
