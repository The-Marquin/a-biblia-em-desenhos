/* Zaqueu encontra Jesus (Lucas 19:1-10). Aventura em etapas:
   1. Jesus entra em Jericó. Zaqueu, chefe dos cobradores de impostos e rico, quer ver Jesus, mas é baixo (19:1-3).
   2. Na rua de Jericó (motor cena-busca): Zaqueu no sicômoro, Jesus, a mesa de impostos, as palmeiras da "cidade das
      palmeiras" (Dt 34:3) e o cego que pedia esmola à beira do caminho (Lc 18:35).
   3. O que Jesus disse a Zaqueu (19:5) e o povo que murmurava (19:7).
   4. A promessa de Zaqueu: metade dos bens aos pobres e devolver quatro vezes mais (19:8), com contas simples.
   5. "O Filho do Homem veio buscar e salvar o perdido" (19:10).
   Época: Jericó no tempo de Jesus, com palmeiras e sicômoros; os cobradores de impostos trabalhavam para Roma. */
Jogos.registrar('zaqueu', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const JESUS = (s, a, f) => D.P(0, 0, { c: '#fffaf0', b: '#c94f4f', k: 1, h: 1, d: true, a: a || 'baixo', s: s || .62, f });
  const ZAQUEU = (s, a, f) => D.P(0, 0, { c: '#2f8a7a', b: '#d9b13b', k: 1, h: 0, d: true, u: '#e8dcc0', a: a || 'baixo', s: s || .45, f });
  const POVO = (i, s, a) => D.P(0, 0, { c: ['#9a8a70', '#b5562a', '#6b8a5a', '#8a6a9a', '#a08050'][i % 5], k: i % 3, h: i % 4, m: i % 2 === 1, v: i % 2 ? '#d9c7a0' : 0, d: i % 3 === 0, s: s || .5, a: a || 'baixo' });
  /* o sicômoro: tronco curto e largo, galhos baixos e copa grande (fácil de subir) */
  const SICOMORO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-10 0 Q-8 -30 -16 -46 M10 0 Q8 -30 20 -44 M-2 -20 Q-4 -44 2 -58" stroke="#6a4a2a" stroke-width="10" fill="none" stroke-linecap="round"/>' +
    '<path d="M-14 0 Q-10 -28 0 -30 Q10 -28 14 0Z" fill="#7a5a3a" ' + K + '/>' + [[-30, -60, 26], [0, -76, 30], [30, -60, 26], [-10, -50, 22], [18, -48, 20]].map(([cx, cy, r]) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#5f9a4a" ' + K + ' stroke-width="2"/>').join('') +
    [[-24, -64], [10, -84], [28, -56], [-6, -46]].map(([fx, fy]) => '<circle cx="' + fx + '" cy="' + fy + '" r="3" fill="#c9a24a"/>').join('') + '</g>';
  const MESA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><rect x="-22" y="-16" width="44" height="6" fill="#8a5a32" ' + K + ' stroke-width="2"/><path d="M-18 -10 V0 M18 -10 V0" stroke="#6a4a2a" stroke-width="3"/>' +
    [-10, -2, 6].map((dx) => '<circle cx="' + dx + '" cy="-19" r="3.4" fill="#ffd54a" stroke="#22303c" stroke-width="1.2"/>').join('') + '<path d="M10 -22 h10 v6 h-10Z" fill="#f4efe2" stroke="#22303c" stroke-width="1.2"/></g>';
  const RUA = (ceu) => D.ceu(ceu || 'day') + D.morros(100, '#d9c48a', '#c9b27a') + D.cidade(130, '#e2cfa0') + D.chao(150, '#d9c48a');
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: RUA() + D.palmeira(30, 170, .7) + D.palmeira(296, 168, .65) + [0, 1, 2, 3, 4].map((i) => '<g transform="translate(' + (90 + i * 30) + ' 194)">' + POVO(i) + '</g>').join('') + '<g transform="translate(60 196)">' + ZAQUEU(.5, 'cima') + '</g>',
        titulo: T('Zaqueu encontra Jesus'), fala: T('Jesus entrou em Jericó e atravessava a cidade. Lá morava Zaqueu, chefe dos cobradores de impostos, que era rico. Ele queria ver quem era Jesus, mas não conseguia por causa da multidão, porque era baixo.'), ref: 'Lucas 19:1-3', botao: T('Continuar') });
      if (!c.vivo()) return;
      await rua();
      if (!c.vivo()) return;
      const opsJ = [T('Zaqueu, desça depressa, porque hoje preciso ficar na sua casa.'), T('Zaqueu, fique aí em cima e só olhe.'), T('Zaqueu, primeiro devolva todo o dinheiro.')];
      erros += await Painel.escolha(el, { arte: RUA() + SICOMORO(220, 194, 1) + '<g transform="translate(218 136)">' + ZAQUEU(.4, 'segura') + '</g><g transform="translate(150 196)">' + JESUS(.7, 'aponta', true) + '</g>' +
          [0, 1, 2].map((i) => '<g transform="translate(' + (40 + i * 28) + ' 196)">' + POVO(i + 1) + '</g>').join(''),
        sub: T('Embaixo do sicômoro'), pergunta: T('Jesus chegou àquele lugar, olhou para cima e chamou Zaqueu pelo nome. O que Jesus disse?'),
        opcoes: opsJ, certa: 0, ref: 'Lucas 19:5', explica: T('Jesus disse: "Zaqueu, desça depressa, porque hoje preciso ficar na sua casa." Zaqueu desceu depressa e recebeu Jesus com alegria.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: RUA() + [0, 1, 2, 3].map((i) => '<g transform="translate(' + (30 + i * 34) + ' 196)">' + POVO(i, .5, i % 2 ? 'aponta' : 'baixo') + '</g>').join('') + '<g transform="translate(220 196)">' + JESUS(.65) + '</g><g transform="translate(260 196)">' + ZAQUEU(.45, 'abertos') + '</g>',
        titulo: T('O povo murmurava'), quem: T('O povo'), fala: T('Vendo isso, todos começaram a reclamar: "Ele foi se hospedar na casa de um pecador!"'), ref: 'Lucas 19:7', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: casa() + '<g transform="translate(110 196)">' + JESUS(.7, 'baixo') + '</g><g transform="translate(200 196)">' + ZAQUEU(.5, 'abertos', true) + '</g>',
        titulo: T('Zaqueu mudou de vida'), quem: T('Zaqueu'), fala: T('Senhor, vou dar aos pobres a metade dos meus bens. E, se tirei alguma coisa de alguém com engano, devolvo quatro vezes mais.'), ref: 'Lucas 19:8', botao: T('Ajudar Zaqueu a fazer as contas') });
      if (!c.vivo()) return;
      /* as contas de Zaqueu */
      const contas = [[2, 1], [3, 5], [5, 10]][nv];
      for (const n of contas) {
        if (!c.vivo()) return;
        const certa = n * 4;
        const ops = [...new Set([certa, n * 2, n + 4, certa + 4])].slice(0, 3).map(String);
        erros += await Painel.escolha(el, { arte: casa() + MESA(160, 170, 1.3) + '<g transform="translate(220 196)">' + ZAQUEU(.5, 'segura', true) + '</g>' +
            [...Array(Math.min(n, 10))].map((_, i) => '<circle cx="' + (60 + (i % 5) * 14) + '" cy="' + (120 + Math.floor(i / 5) * 14) + '" r="6" fill="#ffd54a" stroke="#22303c" stroke-width="1.6"/>').join(''),
          sub: T('Quatro vezes mais'), pergunta: T('Zaqueu tinha cobrado {n} moedas a mais de uma pessoa. Quantas moedas ele vai devolver?', { n }),
          opcoes: ops, certa: 0, ref: 'Lucas 19:8', explica: T('Quatro vezes {n} são {t}. Zaqueu não devolveu só o que tinha tirado: devolveu muito mais, porque o seu coração tinha mudado.', { n, t: certa }) });
      }
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: casa() + '<g transform="translate(130 196)">' + JESUS(.7, 'abertos') + '</g><g transform="translate(200 196)">' + ZAQUEU(.5, 'cima', true) + '</g>',
        titulo: T('Hoje a salvação chegou'), quem: T('Jesus'), fala: T('Hoje a salvação chegou a esta casa, porque este homem também é filho de Abraão.'), ref: 'Lucas 19:9', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: RUA('sunset') + SICOMORO(250, 194, .9) + '<g transform="translate(140 196)">' + JESUS(.75, 'abertos') + '</g>',
        sub: T('Por que Jesus veio'), titulo: T('Monte o que Jesus disse'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('O Filho do Homem veio'), T('buscar e salvar'), T('o que estava perdido.')] : [T('O Filho do Homem'), T('veio buscar'), T('e salvar'), T('o que estava perdido.')] });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('zaqueu'); Progresso.lugar('Jericó'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: RUA('sunset') + SICOMORO(250, 194, .9) + '<g transform="translate(130 196)">' + JESUS(.7) + '</g><g transform="translate(180 196)">' + ZAQUEU(.5, 'cima') + '</g>',
        titulo: T('Jesus procurou Zaqueu'), texto: T('Zaqueu subiu na árvore para ver Jesus, mas foi Jesus quem procurou Zaqueu. Quando encontrou Jesus, ele mudou de vida, ajudou os pobres e devolveu o que tinha tirado.'),
        verso: T('O Filho do Homem veio buscar e salvar o que estava perdido.'), ref: 'Lucas 19:10', deNovo: () => iniciar(el, c) });
    })();

    /* a casa de Zaqueu: casa grande de pedra, de um homem rico */
    function casa() {
      return '<rect width="320" height="200" fill="#efe0c0"/><rect y="150" width="320" height="50" fill="#c9a46a"/><path d="M0 150 H320" stroke="#22303c" stroke-width="2"/>' +
        '<path d="M30 40 H120 V96 H30Z M200 40 H290 V96 H200Z" fill="#8a6a4a" ' + K + '/><path d="M34 44 H116 V92 H34Z M204 44 H286 V92 H204Z" fill="#bfe0f7"/><path d="M75 44 V92 M245 44 V92" stroke="#8a6a4a" stroke-width="4"/>' +
        '<rect x="140" y="110" width="40" height="40" rx="4" fill="#c98a52" ' + K + '/><path d="M146 116 q14 -8 28 0" stroke="#8a5a32" stroke-width="3" fill="none"/>';
    }

    /* ---------- a rua de Jericó ---------- */
    function rua() {
      return new Promise((pronto) => {
        const todos = [
          { nome: T('Zaqueu no sicômoro'), x: 252, y: 128, r: 16, svg: SICOMORO(250, 192, 1) + '<g transform="translate(252 140)">' + ZAQUEU(.36, 'segura') + '</g>' },
          { nome: T('Jesus'), x: 150, y: 168, r: 16, svg: '<g transform="translate(150 196)">' + JESUS(.55, 'baixo') + '</g>' },
          { nome: T('A mesa de impostos'), x: 46, y: 150, r: 18, svg: MESA(46, 168, 1.1) },
          { nome: T('Uma palmeira'), x: 300, y: 120, r: 16, svg: D.palmeira(300, 160, .55) },
          { nome: T('O cego à beira do caminho'), x: 92, y: 178, r: 14, svg: '<g transform="translate(92 196) rotate(0)">' + D.P(0, 0, { c: '#a8a08a', k: 2, h: 3, d: true, o: 1, a: 'segura', s: .4 }) + '</g>' }
        ];
        const alvos = todos.slice(0, [3, 4, 5][nv]);
        el.innerHTML = '<p class="jg-sub">' + esc(T('Jericó era chamada de cidade das palmeiras. Encontre na rua o que a história conta.')) + ' ' + c.biblia('Lucas 19:4') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, {
          titulo: T('A rua de Jericó'), cena: RUA() + alvos.map((a) => a.svg).join(''), alvos,
          frente: [116, 184, 208, 230, 280].map((x, i) => '<g transform="translate(' + x + ' ' + (198 + (i % 2) * 2) + ')">' + POVO(i, .46) + '</g>').join(''),
          dica: T('Toque em cada coisa da lista quando a encontrar.'), ajuda: nv === 0 ? 10 : 20,
          aoFim: (e) => { erros += Math.min(3, e.erros || 0); setTimeout(() => pronto(0), 700); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
