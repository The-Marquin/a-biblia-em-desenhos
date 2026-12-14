import sys, json, re
src, dst, cab, varname = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
ordem=[]; dados={}
for linha in open(src, encoding='utf-8'):
    m = re.match(r'^(\S+) (\d+):(\d+) ?(.*)$', linha.rstrip('\n'))
    if not m: continue
    lv, c, v, t = m.group(1), int(m.group(2)), int(m.group(3)), m.group(4).strip()
    if v == 1: t = re.sub(r'^([A-ZÁÉÍÓÚÑ]{2,})(?=[\s,;:.])', lambda x: x.group(1)[0] + x.group(1)[1:].lower(), t)
    if lv not in dados: ordem.append(lv); dados[lv] = {}
    dados[lv].setdefault(c, {})[v] = t
saida=[]
for lv in ordem:
    caps=dados[lv]; livro=[]
    for c in range(1, max(caps)+1):
        vs=caps.get(c,{}); livro.append([vs.get(v,'') for v in range(1,(max(vs) if vs else 0)+1)])
    saida.append(livro)
open(dst,'w',encoding='utf-8').write('/* '+cab+' Estrutura: BIBLIA[livro][capítulo][versículo]. */\nvar BIBLIA='+json.dumps(saida,ensure_ascii=False,separators=(',',':'))+';\n')
print(dst, len(saida), sum(len(l) for l in saida), sum(len(c) for l in saida for c in l))
