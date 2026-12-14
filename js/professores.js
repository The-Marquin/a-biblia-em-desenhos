/* Sugestões de aulas para professores: uma para cada parte da história */
(function () {
  var T = window.I18N ? I18N.t : function (s) { return s; };
  var R = function (r) { return window.I18N && I18N.ref ? I18N.ref(r) : r; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var JOGOS = [['atividades#quiz', 'Quiz da Bíblia'], ['atividades#quem', 'Quem sou eu?'], ['atividades#ordem', 'Ordem da história'], ['atividades#versiculo', 'Complete o versículo'], ['atividades#quebra', 'Quebra-cabeça'], ['atividades#labirinto', 'Labirinto'], ['atividades#montar', 'Monte o versículo'], ['atividades#memoria', 'Memória'], ['atividades#vf', 'Verdadeiro ou falso']];
  if (window.I18N) I18N.dados();
  var caixa = document.getElementById('aulas');
  if (!caixa || !window.AULAS || !window.PARTES) return;
  caixa.innerHTML = AULAS.map(function (a, k) {
    var p = PARTES[a[0]], cena = p.cenas[0], jogo = JOGOS[k % JOGOS.length];
    var n = p.n;
    return '<article class="aula cartao" id="aula-' + (k + 1) + '" style="--c:' + p.cor + '">' +
      '<div class="aula-arte">' + D.cena(cena.s, cena.t) + '</div>' +
      '<p class="aula-num">' + esc(T('Aula {n}', { n: k + 1 })) + '</p>' +
      '<h3>' + esc(T(n)) + '</h3>' +
      '<p><b>' + esc(T('Objetivo')) + ':</b> ' + esc(T(a[1])) + '</p>' +
      '<p><b>' + esc(T('Versículo para decorar')) + ':</b> <a href="./?ref=' + encodeURIComponent(R(a[2])) + '">' + esc(R(a[2])) + '</a></p>' +
      '<ol class="aula-roteiro">' +
      '<li><b>' + esc(T('Acolhida')) + '</b> (5 min): ' + esc(T('cante um louvor infantil.')) + ' <a href="./#criancas">' + esc(T('Músicas para as crianças')) + '</a></li>' +
      '<li><b>' + esc(T('História')) + '</b> (10 min): ' + esc(T('conte com os desenhos, projetando a tela.')) + ' <a href="./#' + p.id + '">' + esc(T('Abrir os desenhos')) + '</a></li>' +
      '<li><b>' + esc(T('Conversa')) + '</b> (10 min):<ul>' + a[3].map(function (q) { return '<li>' + esc(T(q)) + '</li>'; }).join('') + '</ul></li>' +
      '<li><b>' + esc(T('Atividade')) + '</b> (15 min): ' + esc(T(a[4])) + '</li>' +
      '<li><b>' + esc(T('Jogo')) + '</b> (10 min): <a href="' + jogo[0] + '">' + esc(T(jogo[1])) + '</a> · <a href="atividades#colorir">' + esc(T('Desenhos para colorir')) + '</a></li>' +
      '<li><b>' + esc(T('Para levar para casa')) + ':</b> ' + esc(T(a[5])) + '</li>' +
      '</ol>' +
      '<div class="btns aula-bts"><button class="btn mini" type="button" data-imprimir="' + (k + 1) + '">' + esc(T('Imprimir esta aula')) + '</button>' +
      '<button class="btn whats mini" type="button" data-whats="' + esc(T('Sugestão de aula: {t}', { t: T(n) }) + ' https://abibliaemdesenhos.com.br/professores#aula-' + (k + 1)) + '">' + esc(T('Mandar no WhatsApp')) + '</button></div>' +
      '</article>';
  }).join('');
  caixa.addEventListener('click', function (e) {
    var b = e.target.closest('[data-imprimir]');
    if (!b) return;
    var a = document.getElementById('aula-' + b.dataset.imprimir);
    document.body.classList.add('imprimindo'); a.classList.add('imprimir');
    window.print();
    setTimeout(function () { document.body.classList.remove('imprimindo'); a.classList.remove('imprimir'); }, 500);
  });
  if (location.hash) setTimeout(function () { var el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }, 100);
})();
