/* Núcleo: o explorador da Grande Jornada Bíblica (D03).
   A criança monta o personagem com os desenhos do site. Não tem foto nem nome:
   guarda só as escolhas (cores e peças), dentro do progresso (bd-progresso), neste aparelho. */
var Explorador = (function () {
  var T = BD.T, esc = BD.esc;
  /* roupas e tecidos da época: lã e linho em cores de terra, e alguns tingidos */
  var PELES = ['#f2c9a2', '#e8b48a', '#c98d62', '#a06b45', '#7a4a2e', '#55331f'];
  var CABELOS = ['#2a1a10', '#4a2c17', '#7a4a24', '#a0522d'];
  var ROUPAS = ['#d9c6a0', '#c9b48a', '#8a6a4a', '#6c8fb3', '#5e7a6a', '#b5563a', '#7f6bb0', '#fbfbf5'];
  var FAIXAS = ['#c94f4f', '#ffc83a', '#3a7a5a', '#3a5a9a', '#8a5a32', '#fbfbf5'];
  var TECIDOS = ['#fbfbf5', '#e9dcc0', '#9fc7e0', '#c98a8a', '#8aa67a', '#b9a0d0'];
  var PADRAO = { t: 'menino', k: 1, h: 1, c: 0, b: 0, cab: 'cabelo', v: 0, item: 'cajado' };
  var LIMITES = { k: PELES.length, h: CABELOS.length, c: ROUPAS.length, b: FAIXAS.length, v: TECIDOS.length };
  var VALORES = { t: ['menino', 'menina'], cab: ['cabelo', 'veu', 'turbante'], item: ['nada', 'cajado', 'bolsa'] };

  /* confere o que veio guardado (ou de uma cópia trazida de outro aparelho) */
  function limpar(o) {
    var e = Object.assign({}, PADRAO);
    if (!o || typeof o !== 'object') return e;
    Object.keys(LIMITES).forEach(function (k) { var n = +o[k]; if (n >= 0 && n < LIMITES[k] && n === Math.floor(n)) e[k] = n; });
    Object.keys(VALORES).forEach(function (k) { if (VALORES[k].indexOf(o[k]) >= 0) e[k] = o[k]; });
    return e;
  }
  function guardado() { var d = window.Progresso && Progresso.dados(); return d && d.explorador ? limpar(d.explorador) : null; }
  function ler() { return guardado() || limpar(null); }

  /* as escolhas viram as opções do desenho de pessoa (D.P) */
  function opcoes(e, extra) {
    var o = { c: ROUPAS[e.c], b: FAIXAS[e.b], k: PELES[e.k], h: CABELOS[e.h], m: e.t === 'menina' ? 1 : 0, s: .92, a: e.item === 'cajado' ? 'cajado' : 'baixo' };
    if (e.cab === 'veu') o.v = TECIDOS[e.v];
    if (e.cab === 'turbante') o.u = TECIDOS[e.v];
    if (e.item === 'bolsa') o.g = '#a0703f';
    return Object.assign(o, extra || {});
  }
  function desenho(e, x, y, extra) { return D.P(x || 0, y || 0, opcoes(e || ler(), extra)); }
  /* figura pronta, com um chão de areia (fundo: false tira o chão) */
  function svg(e, o) {
    o = o || {};
    var chao = o.fundo === false ? '' : '<ellipse cx="0" cy="2" rx="27" ry="6" fill="#e8cf98" stroke="#22303c" stroke-width="2"/>';
    return '<svg class="ex-svg" viewBox="-30 -68 60 74"' + (o.rotulo ? ' role="img" aria-label="' + esc(o.rotulo) + '"' : ' aria-hidden="true"') + '>' + chao + desenho(e) + '</svg>';
  }

  /* ---------- editor (usado em Meu progresso e na Jornada) ---------- */
  function editor(el, aoTerminar) {
    var e = ler(), novo = !guardado();
    var cores = function (k, lista, nome) {
      return '<div class="ex-cores" role="group" aria-label="' + esc(T(nome)) + '">' + lista.map(function (c, i) {
        return '<button type="button" class="ex-cor" data-k="' + k + '" data-v="' + i + '" style="--c:' + c + '" aria-pressed="' + (e[k] === i) + '"><span class="sr">' + esc(T('Cor {n}', { n: i + 1 })) + '</span></button>';
      }).join('') + '</div>';
    };
    var chips = function (k, lista) {
      return '<div class="ex-chips">' + lista.map(function (x) {
        return '<button type="button" class="chip" data-k="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (e[k] === x[0]) + '">' + x[2] + ' ' + esc(T(x[1])) + '</button>';
      }).join('') + '</div>';
    };
    function grupo(tit, conteudo) { return '<div class="ex-grupo"><b>' + esc(T(tit)) + '</b>' + conteudo + '</div>'; }
    function montar() {
      el.innerHTML =
        '<div class="ex-editor">' +
        '<div class="ex-previa" aria-live="polite">' + svg(e, { rotulo: T('Como o seu explorador está ficando') }) + '</div>' +
        '<div class="ex-opcoes">' +
        grupo('Explorador ou exploradora', chips('t', [['menino', 'Menino', '👦'], ['menina', 'Menina', '👧']])) +
        grupo('Cor da pele', cores('k', PELES, 'Cor da pele')) +
        grupo('Na cabeça', chips('cab', [['cabelo', 'Só o cabelo', '💇'], ['veu', 'Véu', '🧕'], ['turbante', 'Turbante', '👳']])) +
        (e.cab === 'cabelo' ? grupo('Cor do cabelo', cores('h', CABELOS, 'Cor do cabelo')) : grupo('Cor do tecido', cores('v', TECIDOS, 'Cor do tecido'))) +
        grupo('Túnica', cores('c', ROUPAS, 'Túnica')) +
        grupo('Faixa na cintura', cores('b', FAIXAS, 'Faixa na cintura')) +
        grupo('Para a viagem', chips('item', [['cajado', 'Cajado', '🦯'], ['bolsa', 'Bolsa de viagem', '👜'], ['nada', 'Mãos livres', '🙌']])) +
        '<p class="pequeno">' + esc(T('Sem foto e sem nome: o explorador fica só neste aparelho.')) + '</p>' +
        '<div class="btns"><button class="btn azul" type="button" data-ex="pronto">' + esc(T(novo ? 'Pronto, vamos!' : 'Guardar')) + '</button>' +
        '<button class="btn clara" type="button" data-ex="sortear">🎲 ' + esc(T('Surpresa')) + '</button>' +
        (novo ? '' : '<button class="btn clara" type="button" data-ex="cancelar">' + esc(T('Cancelar')) + '</button>') + '</div>' +
        '</div></div>';
    }
    montar();
    el.onclick = function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.dataset.k) {
        var k = b.dataset.k; e[k] = LIMITES[k] ? +b.dataset.v : b.dataset.v;
        if (k === 'cab' || k === 't') { montar(); var f = el.querySelector('[data-k="' + k + '"][aria-pressed=true]'); if (f) f.focus(); return; }
        el.querySelectorAll('[data-k="' + k + '"]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        el.querySelector('.ex-previa').innerHTML = svg(e, { rotulo: T('Como o seu explorador está ficando') });
        return;
      }
      var a = b.dataset.ex;
      if (a === 'sortear') {
        var r = function (n) { return Math.floor(Math.random() * n); };
        Object.keys(LIMITES).forEach(function (k) { e[k] = r(LIMITES[k]); });
        Object.keys(VALORES).forEach(function (k) { e[k] = VALORES[k][r(VALORES[k].length)]; });
        montar(); el.querySelector('[data-ex="sortear"]').focus(); return;
      }
      if (a === 'pronto') { salvar(e); el.onclick = null; if (aoTerminar) aoTerminar(true); }
      if (a === 'cancelar') { el.onclick = null; if (aoTerminar) aoTerminar(false); }
    };
  }
  function salvar(e) {
    if (!window.Progresso) return;
    Progresso.dados().explorador = limpar(e);
    Progresso.marcar('explorador'); /* conquista "Pronto para a jornada" (e grava) */
    BD.guarda.por('progresso', Progresso.dados());
    try { window.dispatchEvent(new CustomEvent('progresso')); } catch (x) { }
  }

  return { ler: ler, tem: function () { return !!guardado(); }, desenho: desenho, svg: svg, opcoes: opcoes, editor: editor, salvar: salvar };
})();
