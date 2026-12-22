/* Galeria das cenas de um jogo (só para o servidor local; não é carregada pelo site).
   Abre todos os desenhos de um jogo feito com o Painel lado a lado, sem precisar jogar.
   Uso no console de http://localhost:8765/atividades:
     await BD.script('ferramentas/teste/galeria.js'); await Galeria.abrir('debora');
   Galeria.abrir(id, nivel) aceita nivel 0, 1 ou 2. Galeria.fechar() tira da tela. */
var Galeria = (function () {
  var BASE = ['css/jogos.css', 'js/desenhos.js', 'js/livros.js', 'js/nucleo/jogos.js', 'js/nucleo/painel.js', 'js/nucleo/cena-busca.js'];
  function fechar() { document.querySelectorAll('.galeria-teste').forEach(function (e) { e.remove(); }); }

  async function abrir(id, nivel) {
    for (const f of BASE) await BD.script(f);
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
    Busca.criar = function (el, o) { artes.push([o.titulo, o.cena]); setTimeout(function () { o.aoFim({ erros: 0 }); }, 0); return { parar: function () { } }; };
    window.Progresso = null;
    const problema = await new Promise(function (ok) {
      const c = { T: BD.T, esc: BD.esc, D: window.D, voz: null, nivel: function () { return nivel === undefined ? 2 : nivel; }, vivo: function () { return true; }, biblia: function () { return ''; }, som: function () { }, embaralhar: BD.embaralhar, guarda: BD.guarda,
        final: function (o) { artes.push(['Final', o.arte]); ok(''); } };
      window.addEventListener('unhandledrejection', function (e) { ok(String(e.reason && e.reason.message || e.reason)); }, { once: true });
      setTimeout(function () { ok('parou no meio'); }, 6000);
      def.iniciar(document.createElement('div'), c);
    });
    Object.assign(Painel, P); Busca.criar = B; window.Progresso = progresso;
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
