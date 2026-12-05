// Penerima webhook H2H IndoTopup dengan Express. npm i express
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.H2H_WEBHOOK_SECRET;

app.post('/webhook/h2h', express.raw({ type: 'application/json' }), (req, res) => {
  const sig = Object.fromEntries((req.get('H2H-Signature') || '').split(',').map((p) => p.split('=')));
  const expected = crypto.createHmac('sha256', SECRET).update(`${sig.t}.${req.body}`).digest('hex');
  const ok = sig.v1 && sig.v1.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig.v1), Buffer.from(expected));
  if (!ok || Math.abs(Date.now() / 1000 - Number(sig.t)) > 300) return res.status(401).send('tanda tangan tidak valid');

  const event = JSON.parse(req.body);
  const order = event.data.object; // event.type: order.succeeded | order.failed
  console.log(event.type, order.reference, order.serial);
  res.send('ok');
});

app.listen(3000);
