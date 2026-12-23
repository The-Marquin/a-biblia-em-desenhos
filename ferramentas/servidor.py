"""Servidor local do site: igual ao do GitHub Pages, abre /atividades como atividades.html."""
import http.server, os, sys

PASTA = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

class Paginas(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=PASTA, **k)

    def translate_path(self, path):
        real = super().translate_path(path)
        if not os.path.exists(real) and os.path.exists(real + '.html'):
            return real + '.html'
        return real

porta = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
print('Site em http://localhost:%d/  (feche esta janela para parar)' % porta)
http.server.ThreadingHTTPServer.request_queue_size = 128  # vários navegadores de teste ao mesmo tempo
http.server.ThreadingHTTPServer(('127.0.0.1', porta), Paginas).serve_forever()
