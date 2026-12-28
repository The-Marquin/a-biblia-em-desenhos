/* O machado que flutuou (2 Reis 6:1-7). Aventura em etapas:
   1. Uma casa apertada (6:1). 2. A ideia (6:2). 3. "Venha conosco!" (6:3). 4. O trabalho no Jordão (6:4), com Painel.tocar.
   5. O ferro caiu na água (6:5). 6. Onde caiu? (6:6). 7. O galho na água (6:6-7), com Painel.tocar. 8. Conte a história, com Painel.montar.
   9. Quem fez o ferro flutuar? 10. A casa nova (6:2), com Painel.tocar. 11. Para pensar. 12. Quem foi quem, com Painel.ligar.
   A Bíblia não diz o nome do rapaz nem conta a construção da casa; ela conta que foi para isso que eles cortaram a madeira.
   Época: por volta de 850 a.C. O ferro era raro e caro. O machado era uma peça de ferro presa num cabo de madeira com tiras de
   couro. Na beira do Jordão cresciam álamos, tamargueiras e juncos. As casas simples tinham vigas de madeira no telhado. */
Jogos.registrar('machado', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const ELISEU = (s, a, f) => R.veste(D.P(0, 0, { c: '#7a6a4a', b: '#4a3a2a', k: 1, h: 3, d: true, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#4a3a2a', '#d9c8a0'));
  const RAPAZ = (s, a, f) => R.veste(D.P(0, 0, { c: '#4f8a72', b: '#c9a46a', k: 2, h: 0, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#2f5a48', '#f0d9a4'));
  const CORES = [['#a8683a', '#6a3d1c'], ['#5a7a9a', '#38526c'], ['#8a5a7a', '#5a3650'], ['#8a7a4a', '#5c5030']];
  const ALUNO = (i, s, a, f) => R.veste(D.P(0, 0, { c: CORES[i % 4][0], b: '#5a3a1c', k: [1, 2, 0, 1][i % 4], h: [1, 0, 2, 0][i % 4], d: i % 2 === 0, u: i === 2 ? '#efe3c8' : 0, a: a || 'baixo', s, f }), R.barra(CORES[i % 4][1], '#e8d3a0'));
  const AGUA = '#4f9fc0';
  const JUNCO = (x, y, s) => g(x, y, s, '<g class="an-vento"><path d="M-9 0 Q-11 -18 -15 -28 M-4 0 V-34 M1 0 Q2 -20 5 -38 M6 0 Q9 -16 14 -26" stroke="#22303c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-9 0 Q-11 -18 -15 -28 M-4 0 V-34 M1 0 Q2 -20 5 -38 M6 0 Q9 -16 14 -26" stroke="#7a9a4a" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-4 -34 v-9 M5 -38 v-9" stroke="#22303c" stroke-width="5.500" stroke-linecap="round"/><path d="M-4 -34 v-9 M5 -38 v-9" stroke="#8a5a32" stroke-width="3" stroke-linecap="round"/></g>');
  /* álamo da beira do rio: tronco claro e copa alta */
  const ALAMO = (x, y, s) => g(x, y, s, '<ellipse cy="1" rx="18" ry="3.500" opacity=".16"/><path d="M-6 0 Q-3 -20 -4 -44 H4 Q3 -20 6 0Z" fill="#c9b99a" ' + K + '/><path d="M-3 -10 h4 M0 -20 h3 M-3 -30 h4" stroke="#7d6c50" stroke-width="1.500"/><g class="an-vento"><path d="M-17 -36 Q-26 -50 -17 -62 Q-20 -82 -6 -90 Q0 -100 7 -90 Q21 -81 17 -62 Q26 -48 16 -36 Q0 -28 -17 -36Z" fill="#7fa65a" ' + K + '/><path d="M-11 -46 q4 -4 8 0 M3 -44 q4 -4 8 0 M-9 -62 q4 -4 8 0 M4 -60 q4 -4 8 0 M-4 -78 q4 -4 8 0" stroke="#cfe0a4" stroke-width="2" fill="none"/></g>');
  const TOCO = (x, y, s) => g(x, y, s, '<path d="M-9 0 L-6 -11 H6 L9 0Z" fill="#c9b99a" ' + K + '/><ellipse cy="-11" rx="6.500" ry="2.600" fill="#f0dcb0" ' + F + '/>');
  const VIGA = (x, y, s) => g(x, y, s, '<ellipse cy="1" rx="32" ry="3" opacity=".16"/><path d="M-30 -10 H28 V0 H-30Z" fill="#c9a874" ' + F + '/><ellipse cx="28" cy="-5" rx="3.600" ry="5" fill="#f0dcb0" ' + F + '/><path d="M-22 -6 h18 M4 -3 h14" stroke="#8a6a40" stroke-width="1.300"/>');
  /* o machado; semFerro = só o cabo */
  const FERRO = '<path d="M-6 -6 H4 Q13 -11 17 -13 Q21 0 17 13 Q13 11 4 6 H-6Z" fill="#8f98a0" ' + K + '/><path d="M13 -8 Q16 0 13 8" stroke="#dfe5ea" stroke-width="2.400" fill="none"/>';
  const MACHADO = (x, y, s, r, semFerro) => g(x, y, s, '<g transform="rotate(' + (r || 0) + ')"><path d="M0 0 V-44" stroke="#22303c" stroke-width="7.500" stroke-linecap="round"/><path d="M0 0 V-44" stroke="#a8703c" stroke-width="4.200" stroke-linecap="round"/>' + (semFerro ? '' : g(0, -38, .9, FERRO) + '<path d="M-5 -34 L5 -42 M-5 -42 L5 -34" stroke="#5e3b1d" stroke-width="2"/>') + '</g>');
  /* o Jordão ao fundo, para as cenas em terra */
  const MARGEM = (ceu) => D.ceu(ceu || 'day') + D.nuvem(60, 30, .8) + D.morros(100, '#c3cf92', '#a5b86c') + '<path d="M0 118 Q80 110 160 116 T320 114 V146 H0Z" fill="' + AGUA + '" ' + K + '/><path d="M20 126 q10 -4 20 0 t20 0 M130 130 q10 -4 20 0 t20 0 M236 126 q10 -4 20 0 t20 0" stroke="#d9efe8" stroke-width="2.200" fill="none" opacity=".85"/><path d="M0 142 Q90 134 180 142 T320 140 V204 H0Z" fill="#a9bd6c" ' + K + '/><path d="M24 172 q3 -8 6 0 M36 176 q3 -8 6 0 M280 178 q3 -8 6 0 M150 190 q3 -8 6 0" stroke="#7a9446" stroke-width="2" fill="none"/>' + JUNCO(108, 146, .6) + JUNCO(212, 146, .6);
  /* o rio de perto, visto da margem de baixo */
  const RIO = (ceu) => D.ceu(ceu || 'day') + D.morros(74, '#c3cf92', '#a5b86c') + ALAMO(34, 96, .7) + ALAMO(70, 92, .5) + ALAMO(286, 96, .7) + ALAMO(250, 92, .5) + '<path d="M0 92 Q80 86 160 92 T320 90 V112 H0Z" fill="#c9ad74" ' + K + '/><path d="M0 104 Q40 109 80 104 T160 104 T240 104 T324 104 V176 H0Z" fill="' + AGUA + '" ' + K + '/><g class="jg-onda"><path d="M14 122 q12 -5 24 0 t24 0 M254 124 q12 -5 24 0 t24 0 M30 146 q12 -5 24 0 t24 0 M236 150 q12 -5 24 0 t24 0" stroke="#d9efe8" stroke-width="2.600" fill="none" opacity=".85"/></g>' + JUNCO(14, 112, .7) + JUNCO(306, 112, .7) + '<path d="M-4 204 V170 Q80 160 160 168 T324 166 V204Z" fill="#a9bd6c" ' + K + '/><path d="M130 190 q3 -8 6 0 M200 186 q3 -8 6 0" stroke="#7a9446" stroke-width="2" fill="none"/>';
  const ONDAS = (x, y, s) => g(x, y, s, '<ellipse rx="34" ry="9" fill="none" stroke="#e6f6fa" stroke-width="2.200" opacity=".7"/><ellipse rx="22" ry="6" fill="none" stroke="#e6f6fa" stroke-width="2.400"/><ellipse rx="10" ry="3" fill="#2f7a9c"/>');
  /* a casa pequena, por dentro: parede de barro, vigas e pouco lugar */
  const CASA = '<rect width="320" height="200" fill="#d9bd88"/><path d="M36 46 h22 M96 70 h26 M214 56 h22 M262 86 h22 M60 104 h22 M176 100 h22" stroke="#b8975c" stroke-width="2"/><path d="M0 16 H320" stroke="#22303c" stroke-width="17"/><path d="M0 16 H320" stroke="#8a5f38" stroke-width="12"/>' + [28, 92, 156, 220, 284].map((x) => '<circle cx="' + x + '" cy="28" r="6" fill="#7a4f2c" ' + F + '/>').join('') + R.janela(142, 46, 34, 40, '#a9dcf2') + '<path d="M20 84 H76 V90 H20Z M244 84 H300 V90 H244Z" fill="#8a5a32" ' + F + '/>' + E.jarro(34, 84, .8) + E.jarro(60, 84, .7, '#b5654a') + [[254, 80], [270, 80], [286, 80], [262, 72], [278, 72]].map(([x, y]) => '<path d="M' + (x - 6) + ' ' + (y - 4) + ' h12 v8 h-12Z" fill="#f4e6c4" ' + F + '/><circle cx="' + (x + 6) + '" cy="' + y + '" r="4" fill="#e0c890" ' + F + '/>').join('') + '<rect y="140" width="320" height="60" fill="#b8925c"/><path d="M0 140 H320" ' + K + '/>';
  /* a casa nova em construção; n = etapas prontas: 0 colunas, 1 paredes, 2 vigas, 3 telhado, 4 porta e jarro */
  const PARTES = [
    [98, 134, 170, 206, 242].map((x) => '<path d="M' + x + ' 158 V84" stroke="#22303c" stroke-width="10" stroke-linecap="round"/><path d="M' + x + ' 158 V84" stroke="#b08a56" stroke-width="6" stroke-linecap="round"/>').join(''),
    '<path d="M94 158 V96 H246 V158Z" fill="#e0c48c" ' + K + '/><path d="M104 108 h16 M140 116 h16 M196 106 h16 M222 124 h16 M110 140 h14 M212 146 h16" stroke="#b8975c" stroke-width="1.800"/><path d="M116 116 h16 v16 h-16Z" fill="#4e3423" ' + F + '/>',
    '<path d="M84 90 H256" stroke="#22303c" stroke-width="13" stroke-linecap="round"/><path d="M84 90 H256" stroke="#b08a56" stroke-width="8.500" stroke-linecap="round"/>' + [100, 126, 152, 178, 204, 230].map((x) => '<circle cx="' + x + '" cy="90" r="5" fill="#f0dcb0" ' + F + '/>').join(''),
    '<path d="M80 84 V72 H260 V84Z" fill="#c9a66a" ' + K + '/><path d="M90 72 l5 -5 M120 72 l4 -5 M156 72 l5 -5 M196 72 l4 -5 M236 72 l5 -5 M88 78 H252" stroke="#8a6a34" stroke-width="1.800"/>',
    '<path d="M160 158 V124 a15 15 0 0 1 30 0 V158Z" fill="#4e3423" ' + K + '/><path d="M190 122 l14 -4 v44 l-14 -4Z" fill="#8a5a32" ' + F + '/>' + E.jarro(226, 160, .8)];
  const OBRA = (n) => PARTES.slice(0, n).join('');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CASA + g(28, 180, 1, ALUNO(0, 1.35, 'segura')) + g(74, 178, 1, ALUNO(1, 1.35, 'abertos')) + g(246, 178, 1, ALUNO(2, 1.35, 'segura', true)) + g(292, 180, 1, ALUNO(3, 1.35, 'baixo', true)) + g(116, 196, 1, RAPAZ(1.5, 'segura')) + g(204, 196, 1, ALUNO(0, 1.45, 'baixo', true)) + g(160, 197, 1, ELISEU(1.75, 'abertos')),
        titulo: T('O machado que flutuou'), fala: T('Eliseu era profeta de Deus e ensinava muitos alunos. Eles moravam e estudavam juntos. Só que o grupo cresceu tanto que a casa ficou apertada!'), ref: '2 Reis 6:1', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CASA + g(248, 197, 1, ELISEU(1.75, 'segura', true)) + g(50, 194, 1, ALUNO(1, 1.5, 'baixo')) + g(104, 196, 1, RAPAZ(1.6, 'aponta')) + g(158, 194, 1, ALUNO(0, 1.5, 'abertos')),
        sub: T('Uma boa ideia'), pergunta: T('Os alunos pensaram num jeito de resolver o problema. Qual foi a ideia?'),
        opcoes: [T('Cada um cortar uma viga e fazer uma casa nova'), T('Mandar metade do grupo embora'), T('Brigar pelo melhor lugar')], certa: 0, ref: '2 Reis 6:2',
        explica: T('Em vez de reclamar, eles se juntaram para trabalhar. Cada um faria a sua parte.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: MARGEM('dawn') + E.casa(18, 172, 62, 56, '#dcc08c', '#a8483a') + g(112, 196, 1, ELISEU(1.75, 'segura')) + g(186, 196, 1, RAPAZ(1.6, 'abertos', true)) + g(236, 194, 1, ALUNO(0, 1.45, 'aponta')) + g(284, 196, 1, ALUNO(1, 1.45, 'baixo', true)),
        sub: T('O convite'), pergunta: T('Um dos alunos pediu a Eliseu: "Venha conosco, por favor!" O que Eliseu respondeu?'),
        opcoes: [T('"Eu vou."'), T('"Não tenho tempo para vocês."'), T('"Só se me pagarem."')], certa: 0, ref: '2 Reis 6:3',
        explica: T('Eliseu gostava de estar com os alunos. Um bom professor também ajuda no trabalho.') });
      if (!c.vivo()) return;
      const NV = [3, 4, 5][nv], AX = NV === 3 ? [62, 160, 258] : NV === 4 ? [46, 122, 198, 274] : [36, 98, 160, 222, 284];
      await Painel.tocar(el, { sub: T('Na beira do rio Jordão'), ref: '2 Reis 6:4', titulo: T('Ajude a cortar a madeira'), total: NV,
        texto: T('Perto do rio havia muitas árvores. Toque em cada árvore para fazer uma viga.'),
        fim: { titulo: T('Quanta madeira!'), texto: T('Trabalhando juntos, cada um conseguiu a sua viga.') },
        desenho: (n, feitos) => ({ fundo: MARGEM() + feitos.map((i) => TOCO(AX[i], 166, 1) + VIGA(AX[i], 194, .85)).join(''), frente: feitos.map((i) => g(AX[i] + 17, 182, 1, i === 2 ? RAPAZ(.92, n >= NV ? 'cima' : 'segura', true) : ALUNO(i, .92, n >= NV ? 'cima' : 'segura', true))).join(''),
          alvos: AX.map((x, i) => ({ i, nome: T('Árvore {n}', { n: i + 1 }), area: [x - 27, 70, 54, 102], svg: '<ellipse class="an-pulsa" cx="' + x + '" cy="167" rx="26" ry="7" fill="#ffd54a" opacity=".85"/>' + ALAMO(x, 166, 1) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: RIO() + ONDAS(226, 136, 1) + '<path d="M218 124 q-4 -14 -10 -16 M226 122 v-20 M234 124 q4 -14 10 -16" stroke="#e6f6fa" stroke-width="3" fill="none" stroke-linecap="round"/>' + g(112, 194, 1, RAPAZ(1.8, 'aponta')) + MACHADO(84, 196, 1.1, 70, true) + g(40, 192, 1, ALUNO(0, 1.4, 'segura')),
        sub: T('Que susto!'), pergunta: T('Enquanto um rapaz cortava uma árvore, o ferro do machado se soltou e caiu no rio. Por que ele ficou tão preocupado?'),
        opcoes: [T('Porque o machado era emprestado'), T('Porque ele queria nadar'), T('Porque a água era quente')], certa: 0, ref: '2 Reis 6:5',
        explica: T('Naquele tempo, o ferro era raro e custava caro. O rapaz queria devolver o que não era dele, e logo contou o que aconteceu.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: RIO() + ONDAS(238, 136, .9) + g(74, 195, 1, ELISEU(1.8, 'abertos')) + g(150, 194, 1, RAPAZ(1.65, 'aponta')) + MACHADO(122, 197, .9, 78, true),
        sub: T('Eliseu escuta'), pergunta: T('Eliseu não ficou bravo. O que ele perguntou ao rapaz?'),
        opcoes: [T('"Onde caiu?"'), T('"Por que você é tão distraído?"'), T('"Quem vai pagar por isso?"')], certa: 0, ref: '2 Reis 6:6',
        explica: T('O rapaz mostrou o lugar. Para Deus, nenhum problema é pequeno demais.') });
      if (!c.vivo()) return;
      await Painel.tocar(el, { sub: T('O galho na água'), ref: '2 Reis 6:6-7', titulo: T('Veja o que aconteceu'), total: 3,
        texto: T('Toque no galho para Eliseu jogá-lo na água. Depois, toque no que brilhar.'),
        fim: { titulo: T('O rapaz pegou o ferro de volta!'), texto: T('Ferro é pesado e afunda. Mas Deus fez o ferro flutuar, e Eliseu disse: "Pegue."') },
        desenho: (n) => ({ fundo: RIO(n >= 3 ? 'gold' : 'day') + (n >= 2 ? D.raios(196, 120, '#fff', .3) : '') + ONDAS(196, 138, 1.05) + (n >= 1 ? '<g class="an-flutua"><path d="M150 134 Q172 126 204 133 M176 129 l-8 -10 M190 130 l7 -9" stroke="#22303c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M150 134 Q172 126 204 133 M176 129 l-8 -10 M190 130 l7 -9" stroke="#a8703c" stroke-width="3.800" fill="none" stroke-linecap="round"/></g>' : '') + g(62, 195, 1, ELISEU(1.75, n === 1 || n === 2 ? 'aponta' : 'abertos')) + (n >= 3 ? g(214, 197, 1, RAPAZ(1.7, 'cima')) + g(240, 101, 1.15, FERRO) : g(286, 195, 1, RAPAZ(1.6, n === 2 ? 'abertos' : 'segura', true))),
          alvos: n >= 3 ? [] : n === 0 ? [{ i: 0, nome: T('O galho'), area: [96, 160, 76, 38], svg: '<ellipse class="an-pulsa" cx="134" cy="186" rx="38" ry="10" fill="#ffd54a" opacity=".85"/><path d="M106 187 Q132 178 162 184 M130 181 l-8 -11 M146 181 l8 -10" stroke="#22303c" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M106 187 Q132 178 162 184 M130 181 l-8 -11 M146 181 l8 -10" stroke="#a8703c" stroke-width="4.400" fill="none" stroke-linecap="round"/>' }] :
            n === 1 ? [{ i: 1, nome: T('O lugar onde caiu'), area: [186, 112, 66, 48], svg: '<ellipse class="an-pulsa" cx="220" cy="138" rx="27" ry="15" fill="#ffd54a" opacity=".85"/><path d="M210 140 q10 -6 20 0" stroke="#22303c" stroke-width="2.400" fill="none"/>' }] :
              [{ i: 2, nome: T('O ferro do machado'), area: [192, 104, 62, 56], svg: '<circle class="an-pulsa" cx="222" cy="132" r="27" fill="#ffd54a" opacity=".8"/><g class="an-flutua">' + g(216, 131, 1.350, FERRO) + '</g><path d="M200 146 q10 6 22 0 t22 0" stroke="#e6f6fa" stroke-width="3" fill="none"/>' }] }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: RIO() + '<g class="an-flutua">' + g(196, 134, 1.3, FERRO) + '</g><path d="M176 148 q10 6 22 0 t22 0" stroke="#e6f6fa" stroke-width="3" fill="none"/>' + g(64, 195, 1, ELISEU(1.75, 'aponta')) + g(284, 195, 1, RAPAZ(1.6, 'cima', true)),
        sub: T('Conte para alguém'), titulo: T('Ponha a história em ordem'), texto: T('Toque nas partes na ordem em que tudo aconteceu.'),
        partes: nv === 0 ? [T('O ferro caiu no rio.'), T('Eliseu jogou um galho.'), T('O ferro flutuou!')] : [T('O ferro caiu no rio.'), T('O rapaz pediu ajuda.'), T('Ele mostrou o lugar.'), T('Eliseu jogou um galho.'), T('O ferro flutuou!')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: MARGEM('gold') + D.raios(160, 80, '#fff', .3) + g(44, 194, 1, ALUNO(0, 1.45, 'cima')) + g(98, 196, 1, ELISEU(1.75, 'cima')) + g(174, 197, 1, RAPAZ(1.65, 'abertos')) + MACHADO(212, 196, 1, 0) + g(248, 194, 1, ALUNO(1, 1.45, 'cima', true)) + g(292, 196, 1, ALUNO(2, 1.45, 'cima', true)),
        sub: T('Um milagre'), pergunta: T('Quem fez o ferro flutuar?'),
        opcoes: [T('Deus'), T('O galho, que era mágico'), T('Um peixe do rio')], certa: 0, ref: '2 Reis 6:6',
        explica: T('O galho era só um galho. Foi Deus quem ajudou, porque ele se importa até com um machado emprestado.') });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv], ET = NC === 3 ? [2, 4, 5] : NC === 4 ? [1, 2, 4, 5] : [1, 2, 3, 4, 5], VX = NC === 3 ? [54, 160, 266] : NC === 4 ? [42, 121, 199, 278] : [35, 97, 160, 223, 285];
      await Painel.tocar(el, { sub: T('A casa nova'), ref: '2 Reis 6:2', titulo: T('Ajude a construir'), total: NC,
        texto: T('Agora dá para continuar o trabalho! Toque em cada viga e veja a casa crescer.'),
        fim: { titulo: T('Cabe todo mundo!'), texto: T('Foi para isso que eles cortaram a madeira: para ter um lugar onde morar e aprender juntos.') },
        desenho: (n, feitos) => ({ fundo: MARGEM(n >= NC ? 'gold' : 'day') + OBRA(n ? ET[n - 1] : 0) + g(44, 168, 1, ALUNO(0, 1.1, n >= NC ? 'cima' : 'segura')) + g(74, 172, 1, ELISEU(1.2, n >= NC ? 'cima' : 'aponta')) + g(270, 172, 1, RAPAZ(1.15, n >= NC ? 'cima' : 'segura', true)) + g(299, 168, 1, ALUNO(1, 1.1, n >= NC ? 'cima' : 'baixo', true)),
          alvos: VX.map((x, i) => ({ i, nome: T('Viga {n}', { n: i + 1 }), area: [x - 28, 170, 56, 30], svg: '<ellipse class="an-pulsa" cx="' + x + '" cy="191" rx="28" ry="8" fill="#ffd54a" opacity=".85"/>' + VIGA(x, 194, .82) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(114, '#c9d8a0', '#a8c47c') + D.sol(284, 30, 13) + D.arvore(36, 152, 1.200) + '<path d="M0 166 Q160 156 320 166 V200 H0Z" fill="#a9c96c" ' + F + '/>' + g(118, 197, 1, R.veste(D.P(0, 0, { c: '#5a86ad', b: '#c9b06a', k: 1, h: 0, a: 'segura', s: 1.45 }), R.barra('#3a5f80', '#f0e2b8'))) + g(206, 197, 1, R.veste(D.P(0, 0, { c: '#d97a5a', b: '#7a4a24', k: 2, h: 1, m: 1, a: 'abertos', s: 1.45, f: true }), R.barra('#8a4028', '#f0e2b8'))) + '<circle cx="162" cy="184" r="13" fill="#fffaf0" ' + K + '/><path d="M162 176 l7 5 -3 8 h-8 l-3 -8Z" fill="#3a5fb0" ' + F + '/><path d="M162 171 v5 M174 181 l-5 0 M150 181 l5 0 M156 195 l2 -6 M168 195 l-2 -6" stroke="#22303c" stroke-width="1.500"/>',
        sub: T('Para pensar'), pergunta: T('Você pegou uma bola emprestada e ela sumiu. O que combina com esta história?'),
        opcoes: [T('Contar a verdade e pedir ajuda para achar'), T('Dizer que foi outra pessoa'), T('Não falar nada e se esconder')], certa: 0, ref: '1 Pedro 5:7',
        explica: T('O que é emprestado merece cuidado. E, quando algo dá errado, você pode contar para Deus e para quem cuida de você.') });
      if (!c.vivo()) return;
      const pares = [
        [T('O rapaz'), T('Contou que o machado era emprestado'), T('Ele falou a verdade e pediu ajuda.'), '2 Reis 6:5'],
        [T('Eliseu'), T('Perguntou onde o ferro caiu'), T('Ele foi junto com os alunos e ajudou com calma.'), '2 Reis 6:6'],
        [T('Os alunos'), T('Quiseram fazer uma casa maior'), T('Cada um cortaria uma viga, e a casa seria de todos.'), '2 Reis 6:1-2'],
        [T('Deus'), T('Fez o ferro flutuar'), T('Ele se importa com as coisas grandes e com as pequenas.'), '2 Reis 6:6']];
      erros += await Painel.ligar(el, { arte: MARGEM() + g(60, 195, 1, ALUNO(0, 1.5, 'baixo')) + g(130, 196, 1, ELISEU(1.75, 'abertos')) + g(208, 196, 1, RAPAZ(1.65, 'segura')) + MACHADO(246, 196, 1.05, 0) + g(286, 195, 1, ALUNO(1, 1.5, 'baixo', true)),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('eliseu'); Progresso.lugar('Rio Jordão'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: MARGEM('gold') + OBRA(5) + g(46, 194, 1, ALUNO(0, 1.35, 'cima')) + g(94, 197, 1, ELISEU(1.55, 'cima')) + g(230, 197, 1, RAPAZ(1.45, 'cima')) + g(282, 195, 1, ALUNO(1, 1.35, 'cima', true)),
        titulo: T('Deus cuida até das coisas pequenas'), texto: T('O rapaz estava aflito por causa de um machado emprestado, e Deus o ajudou. Você pode contar a ele tudo o que preocupa você!'),
        verso: T('Entreguem a Deus todas as suas preocupações, porque ele cuida de vocês.'), ref: '1 Pedro 5:7', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
