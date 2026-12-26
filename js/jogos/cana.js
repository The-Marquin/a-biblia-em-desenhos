/* O casamento em Caná (João 2:1-11). Aventura em etapas:
   1. Jesus, a mãe dele e os discípulos são convidados (2:1-2). 2. O vinho acaba (2:3). 3. "Façam tudo o que ele mandar" (2:3-5), com Painel.montar.
   4. As talhas de pedra (2:6). 5. Encher as seis talhas até a borda (2:7), com Painel.tocar. 6. Levar ao mestre do banquete (2:8-9), com Painel.tocar.
   7. "Você guardou o vinho bom até agora" (2:9-10). 8. Quem fez o quê (2:3-11), com Painel.ligar.
   Época: Galileia, século 1. As festas de casamento duravam vários dias. As talhas eram de pedra calcária, com pé, porque a pedra
   não ficava impura (cada uma levava de 80 a 120 litros). O texto não diz em que momento a água mudou: o jogo também não diz. */
Jogos.registrar('cana', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { s: s || 1, a: a || 'baixo', f });
  const MARIA = (s, a, f) => R.veste(D.P(0, 0, { c: '#4a7ab0', b: '#d9c7a0', m: 1, v: '#e9f0f7', k: 1, h: 0, a: a || 'baixo', s: s || 1, f }), R.barra('#2f5480', '#e9f0f7'));
  /* coroa de folhas e flores, usada pelos noivos */
  const COROA = '<path d="M-9 -54 Q0 -60 9 -54" stroke="#22303c" stroke-width="5.6" fill="none" stroke-linecap="round"/><path d="M-9 -54 Q0 -60 9 -54" stroke="#4f9a45" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="-5.5" cy="-56.500" r="1.900" fill="#ffe27a"/><circle cy="-57.500" r="1.900" fill="#fff"/><circle cx="5.500" cy="-56.500" r="1.900" fill="#ffe27a"/>';
  const NOIVO = (s, a, f) => R.veste(D.P(0, 0, { c: '#e9dcbc', b: '#b5472f', k: 1, h: 1, d: true, a: a || 'baixo', s: s || 1, f }), R.barra('#8f3422', '#ffd54a') + COROA);
  const NOIVA = (s, a, f) => R.veste(D.P(0, 0, { c: '#c85a6a', b: '#ffc83a', m: 1, v: '#fff3e0', k: 0, h: 0, a: a || 'baixo', s: s || 1, f }), R.barra('#8a2f42', '#ffd54a') + '<path d="M-5.500 -36.500 Q0 -31 5.500 -36.500" stroke="#ffc83a" stroke-width="2.200" stroke-dasharray="1.800 1" fill="none"/>' + COROA);
  const SERVO = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#b98a5a', '#8a9a6a', '#a8785a'][i], b: '#5a3a1c', k: [2, 1, 0][i], h: i, a: a || 'baixo', s: s || 1, f }), R.barra(['#7a5230', '#56663c', '#6e4630'][i], '#f0dfb8'));
  const MESTRE = (s, a, f) => R.veste(D.P(0, 0, { c: '#6a4a8a', b: '#ffc83a', k: 1, h: 3, d: true, u: '#f2ead6', a: a || 'baixo', s: s || 1, f }), R.LISTRAS + R.barra('#432c5e', '#ffd54a'));
  const DISC = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#6c8fb3', '#a0703f', '#6b8a5a'][i], b: '#5a3a1c', k: [1, 2, 0][i], h: i, d: true, a: a || 'baixo', s: s || .9, f }), R.barra(['#42607e', '#65421f', '#42583a'][i], '#efe0bc'));
  /* convidado que toca o tamborim */
  const MUSICO = (s, f) => R.veste(R.galileu(4, s, 'cima', f), '<circle cx="-15" cy="-61" r="8" fill="#f2e2be" ' + F + '/><circle cx="-15" cy="-61" r="8" fill="none" stroke="#a8432f" stroke-width="2.200"/><circle cx="-22" cy="-64" r="1.500" fill="#ffc83a"/><circle cx="-8" cy="-64" r="1.500" fill="#ffc83a"/><circle cx="-15" cy="-69" r="1.500" fill="#ffc83a"/>');
  /* jarra de barro com alça, e o copo */
  const JARRA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M6 -15 q9 2 3 11" stroke="#22303c" stroke-width="5" fill="none"/><path d="M6 -15 q9 2 3 11" stroke="#b5683a" stroke-width="2.2" fill="none"/><path d="M-5 -18 H5 L4 -13 Q11 -8 8 0 H-8 Q-11 -8 -4 -13Z" fill="#c9774a" ' + K + ' stroke-width="2"/><path d="M-8 -6 H8" stroke="#8a4a28" stroke-width="1.5"/></g>';
  const COPO = (x, y, s, cor) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-7 -11 Q-7 -1 0 -1 Q7 -1 7 -11Z" fill="#c9774a" ' + K + ' stroke-width="2"/><ellipse cy="-11" rx="7" ry="2.4" fill="' + (cor || '#5a3020') + '" ' + K + ' stroke-width="1.6"/><path d="M-4 0 H4" stroke="#22303c" stroke-width="3" stroke-linecap="round"/></g>';
  /* talha de pedra calcária, torneada, com pé */
  const TALHA = (x, y, s, agua) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><ellipse cx="2" cy="1" rx="20" ry="4" fill="#000" opacity=".18"/><path d="M-20 -58 L-17 -20 Q-15 -11 -7 -9 L-13 0 H13 L7 -9 Q15 -11 17 -20 L20 -58Z" fill="#e6dcc6" ' + K + '/><path d="M8 -56 L6 -9 L13 0 H4 L2 -9Z M8 -56 H20 L17 -20 Q15 -11 7 -9Z" fill="#000" opacity=".08"/><path d="M-19 -46 H19 M-18.5 -41 H18.5 M-17 -20 H17" stroke="#a89a7c" stroke-width="1.7"/><path d="M-12 -34 l5 3 M6 -30 l5 -2 M-5 -26 l4 2" stroke="#c4b799" stroke-width="1.6" stroke-linecap="round"/><ellipse cy="-58" rx="21.5" ry="6.5" fill="#f2ead8" ' + K + '/><ellipse cy="-58" rx="16.5" ry="4.2" fill="' + (agua ? '#5ab4e0' : '#5a5040') + '" stroke="#22303c" stroke-width="1.5"/>' + (agua ? '<path d="M-10 -59 q5 -2 10 0 M1 -57 q4 -1.5 8 0" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".9"/>' : '') + '</g>';
  /* lamparina de barro pendurada na viga */
  const LAMPADA = (x) => '<path d="M' + x + ' 38 V62 M' + x + ' 62 l-9 9 M' + x + ' 62 l9 9" stroke="#5e3b1d" stroke-width="1.400"/>' + R.lampada(x, 74, .72);
  /* tapete listrado sobre o muro */
  const PANO = '<path d="M130 104 H190 V139 H130Z" fill="#b5472f" ' + K + ' stroke-width="2"/><path d="M130 110 H190 M130 133 H190" stroke="#ffc83a" stroke-width="2.600"/><path d="M137 122 l7 -6 7 6 -7 6Z M153 122 l7 -6 7 6 -7 6Z M169 122 l7 -6 7 6 -7 6Z" fill="#ffe27a" ' + F + ' stroke-width="1"/><path d="M133 139 v5 M139 139 v5 M145 139 v5 M151 139 v5 M157 139 v5 M163 139 v5 M169 139 v5 M175 139 v5 M181 139 v5 M187 139 v5" stroke="#8f3422" stroke-width="1.800"/>';
  /* o pátio da casa em festa: muro de pedra, a aldeia no monte, cobertura de esteiras com folhas e lamparinas */
  const PATIO = () => D.ceu('sunset') + '<path d="M0 82 Q60 56 128 76 T250 66 T320 78 V110 H0Z" fill="#c9a878" ' + K + '/>' + E.vila(122, 94, .6) + R.oliveira(26, 104, .56) + R.oliveira(232, 104, .5) + R.oliveira(296, 104, .6) + R.muro(-4, 152, 328, 52, '#dcc598') + PANO +
    '<path d="M12 152 V36 M108 152 V36 M212 152 V36 M308 152 V36" stroke="#22303c" stroke-width="7"/><path d="M12 152 V36 M108 152 V36 M212 152 V36 M308 152 V36" stroke="#94683c" stroke-width="3.600"/><path d="M-4 38 L8 14 H312 L324 38Z" fill="#d3b06c" ' + K + '/><path d="M2 30 H318 M6 22 H314 M30 14 L22 38 M62 14 L56 38 M94 14 L90 38 M126 14 L124 38 M160 14 V38 M194 14 L196 38 M226 14 L230 38 M258 14 L264 38 M290 14 L298 38" stroke="#a37f42" stroke-width="1.400"/>' +
    [12, 86, 160, 234].map((x, i) => '<path d="M' + x + ' 39 Q' + (x + 37) + ' 66 ' + (x + 74) + ' 39" fill="none" stroke="#22303c" stroke-width="5.400"/><path d="M' + x + ' 39 Q' + (x + 37) + ' 66 ' + (x + 74) + ' 39" fill="none" stroke="#5b9148" stroke-width="3.200"/>' + [[12, 47], [25, 51], [37, 53], [49, 51], [62, 47]].map(([a, b], q) => '<path d="M' + (x + a) + ' ' + b + ' q-6 0 -6 6 q6 1 6 -6Z M' + (x + a) + ' ' + b + ' q6 0 6 6 q-6 1 -6 -6Z" fill="#76ab58" stroke="#22303c" stroke-width=".9"/>' + (q % 2 ? '<circle cx="' + (x + a) + '" cy="' + (b + 1) + '" r="2.800" fill="' + ['#e8503a', '#fff3e0', '#f4a3b8', '#ffe27a'][(i + q) % 4] + '" stroke="#22303c" stroke-width="1"/>' : '')).join('')).join('') + LAMPADA(60) + LAMPADA(260) +
    '<rect y="152" width="320" height="48" fill="#cda56e"/><path d="M0 152 H320" ' + K + '/><path d="M0 166 H320 M0 183 H320 M40 152 L30 166 M96 152 L90 166 M156 152 V166 M214 152 L220 166 M272 152 L282 166 M62 166 L50 183 M124 166 L118 183 M188 166 L192 183 M250 166 L262 183 M24 183 L12 200 M90 183 L82 200 M160 183 V200 M226 183 L234 200 M292 183 L306 200" stroke="#ab8450" stroke-width="1.500"/>';
  /* mesa baixa com pão, uvas e tigelas */
  const MESA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-46 0 V16 M46 0 V16" stroke="#22303c" stroke-width="8"/><path d="M-46 0 V15 M46 0 V15" stroke="#7a4f2a" stroke-width="4.4"/><path d="M-54 -8 H54 L60 3 H-60Z" fill="#a8743c" ' + K + '/><ellipse cx="-30" cy="-9" rx="13" ry="5" fill="#e3a857" ' + K + ' stroke-width="1.8"/><ellipse cx="-24" cy="-13" rx="12" ry="4.5" fill="#efbd74" ' + K + ' stroke-width="1.8"/><path d="M-8 -6 Q4 2 16 -6Z" fill="#c9774a" ' + K + ' stroke-width="1.8"/>' + [[-3, -8], [3, -9], [9, -8], [0, -12], [6, -12]].map(([a, b]) => '<circle cx="' + a + '" cy="' + b + '" r="3" fill="#7a4a9a" stroke="#22303c" stroke-width="1"/>').join('') + '</g>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: PATIO() + g(196, 188, NOIVO(1.24, 'baixo')) + g(238, 188, NOIVA(1.18, 'ora', true)) + MESA(222, 186, .9) + g(34, 192, DISC(0, 1.02, 'cima')) + g(74, 196, JESUS(1.26, 'abertos')) + g(126, 196, MARIA(1.16, 'baixo')) + g(296, 194, MUSICO(1.04)),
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
        desenho: (n) => { const x = 84 + 90 * n / NP, h = R.anda(SERVO(0, 1.3, 'segura') + JARRA(11, -26, 1.15)); return {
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
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: PATIO() + g(160, 196, JESUS(1.4, 'abertos')) + g(98, 194, MARIA(1.14, 'cima')) + g(216, 194, NOIVO(1.16, 'cima')) + g(254, 194, NOIVA(1.1, 'cima')) + g(50, 194, DISC(0, 1.06, 'cima')) + g(294, 194, MUSICO(1.04)),
        titulo: T('O primeiro sinal'), texto: T('Em Caná, Jesus começou a mostrar quem ele é. Ele se importa com a nossa casa e com a nossa alegria. O melhor que podemos fazer é o que Maria ensinou: ouvir Jesus e obedecer.'),
        verso: T('Jesus principiou assim os seus sinais em Caná da Galileia, e manifestou a sua glória; e os seus discípulos creram nele.'), ref: 'João 2:11', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
