/* Galeria das cenas de um jogo (só para o servidor local; não é carregada pelo site).
   Abre todos os desenhos de um jogo feito com o Painel lado a lado, sem precisar jogar.
   Uso no console de http://localhost:8765/atividades:
     await BD.script('ferramentas/teste/galeria.js'); await Galeria.abrir('debora');
   Galeria.abrir(id, nivel) aceita nivel 0, 1 ou 2. Galeria.fechar() tira da tela. */
var Galeria = (function () {
  var BASE = ['css/jogos.css', 'js/desenhos.js', 'js/livros.js', 'js/nucleo/jogos.js', 'js/nucleo/painel.js', 'js/nucleo/cena-busca.js', 'js/nucleo/mundo.js', 'js/nucleo/arcade.js', 'js/nucleo/construir.js', 'js/nucleo/epoca.js', 'js/nucleo/reinos.js'];
  function fechar() { document.querySelectorAll('.galeria-teste').forEach(function (e) { e.remove(); }); }

  async function abrir(id, nivel) {
    const ficha = (window.CATALOGO || []).find(function (j) { return j.id === id; });
    for (const f of BASE.concat((ficha && ficha.motores) || [])) await BD.script(f);
    const antes = Jogos.registrar, artes = [];
    let def = null;
    Jogos.registrar = function (i, d) { if (i === id) def = d; else antes(i, d); };
    await BD.script('js/jogos/' + id + '.js');
    Jogos.registrar = antes;
    if (!def) throw new Error('Recarregue a página: o jogo ' + id + ' já tinha sido aberto.');
    /* troca as telas por versões que só guardam o desenho */
    const P = Object.assign({}, Painel), B = Busca.criar, progresso = window.Progresso;
    const guarda = function (el, o) { artes.push([o.sub || o.titulo || '', o.arte]); return Promise.resolve(0); };
    Object.assign(Painel, {
      conversa: guarda, escolha: guarda, montar: guarda, ligar: guarda,
      tocar: function (el, o) {
        const junta = function (n) { const d = o.desenho(n, Array.from({ length: n }, function (_, i) { return i; })); return d.fundo + (n < o.total ? d.alvos.map(function (a) { return a.svg; }).join('') : '') + (d.frente || ''); };
        [0, Math.floor(o.total / 2), o.total].forEach(function (n) { artes.push([o.sub + ' (' + n + ')', junta(n)]); });
        return Promise.resolve(0);
      }
    });
    Busca.criar = function (el, o) { artes.push([o.titulo, o.cena + (o.cena2 ? '' : (o.alvos || []).map(function (a) { return a.svg || ''; }).join('')) + (o.frente || '')]); setTimeout(function () { o.aoFim({ erros: 0 }); }, 0); return { parar: function () { } }; };
    /* motores de mapa, de pegar e de construir: guardam o desenho e passam adiante sozinhos */
    const M = Mundo.criar, A = Arcade.criar, C = Construir.criar;
    Construir.criar = function (el, o) {
      const est = { erros: 0, postas: o.pecas.length, total: o.pecas.length };
      artes.push([(o.titulo || 'Construir') + ' (vazio)', o.cena || ''], [(o.titulo || 'Construir') + ' (pronto)', (o.cena || '') + o.pecas.map(function (p) { return p.svg; }).join('')]);
      setTimeout(function () { o.aoFim(est); }, 0); return { estado: est, parar: function () { } };
    };
    Arcade.criar = function (el, o) {
      const est = { pontos: 999, pegos: 999, errados: 0, vidas: 3 }; let itens = '';
      for (let i = 0; i < 14; i++) { const n = o.nasce(i * 3, { pontos: 0, pegos: 0, errados: 0, vidas: 3 }); if (n) itens += '<g transform="translate(' + (24 + i * 21) + ' ' + (n.vx && !n.vy ? n.y : 40 + (i % 4) * 26) + ')">' + n.svg + '</g>'; }
      artes.push([o.rotulo || 'Arcade', (o.fundo || '') + itens + (o.jogador.topo || '') + o.jogador.svg]);
      setTimeout(function () { o.aoFim(est); }, 0); return { estado: est, parar: function () { }, mostrar: function () { } };
    };
    Mundo.criar = function (el, o) {
      const objs = {}, k = 320 / o.largura; let vivo = true, voltas = 0;
      const poe = function (ob) { return '<g transform="translate(' + ob.x + ' ' + ob.y + ')">' + ob.svg + '</g>'; };
      artes.push([(o.rotulo || 'Mapa') + ' (mapa)', '<g transform="scale(' + k + ')">' + o.fundo + (o.objetos || []).map(poe).join('') + poe(o.jogador) + '</g>']);
      artes.push([(o.rotulo || 'Mapa') + ' (na tela)', '<g transform="translate(' + (160 - o.jogador.x) + ' ' + (130 - o.jogador.y) + ')">' + o.fundo + (o.objetos || []).map(poe).join('') + poe(o.jogador) + '</g>']);
      (o.objetos || []).forEach(function (b) { objs[b.id] = b; });
      const m = { jogador: { x: o.jogador.x, y: o.jogador.y }, parar: function () { vivo = false; }, tirar: function (i) { delete objs[i]; }, por: function (b) { objs[b.id] = b; }, seguir: function () { }, vestir: function () { }, pausar: function () { },
        entrar: function () { return Promise.resolve(); }, painel: function (fn) { return Promise.resolve(fn(document.createElement('div'))); } };
      setTimeout(function anda() {
        if (!vivo || ++voltas > 300) return;
        const a = o.alvo && o.alvo();
        const ob = a && Object.values(objs).filter(function (b) { return b.raio !== -1 && b.raio !== 0; }).sort(function (p, q) { return Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y); })[0];
        if (ob) { m.jogador.x = ob.x; m.jogador.y = ob.y; o.perto(ob); }
        setTimeout(anda, 12);
      }, 12);
      return m;
    };
    /* sem animação longa: a marcha de Jericó passa depressa */
    const calmo = window.Interacao && Interacao.calmo; if (calmo) Interacao.calmo = function () { return true; };
    window.Progresso = null;
    const problema = await new Promise(function (ok) {
      const c = { T: BD.T, esc: BD.esc, D: window.D, voz: null, nivel: function () { return nivel === undefined ? 2 : nivel; }, vivo: function () { return true; }, biblia: function () { return ''; }, som: function () { }, embaralhar: BD.embaralhar, guarda: BD.guarda,
        final: function (o) { artes.push(['Final', o.arte]); ok(''); } };
      window.addEventListener('unhandledrejection', function (e) { ok(String(e.reason && e.reason.message || e.reason)); }, { once: true });
      setTimeout(function () { ok('parou no meio'); }, 24000);
      const casa = document.createElement('section'), dentro = document.createElement('div');
      casa.className = 'galeria-teste'; casa.style.cssText = 'position:fixed;inset:0;opacity:0;pointer-events:none'; casa.appendChild(dentro); document.body.appendChild(casa);
      let visto = null;
      const olho = setInterval(function () {
        if (!casa.isConnected) return clearInterval(olho);
        /* telas próprias do jogo (como a funda de Davi): fotografa e joga */
        const s = dentro.querySelector('svg[viewBox]'); if (s && s !== visto) { visto = s; artes.push(['tela própria', s.innerHTML]); }
        if (window.Jogador && Jogador.proprias) Jogador.proprias(dentro); const ok = dentro.querySelector('[data-ok]'); if (ok) ok.click();
      }, 30);
      def.iniciar(dentro, c);
    });
    Object.assign(Painel, P); Busca.criar = B; Mundo.criar = M; Arcade.criar = A; Construir.criar = C; window.Progresso = progresso; if (calmo) Interacao.calmo = calmo;
    fechar();
    const div = document.createElement('div');
    div.className = 'galeria-teste';
    div.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#fff;color:#000;overflow:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;font-size:11px;align-content:start';
    div.innerHTML = artes.map(function (a) { return '<div>' + BD.esc(a[0]) + D.cena(a[1], '') + '</div>'; }).join('');
    document.body.appendChild(div);
    return { cenas: artes.length, problema: problema };
  }
  return { abrir: abrir, fechar: fechar };
})();
