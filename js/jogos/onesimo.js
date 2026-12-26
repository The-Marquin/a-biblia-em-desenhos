/* Onésimo volta para casa (Filemom; Colossenses 3:11-13; 4:7-9). Aventura em etapas:
   1. Na casa de Filemom, em Colossos (Fm 1:2, 16). 2. Feitos à imagem de Deus (Gênesis 1:27). 3. A viagem, com Painel.tocar.
   4. O encontro com Paulo (1:9-10). 5. O nome de Onésimo (1:11). 6. Preparar a carta (1:19), com Painel.tocar.
   7. O pedido de Paulo (1:16), com Painel.montar. 8. "Ponha na minha conta" (1:18-19). 9. O caminho de volta (Cl 4:7-9).
   10. As lâmpadas da igreja na casa (1:2), com Painel.tocar. 11. O que Paulo esperava (1:21). 12. A carta chega ao fim.
   13. Para pensar. 14. Cada um na história.
   Época: por volta do ano 60. Cartas eram escritas em papiro, com cálamo e tinta, enroladas, amarradas e seladas; a igreja se reunia nas casas.
   Cuidado: a escravidão é chamada de injusta, sem castigos nem correntes em Onésimo. A Bíblia não diz por que ele se separou de Filemom,
   o caminho que ele fez, nem como foi o encontro; o jogo avisa isso. O lugar da prisão de Paulo é tratado como provável (Roma). */
Jogos.registrar('onesimo', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  /* manto comprido, preso num ombro, usado nas cidades gregas e romanas */
  const MANTO = (c) => '<path d="M-7.500 -37 Q0 -34 6 -37.500 L-1 -18 Q8 -12 12 -3 L-12 -3 L-10 -22Z" fill="' + c + '" ' + F + '/><path d="M-4 -33 Q-6 -18 -8 -6 M0 -28 Q-2 -16 1 -6" stroke="#22303c" stroke-width="1" opacity=".4" fill="none"/>';
  const ONES = (s, a, f) => R.veste(D.P(0, 0, { c: '#c79a5e', b: '#6a4420', k: 2, h: 0, a: a || 'baixo', s, f }), '<path d="M-11.900 -8 H11.900" stroke="#8a5f2c" stroke-width="2"/>');
  const PAULO = (s, a, f) => R.veste(D.P(0, 0, { c: '#4f7f8f', b: '#d9b97a', k: 1, h: '#c4beb2', d: true, a: a || 'baixo', s, f }), R.barra('#2f5562', '#e8d8b0'));
  const FILEMOM = (s, a, f) => R.veste(D.P(0, 0, { c: '#f1e8d2', b: '#a8432f', k: 1, h: 1, d: true, a: a || 'baixo', s, f }), MANTO('#a8553c'));
  const APIA = (s, a, f) => R.veste(D.P(0, 0, { c: '#7a9a8a', b: '#e0c48a', k: 1, h: 0, m: 1, v: '#efe0c0', a: a || 'baixo', s, f }), MANTO('#4f7a6a'));
  const ARQUIPO = (s, a, f) => R.veste(D.P(0, 0, { c: '#efe3c6', b: '#3f6a8a', k: 1, h: 2, a: a || 'baixo', s, f }), MANTO('#5a86ad'));
  const TIQUICO = (s, a, f) => R.veste(D.P(0, 0, { c: '#8a9a5a', b: '#4f3a22', k: 1, h: 1, d: true, a: a || 'baixo', s, f }), R.barra('#55642f', '#efe3b8'));
  const IRMAO = (i, s, a, f) => R.galileu(i, s, a, f);
  const ROLO = (x, y, s, rot) => g(x, y, s, '<g transform="rotate(' + (rot || 0) + ')"><path d="M-15 -5 H15 V5 H-15Z" fill="#f3e3b4" ' + F + '/><ellipse cx="-15" rx="2.500" ry="5" fill="#d9c48a" ' + F + '/><ellipse cx="15" rx="2.500" ry="5" fill="#d9c48a" ' + F + '/><path d="M0 -5 V5" stroke="#8a5a32" stroke-width="2"/><circle r="3.400" fill="#c8402f" ' + F + ' stroke-width="1"/></g>');
  /* a casa em Colossos: pátio com colunas, parede pintada até o meio, telhas e vasos; ao fundo, os montes da Frígia */
  const CASA = (noite) => D.ceu(noite ? 'dusk' : 'day') + '<path d="M96 104 L130 62 L152 82 L186 48 L226 104Z" fill="' + (noite ? '#6d6a92' : '#b3b9a4') + '" ' + F + '/><path d="M186 48 L176 60 L186 66 L196 62Z M130 62 L124 71 L132 74 L137 69Z" fill="#fff" opacity=".85"/><path d="M92 112 Q160 94 230 110 V146 H92Z" fill="' + (noite ? '#5f7a5c' : '#a8c07c') + '"/>' +
    '<path d="M0 34 H100 V142 H0Z M220 34 H320 V142 H220Z" fill="' + (noite ? '#dcc49a' : '#f6ead0') + '" ' + K + '/><path d="M0 104 H100 V142 H0Z M220 104 H320 V142 H220Z" fill="' + (noite ? '#9a4a38' : '#b5583f') + '"/><path d="M0 104 H100 M220 104 H320 M0 110 H100 M220 110 H320" stroke="#e8c060" stroke-width="2"/><path d="M34 142 V72 Q50 58 66 72 V142Z M254 142 V72 Q270 58 286 72 V142Z" fill="#5b3f2c" ' + K + '/>' +
    '<path d="M-6 36 L4 14 H104 L112 36Z M208 36 L216 14 H316 L326 36Z" fill="#c8693f" ' + K + '/><path d="M10 16 L4 35 M26 16 L22 35 M42 16 L40 35 M58 16 L58 35 M74 16 L76 35 M90 16 L94 35 M230 16 L226 35 M246 16 L244 35 M262 16 L262 35 M278 16 L280 35 M294 16 L298 35 M310 16 L316 35" stroke="#8f4426" stroke-width="1.800"/>' +
    [100, 220].map((x) => R.colunata(x, 46, 146, 6)).join('') + '<path d="M0 142 H320 V200 H0Z" fill="' + (noite ? '#b39a74' : '#dcc9a0') + '"/><path d="M0 142 H320" ' + K + '/><path d="M0 160 H320 M0 180 H320 M52 142 L40 160 M124 142 L118 160 M196 142 L202 160 M268 142 L280 160 M84 160 L72 180 M160 160 V180 M238 160 L250 180" stroke="' + (noite ? '#93794f' : '#bda878') + '" stroke-width="1.500"/>' + g(130, 144, .7, '<path d="M-10 0 L-13 -16 H13 L10 0Z" fill="#c9774a" ' + K + '/>' + D.arbusto(0, -14, .7)) + g(192, 144, .7, '<path d="M-10 0 L-13 -16 H13 L10 0Z" fill="#c9774a" ' + K + '/>' + D.arbusto(0, -14, .7));
  /* a casa alugada onde Paulo ficou preso, com um soldado de guarda (Atos 28:16, 30) */
  const QUARTO = () => '<rect width="320" height="200" fill="#e9d6ae"/><path d="M0 0 H320 V12 H0Z" fill="#8a5a32"/><path d="M0 12 H320" ' + K + '/><path d="M30 0 V12 M90 0 V12 M150 0 V12 M210 0 V12 M270 0 V12" stroke="#5e3b1d" stroke-width="3"/><path d="M36 38 l18 0 M210 34 l20 0 M250 60 l16 0 M24 96 l16 0 M196 92 l18 0" stroke="#c9b080" stroke-width="2"/><path d="M96 86 V46 Q122 26 148 46 V86Z" fill="#9fd6f0" ' + K + '/><path d="M97 85 V72 Q122 62 147 72 V85Z" fill="#c9b48a"/>' + E.casa(102, 84, 14, 14, '#e6cd9c', '') + E.casa(124, 84, 16, 20, '#d9bd88') + '<path d="M109 36 V86 M122 31 V86 M135 36 V86" stroke="#4e4a48" stroke-width="2.600"/><path d="M90 86 H154 V92 H90Z" fill="#c9a66a" ' + K + '/><path d="M0 148 H320 V200 H0Z" fill="#b99a6a"/><path d="M0 148 H320" ' + K + '/><path d="M0 168 H320 M60 148 L48 168 M140 148 L136 168 M220 148 L226 168 M290 148 L304 168" stroke="#98794c" stroke-width="1.500"/>';
  const MESA = (x, y, s) => g(x, y, s, '<path d="M-30 -22 L-34 0 M30 -22 L34 0" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M-30 -22 L-34 0 M30 -22 L34 0" stroke="#8a5230" stroke-width="3.600" stroke-linecap="round"/><path d="M-40 -28 H40 V-21 H-40Z" fill="#a8683c" ' + K + '/><path d="M-22 -30 L-26 -28 H16 L18 -33 H-18Z" fill="#f3e3b4" ' + F + '/><path d="M-15 -31 h24" stroke="#6a5a3a" stroke-width="1.200"/><path d="M24 -28 v-7 h9 v7Z" fill="#3a4250" ' + F + '/><path d="M29 -34 L36 -50" stroke="#22303c" stroke-width="3"/><path d="M29 -34 L36 -50" stroke="#c9a64a" stroke-width="1.500"/>');
  /* corrente leve no pulso de Paulo, ligada à parede */
  const CORRENTE = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + ' Q' + (x1 + x2) / 2 + ' ' + (Math.max(y1, y2) + 24) + ' ' + x2 + ' ' + y2 + '" stroke="#22303c" stroke-width="4.400" fill="none"/><path d="M' + x1 + ' ' + y1 + ' Q' + (x1 + x2) / 2 + ' ' + (Math.max(y1, y2) + 24) + ' ' + x2 + ' ' + y2 + '" stroke="#b9c2ca" stroke-width="2.200" stroke-dasharray="4 2.500" fill="none"/>';
  const PRESO = (x, y, s, a) => CORRENTE(x - 10 * s, y - 16 * s, 10, 120) + g(x, y, s, PAULO(1, a || 'baixo'));
  const ESTRADA = D.ceu('dawn') + D.sol(262, 44, 14) + E.montanhas(112, '#b7a894') + '<path d="M0 116 Q160 100 320 116 V200 H0Z" fill="#b6c48a"/><path d="M0 116 Q160 100 320 116" ' + K + ' fill="none"/><path d="M196 108 Q170 128 214 146 T320 200 H60 Q112 160 150 136 Q170 120 186 108Z" fill="#dccba4" ' + F + '/><path d="M170 134 l18 2 M150 152 l26 4 M200 158 l26 6 M130 176 l32 4 M200 184 l38 4" stroke="#b9a474" stroke-width="2"/>' + E.casa(214, 108, 16, 12, '#e6cd9c') + E.casa(234, 109, 18, 16, '#f1dcae') + D.arvore(36, 150, 1) + D.arvore(292, 142, .8) + D.arbusto(22, 180, .9);

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CASA() + g(88, 196, 1, ONES(1.8, 'segura')) + g(88, 153, 1, E.jarro(0, 10, .95)) + g(210, 195, 1, FILEMOM(1.7, 'baixo', true)) + g(262, 194, 1, APIA(1.6, 'baixo', true)),
        titulo: T('Onésimo volta para casa'), fala: T('Onésimo vivia na cidade de Colossos, na casa de um homem chamado Filemom. Mas ele não era livre: era escravo. Naquele tempo, muita gente era obrigada a trabalhar e tratada como se tivesse dono. Isso era muito injusto.'), ref: 'Filemom 1:16', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const RODA = [['#c06a7a', 0, 1, 1], ['#5a86ad', 2, 0, 0], ['#e0a03a', 1, 2, 0], ['#5f9a4a', 2, 0, 1], ['#7a5a9a', 0, 3, 0]];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.sol(280, 34, 14) + D.nuvem(60, 34, .8) + D.morros(118, '#c9d8a0', '#a8c47c') + D.raios(160, 70, '#fff', .3) + RODA.map((p, i) => g(48 + i * 56, 194 - i % 2 * 5, 1, D.P(0, 0, { c: p[0], b: '#f2e3b8', k: p[1], h: p[2], m: p[3], a: i % 2 ? 'cima' : 'abertos', s: 1.5 }))).join(''),
        sub: T('Todos têm o mesmo valor'), pergunta: T('Por que ninguém pode ser dono de outra pessoa?'),
        opcoes: [T('Porque Deus criou todas as pessoas à sua imagem'), T('Porque dá muito trabalho'), T('Porque a casa era pequena')], certa: 0, ref: 'Gênesis 1:27',
        explica: T('Cada pessoa é preciosa para Deus. Ninguém é uma coisa para ser comprada ou vendida.') });
      if (!c.vivo()) return;
      const NV = [3, 4, 5][nv], ROTA = [[210, 100], [186, 142], [140, 156], [92, 134], [58, 74]], IDX = [[0, 2, 4], [0, 1, 3, 4], [0, 1, 2, 3, 4]][nv];
      const TERRA = 'fill="#e3d3a0" stroke="#22303c" stroke-width="1.8" stroke-linejoin="round"';
      const MAPA = '<rect width="320" height="200" fill="#7dbbd6"/><g class="jg-onda"><path d="M24 116 q7 -4 14 0 t14 0 M112 104 q7 -4 14 0 M112 178 q7 -4 14 0 t14 0 M222 168 q7 -4 14 0 t14 0 M20 174 q7 -4 14 0" stroke="#d8eefa" stroke-width="2" fill="none"/></g>' +
        '<path d="M-4 -4 H124 L116 18 Q128 44 142 62 L166 84 L176 108 L166 124 L152 118 L140 96 Q124 76 110 52 L96 30 L74 22 Q58 26 66 42 L88 72 L112 98 L104 104 L98 122 L86 128 L88 108 L64 88 L42 62 L30 34 L-4 26Z" ' + TERRA + '/><path d="M124 -4 H324 V24 L262 30 L226 40 L206 58 L190 52 L176 62 L184 78 L172 84 L142 62 Q128 44 116 18Z" ' + TERRA + '/><path d="M206 66 L226 48 L262 38 L324 32 V152 L290 138 L262 146 L236 134 L214 122 L204 104 L212 88Z" ' + TERRA + '/><path d="M54 138 L84 134 L80 154 L58 148Z M170 168 Q188 160 212 168 Q190 176 170 168Z M290 160 L312 154 L302 168Z M26 78 L36 74 L38 98 L28 100Z" ' + TERRA + '/><path d="M-4 184 Q80 172 140 190 T324 182 V204 H-4Z" ' + TERRA + '/>' +
        '<path d="M250 96 L262 80 L274 96Z M282 74 L292 60 L302 74Z M148 48 L156 36 L164 48Z M50 50 L58 40 L66 50Z" fill="#c4ae78" ' + F + ' stroke-width="1"/>' + E.casa(254, 116, 17, 14, '#f1dcae') + E.casa(273, 117, 14, 18, '#e6cd9c') + g(48, 62, .55, E.casa(-16, 0, 18, 20, '#f6ead0') + E.casa(4, 0, 22, 30, '#e6cd9c')) + '<path d="M262 120 Q232 112 210 100 Q192 112 186 142 Q168 158 140 156 Q108 154 92 134 Q64 118 58 74" fill="none" stroke="#8a4a2c" stroke-width="3.200" stroke-dasharray="3 8" stroke-linecap="round"/>';
      const BARCO = (x, y) => g(x, y, .72, '<path d="M0 -6 V-44" stroke="#7a4a24" stroke-width="3.400"/><path d="M-17 -40 H17 Q22 -24 15 -14 H-15 Q-8 -26 -17 -40Z" fill="#fbf3dc" ' + K + '/><path d="M-30 -8 Q-26 8 0 8 Q26 8 34 -14 Q16 -4 -30 -8Z" fill="#a8683c" ' + K + '/><path d="M-22 0 Q0 5 24 -2" stroke="#6f4120" stroke-width="1.800" fill="none"/>');
      await Painel.tocar(el, { sub: T('Uma viagem comprida'), ref: 'Filemom 1:15', titulo: T('Siga o caminho de Onésimo'), total: NV,
        texto: T('Um dia, Onésimo se separou de Filemom. A Bíblia não conta como nem por quê. Ele foi parar muito longe, talvez em Roma. Toque em cada parada.'),
        fim: { titulo: T('Que lugar enorme!'), texto: T('Longe de tudo o que conhecia, Onésimo encontrou alguém que ia mudar a vida dele.') },
        desenho: (n) => { const p = n ? ROTA[IDX[n - 1]] : [262, 122], q = ROTA[IDX[n]], mar = n > 0 && n < NV; return { fundo: MAPA, frente: mar ? BARCO(p[0] + (n === 1 ? -6 : 4), p[1] + 4) : g(p[0] + (n >= NV ? 21 : 6), p[1] + (n >= NV ? 11 : 16), 1, ONES(n >= NV ? .6 : .8, 'baixo', true)),
          alvos: n >= NV ? [] : [{ i: n, nome: T('Parada {n}', { n: n + 1 }), area: [q[0] - 25, q[1] - 25, 50, 50], svg: '<circle class="an-pulsa" cx="' + q[0] + '" cy="' + q[1] + '" r="20" fill="#ffd54a" opacity=".8"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="11" fill="#b5463a" ' + K + '/><text x="' + q[0] + '" y="' + (q[1] + 5) + '" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="14" fill="#fff">' + (n + 1) + '</text>' }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: QUARTO() + g(288, 190, 1, R.romano({ k: 1, h: 0, s: 1.4, f: true })) + PRESO(88, 195, 1.8, 'abertos') + g(188, 195, 1, ONES(1.7, 'segura', true)),
        sub: T('Um amigo na prisão'), pergunta: T('Onésimo conheceu Paulo, que estava preso por falar de Jesus. Ali, ele também passou a crer em Jesus. Como Paulo o chamava?'),
        opcoes: [T('"Meu filho"'), T('"Meu empregado"'), T('"Aquele estranho"')], certa: 0, ref: 'Filemom 1:10',
        explica: T('Paulo já estava velhinho. Ele ensinou Onésimo e o amava como um pai ama o filho.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: QUARTO() + PRESO(76, 195, 1.7, 'segura') + MESA(168, 194, 1.25) + g(258, 195, 1, ONES(1.75, 'segura', true)) + g(258, 156, 1, '<path d="M-17 6 H17 L13 -7 H-13Z" fill="#c9974a" ' + K + '/><path d="M-11 -7 Q-11 -17 0 -17 Q11 -17 11 -7Z" fill="#d9a560" ' + F + '/>'),
        sub: T('Um nome bonito'), pergunta: T('Onésimo ajudava Paulo na prisão. O que quer dizer o nome "Onésimo"?'),
        opcoes: [T('Útil, que ajuda'), T('Muito alto'), T('Filho do rei')], certa: 0, ref: 'Filemom 1:11',
        explica: T('Paulo brincou com o nome: antes Onésimo parecia inútil para Filemom, mas agora era muito útil para os dois! E ele era amado mesmo quando não estava ajudando.') });
      if (!c.vivo()) return;
      const PECAS = [
        [T('O papiro'), '<path d="M-19 0 Q-23 -4 -19 -8 H15 V-28 Q19 -32 23 -28 Q19 -24 19 -20 V-4 Q19 0 15 0Z" fill="#f3e3b4" ' + K + '/><path d="M-19 -8 V-28 H15" fill="#f7ebc6" ' + K + '/><path d="M-19 -8 H15 V-28 H-19Z" fill="#f7ebc6"/><path d="M-15 -23 H11 M-15 -17 H11 M-15 -12 H11" stroke="#d9c48a" stroke-width="1.500"/>'],
        [T('O cálamo, a caneta de junco'), '<path d="M-15 -2 L15 -34" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M-15 -2 L15 -34" stroke="#c9a64a" stroke-width="3.800" stroke-linecap="round"/><path d="M-19 3 L-16 -7 L-10 -1Z" fill="#6a4a20" ' + F + '/><path d="M-3 -18 l4 4 M6 -28 l4 4" stroke="#8a6a24" stroke-width="1.500"/>'],
        [T('O tinteiro'), '<path d="M-14 0 V-17 Q-14 -21 -8 -21 H8 Q14 -21 14 -17 V0Z" fill="#b5673a" ' + K + '/><ellipse cy="-21" rx="9" ry="3.500" fill="#22303c"/><path d="M-14 -9 H14" stroke="#f0dfae" stroke-width="2"/>'],
        [T('O cordão'), '<path d="M-18 -9 Q-17 -22 0 -21 Q17 -20 16 -9 Q14 1 0 0 Q-14 0 -11 -10 Q-8 -16 1 -15 Q10 -14 8 -8 M16 -9 Q22 -6 24 -14" fill="none" stroke="#22303c" stroke-width="5.500" stroke-linecap="round"/><path d="M-18 -9 Q-17 -22 0 -21 Q17 -20 16 -9 Q14 1 0 0 Q-14 0 -11 -10 Q-8 -16 1 -15 Q10 -14 8 -8 M16 -9 Q22 -6 24 -14" fill="none" stroke="#c98d4a" stroke-width="3" stroke-linecap="round"/>'],
        [T('O selo'), '<path d="M-7 -14 V-29 Q0 -36 7 -29 V-14Z" fill="#a8683c" ' + K + '/><path d="M-11 -14 H11 V-9 H-11Z" fill="#d9b45a" ' + F + '/><path d="M-13 0 Q-16 -7 -6 -7 Q0 -9 7 -7 Q16 -7 13 0 Q0 4 -13 0Z" fill="#c8402f" ' + F + '/>']];
      const NP = [3, 4, 5][nv], PX = (i) => 160 + (i - (NP - 1) / 2) * 60;
      await Painel.tocar(el, { sub: T('Uma carta muito importante'), ref: 'Filemom 1:19', titulo: T('Prepare a carta de Paulo'), total: NP,
        texto: T('Paulo resolveu escrever para Filemom, que era amigo dele. Toque em cada coisa que ele vai usar.'),
        fim: { titulo: T('A carta está pronta!'), texto: T('Essa carta está na Bíblia até hoje. É o livro de Filemom, um dos menores de todos.') },
        desenho: (n, feitos) => ({ fundo: '<g transform="translate(0 -46)">' + QUARTO() + PRESO(96, 194, 1.6, n >= NP ? 'cima' : 'segura') + g(218, 194, 1, ONES(1.5, n >= NP ? 'cima' : 'baixo', true)) + '</g><path d="M0 132 H320 V200 H0Z" fill="#a8683c"/><path d="M0 132 H320" ' + K + '/><path d="M0 140 H320 M0 192 H320" stroke="#7f4a26" stroke-width="1.600"/>' +
            (n >= NP ? ROLO(160, 166, 2.500, -6) : feitos.map((i) => g(PX(i), 182, 1, PECAS[i][1]) + '<path d="M' + (PX(i) + 20) + ' 146 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z" fill="#fff6c4" ' + F + ' stroke-width="1"/>').join('')),
          alvos: PECAS.slice(0, NP).map((p, i) => ({ i, nome: p[0], area: [PX(i) - 28, 142, 56, 50], svg: '<ellipse class="an-pulsa" cx="' + PX(i) + '" cy="180" rx="27" ry="10" fill="#ffd54a" opacity=".9"/>' + g(PX(i), 182, 1, p[1]) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: QUARTO() + PRESO(76, 195, 1.7, 'aponta') + MESA(170, 194, 1.25) + g(262, 195, 1, ONES(1.7, 'cima', true)),
        sub: T('O pedido de Paulo'), titulo: T('Monte o que ele escreveu'), texto: T('Paulo pediu, com amor, uma coisa que quase ninguém pedia naquele tempo. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Receba Onésimo'), T('não mais como escravo,'), T('mas como um irmão amado.')] : [T('Receba Onésimo de volta'), T('para sempre,'), T('não mais como escravo,'), T('mas como um irmão amado.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: QUARTO() + PRESO(104, 195, 1.85, 'abertos') + g(226, 196, 1.9, '<path d="M-34 0 Q-38 -3 -34 -7 V-62 Q-38 -66 -34 -69 H30 Q35 -66 30 -62 V-7 Q35 -3 30 0Z" fill="#f7ebc6" ' + K + ' stroke-width="1.500"/><path d="M-26 -56 H22 M-26 -48 H18 M-26 -40 H22" stroke="#a8966a" stroke-width="2"/><path d="M-26 -28 Q-18 -36 -14 -27 T-2 -28 T10 -27 T22 -30" stroke="#2f5562" stroke-width="2.400" fill="none"/>' + g(14, -12, .5, '<path d="M0 12 C-22 -3 -14 -17 -5 -15 Q-1 -14 0 -9 Q1 -14 5 -15 C14 -17 22 -3 0 12Z" fill="#d9483a" ' + K + '/>')),
        sub: T('Com a própria mão'), pergunta: T('E se Onésimo tivesse causado algum prejuízo a Filemom? O que Paulo escreveu?'),
        opcoes: [T('"Ponha na minha conta. Eu pagarei."'), T('"Ele que se vire."'), T('"Mande prendê-lo."')], certa: 0, ref: 'Filemom 1:18-19',
        explica: T('Paulo quis pagar por um amigo. Isso lembra Jesus: ele pagou pelos nossos pecados na cruz, sem dever nada.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ESTRADA + g(134, 194, 1, ONES(1.8, 'segura')) + ROLO(134, 153, .85, -8) + g(206, 193, 1, TIQUICO(1.7, 'cajado')),
        sub: T('O caminho de volta'), pergunta: T('Voltar dava medo, e era preciso coragem. Mas Onésimo não foi sozinho. Quem viajou com ele?'),
        opcoes: [T('Tíquico, amigo de Paulo'), T('O rei Davi'), T('Um exército inteiro')], certa: 0, ref: 'Colossenses 4:7-9',
        explica: T('Tíquico levava também a carta aos Colossenses. Nela, Paulo chama Onésimo de irmão fiel e amado.') });
      if (!c.vivo()) return;
      const NL = [3, 4, 5][nv], LX = (i) => 160 + (i - (NL - 1) / 2) * 60;
      const PE = (x) => '<path d="M' + x + ' 196 V160 M' + (x - 10) + ' 198 H' + (x + 10) + '" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M' + x + ' 196 V160 M' + (x - 10) + ' 198 H' + (x + 10) + '" stroke="#c9a24a" stroke-width="3" stroke-linecap="round"/><path d="M' + (x - 14) + ' 158 H' + (x + 14) + ' l-5 5 H' + (x - 9) + 'Z" fill="#d9b45a" ' + F + '/>';
      const APAGADA = (x) => g(x - 3, 153, 1, '<path d="M-10 -2 Q-10 5 0 5 Q9 5 10 0 L16 -4 L12 -6 Q0 -4 -10 -2Z" fill="#c9774a" ' + F + '/>');
      await Painel.tocar(el, { sub: T('A igreja na casa de Filemom'), ref: 'Filemom 1:2', titulo: T('Acenda as lâmpadas'), total: NL,
        texto: T('Os primeiros cristãos se reuniam nas casas. Em Colossos, uma igreja se reunia na casa de Filemom. Toque em cada lâmpada para receber todo mundo.'),
        fim: { titulo: T('Que casa acolhedora!'), texto: T('Já dá para ouvir passos na rua. Alguém está chegando com uma carta na mão.') },
        desenho: (n, feitos) => ({ fundo: '<g transform="translate(0 -30)">' + CASA(true) + [[44, 3], [92, 0], [226, 4], [276, 5]].map(([x, i]) => g(x, 176, 1, IRMAO(i, 1.05, n >= NL ? 'cima' : 'baixo'))).join('') + g(140, 178, 1, FILEMOM(1.15, n >= NL ? 'abertos' : 'baixo')) + g(180, 178, 1, APIA(1.1, 'segura')) + '</g><path d="M0 168 H320 V200 H0Z" fill="#b39a74"/><path d="M0 182 H320" stroke="#93794f" stroke-width="1.500"/><rect width="320" height="200" fill="#241c44" opacity="' + (.34 * (1 - n / NL)).toFixed(2) + '"/>' + (n ? '<rect width="320" height="200" fill="#ffc46a" opacity="' + (.12 * n / NL).toFixed(2) + '"/>' : '') + feitos.map((i) => PE(LX(i)) + R.lampada(LX(i) - 3, 153, 1)).join(''),
          alvos: Array.from({ length: NL }, (_, i) => ({ i, nome: T('Lâmpada {n}', { n: i + 1 }), area: [LX(i) - 27, 134, 54, 64], svg: '<circle class="an-pulsa" cx="' + LX(i) + '" cy="154" r="22" fill="#ffd54a" opacity=".6"/>' + PE(LX(i)) + APAGADA(LX(i)) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CASA() + g(92, 195, 1, FILEMOM(1.8, 'segura')) + '<path d="M72 146 H112 V172 H72Z" fill="#f7ebc6" ' + K + '/><path d="M78 153 H106 M78 159 H102 M78 165 H106" stroke="#a8966a" stroke-width="1.800"/>' + g(38, 193, 1, APIA(1.6, 'baixo')) + g(206, 195, 1, ONES(1.75, 'segura', true)) + g(262, 193, 1, TIQUICO(1.65, 'cajado', true)),
        sub: T('Filemom lê a carta'), pergunta: T('Paulo podia mandar, mas preferiu pedir por amor. O que ele tinha certeza de que Filemom faria?'),
        opcoes: [T('Ainda mais do que ele pediu'), T('Rasgaria a carta'), T('Fingiria que não leu')], certa: 0, ref: 'Filemom 1:21',
        explica: T('Paulo também avisou: "Prepare um quarto para mim!" Ele queria visitar os amigos.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CASA() + D.raios(160, 90, '#fff', .25) + R.abraco(160, 195, 1.75, ONES(1), FILEMOM(1), '#c79a5e', '#f1e8d2', '#8d5a3a', '#c98d62') + g(46, 194, 1, TIQUICO(1.5, 'cima')) + g(262, 193, 1, APIA(1.55, 'cima', true)) + g(300, 193, 1, ARQUIPO(1.45, 'abertos', true)),
        sub: T('Irmãos'), titulo: T('Podemos imaginar o encontro'), fala: T('A Bíblia não conta como foi esse encontro, e o desenho só imagina. Mas a carta foi guardada com carinho até hoje. Para quem está em Jesus, não existe mais escravo nem livre: todos são irmãos.'), ref: 'Colossenses 3:11' });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.sol(286, 34, 13) + D.morros(116, '#c9d8a0', '#a8c47c') + D.arvore(28, 154, 1.2) + '<path d="M196 146 V84 H304 V146Z" fill="#f1dcae" ' + K + '/><path d="M188 86 L250 56 L312 86Z" fill="#c8693f" ' + K + '/><path d="M238 146 V112 H262 V146Z" fill="#7a4a24" ' + F + '/><path d="M206 98 H226 V116 H206Z M274 98 H294 V116 H274Z" fill="#9fd6f0" ' + F + '/>' + g(104, 196, 1, D.P(0, 0, { c: '#5f9a4a', b: '#3f6434', k: 1, h: 1, a: 'segura', s: 1.65 })) + g(178, 196, 1, D.P(0, 0, { c: '#c06a7a', b: '#8a4252', m: 1, k: 2, h: 0, a: 'abertos', s: 1.65, f: true })) + '<circle cx="234" cy="186" r="10" fill="#ffc83a" ' + K + '/><path d="M225 183 q9 7 18 0 M234 176 v20" stroke="#c94f4f" stroke-width="2" fill="none"/>',
        sub: T('Para pensar'), pergunta: T('Um amigo errou com você, pediu desculpas de verdade e quer voltar a brincar. O que combina com esta história?'),
        opcoes: [T('Perdoar e recebê-lo de novo com carinho'), T('Lembrar o erro dele todos os dias'), T('Combinar com os outros para deixá-lo sozinho')], certa: 0, ref: 'Colossenses 3:13',
        explica: T('Perdoar faz bem para os dois. Mas, se alguém machuca ou assusta você, conte logo a um adulto de confiança.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Onésimo'), T('Voltou como irmão amado'), T('O nome dele quer dizer "útil".'), 'Filemom 1:16'],
        [T('Paulo'), T('Escreveu a carta na prisão'), T('Ele se ofereceu para pagar a conta.'), 'Filemom 1:9'],
        [T('Filemom'), T('Recebia a igreja em casa'), T('Ele morava em Colossos e era amigo de Paulo.'), 'Filemom 1:2'],
        [T('Tíquico'), T('Foi o companheiro de viagem'), T('Ele levou notícias de Paulo.'), 'Colossenses 4:7']];
      erros += await Painel.ligar(el, { arte: CASA() + g(52, 195, 1, ONES(1.6, 'baixo')) + g(124, 195, 1, PAULO(1.65, 'abertos')) + g(200, 195, 1, FILEMOM(1.6, 'baixo', true)) + g(272, 194, 1, TIQUICO(1.6, 'cajado', true)),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('onesimo'); Progresso.personagem('paulo'); Progresso.lugar('Colossos'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CASA() + D.raios(160, 80, '#fff', .3) + g(160, 196, 1, ONES(1.8, 'cima')) + g(88, 195, 1, FILEMOM(1.7, 'abertos')) + g(232, 195, 1, APIA(1.65, 'abertos', true)) + g(34, 193, 1, TIQUICO(1.5, 'cima')) + g(290, 193, 1, ARQUIPO(1.5, 'cima', true)),
        titulo: T('Na família de Deus, somos irmãos'), texto: T('Onésimo saiu como escravo e voltou como irmão. Jesus pagou a nossa conta e abre a porta da casa de Deus para todos. Quem você pode receber com carinho hoje?'),
        verso: T('Receba-o não mais como escravo, mas como um irmão amado.'), ref: 'Filemom 1:16', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
