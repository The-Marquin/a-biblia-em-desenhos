/* Isaías e a promessa do Messias (Isaías 6, 7, 9 e 53). Aventura em etapas:
   1. A visão no templo (6:1-2). 2. "Santo, santo, santo" (6:3-4), com Painel.tocar. 3. A brasa do altar (6:5-7).
   4. "Eis-me aqui!" (6:8), com Painel.montar. 5. A grande luz (9:2), com Painel.tocar. 6. O menino prometido (9:6), com Painel.montar.
   7. O Servo que sofre (53:5-7). 8. A promessa e o que aconteceu com Jesus, com Painel.ligar.
   Deus não é desenhado: só o trono, a luz e a borda do manto que enchia o templo.
   Época: Jerusalém, uns 700 anos antes de Jesus (o ano em que o rei Uzias morreu). Lamparinas de barro abertas, com bico. */
Jogos.registrar('isaias', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const ISAIAS = (s, a, f) => D.P(0, 0, { c: '#7a5a9a', b: '#d9b13b', k: 1, h: 3, d: true, a: a || 'baixo', s: s || 1, f });
  const POVO = (i, s, a, f) => D.P(0, 0, { c: ['#5a7a8a', '#a8683a', '#6b8a5a', '#8a5a7a', '#b5903a'][i % 5], b: '#5a3a1c', m: i % 2, v: i % 2 ? '#e9d8b4' : 0, k: (i + 1) % 3, h: i % 3, d: i % 2 === 0, a: a || 'baixo', s: s || .9, f });
  /* serafim: seis asas. Duas cobrem o rosto, duas cobrem os pés e duas voam (6:2) */
  const SERAFIM = (s, brilho) => '<g transform="scale(' + s + ')">' + (brilho ? '<circle cy="-34" r="46" fill="#fff3b0" opacity=".55"/>' : '') +
    '<g class="an-voa"><path d="M-5 -38 C-26 -70 -52 -62 -58 -40 C-46 -44 -42 -36 -36 -34 C-28 -36 -24 -28 -6 -28Z" fill="#fff6dc" ' + K + '/><path d="M5 -38 C26 -70 52 -62 58 -40 C46 -44 42 -36 36 -34 C28 -36 24 -28 6 -28Z" fill="#fff6dc" ' + K + '/><path d="M-16 -46 Q-34 -54 -48 -46 M16 -46 Q34 -54 48 -46" stroke="#e0a83a" stroke-width="2.4" fill="none"/></g>' +
    '<path d="M-9 -38 Q0 -43 9 -38 L12 -4 H-12Z" fill="#f7b34a" ' + K + '/><circle cy="-48" r="9.5" fill="#ffe2a0" ' + K + '/>' +
    '<path d="M-3 -34 C-20 -40 -18 -62 -3 -60 C2 -54 3 -42 -3 -34Z" fill="#fffaf0" ' + K + '/><path d="M3 -34 C20 -40 18 -62 3 -60 C-1 -54 -2 -42 3 -34Z" fill="#fff0c8" ' + K + '/>' +
    '<path d="M-2 -24 C-20 -20 -20 0 -9 8 C-2 0 1 -12 -2 -24Z" fill="#fffaf0" ' + K + '/><path d="M2 -24 C20 -20 20 0 9 8 C2 0 -1 -12 2 -24Z" fill="#fff0c8" ' + K + '/></g>';
  /* o templo na visão: luz no alto, o trono e a borda do manto espalhada pelo chão. Ninguém aparece no trono. */
  const COL = (x) => '<rect x="' + (x - 9) + '" y="10" width="18" height="150" fill="#e0bf78" ' + K + '/><path d="M' + (x - 3) + ' 16 V154 M' + (x + 4) + ' 16 V154" stroke="#a87f3a" stroke-width="1.6" opacity=".6"/><rect x="' + (x - 13) + '" y="4" width="26" height="10" fill="#c99a48" ' + K + '/><rect x="' + (x - 13) + '" y="156" width="26" height="8" fill="#c99a48" ' + K + '/>';
  const TEMPLO = (fumo) => '<rect width="320" height="200" fill="#6a5486"/><rect x="60" width="200" height="164" fill="#8a70a4"/>' + D.raios(160, 34, '#fff3b0', .42) + COL(22) + COL(62) + COL(258) + COL(298) + '<rect y="164" width="320" height="36" fill="#b59a6a"/><path d="M0 164 H320" ' + K + '/>' +
    '<path d="M100 164 V150 H112 V136 H124 V122 H196 V136 H208 V150 H220 V164Z" fill="#e9d29a" ' + K + '/><path d="M112 150 H208 M124 136 H196" stroke="#22303c" stroke-width="1.6"/><path d="M134 122 V62 Q134 44 160 44 Q186 44 186 62 V122Z" fill="#ffc83a" ' + K + '/><path d="M142 116 V68 Q142 54 160 54 Q178 54 178 68 V116Z" fill="#fff6d0"/><path d="M128 122 V94 H138 V122Z M182 122 V94 H192 V122Z" fill="#e8b23a" ' + K + '/>' +
    '<circle cx="160" cy="74" r="44" fill="#fffbe6" opacity=".72"/><circle cx="160" cy="74" r="26" fill="#fff" opacity=".8"/>' +
    '<path d="M136 120 Q160 128 184 120 C196 140 226 158 292 170 Q262 186 226 178 Q194 192 160 182 Q126 192 94 178 Q58 186 28 170 C94 158 124 140 136 120Z" fill="#fdfaf0" ' + K + '/><path d="M146 126 C140 150 112 166 76 172 M160 127 V178 M174 126 C180 150 208 166 244 172" stroke="#d9c9a0" stroke-width="2.2" fill="none"/><path d="M28 170 Q58 186 94 178 Q126 192 160 182 Q194 192 226 178 Q262 186 292 170" stroke="#e0a83a" stroke-width="4" fill="none"/>' +
    (fumo ? D.an('an-nuvem', '<g fill="#fff" opacity=".42"><circle cx="40" cy="150" r="22"/><circle cx="76" cy="160" r="16"/><circle cx="250" cy="156" r="20"/><circle cx="288" cy="146" r="24"/><circle cx="20" cy="112" r="16"/><circle cx="304" cy="106" r="17"/></g>') : '');
  /* altar de pedra com brasas */
  const ALTAR = (x, y) => g(x, y, '<path d="M-24 0 V-30 H-28 V-38 H28 V-30 H24 V0Z" fill="#d8b56a" ' + K + '/><path d="M-28 -38 l3 -8 l5 8 M28 -38 l-3 -8 l-5 8" fill="#d8b56a" ' + K + '/>' + [-14, -4, 6, 15].map((a, i) => '<circle cx="' + a + '" cy="' + (-41 - i % 2 * 3) + '" r="5" fill="' + (i % 2 ? '#ff9a3a' : '#e8503a') + '" ' + K + ' stroke-width="1.5"/>').join('') + D.fogo(0, -42, .5));
  const TENAZ = (x, y) => g(x, y, '<path d="M0 0 L24 -5 M0 4 L24 5" stroke="#22303c" stroke-width="4.6" stroke-linecap="round"/><path d="M0 0 L24 -5 M0 4 L24 5" stroke="#8d959c" stroke-width="2.2" stroke-linecap="round"/><circle cx="27" r="10" fill="#ffd27a" opacity=".6"/><circle cx="27" r="5" fill="#ff6a3a" ' + K + ' stroke-width="1.5"/>');
  /* lamparina de barro aberta, com bico; acesa ou não */
  const LAMP = (x, y, s, acesa) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + (acesa ? '<circle cx="13" cy="-13" r="24" fill="#ffe08a" opacity=".5"/>' : '') + '<path d="M-14 -7 Q-15 4 0 5 Q12 4 18 -6 Q8 -2 -14 -7Z" fill="#c27c4a" ' + K + '/><ellipse cy="-6" rx="13" ry="3.4" fill="#8a5230" ' + K + ' stroke-width="1.6"/>' + (acesa ? D.an('an-chama', '<path d="M14 -7 q-6 -8 0 -17 q7 9 1 17Z" fill="#ffb23a" stroke="#22303c" stroke-width="1.4"/><path d="M14.4 -8 q-2.6 -4 0 -9 q3 5 .4 9Z" fill="#fff3b0"/>') : '<path d="M14 -7 v-5" stroke="#22303c" stroke-width="2.2"/>') + '</g>';
  const JERUSALEM = (ceu) => D.ceu(ceu || 'day') + D.morros(118, '#d6cf9c', '#b9b878') + D.casa(14, 150, 48, 40, '#ead3a2') + D.casa(56, 150, 40, 54, '#f1dcae') + D.casa(246, 150, 60, 46, '#e3c894') + D.chao(148, '#d3bd86');
  const NOITE = (luz) => (luz >= 1 ? D.ceu('dawn') : '<rect width="320" height="200" fill="#26304e"/>' + D.estrelas(28, 17, 90)) + (luz ? [150, 118, 88, 60, 36].map((r) => '<circle cx="160" cy="124" r="' + r * (.4 + luz * .75) + '" fill="#ffe3a0" opacity="' + (.1 + luz * .16) + '"/>').join('') : '') + (luz >= 1 ? D.sol(160, 112, 20) : '') + '<path d="M0 128 C60 104 110 122 160 116 S270 104 320 124 V200 H0Z" fill="' + (luz >= 1 ? '#9aa86a' : luz > .5 ? '#6b7a62' : '#3a4660') + '" ' + K + '/>' + D.casa(8, 144, 38, 30, luz > .5 ? '#cdb288' : '#5a5a70') + D.casa(274, 144, 40, 32, luz > .5 ? '#cdb288' : '#5a5a70') + '<rect y="142" width="320" height="58" fill="' + (luz >= 1 ? '#c9b680' : luz > .5 ? '#8a8268' : '#454c62') + '"/>';
  const ROLO = (x, y, s) => D.rolo(x, y, s);
  /* o menino prometido: cocho de pedra com palha, faixas e a luz */
  const BERCO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle cy="-22" r="40" fill="#fff3b0" opacity=".5"/><path d="M-30 0 L-34 -18 H34 L30 0Z" fill="#a99c86" ' + K + '/><path d="M-32 -18 q8 -9 16 -3 q8 -7 16 0 q10 -7 16 0 q9 -5 16 3Z" fill="#e8c050" ' + K + ' stroke-width="1.8"/><path d="M-20 -20 Q-20 -33 -2 -32 H12 Q24 -30 22 -20Z" fill="#fffaf0" ' + K + '/><path d="M-6 -32 L-2 -20 M6 -32 L10 -20" stroke="#d9c9a0" stroke-width="2"/><circle cx="-18" cy="-28" r="8" fill="#e0a97c" ' + K + '/><path d="M-22 -28 q1.6 1.5 3.4 0 M-17 -28 q1.6 1.5 3.4 0" stroke="#22303c" stroke-width="1.2" fill="none"/></g>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: TEMPLO() + g(76, 92, SERAFIM(.82)) + g(244, 92, SERAFIM(.82)) + g(160, 196, ISAIAS(.98, 'cima')),
        titulo: T('Uma visão no templo'), fala: T('No ano em que o rei Uzias morreu, Isaías teve uma visão. Ele viu o trono do Senhor, alto e cheio de luz. A borda do manto enchia o templo, e serafins de seis asas voavam em volta.'), ref: 'Isaías 6:1-2', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const PS = [[70, 78], [160, 62], [250, 78]];
      await Painel.tocar(el, { sub: T('O cântico dos serafins'), ref: 'Isaías 6:2-4', titulo: T('Ouça os serafins'), total: 3,
        texto: T('Com duas asas cobriam o rosto, com duas cobriam os pés e com duas voavam. Toque em cada serafim para ouvir o que ele canta.'),
        fim: { titulo: T('Santo, santo, santo!'), texto: T('"Santo é o Senhor dos Exércitos! Toda a terra está cheia da sua glória!" Com o som das vozes, as portas tremeram, e o templo se encheu de fumaça.') },
        desenho: (n, feitos) => {
          const pal = T('Santo!'), w = pal.length * 7 + 18;
          return { fundo: TEMPLO(n >= 3) + g(160, 196, ISAIAS(.92, n >= 3 ? 'ora' : 'cima')) + feitos.map((i) => g(PS[i][0], PS[i][1] + 26, SERAFIM(.86, true)) + '<rect x="' + (PS[i][0] - w / 2) + '" y="' + (PS[i][1] + 38) + '" width="' + w + '" height="21" rx="9" fill="#fff" ' + K + '/><text x="' + PS[i][0] + '" y="' + (PS[i][1] + 53) + '" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12.5" font-weight="800" fill="#22303c">' + c.esc(pal) + '</text>').join(''),
            alvos: PS.map(([x, y], i) => ({ i, nome: T('Serafim {n}', { n: i + 1 }), area: [x - 45, y - 32, 90, 66], svg: g(x, y + 26, SERAFIM(.86)) })).filter((a) => !feitos.includes(a.i)) };
        } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TEMPLO(true) + ALTAR(270, 194) + g(194, 150, SERAFIM(.94, true)) + '<g transform="translate(156 142) scale(-1 1)">' + TENAZ(0, 0) + '</g>' + g(110, 196, ISAIAS(1.2, 'ora')),
        sub: T('A brasa do altar'), pergunta: T('Isaías ficou com medo e disse: "Ai de mim! Os meus lábios são impuros." Um serafim tocou a boca dele com uma brasa do altar. O que isso queria dizer?'),
        opcoes: [T('Que a culpa dele foi tirada e ele foi perdoado'), T('Que ele nunca mais ia falar'), T('Que ele estava com frio')], certa: 0, ref: 'Isaías 6:5-7',
        explica: T('Era uma visão, e a brasa era um sinal: Deus limpou o pecado de Isaías e o preparou para falar em seu nome.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: TEMPLO() + g(160, 196, ISAIAS(1.3, 'cima')),
        sub: T('O chamado'), titulo: T('Monte a conversa'), texto: T('Isaías ouviu a voz do Senhor e respondeu na mesma hora. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('"A quem enviarei?'), T('Quem irá por nós?"'), T('"Eis-me aqui! Envia-me!"')] : [T('"A quem enviarei?'), T('Quem irá por nós?"'), T('Então eu disse:'), T('"Eis-me aqui!'), T('Envia-me!"')] });
      if (!c.vivo()) return;
      const NL = [3, 4, 5][nv], lx = (i) => 302 * (i + .5) / NL + 2;
      await Painel.tocar(el, { sub: T('A promessa da luz'), ref: 'Isaías 9:2', titulo: T('Acenda as lamparinas'), total: NL,
        texto: T('Isaías falou a um povo triste e com medo, como quem anda no escuro. Mas ele trouxe uma promessa de Deus. Toque nas lamparinas para acendê-las.'),
        fim: { titulo: T('Uma grande luz'), texto: T('"O povo que andava no escuro viu uma grande luz." Isaías falava de alguém que ainda ia chegar: o Messias, o Salvador que Deus prometeu.') },
        desenho: (n, feitos) => ({
          fundo: NOITE(n / NL) + Array.from({ length: NL }, (_, i) => g(lx(i) - 8, 186, POVO(i, .92, feitos.includes(i) ? (n >= NL ? 'cima' : 'abertos') : 'baixo'))).join('') + feitos.map((i) => LAMP(lx(i) + 18, 190, .9, true)).join(''),
          alvos: Array.from({ length: NL }, (_, i) => ({ i, nome: T('Lamparina {n}', { n: i + 1 }), area: [lx(i) - 28, 126, 62, 72], svg: LAMP(lx(i) + 18, 190, .9, false) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: D.ceu('dusk') + D.estrelas(26, 31, 90) + D.estrela(228, 40, 15) + D.morros(132, '#8a7aa8', '#6a5a8a') + D.chao(158, '#8a7a92') + BERCO(222, 184, 1.35) + g(86, 194, ISAIAS(1.28, 'aponta')),
        sub: T('O menino prometido'), titulo: T('Monte a promessa'), texto: T('Isaías escreveu isto uns 700 anos antes de Jesus nascer. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Um menino nos nasceu,'), T('um filho nos foi dado.'), T('Ele é o Príncipe da Paz.')] : [T('Um menino nos nasceu,'), T('um filho nos foi dado.'), T('O seu nome será'), T('Maravilhoso Conselheiro, Deus Forte,'), T('Pai da Eternidade, Príncipe da Paz.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: JERUSALEM('dawn') + g(98, 194, ISAIAS(1.24, 'abertos')) + ROLO(150, 160, .9) + D.ovelha(226, 192, 1.7),
        sub: T('O Servo do Senhor'), pergunta: T('Isaías também contou que o Salvador ia sofrer no nosso lugar, sem reclamar. Com o que ele o comparou?'),
        opcoes: [T('Com um cordeiro que fica calado'), T('Com um leão que ruge'), T('Com um rei cheio de soldados')], certa: 0, ref: 'Isaías 53:5-7',
        explica: T('"Todos nós andávamos sem rumo, como ovelhas." O Servo levou a nossa culpa, e pelas feridas dele fomos curados.') });
      if (!c.vivo()) return;
      const pares = [
        [T('A virgem terá um filho'), T('Maria deu à luz Jesus'), T('Isaías disse que ele seria Emanuel, que quer dizer "Deus conosco".'), 'Mateus 1:22-23'],
        [T('Uma luz vai brilhar na Galileia'), T('Jesus começou a ensinar na Galileia'), T('Jesus foi morar em Cafarnaum, junto ao mar, e ali anunciou o Reino de Deus.'), 'Mateus 4:13-16'],
        [T('Ficou calado como um cordeiro'), T('Jesus não se defendeu diante de Pilatos'), T('Acusaram Jesus de muitas coisas, e ele não respondeu nada. Pilatos ficou admirado.'), 'Mateus 27:12-14'],
        [T('Pelas feridas dele fomos curados'), T('Jesus morreu na cruz por nós'), T('Pedro lembrou estas palavras de Isaías ao falar da cruz.'), '1 Pedro 2:24'],
        [T('Foi sepultado com um rico'), T('José de Arimateia deu o seu túmulo'), T('José era um homem rico e pôs o corpo de Jesus no túmulo novo que era dele.'), 'Mateus 27:57-60']];
      erros += await Painel.ligar(el, { arte: JERUSALEM('gold') + g(92, 194, ISAIAS(1.2, 'aponta')) + ROLO(160, 150, 1.5) + g(232, 194, D.J(0, 0, { s: 1.28, a: 'abertos' })),
        sub: T('Promessa cumprida'), titulo: T('Ligue a promessa ao que aconteceu'), pares: pares.slice(0, [3, 4, 5][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('isaias'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: JERUSALEM('gold') + D.raios(214, 100, '#fff', .35) + g(96, 194, ISAIAS(1.26, 'cima')) + ROLO(150, 178, 1) + g(216, 194, D.J(0, 0, { s: 1.4, a: 'abertos' })),
        titulo: T('Deus cumpre o que promete'), texto: T('Isaías esperou por alguém que nunca chegou a ver. Nós sabemos o nome dele: Jesus! E, quando Deus chamar, também podemos dizer: "Eis-me aqui!"'),
        verso: T('Porque um menino nos nasceu, um filho nos foi dado; e seu nome se chama Maravilhoso, Conselheiro, Deus Forte, Pai da Eternidade, Príncipe da Paz.'), ref: 'Isaías 9:6', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
