/* Jesus vai voltar (Atos 1; João 14:1-6; Apocalipse 21–22). Uma aventura para as três últimas cenas da história.
   1. Quarenta dias (At 1:3). 2. Testemunhas até os confins da terra (1:8), com Painel.tocar. 3. A nuvem e os dois homens de branco (1:9-11).
   4. Quando? Só o Pai sabe (1:7; Mt 24:36). 5. A casa do Pai (Jo 14:2-3), com Painel.montar. 6. O caminho (14:5-6).
   7. Não haverá mais dor (Ap 21:4), com Painel.tocar. 8. O que João viu (Ap 21–22), com Painel.ligar. 9. Enquanto esperamos (At 1:14).
   Só o que a Bíblia diz: sem datas e sem suposições. Deus no trono não é desenhado: só a luz. Atos fala de "dois homens vestidos
   de branco", por isso eles estão sem asas. Na nova terra não há mar (21:1). */
Jogos.registrar('jesus-voltara', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const LUZ = (x, y, r, cor, op) => { const id = 'jv-' + Math.round(x) + '-' + Math.round(y) + '-' + Math.round(r); return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + cor + '" stop-opacity="' + op + '"/><stop offset=".55" stop-color="' + cor + '" stop-opacity="' + op * .5 + '"/><stop offset="1" stop-color="' + cor + '" stop-opacity="0"/></radialGradient><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + ')"/>'; };
  const DISC = (i, s, a, f, o) => D.P(0, 0, { c: ['#4f7a9a', '#8a6a4a', '#5a7a5a', '#6a6a9a', '#a87a4a', '#7a5a7a'][i % 6], b: '#c9a46a', k: i % 3, h: i % 4, d: i % 3 !== 2, a: a || 'baixo', s: s || 1.1, f, o });
  /* oliveira: tronco grosso e torcido, folhas verde-acinzentadas */
  const OLIV = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cy="1" rx="22" ry="4" fill="#000" opacity=".14"/><path d="M-9 0 Q-3 -10 -8 -22 L-14 -30 L-8 -31 L-2 -24 L4 -33 L10 -31 L5 -20 Q4 -9 10 0Z" fill="#8a7458" ' + K + '/><path d="M-26 -30 a11 11 0 0 1 5 -18 a15 15 0 0 1 25 -9 a13 13 0 0 1 21 13 a10 10 0 0 1 -5 17 q-9 5 -17 0 q-8 6 -15 0 q-8 4 -14 -3Z" fill="#8fa67a" ' + K + '/><path d="M-16 -40 q5 -5 10 0 M2 -47 q5 -5 10 0 M6 -34 q5 -4 9 0" stroke="#b9caa4" stroke-width="2" fill="none"/></g>';
  /* o monte das Oliveiras, com Jerusalém do outro lado do vale */
  const MONTE = (ceu, so) => D.ceu(ceu || 'day') + '<path d="M0 100 Q80 78 160 90 T330 82 V130 H0Z" fill="#d3c795"/>' + (so ? '' : '<g transform="translate(190 98)"><path d="M0 0 V-15 H8 V-20 H16 V-15 H40 V-20 H48 V-15 H72 V-20 H80 V-15 H104 V0Z" fill="#ead6a4" ' + K + ' stroke-width="1.800"/><path d="M34 -15 V-34 H62 V-15Z" fill="#fff8e6" ' + K + ' stroke-width="1.800"/><path d="M32 -34 H64 V-38 H32Z" fill="#ffc83a" ' + K + ' stroke-width="1.600"/><path d="M44 -15 V-26 H52 V-15" fill="#c9a24a" stroke="#22303c" stroke-width="1.400"/></g>') + '<path d="M-6 206 V122 Q70 104 160 118 T326 116 V206Z" fill="#a3bd72" ' + K + '/><path d="M20 160 q4 -8 8 0 M120 146 q4 -8 8 0 M210 176 q4 -8 8 0 M290 158 q4 -8 8 0" stroke="#7b9650" stroke-width="2" fill="none"/>' + OLIV(26, 146, 1.05) + OLIV(296, 144, 1);
  const NUVEM = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-46 8 a13 13 0 0 1 4 -24 a18 18 0 0 1 30 -10 a20 20 0 0 1 33 4 a14 14 0 0 1 21 14 a10 10 0 0 1 -2 18 Q0 18 -46 8Z" fill="#fff" stroke="#9fb6cc" stroke-width="2"/><path d="M-30 0 q8 -7 16 0 M2 -8 q9 -8 18 0" stroke="#c9d8e6" stroke-width="2.200" fill="none"/></g>';
  const BRANCO = (s, a, f) => D.P(0, 0, { c: '#ffffff', b: '#e6dcc0', k: 1, h: 0, a: a || 'aponta', s, f });
  /* sala no andar de cima, à noite */
  const SALA = '<rect width="320" height="200" fill="#c7a878"/><path d="M0 15 H320" stroke="#22303c" stroke-width="17"/><path d="M0 15 H320" stroke="#7a4f2c" stroke-width="12"/><path d="M34 54 h34 v38 h-34Z" fill="#26345a" ' + K + '/><path d="M46 54 V92 M57 54 V92" stroke="#7a4f2c" stroke-width="3"/><circle cx="51" cy="64" r="1.400" fill="#fff"/><path d="M110 62 q40 -7 80 0 M214 84 q40 7 84 0" stroke="#a98a5a" stroke-width="2" fill="none"/><rect y="152" width="320" height="50" fill="#94714a"/><path d="M0 152 H320" ' + K + '/>';
  const LAMP = (x, y, s) => LUZ(x + 14 * s, y - 12 * s, 90 * s, '#ffe08a', .75) + '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-15 3 Q-17 -8 -2 -8 Q9 -8 18 -5 L15 0 Q8 4 -15 3Z" fill="#c9774a" ' + K + '/><path d="M15 -6 q-6 -8 0 -17 q7 9 0 17Z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.500"/></g>';
  /* a cidade santa: muro de jaspe, portas de pérola, ouro, luz, o rio e a árvore da vida */
  const PORTA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-15 0 V-26 A15 15 0 0 1 15 -26 V0Z" fill="#fbf4f2" ' + K + '/><path d="M-9 0 V-24 A9 9 0 0 1 9 -24 V0Z" fill="#fff2b8" stroke="#22303c" stroke-width="1.600"/><path d="M-12 -30 a13 13 0 0 1 8 -8" stroke="#e9c9d6" stroke-width="2.200" fill="none"/></g>';
  const TORRE = (x, y, w, h) => '<path d="M' + x + ' ' + y + ' V' + (y - h) + ' H' + (x + w) + ' V' + y + 'Z" fill="#ffd96a" ' + K + ' stroke-width="1.900"/><path d="M' + (x + w * .66) + ' ' + y + ' V' + (y - h) + ' H' + (x + w) + ' V' + y + 'Z" fill="#e8b23a" opacity=".55"/><path d="M' + (x + w * .28) + ' ' + (y - h + 8) + ' h' + w * .22 + ' v8 h-' + w * .22 + 'Z" fill="#fff6d0" stroke="#b98a2a" stroke-width="1.200"/>';
  const VIDA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-4 0 Q-1 -12 -4 -22 H4 Q2 -12 5 0Z" fill="#8a5a33" ' + K + '/><path d="M-20 -22 a11 11 0 0 1 3 -18 a14 14 0 0 1 24 -8 a12 12 0 0 1 16 14 a9 9 0 0 1 -6 14 Q0 -12 -20 -22Z" fill="#6fbf6a" ' + K + '/><g stroke="#22303c" stroke-width="1.200"><circle cx="-10" cy="-30" r="3.200" fill="#e8503a"/><circle cx="2" cy="-40" r="3.200" fill="#f59b3a"/><circle cx="12" cy="-28" r="3.200" fill="#a24a8a"/><circle cx="0" cy="-24" r="3.200" fill="#ffd54a"/></g></g>';
  const CIDADE = () => '<rect width="320" height="200" fill="#bfe4fa"/>' + LUZ(160, 62, 190, '#fff3b0', 1) + '<path d="M-6 206 V132 Q80 116 160 122 T326 130 V206Z" fill="#a9d98a" ' + K + '/>' +
    [[76, 34, 26], [98, 48, 24], [120, 62, 26], [174, 62, 26], [198, 48, 24], [220, 34, 26]].map((t) => TORRE(t[0], 116, t[2], t[1])).join('') + '<circle cx="160" cy="62" r="25" fill="#fffdf0" opacity=".95"/>' + LUZ(160, 62, 62, '#ffffff', 1) +
    '<path d="M56 142 V104 H264 V142Z" fill="#a8d8c4" ' + K + '/><path d="M56 112 H264" stroke="#7ab8a0" stroke-width="2"/><g stroke="#22303c" stroke-width="1.100">' + ['#5a9a7a', '#3a6ac0', '#cfd8e0', '#3aa860', '#d98a5a', '#c0392b', '#d9c23a', '#5ab0a8', '#f0b84a', '#8ab84a', '#d9603a', '#8a5ab0'].map((cor, i) => '<rect x="' + (57 + i * 17.200) + '" y="136" width="17" height="6" fill="' + cor + '"/>').join('') + '</g>' + PORTA(98, 142, .8) + PORTA(160, 142, 1) + PORTA(222, 142, .8) +
    '<path d="M153 142 H167 Q176 160 160 172 Q148 182 170 206 H112 Q112 184 134 170 Q152 158 153 142Z" fill="#7fd0f2" ' + K + '/><path d="M158 150 q4 8 -3 14 M138 180 q-6 8 -5 18" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round"/>' + VIDA(88, 197, .92) + VIDA(210, 197, .92);
  const ROT = (x, y, t, tam) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (tam || 11) + '" font-weight="800" fill="#22303c" stroke="#fffdf4" stroke-width="3.400" paint-order="stroke" stroke-linejoin="round">' + t + '</text>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: MONTE('day') + g(160, 190, D.J(0, 0, { s: 1.65, a: 'abertos' })) + g(76, 188, DISC(0, 1.3, 'baixo')) + g(112, 194, DISC(1, 1.25, 'ora')) + g(214, 194, DISC(2, 1.25, 'baixo', true)) + g(252, 188, DISC(3, 1.3, 'baixo', true)),
        titulo: T('Quarenta dias'), fala: T('Jesus ressuscitou! Durante quarenta dias ele apareceu aos discípulos e falou do Reino de Deus. Um dia, levou-os ao monte das Oliveiras, perto de Jerusalém. Ele tinha uma missão para eles.'), ref: 'Atos 1:3', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const PT = [[52, 172], [132, 142], [196, 112], [268, 82]], NM = [T('Jerusalém'), T('Judeia'), T('Samaria'), T('Confins da terra')];
      const CASAS = [D.muralha(22, 182, 62, 20, '#ead6a4') + '<path d="M40 154 v-18 h26 v18Z" fill="#fff8e6" ' + K + '/><path d="M38 136 h30 v-5 h-30Z" fill="#ffc83a" ' + K + ' stroke-width="1.800"/>', D.casa(112, 150, 22, 18) + D.casa(134, 152, 18, 24, '#f1dcae'), D.casa(178, 120, 18, 14) + D.casa(196, 121, 15, 19, '#f1dcae'), D.barco(268, 78, .5)];
      await Painel.tocar(el, { sub: T('Uma grande missão'), ref: 'Atos 1:8', titulo: T('Leve a boa notícia cada vez mais longe'), total: 4,
        texto: T('Jesus disse que o Espírito Santo daria poder aos discípulos para falarem dele em muitos lugares. Toque no ponto dourado para seguir o caminho.'),
        fim: { titulo: T('A notícia chegou até nós!'), texto: T('Começou em Jerusalém e foi até lugares muito distantes. Quando você fala de Jesus a alguém, também faz parte dessa missão.') },
        desenho: (n) => ({
          fundo: D.ceu('day') + D.sol(40, 34, 14) + D.nuvem(112, 24, .7) + '<rect y="62" width="320" height="40" fill="#5fa8d6"/><path d="M0 62 H320" stroke="#22303c" stroke-width="2"/><path d="M196 74 h22 M298 88 h18 M224 92 h20" stroke="#e4f4fd" stroke-width="2" stroke-linecap="round"/><path d="M-6 206 V92 Q60 74 130 92 T238 98 Q284 108 326 100 V206Z" fill="#cfd992" ' + K + '/><path d="M-6 206 V140 Q70 116 150 146 T326 140 V206Z" fill="#b9cc7a" ' + K + '/><path d="M52 184 Q96 176 132 154 T196 122 Q232 112 262 98" fill="none" stroke="#f3e2b4" stroke-width="8" stroke-linecap="round"/><path d="M52 184 Q96 176 132 154 T196 122 Q232 112 262 98" fill="none" stroke="#b99a5a" stroke-width="1.800" stroke-dasharray="5 6"/>' +
            PT.map((p, i) => (i < n ? LUZ(p[0], p[1] - 12, 44, '#ffe27a', .95) : '') + CASAS[i]).join('') + PT.map((p, i) => i < n ? ROT([54, 134, 200, 262][i], [194, 166, 135, 52][i], NM[i]) : '').join('') + g(286, 192, DISC(0, 1.05, 'aponta', true)) + g(252, 194, DISC(1, 1, 'baixo', true)),
          alvos: n >= 4 ? [] : [{ i: n, nome: NM[n], area: [PT[n][0] - 34, PT[n][1] - 40, 68, 54], svg: D.an('an-pulsa', '<circle cx="' + PT[n][0] + '" cy="' + (PT[n][1] - 14) + '" r="9.500" fill="#ffc83a" ' + K + ' stroke-width="2"/>') }] }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: MONTE('day', true) + LUZ(160, 44, 100, '#fffbe0', 1) + D.an('an-flutua', g(160, 80, D.J(0, 0, { s: 1.15, a: 'cima' })) + NUVEM(160, 78, 1.05)) + g(66, 192, DISC(0, 1.2, 'cima')) + g(100, 196, DISC(1, 1.2, 'baixo')) + g(136, 194, DISC(5, 1.15, 'aponta')) + g(206, 194, BRANCO(1.35, 'aponta', true)) + g(248, 192, BRANCO(1.35, 'baixo', true)),
        sub: T('Jesus sobe ao céu'), pergunta: T('Uma nuvem encobriu Jesus, e os discípulos ficaram olhando para o céu. Então dois homens vestidos de branco apareceram. O que eles disseram?'),
        opcoes: [T('Jesus voltará do mesmo jeito que vocês o viram subir'), T('Fiquem aqui olhando para cima todos os dias'), T('Jesus nunca mais vai voltar')], certa: 0, ref: 'Atos 1:9-11',
        explica: T('Essa é uma promessa de Deus. O mesmo Jesus que subiu ao céu vai voltar!') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('dawn') + D.sol(160, 92, 20) + '<path d="M0 108 Q80 82 160 96 T330 90 V150 H0Z" fill="#b9a9b8"/>' + '<path d="M-6 206 V140 Q80 120 160 132 T326 134 V206Z" fill="#a3bd72" ' + K + '/>' + OLIV(40, 164, 1.2) + OLIV(286, 160, 1.1) + g(128, 192, DISC(0, 1.5, 'aponta')) + g(186, 194, DISC(2, 1.5, 'baixo', true)) + g(228, 194, DISC(4, 1.45, 'baixo', true)),
        sub: T('Quando será?'), pergunta: T('Quem sabe o dia em que Jesus vai voltar?'),
        opcoes: [T('Só Deus Pai sabe'), T('Os discípulos descobriram'), T('Está escrito no calendário')], certa: 0, ref: 'Mateus 24:36',
        explica: T('Jesus disse que esse dia pertence ao Pai. Se alguém marcar uma data, não acredite. E não precisa ter medo: quem volta é Jesus, que ama você.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: SALA + LAMP(150, 134, 1) + g(84, 192, D.J(0, 0, { s: 1.75, a: 'aponta' })) + '<path d="M118 152 H206 V160 H118Z" fill="#a66a3a" ' + K + '/><path d="M126 160 V184 M198 160 V184" stroke="#22303c" stroke-width="7"/><path d="M126 160 V184 M198 160 V184" stroke="#a66a3a" stroke-width="3.600"/><path d="M137 152 v-8 h26 v8Z" fill="#8a5a32" ' + K + ' stroke-width="1.800"/>' + g(232, 194, DISC(4, 1.5, 'baixo', true)) + g(276, 192, DISC(2, 1.5, 'ora', true)),
        sub: T('A promessa'), titulo: T('Monte o que Jesus prometeu'), texto: T('Antes da cruz, os discípulos estavam tristes. Jesus falou da casa do Pai, onde há muitas moradas. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Vou preparar um lugar para vocês.'), T('Virei outra vez'), T('e levarei vocês comigo.')] : [T('Vou preparar um lugar para vocês.'), T('Virei outra vez'), T('e levarei vocês comigo,'), T('para que estejam também'), T('onde eu estiver.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA + LAMP(270, 146, 1.1) + '<path d="M252 152 H304" ' + K + '/>' + g(116, 192, D.J(0, 0, { s: 1.85, a: 'abertos' })) + g(222, 194, DISC(4, 1.75, 'abertos', true)),
        sub: T('A pergunta de Tomé'), pergunta: T('Tomé perguntou: "Senhor, como podemos saber o caminho?" O que Jesus respondeu?'),
        opcoes: [T('Eu sou o caminho, a verdade e a vida'), T('Procurem um mapa bem antigo'), T('Só os mais fortes conseguem chegar')], certa: 0, ref: 'João 14:5-6',
        explica: T('O caminho até o Pai não é uma estrada: é uma pessoa. Quem confia em Jesus já está no caminho certo.') });
      if (!c.vivo()) return;
      const NU = [[62, 52, T('Lágrimas')], [236, 44, T('Dor')], [84, 116, T('Choro')], [226, 112, T('Morte')]];
      await Painel.tocar(el, { sub: T('Tudo novo'), ref: 'Apocalipse 21:1-5', titulo: T('O que não vai mais existir?'), total: 4,
        texto: T('Muitos anos depois, Deus mostrou ao apóstolo João como será o novo céu e a nova terra. Toque em cada nuvem escura para ver o que vai acabar.'),
        fim: { titulo: T('Deus fará novas todas as coisas'), texto: T('Deus vai enxugar toda lágrima. Não haverá mais morte, nem choro, nem dor. E o melhor de tudo: Deus vai morar com o seu povo!') },
        desenho: (n, feitos) => ({
          fundo: CIDADE() + (n < 4 ? '<rect width="320" height="200" fill="#2c3a58" opacity="' + [.5, .38, .25, .12][n] + '"/>' : ''),
          alvos: NU.map((p, i) => ({ i, nome: p[2], area: [p[0] - 56, p[1] - 32, 112, 56], svg: '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(1.120)"><path d="M-46 8 a13 13 0 0 1 4 -24 a18 18 0 0 1 30 -10 a20 20 0 0 1 33 4 a14 14 0 0 1 21 14 a10 10 0 0 1 -2 18 Q0 18 -46 8Z" fill="#6d7b90" ' + K + '/></g>' + ROT(p[0], p[1] + 2, p[2], 13) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const pares = [
        [T('As portas'), T('Nunca se fecham'), T('São doze portas, cada uma feita de uma pérola. Ali não haverá noite.'), 'Apocalipse 21:21-25'],
        [T('A luz'), T('Vem da glória de Deus'), T('A cidade não precisa de sol nem de lua: Deus a ilumina, e o Cordeiro, que é Jesus, é a sua lâmpada.'), 'Apocalipse 21:23'],
        [T('O rio'), T('Tem a água da vida'), T('É claro como cristal e sai do trono de Deus e do Cordeiro.'), 'Apocalipse 22:1'],
        [T('A árvore da vida'), T('Dá fruto todos os meses'), T('Suas folhas servem para a cura das nações.'), 'Apocalipse 22:2'],
        [T('Os servos de Deus'), T('Verão o rosto dele'), T('Essa é a maior alegria: estar com Deus para sempre.'), 'Apocalipse 22:3-5']];
      erros += await Painel.ligar(el, { arte: CIDADE(), sub: T('A cidade santa'), titulo: T('Ligue ao que João viu'), pares: pares.slice(0, [3, 4, 5][nv]) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA + LAMP(276, 126, 1) + '<path d="M250 132 H308 V139 H250Z" fill="#8a5a32" ' + K + '/>' + g(46, 192, DISC(0, 1.4, 'ora', false, 1)) + g(92, 196, D.P(0, 0, { c: '#4a7ab0', b: '#d9c7a0', m: 1, v: '#e9f0f7', k: 1, a: 'ora', o: 1, s: 1.35 })) + g(140, 192, DISC(1, 1.4, 'ora', false, 1)) + g(186, 196, D.P(0, 0, { c: '#8a5a7a', b: '#e9d8b4', m: 1, v: '#e9d8b4', k: 2, a: 'ora', o: 1, s: 1.35, f: true })) + g(232, 192, DISC(5, 1.4, 'ora', true, 1)),
        sub: T('Enquanto esperamos'), pergunta: T('Os discípulos voltaram para Jerusalém e ficaram juntos em oração. Como podemos esperar Jesus?'),
        opcoes: [T('Orando, amando e falando dele'), T('Parados, sem fazer nada'), T('Com medo e escondidos')], certa: 0, ref: 'Atos 1:12-14',
        explica: T('Esperar Jesus é viver com ele todos os dias: conversar com Deus, ler a Bíblia, ajudar as pessoas e contar a boa notícia.') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('jesus'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CIDADE() + g(36, 194, DISC(0, 1.15, 'cima')) + g(282, 194, D.P(0, 0, { c: '#d98a3a', m: 1, k: 2, h: 1, s: 1.05, a: 'cima', f: true })) + g(254, 198, D.P(0, 0, { c: '#4f9ac0', k: 1, h: 0, s: .8, a: 'cima', f: true })),
        titulo: T('Vem, Senhor Jesus!'), texto: T('A Bíblia começa com Deus criando o mundo e termina com uma promessa: Jesus vai voltar. Quem confia nele pode esperar com alegria!'),
        verso: T('Certamente logo venho.'), ref: 'Apocalipse 22:20', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
