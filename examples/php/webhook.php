<?php
// Penerima webhook H2H IndoTopup. Header: H2H-Signature: t=<unix>,v1=<hex HMAC-SHA256 dari "<t>.<body>">

$secret = getenv('H2H_WEBHOOK_SECRET');
$raw = file_get_contents('php://input');
parse_str(str_replace(',', '&', $_SERVER['HTTP_H2H_SIGNATURE'] ?? ''), $sig);

$expected = hash_hmac('sha256', ($sig['t'] ?? '') . '.' . $raw, $secret);
if (!isset($sig['v1']) || !hash_equals($expected, $sig['v1']) || abs(time() - (int)$sig['t']) > 300) {
    http_response_code(401);
    exit('tanda tangan tidak valid');
}

$event = json_decode($raw, true);
$order = $event['data']['object'];
// $event['type'] = order.succeeded atau order.failed
// Perbarui pesanan di database berdasarkan $order['reference'], simpan $order['serial'] bila ada.
http_response_code(200);
echo 'ok';
