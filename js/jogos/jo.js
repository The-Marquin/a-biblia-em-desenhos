/* Jó, confiar na tristeza (Jó 1–2, 13, 19, 38–42). Aventura em etapas:
   1. A casa de Jó (1:1-5), com Painel.tocar. 2. O dia triste (1:13-22; 2:7-10), só contado, sem cenas de violência ou de doença.
   3. O que Jó disse (1:21). 4. Os três amigos (2:11-13), com Painel.tocar. 5. A culpa era dele? (42:7; João 9:3).
   6. "O meu Redentor vive" (19:25), com Painel.montar. 7. Deus fala do meio do redemoinho (38–39), com Painel.tocar.
   8. O que Jó entendeu (42:1-6). 9. Jó ora pelos amigos e é consolado (42:7-13).
   Cuidado com as crianças: não dizer que toda perda tem um motivo que se vê, nem que a tristeza é falta de fé.
   Época: a terra de Uz, a leste de Canaã; riqueza contada em rebanhos. Chorar rasgando a roupa e sentar na cinza eram costumes de luto. */
Jogos.registrar('jo', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const CINTO = (c) => '<path d="M-3 -21 L-4 -9 M1 -22 L2 -10" stroke="' + c + '" stroke-width="2.6" stroke-linecap="round"/>';
  const JO = (s, a, f, o) => R.veste(D.P(0, 0, { c: '#4a6a9a', b: '#d9b13b', d: '#d5d0c6', h: 3, u: '#f1e6cf', k: 1, a: a || 'baixo', s: s || 1, f, o }), R.LISTRAS + R.barra('#2c4468', '#f2cf5b') + CINTO('#d9b13b'));
  /* de luto: pano de saco, com a barra desfiada e remendada (1:20) */
  const SACO = '<path d="M-10.500 -13 l4 2 M-7 -19 l3 1.500 M5 -15 l4 -1.500 M2 -9 l4 1 M-3 -26 l3 1 M4 -27 l3 -1" stroke="#5f564a" stroke-width="1.200"/><path d="M-12.800 0 l2.600 -4 2.600 4 2.600 -4 2.600 4 2.600 -4 2.600 4 2.600 -4 2.600 4 2.600 -4 2.200 4" fill="none" stroke="#5f564a" stroke-width="1.500"/>';
  const LUTO = (s, a, f, o) => R.veste(D.P(0, 0, { c: '#8a7f70', d: '#d5d0c6', h: 3, k: 1, a: a || 'baixo', s: s || 1, f, o }), SACO);
  const COR = ['#7a5a8a', '#5a7a5a', '#a8683a'];
  const AMIGO = (i, s, a, f, o) => R.veste(D.P(0, 0, { c: COR[i], b: '#e0c48a', d: ['#bdb6aa', true, true][i], h: [3, 1, 0][i], k: [1, 2, 1][i], u: ['#e9dcc0', '#c9b48a', '#efe6d0'][i], a: a || 'baixo', s: s || 1, f, o }), (i === 1 ? '' : R.LISTRAS) + R.barra(['#4c3458', '#38523a', '#6a3d1c'][i], '#f0d9a4') + CINTO('#e0c48a'));
  /* sentado no chão, de pernas cruzadas (2:8, 2:13) */
  const SENTADO = (fig, cor, s) => E.sentado(0, 0, s, cor, fig);
  const JOSENTA = (s, a, o) => SENTADO(LUTO(1, a, false, o), '#8a7f70', s);
  const ESPOSA = (s, a, f) => R.veste(D.P(0, 0, { c: '#a8586a', b: '#e0c48a', m: 1, v: '#f0e2c8', k: 1, h: 0, a: a || 'baixo', s: s || 1, f }), R.barra('#6a2f3e', '#f2cf5b'));
  const FILHO = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#c98a3a', '#5a8a9a', '#7a9a4a', '#b5586a', '#8a6aa8'][i % 5], b: '#5a3a1c', m: i % 2, v: 0, k: 1 + i % 2, h: i % 3, a: a || 'baixo', s: s || .8, f }), R.barra(['#8a5a1c', '#355a66', '#4c6429', '#732f3e', '#563f6e'][i % 5], '#f6e6b8'));
  const BOI = (x, y, s, cor, f) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M-20 0 V-16 M-12 0 V-14 M12 0 V-14 M19 0 V-16" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M-20 -1 V-16 M-12 -1 V-14 M12 -1 V-14 M19 -1 V-16" stroke="' + cor + '" stroke-width="3.6" stroke-linecap="round"/><path d="M-25 -28 Q-34 -20 -31 -6" fill="none" stroke="#22303c" stroke-width="2.6"/><path d="M-26 -30 Q-24 -36 -8 -34 Q6 -41 18 -36 Q26 -34 25 -18 Q22 -10 8 -12 H-16 Q-28 -14 -26 -30Z" fill="' + cor + '" ' + K + '/><path d="M22 -40 Q22 -47 32 -46 Q41 -46 41 -38 L45 -28 Q43 -22 36 -23 Q24 -24 22 -40Z" fill="' + cor + '" ' + K + '/><path d="M26 -46 Q22 -56 30 -58 M37 -46 Q42 -55 36 -59" fill="none" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M26 -46 Q22 -56 30 -58 M37 -46 Q42 -55 36 -59" fill="none" stroke="#efe3c8" stroke-width="2.4" stroke-linecap="round"/><circle cx="33" cy="-37" r="1.7" fill="#22303c"/><path d="M38 -28 h4" stroke="#22303c" stroke-width="1.8"/></g>';
  /* casas de tijolo de barro dos filhos e filhas (1:4, 13), com terraço e toldo */
  const CASA_JO = E.casa(58, 146, 44, 40, '#d9bd88') + E.casa(4, 146, 60, 58, '#e9cf9e', '#a8483a');
  const TERRA = (ceu) => D.ceu(ceu || 'day') + D.nuvem(190, 30, .9) + D.morros(112, '#cfd69a', '#a9bd70') + CASA_JO + '<rect y="146" width="320" height="54" fill="#c6bd7a"/><path d="M0 146 H320" stroke="#8f9a56" stroke-width="2"/><path d="M96 178 q8 -3 16 0 M250 190 q8 -3 16 0 M20 172 q7 -3 14 0" stroke="#a39a58" stroke-width="2" fill="none"/>' + R.carvalho(122, 148, .62);
  /* o curral de pedras, vazio e quebrado, no dia triste */
  const CURRAL = [[196, 7], [208, 8], [221, 7], [246, 7], [258, 8], [202, 6, 9], [215, 6, 9]].map((p, i) => '<ellipse cx="' + p[0] + '" cy="' + (144 - (p[2] || 0)) + '" rx="' + p[1] + '" ry="5.500" fill="' + ['#8f897c', '#7d786c', '#9c968a'][i % 3] + '" ' + F + '/>').join('');
  const VAZIO = (ceu) => D.ceu(ceu || 'dusk') + D.nuvemEscura(30, 34, .9) + D.nuvemEscura(210, 26, 1.1) + D.morros(116, '#8f8f86', '#7d8068') + CURRAL + '<rect y="146" width="320" height="54" fill="#928b72"/><path d="M0 146 H320" stroke="#6b6650" stroke-width="2"/><path d="M280 146 L278 104 M279 122 L262 104 M279 116 L298 98 M278 106 L270 88 M278 106 L290 84" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M280 146 L278 104 M279 122 L262 104 M279 116 L298 98 M278 106 L270 88 M278 106 L290 84" stroke="#6b5540" stroke-width="3" stroke-linecap="round"/><path d="M18 166 q8 -3 16 0 M232 162 q8 -3 16 0" stroke="#746e58" stroke-width="2" fill="none"/>';
  /* o monte de cinza, com carvões e um caco de barro (2:8) */
  const CINZA = (x, y, w) => g(x, y, '<path d="M' + (-w) + ' 6 Q' + (-w * .8) + ' -4 ' + (-w * .45) + ' -5 Q' + (-w * .2) + ' -13 ' + (w * .1) + ' -9 Q' + (w * .5) + ' -11 ' + (w * .7) + ' -3 Q' + (w * .95) + ' -1 ' + w + ' 6 Q0 12 ' + (-w) + ' 6Z" fill="#b9b4aa" ' + K + '/><path d="M' + (-w * .72) + ' 2 h5 M' + (-w * .5) + ' 5 h4 M' + (w * .62) + ' 2 h5 M' + (w * .45) + ' 6 h4" stroke="#4a4640" stroke-width="3" stroke-linecap="round"/><path d="M' + (w * .74) + ' 1 l9 -3 l2 6 l-8 2Z" fill="#c27c4a" ' + F + '/>');
  const TESOURO = [
    ['Sete mil ovelhas', (x, y) => D.ovelha(x - 12, y - 12, .86) + D.ovelha(x + 14, y - 8, .9, true) + D.ovelha(x - 2, y + 3, 1.05)],
    ['Três mil camelos', (x, y) => E.camelo(x - 10, y - 7, .72, false, false) + E.camelo(x + 4, y + 3, .8, false, false)],
    ['Mil bois', (x, y) => BOI(x - 5, y - 5, .84, '#b98a5a') + BOI(x + 4, y + 3, .92, '#8a5a3a')],
    ['Quinhentas jumentas', (x, y) => R.jumento(x - 8, y - 6, .8, false, false) + R.jumento(x + 2, y + 3, .88, false, false)],
    ['Sete filhos e três filhas', (x, y) => g(x - 24, y, FILHO(0, .98)) + g(x + 24, y, FILHO(2, .96)) + g(x - 8, y + 2, FILHO(1, .88, 'cima')) + g(x + 9, y + 2, FILHO(3, .82, 'cima'))]];
  /* as maravilhas que Deus mostra (Jó 38–39): janelas redondas dentro do redemoinho */
  const cj = (i, n) => n === 3 ? [62, 160, 258][i] : n === 4 ? [44, 121, 199, 276][i] : [34, 97, 160, 223, 286][i];
  const JANELA = (x, y, r, dentro, id) => '<clipPath id="jo-j' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath><g clip-path="url(#jo-j' + id + ')">' + dentro + '</g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#22303c" stroke-width="6"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#ffe08a" stroke-width="3"/>';
  const cx5 = (x, y, cor) => '<rect x="' + (x - 40) + '" y="' + (y - 40) + '" width="80" height="80" fill="' + cor + '"/>';
  const MARAVILHA = [
    ['As estrelas do Órion', (x, y) => cx5(x, y, '#1f2a4a') + '<path d="M-12 -18 L-4 -1 L-13 18 M12 -17 L4 1 L13 17 M-4 -1 L4 1" transform="translate(' + x + ' ' + y + ')" stroke="#8fa8d8" stroke-width="1.4" fill="none"/>' + [[-12, -18, 3], [12, -17, 2.4], [-4, -1, 2.2], [0, 0, 2.2], [4, 1, 2.2], [-13, 18, 2.4], [13, 17, 3]].map(([a, b, r]) => '<circle cx="' + (x + a) + '" cy="' + (y + b) + '" r="' + r + '" fill="#fff8d8"/>').join('')],
    ['O mar e o seu limite', (x, y) => cx5(x, y, '#aee0f5') + '<path d="M' + (x - 40) + ' ' + (y + 2) + ' q10 -14 20 0 t20 0 t20 0 t20 0 V' + (y + 40) + ' h-80Z" fill="#2f86c6" ' + K + '/><path d="M' + (x - 40) + ' ' + (y + 20) + ' q30 -10 80 -2 V' + (y + 40) + ' h-80Z" fill="#ecd59a" ' + K + ' stroke-width="1.8"/><path d="M' + (x - 24) + ' ' + (y + 9) + ' q6 -4 12 0 M' + (x + 4) + ' ' + (y + 8) + ' q6 -4 12 0" stroke="#dff1fa" stroke-width="2" fill="none"/>'],
    ['O leão e os filhotes', (x, y) => cx5(x, y, '#f2d49a') + '<rect x="' + (x - 40) + '" y="' + (y + 12) + '" width="80" height="30" fill="#c9a45a"/>' + D.leao(x - 4, y + 20, .72) + D.leao(x + 16, y + 25, .34, true)],
    ['O corvo e o seu ninho', (x, y) => cx5(x, y, '#cfe8f6') + g(x, y, '<path d="M-40 21 Q0 15 40 20" stroke="#22303c" stroke-width="9" fill="none"/><path d="M-40 21 Q0 15 40 20" stroke="#7a5233" stroke-width="5.500" fill="none"/>' +
      [[5, 3], [14, 1], [23, 3]].map(([a, b]) => '<circle cx="' + a + '" cy="' + b + '" r="4.600" fill="#3a4250" ' + F + '/><path d="M' + (a - 2.500) + ' ' + (b - 3.500) + ' L' + (a - 3) + ' ' + (b - 11) + ' L' + a + ' ' + (b - 5) + ' L' + (a + 3) + ' ' + (b - 11) + ' L' + (a + 2.500) + ' ' + (b - 3.500) + 'Z" fill="#f0a53a" stroke="#22303c" stroke-width="1"/>').join('') + '<path d="M-3 5 Q14 9 31 5 Q28 20 14 20 Q0 20 -3 5Z" fill="#9a7440" ' + K + '/><path d="M1 10 l9 5 M8 8 l9 7 M17 8 l9 5 M27 9 l-11 8" stroke="#6b4a24" stroke-width="1.400"/>' +
      '<path d="M-19 9 V17 M-14 9 V17" stroke="#22303c" stroke-width="2"/><path d="M-36 14 L-27 0 Q-21 -9 -13 -10 Q-12 -17 -5 -16 Q0 -15 0 -11 L7 -8 L-1 -7 Q-3 8 -15 10 Q-24 11 -36 14Z" fill="#2c3340" ' + F + '/><path d="M-30 9 Q-24 -4 -12 -4 Q-12 6 -30 9Z" fill="#465063" stroke="#161b24" stroke-width="1"/><circle cx="-5" cy="-12" r="1.300" fill="#fff"/>')],
    ['O nascer do dia', (x, y) => cx5(x, y, '#ffcf8a') + '<circle cx="' + x + '" cy="' + (y + 6) + '" r="26" fill="#fff0b8" opacity=".6"/><circle cx="' + x + '" cy="' + (y + 6) + '" r="13" fill="#ffd54a" ' + K + '/><path d="M' + (x - 40) + ' ' + (y + 12) + ' q20 -12 40 -3 t40 -2 V' + (y + 40) + ' h-80Z" fill="#7fae5a" ' + K + '/>']];
  /* o vento gira em anéis que se fecham perto do chão (38:1) */
  const REDEMOINHO = D.ceu('storm') + D.nuvemEscura(10, 24, 1.2) + D.nuvemEscura(118, 14, 1.3) + D.nuvemEscura(232, 24, 1.3) + '<circle cx="160" cy="66" r="150" fill="#ffe9a8" opacity=".12"/>' + D.an('an-pulsa', [0, 1, 2, 3, 4, 5, 6].map((i) => { const a = 152 - i * 19, y = 30 + i * 17, x = 160 + [0, 7, -5, 8, -6, 5, -2][i]; return '<path d="M' + (x - a) + ' ' + y + ' A' + a + ' ' + (15 - i) + ' 0 0 0 ' + (x + a) + ' ' + (y - 3) + ' A' + a + ' ' + (13 - i) + ' 0 0 0 ' + (x - a * .3) + ' ' + (y - 13 + i) + '" fill="none" stroke="#dfe8f0" stroke-width="' + (6.5 - i * .5) + '" opacity=".28" stroke-linecap="round"/>'; }).join('')) + '<rect y="152" width="320" height="48" fill="#6f6c60"/><path d="M0 152 H320" stroke="#4a4a44" stroke-width="2"/>';
  const PAO = (x, y) => '<ellipse cx="' + x + '" cy="' + y + '" rx="11" ry="6" fill="#d9a560" ' + K + ' stroke-width="1.8"/><path d="M' + (x - 5) + ' ' + (y - 2) + ' q2 -2 4 0 M' + (x + 2) + ' ' + (y - 2) + ' q2 -2 4 0" stroke="#9a6a34" stroke-width="1.3" fill="none"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      const ORDEM = nv === 0 ? [0, 1, 4] : nv === 1 ? [0, 1, 2, 4] : [0, 1, 2, 3, 4], NT = ORDEM.length;
      const tx = (i) => NT === 5 ? [110, 164, 228, 286, 176][i] : NT === 4 ? [150, 222, 284, 160][i] : [160, 252, 200][i], ty = (i) => i === NT - 1 ? 194 : NT === 5 ? 156 : 158;
      await Painel.tocar(el, { sub: T('A casa de Jó'), ref: 'Jó 1:1-5', titulo: T('Conheça a família de Jó'), total: NT,
        texto: T('Na terra de Uz morava Jó, um homem honesto que amava a Deus e fugia do mal. Ele tinha uma família grande e muitos rebanhos. Toque para ver.'),
        fim: { titulo: T('Uma vida cheia de bênçãos'), texto: T('Jó era conhecido em todo o oriente. E o mais bonito: ele orava pelos filhos, um por um.') },
        desenho: (n, feitos) => ({
          fundo: TERRA() + feitos.slice().sort((a, b) => a - b).map((i) => TESOURO[ORDEM[i]][1](tx(i), ty(i))).join('') + g(34, 194, JO(1.5, n >= NT ? 'baixo' : 'abertos')) + (n >= NT ? g(80, 195, ESPOSA(1.35, 'baixo')) : ''),
          alvos: ORDEM.map((k, i) => ({ i, nome: T(TESOURO[k][0]), area: [tx(i) - 32, ty(i) - 40, 64, 44], svg: '<ellipse cx="' + tx(i) + '" cy="' + (ty(i) - 16) + '" rx="31" ry="21" fill="#fff8e4" opacity=".85" stroke="#22303c" stroke-width="2" stroke-dasharray="5 4"/><text x="' + tx(i) + '" y="' + (ty(i) - 9) + '" text-anchor="middle" font-size="21" font-weight="800" fill="#22303c">?</text>' })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VAZIO() + CINZA(150, 190, 64) + g(150, 190, JOSENTA(1.75, 'ora', 1)),
        titulo: T('O dia mais triste'), fala: T('Num só dia, Jó recebeu notícias muito tristes. Ele perdeu os rebanhos e, o mais difícil de tudo, os seus filhos. Depois ficou muito doente. Jó não sabia por que aquilo tinha acontecido. Ele chorou muito. A Bíblia diz que, em tudo isso, Jó não pecou: chorar não é falta de fé.'), ref: 'Jó 1:20-22' });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: VAZIO() + D.raios(150, 60, '#fff3b0', .12) + CINZA(150, 190, 64) + g(150, 190, JOSENTA(1.75, 'cima')),
        sub: T('No meio da dor'), pergunta: T('Mesmo sem entender, Jó falou com Deus. O que ele disse?'),
        opcoes: [T('"O Senhor deu, o Senhor tomou; bendito seja o nome do Senhor"'), T('"Nunca mais vou falar com Deus"'), T('"Isso não me deixou triste"')], certa: 0, ref: 'Jó 1:21',
        explica: T('Jó não fingiu que estava tudo bem. Ele estava muito triste e, assim mesmo, continuou perto de Deus.') });
      if (!c.vivo()) return;
      const ax = [54, 224, 284];
      await Painel.tocar(el, { sub: T('Amigos de verdade chegam perto'), ref: 'Jó 2:11-13', titulo: T('Traga os amigos'), total: 3,
        texto: T('Elifaz, Bildade e Zofar souberam da tristeza de Jó e vieram de longe para consolá-lo. Toque em cada amigo para ele se sentar com Jó.'),
        fim: { titulo: T('Sete dias juntos'), texto: T('Eles se sentaram no chão com Jó por sete dias e sete noites, sem dizer nada. Às vezes, o melhor carinho é só ficar perto.') },
        desenho: (n, feitos) => ({
          fundo: VAZIO(n >= 3 ? 'night' : 'dusk') + (n >= 3 ? D.estrelas(26, 5, 90) : '') + CINZA(148, 192, 58) + g(148, 191, JOSENTA(1.5, 'ora', 1)) + feitos.map((i) => g(ax[i], 193, SENTADO(AMIGO(i, 1, 'ora', i > 0, 1), COR[i], 1.4))).join(''),
          alvos: [0, 1, 2].map((i) => ({ i, nome: T('Amigo {n}', { n: i + 1 }), area: [ax[i] - 24, 82, 48, 72], svg: g(ax[i], 150, AMIGO(i, .98, 'baixo', i > 0)) + '<path d="M' + ax[i] + ' 82 v-10 m-5 5 l5 6 l5 -6" fill="none" stroke="#ffc83a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: VAZIO('dawn') + CINZA(96, 192, 52) + g(96, 191, JOSENTA(1.6, 'abertos')) + g(188, 194, AMIGO(0, 1.45, 'aponta', true)) + g(236, 194, AMIGO(1, 1.4, 'aponta', true)) + g(284, 194, AMIGO(2, 1.36, 'baixo', true)),
        sub: T('Quando os amigos erraram'), pergunta: T('Depois, os amigos começaram a dizer: "Se você está sofrendo, é porque fez alguma coisa errada." Eles tinham razão?'),
        opcoes: [T('Não. Deus disse que eles estavam errados'), T('Sim. Toda pessoa triste está de castigo'), T('Sim. Jó tinha escondido uma maldade')], certa: 0, ref: 'Jó 42:7',
        explica: T('Coisas tristes também acontecem com quem ama a Deus. Quando alguém estiver sofrendo, não procure culpa: ouça, abrace e ore.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: D.ceu('dawn') + D.sol(236, 86, 18) + D.raios(236, 86, '#fff', .3) + D.morros(124, '#c9c58c', '#a5ab6c') + '<rect y="150" width="320" height="50" fill="#a89c74"/>' + CINZA(104, 193, 54) + g(104, 193, LUTO(1.65, 'cima')),
        sub: T('Uma luz no escuro'), titulo: T('Monte o que Jó disse'), texto: T('No meio de tanta dor, Jó falou uma das frases mais bonitas da Bíblia. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Eu sei'), T('que o meu Redentor vive'), T('e no fim se levantará sobre a terra.')] : [T('Eu sei'), T('que o meu Redentor vive'), T('e no fim se levantará sobre a terra.'), T('Eu mesmo'), T('verei a Deus.')] });
      if (!c.vivo()) return;
      const NM = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('Deus responde'), ref: 'Jó 38:1-12', titulo: T('Veja o que Deus fez'), total: NM,
        texto: T('Do meio do redemoinho, Deus falou com Jó: "Onde você estava quando eu fiz a terra?" E mostrou as suas obras. Toque em cada círculo para ver.'),
        fim: { titulo: T('Grande e cuidadoso'), texto: T('Quem põe limite no mar e dá comida aos filhotes do corvo também cuidava de Jó. Deus nunca tinha saído de perto dele.') },
        desenho: (n, feitos) => {
          const r = NM === 3 ? 42 : NM === 4 ? 35 : 29, y = (i) => i % 2 ? 78 : 66;
          return { fundo: REDEMOINHO + CINZA(160, 194, 46) + g(160, 194, LUTO(1.12, n >= NM ? 'cima' : 'ora', false)) + feitos.map((i) => JANELA(cj(i, NM), y(i), r, MARAVILHA[i][1](cj(i, NM), y(i)), i)).join(''),
            alvos: Array.from({ length: NM }, (_, i) => ({ i, nome: T(MARAVILHA[i][0]), area: [cj(i, NM) - r, y(i) - r, r * 2, r * 2], svg: '<circle cx="' + cj(i, NM) + '" cy="' + y(i) + '" r="' + r + '" fill="#4f5d70" stroke="#ffe08a" stroke-width="3" stroke-dasharray="7 5"/><text x="' + cj(i, NM) + '" y="' + (y(i) + 11) + '" text-anchor="middle" font-size="32" font-weight="800" fill="#ffe08a">?</text>' })).filter((a) => !feitos.includes(a.i)) };
        } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('dawn') + D.raios(160, 20, '#fff', .35) + D.nuvem(40, 40, .9) + D.nuvem(230, 50, .8) + D.morros(122, '#c9c58c', '#a5ab6c') + '<rect y="150" width="320" height="50" fill="#a89c74"/>' + g(160, 194, LUTO(1.8, 'cima')),
        sub: T('Agora eu vejo'), pergunta: T('Deus não explicou a Jó o motivo da dor. Mas falou com ele de perto. O que Jó entendeu?'),
        opcoes: [T('Que Deus é grande e que dá para confiar nele, mesmo sem entender tudo'), T('Que Deus não se importava com ele'), T('Que ele sabia mais do que Deus')], certa: 0, ref: 'Jó 42:1-5',
        explica: T('Jó disse: "Eu tinha ouvido falar de ti, mas agora os meus olhos te veem." Estar perto de Deus valeu mais do que ter todas as respostas.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: TERRA('gold') + E.sentado(98, 174, 1.4, '#7a5a8a', AMIGO(0, 1, 'segura')) + E.sentado(148, 173, 1.36, '#a8586a', ESPOSA(1, 'segura')) + E.sentado(198, 174, 1.5, '#4a6a9a', JO(1, 'abertos')) + E.sentado(252, 174, 1.4, '#a8683a', AMIGO(2, 1, 'segura', true)) +
            '<path d="M66 175 H284 L298 193 H52Z" fill="#a8432f" ' + K + '/><path d="M72 179 H279 M57 189 H293" stroke="#f4c66a" stroke-width="2"/>' + PAO(112, 185) + PAO(150, 186) + PAO(232, 185) + E.jarro(262, 188, .6) + '<path d="M176 180 h26 q-2 9 -13 9 q-11 0 -13 -9Z" fill="#c9774a" ' + F + '/><ellipse cx="189" cy="180" rx="13" ry="3.400" fill="#7a4a6a" ' + F + '/>' + g(30, 196, AMIGO(1, 1.5, 'segura')),
        titulo: T('Jó ora pelos amigos'), fala: T('Jó perdoou e orou pelos amigos que tinham errado com ele. Os irmãos, as irmãs e os conhecidos vieram comer em sua casa e o consolaram. Deus abençoou o fim da vida de Jó mais do que o começo: deu-lhe rebanhos em dobro e, com o tempo, mais sete filhos e três filhas.'), ref: 'Jó 42:10-13' });
      if (!c.vivo()) return;
      if (window.Progresso) Progresso.personagem('jo');
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: TERRA('dawn') + D.raios(200, 60, '#fff', .3) + D.ovelha(290, 176, 1) + D.ovelha(256, 164, .8, true) + g(150, 194, JO(1.8, 'cima')) + g(218, 194, FILHO(3, 1.15, 'cima')),
        titulo: T('Deus fica por perto'), texto: T('Quando estiver triste, você pode chorar e contar tudo a Deus. Conte também a alguém que cuida de você. Deus não fica longe de quem sofre.'),
        verso: T('Eu sei que o meu Redentor vive.'), ref: 'Jó 19:25', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
