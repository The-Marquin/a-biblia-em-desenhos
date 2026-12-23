/* O Sermão do Monte (Mateus 5–7), sem a casa na rocha, que já está em outros jogos. Aventura em etapas:
   1. Jesus se senta e ensina (5:1-2). 2. As bem-aventuranças (5:3-9), com Painel.ligar.
   3. Sal e luz (5:13-16), com Painel.tocar. 4. Amar os inimigos (5:44-45). 5 e 6. O Pai Nosso (6:9-13), com Painel.montar.
   7. Aves e lírios (6:26-30), com Painel.tocar. 8. O Pai dá coisas boas (7:7-11). 9. A regra de ouro (7:12).
   Lugar: encosta perto do mar da Galileia, na primavera. As flores do desenho são anêmonas vermelhas, comuns ali
   (é uma das flores que podem ser os "lírios do campo"). O mestre ensinava sentado. */
Jogos.registrar('sermao-monte', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  /* luz suave, sem borda */
  const LUZ = (x, y, r, cor, op) => { const id = 'sm-' + Math.round(x) + '-' + Math.round(y) + '-' + Math.round(r); return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + cor + '" stop-opacity="' + op + '"/><stop offset=".55" stop-color="' + cor + '" stop-opacity="' + op * .55 + '"/><stop offset="1" stop-color="' + cor + '" stop-opacity="0"/></radialGradient><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + ')"/>'; };
  const POVO = (i, s, a, f, o) => D.P(0, 0, { c: ['#5a7a8a', '#a8683a', '#6b8a5a', '#8a5a7a', '#b5903a', '#4f7a9a'][i % 6], b: '#5a3a1c', m: i % 2, v: i % 2 ? ['#e9d8b4', '#d9e4ea', '#e6c9b4'][i % 3] : 0, k: (i + 1) % 3, h: i % 4, d: i % 2 === 0, a: a || 'baixo', s: s || .9, f, o });
  const CRIANCA = (s, a, f) => D.P(0, 0, { c: '#d98a3a', k: 1, h: 0, s: s || .66, a: a || 'baixo', f });
  /* Jesus sentado numa pedra */
  const SENTADO = (s, a) => '<g transform="scale(' + (s || 1) + ')"><path d="M-25 4 Q-28 -16 -16 -22 H14 Q28 -18 25 4Z" fill="#b3a68e" ' + K + '/><path d="M-18 -10 l7 4 M14 -14 l5 5" stroke="#8d816b" stroke-width="1.800"/>' + g(0, 1, D.J(0, 0, { a: a || 'abertos' })) + '<path d="M-14 -17 Q0 -22 15 -17 L20 2 H-18Z" fill="#fbfbf5" ' + K + '/><path d="M-6 -14 L-8 0 M6 -14 L9 0" stroke="#22303c" stroke-width="1.400" opacity=".4"/><path d="M-12 2 q0 -4 5 -4 q4 0 4 4Z M5 2 q0 -4 5 -4 q4 0 4 4Z" fill="#7a4a24" ' + K + ' stroke-width="1.500"/></g>';
  const FLOR = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 Q-2 -9 0 -17 M0 -5 q-7 -1 -9 -7 q8 0 9 7 M0 -4 q7 -1 9 -6 q-8 0 -9 6" stroke="#22303c" stroke-width="1.500" fill="#5f9a48"/><g fill="#e0453a" stroke="#22303c" stroke-width="1.400">' + [0, 72, 144, 216, 288].map((r) => '<ellipse cx="0" cy="-23.500" rx="4.400" ry="6" transform="rotate(' + r + ' 0 -18)"/>').join('') + '</g><circle cy="-18" r="3.200" fill="#2a2438"/></g>';
  /* pardal: aves comuns na Galileia */
  const AVE = (x, y, s, f) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M-17 4 L-30 9 L-27 1 L-15 -4Z" fill="#7a5230" ' + K + ' stroke-width="1.800"/><path d="M-19 1 Q-13 -13 3 -11 Q8 -20 16 -16 Q23 -12 18 -3 Q14 11 -4 10 Q-15 9 -19 1Z" fill="#c9a274" ' + K + ' stroke-width="1.900"/><path d="M7 -12 Q12 -20 18 -15 Q14 -11 7 -10Z" fill="#8a5a34"/><path d="M-15 0 Q-4 -10 7 -3 Q-1 8 -15 4Z" fill="#8a5a34" ' + K + ' stroke-width="1.600"/><path d="M20 -11 L27 -9 L20 -6Z" fill="#4a3a28"/><circle cx="14.500" cy="-11" r="1.600" fill="#22303c"/><path d="M-3 10 v6 M3 10 v6" stroke="#22303c" stroke-width="1.800"/></g>';
  /* encosta verde sobre o mar da Galileia */
  const MONTE = (ceu) => D.ceu(ceu || 'day') + D.nuvem(228, 26, .8) + '<path d="M0 84 Q60 62 120 78 T250 70 T330 82 V112 H0Z" fill="#a9a8c4" ' + K + '/><rect y="94" width="320" height="26" fill="#6fb4dc"/><path d="M0 94 H320" stroke="#22303c" stroke-width="2"/><path d="M34 104 q8 -4 16 0 M210 102 q8 -4 16 0 M270 109 q8 -4 16 0" stroke="#fff" stroke-width="1.800" fill="none"/><path d="M-6 206 V132 Q52 88 128 96 Q214 104 326 128 V206Z" fill="#9ccb6c" ' + K + '/><path d="M20 140 q4 -8 8 0 M288 146 q4 -8 8 0 M204 128 q4 -8 8 0 M60 176 q4 -8 8 0" stroke="#6fa046" stroke-width="2" fill="none"/>';
  const FLORES = FLOR(22, 178, .7) + FLOR(304, 170, .7) + FLOR(292, 192, .8) + FLOR(12, 198, .75);
  /* casa por dentro, para o sal e a luz */
  const CASA = '<rect width="320" height="200" fill="#dcc093"/><path d="M0 16 H320" stroke="#7a4f2c" stroke-width="13"/><path d="M0 9.500 H320 M0 22.500 H320" stroke="#22303c" stroke-width="2.200"/><path d="M30 60 q36 -7 70 0 M200 84 q40 7 84 0" stroke="#b99a68" stroke-width="2" fill="none"/><rect y="150" width="320" height="50" fill="#b08a5c"/><path d="M0 150 H320" ' + K + '/>';
  const PANELA = (x, y) => g(x, y, '<path d="M-26 0 Q-20 -10 -12 0 Q-2 -12 8 0 Q18 -9 26 0Z" fill="#8f8a80" ' + K + '/>' + D.fogo(0, -1, .5) + '<path d="M-24 -46 Q-30 -20 -14 -14 H14 Q30 -20 24 -46Z" fill="#7a4a34" ' + K + '/><ellipse cy="-46" rx="25" ry="6" fill="#c98a4a" ' + K + '/><path d="M-12 -46 q5 -3 10 0 M4 -45 q5 -3 9 0" stroke="#8a5a2a" stroke-width="1.800" fill="none"/>') ;
  const SAL = (x, y) => g(x, y, '<path d="M-17 -9 Q-14 5 0 5 Q14 5 17 -9Z" fill="#c9774a" ' + K + '/><path d="M-15 -9 Q-6 -22 2 -18 Q12 -18 15 -9Z" fill="#fff" ' + K + ' stroke-width="1.900"/><path d="M-6 -13 h.1 M2 -15 h.1 M7 -12 h.1" stroke="#9fb2c0" stroke-width="2.400" stroke-linecap="round"/>');
  const LAMP = (x, y, s) => D.an('an-pulsa', '<circle cx="' + (x + 14 * s) + '" cy="' + (y - 14 * s) + '" r="' + 24 * s + '" fill="#ffe08a" opacity=".45"/>') + '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-15 3 Q-17 -8 -2 -8 Q9 -8 18 -5 L15 0 Q8 4 -15 3Z" fill="#c9774a" ' + K + '/><path d="M15 -6 q-6 -8 0 -17 q7 9 0 17Z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.500"/></g>';
  const CESTO = (x, y) => g(x, y, '<path d="M-27 0 L-21 -36 H21 L27 0Z" fill="#c9a05a" ' + K + '/><path d="M-26 -8 H26 M-24.500 -18 H24.500 M-23 -28 H23 M-14 -36 L-18 0 M0 -36 V0 M14 -36 L18 0" stroke="#8a6428" stroke-width="1.800"/>');
  const SUPORTE = (x, y) => g(x, y, '<path d="M0 0 V-62" stroke="#22303c" stroke-width="9"/><path d="M0 0 V-62" stroke="#8a5a32" stroke-width="5"/><path d="M-18 2 Q0 -12 18 2Z" fill="#8a5a32" ' + K + '/><rect x="-22" y="-68" width="44" height="7" rx="3" fill="#a66a3a" ' + K + '/>');
  const AQUI = (x, y) => D.an('an-pulsa', '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#ffc83a" ' + K + ' stroke-width="2"/>');
  /* campo com sol e chuva: o Pai cuida dos dois lados */
  const CAMPOS = D.ceu('day') + D.sol(54, 40, 17) + D.nuvemEscura(232, 34, 1.050) + D.an('an-chuva', '<path d="M218 60 l-4 14 M238 58 l-4 14 M258 62 l-4 14 M278 58 l-4 14 M228 82 l-4 14 M250 84 l-4 14 M270 82 l-4 14" stroke="#5a9ad0" stroke-width="2.600" stroke-linecap="round"/>') + D.morros(116, '#c4dc9c', '#9cc872') + '<path d="M0 144 H320 V200 H0Z" fill="#b98a54"/><path d="M0 144 H320" ' + K + '/>' + [14, 40, 66, 92, 208, 234, 260, 286, 312].map((x) => '<path d="M' + x + ' 158 V138 M' + x + ' 150 q-7 -2 -7 -8 q7 1 7 8 M' + x + ' 146 q7 -2 7 -8 q-7 1 -7 8" stroke="#22303c" stroke-width="1.500" fill="#6cb04e"/><ellipse cx="' + x + '" cy="134" rx="3" ry="6.500" fill="#e8c65a" stroke="#22303c" stroke-width="1.500"/>').join('');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: MONTE('dawn') + g(160, 140, SENTADO(1.350)) + g(46, 184, POVO(1, 1.050)) + g(88, 194, POVO(0, 1.100)) + g(236, 194, POVO(2, 1.100, 'baixo', true)) + g(280, 184, POVO(3, 1.050, 'baixo', true)) + g(200, 196, CRIANCA(.8, 'cima', true)) + FLORES,
        titulo: T('Uma aula ao ar livre'), fala: T('Muita gente seguia Jesus. Ele subiu a um monte e se sentou, como os mestres daquele tempo faziam para ensinar. Os discípulos chegaram perto, e o povo ouviu com atenção.'), ref: 'Mateus 5:1-2', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const pares = [
        [T('Os que choram'), T('Serão consolados'), T('Deus chega perto de quem está triste.'), 'Mateus 5:4'],
        [T('Os que têm misericórdia'), T('Receberão misericórdia'), T('Ter misericórdia é perdoar e ajudar, mesmo quando o outro não merece.'), 'Mateus 5:7'],
        [T('Os que promovem a paz'), T('Serão chamados filhos de Deus'), T('Quem faz as pazes se parece com o Pai do céu.'), 'Mateus 5:9'],
        [T('Os humildes'), T('Deles é o Reino dos céus'), T('São os que sabem que precisam de Deus.'), 'Mateus 5:3'],
        [T('Os de coração limpo'), T('Verão a Deus'), T('Um coração limpo é sincero, sem maldade escondida.'), 'Mateus 5:8']];
      erros += await Painel.ligar(el, { arte: MONTE('day') + g(160, 150, SENTADO(1.550, 'aponta')) + g(52, 194, POVO(3, 1.150, 'ora', false, 1)) + g(98, 196, POVO(4, 1.100, 'segura')) + g(226, 196, POVO(5, 1.100, 'ora', true)) + g(272, 194, POVO(0, 1.150, 'baixo', true)) + FLORES,
        sub: T('Felizes são...'), titulo: T('Ligue cada um à promessa de Jesus'), pares: pares.slice(0, [3, 4, 5][nv]) });
      if (!c.vivo()) return;
      await Painel.tocar(el, { sub: T('Sal e luz'), ref: 'Mateus 5:13-16', titulo: T('Dê sabor e luz à casa'), total: 3,
        texto: T('Jesus disse aos discípulos: "Vocês são o sal da terra e a luz do mundo." Toque no ponto dourado: ponha o sal na comida, tire o cesto de cima da lamparina e leve a luz para o lugar alto.'),
        fim: { titulo: T('Agora todos enxergam'), texto: T('Ninguém acende uma lamparina para esconder. Quando você faz o bem, as pessoas veem e louvam o Pai que está nos céus.') },
        desenho: (n) => ({
          fundo: CASA + (n >= 3 ? LUZ(262, 104, 190, '#fff4c0', .9) : '') + PANELA(62, 194) + (n < 1 ? SAL(122, 190) : '') + (n >= 1 ? '<path d="M50 144 h.1 M60 141 h.1 M70 144 h.1 M56 137 h.1 M66 136 h.1" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' : '') + SUPORTE(248, 192) + (n < 3 ? LAMP(178, 190, 1) : LAMP(246, 122, 1.150)) + (n < 2 ? CESTO(182, 194) : n < 3 ? g(130, 194, '<g transform="rotate(-8)">' + CESTO(0, 0) + '</g>') : CESTO(150, 194)) + g(300, 196, CRIANCA(.95, n >= 3 ? 'cima' : 'baixo', true)) + g(106, 178, POVO(1, 1.080, n >= 3 ? 'abertos' : 'baixo')) + (n < 3 ? '<rect width="320" height="200" fill="#1c2440" opacity="' + [.42, .42, .22][n] + '"/>' : ''),
          alvos: n >= 3 ? [] : [{ i: n, nome: [T('O sal'), T('O cesto'), T('A lamparina')][n], area: [[96, 158, 52, 40], [150, 150, 64, 48], [156, 160, 52, 38]][n], svg: AQUI([122, 182, 176][n], [164, 150, 164][n]) }] }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPOS + g(130, 194, POVO(0, 1.300, 'segura')) + g(130, 194, '<g transform="scale(1.300)"><ellipse cy="-23" rx="9" ry="5" fill="#d9a560" ' + K + ' stroke-width="1.600"/></g>') + g(186, 194, POVO(2, 1.300, 'baixo', true)),
        sub: T('Um amor diferente'), pergunta: T('Jesus mostrou que o Pai manda o sol e a chuva para os bons e para os maus. Então, como devemos tratar quem nos faz mal?'),
        opcoes: [T('Amar, fazer o bem e orar por essa pessoa'), T('Fazer igual ao que ela fez'), T('Nunca mais ajudar ninguém')], certa: 0, ref: 'Mateus 5:44-45',
        explica: T('Amar não é achar certo o que a pessoa fez. Se alguém machuca você, conte a um adulto de confiança. Mas o seu coração não precisa guardar raiva.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: MONTE('gold') + D.raios(160, 40, '#fff', .3) + g(160, 194, D.J(0, 0, { s: 1.800, a: 'cima' })) + g(60, 194, POVO(0, 1.200, 'ora', false, 1)) + g(106, 196, CRIANCA(.95, 'ora')) + g(214, 196, POVO(1, 1.150, 'ora', true, 1)) + g(262, 194, POVO(4, 1.200, 'ora', true, 1)) + FLORES,
        sub: T('Como orar'), titulo: T('Monte o Pai Nosso'), texto: T('Jesus ensinou que orar é falar com Deus como quem fala com um Pai, sem se mostrar para os outros. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Pai nosso, que estás nos céus,'), T('santificado seja o teu nome.'), T('Venha o teu Reino.')] : [T('Pai nosso, que estás nos céus,'), T('santificado seja o teu nome.'), T('Venha o teu Reino.'), T('Seja feita a tua vontade,'), T('assim na terra como no céu.')] });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CASA + LUZ(274, 104, 170, '#fff4c0', .85) + SUPORTE(262, 192) + LAMP(258, 122, 1.100) + g(74, 194, POVO(4, 1.500, 'ora', false, 1)) + g(130, 194, POVO(1, 1.450, 'ora', false, 1)) + g(180, 196, CRIANCA(1.100, 'ora', true)) + g(216, 194, '<ellipse rx="15" ry="6.500" cy="-6" fill="#d9a560" ' + K + ' stroke-width="1.900"/><path d="M-6 -7 q3 -2 6 0 M3 -6 q3 -2 6 0" stroke="#9a6a34" stroke-width="1.400" fill="none"/>'),
        sub: T('Como orar'), titulo: T('Continue o Pai Nosso'), texto: T('Agora a segunda parte da oração. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('O pão nosso de cada dia nos dá hoje.'), T('Perdoa-nos, assim como nós perdoamos,'), T('e livra-nos do mal.')] : [T('O pão nosso de cada dia nos dá hoje.'), T('Perdoa-nos as nossas ofensas,'), T('assim como nós perdoamos a quem nos ofende.'), T('Não nos deixes cair em tentação,'), T('mas livra-nos do mal.')] });
      if (!c.vivo()) return;
      const VIDA = [[0, 66, 150], [1, 118, 192], [0, 250, 122], [1, 212, 178], [0, 282, 178], [1, 34, 192]], NB = [4, 5, 6][nv];
      const BICHO = (k, on) => k[0] ? FLOR(k[1], k[2], on ? 1.700 : 1.250) : AVE(k[1], k[2] - 10, on ? 1.250 : .95, k[1] > 200);
      await Painel.tocar(el, { sub: T('Não se preocupe'), ref: 'Mateus 6:26-30', titulo: T('Encontre as aves e as flores'), total: NB,
        texto: T('Jesus disse: "Olhem as aves e as flores do campo." Toque em cada uma para ver como Deus cuida delas.'),
        fim: { titulo: T('Você vale muito mais'), texto: T('As aves não plantam nem guardam em celeiros, e o Pai as alimenta. Nem o rei Salomão se vestiu tão bem como as flores. Deus cuida de você também!') },
        desenho: (n, feitos) => ({
          fundo: MONTE('day') + D.arvore(296, 146, .9) + g(160, 146, SENTADO(1.250, 'aponta')) + feitos.map((i) => '<circle cx="' + VIDA[i][1] + '" cy="' + (VIDA[i][2] - 14) + '" r="25" fill="#fff6c8" opacity=".75"/>' + BICHO(VIDA[i], true)).join(''),
          alvos: VIDA.slice(0, NB).map((k, i) => ({ i, nome: k[0] ? T('Uma flor') : T('Uma ave'), area: [k[1] - 25, k[2] - 36, 50, 44], svg: BICHO(k, false) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CASA + '<rect x="36" y="44" width="36" height="38" fill="#a9dcf5" ' + K + '/><path d="M48 44 V82 M60 44 V82" stroke="#7a4f2c" stroke-width="3.400"/>' + g(128, 194, POVO(0, 1.750, 'segura')) + g(128, 194, '<g transform="scale(1.750)"><ellipse cy="-23" rx="11" ry="5.500" fill="#d9a560" ' + K + ' stroke-width="1.600"/><path d="M-5 -24 q2.500 -2 5 0 M2 -23 q2.500 -2 5 0" stroke="#9a6a34" stroke-width="1.200" fill="none"/></g>') + g(204, 194, CRIANCA(1.300, 'abertos', true)) + D.pedra(262, 180, 13, '#a39a8a'),
        sub: T('Peça ao Pai'), pergunta: T('Jesus perguntou: "Se um filho pedir pão, o pai vai dar a ele uma pedra?" O que ele queria ensinar?'),
        opcoes: [T('O Pai do céu dá coisas boas a quem pede'), T('Não devemos pedir nada a Deus'), T('Pedras também servem de comida')], certa: 0, ref: 'Mateus 7:7-11',
        explica: T('Jesus disse: "Peçam, busquem, batam." Deus ouve e sabe o que é bom para nós, mesmo quando a resposta é diferente do que esperamos.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: MONTE('day') + D.arvore(284, 156, 1.100) + g(88, 194, CRIANCA(1.500, 'abertos')) + g(132, 194, D.P(0, 0, { c: '#5a9a7a', m: 1, k: 2, h: 1, s: 1.450, a: 'abertos' })) + g(226, 194, D.P(0, 0, { c: '#7a6ab0', k: 0, h: 2, s: 1.400, a: 'baixo', f: true })) + FLORES,
        sub: T('A regra de ouro'), pergunta: T('Jesus ensinou: "Façam aos outros o que vocês querem que eles façam a vocês." Uma criança nova está sozinha no recreio. O que combina com isso?'),
        opcoes: [T('Chamá-la para brincar junto'), T('Fingir que não viu'), T('Esperar que ela venha pedir')], certa: 0, ref: 'Mateus 7:12',
        explica: T('Você ia gostar que alguém chamasse você, não ia? Essa regra serve para a escola, a casa e a vida toda.') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('jesus'); Progresso.lugar('O monte'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: MONTE('gold') + D.raios(160, 40, '#fff', .3) + g(160, 150, SENTADO(1.600)) + g(56, 194, POVO(1, 1.150, 'cima')) + g(100, 196, CRIANCA(.95, 'cima')) + g(224, 196, POVO(2, 1.150, 'cima', true)) + g(270, 194, POVO(3, 1.150, 'cima', true)) + FLORES,
        titulo: T('Palavras para viver'), texto: T('O povo ficou admirado, porque Jesus ensinava com autoridade. Escolha uma coisa que você aprendeu hoje e pratique ainda esta semana!'),
        verso: T('Buscai primeiro o reino de Deus, e a sua justiça.'), ref: 'Mateus 6:33', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
