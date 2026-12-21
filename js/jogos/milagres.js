/* Milagres de Jesus: cada rodada mostra uma cena desenhada e pergunta que milagre é. Usa Painel.escolha.
   As cenas seguem os detalhes dos Evangelhos: as seis talhas de pedra em Caná (Jo 2:6), Bartimeu à beira do caminho
   perto de Jericó (Mc 10:46), o telhado aberto em Cafarnaum (Mc 2:4), Lázaro saindo do túmulo envolto em faixas (Jo 11:44),
   só um dos dez leprosos voltando para agradecer (Lc 17:15), as redes que começaram a se romper (Lc 5:6). */
Jogos.registrar('milagres', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const gente = (xs, y, s, o) => xs.map((x, i) => '<g transform="translate(' + x + ' ' + y + ')">' + D.P(0, 0, Object.assign({ c: ['#c94f4f', '#7a9a5a', '#c9a24a', '#6a5a8a', '#4f8a7a', '#b06a4a'][i % 6], k: i % 4, h: i % 4, m: i % 2, s: s || .5 }, o || {})) + '</g>').join('');
  const TALHA = (x) => '<g transform="translate(' + x + ' 168)"><path d="M-11 0 Q-14 -18 -9 -30 H9 Q14 -18 11 0Z" fill="#cfc4ae" ' + K + ' stroke-width="2"/><path d="M-9 -30 H9 V-34 H-9Z" fill="#8a2a4a" stroke="#22303c" stroke-width="2"/></g>';
  const CENAS = {
    vinho: () => D.ceu('day') + '<rect width="320" height="200" fill="#efe1c2"/><rect y="168" width="320" height="32" fill="#c9a46a"/>' + [40, 70, 100, 130, 160, 190].map(TALHA).join('') +
      D.J(260, 192, { a: 'aponta', s: .8, f: true }) + gente([214], 194, .6, { a: 'segura' }) +
      '<g transform="translate(214 172)"><path d="M-7 -10 H7 L5 2 H-5Z" fill="#d9c08a" stroke="#22303c" stroke-width="1.8"/><path d="M-6 -7 H6" stroke="#8a2a4a" stroke-width="3"/></g>',
    tempestade: () => D.ceu('storm') + [20, 70, 120, 170, 220, 270, 300].map((x) => '<path d="M' + x + ' 20 l-10 34 M' + (x + 22) + ' 60 l-10 34" stroke="#c9d6e0" stroke-width="2" opacity=".6"/>').join('') +
      '<path d="M250 10 l-14 34 h12 l-16 36 l30 -44 h-12 l12 -26Z" fill="#ffd54a" stroke="#22303c" stroke-width="2"/>' + D.mar(130, '#2c5f8f') + D.barco(160, 150, 1.1) + D.J(160, 138, { a: 'abertos', s: .6 }) + gente([128, 196], 140, .5, { a: 'cima' }),
    aguas: () => D.ceu('night') + D.estrelas(20, 5, 80) + D.lua(270, 30) + D.mar(120, '#24476b') + D.barco(250, 150, .8) + D.J(120, 160, { a: 'abertos', s: .7 }) +
      '<g transform="translate(160 168)">' + D.P(0, 0, { c: '#5a7a9a', b: '#a0702c', k: 1, h: 2, d: true, a: 'cima', s: .6 }) + '</g><path d="M140 168 q20 6 40 0" stroke="#9cc3e0" stroke-width="3" fill="none"/>',
    paes: () => D.ceu('day') + D.morros(110, '#9fcf7a', '#7cb85f') + D.chao(150, '#8fc46a') + gente([30, 60, 250, 280, 300], 150, .45) + D.J(130, 194, { a: 'cima', s: .8 }) +
      D.cesto(200, 188, .9, true) + D.peixe(236, 182, .8) + D.peixe(250, 192, .8) + gente([90], 196, .55, { m: 0, a: 'segura' }),
    cego: () => D.ceu('day') + D.morros(110, '#c9b98a', '#b8a678') + D.chao(150, '#d9c08a') + D.muralha(220, 150, 100, 40, '#d9b77a') +
      '<path d="M0 176 Q160 150 320 168" stroke="#e7d2a0" stroke-width="16" fill="none"/>' + '<g transform="translate(120 188)">' + D.P(0, 0, { c: '#8a7a6a', k: 2, h: 3, d: true, a: 'cima', s: .7 }) + '</g>' +
      '<path d="M96 190 l20 -12 l14 10Z" fill="#a0784a" stroke="#22303c" stroke-width="1.8"/>' + D.J(190, 194, { a: 'aponta', s: .8, f: true }),
    lazaro: () => D.ceu('day') + D.chao(150, '#c9b27a') + '<path d="M150 150 Q150 60 250 60 Q320 60 320 100 V150Z" fill="#b8a678" ' + K + '/><path d="M200 150 V112 a20 20 0 0 1 40 0 V150Z" fill="#3a2e24" ' + K + '/>' +
      D.pedra(275, 140, 18, '#a89a78') + '<g transform="translate(220 150)"><path d="M-9 0 L-10 -36 Q0 -46 10 -36 L9 0Z" fill="#f3efe4" ' + K + ' stroke-width="2"/><path d="M-9 -12 H9 M-9 -24 H9" stroke="#c9c2b0" stroke-width="2"/><circle cx="0" cy="-42" r="8" fill="#f3efe4" stroke="#22303c" stroke-width="2"/></g>' +
      D.J(110, 194, { a: 'aponta', s: .8 }) + gente([50, 76], 194, .55, { m: 1, a: 'ora' }),
    telhado: () => D.ceu('day') + D.chao(160, '#d9c08a') + '<rect x="60" y="70" width="200" height="90" fill="#e7d2a0" ' + K + '/><rect x="56" y="62" width="208" height="10" fill="#b8a678" ' + K + '/>' +
      '<path d="M130 62 h50" stroke="#3a2e24" stroke-width="10"/><path d="M134 66 V100 M176 66 V100" stroke="#8a5a32" stroke-width="2"/><rect x="128" y="100" width="54" height="10" rx="2" fill="#c9a46a" stroke="#22303c" stroke-width="2"/>' +
      '<g transform="translate(155 108) rotate(-90)">' + D.P(0, 0, { c: '#8a7a6a', k: 1, h: 1, d: true, s: .45 }) + '</g>' + gente([110, 210], 62, .45, { a: 'segura' }) + D.J(80, 158, { a: 'aponta', s: .55 }) + gente([230, 250], 158, .45),
    leprosos: () => D.ceu('day') + D.morros(110, '#c9b98a', '#b8a678') + D.chao(150, '#d9c08a') + gente([180, 198, 216, 234, 252, 270, 288, 306, 196, 230].slice(0, 9), 160, .4, { v: '#d9d4cc' }) +
      '<g transform="translate(110 194) rotate(-12)">' + D.P(0, 0, { c: '#b06a4a', k: 1, h: 1, d: true, a: 'ora', s: .6 }) + '</g>' + D.J(60, 194, { a: 'abertos', s: .8 }),
    pesca: () => D.ceu('dawn') + D.mar(110) + D.barco(130, 140, 1) + D.barco(250, 146, .8) + '<path d="M150 140 Q190 190 240 146" fill="#9cc3e0" opacity=".5" stroke="#22303c" stroke-width="1.6" stroke-dasharray="3 3"/>' +
      [0, 1, 2, 3, 4, 5, 6].map((i) => D.peixe(160 + i * 11, 160 + (i % 3) * 7, .45, '#c9d6e0')).join('') + gente([142], 132, .5, { a: 'segura' }) + D.J(114, 132, { a: 'aponta', s: .52 }),
    jairo: () => '<rect width="320" height="200" fill="#e7d2a0"/><rect y="160" width="320" height="40" fill="#c9a46a"/><rect x="140" y="140" width="120" height="20" fill="#a0702c" ' + K + '/>' +
      '<g transform="translate(200 144)">' + D.P(0, 0, { c: '#e8a0b0', k: 1, h: 1, m: 1, a: 'abertos', s: .55 }) + '</g>' + D.J(110, 192, { a: 'segura', s: .8 }) + gente([280, 300], 192, .55, { a: 'ora', d: true }),
    centuriao: () => D.ceu('day') + D.chao(150, '#d9c08a') + D.casa(220, 150, 90, 60, '#e7d2a0') + '<g transform="translate(160 194)">' + D.P(0, 0, { c: '#a03a3a', b: '#c9a24a', k: 1, h: 0, a: 'ora', s: .85 }) +
      '<path d="M-10 -60 h20 l-4 -8 h-12Z" fill="#c9a24a" stroke="#22303c" stroke-width="1.6" transform="scale(.85)"/></g>' + D.J(80, 194, { a: 'abertos', s: .8 }),
    manto: () => D.ceu('day') + D.chao(150, '#d9c08a') + gente([30, 60, 240, 270, 300], 170, .55) + D.J(170, 194, { a: 'baixo', s: .85, f: true }) +
      '<g transform="translate(134 196) rotate(-20)">' + D.P(0, 0, { c: '#8a6a8a', k: 2, h: 1, m: 1, v: '#cfc4ae', a: 'aponta', s: .6 }) + '</g>'
  };
  /* [cena, nome do milagre, explicação, referência, só para quem é maior] */
  const MILAGRES = [
    ['vinho', 'Jesus transformou água em vinho', 'Num casamento em Caná, o vinho acabou. Jesus mandou encher seis talhas de pedra com água, e a água virou o melhor vinho da festa. Foi o primeiro sinal de Jesus.', 'João 2:6-11'],
    ['tempestade', 'Jesus acalmou a tempestade', 'Jesus dormia no barco quando veio uma ventania. Os discípulos o acordaram, e ele disse ao mar: "Silêncio! Fique quieto!" E tudo ficou calmo.', 'Marcos 4:37-41'],
    ['aguas', 'Jesus andou sobre as águas', 'De madrugada, Jesus foi até o barco andando sobre o mar. Pedro também andou um pouco, mas teve medo, começou a afundar, e Jesus o segurou.', 'Mateus 14:25-31'],
    ['paes', 'Jesus multiplicou os pães e os peixes', 'Com cinco pães e dois peixes de um menino, Jesus alimentou cinco mil homens, fora as mulheres e as crianças. Ainda sobraram doze cestos.', 'João 6:9-13'],
    ['cego', 'Jesus curou o cego Bartimeu', 'Bartimeu estava sentado à beira do caminho, perto de Jericó, e gritava: "Jesus, Filho de Davi, tenha compaixão de mim!" Jesus o curou, e ele passou a seguir Jesus.', 'Marcos 10:46-52'],
    ['lazaro', 'Jesus ressuscitou Lázaro', 'Lázaro estava no túmulo havia quatro dias. Jesus chorou, orou e chamou: "Lázaro, venha para fora!" E ele saiu, ainda envolto em faixas.', 'João 11:39-44'],
    ['telhado', 'Jesus curou o paralítico descido pelo telhado', 'A casa estava cheia. Quatro amigos abriram o telhado e desceram o homem na maca. Jesus perdoou os pecados dele e disse: "Levante-se e ande."', 'Marcos 2:3-12'],
    ['leprosos', 'Jesus curou dez leprosos', 'Os dez foram curados no caminho, mas só um voltou para agradecer, louvando a Deus em alta voz. E ele era samaritano.', 'Lucas 17:12-19'],
    ['pesca', 'A pesca maravilhosa', 'Pedro tinha pescado a noite toda sem pegar nada. Jesus mandou jogar as redes de novo, e vieram tantos peixes que as redes começaram a se romper.', 'Lucas 5:4-7'],
    ['jairo', 'Jesus ressuscitou a filha de Jairo', 'Jesus segurou a mão da menina e disse: "Talita cumi", que quer dizer "Menina, eu lhe digo: levante-se!" E ela se levantou na mesma hora.', 'Marcos 5:41-42'],
    ['centuriao', 'Jesus curou o servo do centurião', 'O oficial romano disse: "Basta uma palavra tua, e o meu servo será curado." Jesus se admirou com a fé dele, e o servo foi curado naquela hora.', 'Mateus 8:5-13', 1],
    ['manto', 'A mulher que tocou no manto de Jesus', 'Ela estava doente havia doze anos e pensou: "Se eu tocar nas roupas dele, ficarei curada." Jesus disse: "A sua fé a curou. Vá em paz."', 'Marcos 5:25-34', 1]
  ];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    const base = MILAGRES.filter((m) => nv > 0 || !m[4]);
    const lista = c.sortear(base, nv === 0 ? 6 : 8);
    const nOps = [3, 4, 4][nv];
    let acertos = 0;
    (async () => {
      for (let i = 0; i < lista.length; i++) {
        if (!c.vivo()) return;
        const [cena, nome, explica, ref] = lista[i];
        const outros = c.sortear(base.filter((m) => m[1] !== nome), nOps - 1).map((m) => T(m[1]));
        await Painel.escolha(el, {
          topo: Painel.placar([[T('Milagre'), (i + 1) + '/' + lista.length], [T('Acertos'), acertos]]),
          arte: CENAS[cena](),
          pergunta: T('Que milagre de Jesus é este?'), opcoes: [T(nome)].concat(outros), certa: 0,
          explica: T(explica), ref, seguir: i < lista.length - 1 ? T('Próximo milagre') : T('Ver resultado'),
          aoAcertar: (e) => { if (!e) acertos++; }
        });
      }
      if (!c.vivo()) return;
      const n = lista.length;
      c.final({ estrelas: acertos >= n - 1 ? 3 : acertos >= n / 2 ? 2 : 1, pontos: acertos * 10,
        arte: CENAS.paes(),
        titulo: T('Testemunha dos milagres'), texto: T('Você acertou {n} de {t} de primeira.', { n: acertos, t: n }) + ' ' + T('Os milagres mostram que Jesus tem poder sobre a doença, a natureza e até a morte, e que ele se importa com cada pessoa.'),
        verso: T('Estes sinais foram escritos para que vocês creiam que Jesus é o Cristo, o Filho de Deus, e, crendo, tenham vida em seu nome.'), ref: 'João 20:31', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar };
})());
