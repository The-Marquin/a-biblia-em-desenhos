/* Desafio de referências: usa a Bíblia completa do site (js/biblia.js e as traduções, carregadas só aqui), então
   cada pessoa joga com o texto da Bíblia na sua língua. Três tipos de pergunta:
   1. qual destes é o versículo de tal referência (todos os níveis);
   2. em que livro está este versículo (crianças e desafio);
   3. qual é a referência exata (desafio). */
Jogos.registrar('referencias', (() => {
  /* versículos conhecidos: [livro em português, capítulo, versículo] */
  /* versículos que fazem sentido sozinhos nas quatro Bíblias do site (sem título de salmo nem frase pela metade) */
  const VERSOS = [
    ['Gênesis', 1, 1], ['Josué', 1, 9], ['Salmos', 37, 5], ['Provérbios', 3, 5], ['Eclesiastes', 3, 1], ['Isaías', 40, 31],
    ['Jeremias', 29, 11], ['Lamentações', 3, 22], ['Miqueias', 6, 8], ['Mateus', 5, 14], ['Mateus', 6, 33], ['Mateus', 11, 28],
    ['Marcos', 16, 15], ['Lucas', 1, 37], ['João', 3, 16], ['João', 8, 32], ['João', 14, 6], ['João', 15, 12],
    ['Atos', 1, 8], ['Romanos', 8, 28], ['1 Coríntios', 13, 4], ['Gálatas', 5, 22], ['Efésios', 2, 8], ['Filipenses', 4, 13],
    ['1 Tessalonicenses', 5, 17], ['Hebreus', 11, 1], ['Tiago', 1, 22], ['1 João', 4, 8], ['Apocalipse', 21, 4]
  ];
  /* tira as marcas do texto (palavras acrescentadas entre colchetes, aspas que abrem num versículo e fecham em outro) */
  function limpar(t) {
    t = String(t).replace(/[\[\]]/g, '').replace(/\s+([,.;:!?])/g, '$1').replace(/\s{2,}/g, ' ').trim();
    const conta = (re) => (t.match(re) || []).length;
    if (conta(/“/g) !== conta(/”/g)) t = t.replace(/[“”]/g, '');
    if (conta(/«/g) !== conta(/»/g)) t = t.replace(/[«»]/g, '').replace(/\s{2,}/g, ' ');
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  function carregarBiblia() {
    if (typeof BIBLIA !== 'undefined') return Promise.resolve();
    return new Promise((ok, falha) => {
      const s = document.createElement('script');
      s.src = window.I18N ? I18N.biblia() : 'js/biblia.js?v=21';
      s.onload = ok; s.onerror = () => { s.remove(); falha(); };
      document.head.appendChild(s);
    });
  }

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    el.innerHTML = '<div class="painel-jogo"><div class="corpo"><p class="vt-carregando" role="status">' + esc(T('Abrindo a Bíblia...')) + '</p></div></div>';
    carregarBiblia().then(() => { if (c.vivo()) jogar(); }, () => {
      if (!c.vivo()) return;
      el.innerHTML = '<div class="painel-jogo"><div class="corpo"><p>' + esc(T('Não deu para abrir o texto da Bíblia. Confira a internet e tente de novo.')) + '</p><div class="btns"><button class="btn sol" type="button" data-de-novo>' + esc(T('Tentar de novo')) + '</button></div></div></div>';
      el.querySelector('[data-de-novo]').onclick = () => iniciar(el, c);
    });

    function jogar() {
      const idx = {}; LIVROS.forEach((l, i) => { idx[l.ptN || l[0]] = i; });
      const texto = (l, cap, v) => { const t = BIBLIA[l] && BIBLIA[l][cap - 1] && BIBLIA[l][cap - 1][v - 1]; return t ? limpar(t) : ''; };
      const versos = VERSOS.map((x) => ({ l: idx[x[0]], cap: x[1], v: x[2], pt: x[0] + ' ' + x[1] + ':' + x[2] }))
        .filter((x) => x.l !== undefined && texto(x.l, x.cap, x.v)).map((x) => Object.assign(x, { t: texto(x.l, x.cap, x.v) }));
      const mostra = (x) => c.ref(x.pt);
      const lista = c.sortear(versos, nv === 0 ? 6 : 8);
      const tipos = [[0], [0, 1], [0, 1, 2]][nv];
      let acertos = 0;
      (async () => {
        await Painel.conversa(el, { arte: D.ceu('day') + D.chao(150, '#c9b27a') + D.rolo(160, 100, 2),
          titulo: T('Desafio de referências'), fala: T('Uma referência mostra onde está um versículo: primeiro o livro, depois o capítulo e, depois dos dois-pontos, o versículo. Em "João 3:16", o livro é João, o capítulo é 3 e o versículo é 16.'), ref: 'João 3:16', botao: T('Começar') });
        for (let i = 0; i < lista.length; i++) {
          if (!c.vivo()) return;
          const x = lista[i], tipo = tipos[i % tipos.length];
          const topo = Painel.placar([[T('Pergunta'), (i + 1) + '/' + lista.length], [T('Acertos'), acertos]]);
          const fim = { ref: x.pt, seguir: i < lista.length - 1 ? T('Próxima') : T('Ver resultado'), aoAcertar: (e) => { if (!e) acertos++; } };
          if (tipo === 0) {
            const outros = c.sortear(versos.filter((y) => y !== x), nv === 0 ? 2 : 3);
            await Painel.escolha(el, Object.assign({ topo, pergunta: T('Qual destes é o versículo {r}?', { r: mostra(x) }),
              opcoes: [x.t].concat(outros.map((y) => y.t)), certa: 0, explica: T('Este é {r}. Abra a Bíblia e leia o capítulo inteiro para conhecer o que vem antes e depois.', { r: mostra(x) }) }, fim));
          } else if (tipo === 1) {
            const mesmo = GRUPOS[LIVROS[x.l][3]].t;
            const pool = LIVROS.map((l, k) => k).filter((k) => k !== x.l && (nv < 2 || GRUPOS[LIVROS[k][3]].t === mesmo));
            const outros = c.sortear(pool, 3);
            await Painel.escolha(el, Object.assign({ topo, pergunta: T('Em que livro está este versículo?'), citacao: x.t,
              opcoes: [LIVROS[x.l][0]].concat(outros.map((k) => LIVROS[k][0])), certa: 0,
              explica: T('Está em {r}. {l} é um livro do {t}.', { r: mostra(x), l: LIVROS[x.l][0], t: T(mesmo === 'AT' ? 'Antigo Testamento' : 'Novo Testamento') }) }, fim));
          } else {
            const cap = BIBLIA[x.l];
            const falsas = [];
            for (let tent = 0; tent < 40 && falsas.length < 3; tent++) {
              const c2 = Math.max(1, Math.min(cap.length, x.cap + Math.round((Math.random() - .5) * 6)));
              const v2 = Math.max(1, Math.min(cap[c2 - 1].length, x.v + Math.round((Math.random() - .5) * 10)));
              const r = LIVROS[x.l][0] + ' ' + c2 + ':' + v2;
              if ((c2 !== x.cap || v2 !== x.v) && falsas.indexOf(r) < 0) falsas.push(r);
            }
            await Painel.escolha(el, Object.assign({ topo, pergunta: T('Qual é a referência deste versículo?'), citacao: x.t,
              opcoes: [mostra(x)].concat(falsas), certa: 0, explica: T('É {r}: o livro de {l}, capítulo {c}, versículo {v}.', { r: mostra(x), l: LIVROS[x.l][0], c: x.cap, v: x.v }) }, fim));
          }
        }
        if (!c.vivo()) return;
        const n = lista.length;
        c.final({ estrelas: acertos >= n - 1 ? 3 : acertos >= n / 2 ? 2 : 1, pontos: acertos * 10,
          arte: D.ceu('night') + D.estrelas(30, 2, 110) + D.chao(150, '#5e4a3c') + D.rolo(160, 120, 1.6) + '<circle cx="160" cy="120" r="50" fill="#fff3b0" opacity=".25"/>',
          titulo: T('Pesquisador da Palavra'), texto: T('Você acertou {n} de {t} de primeira.', { n: acertos, t: n }) + ' ' + T('Saber achar um versículo ajuda a ler a Bíblia todos os dias, sozinho, com a família ou na igreja.'),
          verso: T('A tua palavra é lâmpada para os meus pés e luz para o meu caminho.'), ref: 'Salmos 119:105', deNovo: () => iniciar(el, c) });
      })();
    }
  }
  return { iniciar };
})());
