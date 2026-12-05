# Auto-Fallback, order top up game yang pindah supplier otomatis

Satu kode produk Auto-Fallback (diawali `F`) didukung beberapa supplier setara. Order dicoba ke supplier termurah dulu, lalu pindah ke supplier berikutnya hanya bila yang sebelumnya gagal secara pasti. Detail: [h2h.indotopup.com/auto-fallback](https://h2h.indotopup.com/auto-fallback).

## Request

```bash
curl -X POST https://h2h.indotopup.com/api/v1/orders \
  -H "Authorization: Bearer $H2H_KEY" \
  -H "Content-Type: application/json" \
  -d '{"product":"F377","target":{"id":"123456789","zone":"1234"},"reference":"INV-0002","max_price":25000}'
```

- `max_price` wajib. Seluruhnya ditahan dulu dari saldo, harga akhir tidak pernah melewatinya, dan sisanya kembali ke saldo.
- Respons dan webhook memuat `product.fulfilled_code` (produk supplier yang berhasil) dan `attempts` (berapa kali dicoba).
- Bila semua supplier gagal, saldo yang ditahan dikembalikan penuh dan webhook `order.failed` dikirim.

## Contoh hitungan

Supplier Rp22.800, Rp23.400, Rp24.500 dan `max_price` Rp25.000. Supplier pertama gagal, supplier kedua berhasil: terpotong Rp23.400, Rp1.600 kembali ke saldo, `attempts` = 2.

## Uji di sandbox

| ID tujuan berakhiran | Hasil |
|---|---|
| `8888` | Supplier pertama gagal, berhasil di supplier ke-2 (`attempts` = 2) |
| `9999` | Semua gagal, saldo dikembalikan |
| lainnya | Berhasil di supplier pertama |
