/* Aulas de domingo para professores. Todo domingo chega uma aula nova, sem servidor: a data escolhe a cena
   da história (a mesma da mini EBD da página inicial, para a turma e a família seguirem juntas).
   Aula 1 = domingo, 4 de janeiro de 2026. No topo fica a aula deste domingo; no fim da página, as aulas
   anteriores, da mais recente até a Aula 1 (abrem ao tocar, e só então o desenho é feito). */
(function () {
  var T = window.I18N ? I18N.t : function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (m, n) { return v[n]; }) : s; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  if (window.I18N) I18N.dados();
  var dom = document.getElementById('domingos'), ant = document.getElementById('aulas');
  if (!dom || !ant || !window.PARTES) return;
  var html = window.I18N ? I18N.html() : 'pt-BR';

  var CENAS = [];
  PARTES.forEach(function (p, k) { p.cenas.forEach(function (c) { CENAS.push({ c: c, p: p, k: k }); }); });
  var JOGOS = [['aventura', 'Aventura no tempo de Jesus'], ['quiz', 'Quiz'], ['ordem', 'Ordem da história'], ['davi', 'Davi e o gigante'], ['memoria', 'Memória'],
    ['missao-noe', 'A missão de Noé'], ['quem', 'Quem sou eu?'], ['jonas', 'A aventura de Jonas'], ['montar', 'Monte o versículo'], ['pesca', 'Pesca milagrosa'],
    ['caca', 'Caça-palavras'], ['paes-peixes', 'Cinco pães e dois peixes'], ['detetive', 'Detetive bíblico'], ['armadura', 'Armadura de Deus'], ['frutos', 'Frutos do Espírito']];
  var INICIO = Date.UTC(2026, 0, 4);
  var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  var domingo = new Date(hoje); domingo.setDate(hoje.getDate() + (7 - hoje.getDay()) % 7);   /* o domingo desta semana */
  var semanaDe = function (d) { return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - INICIO) / 6048e5); };
  var diaDa = function (sem) { var d = new Date(INICIO + sem * 6048e5); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); };
  var quando = function (d) { return d.toLocaleDateString(html, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); };
  var mod = function (a, n) { return ((a % n) + n) % n; };
  var atual = semanaDe(domingo);

  function dados(sem) {
    var x = CENAS[mod(sem, CENAS.length)];
    return { x: x, c: x.c, n: sem + 1, dia: diaDa(sem), id: 'aula-' + (sem + 1), jogo: JOGOS[mod(sem, JOGOS.length)],
      aula: (window.AULAS || []).filter(function (a) { return a[0] === x.k; })[0] };
  }
  function corpo(a) {
    var c = a.c;
    return '<div class="aula-arte">' + D.cena(c.s, c.t) + '</div>' +
      '<p><b>' + esc(T('Texto bíblico')) + ':</b> <a href="./?ref=' + encodeURIComponent(c.r) + '#ler-a-biblia">' + esc(c.r) + '</a> · ' + esc(T(a.x.p.n)) + '</p>' +
      '<p><b>' + esc(T('Versículo para decorar')) + ':</b> “' + esc(c.v) + '” <a href="./?ref=' + encodeURIComponent(c.vr) + '#ler-a-biblia">' + esc(c.vr) + '</a></p>' +
      '<ol class="aula-roteiro">' +
      '<li><b>' + esc(T('Acolhida')) + '</b> (5 min): ' + esc(T('cante um louvor infantil.')) + ' <a href="./#criancas">' + esc(T('Músicas para as crianças')) + '</a></li>' +
      '<li><b>' + esc(T('História')) + '</b> (10 min): ' + esc(c.x) + ' <a href="./#' + a.x.p.id + '">' + esc(T('Abrir os desenhos')) + '</a></li>' +
      '<li><b>' + esc(T('Conversa')) + '</b> (10 min):<ul><li>' + esc(T('O que aconteceu nesta história?')) + '</li><li>' + esc(T('O que ela nos ensina sobre Deus?')) + '</li><li>' + esc(T('Como você pode viver isso nesta semana?')) + '</li></ul></li>' +
      (a.aula ? '<li><b>' + esc(T('Atividade')) + '</b> (15 min): ' + esc(T(a.aula[4])) + ' <a href="atividades#colorir">' + esc(T('Desenhos para colorir')) + '</a></li>' : '') +
      '<li><b>' + esc(T('Jogo')) + '</b> (10 min): <a href="atividades#' + a.jogo[0] + '">' + esc(T(a.jogo[1])) + '</a></li>' +
      '<li><b>' + esc(T('Para levar para casa')) + ':</b> ' + esc(T('fazer em família a mini EBD de domingo, na página inicial do site.')) + '</li>' +
      '</ol>' +
      '<div class="btns aula-bts"><button class="btn mini" type="button" data-imprimir="' + a.id + '">' + esc(T('Imprimir esta aula')) + '</button>' +
      '<button class="btn whats mini" type="button" data-whats="' + esc(T('Aula de domingo: {t}', { t: c.t }) + ' https://abibliaemdesenhos.com.br/professores#' + a.id) + '">' + esc(T('Mandar no WhatsApp')) + '</button></div>';
  }
  var titulo = function (a) { return esc(T('Aula {n}', { n: a.n })) + ' · ' + esc(quando(a.dia)); };

  /* aula deste domingo */
  var h = dados(atual);
  dom.innerHTML = '<h2>' + esc(T('Aula deste domingo')) + '</h2>' +
    '<p>' + esc(T('Todo domingo chega uma aula nova, seguindo a história da Bíblia do começo ao fim. É a mesma história da mini EBD da página inicial, para a família continuar em casa.')) + '</p>' +
    '<article class="aula cartao domingo esta" id="' + h.id + '" style="--c:' + h.x.p.cor + '">' +
    '<p class="aula-num">' + titulo(h) + ' · <span class="dom-selo">' + esc(+domingo === +hoje ? T('Hoje') : T('Próximo domingo')) + '</span></p>' +
    '<h3>' + esc(h.c.t) + '</h3>' + corpo(h) + '</article>';

  /* aulas anteriores: da mais recente até a Aula 1 */
  var lista = [];
  for (var s = atual - 1; s >= 0; s--) lista.push(dados(s));
  ant.innerHTML = lista.length ? lista.map(function (a) {
    return '<details class="aula cartao domingo" id="' + a.id + '" data-sem="' + (a.n - 1) + '" style="--c:' + a.x.p.cor + '">' +
      '<summary><span class="aula-num">' + titulo(a) + '</span><b class="aula-tit">' + esc(a.c.t) + '</b></summary><div class="aula-corpo"></div></details>';
  }).join('') : '<p>' + esc(T('As aulas dos domingos que passaram aparecem aqui.')) + '</p>';
  function encher(det) { var b = det.querySelector('.aula-corpo'); if (b && !b.firstChild) b.innerHTML = corpo(dados(+det.dataset.sem)); }
  ant.addEventListener('toggle', function (e) { if (e.target.open) encher(e.target); }, true);

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-imprimir]'); if (!b) return;
    var a = document.getElementById(b.dataset.imprimir);
    document.body.classList.add('imprimindo'); a.classList.add('imprimir');
    window.print();
    setTimeout(function () { document.body.classList.remove('imprimindo'); a.classList.remove('imprimir'); }, 500);
  });
  if (location.hash) setTimeout(function () {
    var el = document.getElementById(location.hash.slice(1)); if (!el) return;
    if (el.tagName === 'DETAILS') { el.open = true; encher(el); }
    el.scrollIntoView();
  }, 100);
})();
