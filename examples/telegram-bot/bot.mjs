// Kerangka bot Telegram top up game memakai API top up game H2H IndoTopup.
// npm i grammy ; jalankan: BOT_TOKEN=... H2H_KEY=itp_test_xxx node bot.mjs
// Catatan: contoh ini tidak menangani pembayaran pembeli. Kirim order hanya setelah pembeli membayar ke kamu.
import { Bot } from 'grammy';

const BASE = 'https://h2h.indotopup.com/api/v1';
const bot = new Bot(process.env.BOT_TOKEN);
const h2h = (method, path, body) => fetch(BASE + path, {
  method,
  headers: { Authorization: `Bearer ${process.env.H2H_KEY}`, 'Content-Type': 'application/json' },
  body: body ? JSON.stringify(body) : undefined,
}).then((r) => r.json());

// /cek 123456789 1234  -> cek nickname Mobile Legends
bot.command('cek', async (ctx) => {
  const [id, zone] = ctx.match.split(/\s+/);
  const r = await h2h('POST', '/lookups/player', { game: 'mobile-legends', id, zone });
  await ctx.reply(r.name ? `Nickname: ${r.name}` : `Gagal: ${JSON.stringify(r.error ?? r)}`);
});

// /harga ml  -> 10 produk teratas
bot.command('harga', async (ctx) => {
  const r = await h2h('GET', `/catalog/products?q=${encodeURIComponent(ctx.match || 'mobile legends')}&limit=10`);
  await ctx.reply((r.data ?? []).map((p) => `${p.code}  ${p.name}  Rp${p.price}`).join('\n') || 'Produk tidak ditemukan');
});

// /order P12345 123456789 1234  (hanya untuk admin, setelah pembeli membayar)
bot.command('order', async (ctx) => {
  if (String(ctx.from.id) !== process.env.ADMIN_ID) return;
  const [product, id, zone] = ctx.match.split(/\s+/);
  const r = await h2h('POST', '/orders', { product, target: { id, zone }, reference: `tg-${ctx.update.update_id}` });
  await ctx.reply(`Status: ${r.status ?? JSON.stringify(r)}`);
});

bot.start();
