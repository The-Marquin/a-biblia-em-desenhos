/* Barnabé, o amigo que anima (Atos 4:32-37; 9:26-28; 11:19-26; 13:1-5; 15:36-40; 2 Timóteo 4:11). Aventura em etapas:
   1. José, de Chipre (4:36). 2. Um apelido (4:36). 3. Repartir (4:34-35), com Painel.tocar. 4. Todos tinham medo de Saulo (9:26-27).
   5. O que Barnabé contou (9:27), com Painel.montar. 6. Alegria em Antioquia (11:23). 7. Buscar Saulo em Tarso (11:25-26), com Painel.tocar.
   8. Um nome novo (11:26). 9. O barco para Chipre (13:4), com Painel.tocar. 10. Uma segunda chance (15:37-39). 11. Anos depois (2Tm 4:11).
   12. Para pensar. 13. Quem foi quem, com Painel.ligar.
   Cuidado: a Bíblia conta que Barnabé vendeu um campo para ajudar os pobres; o jogo fala de repartir e nunca pede dinheiro.
   A Bíblia não diz o caminho até Tarso nem o que havia no barco; o jogo avisa que isso é imaginado. O desacordo com Paulo é contado sem culpados.
   Época: por volta dos anos 33 a 50. Antioquia da Síria ficava junto do rio Orontes, com ruas de colunas e telhados de telha. */
Jogos.registrar('barnabe', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const BARNABE = (s, a, f) => R.veste(D.P(0, 0, { c: '#c06a3c', b: '#f0dca8', k: 1, h: 1, d: true, a: a || 'baixo', s, f }), R.xale('#3f7a9a', '#e8d8a8') + R.LISTRAS + R.barra('#7c3c1e', '#f0dca8'));
  const SAULO = (s, a, f) => R.veste(D.P(0, 0, { c: '#4f7f8f', b: '#d9b97a', k: 1, h: 0, d: true, a: a || 'baixo', s, f }), R.barra('#2f5562', '#e8d8b0'));
  const MARCOS = (s, a, f) => R.veste(D.P(0, 0, { c: '#7f9a4a', b: '#5a3a1c', k: 2, h: 0, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#4f6428', '#efe3b8'));
  const PEDRO = (s, a, f) => R.veste(D.P(0, 0, { c: '#5a7fa8', b: '#8a5a32', k: 1, h: 3, d: true, a: a || 'baixo', s, f }), R.barra('#38526c', '#e8d3a0'));
  const POVO = (i, s, a, f) => R.galileu(i, s, a, f);
  /* Jerusalém: casas claras de teto plano; ao fundo, o muro e o templo */
  const JERUSALEM = (ceu) => D.ceu(ceu || 'day') + D.nuvem(48, 28, .8) + D.morros(104, '#d6cf9c', '#b9b878') + '<path d="M118 92 V62 H202 V92Z" fill="#fbf4e2" ' + K + '/><path d="M142 62 V44 H178 V62Z" fill="#fff" ' + K + '/><path d="M153 92 V72 H167 V92Z" fill="#d9a93a" ' + F + '/><path d="M128 66 V92 M192 66 V92" stroke="#d9c79a" stroke-width="3"/><path d="M84 104 V88 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 V104Z" fill="#e6d3a4" ' + K + '/>' + E.casa(-6, 150, 62, 74, '#e6cd9c') + E.casa(50, 146, 44, 48, '#dcc08c', '#a8483a') + E.casa(262, 150, 66, 76, '#dcc08c') + E.casa(226, 146, 42, 50, '#e6cd9c', '#4f7a8a') + '<path d="M0 144 Q160 136 320 144 V200 H0Z" fill="#dcc99c" ' + K + '/><path d="M20 168 h26 M90 160 h20 M150 176 h30 M232 164 h24 M276 184 h24 M50 188 h26" stroke="#bda878" stroke-width="2"/>';
  /* sala de teto baixo onde os apóstolos se reuniam */
  const SALA = '<rect width="320" height="200" fill="#e3cd9c"/><path d="M0 14 H320" stroke="#22303c" stroke-width="16"/><path d="M0 14 H320" stroke="#8a5f38" stroke-width="11"/>' + [28, 94, 160, 226, 292].map((x) => '<circle cx="' + x + '" cy="26" r="5.500" fill="#7a4f2c" ' + F + '/>').join('') + R.janela(46, 46, 32, 40, '#a9dcf2') + R.janela(234, 46, 32, 40, '#a9dcf2') + '<path d="M126 70 H194 V76 H126Z" fill="#8a5a32" ' + F + '/>' + R.lampada(158, 64, .9) + E.jarro(138, 70, .6) + E.jarro(182, 70, .6, '#b5654a') + '<path d="M22 110 h22 M104 104 h20 M206 108 h22 M282 104 h20" stroke="#c2a468" stroke-width="2"/><path d="M0 142 H320 V200 H0Z" fill="#b8925c"/><path d="M0 142 H320" ' + K + '/><path d="M0 164 H320 M0 184 H320" stroke="#9a7440" stroke-width="1.500"/>';
  /* Antioquia da Síria: rua de colunas, telhas e o monte Sílpio */
  const ANTIOQUIA = (ceu) => D.ceu(ceu || 'day') + '<path d="M-4 112 L40 62 L78 78 L128 40 L176 74 L214 56 L270 88 L324 70 V150 H-4Z" fill="#a9b48c" ' + K + '/><path d="M128 40 L118 62 L134 58 M40 62 L36 78 L48 74 M214 56 L206 72 L222 70" stroke="#7f8c62" stroke-width="2" fill="none"/>' +
    [[-8, 86, 74], [250, 86, 80]].map(([x, y, w]) => '<path d="M' + x + ' ' + y + ' H' + (x + w) + ' V150 H' + x + 'Z" fill="#f6ead0" ' + K + '/><path d="M' + (x - 6) + ' ' + y + ' L' + (x + 6) + ' ' + (y - 20) + ' H' + (x + w - 6) + ' L' + (x + w + 6) + ' ' + y + 'Z" fill="#c8693f" ' + K + '/><path d="M' + x + ' 124 H' + (x + w) + ' V150 H' + x + 'Z" fill="#b5583f"/><path d="M' + (x + w * .4) + ' 150 V112 a9 9 0 0 1 18 0 V150Z" fill="#5b3f2c" ' + F + '/>').join('') +
    '<path d="M82 78 H238 V88 H82Z" fill="#f3e6c8" ' + K + '/>' + [92, 126, 160, 194, 228].map((x) => R.colunata(x, 88, 148, 5)).join('') + '<path d="M0 146 H320 V200 H0Z" fill="#dcc9a0"/><path d="M0 146 H320" ' + K + '/><path d="M0 164 H320 M0 184 H320 M60 146 L46 164 M130 146 L124 164 M196 146 L202 164 M262 146 L276 164 M90 164 L76 184 M160 164 V184 M232 164 L246 184" stroke="#bda878" stroke-width="1.500"/>';
  /* porto: mar, cais de pedra e, ao longe, a ilha */
  const PORTO = (ceu) => D.ceu(ceu || 'day') + D.nuvem(66, 30, .9) + '<path d="M196 96 Q222 74 246 84 Q272 64 324 90 V104 H196Z" fill="#a9bcae" ' + F + '/><path d="M0 96 H320 V172 H0Z" fill="#4f9fc0"/><path d="M0 96 H320" ' + K + '/><g class="jg-onda"><path d="M16 112 q9 -4 18 0 t18 0 M246 116 q9 -4 18 0 t18 0 M20 138 q9 -4 18 0 M270 142 q9 -4 18 0" stroke="#d9efe8" stroke-width="2.400" fill="none"/></g><path d="M-4 160 H324 V204 H-4Z" fill="#cdb994" ' + K + '/><path d="M0 178 H320 M44 160 V178 M112 160 V178 M184 160 V178 M252 160 V178 M80 178 V200 M150 178 V200 M220 178 V200 M288 178 V200" stroke="#a08c66" stroke-width="1.800"/>';
  const BARCO = (x, y, s) => g(x, y, s, '<g class="an-flutua"><path d="M0 -8 V-92" stroke="#22303c" stroke-width="8"/><path d="M0 -8 V-92" stroke="#8a5a32" stroke-width="4.600"/><path d="M-44 -86 H44 Q56 -52 40 -26 H-40 Q-24 -56 -44 -86Z" fill="#fbf3dc" ' + K + '/><path d="M-22 -86 Q-6 -56 -18 -26 M4 -86 Q18 -56 6 -26 M28 -86 Q40 -54 28 -26" stroke="#d9c79a" stroke-width="2" fill="none"/><path d="M-72 -20 Q-66 18 -10 18 H28 Q66 16 80 -34 Q58 -14 30 -14 H-40 Q-60 -14 -72 -20Z" fill="#a8683c" ' + K + '/><path d="M-62 -4 Q0 4 66 -10 M-52 8 Q0 14 52 4" stroke="#6f4120" stroke-width="2" fill="none"/></g><path d="M-70 16 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#d9efe8" stroke-width="3" fill="none"/>');
  /* coisas para repartir (Atos 4:35) */
  const PAO = '<path d="M-20 0 Q-23 -14 -8 -15 Q0 -19 9 -15 Q23 -14 20 0Z" fill="#d9a05a" ' + K + '/><path d="M-10 -11 l4 6 M-1 -13 l3 7 M9 -11 l2 6" stroke="#8a5a24" stroke-width="2"/>';
  const MANTA = '<path d="M-20 0 V-16 Q-20 -20 -14 -20 H14 Q20 -20 20 -16 V0Z" fill="#7a5a9a" ' + K + '/><path d="M-20 -7 H20 M-20 -13 H20" stroke="#e8d3a0" stroke-width="2.400"/>';
  const PEIXES = '<path d="M-20 0 L-24 -11 H24 L20 0Z" fill="#c9974a" ' + K + '/><path d="M-17 -11 q8 -12 20 -4 l7 -5 v9Z M-6 -11 q8 -10 18 -3" fill="#9fb6c4" ' + F + '/>';
  const UVAS = '<path d="M-18 0 L-22 -9 H22 L18 0Z" fill="#c9974a" ' + K + '/>' + [[-9, -12], [-1, -12], [7, -12], [-5, -18], [3, -18], [-1, -24]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="4.600" fill="#7a4a9a" ' + F + '/>').join('') + '<path d="M0 -28 q8 -7 12 0 q-6 5 -12 0Z" fill="#7a9a4a" ' + F + '/>';
  const AGUA = E.jarro(0, 0, 1);

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: JERUSALEM() + g(42, 192, 1, POVO(1, 1.45, 'baixo')) + g(94, 194, 1, POVO(0, 1.5, 'segura')) + g(160, 196, 1, BARNABE(1.85, 'abertos')) + g(228, 194, 1, PEDRO(1.6, 'baixo', true)) + g(280, 192, 1, POVO(3, 1.45, 'cima', true)),
        titulo: T('Barnabé, o amigo que anima'), fala: T('Em Jerusalém, os primeiros cristãos cuidavam uns dos outros. Entre eles havia um homem da ilha de Chipre, chamado José. Só que ninguém o chamava assim: ele ganhou um apelido!'), ref: 'Atos 4:36', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: JERUSALEM() + g(74, 194, 1, E.sentado(0, 0, 1.6, '#c9974a', POVO(2, 1, 'baixo'))) + g(166, 196, 1, BARNABE(1.8, 'aponta', true)) + g(240, 193, 1, PEDRO(1.6, 'segura', true)) + g(290, 192, 1, POVO(5, 1.45, 'baixo', true)),
        sub: T('Um apelido bonito'), pergunta: T('Os apóstolos o chamavam de Barnabé. Que tipo de pessoa ganha esse apelido?'),
        opcoes: [T('Alguém que consola e anima os outros'), T('Alguém que reclama de tudo'), T('Alguém muito forte e bravo')], certa: 0, ref: 'Atos 4:36',
        explica: T('Barnabé quer dizer "filho da consolação". Quando ele chegava, quem estava triste ficava mais animado.') });
      if (!c.vivo()) return;
      const NR = [3, 4, 5][nv], RX = (i) => 160 + (i - (NR - 1) / 2) * 61;
      const DAR = [[T('Pão'), PAO], [T('Manta quentinha'), MANTA], [T('Água fresca'), AGUA], [T('Peixes'), PEIXES], [T('Uvas'), UVAS]];
      await Painel.tocar(el, { sub: T('Repartir'), ref: 'Atos 4:34-35', titulo: T('Ajude a repartir'), total: NR,
        texto: T('Barnabé vendeu um campo dele para ajudar quem precisava. Ninguém o obrigou: ele quis. Toque em cada coisa para entregá-la a alguém.'),
        fim: { titulo: T('Não faltou nada para ninguém!'), texto: T('Cada um recebia o que precisava. Era assim que eles mostravam o amor de Jesus.') },
        desenho: (n, feitos) => ({ fundo: JERUSALEM(n >= NR ? 'gold' : 'day') + Array.from({ length: NR }, (_, i) => g(RX(i), 146, 1, POVO([1, 0, 3, 2, 5][i], .95, feitos.includes(i) ? 'cima' : 'baixo')) + (feitos.includes(i) ? '<ellipse cx="' + RX(i) + '" cy="164" rx="24" ry="13" fill="#fff3b0" opacity=".8"/>' + g(RX(i), 170, .8, DAR[i][1]) : '')).join(''),
          alvos: DAR.slice(0, NR).map((p, i) => ({ i, nome: p[0], area: [RX(i) - 28, 154, 56, 44], svg: '<ellipse class="an-pulsa" cx="' + RX(i) + '" cy="190" rx="27" ry="8" fill="#ffd54a" opacity=".9"/>' + g(RX(i), 192, 1, p[1]) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA + g(40, 190, 1, PEDRO(1.55, 'segura')) + g(88, 188, 1, POVO(4, 1.45, 'baixo')) + g(190, 196, 1, BARNABE(1.8, 'aponta', true)) + g(256, 196, 1, SAULO(1.75, 'segura', true)),
        sub: T('Todos tinham medo'), pergunta: T('Saulo tinha perseguido os cristãos, mas encontrou Jesus e mudou. Em Jerusalém, ninguém acreditava nele. O que Barnabé fez?'),
        opcoes: [T('Ficou ao lado de Saulo e o levou aos apóstolos'), T('Fechou a porta para ele'), T('Espalhou histórias ruins sobre ele')], certa: 0, ref: 'Atos 9:26-27',
        explica: T('Barnabé ouviu a história de Saulo e viu o que Deus tinha feito. Depois disso, os outros também o receberam.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: SALA + g(48, 190, 1, PEDRO(1.6, 'baixo')) + g(100, 188, 1, POVO(0, 1.45, 'segura')) + g(174, 196, 1, BARNABE(1.8, 'abertos')) + g(250, 196, 1, SAULO(1.75, 'baixo', true)),
        sub: T('Falar bem de alguém'), titulo: T('Monte o que Barnabé contou'), texto: T('Barnabé explicou aos apóstolos o que tinha acontecido com Saulo. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Saulo viu o Senhor'), T('no caminho,'), T('e agora fala de Jesus!')] : [T('Saulo viu o Senhor'), T('no caminho,'), T('o Senhor falou com ele,'), T('e em Damasco ele falou'), T('de Jesus com coragem.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ANTIOQUIA() + g(40, 193, 1, POVO(1, 1.45, 'cima')) + g(92, 194, 1, POVO(6, 1.5, 'abertos')) + g(160, 197, 1, BARNABE(1.85, 'cima')) + g(230, 194, 1, POVO(3, 1.5, 'cima', true)) + g(282, 193, 1, POVO(4, 1.45, 'abertos', true)),
        sub: T('A cidade de Antioquia'), pergunta: T('Longe dali, em Antioquia, muita gente começou a crer em Jesus. Barnabé foi visitar. O que ele sentiu quando chegou?'),
        opcoes: [T('Alegria, e animou todos a continuarem firmes'), T('Inveja, e foi embora'), T('Preguiça, e foi dormir')], certa: 0, ref: 'Atos 11:23',
        explica: T('A Bíblia diz que ele era um homem bom, cheio do Espírito Santo e de fé. Ele ficava feliz com o bem dos outros.') });
      if (!c.vivo()) return;
      /* canto do Mediterrâneo: Tarso (norte) e Antioquia (leste) */
      const NV = [3, 4, 5][nv], ROTA = [[238, 108], [214, 74], [176, 62], [134, 70], [98, 58]], IDX = [[0, 2, 4], [0, 1, 3, 4], [0, 1, 2, 3, 4]][nv];
      const MAPA = '<rect width="320" height="200" fill="#7dbbd6"/><path d="M-4 -4 H324 V204 H250 Q236 176 246 152 Q236 132 220 126 Q226 112 212 104 Q196 102 192 90 Q168 84 146 92 Q120 86 100 90 Q74 100 52 108 Q26 104 -4 118Z" fill="#e3d3a0" ' + K + '/><path d="M20 40 L40 12 L60 40Z M52 34 L70 8 L88 34Z M182 34 L198 10 L214 34Z M262 74 L276 50 L290 74Z M280 150 L294 126 L308 150Z" fill="#c4ae78" ' + F + '/><path d="M64 164 Q84 146 120 148 Q148 138 172 132 Q156 148 152 160 Q128 178 96 174 Q74 178 64 164Z" fill="#e3d3a0" ' + K + '/><g class="jg-onda"><path d="M14 142 q8 -4 16 0 t16 0 M176 172 q8 -4 16 0 t16 0 M70 128 q8 -4 16 0" stroke="#d8eefa" stroke-width="2.200" fill="none"/></g>' + E.casa(258, 132, 20, 18, '#f1dcae') + E.casa(278, 134, 16, 24, '#e6cd9c') + E.casa(74, 44, 18, 16, '#f1dcae') + E.casa(92, 42, 16, 22, '#e6cd9c') + '<path d="M260 130 Q246 120 238 108 Q230 84 214 74 Q196 60 176 62 Q154 72 134 70 Q114 66 98 58" fill="none" stroke="#8a4a2c" stroke-width="3.400" stroke-dasharray="3 8" stroke-linecap="round"/>';
      await Painel.tocar(el, { sub: T('Vamos chamar o Saulo!'), ref: 'Atos 11:25-26', titulo: T('Vá com Barnabé até Tarso'), total: NV,
        texto: T('Havia muita gente para ensinar, e Barnabé se lembrou de um amigo. Ele foi até a cidade de Tarso procurar Saulo. Toque em cada parada do caminho.'),
        fim: { titulo: T('Encontrou!'), texto: T('Barnabé podia fazer tudo sozinho e ficar famoso. Mas ele preferiu dividir o trabalho com um amigo.') },
        desenho: (n) => { const p = n ? ROTA[IDX[n - 1]] : [262, 142], q = ROTA[IDX[n]]; return { fundo: MAPA, frente: n >= NV ? g(p[0] - 4, p[1] + 30, 1, SAULO(.8, 'cima')) + g(p[0] + 28, p[1] + 30, 1, BARNABE(.85, 'cima', true)) : g(p[0] + 8, p[1] + 26, 1, BARNABE(.85, 'cajado', true)),
          alvos: n >= NV ? [] : [{ i: n, nome: T('Parada {n}', { n: n + 1 }), area: [q[0] - 25, q[1] - 25, 50, 50], svg: '<circle class="an-pulsa" cx="' + q[0] + '" cy="' + q[1] + '" r="20" fill="#ffd54a" opacity=".85"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="11" fill="#b5463a" ' + K + '/><text x="' + q[0] + '" y="' + (q[1] + 5) + '" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="14" fill="#fff">' + (n + 1) + '</text>' }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ANTIOQUIA('gold') + g(34, 192, 1, POVO(0, 1.35, 'segura')) + g(78, 193, 1, POVO(1, 1.4, 'segura')) + g(136, 197, 1, BARNABE(1.8, 'abertos')) + g(198, 197, 1, SAULO(1.75, 'aponta', true)) + g(250, 193, 1, POVO(5, 1.4, 'segura', true)) + g(292, 192, 1, POVO(6, 1.35, 'segura', true)),
        sub: T('Um nome novo'), pergunta: T('Barnabé e Saulo ensinaram em Antioquia por um ano inteiro. Foi lá que os discípulos receberam, pela primeira vez, um nome. Qual?'),
        opcoes: [T('Cristãos'), T('Romanos'), T('Pescadores')], certa: 0, ref: 'Atos 11:26',
        explica: T('Cristão é quem segue Jesus Cristo. Usamos esse nome até hoje!') });
      if (!c.vivo()) return;
      const NB = [3, 4, 5][nv], BX = (i) => 160 + (i - (NB - 1) / 2) * 61;
      const CARGA = [[T('Os rolos das Escrituras'), '<path d="M-20 0 V-9 H18 V0Z M-16 -9 V-18 H20 V-9Z" fill="#f3e3b4" ' + K + '/><ellipse cx="18" cy="-4.500" rx="3" ry="4.500" fill="#d9c48a" ' + F + '/><ellipse cx="20" cy="-13.500" rx="3" ry="4.500" fill="#d9c48a" ' + F + '/><path d="M-2 -9 V0 M2 -18 V-9" stroke="#a8432f" stroke-width="2.400"/>'], [T('Água fresca'), AGUA], [T('Pão'), PAO], [T('Manta quentinha'), MANTA], [T('Saco de trigo'), E.saco(0, 0, .95)]];
      await Painel.tocar(el, { sub: T('Uma viagem de barco'), ref: 'Atos 13:4', titulo: T('Ajude a carregar o barco'), total: NB,
        texto: T('O Espírito Santo chamou Barnabé e Saulo para levar a boa notícia a outros lugares. O barco ia para Chipre! Podemos imaginar o que eles levaram. Toque em cada coisa.'),
        fim: { titulo: T('Tudo pronto para partir!'), texto: T('A igreja orou por eles. João Marcos, primo de Barnabé, foi junto para ajudar.') },
        desenho: (n, feitos) => ({ fundo: PORTO(n >= NB ? 'gold' : 'day') + BARCO(172, 140, n >= NB ? 1.02 : 1) + g(54, 172, 1, BARNABE(1.35, n >= NB ? 'cima' : 'abertos')) + g(22, 170, 1, MARCOS(1.2, n >= NB ? 'cima' : 'segura')) + g(290, 171, 1, SAULO(1.3, n >= NB ? 'cima' : 'baixo', true)) + feitos.map((i, k) => g(126 + k * 21, 126, .52, CARGA[i][1])).join('') + '<path d="M104 126 H232 L226 134 H112Z" fill="#a8683c" opacity="' + (n ? 1 : 0) + '"/>',
          alvos: CARGA.slice(0, NB).map((p, i) => ({ i, nome: p[0], area: [BX(i) - 28, 156, 56, 44], svg: '<ellipse class="an-pulsa" cx="' + BX(i) + '" cy="192" rx="27" ry="7" fill="#ffd54a" opacity=".9"/>' + g(BX(i), 194, .95, p[1]) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PORTO() + BARCO(236, 146, .85) + g(78, 195, 1, BARNABE(1.8, 'abertos')) + g(146, 195, 1, MARCOS(1.6, 'segura', true)),
        sub: T('Uma segunda chance'), pergunta: T('No meio daquela viagem, João Marcos voltou para casa. Mais tarde, Paulo (o mesmo Saulo) não quis levá-lo outra vez. O que Barnabé fez?'),
        opcoes: [T('Levou João Marcos com ele e lhe deu outra chance'), T('Disse que ele nunca faria nada certo'), T('Parou de falar com os dois')], certa: 0, ref: 'Atos 15:37-39',
        explica: T('Paulo e Barnabé não concordaram, e cada um seguiu por um caminho. Até amigos que amam a Deus discordam às vezes. E os dois continuaram falando de Jesus.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA + g(96, 196, 1, R.veste(D.P(0, 0, { c: '#4f7f8f', b: '#d9b97a', k: 1, h: '#c4beb2', d: true, a: 'segura', s: 1.8 }), R.barra('#2f5562', '#e8d8b0'))) + '<path d="M76 146 H116 V172 H76Z" fill="#f7ebc6" ' + K + '/><path d="M82 153 H110 M82 159 H106 M82 165 H110" stroke="#a8966a" stroke-width="1.800"/>' + E.balao(226, 82, 62, 48, '<rect x="-70" y="-60" width="140" height="120" fill="#cfe8f4"/><path d="M-70 26 Q0 16 70 26 V60 H-70Z" fill="#dcc99c" ' + F + '/>' + g(0, 42, 1, MARCOS(1.25, 'cima')), 122, 108),
        sub: T('Anos depois'), pergunta: T('Muitos anos depois, já velhinho, Paulo escreveu sobre João Marcos numa carta. O que ele disse?'),
        opcoes: [T('"Traga Marcos, porque ele me ajuda muito."'), T('"Não quero ver Marcos."'), T('"Quem é Marcos?"')], certa: 0, ref: '2 Timóteo 4:11',
        explica: T('A segunda chance deu certo! Paulo e Marcos voltaram a trabalhar juntos. Muitos acreditam que ele é o mesmo Marcos que escreveu um dos Evangelhos.') });
      if (!c.vivo()) return;
      const RODA = [['#5f9a4a', 1, 1, 0], ['#c06a7a', 2, 0, 1], ['#e0a03a', 0, 2, 0]];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.sol(286, 32, 13) + D.morros(114, '#c9d8a0', '#a8c47c') + D.arvore(34, 152, 1.2) + '<path d="M0 164 Q160 154 320 164 V200 H0Z" fill="#a9c96c" ' + F + '/>' + RODA.map((p, i) => g(96 + i * 46, 194 - i % 2 * 4, 1, D.P(0, 0, { c: p[0], b: '#f2e3b8', k: p[1], h: p[2], m: p[3], a: ['cima', 'abertos', 'aponta'][i], s: 1.5 }))).join('') + g(274, 194, 1, D.P(0, 0, { c: '#7a86a0', b: '#4a546e', k: 2, h: 0, a: 'segura', s: 1.45, f: true })) + '<circle cx="226" cy="186" r="10" fill="#ffc83a" ' + K + '/><path d="M217 183 q9 7 18 0 M226 176 v20" stroke="#c94f4f" stroke-width="2" fill="none"/>',
        sub: T('Para pensar'), pergunta: T('Uma criança nova chegou à turma, e ninguém fala com ela. O que Barnabé faria?'),
        opcoes: [T('Chamaria para brincar e a apresentaria aos amigos'), T('Fingiria que não viu'), T('Riria do jeito dela')], certa: 0, ref: 'Atos 9:27',
        explica: T('Uma palavra boa pode mudar o dia de alguém. Você também pode ser um amigo que anima!') });
      if (!c.vivo()) return;
      const pares = [
        [T('Barnabé'), T('Animava e apresentava os amigos'), T('O apelido dele quer dizer "filho da consolação".'), 'Atos 4:36'],
        [T('Saulo'), T('Foi recebido com a ajuda do amigo'), T('Ele também se chamava Paulo e viajou falando de Jesus.'), 'Atos 9:27'],
        [T('João Marcos'), T('Ganhou uma segunda chance'), T('Ele era primo de Barnabé.'), 'Colossenses 4:10'],
        [T('Os discípulos de Antioquia'), T('Foram chamados de cristãos'), T('Foi a primeira vez que esse nome foi usado.'), 'Atos 11:26']];
      erros += await Painel.ligar(el, { arte: ANTIOQUIA() + g(56, 196, 1, BARNABE(1.7, 'abertos')) + g(130, 196, 1, SAULO(1.65, 'baixo')) + g(202, 196, 1, MARCOS(1.6, 'segura', true)) + g(272, 195, 1, POVO(3, 1.55, 'baixo', true)),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('barnabe'); Progresso.personagem('paulo'); Progresso.lugar('Antioquia'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: ANTIOQUIA('gold') + D.raios(160, 80, '#fff', .25) + g(40, 193, 1, POVO(1, 1.4, 'cima')) + g(98, 196, 1, SAULO(1.7, 'cima')) + g(164, 197, 1, BARNABE(1.85, 'cima')) + g(230, 196, 1, MARCOS(1.65, 'cima', true)) + g(286, 193, 1, POVO(0, 1.4, 'cima', true)),
        titulo: T('Seja um amigo que anima'), texto: T('Barnabé viu o que havia de bom em Saulo e em João Marcos, e os dois ajudaram muita gente. Quem você pode animar hoje?'),
        verso: T('Animem uns aos outros e ajudem uns aos outros a crescer.'), ref: '1 Tessalonicenses 5:11', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
