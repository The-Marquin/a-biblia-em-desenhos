/* Timóteo, a mãe e a avó (Atos 16:1-5; 1 Timóteo 4:12; 2 Timóteo 1:3-7; 3:14-15). Aventura em etapas:
   1. Uma casa em Listra (At 16:1; 2Tm 1:5). 2. Desde pequeno (2Tm 3:15). 3. Os rolos da avó, com Painel.tocar. 4. De quem veio o exemplo (2Tm 1:5).
   5. Falavam bem dele (At 16:2). 6. O convite de Paulo (At 16:3). 7. A viagem (At 16:4-12), com Painel.tocar.
   8. Jovem, mas exemplo (1Tm 4:12), com Painel.montar. 9. Cinco luzes (1Tm 4:12), com Painel.tocar. 10. Sem espírito de medo (2Tm 1:7).
   11. Saudade (2Tm 1:4). 12. Para pensar. 13. Quem foi quem, com Painel.ligar.
   A Bíblia não conta quais histórias a mãe e a avó ensinaram: o jogo diz que imaginamos. Também não esquece quem não tem mãe ou avó por perto.
   Época: por volta dos anos 48 a 65. Listra ficava no planalto da Licaônia, na Ásia Menor: casas de pedra e barro, campos de trigo e montes.
   As Escrituras eram rolos, guardados em jarros ou caixas. */
Jogos.registrar('timoteo', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const TIMO = (s, a, f) => R.veste(D.P(0, 0, { c: '#3f8f8a', b: '#f0dca8', k: 1, h: 0, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#1f5a58', '#f0dca8'));
  const EUNICE = (s, a, f) => R.veste(D.P(0, 0, { c: '#c0703c', b: '#f3e0b0', k: 1, h: 0, m: 1, v: '#f1e2bc', a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#7c3f1c', '#f3e0b0'));
  const LOIDE = (s, a, f) => R.veste(D.P(0, 0, { c: '#7a5f96', b: '#d9c49a', k: 1, h: '#cfc9be', m: 1, v: '#d8cde0', a: a || 'baixo', s, f }), R.xale('#a88fc0', '#efe4f4') + R.barra('#4d3a64', '#e4d4ee') + '<path d="M-9.300 -46 Q-10 -57 0 -57.300 Q10 -57 9.300 -46 Q8 -52 0 -53 Q-8 -52 -9.300 -46Z" fill="#dedad2" ' + F + ' stroke-width="1.100"/><path d="M-5.500 -53.500 Q0 -56 5.500 -53.500" stroke="#a8a297" stroke-width=".9" fill="none"/>');
  const PAULO = (s, a, f, v) => R.veste(D.P(0, 0, { c: '#4f7f8f', b: '#d9b97a', k: 1, h: v ? '#c4beb2' : 1, d: true, a: a || 'baixo', s, f }), R.barra('#2f5562', '#e8d8b0'));
  const SILAS = (s, a, f) => R.veste(D.P(0, 0, { c: '#a8683a', b: '#5a3a1c', k: 2, h: 0, d: true, u: '#efe3c8', a: a || 'baixo', s, f }), R.barra('#6a3d1c', '#e8d3a0'));
  const POVO = (i, s, a, f) => R.galileu(i, s, a, f);
  const ROLINHO = (x, y, s, c) => g(x, y, s, '<path d="M-16 -6 H16 V6 H-16Z" fill="#f3e3b4" ' + F + '/><ellipse cx="-16" rx="3" ry="6" fill="#d9c48a" ' + F + '/><ellipse cx="16" rx="3" ry="6" fill="#e8d8a0" ' + F + '/><path d="M0 -6 V6" stroke="' + (c || '#a8432f') + '" stroke-width="3"/>');
  /* rolo aberto nas mãos */
  const ABERTO = (x, y, s) => g(x, y, s, '<path d="M-20 -9 H20 V9 H-20Z" fill="#f7ebc6" ' + F + '/><path d="M-23 -12 h6 V12 h-6Z M17 -12 h6 V12 h-6Z" fill="#c9a66a" ' + F + '/><path d="M-12 -4 H12 M-12 0 H9 M-12 4 H12" stroke="#8a7444" stroke-width="1.400"/>');
  /* sala simples: parede de barro, janela, nicho com rolos num jarro, esteira */
  const SALA = (noite) => '<rect width="320" height="200" fill="' + (noite ? '#c9a874' : '#ecd6a6') + '"/><path d="M0 12 H320" stroke="#22303c" stroke-width="16"/><path d="M0 12 H320" stroke="#8a5f38" stroke-width="11"/>' + [30, 95, 160, 225, 290].map((x) => '<circle cx="' + x + '" cy="24" r="5.500" fill="#7a4f2c" ' + F + '/>').join('') + R.janela(36, 44, 34, 44, noite ? '#2f3a66' : '#a9dcf2', noite ? '<circle cx="54" cy="66" r="2" fill="#fff"/><circle cx="46" cy="76" r="1.500" fill="#fff"/><circle cx="62" cy="78" r="1.500" fill="#fff"/>' : '<path d="M37 87 V76 Q52 68 69 78 V87Z" fill="#a5b86c"/>') +
    '<path d="M238 90 V56 Q262 38 286 56 V90Z" fill="#b8925c" ' + K + '/>' + g(262, 90, 1, '<path d="M-6 -20 L-10 -36 M0 -20 V-40 M6 -20 L10 -35" stroke="#22303c" stroke-width="9" stroke-linecap="round"/><path d="M-6 -20 L-10 -36 M0 -20 V-40 M6 -20 L10 -35" stroke="#f3e3b4" stroke-width="5.500" stroke-linecap="round"/><path d="M-14 -20 H14 L10 0 H-10Z" fill="#c9774a" ' + F + '/>') + '<path d="M112 70 H200 V76 H112Z" fill="#8a5a32" ' + F + '/>' + E.jarro(128, 70, .7) + E.jarro(150, 70, .6, '#b5654a') + R.lampada(182, 64, .9) + '<path d="M94 108 h20 M190 110 h22 M20 114 h18 M292 112 h18" stroke="#c2a468" stroke-width="2"/><path d="M0 144 H320 V200 H0Z" fill="' + (noite ? '#a5824e' : '#c49c64') + '"/><path d="M0 144 H320" ' + K + '/><path d="M40 176 Q160 160 280 176 L296 196 H24Z" fill="#b5563f" ' + F + '/><path d="M48 180 Q160 166 272 180 M38 190 Q160 176 284 190" stroke="#e8c060" stroke-width="2" fill="none"/>';
  /* Listra: planalto com trigo, casas de pedra e montes altos */
  const LISTRA = (ceu) => D.ceu(ceu || 'day') + D.nuvem(230, 28, .8) + '<path d="M-4 108 L42 58 L78 82 L126 44 L172 84 L214 60 L262 92 L324 66 V120 H-4Z" fill="#a89cae" ' + K + '/><path d="M126 44 L114 62 L126 66 L136 58Z M42 58 L34 68 L44 72 L52 64Z M214 60 L206 70 L216 74 L224 66Z" fill="#fff" ' + F + ' stroke-width="1"/><path d="M0 108 Q80 98 160 106 T320 104 V150 H0Z" fill="#dcc26c" ' + K + '/><path d="M16 118 v10 M30 116 v10 M44 118 v10 M58 116 v10 M120 116 v10 M134 118 v10 M148 116 v10 M162 118 v10 M176 116 v10" stroke="#a88a34" stroke-width="2.400" stroke-linecap="round"/>' + E.casa(212, 146, 50, 46, '#d9c8a4', '#4f7a8a') + E.casa(262, 150, 62, 62, '#c9b48c') + E.casa(-10, 148, 48, 50, '#d3c09a') + '<path d="M0 144 Q160 136 320 144 V200 H0Z" fill="#c9b880" ' + K + '/><path d="M30 166 h24 M96 158 h20 M150 176 h28 M230 164 h24 M280 184 h22 M60 188 h26" stroke="#a8955c" stroke-width="2"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: LISTRA() + g(92, 196, 1, LOIDE(1.7, 'abertos')) + g(160, 197, 1, TIMO(1.15, 'cima')) + g(222, 196, 1, EUNICE(1.75, 'abertos', true)),
        titulo: T('Timóteo, a mãe e a avó'), fala: T('Na cidade de Listra morava um menino chamado Timóteo. A mãe dele se chamava Eunice, e a avó, Loide. As duas amavam muito a Deus, e a casa delas era cheia de histórias!'), ref: '2 Timóteo 1:5', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA() + g(80, 194, 1, E.sentado(0, 0, 1.6, '#7a5f96', LOIDE(1, 'segura'))) + ABERTO(80, 158, 1) + g(160, 196, 1, E.sentado(0, 0, 1.05, '#3f8f8a', TIMO(1, 'abertos'))) + g(240, 194, 1, E.sentado(0, 0, 1.6, '#c0703c', EUNICE(1, 'aponta'), true)),
        sub: T('Desde pequeno'), pergunta: T('O que Timóteo aprendeu desde criança?'),
        opcoes: [T('As Sagradas Escrituras'), T('A lutar com espada'), T('A esconder comida')], certa: 0, ref: '2 Timóteo 3:15',
        explica: T('As Escrituras são a Palavra de Deus. Naquele tempo, elas eram escritas à mão, em rolos.') });
      if (!c.vivo()) return;
      const NR = [3, 4, 5][nv], RX = (i) => 160 + (i - (NR - 1) / 2) * 61;
      const HIST = [
        [T('A arca de Noé'), '<path d="M-26 6 Q0 20 26 6 L22 18 Q0 26 -22 18Z" fill="#a8683c" ' + F + '/><path d="M-13 7 V-5 H13 V9Z" fill="#d9a560" ' + F + '/><path d="M-16 -5 L0 -14 L16 -5Z" fill="#8a4a2c" ' + F + '/><path d="M-30 -4 A30 26 0 0 1 30 -4" stroke="#e8504a" stroke-width="3" fill="none"/><path d="M-26 -4 A26 22 0 0 1 26 -4" stroke="#ffc83a" stroke-width="3" fill="none"/>'],
        [T('Davi e a harpa'), '<path d="M-13 18 Q-20 -10 6 -20 Q8 -8 18 -8 L16 18Z" fill="none" stroke="#22303c" stroke-width="7" stroke-linejoin="round"/><path d="M-13 18 Q-20 -10 6 -20 Q8 -8 18 -8 L16 18Z" fill="none" stroke="#d9a93a" stroke-width="4" stroke-linejoin="round"/><path d="M-7 16 V-8 M-1 16 V-13 M5 16 V-14 M11 16 V-6" stroke="#8a6a2a" stroke-width="1.500"/>'],
        [T('O mar que se abriu'), '<path d="M-30 20 V-14 Q-18 -22 -10 -6 Q-8 8 -12 20Z M30 20 V-14 Q18 -22 10 -6 Q8 8 12 20Z" fill="#4f9fc0" ' + F + '/><path d="M-12 20 L-4 -8 H4 L12 20Z" fill="#e3cf9a" ' + F + '/><path d="M-26 -4 q5 -4 9 0 M17 -4 q5 -4 9 0 M-26 8 q5 -4 9 0 M17 8 q5 -4 9 0" stroke="#d9efe8" stroke-width="2" fill="none"/>'],
        [T('As estrelas de Abraão'), '<path d="M-30 -20 H30 V20 H-30Z" fill="#2f3a66"/>' + [[-18, -8, 6], [2, -12, 5], [20, -4, 6], [-6, 4, 4]].map(([x, y, r]) => '<path d="M' + x + ' ' + (y - r) + ' l' + r * .3 + ' ' + r * .7 + ' ' + r * .7 + ' ' + r * .3 + ' ' + -r * .7 + ' ' + r * .3 + ' ' + -r * .3 + ' ' + r * .7 + ' ' + -r * .3 + ' ' + -r * .7 + ' ' + -r * .7 + ' ' + -r * .3 + ' ' + r * .7 + ' ' + -r * .3 + 'Z" fill="#ffe08a"/>').join('') + '<path d="M-6 20 L6 4 L18 20Z" fill="#8a7a62" ' + F + '/>'],
        [T('Jonas e o peixe'), '<path d="M-24 4 Q-14 -16 8 -12 Q22 -8 24 2 L32 -8 V14 L24 6 Q14 18 -6 16 Q-22 14 -24 4Z" fill="#5a86ad" ' + F + '/><circle cx="-13" cy="-1" r="2" fill="#22303c"/><path d="M-22 7 Q-14 12 -6 8" stroke="#22303c" stroke-width="1.800" fill="none"/><path d="M0 -14 q-4 -8 -8 -8 M0 -14 q4 -8 8 -8" stroke="#4f9fc0" stroke-width="2.600" fill="none"/>']];
      const CORES = ['#a8432f', '#3f6a8a', '#5f8a3a', '#7a5a9a', '#c98a2f'];
      await Painel.tocar(el, { sub: T('Hora da história'), ref: '2 Timóteo 3:15', titulo: T('Abra os rolos com a vovó Loide'), total: NR,
        texto: T('Quais histórias elas contavam? A Bíblia não diz, mas podemos imaginar. Toque em cada rolo para abrir.'),
        fim: { titulo: T('Conta mais uma, vovó!'), texto: T('Todas essas histórias já estavam nas Escrituras quando Timóteo era criança.') },
        desenho: (n, feitos) => ({ fundo: '<g transform="translate(0 -34)">' + SALA(true) + g(76, 188, 1, E.sentado(0, 0, 1.4, '#7a5f96', LOIDE(1, 'abertos'))) + g(160, 190, 1, E.sentado(0, 0, 1, '#3f8f8a', TIMO(1, n ? 'cima' : 'segura'))) + g(244, 188, 1, E.sentado(0, 0, 1.4, '#c0703c', EUNICE(1, 'segura'), true)) + '</g><path d="M0 156 H320 V200 H0Z" fill="#a5824e"/>' + feitos.map((i) => '<path d="M' + (RX(i) - 29) + ' 144 h58 v50 h-58Z" fill="#f7ebc6" ' + K + '/><path d="M' + (RX(i) - 31) + ' 140 h62 v6 h-62Z M' + (RX(i) - 31) + ' 192 h62 v6 h-62Z" fill="#c9a66a" ' + F + '/>' + g(RX(i), 169, .8, HIST[i][1])).join(''),
          alvos: HIST.slice(0, NR).map((p, i) => ({ i, nome: T('Rolo {n}', { n: i + 1 }), area: [RX(i) - 28, 148, 56, 48], svg: '<ellipse class="an-pulsa" cx="' + RX(i) + '" cy="180" rx="28" ry="13" fill="#ffd54a" opacity=".9"/>' + ROLINHO(RX(i), 174, 1.300, CORES[i]) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA() + g(80, 196, 1, LOIDE(1.75, 'ora')) + g(160, 197, 1, TIMO(1.2, 'ora')) + g(238, 196, 1, EUNICE(1.75, 'ora', true)),
        sub: T('Um bom exemplo'), pergunta: T('Paulo escreveu que a fé de Timóteo era sincera. Em quem essa fé apareceu primeiro?'),
        opcoes: [T('Na avó Loide e na mãe Eunice'), T('No governador da cidade'), T('Em um soldado')], certa: 0, ref: '2 Timóteo 1:5',
        explica: T('Timóteo não via só palavras. Ele via a avó e a mãe confiarem em Deus todos os dias.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: LISTRA() + g(44, 193, 1, POVO(1, 1.45, 'aponta')) + g(94, 194, 1, POVO(0, 1.5, 'abertos')) + g(172, 197, 1, TIMO(1.75, 'segura')) + g(172, 156, 1, '<path d="M-18 5 H18 L14 -8 H-14Z" fill="#c9974a" ' + K + '/><path d="M-12 -8 Q-12 -18 0 -18 Q12 -18 12 -8Z" fill="#d9a05a" ' + F + '/>') + g(252, 194, 1, POVO(4, 1.5, 'cima', true)) + g(296, 193, 1, POVO(3, 1.4, 'baixo', true)),
        sub: T('Timóteo cresceu'), pergunta: T('Timóteo virou um jovem discípulo de Jesus. O que os irmãos de Listra e de Icônio diziam sobre ele?'),
        opcoes: [T('Falavam bem dele'), T('Diziam que ele mentia'), T('Nem sabiam o nome dele')], certa: 0, ref: 'Atos 16:2',
        explica: T('O que Timóteo aprendeu em casa aparecia no jeito como ele tratava as pessoas.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: LISTRA('dawn') + g(46, 194, 1, LOIDE(1.5, 'segura')) + g(96, 195, 1, EUNICE(1.55, 'segura')) + g(156, 197, 1, TIMO(1.7, 'abertos')) + g(228, 197, 1, PAULO(1.75, 'aponta', true)) + g(284, 194, 1, SILAS(1.55, 'cajado', true)),
        sub: T('Um convite'), pergunta: T('Paulo e Silas passaram por Listra e conheceram Timóteo. O que Paulo quis?'),
        opcoes: [T('Que Timóteo viajasse com ele para falar de Jesus'), T('Que Timóteo carregasse tudo sozinho'), T('Que Timóteo se escondesse')], certa: 0, ref: 'Atos 16:3',
        explica: T('Timóteo tinha a mãe e a avó, e agora ganhou também um professor. Paulo o chamava de "filho amado".') });
      if (!c.vivo()) return;
      /* da Licaônia (leste) até a Macedônia (oeste) */
      const NV = [3, 4, 5][nv], ROTA = [[232, 130], [192, 104], [152, 84], [110, 66], [66, 50]], IDX = [[0, 2, 4], [0, 1, 3, 4], [0, 1, 2, 3, 4]][nv];
      const MAPA = '<rect width="320" height="200" fill="#7dbbd6"/><path d="M-4 -4 H146 L138 26 L116 44 L98 40 L92 52 L106 70 L90 66 L84 78 L74 62 L58 66 L66 88 L50 84 L36 108 L46 134 L28 128 L22 160 L-4 150Z" fill="#e3d3a0" ' + K + '/><path d="M164 -4 H324 V168 Q300 176 280 166 Q262 182 238 170 Q220 178 206 166 L176 172 L184 154 L160 148 L172 132 L150 122 L162 106 L142 94 L144 76 L172 66 L176 40 L160 20Z" fill="#e3d3a0" ' + K + '/><path d="M112 78 q8 -8 16 0 q-6 8 -16 0Z M96 112 q12 -8 20 2 q-10 8 -20 -2Z M116 146 q10 -8 18 0 q-8 8 -18 0Z M78 170 q14 -8 26 2 q-14 8 -26 -2Z" fill="#e3d3a0" ' + F + '/><g class="jg-onda"><path d="M60 122 q8 -4 16 0 t16 0 M60 188 q8 -4 16 0 M140 188 q8 -4 16 0 t16 0" stroke="#d8eefa" stroke-width="2.200" fill="none"/></g><path d="M212 74 L230 46 L248 74Z M240 68 L256 44 L272 68Z M286 112 L300 88 L314 112Z M14 40 L28 16 L42 40Z M196 156 L208 138 L220 156Z" fill="#c4ae78" ' + F + '/>' + E.casa(266, 156, 18, 18, '#d9c8a4') + E.casa(285, 158, 16, 24, '#c9b48c') + E.casa(44, 36, 16, 16, '#f1dcae') + E.casa(62, 34, 16, 22, '#e6cd9c') + '<path d="M264 146 Q248 140 232 130 Q212 116 192 104 Q172 90 152 84 Q130 78 110 66 Q88 56 66 50" fill="none" stroke="#8a4a2c" stroke-width="3.400" stroke-dasharray="3 8" stroke-linecap="round"/>';
      await Painel.tocar(el, { sub: T('O pé na estrada'), ref: 'Atos 16:4-12', titulo: T('Viaje com Timóteo'), total: NV,
        texto: T('Eles passaram por muitas cidades, atravessaram o mar e chegaram a Filipos, na Macedônia. Toque em cada parada do caminho.'),
        fim: { titulo: T('Que viagem!'), texto: T('Em cada cidade, as igrejas ficavam mais firmes na fé, e mais gente conhecia Jesus.') },
        desenho: (n) => { const p = n ? ROTA[IDX[n - 1]] : [262, 150], q = ROTA[IDX[n]]; return { fundo: MAPA, frente: n >= NV ? g(p[0] - 26, p[1] + 34, 1, PAULO(.8, 'cima')) + g(p[0] + 4, p[1] + 36, 1, TIMO(.85, 'cima')) + g(p[0] + 34, p[1] + 34, 1, SILAS(.8, 'cima', true)) : g(p[0] + 8, p[1] + 28, 1, TIMO(.9, 'cajado', true)),
          alvos: n >= NV ? [] : [{ i: n, nome: T('Parada {n}', { n: n + 1 }), area: [q[0] - 25, q[1] - 25, 50, 50], svg: '<circle class="an-pulsa" cx="' + q[0] + '" cy="' + q[1] + '" r="20" fill="#ffd54a" opacity=".85"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="11" fill="#b5463a" ' + K + '/><text x="' + q[0] + '" y="' + (q[1] + 5) + '" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="14" fill="#fff">' + (n + 1) + '</text>' }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: SALA() + g(96, 196, 1, TIMO(1.85, 'segura')) + ABERTO(96, 150, 1.15) + E.balao(222, 88, 66, 50, '<rect x="-70" y="-60" width="140" height="120" fill="#f1dfb8"/>' + g(0, 46, 1, PAULO(1.35, 'aponta', false, true)), 116, 108),
        sub: T('Jovem, mas exemplo'), titulo: T('Monte o conselho de Paulo'), texto: T('Mais tarde, Timóteo cuidou da igreja de Éfeso, e Paulo mandou uma carta para animá-lo. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Ninguém despreze você'), T('por ser jovem.'), T('Seja um exemplo!')] : [T('Ninguém despreze você'), T('por ser jovem.'), T('Seja um exemplo'), T('para os que creem.')] });
      if (!c.vivo()) return;
      const LUZ = [
        [T('No que fala'), '<path d="M-15 -10 Q-15 -18 -7 -18 H7 Q15 -18 15 -10 V0 Q15 7 7 7 H-2 L-10 15 V7 Q-15 6 -15 0Z" fill="#fff" ' + K + '/><path d="M-8 -9 H8 M-8 -2 H4" stroke="#3f8f8a" stroke-width="2.600" stroke-linecap="round"/>'],
        [T('No que faz'), '<path d="M-14 12 V-4 q0 -4 3.500 -4 q3 0 3 4 V-13 q0 -4 3.500 -4 q3.500 0 3.500 4 V-14 q0 -4 3.500 -4 q3.500 0 3.500 4 V-9 q0 -4 3.500 -4 q3.500 0 3.500 4 V6 Q14 16 2 16 H-6 Q-12 16 -14 12Z" fill="#d9a47c" ' + K + '/>'],
        [T('No amor'), '<path d="M0 16 C-26 -2 -18 -18 -8 -17 Q-2 -16 0 -9 Q2 -16 8 -17 C18 -18 26 -2 0 16Z" fill="#d9483a" ' + K + '/>'],
        [T('Na fé'), '<path d="M-16 -13 Q-8 -17 0 -12 Q8 -17 16 -13 V11 Q8 7 0 12 Q-8 7 -16 11Z" fill="#fffaf0" ' + K + '/><path d="M0 -12 V12" ' + K + '/><path d="M8 -9 V5 M4 -5 H12" stroke="#c98a2f" stroke-width="2.600"/>'],
        [T('No coração limpo'), '<path d="M0 -20 Q15 -1 13 6 A13 13 0 0 1 -13 6 Q-15 -1 0 -20Z" fill="#8fd0ea" ' + K + '/><path d="M-6 5 q1 6 7 6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>']];
      await Painel.tocar(el, { sub: T('Cinco jeitos de ser exemplo'), ref: '1 Timóteo 4:12', titulo: T('Acenda as cinco luzes'), total: 5,
        texto: T('Paulo contou em que Timóteo podia ser exemplo, mesmo sendo jovem. Toque em cada figura.'),
        fim: { titulo: T('Você também pode!'), texto: T('Ninguém é pequeno demais para mostrar o amor de Jesus: falando, ajudando, amando, confiando e fazendo o que é certo.') },
        desenho: (n, feitos) => ({ fundo: LISTRA(n >= 5 ? 'gold' : 'dusk') + g(160, 146, 1, TIMO(1.8, n >= 5 ? 'cima' : 'abertos')) + feitos.map((i) => '<circle cx="' + (38 + i * 61) + '" cy="172" r="28" fill="#fff3b0" opacity=".55"/><circle cx="' + (38 + i * 61) + '" cy="172" r="23" fill="#ffe08a" ' + K + '/>' + g(38 + i * 61, 173, .82, LUZ[i][1])).join(''),
          alvos: LUZ.map((p, i) => ({ i, nome: p[0], area: [10 + i * 61, 145, 56, 54], svg: '<circle class="an-pulsa" cx="' + (38 + i * 61) + '" cy="172" r="27" fill="#ffd54a" opacity=".55"/><circle cx="' + (38 + i * 61) + '" cy="172" r="22" fill="#b9b3a6" ' + K + '/><g opacity=".5">' + g(38 + i * 61, 173, .8, p[1]) + '</g>' })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA(true) + g(160, 197, 1, TIMO(1.9, 'ora')) + E.luz(160, .22) + g(74, 192, 1, POVO(1, 1.35, 'segura')) + g(250, 192, 1, POVO(0, 1.4, 'segura', true)),
        sub: T('Coragem!'), pergunta: T('Às vezes, Timóteo podia sentir medo. Paulo lembrou que Deus não nos dá um espírito de medo. O que Deus nos dá?'),
        opcoes: [T('Força, amor e equilíbrio'), T('Muita pressa'), T('Um escudo de ouro')], certa: 0, ref: '2 Timóteo 1:7',
        explica: T('Sentir medo não é errado. Você pode contar para Deus e para alguém em quem confia, e não precisa enfrentar tudo sozinho.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA() + g(92, 196, 1, PAULO(1.8, 'segura', false, true)) + ABERTO(92, 152, 1.1) + E.balao(222, 86, 64, 50, '<rect x="-70" y="-60" width="140" height="120" fill="#cfe8f4"/><path d="M-70 26 Q0 16 70 26 V60 H-70Z" fill="#c9b880" ' + F + '/>' + g(0, 44, 1, TIMO(1.35, 'cima')), 116, 108),
        sub: T('Saudade'), pergunta: T('Já velhinho e preso, Paulo escreveu outra vez a Timóteo. O que ele contou?'),
        opcoes: [T('Que orava por ele e queria muito vê-lo'), T('Que tinha se esquecido dele'), T('Que não queria mais cartas')], certa: 0, ref: '2 Timóteo 1:3-4',
        explica: T('Paulo se lembrava de Timóteo noite e dia. Orar por alguém também é um jeito de ficar perto.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.sol(286, 32, 13) + D.morros(114, '#c9d8a0', '#a8c47c') + D.arvore(34, 152, 1.2) + '<path d="M0 164 Q160 154 320 164 V200 H0Z" fill="#a9c96c" ' + F + '/>' + g(118, 197, 1, D.P(0, 0, { c: '#7a86a0', b: '#4a546e', k: 1, h: '#cfc9be', m: 1, a: 'segura', s: 1.7 })) + '<path d="M102 150 L118 154 L134 150 V168 L118 172 L102 168Z" fill="#fffaf0" ' + K + '/><path d="M118 154 V172" ' + F + '/><path d="M126 157 v9 M123 160 h6" stroke="#c98a2f" stroke-width="2"/>' + g(196, 197, 1, D.P(0, 0, { c: '#e0a03a', b: '#8a5a1a', k: 2, h: 0, a: 'abertos', s: 1.3, f: true })) + g(244, 196, 1, D.P(0, 0, { c: '#c06a7a', b: '#8a4252', k: 0, h: 1, m: 1, a: 'cima', s: 1.25, f: true })),
        sub: T('Para pensar'), pergunta: T('Alguém que ama você ensina coisas boas sobre Deus. O que combina com esta história?'),
        opcoes: [T('Ouvir com atenção e agradecer'), T('Tapar os ouvidos'), T('Dizer que já sabe tudo')], certa: 0, ref: '2 Timóteo 3:14',
        explica: T('Pode ser a avó, o pai, a mãe, uma professora ou um amigo da igreja. Deus coloca pessoas boas perto de nós!') });
      if (!c.vivo()) return;
      const pares = [
        [T('Loide'), T('A avó que confiava em Deus'), T('A fé dela foi um exemplo para a família.'), '2 Timóteo 1:5'],
        [T('Eunice'), T('A mãe de Timóteo'), T('Ela era judia e cria em Jesus.'), 'Atos 16:1'],
        [T('Timóteo'), T('Aprendeu as Escrituras desde pequeno'), T('Ele viajou com Paulo e cuidou de igrejas.'), '2 Timóteo 3:15'],
        [T('Paulo'), T('Escreveu duas cartas para ele'), T('As duas estão na Bíblia: 1 e 2 Timóteo.'), '2 Timóteo 1:2']];
      erros += await Painel.ligar(el, { arte: LISTRA() + g(50, 196, 1, LOIDE(1.65, 'baixo')) + g(122, 196, 1, EUNICE(1.65, 'segura')) + g(196, 197, 1, TIMO(1.7, 'abertos')) + g(272, 196, 1, PAULO(1.7, 'baixo', true)),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('timoteo'); Progresso.personagem('paulo'); Progresso.lugar('Listra'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: LISTRA('gold') + D.raios(160, 80, '#fff', .25) + g(88, 196, 1, LOIDE(1.7, 'cima')) + g(160, 198, 1, TIMO(1.85, 'cima')) + g(232, 196, 1, EUNICE(1.7, 'cima', true)) + g(288, 194, 1, PAULO(1.5, 'cima', true)),
        titulo: T('A fé que passa de um para o outro'), texto: T('A fé que morava em Loide e em Eunice chegou a Timóteo, e ele ensinou muita gente. Quem ensinou você? Que tal agradecer hoje?'),
        verso: T('Continue firme nas coisas que você aprendeu, porque sabe quem as ensinou.'), ref: '2 Timóteo 3:14', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
