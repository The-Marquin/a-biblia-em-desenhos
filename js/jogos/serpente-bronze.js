/* A serpente de bronze (Números 21:4-9; João 3:14-15; 2 Reis 18:4). Aventura em etapas:
   1. Um caminho comprido (21:4). 2. Os presentes esquecidos (Deuteronômio 8:3-4), com Painel.tocar. 3. A reclamação (21:5).
   4. As serpentes e o pedido de perdão (21:6-7). 5. Moisés ora (21:7). 6. A ordem de Deus (21:8), com Painel.montar.
   7. O bronze no fogo e no martelo (21:9), com Painel.tocar. 8. Quem olha vive (21:9), com Painel.tocar. 9. Quem curava?
   10. Jesus e Nicodemos (João 3:14-15). 11. Levantado na cruz. 12. Para pensar. 13. Quem foi quem.
   Época: a caminho do mar Vermelho, contornando Edom, há montes de cobre. Em Timna, os arqueólogos acharam fornos
   pequenos de pedra e barro, onde o cobre era derretido; o bronze é cobre misturado com estanho.
   Cuidado com as crianças: as serpentes são pequenas e ficam longe; ninguém aparece sendo picado. */
Jogos.registrar('serpente-bronze', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const MOISES = (s, a, f) => R.veste(D.P(0, 0, { c: '#8a6a4a', b: '#c94f4f', k: 1, h: 3, d: true, u: '#efe3c8', a: a || 'cajado', s, f }), R.LISTRAS + R.barra('#5a4028', '#e8c878'));
  const CORES = [['#4f7a9a', '#2f5068'], ['#a8486a', '#6a2840'], ['#6b8a5a', '#3f5535'], ['#8a6a9a', '#5a4068'], ['#c9974a', '#8a5f1f']];
  const POVO = (i, s, a, f, o) => R.veste(D.P(0, 0, Object.assign({ c: CORES[i % 5][0], b: '#5a3a1c', k: 1 + i % 2, m: i % 2, v: i % 2 ? ['#e9d8b4', '#d9c4a0'][(i >> 1) % 2] : 0, d: i % 2 === 0, u: i % 4 === 2 ? '#efe3c8' : 0, h: i % 3, a: a || 'baixo', s, f }, o || {})), R.barra(CORES[i % 5][1], '#e8d3a0'));
  const MENINO = { d: false, h: 1 };
  const SENTA = (x, y, s, i, a, f) => E.sentado(x, y, s, CORES[i % 5][0], POVO(i, 1, a || 'segura'), f);
  /* a serpente de bronze enrolada no poste; t = quanto já está pronta (0 a 1) */
  const CORPO = 'M20 44 Q-22 40 -17 26 Q-10 14 12 12 Q24 8 14 -2 Q2 -10 -12 -14 Q-24 -22 -8 -30 Q8 -36 20 -28';
  const COBRA = (t, quente) => '<path d="' + CORPO + '" pathLength="100" stroke-dasharray="' + Math.round(t * 100) + ' 200" fill="none" stroke="#22303c" stroke-width="10.500" stroke-linecap="round"/><path d="' + CORPO + '" pathLength="100" stroke-dasharray="' + Math.round(t * 100) + ' 200" fill="none" stroke="' + (quente ? '#f08a3a' : '#c98a3a') + '" stroke-width="7" stroke-linecap="round"/><path d="' + CORPO + '" pathLength="100" stroke-dasharray="' + (t >= 1 ? '1.500 4' : '0 200') + '" fill="none" stroke="#f2cf7a" stroke-width="3" stroke-linecap="round"/>' +
    (t >= 1 ? '<path d="M15 -34 Q26 -39 33 -31 Q35 -24 26 -22 Q17 -21 14 -26Z" fill="#dba04a" ' + F + '/><circle cx="26" cy="-31" r="1.700" fill="#22303c"/>' : '');
  const POSTE = (x, y, s, h) => g(x, y, s, '<ellipse rx="16" ry="4" opacity=".18"/><path d="M0 0 V' + (-h) + ' M-17 ' + (-h + 10) + ' H17" stroke="#22303c" stroke-width="8.500" stroke-linecap="round"/><path d="M0 0 V' + (-h) + ' M-17 ' + (-h + 10) + ' H17" stroke="#8a5a32" stroke-width="5" stroke-linecap="round"/><g opacity=".4"><circle class="an-pulsa" cy="' + (-h + 44) + '" r="44" fill="#ffe9a0"/></g>' + g(0, -h + 46, 1, COBRA(1)));
  /* serpente do deserto: fina, cor de areia, com manchas */
  const VIBORA = (x, y, s, f) => g(x, y, f ? [-s, s] : s, '<g class="an-resp"><path d="M-26 0 Q-18 -9 -10 0 T6 0 T20 -5" fill="none" stroke="#22303c" stroke-width="6.500" stroke-linecap="round"/><path d="M-26 0 Q-18 -9 -10 0 T6 0 T20 -5" fill="none" stroke="#c4854a" stroke-width="4" stroke-linecap="round"/><path d="M-26 0 Q-18 -9 -10 0 T6 0 T20 -5" fill="none" stroke="#7a4526" stroke-width="2" stroke-dasharray="1.500 5" stroke-linecap="round"/><path d="M17 -8 Q24 -11 28 -6 Q26 -1 19 -2Z" fill="#c4854a" ' + F + '/><circle cx="23.500" cy="-6.500" r="1" fill="#22303c"/></g>');
  /* o deserto de Edom: montes avermelhados e o acampamento */
  const DESERTO = (ceu, perto) => D.ceu(ceu || 'desert') + (ceu === 'night' ? D.lua(280, 30, 12) + D.estrelas(12) : ceu === 'dusk' ? D.estrelas(8) : D.sol(284, 28, 13)) + E.montanhas(100, '#b5694a') + D.deserto(116) + (perto === false ? '' : E.tenda(28, 138, .62) + E.tenda(96, 131, .44, '#7a5a42') + E.tenda(228, 131, .44) + E.tenda(294, 138, .62, '#6e5442')) + '<path d="M18 158 q12 3 24 0 M260 164 q14 3 28 0 M124 186 q14 3 28 0 M196 152 q10 3 20 0" stroke="#c99a5c" stroke-width="1.800" fill="none"/>' + D.pedra(306, 176, 7) + D.pedra(10, 182, 6);
  const CESTO = (x, y, s) => g(x, y, s, '<path d="M-18 -14 H18 L14 6 Q0 10 -14 6Z" fill="#c99a5a" ' + K + '/><path d="M-17 -8 H17 M-16 -1 H16 M-9 -14 L-7 7 M0 -14 V8 M9 -14 L7 7" stroke="#8a642c" stroke-width="1.300" fill="none"/><path d="M-18 -14 Q-12 -25 0 -23 Q13 -25 18 -14Z" fill="#fffaf0" ' + F + '/><path d="M-9 -18 h2 M-2 -20 h2 M5 -17 h2 M-4 -16 h2 M10 -17 h2" stroke="#d9c9a4" stroke-width="2.200" stroke-linecap="round"/>');
  const FONTE = (x, y, s) => g(x, y, s, '<path d="M-20 8 L-22 -14 Q-14 -28 -2 -25 Q14 -30 21 -12 L20 8Z" fill="#a8785a" ' + K + '/><path d="M-3 -14 Q-6 -2 -9 8 H9 Q5 -2 4 -14Z" fill="#8fd0ee" ' + F + '/><ellipse cy="9" rx="22" ry="5" fill="#5aa5c8" ' + F + '/><path d="M-1 -10 V4 M-10 9 h7 M4 10 h8" stroke="#fff" stroke-width="1.700" stroke-linecap="round"/>');
  const CODORNA = (x, y, s) => g(x, y, s, '<path d="M-20 4 l-7 -5 l1 8Z" fill="#7a5230" ' + F + '/><path d="M-21 3 Q-18 -14 0 -13 Q7 -23 15 -17 Q19 -12 15 -6 Q14 9 -4 10 Q-18 10 -21 3Z" fill="#a8743f" ' + K + '/><path d="M18 -14 l7 2 -7 3Z" fill="#e3b04a" ' + F + '/><circle cx="12.500" cy="-14" r="1.700" fill="#22303c"/><path d="M-13 -4 q6 9 15 2 M-11 -8 h3 M-3 -8 h3 M3 -3 h3" stroke="#f0dcb0" stroke-width="1.800" fill="none"/><path d="M-5 10 v6 M3 9 v7" stroke="#c97a3a" stroke-width="2.400"/>');
  const SANDALIA = (x, y, s) => g(x, y, s, [-11, 11].map((a) => g(a, 0, 1, '<path d="M-8 -18 Q0 -26 8 -18 L7 8 Q0 15 -7 8Z" fill="#a8703c" ' + K + '/><path d="M-7 -6 Q0 -14 7 -6 M0 -11 V-19 M-7 4 Q0 -1 7 4" stroke="#5a3418" stroke-width="2.600" fill="none"/>')).join(''));
  /* oficina ao ar livre: forno de pedra e barro, fole e bigorna de pedra */
  const OFICINA = (brasa) => DESERTO('dusk') + '<ellipse cx="60" cy="188" rx="52" ry="6" opacity=".18"/><path d="M18 188 Q16 140 38 132 H84 Q106 140 104 188Z" fill="#a8785a" ' + K + '/><path d="M24 164 h22 M62 148 h26 M34 146 h14 M80 170 h20" stroke="#7d5540" stroke-width="2"/><path d="M42 188 V170 Q61 150 80 170 V188Z" fill="' + (brasa ? '#e8602a' : '#4a2a20') + '" ' + K + '/>' + (brasa ? D.fogo(61, 188, .62) + D.fogo(61, 134, .55) : '') +
    '<ellipse cx="226" cy="192" rx="66" ry="7" opacity=".18"/><path d="M170 192 Q166 164 182 158 H270 Q288 164 284 192Z" fill="#a39a8a" ' + K + '/><path d="M182 158 Q226 150 270 158 Q226 168 182 158Z" fill="#c2b9a4" ' + F + '/><path d="M186 176 q12 4 24 0 M244 180 q12 4 24 0" stroke="#7d7566" stroke-width="2" fill="none"/>';
  const MARTELO = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M0 0 V-34" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M0 0 V-34" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/><path d="M-13 -44 H11 Q15 -38 11 -32 H-13Z" fill="#8f959b" ' + K + '/></g>';
  /* o monte da cruz, com as pessoas ao longe */
  const GOLGOTA = D.ceu('dawn') + D.raios(160, 70, '#fff', .4) + '<path d="M0 158 Q70 120 160 116 Q250 120 320 158 V200 H0Z" fill="#a89468" ' + K + '/><path d="M40 160 q18 -8 36 -10 M236 146 q20 4 40 14 M130 134 q28 -5 58 0" stroke="#8a7850" stroke-width="2" fill="none"/>' + D.cruz(160, 122, 1.35);
  const SALA = '<rect width="320" height="200" fill="#6e5a4a"/><path d="M0 34 H320 M0 70 H320 M0 106 H320 M40 0 V34 M120 0 V34 M200 0 V34 M280 0 V34 M80 34 V70 M160 34 V70 M240 34 V70 M40 70 V106 M120 70 V106 M200 70 V106 M280 70 V106" stroke="#574638" stroke-width="2"/><path d="M134 92 V44 Q160 18 186 44 V92Z" fill="#26304e" ' + K + '/><g fill="#fff3c4"><circle cx="148" cy="52" r="1.600"/><circle cx="170" cy="46" r="1.300"/><circle cx="176" cy="68" r="1.600"/><circle cx="152" cy="74" r="1.200"/></g><rect y="142" width="320" height="58" fill="#a58a68"/><path d="M0 142 H320" ' + K + '/><path d="M20 164 q14 3 28 0 M262 170 q14 3 28 0" stroke="#87704f" stroke-width="1.800" fill="none"/>';
  const MESINHA = '<path d="M136 194 V164 M184 194 V164" stroke="#22303c" stroke-width="7.500"/><path d="M136 193 V164 M184 193 V164" stroke="#8a5a32" stroke-width="4"/><path d="M126 164 L132 156 H188 L194 164Z" fill="#a8743c" ' + K + '/>' + R.lampada(158, 154, 1.1);

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: DESERTO() + g(52, 196, 1, MOISES(1.65, 'cajado')) + g(112, 194, 1, POVO(0, 1.35, 'baixo')) + g(156, 196, 1, POVO(1, 1.35, 'segura')) + g(196, 194, 1, POVO(4, .95, 'baixo', false, MENINO)) + E.camelo(262, 192, .95, false, '#a8483a'),
        titulo: T('A serpente de bronze'), fala: T('O povo de Israel andava pelo deserto havia muitos anos. Agora precisava dar uma volta comprida para não passar pela terra de Edom. No caminho, todos ficaram cansados e sem paciência.'), ref: 'Números 21:4', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NG = [3, 4, 5][nv], GG = [[T('O maná'), CESTO], [T('A água da rocha'), FONTE], [T('As codornizes'), CODORNA], [T('As sandálias que não gastavam'), SANDALIA], [T('A nuvem que mostrava o caminho'), (x, y, s) => E.coluna(x, y + 14, .34 * s)]], gx = (i) => 160 + (i - (NG - 1) / 2) * 62;
      await Painel.tocar(el, { sub: T('Presentes esquecidos'), ref: 'Deuteronômio 8:2-4', titulo: T('Lembre o que Deus deu'), total: NG,
        texto: T('Durante todo o caminho, Deus cuidou do povo. Toque em cada presente para lembrar.'),
        fim: { titulo: T('Deus nunca falhou'), texto: T('Todos os dias havia comida e água. Nem as roupas do povo se gastaram!') },
        desenho: (n, feitos) => ({ fundo: DESERTO('day') + [[60, 0], [112, 1], [208, 2], [260, 3]].map((p) => g(p[0], 146, 1, POVO(p[1], .82, n >= NG ? 'cima' : 'baixo', p[0] > 160))).join('') + g(160, 148, 1, MOISES(.95, n >= NG ? 'cima' : 'cajado')) + feitos.map((i) => '<circle cx="' + gx(i) + '" cy="172" r="28" fill="#fff3b0" opacity=".85"/>' + GG[i][1](gx(i), 174, 1)).join(''),
          alvos: GG.slice(0, NG).map(([nome, f], i) => ({ i, nome, area: [gx(i) - 29, 146, 58, 54], svg: '<ellipse class="an-pulsa" cx="' + gx(i) + '" cy="188" rx="26" ry="8" fill="#ffd54a" opacity=".85"/>' + f(gx(i), 174, 1) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: DESERTO() + g(258, 196, 1, MOISES(1.6, 'cajado', true)) + g(56, 194, 1, POVO(0, 1.4, 'aponta')) + g(112, 196, 1, POVO(3, 1.4, 'abertos')) + g(166, 194, 1, POVO(2, 1.4, 'aponta')) + CESTO(210, 190, .8),
        sub: T('A reclamação'), pergunta: T('Em vez de agradecer, o que o povo fez?'),
        opcoes: [T('Falou mal de Deus, de Moisés e do maná'), T('Cantou uma música de louvor'), T('Repartiu o pão com os vizinhos')], certa: 0, ref: 'Números 21:5',
        explica: T('Eles disseram: "Estamos enjoados deste pão!" Era o pão que Deus mandava do céu, todas as manhãs.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: DESERTO('dusk') + VIBORA(34, 164, .8) + VIBORA(286, 156, .75, true) + VIBORA(190, 148, .55) + g(236, 197, 1, MOISES(1.6, 'baixo', true)) + g(166, 196, 1, POVO(0, 1.4, 'ora')) + g(118, 197, 1, POVO(1, 1.4, 'ora')) + g(72, 196, 1, POVO(2, 1.35, 'ora')),
        sub: T('Perigo no acampamento'), pergunta: T('Então apareceram serpentes venenosas no acampamento, e muita gente ficou em perigo de morte. O que o povo foi dizer a Moisés?'),
        opcoes: [T('"Pecamos! Ore ao Senhor por nós."'), T('"A culpa é toda sua."'), T('"Não fizemos nada de errado."')], certa: 0, ref: 'Números 21:6-7',
        explica: T('Reconhecer o erro e pedir perdão é o primeiro passo para voltar para perto de Deus.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: DESERTO('gold') + E.luz(160, .3) + E.ajoelhado(160, 194, 1.85, '#8a6a4a', MOISES(1, 'ora')) + g(52, 188, 1, POVO(1, 1.2, 'ora')) + g(88, 184, 1, POVO(0, 1.15, 'ora')) + g(240, 184, 1, POVO(2, 1.15, 'ora', true)) + g(276, 188, 1, POVO(3, 1.2, 'ora', true)),
        sub: T('A oração'), titulo: T('Moisés ora pelo povo'), fala: T('O povo tinha falado mal de Moisés. Mesmo assim, ele orou por todos, e Deus ouviu.'), ref: 'Números 21:7' });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: DESERTO('gold') + E.luz(150, .34) + g(150, 196, 1, MOISES(1.9, 'cima')),
        sub: T('A resposta de Deus'), titulo: T('Monte o que Deus mandou fazer'), texto: T('Deus deu a Moisés uma ordem diferente de tudo o que ele já tinha feito. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Faça uma serpente'), T('e ponha no alto de um poste;'), T('quem olhar para ela viverá.')] : [T('Faça uma serpente'), T('e ponha no alto de um poste;'), T('quem for picado'), T('e olhar para ela'), T('viverá.')] });
      if (!c.vivo()) return;
      const NB = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('Bronze no fogo'), ref: 'Números 21:9', titulo: T('Ajude a moldar o bronze'), total: NB,
        texto: T('O metal foi derretido no forno e agora está quente e macio. Toque no martelo para dar forma à serpente.'),
        fim: { titulo: T('A serpente está pronta!'), texto: T('No deserto de Timna, perto dali, os arqueólogos acharam fornos antigos, usados para derreter cobre.') },
        desenho: (n) => ({ fundo: OFICINA(n < NB) + '<g transform="translate(224 157) scale(1.150 .46) rotate(-90)">' + COBRA(Math.max(.12, n / NB), n < NB) + '</g>' + (n && n < NB ? '<path d="M212 118 l-5 -9 M228 114 v-10 M244 118 l5 -9" stroke="#ffb03a" stroke-width="3" stroke-linecap="round"/>' : ''), frente: g(142, 197, 1, MOISES(1.5, n >= NB ? 'cima' : 'abertos')),
          alvos: n >= NB ? [] : [{ i: n, nome: T('O martelo'), area: [252, 88, 60, 62], svg: '<circle class="an-pulsa" cx="282" cy="118" r="29" fill="#ffd54a" opacity=".7"/>' + MARTELO(274, 142, n % 2 ? 10 : 28) }] }) });
      if (!c.vivo()) return;
      const NO = [3, 4, 5][nv], LG = [[36, 192, 0], [86, 197, 1], [236, 197, 3], [284, 192, 4], [122, 166, 2]];
      await Painel.tocar(el, { sub: T('No alto, para todos verem'), ref: 'Números 21:9', titulo: T('Ajude cada um a olhar'), total: NO,
        texto: T('Moisés pôs a serpente de bronze bem no alto. Quem estava longe também podia ver. Toque em cada pessoa para ela levantar os olhos.'),
        fim: { titulo: T('Todos os que olharam viveram!'), texto: T('Não era preciso pagar nem fazer nada difícil. Bastava crer no que Deus disse e olhar.') },
        desenho: (n, feitos) => ({ fundo: DESERTO(n >= NO ? 'gold' : 'day') + (n >= NO ? D.raios(160, 70, '#fff', .3) : '') + POSTE(160, 164, 1, 134) + g(198, 176, 1, MOISES(1.2, 'aponta', true)) + feitos.map((i) => g(LG[i][0], LG[i][1], 1, POVO(LG[i][2], 1.25, 'cima', LG[i][0] > 160))).join(''),
          alvos: LG.slice(0, NO).map((p, i) => ({ i, nome: T('Pessoa {n}', { n: i + 1 }), area: [p[0] - 25, p[1] - 56, 50, 60], svg: '<ellipse class="an-pulsa" cx="' + p[0] + '" cy="' + p[1] + '" rx="25" ry="6" fill="#ffd54a" opacity=".85"/>' + SENTA(p[0], p[1], 1.12, p[2], 'segura', p[0] > 160) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: DESERTO('gold') + POSTE(160, 176, 1.1, 134) + g(56, 196, 1, POVO(1, 1.4, 'cima')) + g(104, 196, 1, POVO(4, 1.05, 'cima', false, MENINO)) + g(222, 196, 1, POVO(0, 1.4, 'cima', true)) + g(272, 196, 1, POVO(2, 1.4, 'abertos', true)),
        sub: T('Quem curava?'), pergunta: T('Quem dava a vida às pessoas que olhavam?'),
        opcoes: [T('Deus, que cumpriu a sua promessa'), T('O bronze, que era mágico'), T('O poste de madeira')], certa: 0, ref: 'Números 21:8-9',
        explica: T('A serpente era só um pedaço de metal. Quem curava era Deus. Olhar para o alto era um jeito de dizer: "Eu confio em Deus."') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALA + MESINHA + D.J(82, 197, { a: 'aponta', s: 1.75 }) + g(242, 197, 1, R.veste(D.P(0, 0, { c: '#5a3a8a', b: '#f4c66a', d: '#c4c4c4', h: 3, k: 1, u: '#efe6d0', a: 'segura', s: 1.7, f: true }), R.LISTRAS + R.barra('#3a2460', '#f4c66a'))),
        sub: T('Muitos anos depois'), titulo: T('Jesus explica a Nicodemos'), quem: T('Jesus'), fala: T('Assim como Moisés levantou a serpente no deserto, também o Filho do Homem precisa ser levantado, para que todo aquele que crê nele tenha a vida eterna.'), ref: 'João 3:14-15' });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: GOLGOTA + g(62, 194, 1, POVO(1, 1.3, 'cima')) + g(108, 196, 1, POVO(4, 1, 'cima', false, MENINO)) + g(222, 196, 1, POVO(0, 1.3, 'cima', true)) + g(266, 194, 1, POVO(3, 1.3, 'ora', true)),
        sub: T('Levantado'), pergunta: T('Jesus disse que seria levantado. Onde isso aconteceu?'),
        opcoes: [T('Na cruz'), T('Num barco'), T('No alto de uma torre')], certa: 0, ref: 'João 12:32-33',
        explica: T('Na cruz, Jesus levou os nossos pecados. Quem olha para ele com fé recebe perdão e vida para sempre.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(116, '#c9d8a0', '#a8c47c') + D.sol(276, 34, 14) + D.arvore(284, 152, 1.3) + '<path d="M92 164 H214 L224 176 H82Z" fill="#a8743c" ' + K + '/><path d="M100 176 V198 M206 176 V198" stroke="#22303c" stroke-width="8"/><path d="M100 176 V197 M206 176 V197" stroke="#8a5a32" stroke-width="4.400"/>' + [124, 180].map((x) => '<ellipse cx="' + x + '" cy="168" rx="17" ry="4.500" fill="#fffaf0" ' + F + '/><path d="M' + (x - 10) + ' 167 q10 -11 20 0Z" fill="#c98a52" ' + F + '/>').join('') + g(52, 196, 1, R.veste(D.P(0, 0, { c: '#c0703f', b: '#7a4a24', k: 1, h: 2, m: 1, a: 'segura', s: 1.6 }), R.barra('#7f4522', '#f0d9a4'))) + g(250, 197, 1, R.veste(D.P(0, 0, { c: '#5a86ad', b: '#c9b06a', k: 1, h: 0, a: 'baixo', s: 1.25, f: true }), R.barra('#3a5f80', '#f0e2b8'))),
        sub: T('Para pensar'), pergunta: T('Você reclamou da comida e deixou triste quem a preparou. O que combina com esta história?'),
        opcoes: [T('Pedir desculpas e agradecer pela comida'), T('Reclamar mais alto'), T('Fingir que não aconteceu nada')], certa: 0, ref: '1 Tessalonicenses 5:18',
        explica: T('Todo mundo erra. Deus perdoa quem se arrepende, e um coração agradecido enxerga os presentes de cada dia.') });
      if (!c.vivo()) return;
      const pares = [
        [T('O povo'), T('Reclamou e depois pediu perdão'), T('Todos os que olharam para o alto viveram.'), 'Números 21:5-9'],
        [T('Moisés'), T('Orou por quem falou mal dele'), T('Ele fez a serpente de bronze como Deus mandou.'), 'Números 21:7-9'],
        [T('Jesus'), T('Foi levantado na cruz'), T('Todo aquele que crê nele tem a vida eterna.'), 'João 3:14-15'],
        [T('O rei Ezequias'), T('Quebrou a serpente de bronze'), T('Muito tempo depois, o povo começou a adorar a serpente. O rei a quebrou, porque só Deus deve ser adorado.'), '2 Reis 18:4']];
      erros += await Painel.ligar(el, { arte: DESERTO('gold') + POSTE(160, 180, 1.1, 134) + g(56, 196, 1, POVO(0, 1.45, 'cima')) + g(104, 197, 1, POVO(1, 1.4, 'cima')) + g(232, 197, 1, MOISES(1.6, 'cajado', true)),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('moises'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: GOLGOTA + g(62, 194, 1, POVO(1, 1.3, 'cima')) + g(108, 196, 1, POVO(4, 1, 'cima', false, MENINO)) + g(222, 196, 1, POVO(0, 1.3, 'cima', true)) + g(266, 194, 1, POVO(3, 1.3, 'abertos', true)),
        titulo: T('Olhe para Jesus'), texto: T('No deserto, quem olhou para a serpente de bronze viveu. Hoje, quem crê em Jesus recebe perdão e vida eterna. É de graça, e é para todos!'),
        verso: T('Para que todo aquele que crê em Jesus tenha a vida eterna.'), ref: 'João 3:15', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
