/* O dia de Pentecostes (Atos 1–2). Aventura em etapas:
   1. Jesus manda os discípulos esperarem em Jerusalém a promessa do Pai: eles vão receber poder do Espírito Santo e
      ser testemunhas até os confins da terra (1:4, 8). Depois ele sobe ao céu (1:9).
   2. O dia de Pentecostes: um som do céu como de um vento forte e línguas como de fogo sobre cada um (2:1-4).
   3. As nações (Painel.ligar): judeus vindos de muitos lugares ouviam na própria língua (2:5-11).
   4. Pedro se levanta e anuncia Jesus; "Arrependam-se, e cada um seja batizado" (2:14, 36-38); cerca de três mil (2:41).
   5. A igreja: perseveravam no ensino dos apóstolos, na comunhão, no partir do pão e nas orações (2:42).
   Época: Jerusalém, cinquenta dias depois da Páscoa, na festa da colheita (Pentecostes), cheia de visitantes. */
Jogos.registrar('pentecostes', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  /* língua como de fogo, pousada sobre a pessoa (Atos 2:3) */
  const LINGUA = '<g class="an-chama"><path d="M0 -65 Q-7 -71 -3 -79 Q-1 -83 0 -90 Q8 -80 5 -72 Q4 -67 0 -65Z" fill="#ff9a3a" ' + F + '/><path d="M0 -67 Q-3 -71 0 -78 Q4 -72 0 -67Z" fill="#ffe07a"/></g>';
  /* os discípulos e as mulheres que oravam com eles; a de véu azul é Maria, a mãe de Jesus (Atos 1:14) */
  const DISC = (i, s, a, fogo, f) => {
    const m = i === 4 || i === 9, c = [['#8a6a3a', '#5a4220'], ['#6b8a5a', '#42583a'], ['#b5562a', '#7a3517'], ['#5a6a7a', '#36424e'], ['#8aa6c4', '#4a6a90'], ['#a08050', '#6a5228'], ['#8a6a9a', '#54406a'], ['#4a8a8a', '#2c5656'], ['#9a5a4a', '#66342a'], ['#c9974a', '#8a5f1f']][i % 10];
    return R.veste(D.P(0, 0, { c: c[0], b: '#5a3a1c', k: i % 3, h: i % 4, d: !m && i % 5 !== 1, m, v: i === 4 ? '#3f6aa0' : m ? '#efe0bc' : 0, u: !m && i % 4 === 2 ? '#efe3c8' : 0, a: a || 'baixo', s: s || 1, f }), R.barra(c[1], '#efe0bc') + (fogo ? LINGUA : ''));
  };
  const PEDRO = (s, a, f) => R.pedro(s || 1.2, a, f);
  const JESUS = (s, a) => D.J(0, 0, { s: s || 1, a: a || 'abertos', l: 1 });
  /* o som como de um vento forte enchendo a casa */
  const VENTO = '<g class="an-nuvem" fill="none" stroke="#fff" stroke-linecap="round"><path d="M6 62 Q60 42 118 60 T214 54 q16 -6 12 -14 q-6 -7 -12 0" stroke-width="3.600" opacity=".85"/><path d="M84 88 Q150 70 210 86 T312 78" stroke-width="3" opacity=".75"/><path d="M0 108 Q48 96 92 106 q14 4 12 12 q-6 7 -12 1" stroke-width="2.800" opacity=".7"/></g>';
  const SALA = (fogo) => R.sala(false, fogo) + (fogo ? D.raios(160, 40, '#fff6c8', .22) + VENTO : R.lampada(150, 92, .7) + '<path d="M136 97 h34 v4 h-34Z" fill="#8a5f38" ' + F + '/>');
  const RODA = (fogo, a) => [6, 7, 8, 9, 5].map((n, i) => g(64 + i * 48, 178, DISC(n, .96, a || (fogo ? 'baixo' : 'ora'), fogo, i > 2))).join('') +
    [0, 1, -1, 4, 2, 3].map((n, i) => { const x = 36 + i * 49.500; return g(x, 196, n < 0 ? (fogo ? PEDRO(1.12, a || 'cima').slice(0, -8) + LINGUA + '</g></g>' : PEDRO(1.12, a || 'ora')) : DISC(n, 1.12, a || (fogo ? 'cima' : 'ora'), fogo, i > 2)); }).join('');
  const RUA = (ceu) => R.jerusalem(ceu);
  /* gente de muitas terras: parto de gorro pontudo, egípcio de linho, romano de toga, cretense, homem da Ásia Menor, árabe e uma judia de Alexandria */
  const POVOS = [
    (s, a) => R.veste(D.P(0, 0, { c: '#a8483a', b: '#e3b23c', k: 1, h: 1, d: true, a, s }), R.barra('#6a2820', '#f2cf5b') + '<path d="M-10.500 -49 Q-9 -61 2 -70 Q9 -70 7 -64 Q11 -58 10.500 -49 Q0 -54 -10.500 -49Z" fill="#d9b13b" ' + F + '/><path d="M-10 -51.500 Q0 -56 10 -51.500" stroke="#a8483a" stroke-width="2" fill="none"/>'),
    (s, a) => '<g transform="scale(' + s + ')">' + E.egipcio({ a }) + '</g>',
    (s, a) => R.veste(D.P(0, 0, { c: '#f6f1e4', k: 0, h: 0, a, s }), '<path d="M-8 -36 Q6 -30 10 -14 L12 -3 L3 -3 Q2 -20 -10 -27Z" fill="#fffdf6" ' + F + '/><path d="M-9 -29 Q4 -21 5 -4" stroke="#8a3a7a" stroke-width="2.400" fill="none"/>'),
    (s, a) => R.veste(D.P(0, 0, { c: '#3f7fb0', b: '#f2cf5b', m: 1, k: 1, h: 1, a, s }), R.barra('#24527a', '#f6e3a0')),
    (s, a) => R.veste(D.P(0, 0, { c: '#6b8a5a', b: '#5a3a1c', k: 0, h: 2, d: true, a, s }), R.xale('#b5562a', '#f0c48a') + R.barra('#3f5535', '#e8d3a0')),
    (s, a) => R.veste(D.P(0, 0, { c: '#efe3c8', b: '#8a3a2a', k: 2, h: 1, d: true, v: '#fbf4e2', a, s }), '<path d="M-10.500 -53 Q0 -58 10.500 -53" stroke="#22303c" stroke-width="3" fill="none"/>' + R.barra('#b98a4a', '#fff3d6')),
    (s, a) => R.galileu(5, s, a)
  ];
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.raios(160, 62, '#fff6c8', .3) + '<path d="M0 132 Q90 98 170 112 T320 106 V200 H0Z" fill="#c9cc98" ' + K + '/>' + g(262, 116, '<g transform="scale(.5)">' + R.temploAlto(0, 0, 1) + '</g>') + R.muro(214, 122, 100, 12, '#e2cfa0', true) + R.oliveira(30, 146, .9) + R.oliveira(292, 154, .8) + '<path d="M0 156 Q160 144 320 156 V200 H0Z" fill="#b9bf82" ' + K + '/>' +
          g(160, 104, JESUS(1.16)) + '<path d="M112 112 a13 13 0 0 1 14 -17 a18 18 0 0 1 32 -5 a16 16 0 0 1 30 5 a13 13 0 0 1 16 17Z" fill="#fff" ' + F + '/><path d="M126 106 q10 -7 20 0 M164 104 q10 -7 20 0" stroke="#cfe0ec" stroke-width="2" fill="none"/>' + [0, 1, 2, 3].map((i) => g([44, 92, 228, 276][i], 194 + i % 2 * 2, DISC(i, 1, 'cima', false, i > 1))).join('') + g(160, 196, PEDRO(1.02, 'ora')),
        titulo: T('O dia de Pentecostes'), quem: T('Jesus'), fala: T('Não saiam de Jerusalém: esperem a promessa do Pai. Vocês vão receber poder quando o Espírito Santo descer sobre vocês, e serão minhas testemunhas em Jerusalém, em toda a Judeia e Samaria, e até os confins da terra.'), ref: 'Atos 1:4, 8', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALA(false) + RODA(false),
        titulo: T('Todos juntos, orando'), fala: T('Depois que Jesus subiu ao céu, os discípulos voltaram a Jerusalém. Eles se reuniam e oravam juntos, com algumas mulheres, com Maria, a mãe de Jesus, e com os irmãos dele.'), ref: 'Atos 1:9, 12-14', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsP = [T('Um som como de vento forte e línguas como de fogo sobre cada um'), T('Uma grande chuva e um arco-íris'), T('Um terremoto que abriu as portas')];
      erros += await Painel.escolha(el, { arte: SALA(true) + RODA(true), sub: T('Cinquenta dias depois da Páscoa'),
        pergunta: T('No dia de Pentecostes, estavam todos reunidos no mesmo lugar. O que aconteceu de repente?'), opcoes: opsP, certa: 0, ref: 'Atos 2:1-3',
        explica: T('De repente veio do céu um som, como de um vento muito forte, que encheu a casa. Apareceram línguas como de fogo, que pousaram sobre cada um deles.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALA(true) + RODA(true, 'abertos'),
        titulo: T('Cheios do Espírito Santo'), fala: T('Todos ficaram cheios do Espírito Santo e começaram a falar em outras línguas, conforme o Espírito lhes dava.'), ref: 'Atos 2:4', botao: T('Sair para a rua') });
      if (!c.vivo()) return;
      /* as nações */
      const PARES = [
        [T('Partos, medos e elamitas'), T('Do Oriente, além do rio Eufrates'), T('Eram povos do lado do antigo império persa, longe, a leste de Jerusalém.')],
        [T('Egito e Líbia'), T('Do norte da África'), T('Muitos judeus moravam no Egito, em cidades como Alexandria, e na região de Cirene, na Líbia.')],
        [T('Visitantes de Roma'), T('Da capital do império, na Itália'), T('Vieram de Roma, a cidade do imperador, judeus e pessoas que tinham passado a seguir a fé de Israel.')],
        [T('Cretenses'), T('De uma ilha do mar Mediterrâneo'), T('Creta é uma grande ilha ao sul da Grécia.')],
        [T('Capadócia, Ponto, Frígia e Panfília'), T('Da Ásia Menor, onde hoje é a Turquia'), T('Eram regiões ao norte do mar Mediterrâneo. Depois, Paulo passou por várias delas.')],
        [T('Árabes'), T('Da Arábia, ao sul e a leste'), T('A Arábia ficava ao sul e a leste da terra de Israel.')]
      ];
      const pares = (nv === 0 ? PARES.slice(0, 3) : nv === 1 ? PARES.slice(0, 5) : PARES).map((p) => [p[0], p[1], p[2], 'Atos 2:9-11']);
      erros += Math.min(4, await Painel.ligar(el, { arte: RUA() + POVOS.map((p, i) => g(26 + i * 44.500, 194 + i % 2 * 3, p(1.06, i % 2 ? 'segura' : 'baixo'))).join(''),
        sub: T('Gente de todas as nações'), titulo: T('De onde eles vinham?'), texto: T('Em Jerusalém havia judeus de muitos países. Cada um ouvia os discípulos falarem na sua própria língua. Ligue cada povo ao lugar de onde vinha.'), pares }));
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: RUA() + [5, 7, 8, 6].map((n, i) => g([106, 134, 186, 214][i], 176, DISC(n, .9, 'baixo', false, i > 1))).join('') + '<path d="M116 196 h88 v-9 h-88Z" fill="#cdb98a" ' + K + '/>' + g(160, 188, PEDRO(1.3, 'abertos')) + g(34, 196, POVOS[0](1.12, 'baixo')) + g(78, 198, POVOS[6](1.08, 'segura')) + g(244, 198, POVOS[2](1.1, 'baixo')) + g(288, 196, POVOS[5](1.12, 'segura')),
        titulo: T('Pedro anuncia Jesus'), quem: T('Pedro'), fala: T('Este Jesus, que vocês crucificaram, Deus ressuscitou, e todos nós somos testemunhas disso. Deus o fez Senhor e Cristo.'), ref: 'Atos 2:32, 36', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: RUA() + '<path d="M60 196 h88 v-9 h-88Z" fill="#cdb98a" ' + K + '/>' + g(104, 188, PEDRO(1.32, 'aponta')) + g(186, 196, POVOS[4](1.14, 'ora')) + g(232, 198, POVOS[3](1.1, 'ora')) + g(280, 196, POVOS[1](1.12, 'segura')),
        sub: T('O que devemos fazer?'), titulo: T('Monte a resposta de Pedro'), texto: T('O povo ficou com o coração aflito e perguntou: "O que devemos fazer?" Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Arrependam-se,'), T('e cada um seja batizado'), T('em nome de Jesus Cristo.')] : [T('Arrependam-se,'), T('e cada um'), T('seja batizado'), T('em nome de Jesus Cristo.')] });
      if (!c.vivo()) return;
      const ops3 = [T('Cerca de três mil'), T('Doze'), T('Cento e vinte')];
      erros += await Painel.escolha(el, { arte: RUA() + [...Array(24)].map((_, i) => { const l = Math.floor(i / 12), x = 12 + (i % 12) * 26.500 + l * 7; return g(x, 158 + l * 13, i % 5 === 3 ? POVOS[(i + l) % 7](.7, 'baixo') : DISC((i * 7 + l) % 10, .7, i % 4 === 1 ? 'cima' : 'baixo')); }).join('') +
          '<path d="M30 200 V176 H290 V200Z" fill="#cdb98a" ' + K + '/><path d="M44 200 V182 H276 V200Z" fill="#4a9ccc" ' + F + '/>' + g(132, 212, PEDRO(1.1, 'aponta')) + g(182, 212, DISC(1, 1.06, 'ora')) + '<path d="M45 192 Q100 186 160 192 T275 191 V200 H45Z" fill="#4a9ccc"/><path d="M45 192 Q100 186 160 192 T275 191 M70 197 h24 M210 197 h30" stroke="#dff1fa" stroke-width="2" fill="none"/>',
        sub: T('Um dia de festa'), pergunta: T('Os que aceitaram a mensagem foram batizados. Quantas pessoas se juntaram aos discípulos naquele dia?'), opcoes: ops3, certa: 0, ref: 'Atos 1:15; 2:41',
        explica: T('Naquele dia, cerca de três mil pessoas foram acrescentadas. Os 120 que oravam juntos antes do Pentecostes viraram uma grande igreja.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: R.sala(true) + R.lampada(150, 62, .8) + '<path d="M134 68 h38 v4 h-38Z" fill="#8a5f38" ' + F + '/>' + [6, 1, 9, 7].map((n, i) => g(66 + i * 62, 176, DISC(n, 1, i % 2 ? 'baixo' : 'segura', false, i > 1))).join('') +
          '<path d="M74 172 H246 L258 186 H62Z" fill="#a8743c" ' + K + '/><path d="M72 186 V196 M248 186 V196" stroke="#22303c" stroke-width="7"/><ellipse cx="128" cy="175" rx="17" ry="7" fill="#d9a35a" ' + F + '/><path d="M120 172 l4 5 M127 171 l4 6 M134 172 l4 5" stroke="#a8742e" stroke-width="1.600"/><ellipse cx="196" cy="177" rx="15" ry="6" fill="#d9a35a" ' + F + '/>' + R.taca(162, 178, .9).replace(/#f2cf5b/g, '#c9774a') + E.sentado(30, 196, 1.1, '#6c8fb3', R.pedro(1, 'aponta')) + E.sentado(290, 196, 1.1, '#8aa6c4', DISC(4, 1, 'ora'), true),
        sub: T('A primeira igreja'), titulo: T('Monte o que a igreja fazia todos os dias'), texto: T('Toque nas partes na ordem certa.'),
        partes: [T('Eles perseveravam no ensino dos apóstolos,'), T('na comunhão,'), T('no partir do pão'), T('e nas orações.')] });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('pedro'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: SALA(true) + RODA(true),
        titulo: T('O Espírito Santo veio'), texto: T('Jesus cumpriu a promessa: o Espírito Santo deu coragem aos discípulos, e gente de muitas nações ouviu falar de Jesus na própria língua. Assim começou a igreja, que hoje está no mundo inteiro.'),
        verso: T('Todo aquele que invocar o nome do Senhor será salvo.'), ref: 'Atos 2:21', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
