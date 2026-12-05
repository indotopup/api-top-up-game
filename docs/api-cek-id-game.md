# API Cek ID Game (cek nickname pemain)

Tampilkan nickname pembeli sebelum bayar supaya diamond tidak terkirim ke akun yang salah. Endpoint ini bagian dari [API top up game H2H IndoTopup](https://h2h.indotopup.com/api-cek-id-game).

## Alur

1. Pembeli mengisi User ID (dan Zone ID untuk Mobile Legends).
2. Server toko memanggil `POST /api/v1/lookups/player`.
3. Tampilkan `name` dari respons di halaman checkout. Bila galat `account_not_found`, minta pembeli memeriksa ulang ID.
4. Setelah nickname cocok dan pembeli membayar, kirim `POST /api/v1/orders`.

## Request

```bash
curl -X POST https://h2h.indotopup.com/api/v1/lookups/player \
  -H "Authorization: Bearer $H2H_KEY" \
  -H "Content-Type: application/json" \
  -d '{"game":"mobile-legends","id":"123456789","zone":"1234"}'
```

## Respons

```json
{"object": "player", "game": "mobile-legends", "id": "123456789", "zone": "1234", "name": "Budi", "quota": {"charged": 0, "lookup_id": null}}
```

## Daftar game

`GET /api/v1/lookups/games` (publik, tanpa kunci) mengembalikan kode game, apakah perlu zona, dan ketersediaannya. Selalu ambil dari endpoint ini, jangan menulis daftar game secara manual.

## Kuota dan biaya

- Gratis 10 cek per hari per akun mitra, reset 00:00 WIB.
- Setelah itu Rp2 per cek, dipotong dari Saldo H2H.
- Tidak ada biaya bila supplier gagal menjawab.
- Sandbox (`itp_test_...`): tidak memotong saldo, ID berakhiran `0000` disimulasikan sebagai akun tidak ditemukan.

## Galat

| Kode | HTTP | Arti |
|---|---|---|
| `account_not_found` | 404 | ID atau zona tidak ditemukan |
| `quota_exceeded` | 429 | Jatah gratis habis dan cek berbayar nonaktif |
| `insufficient_balance` | 402 | Saldo tidak cukup untuk cek berbayar |
| `game_not_supported` | 422 | Game belum mendukung cek nickname |
| `provider_unavailable` | 502 | Supplier sedang gangguan, coba lagi |

## Tips

- Simpan hasil cek beberapa menit per kombinasi ID dan zona supaya pembeli yang memuat ulang halaman tidak menghabiskan kuota.
- Contoh pemakaian di bot Telegram ada di [`examples/telegram-bot/bot.mjs`](../examples/telegram-bot/bot.mjs) (perintah `/cek`).
