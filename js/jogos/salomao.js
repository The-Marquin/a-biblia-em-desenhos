/* A sabedoria de Salomão (1 Reis 3; 4:29-34; 10:1-10). Aventura em etapas:
   1. O jovem rei Salomão ama o Senhor; em Gibeom, Deus aparece num sonho: "Peça o que quiser" (3:3-5).
   2. Salomão pede um coração sábio para governar o povo (3:9); Deus dá também riquezas e honra (3:11-13).
   3. As duas mulheres e o bebê (3:16-28), contado com cuidado: a mãe verdadeira prefere entregar o filho a vê-lo sofrer.
   4. Os provérbios de Salomão (4:32): ligar o começo e o fim de cada provérbio (Painel.ligar).
   5. A visita da rainha de Sabá (10:1-10): no salão do trono (motor cena-busca), o trono de marfim com leões, o ouro,
      as especiarias, as pedras preciosas e os servos.
   Época: Jerusalém por volta de 950 a.C., o reino unido de Israel no auge. */
Jogos.registrar('salomao', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const COR_S = '#3a4fa0';
  const COROA = '<path d="M-10 -52 Q0 -57 10 -52 L11.500 -64 L6 -59 L3.500 -67 L0 -60 L-3.500 -67 L-6 -59 L-11.500 -64Z" fill="#f2cf5b" ' + F + '/><circle cy="-57" r="1.700" fill="#c8402f"/><circle cx="-6" cy="-56" r="1.200" fill="#2f6fb0"/><circle cx="6" cy="-56" r="1.200" fill="#2f6fb0"/>';
  const SALOMAO = (s, a, f, o) => R.veste(D.P(0, 0, { c: COR_S, b: '#e3b23c', k: 1, h: 1, d: true, a: a || 'baixo', s, f, o }), R.LISTRAS + R.barra('#e3b23c', '#24336e') + R.xale('#f4e6bf', '#8a2f3a') + (a === 'ora' ? '<circle cx="-2" cy="-27" r="3.600" fill="#c98d62" ' + F + '/><circle cx="2" cy="-27" r="3.600" fill="#c98d62" ' + F + '/>' : '') + COROA);
  const O_RAINHA = { c: '#c0622f', b: '#f2cf5b', m: 1, k: '#8a5636', h: 1, v: '#7a2f5a' };
  const RAINHA = (s, a, f) => R.veste(D.P(0, 0, Object.assign({}, O_RAINHA, { a: a || 'baixo', s, f })), R.LISTRAS + R.barra('#7a2f5a', '#f2cf5b') + '<path d="M-7.500 -36 Q0 -26 7.500 -36" stroke="#22303c" stroke-width="4.600" fill="none"/><path d="M-7.500 -36 Q0 -26 7.500 -36" stroke="#f2cf5b" stroke-width="2.800" fill="none"/><circle cy="-30.500" r="2" fill="#3aa65a" stroke="#22303c" stroke-width=".9"/><path d="M-10 -52 Q0 -58 10 -52 L10.500 -57 L4.500 -59 L0 -66 L-4.500 -59 L-10.500 -57Z" fill="#f2cf5b" ' + F + '/><circle cy="-58.500" r="1.700" fill="#c8402f"/><circle cx="-10.500" cy="-43" r="1.900" fill="#f2cf5b" stroke="#22303c" stroke-width=".9"/><circle cx="10.500" cy="-43" r="1.900" fill="#f2cf5b" stroke="#22303c" stroke-width=".9"/>');
  const MULHER = (i, s, a, f, mais) => R.veste(D.P(0, 0, { c: i ? '#6b8a5a' : '#8a6a9a', b: '#5a3a1c', m: 1, v: i ? '#e9d8b4' : '#f1ead6', k: 1 + i, h: 0, a: a || 'baixo', s, f }), R.barra(i ? '#3f5a34' : '#54406a', '#eadbb0') + (mais || ''));
  /* guarda com um dos escudos de ouro (1 Reis 10:16-17) */
  const GUARDA = (s, f, mais) => R.veste(D.P(0, 0, { c: '#a8322a', b: '#5a3a22', k: 1, h: 0, d: true, a: 'baixo', s, f }), R.barra('#5a1f1a', '#f2cf5b') + '<path d="M-10.500 -49 Q-11 -60 0 -64 Q11 -60 10.500 -49 Q0 -54 -10.500 -49Z" fill="#c98f4e" ' + F + '/><path d="M0 -64 V-53" stroke="#7a4a24" stroke-width="1.600"/>' + (mais === undefined ? '<path d="M13 -74 V0" stroke="#22303c" stroke-width="4.600"/><path d="M13 -74 V0" stroke="#8a5a32" stroke-width="2.400"/><path d="M13 -86 l3.600 12 h-7.200Z" fill="#dfe5ea" ' + F + '/><circle cx="11" cy="-17" r="3.600" fill="#c98d62" ' + F + '/><ellipse cx="-9" cy="-20" rx="8.500" ry="12.500" fill="#f2cf5b" ' + F + '/><circle cx="-9" cy="-20" r="3" fill="#c99a2e" ' + F + '/>' : mais));
  /* o salão de colunas e painéis de cedro do Líbano (1 Reis 7:2, 7) */
  const COLUNA = (x) => g(x, 0, 1, '<path d="M-9 150 V34 H9 V150Z" fill="#a8683a" ' + K + '/><path d="M-3 36 V148 M4 36 V148" stroke="#7a4522" stroke-width="1.700"/><path d="M-10 44 H10 M-10 140 H10" stroke="#f2cf5b" stroke-width="3.400"/><path d="M-9 34 Q-17 30 -16 20 H16 Q17 30 9 34Z" fill="#e3b23c" ' + K + '/><path d="M-9 32 q-1 -7 -4 -10 M0 33 V22 M9 32 q1 -7 4 -10" stroke="#a8781a" stroke-width="1.500" fill="none"/><path d="M-14 156 V149 H14 V156Z" fill="#e6d8b6" ' + K + '/>');
  const SALAO = (luz) => '<rect width="320" height="200" fill="' + (luz ? '#e2ad6a' : '#d09a5a') + '"/><path d="' + [46, 74, 102, 130, 190, 218, 246, 274].map((x) => 'M' + x + ' 20 V152').join(' ') + '" stroke="#a8713a" stroke-width="1.700"/><path d="M0 54 H320 M0 128 H320" stroke="#a8713a" stroke-width="3"/>' +
    [60, 116, 204, 260].map((x) => g(x, 118, 1, '<path d="M0 0 V-26 M0 -26 q-15 0 -13 9 M0 -26 q15 0 13 9 M0 -27 q-13 -8 -16 0 M0 -27 q13 -8 16 0 M0 -28 q-6 -12 -11 -9 M0 -28 q6 -12 11 -9" stroke="#f2cf5b" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M-7 0 H7" stroke="#f2cf5b" stroke-width="3"/>')).join('') +
    '<rect width="320" height="16" fill="#8a5230"/><path d="' + [...Array(11)].map((_, i) => 'M' + (6 + i * 31) + ' 3 v11').join(' ') + '" stroke="#5e3419" stroke-width="8"/><path d="M0 17 H320" stroke="#e3b23c" stroke-width="4"/><path d="M0 19.500 H320" ' + F + '/><rect y="150" width="320" height="50" fill="#e9dcc0"/><path d="M0 150 H320" ' + K + '/><path d="M0 164 H320 M0 181 H320 M50 150 L32 200 M105 150 L96 200 M160 150 V200 M215 150 L224 200 M270 150 L288 200" stroke="#c0ab80" stroke-width="1.500"/>' + COLUNA(22) + COLUNA(298);
  /* o trono de marfim coberto de ouro: seis degraus, um leão de cada lado e leões nos degraus (1 Reis 10:18-20) */
  const LEAOZINHO = (x, y, s, f) => g(x, y, f ? [-s, s] : s, '<path d="M-8 0 Q-11 -14 -3 -18 L5 -14 L6 0Z" fill="#f2cf5b" ' + F + '/><circle cx="2" cy="-20" r="7" fill="#d9a02e" ' + F + '/><circle cx="3.500" cy="-19" r="4.300" fill="#f2cf5b" ' + F + ' stroke-width="1"/><path d="M2 -20 h.1 M6 -20 h.1" stroke="#22303c" stroke-width="1.700" stroke-linecap="round"/>');
  const TRONO = (x, y, s) => g(x, y, s || 1, [0, 1, 2, 3, 4, 5].map((i) => '<path d="M' + (-64 + i * 7) + ' ' + (-i * 6) + ' V' + (-6 - i * 6) + ' H' + (64 - i * 7) + ' V' + (-i * 6) + 'Z" fill="' + (i % 2 ? '#f6efdd' : '#e9dcb8') + '" ' + F + '/>').join('') + [0, 2, 4].map((i) => LEAOZINHO(-59 + i * 7, -6 - i * 6, .5) + LEAOZINHO(59 - i * 7, -6 - i * 6, .5, true)).join('') +
    '<path d="M-21 -36 V-104 Q0 -124 21 -104 V-36Z" fill="#fbf5e4" ' + K + '/><path d="M-15 -42 V-101 Q0 -115 15 -101 V-42Z" fill="#e3b23c" ' + F + '/><circle cy="-105" r="4" fill="#c8402f" ' + F + '/><path d="M-26 -36 V-60 H-19 V-36Z M26 -36 V-60 H19 V-36Z" fill="#f2cf5b" ' + F + '/>' + LEAOZINHO(-34, -36, .85) + LEAOZINHO(34, -36, .85, true));
  const NO_TRONO = (x, y, s, a) => TRONO(x, y, s) + R.noTrono(x, y - 36 * s, s * 1.18, COR_S, SALOMAO(1, a));
  /* Gibeom: a tenda do rei, com a cama e o céu aberto lá fora */
  const TENDA_REI = '<rect width="320" height="200" fill="#6b3a4a"/><path d="M96 0 Q112 90 92 152 H320 V0Z" fill="url(#g-night)"/>' + g(92, 0, 1, '<g transform="scale(.72 .7)">' + D.estrelas(26, 6, 130) + '</g>') + '<path d="M92 132 Q160 104 230 126 T320 118 V160 H92Z" fill="#33425e"/><path d="M0 0 H128 Q122 70 74 100 Q92 128 88 154 H0Z" fill="#8a4558" ' + K + '/><path d="M24 0 Q26 80 14 152 M58 0 Q60 70 38 152 M92 0 Q90 60 58 104" stroke="#f0c878" stroke-width="2.400" fill="none" opacity=".7"/><path d="M0 0 H320 V12 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0 q-10 9 -20 0Z" fill="#c0622f" ' + F + '/><path d="M0 152 H320 V200 H0Z" fill="#8a6a4a"/><path d="M0 152 H320" ' + K + '/><path d="M20 164 H290 L310 196 H4Z" fill="#7a2f3a" ' + K + '/><path d="M24 170 H293 M10 190 H304" stroke="#e3b23c" stroke-width="2" stroke-dasharray="8 4"/>';
  const OURO = (x, y, s) => g(x, y, s || 1, [[-17, 0], [0, 0], [17, 0], [-8.500, -9], [8.500, -9], [0, -18]].map(([a, b]) => '<path d="M' + (a - 8.500) + ' ' + b + ' l2.500 -9 h12 l2.500 9Z" fill="#ffd54a" ' + F + '/><path d="M' + (a - 4) + ' ' + (b - 6.500) + ' h7" stroke="#fff6c8" stroke-width="1.700"/>').join(''));
  const ESPECIARIAS = (x, y, s) => g(x, y, s || 1, E.saco(-13, 0, .95, true) + g(12, 0, .95, '<path d="M-12 0 Q-16 -16 -7 -22 H7 Q16 -16 12 0Z" fill="#b98a5a" ' + K + ' stroke-width="2"/><ellipse cy="-22" rx="8.500" ry="3.600" fill="#b8341f" ' + F + '/>') + '<path d="M-14 -27 q-3 -6 1 -11 M12 -27 q-3 -6 1 -11" stroke="#fff" stroke-width="1.800" fill="none" opacity=".6"/>');
  const PEDRAS = (x, y, s) => g(x, y, s || 1, '<path d="M-20 0 L-23 -15 H23 L20 0Z" fill="#8a5a32" ' + K + '/><path d="M-22 -10 H22 M-8 -15 L-7 0 M8 -15 L7 0" stroke="#e3b23c" stroke-width="2"/>' + [['#3aa6dd', -13, -17], ['#e8503a', 0, -19], ['#4fb56a', 12, -17], ['#a35ad0', -6, -23], ['#ffc83a', 7, -24]].map(([cor, a, b]) => '<path d="M' + a + ' ' + (b - 5) + ' l5 4 l-5 7 l-5 -7Z" fill="' + cor + '" stroke="#22303c" stroke-width="1.300" stroke-linejoin="round"/><path d="M' + (a - 2) + ' ' + (b - 1) + ' h3" stroke="#fff" stroke-width="1.200" opacity=".8"/>').join(''));
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: TENDA_REI + '<g class="an-pulsa"><path d="M214 0 L120 152 H250 L252 0Z" fill="#fff6c8" opacity=".28"/></g>' + R.cama(150, 186, 1.45, '#3a4fa0'),
        titulo: T('A sabedoria de Salomão'), fala: T('Salomão, filho de Davi, ainda era jovem quando se tornou rei de Israel. Ele amava o Senhor. Certa noite, em Gibeom, Deus apareceu a ele num sonho e disse: "Peça o que você quiser, e eu lhe darei."'), ref: '1 Reis 3:3-5', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TENDA_REI + E.luz(190, .16) + g(160, 197, 1, SALOMAO(1.7, 'ora')),
        sub: T('O pedido de Salomão'), pergunta: T('O que Salomão pediu a Deus?'),
        opcoes: [T('Um coração sábio para governar o povo com justiça'), T('Muito ouro e prata'), T('Vencer todos os inimigos')], certa: 0, ref: '1 Reis 3:9',
        explica: T('Salomão pediu sabedoria para saber o que é certo e o que é errado e para cuidar bem do povo.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dawn') + D.sol(262, 70, 15) + D.morros(112, '#d9c49a', '#b9b078') + D.chao(146, '#cdb980') + E.tenda(58, 152, 1.35, '#8a4558') + R.altar(262, 186, 1.2, true) + g(158, 197, 1, SALOMAO(1.7, 'cima')),
        titulo: T('Deus deu ainda mais'), quem: T('Deus'), fala: T('O pedido agradou ao Senhor, que disse: "Já que você pediu sabedoria, e não riqueza nem vida longa, eu lhe darei um coração sábio. E também lhe darei o que você não pediu: riquezas e honra."'), ref: '1 Reis 3:10-13', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALAO() + NO_TRONO(160, 172, .92, 'baixo') + g(58, 197, 1, MULHER(0, 1.45, 'segura', false, R.bebe())) + g(262, 197, 1, MULHER(1, 1.45, 'aponta', true)),
        titulo: T('Um caso difícil'), fala: T('Duas mulheres que moravam na mesma casa foram até o rei com um bebê. Cada uma dizia: "O menino é meu!" Não havia testemunhas. Como saber quem era a mãe?'), ref: '1 Reis 3:16-22', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALAO() + NO_TRONO(160, 172, .92, 'aponta') + g(58, 197, 1, MULHER(0, 1.45, 'abertos')) + g(262, 197, 1, GUARDA(1.45, true, R.bebe())),
        sub: T('O rei decide'), pergunta: T('Salomão fez de conta que ia dividir o bebê entre as duas. Na mesma hora, uma delas gritou: "Não! Deem o menino a ela, mas não o machuquem!" O que o rei entendeu?'),
        opcoes: [T('Que ela era a mãe verdadeira, porque amava o filho'), T('Que ela estava mentindo'), T('Que o bebê não era de nenhuma das duas')], certa: 0, ref: '1 Reis 3:24-27',
        explica: T('A mãe verdadeira preferiu perder o filho a vê-lo sofrer. Salomão mandou entregar o bebê a ela, são e salvo, e todo o povo viu que Deus lhe tinha dado sabedoria.') });
      if (!c.vivo()) return;
      const pares = [
        [T('O filho sábio'), T('alegra o seu pai.'), T('Quem vive com sabedoria traz alegria para a família.'), 'Provérbios 10:1'],
        [T('A resposta calma'), T('acalma a raiva.'), T('Uma palavra mansa evita brigas; palavras duras aumentam a raiva.'), 'Provérbios 15:1'],
        [T('Confie no Senhor de todo o coração'), T('e não se apoie só no que você entende.'), T('A sabedoria começa por confiar em Deus.'), 'Provérbios 3:5'],
        [T('O temor do Senhor'), T('é o princípio da sabedoria.'), T('Respeitar e amar a Deus é o primeiro passo para ser sábio.'), 'Provérbios 9:10'],
        [T('Ensine a criança no caminho em que deve andar'), T('e, mesmo quando for idoso, não se desviará dele.'), T('O que aprendemos de Deus na infância nos acompanha a vida inteira.'), 'Provérbios 22:6']];
      erros += await Painel.ligar(el, { arte: SALAO(true) + '<path d="M196 172 V148 M262 172 V148" stroke="#22303c" stroke-width="8"/><path d="M196 172 V148 M262 172 V148" stroke="#8a5a32" stroke-width="4.600"/><path d="M182 140 H278 V150 H182Z" fill="#b5793a" ' + K + '/>' + D.rolo(232, 124, 1.15) + E.jarro(272, 140, .5) + '<path d="M196 138 q6 -14 16 -20" stroke="#22303c" stroke-width="3.600" fill="none"/><path d="M196 138 q6 -14 16 -20" stroke="#f1e6cf" stroke-width="1.700" fill="none"/>' + g(116, 197, 1, SALOMAO(1.7, 'aponta')),
        sub: T('Os provérbios de Salomão'), titulo: T('Complete os provérbios'), texto: T('Salomão escreveu três mil provérbios. Ligue o começo de cada um ao seu fim.'), pares: pares.slice(0, [3, 4, 5][nv]) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('desert') + D.sol(272, 36, 14) + D.deserto(140) + E.camelo(44, 156, .82, false, '#5f6fa0') + E.camelo(112, 160, .9, false, '#a8483a') + R.anda(E.camelo(202, 188, 1.35, false, '#7a2f5a'), 1) + g(90, 197, 1, RAINHA(1.55, 'aponta')) + g(290, 194, 1, R.anda(D.P(0, 0, { c: '#a8854e', b: '#5a3a1c', k: '#8a5636', h: 1, d: true, u: '#f1ead6', a: 'cajado', s: 1.2 }), 2)),
        titulo: T('A rainha de Sabá'), fala: T('A fama da sabedoria de Salomão chegou longe. A rainha de Sabá veio de muito longe a Jerusalém, com camelos carregados de especiarias, ouro e pedras preciosas, para fazer perguntas difíceis ao rei.'), ref: '1 Reis 10:1-2', botao: T('Entrar no palácio') });
      if (!c.vivo()) return;
      await salao();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALAO(true) + NO_TRONO(104, 174, .92, 'abertos') + g(232, 197, 1, RAINHA(1.6, 'cima', true)) + OURO(284, 196, .8),
        titulo: T('Bendito seja o Senhor'), quem: T('A rainha de Sabá'), fala: T('Salomão respondeu a todas as perguntas dela. A rainha disse: "O que ouvi a seu respeito era verdade, e eu não sabia nem a metade! Bendito seja o Senhor, o seu Deus."'), ref: '1 Reis 10:6-9', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('salomao'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: SALAO(true) + NO_TRONO(160, 174, .98, 'abertos') + OURO(62, 192, 1.1) + PEDRAS(262, 192, 1.1),
        titulo: T('Peça sabedoria a Deus'), texto: T('Salomão podia pedir qualquer coisa, e pediu sabedoria para fazer o que é certo. Deus também nos dá sabedoria quando pedimos a ele com fé.'),
        verso: T('Se algum de vocês tem falta de sabedoria, peça-a a Deus, que a todos dá com generosidade, e ela lhe será dada.'), ref: 'Tiago 1:5', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- o salão do trono: os presentes da rainha de Sabá ---------- */
    function salao() {
      return new Promise((pronto) => {
        const todos = [
          { nome: T('O trono de marfim'), x: 160, y: 104, r: 30, svg: NO_TRONO(160, 166, .92, 'baixo') },
          { nome: T('O ouro'), x: 62, y: 184, r: 18, svg: OURO(62, 194, .85) },
          { nome: T('As especiarias'), x: 252, y: 182, r: 17, svg: ESPECIARIAS(252, 195, .85) },
          { nome: T('As pedras preciosas'), x: 116, y: 185, r: 17, svg: PEDRAS(116, 196, .85) },
          { nome: T('A rainha de Sabá'), x: 206, y: 160, r: 20, svg: g(206, 196, 1, RAINHA(1.15, 'segura', true)) },
          { nome: T('Um guarda do palácio'), x: 290, y: 146, r: 17, svg: g(290, 178, 1, GUARDA(1.05, true)) }
        ];
        const alvos = todos.slice(0, [4, 5, 6][nv]);
        el.innerHTML = '<p class="jg-sub">' + esc(T('O trono era de marfim coberto de ouro, com leões dos lados. Encontre no salão o que a história conta.')) + ' ' + c.biblia('1 Reis 10:10,18-20') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, {
          titulo: T('O salão do trono'), cena: SALAO(true), alvos,
          frente: '',
          dica: T('Toque em cada coisa da lista quando a encontrar.'), ajuda: nv === 0 ? 10 : 20,
          aoFim: (e) => { erros += Math.min(3, e.erros || 0); setTimeout(() => pronto(0), 700); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
