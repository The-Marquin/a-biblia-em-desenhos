/* O centurião e a viúva de Naim (Lucas 7:1-17). Aventura em etapas:
   1. Um servo doente em Cafarnaum (7:1-2). 2. O pedido (7:3-4). 3. A sinagoga (7:5), com Painel.tocar. 4. "Não precisa entrar" (7:6).
   5. A fé do centurião (7:7), com Painel.montar. 6. "Vai!", "Vem!", "Faz isto!" (7:8), com Painel.tocar. 7. Jesus admirado (7:9).
   8. O servo curado (7:10). 9. Na porta de Naim (7:11-12). 10. "Não chore" (7:13). 11. "Jovem, levante-se!" (7:14), com Painel.montar.
   12. A alegria se espalha (7:15-17), com Painel.tocar. 13. Para pensar. 14. Quem foi quem, com Painel.ligar.
   Época: Cafarnaum tinha casas de pedra escura (basalto) à beira do lago. O centurião comandava uns cem soldados e usava a crista do
   capacete atravessada. Naim fica na encosta de um monte, na Galileia; o corpo era levado numa padiola aberta, para fora da cidade.
   Cuidado com as crianças: o jovem aparece como quem dorme, e o fim não promete que toda pessoa volta agora. */
Jogos.registrar('centuriao', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const JESUS = (s, a, f) => D.J(0, 0, { a: a || 'baixo', s, f });
  const CHEFE = (s, a, f) => R.romano({ chefe: true, s, a, f });
  const SOLDADO = (i, s, a, f) => R.romano({ k: i % 3, h: i, s, a, f });
  const POVO = R.galileu;
  const ANCIAO = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#e9e0c8', '#cfd6dd'][i % 2], b: '#5f7f9a', k: 1 + i % 2, h: 3, d: true, u: '#fbf6ea', a: a || 'baixo', s, f }), R.barra('#4a6a86', '#f2e3b8') + R.LISTRAS);
  const VIUVA = (s, a, f) => R.veste(D.P(0, 0, { c: '#5a5468', b: '#3e3a4a', m: 1, v: '#7d768e', k: 1, h: 2, a: a || 'baixo', s, f }), R.barra('#3e3a4a', '#a9a2bb'));
  const JOVEM_O = { c: '#f1ead8', b: '#cbb98e', k: 1, h: 0 };
  const JOVEM = (s, a, f) => R.veste(D.P(0, 0, Object.assign({}, JOVEM_O, { a: a || 'baixo', s, f })), R.barra('#cbb98e', '#fffaf0'));
  const SERVO = (s, a, f) => R.veste(D.P(0, 0, { c: '#7f9a6a', b: '#5a3a1c', k: 2, h: 0, a: a || 'baixo', s, f }), R.barra('#4f6a3c', '#e8d3a0'));
  /* Cafarnaum: casas de basalto na margem do lago */
  const CAFARNAUM = (ceu) => D.ceu(ceu || 'day') + '<path d="M0 88 Q50 66 104 78 T210 72 T320 80 V104 H0Z" fill="#a8b48a" ' + K + '/><path d="M0 98 H320 V132 H0Z" fill="#5fa3c9"/><path d="M0 98 H320" ' + K + ' stroke-width="1.8"/><g class="jg-onda"><path d="M22 110 q8 -3 16 0 M96 116 q8 -3 16 0 M180 108 q8 -3 16 0 M250 118 q8 -3 16 0" stroke="#dff0fa" stroke-width="1.800" fill="none"/></g>' +
    '<path d="M0 126 Q90 118 180 126 T320 122 V200 H0Z" fill="#d8c594" ' + K + '/>' + E.casa(4, 138, 46, 40, '#8d8984') + E.casa(46, 134, 36, 30, '#9c978f') + E.casa(240, 134, 38, 32, '#9c978f') + E.casa(274, 138, 46, 44, '#8d8984', '#b5653a') + D.palmeira(98, 134, .7) +
    '<path d="M30 160 q18 -4 36 0 M140 152 q18 -4 36 0 M230 168 q18 -4 36 0 M88 186 q18 -4 36 0" stroke="#bda873" stroke-width="2" fill="none"/>';
  /* a casa do centurião, por dentro */
  const QUARTO = (noite) => '<rect width="320" height="200" fill="#e6d3ab"/><path d="M0 112 H320 V152 H0Z" fill="#b5533f"/><path d="M0 112 H320 M0 106 H320" stroke="#7a2f22" stroke-width="2.400"/><path d="M130 100 V44 Q130 24 160 24 Q190 24 190 44 V100Z" fill="' + (noite ? '#34406e' : '#a9dcf2') + '" ' + K + '/><path d="M132 98 V82 Q160 74 188 84 V98Z" fill="#7fae7a"/><path d="M122 100 H198 V107 H122Z" fill="#c9a66a" ' + F + '/>' +
    [40, 280].map((x) => '<path d="M' + (x - 7) + ' 152 V34 H' + (x + 7) + ' V152Z" fill="#f4ead2" ' + F + '/><path d="M' + (x - 12) + ' 34 v-9 h24 v9Z M' + (x - 11) + ' 152 v-8 h22 v8Z" fill="#dcc594" ' + F + '/>').join('') + '<rect y="152" width="320" height="48" fill="#c99a68"/><path d="M0 152 H320" ' + K + '/><path d="M0 168 H320 M0 184 H320 M50 152 L34 200 M110 152 L102 200 M170 152 V200 M230 152 L240 200 M288 152 L306 200" stroke="#a5784a" stroke-width="1.500"/>';
  const LEITO = (x, y, s, bem) => g(x, y, s, '<path d="M-54 0 V-20 M66 0 V-16" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M-54 0 V-20 M66 0 V-16" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/><path d="M-58 -10 H70 V-17 H-58Z" fill="#a8703c" ' + K + '/>' + (bem ? '<path d="M-52 -17 Q-52 -27 -38 -27 Q-24 -27 -24 -17Z" fill="#f1e2bd" ' + F + '/><path d="M-20 -17 Q0 -26 30 -22 Q56 -22 60 -17Z" fill="#5a8a9a" ' + F + '/>' : g(0, -16, 1, R.dorme(0, 0, 1, { cor: '#5a8a9a', pele: '#a56b43', cab: '#2a1a10', lista: '#e8d3a0' }))));
  const SUPORTE = (x, y) => '<path d="M' + (x - 9) + ' ' + y + ' h18 v4 h-18Z M' + (x - 5) + ' ' + (y + 4) + ' h10 l-3 5 h-4Z" fill="#8a5a32" ' + F + ' stroke-width="1.200"/>';
  const BACIA = (x, y) => g(x, y, 1, '<path d="M-14 -9 H14 Q11 1 0 1 Q-11 1 -14 -9Z" fill="#c9774a" ' + F + '/><ellipse cy="-9" rx="14" ry="3.600" fill="#8cc6e6" ' + F + '/><path d="M4 -10 q10 -4 14 3 l-4 6 q-4 -5 -9 -4Z" fill="#fffaf0" ' + F + '/>');
  /* Naim: a cidade no alto da encosta, com o portão */
  const NAIM = (ceu) => D.ceu(ceu || 'day') + '<path d="M0 96 Q54 40 112 74 T232 62 T320 84 V130 H0Z" fill="#b9bf8a" ' + K + '/><path d="M0 128 Q160 112 320 126 V200 H0Z" fill="#dcc48c" ' + K + '/>' + E.casa(214, 86, 34, 26, '#e6cd9c') + E.casa(258, 84, 40, 32, '#d9bd88') + E.casa(188, 90, 26, 20, '#ecd8ac') +
    R.muro(176, 134, 144, 46, '#dcc08c', true) + '<path d="M214 136 V104 Q214 88 234 88 Q254 88 254 104 V136Z" fill="#6b4a30" ' + K + '/><path d="M219 136 V106 Q219 93 234 93 Q249 93 249 106 V136Z" fill="#c9b27a"/>' + '<path d="M214 134 Q160 150 60 158 Q20 164 0 176 V200 H150 Q240 176 256 134Z" fill="#ecd9ac"/><path d="M60 158 Q160 150 214 134 M150 200 Q240 176 256 134" stroke="#c4a96c" stroke-width="2" fill="none"/>' + D.arvore(26, 132, .8) + D.arbusto(66, 134, .6) + D.arvore(150, 128, .6);
  /* padiola aberta, com o jovem deitado ou sentado */
  const PADIOLA = (x, y, s, vivo) => g(x, y, s, '<path d="M-66 -3 H78" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M-66 -3 H78" stroke="#a8703c" stroke-width="3.800" stroke-linecap="round"/>' + (vivo ? '<path d="M-44 -5 L-38 -12 H54 L58 -5Z" fill="#efe6d0" ' + F + '/>' + g(4, -11, 1, E.sentado(0, 0, 1.05, '#f1ead8', JOVEM(1, vivo))) : R.dorme(0, -5, 1, { cor: '#fbf7ec', pele: '#c98d62', cab: '#2a1a10', lista: '#cfc3a4' })));
  const VISTO = (x, y) => g(x, y, 1, '<circle r="10" fill="#2f8a5a" ' + F + '/><path d="M-4.500 .5 l3 3.500 l6 -7" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: QUARTO() + BACIA(66, 176) + LEITO(118, 190, 1.25) + g(258, 195, 1, CHEFE(1.7, 'baixo', true)),
        titulo: T('O centurião e a viúva de Naim'), fala: T('Em Cafarnaum morava um centurião, um chefe de cem soldados romanos. Ele gostava muito de um servo que trabalhava na casa dele. Mas o servo ficou tão doente que ia morrer.'), ref: 'Lucas 7:1-2', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAFARNAUM() + D.sol(200, 30, 13) + g(82, 194, 1, CHEFE(1.65, 'aponta')) + g(184, 192, 1, ANCIAO(0, 1.5, 'baixo', true)) + g(238, 194, 1, ANCIAO(1, 1.5, 'abertos', true)),
        sub: T('O pedido'), pergunta: T('O centurião ouviu falar de Jesus. O que ele fez?'),
        opcoes: [T('Pediu que os líderes dos judeus fossem falar com Jesus'), T('Mandou os soldados prenderem Jesus'), T('Desistiu do servo')], certa: 0, ref: 'Lucas 7:3-4',
        explica: T('O centurião era estrangeiro, mas os líderes falaram muito bem dele: "Ele merece a sua ajuda, porque ama o nosso povo."') });
      if (!c.vivo()) return;
      /* a sinagoga: base escura de basalto, paredes claras, colunas, porta, telhado e bancos */
      const BASE = '<path d="M70 156 V146 H250 V156Z M60 166 V156 H260 V166Z" fill="#8d8984" ' + K + '/>';
      const PECAS = [
        [T('A parede de pedra'), '<path d="M84 146 V74 H236 V146Z" fill="#ecdcb6" ' + K + '/><path d="M84 92 H236 M84 110 H236 M84 128 H236 M110 74 V92 M196 74 V92 M98 92 V110 M214 92 V110 M112 110 V128 M202 110 V128" stroke="#cbb684" stroke-width="1.500"/>', '<path d="M-16 0 V-24 H16 V0Z" fill="#ecdcb6" ' + F + '/><path d="M-16 -12 H16 M-3 -24 V-12 M6 -12 V0" stroke="#cbb684" stroke-width="1.600"/>'],
        [T('A porta de madeira'), '<path d="M142 146 V108 Q142 92 160 92 Q178 92 178 108 V146Z" fill="#8a5a32" ' + K + '/><path d="M160 93 V146 M150 100 V146 M170 100 V146" stroke="#5e3b1d" stroke-width="1.500"/><circle cx="156" cy="124" r="2" fill="#f2cf5b"/><circle cx="164" cy="124" r="2" fill="#f2cf5b"/>', '<path d="M-10 0 V-20 Q-10 -30 0 -30 Q10 -30 10 -20 V0Z" fill="#8a5a32" ' + F + '/><path d="M0 -30 V0" stroke="#5e3b1d" stroke-width="1.600"/>'],
        [T('As colunas'), R.colunata(98, 82, 146, 7) + R.colunata(126, 82, 146, 7) + R.colunata(194, 82, 146, 7) + R.colunata(222, 82, 146, 7), g(0, 0, 1, R.colunata(-9, -26, 0, 4) + R.colunata(10, -26, 0, 4))],
        [T('O telhado'), '<path d="M72 76 L160 38 L248 76Z" fill="#c9774a" ' + K + '/><path d="M96 74 L160 47 L224 74Z" fill="#ecdcb6" ' + F + '/><path d="M160 53 l3.500 7 7.500 .8 -5.500 5 1.600 7.200 -7.100 -3.800 -7.100 3.800 1.600 -7.200 -5.500 -5 7.500 -.8Z" fill="#e8b23a" stroke="#22303c" stroke-width="1"/>', '<path d="M-20 0 L0 -18 L20 0Z" fill="#c9774a" ' + F + '/>'],
        [T('Os degraus'), '<path d="M130 166 V156 H190 V166Z M122 176 V166 H198 V176Z" fill="#b8b2a8" ' + K + '/>', '<path d="M-12 -9 V-18 H12 V-9Z M-18 0 V-9 H18 V0Z" fill="#b8b2a8" ' + F + '/>'],
        [T('As lamparinas'), SUPORTE(112, 122) + R.lampada(109, 120, .55) + SUPORTE(208, 122) + R.lampada(205, 120, .55), R.lampada(-4, -4, 1)]];
      const NP = [4, 5, 6][nv], PX = Array.from({ length: NP }, (_, i) => 160 + (i - (NP - 1) / 2) * 52);
      const FANTASMA = '<path d="M84 146 V76 L160 38 L236 76 V146" fill="#fff" fill-opacity=".3" stroke="#8a7a50" stroke-width="2" stroke-dasharray="6 5"/>';
      const ORDEM = [0, 3, 2, 1, 4, 5];
      await Painel.tocar(el, { sub: T('Um presente para o povo'), ref: 'Lucas 7:5', titulo: T('Ajude a construir a sinagoga'), total: NP,
        texto: T('O centurião tinha construído uma sinagoga, a casa onde o povo orava e ouvia a palavra de Deus. Toque em cada parte para pôr no lugar.'),
        fim: { titulo: T('Que bonita!'), texto: T('Ele não era judeu, mas amava aquele povo e o Deus deles. E mostrou isso com uma boa ação.') },
        desenho: (n, feitos) => ({ fundo: CAFARNAUM(n >= NP ? 'gold' : 'day') + BASE + (n >= NP ? '' : FANTASMA) + ORDEM.filter((i) => feitos.includes(i)).map((i) => PECAS[i][1]).join('') + (n >= NP ? g(52, 196, 1, CHEFE(1.5, 'abertos')) + g(272, 196, 1, ANCIAO(0, 1.4, 'cima', true)) : ''),
          alvos: PX.map((x, i) => ({ i, nome: PECAS[i][0], area: [x - 25, 154, 50, 46], svg: '<ellipse class="an-pulsa" cx="' + x + '" cy="195" rx="24" ry="5" fill="#ffd54a" opacity=".85"/>' + g(x, 195, 1, PECAS[i][2]) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAFARNAUM() + g(36, 186, 1, POVO(0, 1.2)) + g(76, 190, 1, POVO(1, 1.25)) + g(132, 196, 1, JESUS(1.7)) + g(212, 194, 1, POVO(4, 1.5, 'aponta', true)) + g(262, 192, 1, POVO(2, 1.4, 'abertos', true)),
        sub: T('No caminho'), pergunta: T('Jesus já estava perto da casa quando uns amigos do centurião chegaram com um recado. Qual era?'),
        opcoes: [T('"Senhor, não mereço que entre na minha casa."'), T('"Senhor, venha mais depressa!"'), T('"Senhor, não precisamos mais de ajuda."')], certa: 0, ref: 'Lucas 7:6',
        explica: T('Ele mandava em muita gente, mas era humilde. Sabia que Jesus era muito maior do que ele.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: QUARTO() + D.raios(160, 60, '#fff', .2) + LEITO(104, 192, 1.1) + g(238, 196, 1, CHEFE(1.8, 'aponta', true)),
        sub: T('Uma grande fé'), titulo: T('Monte o recado do centurião'), texto: T('Ele acreditava que Jesus podia curar mesmo de longe. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Senhor,'), T('diga só uma palavra,'), T('e o meu servo ficará bom.')] : [T('Senhor,'), T('não precisa vir até aqui:'), T('diga só uma palavra,'), T('e o meu servo'), T('ficará bom.')] });
      if (!c.vivo()) return;
      const ORD = [[T('"Vá!"'), 54, 'aponta'], [T('"Venha!"'), 186, 'abertos'], [T('"Faça isto!"'), 268, 'cima']];
      await Painel.tocar(el, { sub: T('Quem manda e quem obedece'), ref: 'Lucas 7:8', titulo: T('Dê as ordens aos soldados'), total: 3,
        texto: T('O centurião explicou: "Quando digo a um soldado: vá, ele vai." Toque em cada soldado e veja o que ele faz.'),
        fim: { titulo: T('Na mesma hora!'), texto: T('Os soldados obedeciam à palavra do centurião. Ele entendeu que até as doenças obedecem à palavra de Jesus!') },
        desenho: (n, feitos) => ({ fundo: CAFARNAUM() + feitos.map((i) => i === 0 ? g(26, 172, 1, SOLDADO(0, 1.15, 'baixo', true)) + '<path d="M84 186 q-16 6 -34 -4" stroke="#e8703a" stroke-width="3" stroke-dasharray="5 5" fill="none" stroke-linecap="round"/>' : i === 1 ? g(176, 197, 1, SOLDADO(1, 1.55, 'baixo', true)) : E.jarro(228, 197, .8) + g(262, 192, 1, SOLDADO(2, 1.45, 'segura')) + g(262, 164, 1, E.saco(0, 0, .9))).join('') + g(118, 178, 1, CHEFE(1.35, 'aponta')) + feitos.map((i) => VISTO([48, 204, 290][i], [104, 104, 106][i])).join(''),
          alvos: ORD.map((o, i) => ({ i, nome: o[0], area: [o[1] - 30, 98, 60, 98], svg: '<ellipse class="an-pulsa" cx="' + o[1] + '" cy="193" rx="28" ry="6" fill="#ffd54a" opacity=".85"/>' + g(o[1], 192, 1, SOLDADO(i, 1.4, 'baixo', i > 0)) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAFARNAUM('gold') + g(34, 184, 1, POVO(0, 1.2, 'baixo')) + g(74, 190, 1, POVO(3, 1.3, 'abertos')) + g(160, 196, 1, JESUS(1.85, 'abertos')) + g(236, 190, 1, POVO(4, 1.35, 'baixo', true)) + g(282, 186, 1, POVO(5, 1.25, 'cima', true)),
        sub: T('Jesus ficou admirado'), pergunta: T('Jesus olhou para a multidão que ia com ele. O que ele disse sobre o centurião?'),
        opcoes: [T('"Nem em Israel encontrei uma fé tão grande!"'), T('"Ele precisa vir falar comigo primeiro."'), T('"Ele não é do nosso povo."')], certa: 0, ref: 'Lucas 7:9',
        explica: T('Jesus ama gente de todos os povos. Fé é confiar nele e na palavra dele.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: QUARTO() + D.raios(160, 60, '#fff', .3) + LEITO(74, 176, .85, true) + g(170, 195, 1, SERVO(1.7, 'cima')) + g(240, 196, 1, CHEFE(1.75, 'abertos', true)) + g(294, 188, 1, POVO(4, 1.3, 'cima', true)),
        sub: T('De volta para casa'), titulo: T('O servo está bom!'), fala: T('Quando os amigos voltaram, encontraram o servo curado e com saúde. Jesus nem precisou entrar na casa: a palavra dele tem poder em qualquer lugar.'), ref: 'Lucas 7:10', botao: T('Seguir para Naim') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: NAIM() + g(40, 192, 1, JESUS(1.55)) + g(150, 176, 1, POVO(4, 1.35)) + g(284, 176, 1, POVO(2, 1.35, 'baixo', true)) + PADIOLA(212, 156, .9) + g(108, 194, 1, VIUVA(1.45, 'ora')) + g(306, 194, 1, POVO(3, 1.2, 'baixo', true)),
        sub: T('Na porta da cidade'), titulo: T('Um dia muito triste'), fala: T('Logo depois, Jesus foi a uma cidade chamada Naim. Perto do portão, ele encontrou uma multidão triste. O filho único de uma viúva tinha morrido, e agora ela estava sozinha.'), ref: 'Lucas 7:11-12' });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: NAIM() + g(116, 196, 1, JESUS(1.8, 'aponta')) + g(196, 195, 1, VIUVA(1.7, 'ora', true)) + g(264, 188, 1, POVO(3, 1.3, 'baixo', true)) + g(300, 184, 1, POVO(2, 1.2, 'baixo', true)) + g(40, 186, 1, POVO(0, 1.25)),
        sub: T('O coração de Jesus'), pergunta: T('Quando Jesus viu aquela mãe, teve muita pena dela. O que ele disse?'),
        opcoes: [T('"Não chore."'), T('"Volte outro dia."'), T('"Quem é você?"')], certa: 0, ref: 'Lucas 7:13',
        explica: T('Ela não pediu nada. Foi Jesus quem viu a tristeza dela e chegou perto. Chorar não é errado, e Jesus se importa com quem chora.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: NAIM('gold') + E.luz(190, .22) + g(140, 180, 1, POVO(4, 1.3, 'baixo')) + g(300, 180, 1, POVO(2, 1.3, 'baixo', true)) + PADIOLA(218, 162, .98) + g(22, 190, 1, VIUVA(1.3, 'ora')) + g(82, 197, 1, JESUS(1.8, 'abertos')),
        sub: T('Todos pararam'), titulo: T('Monte as palavras de Jesus'), texto: T('Jesus tocou na padiola, e os homens que a levavam pararam. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Jovem,'), T('eu lhe digo:'), T('levante-se!')] : [T('Jovem,'), T('eu'), T('lhe digo:'), T('levante-se!')] });
      if (!c.vivo()) return;
      const NG = [4, 5, 6][nv], GENTE = [[26, 188, 0], [296, 188, 5], [66, 180, 3], [258, 180, 2], [104, 192, 4], [226, 194, 1]].slice(0, NG);
      await Painel.tocar(el, { sub: T('De volta para a mãe'), ref: 'Lucas 7:15-17', titulo: T('Espalhe a alegria'), total: NG,
        texto: T('O jovem se sentou e começou a falar! Jesus o entregou à sua mãe. Toque em cada pessoa para ela louvar a Deus.'),
        fim: { titulo: T('Deus visitou o seu povo!'), texto: T('Foi o que todos disseram, admirados. E a notícia correu por toda aquela região.') },
        desenho: (n, feitos) => ({ fundo: NAIM(n >= NG ? 'gold' : 'day') + (n >= NG ? D.raios(166, 90, '#fff', .3) : '') + GENTE.map((p, i) => [p, i]).filter((q) => feitos.includes(q[1])).map(([p]) => g(p[0], p[1], 1, POVO(p[2], 1.25, 'cima', p[0] > 160))).join(''),
          frente: R.abraco(166, 196, 1.45, JOVEM(1), VIUVA(1), '#f1ead8', '#5a5468', '#d99a6c', '#d99a6c'),
          alvos: GENTE.map((p, i) => ({ i, nome: T('Pessoa {n}', { n: i + 1 }), area: [p[0] - 23, p[1] - 80, 46, 84], svg: '<ellipse class="an-pulsa" cx="' + p[0] + '" cy="' + (p[1] + 1) + '" rx="22" ry="5" fill="#ffd54a" opacity=".85"/>' + g(p[0], p[1], 1, POVO(p[2], 1.25, 'baixo', p[0] > 160)) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('sunset') + D.morros(118, '#d6c79a', '#b7bd84') + D.arvore(48, 150, 1.4) + g(140, 196, 1, R.veste(D.P(0, 0, { c: '#5a86ad', b: '#c9b06a', k: 1, h: 0, a: 'ora', s: 1.45 }), R.barra('#3a5f80', '#f0e2b8'))) + g(204, 196, 1, R.veste(D.P(0, 0, { c: '#c0703f', b: '#7a4a24', k: 2, h: 2, m: 1, a: 'abertos', s: 1.45, f: true }), R.barra('#7f4522', '#f0d9a4'))),
        sub: T('Para pensar'), pergunta: T('Um amigo está muito triste porque perdeu alguém que amava. O que combina com esta história?'),
        opcoes: [T('Ficar perto, dar um abraço e orar com ele'), T('Mandar ele parar de chorar'), T('Fazer de conta que não vi')], certa: 0, ref: 'Lucas 7:13',
        explica: T('Hoje sentimos saudade de quem morreu. Mas Jesus é mais forte do que a morte e prometeu vida eterna a quem crê nele. E, quando a tristeza é grande, fale também com um adulto de confiança.') });
      if (!c.vivo()) return;
      const pares = [
        [T('O centurião'), T('Confiou na palavra de Jesus'), T('Ele acreditou que Jesus podia curar até de longe.'), 'Lucas 7:7'],
        [T('A viúva de Naim'), T('Recebeu o filho de volta'), T('Jesus viu a tristeza dela e se aproximou.'), 'Lucas 7:15'],
        [T('Os amigos'), T('Levaram o recado a Jesus'), T('Quando voltaram, encontraram o servo curado.'), 'Lucas 7:6'],
        [T('A multidão'), T('Louvou a Deus'), T('Todos disseram: "Deus visitou o seu povo!"'), 'Lucas 7:16']];
      erros += await Painel.ligar(el, { arte: NAIM() + g(48, 195, 1, CHEFE(1.5, 'abertos')) + g(122, 195, 1, POVO(4, 1.45, 'aponta')) + g(194, 195, 1, VIUVA(1.45, 'cima', true)) + g(266, 194, 1, POVO(3, 1.4, 'cima', true)),
        sub: T('Cada um na história'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('centuriao'); Progresso.personagem('viuva-naim'); Progresso.lugar('Cafarnaum'); Progresso.lugar('Naim'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: NAIM('gold') + D.raios(160, 90, '#fff', .3) + g(50, 195, 1, CHEFE(1.6, 'abertos')) + g(120, 196, 1, JESUS(1.8, 'abertos')) + g(196, 195, 1, JOVEM(1.6, 'cima')) + g(258, 195, 1, VIUVA(1.55, 'cima', true)),
        titulo: T('Uma palavra de Jesus basta'), texto: T('O centurião confiou, e a viúva nem precisou pedir. Jesus tem poder para ajudar e tem um coração cheio de amor. Você pode confiar nele todos os dias.'),
        verso: T('Diga só uma palavra, e o meu servo ficará bom.'), ref: 'Lucas 7:7', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
