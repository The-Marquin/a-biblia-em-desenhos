/* As mãos erguidas de Moisés (Êxodo 17:8-16; Deuteronômio 25:17-18), sem mostrar luta. Aventura em etapas:
   1. Refidim (17:1, 8). 2. Os que estavam cansados (Deuteronômio 25:18). 3. O pedido a Josué (17:9). 4. A subida do morro (17:10), com Painel.tocar.
   5. Mãos para o alto (17:11). 6. Mãos pesadas (17:12). 7. A pedra e os dois amigos (17:12), com Painel.tocar.
   8. Até o pôr do sol (17:12), com Painel.tocar. 9. O altar (17:15), com Painel.tocar. 10. O nome do altar (17:15), com Painel.montar.
   11. Quem deu a vitória? 12. Para pensar (Gálatas 6:2). 13. Quem foi quem, com Painel.ligar.
   Época: Refidim ficava perto do monte Sinai, num vale seco entre montanhas de pedra avermelhada, com poucas palmeiras.
   A Bíblia não conta quem era Hur em detalhes; ele era avô de Bezalel, se for o mesmo Hur de Êxodo 31:2. */
Jogos.registrar('maos-erguidas', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const MOISES = (s, a, f) => R.veste(D.P(0, 0, { c: '#8a6a4a', b: '#c94f4f', k: 1, h: 3, d: true, u: '#efe3c8', a: a || 'cajado', s, f }), R.LISTRAS + R.barra('#5a4028', '#e8c878'));
  const ARAO = (s, a, f) => R.veste(D.P(0, 0, { c: '#5e6e86', b: '#c9a46a', k: 1, h: 3, d: true, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#3c4960', '#e8d3a0'));
  const HUR = (s, a, f) => R.veste(D.P(0, 0, { c: '#8a5a7a', b: '#e0c48a', k: 2, h: 3, d: true, u: '#d9c4a0', a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#5a3650', '#e8d3a0'));
  const JOSUE = (s, a, f) => R.veste(D.P(0, 0, { c: '#6a7a5a', b: '#c94f4f', k: 1, h: 1, d: true, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#46543a', '#e8d3a0'));
  const POVO = (i, s, a, f, o) => R.galileu(i, s, a, f, o);
  const MENINO = { d: false, u: 0, h: 1 };
  /* montanhas de granito do Sinai */
  const SERRA = '<path d="M0 104 L22 66 L40 78 L70 34 L98 62 L118 50 L150 92 L186 58 L206 70 L240 28 L272 64 L292 52 L320 80 V130 H0Z" fill="#b8694c" ' + K + '/><path d="M70 34 L98 62 L88 96 L78 66Z M240 28 L272 64 L258 98 L246 62Z M22 66 L40 78 L34 100Z M186 58 L206 70 L200 94Z" opacity=".15"/><path d="M58 62 l-8 20 M108 66 l6 20 M224 60 l-10 24 M286 66 l8 18" stroke="#8a4a34" stroke-width="2" fill="none" stroke-linecap="round"/>';
  /* o vale de Refidim, com o acampamento */
  const VALE = (ceu, perto) => D.ceu(ceu || 'day') + (ceu ? '' : D.sol(286, 26, 12)) + SERRA + D.deserto(118) + D.palmeira(150, 132, .5) + D.palmeira(166, 130, .4) + (perto === false ? '' : E.tenda(30, 140, .62) + E.tenda(96, 132, .44, '#7a5a42') + E.tenda(228, 132, .44) + E.tenda(292, 140, .62, '#6e5442')) + '<path d="M18 160 q12 3 24 0 M262 166 q14 3 28 0 M128 188 q14 3 28 0" stroke="#c99a5c" stroke-width="1.800" fill="none"/>' + D.pedra(306, 178, 7) + D.pedra(12, 184, 6);
  /* o alto do morro: o vale e o acampamento ficam lá embaixo, pequenos */
  const ALTO = (ceu) => D.ceu(ceu || 'day') + SERRA + '<path d="M0 116 Q160 104 320 116 V170 H0Z" fill="#e2bd80" ' + K + '/>' + [[34, 132, .26], [58, 138, .28], [82, 131, .24], [250, 132, .26], [276, 138, .28], [298, 131, .24]].map((p, i) => E.tenda(p[0], p[1], p[2], i % 2 ? '#7a5a42' : 0)).join('') + D.palmeira(112, 136, .26) + D.palmeira(224, 137, .26) +
    '<path d="M-4 204 V176 Q40 152 96 150 Q160 142 226 150 Q284 154 324 178 V204Z" fill="#c98a5e" ' + K + '/><path d="M20 184 q16 -8 34 -9 M240 166 q22 2 40 12 M120 160 q36 -5 70 0" stroke="#9c6242" stroke-width="2" fill="none" stroke-linecap="round"/>' + D.pedra(26, 194, 7) + D.pedra(298, 194, 8);
  const PEDRA = (x, y, s) => g(x, y, s, '<ellipse cy="1" rx="27" ry="4" opacity=".18"/><path d="M-24 0 Q-28 -10 -20 -16 Q-6 -22 12 -19 Q26 -17 25 -6 Q26 -1 22 0Z" fill="#a89a88" ' + K + '/><path d="M-18 -13 Q-4 -18 12 -15 M-14 -5 h9 M8 -7 h9" stroke="#d3c8b6" stroke-width="2" fill="none" stroke-linecap="round"/>');
  /* um amigo com o braço para cima, segurando a mão de Moisés */
  const APOIO = (x, y, s, fig, cor, f) => g(x, y, f ? [-s, s] : s, R.semBraco(fig(1, 'baixo')) + R.braco('M6 -34 L17 -43 L18 -58', cor));
  /* Moisés sentado na pedra, de braços erguidos; ar e hu: quem já está ajudando */
  const NA_PEDRA = (x, y, s, ar, hu, a) => PEDRA(x, y, 1.12 * s) + g(x, y - 6 * s, s, (ar ? APOIO(-32, 3, 1, ARAO, '#5e6e86') : '') + (hu ? APOIO(32, 3, 1, HUR, '#8a5a7a', true) : '') + R.noTrono(0, 0, 1, '#8a6a4a', MOISES(1, a || 'cima')));
  const ALTAR = (n) => { const p = [[-26, -8], [0, -8], [26, -8], [-14, -24], [14, -24], [0, -39]]; return p.slice(0, n).map(([x, y], i) => '<path d="M' + (x - 13) + ' ' + (y + 8) + ' q-3 -9 2 -14 q11 -5 22 0 q5 6 2 14Z" fill="' + ['#b3a18c', '#a08e7a', '#c2b29c'][i % 3] + '" ' + K + '/><path d="M' + (x - 8) + ' ' + (y - 3) + ' q7 -3 14 0" stroke="#e0d4c0" stroke-width="1.800" fill="none"/>').join(''); };
  /* a vara de Moisés como mastro, com um pano: lembra o nome do altar */
  const BANDEIRA = (x, y, s) => g(x, y, s, '<path d="M0 0 V-84" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M0 0 V-84" stroke="#8a5a32" stroke-width="3.800" stroke-linecap="round"/><g class="an-vento"><path d="M2 -82 Q20 -90 36 -80 Q48 -74 60 -80 L54 -64 L60 -48 Q46 -42 34 -50 Q18 -58 2 -50Z" fill="#c8402f" ' + K + '/><path d="M4 -74 Q20 -82 36 -72 Q46 -67 55 -71 M4 -58 Q18 -66 35 -57 Q46 -51 56 -55" stroke="#f2cf5b" stroke-width="2.400" fill="none"/></g>');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: VALE() + g(58, 196, 1, MOISES(1.7, 'cajado')) + g(122, 194, 1, POVO(1, 1.4, 'segura')) + g(164, 197, 1, POVO(2, 1, 'baixo', false, MENINO)) + g(208, 194, 1, POVO(4, 1.4, 'baixo')) + g(262, 196, 1, JOSUE(1.5, 'baixo', true)),
        titulo: T('As mãos erguidas de Moisés'), fala: T('O povo de Israel tinha saído do Egito e acampou num vale chamado Refidim. Todos estavam cansados da viagem. De repente, chegou uma notícia ruim: os amalequitas vinham atacar o povo.'), ref: 'Êxodo 17:8', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: VALE('gold') + g(52, 196, 1, POVO(4, 1.35, 'baixo')) + E.sentado(112, 196, 1.35, '#8a6a9a', POVO(1, 1, 'segura')) + E.sentado(172, 197, 1.05, '#c9974a', POVO(2, 1, 'segura', false, MENINO)) + E.sentado(232, 196, 1.35, '#a8683a', R.veste(D.P(0, 0, { c: '#a8683a', b: '#5a3a1c', d: true, k: 1, h: 3, a: 'segura' }), R.barra('#6a3d1c', '#e8d3a0')), true) + E.jarro(282, 194, 1),
        sub: T('Uma maldade'), pergunta: T('Os amalequitas atacaram justamente quem não conseguia andar depressa. Quem eram essas pessoas?'),
        opcoes: [T('As mais fracas e cansadas, que ficavam para trás'), T('As mais fortes, que iam na frente'), T('As que estavam passeando')], certa: 0, ref: 'Deuteronômio 25:17-18',
        explica: T('Isso foi muito errado. Deus se importa com quem é fraco e está cansado, e cuidou do seu povo.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: VALE() + g(98, 196, 1, MOISES(1.8, 'aponta')) + g(196, 196, 1, JOSUE(1.7, 'baixo', true)) + g(250, 194, 1, POVO(0, 1.35, 'baixo', true)) + g(290, 196, 1, POVO(4, 1.35, 'baixo', true)),
        sub: T('O plano'), pergunta: T('Moisés chamou Josué para proteger o povo no vale. E onde Moisés ficaria?'),
        opcoes: [T('No alto do morro, com a vara de Deus na mão'), T('Escondido dentro da tenda'), T('No barco, no meio do mar')], certa: 0, ref: 'Êxodo 17:9',
        explica: T('Josué cuidaria do vale, e Moisés ficaria lá em cima, diante de Deus. Cada um tinha a sua parte.') });
      if (!c.vivo()) return;
      const NS = [3, 4, 5][nv], CAM = [[40, 186], [108, 168], [190, 156], [116, 122], [196, 98], [160, 62]], PT = NS === 3 ? [0, 1, 4, 5] : NS === 4 ? [0, 1, 2, 4, 5] : [0, 1, 2, 3, 4, 5];
      const MORRO = D.ceu('day') + SERRA + D.deserto(118) + E.tenda(34, 146, .36) + E.tenda(286, 144, .36, '#7a5a42') + '<path d="M-4 204 V190 Q40 176 70 150 Q104 72 160 60 Q220 72 254 148 Q284 178 324 188 V204Z" fill="#c98a5e" ' + K + '/><path d="M40 190 Q70 172 108 172 T190 160 Q216 146 180 138 T116 126 Q92 112 140 106 T196 102 Q214 86 160 66" stroke="#8a5638" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 190 Q70 172 108 172 T190 160 Q216 146 180 138 T116 126 Q92 112 140 106 T196 102 Q214 86 160 66" stroke="#edcf9c" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + D.pedra(236, 176, 8) + D.pedra(84, 146, 5) + D.pedra(226, 122, 6);
      await Painel.tocar(el, { sub: T('A subida'), ref: 'Êxodo 17:10', titulo: T('Suba o morro com os três amigos'), total: NS,
        texto: T('Moisés subiu com Arão, o irmão dele, e com Hur. Toque no próximo ponto do caminho.'),
        fim: { titulo: T('Chegaram ao alto!'), texto: T('Lá de cima dava para ver o vale inteiro e todas as tendas do povo.') },
        desenho: (n) => { const p = CAM[PT[n]], s = 1.05 - n / NS * .3; return { fundo: MORRO, frente: g(p[0] - 19 * s, p[1] + 4, 1, R.anda(ARAO(.92 * s, 'baixo'), 1)) + g(p[0] + 19 * s, p[1] + 4, 1, R.anda(HUR(.92 * s, 'baixo'), 2)) + g(p[0], p[1] + 7, 1, R.anda(MOISES(s, n >= NS ? 'cima' : 'cajado'))),
          alvos: n >= NS ? [] : [{ i: n, nome: T('Próximo ponto'), area: [CAM[PT[n + 1]][0] - 26, CAM[PT[n + 1]][1] - 26, 52, 52], svg: '<circle class="an-pulsa" cx="' + CAM[PT[n + 1]][0] + '" cy="' + CAM[PT[n + 1]][1] + '" r="13" fill="#ffd54a" ' + F + '/>' }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ALTO() + E.luz(160, .3) + g(160, 184, 1, MOISES(1.9, 'cima')) + g(76, 190, 1, ARAO(1.5, 'baixo')) + g(244, 190, 1, HUR(1.5, 'baixo', true)),
        sub: T('Mãos para o alto'), pergunta: T('Enquanto Moisés ficava com as mãos erguidas, o que acontecia lá embaixo?'),
        opcoes: [T('O povo de Israel ficava mais forte'), T('Começava a chover'), T('Todos iam dormir')], certa: 0, ref: 'Êxodo 17:11',
        explica: T('Mas, quando as mãos dele baixavam, o povo perdia a força. As mãos erguidas mostravam que a ajuda vinha de Deus.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ALTO('gold') + g(160, 184, 1, MOISES(1.9, 'baixo')) + g(66, 190, 1, ARAO(1.5, 'aponta')) + g(256, 190, 1, HUR(1.5, 'aponta', true)) + PEDRA(292, 176, .7),
        sub: T('Mãos pesadas'), pergunta: T('O tempo passou, e os braços de Moisés ficaram muito cansados. O que Arão e Hur fizeram?'),
        opcoes: [T('Ficaram ao lado dele e o ajudaram'), T('Foram embora para casa'), T('Riram do cansaço dele')], certa: 0, ref: 'Êxodo 17:12',
        explica: T('Até um grande líder se cansa. Moisés não precisou fingir que era forte: ele tinha amigos por perto.') });
      if (!c.vivo()) return;
      await Painel.tocar(el, { sub: T('A ajuda dos amigos'), ref: 'Êxodo 17:12', titulo: T('Ajude Moisés a descansar'), total: 3,
        texto: T('Primeiro traga a pedra para ele se sentar. Depois chame Arão e Hur, um de cada lado.'),
        fim: { titulo: T('Agora as mãos ficaram firmes!'), texto: T('Um segurou de um lado, e o outro segurou do outro lado. Juntos, os três conseguiram.') },
        desenho: (n, feitos) => { const pe = feitos.includes(0), ar = feitos.includes(1), hu = feitos.includes(2);
          const al = !pe ? [{ i: 0, nome: T('A pedra'), area: [236, 158, 74, 40], svg: '<ellipse class="an-pulsa" cx="272" cy="192" rx="36" ry="9" fill="#ffd54a" opacity=".85"/>' + PEDRA(272, 193, 1.2) }] :
            [{ i: 1, nome: T('Arão'), area: [18, 104, 60, 90], svg: '<ellipse class="an-pulsa" cx="48" cy="190" rx="28" ry="7" fill="#ffd54a" opacity=".85"/>' + g(48, 190, 1, ARAO(1.45, 'baixo')) }, { i: 2, nome: 'Hur', area: [242, 104, 60, 90], svg: '<ellipse class="an-pulsa" cx="272" cy="190" rx="28" ry="7" fill="#ffd54a" opacity=".85"/>' + g(272, 190, 1, HUR(1.45, 'baixo', true)) }].filter((a) => !feitos.includes(a.i));
          return { fundo: ALTO('gold') + (n >= 3 ? D.raios(160, 90, '#fff', .3) : '') + (pe ? NA_PEDRA(160, 190, 1.55, ar, hu, n >= 3 ? 'cima' : ar || hu ? 'abertos' : 'segura') : g(160, 186, 1, MOISES(1.7, 'baixo')) + g(66, 190, 1, ARAO(1.45, 'baixo')) + g(112, 178, 1, HUR(1.3, 'baixo'))), alvos: al }; } });
      if (!c.vivo()) return;
      const NT = [3, 4, 5][nv], SX = (n) => 296 - n * 8, SY = (n) => 24 + n * (74 / NT);
      await Painel.tocar(el, { sub: T('Até o fim do dia'), ref: 'Êxodo 17:12', titulo: T('Fique com eles até o pôr do sol'), total: NT,
        texto: T('Toque no sol para o dia passar. Arão e Hur não vão soltar as mãos de Moisés.'),
        fim: { titulo: T('O sol se pôs, e as mãos continuaram firmes!'), texto: T('Josué e o povo venceram, e o acampamento ficou em segurança.') },
        desenho: (n) => ({ fundo: ALTO(n >= NT ? 'sunset' : n >= NT / 2 ? 'gold' : 'day').replace(SERRA, (n >= NT ? '<circle cx="' + SX(n) + '" cy="' + (SY(n) - 24) + '" r="17" fill="#ffb04a" ' + K + '/>' : '') + SERRA), frente: NA_PEDRA(148, 190, 1.5, true, true),
          alvos: n >= NT ? [] : [{ i: n, nome: T('O sol'), area: [SX(n) - 28, SY(n) - 28, 56, 56], svg: '<circle class="an-pulsa" cx="' + SX(n) + '" cy="' + SY(n) + '" r="23" fill="#fff3b0" opacity=".6"/><circle cx="' + SX(n) + '" cy="' + SY(n) + '" r="15" fill="#ffd54a" ' + K + '/>' }] }) });
      if (!c.vivo()) return;
      const NA = [4, 5, 6][nv], PX = [40, 84, 236, 280, 62, 258], PY = [192, 194, 194, 192, 170, 170];
      await Painel.tocar(el, { sub: T('Obrigado, Senhor!'), ref: 'Êxodo 17:15', titulo: T('Ajude a fazer o altar'), total: NA,
        texto: T('Moisés quis agradecer e fez um altar de pedras. Toque em cada pedra para colocá-la no lugar.'),
        fim: { titulo: T('O altar está pronto!'), texto: T('Quem passasse por ali ia lembrar que Deus ajudou o seu povo.') },
        desenho: (n, feitos) => ({ fundo: VALE('gold') + g(160, 194, 1.05, ALTAR(NA === 4 ? [0, 1, 2, 3, 5][n] : n)) + g(104, 170, 1, MOISES(1.25, n >= NA ? 'cima' : 'abertos')) + g(216, 170, 1, JOSUE(1.2, n >= NA ? 'cima' : 'baixo', true)),
          alvos: PX.slice(0, NA).map((x, i) => ({ i, nome: T('Pedra {n}', { n: i + 1 }), area: [x - 22, PY[i] - 30, 44, 40], svg: '<ellipse class="an-pulsa" cx="' + x + '" cy="' + PY[i] + '" rx="20" ry="6" fill="#ffd54a" opacity=".85"/>' + PEDRA(x, PY[i], .68) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: VALE('gold') + D.raios(160, 90, '#fff', .3) + BANDEIRA(140, 160, 1.15) + g(160, 194, 1.05, ALTAR(6)) + g(62, 196, 1, MOISES(1.6, 'cima')) + g(262, 196, 1, JOSUE(1.5, 'cima', true)),
        sub: T('Um nome especial'), titulo: T('Monte o nome do altar'), texto: T('Moisés deu um nome ao altar. A bandeira mostra de que lado a gente está. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('O Senhor'), T('é a minha'), T('bandeira.')] : [T('Moisés fez um altar'), T('e deu este nome:'), T('O Senhor'), T('é a minha'), T('bandeira.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: VALE('dawn') + g(52, 194, 1, POVO(1, 1.35, 'cima')) + g(100, 196, 1, POVO(0, 1.4, 'cima')) + g(148, 197, 1, POVO(2, 1, 'cima', false, MENINO)) + g(208, 196, 1, MOISES(1.65, 'cima', true)) + g(270, 195, 1, POVO(5, 1.35, 'cima', true)),
        sub: T('De onde veio a ajuda?'), pergunta: T('Quem deu a vitória ao povo?'),
        opcoes: [T('Deus'), T('A pedra do morro'), T('A sorte')], certa: 0, ref: 'Êxodo 17:15',
        explica: T('A vara e as mãos de Moisés não tinham mágica. Quem ajudou foi Deus, e ele usou amigos que não desistiram uns dos outros.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(116, '#c9d8a0', '#a8c47c') + D.sol(280, 32, 14) + D.arvore(36, 156, 1.2) + '<path d="M0 170 Q160 160 320 170 V200 H0Z" fill="#dcc594" ' + F + '/>' + [[206, 180, 1], [228, 182, .9], [217, 164, .85]].map((p) => E.saco(p[0], p[1] + 14, p[2])).join('') + g(160, 197, 1, POVO(1, 1.5, 'segura')) + E.saco(168, 178, .8) + g(96, 197, 1, R.veste(D.P(0, 0, { c: '#5a86ad', b: '#c9b06a', k: 1, h: 0, a: 'abertos', s: 1.2 }), R.barra('#3a5f80', '#f0e2b8'))),
        sub: T('Para pensar'), pergunta: T('A sua mãe está cansada, com muita coisa para carregar. O que combina com esta história?'),
        opcoes: [T('Oferecer ajuda e carregar uma parte'), T('Fingir que não viu'), T('Pedir mais coisas para ela')], certa: 0, ref: 'Gálatas 6:2',
        explica: T('Quem ama ajuda a levar o peso do outro. E, quando você estiver cansado, também pode pedir ajuda!') });
      if (!c.vivo()) return;
      const pares = [
        [T('Moisés'), T('Ergueu as mãos no alto do morro'), T('Ele ficou cansado e aceitou a ajuda dos amigos.'), 'Êxodo 17:11-12'],
        [T('Arão e Hur'), T('Seguraram as mãos do amigo'), T('Um de cada lado, eles ficaram ali até o sol se pôr.'), 'Êxodo 17:12'],
        [T('Josué'), T('Protegeu o povo no vale'), T('Ele obedeceu ao que Moisés pediu. Mais tarde, foi o novo líder do povo.'), 'Êxodo 17:10'],
        [T('Deus'), T('Deu a vitória ao povo'), T('Por isso Moisés chamou o altar de "O Senhor é a minha bandeira".'), 'Êxodo 17:15']];
      erros += await Painel.ligar(el, { arte: ALTO('gold') + NA_PEDRA(160, 190, 1.55, true, true),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('moises'); Progresso.personagem('arao'); Progresso.personagem('josue'); Progresso.lugar('Refidim'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: ALTO('sunset') + D.raios(160, 90, '#fff', .3) + NA_PEDRA(160, 192, 1.65, true, true),
        titulo: T('Ninguém precisa carregar tudo sozinho'), texto: T('Moisés precisou de Arão e de Hur, e juntos eles confiaram em Deus. Você também pode ajudar e ser ajudado!'),
        verso: T('É melhor serem dois do que um, porque, se um cair, o outro o levanta.'), ref: 'Eclesiastes 4:9-10', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
