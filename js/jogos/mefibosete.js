/* Mefibosete à mesa do rei (2 Samuel 9; 4:4; 1 Samuel 20:14-17, 42). Aventura em etapas:
   1. Davi lembra a promessa feita a Jônatas (9:1). 2. Ziba, o servo que sabia (9:2-3). 3. Quem era Mefibosete (4:4).
   4. A viagem de Lo-Debar a Jerusalém (9:4-5), com Painel.tocar. 5. Diante do rei (9:6). 6. A promessa (9:7), com Painel.montar.
   7. As terras de volta (9:9-10), com Painel.tocar. 8. O convite (9:7, 10). 9. A mesa posta, com Painel.tocar.
   10. Como um dos filhos do rei (9:11). 11. Por que Davi fez isso? 12. Para pensar. 13. Quem foi quem.
   Época: Lo-Debar ficava em Gileade, do outro lado do Jordão. Davi tinha uma casa de pedra com madeira de cedro (5:11).
   Cuidado: a deficiência é mostrada com respeito, sem pena e sem cura inventada: ele foi honrado do jeito que era.
   A Bíblia não conta como foi a viagem nem o que havia na mesa: o jumento e os alimentos seguem o que era comum na época. */
Jogos.registrar('mefibosete', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const REI = (s, a, f) => R.veste(D.P(0, 0, { c: '#7a3a8a', b: '#f4c66a', d: true, h: 2, k: 1, r: 1, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#4a2056', '#f2cf5b'));
  const AZUL = '#5a8296';
  const MEFI = (s, a, f) => R.veste(D.P(0, 0, { c: AZUL, b: '#c9a46a', k: 1, h: 0, d: true, a: a || 'baixo', s, f }), R.barra('#38566a', '#f0dfae'));
  const ZIBA = (s, a, f) => R.veste(D.P(0, 0, { c: '#a8743f', b: '#5a3a1c', k: 2, h: 1, d: true, u: '#e6d3a4', a: a || 'baixo', s, f }), R.barra('#6a4420', '#f0dfae'));
  const FILHO = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#c0603f', '#4f8a6a', '#c9974a'][i % 3], b: '#e3c884', k: 1 + i % 2, h: i % 3, a: a || 'baixo', s, f }), R.barra(['#7f3a22', '#2c5a42', '#8a5f1f'][i % 3], '#f2e3b8'));
  const CAMPONES = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#8a7a5a', '#6b8a5a', '#a8623c'][i % 3], b: '#4f3a22', k: 1 + i % 2, h: i % 3, d: i % 2 === 0, u: i % 2 ? '#efe3c8' : 0, a: a || 'baixo', s, f }), R.barra('#4f3a22', '#e8dcc0'));
  /* muleta de madeira daquele tempo: vara com apoio */
  const MULETA = (x, y, s, rot) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + s + ')"><path d="M0 0 V-33 M-6 -33 H6" stroke="#22303c" stroke-width="5.200" stroke-linecap="round"/><path d="M0 0 V-33 M-6 -33 H6" stroke="#a0703f" stroke-width="2.800" stroke-linecap="round"/></g>';
  const DE_PE = (x, y, s, a, f) => g(x, y, f ? [-s, s] : s, MEFI(1, a || 'baixo') + [-1, 1].map((d) => g(0, 0, [d, 1], '<path d="M19 1 L9 -35 M5 -34 L13 -36.500" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M19 1 L9 -35 M5 -34 L13 -36.500" stroke="#a0703f" stroke-width="2.600" stroke-linecap="round"/><circle cx="13.500" cy="-18" r="3.600" fill="#c68a5c" ' + F + '/>')).join(''));
  /* a sala do rei: pedra clara, madeira de cedro e colunas; pela janela, a cidade */
  const SALA = (noite) => '<rect width="320" height="200" fill="#ead8b0"/><path d="M0 30 H320 M0 60 H320 M0 90 H320 M34 0 V30 M100 0 V30 M220 0 V30 M286 0 V30 M66 30 V60 M254 30 V60 M34 60 V90 M100 60 V90 M220 60 V90 M286 60 V90" stroke="#cdb684" stroke-width="1.600"/><rect y="96" width="320" height="56" fill="#a8683c"/><path d="M0 96 H320 M0 103 H320" stroke="#22303c" stroke-width="1.800"/><path d="M26 104 V152 M52 104 V152 M78 104 V152 M104 104 V152 M130 104 V152 M156 104 V152 M182 104 V152 M208 104 V152 M234 104 V152 M260 104 V152 M286 104 V152" stroke="#7f4a26" stroke-width="1.600"/>' +
    '<path d="M124 88 V36 H196 V88Z" fill="' + (noite ? '#2b3568' : '#9fd6f0') + '" ' + K + '/><path d="M125 87 V74 Q160 58 195 72 V87Z" fill="' + (noite ? '#4a5272' : '#c4cf94') + '"/>' + (noite ? '<g fill="#fff3c4"><circle cx="140" cy="46" r="1.500"/><circle cx="168" cy="50" r="1.500"/><circle cx="184" cy="43" r="1.200"/></g>' : '') + E.casa(136, 86, 16, 12, noite ? '#8a7f86' : '#e6cd9c') + E.casa(164, 86, 18, 15, noite ? '#968a90' : '#d9bd88') + '<path d="M119 88 H201" stroke="#22303c" stroke-width="7"/><path d="M119 88 H201" stroke="#c9a66a" stroke-width="4"/>' +
    [24, 296].map((x) => '<path d="M' + (x - 11) + ' 156 V26 H' + (x + 11) + ' V156Z" fill="#f3e6c8" ' + K + '/><path d="M' + (x + 4) + ' 27 V155" stroke="#d3c096" stroke-width="5"/><path d="M' + (x - 19) + ' 26 V10 H' + (x + 19) + ' V26Z" fill="#dcc48e" ' + K + '/><path d="M' + (x - 3) + ' 24 V16 q-8 -5 -10 2 q1 5 5 2 M' + (x + 3) + ' 24 V16 q8 -5 10 2 q-1 5 -5 2" stroke="#8f7436" stroke-width="2" fill="none"/><path d="M' + (x - 15) + ' 158 v-9 h30 v9Z" fill="#dcc48e" ' + K + '/>').join('') +
    '<rect y="152" width="320" height="48" fill="#cdb484"/><path d="M0 152 H320" ' + K + '/><path d="M0 170 H320 M0 186 H320 M50 152 L34 170 M112 152 L104 170 M208 152 L216 170 M270 152 L286 170 M70 170 L56 186 M160 170 V186 M250 170 L264 186" stroke="#ab9260" stroke-width="1.500"/>' + (noite ? '<rect width="320" height="200" fill="#ffb85a" opacity=".12"/>' : '');
  const TRONO = (x, y, s) => g(x, y, s, '<path d="M-44 0 H44 V-8 H-44Z" fill="#dcc48e" ' + K + '/><path d="M-22 -8 V-78 Q0 -90 22 -78 V-8Z" fill="#8a5230" ' + K + '/><path d="M-15 -14 V-72 Q0 -80 15 -72 V-14Z" fill="#b5463a" ' + F + '/><circle cy="-82" r="4.500" fill="#f2cf5b" ' + F + '/><path d="M-28 -8 V-34 H-19 V-8Z M28 -8 V-34 H19 V-8Z" fill="#a8683c" ' + F + '/>') + g(x, y - 8 * s, 1, R.noTrono(0, 0, s, '#7a3a8a', REI(1, 'aponta', x > 160)));
  /* Gileade: colinas verdes e a casa em Lo-Debar */
  const LODEBAR = D.ceu('day') + D.sol(282, 30, 13) + D.nuvem(70, 30, .8) + D.morros(106, '#b9c98a', '#98b06a') + D.chao(142, '#cdb67c') + R.carvalho(288, 152, .8) + E.casa(20, 152, 78, 66, '#d9bd88', '#a8483a') + E.casa(98, 150, 40, 42, '#e6cd9c') + D.arbusto(152, 152, .8);
  const LEMBRA = SALA() + '<g transform="translate(250 62)"><g opacity=".93"><path d="M-62 20 Q-74 -4 -52 -18 Q-46 -46 -12 -44 Q12 -58 34 -42 Q62 -40 60 -12 Q72 14 48 28 Q28 44 0 36 Q-34 46 -62 20Z" fill="#fff" ' + F + '/></g><circle cx="-58" cy="46" r="7" fill="#fff" ' + F + '/><circle cx="-70" cy="60" r="4.500" fill="#fff" ' + F + '/>' + g(-20, 30, 1, R.veste(D.P(0, 0, { c: '#3f6b57', b: '#d9b13b', k: 1, h: 0, d: true, a: 'abertos', s: 1.05 }), R.barra('#264536', '#f2cf5b'))) + g(24, 30, 1, D.P(0, 0, { c: '#d9b56a', b: '#8a5a32', h: '#b5562a', k: 1, a: 'segura', s: 1, f: true })) + '</g>';
  /* a mesa baixa do rei, com almofadas; os pratos ocupam lugares fixos */
  const PAO = (x, y) => g(x, y, 1, '<ellipse rx="19" ry="6" fill="#fffaf0" ' + F + '/><path d="M-15 -1 Q-13 -13 0 -13 Q13 -13 15 -1Z" fill="#d9a560" ' + F + '/><path d="M-7 -9 l3 5 M0 -11 l3 5 M7 -10 l2 5" stroke="#9a6a34" stroke-width="1.500"/>');
  const UVA = (x, y) => { let u = ''; [[-9, -4], [-3, -4], [3, -4], [9, -4], [-6, -9], [0, -9], [6, -9], [-3, -14], [3, -14]].forEach((p, i) => { u += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="' + ['#7a3f9a', '#8d4fb0'][i % 2] + '" stroke="#3a1f52" stroke-width="1.100"/>'; }); return g(x, y, 1, '<ellipse rx="19" ry="6" fill="#c9774a" ' + F + '/>' + u + '<path d="M0 -17 v-5 M1 -18 q9 -7 11 1 q-6 5 -11 -1Z" fill="#6aa84f" ' + F + '/>'); };
  const JARRA = (x, y) => g(x, y, 1, '<path d="M-7 3 Q-14 -10 -6 -19 L-7 -27 H7 L6 -19 Q14 -10 7 3Z" fill="#b5673a" ' + F + '/><path d="M7 -24 q10 2 5 12" stroke="#22303c" stroke-width="3.600" fill="none"/><path d="M7 -24 q10 2 5 12" stroke="#b5673a" stroke-width="1.600" fill="none"/><path d="M-10 -11 H10" stroke="#f0dfae" stroke-width="1.800"/>');
  const FIGO = (x, y) => g(x, y, 1, '<ellipse rx="19" ry="6" fill="#dcc48e" ' + F + '/>' + [-9, 0, 9].map((a, i) => '<path d="M' + a + ' ' + (-14 - i % 2 * 3) + ' q2 4 5 7 q1 8 -5 8 q-6 0 -5 -8 q3 -3 5 -7Z" fill="#6a4a7a" ' + F + '/>').join(''));
  const QUEIJO = (x, y) => g(x, y, 1, '<ellipse rx="19" ry="6" fill="#c9774a" ' + F + '/><path d="M-13 -2 V-10 Q0 -17 13 -10 V-2 Q0 4 -13 -2Z" fill="#fff3d0" ' + F + '/><path d="M-13 -10 Q0 -4 13 -10" stroke="#d9c48e" stroke-width="1.500" fill="none"/>');
  const PRATOS = [['Pão', PAO], ['Uvas', UVA], ['Jarra', JARRA], ['Figos', FIGO], ['Queijo', QUEIJO]], PX = (i, n) => 160 + (i - (n - 1) / 2) * 44;
  const TODOS = (n) => PRATOS.slice(0, n).map((p, i) => p[1](PX(i, n), 160)).join('');
  const MESA = (coisas) => '<path d="M52 156 H268 L284 176 H36Z" fill="#a8683c" ' + K + '/><path d="M36 176 H284 V184 H36Z" fill="#8a5230" ' + K + '/><path d="M58 161 H262 M50 169 H270" stroke="#8a5230" stroke-width="1.400"/><path d="M50 184 V198 M270 184 V198" stroke="#22303c" stroke-width="10"/><path d="M50 184 V197 M270 184 V197" stroke="#8a5230" stroke-width="6"/>' + (coisas || '');
  /* todos à mesa: rei no meio, filhos do rei e Mefibosete ao lado dele */
  const ALMOCO = (com, a, noite, coisas) => SALA(noite) + g(56, 176, 1, FILHO(0, 1.35, a ? 'cima' : 'segura')) + g(108, 176, 1, com ? MEFI(1.4, a || 'baixo') : '') + g(164, 176, 1, REI(1.5, a ? 'abertos' : 'segura')) + g(220, 176, 1, FILHO(1, 1.35, a ? 'cima' : 'segura')) + g(266, 176, 1, FILHO(2, 1.3, 'segura', true)) + MESA(coisas) + (com ? MULETA(18, 196, 1.250, 7) : '');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: LEMBRA + g(96, 197, 1, REI(1.9, 'segura')),
        titulo: T('Mefibosete à mesa do rei'), quem: T('Davi'), fala: T('Jônatas foi o meu melhor amigo, e eu prometi cuidar da família dele. Será que ainda existe alguém da casa de Saul, para eu ser bondoso com ele por amor de Jônatas?'), ref: '2 Samuel 9:1', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA() + TRONO(230, 176, 1.25) + g(96, 197, 1, ZIBA(1.7, 'aponta')),
        sub: T('Quem sabia a resposta'), pergunta: T('Chamaram Ziba, que tinha sido servo do rei Saul. O que ele contou a Davi?'),
        opcoes: [T('Ainda vive um filho de Jônatas'), T('Não sobrou ninguém'), T('Todos foram morar no Egito')], certa: 0, ref: '2 Samuel 9:2-4',
        explica: T('O filho de Jônatas se chamava Mefibosete e morava longe, num lugar chamado Lo-Debar.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: LODEBAR + DE_PE(196, 196, 1.75, 'baixo'),
        sub: T('Um homem em Lo-Debar'), pergunta: T('Quando era pequeno, Mefibosete caiu durante uma fuga e machucou os dois pés. Desde então, andava com dificuldade. Quantos anos ele tinha nesse dia?'),
        opcoes: [T('Cinco anos'), T('Vinte anos'), T('Quarenta anos')], certa: 0, ref: '2 Samuel 4:4',
        explica: T('Ele cresceu e teve um filho chamado Mica. Mefibosete era neto de um rei, mas morava longe do palácio.') });
      if (!c.vivo()) return;
      const NV = [3, 4, 5][nv], ROTA = [[244, 80], [194, 92], [146, 106], [98, 126], [50, 150]], IDX = [[0, 2, 4], [0, 1, 3, 4], [0, 1, 2, 3, 4]][nv];
      const MAPA = '<rect width="320" height="200" fill="#d9c78c"/><path d="M0 0 H120 Q96 60 118 110 T92 200 H0Z" fill="#cbb87a"/><path d="M196 0 Q174 40 190 78 T176 130 Q170 142 172 156 L196 158 Q198 144 200 132 Q218 104 208 76 T214 0Z" fill="#5aa5c8" ' + F + '/><path d="M156 156 Q150 190 162 204 H222 Q220 176 206 156Z" fill="#4a90b4" ' + F + '/><g class="jg-onda"><path d="M172 178 q8 -3 16 0 M184 190 q8 -3 16 0 M196 40 q5 -2 9 0 M192 108 q5 -2 9 0" stroke="#dff2fa" stroke-width="1.800" fill="none"/></g>' + D.arbusto(238, 40, .8, '#7f9a4c') + D.arbusto(300, 104, .8, '#7f9a4c') + D.arbusto(250, 130, .7, '#8fa85a') + D.palmeira(140, 140, .55) + D.arbusto(66, 60, .8, '#8fa85a') + D.arbusto(120, 34, .7, '#8fa85a') + D.arbusto(108, 184, .7, '#8fa85a') + E.casa(278, 44, 32, 28, '#e6cd9c') +
        g(34, 122, 1, '<path d="M-34 18 Q-22 -4 0 -6 Q24 -4 36 18Z" fill="#b9a56a" ' + F + '/>' + E.casa(-18, -4, 15, 16, '#ead3a2') + E.casa(2, -4, 16, 20, '#e0c590')) + R.muro(8, 130, 52, 14, '#d8c490', true) + '<path d="M282 64 Q262 78 244 80 T194 92 T146 106 T98 126 T50 150" fill="none" stroke="#8a6a3c" stroke-width="3.200" stroke-dasharray="3 8" stroke-linecap="round"/>';
      await Painel.tocar(el, { sub: T('De Lo-Debar a Jerusalém'), ref: '2 Samuel 9:5', titulo: T('Leve Mefibosete até o rei'), total: NV,
        texto: T('Davi mandou buscá-lo. A viagem passava pelas colinas de Gileade e pelo rio Jordão. Toque em cada parada do caminho.'),
        fim: { titulo: T('Chegaram a Jerusalém!'), texto: T('Mefibosete devia estar com o coração batendo forte. O que será que o rei queria com ele?') },
        desenho: (n) => { const p = n ? ROTA[IDX[n - 1]]  : [276, 74], q = ROTA[IDX[n]]; return { fundo: MAPA, frente: g(p[0] + (n >= NV ? 34 : 14), p[1] + (n >= NV ? 32 : 6), 1, R.montado(0, 0, .82, AZUL, MEFI(1, 'segura'), true)),
          alvos: n >= NV ? [] : [{ i: n, nome: T('Parada {n}', { n: n + 1 }), area: [q[0] - 25, q[1] - 25, 50, 50], svg: '<circle class="an-pulsa" cx="' + q[0] + '" cy="' + q[1] + '" r="20" fill="#ffd54a" opacity=".8"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="11" fill="#b5463a" ' + K + '/><text x="' + q[0] + '" y="' + (q[1] + 5) + '" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="14" fill="#fff">' + (n + 1) + '</text>' }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA() + TRONO(236, 176, 1.25) + E.curvado(104, 194, 1.55, AZUL, '#2a1a10') + MULETA(38, 192, 1.4, 72) + MULETA(44, 198, 1.4, 78),
        sub: T('Diante do rei'), pergunta: T('Mefibosete se curvou até o chão. Ele era neto de Saul, que tinha perseguido Davi. Quais foram as primeiras palavras do rei?'),
        opcoes: [T('"Mefibosete! Não tenha medo."'), T('"O que você está fazendo aqui?"'), T('"Volte para a sua casa."')], certa: 0, ref: '2 Samuel 9:6-7',
        explica: T('Davi chamou Mefibosete pelo nome. Ele não quis vingança: quis fazer o bem.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: SALA() + g(214, 197, 1, REI(1.85, 'abertos', true)) + DE_PE(108, 197, 1.7, 'baixo'),
        sub: T('Uma promessa cumprida'), titulo: T('Monte as palavras de Davi'), texto: T('O rei disse por que tinha mandado chamar Mefibosete. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Não tenha medo:'), T('serei bondoso com você'), T('por amor de Jônatas.')] : [T('Não tenha medo:'), T('serei bondoso com você'), T('por amor de Jônatas,'), T('o seu pai.')] });
      if (!c.vivo()) return;
      const NT = [3, 4, 5][nv], TX = (i) => 160 + (i - (NT - 1) / 2) * 62;
      await Painel.tocar(el, { sub: T('As terras de volta'), ref: '2 Samuel 9:9-10', titulo: T('Prepare os campos da família'), total: NT,
        texto: T('Davi devolveu a Mefibosete todas as terras do avô. Ziba, os seus quinze filhos e os seus vinte servos iam cuidar da plantação. Toque em cada campo.'),
        fim: { titulo: T('Os campos estão dourados!'), texto: T('Agora a família de Mefibosete tinha terra, trabalho e alimento.') },
        desenho: (n, feitos) => { const campo = (i, ok) => { const x = TX(i), w = 27; let s = '<path d="M' + (x - w + 4) + ' 146 H' + (x + w - 4) + ' L' + (x + w) + ' 192 H' + (x - w) + 'Z" fill="' + (ok ? '#c9a24a' : '#a5774a') + '" ' + F + '/>'; if (ok) { for (let r = 0; r < 3; r++) for (let j = 0; j < 5; j++) { const a = x - 20 + j * 10, b = 160 + r * 14; s += '<path d="M' + a + ' ' + b + ' v-12" stroke="#8f7020" stroke-width="1.800"/><ellipse cx="' + a + '" cy="' + (b - 14) + '" rx="2.800" ry="5.500" fill="#f2cf5b" stroke="#8a6a24" stroke-width="1"/>'; } } else s += '<path d="M' + (x - 22) + ' 158 h44 M' + (x - 23) + ' 169 h46 M' + (x - 24) + ' 180 h48" stroke="#7a5230" stroke-width="2.200" stroke-dasharray="6 3"/>'; return s; };
          return { fundo: D.ceu(n >= NT ? 'gold' : 'day') + D.sol(40, 30, 13) + D.morros(98, '#b9c98a', '#98b06a') + D.chao(126, '#c4b070') + E.casa(234, 128, 40, 36, '#e6cd9c', '#5a86ad') + R.carvalho(296, 134, .62) + g(70, 138, 1, CAMPONES(0, .95, n >= NT ? 'cima' : 'segura')) + g(112, 136, 1, CAMPONES(1, .95)) + g(152, 138, 1, ZIBA(1.05, 'aponta')) + g(196, 136, 1, CAMPONES(2, .95, n >= NT ? 'cima' : 'baixo', true)) + feitos.map((i) => campo(i, true)).join(''),
            alvos: Array.from({ length: NT }, (_, i) => ({ i, nome: T('Campo {n}', { n: i + 1 }), area: [TX(i) - 28, 144, 56, 52], svg: '<ellipse class="an-pulsa" cx="' + TX(i) + '" cy="190" rx="29" ry="7" fill="#ffd54a" opacity=".85"/>' + campo(i, false) })).filter((a) => !feitos.includes(a.i)) }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA() + g(214, 197, 1, REI(1.85, 'aponta', true)) + DE_PE(108, 197, 1.7, 'baixo'),
        sub: T('O convite'), pergunta: T('Davi ainda tinha uma surpresa. Onde Mefibosete comeria todos os dias, dali em diante?'),
        opcoes: [T('À mesa do rei'), T('Do lado de fora da porta'), T('Sozinho, em Lo-Debar')], certa: 0, ref: '2 Samuel 9:7',
        explica: T('Comer à mesa do rei era uma grande honra. E não era só por um dia: era para sempre!') });
      if (!c.vivo()) return;
      const NP = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('A mesa do rei'), ref: '2 Samuel 9:10', titulo: T('Ponha a mesa'), total: NP,
        texto: T('Está quase na hora de comer! Toque em cada alimento para levá-lo à mesa.'),
        fim: { titulo: T('A mesa está pronta!'), texto: T('E há um lugar guardado para Mefibosete, bem ao lado do rei.') },
        desenho: (n, feitos) => ({ fundo: '<g transform="translate(0 -36)">' + ALMOCO(false, n >= NP ? 'abertos' : 0, false, feitos.map((i) => PRATOS[i][1](PX(i, NP) , 160)).join('')) + '</g><rect y="163" width="320" height="37" fill="#cdb484"/><path d="M0 163 H320" stroke="#ab9260" stroke-width="1.500"/>' + (n >= NP ? '' : '<path d="M14 192 H306 L312 200 H8Z" fill="#d9b06a" ' + F + '/>'),
          alvos: PRATOS.slice(0, NP).map((p, i) => { const x = 160 + (i - (NP - 1) / 2) * 60; return { i, nome: [T('O pão'), T('As uvas'), T('A jarra'), T('Os figos'), T('O queijo')][i], area: [x - 28, 152, 56, 46], svg: '<ellipse class="an-pulsa" cx="' + x + '" cy="186" rx="27" ry="10" fill="#ffd54a" opacity=".9"/>' + p[1](x, 186) }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: ALMOCO(true, 'abertos', true, TODOS(5)),
        sub: T('Um lugar para sempre'), titulo: T('Como um dos filhos do rei'), fala: T('Mefibosete passou a morar em Jerusalém e comia sempre à mesa de Davi, como um dos filhos do rei. Os seus pés continuaram machucados, mas ele tinha um lugar de honra.'), ref: '2 Samuel 9:11-13' });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: LEMBRA + g(74, 197, 1, REI(1.75, 'abertos')) + DE_PE(152, 197, 1.6, 'baixo', true),
        sub: T('Bondade de graça'), pergunta: T('Por que Davi foi tão bondoso com Mefibosete?'),
        opcoes: [T('Porque amava Jônatas e cumpria o que prometia'), T('Porque Mefibosete pagou muito dinheiro'), T('Porque ele ganhou uma corrida')], certa: 0, ref: '1 Samuel 20:14-17',
        explica: T('Mefibosete não precisou fazer nada para merecer. Com Deus também é assim: ele nos chama pelo nome e nos dá um lugar à mesa por causa de Jesus.') });
      if (!c.vivo()) return;
      const CADEIRA = g(0, 0, 1, '<circle cx="-4" cy="-13" r="13" fill="#e8f0f4" ' + K + '/><circle cx="-4" cy="-13" r="8.500" fill="none" stroke="#8fa3ad" stroke-width="1.300"/><path d="M-4 -26 V0 M-17 -13 H9" stroke="#8fa3ad" stroke-width="1.300"/><circle cx="-4" cy="-13" r="2.500" fill="#22303c"/><circle cx="18" cy="-4" r="4" fill="#e8f0f4" ' + F + '/><path d="M-18 -44 V-15 H16 L18 -6" stroke="#22303c" stroke-width="5" fill="none"/><path d="M-18 -44 V-15 H16 L18 -6" stroke="#d9483a" stroke-width="2.400" fill="none"/><path d="M-18 -44 h-5" stroke="#22303c" stroke-width="4"/>');
      const NA_CADEIRA = (x, y, s) => g(x, y, s, g(-1, -13, .92, '<clipPath id="mf-c"><rect x="-60" y="-90" width="120" height="74"/></clipPath><g clip-path="url(#mf-c)">' + D.P(0, 0, { c: '#5f9a4a', b: '#3f6434', k: 2, h: 0, a: 'cima' }) + '</g>') + '<path d="M-10 -30 Q4 -34 15 -27 L18 -8 H9 L6 -18 H-10Z" fill="#3f5f86" ' + F + '/><path d="M8 -8 h11 q3 4 -1 5 h-10Z" fill="#7a4a24" ' + F + '/>' + CADEIRA);
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(116, '#c9d8a0', '#a8c47c') + D.sol(276, 34, 14) + D.arvore(40, 152, 1.4) + g(92, 196, 1, R.veste(D.P(0, 0, { c: '#c0703f', b: '#7a4a24', k: 0, h: 2, m: 1, a: 'abertos', s: 1.4 }), R.barra('#7f4522', '#f0d9a4'))) + NA_CADEIRA(176, 196, 1.45) + g(256, 196, 1, R.veste(D.P(0, 0, { c: '#5a86ad', b: '#c9b06a', k: 1, h: 1, a: 'cima', s: 1.4, f: true }), R.barra('#3a5f80', '#f0e2b8'))) + '<circle cx="222" cy="188" r="9" fill="#ffc83a" ' + K + '/><path d="M214 185 q8 6 16 0 M222 179 v18" stroke="#c94f4f" stroke-width="2" fill="none"/>',
        sub: T('Para pensar'), pergunta: T('Um colega usa cadeira de rodas e quer brincar com vocês. O que combina com esta história?'),
        opcoes: [T('Chamar o colega e combinar juntos uma brincadeira para todos'), T('Pedir que ele só olhe de longe'), T('Decidir por ele, sem perguntar nada')], certa: 0, ref: 'Efésios 4:32',
        explica: T('Perguntar "como você gosta de brincar?" é um ótimo começo. Na mesa de Deus há lugar para todos!') });
      if (!c.vivo()) return;
      const pares = [
        [T('Mefibosete'), T('Comia sempre à mesa do rei'), T('Ele era filho de Jônatas e pai de Mica.'), '2 Samuel 9:11-13'],
        [T('Davi'), T('Cumpriu a promessa ao amigo'), T('Ele procurou alguém para fazer o bem.'), '2 Samuel 9:1'],
        [T('Jônatas'), T('Era o melhor amigo de Davi'), T('Os dois tinham prometido cuidar da família um do outro.'), '1 Samuel 20:42'],
        [T('Ziba'), T('Cuidou das terras da família'), T('Ele trabalhava com os seus filhos e servos.'), '2 Samuel 9:9-10']];
      erros += await Painel.ligar(el, { arte: SALA() + DE_PE(66, 197, 1.6, 'baixo') + g(150, 197, 1, REI(1.75, 'abertos')) + g(230, 197, 1, ZIBA(1.6, 'baixo', true)) + g(280, 196, 1, FILHO(0, 1.4, 'baixo', true)),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('mefibosete'); Progresso.personagem('davi'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: ALMOCO(true, 'cima', true, TODOS(5)),
        titulo: T('Há um lugar para você'), texto: T('Davi não esqueceu a promessa, e Mefibosete deixou de se sentir esquecido. Deus também nunca se esquece de você: por causa de Jesus, você pode sentar-se à mesa dele.'),
        verso: T('Não tenha medo. Serei bondoso com você, e você comerá sempre à minha mesa.'), ref: '2 Samuel 9:7', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
