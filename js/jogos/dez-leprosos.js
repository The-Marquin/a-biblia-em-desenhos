/* Os dez leprosos (Lucas 17:11-19). Aventura em etapas:
   1. Na entrada da aldeia (17:11-12). 2. Por que ficavam de longe (Levítico 13:45-46). 3. O pedido (17:13), com Painel.montar.
   4. A ordem de Jesus (17:14). 5. Curados no caminho (17:14), com Painel.tocar. 6. Um deles parou (17:15).
   7. O que ele fez (17:15-16). 8. Onde estão os nove? (17:17-18). 9. Quem ele era (17:16). 10. Diga obrigado
   (1 Tessalonicenses 5:18), com Painel.tocar. 11. Cada um na história, com Painel.ligar.
   Época: divisa entre a Samaria e a Galileia, colinas com oliveiras e aldeias de pedra. Quem tinha lepra vivia fora da aldeia,
   com roupa rasgada e o rosto coberto até o lábio; só o sacerdote podia dizer que a pessoa estava limpa e podia voltar para casa.
   Desenho sóbrio: a doença aparece só como panos enrolados nos braços. */
Jogos.registrar('dez-leprosos', (() => {
  const D = window.D, E = window.EPOCA, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  const COR = ['#b06a4a', '#4f7a9a', '#6b8a5a', '#8a5a7a', '#c9a24a', '#5a7a8a', '#a8483a', '#7a6a4a', '#7f6bb0', '#3f7a6a'];
  /* doente: manto cinzento, rosto coberto até o lábio, panos nos braços; o corpo vem na mesma pose */
  const DOENTE = (i, s, a, f) => g(0, 0, f ? [-s, s] : s, D.P(0, 0, { c: ['#a39a8a', '#968c7c', '#aba08c'][i % 3], v: '#c9c1b0', m: 1, k: 1 + i % 2, h: i % 3, a: a || 'baixo' }) + '<path d="M-9 -45.500 Q0 -42 9 -45.500 L7.500 -38.500 Q0 -34 -7.500 -38.500Z" fill="#d9d2c2" ' + F + '/><path d="M-9 -2 l3 -6 l3 6 M4 -1 l3 -7 l3 7" fill="#8a8070" stroke="#22303c" stroke-width="1.200"/>' +
    (a === 'cima' ? '<path d="M-14.500 -48 l5 2 M-13 -51 l1 0 M9.500 -46 l5 -2" stroke="#f4eedd" stroke-width="4"/>' : '<path d="M-11.500 -22 l5 1.500 M6.500 -20.500 l5 -1.500" stroke="#f4eedd" stroke-width="4"/>'));
  const CURADO = (i, s, a, f) => D.P(0, 0, { c: COR[i % 10], b: i % 2 ? '#e6d3a4' : '#5a3a1c', k: 1 + i % 2, h: i % 3, d: i % 3 !== 1, u: i % 4 === 2 ? '#e0c48a' : 0, a: a || 'cima', s, f });
  const SAMARITANO = (s, a, f) => CURADO(0, s, a, f);
  const JESUS = (s, a, f) => D.J(0, 0, { a: a || 'baixo', s, f });
  const DISC = (i, s, a, f) => D.P(0, 0, { c: ['#5b7a4a', '#7a5a8a', '#a87a3a'][i % 3], b: '#5a3a1c', k: 1, h: i % 3, d: true, a: a || 'baixo', s, f });
  const OLIVEIRA = (x, y, s) => g(x, y, s, '<path d="M-6 0 Q-1 -12 -8 -26 M5 0 Q0 -14 8 -28" stroke="#22303c" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-6 0 Q-1 -12 -8 -26 M5 0 Q0 -14 8 -28" stroke="#8a7a5a" stroke-width="4.600" fill="none" stroke-linecap="round"/><path d="M-28 -28 a13 12 0 0 1 9 -19 a18 14 0 0 1 32 -2 a13 12 0 0 1 14 21 a14 9 0 0 1 -22 5 a16 9 0 0 1 -33 -5Z" fill="#8fa36a" ' + K + '/><path d="M-18 -42 a8 6 0 0 1 9 -4 M6 -48 a8 6 0 0 1 9 4" stroke="#c3d09c" stroke-width="2.600" fill="none"/>');
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + D.morros(108, '#cfd49a', '#b4c07c') + '<path d="M0 138 Q150 122 320 136 V200 H0Z" fill="#dcc88e" ' + K + '/><path d="M24 156 q22 -5 46 0 M150 150 q24 -5 50 0 M230 178 q24 -5 50 0 M84 188 q24 -4 48 0" stroke="#bfa86a" stroke-width="2" fill="none"/>';
  const ALDEIA = (ceu) => CAMPO(ceu) + D.casa(4, 132, 38, 30, '#ead3a2') + D.casa(46, 128, 32, 26, '#f1dcae') + D.casa(26, 104, 30, 22, '#e3c894') + OLIVEIRA(104, 132, .85) + OLIVEIRA(296, 130, .8);

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: ALDEIA() + [[206, 154, 0], [232, 150, 1], [258, 154, 2], [280, 150, 3], [300, 156, 4], [190, 172, 5], [216, 174, 6], [242, 172, 7], [268, 174, 8], [294, 176, 9]].map(([x, y, i]) => g(x, y, 1, DOENTE(i, .82 + (y - 150) / 100, 'baixo', true))).join('') + g(34, 190, 1, DISC(0, 1.35)) + g(84, 195, 1, JESUS(1.65)),
        titulo: T('Os dez leprosos'), fala: T('Jesus ia para Jerusalém e passava entre a Samaria e a Galileia. Na entrada de uma aldeia, dez homens doentes apareceram e pararam de longe. Eles tinham lepra, uma doença de pele que dava muito medo naquele tempo.'), ref: 'Lucas 17:11-12', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ALDEIA('dawn') + [[166, 190, 0], [206, 194, 1], [246, 190, 2], [286, 194, 3]].map(([x, y, i]) => g(x, y, 1, DOENTE(i, 1.35, i % 2 ? 'ora' : 'baixo', true))).join('') + g(60, 162, 1, CURADO(4, .85, 'baixo')) + g(34, 160, 1, D.P(0, 0, { c: '#a04a4a', m: 1, v: '#e9d8b4', k: 1, s: .8 })),
        sub: T('Longe de todos'), pergunta: T('Por que os dez pararam de longe?'),
        opcoes: [T('Quem tinha lepra não podia chegar perto dos outros'), T('Eles estavam brincando de esconder'), T('Eles não gostavam de Jesus')], certa: 0, ref: 'Levítico 13:45-46',
        explica: T('Eles moravam fora da aldeia, longe da família. Além da dor, sentiam muita saudade.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CAMPO() + OLIVEIRA(288, 132, .8) + [[36, 160, 5], [70, 156, 6], [104, 160, 7], [138, 156, 8]].map(([x, y, i]) => g(x, y, 1, DOENTE(i, .95, 'cima'))).join('') + [[28, 192, 0], [72, 195, 1], [116, 192, 2], [160, 195, 3]].map(([x, y, i]) => g(x, y, 1, DOENTE(i, 1.3, 'cima'))).join('') + g(274, 194, 1, JESUS(1.55, 'baixo', true)),
        sub: T('Todos juntos, bem alto'), titulo: T('Monte o pedido dos dez'), texto: T('De longe, eles levantaram a voz. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Jesus, Mestre,'), T('tem misericórdia'), T('de nós!')] : [T('Jesus,'), T('Mestre,'), T('tem misericórdia'), T('de nós!')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO() + OLIVEIRA(160, 130, .8) + g(74, 195, 1, JESUS(1.8, 'aponta')) + g(28, 188, 1, DISC(1, 1.25)) + [[188, 188, 0], [224, 194, 1], [260, 188, 2], [294, 194, 3]].map(([x, y, i]) => g(x, y, 1, DOENTE(i, 1.25, i % 2 ? 'ora' : 'abertos', true))).join(''),
        sub: T('A ordem de Jesus'), pergunta: T('O que Jesus mandou os dez fazerem?'),
        opcoes: [T('"Vão e mostrem-se aos sacerdotes"'), T('"Voltem amanhã"'), T('"Tomem um banho de mar"')], certa: 0, ref: 'Lucas 17:14',
        explica: T('Só o sacerdote podia dizer que alguém estava curado e podia voltar para casa. Eles ainda estavam doentes, mas confiaram e foram!') });
      if (!c.vivo()) return;
      const NL = [5, 7, 10][nv], PL = [[36, 152], [96, 148], [156, 152], [216, 148], [276, 152], [36, 194], [96, 190], [156, 194], [216, 190], [276, 194]];
      await Painel.tocar(el, { sub: T('Pelo caminho'), ref: 'Lucas 17:14', titulo: T('Curados enquanto andavam!'), total: NL,
        texto: T('Eles foram andando, e de repente a doença sumiu. Toque em cada homem para ver o que Jesus fez.'),
        fim: { titulo: T('Os dez ficaram curados!'), texto: T('A pele ficou limpinha. Agora eles podiam abraçar a família e voltar para casa.') },
        desenho: (n, feitos) => ({
          fundo: CAMPO(n >= NL ? 'gold' : 'day') + (n >= NL ? D.raios(160, 60, '#fff', .3) : '') + OLIVEIRA(126, 116, .5) + OLIVEIRA(250, 116, .55) + PL.map(([x, y], i) => i >= NL || feitos.includes(i) ? g(x, y, 1, CURADO(i, y > 170 ? 1.05 : .85, i % 3 ? 'cima' : 'abertos')) : '').join(''),
          alvos: PL.slice(0, NL).map(([x, y], i) => { const s = y > 170 ? 1.05 : .85; return { i, nome: T('Homem {n}', { n: i + 1 }), area: [x - 26, y - 62 * s, 52, 64 * s], svg: g(x, y, 1, DOENTE(i, s)) }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CAMPO() + D.casa(270, 130, 40, 30, '#f1dcae') + D.casa(238, 126, 28, 22, '#ead3a2') + [[176, 146, 1], [198, 142, 2], [220, 146, 3], [242, 142, 4], [262, 148, 5], [186, 160, 6], [210, 162, 7], [234, 160, 8], [258, 164, 9]].map(([x, y, i]) => g(x, y, 1, CURADO(i, .7 + (y - 142) / 100, i % 2 ? 'cima' : 'baixo'))).join('') + g(82, 195, 1, SAMARITANO(1.85, 'segura', true)),
        titulo: T('Nove continuaram, um parou'), fala: T('Nove homens seguiram o caminho, muito contentes. Mas um deles olhou para as mãos, viu que estava curado e parou. Ele se lembrou de quem tinha feito aquilo.'), ref: 'Lucas 17:15', botao: T('Continuar') });
      if (!c.vivo()) return;
      const VOLTOU = CAMPO() + OLIVEIRA(24, 132, .8) + g(270, 186, 1, DISC(0, 1.2, 'baixo', true)) + g(302, 184, 1, DISC(2, 1.15, 'baixo', true)) + g(206, 195, 1, JESUS(1.75, 'abertos', true));
      erros += await Painel.escolha(el, { arte: VOLTOU + g(96, 194, 1, SAMARITANO(1.7, 'cima')),
        sub: T('Ele voltou'), pergunta: T('O que esse homem fez?'),
        opcoes: [T('Louvou a Deus em voz alta e agradeceu aos pés de Jesus'), T('Pediu mais um milagre'), T('Escondeu-se atrás da árvore')], certa: 0, ref: 'Lucas 17:15-16',
        explica: T('Antes ele gritava pedindo ajuda. Agora gritava de gratidão!') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VOLTOU + E.curvado(112, 194, 1.6, COR[0], '#5a3418'),
        sub: T('A pergunta de Jesus'), titulo: T('Onde estão os outros nove?'), quem: 'Jesus', fala: T('Não foram dez os que ficaram curados? Onde estão os outros nove? Só este estrangeiro voltou para dar glória a Deus?'), ref: 'Lucas 17:17-18', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: VOLTOU + g(122, 195, 1, SAMARITANO(1.7, 'segura')),
        sub: T('Um estrangeiro'), pergunta: T('De que povo era o homem que voltou?'),
        opcoes: [T('Era samaritano'), T('Era romano'), T('Era egípcio')], certa: 0, ref: 'Lucas 17:16',
        explica: T('Judeus e samaritanos não se davam bem naquele tempo. Mas o amor de Jesus é para todos, e foi o samaritano quem mostrou o que é gratidão.') });
      if (!c.vivo()) return;
      const NG = [3, 4, 5][nv];
      const casinha = '<path d="M-24 22 V-2 L0 -24 L24 -2 V22Z" fill="#f1dcae" ' + K + '/><path d="M-30 1 L0 -28 L30 1" fill="none" stroke="#22303c" stroke-width="8"/><path d="M-30 1 L0 -28 L30 1" fill="none" stroke="#c0503a" stroke-width="4"/><path d="M-6 22 V6 H6 V22Z" fill="#8a5a32" ' + F + '/>';
      const DAR = [
        ['A família', [18, 40, 88, 76], [62, 80], g(-16, 26, .86, D.P(0, 0, { c: '#4f7a9a', k: 1, d: true })) + g(14, 26, .82, D.P(0, 0, { c: '#a8557a', k: 1, m: 1 })) + g(0, 28, .5, D.P(0, 0, { c: '#e8a03a', k: 1, a: 'cima' }))],
        ['A comida', [118, 22, 84, 76], [160, 60], g(0, 22, 1.15, D.cesto(0, 0, 1, true)) + '<circle cx="-14" cy="-4" r="7" fill="#e8503a" ' + F + '/><circle cx="16" cy="-3" r="7" fill="#7cb36b" ' + F + '/>'],
        ['A casa', [214, 40, 88, 76], [258, 80], casinha],
        ['Os amigos', [18, 122, 88, 72], [62, 160], g(-16, 26, .8, D.P(0, 0, { c: '#7cb36b', k: 0, h: 2, a: 'cima' })) + g(16, 26, .8, D.P(0, 0, { c: '#e8a03a', k: 2, a: 'cima', m: 1 }))],
        ['Jesus', [214, 122, 88, 72], [258, 160], g(0, 29, .95, D.J(0, 0, { a: 'abertos' }))]];
      const CARTAO = (l, ok) => g(l[2][0], l[2][1], 1, '<rect x="-42" y="-37" width="84" height="' + (l[1][1] > 100 ? 72 : 74) + '" rx="14" fill="' + (ok ? '#fff3b0' : '#fffaf0') + '" ' + K + '/>' + l[3] + (ok ? '<path d="M30 -24 C16 -34 20 -46 28 -44 Q31 -44 32 -40 Q34 -45 38 -44 C46 -42 44 -32 30 -24Z" fill="#e0503f" ' + F + '/>' : ''));
      await Painel.tocar(el, { sub: T('Diga obrigado'), ref: '1 Tessalonicenses 5:18', titulo: T('Agradeça como o samaritano'), total: NG,
        texto: T('A Bíblia ensina a dar graças em tudo. Toque em cada cartão e diga: "Obrigado, Senhor!"'),
        fim: { titulo: T('Obrigado, Senhor!'), texto: T('Agradecer deixa o coração feliz. Que tal contar a Deus mais uma coisa boa do seu dia?') },
        desenho: (n, feitos) => ({
          fundo: D.ceu('gold') + D.raios(160, 110, '#fff', .35) + '<path d="M0 176 Q160 164 320 176 V200 H0Z" fill="#b4c07c" ' + K + '/>' + g(160, 195, 1, SAMARITANO(1.5, 'cima')) + DAR.map((l, i) => i >= NG || feitos.includes(i) ? CARTAO(l, true) : '').join(''),
          alvos: DAR.slice(0, NG).map((l, i) => ({ i, nome: T(l[0]), area: l[1], svg: CARTAO(l) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const pares = [
        [T('Os dez'), T('Pediram ajuda de longe'), T('Todos chamaram Jesus de Mestre e pediram misericórdia.'), 'Lucas 17:13'],
        [T('Os nove'), T('Foram embora sem agradecer'), T('Eles receberam o presente e se esqueceram de quem deu.'), 'Lucas 17:17'],
        [T('O samaritano'), T('Voltou para dar glória a Deus'), T('Jesus disse a ele: "A sua fé salvou você."'), 'Lucas 17:19'],
        [T('O sacerdote'), T('Dizia se a pessoa estava curada'), T('Era a lei que Deus tinha dado por meio de Moisés.'), 'Levítico 14:2-3']];
      erros += await Painel.ligar(el, { arte: CAMPO() + OLIVEIRA(290, 132, .8) + g(46, 192, 1, DOENTE(1, 1.35, 'cima')) + g(106, 194, 1, CURADO(3, 1.35, 'baixo')) + g(178, 194, 1, SAMARITANO(1.5, 'ora')) + g(248, 195, 1, JESUS(1.6, 'abertos', true)),
        sub: T('Dez curados, um agradecido'), titulo: T('O que cada um fez?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('samaritano-grato'); Progresso.lugar('Samaria'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CAMPO('gold') + D.raios(160, 70, '#fff', .35) + OLIVEIRA(30, 132, .9) + OLIVEIRA(292, 132, .9) + g(118, 195, 1, SAMARITANO(1.85, 'cima')) + g(210, 195, 1, JESUS(1.85, 'abertos', true)),
        titulo: T('Volte para agradecer!'), texto: T('Dez foram curados, mas só um voltou para dizer obrigado. Seja como ele: peça a Deus com confiança e nunca se esqueça de agradecer.'),
        verso: T('Deem graças a Deus em tudo.'), ref: '1 Tessalonicenses 5:18', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
