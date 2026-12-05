// Contoh API top up game H2H IndoTopup (Node.js 18+).
// Jalankan: H2H_KEY=itp_test_xxx node order.mjs
const BASE = 'https://h2h.indotopup.com/api/v1';

async function h2h(method, path, body) {
  const res = await fetch(BASE + path, {
    method,
    headers: { Authorization: `Bearer ${process.env.H2H_KEY}`, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${JSON.stringify(data)}`);
  return data;
}

const produk = await h2h('GET', '/catalog/products?brand=mobile-legends&limit=5');
console.log(produk);

const order = await h2h('POST', '/orders', {
  product: produk.data?.[0]?.code ?? 'P12345',
  target: { id: '123456789', zone: '1234' },
  reference: `INV-${Date.now()}`, // pakai nomor invoice toko kamu
});
console.log(order);
