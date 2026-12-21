/* Aprenda melodias (H06): só melodias em domínio público ou compostas para o site (sem letra na tela).
   "Ouvir" toca a melodia acendendo as teclas; "Tocar" acende a próxima tecla e espera a pessoa tocar.
   As melodias estão em Dó maior, só nas teclas brancas. Notas = [nota, batidas]. */
Jogos.registrar('melodias', (() => {
  /* [id, título, crédito, versículo, referência, bpm, notas] */
  const MELODIAS = [
    ['estrelinha', 'Brilha, brilha, estrelinha', 'Melodia popular francesa do século 18, em domínio público.', 'Quando olho para o céu, obra dos teus dedos, a lua e as estrelas que ali colocaste...', 'Salmos 8:3', 110,
      'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2'],
    ['pastor', 'O Senhor é o meu pastor', 'Melodia original de A Bíblia em Desenhos.', 'O Senhor é o meu pastor; nada me faltará.', 'Salmos 23:1', 96,
      'C4 E4 G4 G4 A4 G4 E4 G4:2 F4 E4 D4 E4 D4 C4:2 E4 G4 C5 C5 B4 A4 G4:2 A4 G4 F4 E4 D4 C4:3'],
    ['alegria', 'Hino da alegria', 'Melodia de Ludwig van Beethoven (1824), em domínio público.', 'Celebrem com alegria ao Senhor, todos os habitantes da terra!', 'Salmos 100:1', 108,
      'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:0.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:0.5 C4:2'],
    ['louvem', 'Louvem o Senhor', 'Melodia original de A Bíblia em Desenhos.', 'Tudo o que tem fôlego louve o Senhor! Aleluia!', 'Salmos 150:6', 112,
      'E4 G4 C5 G4 A4:2 G4:2 F4 A4 D5 A4 B4:2 G4:2 C5 B4 A4 G4 A4 F4 D4:2 E4 D4 E4 G4 C4:3'],
    ['noite', 'Noite feliz', 'Melodia de Franz Xaver Gruber (1818), em domínio público.', 'Hoje, na cidade de Davi, nasceu para vocês o Salvador, que é Cristo, o Senhor.', 'Lucas 2:11', 120,
      'G4:1.5 A4:0.5 G4 E4:3 G4:1.5 A4:0.5 G4 E4:3 D5:2 D5 B4:3 C5:2 C5 G4:3 A4:2 A4 C5:1.5 B4:0.5 A4 G4:1.5 A4:0.5 G4 E4:3 A4:2 A4 C5:1.5 B4:0.5 A4 G4:1.5 A4:0.5 G4 E4:3 D5:2 D5 F5:1.5 D5:0.5 B4 C5:3 E5:3 C5:1.5 G4:0.5 E4 G4:1.5 F4:0.5 D4 C4:6']
  ];
  const ler = (txt) => txt.split(' ').map((x) => { const [n, b] = x.split(':'); return [n, b ? +b : 1]; });
  const ORDEM = 'CDEFGAB';
  const valor = (n) => (+n[1]) * 7 + ORDEM.indexOf(n[0]);
  const deValor = (v) => ORDEM[v % 7] + Math.floor(v / 7);
  const PELES = [['harpa', 'Harpa', 'harpa'], ['flauta', 'Flauta', 'flauta'], ['teclado', 'Teclado', 'teclado']];
  let teclas = null, toque = null;
  const pararTudo = () => { if (toque) toque.parar(); toque = null; if (teclas) teclas.parar(); teclas = null; if (window.Musica) Musica.parar(); };

  function iniciar(el, c) {
    const { T, esc } = c;
    const est = Object.assign({ feitas: [], pele: 'harpa' }, c.guarda.ler('melodias', {}));
    if (!Array.isArray(est.feitas)) est.feitas = [];
    const salvar = () => c.guarda.por('melodias', est);
    lista();

    function lista() {
      pararTudo();
      el.innerHTML = '<div class="mel"><p class="mel-intro">' + esc(T('Escolha uma melodia para ouvir e aprender a tocar. São melodias antigas, em domínio público, ou feitas para este site.')) + '</p>' +
        '<div class="mel-lista">' + MELODIAS.map((m) => '<button type="button" class="mel-item" data-m="' + m[0] + '"><b>' + (est.feitas.includes(m[0]) ? '✔ ' : '♪ ') + esc(T(m[1])) + '</b><small>' + esc(T(m[2])) + '</small></button>').join('') + '</div></div>';
      el.querySelector('.mel-lista').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) abrir(MELODIAS.find((m) => m[0] === b.dataset.m)); });
    }

    function abrir(m) {
      pararTudo();
      const notas = ler(m[6]);
      const vs = notas.map((n) => valor(n[0])), lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs);
      const faixa = []; for (let v = lo; v <= hi; v++) faixa.push(deValor(v));
      const pele = PELES.find((p) => p[0] === est.pele) || PELES[0];
      let modo = '', pos = 0, erros = 0;
      el.innerHTML = '<div class="mel">' +
        '<div class="mel-topo"><button class="chip" type="button" data-volta>← ' + esc(T('Outras melodias')) + '</button></div>' +
        '<h3 class="mel-titulo">' + esc(T(m[1])) + '</h3><p class="mel-cred">' + esc(T(m[2])) + '</p>' +
        '<blockquote class="mel-verso">“' + esc(T(m[3])) + '” ' + Jogos.biblia(m[4]) + '</blockquote>' +
        '<div class="mus-abas mel-peles" role="tablist">' + PELES.map((p) => '<button class="chip" type="button" role="tab" data-pele="' + p[0] + '" aria-selected="' + (p[0] === pele[0]) + '">' + esc(T(p[1])) + '</button>').join('') + '</div>' +
        '<div class="btns mel-bts"><button class="btn sol" type="button" data-ouvir>🔊 ' + esc(T('Ouvir')) + '</button><button class="btn clara" type="button" data-tocar>🎵 ' + esc(T('Praticar')) + '</button></div>' +
        '<div class="mel-barra" aria-hidden="true"><i></i></div><p class="mel-msg" aria-live="polite"></p><div class="mus-palco"></div></div>';
      Musica.aviso(el.querySelector('.mel'), T);
      const msg = el.querySelector('.mel-msg'), barra = el.querySelector('.mel-barra i');
      const mostrarTeclas = () => { const pal = el.querySelector('.mus-palco'), r = pal.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) el.querySelector('.mel-bts').scrollIntoView({ behavior: document.documentElement.classList.contains('calmo') ? 'auto' : 'smooth', block: 'start' }); };
      const progresso = (i) => { barra.style.width = Math.round(100 * i / notas.length) + '%'; };
      teclas = Musica.teclas(el.querySelector('.mus-palco'), { pele: pele[2], instr: pele[0], notas: faixa, dur: .45, aoTocar: (i) => tocou(i) });
      msg.textContent = T('Toque em "Ouvir" para escutar, ou em "Praticar" para aprender seguindo a luz.');
      el.querySelector('[data-volta]').onclick = lista;
      el.querySelector('.mel-peles').addEventListener('click', (e) => { const b = e.target.closest('[data-pele]'); if (b) { est.pele = b.dataset.pele; salvar(); abrir(m); } });
      el.querySelector('[data-ouvir]').onclick = () => {
        if (toque) toque.parar(); modo = 'ouvir'; teclas.apagar(); mostrarTeclas();
        msg.textContent = T('Ouça e acompanhe as teclas que acendem.');
        toque = Musica.melodia(pele[0], notas, m[5], (i) => {
          if (i < 0) { teclas.apagar(); progresso(0); if (modo === 'ouvir') { modo = ''; msg.textContent = T('Agora toque em "Praticar" e siga a luz.'); } return; }
          teclas.acender(faixa.indexOf(notas[i][0])); progresso(i + 1);
        });
      };
      el.querySelector('[data-tocar]').onclick = () => {
        if (toque) toque.parar(); toque = null; Musica.parar();
        modo = 'tocar'; pos = 0; erros = 0; progresso(0); mostrarTeclas();
        msg.textContent = T('Toque na tecla que acender.');
        teclas.acender(faixa.indexOf(notas[0][0]));
      };
      function tocou(i) {
        if (modo !== 'tocar') return;
        if (faixa[i] !== notas[pos][0]) { erros++; return; }
        pos++; progresso(pos);
        if (pos < notas.length) { teclas.acender(faixa.indexOf(notas[pos][0])); return; }
        modo = ''; teclas.apagar(); msg.textContent = T('Muito bem! Você tocou a melodia inteira.');
        if (!est.feitas.includes(m[0])) { est.feitas.push(m[0]); salvar(); }
        setTimeout(() => {
          if (!c.vivo()) return;
          pararTudo();
          c.final({ estrelas: erros <= 2 ? 3 : erros <= 6 ? 2 : 1, arte: '<rect width="320" height="200" fill="#2a2350"/>' + D.raios(160, 100, '#ffc83a', .2) + '<g transform="translate(0 0)">' + Musica.DESENHOS[pele[0]] + '</g>',
            titulo: T('Você tocou "{t}"!', { t: T(m[1]) }), texto: T('Foram {n} notas, com {e} toques fora do lugar. Já aprendeu {f} de {total} melodias.', { n: notas.length, e: erros, f: est.feitas.length, total: MELODIAS.length }),
            verso: T(m[3]), ref: m[4], deNovo: () => iniciar(el, c) });
        }, 900);
      }
    }
  }
  return { iniciar, parar: pararTudo };
})());
