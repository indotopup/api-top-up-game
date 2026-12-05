# API Top Up Game H2H IndoTopup

Contoh integrasi **API top up game** dan produk digital dari [H2H IndoTopup](https://h2h.indotopup.com): diamond Mobile Legends, Free Fire, PUBG Mobile UC, Valorant VP, PB Cash, voucher game, pulsa dan data, lewat satu REST API.

English summary below.

## Isi repo

| Folder | Isi |
|---|---|
| `examples/php` | Ambil katalog, kirim order, verifikasi webhook (PHP 8, cURL) |
| `examples/node` | Contoh yang sama untuk Node.js 18+ (fetch bawaan, Express untuk webhook) |
| `examples/python` | Contoh yang sama untuk Python 3.10+ (requests, Flask untuk webhook) |
| `examples/telegram-bot` | Kerangka bot Telegram top up game (Node.js) |
| `spec/openapi.json` | Spesifikasi OpenAPI 3 resmi |
| `spec/postman_collection.json` | Koleksi Postman, tinggal impor dan isi variabel `api_key` |
| `docs/` | Panduan [API cek ID game](docs/api-cek-id-game.md) dan [Auto-Fallback](docs/auto-fallback.md) |

## Mulai cepat

1. Daftar akun mitra di [h2h.indotopup.com/register](https://h2h.indotopup.com/register). Mode sandbox langsung aktif, tanpa KYC dan tanpa saldo.
2. Buat kunci uji (`itp_test_...`) di menu Kunci & Webhook.
3. Jalankan salah satu contoh:

```bash
export H2H_KEY=itp_test_xxx
php examples/php/order.php
# atau
node examples/node/order.mjs
# atau
python examples/python/order.py
```

Base URL: `https://h2h.indotopup.com/api/v1`, autentikasi `Authorization: Bearer <kunci>`.

## Endpoint utama

| Method | Path | Fungsi |
|---|---|---|
| GET | `/catalog/brands` | Daftar game dan brand |
| GET | `/catalog/products` | Daftar produk dan harga (filter `brand`, `type`, `q`) |
| POST | `/orders` | Buat order (idempoten lewat `reference`) |
| GET | `/orders/{id}` | Status order |
| GET | `/lookups/games` | Game yang mendukung cek nickname (publik) |
| POST | `/lookups/player` | [Cek ID / nickname pemain](https://h2h.indotopup.com/api-cek-id-game) sebelum order |
| POST | `/webhooks/test` | Kirim webhook uji ke server kamu |

Dokumentasi lengkap: [h2h.indotopup.com/docs](https://h2h.indotopup.com/docs)

## Hal penting

- **Idempoten.** Isi `reference` dengan nomor invoice toko kamu. Request yang diulang dengan referensi sama tidak membuat order ganda.
- **Webhook bertanda tangan.** Header `H2H-Signature: t=<unix>,v1=<hex>`, dengan `v1 = HMAC-SHA256("<t>.<body mentah>", secret)`. Tolak bila tanda tangan tidak cocok atau `t` terlalu lama (misalnya lebih dari 5 menit).
- **Auto-Fallback.** Produk berkode `F...` dengan `max_price` dicoba ke supplier termurah dulu, lalu pindah otomatis ke supplier cadangan bila gagal. Lihat [Auto-Fallback](https://h2h.indotopup.com/auto-fallback).
- **Sandbox.** Dengan kunci uji, ID tujuan berakhiran `8888` mensimulasikan supplier pertama gagal lalu berhasil, `9999` semua gagal, dan `0000` akun tidak ditemukan pada cek nickname.
- **Produksi.** Kunci live (`itp_live_...`) hanya diterima dari IP server yang sudah didaftarkan di IP Whitelist.

## English

Example code for the **game top up API** by [H2H IndoTopup](https://h2h.indotopup.com) (Indonesia): Mobile Legends diamonds, Free Fire, PUBG Mobile UC, Valorant VP, PB Cash, game vouchers, mobile credit and data through one REST API. Free sandbox, Bearer auth, idempotent orders, HMAC-SHA256 signed webhooks, IP whitelist, and Auto-Fallback to backup suppliers. Docs: [h2h.indotopup.com/en/docs](https://h2h.indotopup.com/en/docs).

## Lisensi

Kode contoh berlisensi MIT. Spesifikasi API milik IndoTopup.
