/* Débora, a juíza de Israel (Juízes 4–5). Aventura em etapas:
   1. Débora julga o povo debaixo da palmeira, entre Ramá e Betel (4:4-5). 2. Sísera e os novecentos carros de ferro (4:2-3).
   3. A mensagem de Deus para Baraque (4:6-7), com Painel.montar. 4. "Se você for comigo, eu vou" (4:8-9).
   5. As tribos sobem ao monte Tabor (4:10,14; 5:14-18), com Painel.tocar. 6. A chuva e o ribeiro de Quisom (4:15; 5:4,20-21).
   7. A fuga de Sísera (4:17-22), contada sem mostrar a cena. 8. O cântico de Débora (5:1-2) e os quarenta anos de paz (5:31).
   Época: tempo dos juízes. Os cananeus tinham carros de guerra puxados por cavalos; Israel lutava a pé e quase sem armas (5:8). */
Jogos.registrar('debora', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const CINTO = (c) => '<path d="M-3 -21 L-4 -9 M1 -22 L2 -10" stroke="' + c + '" stroke-width="2.6" stroke-linecap="round"/>';
  const DEBORA = (s, a, f) => R.veste(D.P(0, 0, { c: '#8a4a6a', b: '#d9b13b', m: 1, v: '#efe0bc', k: 1, h: 1, a: a || 'baixo', s: s || 1.4, f }), R.LISTRAS + R.barra('#5a2a44', '#f2cf5b') + CINTO('#d9b13b'));
  const BARAQUE = (s, a, f) => R.veste(D.P(0, 0, { c: '#4a6a8a', b: '#8a5a32', k: 1, h: 0, d: true, a: a || 'baixo', s: s || 1.4, f }), R.barra('#2c4660', '#e8d3a0') + CINTO('#8a5a32'));
  const POVO = (i, s, a, f) => { const m = i % 3 === 1; return R.veste(D.P(0, 0, { c: ['#b9774a', '#6b8a5a', '#5a6a7a', '#a08a5a', '#8a6a9a'][i % 5], b: '#5a3a1c', m: m ? 1 : 0, v: m ? '#e9d8b4' : 0, u: i % 3 === 2 ? '#e8dcc0' : 0, k: i % 3, h: i % 3, d: !m, a: a || 'baixo', s: s || 1.2, f }), R.barra(['#74421f', '#3f5535', '#38444f', '#685632', '#5a4068'][i % 5], '#eadbb0')); };
  /* Débora sentada numa pedra grande, debaixo da palmeira */
  const SENTADA = (x, y) => g(x, y, '<path d="M-38 2 Q-40 -20 -33 -36 Q-20 -46 2 -44 Q28 -46 35 -32 Q42 -14 37 2Z" fill="#b3a68e" ' + K + '/><path d="M-28 -34 Q-10 -41 12 -38 M-31 -14 l8 4 M24 -20 l6 -5" stroke="#8d8069" stroke-width="2" fill="none"/>') + R.noTrono(x, y, 1.5, '#8a4a6a', DEBORA(1, 'abertos'));
  /* carro de guerra cananeu: caixa baixa com chapas de ferro, roda de raios, um cavalo e o condutor de capacete de bronze */
  const CARRO = (x, y, s, vazio, cor) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 -20 L58 -32" stroke="#22303c" stroke-width="5"/><path d="M0 -20 L58 -32" stroke="#6b4a2c" stroke-width="2.6"/>' + R.cavalo(62, 0, 1, cor || '#7a4a30') +
    '<path d="M46 -41 q10 4 24 0 l2 20 q-14 5 -27 1Z" fill="#a8432f" ' + F + '/><path d="M46 -26 q12 4 25 0" stroke="#f2cf5b" stroke-width="2" fill="none"/>' + (vazio ? '' : g(-4, -12, '<g transform="scale(.82)">' + R.sirio('#7a3a2a', false, true) + '</g>') + '<path d="M5 -27 Q44 -42 92 -47" fill="none" stroke="#3a2a1c" stroke-width="1.8"/>') +
    '<path d="M-24 -38 Q-6 -34 14 -42 L16 -12 H-22Z" fill="#7d8790" ' + K + '/><path d="M-20 -30 Q-4 -27 14 -33 M-20 -21 H15" stroke="#4a545c" stroke-width="2" fill="none"/>' + [[-17, -34], [-3, -33], [10, -36], [-16, -16], [11, -16]].map(([a, b]) => '<circle cx="' + a + '" cy="' + b + '" r="1.300" fill="#d3dbe2"/>').join('') +
    '<circle cx="-4" cy="-12" r="12" fill="none" stroke="#22303c" stroke-width="6"/><circle cx="-4" cy="-12" r="12" fill="none" stroke="#8a5a32" stroke-width="2.8"/>' + [0, 60, 120].map((a) => '<path d="M-15 -12 H7" stroke="#22303c" stroke-width="2.2" transform="rotate(' + a + ' -4 -12)"/>').join('') + '<circle cx="-4" cy="-12" r="2.600" fill="#8a5a32" ' + F + '/></g>';
  /* a região montanhosa de Efraim, com uma aldeia na encosta (4:5) */
  const PALMEIRA = (ceu) => D.ceu(ceu || 'day') + D.morros(120, '#c9d49a', '#a8bf74') + E.vila(196, 130, .62) + '<rect y="144" width="320" height="56" fill="#cbb67e"/><path d="M0 144 H320" stroke="#8f9a56" stroke-width="2"/><path d="M20 168 q9 -3 18 0 M118 158 q8 -3 16 0 M206 180 q9 -3 18 0 M286 164 q8 -3 16 0" stroke="#a8945c" stroke-width="2" fill="none"/>' + D.arbusto(306, 154, .9) + D.pedra(18, 160, 8);
  /* o monte Tabor, redondo e sozinho na planície, com os seus carvalhos */
  const TABOR = (ceu) => D.ceu(ceu || 'day') + '<path d="M0 142 C60 128 110 136 160 134 S270 128 320 140 V200 H0Z" fill="#c3cf8e"/><path d="M8 170 C70 158 96 66 160 60 C224 66 250 158 312 170 V200 H8Z" fill="#8fae62" ' + K + '/><path d="M44 150 C86 132 104 84 150 70" stroke="#fff" stroke-width="3" fill="none" opacity=".25"/><path d="M150 164 Q196 148 160 132 Q122 116 156 98 Q172 90 160 78" stroke="#c9b98a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>' +
    '<rect y="164" width="320" height="36" fill="#cbb67e"/><rect y="164" width="320" height="3" fill="#fff" opacity=".2"/>' + [[40, 166, .36], [286, 166, .36], [96, 108, .26], [226, 108, .26], [122, 84, .2]].map(([x, y, s]) => R.carvalho(x, y, s)).join('');
  const CHUVA = '<g class="an-pulsa"><path d="' + Array.from({ length: 48 }, (_, i) => 'M' + ((i * 47) % 330) + ' ' + ((i * 61) % 170) + ' l-5 15').join(' ') + '" stroke="#cfe2ee" stroke-width="2" stroke-linecap="round" opacity=".75"/></g>';
  const QUISOM = D.ceu('storm') + D.nuvemEscura(30, 34, 1.3) + D.nuvemEscura(140, 26, 1.5) + D.nuvemEscura(240, 38, 1.2) + '<path d="M0 116 C70 96 150 112 220 104 S300 100 320 110 V200 H0Z" fill="#6d8250" ' + K + '/>' + CARRO(48, 172, 1.05, true, '#7a4a30') + CARRO(204, 166, 1, true, '#4a3a30') +
    '<path d="M0 148 Q40 138 80 148 T160 148 T240 146 T320 148 V200 H0Z" fill="#6f7f80"/><path d="M0 178 Q60 170 120 178 T240 178 T330 176 V200 H0Z" fill="#5d6d70"/><g class="jg-onda"><path d="M0 148 Q40 138 80 148 T160 148 T240 146 T320 148 M10 166 q14 -6 28 0 t28 0 M150 166 q14 -6 28 0 t28 0 M240 184 q12 -5 24 0 t24 0 M70 190 q12 -5 24 0 t24 0" stroke="#d3dfe2" stroke-width="2.6" fill="none"/></g>' +
    '<g transform="translate(160 170) rotate(18)"><ellipse rx="15" ry="7" fill="none" stroke="#22303c" stroke-width="6"/><ellipse rx="15" ry="7" fill="none" stroke="#8a5a32" stroke-width="2.8"/><path d="M-14 0 H14 M-7 -6 L7 6 M7 -6 L-7 6" stroke="#22303c" stroke-width="2"/></g><path d="M130 174 q15 6 30 2 t32 0" stroke="#d3dfe2" stroke-width="2.4" fill="none"/>' + CHUVA;
  const FESTA = PALMEIRA('gold') + D.palmeira(278, 158, 1.5);
  /* tamborim de couro na mão levantada (como em Êxodo 15:20) */
  const PANDEIRO = '<circle cx="19" cy="-60" r="8.500" fill="#a8683a" ' + F + '/><circle cx="19" cy="-60" r="6" fill="#efe0bc" ' + F + ' stroke-width="1"/>';
  const TOCA = (fig) => R.veste(fig, PANDEIRO + '<circle cx="14" cy="-55" r="3.400" fill="#c98d62" ' + F + '/>');

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: PALMEIRA() + D.palmeira(154, 160, 1.9) + SENTADA(154, 192) + g(36, 188, POVO(1, 1.2)) + g(82, 194, POVO(0, 1.35)) + g(236, 194, POVO(2, 1.35, 'abertos', true)) + g(290, 190, POVO(4, 1.25, 'baixo', true)),
        titulo: T('Débora, a juíza'), fala: T('Depois de Josué, Deus levantou juízes para guiar Israel. Uma delas foi Débora, profetisa. Ela se sentava debaixo de uma palmeira, entre Ramá e Betel, e o povo vinha até ela para resolver os seus problemas.'), ref: 'Juízes 4:4-5', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('desert') + D.deserto(128) + CARRO(40, 152, .62, false, '#4a3a30') + CARRO(150, 146, .52, false, '#7a4a30') + CARRO(232, 154, .66, false, '#8a5a3a') + '<path d="M10 192 q20 -14 44 -4 q18 -8 34 2" fill="#e8cf9a" opacity=".7"/>' + CARRO(96, 194, 1.45, false, '#7a4a30'),
        sub: T('O exército de Sísera'), pergunta: T('Fazia vinte anos que o rei Jabim, de Canaã, maltratava Israel. O capitão dele, Sísera, tinha muitos carros de ferro. Quantos?'),
        opcoes: [T('Novecentos'), T('Doze'), T('Quarenta')], certa: 0, ref: 'Juízes 4:2-3',
        explica: T('Eram carros de guerra puxados por cavalos. Israel lutava a pé e quase não tinha armas. Por isso, o povo pediu ajuda a Deus.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: PALMEIRA() + D.palmeira(52, 160, 1.7) + g(122, 194, DEBORA(1.6, 'aponta')) + g(214, 194, BARAQUE(1.6, 'baixo', true)),
        sub: T('A mensagem para Baraque'), titulo: T('Monte o que Deus mandou dizer a Baraque'), texto: T('Débora chamou Baraque, da tribo de Naftali. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Vá ao monte Tabor'), T('com dez mil homens,'), T('e eu lhe darei a vitória.')] : [T('Vá ao monte Tabor'), T('com dez mil homens.'), T('Eu levarei Sísera'), T('até o ribeiro de Quisom'), T('e lhe darei a vitória.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PALMEIRA('dawn') + D.palmeira(278, 160, 1.6) + g(108, 194, BARAQUE(1.6, 'abertos')) + g(200, 194, DEBORA(1.6, 'segura', true)),
        sub: T('A resposta de Baraque'), pergunta: T('O que Baraque respondeu a Débora?'),
        opcoes: [T('Se você for comigo, eu vou'), T('Vou sozinho, não preciso de ninguém'), T('Prefiro fazer as pazes com Sísera')], certa: 0, ref: 'Juízes 4:8-9',
        explica: T('Débora disse: "Eu vou com você." E avisou que a honra da vitória não seria dele, porque Deus venceria Sísera pela mão de uma mulher.') });
      if (!c.vivo()) return;
      /* as tribos que atenderam ao chamado (4:10; 5:14-18) */
      const TRIBOS = ['Naftali', 'Zebulom', 'Issacar', 'Efraim', 'Benjamim'].slice(0, [3, 4, 5][nv]).map((t) => T(t)), NT = TRIBOS.length;
      const NOALTO = [[104, 124], [216, 124], [160, 112], [70, 156], [252, 156]];
      const grupo = (i, s) => g(-17 * s / .6, 0, POVO(i * 2, s, 'baixo')) + g(15 * s / .6, 0, POVO(i + 2, s, 'cajado')) + g(0, 3, POVO(i + 3, s, 'baixo'));
      await Painel.tocar(el, { sub: T('O monte Tabor'), ref: 'Juízes 5:14-18', titulo: T('Chame as tribos'), total: NT,
        texto: T('Débora e Baraque estão no alto do monte. Toque em cada tribo para ela subir e se juntar a eles.'),
        fim: { titulo: T('Dez mil homens no monte'), texto: T('Débora disse a Baraque: "Levante-se! Este é o dia. O Senhor já saiu à sua frente!" E Baraque desceu do monte com todos eles.') },
        desenho: (n, feitos) => ({
          fundo: TABOR() + g(145, 80, DEBORA(.82, n >= NT ? 'aponta' : 'abertos')) + g(178, 80, BARAQUE(.82, n >= NT ? 'cima' : 'baixo')) + feitos.map((i) => g(NOALTO[i][0], NOALTO[i][1], grupo(i, .56))).join(''),
          alvos: TRIBOS.map((nome, i) => { const x = 320 * (i + .5) / NT; return { i, nome, area: [x - 30, 152, 60, 48], svg: g(x, 186, grupo(i, .6)) + '<text x="' + x + '" y="198" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#22303c" stroke="#fbf3dc" stroke-width="3" paint-order="stroke">' + esc(nome) + '</text>' }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: QUISOM,
        sub: T('O ribeiro de Quisom'), pergunta: T('Deus mandou muita chuva, e o ribeiro de Quisom transbordou. O que aconteceu com os carros de Sísera?'),
        opcoes: [T('A água os arrastou, e eles não serviram para nada'), T('Eles atravessaram o ribeiro sem problema'), T('Eles subiram o monte Tabor')], certa: 0, ref: 'Juízes 5:20-21',
        explica: T('Deus confundiu o exército de Sísera. Os carros de ferro, que davam tanto medo, não puderam contra o Senhor.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dusk') + D.deserto(136) + E.tenda(292, 156, 1) + E.tenda(228, 176, 2.1) + g(140, 194, R.veste(D.P(0, 0, { c: '#b9774a', b: '#5a3a1c', m: 1, v: '#a8432f', k: 1, h: 1, a: 'abertos', s: 1.5, f: true }), R.barra('#74421f', '#f0d9a4'))) + g(34, 176, R.anda('<g transform="scale(.92)">' + R.sirio('#7a3a2a', false, true) + '</g>', 1)),
        titulo: T('Sísera foge a pé'), fala: T('Sísera largou o carro e fugiu a pé até a tenda de uma mulher chamada Jael. Ali ele foi vencido, como Débora tinha dito. Deus livrou Israel do rei Jabim.'), ref: 'Juízes 4:17-23', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: FESTA + g(48, 190, POVO(1, 1.2, 'cima')) + g(112, 194, TOCA(DEBORA(1.6, 'cima'))) + g(188, 194, BARAQUE(1.6, 'cima')) + g(252, 192, POVO(3, 1.25, 'cima')),
        sub: T('O cântico de Débora'), titulo: T('Monte o começo do cântico'), texto: T('Naquele dia, Débora e Baraque cantaram para agradecer a Deus. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('O povo se ofereceu'), T('de boa vontade.'), T('Louvem o Senhor!')] : [T('Os chefes tomaram a frente,'), T('o povo se ofereceu'), T('de boa vontade.'), T('Louvem o Senhor!')] });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('debora'); Progresso.lugar('Monte Tabor'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: FESTA + D.sol(60, 44, 20) + g(80, 192, POVO(0, 1.3, 'cima')) + g(154, 194, TOCA(DEBORA(1.7, 'cima'))) + g(228, 192, TOCA(POVO(1, 1.3, 'cima'))),
        titulo: T('Quarenta anos de paz'), texto: T('Débora ouviu a Deus e encorajou os outros a obedecer. Com ela ao lado, Baraque teve coragem. Nós também podemos animar alguém a confiar em Deus.'),
        verso: T('Os que te amam sejam como o sol quando se levanta na sua força.'), ref: 'Juízes 5:31', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
