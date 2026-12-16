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

  /* ---------- aula de cada domingo ----------
     Todo domingo chega uma aula nova, sem servidor: a data escolhe a cena da história (a mesma da
     mini EBD da página inicial, para a turma e a família seguirem juntas). Mostra os domingos do mês;
     os que ainda não chegaram ficam fechados, menos o próximo, para o professor se preparar. */
  var dom = document.getElementById('domingos');
  if (dom) {
    var CENAS = [];
    PARTES.forEach(function (p, k) { p.cenas.forEach(function (c) { CENAS.push({ c: c, p: p, k: k }); }); });
    var JOGOS_DOM = [['aventura', 'Aventura no tempo de Jesus'], ['quiz', 'Quiz'], ['ordem', 'Ordem da história'], ['davi', 'Davi e o gigante'], ['memoria', 'Memória'],
      ['missao-noe', 'A missão de Noé'], ['quem', 'Quem sou eu?'], ['jonas', 'A aventura de Jonas'], ['montar', 'Monte o versículo'], ['pesca', 'Pesca milagrosa'],
      ['caca', 'Caça-palavras'], ['paes-peixes', 'Cinco pães e dois peixes'], ['detetive', 'Detetive bíblico'], ['armadura', 'Armadura de Deus'], ['frutos', 'Frutos do Espírito']];
    var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    var proximo = new Date(hoje); proximo.setDate(hoje.getDate() + (7 - hoje.getDay()) % 7);
    var semanaDe = function (d) { return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 4)) / 6048e5); };
    var mes = new Date(proximo.getFullYear(), proximo.getMonth(), 1), domingos = [];
    for (var d = new Date(mes); d.getMonth() === mes.getMonth(); d.setDate(d.getDate() + 1)) if (d.getDay() === 0) domingos.push(new Date(d));
    /* primeiro o domingo desta semana, depois os que vêm e por fim os que já passaram */
    domingos.sort(function (a, b) { var p = function (d) { return +d === +proximo ? 0 : d > proximo ? 1 + (d - proximo) / 1e12 : 2 + (proximo - d) / 1e12; }; return p(a) - p(b); });
    var quando = function (d) { return d.toLocaleDateString(window.I18N ? I18N.html() : 'pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }); };
    dom.innerHTML = '<h2>' + esc(T('Aulas de domingo de {m}', { m: mes.toLocaleDateString(window.I18N ? I18N.html() : 'pt-BR', { month: 'long', year: 'numeric' }) })) + '</h2>' +
      '<p>' + esc(T('Todo domingo chega uma aula nova, seguindo a história da Bíblia do começo ao fim. É a mesma história da mini EBD da página inicial, para a família continuar em casa.')) + '</p>' +
      domingos.map(function (dia) {
        var sem = semanaDe(dia), n = ((sem % CENAS.length) + CENAS.length) % CENAS.length, x = CENAS[n], c = x.c;
        var aula = (window.AULAS || []).filter(function (a) { return a[0] === x.k; })[0];
        var jogo = JOGOS_DOM[((sem % JOGOS_DOM.length) + JOGOS_DOM.length) % JOGOS_DOM.length];
        var id = 'domingo-' + dia.getFullYear() + '-' + (dia.getMonth() + 1) + '-' + dia.getDate();
        var esta = +dia === +proximo, aberta = dia <= proximo;
        if (!aberta) return '<article class="aula cartao domingo fechado" id="' + id + '" style="--c:' + x.p.cor + '"><p class="aula-num">' + esc(quando(dia)) + '</p><p>' + esc(T('Esta aula chega no domingo. Volte para ver!')) + '</p></article>';
        return '<article class="aula cartao domingo' + (esta ? ' esta' : '') + '" id="' + id + '" style="--c:' + x.p.cor + '">' +
          '<p class="aula-num">' + esc(quando(dia)) + (esta ? ' · <span class="dom-selo">' + esc(+dia === +hoje ? T('Hoje') : T('Próximo domingo')) + '</span>' : '') + '</p>' +
          '<h3>' + esc(c.t) + '</h3>' +
          '<div class="aula-arte">' + D.cena(c.s, c.t) + '</div>' +
          '<p><b>' + esc(T('Texto bíblico')) + ':</b> <a href="./?ref=' + encodeURIComponent(c.r) + '#ler-a-biblia">' + esc(c.r) + '</a> · ' + esc(T(x.p.n)) + '</p>' +
          '<p><b>' + esc(T('Versículo para decorar')) + ':</b> “' + esc(c.v) + '” <a href="./?ref=' + encodeURIComponent(c.vr) + '#ler-a-biblia">' + esc(c.vr) + '</a></p>' +
          '<ol class="aula-roteiro">' +
          '<li><b>' + esc(T('Acolhida')) + '</b> (5 min): ' + esc(T('cante um louvor infantil.')) + ' <a href="./#criancas">' + esc(T('Músicas para as crianças')) + '</a></li>' +
          '<li><b>' + esc(T('História')) + '</b> (10 min): ' + esc(c.x) + ' <a href="./#' + x.p.id + '">' + esc(T('Abrir os desenhos')) + '</a></li>' +
          '<li><b>' + esc(T('Conversa')) + '</b> (10 min):<ul><li>' + esc(T('O que aconteceu nesta história?')) + '</li><li>' + esc(T('O que ela nos ensina sobre Deus?')) + '</li><li>' + esc(T('Como você pode viver isso nesta semana?')) + '</li></ul></li>' +
          (aula ? '<li><b>' + esc(T('Atividade')) + '</b> (15 min): ' + esc(T(aula[4])) + ' <a href="atividades#colorir">' + esc(T('Desenhos para colorir')) + '</a></li>' : '') +
          '<li><b>' + esc(T('Jogo')) + '</b> (10 min): <a href="atividades#' + jogo[0] + '">' + esc(T(jogo[1])) + '</a></li>' +
          '<li><b>' + esc(T('Para levar para casa')) + ':</b> ' + esc(T('fazer em família a mini EBD de domingo, na página inicial do site.')) + '</li>' +
          '</ol>' +
          '<div class="btns aula-bts"><button class="btn mini" type="button" data-imprimir-dom="' + id + '">' + esc(T('Imprimir esta aula')) + '</button>' +
          '<button class="btn whats mini" type="button" data-whats="' + esc(T('Aula de domingo: {t}', { t: c.t }) + ' https://abibliaemdesenhos.com.br/professores#' + id) + '">' + esc(T('Mandar no WhatsApp')) + '</button></div>' +
          '</article>';
      }).join('');
    dom.addEventListener('click', function (e) {
      var b = e.target.closest('[data-imprimir-dom]'); if (!b) return;
      var a = document.getElementById(b.dataset.imprimirDom);
      document.body.classList.add('imprimindo'); a.classList.add('imprimir');
      window.print();
      setTimeout(function () { document.body.classList.remove('imprimindo'); a.classList.remove('imprimir'); }, 500);
    });
  }
  if (location.hash) setTimeout(function () { var el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }, 100);
})();
