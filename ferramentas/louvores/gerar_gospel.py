"""Gera js/gospel.js a partir do relatório da playlist Gospel (CSV separado por ;).
Uso: python ferramentas/louvores/gerar_gospel.py caminho/do/relatorio.csv
Pula linhas sem link e vídeos repetidos; o canal "Não confirmado" fica em branco.
Os nomes de música, intérprete e canal passam por limpar_nomes.py."""
import csv, json, re, sys, io, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import limpar_nomes as L
rows = list(csv.DictReader(io.open(sys.argv[1], encoding='utf-8-sig'), delimiter=';'))
vistos, saida, sem = set(), [], 0
# vídeos que ficam fora: o dono não permite tocar fora do YouTube
FORA = {'wWU1Bn6wy9o'}  # Algo Novo (Ao Vivo) (feat. Lukas Agustinho)
# canal informado pelo próprio YouTube para os vídeos que a planilha deixou "Não confirmado"
CANAIS_YT = {}
_cy = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'canais_youtube.json')
if os.path.exists(_cy): CANAIS_YT = {k: v['canal'] for k, v in json.load(io.open(_cy, encoding='utf-8')).items()}
for r in rows:
    for a in re.split(r',\s*', (r['Cantor do vídeo'] or r['Cantor da playlist'] or '')):
        if len(a.strip()) > 3: L.CONHECIDOS.add(L.sem_acento(a.strip()))
for r in rows:
    m = re.search(r'(?:v=|youtu\.be/|shorts/)([\w-]{11})', r['Link'] or '')
    if not m: sem += 1; continue
    vid = m.group(1)
    if vid in vistos or vid in FORA: continue
    vistos.add(vid)
    canal = (r['Canal'] or '').strip()
    if canal.lower() == 'não confirmado': canal = CANAIS_YT.get(vid, '')
    art = (r['Cantor do vídeo'] or r['Cantor da playlist']).strip()
    saida.append([vid] + (L.CORRIGIDOS.get(vid) or [L.musica(r['Música'], art), L.artista(art, canal), L.canal(canal)]))
n_planilha = len(saida)
# louvores que vieram da antiga "Seleção" e não estão na planilha: entram no fim
_ex = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'extras.json')
if os.path.exists(_ex):
    for x in json.load(io.open(_ex, encoding='utf-8')):
        if x[0] not in vistos: vistos.add(x[0]); saida.append(x)
# as primeiras da playlist, na ordem que o dono escolheu (2026-12-14)
TOPO = ['LYsaKn8FRhc', 'KRck7mMsXr8', 'j3tzHJ-yvVA', 'Tqdi6BZUWr4', 'ByHkDU67n6Y', 'ldK43s9UyQI', 'lWax47zymUE',
        'CElr1dWP1Pk', 'bAwSrpYrFJA', 'MfYeP5Xu30g', 'UOVVUfXmA_E', 'E0F9NvrSoa0', 'wSKKEAnLTDw', 'vac0iJxRVi4',
        '1SyKb9gW_jg', 'zUOaDzTmpNA', 'FMatKW3faeg', 'Ds200TtR97o', 'axFvR3GcJC8', '0vCmIKyJPRI', 'aBl2bqY4N94',
        'whT4fiBVM2E', 'JgLFoArntlI', 'MRocVAEADdA', 'iDrlwygKWTk', 'GnYvvMVZFgE', 'Krw3YIZI-Ps']
_pos = {v: i for i, v in enumerate(TOPO)}
_falta = set(TOPO) - {x[0] for x in saida}
if _falta: print('AVISO: fora da lista:', _falta)
saida.sort(key=lambda x: _pos.get(x[0], len(TOPO)))  # sort estável: o resto mantém a ordem
linhas = ',\n'.join('  ' + json.dumps(x, ensure_ascii=False) for x in saida)
io.open('js/gospel.js', 'w', encoding='utf-8', newline='\n').write(
    '/* Playlist Gospel: o videoclipe (ou a gravação do canal oficial) de cada louvor da playlist do autor do site.\n'
    '   Gerado por ferramentas/louvores/gerar_gospel.py. Os direitos de cada música pertencem aos artistas, compositores e gravadoras.\n'
    '   [id do vídeo, música, artista, canal que publicou] */\nvar GOSPEL = [\n' + linhas + '\n];\n')
print(len(rows), 'linhas;', len(saida), 'louvores;', sem, 'sem link;', len(rows) - sem - n_planilha, 'repetidos;', len(saida) - n_planilha, 'de extras.json')
