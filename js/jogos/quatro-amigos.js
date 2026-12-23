/* O paralítico e os quatro amigos (Marcos 2:1-12). Aventura em etapas:
   1. A casa cheia em Cafarnaum (2:1-2). 2. A porta fechada pela multidão (2:3-4). 3. Abrir o telhado (2:4), com Painel.tocar.
   4. Baixar a maca (2:4), com Painel.tocar. 5. "Os teus pecados estão perdoados" (2:5). 6. O que os escribas pensaram (2:6-10).
   7. "Levante-se" (2:11), com Painel.montar. 8. O homem sai andando (2:12), com Painel.tocar. 9. Quem fez o quê, com Painel.ligar.
   Época: Cafarnaum, século 1. Casas de pedra escura (basalto), com escada por fora e telhado plano de vigas, galhos, palha e barro. */
Jogos.registrar('quatro-amigos', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { s: s || 1, a: a || 'baixo', f });
  const AMIGO = (i, s, a, f) => D.P(0, 0, { c: ['#c9774a', '#5a8a7a', '#5a7ab0', '#a88a3a'][i], b: '#5a3a1c', k: [1, 2, 0, 1][i], h: [1, 0, 2, 1][i], d: i !== 2, a: a || 'baixo', s: s || 1, f });
  const HOMEM = (s, a, f) => D.P(0, 0, { c: '#d9c08a', b: '#8a5a32', k: 1, h: 0, d: true, a: a || 'baixo', s: s || 1, f });
  const ESCRIBA = (i, s, a, f) => D.P(0, 0, { c: ['#3f4a6a', '#6a4a5a'][i], b: '#e9dfc6', k: 1, h: 3, d: true, m: 0, a: a || 'baixo', s: s || 1, f });
  const POVO = (i, s, a, f) => D.P(0, 0, { c: ['#b5562a', '#6b8a5a', '#8a6a9a', '#a08050', '#3a7a9a', '#c06a7a'][i % 6], k: i % 3, h: i % 3, d: i % 2 === 0, m: i % 2, v: i % 2 ? ['#efe3c8', '#d9e6ee', '#f0d9c0'][i % 3] : 0, a: a || 'baixo', s: s || .9, f });
  /* a maca com o homem deitado: y é o pano; comp é o comprimento */
  const MACA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-46 3 H46" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M-46 3 H46" stroke="#8a5a32" stroke-width="3.6" stroke-linecap="round"/><path d="M-42 -2 Q-44 -16 -30 -17 L-12 -15 V3 H-40Z" fill="#efe3c8" ' + K + ' stroke-width="2"/><g transform="translate(22 -10) rotate(-90)">' + HOMEM(1.08, 'baixo') + '</g><path d="M-15 -25 Q10 -28 36 -19 L38 4 H-14 Q-19 -10 -15 -25Z" fill="#b5654a" ' + K + '/><path d="M-5 -25 V3 M9 -25 V3 M23 -22 V3" stroke="#e3b08a" stroke-width="2.4"/><path d="M-38 2 H38 V7 H-38Z" fill="#d9c7a0" ' + K + ' stroke-width="2"/></g>';
  const ROLO = (x, y, s, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + (s || 1) + ')"><rect x="-24" y="-7" width="48" height="14" rx="6" fill="#b5654a" ' + K + '/><path d="M-10 -7 V7 M10 -7 V7" stroke="#e9dfc6" stroke-width="3"/><circle cx="24" r="5" fill="#d98a6a" stroke="#22303c" stroke-width="1.6"/></g>';
  const CORDA = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" stroke="#22303c" stroke-width="4.6" stroke-linecap="round"/><path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" stroke="#d9b97a" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 2.4"/>';
  const PEDRAS = (x, y, w, h, c1, c2) => { let s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c1 + '"/>'; for (let l = 0; l * 18 < h; l++) for (let q = l % 2 ? -14 : 0; q < w; q += 30) { const a = Math.max(0, q), b = Math.min(w, q + 27); if (b - a > 5) s += '<rect x="' + (x + a) + '" y="' + (y + l * 18 + 1) + '" width="' + (b - a) + '" height="' + Math.min(15, h - l * 18 - 1) + '" rx="4" fill="' + c2 + '"/>'; } return s; };
  /* a casa por fora: pedra de Cafarnaum, escada para o telhado e gente na porta */
  const FORA = (cheia) => D.ceu('day') + D.morros(104, '#bcd3c0', '#a4c08c') + D.mar(118, '#3a8ec0') + D.chao(136, '#d3bd86') + PEDRAS(118, 58, 190, 104, '#6d6a66', '#8d8982') + '<rect x="118" y="58" width="190" height="104" fill="none" ' + K + '/><rect x="110" y="48" width="206" height="13" rx="3" fill="#c9a877" ' + K + '/>' + [128, 156, 184, 212, 240, 268, 296].map((x) => '<circle cx="' + x + '" cy="65" r="4" fill="#8a5f38" stroke="#22303c" stroke-width="1.6"/>').join('') +
    '<path d="M184 162 V100 Q184 90 196 90 H226 Q238 90 238 100 V162Z" fill="#3a2e28" ' + K + '/><rect x="262" y="88" width="22" height="20" fill="#3a2e28" ' + K + '/>' +
    '<path d="M62 162 V150 H76 V136 H90 V122 H104 V108 H118 V162Z" fill="#a39c90" ' + K + '/><path d="M118 108 V60 H112 V94 H104" fill="none" ' + K + '/><path d="M76 150 V162 M90 136 V162 M104 122 V162" stroke="#7d776c" stroke-width="2"/>' +
    (cheia ? [[198, 156, .82], [224, 156, .8], [180, 166, .88], [240, 166, .86], [210, 170, .9]].map(([x, y, s], i) => g(x, y, POVO(i, s, i % 2 ? 'baixo' : 'segura', i % 2 === 0))).join('') : '');
  /* a sala por dentro, com o buraco no telhado (luz) e uma porta à direita */
  const DENTRO = (buraco, porta) => (buraco ? D.ceu('day') : '') + PEDRAS(0, 50, 320, 116, '#7d7468', '#9a9082') + '<rect y="160" width="320" height="40" fill="#b8955f"/><path d="M0 160 H320" ' + K + '/>' + (porta ? '<path d="M258 162 V96 Q258 84 270 84 H300 Q312 84 312 96 V162Z" fill="#bfe3f7" ' + K + '/><path d="M260 162 V142 Q286 134 310 142 V162Z" fill="#a4c08c"/>' : '') +
    (buraco ? '<path d="M110 54 H210 L238 200 H82Z" fill="#fff6c8" opacity=".34"/><rect x="-4" y="40" width="114" height="15" fill="#c9a877" ' + K + '/><rect x="210" y="40" width="114" height="15" fill="#c9a877" ' + K + '/><path d="M110 44 l7 3 l-5 3 l6 3 M210 44 l-7 3 l5 3 l-6 3" stroke="#8a6a3a" stroke-width="2.4" fill="none"/>' : '<rect x="-4" y="-4" width="328" height="56" fill="#5f574c"/><rect x="-4" y="40" width="328" height="14" fill="#8a6a44" ' + K + '/>') +
    [14, 44, 74, 100, 220, 246, 276, 306].concat(buraco ? [] : [130, 160, 190]).map((x) => '<circle cx="' + x + '" cy="57" r="5" fill="#8a5f38" stroke="#22303c" stroke-width="1.6"/>').join('');
  const PLATEIA = (a) => g(26, 176, POVO(0, .96, a)) + g(222, 172, POVO(1, .92, a, true)) + g(250, 178, POVO(2, .96, a, true)) + g(300, 176, POVO(4, .94, a, true));

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: FORA(true) + g(150, 188, POVO(3, 1, 'aponta')) + g(262, 186, POVO(5, .98, 'baixo', true)),
        titulo: T('A casa cheia'), fala: T('Jesus voltou para Cafarnaum, a cidade junto ao mar da Galileia. Todos souberam que ele estava em casa. Veio tanta gente para ouvi-lo que não cabia mais ninguém, nem na porta.'), ref: 'Marcos 2:1-2', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: FORA(true) + g(26, 186, AMIGO(0, 1.02, 'segura')) + g(118, 186, AMIGO(1, 1, 'segura', true)) + MACA(72, 176, .98) + g(18, 197, AMIGO(2, 1.02, 'segura')) + g(128, 197, AMIGO(3, 1.04, 'segura', true)),
        sub: T('Quatro amigos chegam'), pergunta: T('Quatro homens traziam numa maca um amigo que não podia andar. Mas a multidão fechava a porta. O que eles fizeram?'),
        opcoes: [T('Subiram ao telhado para chegar a Jesus'), T('Voltaram para casa'), T('Empurraram todo mundo')], certa: 0, ref: 'Marcos 2:3-4',
        explica: T('As casas tinham uma escada por fora e o telhado plano. Os amigos não desistiram: acharam outro caminho para levar o homem até Jesus.') });
      if (!c.vivo()) return;
      const CO = [2, 3, 4][nv], NT = CO * 2, W = 132 / CO;
      const PLACA = (i) => { const x = 94 + (i % CO) * W, y = 112 + (i / CO | 0) * 38; return '<path d="M' + (x + 1) + ' ' + (y + 2) + ' L' + (x + W - 2) + ' ' + (y + 1) + ' L' + (x + W - 1) + ' ' + (y + 36) + ' L' + (x + 2) + ' ' + (y + 37) + 'Z" fill="' + (i % 2 ? '#c9a36a' : '#d3ae76') + '" ' + K + '/><path d="M' + (x + 7) + ' ' + (y + 10) + ' l9 4 M' + (x + W - 14) + ' ' + (y + 9) + ' l-7 5 M' + (x + W / 2 - 3) + ' ' + (y + 21) + ' l8 -3 M' + (x + 8) + ' ' + (y + 29) + ' l9 -3 M' + (x + W - 9) + ' ' + (y + 30) + ' l-8 -2" stroke="#8a6a34" stroke-width="2" stroke-linecap="round"/>'; };
      const MONTE = (x, y, n) => Array.from({ length: n }, (_, i) => '<path d="M' + (x - 13 + (i % 2) * 5) + ' ' + (y - i * 6) + ' l5 -7 h18 l5 7Z" fill="' + (i % 2 ? '#a87c42' : '#b98c50') + '" ' + K + ' stroke-width="1.8"/>').join('');
      await Painel.tocar(el, { sub: T('Em cima da casa'), ref: 'Marcos 2:4', titulo: T('Abra o telhado'), total: NT,
        texto: T('O telhado era feito de vigas, galhos, palha e barro seco. Toque em cada pedaço para ajudar os amigos a abrir um buraco bem acima de Jesus.'),
        fim: { titulo: T('Lá está Jesus!'), texto: T('Dentro da casa, todos olharam para cima, admirados. A luz do sol entrou pelo buraco.') },
        desenho: (n, feitos) => ({
          fundo: D.ceu('day') + D.sol(286, 26, 13) + D.morros(80, '#bcd3c0', '#a4c08c') + D.mar(84, '#3a8ec0') + '<rect x="90" y="106" width="140" height="90" fill="#6a5a48"/><rect x="90" y="106" width="140" height="90" fill="#fff0b8" opacity="' + (.45 * n / NT) + '"/>' +
            g(122, 200, POVO(1, .84, 'cima')) + g(200, 200, POVO(2, .84, 'cima', true)) + g(160, 212, JESUS(1.24, 'cima')) +
            '<path d="M-5 96 H325 V205 H-5Z M94 112 V188 H226 V112Z" fill-rule="evenodd" fill="#d8b782" ' + K + '/><path d="M-4 96 H324 V103 H-4Z" fill="#e6cda0" ' + K + ' stroke-width="2"/>' + [[14, 116], [70, 124], [246, 118], [296, 190], [14, 192], [252, 194]].map(([x, y]) => '<path d="M' + x + ' ' + y + ' l9 -3" stroke="#a9824e" stroke-width="2.2" stroke-linecap="round"/>').join('') +
            g(30, 150, AMIGO(0, 1.06, 'abertos')) + g(66, 186, AMIGO(1, 1.14, 'segura')) + g(286, 150, AMIGO(2, 1.06, 'abertos', true)) + g(254, 186, AMIGO(3, 1.14, 'segura', true)) + MONTE(22, 190, Math.ceil(n / 2)) + MONTE(296, 190, n / 2 | 0),
          alvos: Array.from({ length: NT }, (_, i) => ({ i, nome: T('Pedaço {n} do telhado', { n: i + 1 }), area: [94 + (i % CO) * W, 112 + (i / CO | 0) * 38, W, 38], svg: PLACA(i) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const ND = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('Com muito cuidado'), ref: 'Marcos 2:4', titulo: T('Baixe a maca com as cordas'), total: ND,
        texto: T('Toque na maca para os quatro amigos soltarem um pouco de corda de cada vez.'),
        fim: { titulo: T('Bem na frente de Jesus'), texto: T('O homem chegou até Jesus porque quatro amigos trabalharam juntos.') },
        desenho: (n) => { const y = 88 + 94 * n / ND; return {
          fundo: DENTRO(true) + g(96, 42, AMIGO(0, .68, 'segura')) + g(74, 42, AMIGO(2, .68, 'segura')) + g(224, 42, AMIGO(1, .68, 'segura', true)) + g(246, 42, AMIGO(3, .68, 'segura', true)) + PLATEIA(n >= ND ? 'segura' : 'baixo') + g(66, 192, JESUS(1.2, n >= ND ? 'abertos' : 'aponta')) +
            CORDA(80, 26, 122, y) + CORDA(102, 26, 124, y) + CORDA(218, 26, 196, y) + CORDA(240, 26, 198, y) + (n >= ND ? MACA(160, y, .94) : ''),
          alvos: [{ i: n, nome: T('A maca'), area: [112, y - 28, 96, 42], svg: MACA(160, y, .94) }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: DENTRO(true) + PLATEIA('baixo') + g(78, 192, JESUS(1.3, 'aponta')) + MACA(168, 186, 1.02),
        sub: T('Jesus viu a fé deles'), pergunta: T('Todos esperavam que Jesus curasse o homem. Mas o que ele disse primeiro?'),
        opcoes: [T('"Filho, os seus pecados estão perdoados"'), T('"Quem vai consertar o telhado?"'), T('"Volte outro dia"')], certa: 0, ref: 'Marcos 2:5',
        explica: T('Jesus cuidou primeiro do que mais importa: o coração. Só depois ele cuidou das pernas.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: DENTRO(true) + g(214, 190, ESCRIBA(0, 1.22, 'segura', true)) + g(262, 192, ESCRIBA(1, 1.22, 'baixo', true)) + '<path d="M196 72 q-2 -14 14 -14 h56 q16 0 14 14 q2 14 -14 14 h-56 q-16 0 -14 -14Z" fill="#fff" ' + K + '/><circle cx="238" cy="94" r="4" fill="#fff" ' + K + ' stroke-width="1.8"/><circle cx="238" cy="104" r="2.6" fill="#fff" ' + K + ' stroke-width="1.6"/><path d="M216 66 q8 -8 12 0 t12 0 t12 0 M216 78 h34" stroke="#22303c" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + g(60, 192, JESUS(1.28, 'baixo')) + MACA(138, 187, .86),
        sub: T('Os escribas pensam'), pergunta: T('Ali estavam sentados alguns escribas, mestres da Lei. Eles não falaram nada, só pensaram. O que foi?'),
        opcoes: [T('"Quem pode perdoar pecados, a não ser Deus?"'), T('"Que casa bonita!"'), T('"Também queremos subir no telhado!"')], certa: 0, ref: 'Marcos 2:6-10',
        explica: T('Jesus sabia o que eles estavam pensando! Ele é o Filho de Deus. Por isso tem poder para perdoar pecados, e ia mostrar isso a todos.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: DENTRO(true) + PLATEIA('segura') + g(84, 192, JESUS(1.32, 'cima')) + MACA(172, 188, 1.02),
        sub: T('A ordem de Jesus'), titulo: T('Monte o que Jesus disse ao homem'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Levante-se,'), T('pegue a sua maca'), T('e vá para casa.')] : [T('Eu digo a você:'), T('levante-se,'), T('pegue a sua maca'), T('e vá'), T('para casa.')] });
      if (!c.vivo()) return;
      const NA = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('Na frente de todos'), ref: 'Marcos 2:12', titulo: T('O homem se levantou!'), total: NA,
        texto: T('Na mesma hora ele ficou de pé e pegou a maca. Toque nele para que ande até a porta.'),
        fim: { titulo: T('Nunca vimos nada igual!'), texto: T('Todos ficaram admirados e deram glória a Deus. Quem entrou carregado saiu carregando a maca!') },
        desenho: (n) => { const x = 118 + 160 * n / NA, h = HOMEM(1.36, 'cima') + ROLO(0, -80, 1.05); return {
          fundo: DENTRO(false, true) + g(24, 172, ESCRIBA(0, 1, 'baixo')) + g(128, 172, POVO(0, 1, 'cima')) + g(164, 170, POVO(1, .96, 'cima')) + g(200, 172, POVO(2, 1, 'cima', true)) + g(236, 170, POVO(5, .94, 'cima', true)) + g(66, 194, JESUS(1.3, 'abertos')) + (n >= NA ? g(x, 197, h) : ''),
          alvos: [{ i: n, nome: T('O homem curado'), area: [x - 28, 108, 56, 90], svg: g(x, 197, h) }] }; } });
      if (!c.vivo()) return;
      const pares = [
        [T('Os quatro amigos'), T('Não desistiram e abriram o telhado'), T('Um bom amigo ajuda a gente a chegar perto de Jesus.'), 'Marcos 2:3-4'],
        [T('Jesus'), T('Perdoou os pecados e curou o homem'), T('Só Jesus pode cuidar de nós por dentro e por fora.'), 'Marcos 2:5-11'],
        [T('O homem da maca'), T('Obedeceu, levantou-se e andou'), T('Ele fez na mesma hora o que Jesus mandou.'), 'Marcos 2:11-12'],
        [T('A multidão'), T('Ficou admirada e louvou a Deus'), T('Eles disseram que nunca tinham visto uma coisa assim.'), 'Marcos 2:12']];
      erros += await Painel.ligar(el, { arte: FORA(false) + g(28, 194, AMIGO(0, 1.08, 'cima')) + g(66, 194, AMIGO(1, 1.08, 'cima')) + g(208, 196, HOMEM(1.3, 'cima')) + ROLO(208, 120, 1) + g(258, 194, AMIGO(2, 1.08, 'cima')) + g(296, 194, AMIGO(3, 1.08, 'cima')) + g(138, 196, JESUS(1.26, 'abertos')),
        sub: T('Naquele dia em Cafarnaum'), titulo: T('Ligue cada um ao que fez'), pares: pares.slice(0, nv === 0 ? 3 : 4) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('quatro-amigos'); Progresso.lugar('Cafarnaum'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: FORA(false) + g(160, 197, HOMEM(1.4, 'cima')) + ROLO(160, 115, 1.1) + g(48, 195, AMIGO(0, 1.16, 'cima')) + g(100, 196, AMIGO(1, 1.18, 'cima')) + g(222, 196, AMIGO(2, 1.18, 'cima')) + g(276, 195, AMIGO(3, 1.16, 'cima')),
        titulo: T('Amigos que levam a Jesus'), texto: T('Os quatro amigos não curaram ninguém. O que eles fizeram foi levar o homem até Jesus. Você também pode orar por um amigo, ajudar e convidar para conhecer Jesus.'),
        verso: T('E Jesus, vendo a fé deles, disse ao paralítico: Filho, perdoados estão os teus pecados.'), ref: 'Marcos 2:5', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
