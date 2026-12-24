/* Tomé e a refeição na praia (João 20:19-29; 21:1-17). Aventura em etapas:
   1. Portas trancadas (20:19-20). 2. Tomé não estava lá (20:24-25). 3. Oito dias depois (20:26-27).
   4. "Senhor meu e Deus meu!" (20:28). 5. Felizes os que não viram (20:29), com Painel.montar. 6. Uma noite sem peixe (21:1-3).
   7. A rede do lado direito (21:4-6), com Painel.tocar. 8. "É o Senhor!" (21:7-8). 9. O café da manhã (21:9-13), com Painel.tocar.
   10. Três perguntas (21:15-17), com Painel.tocar. 11. Para pensar. 12. Quem foi quem, com Painel.ligar.
   Época: barco de madeira de uns 8 m, com remos, como o achado no mar da Galileia. Eram sete discípulos. Na praia, brasas,
   pão e peixe. A rede trouxe 153 peixes grandes e não se rompeu. As marcas nas mãos de Jesus aparecem sem sangue. */
Jogos.registrar('tome', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  /* as marcas dos pregos, nas mãos (posições das mãos em cada pose do D.P) */
  const MAOS = { abertos: [[-22, -36], [22, -36]], baixo: [[-10, -16], [10, -16]], aponta: [[-10, -16], [22, -48]], segura: [[-9, -24], [9, -24]], cima: [[-15, -55], [15, -55]] };
  const JESUS = (s, a, f) => { const p = a || 'baixo'; return R.veste(D.J(0, 0, { s, a: p, f }), (MAOS[p] || []).map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="1.300" fill="#8a4a3a"/>').join('')); };
  const veste = (o, b) => (s, a, f) => R.veste(D.P(0, 0, Object.assign({ d: true }, o, { a: a || 'baixo', s, f })), R.barra(b[0], b[1]));
  const TOME = veste({ c: '#4f8a6a', b: '#d9b56a', k: 1, h: 0 }, ['#2f5f46', '#f2dfae']);
  const PEDRO = veste({ c: '#4f7a9a', b: '#6b4423', k: 1, h: 3 }, ['#2f5470', '#e8dcc0']);
  const JOAO = veste({ c: '#b5534a', b: '#e0c48a', k: 0, h: 2, d: false }, ['#7a2f2a', '#f2dfae']);
  const TIAGO = veste({ c: '#8a6a9a', b: '#5a3a1c', k: 2, h: 1 }, ['#5a4068', '#ecdcc0']);
  const NATANAEL = veste({ c: '#c9974a', b: '#5a3a1c', k: 1, h: 0, u: '#efe3c8' }, ['#7a5420', '#f6e8c4']);
  const OUTRO = veste({ c: '#6b7f4a', b: '#c9a46a', k: 2, h: 0 }, ['#43522c', '#ecdcc0']);
  const OUTRO2 = veste({ c: '#a8683a', b: '#e6d3a4', k: 0, h: 1 }, ['#6b3f1e', '#f2dfae']);
  const TODOS = [PEDRO, TOME, NATANAEL, TIAGO, JOAO, OUTRO, OUTRO2];
  /* a sala com a porta trancada por uma tranca de madeira */
  const SALA = (noite) => '<rect width="320" height="200" fill="' + (noite ? '#cdb184' : '#e8d3a4') + '"/><path d="M0 15 H320" stroke="#22303c" stroke-width="13"/><path d="M0 15 H320" stroke="#8a5a32" stroke-width="9"/>' + [30, 96, 162, 228, 292].map((x) => '<circle cx="' + x + '" cy="15" r="5.500" fill="#7a4a24" ' + F + '/>').join('') +
    '<path d="M126 146 V60 Q126 38 160 38 Q194 38 194 60 V146Z" fill="#b89a68" ' + K + '/><path d="M134 146 V64 Q134 46 160 46 Q186 46 186 64 V146Z" fill="#8a5a32" ' + K + '/><path d="M160 46 V146 M147 49 V146 M173 49 V146" stroke="#5e3b1d" stroke-width="1.800"/><path d="M122 96 H198" stroke="#22303c" stroke-width="12" stroke-linecap="round"/><path d="M122 96 H198" stroke="#c98f4e" stroke-width="7.500" stroke-linecap="round"/><path d="M130 88 V104 M190 88 V104" stroke="#22303c" stroke-width="5"/>' +
    '<path d="M0 146 H320 V200 H0Z" fill="' + (noite ? '#96734a' : '#b98f5a') + '"/><path d="M0 146 H320" ' + K + '/><path d="M0 170 H320 M70 146 L56 170 M180 146 L184 170 M270 146 L284 170" stroke="#7d5f36" stroke-width="1.600"/><path d="M18 74 H66 M250 74 H298" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M18 74 H66 M250 74 H298" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/>' + E.jarro(30, 71, .8) + E.jarro(53, 71, .65, '#a8683a') + R.lampada(272, 68, .9);
  const ONDA = (y, cor) => '<path d="M-10 ' + y + [0, 1, 2, 3, 4, 5].map(() => ' q14 -7 28 -1 t30 1').join('') + ' V204 H-10Z" fill="' + cor + '" stroke="#dcecf6" stroke-width="2"/>';
  const PEIXE = (x, y, s, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + s + ')"><path d="M-14 0 C-7 -8 8 -8 14 0 C8 8 -7 8 -14 0Z M-13 0 L-21 -6 V6Z" fill="#a9b6bf" ' + F + '/><path d="M-9 -2 C-3 -6 6 -5 11 -2" stroke="#6f7f8a" stroke-width="2" fill="none"/><circle cx="9" cy="-1" r="1.300" fill="#22303c"/></g>';
  /* o barco: quem está dentro vai entre a popa e a borda da frente */
  const BARCO = (x, y, s, dentro) => g(x, y, s, '<g class="an-balanca"><path d="M-98 -34 Q-86 -20 -60 -20 H62 Q92 -22 104 -40 L94 8 H-84Z" fill="#7a4a28" ' + K + '/>' + dentro + '<path d="M-98 -34 Q-92 4 -68 6 H72 Q96 0 104 -40 Q110 12 80 34 H-66 Q-96 20 -98 -34Z" fill="#a66a3a" ' + K + '/><path d="M-84 12 Q-68 18 -50 18 H60 Q84 16 96 0 M-72 26 H82" stroke="#7a4a24" stroke-width="2" fill="none"/></g>');
  const LAGO = (ceu) => { const n = ceu === 'night'; return D.ceu(ceu) + (n ? D.estrelas(26, 9, 76) + D.lua(284, 34) : '') + '<path d="M0 96 C44 72 92 82 140 90 S262 68 320 86 V112 H0Z" fill="' + (n ? '#1f2d4a' : '#b39a9c') + '"/><rect y="106" width="320" height="96" fill="' + (n ? '#24507a' : '#6fa3c6') + '"/><path d="M20 122 h34 M130 118 h30 M262 124 h36" stroke="' + (n ? '#5f8fb5' : '#dcecf6') + '" stroke-width="2" stroke-linecap="round"/>'; };
  const PRAIA = (ceu) => LAGO(ceu || 'dawn') + '<path d="M0 150 Q80 136 170 142 T320 132 V200 H0Z" fill="#e8cf9a" ' + K + '/><path d="M0 143 Q80 129 170 135 T320 125" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/><path d="M34 168 q14 -4 28 0 M214 178 q16 -4 32 0 M120 190 q14 -4 28 0" stroke="#c9a768" stroke-width="2" fill="none"/>';
  /* brasas com peixe e pão */
  const BRASAS = (x, y, s, cheio) => g(x, y, s, '<ellipse cy="2" rx="30" ry="6" opacity=".18"/>' + [[-22, -2], [-10, 2], [4, 3], [17, 1], [24, -4]].map(([a, b]) => '<ellipse cx="' + a + '" cy="' + b + '" rx="7.500" ry="5" fill="#a39a8c" ' + F + '/>').join('') + '<g class="an-pulsa"><ellipse cy="-6" rx="19" ry="6" fill="#e8503a" ' + F + '/><path d="M-11 -7 h7 M1 -5 h8 M-4 -9 h6" stroke="#ffd54a" stroke-width="2.600" stroke-linecap="round"/></g>' +
    (cheio === false ? '' : '<path d="M-20 -12 H20" stroke="#22303c" stroke-width="3.600" stroke-linecap="round"/>' + PEIXE(1, -17, .95, 0)) + '<g class="an-sobe"><path d="M-6 -26 q-5 -7 0 -13 M7 -25 q5 -7 0 -14" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".75"/></g>');
  const PAES = (x, y, s) => g(x, y, s, '<path d="M-22 0 Q0 7 22 0 L18 -7 H-18Z" fill="#c9a064" ' + F + '/>' + [[-9, -8], [9, -8], [0, -14]].map(([a, b]) => '<ellipse cx="' + a + '" cy="' + b + '" rx="10.500" ry="5.500" fill="#d9a35a" ' + F + '/>').join(''));
  const PAO1 = '<g transform="translate(0 -26)"><ellipse rx="8" ry="4.500" fill="#d9a35a" ' + F + '/><path d="M-4 -1.500 l2 2 M1 -2 l2 2" stroke="#a8742e" stroke-width="1.200"/></g>';
  const REDE = (x, y, s, n) => g(x, y, s, '<path d="M-44 -6 Q-52 30 -20 38 H20 Q52 30 44 -6Z" fill="#f3e6c8" fill-opacity=".28" stroke="#22303c" stroke-width="2.400"/>' + [[-20, 10, 12], [14, 6, -14], [-4, 26, 4], [26, 22, 20], [-28, 24, -18], [4, 14, -28], [-12, 0, 30]].slice(0, n).map(([a, b, r]) => PEIXE(a, b, .85, r)).join('') + '<path d="M-44 -6 Q0 10 44 -6 M-48 10 Q0 28 48 10 M-40 26 Q0 40 40 26 M-30 -2 Q-34 20 -20 38 M-10 2 V38 M10 2 V38 M30 -2 Q34 20 20 38" stroke="#f3e6c8" stroke-width="1.700" fill="none"/>');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: SALA(true) + g(36, 188, 1, PEDRO(1.4, 'cima')) + g(80, 194, 1, JOAO(1.4, 'cima')) + g(160, 193, 1, JESUS(1.75, 'abertos')) + g(242, 194, 1, NATANAEL(1.4, 'cima', true)) + g(288, 188, 1, TIAGO(1.4, 'ora', true)),
        titulo: T('Tomé e a refeição na praia'), fala: T('Era domingo, o dia em que Jesus ressuscitou. Os discípulos estavam com medo, numa casa de portas trancadas. De repente, Jesus apareceu no meio deles e disse: "Paz seja com vocês!" Eles ficaram muito alegres.'), ref: 'João 20:19-20', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA() + g(40, 188, 1, PEDRO(1.4, 'abertos')) + g(92, 194, 1, JOAO(1.4, 'cima')) + g(176, 195, 1, TOME(1.7, 'baixo', true)) + g(248, 193, 1, NATANAEL(1.4, 'aponta', true)),
        sub: T('Faltava um'), pergunta: T('Tomé não estava lá naquele dia. Os amigos contaram: "Vimos o Senhor!" O que Tomé respondeu?'),
        opcoes: [T('Que só acreditaria se visse as marcas nas mãos de Jesus'), T('Que já sabia de tudo'), T('Que não queria mais ser discípulo')], certa: 0, ref: 'João 20:24-25',
        explica: T('Tomé estava triste e tinha dúvidas. Ele foi sincero, e continuou junto dos amigos.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA() + E.luz(118, .3) + g(118, 194, 1, JESUS(1.75, 'abertos')) + g(206, 195, 1, TOME(1.65, 'segura', true)) + g(256, 190, 1, PEDRO(1.35, 'baixo', true)) + g(294, 186, 1, JOAO(1.3, 'ora', true)),
        sub: T('Oito dias depois'), pergunta: T('As portas estavam fechadas, e Jesus apareceu outra vez. Agora Tomé estava lá! O que Jesus fez?'),
        opcoes: [T('Mostrou as mãos e disse: "Creia!"'), T('Não quis falar com Tomé'), T('Mandou Tomé embora')], certa: 0, ref: 'João 20:26-27',
        explica: T('Jesus sabia da dúvida de Tomé. Em vez de ficar bravo, chegou perto e o ajudou a crer.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALA() + D.raios(116, 90, '#fff', .3) + g(116, 194, 1, JESUS(1.75, 'abertos')) + E.ajoelhado(206, 194, 1.7, '#4f8a6a', TOME(1, 'ora'), true) + g(270, 190, 1, JOAO(1.4, 'cima', true)),
        sub: T('Agora ele crê'), quem: T('Tomé'), fala: T('Senhor meu e Deus meu!'), ref: 'João 20:28', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: SALA() + g(160, 194, 1, JESUS(1.85, 'abertos')) + g(66, 193, 1, TOME(1.5, 'ora')) + g(256, 193, 1, PEDRO(1.45, 'ora', true)),
        sub: T('Um recado para nós'), titulo: T('Monte o que Jesus disse'), texto: T('Jesus pensou em todas as pessoas que viriam depois, até em você! Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Felizes são'), T('os que não viram'), T('e creram!')] : [T('Você creu'), T('porque me viu.'), T('Felizes são'), T('os que não viram'), T('e creram!')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: LAGO('night') + BARCO(158, 142, 1.25, [[-66, PEDRO], [-42, TOME], [-20, NATANAEL], [2, TIAGO], [24, JOAO], [46, OUTRO], [68, OUTRO2]].map(([x, P], i) => g(x, 6 - (i % 2) * 3, 1, P(.86, 'segura', i > 3))).join('')) + ONDA(182, '#1c4166'),
        sub: T('De volta ao mar da Galileia'), titulo: T('Uma noite sem peixe'), fala: T('Pedro disse: "Vou pescar." Tomé, Natanael, Tiago, João e mais dois discípulos foram com ele. Jogaram a rede a noite toda e não pegaram nada.'), ref: 'João 21:1-3', botao: T('Continuar') });
      if (!c.vivo()) return;
      const NR = [3, 4, 5][nv], LUG = [[218, 150, -12], [282, 146, 10], [250, 164, 0], [212, 180, 14], [288, 180, -10]];
      await Painel.tocar(el, { sub: T('Alguém chama da praia'), ref: 'João 21:4-6', titulo: T('Encha a rede do lado direito'), total: NR,
        texto: T('De manhã, um homem na praia gritou: "Joguem a rede do lado direito do barco!" Eles ainda não sabiam que era Jesus. Toque nos peixes para levar todos à rede.'),
        fim: { titulo: T('A rede ficou pesada!'), texto: T('Eram tantos peixes que eles nem conseguiam puxar a rede para dentro do barco.') },
        desenho: (n, feitos) => ({ fundo: LAGO('dawn') + '<path d="M-6 126 Q30 108 66 112 L78 120 Q40 124 -6 140Z" fill="#e8cf9a" ' + K + '/>' + g(34, 117, 1, JESUS(.62, 'aponta')) + BARCO(110, 144, .92, [[-60, OUTRO], [-28, NATANAEL], [4, TOME], [36, JOAO], [66, PEDRO]].map(([x, P], i) => g(x, 6 - (i % 2) * 3, 1, P(1, n >= NR ? 'cima' : 'segura'))).join('')) + ONDA(176, '#5a92b8') + '<path d="M186 122 Q210 118 216 128 M198 112 Q262 104 284 128" stroke="#f3e6c8" stroke-width="2.200" fill="none"/>' + REDE(250, 130, .82, Math.min(7, n * 2 - (n > 0 ? 1 : 0))),
          alvos: LUG.slice(0, NR).map(([x, y, r], i) => ({ i, nome: T('Peixe {n}', { n: i + 1 }), area: [x - 25, y - 15, 50, 30], svg: '<g class="an-nada">' + PEIXE(x, y + 6, 1.35, r) + '</g>' })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: LAGO('dawn') + '<path d="M-6 128 Q30 106 72 112 L86 122 Q40 126 -6 144Z" fill="#e8cf9a" ' + K + '/>' + g(38, 118, 1, JESUS(.7, 'abertos')) + BARCO(214, 146, .95, [[-34, TOME], [0, NATANAEL], [34, TIAGO], [66, OUTRO]].map(([x, P]) => g(x, 6, 1, P(1, 'segura', true))).join('') + g(-66, 5, 1, JOAO(1.05, 'aponta', true))) + ONDA(176, '#5a92b8'),
        sub: T('Quem é ele?'), pergunta: T('O discípulo que Jesus amava reconheceu: "É o Senhor!" O que Pedro fez?'),
        opcoes: [T('Pulou na água para chegar logo até Jesus'), T('Continuou contando os peixes'), T('Escondeu-se no barco')], certa: 0, ref: 'João 21:7-8',
        explica: T('A praia ficava a uns noventa metros. Pedro não quis esperar! Os outros foram de barco, puxando a rede com 153 peixes grandes, e ela não se rompeu.') });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv], LC = [[32, 176, PEDRO, '#4f7a9a'], [78, 194, TOME, '#4f8a6a'], [288, 176, JOAO, '#b5534a'], [244, 194, NATANAEL, '#c9974a'], [206, 162, TIAGO, '#8a6a9a']];
      await Painel.tocar(el, { sub: T('Pão e peixe na brasa'), ref: 'João 21:9-13', titulo: T('Sirva o café da manhã'), total: NC,
        texto: T('Jesus já tinha acendido as brasas e disse: "Venham comer!" Toque em cada discípulo para ele receber pão e peixe.'),
        fim: { titulo: T('Que café da manhã!'), texto: T('Jesus ressuscitado comeu com os amigos e cuidou deles, como sempre fez.') },
        desenho: (n, feitos) => {
          const quem = ([x, y, P, cor], tem) => { const s = 1.05 + (y - 160) / 90; return E.sentado(x, y, s, cor, P(1, 'segura'), x > 160) + (tem ? g(x, y - 1 + 7 * s, s, PAO1) : ''); };
          return { fundo: PRAIA('dawn') + D.sol(70, 66, 15) + D.barco(204, 126, .5, false) + LC.map((p, i) => [p, i]).filter(([, i]) => feitos.includes(i)).sort((a, b) => a[0][1] - b[0][1]).map(([p]) => quem(p, true)).join('') + g(134, 172, 1, JESUS(1.45, 'abertos')), frente: BRASAS(142, 192, .8) + PAES(188, 192, .8),
            alvos: LC.slice(0, NC).map((p, i) => ({ i, nome: T('Discípulo {n}', { n: i + 1 }), area: [p[0] - 26, p[1] - 66, 52, 70], svg: '<ellipse cx="' + p[0] + '" cy="' + (p[1] + 1) + '" rx="33" ry="6" fill="#ffd54a" opacity=".8"/>' + quem(p, false) })).filter((a) => !feitos.includes(a.i)) };
        } });
      if (!c.vivo()) return;
      const OV = [[212, 186], [250, 194], [290, 184]];
      await Painel.tocar(el, { sub: T('Três perguntas'), ref: 'João 21:15-17', titulo: T('Responda junto com Pedro'), total: 3,
        texto: T('Antes, Pedro tinha dito três vezes que não conhecia Jesus. Agora Jesus perguntou três vezes: "Você me ama?" Toque em cada ovelha para Pedro responder: "Sim, Senhor!"'),
        fim: { titulo: T('"Cuide das minhas ovelhas"'), texto: T('Jesus perdoou Pedro e deu a ele uma missão: cuidar das pessoas com amor, como um pastor cuida das ovelhas.') },
        desenho: (n, feitos) => ({ fundo: PRAIA('day') + D.nuvem(200, 30, .9) + g(76, 194, 1, JESUS(1.75, n >= 3 ? 'abertos' : 'aponta')) + (n >= 3 ? g(150, 195, 1, PEDRO(1.65, 'cima', true)) : E.ajoelhado(150, 195, 1.65, '#4f7a9a', PEDRO(1, 'ora'), true)) + [0, 1, 2].map((i) => '<path transform="translate(' + (126 + i * 26) + ' 56) scale(1.2)" d="M0 7 C-13 -3 -6 -12 0 -5 C6 -12 13 -3 0 7Z" fill="' + (i < n ? '#e8503a' : '#ffffff') + '" ' + F + (i < n ? '' : ' opacity=".6"') + '/>').join('') + feitos.map((i) => D.ovelha(OV[i][0], OV[i][1], 1.15, true)).join(''),
          alvos: OV.map(([x, y], i) => ({ i, nome: T('Ovelha {n}', { n: i + 1 }), area: [x - 26, y - 34, 50, 40], svg: '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="24" ry="5" fill="#ffd54a" opacity=".85"/>' + D.ovelha(x, y, 1.15, true) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PRAIA('sunset') + g(118, 194, 1, JESUS(1.75, 'abertos')) + g(204, 195, 1, TOME(1.7, 'baixo', true)),
        sub: T('Para pensar'), pergunta: T('Você ficou com uma dúvida sobre Deus. O que pode fazer?'),
        opcoes: [T('Contar para Jesus em oração, ler a Bíblia e perguntar a alguém que o ama'), T('Ter vergonha e não falar nada'), T('Desistir de crer')], certa: 0, ref: 'João 20:27',
        explica: T('Ter dúvidas não afasta Jesus de você. Ele ajudou Tomé e pode ajudar você também.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Tomé'), T('Queria ver para crer'), T('Depois ele disse a Jesus: "Senhor meu e Deus meu!"'), 'João 20:28'],
        [T('Pedro'), T('Pulou do barco para chegar a Jesus'), T('Jesus o perdoou e pediu que ele cuidasse das suas ovelhas.'), 'João 21:7'],
        [T('O discípulo amado'), T('Reconheceu Jesus da praia'), T('Ele foi o primeiro a dizer: "É o Senhor!"'), 'João 21:7'],
        [T('Jesus'), T('Preparou pão e peixe na brasa'), T('Ele venceu a morte e continua cuidando dos seus amigos.'), 'João 21:9']];
      erros += await Painel.ligar(el, { arte: PRAIA('day') + g(46, 194, 1, TOME(1.5, 'abertos')) + g(112, 195, 1, PEDRO(1.5)) + g(178, 194, 1, JOAO(1.45, 'aponta', true)) + g(252, 194, 1, JESUS(1.6, 'abertos')),
        sub: T('Amigos de Jesus'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('tome'); Progresso.personagem('pedro'); Progresso.lugar('Mar da Galileia'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: PRAIA('gold') + D.raios(160, 80, '#fff', .3) + g(80, 195, 1, TOME(1.7, 'cima')) + g(160, 193, 1, JESUS(1.85, 'abertos')) + g(240, 195, 1, PEDRO(1.7, 'cima', true)),
        titulo: T('Jesus está vivo!'), texto: T('Tomé viu e creu. Nós cremos sem ver, e Jesus disse que quem crê assim é muito feliz! Ele está vivo, ouve você e quer ser seu amigo.'),
        verso: T('Felizes são os que não viram e creram.'), ref: 'João 20:29', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
