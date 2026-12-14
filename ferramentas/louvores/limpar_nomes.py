"""Arruma os nomes das playlists: música, intérprete e canal.
Usado por gerar_gospel.py (e pode ser rodado sozinho para js/louvores.js:
python ferramentas/louvores/limpar_nomes.py)."""
import re, unicodedata

def sem_acento(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn').lower()

# grafias certas de nomes que aparecem de vários jeitos
NOMES = {
    'irmao lazaro': 'Irmão Lázaro', 'lazaro': 'Irmão Lázaro', 'fhop music': 'fhop music', 'fhop camps': 'fhop camps',
    'casa worship': 'CASA Worship', '2metro': '2metro', 'paulo cesar baruk': 'Paulo César Baruk', 'regis danese': 'Régis Danese',
    'marcos antonio': 'Marcos Antônio', 'quatro por um': 'Quatro por Um', 'cesar menotti': 'César Menotti',
    'dj matheus lazaretti': 'DJ Matheus Lazaretti', 'thiago e jessica': 'Thiago e Jéssica', 'pagode restaura': 'Pagode Restaura',
    'jefferson & suellen': 'Jefferson e Suellen', 'canção e louvor': 'Canção & Louvor', 'cancao e louvor': 'Canção & Louvor',
    'cancao & louvor': 'Canção & Louvor', 'cia salt': 'Cia Salt', 'gabriel guedes de almeida': 'Gabriel Guedes', 'morada': 'Morada',
    'priscilla': 'Priscilla', 'victin': 'Victin', 'v!ctin': 'Victin', 'julya': 'Julya', 'brasas': 'Brasas', 'ludi': 'Ludi',
    'brave': 'Brave', 'villa': 'Villa', 'davi sacer': 'Davi Sacer', 'sergio lopes': 'Sérgio Lopes', 'sergio lopes oficial': 'Sérgio Lopes',
    'embaixadores por cristo oficial': 'Embaixadores por Cristo', 'embaixadores por cristo': 'Embaixadores por Cristo',
    'grupo embaixadores por cristo': 'Embaixadores por Cristo', 'mattos nascimento oficial': 'Mattos Nascimento',
    'ministerio apascentar music': 'Ministério Apascentar', 'ministério apascentar music': 'Ministério Apascentar',
    'micael do carmo': 'Micael do Carmo', 'silvan oliveira': 'Silvan Oliveira', 'edi venas': 'Edi Venas',
    'isaias saad': 'Isaías Saad', 'antonia gomes': 'Antônia Gomes', 'medna': 'Mëdna', 'mëdna': 'Mëdna',
    'leonardo goncalves': 'Leonardo Gonçalves', 'leo goncalves': 'Leonardo Gonçalves', 'nivea soares': 'Nívea Soares',
    'jesse aguiar': 'Jessé Aguiar', 'jamily': 'Jamily', 'cassiane': 'Cassiane', 'kleber lucas': 'Kleber Lucas',
    'raissys music': 'raíSys Music', 'ivanzinho deusamba': 'Ivanzinho DEUSamba', 'xanddy harmonia': 'Xanddy Harmonia', 'gui brazil': 'Gui Brazil', 'ao cubo': 'Ao Cubo',
    'dj pv': 'DJ PV', 'gv3': 'GV3', 'iir music': 'IIR Music', 'mk music': 'MK Music', 'mk news': 'MK News',
}
# gravadoras e canais de coletânea: não são intérpretes
GRAVADORAS = {sem_acento(x) for x in [
    'Todah Music', 'Todah Playbacks', 'MK Music', 'Musile Records', 'Maximus Records', 'Get Records', 'CGM - Central Gospel Music',
    'Central Gospel Music', 'É Gospel Music', 'Graça Music', 'TGV Music', 'UVULUC', 'Melhores Músicas Gospel', 'TRDD Records',
    'Gospel Beat Brasil', 'Urban Music', 'Princípios Music', 'Louvor Eterno', 'Ame Música', 'Bal00n Beats', 'Songs Five Music',
    'Pisadinha Gospel', 'Pagodah', 'Gospel Music Brasil', 'Sony Music Live']}

# canais com nome grudado (VEVO, apelidos): o nome por extenso
CANAIS = {
    'AlineBarrosVEVO': 'Aline Barros', 'IsadoraPompeoVEVO': 'Isadora Pompeo', 'EliSoaresVEVO': 'Eli Soares', 'AmandaLoyolaVEVO': 'Amanda Loyola',
    'ThallesRobertoVEVO': 'Thalles Roberto', 'DamaresVEVO': 'Damares', 'JefteSantosVEVO': 'Jefte Santos', 'DiscopraiseVEVO': 'Discopraise',
    'LeoGoncalvesVEVO': 'Leonardo Gonçalves', 'PretoNoBrancoVEVO': 'Preto no Branco', 'VictinVEVO': 'Victin', 'EyshilaVEVO': 'Eyshila',
    'GabrielaGomesVEVO': 'Gabriela Gomes', 'GabrielaRochaVEVO': 'Gabriela Rocha', 'padremarceloVEVO': 'Padre Marcelo Rossi',
    'NeskyOnlyVEVO': 'Nesk Only', 'ChrisTomlinVEVO': 'Chris Tomlin', 'IsraelSalazarVEVO': 'Israel Salazar', 'PedrasVivasVEVO': 'Pedras Vivas',
    'WesleiSantosVEVO': 'Weslei Santos', 'KemillySantosVEVO': 'Kemilly Santos', 'BarukVEVO': 'Paulo César Baruk', 'KemuelVEVO': 'Kemuel',
    'PriAlcantaraVEVO': 'Pri Alcântara', 'IrmaoLazaroVEVO': 'Irmão Lázaro', 'FernandaBrumVEVO': 'Fernanda Brum', 'DJPVVEVO': 'DJ PV',
    'MovPentecostalVEVO': 'Movimento Pentecostal', 'WaguinhoVEVO': 'Waguinho', 'BrendaDaneseVEVO': 'Brenda Danese',
    'CulturadoCeu T.V.': 'Cultura do Céu', 'manadiarioms': 'manadiarioms', 'musicassopedir': 'musicassopedir',
    'djmatheuslazaretti': 'DJ Matheus Lazaretti', 'drops': 'Drops', 'belo': 'Belo', 'leonardo goncalves': 'Leonardo Gonçalves',
    'Alpha Music: @Giselli Cristina': 'Alpha Music', 'Voz Da Verdade Oficiall': 'Voz da Verdade', 'GravadoraNT': 'Gravadora NT',
    'EstúdioNT': 'Estúdio NT', 'TinoAdorador': 'Tino Adorador', 'ID2_Oficial': 'ID2', 'Ivanzinho DEUSamba': 'Ivanzinho DEUSamba',
    'Você Adora (Filtr Gospel)': 'Você Adora', 'Deus&Marco - Topic': 'Deus & Marco', 'Rádio 93 - FM Gospel': 'Rádio 93 FM',
    'Cantor Elias Silva Oficial': 'Elias Silva', 'IIR BRASIL': 'IIR Brasil', 'raíSys Music': 'raíSys Music', 'MAURØ': 'Maurø',
    'DUO FRANCO PRODUÇÕES': 'Duo Franco Produções', 'O CANTO DAS IGREJAS': 'O Canto das Igrejas', 'CÉU MUSIC': 'Céu Music',
}
SIGLAS = {'MK', 'IIR', 'CGM', 'DJ', 'GV3', 'TV', 'FM', 'NT', 'BH', 'RJ', 'SP', 'CD', 'DVD', 'OCDI', 'MFD', 'CASA', 'TRDD', 'GBA', 'ID2', 'PV', 'JP', 'II', 'III', 'IV'}
MINUSCULAS = {'a', 'o', 'as', 'os', 'e', 'é', 'de', 'da', 'do', 'das', 'dos', 'em', 'no', 'na', 'nos', 'nas', 'pra', 'para', 'por', 'com', 'que', 'um', 'uma', 'se', 'me', 'te', 'ao', 'à'}

def capitaliza(s):
    """TEXTO TODO EM MAIÚSCULAS -> Texto em Maiúsculas (siglas ficam)."""
    ps = s.split(' ')
    out = []
    for i, p in enumerate(ps):
        nu = re.sub(r'\W', '', p).upper()
        if nu in SIGLAS: out.append(p.upper()); continue
        w = p.lower()
        if w.lstrip('(').startswith('feat'): out.append(w); continue
        if i and w in MINUSCULAS and not out[-1].endswith(('-', '(', '/')): out.append(w); continue
        out.append(re.sub(r'^(\W*)(\w)', lambda m: m.group(1) + m.group(2).upper(), w))
    return ' '.join(out)

def gritando(s):
    letras = [c for c in s if c.isalpha()]
    return len(letras) >= 5 and sum(c.isupper() for c in letras) / len(letras) > .8

def nome(n):
    n = re.sub(r'\s+', ' ', n).strip(' -|')
    k = sem_acento(n)
    if k in NOMES: return NOMES[k]
    n = re.sub(r'\s+(Oficial|OFICIAL|Official|Oficiall)$', '', n)
    if sem_acento(n) in NOMES: return NOMES[sem_acento(n)]
    if gritando(n): n = capitaliza(n)
    if n and n[0].islower() and not n.startswith(('fhop', 'raí')): n = capitaliza(n)
    return n

def artista(a, canal=''):
    partes = [p.strip() for p in re.split(r',\s*', a) if p.strip()]
    boas = [nome(p) for p in partes if sem_acento(p) not in GRAVADORAS]
    if not boas: boas = [nome(p) for p in partes]
    vistos, out = set(), []
    for b in boas:
        if sem_acento(b) not in vistos: vistos.add(sem_acento(b)); out.append(b)
    # "Cassiane, Cassiane e Jairinho": o nome que já está dentro de outro sai
    out = [b for b in out if not any(o != b and re.search(r'\b' + re.escape(sem_acento(b)) + r'\b', sem_acento(o)) for o in out)]
    if len(out) > 1:
        if any(' e ' in b for b in out): return ', '.join(out)
        return ', '.join(out[:-1]) + ' e ' + out[-1]
    return out[0] if out else nome(canal)

def canal(c):
    c = re.sub(r'\s+', ' ', (c or '')).strip()
    if not c: return ''
    if c in CANAIS: return CANAIS[c]
    c = re.sub(r'\s*[♪🎙]+\s*$', '', c)
    c = re.sub(r'\s+-\s+Topic$', '', c)
    c = re.sub(r'\s*-?\s*(Oficial|OFICIAL|Official|Oficiall)$', '', c)
    m = re.match(r'^(.+?)VEVO$', c)
    if m: c = re.sub(r'(?<=[a-zà-ú])(?=[A-Z])', ' ', m.group(1))
    if c in CANAIS: return CANAIS[c]
    return nome(c)

LIXO = [r'\s*[\[(]\s*(v[íi]deo\s*clipe|videoclipe|videoclip|clipe|v[íi]deo|lyric video|visualizer)( oficial)?( mk music)?\s*[\])]',
        r'\s*[\[(]\s*cover[^\])]*[\])]', r'\s*[|┃]\s*clipe oficial\s*$',
        r'\(\s*(com letra|legendado)\s*\)', r'\[\s*legendado\s*\].*$', r'\bcom letra\b', r'\.(wmv|mp4)$', r'#\w+', r'\(\s*oficial\s*\)',
        r'\[\s*(cover|clipe)\s*\]', r'\(\s*cover\s*\)',
        r'\s*[\[(]\s*playback\s*[\])]']  # o vídeo é o clipe com voz; "Playback" veio só do nome na playlist

# correções conferidas à mão, pelo id do vídeo: [música, intérprete, canal]
CORRIGIDOS = {
    'MfYeP5Xu30g': ['Nada Além de Ti', 'Thalles Roberto e Gabriela Rocha', 'Gabriela Rocha'],
    'QJuwOGTlV6c': ['Acalma o Meu Coração', 'Saulo Holz', 'Raul Gil'],
    '8EHYu-492qc': ['Não Quero Ser Mais Eu', 'Preto no Branco e Weslei Santos', 'Preto no Branco'],
    'LJsJ9bR1-bw': ['Achei um Bom Amigo', 'Marcela Taís, Os Meireles e Samuel Antunes', 'NT Play'],
    'xGBfjReXa9s': ['Me Atraiu / Jeová Vem Me Buscar / Todavia em Teus Braços', 'Marcados Pagode Gospel', 'Daniel Junior'],
}

# títulos antigos que as regras não resolvem sozinhas
FIXOS = {
    'Foi a Tua Mão Senhor - Ao Vivo em São Paulo': 'Foi a Tua Mão, Senhor (Ao Vivo)',
    'Davi Sacer e Veronica Sacer – Te Louvarei (15 Anos) [Vídeo Oficial]': 'Te Louvarei',
    'Israel Salazar, Gabriel Guedes - Canção Ao Cordeiro "DVD Sala...': 'Canção ao Cordeiro',
    'Saulo Holz | Acalma o Meu Coração [Homenagens | Anderson Freire] Emocionante': 'Acalma o Meu Coração',
    'Sou um milagre - Pedro Henrique [COVER]': 'Sou um Milagre',
    'Recomeçar (Vídeo Ao Vivo)': 'Recomeçar (Ao Vivo)',
    'Deus do Impossível (Vídeo Ao Vivo)': 'Deus do Impossível (Ao Vivo)',
    'O Maior Troféu (Videoclip)': 'O Maior Troféu',
    'Davi Sacer - Toda Sorte de Bençãos (DVD No Caminho do Milagre)': 'Toda Sorte de Bênçãos',
    'CONQUISTANDO O IMPOSSIVEL - jamily': 'Conquistando o Impossível',
    'Fernandinho - Alvo Mais que a Neve  - CD Sou Feliz': 'Alvo Mais que a Neve',
    '(Meu deus,  meu Senhor) kleber Lucas.wmv': 'Meu Deus, Meu Senhor',
    'Lazaro  - Ainda Bem que eu vou morar no Céu': 'Ainda Bem que Eu Vou Morar no Céu',
    'PORQUE ELE VIVE! -André Valadão- [legendado] EK@': 'Porque Ele Vive',
    'Fernanda Brum - Amo o Senhor [Quebrantado Coração 2002]': 'Amo o Senhor',
    'Sergio Lopes - o rei e o ladrão': 'O Rei e o Ladrão',
    'Grupo Embaixadores Por Cristo - Homem De Branco - Corinho De Fogo': 'Homem de Branco',
    'Grupo Logos - 1984 - Situações - 1984.wmv': 'Situações',
    'Grupo Logos - Autor da Minha Fé.': 'Autor da Minha Fé',
    'DANIEL.SANTUS - ABENÇOADO SERÁ...': 'Abençoado Será',
    'caia fogo  fernandinho': 'Caia Fogo',
    'Leva me alem   Toque no altar com letra': 'Leva-me Além',
    'Armando Filho - Nenhuma condenaçao ha - Gospel music': 'Nenhuma Condenação Há',
    'Kleber Lucas   A Cruz Vazia': 'A Cruz Vazia',
    'Pai- comunidade nilopolis.wmv': 'Pai',
    'Oficina g3  O tempo': 'O Tempo',
    'Trazendo a Arca- Entre a fé e a razão (com letra)': 'Entre a Fé e a Razão',
    'Te Amo - Sergio Lopes - Igreja de Itaquera | SP | Abril.2023': 'Te Amo (Ao Vivo)',
    'Grupo Embaixadores por Cristo- Varão de Guerra | Clipe Oficial': 'Varão de Guerra',
    'Kemily Maciel, Kiara Vitória e Kellen Byanca | Treinar Você [Clipe Oficial]': 'Treinar Você',
    'Gabrielli Sousa l Cuidando dos Detalhes [Clipe Oficial]': 'Cuidando dos Detalhes',
    'DEUS DO IMPOSSÍVEL l TODAVIA ME ALEGRAREI l EM TEUS BRAÇOS l CHEGA MAIS PRA CRISTO #samba #pagode': 'Deus do Impossível / Todavia Me Alegrarei / Em Teus Braços',
    'MARCADOS PAGODE GOSPEL ME ATRAIU / JEOVÁ VEM ME BUSCAR / TODA VIA EM TEUS BRAÇOS!': 'Me Atraiu / Jeová Vem Me Buscar / Todavia em Teus Braços',
    'ESCAPE / TÚ ÉS / CELEBRAÇÃO - ELIAS MELLO - PAGODE GOSPEL': 'Escape / Tu És / Celebração',
    'SAMBA DE JESUS PART 1| Espirito enche a minha vida, Alvo mas que neve , Foi na cruz': 'Samba de Jesus (Parte 1)',
    'Elias Mello - Escritor ( Cover ) Pagode Gospel': 'Escritor',
    'Elias Mello - Ta Chorando Por Quê? (Pagode Gospel) #pagodegospel': 'Tá Chorando por Quê?',
    'Grupo Dupla Honra - Você Precisa Crer - Samba Gospel': 'Você Precisa Crer',
    'Thiago e Jessica | REACENDE A CHAMA [Cover Sued Silva]': 'Reacende a Chama',
    'Elias Mello | Pode Dormir Tranquilo [Cover Kellen Byanca]': 'Pode Dormir Tranquilo',
    'Maranata - Waguinho (Clipe Oficial)': 'Maranata',
    'REGIS DANESE -TU PODES (Videoclipe Oficial) em Full HD': 'Tu Podes',
    'Juliano Son | Não Voltarei atrás | Noite de Adoração II (Ao Vivo em São Paulo)': 'Não Voltarei Atrás (Ao Vivo)',
    'Com Muito Louvor (#MKnetwork) (feat. Maria Marçal)': 'Com Muito Louvor (feat. Maria Marçal)',
    'Kleber Lucas - Casa de Davi, Casa de Oração (Clipe Oficial MK Music) (feat. Oficina G3)': 'Casa de Davi, Casa de Oração (feat. Oficina G3)',
    'Vitorioso És (Clipe Oficial) - Pagode Restaura': 'Vitorioso És',
}

CONHECIDOS = set()  # todos os intérpretes da lista (gerar_gospel.py preenche)
VIVO = re.compile(r'\s*[\[(]\s*ao vivo\s*[\])]\s*$', re.I)

def so_nomes(x, nomes):
    """'Davi Sacer e Trazendo a Arca' -> todos são intérpretes?"""
    ps = [sem_acento(VIVO.sub('', p)).strip() for p in re.split(r',\s*| e | & ', x) if p.strip()]
    return bool(ps) and (sem_acento(x) in nomes or all(p in nomes for p in ps))

def musica(t, art=''):
    if t in FIXOS: return FIXOS[t]
    t = re.sub(r'\s+', ' ', t).strip()
    # "Artista - Música" ou "Música - Artista" ou "Música | Artista | SESSÃO"
    nomes = set([sem_acento(x).strip() for x in re.split(r',\s*| e | & ', art) if x.strip()] + [sem_acento(art)]) | CONHECIDOS
    if re.search(r'[|┃]', t):
        pedacos = [p.strip() for p in re.split(r'\s*[|┃]\s*', t) if p.strip()]
        vivo = any(VIVO.search(p) for p in pedacos)
        fica = [p for p in pedacos if not so_nomes(p, nomes) and not re.fullmatch(r'(sess[aã]o livre|ao vivo|clipe oficial|live acoustic session)', sem_acento(p))]
        if fica: t = fica[0] + (' (Ao Vivo)' if vivo and not VIVO.search(fica[0]) else '')
    for r in LIXO: t = re.sub(r, '', t, flags=re.I)
    t = re.sub(r'\s{2,}', ' ', t).strip()
    m = re.match(r'^(.+?)(?:\s+[-–]\s*|\s*[-–]\s+)(.+)$', t)
    if m:
        a, b = m.group(1).strip(), m.group(2).strip()
        if so_nomes(a, nomes) or so_nomes(re.sub(r'^grupo ', '', a, flags=re.I), nomes): t = b
        elif so_nomes(b, nomes): t = a
    t = re.sub(r'\s+[-–]\s*ao vivo\s*(?=$|\()', ' (Ao Vivo) ', t, flags=re.I).strip()
    t = re.sub(r'(\((ao vivo)\))(\s*[\[(]ao vivo[\])])+', r'\1', t, flags=re.I)
    t = re.sub(r'\s+-\s*(ao vivo)\s*$', r' (Ao Vivo)', t, flags=re.I)
    t = re.sub(r'\s{2,}', ' ', t).strip(' -|┃')
    t = re.sub(r'\(\s*\)|\[\s*\]', '', t).strip()
    if gritando(re.sub(r'\([^)]*\)', '', t)): t = capitaliza(t)
    return t

if __name__ == '__main__':
    import io, json, sys
    p = 'js/louvores.js'
    s = io.open(p, encoding='utf-8').read()
    def troca(m):
        x = json.loads(m.group(0))
        x[1], x[2], x[3] = musica(x[1], x[2]), artista(x[2], x[3]), canal(x[3])
        return json.dumps(x, ensure_ascii=False)
    s2 = re.sub(r'\["[\w-]{11}", "[^\n]*?"\]', troca, s)
    io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)
    print('louvores.js arrumado')
