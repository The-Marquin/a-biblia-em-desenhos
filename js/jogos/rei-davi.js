/* O rei Davi leva a arca a Jerusalém (2 Samuel 6; 1 Crônicas 15–16; Salmos 23 e 24). Aventura em etapas:
   1. Davi quer buscar a arca. 2. O jeito certo de levar: nos ombros dos levitas (1 Crônicas 15:2, 15).
   3. Os músicos (15:16, 28), com Painel.tocar. 4. Salmos 24, com Painel.montar. 5. Davi dança (2 Samuel 6:14-16).
   6. O pão para o povo (6:19), com Painel.tocar. 7. Salmos 23, com Painel.montar. 8. A promessa (7:16).
   Época: Jerusalém pequena, no alto do monte, ainda sem templo; a arca fica numa tenda (6:17).
   Instrumentos: lira de madeira, trombeta de prata reta, címbalos de bronze, tamborim de couro e flauta dupla. */
Jogos.registrar('rei-davi', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const CINTO = (c) => '<path d="M-3 -21 L-4 -9 M1 -22 L2 -10" stroke="' + c + '" stroke-width="2.6" stroke-linecap="round"/>';

  const LINHO = '#fbf6e8';
  const REI = (s, a, f) => R.veste(D.P(0, 0, { c: '#7a3a8a', b: '#f4c66a', d: true, h: 2, k: 1, r: 1, a: a || 'baixo', s: s || 1, f }), R.LISTRAS + R.barra('#4a2056', '#f2cf5b') + CINTO('#f4c66a'));
  /* Davi na festa: sem o manto de rei, com o éfode de linho (6:14) */
  const DAVI = (s, a, f) => R.veste(D.P(0, 0, { c: LINHO, b: '#d9b13b', d: true, h: 2, k: 1, a: a || 'cima', s: s || 1, f }), R.barra('#c9a24a', '#fffaf0') + CINTO('#d9b13b') + '<path d="M-6 -20 L-7.500 -11 M6 -20 L7.500 -11" stroke="#d3c6a2" stroke-width="1.300"/>');
  const LEVITA = (i, s, a, f) => R.veste(D.P(0, 0, { c: LINHO, b: '#3a6aa0', u: '#f2ead6', d: true, k: 1 + i % 2, h: i % 2, a: a || 'baixo', s: s || 1, f }), R.barra('#3a6aa0', '#f2ead6') + CINTO('#3a6aa0'));
  const POVO = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#5a7a8a', '#a8683a', '#6b8a5a', '#8a5a7a', '#b5903a'][i % 5], b: '#5a3a1c', m: i % 2, v: i % 2 ? '#e9d8b4' : 0, u: i % 4 === 2 ? '#efe3c8' : 0, k: (i + 1) % 3, h: i % 3, d: i % 2 === 0, a: a || 'baixo', s: s || .9, f }), R.barra(['#36505c', '#6a3d1c', '#3f5535', '#573350', '#735a1e'][i % 5], '#f0dfae'));
  /* a arca: caixa coberta de ouro, com a tampa, os dois querubins e as argolas das varas (Êxodo 25:10-22) */
  const ARCA = '<rect x="-23" y="-50" width="46" height="26" rx="1.5" fill="#e8b23a" ' + K + '/><path d="M-18 -45 H18 V-29 H-18Z" fill="none" stroke="#b98420" stroke-width="1.8"/><path d="M-9 -45 V-29 M0 -45 V-29 M9 -45 V-29" stroke="#b98420" stroke-width="1.2"/><rect x="-26" y="-55" width="52" height="6" fill="#ffd54a" ' + K + ' stroke-width="1.8"/>' +
    [-1, 1].map((d) => '<g transform="scale(' + d + ' 1)"><path d="M-21 -55 Q-21 -66 -16 -67 Q-11 -66 -11 -55Z" fill="#f2c64a" ' + K + ' stroke-width="1.6"/><circle cx="-15" cy="-69" r="3.6" fill="#ffe08a" ' + K + ' stroke-width="1.5"/><path d="M-15 -63 Q-8 -77 -1 -73 Q-5 -66 -13 -59Z" fill="#ffd54a" ' + K + ' stroke-width="1.5"/><path d="M-12 -63 Q-7 -70 -3 -71" stroke="#b98420" stroke-width="1" fill="none"/></g>').join('');
  const VARA = (y) => '<path d="M-58 ' + y + ' H58" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M-58 ' + y + ' H58" stroke="#d9a53a" stroke-width="3" stroke-linecap="round"/>';
  const CORTEJO = (s) => '<g transform="scale(' + s + ')">' + g(-38, -7, LEVITA(1, .96)) + g(48, -7, LEVITA(0, .96)) + VARA(-43) + ARCA + g(-48, 0, LEVITA(0)) + g(38, 0, LEVITA(1)) + VARA(-35) + '<g fill="#e0a97c" stroke="#22303c" stroke-width="1.6"><circle cx="-41" cy="-35" r="3.4"/><circle cx="45" cy="-35" r="3.4"/></g></g>';
  /* Jerusalém de Davi: cidade pequena e murada de pedra no alto do monte, com casas de terraço; sem templo */
  const CIDADE = (y, s, aberta) => '<g transform="translate(228 ' + y + ') scale(' + s + ')"><path d="M-120 60 Q-92 12 -58 2 H64 Q96 14 126 60Z" fill="#b9a56a" ' + K + '/><path d="M-96 44 Q-60 28 -30 36 M20 32 Q56 26 96 44 M-78 24 Q-56 16 -34 18 M36 16 Q58 16 78 26" stroke="#9c8850" stroke-width="2" fill="none"/>' + D.arbusto(-84, 40, .5, '#7f9a4c') + D.arbusto(84, 38, .5, '#7f9a4c') + E.casa(-54, -14, 28, 24, '#e0c590') + E.casa(-28, -14, 24, 34, '#ead3a2') + E.casa(14, -14, 26, 36, '#ead3a2') + E.casa(38, -14, 24, 24, '#d9bd88') + R.muro(-62, 5, 126, 24, '#d8c490', true) +
    '<rect x="-14" y="-32" width="30" height="37" fill="#cdb67e" ' + K + '/><path d="M-14 -32 v-6 h6 v6 M-2 -32 v-6 h6 v6 M10 -32 v-6 h6 v6" fill="#cdb67e" ' + F + '/><path d="M-8 5 V-12 Q1 -24 10 -12 V5Z" fill="' + (aberta ? '#fff0b8' : '#6b4a2c') + '" ' + K + ' stroke-width="2"/>' + (aberta ? '' : '<path d="M1 -18 V5" stroke="#22303c" stroke-width="1.6"/>') + '</g>';
  const CAMINHO = (ceu, aberta) => D.ceu(ceu || 'day') + D.nuvem(24, 34, .8) + D.morros(120, '#d6cf9c', '#b9b878') + CIDADE(86, .92, aberta) + '<rect y="142" width="320" height="58" fill="#cdb67c"/><path d="M0 142 H320" stroke="#22303c" stroke-width="2.2"/><path d="M196 142 Q228 112 226 92 L234 92 Q240 114 226 142Z" fill="#ead9ac" stroke="#22303c" stroke-width="1.6"/><path d="M0 178 Q90 164 196 142 H226 Q170 172 60 200 H0Z" fill="#ead9ac"/>' + R.carvalho(16, 150, .5) + D.arbusto(304, 150, .8, '#8fa85a') + D.pedra(286, 166, 6);
  /* a tenda que Davi armou para a arca (6:17) */
  const TENDA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-66 0 L-58 -62 Q0 -86 58 -62 L66 0Z" fill="#8a5a6a" ' + K + '/><path d="M-58 -62 L-28 0 H-66Z M58 -62 L28 0 H66Z" fill="#a86f7e" ' + K + '/><path d="M-32 0 L-22 -60 Q0 -66 22 -60 L32 0Z" fill="#4a2c3a" ' + K + '/><path d="M-60 -52 Q0 -76 60 -52" stroke="#f4c66a" stroke-width="3" fill="none"/><path d="M-58 -62 L-84 2 M58 -62 L84 2" stroke="#22303c" stroke-width="1.8"/></g>';
  const PRACA = D.ceu('gold') + D.morros(104, '#d6cf9c', '#b9b878') + E.casa(42, 146, 40, 60, '#ead3a2') + E.casa(-4, 146, 50, 44, '#e0c590', '#5a7a8a') + E.casa(240, 146, 44, 54, '#ead3a2') + E.casa(278, 146, 46, 42, '#d9bd88', '#a8483a') + TENDA(160, 148, 1.02) + D.chao(146, '#d8c28c') + '<path d="M0 166 H320 M0 184 H320 M40 146 L30 166 M112 146 L108 166 M208 146 L212 166 M284 146 L294 166 M74 166 L66 184 M160 166 V184 M248 166 L258 184" stroke="#b89f66" stroke-width="1.500" fill="none"/>';
  /* instrumentos, desenhados sobre a pessoa (pés em 0,0) */
  const TOCA = [
    ['Lira', 'segura', g(11, -29, '<path d="M-7 9 H8 Q11 9 11 5 L8 -4 H-7 L-10 5 Q-10 9 -7 9Z" fill="#a8683a" ' + K + ' stroke-width="1.8"/><path d="M-6 -4 Q-10 -16 -7 -23 M7 -4 Q12 -14 11 -21" stroke="#22303c" stroke-width="4.4" fill="none"/><path d="M-6 -4 Q-10 -16 -7 -23 M7 -4 Q12 -14 11 -21" stroke="#c98a4a" stroke-width="2" fill="none"/><path d="M-10 -22 L14 -20" stroke="#22303c" stroke-width="4"/><path d="M-10 -22 L14 -20" stroke="#8a5230" stroke-width="2"/><path d="M-4 -21 V4 M-.5 -21 V4 M3 -20.5 V4 M6 -20 V4" stroke="#fff6dc" stroke-width=".9"/>')],
    ['Trombeta de prata', 'segura', '<path d="M3 -42 L31 -53" stroke="#22303c" stroke-width="4.6"/><path d="M3 -42 L31 -53" stroke="#dfe6ea" stroke-width="2.4"/><path d="M28 -54 L40 -62 L43 -51 L30 -50Z" fill="#dfe6ea" ' + K + ' stroke-width="1.6"/>'],
    ['Címbalos', 'segura', '<g ' + K + ' stroke-width="1.7"><ellipse cx="-6" cy="-26" rx="4" ry="9.5" fill="#d9a53a"/><ellipse cx="6" cy="-26" rx="4" ry="9.5" fill="#f2c64a"/></g><path d="M-10 -26 h-3 M10 -26 h3" stroke="#7a4a24" stroke-width="2.4"/>'],
    ['Tamborim', 'segura', '<circle cx="9" cy="-28" r="9.5" fill="#a8683a" ' + K + ' stroke-width="1.8"/><circle cx="9" cy="-28" r="7" fill="#f2e2c0" stroke="#22303c" stroke-width="1.1"/><path d="M4 -31 Q9 -34 13 -30" stroke="#d9c08a" stroke-width="1.6" fill="none"/>'],
    ['Flauta dupla', 'segura', '<path d="M0 -41 L-7 -21 M1 -41 L8 -21" stroke="#22303c" stroke-width="4.4" stroke-linecap="round"/><path d="M0 -41 L-7 -21 M1 -41 L8 -21" stroke="#d9b06a" stroke-width="2.4" stroke-linecap="round"/><path d="M-3 -33 l1 .4 M-4.4 -28 l1 .4 M4 -33 l1 -.4 M5.6 -28 l1 -.4" stroke="#22303c" stroke-width="1.6"/>']];
  const NOTA = (x, y, c) => D.an('an-nota', '<g transform="translate(' + x + ' ' + y + ')"><path d="M-3 4 V-12 L8 -15 V1" fill="none" stroke="#22303c" stroke-width="4.4" stroke-linejoin="round"/><path d="M-3 4 V-12 L8 -15 V1" fill="none" stroke="' + c + '" stroke-width="2"/><ellipse cx="-6" cy="5" rx="4.4" ry="3.2" fill="' + c + '" stroke="#22303c" stroke-width="1.4"/><ellipse cx="5" cy="2" rx="4.4" ry="3.2" fill="' + c + '" stroke="#22303c" stroke-width="1.4"/></g>');
  const CORES = ['#ffd54a', '#8fd4f0', '#f4a3b8', '#a8dc8c', '#ffb070'];
  const MUSICO = (i, s, a) => LEVITA(i, s, a || TOCA[i][1]) + '<g transform="scale(' + s + ')">' + TOCA[i][2] + '</g>';
  const PAO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse rx="10" ry="5.6" fill="#d9a560" ' + K + ' stroke-width="1.8"/><path d="M-5 -2 q2 -2 4 0 M2 -1.6 q2 -2 4 0" stroke="#9a6a34" stroke-width="1.3" fill="none"/></g>';
  const PASTO = D.ceu('dawn') + D.sol(262, 48, 17) + D.morros(118, '#c4dc9c', '#8fbf6a') + '<path d="M176 200 C206 178 182 164 222 152 S258 138 270 130 L286 132 C276 146 250 150 246 160 S238 184 250 200Z" fill="#7cc4e8" stroke="#22303c" stroke-width="2"/><g class="jg-onda"><path d="M212 172 q6 -3 12 0 M206 190 q8 -3 16 0 M240 152 q5 -2 10 0" stroke="#e6f5fc" stroke-width="2" fill="none"/></g>' + R.carvalho(32, 156, .85) + D.ovelha(148, 176, .95) + D.ovelha(286, 184, 1.05, true) + D.ovelha(142, 196, .8, true);

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMINHO('dawn') + g(74, 194, REI(1.55, 'aponta')) + g(136, 194, POVO(0, 1.35, 'baixo', true)) + g(176, 194, POVO(1, 1.3, 'baixo', true)),
        titulo: T('Um rei com saudade de Deus por perto'), fala: T('Davi agora era rei e morava em Jerusalém. Mas a arca de Deus, o sinal de que Deus estava com o seu povo, continuava longe dali. Davi decidiu: "Vamos trazer a arca para a cidade!"'), ref: '2 Samuel 6:2', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMINHO('day') + g(160, 194, CORTEJO(1.12)) + g(42, 194, REI(1.4, 'aponta')),
        sub: T('O jeito certo'), pergunta: T('Na primeira vez, puseram a arca num carro de bois, e tudo terminou em tristeza. Como Deus tinha mandado levar a arca?'),
        opcoes: [T('Nos ombros dos levitas, com varas'), T('Num carro puxado por cavalos'), T('Num barco pelo rio')], certa: 0, ref: '1 Crônicas 15:13-15',
        explica: T('Davi aprendeu que não basta ter vontade de agradar a Deus: é preciso ouvir o que ele diz. Desta vez, os levitas levaram a arca como Moisés tinha ensinado.') });
      if (!c.vivo()) return;
      const NM = [3, 4, 5][nv], mx = (i) => 320 * (i + .5) / NM - 4;
      await Painel.tocar(el, { sub: T('A música do caminho'), ref: '1 Crônicas 15:16', titulo: T('Chame os músicos'), total: NM,
        texto: T('Davi pediu cantores e instrumentos para uma grande festa. Toque em cada músico para ele começar.'),
        fim: { titulo: T('Que alegria!'), texto: T('Todo o Israel levou a arca com gritos de alegria, ao som de trombetas, címbalos, liras e flautas. Eles tocavam para Deus.') },
        desenho: (n, feitos) => ({
          fundo: CAMINHO('day', n >= NM) + feitos.map((i) => g(mx(i), 194, MUSICO(i, 1.36)) + NOTA(mx(i) - 14, 104 + i % 2 * 8, CORES[i]) + NOTA(mx(i) + 17, 92 + i % 2 * 8, CORES[(i + 2) % 5])).join(''),
          alvos: Array.from({ length: NM }, (_, i) => ({ i, nome: T(TOCA[i][0]), area: [mx(i) - 26, 108, 54, 90], svg: '<g opacity=".72">' + g(mx(i), 194, MUSICO(i, 1.36)) + '</g>' })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: D.ceu('gold') + D.raios(236, 70, '#fff', .3) + D.morros(122, '#d6cf9c', '#b9b878') + R.muro(176, 172, 150, 146, '#d8c490', true) + '<path d="M212 172 V88 Q250 40 288 88 V172Z" fill="#fff0b8" ' + K + '/><path d="M206 92 Q250 32 294 92" fill="none" stroke="#22303c" stroke-width="9"/><path d="M206 92 Q250 32 294 92" fill="none" stroke="#c9b27a" stroke-width="5"/><path d="M212 172 V88 Q214 84 218 80 L196 74 V178Z M288 172 V88 Q286 84 282 80 L304 74 V178Z" fill="#8a5a32" ' + K + '/><path d="M197 100 L217 106 M197 150 L217 150 M303 100 L283 106 M303 150 L283 150" stroke="#d9a53a" stroke-width="3"/>' + D.chao(170, '#d8c28c') + g(100, 194, R.anda(CORTEJO(1.18), 0)) + g(250, 192, DAVI(1.4)),
        sub: T('A chegada'), titulo: T('Monte o Salmo 24'), texto: T('A procissão chega à porta da cidade. Este salmo de Davi combina com esse momento. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Levantem-se, ó portas!'), T('Abram-se, portas eternas,'), T('para que entre o Rei da glória.')] : [T('Levantem-se, ó portas!'), T('Abram-se, portas eternas,'), T('para que entre o Rei da glória.'), T('Quem é o Rei da glória?'), T('O Senhor, forte e poderoso.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PRACA + '<rect x="258" y="60" width="66" height="86" fill="#e3c894" ' + K + '/><path d="M264 70 h8 M310 78 h8 M262 122 h8 M308 130 h10" stroke="#9c7a48" stroke-width="1.600"/><rect x="254" y="52" width="74" height="9" fill="#c9a66a" ' + K + '/>' + [264, 282, 300, 316].map((x) => '<circle cx="' + x + '" cy="66" r="2.400" fill="#7a4a24" ' + F + ' stroke-width="1"/>').join('') + '<rect x="272" y="74" width="34" height="38" fill="#4a3826" ' + K + '/>' + g(289, 132, R.veste(D.P(0, 0, { c: '#8a3a5a', m: 1, v: '#d9b13b', k: 1, h: 1, s: .92 }), R.xale('#5a2038', '#f2cf5b'))) + '<rect x="262" y="113" width="60" height="32" fill="#e3c894"/><rect x="272" y="74" width="34" height="38" fill="none" ' + K + '/><path d="M268 112 h42 v6 h-42Z" fill="#c9a66a" ' + F + '/>' + g(152, 194, DAVI(1.6)) + g(66, 194, MUSICO(3, 1.25)) + g(222, 196, MUSICO(2, 1.2)) + NOTA(104, 92, CORES[0]) + NOTA(206, 84, CORES[1]),
        sub: T('Davi dança'), pergunta: T('Davi tirou o manto de rei, vestiu linho simples e dançou com toda a força. Mical, a esposa dele, viu da janela e o desprezou. Para quem Davi dançava?'),
        opcoes: [T('Para Deus, com o coração agradecido'), T('Para mostrar que era o melhor dançarino'), T('Para ganhar presentes do povo')], certa: 0, ref: '2 Samuel 6:14-21',
        explica: T('Davi respondeu que dançava diante do Senhor. Ele não tinha vergonha de adorar a Deus, mesmo sendo rei.') });
      if (!c.vivo()) return;
      const NP = [3, 4, 4][nv], px = (i) => (NP === 3 ? [36, 98, 254] : [34, 98, 222, 286])[i]; /* o meio fica livre para ver a arca */
      await Painel.tocar(el, { sub: T('A festa é de todos'), ref: '2 Samuel 6:17-19', titulo: T('Reparta o pão'), total: NP,
        texto: T('A arca ficou na tenda que Davi preparou. Depois, ele abençoou o povo e deu comida a todos, homens e mulheres. Toque em cada pessoa para entregar o pão.'),
        fim: { titulo: T('Ninguém ficou de fora'), texto: T('Cada um voltou para casa com pão e com o coração alegre. Quem recebe de Deus também reparte.') },
        desenho: (n, feitos) => ({
          fundo: PRACA + g(160, 152, '<g transform="scale(.78)">' + ARCA + '</g>') + feitos.map((i) => g(px(i), 194, POVO(i, 1.32, 'segura')) + PAO(px(i), 163, 1.25)).join(''),
          alvos: Array.from({ length: NP }, (_, i) => ({ i, nome: T('Pessoa {n}', { n: i + 1 }), area: [px(i) - 26, 112, 52, 86], svg: g(px(i), 194, POVO(i, 1.32, 'abertos')) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: PASTO + g(92, 194, R.veste(D.P(0, 0, { c: '#d9b56a', b: '#8a5a32', h: 2, k: 1, d: true, a: 'segura', s: 1.6 }), R.barra('#8a5a32', '#f6e6b8')) + '<g transform="scale(1.6)">' + TOCA[0][2] + '</g>') + NOTA(136, 92, CORES[0]) + NOTA(166, 76, CORES[1]),
        sub: T('O rei que era pastor'), titulo: T('Monte o Salmo 23'), texto: T('Quando era menino, Davi cuidava de ovelhas. Por isso, escreveu que Deus cuida de nós como um pastor. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('O Senhor é o meu pastor;'), T('nada me faltará.'), T('Ele me leva a águas tranquilas.')] : [T('O Senhor é o meu pastor;'), T('nada me faltará.'), T('Ele me faz descansar em pastos verdes'), T('e me leva a águas tranquilas.'), T('Ele restaura a minha alma.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: '<rect width="320" height="200" fill="#26304e"/>' + D.estrelas(30, 23, 100) + D.estrela(236, 44, 14) + '<path d="M0 132 C70 108 130 124 190 116 S290 108 320 122 V200 H0Z" fill="#3f4a66" ' + K + '/>' + E.casa(222, 150, 40, 32, '#5f5d78') + E.casa(262, 150, 48, 46, '#6a6680') + R.muro(196, 152, 130, 14, '#5a5a74', true) + '<rect y="150" width="320" height="50" fill="#565a70"/><path d="M0 150 H320 M0 168 H320 M0 186 H320 M50 150 L40 168 M150 150 V168 M250 150 L260 168 M100 168 L94 186 M200 168 L206 186" stroke="#434760" stroke-width="1.600"/><circle cx="104" cy="150" r="66" fill="#ffe3a0" opacity=".18"/>' + R.lampada(40, 190, 1.2) + g(110, 194, REI(1.65, 'ora')) + g(204, 194, R.veste(D.P(0, 0, { c: '#8a7a5a', b: '#5a3a1c', k: 1, h: 3, d: true, a: 'aponta', s: 1.6 }), R.LISTRAS + R.barra('#54472f', '#e8dcc0'))),
        sub: T('A promessa'), pergunta: T('O profeta Natã levou a Davi uma promessa de Deus: "O seu trono será firme para sempre." Quem é o Rei que nunca deixa o trono?'),
        opcoes: [T('Jesus, que nasceu na família de Davi'), T('O rei Saul'), T('O faraó do Egito')], certa: 0, ref: 'Lucas 1:31-33',
        explica: T('Muitos anos depois, o anjo disse a Maria que Jesus receberia o trono de Davi e que o seu reino não teria fim. Davi errou e precisou de perdão; Jesus é o Rei que nunca errou.') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('davi'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CAMINHO('gold', true) + D.raios(214, 74, '#fff', .3) + g(206, 194, CORTEJO(1.14)) + g(76, 194, DAVI(1.55)) + NOTA(34, 96, CORES[0]) + NOTA(122, 82, CORES[2]),
        titulo: T('Deus merece a nossa alegria'), texto: T('Davi cantou, dançou, repartiu o pão e aprendeu a fazer as coisas do jeito de Deus. Você também pode louvar o Senhor com tudo o que tem!'),
        verso: T('O Senhor é o meu pastor; nada me faltará.'), ref: 'Salmos 23:1', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
