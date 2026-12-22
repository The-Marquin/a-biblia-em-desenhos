/* A sabedoria de Salomão (1 Reis 3; 4:29-34; 10:1-10). Aventura em etapas:
   1. O jovem rei Salomão ama o Senhor; em Gibeom, Deus aparece num sonho: "Peça o que quiser" (3:3-5).
   2. Salomão pede um coração sábio para governar o povo (3:9); Deus dá também riquezas e honra (3:11-13).
   3. As duas mulheres e o bebê (3:16-28), contado com cuidado: a mãe verdadeira prefere entregar o filho a vê-lo sofrer.
   4. Os provérbios de Salomão (4:32): ligar o começo e o fim de cada provérbio (Painel.ligar).
   5. A visita da rainha de Sabá (10:1-10): no salão do trono (motor cena-busca), o trono de marfim com leões, o ouro,
      as especiarias, as pedras preciosas e os servos.
   Época: Jerusalém por volta de 950 a.C., o reino unido de Israel no auge. */
Jogos.registrar('salomao', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const SALOMAO = (s, a, f, o) => D.P(0, 0, { c: '#3a4fa0', b: '#d9b13b', k: 1, h: 1, d: true, r: 1, a: a || 'baixo', s: s || .64, f, o });
  const RAINHA = (s, a, f) => D.P(0, 0, { c: '#c9774a', b: '#d9b13b', m: 1, k: 3, h: 1, r: 1, a: a || 'baixo', s: s || .62, f });
  const MULHER = (i, s, a, f) => D.P(0, 0, { c: i ? '#6b8a5a' : '#8a6a9a', m: 1, v: i ? '#e9d8b4' : '#d9c7a0', k: i + 1, h: 1, a: a || 'baixo', s: s || .6, f });
  const GUARDA = (s, f) => D.P(0, 0, { c: '#a8322a', b: '#5a3a22', k: 1, h: 0, u: '#9aa4ac', a: 'baixo', s: s || .56, f });
  const BEBE = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><ellipse cx="0" cy="0" rx="9" ry="5" fill="#f2ead6" ' + K + ' stroke-width="1.6"/><circle cx="-6" cy="-2" r="3.6" fill="#e8b98a" ' + K + ' stroke-width="1.4"/></g>';
  const SALAO = (luz) => '<rect width="320" height="200" fill="' + (luz ? '#efe0c0' : '#e2cfa0') + '"/><rect y="150" width="320" height="50" fill="#b99a6a"/><path d="M0 150 H320" stroke="#22303c" stroke-width="2"/>' +
    [30, 290].map((x) => '<rect x="' + (x - 9) + '" y="24" width="18" height="126" fill="#efe3c8" ' + K + ' stroke-width="2"/><path d="M' + (x - 14) + ' 24 h28 v-8 h-28z" fill="#c9a46a" ' + K + ' stroke-width="2"/>').join('') +
    '<path d="M60 20 H260" stroke="#c9a46a" stroke-width="6"/>';
  /* o trono de marfim coberto de ouro, com seis degraus e leões dos lados (1 Reis 10:18-20) */
  const TRONO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + [0, 1, 2].map((i) => '<rect x="' + (-34 + i * 6) + '" y="' + (-8 - i * 8) + '" width="' + (68 - i * 12) + '" height="8" fill="#f2ead6" ' + K + ' stroke-width="1.8"/>').join('') +
    '<path d="M-18 -24 V-78 q18 -12 36 0 V-24z" fill="#f2ead6" ' + K + '/><path d="M-12 -30 V-70 q12 -8 24 0 V-30z" fill="#d9b13b" ' + K + ' stroke-width="1.8"/>' +
    D.leao(-34, -24, .36, true) + D.leao(34, -24, .36) + '</g>';
  const OURO = (x, y) => '<g transform="translate(' + x + ' ' + y + ')">' + [[-10, 0], [0, 0], [10, 0], [-5, -7], [5, -7], [0, -14]].map(([dx, dy]) => '<rect x="' + (dx - 5) + '" y="' + (dy - 6) + '" width="10" height="6" rx="1" fill="#ffd54a" stroke="#22303c" stroke-width="1.4"/>').join('') + '</g>';
  const ESPECIARIAS = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-12 0 q-2 -18 12 -20 q14 2 12 20z" fill="#c98a52" ' + K + ' stroke-width="1.8"/><path d="M-10 -14 q10 -6 20 0" fill="#c94f2a" stroke="#22303c" stroke-width="1.4"/>' +
    '<path d="M-4 -22 q-2 -8 2 -12 M4 -22 q2 -8 -2 -12" stroke="#a07040" stroke-width="1.4" fill="none" opacity=".7"/></g>';
  const PEDRAS = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-16 0 h32 l-4 -10 h-24z" fill="#8a5a32" ' + K + ' stroke-width="1.8"/>' +
    [['#3aa6dd', -8], ['#e8503a', 0], ['#7cc36b', 8]].map(([cor, dx]) => '<path d="M' + dx + ' -18 l4 4 l-4 5 l-4 -5z" fill="' + cor + '" stroke="#22303c" stroke-width="1.2"/>').join('') + '</g>';
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(30, 6, 110) + D.morros(140, '#4a5a7a', '#3a4a6a') + '<circle cx="250" cy="40" r="50" fill="#fff6c8" opacity=".25"/>' +
          '<g transform="translate(140 182) rotate(-80)">' + SALOMAO(.66, 'baixo', false, 1) + '</g>' + D.raios(250, 40, '#fff6c8', .1),
        titulo: T('A sabedoria de Salomão'), fala: T('Salomão, filho de Davi, ainda era jovem quando se tornou rei de Israel. Ele amava o Senhor. Certa noite, em Gibeom, Deus apareceu a ele num sonho e disse: "Peça o que você quiser, e eu lhe darei."'), ref: '1 Reis 3:3-5', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('night') + D.estrelas(30, 6, 110) + D.morros(140, '#4a5a7a', '#3a4a6a') + '<g transform="translate(160 186)">' + SALOMAO(.72, 'ora') + '</g>',
        sub: T('O pedido de Salomão'), pergunta: T('O que Salomão pediu a Deus?'),
        opcoes: [T('Um coração sábio para governar o povo com justiça'), T('Muito ouro e prata'), T('Vencer todos os inimigos')], certa: 0, ref: '1 Reis 3:9',
        explica: T('Salomão pediu sabedoria para saber o que é certo e o que é errado e para cuidar bem do povo.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dawn') + D.morros(140, '#b9a98a', '#a0906a') + '<g transform="translate(160 186)">' + SALOMAO(.72, 'cima') + '</g>',
        titulo: T('Deus deu ainda mais'), quem: T('Deus'), fala: T('O pedido agradou ao Senhor, que disse: "Já que você pediu sabedoria, e não riqueza nem vida longa, eu lhe darei um coração sábio. E também lhe darei o que você não pediu: riquezas e honra."'), ref: '1 Reis 3:10-13', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALAO() + TRONO(160, 150, .9) + '<g transform="translate(160 118)">' + SALOMAO(.6, 'baixo') + '</g><g transform="translate(80 194)">' + MULHER(0, .64, 'segura') + '</g>' + BEBE(86, 162) +
          '<g transform="translate(240 194)">' + MULHER(1, .64, 'aponta', true) + '</g>',
        titulo: T('Um caso difícil'), fala: T('Duas mulheres que moravam na mesma casa foram até o rei com um bebê. Cada uma dizia: "O menino é meu!" Não havia testemunhas. Como saber quem era a mãe?'), ref: '1 Reis 3:16-22', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALAO() + TRONO(160, 150, .9) + '<g transform="translate(160 118)">' + SALOMAO(.6, 'aponta') + '</g><g transform="translate(80 194)">' + MULHER(0, .64, 'abertos') + '</g>' + BEBE(250, 170) +
          '<g transform="translate(250 194)">' + GUARDA(.6, true) + '</g>',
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
      erros += await Painel.ligar(el, { arte: SALAO(true) + '<g transform="translate(160 194)">' + SALOMAO(.7, 'segura') + '</g>' + '<g transform="translate(100 150)"><rect x="-14" y="-30" width="28" height="30" rx="3" fill="#f2ead6" ' + K + ' stroke-width="1.8"/><path d="M-8 -22 h16 M-8 -15 h16 M-8 -8 h10" stroke="#8a6a4a" stroke-width="1.6"/></g>',
        sub: T('Os provérbios de Salomão'), titulo: T('Complete os provérbios'), texto: T('Salomão escreveu três mil provérbios. Ligue o começo de cada um ao seu fim.'), pares: pares.slice(0, [3, 4, 5][nv]) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('desert') + D.deserto(150) + D.camelo(80, 178, .8) + D.camelo(150, 176, .72) + '<g transform="translate(220 194)">' + RAINHA(.7, 'baixo', true) + '</g>' + D.palmeira(290, 160, .6),
        titulo: T('A rainha de Sabá'), fala: T('A fama da sabedoria de Salomão chegou longe. A rainha de Sabá veio de muito longe a Jerusalém, com camelos carregados de especiarias, ouro e pedras preciosas, para fazer perguntas difíceis ao rei.'), ref: '1 Reis 10:1-2', botao: T('Entrar no palácio') });
      if (!c.vivo()) return;
      await salao();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALAO(true) + TRONO(110, 150, .8) + '<g transform="translate(110 122)">' + SALOMAO(.56, 'abertos') + '</g><g transform="translate(220 194)">' + RAINHA(.7, 'cima', true) + '</g>',
        titulo: T('Bendito seja o Senhor'), quem: T('A rainha de Sabá'), fala: T('Salomão respondeu a todas as perguntas dela. A rainha disse: "O que ouvi a seu respeito era verdade, e eu não sabia nem a metade! Bendito seja o Senhor, o seu Deus."'), ref: '1 Reis 10:6-9', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('salomao'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: SALAO(true) + TRONO(160, 150, .9) + '<g transform="translate(160 118)">' + SALOMAO(.6, 'cima') + '</g>' + OURO(60, 186) + PEDRAS(260, 188),
        titulo: T('Peça sabedoria a Deus'), texto: T('Salomão podia pedir qualquer coisa, e pediu sabedoria para fazer o que é certo. Deus também nos dá sabedoria quando pedimos a ele com fé.'),
        verso: T('Se algum de vocês tem falta de sabedoria, peça-a a Deus, que a todos dá com generosidade, e ela lhe será dada.'), ref: 'Tiago 1:5', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- o salão do trono: os presentes da rainha de Sabá ---------- */
    function salao() {
      return new Promise((pronto) => {
        const todos = [
          { nome: T('O trono de marfim'), x: 160, y: 104, r: 24, svg: TRONO(160, 150, .9) + '<g transform="translate(160 118)">' + SALOMAO(.6, 'baixo') + '</g>' },
          { nome: T('O ouro'), x: 64, y: 178, r: 16, svg: OURO(64, 188) },
          { nome: T('As especiarias'), x: 254, y: 174, r: 16, svg: ESPECIARIAS(254, 188) },
          { nome: T('As pedras preciosas'), x: 112, y: 180, r: 15, svg: PEDRAS(112, 190) },
          { nome: T('A rainha de Sabá'), x: 214, y: 164, r: 16, svg: '<g transform="translate(214 194)">' + RAINHA(.6, 'abertos', true) + '</g>' },
          { nome: T('Um guarda do palácio'), x: 296, y: 166, r: 14, svg: '<g transform="translate(296 194)">' + GUARDA(.5, true) + '</g>' }
        ];
        const alvos = todos.slice(0, [4, 5, 6][nv]);
        el.innerHTML = '<p class="jg-sub">' + esc(T('O trono era de marfim coberto de ouro, com leões dos lados. Encontre no salão o que a história conta.')) + ' ' + c.biblia('1 Reis 10:10,18-20') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, {
          titulo: T('O salão do trono'), cena: SALAO(true) + alvos.map((a) => a.svg).join(''), alvos,
          frente: '<g transform="translate(26 198)">' + GUARDA(.5) + '</g>',
          dica: T('Toque em cada coisa da lista quando a encontrar.'), ajuda: nv === 0 ? 10 : 20,
          aoFim: (e) => { erros += Math.min(3, e.erros || 0); setTimeout(() => pronto(0), 700); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
