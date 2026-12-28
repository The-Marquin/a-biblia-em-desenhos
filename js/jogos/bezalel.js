/* Bezalel e as mãos que criam (Êxodo 31:1-11; 35:4–36:7; 37:17-24). Aventura em etapas:
   1. Uma tenda para Deus (25:8). 2. Chamado pelo nome (31:2-3; 35:30-31). 3. Presentes de coração (35:21-29), com Painel.tocar.
   4. As mulheres fiam (35:25-26). 5. A cortina no tear (36:8), com Painel.tocar. 6. O candelabro de ouro (37:17-22), com Painel.tocar.
   7. Bezalel ensina (35:34). 8. O que Deus pôs em Bezalel (35:31), com Painel.montar. 9. Já basta! (36:5-7). 10. A tenda pronta (40:17-33), com Painel.tocar.
   11. Para pensar. 12. Quem foi quem, com Painel.ligar.
   O jogo não pede dinheiro nem doação: conta que cada um trouxe o que quis e que Moisés mandou parar quando havia o bastante.
   Época: o tear do deserto ficava deitado no chão, preso por quatro estacas. Os fios eram tingidos: azul e púrpura vinham de um
   caramujo do mar, e o vermelho, de um inseto pequeno. O candelabro foi feito de uma peça só de ouro batido, com flores de amendoeira. */
Jogos.registrar('bezalel', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const AZUL = '#3a5fb0', ROXO = '#7f3f9a', CARMESIM = '#c03a34', LINHO = '#fbf6e8', OURO = '#e8b93c';
  const MOISES = (s, a, f) => R.veste(D.P(0, 0, { c: '#8a6a4a', b: '#c94f4f', k: 1, h: 3, d: true, u: '#efe3c8', a: a || 'cajado', s, f }), R.LISTRAS + R.barra('#5a4028', '#e8c878'));
  /* os artesãos usam avental de couro */
  const AVENTAL = (c) => '<path d="M-6 -30 H6 L9 -7 H-9Z" fill="' + c + '" ' + F + '/><path d="M-6 -30 L-4 -37 M6 -30 L4 -37" stroke="#22303c" stroke-width="1.600"/><path d="M-5 -17 h10 v6 h-10Z" fill="none" stroke="#22303c" stroke-width="1.200" opacity=".6"/>';
  const BEZALEL = (s, a, f) => R.veste(D.P(0, 0, { c: '#3f7f8a', b: '#5a3a1c', k: 1, h: 1, d: true, a: a || 'baixo', s, f }), R.barra('#24525a', '#f0d9a4') + AVENTAL('#a8703c'));
  const AOLIABE = (s, a, f) => R.veste(D.P(0, 0, { c: '#a8683a', b: '#5a3a1c', k: 2, h: 0, d: true, u: '#efe3c8', a: a || 'baixo', s, f }), R.barra('#6a3d1c', '#f0d9a4') + AVENTAL('#7a5232'));
  const POVO = (i, s, a, f, o) => R.galileu(i, s, a, f, o);
  const MENINA = { u: 0, v: 0, m: true, h: 1 };
  const DESERTO = (ceu, tendas) => D.ceu(ceu || 'day') + (ceu ? '' : D.sol(286, 26, 12)) + E.montanhas(100, '#b8694c') + D.deserto(118) + (tendas === false ? '' : E.tenda(28, 140, .62) + E.tenda(92, 132, .44, '#7a5a42') + E.tenda(230, 132, .44) + E.tenda(294, 140, .62, '#6e5442')) + '<path d="M18 160 q12 3 24 0 M262 166 q14 3 28 0 M128 188 q14 3 28 0" stroke="#c99a5c" stroke-width="1.800" fill="none"/>';
  /* a oficina debaixo de um toldo, com as montanhas atrás */
  const OFICINA = D.ceu('day') + E.montanhas(104, '#b8694c') + D.deserto(120) + E.tenda(160, 136, .46) + E.tenda(218, 134, .36, '#7a5a42') + '<path d="M14 196 V38 M306 196 V38" stroke="#22303c" stroke-width="8"/><path d="M14 196 V38 M306 196 V38" stroke="#8a5a32" stroke-width="4.600"/><path d="M-4 40 L22 10 H298 L324 40 Q300 50 276 40 Q250 52 224 41 Q196 52 160 41 Q130 52 100 41 Q72 51 46 40 Q20 50 -4 40Z" fill="#e6d3a8" ' + K + '/><path d="M46 40 L62 10 M100 41 L108 10 M160 41 V10 M224 41 L214 10 M276 40 L260 10" stroke="#a8483a" stroke-width="4"/><path d="M0 150 Q160 142 320 150 V200 H0Z" fill="#d3ab70"/><path d="M0 150 Q160 142 320 150" fill="none" ' + K + '/><path d="M30 176 q14 3 28 0 M250 184 q14 3 28 0" stroke="#b58a50" stroke-width="1.800" fill="none"/>';
  const NOVELO = (x, y, s, c) => g(x, y, s, '<circle r="9" fill="' + c + '" ' + F + '/><path d="M-7 -4 Q0 1 7 -4 M-8 1 Q0 6 8 1 M-3 -8 Q-5 0 -2 8 M4 -8 Q7 0 3 8" stroke="#fff" stroke-width="1.200" fill="none" opacity=".6"/>');
  const FIOS = (x, y, s) => g(x, y, s, NOVELO(-13, -9, 1, AZUL) + NOVELO(13, -9, 1, CARMESIM) + NOVELO(0, -18, 1, ROXO));
  const MADEIRA = (x, y, s) => g(x, y, s, [[-1, -5], [1, -13], [-1, -21]].map(([a, b], i) => '<path d="M' + (a - 26) + ' ' + (b - 4) + ' H' + (a + 22) + ' v9 H' + (a - 26) + 'Z" fill="' + ['#c98a4a', '#b87a3c', '#d39a5a'][i] + '" ' + F + '/><ellipse cx="' + (a + 22) + '" cy="' + (b + .5) + '" rx="3.600" ry="4.600" fill="#f0cf9a" ' + F + '/><path d="M' + (a - 18) + ' ' + b + ' h14 M' + (a + 2) + ' ' + (b + 1) + ' h10" stroke="#8a5628" stroke-width="1.200"/>').join(''));
  const LA = (x, y, s) => g(x, y, s, '<path d="M-22 0 Q-29 -9 -19 -13 Q-17 -24 -6 -20 Q3 -28 11 -19 Q22 -20 21 -10 Q28 -3 20 0Z" fill="#6e5a4a" ' + K + '/><path d="M-13 -6 q3 -5 7 0 M-2 -12 q4 -5 8 0 M6 -4 q4 -5 8 0" stroke="#a8917c" stroke-width="1.800" fill="none"/>');
  const PEDRAS = (x, y, s) => g(x, y, s, '<path d="M-22 -8 H22 L16 3 Q0 7 -16 3Z" fill="#c99a5a" ' + F + '/><path d="M-18 -3 H18" stroke="#8a642c" stroke-width="1.300"/>' + [[-13, -11, '#2f8a5a'], [-4, -13, '#c03a34'], [6, -12, '#3a5fb0'], [14, -11, '#e8b93c'], [1, -19, '#7f3f9a']].map(([a, b, c]) => '<path d="M' + (a - 5) + ' ' + b + ' l3 -5 h5 l3 5 -5.500 6Z" fill="' + c + '" ' + F + '/><path d="M' + (a - 1) + ' ' + (b - 3) + ' h3" stroke="#fff" stroke-width="1.300"/>').join(''));
  const AZEITE = (x, y, s) => E.jarro(x, y, 1.1 * s) + g(x + 15 * s, y - 9 * s, s, '<path d="M-1 6 Q-9 0 -4 -8 Q6 -6 4 4Z" fill="#7d8c3a" ' + F + '/><path d="M2 -7 q4 -6 9 -5" stroke="#5f7548" stroke-width="2" fill="none"/>');
  /* o tear do deserto, deitado no chão, visto de cima; t = quanto do pano já está tecido (0 a 1) */
  const TEAR = (t) => { const h = 100 * t, fx = [AZUL, ROXO, CARMESIM, LINHO]; let p = ''; for (let i = 0; i * 12.500 < h - .1; i++) p += '<rect x="92" y="' + (152 - 12.500 * (i + 1)) + '" width="136" height="12.500" fill="' + fx[i % 4] + '"/><path d="M96 ' + (145.700 - 12.500 * i) + ' H226" stroke="#fff" stroke-width="1.400" stroke-dasharray="3 4" opacity=".55"/>';
    return '<path d="M78 40 V162 M242 40 V162" stroke="#22303c" stroke-width="2"/>' + [...Array(18)].map((_, i) => '<path d="M' + (95 + i * 7.650).toFixed(1) + ' 46 V156" stroke="#f4ead0" stroke-width="2.200"/>').join('') + p + (h ? '<rect x="92" y="' + (152 - h) + '" width="136" height="' + h + '" fill="none" ' + F + '/>' : '') +
      [46, 158].map((y) => '<path d="M70 ' + y + ' H250" stroke="#22303c" stroke-width="10" stroke-linecap="round"/><path d="M70 ' + y + ' H250" stroke="#a8703c" stroke-width="6" stroke-linecap="round"/>').join('') + [[70, 40], [250, 40], [70, 164], [250, 164]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#7a4a24" ' + K + '/><circle cx="' + (x - 1.500) + '" cy="' + (y - 1.500) + '" r="2" fill="#c98a4a"/>').join(''); };
  const LANCADEIRA = (x, y) => '<path d="M' + (x - 22) + ' ' + y + ' q8 -9 22 -9 t22 9 q-8 9 -22 9 t-22 -9Z" fill="#d39a5a" ' + K + '/><path d="M' + (x - 11) + ' ' + y + ' h22" stroke="#7f3f9a" stroke-width="6" stroke-linecap="round"/>';
  const ESTEIRA = '<rect width="320" height="200" fill="#e2bd80"/><path d="M14 26 q14 4 28 0 M270 20 q14 4 28 0 M18 184 q14 4 28 0 M262 186 q14 4 28 0" stroke="#c99a5c" stroke-width="2" fill="none"/><path d="M50 14 H270 V188 H50Z" fill="#c99a5a" ' + K + '/><path d="M50 32 H270 M50 50 H270 M50 68 H270 M50 86 H270 M50 104 H270 M50 122 H270 M50 140 H270 M50 158 H270 M50 176 H270" stroke="#a87a3c" stroke-width="1.300"/>';
  /* o candelabro (menorá), feito de ouro batido; n = pares de braços prontos (0 a 3); luz = chamas acesas */
  const FLOR = (x, y) => '<path d="M' + (x - 5) + ' ' + (y - 5) + ' Q' + x + ' ' + (y + 5) + ' ' + (x + 5) + ' ' + (y - 5) + 'Z" fill="#f7d978" ' + F + '/>';
  const TRACO = (d) => '<path d="' + d + '" fill="none" stroke="#22303c" stroke-width="7.600" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + OURO + '" stroke-width="4.600" stroke-linecap="round"/>';
  const CANDELABRO = (x, y, s, n, luz) => { const bs = [[14, -34], [27, -24], [40, -14]]; let r = '<ellipse cy="1" rx="24" ry="4" opacity=".18"/>' + TRACO('M0 -6 V-70') + '<path d="M-19 0 Q-14 -9 0 -10 Q14 -9 19 0Z" fill="' + OURO + '" ' + K + '/>';
    for (let i = 0; i < n; i++) { const [w, b] = bs[i]; r += TRACO('M-' + w + ' -70 Q-' + w + ' ' + (b - 6) + ' 0 ' + b + ' Q' + w + ' ' + (b - 6) + ' ' + w + ' -70'); }
    [0].concat(bs.slice(0, n).flatMap(([w]) => [-w, w])).forEach((w) => { r += FLOR(w, -70) + (luz ? '<g class="an-pulsa"><circle cx="' + w + '" cy="-83" r="9" fill="#ffe08a" fill-opacity=".45"/></g><path d="M' + w + ' -76 q-5 -6 0 -14 q5 8 0 14Z" fill="#ffb23a" stroke="#c9561a" stroke-width="1"/>' : ''); });
    return g(x, y, s, r + [-20, -34, -48].map((b) => '<circle cy="' + b + '" r="3.600" fill="#f7d978" ' + F + '/>').join('')); };
  const MARTELO = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M0 0 V-34" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M0 0 V-34" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/><path d="M-12 -43 H12 Q15 -38 12 -32 H-12Z" fill="#c98a3a" ' + K + '/></g>';
  const BANCADA = '<ellipse cx="160" cy="193" rx="62" ry="6" opacity=".18"/><path d="M104 194 Q98 170 112 164 H208 Q222 170 216 194Z" fill="#a39a8a" ' + K + '/><path d="M112 164 Q160 156 208 164 Q160 174 112 164Z" fill="#c2b9a4" ' + F + '/>';
  /* cortina pronta, pendurada */
  const CORTINA = (x, y, w, h) => { const fx = [AZUL, ROXO, CARMESIM, LINHO], n = 8; let r = ''; for (let i = 0; i < n; i++) r += '<rect x="' + (x + i * w / n) + '" y="' + y + '" width="' + (w / n + .4) + '" height="' + h + '" fill="' + fx[i % 4] + '"/>'; return r + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" ' + K + '/>'; };
  /* o tabernáculo no meio do acampamento; p = partes prontas: 0 cerca, 1 tenda, 2 cortina da porta, 3 altar, 4 bacia */
  const PARTES = [
    '<path d="M26 156 V126 H294 V156Z" fill="#fbf6e8" ' + K + '/>' + [26, 60, 94, 128, 162, 196, 230, 264, 294].map((x) => '<path d="M' + x + ' 160 V122" stroke="#22303c" stroke-width="5.500"/><path d="M' + x + ' 160 V122" stroke="#c98a3a" stroke-width="3"/><circle cx="' + x + '" cy="121" r="2.600" fill="#d9dee2" ' + F + '/>').join(''),
    '<path d="M104 150 V92 L132 74 H248 L262 92 V150Z" fill="#6e4a3a" ' + K + '/><path d="M104 92 L132 74 H248 L262 92Z" fill="#8f3f34" ' + K + '/><path d="M150 92 V150 M182 92 V150 M214 92 V150 M150 76 L140 90 M190 76 L186 90 M226 76 L232 90" stroke="#4e3226" stroke-width="1.800"/>',
    CORTINA(106, 94, 40, 56) + '<path d="M106 94 V150 M146 94 V150" stroke="#22303c" stroke-width="6"/><path d="M106 94 V150 M146 94 V150" stroke="' + OURO + '" stroke-width="3.400"/>',
    g(56, 186, 1, '<ellipse cy="1" rx="30" ry="4" opacity=".18"/><path d="M-24 0 V-26 H24 V0Z" fill="#c98a3a" ' + K + '/><path d="M-25 -26 v-7 h6 v7 M19 -26 v-7 h6 v7" fill="#e0a850" ' + F + '/><path d="M-20 -4 V-20 H20 V-4Z M-12 -20 V-4 M-4 -20 V-4 M4 -20 V-4 M12 -20 V-4 M-20 -12 H20" fill="none" stroke="#7a4a1c" stroke-width="1.500"/>') + D.fogo(56, 160, .6),
    g(118, 184, 1, '<ellipse cy="1" rx="18" ry="3.500" opacity=".18"/><path d="M-9 0 H9 L4 -13 H-4Z" fill="#c98a3a" ' + K + '/><path d="M-20 -21 Q-16 -9 0 -9 Q16 -9 20 -21Z" fill="#dba04a" ' + K + '/><ellipse cy="-21" rx="20" ry="4.500" fill="#7cc6f2" ' + F + '/>')];
  const TENDA_SANTA = (feitos) => PARTES.map((p, i) => feitos.includes(i) ? p : '').join('');
  const NUVEM = '<g class="an-pulsa"><path d="M150 74 Q132 60 148 48 Q142 28 164 24 Q176 6 198 16 Q220 10 226 30 Q246 38 236 56 Q242 74 218 74Z" fill="#fff" fill-opacity=".92" stroke="#c7d3de" stroke-width="2"/></g>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: DESERTO('gold') + g(160, 196, 1, MOISES(1.85, 'abertos')) + g(46, 194, 1, POVO(1, 1.35, 'segura')) + g(90, 196, 1, POVO(0, 1.4, 'baixo')) + g(232, 196, 1, POVO(2, 1.05, 'cima', true, MENINA)) + g(276, 195, 1, POVO(4, 1.4, 'baixo', true)),
        titulo: T('Bezalel e as mãos que criam'), fala: T('No deserto, o povo de Israel morava em tendas. Deus disse a Moisés que também queria morar no meio deles, numa tenda muito especial. Ela se chamaria tabernáculo. Mas quem saberia fazer tudo aquilo?'), ref: 'Êxodo 25:8', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: OFICINA + E.luz(160, .3) + g(160, 197, 1, BEZALEL(2, 'cima')) + MADEIRA(62, 194, 1.1) + FIOS(262, 194, 1.2),
        sub: T('Chamado pelo nome'), pergunta: T('Deus conhecia um homem que gostava de criar com as mãos. Como Deus o chamou?'),
        opcoes: [T('Pelo nome: Bezalel'), T('De "ei, você aí"'), T('Deus não o conhecia')], certa: 0, ref: 'Êxodo 31:1-3',
        explica: T('Bezalel era da tribo de Judá e neto de Hur. Deus sabia o nome dele e também sabe o seu.') });
      if (!c.vivo()) return;
      const NM = [3, 4, 5][nv], MM = [[T('Fios azuis, roxos e vermelhos'), FIOS], [T('Madeira de acácia'), MADEIRA], [T('Pelo de cabra'), LA], [T('Azeite para as lâmpadas'), AZEITE], [T('Pedras coloridas'), PEDRAS]], mx = (i) => 160 + (i - (NM - 1) / 2) * 62;
      await Painel.tocar(el, { sub: T('Presentes de coração'), ref: 'Êxodo 35:21-29', titulo: T('Receba o que o povo trouxe'), total: NM,
        texto: T('Ninguém foi obrigado. Homens e mulheres trouxeram o que tinham porque queriam ajudar. Toque em cada material.'),
        fim: { titulo: T('Quanta coisa bonita!'), texto: T('Cada um trouxe uma coisa diferente, e tudo foi útil.') },
        desenho: (n, feitos) => ({ fundo: DESERTO() + [[44, 0], [98, 1], [222, 3], [276, 2]].map((p) => g(p[0], 146, 1, POVO(p[1], .86, n >= NM ? 'cima' : 'segura', p[0] > 160))).join('') + g(160, 149, 1, BEZALEL(1.05, n >= NM ? 'cima' : 'abertos')) + feitos.map((i) => '<circle cx="' + mx(i) + '" cy="176" r="27" fill="#fff3b0" opacity=".85"/>' + MM[i][1](mx(i), 188, .95)).join(''),
          alvos: MM.slice(0, NM).map(([nome, f], i) => ({ i, nome, area: [mx(i) - 29, 150, 58, 50], svg: '<ellipse class="an-pulsa" cx="' + mx(i) + '" cy="190" rx="28" ry="8" fill="#ffd54a" opacity=".85"/>' + f(mx(i), 188, .95) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const FIANDO = (x, y, s, i, f) => g(x, y, f ? [-s, s] : s, E.sentado(0, 0, 1, ['', '#8a6a9a', '', '#4f8a8a', '', '#a8486a'][i], POVO(i, 1, 'aponta')) + '<path d="M22 -41 V-14" stroke="#f4ead0" stroke-width="1.800"/><path d="M22 -17 V-1" stroke="#22303c" stroke-width="4.600" stroke-linecap="round"/><path d="M22 -17 V-1" stroke="#a8703c" stroke-width="2.400" stroke-linecap="round"/><ellipse cx="22" cy="-10" rx="5.500" ry="4.500" fill="' + [AZUL, AZUL, ROXO, ROXO, CARMESIM, CARMESIM][i] + '" ' + F + '/>');
      erros += await Painel.escolha(el, { arte: OFICINA + FIANDO(62, 194, 1.5, 1) + FIANDO(150, 196, 1.5, 3) + FIANDO(238, 194, 1.5, 5) + FIOS(290, 196, .9),
        sub: T('Mãos que fiam'), pergunta: T('As mulheres que sabiam fiar também ajudaram. O que elas fizeram com as próprias mãos?'),
        opcoes: [T('Fios azuis, roxos e vermelhos e linho fino'), T('Barcos de madeira'), T('Tijolos de barro')], certa: 0, ref: 'Êxodo 35:25-26',
        explica: T('Elas giravam o fuso, um pauzinho com peso, até a lã virar fio. Era um trabalho de paciência e de muito valor.') });
      if (!c.vivo()) return;
      const NC = [4, 5, 6][nv];
      await Painel.tocar(el, { sub: T('A cortina'), ref: 'Êxodo 36:8', titulo: T('Ajude a tecer a cortina'), total: NC,
        texto: T('No deserto, o tear ficava deitado no chão. Toque na lançadeira para passar o fio de um lado para o outro.'),
        fim: { titulo: T('Que cortina linda!'), texto: T('Azul, roxo, vermelho e linho branco: essas eram as cores do tabernáculo.') },
        desenho: (n) => { const t = Math.round(n / NC * 8) / 8, y = 152 - 100 * t - 9, x = n % 2 ? 210 : 110; return { fundo: ESTEIRA + TEAR(t) + NOVELO(24, 70, 1.300, AZUL) + NOVELO(24, 104, 1.300, ROXO) + NOVELO(296, 70, 1.300, CARMESIM) + NOVELO(296, 104, 1.300, '#f1e8d0'),
          alvos: n >= NC ? [] : [{ i: n, nome: T('A lançadeira'), area: [x - 34, y - 24, 68, 48], svg: '<ellipse class="an-pulsa" cx="' + x + '" cy="' + y + '" rx="33" ry="17" fill="#ffd54a" opacity=".75"/>' + LANCADEIRA(x, y) }] }; } });
      if (!c.vivo()) return;
      const NL = [3, 4, 5][nv], par = (n) => Math.min(3, NL === 3 ? n : NL === 4 ? Math.floor(n * .800) : Math.floor(n * .650));
      await Painel.tocar(el, { sub: T('O candelabro'), ref: 'Êxodo 37:17-22', titulo: T('Ajude a dar forma ao ouro'), total: NL,
        texto: T('Bezalel fez um candelabro de uma peça só, batendo no ouro com cuidado. Toque no martelo e veja os braços aparecerem.'),
        fim: { titulo: T('Sete luzes acesas!'), texto: T('O candelabro tinha seis braços e um pé no meio, com flores de amendoeira.') },
        desenho: (n) => ({ fundo: OFICINA + (n >= NL ? D.raios(160, 96, '#fff', .3) : '') + BANCADA + CANDELABRO(160, 165, 1.120, n >= NL ? 3 : par(n), n >= NL) + (n && n < NL ? '<path d="M210 88 l8 -6 M214 100 h10 M208 76 l5 -9" stroke="#ffb03a" stroke-width="3" stroke-linecap="round"/>' : ''), frente: g(64, 197, 1, BEZALEL(1.7, n >= NL ? 'cima' : 'aponta')),
          alvos: n >= NL ? [] : [{ i: n, nome: T('O martelo'), area: [228, 84, 66, 68], svg: '<circle class="an-pulsa" cx="261" cy="118" r="31" fill="#ffd54a" opacity=".7"/>' + MARTELO(256, 138, n % 2 ? 0 : 22) }] }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: OFICINA + g(54, 196, 1, AOLIABE(1.6, 'segura')) + g(142, 197, 1, BEZALEL(1.75, 'aponta')) + g(212, 196, 1, POVO(2, 1.1, 'segura', true, { d: false, u: 0, h: 1 })) + g(256, 195, 1, POVO(1, 1.35, 'baixo', true)) + CANDELABRO(290, 195, .58, 3),
        sub: T('Aprender e ensinar'), pergunta: T('Bezalel sabia fazer muitas coisas. O que ele e o amigo Aoliabe fizeram com o que sabiam?'),
        opcoes: [T('Ensinaram outras pessoas'), T('Guardaram segredo'), T('Disseram que ninguém mais conseguia')], certa: 0, ref: 'Êxodo 35:34',
        explica: T('Foi Deus quem pôs no coração de Bezalel a vontade de ensinar. Quem reparte o que sabe ganha ajudantes e amigos.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: OFICINA + E.luz(160, .34) + g(160, 197, 1, BEZALEL(1.95, 'cima')) + MADEIRA(56, 195, 1) + PEDRAS(262, 192, 1.1),
        sub: T('De onde vem o dom'), titulo: T('Monte o que Moisés disse'), texto: T('Moisés contou a todos por que Bezalel sabia criar tão bem. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Deus encheu Bezalel'), T('do seu Espírito'), T('e de sabedoria.')] : [T('Deus encheu Bezalel'), T('do seu Espírito,'), T('de sabedoria,'), T('de inteligência'), T('e de conhecimento.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: DESERTO('day') + g(150, 196, 1, MOISES(1.75, 'abertos')) + FIOS(40, 196, 1.1) + FIOS(78, 192, .9) + MADEIRA(262, 196, 1.1) + LA(262, 170, .9) + g(214, 180, 1, BEZALEL(1.4, 'cima', true)) + PEDRAS(104, 192, .75) + g(40, 164, 1, POVO(1, 1, 'segura')) + g(296, 158, 1, POVO(4, .95, 'segura', true)),
        sub: T('Já é o bastante!'), pergunta: T('Todas as manhãs o povo trazia mais coisas. Quando já havia o suficiente, o que Moisés mandou avisar?'),
        opcoes: [T('Podem parar, não precisa trazer mais!'), T('Tragam o dobro!'), T('Quem não trouxer vai embora!')], certa: 0, ref: 'Êxodo 36:5-7',
        explica: T('Moisés foi honesto: pegou só o que era preciso para a obra. E o povo tinha dado com alegria, sem ninguém obrigar.') });
      if (!c.vivo()) return;
      const NP = [3, 4, 5][nv], NO = [T('A cerca de linho'), T('A tenda'), T('A cortina da porta'), T('O altar de bronze'), T('A bacia de água')], ord = [0, 1, 2, 3, 4].slice(0, NP), PXY = [[160, 142], [190, 112], [126, 122], [56, 166], [118, 172]];
      await Painel.tocar(el, { sub: T('A tenda pronta'), ref: 'Êxodo 40:17-33', titulo: T('Ajude a montar o tabernáculo'), total: NP,
        texto: T('Cada pessoa fez a sua parte, e tudo se encaixou. Toque na luz para colocar a próxima peça.'),
        fim: { titulo: T('Deus está no meio do seu povo!'), texto: T('A nuvem cobriu a tenda, e a glória do Senhor encheu o tabernáculo.') },
        desenho: (n) => ({ fundo: D.ceu(n >= NP ? 'gold' : 'day') + E.montanhas(100, '#b8694c') + D.deserto(118) + (n >= NP ? NUVEM : '') + TENDA_SANTA(n >= NP ? [0, 1, 2, 3, 4] : ord.slice(0, n)), frente: g(222, 197, 1, BEZALEL(1.15, n >= NP ? 'cima' : 'abertos', true)) + g(256, 196, 1, AOLIABE(1.1, n >= NP ? 'cima' : 'baixo', true)) + g(290, 197, 1, POVO(1, 1.05, n >= NP ? 'cima' : 'baixo', true)),
          alvos: n >= NP ? [] : [{ i: n, nome: NO[n], area: [PXY[n][0] - 28, PXY[n][1] - 28, 56, 56], svg: '<circle class="an-pulsa" cx="' + PXY[n][0] + '" cy="' + PXY[n][1] + '" r="24" fill="#ffd54a" opacity=".8"/><path d="M' + (PXY[n][0] - 9) + ' ' + PXY[n][1] + ' h18 M' + PXY[n][0] + ' ' + (PXY[n][1] - 9) + ' v18" stroke="#22303c" stroke-width="4" stroke-linecap="round"/>' }] }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(112, '#c9d8a0', '#a8c47c') + D.arvore(286, 150, 1.2) + '<path d="M70 164 H232 L244 178 H58Z" fill="#a8743c" ' + K + '/><path d="M78 178 V198 M224 178 V198" stroke="#22303c" stroke-width="8"/><path d="M78 178 V197 M224 178 V197" stroke="#8a5a32" stroke-width="4.400"/><path d="M118 161 L126 146 H176 L184 161Z" fill="#fffaf0" ' + F + '/><path d="M136 156 l5 -5 h16 l5 5Z M142 151 l8 -6 8 6" fill="#8ec5e8" stroke="#22303c" stroke-width="1.200"/>' + [[196, AZUL], [203, CARMESIM], [210, '#e8b93c']].map(([x, k]) => '<path d="M' + x + ' 166 l4 -15" stroke="#22303c" stroke-width="5.500" stroke-linecap="round"/><path d="M' + x + ' 166 l4 -15" stroke="' + k + '" stroke-width="3" stroke-linecap="round"/>').join('') + g(38, 197, 1, POVO(2, 1.25, 'segura', false, { d: false, u: 0, h: 1 })) + g(264, 197, 1, POVO(1, 1.2, 'baixo', true, MENINA)),
        sub: T('Para pensar'), pergunta: T('Você desenha bem, e um colega está com dificuldade. O que combina com esta história?'),
        opcoes: [T('Ajudar com paciência e ensinar o que sabe'), T('Dizer que o desenho dele é feio'), T('Esconder os lápis')], certa: 0, ref: '1 Pedro 4:10',
        explica: T('Desenhar, cantar, cozinhar, consertar, cuidar: Deus dá dons diferentes, e todos servem para fazer o bem.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Bezalel'), T('Criou com ouro, madeira e pedra'), T('Deus o encheu do seu Espírito para fazer trabalhos bonitos.'), 'Êxodo 35:30-33'],
        [T('Aoliabe'), T('Ajudou e ensinou junto com ele'), T('Ele era da tribo de Dã e sabia tecer e bordar com fios coloridos.'), 'Êxodo 38:23'],
        [T('As mulheres'), T('Fiaram os fios coloridos'), T('Elas usaram o que sabiam fazer com as mãos.'), 'Êxodo 35:25'],
        [T('Moisés'), T('Avisou que já bastava'), T('Havia material de sobra para toda a obra.'), 'Êxodo 36:6-7']];
      erros += await Painel.ligar(el, { arte: OFICINA + CANDELABRO(160, 194, 1.1, 3, true) + g(76, 197, 1, BEZALEL(1.75, 'segura')) + g(246, 197, 1, AOLIABE(1.7, 'segura', true)),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('bezalel'); Progresso.personagem('moises'); Progresso.lugar('Monte Sinai'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('gold') + E.montanhas(100, '#b8694c') + D.deserto(118) + NUVEM + TENDA_SANTA([0, 1, 2, 3, 4]) + g(206, 197, 1, BEZALEL(1.35, 'cima')) + g(248, 196, 1, AOLIABE(1.3, 'cima', true)) + g(290, 197, 1, POVO(1, 1.25, 'cima', true)),
        titulo: T('As suas mãos também podem criar'), texto: T('Deus deu a Bezalel o dom de criar, e ele usou esse dom para servir e ensinar. Que dom Deus deu a você?'),
        verso: T('Tudo o que vocês fizerem, façam de coração, como para o Senhor.'), ref: 'Colossenses 3:23', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
