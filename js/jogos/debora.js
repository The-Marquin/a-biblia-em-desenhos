/* Débora, a juíza de Israel (Juízes 4–5). Aventura em etapas:
   1. Débora julga o povo debaixo da palmeira, entre Ramá e Betel (4:4-5). 2. Sísera e os novecentos carros de ferro (4:2-3).
   3. A mensagem de Deus para Baraque (4:6-7), com Painel.montar. 4. "Se você for comigo, eu vou" (4:8-9).
   5. As tribos sobem ao monte Tabor (4:10,14; 5:14-18), com Painel.tocar. 6. A chuva e o ribeiro de Quisom (4:15; 5:4,20-21).
   7. A fuga de Sísera (4:17-22), contada sem mostrar a cena. 8. O cântico de Débora (5:1-2) e os quarenta anos de paz (5:31).
   Época: tempo dos juízes. Os cananeus tinham carros de guerra puxados por cavalos; Israel lutava a pé e quase sem armas (5:8). */
Jogos.registrar('debora', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const DEBORA = (s, a, f) => D.P(0, 0, { c: '#8a4a6a', b: '#d9b13b', m: 1, v: '#efe0bc', k: 1, h: 1, a: a || 'baixo', s: s || .86, f });
  const BARAQUE = (s, a, f) => D.P(0, 0, { c: '#4a6a8a', b: '#8a5a32', k: 1, h: 0, d: true, a: a || 'baixo', s: s || .86, f });
  const POVO = (i, s, a, f) => D.P(0, 0, { c: ['#b9774a', '#6b8a5a', '#5a6a7a', '#a08a5a', '#8a6a9a'][i % 5], m: i % 3 === 1 ? 1 : 0, v: i % 3 === 1 ? '#e9d8b4' : 0, k: i % 3, h: i % 3, d: i % 3 !== 1, a: a || 'baixo', s: s || .7, f });
  /* Débora sentada numa pedra, debaixo da palmeira */
  const SENTADA = (x, y) => g(x, y, '<path d="M-24 4 V-16 Q-22 -24 -8 -24 H12 Q24 -22 24 -12 V4Z" fill="#b3a68e" ' + K + '/>' + g(0, 2, DEBORA(1, 'abertos')) + '<path d="M-14 -16 Q0 -21 15 -16 L20 3 H-18Z" fill="#8a4a6a" ' + K + '/><path d="M-6 -14 L-8 2 M6 -14 L9 2" stroke="#22303c" stroke-width="1.4" opacity=".4"/>');
  const CAVALO = (cor) => '<path d="M-20 -22 L-22 0 M-13 -20 L-12 0 M12 -20 L11 0 M19 -22 L22 0" stroke="#22303c" stroke-width="7.5" stroke-linecap="round"/><path d="M-20 -22 L-22 -1 M-13 -20 L-12 -1 M12 -20 L11 -1 M19 -22 L22 -1" stroke="' + cor + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M-25 -34 Q-38 -30 -34 -10" fill="none" stroke="#2f2018" stroke-width="5" stroke-linecap="round"/><path d="M-26 -30 Q-26 -42 -10 -41 H8 Q16 -44 22 -58 L28 -66 L31 -60 Q44 -52 46 -46 Q44 -40 36 -42 Q32 -44 30 -40 Q28 -20 18 -18 H-16 Q-26 -20 -26 -30Z" fill="' + cor + '" ' + K + '/>' +
    '<path d="M27 -65 Q14 -58 10 -42 Q20 -46 24 -56Z" fill="#2f2018"/><circle cx="34" cy="-54" r="1.7" fill="#22303c"/><path d="M41 -42 L38 -56" stroke="#5a4a3a" stroke-width="2.4"/>';
  /* carro de guerra cananeu: caixa baixa com chapas de ferro, uma roda de raios, um cavalo e o condutor */
  const CARRO = (x, y, s, vazio, cor) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 -20 L58 -32" stroke="#22303c" stroke-width="5"/><path d="M0 -20 L58 -32" stroke="#6b4a2c" stroke-width="2.6"/>' + g(62, 0, CAVALO(cor || '#7a4a30')) +
    (vazio ? '' : g(-4, -14, D.P(0, 0, { c: '#7a3a2a', b: '#9aa4ad', k: 1, h: 1, d: true, u: '#9aa4ad', a: 'segura', s: .76 })) + '<path d="M4 -36 Q40 -44 84 -46" fill="none" stroke="#3a2a1c" stroke-width="1.6"/>') +
    '<path d="M-24 -40 Q-6 -36 14 -46 L16 -12 H-22Z" fill="#7d8790" ' + K + '/><path d="M-20 -31 Q-4 -28 14 -35 M-20 -21 H15" stroke="#4a545c" stroke-width="2" fill="none"/>' +
    '<circle cx="-4" cy="-12" r="12" fill="none" stroke="#22303c" stroke-width="6"/><circle cx="-4" cy="-12" r="12" fill="none" stroke="#8a5a32" stroke-width="2.8"/>' + [0, 45, 90, 135].map((a) => '<path d="M-15 -12 H7" stroke="#22303c" stroke-width="2" transform="rotate(' + a + ' -4 -12)"/>').join('') + '</g>';
  const PALMEIRA = (ceu) => D.ceu(ceu || 'day') + D.morros(124, '#c9d49a', '#a8bf74') + D.chao(156, '#cbb67e') + D.arbusto(300, 160, .9) + D.pedra(24, 176, 9);
  /* o monte Tabor, redondo e sozinho na planície */
  const TABOR = (ceu) => D.ceu(ceu || 'day') + '<path d="M0 142 C60 128 110 136 160 134 S270 128 320 140 V200 H0Z" fill="#c3cf8e"/><path d="M8 170 C70 158 96 66 160 60 C224 66 250 158 312 170 V200 H8Z" fill="#8fae62" ' + K + '/><path d="M44 150 C86 132 104 84 150 70" stroke="#fff" stroke-width="3" fill="none" opacity=".25"/>' +
    '<rect y="164" width="320" height="36" fill="#cbb67e"/><rect y="164" width="320" height="3" fill="#fff" opacity=".2"/>' + [[62, 138], [262, 142], [118, 98], [206, 96]].map(([x, y]) => D.arbusto(x, y, .5, '#5f8f45')).join('');
  const CHUVA = '<path d="' + Array.from({ length: 34 }, (_, i) => 'M' + ((i * 47) % 330) + ' ' + ((i * 61) % 150) + ' l-5 15').join(' ') + '" stroke="#cfe2ee" stroke-width="2" stroke-linecap="round" opacity=".75"/>';
  const QUISOM = D.ceu('storm') + D.nuvemEscura(30, 34, 1.3) + D.nuvemEscura(140, 26, 1.5) + D.nuvemEscura(240, 38, 1.2) + '<path d="M0 116 C70 96 150 112 220 104 S300 100 320 110 V200 H0Z" fill="#6d8250"/>' + CARRO(74, 166, .82, true, '#7a4a30') + CARRO(214, 160, .78, true, '#4a3a30') +
    '<path d="M0 148 Q40 138 80 148 T160 148 T240 146 T320 148 V200 H0Z" fill="#6f7f80" opacity=".93"/><path d="M0 148 Q40 138 80 148 T160 148 T240 146 T320 148 M10 166 q14 -6 28 0 t28 0 M150 174 q14 -6 28 0 t28 0 M240 164 q12 -5 24 0 t24 0" stroke="#d3dfe2" stroke-width="2.6" fill="none"/>' + CHUVA;
  const FESTA = PALMEIRA('gold') + D.palmeira(262, 158, 1.5);
  const PANDEIRO = (x, y) => g(x, y, '<circle r="8" fill="#efe0bc" ' + K + '/><circle cx="-8" r="1.8" fill="#ffc83a"/><circle cx="8" r="1.8" fill="#ffc83a"/><circle cy="8" r="1.8" fill="#ffc83a"/>');

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: PALMEIRA() + D.palmeira(150, 160, 1.75) + SENTADA(150, 184) + g(70, 192, POVO(0, .84)) + g(38, 188, POVO(1, .78)) + g(232, 192, POVO(2, .84, 'abertos', true)) + g(270, 188, POVO(4, .78, 'baixo', true)),
        titulo: T('Débora, a juíza'), fala: T('Depois de Josué, Deus levantou juízes para guiar Israel. Uma delas foi Débora, profetisa. Ela se sentava debaixo de uma palmeira, entre Ramá e Betel, e o povo vinha até ela para resolver os seus problemas.'), ref: 'Juízes 4:4-5', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('desert') + D.deserto(128) + CARRO(56, 158, .6, false, '#4a3a30') + CARRO(196, 156, .6, false, '#8a5a3a') + CARRO(96, 194, 1, false, '#7a4a30'),
        sub: T('O exército de Sísera'), pergunta: T('Fazia vinte anos que o rei Jabim, de Canaã, maltratava Israel. O capitão dele, Sísera, tinha muitos carros de ferro. Quantos?'),
        opcoes: [T('Novecentos'), T('Doze'), T('Quarenta')], certa: 0, ref: 'Juízes 4:2-3',
        explica: T('Eram carros de guerra puxados por cavalos. Israel lutava a pé e quase não tinha armas. Por isso, o povo pediu ajuda a Deus.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: PALMEIRA() + D.palmeira(80, 160, 1.6) + g(126, 192, DEBORA(1.02, 'aponta')) + g(206, 192, BARAQUE(1.02, 'baixo', true)),
        sub: T('A mensagem para Baraque'), titulo: T('Monte o que Deus mandou dizer a Baraque'), texto: T('Débora chamou Baraque, da tribo de Naftali. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Vá ao monte Tabor'), T('com dez mil homens,'), T('e eu lhe darei a vitória.')] : [T('Vá ao monte Tabor'), T('com dez mil homens.'), T('Eu levarei Sísera'), T('até o ribeiro de Quisom'), T('e lhe darei a vitória.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PALMEIRA('dawn') + D.palmeira(268, 160, 1.5) + g(124, 194, BARAQUE(1.1, 'abertos')) + g(200, 194, DEBORA(1.08, 'segura', true)),
        sub: T('A resposta de Baraque'), pergunta: T('O que Baraque respondeu a Débora?'),
        opcoes: [T('Se você for comigo, eu vou'), T('Vou sozinho, não preciso de ninguém'), T('Prefiro fazer as pazes com Sísera')], certa: 0, ref: 'Juízes 4:8-9',
        explica: T('Débora disse: "Eu vou com você." E avisou que a honra da vitória não seria dele, porque Deus venceria Sísera pela mão de uma mulher.') });
      if (!c.vivo()) return;
      /* as tribos que atenderam ao chamado (4:10; 5:14-18) */
      const TRIBOS = ['Naftali', 'Zebulom', 'Issacar', 'Efraim', 'Benjamim'].slice(0, [3, 4, 5][nv]).map((t) => T(t)), NT = TRIBOS.length;
      const NOALTO = [[104, 124], [216, 124], [160, 112], [70, 156], [252, 156]];
      const grupo = (i, s) => g(-13 * s / .5, 0, POVO(i + 2, s, 'cajado')) + g(13 * s / .5, 0, POVO(i * 2, s, 'baixo')) + g(0, 3, POVO(i + 3, s, 'baixo'));
      await Painel.tocar(el, { sub: T('O monte Tabor'), ref: 'Juízes 5:14-18', titulo: T('Chame as tribos'), total: NT,
        texto: T('Débora e Baraque estão no alto do monte. Toque em cada tribo para ela subir e se juntar a eles.'),
        fim: { titulo: T('Dez mil homens no monte'), texto: T('Débora disse a Baraque: "Levante-se! Este é o dia. O Senhor já saiu à sua frente!" E Baraque desceu do monte com todos eles.') },
        desenho: (n, feitos) => ({
          fundo: TABOR() + g(149, 80, DEBORA(.6, n >= NT ? 'aponta' : 'abertos')) + g(174, 80, BARAQUE(.6, n >= NT ? 'cima' : 'baixo')) + feitos.map((i) => g(NOALTO[i][0], NOALTO[i][1], grupo(i, .44))).join(''),
          alvos: TRIBOS.map((nome, i) => { const x = 320 * (i + .5) / NT; return { i, nome, area: [x - 30, 152, 60, 48], svg: g(x, 186, grupo(i, .5)) + '<text x="' + x + '" y="198" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#22303c" stroke="#fbf3dc" stroke-width="3" paint-order="stroke">' + esc(nome) + '</text>' }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: QUISOM,
        sub: T('O ribeiro de Quisom'), pergunta: T('Deus mandou muita chuva, e o ribeiro de Quisom transbordou. O que aconteceu com os carros de Sísera?'),
        opcoes: [T('A água os arrastou, e eles não serviram para nada'), T('Eles atravessaram o ribeiro sem problema'), T('Eles subiram o monte Tabor')], certa: 0, ref: 'Juízes 5:20-21',
        explica: T('Deus confundiu o exército de Sísera. Os carros de ferro, que davam tanto medo, não puderam contra o Senhor.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dusk') + D.deserto(136) + D.tenda(228, 172, 2.1, '#5a4636') + D.tenda(292, 166, 1.2, '#6b5444') + g(170, 190, D.P(0, 0, { c: '#b9774a', b: '#5a3a1c', m: 1, v: '#a8432f', k: 1, h: 1, a: 'abertos', s: .92, f: true })) + g(50, 178, D.P(0, 0, { c: '#7a3a2a', b: '#9aa4ad', k: 1, h: 1, d: true, a: 'abertos', s: .66 })),
        titulo: T('Sísera foge a pé'), fala: T('Sísera largou o carro e fugiu a pé até a tenda de uma mulher chamada Jael. Ali ele foi vencido, como Débora tinha dito. Deus livrou Israel do rei Jabim.'), ref: 'Juízes 4:17-23', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: FESTA + g(120, 194, DEBORA(1.08, 'cima')) + PANDEIRO(104, 132) + g(184, 194, BARAQUE(1.04, 'cima')) + g(54, 192, POVO(1, .8, 'cima')) + g(232, 192, POVO(3, .8, 'cima')),
        sub: T('O cântico de Débora'), titulo: T('Monte o começo do cântico'), texto: T('Naquele dia, Débora e Baraque cantaram para agradecer a Deus. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('O povo se ofereceu'), T('de boa vontade.'), T('Louvem o Senhor!')] : [T('Os chefes tomaram a frente,'), T('o povo se ofereceu'), T('de boa vontade.'), T('Louvem o Senhor!')] });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('debora'); Progresso.lugar('Monte Tabor'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: FESTA + D.sol(60, 44, 20) + g(150, 194, DEBORA(1.1, 'cima')) + g(92, 192, POVO(0, .8, 'cima')) + g(208, 192, POVO(1, .8, 'cima')),
        titulo: T('Quarenta anos de paz'), texto: T('Débora ouviu a Deus e encorajou os outros a obedecer. Com ela ao lado, Baraque teve coragem. Nós também podemos animar alguém a confiar em Deus.'),
        verso: T('Os que te amam sejam como o sol quando se levanta na sua força.'), ref: 'Juízes 5:31', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
