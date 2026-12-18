/* José do Egito (Gênesis 37–50). Grande aventura em etapas:
   1. A túnica e os sonhos (37:3-11). 2. Vendido pelos irmãos por vinte peças de prata a uma caravana (37:23-28).
   3. Na casa de Potifar e na prisão, o Senhor estava com ele (39:2, 39:21). 4. Os sonhos do faraó: as vacas e as espigas
   (motor cena-busca, 41:17-24) e o que eles querem dizer (41:29-30). 5. Governador do Egito: encher os celeiros nos sete anos
   de fartura (motor mundo, 41:47-49). 6. A fome, os irmãos se curvam (42:6) e o perdão (45:4-5).
   Época: celeiros redondos de tijolo de barro (com a abertura em cima e a porta embaixo), linho branco, colar de ouro e anel
   do faraó (41:42), José barbeado ao ir ao palácio (41:14), o Nilo, os papiros e as pirâmides ao longe. */
Jogos.registrar('jose', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const sc = (s, f) => '<g transform="scale(' + (f ? -s : s) + ' ' + s + ')">';
  /* José jovem com a túnica longa e enfeitada que Jacó lhe deu (37:3) */
  const FAIXAS = '<path d="M-11.2 -13 H11.2" stroke="#e8503a" stroke-width="2.6"/><path d="M-11.7 -9.5 H11.7" stroke="#ffc83a" stroke-width="2.6"/><path d="M-12.2 -6 H12.2" stroke="#3aa6dd" stroke-width="2.6"/>';
  const JOSE = (s, a, f) => D.P(0, 0, { c: '#7f6bb0', b: '#ffc83a', k: 1, a: a || 'baixo', s: s || .6, f }) + sc(s || .6, f) + FAIXAS + '</g>';
  /* José governador: linho fino e colar de ouro (41:42), barbeado (41:14) */
  const GOV = (s, a, f) => D.P(0, 0, { c: '#f4f1e6', b: '#d9b13b', k: 1, h: '#2a1a10', a: a || 'baixo', s: s || .6, f }) +
    sc(s || .6, f) + '<path d="M-7.5 -38 Q0 -31 7.5 -38" stroke="#d9b13b" stroke-width="3.2" fill="none"/><path d="M-6 -36.5 Q0 -32.5 6 -36.5" stroke="#3a6fb0" stroke-width="1.2" fill="none"/></g>';
  /* o faraó, com o lenço de listras (nemes) */
  const FARAO = (s, a) => D.P(0, 0, { c: '#f4f1e6', b: '#3a6fb0', k: 2, v: '#e6c25a', a: a || 'baixo', s: s || .6 }) +
    sc(s || .6) + '<path d="M-12 -45 L-13 -33 M12 -45 L13 -33" stroke="#3a6fb0" stroke-width="2"/><path d="M-7.5 -38 Q0 -31 7.5 -38" stroke="#d9b13b" stroke-width="3.2" fill="none"/><path d="M0 -60 l-2 -4 2 -3 2 3Z" fill="#d9b13b" stroke="#22303c" stroke-width="1"/></g>';
  const IRMAO = (i, s, a) => D.P(0, 0, { c: ['#8a6a4a', '#4f7a9a', '#a0702c', '#6b8a5a', '#7a2f2a', '#5e6e86'][i % 6], b: ['#5e3b1d', '#c9a46a', '#5e3b1d'][i % 3], k: (i % 3), h: i % 2, d: true, a: a || 'baixo', s: s || .55 });
  const JACO = (s) => D.P(0, 0, { c: '#6b5a8a', b: '#c9a46a', k: 1, h: 3, d: true, a: 'cajado', s: s || .6 });
  /* vacas do Egito, de chifres longos; magras com as costelas aparecendo (41:18-19) */
  const VACA = (x, y, s, magra, f) => {
    const cor = magra ? '#b9a07e' : '#c98a4e', ry = magra ? 8.5 : 14, cy = magra ? -21 : -25;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M-17 0 V-16 M-10 0 V-16 M11 0 V-16 M17 0 V-16" stroke="#22303c" stroke-width="3.6" stroke-linecap="round"/>' +
      '<path d="M-24 ' + (cy - 2) + ' Q-31 -18 -28 -8" stroke="#22303c" stroke-width="2" fill="none"/>' +
      '<ellipse cx="0" cy="' + cy + '" rx="' + (magra ? 21 : 25) + '" ry="' + ry + '" fill="' + cor + '" ' + K + '/>' +
      (magra ? '<path d="M-8 -27 q2 5 0 10 M-2 -28 q2 5 0 11 M4 -28 q2 5 0 10" stroke="#7d6a4e" stroke-width="1.4" fill="none"/>' : '<ellipse cx="-7" cy="-27" rx="8" ry="5" fill="#fff" opacity=".45"/>') +
      '<path d="M18 -26 Q32 -30 35 -20 Q34 -13 27 -14 Q21 -17 18 -22Z" fill="' + cor + '" ' + K + ' stroke-width="2"/>' +
      '<path d="M22 -28 Q19 -38 11 -40 M27 -29 Q31 -39 39 -39" stroke="#efe3c8" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="28" cy="-22" r="1.4" fill="#22303c"/></g>';
  };
  /* espiga de trigo: cheia (dourada e grossa) ou mirrada, queimada pelo vento do deserto (41:22-23) */
  const ESPIGA = (x, y, s, cheia, inc, parecida) => {
    let g = '<g transform="translate(' + x + ' ' + y + ') rotate(' + (inc || 0) + ') scale(' + s + ')"><path d="M0 0 Q1 -16 0 -30" stroke="' + (cheia ? '#8a9a3a' : '#a89a6a') + '" stroke-width="2" fill="none"/>';
    if (cheia) {
      for (let i = 0; i < 6; i++) g += '<ellipse cx="' + (i % 2 ? 2.6 : -2.6) + '" cy="' + (-32 - i * 4) + '" rx="2.9" ry="4" fill="#e8b84a" stroke="#22303c" stroke-width="1"/>';
      g += '<path d="M0 -55 V-63 M-3 -51 l-4 -8 M3 -51 l4 -8" stroke="#c99a3a" stroke-width="1"/>';
    } else {
      g += '<path d="M0 -30 Q3 -38 8 -44" stroke="#a08a5a" stroke-width="2.4" fill="none"/>';
      for (let i = 0; i < (parecida ? 5 : 3); i++) g += '<ellipse cx="' + (1 + i * 1.8) + '" cy="' + (-33 - i * 3) + '" rx="' + (parecida ? 1.8 : 1.3) + '" ry="' + (parecida ? 3 : 2.4) + '" fill="' + (parecida ? '#d2ad58' : '#a8926a') + '"' + (parecida ? ' stroke="#22303c" stroke-width=".7"' : '') + ' transform="rotate(30 ' + (1 + i * 1.8) + ' ' + (-33 - i * 3) + ')"/>';
    }
    return g + '</g>';
  };
  /* feixe de trigo amarrado (37:7) */
  const FEIXE = (x, y, s, inc) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (inc || 0) + ') scale(' + (s || 1) + ')">' +
    '<path d="M-9 0 L-3 -16 L-12 -34 Q0 -40 12 -34 L3 -16 L9 0Z" fill="#e3b552" ' + K + ' stroke-width="1.8"/>' +
    '<path d="M-5 0 L-1 -16 L-6 -33 M5 0 L1 -16 L6 -33 M0 0 V-36" stroke="#b8862e" stroke-width="1.2" fill="none"/>' +
    '<path d="M-12 -34 Q-14 -42 -8 -44 M12 -34 Q14 -42 8 -44 M0 -38 V-46" stroke="#c99a3a" stroke-width="1.6" fill="none"/>' +
    '<path d="M-4.5 -17 H4.5" stroke="#8a5a32" stroke-width="3"/></g>';
  /* celeiro egípcio: cúpula de tijolo de barro, abertura no alto (com escada) e portinha embaixo */
  const SILO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-22 0 V-30 Q-22 -58 0 -60 Q22 -58 22 -30 V0Z" fill="#d6b27a" ' + K + '/>' +
    '<path d="M-22 -18 Q0 -14 22 -18 M-21 -36 Q0 -32 21 -36" stroke="#b08a52" stroke-width="1.5" fill="none"/><path d="M8 -58 Q16 -54 18 -46" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/>' +
    '<rect x="-6" y="-63" width="12" height="5" rx="2" fill="#8a6a42" ' + K + ' stroke-width="1.5"/><path d="M-7 0 V-12 Q0 -18 7 -12 V0Z" fill="#5e3b1d" ' + K + ' stroke-width="1.8"/>' +
    '<path d="M14 -1 L26 -50 M20 0 L31 -46 M16 -10 h7 M18.5 -20 h7 M21 -30 h7 M23.5 -40 h6" stroke="#7a4a24" stroke-width="1.6"/></g>';
  const PIRAMIDE = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-60 0 L0 -56 L60 0Z" fill="#e2c58a" ' + K + '/><path d="M0 -56 L60 0 H18Z" fill="#c9a66a"/><path d="M-60 0 L0 -56 L60 0Z" fill="none" ' + K + '/></g>';
  const PAPIRO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M0 0 V-30 M-5 0 Q-6 -16 -9 -26 M5 0 Q6 -16 9 -24" stroke="#5c8a3a" stroke-width="1.8" fill="none"/>' +
    [[0, -30], [-9, -26], [9, -24]].map(([a, b]) => '<path d="M' + a + ' ' + b + ' l-6 -6 M' + a + ' ' + b + ' l0 -8 M' + a + ' ' + b + ' l6 -6 M' + a + ' ' + b + ' l-3 -8 M' + a + ' ' + b + ' l3 -8" stroke="#7aa84f" stroke-width="1.4"/>').join('') + '</g>';
  /* o Egito visto de longe: pirâmides, o Nilo e os papiros */
  const EGITO = (ceu) => D.ceu(ceu || 'day') + D.sol(272, 34, 14) + PIRAMIDE(220, 112, .7) + PIRAMIDE(270, 112, .5) + '<path d="M0 108 H320 V200 H0Z" fill="#e4c98c"/>' +
    '<path d="M0 124 Q160 116 320 126 V146 Q160 138 0 146Z" fill="#4f9bd0" ' + K + ' stroke-width="1.5"/><path d="M40 132 q10 -3 20 0 M190 130 q10 -3 20 0" stroke="#d8eefa" stroke-width="1.5" fill="none"/>' +
    PAPIRO(14, 150, .8) + PAPIRO(300, 152, .7) + D.palmeira(30, 112, .6);
  const CANAA = D.ceu('day') + D.morros(120, '#b6c98a', '#9fb877') + D.chao(150, '#c9c48a') + D.tenda(250, 152, .9, '#8a5a3a') + D.tenda(290, 150, .7, '#a0702c') + D.ovelha(60, 182, .5) + D.ovelha(84, 186, .45, true);
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CANAA + '<g transform="translate(120 190)">' + JACO(.95) + '</g><g transform="translate(176 192)">' + JOSE(.85, 'abertos') + '</g>',
        titulo: T('José do Egito'), fala: T('Jacó amava José mais do que aos outros filhos e lhe deu uma túnica longa e enfeitada. Por isso os irmãos tinham inveja dele.'), ref: 'Gênesis 37:3-4', botao: T('Continuar') });
      if (!c.vivo()) return;
      const SONHO = '<rect width="320" height="200" fill="#4b3f8a"/>' + D.estrelas(26, 5, 90) + '<path d="M0 130 Q160 116 320 130 V200 H0Z" fill="#c9b25a" opacity=".9"/>' +
        FEIXE(160, 176, 1.5) + [70, 110, 210, 250].map((x, i) => FEIXE(x, 178 + (i % 2) * 4, 1.1, x < 160 ? 24 : -24)).join('') + FEIXE(30, 184, 1, 30) + FEIXE(290, 184, 1, -30);
      erros += await Painel.escolha(el, { arte: SONHO, sub: T('Os sonhos de José'), pergunta: T('O que José sonhou?'),
        opcoes: [T('Os feixes de trigo dos irmãos se curvavam diante do feixe dele.'), T('Ele estava sentado num trono de ouro.'), T('Um grande peixe o engolia.')], certa: 0, embaralhar: true, ref: 'Gênesis 37:7',
        explica: T('Depois José sonhou que o sol, a lua e onze estrelas se curvavam diante dele. Os irmãos ficaram com mais inveja ainda.') });
      if (!c.vivo()) return;
      const POCO = '<g transform="translate(96 168)"><ellipse cx="0" cy="0" rx="34" ry="11" fill="#3a2a1e" ' + K + '/></g>' +
        '<g transform="translate(96 178)">' + D.P(0, 0, { c: '#efe3c8', k: 1, a: 'cima', s: .55 }) + '</g>' +
        '<g transform="translate(96 168)"><path d="M-34 0 Q0 12 34 0 V12 Q0 24 -34 12Z" fill="#a39885" ' + K + '/>' +
        [-26, -12, 2, 16].map((x) => '<path d="M' + x + ' 10 q6 3 12 1" stroke="#7d7466" stroke-width="1.4" fill="none"/>').join('') + '</g>' +
        '<g transform="translate(150 176) rotate(-12)">' + '<path d="M-8 0 L-5 -16 H5 L8 0Z" fill="#7f6bb0" stroke="#22303c" stroke-width="1.5"/><path d="M-7 -6 H7 M-6.5 -3 H6.5" stroke="#ffc83a" stroke-width="1.6"/></g>';
      await Painel.conversa(el, { arte: D.ceu('day') + D.deserto(132) + POCO + D.camelo(236, 168, .8) + D.camelo(292, 172, .7) + '<g transform="translate(206 172)">' + D.P(0, 0, { c: '#c9a46a', b: '#7a2f2a', k: 2, d: true, v: '#efe3c8', s: .55 }) + '</g>' +
          '<g transform="translate(162 182)">' + IRMAO(0, .6, 'segura') + '</g><g transform="translate(50 182)">' + IRMAO(2, .58) + '</g>' +
          [0, 1, 2].map((i) => '<circle cx="' + (176 + i * 5) + '" cy="' + (152 - i * 2) + '" r="2.6" fill="#d6d6dc" stroke="#22303c" stroke-width="1"/>').join(''),
        titulo: T('Vendido pelos irmãos'), fala: T('Os irmãos tiraram a túnica de José, jogaram-no numa cisterna vazia e depois o venderam por vinte peças de prata a uma caravana que ia para o Egito.'), ref: 'Gênesis 37:23-28', botao: T('Continuar') });
      if (!c.vivo()) return;
      const PRISAO = '<rect width="320" height="200" fill="#6e5a48"/>' + [...Array(6)].map((_, r) => [...Array(9)].map((_, k) => '<rect x="' + (k * 38 - (r % 2) * 19) + '" y="' + (r * 26) + '" width="36" height="24" fill="#7f6a56" stroke="#5a4838" stroke-width="2"/>').join('')).join('') +
        '<rect x="216" y="30" width="64" height="44" fill="#ffe9a8" ' + K + '/>' + [228, 244, 260].map((x) => '<path d="M' + x + ' 30 V74" stroke="#4a4038" stroke-width="4"/>').join('') + '<path d="M200 100 L290 190 H120Z" fill="#fff6c8" opacity=".25"/>' +
        '<path d="M0 170 H320 V200 H0Z" fill="#5a4838"/>';
      await Painel.conversa(el, { arte: PRISAO + '<g transform="translate(176 192)">' + JOSE(.9, 'ora') + '</g><g transform="translate(96 194)">' + D.P(0, 0, { c: '#c9a46a', k: 2, s: .7, a: 'abertos' }) + '</g>',
        titulo: T('Deus estava com José'), fala: T('No Egito, José foi servo na casa de Potifar e depois foi preso sem ter culpa. Mas o Senhor estava com ele e o fazia prosperar em tudo.'), ref: 'Gênesis 39:2, 21-23', botao: T('Continuar') });
      if (!c.vivo()) return;
      const PALACIO = '<rect width="320" height="200" fill="#e9d6a8"/>' + [30, 100, 220, 290].map((x) => '<rect x="' + (x - 9) + '" y="20" width="18" height="150" fill="#f3e6c8" ' + K + '/><path d="M' + (x - 14) + ' 20 Q' + x + ' 6 ' + (x + 14) + ' 20Z" fill="#7aa84f" ' + K + ' stroke-width="2"/>').join('') +
        '<path d="M0 170 H320 V200 H0Z" fill="#c9a66a"/><rect x="128" y="140" width="64" height="12" fill="#d9b13b" ' + K + '/>';
      const NILO_VACAS = EGITO() + VACA(70, 120, .5) + VACA(112, 118, .5, false, true) + VACA(212, 124, .45, true) + VACA(250, 122, .45, true, true);
      await Painel.conversa(el, { arte: PALACIO + '<g transform="translate(160 146)">' + FARAO(.85, 'abertos') + '</g><g transform="translate(70 192)">' + D.P(0, 0, { c: '#e6e0cc', k: 2, s: .6 }) + '</g><g transform="translate(252 192)">' + D.P(0, 0, { c: '#e6e0cc', k: 2, s: .6, f: true }) + '</g>',
        titulo: T('Os sonhos do faraó'), quem: T('O faraó'), fala: T('Sonhei que sete vacas gordas saíram do rio Nilo, e depois sete vacas magras e feias comeram as gordas. Ninguém consegue me explicar!'), ref: 'Gênesis 41:17-21', botao: T('Continuar') });
      if (!c.vivo()) return;
      await espigas();
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: NILO_VACAS, sub: T('José diante do faraó'), pergunta: T('O que os sonhos do faraó queriam dizer?'),
        opcoes: [T('Viriam sete anos de muita fartura e, depois, sete anos de fome.'), T('O faraó ia ter catorze filhos.'), T('O rio Nilo ia secar para sempre.')], certa: 0, embaralhar: true, ref: 'Gênesis 41:29-30',
        explica: T('José disse: "Isso não depende de mim, mas Deus dará a resposta ao faraó". E aconselhou guardar comida nos anos bons.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: PALACIO + '<g transform="translate(130 146)">' + FARAO(.8, 'aponta') + '</g><g transform="translate(200 192)">' + GOV(.95, 'abertos') + '</g>',
        titulo: T('Governador do Egito'), quem: T('O faraó'), fala: T('Eu ponho você como governador de todo o Egito.'), ref: 'Gênesis 41:41-42', botao: T('Encher os celeiros') });
      if (!c.vivo()) return;
      await celeiros();
      if (!c.vivo()) return;
      const FILA = [0, 1, 2, 3, 4].map((i) => '<g transform="translate(' + (46 + i * 26) + ' ' + (190 - (i % 2) * 3) + ')">' + IRMAO(i, .55) + '</g>').join('');
      await Painel.conversa(el, { arte: EGITO() + SILO(268, 182, .9) + FILA + '<g transform="translate(212 190)">' + GOV(.75, 'baixo', true) + '</g>',
        titulo: T('A fome chegou'), fala: T('Veio a fome em todas as terras, mas no Egito havia comida. Os irmãos de José vieram comprar trigo e se curvaram diante dele, sem saber quem ele era.'), ref: 'Gênesis 42:6', botao: T('Continuar') });
      if (!c.vivo()) return;
      const ops = [T('Perdoou os irmãos, chorou abraçado com eles e cuidou da família.'), T('Mandou prendê-los para sempre.'), T('Mandou-os embora sem comida.')];
      erros += await Painel.escolha(el, { arte: EGITO() + '<g transform="translate(140 190)">' + GOV(.8, 'abertos') + '</g><g transform="translate(176 190)">' + IRMAO(1, .78, 'abertos') + '</g>', sub: T('O segredo de José'),
        pergunta: T('O que José fez com os irmãos que o venderam?'), opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, embaralhar: true, ref: 'Gênesis 45:4-5',
        explica: T('José disse: "Eu sou José, o seu irmão. Não fiquem tristes: foi Deus quem me mandou na frente de vocês para salvar vidas".') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('jose-egito'); Progresso.lugar('Egito'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: EGITO() + SILO(40, 186, .7) + SILO(84, 188, .6) + '<g transform="translate(176 192)">' + GOV(.8, 'cima') + '</g><g transform="translate(220 192)">' + JACO(.75) + '</g>',
        titulo: T('Deus transformou o mal em bem!'), texto: T('José passou por muitas dificuldades, mas confiou em Deus, que estava com ele. No fim, salvou muita gente da fome e perdoou os irmãos.'),
        verso: T('Vocês planejaram o mal contra mim, mas Deus o tornou em bem, para salvar muitas vidas.'), ref: 'Gênesis 50:20', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- as sete espigas cheias do sonho ---------- */
    function espigas() {
      return new Promise((pronto) => {
        const r = rnd(23);
        const sz = nv === 0 ? 1.25 : nv === 1 ? 1.05 : .9;
        let mirradas = '';
        for (let i = 0; i < 46; i++) mirradas += ESPIGA(8 + r() * 304, 120 + r() * 78, .8 + r() * .4, false, (r() - .5) * 40, nv > 0 && i % 3 !== 0);
        const POS = [[34, 168], [80, 192], [126, 150], [170, 186], [214, 158], [254, 194], [296, 162]];
        const cena = '<rect width="320" height="200" fill="#4b3f8a"/>' + D.estrelas(22, 9, 80) + '<circle cx="270" cy="34" r="16" fill="#fff4c2" opacity=".85"/>' +
          '<path d="M0 104 Q160 94 320 106 V200 H0Z" fill="#8f7a4a"/><path d="M0 118 Q160 110 320 120 V200 H0Z" fill="#a38a52" ' + K + ' stroke-width="1.5"/>' + mirradas;
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('No outro sonho, sete espigas cheias e boas cresciam num só pé, e depois sete espigas mirradas as engoliam. Encontre as 7 espigas cheias!')) + ' ' + c.biblia('Gênesis 41:22-24') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, {
          titulo: T('O sonho das espigas'), cena, ajuda: nv === 0 ? 8 : 18,
          alvos: POS.map(([x, y], i) => ({ x, y: y - 44 * sz, r: 13 * sz, svg: ESPIGA(x, y, sz, true, (i % 2 ? 8 : -8)), nome: T('espiga cheia') })),
          frente: ESPIGA(60, 198, 1, false, 20) + ESPIGA(232, 200, 1.1, false, -14),
          dica: T('Toque nas 7 espigas cheias e douradas.'),
          aoFim: (e) => { erros += Math.min(3, e.erros) + e.ajudas; setTimeout(pronto, 500); }
        });
      });
    }

    /* ---------- os sete anos de fartura: encher os celeiros ---------- */
    function celeiros() {
      return new Promise((pronto) => {
        const W = 960, H = 600, NILO = 96, MURO = { x1: 690, x2: 910, y1: 110, y2: 330, porta: 800 };
        const r = rnd(31);
        let campos = '';
        [[150, 80, 170, 120], [350, 70, 160, 130], [150, 240, 180, 130], [370, 250, 150, 120], [150, 420, 200, 130], [400, 420, 170, 140], [600, 420, 200, 130]].forEach(([x, y, w, h], i) => {
          campos += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (i % 2 ? '#d9b84e' : '#e3c45e') + '" stroke="#a88a3a" stroke-width="2"/>';
          for (let k = 0; k < w / 12; k++) campos += '<path d="M' + (x + 6 + k * 12) + ' ' + (y + 6) + ' V' + (y + h - 6) + '" stroke="#c9a23e" stroke-width="1.5" stroke-dasharray="4 5"/>';
        });
        let canais = '<path d="M' + NILO + ' 210 H560 M' + NILO + ' 395 H880" stroke="#5aa6d8" stroke-width="7" fill="none"/><path d="M' + NILO + ' 210 H560 M' + NILO + ' 395 H880" stroke="#22303c" stroke-width="1.2" fill="none" stroke-dasharray="1 0" opacity=".25"/>';
        let papiros = ''; for (let i = 0; i < 12; i++) papiros += PAPIRO(NILO + 6, 30 + i * 48 + r() * 10, .7 + r() * .3);
        let silos = '';
        [[730, 190], [790, 180], [850, 192], [740, 290], [860, 292]].forEach(([x, y]) => { silos += SILO(x, y, .95); });
        const muro = '<path d="M' + MURO.x1 + ' ' + MURO.y1 + ' H' + MURO.x2 + ' V' + MURO.y2 + ' H' + (MURO.porta + 26) + ' M' + (MURO.porta - 26) + ' ' + MURO.y2 + ' H' + MURO.x1 + ' Z" fill="none" stroke="#22303c" stroke-width="13" stroke-linecap="round"/>' +
          '<path d="M' + MURO.x1 + ' ' + MURO.y1 + ' H' + MURO.x2 + ' V' + MURO.y2 + ' H' + (MURO.porta + 26) + ' M' + (MURO.porta - 26) + ' ' + MURO.y2 + ' H' + MURO.x1 + ' Z" fill="none" stroke="#c9a46a" stroke-width="9" stroke-linecap="round"/>';
        const fundo = '<rect width="' + W + '" height="' + H + '" fill="#e8d3a0"/>' +
          PIRAMIDE(820, 70, .9) + PIRAMIDE(900, 70, .6) +
          '<rect x="' + (MURO.x1 + 6) + '" y="' + (MURO.y1 + 6) + '" width="' + (MURO.x2 - MURO.x1 - 12) + '" height="' + (MURO.y2 - MURO.y1 - 12) + '" fill="#dcc48e"/>' +
          '<path d="M0 0 H' + NILO + ' V' + H + ' H0Z" fill="#4f9bd0"/><path d="M' + NILO + ' 0 V' + H + '" stroke="#22303c" stroke-width="2"/>' +
          [60, 210, 380, 520].map((y) => '<path d="M20 ' + y + ' q12 -5 24 0" stroke="#d8eefa" stroke-width="2" fill="none"/>').join('') +
          canais + campos + papiros + silos + muro + D.casa(560, 60, 40, 26, '#c9a46a') + D.casa(606, 64, 30, 30, '#d9b87a') + D.casa(650, 58, 36, 24, '#b8925a') +
          '<g transform="translate(48 300)"><path d="M-26 -4 Q0 8 26 -4 L22 2 Q0 12 -22 2Z" fill="#c9a24a" stroke="#22303c" stroke-width="1.5"/><path d="M-24 -2 Q0 8 24 -2" stroke="#9a7a2a" stroke-width="1" fill="none"/></g>' + D.palmeira(600, 190, .8) + D.palmeira(640, 120, .7) + D.palmeira(560, 340, .7) + D.palmeira(930, 520, .8);
        const LUGAR = [[230, 130], [430, 120], [250, 300], [440, 310], [240, 480], [480, 500], [680, 470], [540, 150], [330, 200], [760, 500]];
        const n = [5, 8, 10][nv];
        const objs = LUGAR.slice(0, n).map(([x, y], i) => ({ id: 'f' + i, x, y, raio: 26, svg: FEIXE(-7, 6, .8, -8) + FEIXE(8, 6, .8, 10) }));
        objs.push({ id: 'porta', x: MURO.porta, y: MURO.y2 + 14, raio: 26, svg: '' });
        const LEVA = D.P(0, 0, { c: '#efe3c8', b: '#a0702c', k: 2, s: .5, a: 'segura' }) + '<g transform="translate(0 -30)">' + FEIXE(0, 0, .55, 90) + '</g>';
        let juntos = 0, fim = false;
        const vivos = {}; objs.forEach((o) => { vivos[o.id] = 1; });
        const faltam = () => objs.filter((o) => o.id !== 'porta' && vivos[o.id]);
        const hud = document.createElement('div'); hud.className = 'contador mu-hud';
        const atualizar = () => { hud.innerHTML = '<span>🌾 ' + c.esc(T('Feixes')) + ' <b>' + juntos + '/' + n + '</b></span>'; };
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('São os sete anos de fartura. Junte os feixes de trigo dos campos e leve-os para os celeiros da cidade.')) + ' ' + c.biblia('Gênesis 41:47-48') + '</p>';
        el.appendChild(hud); atualizar();
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const noMuro = (x, y) => {
          const dentro = x > MURO.x1 - 10 && x < MURO.x2 + 10 && y > MURO.y1 - 8 && y < MURO.y2 + 8;
          if (!dentro) return false;
          const borda = x < MURO.x1 + 10 || x > MURO.x2 - 10 || y < MURO.y1 + 8 || y > MURO.y2 - 8;
          if (!borda) return true; /* o pátio dos celeiros: só se entra levando o trigo */
          return !(y > MURO.y2 - 8 && Math.abs(x - MURO.porta) < 24);
        };
        atual = Mundo.criar(caixa, {
          largura: W, altura: H, fundo, rotulo: T('Os campos do Egito'),
          jogador: { x: 560, y: 560, svg: GOV() },
          objetos: objs,
          bloqueado: (x, y) => x < NILO + 12 || noMuro(x, y),
          alvo: () => { const f = faltam(); const j = atual ? atual.jogador : { x: 0, y: 0 }; if (!f.length) return { x: MURO.porta, y: MURO.y2 + 14 }; return f.reduce((a, b) => Math.hypot(a.x - j.x, a.y - j.y) < Math.hypot(b.x - j.x, b.y - j.y) ? a : b); },
          perto: (ob) => {
            if (fim) return;
            if (ob.id === 'porta') {
              const f = faltam().length;
              if (f) { atual.painel((cx) => Painel.conversa(cx, { quem: T('José'), fala: T('Ainda faltam {n} feixes.', { n: f }), botao: T('Ok') })); return; }
              fim = true;
              atual.entrar(MURO.porta, MURO.y1 + 120).then(() => {
                atual.painel((cx) => Painel.conversa(cx, { arte: EGITO() + SILO(110, 186, 1) + SILO(170, 182, 1.05) + SILO(230, 188, .95) + '<g transform="translate(290 192)">' + GOV(.7, 'cima', true) + '</g>',
                  fala: T('José ajuntou tanto trigo, como a areia do mar, que parou de contar, porque não dava mais para medir.'), ref: 'Gênesis 41:49', botao: T('Continuar') }))
                  .then(() => { atual.parar(); pronto(); });
              });
              return;
            }
            vivos[ob.id] = 0; atual.tirar(ob.id); juntos++; atualizar(); c.som('pessoa'); atual.seguir(LEVA);
            if (!faltam().length) atual.painel((cx) => Painel.conversa(cx, { quem: T('José'), fala: T('Todo o trigo foi colhido! Agora vamos levá-lo para os celeiros.'), botao: T('Ok') }));
          }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
