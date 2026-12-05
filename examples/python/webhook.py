"""Penerima webhook H2H IndoTopup dengan Flask. pip install flask"""
import hashlib
import hmac
import os
import time
from flask import Flask, abort, request

app = Flask(__name__)
SECRET = os.environ['H2H_WEBHOOK_SECRET'].encode()


@app.post('/webhook/h2h')
def webhook():
    sig = dict(p.split('=', 1) for p in request.headers.get('H2H-Signature', '').split(',') if '=' in p)
    raw = request.get_data()
    expected = hmac.new(SECRET, sig.get('t', '').encode() + b'.' + raw, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected, sig.get('v1', '')) or abs(time.time() - int(sig.get('t', 0))) > 300:
        abort(401)
    event = request.get_json()
    order = event['data']['object']  # event['type']: order.succeeded | order.failed
    print(event['type'], order['reference'], order.get('serial'))
    return 'ok'
