/* Caim, Abel e a torre de Babel (Gênesis 4 e 11). Aventura em etapas:
   1. Os dois irmãos (4:1-2). 2. As ofertas (4:3-5). 3. O aviso de Deus a Caim (4:6-7), com Painel.montar.
   4. No campo (4:8), contado sem mostrar a cena. 5. "Onde está Abel, seu irmão?" (4:9-15).
   6. Os tijolos e a torre (11:1-4), com Painel.tocar. 7. Por que construir? (11:4). 8. As línguas (11:7), com Painel.tocar.
   9. Espalhados pela terra (11:8-9).
   Época: a torre segue o modelo dos zigurates da Mesopotâmia: andares de tijolo queimado, unidos com betume (11:3).
   As palavras dos balões são "tijolo" em línguas antigas de verdade: hebraico levená, acádio libittu, sumério sig, egípcio djebet, grego plínthos. */
Jogos.registrar('babel', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const CAIM = (s, a, f) => D.P(0, 0, { c: '#8a5a3a', b: '#5a3a1c', k: 1, h: 1, d: true, a: a || 'baixo', s: s || 1, f });
  const ABEL = (s, a, f) => D.P(0, 0, { c: '#c9a878', b: '#7a5a34', k: 1, h: 0, a: a || 'baixo', s: s || 1, f });
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + D.morros(118, '#c9d49a', '#a8bf74') + D.chao(154, '#c7ba7c');
  /* lavoura de trigo: fileiras de espigas */
  const TRIGO = (x, y, n) => Array.from({ length: n }, (_, i) => { const a = x + i * 9, b = y + (i % 3) * 5; return '<path d="M' + a + ' ' + b + ' q1 -12 0 -22" stroke="#b08a34" stroke-width="2.2" fill="none"/><path d="M' + a + ' ' + (b - 20) + ' q-5 -5 0 -13 q5 8 0 13Z" fill="#e8c050" stroke="#22303c" stroke-width="1.3"/>'; }).join('');
  const ALTAR = (x, y) => g(x, y, D.pedra(-13, -5, 11) + D.pedra(11, -5, 12) + D.pedra(-1, -17, 13, '#b8ad9a'));
  const FEIXE = (x, y) => g(x, y, '<path d="M-11 0 L-5 -11 L-13 -27 M0 0 V-29 M11 0 L5 -11 L13 -27 M-5 -11 L-5 -28 M5 -11 L6 -28" stroke="#22303c" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-11 0 L-5 -11 L-13 -27 M0 0 V-29 M11 0 L5 -11 L13 -27 M-5 -11 L-5 -28 M5 -11 L6 -28" stroke="#e8c050" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M-7 -11 H7" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/>');
  const CUIA = (x, y) => g(x, y, '<circle cx="-7" cy="-11" r="5.5" fill="#b5483a" ' + K + '/><circle cx="6" cy="-12" r="5.5" fill="#6b8a3a" ' + K + '/><circle cy="-15" r="5.5" fill="#d98a3a" ' + K + '/><path d="M-17 -9 Q0 -4 17 -9 Q13 3 0 3 Q-13 3 -17 -9Z" fill="#a0703f" ' + K + '/>');
  /* a torre em andares, como um zigurate; n: andares prontos */
  const TIJOLOS = (x, y, w, h) => { let s = ''; for (let r = 0; r * 7 < h - 2; r++) { s += 'M' + x + ' ' + (y - r * 7) + ' h' + w + ' '; for (let i = r % 2 ? 7 : 14; i < w; i += 14) s += 'M' + (x + i) + ' ' + (y - r * 7) + ' v-7 '; } return '<path d="' + s + '" stroke="#8a5230" stroke-width="1" fill="none" opacity=".55"/>'; };
  const ANDAR = (i, cx) => { const w = 168 - i * 28, h = 21, y = 158 - i * h, x = cx - w / 2; return '<rect x="' + x + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" fill="' + (i % 2 ? '#cd8a56' : '#c27c4a') + '" ' + K + '/>' + TIJOLOS(x, y, w, h) + '<path d="M' + (x + w * .72) + ' ' + (y - h) + ' h' + w * .28 + ' v' + h + ' h-' + w * .28 + 'Z" fill="#000" opacity=".12"/><rect x="' + (x - 2) + '" y="' + (y - h - 3) + '" width="' + (w + 4) + '" height="4" fill="#3a2e28" ' + K + ' stroke-width="1.4"/>'; };
  const TORRE = (n, cx) => { let s = ''; for (let i = 0; i < n; i++) s += ANDAR(i, cx); if (n) s += '<path d="M' + (cx - 11) + ' 160 L' + (cx - 5) + ' ' + (158 - Math.min(n, 3) * 21) + ' H' + (cx + 5) + ' L' + (cx + 11) + ' 160Z" fill="#dfa574" ' + K + ' stroke-width="1.8"/><path d="' + Array.from({ length: Math.min(n, 3) * 4 }, (_, i) => 'M' + (cx - 10.4 + i * .5) + ' ' + (155 - i * 5) + ' H' + (cx + 10.4 - i * .5)).join(' ') + '" stroke="#8a5230" stroke-width="1.2"/>'; return s; };
  const SINEAR = (ceu) => D.ceu(ceu || 'desert') + '<path d="M0 142 Q160 132 320 142 V200 H0Z" fill="#dcc083"/><path d="M0 149 q80 -7 160 -1 t160 -2" stroke="#6fa8c0" stroke-width="5" fill="none"/>' + D.chao(156, '#e0bf80');
  const COR = ['#5a7a9a', '#a8683a', '#6b8a5a', '#8a5a7a', '#b5903a'];
  const OBREIRO = (i, s, a, f) => D.P(0, 0, { c: COR[i % 5], b: '#5a3a1c', k: i % 3, h: (i + 1) % 3, d: i % 2 === 0, a: a || 'baixo', s: s || .86, f });
  const PILHA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + [[-26, 0], [-9, 0], [8, 0], [-18, -9], [-1, -9], [-9, -18]].map(([a, b]) => '<rect x="' + a + '" y="' + (b - 9) + '" width="17" height="9" rx="1" fill="#cd8250" ' + K + ' stroke-width="1.8"/><path d="M' + (a + 3) + ' ' + (b - 6) + ' h7" stroke="#fff" stroke-width="1.4" opacity=".35"/>').join('') + '</g>';
  /* forno de tijolos: cúpula de barro com fogo na boca */
  const FORNO = (x, y) => g(x, y, '<path d="M-24 0 V-14 Q-24 -36 0 -36 Q24 -36 24 -14 V0Z" fill="#b5835a" ' + K + '/><path d="M-10 0 V-9 Q-10 -18 0 -18 Q10 -18 10 -9 V0Z" fill="#2a1a12" ' + K + '/>' + D.fogo(0, 0, .42) + D.an('an-fumaca', '<path d="M0 -38 q-7 -12 3 -22 q8 -9 0 -20" fill="none" stroke="#fff" stroke-width="5" opacity=".55" stroke-linecap="round"/>'));
  const BALAO = (x, y, t) => { const w = t.length * 6.4 + 16; x = Math.min(x, 316 - w / 2); return '<path d="M' + (x - 4) + ' ' + (y + 9) + ' L' + x + ' ' + (y + 18) + ' L' + (x + 5) + ' ' + (y + 9) + 'Z" fill="#fff" ' + K + '/><rect x="' + (x - w / 2) + '" y="' + (y - 11) + '" width="' + w + '" height="21" rx="9" fill="#fff" ' + K + '/><path d="M' + (x - 2.6) + ' ' + (y + 9) + ' h6.4" stroke="#fff" stroke-width="3.4"/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#22303c">' + t + '</text>'; };

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMPO() + TRIGO(8, 178, 6) + g(82, 194, CAIM(1.14, 'aponta')) + g(196, 194, ABEL(1.1, 'cajado')) + D.ovelha(240, 190, 1.05) + D.ovelha(282, 184, .92, true) + D.ovelha(256, 168, .74),
        titulo: T('Os dois irmãos'), fala: T('Adão e Eva tiveram filhos. Caim, o mais velho, plantava e colhia. Abel, o irmão dele, cuidava das ovelhas. Um dia, os dois levaram ofertas a Deus.'), ref: 'Gênesis 4:1-4', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO('dawn') + ALTAR(96, 178) + FEIXE(90, 156) + CUIA(112, 158) + g(50, 194, CAIM(1.08, 'segura')) + ALTAR(228, 178) + D.ovelha(226, 156, .8) + g(276, 194, ABEL(1.06, 'cima', true)),
        sub: T('As ofertas'), pergunta: T('Caim levou frutos da terra. E Abel, o que ofereceu a Deus?'),
        opcoes: [T('Os primeiros e melhores do rebanho'), T('O que tinha sobrado'), T('Nada, porque não quis')], certa: 0, ref: 'Gênesis 4:3-5',
        explica: T('Deus se agradou de Abel e da oferta dele, porque Abel a deu com fé. De Caim ele não se agradou, e Caim ficou com muita raiva.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CAMPO('sunset') + D.raios(230, 20, '#fff3b0', .28) + TRIGO(10, 180, 9) + g(140, 194, CAIM(1.24, 'baixo')),
        sub: T('Deus avisa Caim'), titulo: T('Monte o que Deus disse a Caim'), texto: T('Caim andava de cabeça baixa, com inveja do irmão. Deus conversou com ele antes que fizesse algo errado. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Se você fizer o bem,'), T('será aceito.'), T('Você deve vencer o pecado.')] : [T('Se você fizer o bem,'), T('será aceito.'), T('Se não fizer,'), T('o pecado está à porta,'), T('mas você deve vencê-lo.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dusk') + D.morros(118, '#8f8a86', '#7a7a5e') + D.chao(154, '#8f8458') + D.arvore(278, 164, 1.3) + '<path d="M92 184 L168 172" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M92 184 L168 172 q9 -2 7 -9 q-3 -5 -8 -1" stroke="#7a4a24" stroke-width="3.4" stroke-linecap="round" fill="none"/>' + D.ovelha(208, 188, 1, true) + D.ovelha(244, 176, .8, true) + g(38, 166, CAIM(.74, 'baixo', true)),
        titulo: T('Um dia muito triste'), fala: T('Caim não quis ouvir a Deus. No campo, ele deixou a raiva vencer e tirou a vida do seu irmão Abel. As ovelhas ficaram sem o pastor.'), ref: 'Gênesis 4:8', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('dusk') + D.raios(160, 0, '#fff3b0', .3) + D.morros(118, '#8f8a86', '#7a7a5e') + D.chao(154, '#8f8458') + g(160, 194, CAIM(1.3, 'abertos')),
        sub: T('A pergunta de Deus'), pergunta: T('Deus perguntou: "Onde está Abel, o seu irmão?" O que Caim respondeu?'),
        opcoes: [T('"Não sei. Eu sou o guarda do meu irmão?"'), T('"Eu errei, me perdoe"'), T('"Ele foi viajar"')], certa: 0, ref: 'Gênesis 4:9-15',
        explica: T('Deus já sabia de tudo. Caim teve de ir embora daquela terra. Mesmo assim, Deus pôs um sinal nele, para que ninguém o matasse. Deus quer que a gente cuide dos irmãos.') });
      if (!c.vivo()) return;
      const NA = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('A torre de Babel'), ref: 'Gênesis 11:1-4', titulo: T('Erga os andares da torre'), total: NA,
        texto: T('Muito tempo depois, todos falavam a mesma língua. Na planície de Sinear, aprenderam a cozer tijolos e a colar com betume. Toque na pilha de tijolos para subir cada andar.'),
        fim: { titulo: T('Uma torre muito alta'), texto: T('Eles disseram: "Vamos fazer uma cidade e uma torre que chegue até o céu!" Mas ninguém perguntou a Deus o que ele queria.') },
        desenho: (n) => ({
          fundo: SINEAR() + D.sol(36, 34, 15) + TORRE(n, 176) + FORNO(46, 176) + g(92, 192, OBREIRO(0, .92, n >= NA ? 'cima' : 'aponta')) + g(196, 192, OBREIRO(1, .9, n >= NA ? 'cima' : 'segura', true)) + g(144, 190, OBREIRO(3, .84, n >= NA ? 'cima' : 'segura')),
          alvos: [{ i: n, nome: T('Pilha de tijolos'), area: [230, 146, 82, 52], svg: PILHA(272, 192, 1.35) }] }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SINEAR('sunset') + TORRE(5, 214) + g(60, 194, OBREIRO(0, 1.14, 'cima')) + g(110, 194, OBREIRO(2, 1.06, 'aponta')) + g(24, 190, OBREIRO(4, .92, 'cima')),
        sub: T('O motivo da torre'), pergunta: T('Por que eles queriam construir uma torre tão alta?'),
        opcoes: [T('Para ficarem famosos e não se espalharem'), T('Para se proteger da chuva'), T('Para adorar a Deus')], certa: 0, ref: 'Gênesis 11:4',
        explica: T('Deus tinha dito para encherem a terra. Eles quiseram fazer um nome para si mesmos e ficar num lugar só. Isso se chama orgulho.') });
      if (!c.vivo()) return;
      const NL = [3, 4, 5][nv], FALA = ['levená', 'libittu', 'sig', 'djebet', 'plínthos'];
      const px = (i) => 320 * (i + .5) / NL;
      await Painel.tocar(el, { sub: T('Cada um fala de um jeito'), ref: 'Gênesis 11:7', titulo: T('Peça um tijolo'), total: NL,
        texto: T('Deus confundiu a língua deles. Toque em cada construtor e veja como ele diz "tijolo".'),
        fim: { titulo: T('Ninguém se entende!'), texto: T('Um pedia tijolo, e o outro não sabia o que era. Nos balões, a palavra "tijolo" em línguas antigas, como o hebraico, o acádio e o sumério.') },
        desenho: (n, feitos) => ({
          fundo: SINEAR() + '<g opacity=".8">' + TORRE(4, 160) + '</g>' + feitos.map((i) => g(px(i), 194, OBREIRO(i, 1, 'abertos', i % 2 === 1)) + BALAO(px(i), 106 + (i % 2) * 6, FALA[i])).join(''),
          alvos: Array.from({ length: NL }, (_, i) => ({ i, nome: T('Construtor {n}', { n: i + 1 }), area: [px(i) - 26, 128, 52, 70], svg: g(px(i), 194, OBREIRO(i, 1, 'segura', i % 2 === 1)) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SINEAR('dawn') + TORRE(3, 160) + g(96, 172, OBREIRO(0, .7, 'cajado', true)) + g(70, 180, OBREIRO(3, .78, 'cajado', true)) + g(40, 192, OBREIRO(2, .92, 'cajado', true)) + g(226, 172, OBREIRO(1, .7, 'cajado')) + g(254, 180, OBREIRO(4, .78, 'cajado')) + g(286, 192, OBREIRO(0, .92, 'cajado')),
        sub: T('Espalhados pela terra'), pergunta: T('Sem se entender, o que aconteceu com o povo?'),
        opcoes: [T('Pararam a obra e se espalharam pela terra'), T('Terminaram a torre bem depressa'), T('Fizeram outra torre ao lado')], certa: 0, ref: 'Gênesis 11:8-9',
        explica: T('A cidade se chamou Babel, porque ali Deus confundiu a língua de todos. Cada grupo foi para um lado, e assim se formaram muitos povos.') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('abel'); Progresso.lugar('Babel'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CAMPO('gold') + D.arcoiris(160, 150, 128) + [0, 1, 2, 3, 4].map((i) => g(56 + i * 52, 194, OBREIRO(i, i === 2 ? 1.1 : 1, 'abertos', i % 2 === 1))).join(''),
        titulo: T('Deus quer nos unir'), texto: T('A inveja separou dois irmãos, e o orgulho separou os povos. Mas Deus nos chama a amar. No dia de Pentecostes, gente de muitas línguas ouviu falar de Jesus, cada um na sua própria língua.'),
        verso: T('E se não fizeres bem, o pecado está à porta; contra ti será o seu desejo, porém tu deves dominá-lo.'), ref: 'Gênesis 4:7', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
