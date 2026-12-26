/* Zaqueu encontra Jesus (Lucas 19:1-10). Aventura em etapas:
   1. Jesus entra em Jericó. Zaqueu, chefe dos cobradores de impostos e rico, quer ver Jesus, mas é baixo (19:1-3).
   2. Na rua de Jericó (motor cena-busca): Zaqueu no sicômoro, Jesus, a mesa de impostos, as palmeiras da "cidade das
      palmeiras" (Dt 34:3) e o cego que pedia esmola à beira do caminho (Lc 18:35).
   3. O que Jesus disse a Zaqueu (19:5) e o povo que murmurava (19:7).
   4. A promessa de Zaqueu: metade dos bens aos pobres e devolver quatro vezes mais (19:8), com contas simples.
   5. "O Filho do Homem veio buscar e salvar o perdido" (19:10).
   Época: Jericó no tempo de Jesus, com palmeiras e sicômoros; os cobradores de impostos trabalhavam para Roma. */
Jogos.registrar('zaqueu', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { a: a || 'baixo', s: s || 1.25, f });
  /* Zaqueu era baixo e rico: túnica de barra bordada, turbante e anel */
  const ZAQUEU = (s, a, f) => R.veste(D.P(0, 0, { c: '#2f8a7a', b: '#d9b13b', k: 1, h: 0, d: true, u: '#e8dcc0', a: a || 'baixo', s: s || .95, f }), R.LISTRAS + R.barra('#1c5a50', '#ffd54a'));
  const POVO = (i, s, a, f) => R.galileu(i, s || 1.1, a, f);
  const CEGO = (x, y, s) => E.sentado(x, y, s, '#8f866e', R.veste(D.P(0, 0, { c: '#a8a08a', k: 2, h: 3, d: true, o: 1, a: 'segura' }), R.barra('#6e664e', '#d9d0b4')));
  /* o sicômoro: tronco curto e grosso, galhos baixos (fácil de subir) e figos que nascem nos galhos; `quem` fica sentado no galho da esquerda */
  const SICOMORO = (x, y, s, quem) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><ellipse cx="4" cy="1" rx="46" ry="5" opacity=".16"/><g class="an-vento"><path d="M-74 -66 Q-90 -84 -69 -94 Q-66 -114 -42 -112 Q-26 -130 -2 -124 Q22 -134 40 -118 Q64 -118 67 -98 Q88 -90 77 -72 Q62 -56 44 -65 Q28 -54 8 -63 Q-12 -53 -30 -63 Q-52 -53 -74 -66Z" fill="#6a9a4c" ' + K + '/>' +
    '<path d="M-60 -88 q8 -9 18 -4 M-30 -108 q9 -8 19 -3 M10 -112 q9 -7 19 -2 M40 -100 q9 -6 17 0 M-20 -84 q9 -8 19 -3 M22 -84 q9 -8 19 -3 M-54 -70 q8 -6 16 -2 M52 -76 q8 -6 14 -1" stroke="#a3c77c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-46 -98 q7 5 14 2 M-4 -100 q8 5 15 1 M48 -88 q6 5 12 2 M2 -72 q8 5 15 1" stroke="#46703a" stroke-width="2.200" fill="none" stroke-linecap="round"/></g>' +
    '<path d="M-20 0 Q-10 -12 -13 -29 Q-24 -39 -52 -45 L-50 -53 Q-26 -50 -10 -42 Q-4 -52 -8 -68 L3 -70 Q2 -54 9 -45 Q22 -56 46 -62 L49 -54 Q26 -46 14 -32 Q11 -13 23 0Z" fill="#94714a" ' + K + '/><path d="M-6 -4 Q-1 -16 -5 -30 M6 -5 Q3 -16 7 -28 M-36 -46 L-26 -43 M26 -49 L34 -53" stroke="#66492c" stroke-width="1.700" fill="none" stroke-linecap="round"/>' + [[-20, -38], [-16, -34], [22, -42], [27, -45], [11, -24], [-9, -22]].map(([a, b]) => '<circle cx="' + a + '" cy="' + b + '" r="2.700" fill="#d99a4e" ' + F + ' stroke-width="1"/>').join('') +
    (quem ? E.sentado(-36, -47, .8, '#2f8a7a', ZAQUEU(1, quem)) + '<path d="M-62 -50 q-8 -8 2 -13 q8 5 2 13Z M-14 -46 q4 -9 12 -5 q-2 8 -12 5Z M-56 -46 q-10 2 -10 -7 q9 -1 10 7Z" fill="#7fae5c" ' + F + '/>' : '') + '</g>';
  /* a mesa onde os impostos eram cobrados: moedas, cofre e o rolo das contas */
  const MESA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-21 0 L-17 -13 M21 0 L17 -13" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M-21 0 L-17 -13 M21 0 L17 -13" stroke="#7a4f2a" stroke-width="3" stroke-linecap="round"/><path d="M-27 -13 V-18 H27 V-13Z" fill="#a8703c" ' + K + ' stroke-width="2"/><path d="M-24 -18 V-28 H-8 V-18Z" fill="#8a5a32" ' + F + '/><path d="M-24 -23.500 H-8 M-16 -28 V-18" stroke="#e8b23a" stroke-width="1.600"/>' +
    [[-3, -20], [4, -20], [.5, -23], [-3, -25.500]].map(([a, b]) => '<ellipse cx="' + a + '" cy="' + b + '" rx="4" ry="2" fill="#ffd54a" stroke="#22303c" stroke-width="1.100"/>').join('') + '<path d="M12 -19 q0 -6 5 -6 h7 q-3 3 -2 6Z" fill="#f8efd8" ' + F + '/><path d="M15 -22 h5" stroke="#8a7a5a" stroke-width="1.100"/></g>';
  /* Jericó no tempo de Jesus: casas claras, muro, palmeiras e as montanhas do deserto */
  const RUA = (ceu, semPalmas) => D.ceu(ceu || 'day') + '<path d="M0 98 L22 82 Q42 72 62 80 L86 64 Q104 54 124 68 L152 82 Q170 66 194 60 L216 74 Q236 86 252 72 L280 56 Q300 54 320 72 V130 H0Z" fill="#d6b184" ' + K + '/><path d="M96 60 Q108 76 96 98 M124 68 Q142 84 146 102 M194 60 Q186 80 200 100 M280 56 Q268 76 282 98 M20 96 q14 -5 28 -2 M210 92 q14 -5 28 -1 M60 94 q10 -4 20 0" stroke="#b08a5c" stroke-width="2" fill="none"/>' + '<path d="M0 118 Q160 102 320 116 V160 H0Z" fill="#b9bf72" ' + K + '/>' + (semPalmas ? '' : D.palmeira(118, 142, 1) + D.palmeira(148, 134, .8) + D.palmeira(196, 136, .85)) + E.casa(-8, 148, 58, 60, '#e9d5a8') + E.casa(48, 146, 42, 42, '#dcc08c', '#a8483a') + E.casa(214, 146, 44, 44, '#e6cd9c') + E.casa(262, 148, 64, 66, '#efe0bc', '#4f7a8a') +
    '<path d="M0 148 Q160 140 320 148 V200 H0Z" fill="#dfc68e"/><path d="M0 148 Q160 140 320 148" fill="none" ' + K + ' stroke-width="1.800"/><path d="M16 164 q18 -4 36 0 M118 158 q18 -4 36 0 M232 168 q18 -4 36 0 M66 184 q18 -4 36 0 M176 190 q18 -4 36 0" stroke="#bfa468" stroke-width="2" fill="none"/>';

  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: RUA() + g(268, 196, JESUS(1.36, 'abertos', true)) + g(222, 190, POVO(6, 1.12, 'cima', true)) + [0, 1, 2, 3, 4].map((i) => g(66 + i * 32, 192 + i % 2 * 3, POVO(i, 1.16, i % 2 ? 'segura' : 'baixo'))).join('') + g(26, 197, ZAQUEU(.92, 'cima')),
        titulo: T('Zaqueu encontra Jesus'), fala: T('Jesus entrou em Jericó e atravessava a cidade. Lá morava Zaqueu, chefe dos cobradores de impostos, que era rico. Ele queria ver quem era Jesus, mas não conseguia por causa da multidão, porque era baixo.'), ref: 'Lucas 19:1-3', botao: T('Continuar') });
      if (!c.vivo()) return;
      await rua();
      if (!c.vivo()) return;
      const opsJ = [T('Zaqueu, desça depressa, porque hoje preciso ficar na sua casa.'), T('Zaqueu, fique aí em cima e só olhe.'), T('Zaqueu, primeiro devolva todo o dinheiro.')];
      erros += await Painel.escolha(el, { arte: RUA() + SICOMORO(240, 194, 1.12, 'segura') + [0, 1, 2].map((i) => g(24 + i * 34, 194 + i % 2 * 2, POVO(i + 1, 1.12))).join('') + g(144, 196, JESUS(1.34, 'aponta')),
        sub: T('Embaixo do sicômoro'), pergunta: T('Jesus chegou àquele lugar, olhou para cima e chamou Zaqueu pelo nome. O que Jesus disse?'),
        opcoes: opsJ, certa: 0, ref: 'Lucas 19:5', explica: T('Jesus disse: "Zaqueu, desça depressa, porque hoje preciso ficar na sua casa." Zaqueu desceu depressa e recebeu Jesus com alegria.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: RUA() + [0, 1, 2, 3].map((i) => g(26 + i * 38, 193 + i % 2 * 3, POVO(i, 1.16, i % 2 ? 'aponta' : 'baixo'))).join('') + g(212, 196, JESUS(1.36)) + g(266, 196, ZAQUEU(.98, 'abertos')),
        titulo: T('O povo murmurava'), quem: T('O povo'), fala: T('Vendo isso, todos começaram a reclamar: "Ele foi se hospedar na casa de um pecador!"'), ref: 'Lucas 19:7', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: casa() + MESA(270, 190, 1.4) + g(104, 196, JESUS(1.42)) + g(186, 196, ZAQUEU(1.06, 'abertos')),
        titulo: T('Zaqueu mudou de vida'), quem: T('Zaqueu'), fala: T('Senhor, vou dar aos pobres a metade dos meus bens. E, se tirei alguma coisa de alguém com engano, devolvo quatro vezes mais.'), ref: 'Lucas 19:8', botao: T('Ajudar Zaqueu a fazer as contas') });
      if (!c.vivo()) return;
      /* as contas de Zaqueu */
      const contas = [[2, 1], [3, 5], [5, 10]][nv];
      for (const n of contas) {
        if (!c.vivo()) return;
        const certa = n * 4;
        const ops = [...new Set([certa, n * 2, n + 4, certa + 4])].slice(0, 3).map(String);
        erros += await Painel.escolha(el, { arte: casa() + MESA(176, 192, 1.9) + g(258, 196, ZAQUEU(1.14, 'segura', true)) +
            '<path d="M36 72 H128 V122 H36Z" fill="#fff3d6" ' + K + '/><path d="M32 72 q0 -6 6 -6 H126 q6 0 6 6Z M32 122 q0 6 6 6 H126 q6 0 6 -6Z" fill="#d9b97a" ' + F + '/>' + [...Array(Math.min(n, 10))].map((_, i) => '<circle cx="' + (50 + (i % 5) * 16) + '" cy="' + (88 + Math.floor(i / 5) * 18) + '" r="6.500" fill="#ffd54a" ' + F + '/><circle cx="' + (50 + (i % 5) * 16) + '" cy="' + (88 + Math.floor(i / 5) * 18) + '" r="3.600" fill="none" stroke="#b8862e" stroke-width="1.200"/>').join(''),
          sub: T('Quatro vezes mais'), pergunta: T('Zaqueu tinha cobrado {n} moedas a mais de uma pessoa. Quantas moedas ele vai devolver?', { n }),
          opcoes: ops, certa: 0, ref: 'Lucas 19:8', explica: T('Quatro vezes {n} são {t}. Zaqueu não devolveu só o que tinha tirado: devolveu muito mais, porque o seu coração tinha mudado.', { n, t: certa }) });
      }
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: casa() + MESA(276, 188, 1.2) + g(118, 196, JESUS(1.42, 'abertos')) + g(204, 196, ZAQUEU(1.06, 'cima')),
        titulo: T('Hoje a salvação chegou'), quem: T('Jesus'), fala: T('Hoje a salvação chegou a esta casa, porque este homem também é filho de Abraão.'), ref: 'Lucas 19:9', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: RUA('sunset') + SICOMORO(238, 194, 1.1) + g(112, 196, JESUS(1.42, 'abertos')),
        sub: T('Por que Jesus veio'), titulo: T('Monte o que Jesus disse'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('O Filho do Homem veio'), T('buscar e salvar'), T('o que estava perdido.')] : [T('O Filho do Homem'), T('veio buscar'), T('e salvar'), T('o que estava perdido.')] });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('zaqueu'); Progresso.lugar('Jericó'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: RUA('sunset') + SICOMORO(244, 192, 1.06) + g(94, 196, JESUS(1.42, 'abertos')) + g(168, 196, ZAQUEU(1.06, 'cima')) + g(26, 194, POVO(1, 1.1, 'baixo')),
        titulo: T('Jesus procurou Zaqueu'), texto: T('Zaqueu subiu na árvore para ver Jesus, mas foi Jesus quem procurou Zaqueu. Quando encontrou Jesus, ele mudou de vida, ajudou os pobres e devolveu o que tinha tirado.'),
        verso: T('O Filho do Homem veio buscar e salvar o que estava perdido.'), ref: 'Lucas 19:10', deNovo: () => iniciar(el, c) });
    })();

    /* a casa de Zaqueu, de um homem rico: colunas, parede pintada e uma janela em arco (sem vidro) com as palmeiras de Jericó */
    function casa() {
      return '<rect width="320" height="200" fill="#ecdcb4"/><path d="M0 112 H320 V152 H0Z" fill="#3f7f78"/><path d="M0 112 H320 M0 106 H320" stroke="#24524c" stroke-width="2.400"/><path d="M160 104 V52 Q160 28 194 28 Q228 28 228 52 V104Z" fill="#a9dcf2" ' + K + '/><path d="M162 102 V84 Q194 72 226 86 V102Z" fill="#c9a878"/>' + '<clipPath id="zq-jan"><path d="M161 102 V52 Q161 29 194 29 Q227 29 227 52 V102Z"/></clipPath><g clip-path="url(#zq-jan)">' + D.palmeira(180, 104, .56) + D.palmeira(207, 105, .74) + '</g>' + '<path d="M152 102 H236 V109 H152Z" fill="#c9a66a" ' + F + '/>' +
        [18, 302].map((x) => '<path d="M' + (x - 8) + ' 152 V34 H' + (x + 8) + ' V152Z" fill="#f8f0dc" ' + F + '/><path d="M' + (x - 13) + ' 34 v-9 h26 v9Z M' + (x - 12) + ' 152 v-8 h24 v8Z" fill="#dcc594" ' + F + '/><path d="M' + (x - 2) + ' 40 V142 M' + (x + 3) + ' 40 V142" stroke="#d3c199" stroke-width="1.500"/>').join('') + '<path d="M0 14 H320" stroke="#22303c" stroke-width="13"/><path d="M0 14 H320" stroke="#8a5f38" stroke-width="8.500"/>' + R.lampada(262, 88, .7) + '<path d="M248 94 h30 v4 h-30Z" fill="#8a5f38" ' + F + '/>' +
        '<rect y="152" width="320" height="48" fill="#c99a68"/><path d="M0 152 H320" ' + K + '/><path d="M0 168 H320 M0 184 H320 M50 152 L34 200 M110 152 L102 200 M170 152 V200 M230 152 L240 200 M288 152 L306 200" stroke="#a5784a" stroke-width="1.500"/>';
    }

    /* ---------- a rua de Jericó ---------- */
    function rua() {
      return new Promise((pronto) => {
        const todos = [
          { nome: T('Zaqueu no sicômoro'), x: 229, y: 112, r: 18, svg: SICOMORO(262, 176, .92, 'segura') },
          { nome: T('Jesus'), x: 164, y: 152, r: 20, svg: g(164, 184, JESUS(1)) },
          { nome: T('A mesa de impostos'), x: 40, y: 156, r: 20, svg: MESA(40, 174, 1.15) },
          { nome: T('Uma palmeira'), x: 122, y: 94, r: 20, svg: D.palmeira(122, 152, .95) },
          { nome: T('O cego à beira do caminho'), x: 92, y: 174, r: 17, svg: CEGO(92, 194, .92) }
        ];
        const alvos = todos.slice(0, [3, 4, 5][nv]);
        el.innerHTML = '<p class="jg-sub">' + esc(T('Jericó era chamada de cidade das palmeiras. Encontre na rua o que a história conta.')) + ' ' + c.biblia('Lucas 19:4') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, {
          titulo: T('A rua de Jericó'), cena: RUA('day', true) + alvos.map((a) => a.svg).join(''), alvos,
          frente: [130, 200, 230, 262, 296].map((x, i) => g(x, 212 + (i % 2) * 3, POVO(i, .92))).join(''),
          dica: T('Toque em cada coisa da lista quando a encontrar.'), ajuda: nv === 0 ? 10 : 20,
          aoFim: (e) => { erros += Math.min(3, e.erros || 0); setTimeout(() => pronto(0), 700); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
