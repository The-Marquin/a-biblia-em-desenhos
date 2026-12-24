/* A aventura de Jonas (Jonas 1–4). Grande aventura em etapas:
   1. Jonas foge para Társis pelo porto de Jope (1:3). 2. A tempestade (motor arcade, andando pelo convés nas 4 direções):
   ajude os marinheiros a jogar a carga ao mar (1:5) e fuja das ondas. 3. O grande peixe (1:17): monte a oração de Jonas (2:2).
   4. Nínive (motor mundo): leve a mensagem ao povo e ao rei, que se vestem de pano de saco (3:4-8). 5. A planta, o verme e a
   lição: Deus ama até os inimigos (4:6-11). Navio mercante com vela quadrada e ânforas; Nínive com muralha, casas de tijolo e o rio Tigre. */
Jogos.registrar('jonas', (() => {
  const D = window.D, E = window.EPOCA, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const JONAS = (s, a, f) => D.P(0, 0, { c: '#6c8fb3', b: '#5a3a1a', k: 1, h: 1, a: a || 'baixo', s: s || .55, f }) +
    '<g transform="scale(' + (f ? -1 : 1) * (s || .55) + ' ' + (s || .55) + ')"><path d="M-7 -42 Q-7.5 -34 0 -32.5 Q7.5 -34 7 -42 Q4 -39.5 0 -40 Q-4 -39.5 -7 -42Z" fill="#4a3020" stroke="#22303c" stroke-width="1.2"/></g>';
  /* navio mercante: casco curvo, vela quadrada, remo de leme e ânforas */
  const NAVIO = (x, y, s, inclina, gente) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(' + (inclina || 0) + ')">' +
    '<path d="M0 -104 V-14" stroke="#6b4423" stroke-width="4"/><path d="M-34 -96 H34" stroke="#6b4423" stroke-width="3"/>' +
    '<path d="M-32 -94 Q0 -86 32 -94 L30 -40 Q0 -34 -30 -40Z" fill="#efe3c8" ' + K + '/><path d="M-31 -78 Q0 -71 31 -78 M-30 -60 Q0 -53 30 -60" stroke="#c9a46a" stroke-width="3" fill="none"/><path d="M-32 -94 L-60 -28 M32 -94 L58 -28" stroke="#22303c" stroke-width="1.2"/>' + (gente || '') +
    '<path d="M-74 -26 Q-60 4 0 6 Q60 4 72 -26 L80 -40 Q74 -28 60 -26 H-62 Q-76 -28 -84 -42Z" fill="#8a5a32" ' + K + '/>' +
    '<path d="M-70 -18 Q0 -8 68 -18 M-62 -8 Q0 0 60 -8" stroke="#5e3b1d" stroke-width="1.8" fill="none"/>' +
    (gente ? [] : [-40, -28, 30, 42]).map((a) => '<path d="M' + a + ' -26 q-4 -6 0 -14 h4 q4 8 0 14Z" fill="#c9774a" stroke="#22303c" stroke-width="1.4"/>').join('') +
    '<path d="M62 -26 L76 14" stroke="#6b4423" stroke-width="3.5" stroke-linecap="round"/><path d="M72 4 l8 12 -6 2Z" fill="#8a5a32" stroke="#22303c" stroke-width="1.4"/></g>';
  /* o grande peixe (Jonas 1:17: um grande peixe), olhando para a direita */
  const PEIXAO = (x, y, s, boca) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-120 0 L-150 -34 L-146 0 L-150 34Z" fill="#4f6f80" ' + K + '/>' +
    '<path d="M-124 0 C-100 -50 40 -64 96 -18 Q110 -6 112 0 Q110 6 96 18 C40 64 -100 50 -124 0Z" fill="#5f8496" ' + K + '/>' +
    '<path d="M-110 6 C-60 40 40 44 96 16 Q60 34 -20 36 Q-80 30 -110 6Z" fill="#c7d6de" opacity=".8"/>' +
    [...Array(7)].map((_, i) => '<path d="M' + (-80 + i * 22) + ' -24 q8 8 0 16" stroke="#46677a" stroke-width="1.6" fill="none"/>').join('') +
    '<path d="M-10 -44 Q10 -70 30 -46Z" fill="#4f6f80" ' + K + ' stroke-width="2"/><path d="M0 26 Q14 46 30 28Z" fill="#4f6f80" ' + K + ' stroke-width="2"/>' +
    (boca ? '<path d="M114 -10 Q92 -16 66 -6 Q60 4 70 14 Q92 20 108 12 Q96 2 114 -10Z" fill="#7a2f2a" ' + K + ' stroke-width="2"/><path d="M72 10 Q86 4 98 12" stroke="#c9626a" stroke-width="5" fill="none" stroke-linecap="round"/>' : '<path d="M112 0 Q100 4 86 6" stroke="#22303c" stroke-width="2.5" fill="none"/>') +
    '<circle cx="68" cy="-22" r="6.500" fill="#fff" stroke="#22303c" stroke-width="2"/><circle cx="69.500" cy="-22" r="3.400" fill="#22303c"/><circle cx="71" cy="-23.500" r="1.100" fill="#fff"/><path d="M42 -30 Q52 0 42 26" stroke="#46677a" stroke-width="2" fill="none"/></g>';
  const CHUVA = (seed) => { const r = rnd(seed); let s = '<g class="jg-chuva" stroke="#cfe4f5" stroke-width="1.4" stroke-linecap="round" opacity=".7">'; for (let i = 0; i < 60; i++) s += '<path d="M' + (r() * 340 - 10).toFixed(0) + ' ' + (r() * 220 - 20).toFixed(0) + ' l-4 12"/>'; return s + '</g>'; };
  const ONDAS = (y, cor) => '<g class="jg-onda">' + [0, 1, 2].map((i) => '<path d="M-20 ' + (y + i * 18) + ' q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="' + cor + '" stroke-width="2.5" opacity=".6"/>').join('') + '</g>';
  const ANFORA = '<path d="M-5 -12 h10 v3 q7 4 6 12 q-1 9 -11 12 q-10 -3 -11 -12 q-1 -8 6 -12Z" fill="#c9774a" ' + K + ' stroke-width="1.8"/><path d="M-5 -9 q-6 0 -6 5 M5 -9 q6 0 6 5" stroke="#22303c" stroke-width="1.5" fill="none"/>';
  const SACO = '<path d="M-9 10 Q-12 -4 -5 -9 L-3 -13 H3 L5 -9 Q12 -4 9 10Z" fill="#c9b07a" ' + K + ' stroke-width="1.8"/><path d="M-4 -10 H4" stroke="#6b4423" stroke-width="2"/>';
  const CAIXA = '<rect x="-10" y="-9" width="20" height="18" fill="#a87444" ' + K + ' stroke-width="1.8"/><path d="M-10 0 H10 M-3 -9 V9" stroke="#6e4524" stroke-width="1.4"/>';
  const ONDA = '<path d="M-18 8 Q-14 -14 4 -14 Q16 -14 18 -2 Q10 -8 4 -2 Q12 2 14 8Z" fill="#3f86c0" ' + K + ' stroke-width="1.8"/><path d="M-10 2 q4 -8 12 -8" stroke="#d8eefa" stroke-width="2" fill="none"/>';
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const MARUJO = (i, s, a, f) => D.P(0, 0, { c: ['#a8683a', '#5a7a5a', '#8a5a7a', '#7a5a3a'][i % 4], b: '#e6d3a4', k: 1 + i % 2, d: i % 2 === 0, h: i % 3, u: i % 3 === 1 ? '#efe3c8' : 0, a: a || 'baixo', s, f });
    /* o porto de Jope: cidade na colina, cais de pedra e o navio que ia para Társis */
    const JOPE = D.ceu('day') + D.nuvem(150, 30, .8) + '<path d="M-10 128 V92 Q40 64 104 100 Q124 112 128 128Z" fill="#c9b27a" ' + K + '/>' + g(4, 98, .78, E.vila(0, 6, 1)) + D.mar(116, '#2f86c6') + NAVIO(222, 146, 1.18, 0) +
      '<path d="M0 142 H176 V200 H0Z" fill="#b7ab98" ' + K + '/><path d="M0 158 H176 M0 176 H176 M34 142 V158 M84 142 V158 M136 142 V158 M58 158 V176 M112 158 V176 M22 176 V200 M88 176 V200 M148 176 V200" stroke="#8d816b" stroke-width="1.8"/>';
    /* Nínive vista de fora: muralha de tijolo com ameias em degraus, torres e o portão de tijolos azuis */
    const TORRE = (x, h) => '<path d="M' + x + ' 0 V' + -h + ' h-3 v-7 h6 v-5 h6 v-5 h8 v5 h6 v5 h6 v7 h-3 V0Z" fill="#dcb87a" ' + K + '/><rect x="' + (x + 9) + '" y="' + (-h + 12) + '" width="6" height="11" fill="#4e3423"/>';
    const CIDADE = (x, y, s) => g(x, y, s, '<path d="M-40 -44 h80 v-16 h-14 v-14 h-14 v-12 h-24 v12 h-14 v14 h-14Z" fill="#e0c08a" ' + K + '/><path d="M-120 0 V-44 h10 v-6 h8 v6 h10 v-6 h8 v6 h10 v-6 h8 v6 H66 v-6 h8 v6 h10 v-6 h8 v6 h10 v-6 h8 v6 h10 V0Z" fill="#cfa868" ' + K + '/><path d="M-120 -30 H120 M-120 -16 H120" stroke="#a8864c" stroke-width="1.6"/>' +
      TORRE(-112, 52) + TORRE(-62, 52) + TORRE(38, 52) + TORRE(88, 52) + '<path d="M-26 0 V-54 H26 V0Z" fill="#3f78b0" ' + K + '/><path d="M-22 -48 H22" stroke="#e3b23c" stroke-width="3" stroke-dasharray="5 4"/><path d="M-14 0 V-24 Q0 -42 14 -24 V0Z" fill="#4e3423" ' + K + '/>');
    const SACO_REI = (s, a, f) => D.P(0, 0, { c: '#7d6a55', b: '#5a4a3a', k: 2, d: true, a: a || 'baixo', s, f });
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('sunset') + D.morros(126, '#b8a678', '#9e8c62') + E.vila(204, 128, .9) + D.chao(150, '#c9b27a') + D.palmeira(36, 160, .9) + E.luz(130, .3) + E.ajoelhado(130, 194, 1.6, '#6c8fb3', JONAS(1, 'ora')),
        titulo: T('A aventura de Jonas'), quem: T('Deus'), fala: T('Vá depressa à grande cidade de Nínive e anuncie a minha mensagem, pois a maldade dela chegou até mim.'), ref: 'Jonas 1:2', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: JOPE + g(30, 180, 1, MARUJO(0, 1.15, 'segura')) + E.jarro(30, 160, .8) + E.jarro(58, 192, .9) + E.jarro(76, 197, .9, '#b5663c') + g(116, 196, 1, D.P(0, 0, { c: '#6c8fb3', b: '#5a3a1a', k: 1, h: 1, d: true, g: '#b98f5a', s: 1.45, a: 'aponta' })),
        titulo: T('Jonas fugiu'), fala: T('Mas Jonas fugiu para o outro lado: desceu a Jope, pagou a passagem e embarcou num navio para Társis.'), ref: 'Jonas 1:3', botao: T('Embarcar') });
      if (!c.vivo()) return;
      await tempestade();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('storm') + D.nuvemEscura(10, 40, 1.4) + D.nuvemEscura(214, 34, 1.6) + '<path d="M250 44 l-14 24 h11 l-9 24" stroke="#ffe08a" stroke-width="3.4" fill="none"/>' + CHUVA(4) + D.mar(124, '#2c5f8f') + '<g class="jg-boia">' + NAVIO(150, 156, 1.35, -5, g(-42, -14, 1, MARUJO(1, .82, 'aponta')) + g(26, -14, 1, MARUJO(0, .82, 'cima')) + g(-12, -16, 1, JONAS(.92, 'abertos')) + g(50, -14, 1, MARUJO(2, .78, 'ora'))) + '</g><path d="M-10 170 q24 -22 52 -4 t56 0 t56 0 t56 0 t56 0 t60 0 V200 H-10Z" fill="#24527e" ' + K + '/><path d="M10 170 q14 -10 28 -2 M122 168 q14 -10 28 -2 M234 168 q14 -10 28 -2" stroke="#d8eefa" stroke-width="3" fill="none" stroke-linecap="round"/>' + CHUVA(21),
        titulo: T('Joguem-me ao mar'), quem: T('Jonas'), fala: T('Peguem-me e joguem-me ao mar, e ele se acalmará. Sei que é por minha causa que veio esta grande tempestade.'), ref: 'Jonas 1:12', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + '<rect y="46" width="320" height="154" fill="#2f86c6"/><rect y="92" width="320" height="108" fill="#2872b0"/><rect y="142" width="320" height="58" fill="#1f5c94"/>' + ONDAS(50, '#bfe0f5').replace(/opacity=".6"/g, 'opacity=".45"') + NAVIO(258, 50, .42) +
          '<path d="M0 200 Q40 178 90 190 T200 188 T320 184 V200Z" fill="#c9b27a" ' + K + '/><g class="an-vento"><path d="M24 194 q-10 -16 0 -30 q10 -14 0 -28 M38 194 q8 -14 0 -26 q-8 -12 2 -24 M296 188 q-9 -14 0 -26 q9 -12 0 -24" stroke="#4f9a5a" stroke-width="4.6" fill="none" stroke-linecap="round"/></g>' +
          PEIXAO(122, 128, .92, true) + '<g transform="translate(262 150) rotate(-24)">' + JONAS(1.05, 'cima') + '</g>' + [[238, 92, 4], [250, 78, 3], [286, 84, 4.5], [278, 68, 2.6], [228, 74, 2.4]].map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#d8eefa" opacity=".8" stroke="#fff" stroke-width="1"/>').join(''),
        titulo: T('O grande peixe'), fala: T('O mar se acalmou. E o Senhor fez que um grande peixe engolisse Jonas. Ele ficou dentro do peixe três dias e três noites.'), ref: 'Jonas 1:17', botao: T('Continuar') });
      if (!c.vivo()) return;
      const DENTRO = '<rect width="320" height="200" fill="#2c1c26"/>' + [[150, 118, '#4a2c38'], [122, 96, '#5e3a46'], [92, 74, '#734a56'], [60, 50, '#87606a']].map(([a, b, c]) => '<ellipse cx="160" cy="104" rx="' + a + '" ry="' + b + '" fill="' + c + '"/>').join('') +
        [0, 1, 2, 3].map((i) => '<path d="M' + (34 + i * 20) + ' ' + (186 - i * 6) + ' Q' + (6 + i * 26) + ' ' + (60 + i * 10) + ' ' + (150 - 4 * i) + ' ' + (8 + i * 14) + ' M' + (286 - i * 20) + ' ' + (186 - i * 6) + ' Q' + (314 - i * 26) + ' ' + (60 + i * 10) + ' ' + (170 + 4 * i) + ' ' + (8 + i * 14) + '" stroke="#e8c9c4" stroke-width="' + (8 - i * 1.4) + '" fill="none" stroke-linecap="round" opacity="' + (.75 - i * .13) + '"/>').join('') +
        '<path d="M0 164 Q160 146 320 164 V200 H0Z" fill="#3f7490" ' + K + '/><path d="M30 174 q14 -5 28 0 M250 176 q14 -5 28 0 M80 190 q14 -5 28 0 M214 192 q14 -5 28 0" stroke="#bfe0f5" stroke-width="2" fill="none"/>' + E.luz(160, .16) + D.peixe(62, 178, .7) + D.peixe(268, 186, .6, '#ffd54a', true) +
        E.ajoelhado(160, 188, 1.6, '#6c8fb3', JONAS(1, 'ora')) + '<path d="M138 116 q-10 10 -2 22 q7 12 -3 24 M182 112 q11 9 4 20" stroke="#4f8a4a" stroke-width="4" fill="none" stroke-linecap="round"/>';
      erros += await Painel.montar(el, { arte: DENTRO, sub: T('Dentro do grande peixe'), titulo: T('Monte a oração de Jonas'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Na minha angústia'), T('clamei ao Senhor,'), T('e ele me respondeu.')] : [T('Na minha angústia'), T('clamei ao Senhor,'), T('e ele me respondeu.'), T('A salvação'), T('vem do Senhor!')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.sol(280, 34, 14) + D.nuvem(40, 32, .9) + D.mar(100, '#2f86c6') + PEIXAO(98, 124, .72, true) + '<path d="M0 150 Q60 138 128 150 Q200 164 320 128 V200 H0Z" fill="#e2c78c" ' + K + '/><path d="M4 146 Q60 134 128 146 Q190 158 230 148" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>' + D.palmeira(292, 146, 1) + '<path d="M92 176 q4 -7 9 0 q-4 5 -9 0Z M136 188 l3 -6 3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4Z" fill="#f0a08a" stroke="#22303c" stroke-width="1.4"/>' + g(212, 194, 1, JONAS(1.5, 'cima')),
        titulo: T('Em terra firme'), fala: T('O Senhor deu ordem ao peixe, e ele vomitou Jonas em terra firme. Deus falou de novo: "Vá a Nínive". Desta vez, Jonas obedeceu.'), ref: 'Jonas 3:3', botao: T('Ir a Nínive') });
      if (!c.vivo()) return;
      await ninive();
      if (!c.vivo()) return;
      /* a cabana de ramos ao leste da cidade (4:5), a planta de folhas largas e o verme */
      const FOLHA = (x, y, s, r) => '<path transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + s + ')" d="M0 0 q-14 -4 -15 -15 q5 1 8 -3 q3 -7 7 -9 q4 2 7 9 q3 4 8 3 q-1 11 -15 15Z M0 0 V-20" fill="#6aa84f" stroke="#22303c" stroke-width="1.6"/>';
      const PLANTA = D.ceu('day') + D.sol(40, 36, 17) + '<path d="M0 120 Q160 108 320 116 V200 H0Z" fill="#dcc083"/>' + CIDADE(238, 128, .62) + '<path d="M0 152 Q90 136 200 152 T320 160 V200 H0Z" fill="#cbb072" ' + K + '/>' +
        '<path d="M44 190 V104 M150 190 V100 M34 106 L160 98" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M44 190 V104 M150 190 V100 M34 106 L160 98" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M158 192 Q168 150 154 122 Q140 92 90 96 Q60 98 40 112" stroke="#22303c" stroke-width="6" fill="none"/><path d="M158 192 Q168 150 154 122 Q140 92 90 96 Q60 98 40 112" stroke="#5c8a3a" stroke-width="3.6" fill="none"/>' +
        [[38, 118, 1.1, -20], [58, 108, 1.2, 8], [80, 104, 1.25, -8], [102, 103, 1.3, 6], [124, 105, 1.2, -6], [146, 112, 1.15, 14], [164, 142, .9, 70], [158, 166, .8, -60]].map((f) => FOLHA(...f)).join('') +
        E.sentado(98, 192, 1.4, '#6c8fb3', JONAS(1, 'baixo')) + '<path d="M170 188 q4 -7 8 0 t8 0 t8 0" stroke="#22303c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M170 188 q4 -7 8 0 t8 0 t8 0" stroke="#d98a9a" stroke-width="4.4" fill="none" stroke-linecap="round"/><circle cx="195" cy="187" r="1" fill="#22303c"/>';
      await Painel.conversa(el, { arte: PLANTA, titulo: T('A planta e o verme'), fala: T('Jonas ficou irritado porque Deus perdoou Nínive. Deus fez crescer uma planta para lhe dar sombra; depois, um verme a secou.'), ref: 'Jonas 4:6-7', botao: T('Continuar') });
      if (!c.vivo()) return;
      const ops = [T('Porque Deus é misericordioso e ama todas as pessoas, até os inimigos.'), T('Porque Jonas pediu a Deus.'), T('Porque o povo de Nínive sempre foi bom.')];
      erros += await Painel.escolha(el, { arte: PLANTA, sub: T('Para pensar'), pergunta: T('Por que Deus perdoou Nínive?'),
        opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, embaralhar: true, ref: 'Jonas 4:11',
        explica: T('Deus perguntou a Jonas: "Não deveria eu ter pena desta grande cidade?" Ele quer que todos se arrependam e vivam.') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('jonas'); Progresso.lugar('Nínive'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('day') + D.raios(160, 90, '#fff6c8', .35) + D.nuvem(28, 30, .8) + D.nuvem(244, 26, .8) + '<path d="M0 132 Q160 122 320 132 V200 H0Z" fill="#dcc083"/>' + CIDADE(160, 144, 1.1) + g(40, 184, 1, MARUJO(1, 1.15, 'cima')) + g(80, 192, 1, SACO_REI(1.25, 'cima')) + g(236, 192, 1, D.P(0, 0, { c: '#c57b8f', m: 1, v: '#efe3c8', k: 1, a: 'cima', s: 1.2 })) + g(278, 184, 1, MARUJO(2, 1.15, 'cima')) + g(262, 197, 1, MARUJO(3, .8, 'abertos')) + g(158, 197, 1, JONAS(1.5, 'abertos')),
        titulo: T('Deus é misericordioso!'), texto: T('Jonas aprendeu que não dá para fugir de Deus, e que Deus ama todas as pessoas e dá uma nova chance a quem se arrepende.'),
        verso: T('Tu és Deus misericordioso e compassivo, muito paciente e cheio de amor.'), ref: 'Jonas 4:2', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- 2. a tempestade: jogar a carga ao mar ---------- */
    function tempestade() {
      return new Promise((pronto) => {
        const META = [10, 15, 22][nv];
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Os marinheiros ficaram com medo e jogaram a carga ao mar para deixar o navio mais leve. Pegue a carga que rola pelo convés!')) + ' ' + c.biblia('Jonas 1:5') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const fundo = D.ceu('storm') + CHUVA(8) + '<rect y="96" width="320" height="104" fill="#2c5f8f"/>' + ONDAS(100, '#9cc3e0') +
          '<path d="M-10 118 H330 L320 200 H0Z" fill="#a87444" stroke="#22303c" stroke-width="2.5"/>' + [130, 146, 162, 178, 194].map((y) => '<path d="M0 ' + y + ' H320" stroke="#7d522c" stroke-width="1.4"/>').join('') +
          '<path d="M160 0 V118" stroke="#6b4423" stroke-width="6"/><path d="M110 18 Q160 30 210 18 L206 70 Q160 80 114 70Z" fill="#efe3c8" opacity=".85" ' + K + '/>' + CHUVA(13);
        atual = Arcade.criar(caixa, {
          rotulo: T('O convés do navio na tempestade'), fundo,
          jogador: { svg: '<g transform="translate(160 182)">' + D.P(0, 0, { c: '#7a5a3a', b: '#5e3b1d', k: 2, d: true, a: 'abertos', s: .62 }) + '</g>', y: 166, larg: 30, alt: 34, cima: 130, baixo: 178 },
          tempo: nv === 0 ? 0 : [0, 35, 40][nv], vidas: nv === 0 ? 0 : 3,
          acabou: (e) => e.pegos >= META,
          dica: T('Ande pelo convés (setas, W A S D, toque ou botões) e pegue a carga. Fuja das ondas!'),
          intervalo: (t) => Math.max(.45, 1.1 - t / 60),
          nasce: () => {
            if (nv > 0 && Math.random() < .3) { const esq = Math.random() < .5; return { svg: ONDA, x: esq ? -20 : 340, y: 132 + Math.random() * 44, vx: (esq ? 1 : -1) * (70 + Math.random() * 40), r: 13, bom: false, aviso: T('Uma onda! O navio quase se partiu.') }; }
            const esq = Math.random() < .5;
            return { svg: [ANFORA, SACO, CAIXA][(Math.random() * 3) | 0], x: esq ? -16 : 336, y: 130 + Math.random() * 46, vx: (esq ? 1 : -1) * (40 + Math.random() * 40), vy: (Math.random() - .5) * 20, r: 11, gira: (esq ? 1 : -1) * 90, pontos: 1 };
          },
          aoFim: (e) => { erros += e.errados; setTimeout(pronto, 300); }
        });
      });
    }

    /* ---------- 4. Nínive: levar a mensagem ---------- */
    function ninive() {
      return new Promise((pronto) => {
        const W = 960, H = 600, RIO = 70;
        const r = rnd(17);
        let casas = ''; const PREDIOS = [];
        [150, 276, 396, 508].forEach((base, l) => { for (let i = 0; i < 7; i++) {
          const w = 58 + r() * 22, h = 34 + r() * 18, x = 96 + i * 122 + r() * 14;
          if (l === 0 && x < 640 && x + w > 400) continue;
          PREDIOS.push([x, base, w, h]);
          casas += '<ellipse cx="' + (x + w / 2) + '" cy="' + (base + 1) + '" rx="' + (w / 2 + 8) + '" ry="5" opacity=".12"/>' + E.casa(x, base, w, h, ['#d3b076', '#e0c48a', '#c9a266'][(i + l) % 3], (i + l) % 3 === 0 ? ['#a8483a', '#4f7a9a', '#c98a3a', '#6b8a5a'][(i + l) % 4] : '');
        } });
        const muro = (x) => '<path d="M' + x + ' 44 V10 h8 v-6 h10 v6 h10 v-6 h10 v6 h8 V44Z" fill="#d9b87a" ' + K + '/><rect x="' + (x + 19) + '" y="20" width="8" height="13" fill="#4e3423"/>';
        const fundo = '<rect width="' + W + '" height="' + H + '" fill="#e2c995"/>' +
          [[86, 160, 850, 58], [86, 286, 850, 54], [86, 406, 850, 52], [86, 518, 850, 70], [496, 150, 48, 440]].map(([x, y, w, h]) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#ecd9ae"/>').join('') +
          [...Array(46)].map(() => '<ellipse cx="' + (90 + r() * 850).toFixed(0) + '" cy="' + (60 + r() * 530).toFixed(0) + '" rx="3" ry="1.700" fill="#c9ab70"/>').join('') +
          '<path d="M0 0 H' + RIO + ' V' + H + ' H0Z" fill="#4f9bd0"/><path d="M' + RIO + ' 0 V' + H + '" ' + K + '/><path d="M20 40 q10 -4 20 0 M30 300 q10 -4 20 0 M16 500 q10 -4 20 0 M26 170 q10 -4 20 0" stroke="#d8eefa" stroke-width="2" fill="none"/>' + [60, 150, 240, 330, 420, 520].map((y) => E.papiro(RIO - 2, y, .6)).join('') +
          '<path d="M' + RIO + ' 14 H' + W + ' V40 H' + RIO + 'Z" fill="#cfa868" ' + K + '/><path d="M' + RIO + ' 27 H' + W + '" stroke="#a8864c" stroke-width="1.600"/>' + [90, 250, 640, 780, 900].map(muro).join('') + '<path d="M' + (W - 8) + ' 40 V' + H + ' M' + RIO + ' ' + (H - 5) + ' H480 M560 ' + (H - 5) + ' H' + W + '" stroke="#22303c" stroke-width="13"/><path d="M' + (W - 8) + ' 40 V' + H + ' M' + RIO + ' ' + (H - 5) + ' H480 M560 ' + (H - 5) + ' H' + W + '" stroke="#cfa868" stroke-width="9"/>' +
          g(520, 140, 1, '<path d="M-104 0 V-30 H104 V0Z" fill="#cfa868" ' + K + '/><path d="M-78 -30 V-58 H78 V-30Z" fill="#dcb87a" ' + K + '/><path d="M-52 -58 V-84 H52 V-58Z" fill="#e7cc90" ' + K + '/><path d="M-24 -84 V-108 H24 V-84Z" fill="#3f78b0" ' + K + '/><path d="M-104 -20 H104 M-78 -48 H78 M-52 -74 H52" stroke="#a8864c" stroke-width="1.6"/><path d="M-20 0 L-12 -84 H12 L20 0Z" fill="#f0dcae" ' + K + '/><path d="M-19 -10 H19 M-18 -20 H18 M-17 -30 H17 M-16 -40 H16 M-15 -50 H15 M-14 -60 H14 M-13 -70 H13" stroke="#b8965c" stroke-width="1.6"/>' + D.palmeira(-90, -30, .5) + D.palmeira(86, -30, .5)) +
          casas + D.palmeira(486, 214, .7) + D.palmeira(560, 214, .7) + D.palmeira(486, 338, .7) + D.palmeira(560, 460, .7) + E.jarro(214, 292, .6) + E.jarro(226, 294, .6, '#b5663c') + E.camelo(720, 330, .5, false) + D.jumento(360, 450, .5);
        /* ninguém atravessa as casas: anda-se pelas ruas */
        const naCasa = (x, y) => PREDIOS.some(([a, b, w, h]) => x > a - 5 && x < a + w + 5 && y > b - h - 2 && y < b + 3) || (Math.abs(x - 520) < 108 && y < 143) || y < 48;
        const LUGAR = [[230, 196], [390, 316], [720, 196], [850, 436], [270, 434], [620, 316], [760, 556], [170, 552]];
        const n = nv === 0 ? 4 : 8;
        const cores = ['#e8503a', '#3aa6dd', '#7cc36b', '#d9a441', '#c57b8f', '#8b5aa8', '#6c8fb3', '#f08a3a'];
        const pessoa = (i, saco) => D.P(0, 0, saco ? { c: '#7d6a55', b: '#5a4a3a', k: i % 4, s: .5, a: 'ora' } : { c: cores[i], k: i % 4, s: .5, v: i % 2 ? '#efe3c8' : undefined }) +
          (saco ? '<ellipse cx="0" cy="1" rx="12" ry="3" fill="#8a8680" opacity=".7"/>' : '');
        const objs = LUGAR.slice(0, n).map(([x, y], i) => ({ id: 'p' + i, x, y, raio: 26, svg: '<g transform="translate(-8 0)">' + pessoa(i) + '</g><g transform="translate(9 2)">' + pessoa((i + 3) % 8) + '</g>' }));
        objs.push({ id: 'rei', x: 520, y: 160, raio: 30, svg: D.P(0, 0, { c: '#8b2a5a', b: '#d9b13b', k: 2, s: .55 }) + '<path d="M-6 -33 l2 -5 2 3 2 -4 2 4 2 -3 2 5Z" fill="#ffc83a" stroke="#22303c" stroke-width="1" transform="scale(.55) translate(0 -2)"/>' });
        const falou = {}; let primeira = true, fim = false;
        const hud = document.createElement('div'); hud.className = 'contador mu-hud';
        const atualizar = () => { const k = Object.keys(falou).length; hud.innerHTML = '<span>📣 ' + c.esc(T('Pessoas avisadas')) + ' <b>' + Math.min(k, n + 1) + '/' + (n + 1) + '</b></span>'; };
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Ande pela grande cidade e leve a mensagem de Deus ao povo e ao rei.')) + ' ' + c.biblia('Jonas 3:4') + '</p>';
        el.appendChild(hud); atualizar();
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const faltam = () => objs.filter((o) => !falou[o.id]);
        atual = Mundo.criar(caixa, {
          largura: W, altura: H, fundo, rotulo: T('A grande cidade de Nínive'),
          jogador: { x: 520, y: 560, svg: JONAS() },
          objetos: objs,
          bloqueado: (x, y) => x < RIO + 14 || naCasa(x, y),
          alvo: () => { const f = faltam(); if (!f.length) return null; const j = atual ? atual.jogador : { x: 0, y: 0 }; return f.reduce((a, b) => Math.hypot(a.x - j.x, a.y - j.y) < Math.hypot(b.x - j.x, b.y - j.y) ? a : b); },
          perto: (ob) => {
            if (fim || falou[ob.id]) return;
            falou[ob.id] = 1; atualizar(); c.som('pessoa');
            const i = +ob.id.slice(1);
            const depois = () => {
              if (ob.id === 'rei') atual.tirar('rei'), atual.por({ id: 'rei2', x: 520, y: 160, raio: -1, svg: D.P(0, 0, { c: '#7d6a55', b: '#5a4a3a', k: 2, s: .55, a: 'ora' }) + '<ellipse cx="0" cy="1" rx="12" ry="3" fill="#8a8680" opacity=".7"/>' });
              else atual.tirar(ob.id), atual.por({ id: 's' + i, x: ob.x, y: ob.y, raio: -1, svg: '<g transform="translate(-8 0)">' + pessoa(i, 1) + '</g><g transform="translate(9 2)">' + pessoa((i + 3) % 8, 1) + '</g>' });
              if (!faltam().length) {
                fim = true;
                atual.painel((cx) => Painel.conversa(cx, { arte: D.ceu('day') + CIDADE(160, 146, 1.1) + D.chao(144, '#dcc083') + E.curvado(46, 174, .95, '#8a7a62') + E.curvado(262, 176, .95, '#7d6a55', '', true) + E.curvado(40, 196, 1.1, '#6e5f4c') + '<path d="M96 198 Q160 164 226 198Z" fill="#8a8680" ' + K + '/><path d="M126 188 h3 M150 180 h3 M186 184 h3 M204 192 h3 M112 194 h3" stroke="#5f5b56" stroke-width="2"/>' + E.sentado(160, 190, 1.5, '#7d6a55', SACO_REI(1, 'abertos')) +
                    '<path d="M236 198 Q240 182 262 184 Q288 180 300 198Z" fill="#8b2a5a" ' + K + '/><path d="M246 190 q20 -5 44 0" stroke="#d9b13b" stroke-width="3" fill="none"/><path d="M256 184 v-13 l6 5 5 -8 5 8 6 -5 v13Z" fill="#ffc83a" ' + K + ' stroke-width="1.8"/>',
                  quem: T('O rei de Nínive'), fala: T('Que todos se vistam de pano de saco, clamem a Deus e deixem o mau caminho. Talvez Deus tenha compaixão de nós.'), ref: 'Jonas 3:8-9', botao: T('Continuar') }))
                  .then(() => { atual.parar(); pronto(); });
              }
            };
            if (primeira || ob.id === 'rei') {
              primeira = false;
              atual.painel((cx) => Painel.conversa(cx, { quem: T('Jonas'), fala: T('Daqui a quarenta dias, Nínive será destruída!'), ref: 'Jonas 3:4', botao: T('Ok') }))
                .then(() => atual.painel((cx) => Painel.conversa(cx, { fala: ob.id === 'rei' ? T('O rei levantou-se do trono, tirou o manto real, vestiu-se de pano de saco e sentou-se na cinza.') : T('O povo de Nínive creu em Deus. Todos, do maior ao menor, vestiram pano de saco.'), ref: ob.id === 'rei' ? 'Jonas 3:6' : 'Jonas 3:5', botao: T('Continuar') })))
                .then(depois);
            } else depois();
          }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
