/* Estúdio de quadrinhos: de 1 a 4 quadros, cada um com fundo, figuras e balões de fala, pensamento
   ou narração. Dá para começar de uma história pronta da Bíblia e mudar o que quiser.
   "Apresentar" mostra um quadro de cada vez, em tela cheia, para contar a história à turma.
   Modo "Livro ilustrado" (D12): de 1 a 8 páginas, cada uma com um desenho e um texto embaixo; imprime uma página por folha,
   com capa. As histórias prontas viram livro (a narração sai do balão e vai para o texto da página).
   Usa o palco comum (js/nucleo/palco.js). Os quadros e o livro ficam guardados no aparelho (bd-quadrinhos e bd-livro). */
Jogos.registrar('quadrinhos', (() => {
  /* histórias prontas: [id, título, referência, [[fundo, [[peça, x, y, tamanho, virada, tipo do balão, texto]]]]] */
  const HIST = [
    ['natal', 'O nascimento de Jesus', 'Lucas 2:8-20', [
      ['noite', [['ovelha', 40, 184], ['pastor', 85, 176], ['menino', 122, 180], ['ovelha', 168, 188, 1, 1], ['anjo', 246, 156, 1.1, 1], ['balao', 196, 34, 1, 1, 'fala', 'Não tenham medo! Hoje nasceu o Salvador, que é Cristo, o Senhor.']]],
      ['noite', [['estrela', 262, 40], ['pastor', 100, 176], ['menino', 140, 180], ['ovelha', 210, 188, 1, 1], ['balao', 130, 60, 1, 0, 'fala', 'Vamos já a Belém ver o que aconteceu!']]],
      ['casa', [['cordeiro', 56, 184], ['maria', 110, 174], ['manjedoura', 160, 180], ['jose', 212, 174, 1, 1], ['pastor', 268, 176, 1, 1], ['balao', 160, 18, 1, 0, 'narra', 'Eles encontraram Maria, José e o bebê deitado na manjedoura.']]],
      ['noite', [['estrela', 270, 36], ['louva', 100, 176], ['pastor', 150, 176, 1, 1], ['ovelha', 220, 186, 1, 1], ['balao', 160, 18, 1, 0, 'narra', 'Os pastores voltaram louvando a Deus.'], ['balao', 127, 62, 1, 0, 'fala', 'Glória a Deus nas alturas!']]]
    ]],
    ['tempestade', 'Jesus acalma a tempestade', 'Marcos 4:35-41', [
      ['tempestade', [['pescador', 112, 150], ['discipulo', 142, 150, 1, 1], ['barco', 160, 168, 1.5], ['balao', 160, 18, 1, 0, 'narra', 'Uma grande tempestade sacudia o barco, e Jesus dormia.'], ['balao', 140, 64, 1, 0, 'fala', 'Mestre, o senhor não se importa que vamos morrer?']]],
      ['tempestade', [['pescador', 102, 150], ['jesus-abre', 138, 150], ['barco', 160, 168, 1.5], ['balao', 166, 52, 1, 0, 'fala', 'Silêncio! Fique quieto!']]],
      ['mar', [['jesus', 110, 148], ['pescador', 142, 148, 1, 1], ['barco', 160, 166, 1.5], ['balao', 160, 18, 1, 0, 'narra', 'O vento parou, e tudo ficou calmo.'], ['balao', 116, 62, 1, 1, 'fala', 'Quem é este, que até o vento e o mar lhe obedecem?']]]
    ]],
    ['zaqueu', 'Zaqueu encontra Jesus', 'Lucas 19:1-10', [
      ['cidade', [['arvore', 232, 184, 1.8], ['homem', 234, 120, .75], ['mulher', 70, 184], ['discipulo', 112, 184], ['balao', 150, 18, 1, 0, 'narra', 'Zaqueu era baixinho. Subiu numa árvore para ver Jesus passar.']]],
      ['cidade', [['arvore', 232, 184, 1.8], ['homem', 234, 120, .75], ['discipulo', 90, 184], ['jesus', 140, 184, 1, 0], ['balao', 112, 60, 1, 1, 'fala', 'Zaqueu, desça depressa! Hoje vou ficar na sua casa.']]],
      ['casa', [['jesus', 110, 176], ['homem', 210, 176, 1, 1], ['jarro', 262, 178], ['balao', 184, 52, 1, 1, 'fala', 'Senhor, vou dar a metade dos meus bens aos pobres!']]],
      ['casa', [['jesus-abre', 140, 176], ['homem', 212, 176, 1, 1], ['balao', 160, 18, 1, 0, 'narra', 'O Filho do Homem veio buscar e salvar quem estava perdido.'], ['balao', 167, 64, 1, 0, 'fala', 'Hoje a salvação chegou a esta casa!']]]
    ]],
    ['jonas', 'Jonas e o grande peixe', 'Jonas 1–3', [
      ['tempestade', [['homem', 114, 150], ['pescador', 144, 150, 1, 1], ['barco', 160, 168, 1.5], ['balao', 160, 18, 1, 0, 'narra', 'Jonas fugiu de Deus num navio, e veio uma grande tempestade.']]],
      ['mar', [['peixe', 56, 168], ['peixe', 280, 150, 1, 1], ['baleia', 160, 176, 1.2], ['balao', 160, 18, 1, 0, 'narra', 'Deus mandou um grande peixe engolir Jonas. Lá dentro, ele orou.'], ['balao', 150, 62, 1, 0, 'pensa', 'Senhor, a salvação vem de ti!']]],
      ['cidade', [['homem', 110, 184], ['mulher', 190, 184, 1, 1], ['rei', 240, 184, 1, 1], ['balao', 138, 62, 1, 0, 'fala', 'Daqui a quarenta dias, Nínive será destruída!']]],
      ['cidade', [['ora', 90, 184], ['rei', 150, 184], ['mulher2', 210, 184, 1, 1], ['menino', 252, 186, 1, 1], ['balao', 160, 18, 1, 0, 'narra', 'O povo de Nínive se arrependeu e orou, e Deus teve compaixão.']]]
    ]]
  ];
  /* texto de cada página quando a história pronta vira livro ilustrado */
  const LIVRO_TX = {
    natal: ['Naquela noite, pastores cuidavam das ovelhas nos campos perto de Belém. Um anjo do Senhor apareceu, e a glória de Deus brilhou ao redor deles.', 'Quando os anjos voltaram para o céu, os pastores disseram uns aos outros: vamos a Belém!', 'Eles encontraram Maria, José e o bebê deitado na manjedoura.', 'Os pastores voltaram glorificando e louvando a Deus por tudo o que tinham visto e ouvido.'],
    tempestade: ['Ao entardecer, Jesus e os discípulos atravessavam o mar da Galileia. Veio uma grande tempestade, e as ondas enchiam o barco. Jesus dormia na popa.', 'Jesus se levantou, repreendeu o vento e disse ao mar: Silêncio! Fique quieto!', 'O vento parou, e tudo ficou calmo. Os discípulos perguntaram: quem é este, que até o vento e o mar lhe obedecem?'],
    zaqueu: ['Zaqueu era chefe dos cobradores de impostos e muito rico. Queria ver Jesus, mas era baixinho; então subiu numa árvore.', 'Jesus parou debaixo da árvore e disse: Zaqueu, desça depressa! Hoje vou ficar na sua casa.', 'Zaqueu recebeu Jesus com alegria e prometeu dar a metade dos seus bens aos pobres.', 'Jesus disse: hoje a salvação chegou a esta casa. O Filho do Homem veio buscar e salvar quem estava perdido.'],
    jonas: ['Deus mandou Jonas pregar em Nínive, mas ele fugiu num navio. Veio uma grande tempestade no mar.', 'Deus mandou um grande peixe engolir Jonas. Dentro do peixe, Jonas orou ao Senhor.', 'O peixe pôs Jonas em terra. Ele foi a Nínive e anunciou: daqui a quarenta dias, Nínive será destruída!', 'O povo de Nínive se arrependeu e orou, e Deus teve compaixão da cidade.']
  };
  let est = null, ed = null, fechar = null;
  const novaCena = () => ({ f: 'campo', p: [] });

  function iniciar(el, c) {
    const T = c.T, esc = c.esc;
    const livro = c.guarda.ler('quadrinhos-modo', 'q') === 'l', chave = livro ? 'livro' : 'quadrinhos', MAXQ = livro ? 8 : 4;
    const NOME = livro ? 'Página {n}' : 'Quadro {n}';
    est = Object.assign({ n: 3, tit: '', q: [], a: 0, g: 'baloes' }, c.guarda.ler(chave, {}));
    if (!Array.isArray(est.q)) est.q = [];
    while (est.q.length < MAXQ) est.q.push(novaCena());
    est.n = Math.max(1, Math.min(MAXQ, +est.n || 3)); est.a = Math.min(est.n - 1, Math.max(0, +est.a || 0));
    el.innerHTML = `<div class="pl qd${livro ? ' qd-livro' : ''}">
      <div class="pl-lado">
        <div class="pl-abas qd-modo" role="tablist" aria-label="${esc(T('O que fazer'))}"><button type="button" class="chip" role="tab" data-modo="q" aria-selected="${!livro}">💬 ${esc(T('Quadrinhos'))}</button><button type="button" class="chip" role="tab" data-modo="l" aria-selected="${livro}">📖 ${esc(T('Livro ilustrado'))}</button></div>
        <p class="ct-rot">${esc(T(livro ? 'Quantas páginas' : 'Quantos quadros'))}</p>
        <div class="pl-abas" id="qd-n">${[...Array(MAXQ)].map((_, i) => `<button type="button" class="chip" data-n="${i + 1}">${i + 1}</button>`).join('')}</div>
        <label class="ct-campo">${esc(T('Título da história'))}<input type="text" id="qd-tit" maxlength="50" autocomplete="off" placeholder="${esc(T(livro ? 'Meu livro ilustrado' : 'Minha história'))}"></label>
        <label class="ct-campo">${esc(T('Começar de uma história pronta'))}<select id="qd-hist"><option value="">—</option>${HIST.map((h) => `<option value="${h[0]}">${esc(T(h[1]))} · ${esc(c.ref(h[2]))}</option>`).join('')}</select></label>
        <p class="ct-rot">${esc(T(livro ? 'Páginas' : 'Quadros'))}</p>
        <div class="qd-quadros" id="qd-quadros"></div>
      </div>
      <div class="pl-principal">
        <div class="pl-palco" id="qd-palco"></div>
        ${livro ? `<label class="ct-campo qd-pg">${esc(T('Texto da página'))}<textarea id="qd-pg" maxlength="240" rows="4" placeholder="${esc(T('Era uma vez...'))}"></textarea></label>` : ''}
        <div class="qd-bal" id="qd-bal" hidden>
          <label class="ct-campo">${esc(T('Texto do balão'))}<textarea id="qd-texto" maxlength="120" rows="2"></textarea></label>
          <div class="pl-abas">${Palco.BALOES.map((b) => `<button type="button" class="chip" data-tipo="${b[0]}">${b[1]} ${esc(T(b[2]))}</button>`).join('')}</div>
        </div>
        <div class="pl-sel" id="qd-sel">${Palco.barraSelecao()}</div>
        <p class="pl-dica">${esc(T(livro ? 'Toque numa figura ou num balão para pôr na página. Depois arraste para mudar de lugar.' : 'Toque numa figura ou num balão para pôr no quadro. Depois arraste para mudar de lugar.'))}</p>
        <div id="qd-paleta"></div>
        <details class="pl-mais"><summary>🏞️ ${esc(T('Trocar o fundo'))}</summary><div class="pl-fundos" id="qd-fundos"></div></details>
        <div class="btns">
          <button class="btn mini" type="button" data-acao="desfazer">↩️ ${esc(T('Desfazer'))}</button>
          <button class="btn mini" type="button" id="qd-limpar">🧹 ${esc(T(livro ? 'Limpar página' : 'Limpar quadro'))}</button>
          <button class="btn verde mini" type="button" id="qd-apresentar">▶️ ${esc(T('Apresentar'))}</button>
          <button class="btn sol mini" type="button" id="qd-salvar">${esc(T('Salvar imagem'))}</button>
          <button class="btn azul mini" type="button" id="qd-imprimir">${esc(T('Imprimir'))}</button>
        </div>
      </div>
    </div>`;
    const $ = (s) => el.querySelector(s);
    const guardar = () => c.guarda.por(chave, est);
    const sel = $('#qd-sel'), bal = $('#qd-bal'), texto = $('#qd-texto');
    sel.querySelectorAll('button').forEach((b) => { b.disabled = true; });
    ed = Palco.editor($('#qd-palco'), {
      cena: est.q[est.a], rotulo: T(NOME, { n: est.a + 1 }),
      mudou: () => { guardar(); quadros(); },
      selecao: (p) => {
        sel.querySelectorAll('button').forEach((b) => { b.disabled = !p; });
        bal.hidden = !(p && p.i === 'balao');
        if (p && p.i === 'balao') {
          if (document.activeElement !== texto) texto.value = p.t || '';
          bal.querySelectorAll('[data-tipo]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tipo === p.k));
        }
      }
    });
    function quadros() {
      $('#qd-quadros').innerHTML = est.q.slice(0, est.n).map((q, i) => `<button type="button" class="qd-q" data-q="${i}" aria-pressed="${i === est.a}" aria-label="${esc(T(NOME, { n: i + 1 }))}"><b>${i + 1}</b>${Palco.svg(q)}</button>`).join('');
      el.querySelectorAll('#qd-n [data-n]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.n === est.n));
    }
    const paleta = () => { $('#qd-paleta').innerHTML = Palco.paleta(est.g, true); };
    const fundos = () => { $('#qd-fundos').innerHTML = Palco.fundos(ed.cena.f); };
    function abrirQuadro(i) {
      est.a = i; guardar();
      ed.trocar(est.q[i]); ed.svg.setAttribute('aria-label', T(NOME, { n: i + 1 }));
      if (livro) $('#qd-pg').value = est.q[i].tx || '';
      quadros(); fundos();
    }
    function historia(id) {
      const h = HIST.find((x) => x[0] === id); if (!h) return;
      const tem = est.q.slice(0, est.n).some((q) => q.p.length);
      if (tem && !confirm(T(livro ? 'Trocar as suas páginas pela história pronta?' : 'Trocar os seus quadros pela história pronta?'))) { $('#qd-hist').value = ''; return; }
      est.q = h[3].map(([f, ps], i) => {
        const q = { f, p: ps.map((p) => Object.assign({ i: p[0], x: p[1], y: p[2], s: p[3] || 1, f: p[4] || 0 }, p[5] ? { k: p[5], t: T(p[6]) } : {})) };
        /* no livro, a narração vai para o texto da página */
        if (livro) { q.tx = LIVRO_TX[h[0]] && LIVRO_TX[h[0]][i] ? T(LIVRO_TX[h[0]][i]) : q.p.filter((p) => p.k === 'narra').map((p) => p.t).join(' '); q.p = q.p.filter((p) => p.k !== 'narra'); }
        return q;
      });
      while (est.q.length < MAXQ) est.q.push(novaCena());
      est.n = h[3].length; est.tit = T(h[1]); $('#qd-tit').value = est.tit;
      abrirQuadro(0); c.som('brilho');
      $('#qd-hist').value = '';
    }
    /* texto quebrado em linhas para o SVG */
    const quebrar = (t, max) => { const out = []; let l = ''; String(t || '').split(/\s+/).filter(Boolean).forEach((w) => { if ((l + ' ' + w).trim().length > max && l) { out.push(l); l = w; } else l = (l + ' ' + w).trim(); }); if (l) out.push(l); return out; };
    const FONTE = 'font-family="\'Baloo 2\', Nunito, Arial, sans-serif"';
    /* livro: uma página por folha (retrato), com capa; ou tudo numa imagem só, uma página embaixo da outra */
    function paginas() {
      const W = 360, tit = est.tit.trim() || T('Meu livro ilustrado'), out = [];
      out.push({ H: 480, s: '<rect width="360" height="480" fill="#fff"/><rect x="10" y="10" width="340" height="460" rx="14" fill="none" stroke="#22303c" stroke-width="3"/>' +
        quebrar(tit, 22).slice(0, 4).map((l, i) => '<text x="180" y="' + (92 + i * 38) + '" ' + FONTE + ' font-size="32" font-weight="900" fill="#22303c" text-anchor="middle">' + esc(l) + '</text>').join('') +
        '<clipPath id="lv-capa"><rect width="320" height="200" rx="8"/></clipPath><g transform="translate(20 230)"><g clip-path="url(#lv-capa)">' + Palco.interior(est.q[0]) + '</g><rect width="320" height="200" rx="8" fill="none" stroke="#22303c" stroke-width="3"/></g>' +
        '<text x="180" y="458" font-family="Nunito, Arial, sans-serif" font-size="12" font-weight="700" fill="#5a6470" text-anchor="middle">' + esc(T('A Bíblia em Desenhos')) + '</text>' });
      est.q.slice(0, est.n).forEach((q, i) => {
        const ls = quebrar(q.tx, 40).slice(0, 9), H = 250 + Math.max(1, ls.length) * 19 + 30;
        out.push({ H, s: '<rect width="360" height="' + H + '" fill="#fff"/><clipPath id="lv-p' + i + '"><rect width="320" height="200" rx="8"/></clipPath><g transform="translate(20 20)"><g clip-path="url(#lv-p' + i + ')">' + Palco.interior(q) + '</g><rect width="320" height="200" rx="8" fill="none" stroke="#22303c" stroke-width="3"/></g>' +
          ls.map((l, k) => '<text x="24" y="' + (248 + k * 19) + '" font-family="Georgia, \'Times New Roman\', serif" font-size="15" fill="#22303c">' + esc(l) + '</text>').join('') +
          '<text x="180" y="' + (H - 12) + '" font-family="Nunito, Arial, sans-serif" font-size="11" font-weight="700" fill="#5a6470" text-anchor="middle">' + (i + 1) + '</text>' });
      });
      const svgDe = (p, w) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + p.H + '"' + (w ? ' width="' + w + '" height="' + Math.round(p.H * w / W) + '"' : '') + '>' + Palco.DEFS + p.s + '</svg>';
      return {
        imprimir: () => out.map((p) => '<div style="break-after:page;page-break-after:always">' + svgDe(p) + '</div>').join(''),
        imagem: () => { let y = 0, s = ''; out.forEach((p) => { s += '<g transform="translate(0 ' + y + ')">' + p.s + '</g>'; y += p.H + 16; }); return { W, H: y - 16, svg: (w, h) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + (y - 16) + '" width="' + w + '" height="' + h + '">' + Palco.DEFS + '<rect width="' + W + '" height="' + (y - 16) + '" fill="#e9e4d8"/>' + s + '</svg>' }; }
      };
    }
    /* a folha inteira, com título e todos os quadros */
    function folha() {
      const n = est.n, cols = n === 4 ? 2 : n, rows = n === 4 ? 2 : 1, m = 16, gap = 12, tit = est.tit.trim();
      const topo = m + (tit ? 40 : 0), W = m * 2 + cols * 320 + (cols - 1) * gap, H = topo + rows * 200 + (rows - 1) * gap + 30;
      let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
      if (tit) s += '<text x="' + W / 2 + '" y="' + (m + 26) + '" font-family="\'Baloo 2\', Nunito, Arial, sans-serif" font-size="28" font-weight="900" fill="#22303c" text-anchor="middle">' + esc(tit) + '</text>';
      est.q.slice(0, n).forEach((q, i) => {
        const x = m + (i % cols) * (320 + gap), y = topo + Math.floor(i / cols) * (200 + gap);
        s += '<clipPath id="qd-c' + i + '"><rect width="320" height="200" rx="6"/></clipPath><g transform="translate(' + x + ' ' + y + ')"><g clip-path="url(#qd-c' + i + ')">' + Palco.interior(q) + '</g>' +
          '<rect width="320" height="200" rx="6" fill="none" stroke="#22303c" stroke-width="3"/></g>';
      });
      s += '<text x="' + W / 2 + '" y="' + (H - 11) + '" font-family="Nunito, Arial, sans-serif" font-size="11" font-weight="700" fill="#5a6470" text-anchor="middle">' + esc(T('A Bíblia em Desenhos')) + '</text>';
      return { W, H, svg: (w, h) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '"' + (w ? ' width="' + w + '" height="' + h + '"' : '') + '>' + Palco.DEFS + s + '</svg>' };
    }
    const feito = () => { if (window.Progresso && est.q.slice(0, est.n).some((q) => q.p.length)) { Progresso.concluir('quadrinhos', { estrelas: 3 }); if (livro) Progresso.marcar('livro-ilustrado'); } };
    /* apresentar: um quadro por vez, por cima de tudo */
    function apresentar() {
      let i = 0;
      const tela = document.createElement('div');
      tela.className = 'qd-tela'; tela.setAttribute('role', 'dialog'); tela.setAttribute('aria-label', T('Apresentar'));
      tela.innerHTML = `<div class="qd-tela-tit"></div><div class="qd-tela-q"></div>${livro ? '<p class="qd-tela-tx"></p>' : ''}
        <div class="qd-tela-btns"><button type="button" class="btn mini" data-ir="-1">◀ ${esc(T('Voltar'))}</button><span class="qd-tela-n"></span><button type="button" class="btn sol mini" data-ir="1">${esc(T('Próximo'))} ▶</button><button type="button" class="btn mini" data-fechar>✕ ${esc(T('Fechar'))}</button></div>`;
      const mostrar = () => {
        tela.querySelector('.qd-tela-tit').textContent = i === 0 ? est.tit : '';
        tela.querySelector('.qd-tela-q').innerHTML = Palco.svg(est.q[i]);
        if (livro) tela.querySelector('.qd-tela-tx').textContent = est.q[i].tx || '';
        tela.querySelector('.qd-tela-n').textContent = (i + 1) + ' / ' + est.n;
        tela.querySelector('[data-ir="-1"]').disabled = i === 0;
        tela.querySelector('[data-ir="1"]').textContent = i === est.n - 1 ? '✓ ' + T('Fim') : T('Próximo') + ' ▶';
      };
      const tecla = (e) => { if (e.key === 'Escape') fechar(); else if (e.key === 'ArrowRight' || e.key === ' ') ir(1); else if (e.key === 'ArrowLeft') ir(-1); };
      const ir = (d) => { if (i + d >= est.n) { fechar(); return; } i = Math.max(0, i + d); mostrar(); c.som('toque'); };
      fechar = () => { document.removeEventListener('keydown', tecla); tela.remove(); fechar = null; };
      tela.addEventListener('click', (e) => { const b = e.target.closest('[data-ir]'); if (b) ir(+b.dataset.ir); else if (e.target.closest('[data-fechar]')) fechar(); });
      document.addEventListener('keydown', tecla);
      document.body.appendChild(tela); mostrar(); tela.querySelector('[data-ir="1"]').focus();
      feito();
    }
    el.addEventListener('click', (e) => {
      const g = e.target.closest('[data-grupo]'); if (g) { est.g = g.dataset.grupo; guardar(); paleta(); return; }
      const p = e.target.closest('[data-peca]'); if (p) { ed.por(p.dataset.peca); c.som('toque'); return; }
      const b = e.target.closest('[data-balao]'); if (b) { ed.por('balao', { k: b.dataset.balao, t: '' }); c.som('toque'); texto.value = ''; texto.focus(); return; }
      const k = e.target.closest('[data-tipo]'); if (k) { ed.tipo(k.dataset.tipo); bal.querySelectorAll('[data-tipo]').forEach((x) => x.setAttribute('aria-pressed', x === k)); return; }
      const f = e.target.closest('[data-fundo]'); if (f) { ed.fundo(f.dataset.fundo); fundos(); c.som('toque'); return; }
      const q = e.target.closest('[data-q]'); if (q) { abrirQuadro(+q.dataset.q); return; }
      const md = e.target.closest('[data-modo]'); if (md) { if ((md.dataset.modo === 'l') !== livro) { c.guarda.por('quadrinhos-modo', md.dataset.modo); iniciar(el, c); } return; }
      const n = e.target.closest('#qd-n [data-n]');
      if (n) { est.n = +n.dataset.n; if (est.a >= est.n) abrirQuadro(est.n - 1); else { guardar(); quadros(); } return; }
      const a = e.target.closest('[data-acao]'); if (a) { if (ed.acao(a.dataset.acao) && a.dataset.acao === 'desfazer') fundos(); return; }
      if (e.target.closest('#qd-limpar')) { if (ed.cena.p.length && confirm(T(livro ? 'Tirar todas as figuras e balões desta página?' : 'Tirar todas as figuras e balões deste quadro?'))) ed.acao('limpar'); return; }
      if (e.target.closest('#qd-apresentar')) { apresentar(); return; }
      if (livro && e.target.closest('#qd-salvar')) { const r = paginas().imagem(); Palco.png(r.svg(r.W * 2, r.H * 2), r.W * 2, r.H * 2, 'livro-biblia-em-desenhos.png'); feito(); return; }
      if (livro && e.target.closest('#qd-imprimir')) { if (Palco.imprimir(paginas().imprimir(), est.tit || T('Livro ilustrado'), false)) feito(); return; }
      if (e.target.closest('#qd-salvar')) { const r = folha(); Palco.png(r.svg(r.W * 2, r.H * 2), r.W * 2, r.H * 2, 'quadrinhos-biblia-em-desenhos.png'); feito(); return; }
      if (e.target.closest('#qd-imprimir')) { const r = folha(); if (Palco.imprimir(r.svg(), est.tit || T('Estúdio de quadrinhos'), true)) feito(); }
    });
    texto.addEventListener('input', () => ed.texto(texto.value));
    if (livro) { $('#qd-pg').value = est.q[est.a].tx || ''; $('#qd-pg').addEventListener('input', (e) => { est.q[est.a].tx = e.target.value; guardar(); }); }
    $('#qd-tit').value = est.tit;
    $('#qd-tit').addEventListener('input', (e) => { est.tit = e.target.value; guardar(); });
    $('#qd-hist').addEventListener('change', (e) => historia(e.target.value));
    paleta(); fundos(); quadros();
  }
  return { iniciar, parar() { if (fechar) fechar(); ed = null; } };
})());
