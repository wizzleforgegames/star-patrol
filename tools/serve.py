#!/usr/bin/env python3
"""tools/serve.py — локальный сервер для ручных проверок и tests/perf.js.
    python3 tools/serve.py [порт]      (по умолчанию 8099, корень — dist/)"""
import http.server, socketserver, os, sys
root = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'dist')
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8099
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw): super().__init__(*a, directory=root, **kw)
    def log_message(self, *a): pass
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(('127.0.0.1', port), H) as httpd:
    print('serving %s at http://localhost:%d/' % (root, port)); httpd.serve_forever()
