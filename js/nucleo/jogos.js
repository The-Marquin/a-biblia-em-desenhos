/* Núcleo: registro dos jogos novos (um arquivo por jogo em js/jogos/<id>.js).
   O jogo chama Jogos.registrar('id', { iniciar(el, ctx), parar() }); a vitrine chama Jogos.abrir quando
   a pessoa entra em atividades#id e Jogos.parar quando sai. Padrão em docs/GAME_ENGINE.md. */
var Jogos = (function () {
  var defs = {}, ativo = null;
  var T = BD.T, esc = BD.esc;
  var VOZ = window.Interacao;

  /* livro → índice, para o botão "ler na Bíblia" (js/livros.js) */
  var NOMES = null;
  function nomes() {
    if (NOMES || !window.LIVROS) return NOMES || {};
    NOMES = {};
    LIVROS.forEach(function (l, i) { NOMES[l.ptN || l[0]] = i; });
    return NOMES;
  }
  function biblia(ref) {
    var m = String((window.I18N && I18N.numero ? I18N.numero(ref) : ref) || '').match(/^(.+?)\s+(\d+)(?::(\d+))?/), n = nomes();
    if (!m || n[m[1]] === undefined) return '';
    var r = window.I18N && I18N.ref ? I18N.ref(ref) : ref;
    return '<button class="chip" type="button" data-biblia="' + n[m[1]] + ',' + m[2] + ',' + (m[3] || 0) + '">' + esc(r) + ' · ' + esc(T('ler na Bíblia')) + '</button>';
  }
  function som(n) { try { if (VOZ && VOZ.som[n]) VOZ.som[n](); } catch (e) { } }

  function ctx(id, el) {
    var c = {
      id: id, el: el, T: T, esc: esc, D: window.D, som: som, voz: VOZ, biblia: biblia,
      embaralhar: BD.embaralhar, guarda: BD.guarda,
      sortear: function (a, n) { return BD.embaralhar(a).slice(0, n); },
      idade: function () { return VOZ ? VOZ.idade() : ''; },
      /* fácil para os pequenos, normal para crianças, desafio para jovens e adultos */
      nivel: function () { var i = c.idade(); return i === 'pequenos' ? 0 : i === 'todos' ? 2 : 1; },
      ref: function (r) { return window.I18N && I18N.ref ? I18N.ref(r) : r; },
      /* termina a partida: grava estrelas e mostra a tela final padrão */
      final: function (o) { if (window.Painel) Painel.final(el, Object.assign({ id: id }, o)); },
      vivo: function () { return ativo && ativo.el === el && ativo.vez === vez; }
    };
    var vez = ++contador;
    return c;
  }
  var contador = 0;

  function registrar(id, def) { defs[id] = def; }
  function abrir(id, el) {
    var d = defs[id]; if (!d || !el) return;
    parar();
    var c = ctx(id, el);
    ativo = { id: id, d: d, el: el, vez: contador };
    try { d.iniciar(el, c); } catch (e) { el.innerHTML = '<p>' + esc(T('Não deu para abrir esta atividade. Confira a internet e tente de novo.')) + '</p>'; throw e; }
  }
  function parar() {
    if (!ativo) return;
    var a = ativo; ativo = null;
    try { if (a.d.parar) a.d.parar(); } catch (e) { }
    if (VOZ && VOZ.parar) VOZ.parar();
  }
  return { registrar: registrar, abrir: abrir, parar: parar, existe: function (id) { return !!defs[id]; }, biblia: biblia };
})();
