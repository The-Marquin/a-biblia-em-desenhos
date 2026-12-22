/* O dia de Pentecostes (Atos 1–2). Aventura em etapas:
   1. Jesus manda os discípulos esperarem em Jerusalém a promessa do Pai: eles vão receber poder do Espírito Santo e
      ser testemunhas até os confins da terra (1:4, 8). Depois ele sobe ao céu (1:9).
   2. O dia de Pentecostes: um som do céu como de um vento forte e línguas como de fogo sobre cada um (2:1-4).
   3. As nações (Painel.ligar): judeus vindos de muitos lugares ouviam na própria língua (2:5-11).
   4. Pedro se levanta e anuncia Jesus; "Arrependam-se, e cada um seja batizado" (2:14, 36-38); cerca de três mil (2:41).
   5. A igreja: perseveravam no ensino dos apóstolos, na comunhão, no partir do pão e nas orações (2:42).
   Época: Jerusalém, cinquenta dias depois da Páscoa, na festa da colheita (Pentecostes), cheia de visitantes. */
Jogos.registrar('pentecostes', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const DISC = (i, s, a, fogo) => '<g>' + D.P(0, 0, { c: ['#6c8fb3', '#8a6a3a', '#6b8a5a', '#b5562a', '#8a6a9a', '#a08050'][i % 6], b: '#4a3020', k: i % 3, h: i % 4, d: i % 2 === 0, m: i === 4, v: i === 4 ? '#3a6aa0' : 0, a: a || 'baixo', s: s || .5 }) +
    (fogo ? '<path d="M0 ' + (-60 * (s || .5) - 3) + ' q-6 -8 0 -18 q2 6 5 2 q2 8 -5 16Z" fill="#ff8a2a" stroke="#c94f2a" stroke-width="1"/>' : '') + '</g>';
  const PEDRO = (s, a, f) => D.P(0, 0, { c: '#6c8fb3', b: '#a0703f', k: 1, h: 3, d: true, a: a || 'baixo', s: s || .62, f });
  const JESUS = (s, a) => D.P(0, 0, { c: '#fffaf0', b: '#c94f4f', k: 1, h: 1, d: true, l: 1, a: a || 'abertos', s: s || .62 });
  /* a sala de cima, numa casa de Jerusalém */
  const SALA = (fogo) => '<rect width="320" height="200" fill="#e7d2a0"/><rect y="150" width="320" height="50" fill="#b98a5a"/><path d="M0 150 H320" stroke="#22303c" stroke-width="2"/>' +
    '<rect x="40" y="40" width="44" height="54" rx="20" fill="' + (fogo ? '#ffe9a8' : '#bfe0f7') + '" ' + K + '/><rect x="236" y="40" width="44" height="54" rx="20" fill="' + (fogo ? '#ffe9a8' : '#bfe0f7') + '" ' + K + '/>' +
    (fogo ? '<path d="M20 70 Q90 50 160 70 T300 64" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/><path d="M30 100 Q100 84 170 100 T310 96" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>' : '');
  const RODA = (fogo, a) => [0, 1, 2, 3, 4, 5].map((i) => '<g transform="translate(' + (40 + i * 48) + ' ' + (190 + (i % 2) * 4) + ')">' + DISC(i, .64, a || (fogo ? 'cima' : 'ora'), fogo) + '</g>').join('');
  const RUA = (ceu) => D.ceu(ceu || 'day') + D.cidade(140, '#e2cfa0') + D.chao(150, '#d9c48a');
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.morros(140, '#9fb876', '#86a860') + D.nuvem(160, 40, 1.2) + '<g transform="translate(160 100)">' + JESUS(.6) + '</g>' +
          [0, 1, 2, 3, 4].map((i) => '<g transform="translate(' + (60 + i * 50) + ' 192)">' + DISC(i, .45, 'cima') + '</g>').join(''),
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
      erros += Math.min(4, await Painel.ligar(el, { arte: RUA() + [0, 1, 2, 3, 4, 5, 6].map((i) => '<g transform="translate(' + (30 + i * 42) + ' ' + (190 + (i % 2) * 6) + ')">' + D.P(0, 0, { c: ['#c94f4f', '#3a6aa0', '#d9a441', '#6b8a5a', '#8a4a6a', '#2f8a7a', '#a0703f'][i], k: i % 4, h: i % 4, u: i % 3 === 0 ? '#e8dcc0' : 0, m: i % 3 === 1, v: i % 3 === 1 ? '#efe3c8' : 0, s: .46, a: i % 2 ? 'aponta' : 'baixo' }) + '</g>').join(''),
        sub: T('Gente de todas as nações'), titulo: T('De onde eles vinham?'), texto: T('Em Jerusalém havia judeus de muitos países. Cada um ouvia os discípulos falarem na sua própria língua. Ligue cada povo ao lugar de onde vinha.'), pares }));
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: RUA() + '<g transform="translate(160 192)">' + PEDRO(.8, 'abertos') + '</g>' + [0, 1, 2, 3].map((i) => '<g transform="translate(' + (30 + i * 30 + (i > 1 ? 160 : 0)) + ' 196)">' + DISC(i + 1, .45) + '</g>').join(''),
        titulo: T('Pedro anuncia Jesus'), quem: T('Pedro'), fala: T('Este Jesus, que vocês crucificaram, Deus ressuscitou, e todos nós somos testemunhas disso. Deus o fez Senhor e Cristo.'), ref: 'Atos 2:32, 36', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: RUA() + '<g transform="translate(160 192)">' + PEDRO(.8, 'aponta') + '</g>',
        sub: T('O que devemos fazer?'), titulo: T('Monte a resposta de Pedro'), texto: T('O povo ficou com o coração aflito e perguntou: "O que devemos fazer?" Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Arrependam-se,'), T('e cada um seja batizado'), T('em nome de Jesus Cristo.')] : [T('Arrependam-se,'), T('e cada um'), T('seja batizado'), T('em nome de Jesus Cristo.')] });
      if (!c.vivo()) return;
      const ops3 = [T('Cerca de três mil'), T('Doze'), T('Cento e vinte')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.chao(150, '#d9c48a') + [...Array(24)].map((_, i) => '<g transform="translate(' + (14 + (i % 12) * 26) + ' ' + (170 + Math.floor(i / 12) * 26) + ')">' + D.P(0, 0, { c: ['#c94f4f', '#3a6aa0', '#d9a441', '#6b8a5a', '#8a4a6a', '#2f8a7a'][i % 6], k: i % 4, h: i % 4, s: .32, a: 'cima' }) + '</g>').join(''),
        sub: T('Um dia de festa'), pergunta: T('Os que aceitaram a mensagem foram batizados. Quantas pessoas se juntaram aos discípulos naquele dia?'), opcoes: ops3, certa: 0, ref: 'Atos 1:15; 2:41',
        explica: T('Naquele dia, cerca de três mil pessoas foram acrescentadas. Os 120 que oravam juntos antes do Pentecostes viraram uma grande igreja.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: SALA(false) + '<rect x="120" y="140" width="80" height="12" rx="4" fill="#8a5a32" ' + K + '/><ellipse cx="160" cy="138" rx="14" ry="6" fill="#d9a45a" ' + K + ' stroke-width="1.8"/>' + RODA(false, 'baixo'),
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
