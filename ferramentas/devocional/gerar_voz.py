"""Gera a narração do vídeo do devocional (midia/devocional/voz) e o js/devocional-midia.js.
Precisa de: pip install piper-tts, ffmpeg e a voz pt_BR-faber-medium (CC0) do Piper.
Uso, na raiz do projeto: python ferramentas/devocional/gerar_voz.py CAMINHO/pt_BR-faber-medium.onnx
Lê ferramentas/devocional/textos.json (id -> [texto do site, texto falado]). Quando um texto do devocional ou da Bíblia
mudar, corrija os dois campos: enquanto a conta do texto não bater, o vídeo sai sem aquela fala, só com o texto na tela."""
import json, os, subprocess, sys, tempfile, wave
from piper import PiperVoice, SynthesisConfig
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.join(AQUI, '..', '..'); SAIDA = os.path.join(RAIZ, 'midia', 'devocional', 'voz')
TEXTOS = json.load(open(os.path.join(AQUI, 'textos.json'), encoding='utf-8'))


def conta(t):
    h, b = 7, t.encode('utf-16-le')
    for i in range(0, len(b), 2):
        h = (h * 31 + b[i] + 256 * b[i + 1]) & 0xffffffff
    return h - (1 << 32) if h >> 31 else h


voz, cfg, A = PiperVoice.load(sys.argv[1]), SynthesisConfig(length_scale=1.06), {}
os.makedirs(SAIDA, exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    for k, (site, falado) in TEXTOS.items():
        wav = os.path.join(tmp, k + '.wav')
        with wave.open(wav, 'wb') as w:
            voz.synthesize_wav(falado, w, syn_config=cfg)
        with wave.open(wav) as w:
            A[k] = [round(w.getnframes() / w.getframerate(), 2), conta(site)]
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-af', 'loudnorm=I=-17:TP=-2', '-ar', '22050', '-ac', '1', '-b:a', '32k', '-map_metadata', '-1', os.path.join(SAIDA, k + '.mp3')], check=True)
open(os.path.join(RAIZ, 'js', 'devocional-midia.js'), 'w', encoding='utf-8', newline='\n').write(
    '/* Gerado por ferramentas/devocional/gerar_voz.py. A = falas em midia/devocional/voz: [segundos, conta do texto]. L = sinais em Libras (midia/devocional/libras), vazio até haver revisão de quem usa Libras. */\n'
    'var DEVOCIONAL_MIDIA = { A: ' + json.dumps(A, separators=(',', ':')) + ', L: {} };\n')
print(len(A), 'falas')
