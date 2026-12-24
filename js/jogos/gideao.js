/* Gideão e os trezentos (Juízes 6–7). Aventura em etapas:
   1. Os midianitas invadiam Israel e destruíam as colheitas; Gideão malhava o trigo escondido no lagar.
      O anjo do Senhor diz: "O Senhor está com você, homem valente" (6:1-6, 11-12).
   2. O sinal da lã: na primeira noite, orvalho só na lã e o chão seco; na segunda, a lã seca e o chão molhado (6:36-40).
   3. No ribeiro (escolha própria em SVG): Deus separa os que levam a água à boca com a mão; foram trezentos (7:2-7).
   4. As armas: uma trombeta e um jarro vazio com uma tocha dentro, para cada homem (7:16).
   5. A noite (toques próprios em SVG): três grupos em volta do acampamento quebram os jarros, erguem as tochas, tocam as
      trombetas e gritam: "Pela espada do Senhor e de Gideão!" (7:19-22).
   Época: o tempo dos juízes, antes dos reis; o vale de Jezreel e o ribeiro junto à fonte de Harode (7:1). */
Jogos.registrar('gideao', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const COR_G = '#9a6a34', BARRA_G = R.LISTRAS + R.barra('#7a2f2a', '#f0d9a4');
  const GIDEAO = (s, a, f, mais) => R.veste(D.P(0, 0, { c: COR_G, b: '#a83a32', k: 1, h: 0, d: true, a: a || 'baixo', s, f }), BARRA_G + (mais || ''));
  const CORES = ['#a8854e', '#5f8250', '#8f5a3a', '#56788a', '#7a6a9a'];
  const O_SOL = (i) => ({ c: CORES[i % 5], b: '#4a3020', k: 1 + i % 2, h: [0, 1, 3][i % 3], d: i % 4 !== 1, u: i % 3 === 1 ? '#e8dcc0' : 0 });
  const PELE = (i) => ['#c98d62', '#a06b45'][i % 2];
  const SOLDADO = (i, s, a, f, mais) => R.veste(D.P(0, 0, Object.assign(O_SOL(i), { a: a || 'baixo', s, f })), R.barra(['#6b4a22', '#3a5230', '#5a3018', '#2f4a58', '#4a3a6a'][i % 5], '#eadbb0') + (mais || ''));
  const VALE = (ceu) => D.ceu(ceu || 'day') + (ceu ? '' : D.nuvem(36, 36, .7) + D.nuvem(222, 26, .55)) + D.morros(108, ceu === 'night' ? '#4a5a76' : ceu === 'dusk' ? '#8a7a96' : '#c3cf92', ceu === 'night' ? '#38493f' : ceu === 'dusk' ? '#6f7458' : '#a5b86c') + D.chao(146, ceu === 'night' ? '#5a5a48' : ceu === 'dusk' ? '#98845a' : '#cbb878');
  /* tendas dos midianitas no vale, com camelos (Juízes 6:5; 7:12) */
  const ACAMPAMENTO = (y, s) => [30, 96, 172, 240, 300].map((x, i) => E.tenda(x, y + (i % 2) * 7, s * (i % 2 ? 1 : .86), ['#5e4434', '#7a4a3a', '#4e3a40'][i % 3])).join('') + E.camelo(134, y + 11, s * .8, false, '#6f4a7a') + E.camelo(272, y + 12, s * .74, true, '#a8483a');
  const PISADO = (xs, y) => xs.map((x, i) => g(x, y + i % 2 * 5, 1, '<path d="M0 0 l' + (i % 2 ? 10 : -9) + ' -5 l' + (i % 2 ? 9 : -10) + ' 2 M3 1 l-2 -9 l9 -7 M-4 0 l-8 -9" stroke="#8a6a24" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M0 0 l' + (i % 2 ? 10 : -9) + ' -5 l' + (i % 2 ? 9 : -10) + ' 2 M3 1 l-2 -9 l9 -7 M-4 0 l-8 -9" stroke="#dcb551" stroke-width="1.700" fill="none" stroke-linecap="round"/>')).join('');
  /* o lagar: um tanque cavado na rocha, com o canal para o tanque menor; Gideão bate o trigo ali dentro, escondido */
  const LAGAR = '<path d="M34 200 Q26 160 66 150 Q120 140 176 150 Q214 158 208 200Z" fill="#b8ab93" ' + K + '/><path d="M60 156 Q120 146 184 156 L190 190 H52Z" fill="#84775f" ' + K + '/><path d="M52 190 L60 156 L70 162 L64 190Z M190 190 L184 156 L174 162 L180 190Z" fill="#000" opacity=".16"/><path d="M46 176 l-8 3 M200 172 l8 4 M100 146 l-6 -3 M150 146 l6 -3" stroke="#8f826a" stroke-width="1.800"/>';
  const PALHA = '<path d="M66 190 Q120 172 178 190Z" fill="#e3bf5c" ' + F + '/><path d="M80 186 l12 -5 M100 184 l14 2 M124 181 l12 5 M146 185 l12 -3 M92 189 l10 -2 M134 188 l12 1" stroke="#a97f2c" stroke-width="1.500"/>';
  const VARA = '<path d="M15 -56 L27 -88" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M15 -56 L27 -88" stroke="#8a5a32" stroke-width="2.800" stroke-linecap="round"/>';
  /* jarro de barro com a tocha acesa por dentro; aceso = só a tocha erguida */
  const JARRO = (x, y, s, aceso) => g(x, y, s || 1, aceso ? '<g class="an-pulsa"><circle cy="-20" r="20" fill="#ffd27a" opacity=".22"/></g>' + D.fogo(0, -7, .58) + '<path d="M0 14 V-6" stroke="#22303c" stroke-width="5.500" stroke-linecap="round"/><path d="M0 14 V-6" stroke="#8a5a32" stroke-width="3" stroke-linecap="round"/><path d="M-3.500 -7 h7" stroke="#5a3a1c" stroke-width="4"/>' :
    '<g class="an-pulsa"><circle cy="-13" r="11" fill="#ffd27a" opacity=".4"/></g>' + D.fogo(0, -10, .2) + '<path d="M-6 -13 H6 V-9 Q14 -4 13 3 Q12 12 5 13 H-5 Q-12 12 -13 3 Q-14 -4 -6 -9Z" fill="#c9774a" ' + K + ' stroke-width="1.900"/><path d="M-11 0 Q0 4 11 0" stroke="#8a4526" stroke-width="1.500" fill="none"/><path d="M-7 -4 q-3 4 -2 8" stroke="#fff" stroke-width="1.600" opacity=".4" fill="none"/>');
  /* trombeta de chifre de carneiro, com a boca à direita */
  const TROMBETA = (x, y, s) => g(x, y, s || 1, '<path d="M-15 5 Q-2 4 5 -5 Q8 -11 7 -17 L18 -17 Q19 -3 9 5 Q-1 12 -15 9Z" fill="#d9bd88" ' + K + ' stroke-width="1.900"/><path d="M-6 8 Q4 6 10 -2 M7 -13 h11" stroke="#8a6a3a" stroke-width="1.500" fill="none"/>');
  const CACOS = (x, y) => g(x, y, 1, '<path d="M-14 0 l5 -7 6 5 -3 4Z M0 1 l3 -6 7 2 -2 5Z M13 0 l4 -5 4 5Z" fill="#c9774a" ' + F + '/>');
  /* tocha erguida numa mão e trombeta na boca (7:20) */
  const TOCA = (i, s, f) => { const o = O_SOL(i), m = R.braco('M6 -34 L18 -32 L16 -42', o.c, PELE(i)); return R.veste(R.semBraco(D.P(0, 0, Object.assign(o, { a: 'baixo', s, f }))).replace('d="M-6 -34 L-10 -16"', 'd="M-6 -34 L-17 -56"').replace('d="M-6 -34 L-10 -16"', 'd="M-6 -34 L-17 -56"').replace('cx="-10" cy="-16"', 'cx="-17" cy="-56"'), R.barra('#4a3020', '#eadbb0') + JARRO(-17, -66, .8, true) + '<path d="M5 -41 Q14 -39 21 -45 Q26 -50 27 -56 L36 -52 Q34 -40 24 -36 Q14 -33 5 -39Z" fill="#d9bd88" ' + F + '/>' + m); };
  const LUZES = (xs, y) => xs.map((x, i) => g(x, y - Math.sin(x / 40) * 6 + i % 2 * 4, 1, D.fogo(0, 0, .22))).join('');
  /* palco com partes para tocar (sem role=img, para o leitor de tela achar os botões) */
  const PALCO = (conteudo, rotulo) => '<svg class="cena gd-palco" viewBox="0 0 320 200" aria-label="' + rotulo + '">' + conteudo + '</svg>';
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: VALE() + ACAMPAMENTO(146, .8) + '<path d="M0 200 V172 Q160 160 320 174 V200Z" fill="#bda45e" ' + K + '/>' + PISADO([18, 58, 200, 232, 304], 188) + g(108, 197, 1, SOLDADO(1, 1.3, 'ora')) + g(150, 197, 1, R.veste(D.P(0, 0, { c: '#8a4a6a', b: '#e0b070', m: 1, v: '#efe0bc', k: 1, a: 'segura', s: 1.25, f: 1 }), R.barra('#5a2a44', '#f0d9a4'))) + g(268, 198, 1, GIDEAO(1.35, 'baixo', true)),
        titulo: T('Gideão e os trezentos'), fala: T('Os israelitas fizeram o que era mau aos olhos do Senhor. Durante sete anos, os midianitas invadiram a terra com os seus camelos, como uma nuvem de gafanhotos, e destruíam as colheitas. O povo clamou ao Senhor.'), ref: 'Juízes 6:1-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VALE() + R.carvalho(256, 158, 1.25) + LAGAR + g(118, 186, 1, GIDEAO(1.35, 'cima', false, VARA)) + PALHA + '<g class="an-pulsa"><circle cx="262" cy="150" r="44" fill="#fff6c8" opacity=".5"/></g><path d="M236 194 Q234 176 262 176 Q290 176 288 194Z" fill="#a89a80" ' + K + '/>' + E.sentado(262, 184, 1.2, '#fdf9ea', D.P(0, 0, { c: '#fdf9ea', b: '#e3b23c', k: 1, h: 1, d: true, a: 'cajado', f: 1 })),
        titulo: T('Escondido no lagar'), quem: T('O anjo do Senhor'), fala: T('Gideão estava malhando o trigo no lagar, escondido dos midianitas. O anjo do Senhor apareceu e disse: "O Senhor está com você, homem valente. Vá com a força que você tem e livre Israel."'), ref: 'Juízes 6:11-14', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* o sinal da lã (6:36-40) */
      const GOTA = (x, y, s) => g(x, y, s, '<path d="M0 -6 q5 6 0 9 q-5 -3 0 -9Z" fill="#7cc4ee" stroke="#2f6f9c" stroke-width="1"/>');
      /* a eira: um chão redondo de pedra, no alto, onde se separava o trigo da palha (6:37) */
      const LA = (molhada, chaoMolhado) => D.ceu('dawn') + D.sol(48, 70, 14) + D.morros(108, '#d3c79a', '#b3b578') + D.chao(140, chaoMolhado ? '#9aa572' : '#cdb980') + R.carvalho(286, 146, .8) + '<ellipse cx="176" cy="176" rx="132" ry="25" fill="' + (chaoMolhado ? '#8fa3a6' : '#dcc99a') + '" ' + K + '/><path d="M70 168 Q176 150 282 168 M60 184 Q176 200 292 184 M120 158 L106 194 M176 153 V201 M232 158 L246 194" stroke="' + (chaoMolhado ? '#6d8286' : '#b59f6c') + '" stroke-width="1.500" fill="none"/>' +
        (chaoMolhado ? '<path d="M100 172 q10 -3 20 0 M250 180 q10 -3 20 0 M226 164 q8 -2 16 0" stroke="#dff1fb" stroke-width="2" fill="none"/>' + [[86, 184], [112, 190], [268, 168], [286, 182], [238, 192], [20, 172], [34, 190], [306, 194], [128, 162]].map(([x, y]) => GOTA(x, y, 1)).join('') : '') +
        g(186, 182, 1, '<ellipse cx="2" cy="4" rx="56" ry="7" opacity=".18"/><path d="M-50 0 q-8 -9 2 -13 q-2 -10 10 -10 q3 -9 14 -6 q7 -8 17 -2 q10 -6 17 2 q12 -3 14 6 q13 0 11 10 q9 5 1 12 q-3 7 -14 5 q-8 6 -17 1 q-10 5 -19 0 q-10 5 -19 0 q-13 2 -17 -5Z" fill="' + (molhada ? '#cfdfe9' : '#fbf6e8') + '" ' + K + '/><path d="M-34 -10 q5 -6 10 0 M-14 -17 q5 -6 10 0 M-10 -4 q5 -6 10 0 M8 -16 q5 -6 10 0 M14 -4 q5 -6 10 0 M28 -12 q5 -6 10 0" stroke="' + (molhada ? '#8fb0c6' : '#c9b98e') + '" stroke-width="1.800" fill="none"/>' + (molhada ? GOTA(-30, 6, 1.3) + GOTA(-4, 9, 1.4) + GOTA(26, 7, 1.3) + GOTA(-18, -22, 1) + GOTA(20, -20, 1) : '')) +
        (molhada ? g(114, 192, 1, '<path d="M-15 -8 Q-13 3 0 3 Q13 3 15 -8Z" fill="#c9774a" ' + F + '/><ellipse cy="-8" rx="15" ry="4" fill="#7cc4ee" ' + F + '/>') : '') + E.ajoelhado(64, 194, 1.5, COR_G, GIDEAO(1, molhada ? 'abertos' : 'ora'));
      const ops1 = [T('A lã molhada e o chão seco'), T('A lã seca e o chão molhado'), T('Tudo seco')];
      erros += await Painel.escolha(el, { arte: LA(true, false), sub: T('O sinal da lã'), pergunta: T('Gideão pôs uma lã de ovelha no chão e pediu um sinal a Deus. Como estava tudo na primeira manhã?'),
        opcoes: ops1, certa: 0, ref: 'Juízes 6:37-38', explica: T('A lã estava tão molhada de orvalho que Gideão torceu e encheu uma tigela de água, e o chão em volta estava seco.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: LA(false, true), sub: T('O sinal da lã'), pergunta: T('Gideão pediu mais um sinal, ao contrário. Como estava tudo na segunda manhã?'),
        opcoes: [T('A lã seca e o chão molhado'), T('A lã molhada e o chão seco'), T('Tudo molhado')], certa: 0, ref: 'Juízes 6:39-40', explica: T('Naquela noite, Deus fez assim: só a lã ficou seca, e o chão em volta estava todo molhado de orvalho.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VALE() + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => g(14 + i * 29, 152 + i % 2 * 3, 1, SOLDADO(i, .7))).join('') + [0, 1, 2, 3, 4, 5, 6].map((i) => g(26 + i * 45, 174 + i % 2 * 4, 1, SOLDADO(i + 2, .98, i % 3 ? 'baixo' : 'cajado'))).join('') + g(160, 198, 1, GIDEAO(1.35, 'abertos')),
        titulo: T('Gente demais'), quem: T('O Senhor'), fala: T('Você tem gente demais. Se eu entregar os midianitas a vocês, Israel vai se gabar e dizer que venceu pela própria força. Leve o povo até a água, e lá eu vou separá-los.'), ref: 'Juízes 7:2, 4', botao: T('Ir até a água') });
      if (!c.vivo()) return;
      erros += await ribeiro();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VALE('dusk') + D.estrelas(10, 3, 50) + '<path d="M210 150 Q250 138 320 132" stroke="#c9b27a" stroke-width="9" fill="none" opacity=".6"/>' + [0, 1, 2, 3].map((i) => g(232 + i * 25, 148 - i * 5, 1, R.anda(SOLDADO(i, .5 - i * .05, 'cajado'), i))).join('') + g(60, 196, 1, GIDEAO(1.6, 'aponta')) + [0, 1, 2, 3, 4].map((i) => g(132 + i * 38, 190 + i % 2 * 6, 1, SOLDADO(i, 1.25))).join(''),
        titulo: T('Só trezentos'), quem: T('O Senhor'), fala: T('Com os trezentos homens que levaram a água à boca com a mão eu vou livrar vocês. Todos os outros podem voltar para casa.'), ref: 'Juízes 7:7', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsA = [{ t: T('Uma trombeta e um jarro vazio com uma tocha dentro'), svg: TROMBETA(-14, 4, 1) + JARRO(14, 6, .9) }, { t: T('Uma espada e um escudo'), svg: '<path d="M-14 10 L6 -12 M2 -12 h6 v6" stroke="#6b7680" stroke-width="4"/><circle cx="12" cy="6" r="9" fill="#a0703f" ' + K + ' stroke-width="1.8"/>' }, { t: T('Um arco e flechas'), svg: '<path d="M-10 -14 Q8 0 -10 14" stroke="#8a5a32" stroke-width="3" fill="none"/><path d="M-10 0 H16" stroke="#22303c" stroke-width="2"/>' }];
      erros += await Painel.escolha(el, { arte: VALE('night') + D.estrelas(30, 9, 90) + D.lua(284, 30) + ACAMPAMENTO(140, .42) + LUZES([64, 150, 206], 146) + g(70, 197, 1, GIDEAO(1.6, 'aponta')) + [0, 1, 2, 3, 4].map((i) => g(142 + i * 38, 190 + i % 2 * 6, 1, SOLDADO(i, 1.22, 'baixo', true))).join(''), sub: T('As armas de Gideão'),
        pergunta: T('Gideão dividiu os trezentos em três grupos. O que ele pôs nas mãos de cada um?'), opcoes: opsA, certa: 0, ref: 'Juízes 7:16',
        explica: T('Cada homem recebeu uma trombeta e um jarro vazio, com uma tocha acesa escondida dentro. Não era um exército forte: a vitória viria de Deus.') });
      if (!c.vivo()) return;
      erros += await noite();
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: VALE('night') + D.estrelas(30, 9, 90) + LUZES([10, 40, 70, 100, 130, 190, 220, 250, 280, 310], 112) + ACAMPAMENTO(146, .62) + [0, 1, 2, 3].map((i) => g(44 + i * 78, 197, 1, TOCA(i, 1.3, i > 1))).join(''),
        sub: T('O grito'), titulo: T('Monte o que os trezentos gritaram'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Pela espada'), T('do Senhor'), T('e de Gideão!')] : [T('Pela espada'), T('do Senhor'), T('e'), T('de Gideão!')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VALE('dawn') + D.sol(252, 78, 16) + [0, 1, 2, 3].map((i) => g(214 + i * 30, 128 - i * 5, 1, R.anda(E.camelo(0, 0, .32 - i * .03, false, '#6f4a7a'), i))).join('') + E.tenda(40, 148, .7) + '<path d="M84 152 l14 -12 l20 4 l16 8Z" fill="#5e4434" ' + K + '/>' + g(160, 197, 1, GIDEAO(1.65, 'cima')) + [0, 1, 2, 3].map((i) => g([44, 98, 222, 276][i], 194 + i % 2 * 3, 1, SOLDADO(i, 1.25, i % 2 ? 'cima' : 'abertos'))).join(''),
        titulo: T('A vitória era do Senhor'), fala: T('Cada um ficou no seu lugar em volta do acampamento. O Senhor fez os midianitas se atacarem uns aos outros, e todo o exército fugiu. Israel teve paz durante quarenta anos, enquanto Gideão viveu.'), ref: 'Juízes 7:21-22; 8:28', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('gideao'); Progresso.lugar('Fonte de Harode'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: VALE('sunset') + R.carvalho(278, 156, 1.05) + g(160, 197, 1, GIDEAO(1.85, 'cima')) + g(72, 172, 1.7, TROMBETA(0, 0, 1)) + CACOS(108, 194) + JARRO(238, 176, 1.7, true),
        titulo: T('Com a força de Deus'), texto: T('Gideão se achava o menor da sua família, mas Deus estava com ele. Com trezentos homens, trombetas e jarros, Deus mostrou que a vitória vem dele, e não do tamanho do exército.'),
        verso: T('O Senhor está com você, homem valente.'), ref: 'Juízes 6:12', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- no ribeiro: tocar nos que levam a água à boca com a mão ---------- */
    function ribeiro() {
      return new Promise((pronto) => {
        const N = [6, 8, 10][nv], ALVOS = [2, 3, 4][nv];
        const quem = c.embaralhar([...Array(N)].map((_, i) => i < ALVOS));
        let achados = 0, errosR = 0;
        /* duas fileiras, uma em cada margem do ribeiro */
        const P2 = N / 2, W = 320 / P2, LUGAR = (i) => [W * (i % P2) + W / 2, i < P2 ? 122 : 192, i < P2 ? .92 : 1.08];
        /* de pé, com a água na mão, perto da boca; ou de joelhos, com o rosto na água */
        const homem = (i, mao) => {
          const [x, y, s0] = LUGAR(i), sc = s0 * (N > 8 ? .88 : 1), o = O_SOL(i);
          return '<g class="gd-h" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(T('Homem {n}', { n: i + 1 })) + '">' + '<rect x="' + (x - W / 2 + 1) + '" y="' + (i < P2 ? 56 : 124) + '" width="' + (W - 2) + '" height="' + (i < P2 ? 67 : 72) + '" rx="6" fill="transparent"/>' +
            (mao ? g(x, y, 1, R.semBraco(SOLDADO(i, sc, 'baixo', false, R.braco('M6 -34 L17 -27 L6 -40', o.c, PELE(i)) + '<path d="M1 -43 Q6 -37 11 -43Z" fill="#7cc4ee" stroke="#22303c" stroke-width="1.200"/><path d="M8 -33 q2 4 0 5 q-3 -1 0 -5Z M12 -26 q2 4 0 5 q-3 -1 0 -5Z" fill="#7cc4ee" stroke="#2f6f9c" stroke-width=".8"/>')))
              : g(x - 9, y, 1, E.curvado(0, 0, sc * (N > 8 ? .82 : .9), o.c, ['#4a2c17', '#e8dcc0', '#7a4a24'][i % 3]) + '<ellipse cx="' + 26 * sc + '" cy="1" rx="' + 15 * sc + '" ry="3" fill="#9fd4f0" stroke="#e6f5fc" stroke-width="1.500"/>')) + '</g>';
        };
        el.innerHTML = '<div class="painel-jogo"><p class="jg-sub">' + esc(T('No ribeiro')) + ' ' + c.biblia('Juízes 7:5-6') + '</p>' +
          '<p class="jg-fala">' + esc(T('Deus disse a Gideão: separe os que levam a água à boca com a mão. Toque nesses homens: são {n}.', { n: ALVOS })) + '</p>' +
          '<div class="jg-arte gd-ribeiro">' + PALCO(D.ceu('day') + D.nuvem(40, 24, .6) + D.nuvem(230, 18, .5) + D.morros(64, '#c3cf92', '#a5b86c') + D.chao(94, '#cbb878') + '<path d="M0 122 Q80 116 160 122 T320 120 V196 Q240 188 160 194 T0 192Z" fill="#3f97cc" ' + K + '/><g class="jg-onda"><path d="M24 138 q9 -3 18 0 M118 134 q9 -3 18 0 M210 140 q9 -3 18 0 M282 134 q9 -3 18 0" stroke="#d8eefa" stroke-width="1.700" fill="none"/></g>' + quem.map((m, i) => homem(i, m)).join(''), esc(T('Homens bebendo água no ribeiro'))) + '</div>' +
          '<p class="jn-retorno" role="status" aria-live="polite"></p></div>';
        const ret = el.querySelector('.jn-retorno');
        const tocar = (g) => {
          if (!c.vivo() || g.classList.contains('feito')) return;
          const i = +g.dataset.i;
          if (quem[i]) {
            g.classList.add('feito'); achados++; c.som('acerto');
            g.insertAdjacentHTML('beforeend', E.g(LUGAR(i)[0] - 17, i < P2 ? 70 : 138, 1, '<circle r="7.500" fill="#2b8044" stroke="#fff" stroke-width="2"/><path d="M-3.500 0 l2.500 3 l4.500 -6" stroke="#fff" stroke-width="2.200" fill="none"/>'));
            ret.textContent = T('Certo! {n} de {t}.', { n: achados, t: ALVOS });
            if (achados >= ALVOS) { ret.textContent = T('Muito bem! Estes levaram a água à boca com a mão, como Deus disse.'); setTimeout(() => pronto(Math.min(3, errosR)), 1400); }
          } else { errosR++; c.som('erro'); ret.textContent = T('Esse se ajoelhou para beber com o rosto na água. Procure os que levam a água à boca com a mão.'); }
        };
        el.querySelectorAll('.gd-h').forEach((g) => {
          g.addEventListener('click', () => tocar(g));
          g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tocar(g); } });
        });
      });
    }

    /* ---------- a noite: os três grupos quebram os jarros, erguem as tochas e tocam as trombetas ---------- */
    function noite() {
      return new Promise((pronto) => {
        const GR = [54, 160, 266], feitos = [];
        const cena = () => VALE('night') + D.estrelas(36, 12, 80) + (feitos.length ? LUZES([8, 36, 64, 92, 120, 148, 176, 204, 232, 260, 288, 312].slice(0, feitos.length * 4), 108) : '') + ACAMPAMENTO(134, .55) + '<path d="M0 200 V168 Q80 154 160 164 T320 160 V200Z" fill="#47503c" ' + K + '/>' + GR.map((x, i) => {
          const f = feitos.includes(i);
          return '<g class="gd-g" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(T('Grupo {n}', { n: i + 1 })) + '"><rect x="' + (x - 50) + '" y="104" width="100" height="94" rx="8" fill="transparent"/>' +
            [-24, 22].map((dx, k) => f ? g(x + dx, 194 + k * 3, 1, TOCA(i * 2 + k, 1.1)) + CACOS(x + dx + 6, 199) : g(x + dx, 194 + k * 3, 1, SOLDADO(i * 2 + k, 1.1, 'segura', false, JARRO(0, -13, .82)))).join('') + '</g>';
        }).join('');
        const desenhar = () => {
          el.innerHTML = '<div class="painel-jogo"><p class="jg-sub">' + esc(T('A noite do ataque')) + ' ' + c.biblia('Juízes 7:19-20') + '</p>' +
            '<p class="jg-fala">' + esc(feitos.length >= 3 ? T('Os três grupos quebraram os jarros, ergueram as tochas e tocaram as trombetas!') : T('No meio da noite, os três grupos cercaram o acampamento. Toque em cada grupo para quebrar os jarros, erguer as tochas e tocar as trombetas.')) + '</p>' +
            '<div class="jg-arte">' + PALCO(cena(), esc(T('Os três grupos em volta do acampamento'))) + '</div>' +
            (feitos.length >= 3 ? '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T('Continuar')) + '</button></div>' : '') + '</div>';
          el.querySelectorAll('.gd-g').forEach((g) => {
            const ir = () => { const i = +g.dataset.i; if (!c.vivo() || feitos.includes(i)) return; feitos.push(i); c.som('acerto'); desenhar(); };
            g.addEventListener('click', ir);
            g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } });
          });
          const ok = el.querySelector('[data-ok]'); if (ok) { ok.focus({ preventScroll: true }); ok.onclick = () => pronto(0); }
        };
        desenhar();
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
