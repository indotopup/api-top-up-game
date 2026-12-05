"""Contoh API top up game H2H IndoTopup (Python 3.10+). pip install requests
Jalankan: H2H_KEY=itp_test_xxx python order.py"""
import os
import time
import requests

BASE = 'https://h2h.indotopup.com/api/v1'
S = requests.Session()
S.headers.update({'Authorization': f"Bearer {os.environ['H2H_KEY']}", 'Accept': 'application/json'})

produk = S.get(f'{BASE}/catalog/products', params={'brand': 'mobile-legends', 'limit': 5}, timeout=60).json()
print(produk)

code = (produk.get('data') or [{}])[0].get('code', 'P12345')
r = S.post(f'{BASE}/orders', json={
    'product': code,
    'target': {'id': '123456789', 'zone': '1234'},
    'reference': f'INV-{int(time.time())}',  # pakai nomor invoice toko kamu
}, timeout=60)
r.raise_for_status()
print(r.json())
