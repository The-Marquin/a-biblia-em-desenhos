/* Linha do tempo bíblica (E15): as 102 cenas da história completa, nas 9 épocas.
   1) "Em que época foi?": a cena aparece e a pessoa escolhe a época; a época acende na linha do tempo.
   2) "O que veio primeiro?": duas cenas de épocas diferentes.
   3) No fim, a linha do tempo inteira, com todas as cenas, para passear por ela. */
Jogos.registrar('linha-tempo', (() => {
  function iniciar(el, c) {
    const { T, esc } = c;
    if (window.I18N) I18N.dados();
    const nv = c.nivel();
    const ERAS = PARTES.map((p, i) => ({ i, p }));
    const nEras = [6, 8, 9][nv], nOps = [3, 3, 4][nv], nPares = [3, 4, 5][nv];
    const eras = c.sortear(ERAS, nEras);
    const rodadas = eras.map((e) => ({ e, cena: c.sortear(e.p.cenas, 1)[0] }));
    const acesas = new Set();
    let erros = 0;
    const barra = () => '<div class="lt-barra" aria-hidden="true">' + PARTES.map((p, i) => '<span class="' + (acesas.has(i) ? 'acesa' : '') + '" style="--c:' + p.cor + '">' + (i + 1) + '</span>').join('') + '</div>';
    const nomeEra = (i) => T('Época {n}', { n: i + 1 }) + ': ' + PARTES[i].n;

    (async () => {
      await Painel.conversa(el, { arte: PARTES.map((p, i) => '<rect x="' + (i * 320 / 9) + '" y="80" width="' + (320 / 9 + .5) + '" height="40" fill="' + p.cor + '"/>').join('') +
        '<rect width="320" height="80" fill="url(#g-day)"/><rect y="120" width="320" height="80" fill="#e8dcc6"/>' + PARTES.map((p, i) => '<text x="' + (i * 320 / 9 + 320 / 18) + '" y="106" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="16" fill="#fff">' + (i + 1) + '</text>').join('') +
        '<path d="M8 100 H312" stroke="#22303c" stroke-width="0"/>' + D.P(60, 190, { c: '#e8503a', k: 1, h: 1, a: 'aponta', s: 1 }) + D.rolo(250, 170, 1.4),
        titulo: T('Linha do tempo bíblica'), fala: T('A Bíblia conta uma só grande história, da criação até a volta de Jesus. Aqui ela está dividida em 9 épocas e 102 cenas. Descubra em que época aconteceu cada cena.'), botao: T('Começar') });
      for (let k = 0; k < rodadas.length; k++) {
        if (!c.vivo()) return;
        const { e, cena } = rodadas[k];
        const outras = c.sortear(ERAS.filter((x) => x !== e), nOps - 1).sort((a, b) => a.i - b.i);
        const ops = [e].concat(outras).sort((a, b) => a.i - b.i);
        erros += await Painel.escolha(el, { topo: barra() + Painel.placar([[T('Cena'), (k + 1) + '/' + rodadas.length], [T('Erros'), erros]]),
          arte: cena.s, sub: cena.t, pergunta: T('Em que época da história aconteceu esta cena?'),
          opcoes: ops.map((x) => nomeEra(x.i)), certa: ops.indexOf(e), embaralhar: false,
          explica: PARTES[e.i].resumo || '', ref: cena.r,
          aoAcertar: () => { acesas.add(e.i); const b = el.querySelector('.lt-barra'); if (b) b.outerHTML = barra(); },
          seguir: T('Continuar') });
      }
      for (let k = 0; k < nPares; k++) {
        if (!c.vivo()) return;
        const [a, b] = c.sortear(ERAS, 2).map((x) => ({ x, cena: c.sortear(x.p.cenas, 1)[0] }));
        const prim = a.x.i < b.x.i ? a : b;
        const ops = [a, b];
        erros += await Painel.escolha(el, { topo: barra() + Painel.placar([[T('Desafio'), (k + 1) + '/' + nPares], [T('Erros'), erros]]),
          pergunta: T('O que aconteceu primeiro?'), opcoes: ops.map((o) => ({ t: o.cena.t, svg: o.cena.s })), certa: ops.indexOf(prim),
          explica: T('Primeiro: {a} (época {n}). Depois: {b} (época {m}).', { a: prim.cena.t, n: prim.x.i + 1, b: (prim === a ? b : a).cena.t, m: (prim === a ? b : a).x.i + 1 }),
          seguir: T('Continuar') });
      }
      if (!c.vivo()) return;
      await completa();
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 5 ? 2 : 1,
        arte: PARTES.map((p, i) => '<rect x="' + (i * 320 / 9) + '" y="90" width="' + (320 / 9 + .5) + '" height="34" fill="' + p.cor + '"/>').join('') + '<rect width="320" height="90" fill="url(#g-dawn)"/><rect y="124" width="320" height="76" fill="#e8dcc6"/>' + D.raios(160, 40, '#fff', .3) + D.sol(160, 50, 20),
        titulo: T('Viajante do tempo'), texto: T('Você passou pelas 9 épocas da Bíblia, com {e} erros. Do começo ao fim, é a história do amor de Deus, que tem Jesus no centro.', { e: erros }),
        verso: T('Jesus Cristo é o mesmo ontem, hoje e para sempre.'), ref: 'Hebreus 13:8', deNovo: () => iniciar(el, c) });
    })();

    /* a linha do tempo inteira: as 9 épocas, cada uma com as suas cenas numa faixa que rola de lado */
    function completa() {
      return new Promise((ok) => {
        let n = 0;
        const todas = [];
        el.innerHTML = '<div class="painel-jogo ltc"><div class="corpo"><h3>' + esc(T('A linha do tempo completa')) + '</h3><p>' + esc(T('Estas são as {n} cenas da história da Bíblia, em ordem. Deslize cada faixa para o lado e toque numa cena para ler.', { n: PARTES.reduce((s, p) => s + p.cenas.length, 0) })) + '</p>' +
          PARTES.map((p, i) => '<section class="ltc-era" style="--c:' + p.cor + '"><h4><span>' + (i + 1) + '</span>' + esc(p.n) + ' <small>' + esc(p.livros) + '</small></h4>' +
            '<div class="ltc-faixa">' + p.cenas.map((cn) => { todas.push(cn); return '<button type="button" class="ltc-cena" data-n="' + (n++) + '"><b>' + n + '</b>' + D.cena(cn.s, esc(cn.t)) + '<small>' + esc(cn.t) + '</small></button>'; }).join('') + '</div><div class="ltc-ler" aria-live="polite"></div></section>').join('') +
          '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T('Terminar a viagem')) + '</button></div></div></div>';
        el.querySelector('[data-ok]').onclick = ok;
        el.querySelector('.ltc').addEventListener('click', (e) => {
          const b = e.target.closest('.ltc-cena'); if (!b) return;
          const cn = todas[+b.dataset.n], sec = b.closest('.ltc-era');
          el.querySelectorAll('.ltc-cena.sel').forEach((x) => x.classList.remove('sel')); b.classList.add('sel');
          el.querySelectorAll('.ltc-ler').forEach((x) => { if (x.parentNode !== sec) x.innerHTML = ''; });
          const ler = sec.querySelector('.ltc-ler');
          ler.innerHTML = '<div class="explica"><b>' + (+b.dataset.n + 1) + '. ' + esc(cn.t) + '</b><p>' + esc(cn.x) + '</p><div class="btns">' + Jogos.biblia(cn.r) + '</div></div>';
          c.som('toque');
          ler.scrollIntoView({ block: 'nearest', behavior: document.documentElement.classList.contains('calmo') ? 'auto' : 'smooth' });
        });
      });
    }
  }
  return { iniciar, parar() { } };
})());
