/* Robô que joga uma aventura feita com o Painel até o fim (só para o servidor local; o site não carrega).
   Em cada tela procura quebras, texto cortado, falta de tradução e pouco contraste (com o revisao.js).
   Uso no console de http://localhost:8765/atividades, com o jogo já aberto (#babel):
     await BD.script('ferramentas/teste/revisao.js'); await BD.script('ferramentas/teste/jogador.js'); await Jogador.jogar('babel')
   Jogador.jogar('babel', true) erra uma vez em cada tela antes de acertar, para conferir também os avisos de erro. */
var Jogador = (function () {
  const dorme = (ms) => new Promise((r) => setTimeout(r, ms));
  const vis = (s) => [...document.querySelectorAll(s)].filter((e) => e.offsetParent || e.getClientRects().length);
  /* ---------- jogos com motor: mapa, pegar, construir e procurar ---------- */
  let motor = null;
  async function motores() {
    for (const f of ['js/nucleo/mundo.js', 'js/nucleo/arcade.js', 'js/nucleo/construir.js', 'js/nucleo/cena-busca.js']) await BD.script(f);
    [['Mundo', window.Mundo], ['Arcade', window.Arcade], ['Construir', window.Construir], ['Busca', window.Busca]].forEach(([nome, M]) => {
      if (M.espiado) return; M.espiado = true;
      const criar = M.criar;
      M.criar = function (el, o) {
        const m = { nome, el, o, itens: [], visto: false };
        if (nome === 'Arcade') { const nasce = o.nasce; o = Object.assign({}, o, { nasce: (t, e) => { const n = nasce(t, e); if (n) m.itens.push(n); return n; } }); }
        motor = m; m.r = criar(el, o); return m.r;
      };
    });
  }
  /* caminho a pé no mapa, só por onde o jogo deixa andar (passos de 8) */
  function caminho(o, de, ate) {
    const P = 8, W = Math.ceil(o.largura / P), H = Math.ceil(o.altura / P), livre = o.bloqueado ? (x, y) => !o.bloqueado(x, y) : () => true;
    const id = (x, y) => y * W + x, ini = [Math.round(de.x / P), Math.round(de.y / P)], veio = new Map([[id(ini[0], ini[1]), -1]]), fila = [ini];
    for (let q = 0; q < fila.length; q++) {
      const [x, y] = fila[q];
      if (Math.hypot(x * P - ate.x, y * P - ate.y) < 14) { const c = []; let k = id(x, y); while (k !== -1) { c.unshift({ x: k % W * P, y: Math.floor(k / W) * P }); k = veio.get(k); } return c; }
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + a, ny = y + b;
        if (nx < 1 || ny < 2 || nx >= W - 1 || ny >= H || veio.has(id(nx, ny)) || !livre(nx * P, ny * P)) continue;
        veio.set(id(nx, ny), id(x, y)); fila.push([nx, ny]);
      }
    }
    return null;
  }
  const toque = (svg, x, y, tipo) => { const m = svg.getScreenCTM(), p = svg.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(m); svg.dispatchEvent(new PointerEvent(tipo, { bubbles: true, clientX: q.x, clientY: q.y, pointerType: 'mouse', pointerId: 1 })); };
  async function jogaMotor(achados, id) {
    const m = motor, { o, el } = m;
    if (!m || !el.isConnected) return false;
    if (m.nome === 'Mundo') {
      const caixa = el.querySelector('.mu-painel'); if (!caixa || !caixa.hidden) return false;
      const a = o.alvo && o.alvo(); if (!a) return false;
      const c = caminho(o, m.r.jogador, a);
      if (!c) { if (!m.preso) achados.push({ tipo: 'sem caminho no mapa', onde: o.rotulo, de: Math.round(m.r.jogador.x) + ',' + Math.round(m.r.jogador.y), ate: Math.round(a.x) + ',' + Math.round(a.y) }); m.preso = true; return false; }
      for (const p of c) { if (!el.isConnected || !caixa.hidden) return true; m.r.jogador.x = p.x; m.r.jogador.y = p.y; await new Promise((r) => requestAnimationFrame(r)); }
      m.parado = c.length < 2 ? (m.parado || 0) + 1 : 0;
      if (m.parado > 8) { m.r.jogador.x = c[0].x + (m.parado % 2 ? 40 : -40); if (o.bloqueado && o.bloqueado(m.r.jogador.x, m.r.jogador.y)) m.r.jogador.x = c[0].x; }
      await dorme(60); return true;
    }
    if (m.nome === 'Construir') {
      const b = [...el.querySelectorAll('.cs-peca')].sort((x, y) => x.dataset.i - y.dataset.i)[0]; if (!b) return false;
      b.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); await dorme(80); return true;
    }
    if (m.nome === 'Busca') {
      const i = m.r.estado.achados; if (i >= o.alvos.length) return false;
      const svg = el.querySelector('svg'); m.k = ((m.k === undefined ? -1 : m.k) + 1) % o.alvos.length; const a = o.alvos[m.k];
      toque(svg, a.x, a.y, 'pointerdown'); toque(svg, a.x, a.y, 'pointerup'); toque(svg, a.x, a.y, 'click'); await dorme(60); return true;
    }
    if (m.nome === 'Arcade') {
      if (m.r.estado.acabou) return false;
      const svg = el.querySelector('.ar-svg'), jg = o.jogador, bons = m.itens.filter((n) => n.g && n.g.isConnected && n.bom !== false && n.x > 0 && n.x < 320);
      const v = jg.cima != null, py = jg.y || 170, a = bons.sort((x, y) => v ? Math.abs(x.x - 160) - Math.abs(y.x - 160) : Math.abs(py - x.y) - Math.abs(py - y.y))[0];
      if (a) toque(svg, a.x, a.y, 'pointermove');
      await dorme(30); return true;
    }
    return false;
  }
  /* telas próprias de cada jogo */
  let toques = 0;
  function proprias(raiz) {
    const s = raiz.querySelector('.dv-svg');
    if (s) { const p = s.querySelector('.dv-pedra'), a = Math.atan2(p.getAttribute('cy') - 110, p.getAttribute('cx') - 92) * 180 / Math.PI; if (Math.abs(a + 40) < 14) raiz.querySelector('.dv-soltar').click(); return true; }
    /* pessoas, estrelas e portões em que se toca (Abraão, Gideão, ressurreição, Pedro e o anjo) */
    const t = vis('svg [role="button"][tabindex="0"]:not(.feito):not(.ok)');
    if (t.length) { toques++; t[toques % t.length].dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; }
    /* a marcha em Jericó: rodear a cidade, voltar ao acampamento e, só depois, gritar */
    const b = vis('.jr-bts button:not(:disabled)')[0];
    if (b) { b.click(); return true; }
    return !!vis('.jr-bts button, .ab-svg').length;
  }

  async function jogar(id, errar) {
    await motores(); motor = null;
    const achados = [], lingua = window.I18N ? I18N.lingua() : 'pt';
    let certa = 0, telas = 0, erros = 0, errou = '';
    const original = Painel.escolha;
    Painel.escolha = function (el, o) { certa = o.certa; return original(el, o); };
    vis('[data-de-novo]').forEach((b) => b.click());
    /* recomeça, para a troca acima valer desde a primeira tela */
    location.hash = ''; await dorme(400); location.hash = id; await dorme(900);
    const olha = (nome) => { telas++; Revisao.olhar(document.body, innerWidth, lingua, achados, id, nome); };
    let ultima = '';
    const inicio = performance.now(); let parado = 0;
    while (parado < 60 && performance.now() - inicio < 100000) {
      const p = vis('.painel-jogo').pop();
      if (!p || motor && motor.el.isConnected && motor.el.contains(p) === false && !p.querySelector('[data-seguir], [data-ok]') && !p.matches('.jg-final, .jg-escolha, .jg-montar, .jg-ligar') && !p.querySelector('.pt-alvo')) {
        const tela = document.querySelector('.mu, .ar, .cs, .bs, .dv-funda, .ab, .jr');
        if (tela && tela !== ultima) { ultima = tela; olha('motor ' + telas); }
        if (motor && await jogaMotor(achados, id)) { parado = 0; continue; }
        if (proprias(document)) { parado = 0; await dorme(vis('.dv-svg').length ? 8 : 120); continue; }
        parado++; await dorme(150); continue;
      }
      parado++;
      if (p.classList.contains('jg-final')) { olha('final'); break; }
      const t = (p.querySelector('h3') || {}).textContent + p.className;
      if (t !== ultima) { ultima = t; olha(telas); parado = 0; }
      const alvo = p.querySelector('.pt-alvo'), seguir = p.querySelector('[data-seguir]'), ok = p.querySelector('[data-ok]');
      if (seguir) seguir.click(); else if (ok) { olha('fim ' + telas); ok.click(); }
      else if (alvo) alvo.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      else if (errar && errou !== t && p.matches('.jg-escolha, .jg-montar, .jg-ligar')) {
        errou = t; erros++;
        if (p.matches('.jg-escolha')) [...p.querySelectorAll('[data-i]')].find((b) => +b.dataset.i !== certa).click();
        else if (p.matches('.jg-montar')) [...p.querySelectorAll('.jg-peca')].sort((a, c) => c.dataset.i - a.dataset.i)[0].click();
        else { p.querySelector('[data-e="0"]').click(); p.querySelector('[data-d="1"]').click(); }
        await dorme(60); if (!p.querySelector('.errado')) achados.push({ tipo: 'erro sem aviso', onde: t }); olha('erro ' + telas); await dorme(560);
      }
      else if (p.classList.contains('jg-escolha')) { const b = p.querySelector('[data-i="' + certa + '"]'); b.click(); await dorme(60); olha('explica ' + telas); }
      else if (p.classList.contains('jg-montar')) { const b = [...p.querySelectorAll('.jg-peca')].sort((a, c) => a.dataset.i - c.dataset.i)[0]; if (b) b.click(); }
      else if (p.classList.contains('jg-ligar')) { const e = p.querySelector('[data-e]:not(:disabled)'); if (e) { e.click(); p.querySelector('[data-d="' + e.dataset.e + '"]').click(); } }
      else if (!p.classList.contains('jg-conversa')) proprias(p);
      await dorme(p.classList.contains('jg-montar') ? 220 : 60);
    }
    Painel.escolha = original;
    const fim = vis('.jg-final')[0];
    return { id, lingua, largura: innerWidth, telas, erros, terminou: !!fim, estrelas: fim ? fim.querySelectorAll('.estrelas .on').length : 0, historia: fim ? (fim.querySelector('a[href*="#cena-"]') || {}).textContent : '', sobra: document.documentElement.scrollWidth - innerWidth, achados: achados.slice(0, 12) };
  }
  return { jogar, proprias };
})();
