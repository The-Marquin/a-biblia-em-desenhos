/* A jornada de Moisés (Êxodo 2–40). Grande aventura em etapas:
   1. O cesto no Nilo (2:3-10). 2. A sarça ardente (3:2-10). 3. "Deixe o meu povo ir" e a saída do Egito (5:1, 12:31).
   4. O mar se abre (14:21-22). 5. Caminhos do deserto (motor mundo, labirinto): a coluna de nuvem guia o povo até Mara,
   Elim e o monte Sinai (13:21, 15:23-27, 19:1-2). 6. O maná (motor arcade, 16:13-31). 7. Os dez mandamentos (montar, 20:1-17).
   8. O tabernáculo (motor construir, 25–27 e 40:17-33). Detalhes: cesto de junco calafetado com betume (2:3), maná branco como
   semente de coentro e com gosto de bolo de mel (16:31), o que sobrava para o outro dia dava bichos (16:20), Elim com doze fontes e
   setenta palmeiras (15:27), a arca com os dois querubins de ouro (25:18-20), o candelabro de sete lâmpadas (25:31-37), a mesa
   com os pães da Presença (25:30), o altar do incenso diante do véu (30:6), a bacia e o altar de bronze no pátio (40:29-30). */
Jogos.registrar('moises', (() => {
  const D = window.D, E = window.EPOCA, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const k1 = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const OURO = '#e3b23c', BRONZE = '#b87333';
  /* Moisés: tinha 80 anos quando falou com o faraó (7:7); cajado na mão (4:2) */
  const MOISES = (s, a, f) => D.P(0, 0, { c: '#8a6a4a', b: '#c94f4f', k: 1, h: 3, d: true, a: a || 'cajado', s: s || .6, f });
  const POVO = (i, s, a) => D.P(0, 0, { c: ['#4f7a9a', '#a0702c', '#7a2f2a', '#6b8a5a', '#c9a46a', '#7f6bb0'][i % 6], b: ['#efe3c8', '#5e3b1d'][i % 2], k: i % 3, h: i % 2, m: i % 3 === 1, v: i % 3 === 1 ? '#d9c9a8' : undefined, d: i % 3 === 0, a: a || 'baixo', s: s || .5 });
  /* cesto de junco calafetado (2:3), com o bebê */
  const CESTINHO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-22 -8 Q-24 6 0 8 Q24 6 22 -8Z" fill="#b08a4a" ' + K + '/>' +
    '<path d="M-20 -2 Q0 4 20 -2 M-16 3 Q0 8 16 3" stroke="#7d5a2a" stroke-width="1.4" fill="none"/><path d="M-22 -8 Q0 -14 22 -8" fill="none" stroke="#3a2a1e" stroke-width="3"/>' +
    '<circle cx="-6" cy="-12" r="6" fill="#e8b48a" ' + k1 + '/><path d="M-9 -12 q1.5 1 3 0" stroke="#22303c" stroke-width="1" fill="none"/><path d="M-2 -10 Q8 -14 16 -9" fill="#efe3c8" ' + k1 + '/></g>';
  const COLUNA = (x, y, s, fogo) => E.coluna(x, y, s * .85, fogo);
  /* família que sai do Egito, com trouxas e crianças */
  const TROUXA = '<path d="M-9 0 Q-13 -13 -4 -16 L-7 -21 Q0 -18 7 -21 L4 -16 Q13 -13 9 0Z" fill="#b98f5a" stroke="#22303c" stroke-width="1.6"/>';
  /* o tabernáculo visto de fora: cerca de linho branco, a entrada colorida e a tenda coberta de peles (Êxodo 26–27) */
  const SANTUARIO = (x, y, s) => g(x, y, s, '<path d="M-26 -8 V-58 L12 -72 L52 -58 V-8Z" fill="#7a5140" ' + K + '/><path d="M12 -72 L52 -58 V-8 H12Z" fill="#000" opacity=".14"/><path d="M-26 -58 L12 -72 L52 -58 M-18 -55 V-10 M-6 -60 V-10 M26 -62 V-10 M40 -58 V-10" stroke="#a0806a" stroke-width="2" fill="none"/>' +
    '<rect x="2" y="-56" width="20" height="48" fill="#3a5fb0" ' + k1 + '/><path d="M7 -56 V-8" stroke="#7f3f9a" stroke-width="5"/><path d="M17 -56 V-8" stroke="#b5352a" stroke-width="5"/>' +
    '<path d="M-78 -28 H78 V0 H-78Z" fill="#fffaf0" ' + K + '/>' + [-78, -52, -26, 26, 52, 78].map((v) => '<path d="M' + v + ' -32 V3" stroke="#8a6a42" stroke-width="3.4"/><circle cx="' + v + '" cy="-33" r="2.6" fill="#c7ced6" stroke="#22303c" stroke-width="1"/>').join('') +
    '<rect x="-18" y="-28" width="36" height="28" fill="#3a5fb0" ' + k1 + '/><path d="M-9 -28 V0" stroke="#7f3f9a" stroke-width="6"/><path d="M9 -28 V0" stroke="#b5352a" stroke-width="6"/>');
  /* o maná, miúdo e redondo como semente de coentro (16:14, 31) */
  const MANA = '<g><circle cx="-4" cy="1" r="4.2" fill="#fbf7ea" ' + k1 + '/><circle cx="4" cy="-1" r="4.6" fill="#fffdf4" ' + k1 + '/><circle cx="0" cy="-6" r="3.8" fill="#f5efdc" ' + k1 + '/><circle cx="2.6" cy="-2.4" r="1.1" fill="#fff"/></g>';
  const CODORNIZ = '<g><ellipse cx="0" cy="0" rx="10" ry="6.5" fill="#a07a4a" ' + k1 + '/><circle cx="8" cy="-5" r="4" fill="#a07a4a" ' + k1 + '/><path d="M12 -5 l3 1 -3 1" fill="#e3b23c" stroke="#22303c" stroke-width="1"/><circle cx="9" cy="-6" r=".9" fill="#22303c"/>' +
    '<path d="M-4 -2 q4 -5 9 -1" stroke="#6b4a2c" stroke-width="1.4" fill="none"/><path d="M-10 0 l-5 -3 1 5Z" fill="#8a6a42" ' + k1 + '/></g>';
  const BICHADO = '<g><ellipse cx="0" cy="0" rx="9" ry="6" fill="#b4a57e" ' + k1 + '/><path d="M-5 -1 q2 -3 4 0 t4 0 M-2 3 q2 -2 4 0" stroke="#f2ece0" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
    '<path d="M-4 -9 q-2 -3 0 -6 M2 -9 q2 -3 0 -6" stroke="#7a8a3a" stroke-width="1.4" fill="none"/></g>';
  /* peças do tabernáculo */
  const ARCA = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-22 -4 H22" stroke="#8a5a32" stroke-width="3"/><rect x="-15" y="-15" width="30" height="15" fill="' + OURO + '" ' + k1 + '/><rect x="-16" y="-18" width="32" height="4" fill="#f2cf5b" ' + k1 + '/>' +
    '<path d="M-14 -18 Q-16 -28 -6 -30 Q-10 -24 -3 -20Z M14 -18 Q16 -28 6 -30 Q10 -24 3 -20Z" fill="#f2cf5b" ' + k1 + '/><path d="M-12 -8 H12" stroke="#b8862e" stroke-width="1"/></g>';
  const CANDELABRO = (x, y) => {
    let g = '<g transform="translate(' + x + ' ' + y + ')"><path d="M-6 0 H6 L3 -4 H-3Z" fill="' + OURO + '" ' + k1 + '/><path d="M0 -4 V-30" stroke="' + OURO + '" stroke-width="3"/>';
    [6, 11, 16].forEach((w) => { g += '<path d="M-' + w + ' -30 Q-' + w + ' -' + (30 - w * .9).toFixed(1) + ' 0 -' + (30 - w * .9 - 2).toFixed(1) + ' Q' + w + ' -' + (30 - w * .9).toFixed(1) + ' ' + w + ' -30" fill="none" stroke="' + OURO + '" stroke-width="2.4"/>'; });
    [-16, -11, -6, 0, 6, 11, 16].forEach((px) => { g += '<path d="M' + (px - 2) + ' -30 h4 l-1 2 h-2Z" fill="' + OURO + '" stroke="#22303c" stroke-width=".8"/><path d="M' + px + ' -31 q-2 -3 0 -6 q2 3 0 6Z" fill="#ffb23a" stroke="#c9561a" stroke-width=".6"/>'; });
    return g + '</g>';
  };
  const MESA = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-13 0 V-14 M13 0 V-14" stroke="' + OURO + '" stroke-width="3"/><rect x="-16" y="-17" width="32" height="4" fill="' + OURO + '" ' + k1 + '/>' +
    [-8, 8].map((px) => [0, 1, 2].map((i) => '<ellipse cx="' + px + '" cy="' + (-19.5 - i * 3.4) + '" rx="6" ry="2.2" fill="#e3a857" stroke="#22303c" stroke-width=".9"/>').join('')).join('') + '</g>';
  const INCENSO = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-7" y="-20" width="14" height="20" fill="' + OURO + '" ' + k1 + '/><path d="M-8 -20 v-3 h3 v3 M5 -20 v-3 h3 v3" fill="' + OURO + '" ' + k1 + '/>' +
    '<path d="M0 -22 q-4 -6 0 -10 q4 -5 0 -10" stroke="#c9c4d6" stroke-width="2" fill="none" opacity=".9"/></g>';
  const BACIA = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-6 0 H6 L3 -10 H-3Z" fill="' + BRONZE + '" ' + k1 + '/><path d="M-14 -12 Q0 -2 14 -12Z" fill="' + BRONZE + '" ' + k1 + '/><ellipse cx="0" cy="-12" rx="14" ry="3" fill="#7cc6f2" ' + k1 + '/></g>';
  const ALTAR = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-15" y="-18" width="30" height="18" fill="' + BRONZE + '" ' + k1 + '/><path d="M-16 -18 v-4 h4 v4 M12 -18 v-4 h4 v4" fill="' + BRONZE + '" ' + k1 + '/>' +
    '<path d="M-15 -9 H15 M-5 -18 V0 M5 -18 V0" stroke="#7d4a1f" stroke-width="1"/>' + D.fogo(0, -18, .45) + '</g>';
  let atual = null, maze = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const JUNCOS = (l) => l.map(([x, y, s]) => E.papiro(x, y, s)).join('');
    /* a beira do Nilo: o cesto entre os juncos, a princesa com as moças e a irmã do bebê espiando (Êxodo 2:3-5) */
    const NILO = D.ceu('day') + D.sol(40, 32, 13) + E.piramide(98, 92, .5) + E.piramide(140, 92, .34) + '<path d="M0 88 Q160 82 320 90 V110 H0Z" fill="#dcc083"/><path d="M0 95 q40 -5 80 0 t80 0 t80 0 t80 0 V108 H0Z" fill="#8fae5a"/>' + D.palmeira(206, 100, .55) + D.palmeira(28, 100, .5) +
      '<path d="M0 104 Q160 97 320 106 V200 H0Z" fill="#4a97cc"/><path d="M0 104 Q160 97 320 106" ' + K + ' fill="none"/><path d="M200 200 Q192 152 236 138 Q280 130 320 134 V200Z" fill="#e2c78c" ' + K + '/><path d="M0 146 Q56 142 92 200 H0Z" fill="#c9b06a" ' + K + '/>' +
      '<g class="jg-onda"><path d="M80 122 q10 -4 20 0 M150 128 q10 -4 20 0 M96 190 q10 -4 20 0 M160 186 q10 -4 20 0 M70 146 q8 -3 16 0" stroke="#d8eefa" stroke-width="2" fill="none"/></g>';
    const DESERTO = D.ceu('desert') + E.montanhas(116, '#c08a64') + D.deserto(126);
    (async () => {
      await Painel.conversa(el, { arte: NILO + g(296, 176, 1, E.g(0, 0, 1.2, E.egipcio({ m: true, b: '#3f8a5a', a: 'segura', f: true }))) + g(252, 190, 1.4, E.egipcio({ m: true, c: '#fbf8ec', b: '#e3b23c', a: 'abertos' }) + '<path d="M-9 -54 Q0 -60 9 -54" stroke="#e3b23c" stroke-width="3" fill="none"/><circle cy="-57.500" r="2.2" fill="#2f6fb0" stroke="#22303c" stroke-width=".9"/>') +
          JUNCOS([[96, 160, 1], [190, 160, .9], [204, 178, .8]]) + '<g class="jg-boia">' + CESTINHO(140, 170, 1.6) + '</g>' + g(34, 190, 1.15, D.P(0, 0, { c: '#a0702c', b: '#e6d3a4', k: 1, m: 1, v: '#d9c9a8' })) + JUNCOS([[14, 200, 1.15], [58, 200, 1.05], [84, 198, .9]]),
        titulo: T('A jornada de Moisés'), fala: T('A mãe de Moisés escondeu o bebê num cesto de junco no rio Nilo. A filha do faraó o encontrou e o criou como filho, com o nome de Moisés.'), ref: 'Êxodo 2:3-10', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: DESERTO + D.ovelha(34, 158, .8) + D.ovelha(66, 152, .7, true) + E.sarca(230, 184, 1.25) + '<path d="M30 192 L84 186 Q90 185 89 180" stroke="#7a4a24" stroke-width="4" fill="none" stroke-linecap="round"/>' +
          E.ajoelhado(122, 190, 1.45, '#8a6a4a', MOISES(1, 'ora')) + E.sandalias(162, 188, 1),
        titulo: T('A sarça ardente'), quem: T('Deus'), fala: T('Tire as sandálias dos pés, pois o lugar em que você está é terra santa. Vá, eu o envio para tirar o meu povo do Egito.'), ref: 'Êxodo 3:5-10', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: E.palacio() + E.trono(236, 166) + g(292, 190, 1.15, E.egipcio({ a: 'segura', f: true })) + g(236, 156, 1.28, E.farao('baixo', true)) + g(66, 194, 1, D.P(0, 0, { c: '#5e6e86', b: '#c9a46a', k: 1, h: 3, d: true, s: 1.35, a: 'abertos' })) + g(120, 196, 1, MOISES(1.45)),
        titulo: T('Deixe o meu povo ir'), quem: T('Moisés'), fala: T('Assim diz o Senhor, o Deus de Israel: Deixe o meu povo ir!'), ref: 'Êxodo 5:1', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(26, 3, 90) + '<circle cx="262" cy="36" r="26" fill="#fff4c2" opacity=".2"/><circle cx="262" cy="36" r="16" fill="#fff4c2" stroke="#22303c" stroke-width="2"/><path d="M0 128 Q160 116 320 128 V200 H0Z" fill="#6e6049"/>' + E.casa(196, 134, 40, 28, '#8f7c5c') + E.casa(244, 138, 50, 34, '#a08a64') +
          '<rect x="-6" y="62" width="146" height="106" fill="#cfae76" ' + K + '/><path d="M8 84 h18 M112 78 h16 M10 132 h14 M118 122 h14 M108 150 h16" stroke="#9c7a48" stroke-width="2"/><path d="M-10 62 v-9 H145 v9Z" fill="#b08f5a" ' + K + '/>' +
          '<rect x="42" y="84" width="58" height="84" fill="#ffd98a" ' + K + '/><path d="M36 168 V78 H106 V168 H96 V88 H46 V168Z" fill="#8a5a32" ' + K + '/>' +
          '<path d="M38 80 q14 6 30 2 q18 -4 36 2 l-2 5 q-16 -4 -32 -1 q-18 4 -31 -1Z M38 96 q7 3 6 16 l-5 1Z M39 120 q5 2 4 12 l-4 0Z M104 98 q-7 4 -5 16 l5 1Z M104 124 q-5 2 -4 10 l4 1Z" fill="#a8261e"/>' +
          g(72, 170, 1, POVO(1, 1.12)) + g(120, 194, 1, POVO(3, 1.3, 'aponta')) + g(166, 188, 1, POVO(4, 1.15, 'segura') + g(0, -20, 1, TROUXA)) + g(196, 196, 1, POVO(5, .8)) + g(234, 192, 1, POVO(0, 1.25, 'segura') + g(0, -22, 1.1, TROUXA)) + D.ovelha(266, 196, .9) + g(302, 188, 1, POVO(2, 1.1)),
        titulo: T('A noite da Páscoa'), fala: T('O faraó não quis ouvir, e Deus mandou dez pragas sobre o Egito. Na noite da Páscoa, o povo marcou as portas com o sangue do cordeiro e saiu livre do Egito.'), ref: 'Êxodo 12:21-31', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* as duas paredes de água, com espuma no alto e peixes dentro (14:22) */
      const PAREDE = '<path d="M-6 44 Q12 34 28 44 T62 44 T98 48 Q122 124 84 204 H-6Z" fill="#2f86c6" ' + K + '/><path d="M98 48 Q122 124 84 204 H66 Q102 124 82 47Z" fill="#7cc0ea" opacity=".75"/><path d="M-4 46 Q12 36 28 46 T62 46 T98 50" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        '<path d="M4 76 q16 -7 32 0 t32 0 M0 108 q16 -7 32 0 t32 0 t24 0 M4 142 q16 -7 32 0 t32 0 M0 176 q16 -7 32 0 t32 0" stroke="#bfe0f5" stroke-width="2" fill="none"/>';
      const MAR = D.ceu('dawn') + E.montanhas(78, '#a07a6a') + '<path d="M80 72 Q160 64 240 72 L262 204 H58Z" fill="#e7c98a"/><path d="M128 92 q12 -3 24 0 M150 130 q14 -4 28 0 M106 160 q12 -3 24 0 M190 170 q12 -3 24 0" stroke="#cdaa68" stroke-width="2" fill="none"/>' + COLUNA(160, 74, .75) +
        PAREDE + '<g transform="translate(320 0) scale(-1 1)">' + PAREDE + '</g>' + D.peixe(40, 92, .8) + D.peixe(56, 160, .9, '#ffd54a', true) + D.peixe(282, 124, .85, '#e8503a', true) + D.peixe(270, 186, .7, '#7cc36b') +
        [[142, 98, .55], [162, 96, .5], [178, 100, .55], [130, 122, .75], [186, 124, .75], [158, 118, .7], [124, 158, 1.02], [198, 160, 1.05]].map(([x, y, s], i) => g(x, y, 1, POVO(i, s))).join('') + D.ovelha(174, 156, .6) +
        g(160, 197, 1, MOISES(1.4, 'cima')) + '<path d="M181 164 V92" stroke="#7a4a24" stroke-width="4.5" stroke-linecap="round"/><circle cx="181" cy="120" r="4.800" fill="#c68a5c" stroke="#22303c" stroke-width="2"/>';
      await Painel.conversa(el, { arte: MAR, titulo: T('O mar se abriu'), fala: T('Moisés estendeu a mão sobre o mar, e o Senhor abriu um caminho. O povo passou em terra seca, com uma parede de água de cada lado.'), ref: 'Êxodo 14:21-22', botao: T('Seguir pelo deserto') });
      if (!c.vivo()) return;
      await deserto();
      if (!c.vivo()) return;
      await mana();
      if (!c.vivo()) return;
      /* fogo e fumaça no alto do Sinai (19:18), o povo ao pé do monte e Moisés com as tábuas */
      const SINAI = D.ceu('storm') + D.nuvemEscura(8, 40, 1.2) + D.nuvemEscura(238, 34, 1.3) + '<path d="M4 176 L50 112 L78 126 L112 72 L142 40 L160 52 L186 34 L216 80 L240 70 L276 122 L318 176Z" fill="#a06a50" ' + K + '/><path d="M186 34 L216 80 L240 70 L276 122 L318 176 H196 L180 104Z" fill="#7d5040"/><path d="M60 150 l18 -20 l12 12 M106 118 l14 -22 l10 14 M212 142 l20 -18 l10 12 M150 96 l8 -14 l10 12" stroke="#5e3b2a" stroke-width="2.4" fill="none"/>' +
        '<g class="an-pulsa"><path d="M88 46 a18 18 0 0 1 26 -20 a24 24 0 0 1 44 -10 a24 24 0 0 1 44 8 a18 18 0 0 1 24 22 q-68 18 -138 0Z" fill="#4b4a60"/><path d="M104 44 a14 14 0 0 1 24 -12 a18 18 0 0 1 34 -4 a16 16 0 0 1 34 8 a10 10 0 0 1 10 10 q-50 12 -102 -2Z" fill="#6d6a84"/></g>' + D.fogo(148, 46, .8) + D.fogo(172, 44, 1) + D.fogo(160, 52, .6) +
        '<path d="M76 30 l-12 22 h10 l-9 22 M256 40 l-10 18 h9 l-7 18" stroke="#ffe08a" stroke-width="3.4" fill="none" stroke-linejoin="round"/><path d="M0 164 Q160 152 320 164 V200 H0Z" fill="#c9a066" ' + K + '/>';
      await Painel.conversa(el, { arte: SINAI + E.ajoelhado(40, 192, 1.12, '#4f7a9a', POVO(0, 1, 'ora')) + E.ajoelhado(88, 182, .95, '#a0702c', POVO(1, 1, 'ora')) + E.ajoelhado(280, 192, 1.12, '#6b8a5a', POVO(3, 1, 'ora'), true) + E.ajoelhado(236, 182, .95, '#c9a46a', POVO(4, 1, 'ora'), true) + g(160, 197, 1, MOISES(1.5, 'segura')) + D.tabuas(164, 176, 1),
        titulo: T('No monte Sinai'), fala: T('O Senhor desceu sobre o monte Sinai no fogo, com trovões e som de trombeta. Ele deu a Moisés duas tábuas de pedra com a sua lei.'), ref: 'Êxodo 19:18-20', botao: T('Continuar') });
      if (!c.vivo()) return;
      const LEIS = [T('Não ter outros deuses'), T('Não fazer ídolos'), T('Não usar o nome de Deus em vão'), T('Guardar o dia de descanso'), T('Honrar pai e mãe'),
        T('Não matar'), T('Não adulterar'), T('Não roubar'), T('Não mentir contra o próximo'), T('Não cobiçar')];
      erros += await Painel.montar(el, { arte: D.ceu('dawn') + D.raios(160, 100, '#fff6c8', .4) + E.montanhas(150, '#a06a50') + '<path d="M0 150 H320 V200 H0Z" fill="#c9a066" ' + K + '/><path d="M84 186 Q88 168 112 168 H216 Q240 170 240 186Z" fill="#8d816b" ' + K + '/>' + D.tabuas(168, 172, 3.2), sub: T('As duas tábuas da lei'),
        titulo: nv === 0 ? T('Monte o primeiro mandamento') : T('Os dez mandamentos'),
        texto: nv === 0 ? T('Toque nas partes na ordem certa.') : T('Toque nos mandamentos na ordem em que Deus os deu.'),
        partes: nv === 0 ? [T('Não tenha'), T('outros deuses'), T('além de mim.')] : nv === 1 ? LEIS.slice(0, 5) : LEIS });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + E.montanhas(112, '#c08a64') + D.deserto(122) + E.luz(120, .24) + E.tenda(48, 150, .9) + E.tenda(276, 148, .85, '#6e5442') + g(214, 178, 1, POVO(1, 1.15, 'segura')) + g(258, 180, 1, POVO(0, 1.2, 'aponta')) + g(122, 196, 1, MOISES(1.5, 'abertos')) +
          '<g stroke="#22303c" stroke-width="1.8" stroke-linejoin="round"><path d="M176 196 v-9 h44 v9Z" fill="#3a5fb0"/><path d="M180 187 v-9 h44 v9Z" fill="#7f3f9a"/><path d="M178 178 v-8 h40 v8Z" fill="#b5352a"/><ellipse cx="220" cy="191.500" rx="3.500" ry="4.500" fill="#7f9ada"/><ellipse cx="224" cy="182.500" rx="3.500" ry="4.500" fill="#b98ad0"/><ellipse cx="218" cy="174" rx="3.200" ry="4" fill="#e08a80"/><path d="M240 197 l6 -12 h20 l6 12Z M262 197 l6 -12 h20 l6 12Z M251 185 l6 -12 h20 l6 12Z" fill="#e3b23c"/></g><path d="M20 196 L74 184 M22 189 L74 178 M28 199 L80 190" stroke="#22303c" stroke-width="8" stroke-linecap="round"/><path d="M20 196 L74 184 M22 189 L74 178 M28 199 L80 190" stroke="#b5793f" stroke-width="4.6" stroke-linecap="round"/>',
        titulo: T('O tabernáculo'), quem: T('Deus'), fala: T('Façam para mim um santuário, e eu habitarei no meio deles.'), ref: 'Êxodo 25:8-9', botao: T('Montar o tabernáculo') });
      if (!c.vivo()) return;
      await tabernaculo();
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('moises'); Progresso.lugar('Monte Sinai'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: DESERTO + E.tenda(20, 144, .6) + E.tenda(300, 142, .6, '#6e5442') + COLUNA(216, 112, .95) + SANTUARIO(210, 168, 1.1) + g(30, 190, 1, POVO(1, 1.12, 'cima')) + g(66, 194, 1, POVO(3, 1.2, 'cima')) + g(290, 194, 1, POVO(5, 1.15, 'cima')) + g(116, 197, 1, MOISES(1.5, 'cima')),
        titulo: T('Deus guiou o seu povo!'), texto: T('Deus libertou o seu povo do Egito, abriu o mar, deu comida no deserto e ensinou os seus mandamentos. Ele cuida de nós em cada passo.'),
        verso: T('O Senhor é a minha força e a minha canção; ele é a minha salvação.'), ref: 'Êxodo 15:2', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- caminhos do deserto (labirinto) ---------- */
    function deserto() {
      return new Promise((pronto) => {
        /* # pedra, . areia. Células de 60. Mara (1,7), Elim (14,3), Sinai (14,8): caminho conferido. */
        const M = [
          '################',
          '#...#......#...#',
          '#.#.#.####.#.#.#',
          '#.#...#..#...#.#',
          '#.#####.##.###.#',
          '#...#...#..#...#',
          '###.#.###.##.###',
          '#...#...#....#.#',
          '#.#####.#.##...#',
          '################'];
        const C = 60, W = M[0].length * C, H = M.length * C;
        const pedra = (cx, cy) => (M[cy] && M[cy][cx]) === '#';
        const centro = (cx, cy) => ({ x: cx * C + C / 2, y: cy * C + C / 2 + 12 });
        const r = rnd(41);
        let base = '', topo = '', luz = '', areia = '';
        M.forEach((linha, cy) => [...linha].forEach((ch, cx) => {
          const x = cx * C, y = cy * C;
          if (ch === '#') {
            base += '<rect x="' + (x - 3) + '" y="' + (y - 3) + '" width="' + (C + 6) + '" height="' + (C + 6) + '" rx="18" fill="#22303c"/>';
            topo += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" rx="16" fill="#b98f5a"/>';
            luz += '<path d="M' + (x + 10 + r() * 14).toFixed(0) + ' ' + (y + 14 + r() * 10).toFixed(0) + ' q10 -6 22 -2" stroke="#d9b47c" stroke-width="5" fill="none" stroke-linecap="round"/>' +
              '<path d="M' + (x + 14 + r() * 20).toFixed(0) + ' ' + (y + 40 + r() * 8).toFixed(0) + ' l8 4 l6 -3" stroke="#8a6a42" stroke-width="2" fill="none"/>';
          } else {
            for (let i = 0; i < 3; i++) areia += '<circle cx="' + (x + r() * C).toFixed(0) + '" cy="' + (y + r() * C).toFixed(0) + '" r="' + (1 + r() * 1.6).toFixed(1) + '" fill="#c9a876"/>';
            if (r() < .25) areia += '<path d="M' + (x + 8) + ' ' + (y + 30 + r() * 20).toFixed(0) + ' q22 -8 44 0" stroke="#e2c48c" stroke-width="2" fill="none"/>';
          }
        }));
        const MARA = centro(1, 7), ELIM = centro(14, 3), SINAI = centro(14, 8);
        const elim = [...Array(5)].map((_, i) => D.palmeira(ELIM.x - 26 + i * 13, ELIM.y - 14 + (i % 2) * 8, .42)).join('') +
          [...Array(4)].map((_, i) => '<ellipse cx="' + (ELIM.x - 18 + i * 12) + '" cy="' + (ELIM.y + 8) + '" rx="5" ry="2.6" fill="#5bb4e8" ' + k1 + '/>').join('');
        const mara = '<ellipse cx="' + MARA.x + '" cy="' + (MARA.y - 6) + '" rx="22" ry="10" fill="#7fa98a" ' + k1 + '/>';
        /* o monte Sinai: granito avermelhado, com vários picos */
        const sx = SINAI.x, sy = SINAI.y;
        const monte = '<path d="M' + (sx - 78) + ' ' + H + ' L' + (sx - 52) + ' ' + (sy - 20) + ' L' + (sx - 36) + ' ' + (sy - 34) + ' L' + (sx - 18) + ' ' + (sy - 30) + ' L' + (sx + 6) + ' ' + (sy - 74) + ' L' + (sx + 20) + ' ' + (sy - 58) + ' L' + (sx + 34) + ' ' + (sy - 66) + ' L' + (sx + 56) + ' ' + (sy - 26) + ' L' + (sx + 84) + ' ' + H + 'Z" fill="#9a6a52" ' + K + '/>' +
          '<path d="M' + (sx + 6) + ' ' + (sy - 74) + ' L' + (sx + 20) + ' ' + (sy - 58) + ' L' + (sx + 34) + ' ' + (sy - 66) + ' L' + (sx + 56) + ' ' + (sy - 26) + ' L' + (sx + 84) + ' ' + H + ' H' + (sx + 20) + ' L' + (sx + 12) + ' ' + (sy - 20) + 'Z" fill="#7d5442"/>' +
          '<path d="M' + (sx - 40) + ' ' + (sy + 10) + ' l14 -12 l10 8 M' + (sx - 6) + ' ' + (sy - 30) + ' l10 -14 l8 10 M' + (sx + 30) + ' ' + (sy + 20) + ' l12 -10" stroke="#5e3b2a" stroke-width="2" fill="none"/>';
        const fundo = '<rect width="' + W + '" height="' + H + '" fill="#ecd29a"/>' + areia + base + topo + luz + monte + mara + elim;
        const PARADAS = [
          { id: 'mara', ...MARA, fala: T('Em Mara, a água era amarga. Moisés clamou ao Senhor, jogou na água um pedaço de madeira, e a água ficou doce.'), ref: 'Êxodo 15:23-25' },
          { id: 'elim', ...ELIM, fala: T('Em Elim havia doze fontes de água e setenta palmeiras. O povo acampou ali, junto das águas.'), ref: 'Êxodo 15:27' },
          { id: 'sinai', ...SINAI, fala: T('O povo chegou ao deserto do Sinai e acampou diante do monte.'), ref: 'Êxodo 19:1-2' }
        ];
        let etapa = 0, fim = false;
        const hud = document.createElement('div'); hud.className = 'contador mu-hud';
        const atualizar = () => { hud.innerHTML = '<span>⛺ ' + c.esc(T('Paradas')) + ' <b>' + etapa + '/3</b></span>'; };
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('De dia, uma coluna de nuvem ia na frente do povo para mostrar o caminho. Siga a nuvem pelo deserto até o monte Sinai!')) + ' ' + c.biblia('Êxodo 13:21') + '</p>';
        el.appendChild(hud); atualizar();
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const marca = (p) => ({ id: 'nuvem', x: p.x, y: p.y - 8, raio: -1, svg: COLUNA(0, 0, .55) });
        const parada = (p) => ({ id: p.id, x: p.x, y: p.y, raio: 30, svg: '' });
        const bloq = (x, y) => pedra(Math.floor((x - 9) / C), Math.floor(y / C)) || pedra(Math.floor((x + 9) / C), Math.floor(y / C)) || pedra(Math.floor(x / C), Math.floor((y - 10) / C)) || pedra(Math.floor(x / C), Math.floor((y + 3) / C));
        const ini = centro(1, 1);
        maze = atual = Mundo.criar(caixa, {
          largura: W, altura: H, fundo, rotulo: T('O deserto, a caminho do Sinai'),
          jogador: { x: ini.x, y: ini.y, svg: MOISES() },
          objetos: [marca(PARADAS[0]), parada(PARADAS[0])],
          bloqueado: bloq,
          alvo: () => fim ? null : PARADAS[etapa],
          perto: (ob) => {
            if (fim || ob.id !== PARADAS[etapa].id) return;
            const p = PARADAS[etapa];
            etapa++; atualizar(); c.som('acerto');
            atual.tirar(p.id); atual.tirar('nuvem');
            if (etapa < PARADAS.length) { atual.por(marca(PARADAS[etapa])); atual.por(parada(PARADAS[etapa])); }
            else fim = true;
            atual.painel((cx) => Painel.conversa(cx, { fala: p.fala, ref: p.ref, botao: T('Continuar') })).then(() => { if (fim) { atual.parar(); pronto(); } });
          }
        });
        [0, 1, 2].forEach((i) => atual.seguir(POVO(i, .5)));
      });
    }

    /* ---------- o maná ---------- */
    function mana() {
      return new Promise((pronto) => {
        const META = [12, 18, 24][nv];
        el.innerHTML = '';
        const tendas = [20, 64, 108, 212, 256, 300].map((x, i) => D.tenda(x, 120 + (i % 2) * 4, .55, ['#7a5a3a', '#8a6a4a', '#a0702c'][i % 3])).join('');
        const fundo = D.ceu('dawn') + D.morros(112, '#d9b77a', '#c9a066') + tendas + '<path d="M0 124 Q160 116 320 126 V200 H0Z" fill="#ecd29a"/>' +
          ((r) => [...Array(30)].map(() => '<circle cx="' + (r() * 320).toFixed(0) + '" cy="' + (132 + r() * 66).toFixed(0) + '" r="' + (1 + r() * 1.2).toFixed(1) + '" fill="#fffdf4" opacity=".9"/>').join(''))(rnd(53));
        const cesto = D.cesto(160, 188, .9, false);
        atual = Arcade.criar(el, {
          rotulo: T('O acampamento no deserto, de manhã'), fundo,
          jogador: { svg: cesto, y: 174, larg: 46, alt: 24 },
          tempo: nv === 0 ? 0 : 40, vidas: nv === 0 ? 0 : 3,
          acabou: nv === 0 ? (e) => e.pontos >= META : null,
          dica: T('Mova o cesto (arraste, toque ou use as setas) e recolha o maná. Não pegue o maná guardado do dia anterior!'),
          intervalo: (t) => Math.max(.4, .9 - t / 70),
          nasce: () => {
            const x = 16 + Math.random() * 288, vy = (40 + Math.random() * 30) * [.8, 1, 1.2][nv];
            if (nv > 0 && Math.random() < .18) return { svg: BICHADO, x, y: -12, vy, r: 10, bom: false, aviso: T('Este maná foi guardado para o outro dia: deu bichos e cheirou mal!') };
            if (Math.random() < .1) { const esq = Math.random() < .5; return { svg: CODORNIZ, x: esq ? -14 : 334, y: 70 + Math.random() * 50, vx: (esq ? 1 : -1) * 60, vy: 18, r: 12, pontos: 2, rotulo: T('Codorniz') }; }
            return { svg: MANA, x, y: -12, vy, vx: (Math.random() - .5) * 10, r: 10, pontos: 1, gira: (Math.random() - .5) * 120 };
          },
          aoPegar: (it, e) => { if (e.pontos >= META && !e.avisou) { e.avisou = 1; atual.mostrar(T('Cada um recolheu o quanto precisava. Deus deu pão do céu!')); } },
          aoFim: (e) => { erros += e.errados; setTimeout(pronto, 400); }
        });
      });
    }

    /* ---------- o tabernáculo ---------- */
    function tabernaculo() {
      return new Promise((pronto) => {
        const cerca = '<path d="M4 120 H136" stroke="#fffaf0" stroke-width="30"/>' + [4, 26, 48, 70, 92, 114, 136].map((x) => '<path d="M' + x + ' 104 V150" stroke="#8a6a42" stroke-width="3"/><circle cx="' + x + '" cy="104" r="2.4" fill="#c7ced6" stroke="#22303c" stroke-width="1"/>').join('') +
          '<path d="M4 105 H136 M4 135 H136" stroke="#22303c" stroke-width="1.4"/>';
        const tenda = '<path d="M144 76 L230 50 L316 76 V150 H144Z" fill="#6e4a3a" ' + K + '/><rect x="150" y="80" width="160" height="70" fill="#3b3150"/>' +
          [158, 182, 206, 230, 254].map((x) => '<path d="M' + x + ' 80 V150" stroke="#c9a24a" stroke-width="2" opacity=".5"/>').join('') +
          '<rect x="264" y="80" width="5" height="70" fill="#3a5fb0"/><rect x="269" y="80" width="5" height="70" fill="#7f3f9a"/><rect x="274" y="80" width="4" height="70" fill="#b5352a"/>' +
          '<path d="M144 76 L230 50 L316 76" fill="none" stroke="#a0806a" stroke-width="4"/>';
        const cena = D.ceu('day') + COLUNA(230, 46, .35) + D.deserto(150) + cerca + tenda + '<path d="M0 150 H320" stroke="#22303c" stroke-width="2"/>';
        const PECAS = [
          { id: 'arca', nome: T('A arca da aliança'), svg: ARCA(292, 148), x: 292, y: 136, r: 18, txt: T('A arca ficou no Lugar Santíssimo, atrás do véu, com as tábuas da lei dentro dela.') },
          { id: 'mesa', nome: T('A mesa dos pães'), svg: MESA(170, 148), x: 170, y: 134, r: 18, txt: T('Sobre a mesa ficavam os pães da Presença, sempre diante do Senhor.') },
          { id: 'candelabro', nome: T('O candelabro de ouro'), svg: CANDELABRO(208, 148), x: 208, y: 128, r: 18, txt: T('O candelabro tinha sete lâmpadas para iluminar o Lugar Santo.') },
          { id: 'incenso', nome: T('O altar do incenso'), svg: INCENSO(246, 148), x: 246, y: 134, r: 18, txt: T('No altar de ouro, diante do véu, queimava-se incenso de manhã e à tarde.') },
          { id: 'altar', nome: T('O altar de bronze'), svg: ALTAR(40, 186), x: 40, y: 172, r: 18, txt: T('No pátio ficava o altar de bronze, para as ofertas.') },
          { id: 'bacia', nome: T('A bacia de bronze'), svg: BACIA(100, 186), x: 100, y: 176, r: 18, txt: T('Os sacerdotes lavavam as mãos e os pés na bacia antes de servir.') }
        ];
        const pecas = nv === 0 ? PECAS.filter((p) => p.id !== 'incenso' && p.id !== 'bacia') : PECAS;
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Coloque cada peça no seu lugar, como Deus mostrou a Moisés.')) + ' ' + c.biblia('Êxodo 40:17-33') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Construir.criar(caixa, {
          titulo: T('O tabernáculo'), cena, pecas, emOrdem: nv > 0,
          pedido: (i) => T('Agora: {p}', { p: pecas[i].nome }),
          dica: T('Dentro da tenda ficam a arca, a mesa, o candelabro e o altar do incenso. No pátio, o altar e a bacia de bronze.'),
          aoEncaixar: (p) => p.txt,
          aoFim: (e) => {
            erros += Math.min(3, e.erros);
            setTimeout(() => Painel.conversa(el, { arte: cena + pecas.map((p) => p.svg).join('') + COLUNA(230, 70, .6), fala: T('Então a nuvem cobriu a tenda, e a glória do Senhor encheu o tabernáculo.'), ref: 'Êxodo 40:34', botao: T('Continuar') }).then(pronto), 600);
          }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); if (maze && maze !== atual) maze.parar(); } };
})());
