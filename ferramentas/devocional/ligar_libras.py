"""Liga no vídeo do devocional os sinais já aprovados por quem usa Libras.
Uso, na raiz do projeto: python ferramentas/devocional/ligar_libras.py CODIGO CODIGO ...   (ou "todos")"""
import json, os, re, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.join(AQUI, '..', '..'); ARQ = os.path.join(RAIZ, 'js', 'devocional-midia.js')
G = json.load(open(os.path.join(AQUI, 'glosas.json'), encoding='utf-8'))


def conta(t):
    h, b = 7, t.encode('utf-16-le')
    for i in range(0, len(b), 2):
        h = (h * 31 + b[i] + 256 * b[i + 1]) & 0xffffffff
    return h - (1 << 32) if h >> 31 else h


s = open(ARQ, encoding='utf-8').read(); m = re.search(r'L: (\{.*\}) \};', s, re.S); L = json.loads(m.group(1))
for k in (list(G) if sys.argv[1:] == ['todos'] else sys.argv[1:]):
    clipe = os.path.join(RAIZ, 'midia', 'devocional', 'libras', k + '.mp4')
    d = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', clipe], capture_output=True, text=True, check=True).stdout
    L[k] = [round(float(d), 2), conta(G[k]['texto'])]
open(ARQ, 'w', encoding='utf-8', newline='\n').write(s[:m.start(1)] + json.dumps(L, separators=(',', ':')) + s[m.end(1):])
print(len(L), 'sinais ligados')
