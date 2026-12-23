/* O casamento em Caná (João 2:1-11). Aventura em etapas:
   1. Jesus, a mãe dele e os discípulos são convidados (2:1-2). 2. O vinho acaba (2:3). 3. "Façam tudo o que ele mandar" (2:3-5), com Painel.montar.
   4. As talhas de pedra (2:6). 5. Encher as seis talhas até a borda (2:7), com Painel.tocar. 6. Levar ao mestre do banquete (2:8-9), com Painel.tocar.
   7. "Você guardou o vinho bom até agora" (2:9-10). 8. Quem fez o quê (2:3-11), com Painel.ligar.
   Época: Galileia, século 1. As festas de casamento duravam vários dias. As talhas eram de pedra calcária, com pé, porque a pedra
   não ficava impura (cada uma levava de 80 a 120 litros). O texto não diz em que momento a água mudou: o jogo também não diz. */
Jogos.registrar('cana', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { s: s || 1, a: a || 'baixo', f });
  const MARIA = (s, a, f) => D.P(0, 0, { c: '#4a7ab0', b: '#d9c7a0', m: 1, v: '#e9f0f7', k: 1, h: 0, a: a || 'baixo', s: s || 1, f });
  const NOIVO = (s, a, f) => D.P(0, 0, { c: '#e9dcbc', b: '#b5472f', k: 1, h: 1, d: true, a: a || 'baixo', s: s || 1, f }) + COROA(s, f);
  const NOIVA = (s, a, f) => D.P(0, 0, { c: '#c85a6a', b: '#ffc83a', m: 1, v: '#fff3e0', k: 0, h: 0, a: a || 'baixo', s: s || 1, f }) + COROA(s, f);
  /* coroa de folhas e flores, usada pelos noivos */
  const COROA = (s, f) => '<g transform="scale(' + (f ? -(s || 1) : (s || 1)) + ' ' + (s || 1) + ')"><path d="M-9 -54 Q0 -60 9 -54" stroke="#4f9a45" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="-5.5" cy="-56.5" r="1.8" fill="#ffe27a"/><circle cx="0" cy="-57.5" r="1.8" fill="#fff"/><circle cx="5.5" cy="-56.5" r="1.8" fill="#ffe27a"/></g>';
  const SERVO = (i, s, a, f) => D.P(0, 0, { c: ['#b98a5a', '#8a9a6a', '#a8785a'][i], b: '#5a3a1c', k: [2, 1, 0][i], h: i, a: a || 'baixo', s: s || 1, f });
  const MESTRE = (s, a, f) => D.P(0, 0, { c: '#6a4a8a', b: '#ffc83a', k: 1, h: 3, d: true, a: a || 'baixo', s: s || 1, f });
  const DISC = (i, s, a, f) => D.P(0, 0, { c: ['#6c8fb3', '#a0703f', '#6b8a5a'][i], b: '#5a3a1c', k: [1, 2, 0][i], h: i, d: true, a: a || 'baixo', s: s || .9, f });
  /* jarra de barro com alça, e o copo */
  const JARRA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M6 -15 q9 2 3 11" stroke="#22303c" stroke-width="5" fill="none"/><path d="M6 -15 q9 2 3 11" stroke="#b5683a" stroke-width="2.2" fill="none"/><path d="M-5 -18 H5 L4 -13 Q11 -8 8 0 H-8 Q-11 -8 -4 -13Z" fill="#c9774a" ' + K + ' stroke-width="2"/><path d="M-8 -6 H8" stroke="#8a4a28" stroke-width="1.5"/></g>';
  const COPO = (x, y, s, cor) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-7 -11 Q-7 -1 0 -1 Q7 -1 7 -11Z" fill="#c9774a" ' + K + ' stroke-width="2"/><ellipse cy="-11" rx="7" ry="2.4" fill="' + (cor || '#5a3020') + '" ' + K + ' stroke-width="1.6"/><path d="M-4 0 H4" stroke="#22303c" stroke-width="3" stroke-linecap="round"/></g>';
  /* talha de pedra calcária, torneada, com pé */
  const TALHA = (x, y, s, agua) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><ellipse cx="2" cy="1" rx="20" ry="4" fill="#000" opacity=".18"/><path d="M-20 -58 L-17 -20 Q-15 -11 -7 -9 L-13 0 H13 L7 -9 Q15 -11 17 -20 L20 -58Z" fill="#e6dcc6" ' + K + '/><path d="M8 -56 L6 -9 L13 0 H4 L2 -9Z M8 -56 H20 L17 -20 Q15 -11 7 -9Z" fill="#000" opacity=".08"/><path d="M-19 -46 H19 M-18.5 -41 H18.5 M-17 -20 H17" stroke="#a89a7c" stroke-width="1.7"/><path d="M-12 -34 l5 3 M6 -30 l5 -2 M-5 -26 l4 2" stroke="#c4b799" stroke-width="1.6" stroke-linecap="round"/><ellipse cy="-58" rx="21.5" ry="6.5" fill="#f2ead8" ' + K + '/><ellipse cy="-58" rx="16.5" ry="4.2" fill="' + (agua ? '#5ab4e0' : '#5a5040') + '" stroke="#22303c" stroke-width="1.5"/>' + (agua ? '<path d="M-10 -59 q5 -2 10 0 M1 -57 q4 -1.5 8 0" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".9"/>' : '') + '</g>';
  /* janela em arco com a aldeia ao entardecer, e o nicho com lamparina */
  const ARCO = (x) => '<path d="M' + (x - 24) + ' 118 V88 Q' + (x - 24) + ' 68 ' + x + ' 68 Q' + (x + 24) + ' 68 ' + (x + 24) + ' 88 V118Z" fill="#f9b27a" ' + K + '/><path d="M' + (x - 22) + ' 106 q14 -12 24 -5 q10 -7 20 3 V117 H' + (x - 22) + 'Z" fill="#9a8f62"/><rect x="' + (x - 12) + '" y="98" width="12" height="10" fill="#e9cf9e" stroke="#22303c" stroke-width="1.6"/><rect x="' + (x + 3) + '" y="102" width="10" height="8" fill="#f1dcae" stroke="#22303c" stroke-width="1.6"/><rect x="' + (x - 29) + '" y="116" width="58" height="6" rx="2" fill="#cbb283" ' + K + ' stroke-width="2"/>';
  const LAMPADA = (x) => '<circle cx="' + x + '" cy="88" r="17" fill="#ffe27a" opacity=".4"/><path d="M' + (x - 11) + ' 98 q1 7 9 7 h5 q7 0 10 -9 l-8 2Z" fill="#c9774a" ' + K + ' stroke-width="2"/><path d="M' + (x + 12) + ' 95 q-5 -6 0 -12 q5 6 0 12Z" fill="#ffc83a" stroke="#22303c" stroke-width="1.4"/><path d="M' + (x - 16) + ' 106 h34" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M' + (x - 16) + ' 106 h34" stroke="#8a5f38" stroke-width="2.4" stroke-linecap="round"/>';
  const PANO = '<path d="M132 64 H188 V112 l-7 6 l-7 -6 l-7 6 l-7 -6 l-7 6 l-7 -6 l-7 6 l-7 -6Z" fill="#b5472f" ' + K + '/><path d="M132 74 H188 M132 104 H188" stroke="#ffc83a" stroke-width="3"/><path d="M144 89 l8 -8 l8 8 l-8 8Z M160 89 l8 -8 l8 8 l-8 8Z" fill="#ffe27a" stroke="#22303c" stroke-width="1.4"/><path d="M126 63 H194" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M126 63 H194" stroke="#8a5f38" stroke-width="3" stroke-linecap="round"/>';
  /* o pátio da casa em festa: parede, vigas, folhagens e lamparinas */
  const PATIO = () => D.ceu('sunset') + '<rect y="44" width="320" height="108" fill="#ead6ae"/><path d="M0 44 H320" ' + K + '/><path d="M8 130 h18 M92 128 h16 M298 128 h14 M206 126 h14" stroke="#cbb283" stroke-width="3" stroke-linecap="round"/>' + ARCO(50) + ARCO(270) + PANO + LAMPADA(102) + LAMPADA(218) + '<path d="M0 34 H320" stroke="#22303c" stroke-width="11"/><path d="M0 34 H320" stroke="#8a5f38" stroke-width="7"/>' +
    [20, 74, 128, 182, 236, 290].map((x, i) => '<path d="M' + x + ' 38 q10 18 27 18 q17 0 27 -18" fill="none" stroke="#4f8f45" stroke-width="4.5" stroke-linecap="round"/>' + [[8, 48], [20, 55], [34, 55], [46, 48]].map(([a, b], j) => '<circle cx="' + (x + a) + '" cy="' + b + '" r="3" fill="' + ['#e8503a', '#ffe27a', '#fff', '#f4a3b8'][(i + j) % 4] + '" stroke="#22303c" stroke-width="1"/>').join('')).join('') +
    '<rect y="150" width="320" height="50" fill="#c79f68"/><path d="M0 150 H320" ' + K + '/><path d="M30 168 h40 M120 182 h50 M220 166 h46 M10 190 h30 M260 190 h40" stroke="#a9824e" stroke-width="2.4" stroke-linecap="round"/>';
  /* mesa baixa com pão, uvas e tigelas */
  const MESA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-46 0 V16 M46 0 V16" stroke="#22303c" stroke-width="8"/><path d="M-46 0 V15 M46 0 V15" stroke="#7a4f2a" stroke-width="4.4"/><path d="M-54 -8 H54 L60 3 H-60Z" fill="#a8743c" ' + K + '/><ellipse cx="-30" cy="-9" rx="13" ry="5" fill="#e3a857" ' + K + ' stroke-width="1.8"/><ellipse cx="-24" cy="-13" rx="12" ry="4.5" fill="#efbd74" ' + K + ' stroke-width="1.8"/><path d="M-8 -6 Q4 2 16 -6Z" fill="#c9774a" ' + K + ' stroke-width="1.8"/>' + [[-3, -8], [3, -9], [9, -8], [0, -12], [6, -12]].map(([a, b]) => '<circle cx="' + a + '" cy="' + b + '" r="3" fill="#7a4a9a" stroke="#22303c" stroke-width="1"/>').join('') + '</g>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: PATIO() + g(196, 188, NOIVO(1.24, 'baixo')) + g(238, 188, NOIVA(1.18, 'ora', true)) + MESA(222, 186, .9) + g(34, 192, DISC(0, 1.02, 'cima')) + g(74, 196, JESUS(1.26, 'abertos')) + g(126, 196, MARIA(1.16, 'baixo')) + g(296, 194, SERVO(0, 1, 'cima', true)),
        titulo: T('Uma festa em Caná'), fala: T('Na aldeia de Caná, na Galileia, houve um casamento. A mãe de Jesus estava lá. Jesus e os discípulos também foram convidados.'), ref: 'João 2:1-2', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PATIO() + MESA(230, 178, 1) + g(92, 196, SERVO(0, 1.24, 'abertos')) + g(150, 196, SERVO(1, 1.2, 'baixo', true)) + '<g transform="rotate(118 122 178)">' + JARRA(122, 184, 1.25) + '</g>' + g(40, 194, MARIA(1.1, 'segura')) + g(286, 194, MESTRE(1.08, 'baixo', true)),
        sub: T('Um problema na festa'), pergunta: T('Naquele tempo, a festa de casamento durava vários dias. No meio dela, o que acabou?'),
        opcoes: [T('O vinho'), T('O pão'), T('A música')], certa: 0, ref: 'João 2:3',
        explica: T('Seria uma grande vergonha para os noivos. A mãe de Jesus percebeu e foi falar com ele: "Eles não têm mais vinho."') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: PATIO() + g(60, 196, JESUS(1.26, 'baixo')) + g(128, 196, MARIA(1.2, 'aponta')) + g(204, 196, SERVO(0, 1.14, 'segura', true)) + g(252, 196, SERVO(1, 1.1, 'baixo', true)) + JARRA(290, 194, 1.2),
        sub: T('Maria confia em Jesus'), titulo: nv === 0 ? T('Monte o que Maria disse aos serventes') : T('Monte a conversa de Maria e Jesus'), texto: T('Maria não sabia o que Jesus ia fazer, mas confiou nele. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Façam tudo'), T('o que ele'), T('mandar.')] : [T('"Eles não têm mais vinho."'), T('"A minha hora ainda não chegou."'), T('"Façam tudo'), T('o que ele'), T('mandar."')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PATIO() + [44, 92, 140, 188, 236, 284].map((x) => TALHA(x, 190, 1.16)).join(''),
        sub: T('Seis talhas de pedra'), pergunta: T('Ali havia seis talhas de pedra, bem grandes. Para que elas serviam?'),
        opcoes: [T('Para guardar a água com que os judeus se lavavam'), T('Para guardar o trigo do inverno'), T('Para enfeitar a casa')], certa: 0, ref: 'João 2:6',
        explica: T('Em cada talha cabia tanta água quanto em cinco baldes grandes ou mais. Eram de pedra porque, para os judeus, a pedra não ficava impura, como o barro.') });
      if (!c.vivo()) return;
      const X = [32, 83, 134, 186, 237, 288];
      await Painel.tocar(el, { sub: T('Jesus dá a ordem'), ref: 'João 2:7', titulo: T('Encha as talhas de água'), total: 6,
        texto: T('Jesus disse aos serventes: "Encham de água essas talhas." Toque em cada uma para enchê-la até a borda.'),
        fim: { titulo: T('Cheias até a borda!'), texto: T('Os serventes fizeram tudo o que Jesus mandou, mesmo sem entender. Agora só havia água nas seis talhas.') },
        desenho: (n, feitos) => {
          const u = feitos.length ? feitos[feitos.length - 1] : -1;
          return {
            fundo: PATIO() + g(108, 160, JESUS(1.14, 'aponta')) + (u < 0 ? g(212, 160, SERVO(0, 1.06, 'baixo', true)) + g(262, 160, SERVO(1, 1.04, 'baixo', true)) : g(u === 1 || u === 2 ? 212 : 262, 160, SERVO(1, 1.04, 'baixo', true))) + (u >= 0 && n < 6 ? g(u === 1 ? 54 : u === 2 ? 160 : X[u] + (u > 2 ? -24 : 26), 162, SERVO(0, 1.08, 'segura')) : n >= 6 ? g(212, 160, SERVO(0, 1.06, 'cima', true)) : '') + feitos.map((i) => TALHA(X[i], 194, 1.14, true)).join(''),
            alvos: X.map((x, i) => ({ i, nome: T('Talha {n}', { n: i + 1 }), area: [x - 25, 120, 50, 78], svg: TALHA(x, 194, 1.14) })).filter((a) => !feitos.includes(a.i)) }; } });
      if (!c.vivo()) return;
      const NP = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('Obedecer passo a passo'), ref: 'João 2:8-9', titulo: T('Leve ao mestre do banquete'), total: NP,
        texto: T('Jesus disse: "Agora tirem um pouco e levem ao mestre do banquete." Toque no servente para ele andar até a mesa.'),
        fim: { titulo: T('Que surpresa!'), texto: T('O mestre do banquete provou. A água tinha virado vinho! Ele não sabia de onde vinha, mas os serventes sabiam.') },
        desenho: (n) => { const x = 84 + 90 * n / NP, h = '<g>' + SERVO(0, 1.3, 'segura') + '</g>' + JARRA(11, -26, 1.15); return {
          fundo: PATIO() + TALHA(26, 190, 1.05, true) + TALHA(62, 184, .98, true) + g(220, 174, NOIVO(1.04, 'baixo')) + g(252, 174, NOIVA(1, 'baixo', true)) + MESA(238, 184, .76) + (n >= NP ? g(298, 196, MESTRE(1.28, 'aponta', true)) + COPO(269, 138, 1.25, '#8a1f3a') : g(298, 196, MESTRE(1.28, 'baixo', true))) + (n >= NP ? g(x, 196, h) : ''),
          alvos: [{ i: n, nome: T('O servente'), area: [x - 26, 116, 56, 82], svg: g(x, 196, h) }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PATIO() + g(120, 196, MESTRE(1.36, 'aponta')) + COPO(150, 132, 1.3, '#8a1f3a') + g(206, 196, NOIVO(1.3, 'abertos', true)) + g(258, 194, NOIVA(1.18, 'ora', true)) + g(52, 194, SERVO(0, 1.12, 'cima')),
        sub: T('O mestre chama o noivo'), pergunta: T('O que o mestre do banquete disse ao noivo?'),
        opcoes: [T('"Você guardou o vinho bom até agora!"'), T('"Este vinho está sem gosto!"'), T('"A festa terminou!"')], certa: 0, ref: 'João 2:9-10',
        explica: T('Todos serviam o melhor vinho no começo da festa. Mas o que Jesus fez era ainda melhor. Ele cuidou da alegria daquela família.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Maria'), T('Contou o problema a Jesus e confiou nele'), T('Nós também podemos contar tudo a Jesus, até as preocupações pequenas.'), 'João 2:3-5'],
        [T('Os serventes'), T('Obedeceram e encheram as talhas até a borda'), T('Eles fizeram a parte deles, e Jesus fez o milagre.'), 'João 2:7-9'],
        [T('Os discípulos'), T('Viram o sinal e creram em Jesus'), T('O milagre mostrou quem Jesus é, e a fé deles cresceu.'), 'João 2:11'],
        [T('O mestre do banquete'), T('Provou sem saber de onde vinha'), T('Ele elogiou o noivo, mas quem tinha feito tudo era Jesus.'), 'João 2:9-10']];
      erros += await Painel.ligar(el, { arte: PATIO() + g(42, 194, MARIA(1.1, 'ora')) + g(96, 194, SERVO(0, 1.1, 'segura')) + JARRA(106, 172, 1) + g(152, 194, SERVO(1, 1.06, 'baixo')) + g(206, 194, DISC(0, 1.08, 'cima')) + g(248, 194, DISC(1, 1.04, 'cima')) + g(292, 194, MESTRE(1.08, 'baixo', true)),
        sub: T('Naquele dia em Caná'), titulo: T('Ligue cada um ao que fez'), pares: pares.slice(0, nv === 0 ? 3 : 4) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('maria'); Progresso.lugar('Caná'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: PATIO() + g(160, 196, JESUS(1.4, 'abertos')) + g(98, 194, MARIA(1.14, 'cima')) + g(216, 194, NOIVO(1.16, 'cima')) + g(254, 194, NOIVA(1.1, 'cima')) + g(50, 194, DISC(0, 1.06, 'cima')) + g(292, 194, DISC(1, 1.02, 'cima')),
        titulo: T('O primeiro sinal'), texto: T('Em Caná, Jesus começou a mostrar quem ele é. Ele se importa com a nossa casa e com a nossa alegria. O melhor que podemos fazer é o que Maria ensinou: ouvir Jesus e obedecer.'),
        verso: T('Jesus principiou assim os seus sinais em Caná da Galileia, e manifestou a sua glória; e os seus discípulos creram nele.'), ref: 'João 2:11', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
