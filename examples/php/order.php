<?php
// Contoh API top up game H2H IndoTopup: ambil produk Mobile Legends lalu kirim order.
// Jalankan: H2H_KEY=itp_test_xxx php order.php

const BASE = 'https://h2h.indotopup.com/api/v1';

function h2h(string $method, string $path, ?array $body = null): array
{
    $ch = curl_init(BASE . $path);
    curl_setopt_array($ch, [
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 60,
        CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . getenv('H2H_KEY'), 'Content-Type: application/json', 'Accept: application/json'],
        CURLOPT_POSTFIELDS => $body ? json_encode($body) : null,
    ]);
    $res = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    $data = json_decode((string)$res, true) ?? [];
    if ($code >= 400) {
        throw new RuntimeException("HTTP $code: " . $res);
    }
    return $data;
}

$produk = h2h('GET', '/catalog/products?brand=mobile-legends&limit=5');
print_r($produk);

$code = $produk['data'][0]['code'] ?? 'P12345';
$order = h2h('POST', '/orders', [
    'product' => $code,
    'target' => ['id' => '123456789', 'zone' => '1234'],
    'reference' => 'INV-' . date('Ymd-His'), // pakai nomor invoice toko kamu
]);
print_r($order);
