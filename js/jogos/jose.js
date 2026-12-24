/* José do Egito (Gênesis 37–50). Grande aventura em etapas:
   1. A túnica e os sonhos (37:3-11). 2. Vendido pelos irmãos por vinte peças de prata a uma caravana (37:23-28).
   3. Na casa de Potifar e na prisão, o Senhor estava com ele (39:2, 39:21). 4. Os sonhos do faraó: as vacas e as espigas
   (motor cena-busca, 41:17-24) e o que eles querem dizer (41:29-30). 5. Governador do Egito: encher os celeiros nos sete anos
   de fartura (motor mundo, 41:47-49). 6. A fome, os irmãos se curvam (42:6) e o perdão (45:4-5).
   Época: celeiros redondos de tijolo de barro (com a abertura em cima e a porta embaixo), linho branco, colar de ouro e anel
   do faraó (41:42), José barbeado ao ir ao palácio (41:14), o Nilo, os papiros e as pirâmides ao longe. */
Jogos.registrar('jose', (() => {
  const D = window.D, E = window.EPOCA, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const sc = (s, f) => '<g transform="scale(' + (f ? -s : s) + ' ' + s + ')">';
  /* José jovem com a túnica longa e enfeitada que Jacó lhe deu (37:3) */
  const FAIXAS = '<path d="M-11.2 -13 H11.2" stroke="#e8503a" stroke-width="2.6"/><path d="M-11.7 -9.5 H11.7" stroke="#ffc83a" stroke-width="2.6"/><path d="M-12.2 -6 H12.2" stroke="#3aa6dd" stroke-width="2.6"/>';
  const JOSE = (s, a, f) => D.P(0, 0, { c: '#7f6bb0', b: '#ffc83a', k: 1, a: a || 'baixo', s: s || .6, f }) + sc(s || .6, f) + FAIXAS + '</g>';
  /* José servo e preso: uma túnica simples, porque os irmãos ficaram com a túnica enfeitada (37:23, 31) */
  const SERVO = (s, a, f) => D.P(0, 0, { c: '#d8c49a', b: '#8a6a42', k: 1, a: a || 'baixo', s: s || .6, f });
  /* José governador: linho fino e colar de ouro (41:42), barbeado (41:14) */
  const GOV = (s, a, f) => g(0, 0, s || .6, E.egipcio({ c: '#fbf8ec', b: '#e3b23c', k: 1, a, f }));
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
  const PIRAMIDE = E.piramide, PAPIRO = E.papiro, EGITO = E.nilo, PALACIO = E.palacio();
  const CANAA = D.ceu('day') + D.nuvem(30, 34, .8) + D.nuvem(226, 24, .7) + D.morros(112, '#b6c98a', '#9fb877') + D.chao(146, '#c9c48a') + E.tenda(214, 146, .7, '#7a5a42') + E.tenda(270, 154, 1);
  /* trabalhador com um feixe nas costas */
  const CEIFEIRO = (i, s, f) => g(0, 0, f ? [-s, s] : s, g(-5, -20, 1, FEIXE(0, 0, 1, -70)) + D.P(0, 0, { c: ['#efe3c8', '#e6d8b4', '#d9c79a'][i % 3], b: '#a0702c', k: 1 + i % 2, h: '#1c1410', a: 'segura' }));
  /* o sonho do faraó: vacas gordas e vacas magras na beira do Nilo */
  const SONHO_VACAS = '<rect x="-110" y="-40" width="220" height="90" fill="#cfe9f7"/><rect x="-110" y="2" width="220" height="50" fill="#a9c96a"/><path d="M-110 14 q20 -5 40 0 t40 0 t40 0 t40 0 t60 0 V50 H-110Z" fill="#4a97cc"/>' + VACA(-54, 14, .62) + VACA(-18, 15, .62, false, true) + VACA(26, 15, .6, true) + VACA(60, 14, .6, true, true);
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CANAA + g(42, 172, 1, IRMAO(0, .95)) + g(70, 170, 1, IRMAO(3, .95)) + D.ovelha(196, 176, .8) + D.ovelha(236, 184, .95, true) + g(116, 195, 1, JACO(1.45)) + g(178, 196, 1, JOSE(1.35, 'abertos')),
        titulo: T('José do Egito'), fala: T('Jacó amava José mais do que aos outros filhos e lhe deu uma túnica longa e enfeitada. Por isso os irmãos tinham inveja dele.'), ref: 'Gênesis 37:3-4', botao: T('Continuar') });
      if (!c.vivo()) return;
      const SONHO = '<rect width="320" height="200" fill="#4b3f8a"/>' + D.estrelas(26, 5, 90) + '<path d="M0 130 Q160 116 320 130 V200 H0Z" fill="#c9b25a" opacity=".9"/>' +
        FEIXE(160, 176, 1.5) + [70, 110, 210, 250].map((x, i) => FEIXE(x, 178 + (i % 2) * 4, 1.1, x < 160 ? 24 : -24)).join('') + FEIXE(30, 184, 1, 30) + FEIXE(290, 184, 1, -30);
      erros += await Painel.escolha(el, { arte: SONHO, sub: T('Os sonhos de José'), pergunta: T('O que José sonhou?'),
        opcoes: [T('Os feixes de trigo dos irmãos se curvavam diante do feixe dele.'), T('Ele estava sentado num trono de ouro.'), T('Um grande peixe o engolia.')], certa: 0, embaralhar: true, ref: 'Gênesis 37:7',
        explica: T('Depois José sonhou que o sol, a lua e onze estrelas se curvavam diante dele. Os irmãos ficaram com mais inveja ainda.') });
      if (!c.vivo()) return;
      const PEDRAS = [-40, -22, -4, 14, 32].map((x, i) => '<path d="M' + (x - 8) + ' ' + (7 + (i % 2) * 2) + ' q9 -5 17 0 q2 8 -4 10 h-9 q-7 -3 -4 -10Z" fill="' + (i % 2 ? '#a39885' : '#b7ab98') + '" stroke="#22303c" stroke-width="1.5"/>').join('');
      const POCO = '<g transform="translate(98 158)"><ellipse rx="48" ry="15" fill="#b7ab98" ' + K + '/><ellipse cy="1" rx="38" ry="10" fill="#2c1f18" ' + K + '/></g>' +
        g(98, 184, 1, D.P(0, 0, { c: '#efe3c8', k: 1, a: 'cima', s: 1.1 })) +
        '<g transform="translate(98 158)"><path d="M-48 0 Q-46 11 0 12 Q46 11 48 0 L46 20 Q0 34 -46 20Z" fill="#a39885" ' + K + '/>' + PEDRAS + '</g>';
      await Painel.conversa(el, { arte: D.ceu('day') + D.sol(40, 34, 12) + E.montanhas(112, '#c9a27a') + D.deserto(118) + E.camelo(280, 152, .8, true, '#4f7a9a') + E.camelo(214, 158, .9, true) + POCO +
          g(30, 184, 1, IRMAO(2, 1.15)) + g(166, 192, 1, IRMAO(0, 1.25, 'segura') + '<path d="M-19 -36 Q0 -29 19 -36 L15 -2 Q0 3 -15 -2Z" fill="#7f6bb0" stroke="#22303c" stroke-width="2"/><path d="M-17 -18 Q0 -12 17 -18 M-15.800 -10 Q0 -4 15.800 -10" stroke-width="3" fill="none" stroke="#ffc83a"/><path d="M-16.400 -14 Q0 -8 16.400 -14 M-15.400 -6 Q0 0 15.400 -6" stroke-width="2.4" fill="none" stroke="#e8503a"/>') +
          g(238, 194, 1, D.P(0, 0, { c: '#c9a46a', b: '#7a2f2a', k: 2, d: true, u: '#efe3c8', s: 1.25, a: 'segura', f: true })) + '<path d="M228 170 q-1 -8 5 -10 h8 q6 2 5 10 q-9 5 -18 0Z" fill="#8a5a32" stroke="#22303c" stroke-width="1.6"/>' + [0, 1, 2, 3].map((i) => '<ellipse cx="' + (231 + i * 4) + '" cy="' + (159 - (i % 2) * 3) + '" rx="3.4" ry="2.4" fill="#dfe3e8" stroke="#22303c" stroke-width="1"/>').join(''),
        titulo: T('Vendido pelos irmãos'), fala: T('Os irmãos tiraram a túnica de José, jogaram-no numa cisterna vazia e depois o venderam por vinte peças de prata a uma caravana que ia para o Egito.'), ref: 'Gênesis 37:23-28', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* prisão de tijolo de barro: porta de madeira, fresta alta por onde entra a luz, palha e lamparina */
      const PRISAO = '<rect width="320" height="200" fill="#8f7250"/>' + [...Array(8)].map((_, r) => '<path d="M0 ' + (r * 20) + ' H320 ' + [...Array(9)].map((_, k) => 'M' + (k * 40 + (r % 2) * 20) + ' ' + (r * 20) + ' v20').join(' ') + '" stroke="#6f5638" stroke-width="1.8" fill="none"/>').join('') +
        '<rect x="142" y="16" width="36" height="22" fill="#fff0b8" ' + K + '/><path d="M151 16 V38 M160 16 V38 M169 16 V38" stroke="#5e3b1d" stroke-width="4"/><path d="M142 38 L84 200 H236 L178 38Z" fill="#fff0b8" opacity=".24"/>' +
        '<path d="M264 152 V74 Q286 58 308 74 V152Z" fill="#7a4a24" ' + K + '/><path d="M278 66 V152 M294 66 V152 M264 92 H308 M264 130 H308" stroke="#4e3018" stroke-width="2.4"/><circle cx="272" cy="112" r="3.4" fill="#c9a24a" stroke="#22303c" stroke-width="1.4"/>' +
        '<path d="M0 152 H320 V200 H0Z" fill="#6e5438"/><path d="M0 152 H320" ' + K + '/><path d="M20 190 l22 -6 M30 196 l26 -4 M226 192 l26 -6 M244 196 l22 -3 M36 182 l18 4 M250 184 l18 5" stroke="#d9b45a" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M22 92 h26 M26 92 q9 9 18 0" fill="#c9774a" ' + K + ' stroke-width="2"/><path d="M42 88 q-4 -6 0 -11 q4 5 0 11Z" fill="#ffb23a" stroke="#c9561a" stroke-width="1"/><circle cx="42" cy="82" r="18" fill="#ffd54a" opacity=".22"/>';
      await Painel.conversa(el, { arte: PRISAO + E.sentado(70, 192, 1.25, '#e6dcc0', D.P(0, 0, { c: '#e6dcc0', b: '#a0702c', k: 2, h: '#1c1410', a: 'segura' })) + '<path d="M62 158 h16 q0 11 -6 12 v5 h4 v3 h-12 v-3 h4 v-5 q-6 -1 -6 -12Z" fill="#c9a24a" stroke="#22303c" stroke-width="1.6"/>' +
          E.sentado(250, 192, 1.25, '#d9c79a', D.P(0, 0, { c: '#d9c79a', b: '#7a4a24', k: 2, h: '#1c1410', a: 'segura' }), true) + D.cesto(250, 180, .62, true) + g(160, 195, 1, SERVO(1.5, 'aponta')),
        titulo: T('Deus estava com José'), fala: T('No Egito, José foi servo na casa de Potifar e depois foi preso sem ter culpa. Mas o Senhor estava com ele e o fazia prosperar em tudo.'), ref: 'Gênesis 39:2, 21-23', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: PALACIO + E.trono(160, 166) + g(160, 154, 1.25, E.farao('abertos')) + E.balao(160, 40, 92, 31, SONHO_VACAS, 160, 78) + g(58, 194, 1.25, E.egipcio({ a: 'segura' })) + D.rolo(58, 164, .5) + g(98, 188, 1.12, E.egipcio({ b: '#3f8a5a' })) + g(226, 188, 1.12, E.egipcio({ b: '#a8323a', f: true })) + g(264, 194, 1.25, E.egipcio({ a: 'ora', f: true })),
        titulo: T('Os sonhos do faraó'), quem: T('O faraó'), fala: T('Sonhei que sete vacas gordas saíram do rio Nilo, e depois sete vacas magras e feias comeram as gordas. Ninguém consegue me explicar!'), ref: 'Gênesis 41:17-21', botao: T('Continuar') });
      if (!c.vivo()) return;
      await espigas();
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PALACIO + E.trono(236, 166) + g(236, 154, 1.25, E.farao('baixo', true)) + g(290, 192, 1.15, E.egipcio({ b: '#3f8a5a', f: true })) + E.balao(112, 44, 92, 33, SONHO_VACAS, 104, 102) + g(104, 196, 1.45, E.egipcio({ c: '#efe6cc', b: '#8a6a42', k: 1, a: 'aponta', colar: false })), sub: T('José diante do faraó'), pergunta: T('O que os sonhos do faraó queriam dizer?'),
        opcoes: [T('Viriam sete anos de muita fartura e, depois, sete anos de fome.'), T('O faraó ia ter catorze filhos.'), T('O rio Nilo ia secar para sempre.')], certa: 0, embaralhar: true, ref: 'Gênesis 41:29-30',
        explica: T('José disse: "Isso não depende de mim, mas Deus dará a resposta ao faraó". E aconselhou guardar comida nos anos bons.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: PALACIO + E.trono(84, 164) + g(246, 184, 1.1, E.egipcio({ a: 'cima' })) + g(284, 190, 1.15, E.egipcio({ a: 'cima', b: '#3f8a5a' })) + g(106, 194, 1.4, E.farao('aponta')) + g(188, 196, 1, GOV(1.45, 'abertos')),
        titulo: T('Governador do Egito'), quem: T('O faraó'), fala: T('Eu ponho você como governador de todo o Egito.'), ref: 'Gênesis 41:41-42', botao: T('Encher os celeiros') });
      if (!c.vivo()) return;
      await celeiros();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: EGITO('desert') + SILO(292, 176, 1) + E.saco(286, 194, .9, true) + E.saco(306, 198, .8) + E.curvado(48, 168, .9, '#8a6a4a') + E.curvado(120, 170, .9, '#4f7a9a') + E.curvado(30, 192, 1.05, '#7a2f2a') + E.curvado(104, 195, 1.1, '#6b8a5a') + E.curvado(172, 193, 1, '#a0702c') + g(244, 194, 1, GOV(1.4, 'baixo', true)),
        titulo: T('A fome chegou'), fala: T('Veio a fome em todas as terras, mas no Egito havia comida. Os irmãos de José vieram comprar trigo e se curvaram diante dele, sem saber quem ele era.'), ref: 'Gênesis 42:6', botao: T('Continuar') });
      if (!c.vivo()) return;
      const ops = [T('Perdoou os irmãos, chorou abraçado com eles e cuidou da família.'), T('Mandou prendê-los para sempre.'), T('Mandou-os embora sem comida.')];
      erros += await Painel.escolha(el, { arte: PALACIO + g(46, 188, 1, IRMAO(0, 1.15, 'ora')) + g(82, 184, 1, IRMAO(2, 1.1, 'ora')) + g(236, 184, 1, IRMAO(3, 1.1, 'ora')) + g(276, 188, 1, IRMAO(4, 1.15, 'ora')) + g(178, 196, 1, IRMAO(1, 1.42, 'abertos')) + g(144, 197, 1, GOV(1.48, 'abertos')), sub: T('O segredo de José'),
        pergunta: T('O que José fez com os irmãos que o venderam?'), opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, embaralhar: true, ref: 'Gênesis 45:4-5',
        explica: T('José disse: "Eu sou José, o seu irmão. Não fiquem tristes: foi Deus quem me mandou na frente de vocês para salvar vidas".') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('jose-egito'); Progresso.lugar('Egito'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: EGITO() + SILO(34, 178, .95) + SILO(82, 174, .8) + g(276, 184, 1, IRMAO(1, 1.05, 'cima')) + g(302, 190, 1, IRMAO(3, 1.05)) + g(126, 186, 1, IRMAO(2, 1.05, 'cima')) + g(226, 195, 1, JACO(1.4)) + g(172, 196, 1, GOV(1.45, 'cima')) + E.saco(48, 196, .9, true) + E.saco(74, 198, .8),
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
          let pes = ''; for (let k = 0; k < (w - 12) / 13; k++) for (let j = 0; j < (h - 14) / 15; j++) pes += 'M' + (x + 9 + k * 13) + ' ' + (y + 17 + j * 15) + ' v-9 m-3 2 l3 6 l3 -6 ';
          campos += '<path d="' + pes + '" stroke="#b8882e" stroke-width="1.7" fill="none" stroke-linecap="round" opacity=".85"/>';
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
          '<g transform="translate(48 300)"><path d="M-26 -4 Q0 8 26 -4 L22 2 Q0 12 -22 2Z" fill="#c9a24a" stroke="#22303c" stroke-width="1.5"/><path d="M-24 -2 Q0 8 24 -2" stroke="#9a7a2a" stroke-width="1" fill="none"/></g>' + D.palmeira(600, 190, .8) + D.palmeira(640, 120, .7) + D.palmeira(560, 340, .7) + D.palmeira(930, 520, .8) +
          [[190, 180], [470, 170], [300, 345], [410, 355], [300, 530], [540, 440], [740, 440]].map(([x, y], i) => g(x, y, 1, CEIFEIRO(i, .5, i % 2))).join('') + E.camelo(640, 370, .5, true) + E.saco(700, 352, .7) + E.saco(716, 356, .7, true);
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
                atual.painel((cx) => Painel.conversa(cx, { arte: EGITO() + SILO(58, 186, 1.2) + SILO(122, 182, 1.25) + SILO(186, 187, 1.15) + '<path d="M196 197 Q226 160 258 197Z" fill="#e8b84a" ' + K + '/><path d="M214 190 h2 M224 184 h2 M232 192 h2 M240 188 h2 M226 176 h2" stroke="#a8741a" stroke-width="2"/>' + g(282, 196, 1, GOV(1.35, 'cima', true)),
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
