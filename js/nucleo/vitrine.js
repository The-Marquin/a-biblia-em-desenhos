/* Núcleo: a vitrine da página de Atividades (capas, busca, filtros, favoritos, continue jogando),
   a página "Meu progresso" e o carregamento de cada jogo só quando ele é aberto (atividades#id). */
(function () {
  var T = BD.T, esc = BD.esc, $ = BD.$, P = Progresso;
  var raiz = $('#vitrine'), topo = $('#vitrine-sec'), meu = $('#meu-progresso');
  if (!raiz || !window.CATALOGO) return;
  var porId = {}; CATALOGO.forEach(function (j) { porId[j.id] = j; });
  var corCat = {}; CATEGORIAS.forEach(function (c) { corCat[c[0]] = c; });
  var tira = function (s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  var estado = { busca: '', cat: '', todas: false };

  /* ---------- quando um jogo antigo toca o som de vitória, conta como atividade terminada ---------- */
  if (window.Interacao && Interacao.som && Interacao.som.vitoria) {
    var vit = Interacao.som.vitoria;
    Interacao.som.vitoria = function () { P.vitoria(); return vit.apply(this, arguments); };
  }
  /* a idade escolhida ajusta o nível em que cada jogo começa */
  var NIVEL = { pequenos: { 'mem-nivel': 'facil', 'cc-dif': 'facil', 'quebra-tam': 'p', 'quiz-relogio': false, 'lab-nivel': 'facil' }, criancas: { 'mem-nivel': 'medio', 'cc-dif': 'facil', 'quebra-tam': 'm', 'quiz-relogio': false, 'lab-nivel': 'medio' }, todos: { 'mem-nivel': 'desafio', 'cc-dif': 'desafio', 'quebra-tam': 'md', 'quiz-relogio': true, 'lab-nivel': 'dificil' } };
  window.addEventListener('idade', function (e) { var n = NIVEL[e.detail]; if (n) Object.keys(n).forEach(function (k) { BD.guarda.por(k, n[k]); }); estado.todas = false; if (!topo.hidden) listas(); });

  /* ---------- capas (desenhadas uma vez e guardadas) ---------- */
  var capas = {};
  function capa(j) { return capas[j.id] || (capas[j.id] = '<svg class="vt-svg" viewBox="0 0 320 200" aria-hidden="true">' + j.capa() + '</svg>'); }
  var estrelas = function (n) { return '<span class="vt-est" aria-label="' + esc(T('{n} de 3 estrelas', { n: n })) + '">' + '★★★'.slice(0, n) + '<i>' + '★★★'.slice(n) + '</i></span>'; };
  var recente = function (j) { if (!j.novo) return false; var p = j.novo.split('-'), d = new Date(+p[0], +p[1] - 1, 1); return Date.now() - d < 75 * 864e5; };
  var indicada = function (j) { var l = { pequenos: 'p', criancas: 'c', todos: 't' }[Interacao.idade()]; return !l || j.idades.indexOf(l) >= 0; };
  function item(j) {
    var g = P.jogo(j.id), fav = P.eFavorito(j.id), c = corCat[j.cat];
    return '<li class="vt-item"><a class="vt-capa" href="#' + j.id + '" style="--c:' + c[2] + '">' + capa(j) +
      '<span class="vt-txt"><b>' + esc(T(j.nome)) + '</b><small>' + esc(T(c[1])) + '</small>' + (g && g.vezes ? (g.estrelas ? estrelas(g.estrelas) : '<span class="vt-est">✓ ' + esc(T('feita')) + '</span>') : '') + '</span>' +
      (recente(j) ? '<span class="vt-novo">' + esc(T('novo')) + '</span>' : '') + '</a>' +
      '<button class="vt-fav" type="button" data-fav="' + j.id + '" aria-pressed="' + fav + '" aria-label="' + esc(T('Favorito: {n}', { n: T(j.nome) })) + '">' + (fav ? '★' : '☆') + '</button></li>';
  }
  var grade = function (lista) { return '<ul class="vt-grade">' + lista.map(item).join('') + '</ul>'; };
  var bloco = function (tit, lista, extra) { return lista.length ? '<section class="vt-bloco"><h2>' + esc(T(tit)) + '</h2>' + (extra || '') + grade(lista) + '</section>' : ''; };

  /* ---------- vitrine ---------- */
  function montar() {
    raiz.innerHTML =
      '<a class="vt-meu" href="#meu-progresso" id="vt-meu"></a>' +
      '<div class="filtro-idade"><span class="idade-tit">' + esc(T('Para quem?')) + '</span><div class="idade-chips">' + Interacao.chipsIdade() + '</div></div>' +
      '<div class="vt-busca"><label class="vt-lupa"><span class="sr">' + esc(T('Buscar atividade')) + '</span><input type="search" id="vt-q" placeholder="' + esc(T('Buscar atividade')) + '" autocomplete="off"></label></div>' +
      '<div class="vt-cats" role="group" aria-label="' + esc(T('Categorias')) + '"><button class="chip" type="button" data-cat="" aria-pressed="true">' + esc(T('Todas')) + '</button><button class="chip" type="button" data-cat="fav" aria-pressed="false">★ ' + esc(T('Favoritas')) + '</button>' +
      CATEGORIAS.map(function (c) { return '<button class="chip" type="button" data-cat="' + c[0] + '" aria-pressed="false" style="--cc:' + c[2] + '">' + esc(T(c[1])) + '</button>'; }).join('') + '</div>';
    raiz.insertAdjacentHTML('afterend', '<div id="vt-listas" aria-live="polite"></div>');
    $('#vt-q').addEventListener('input', function (e) { estado.busca = e.target.value; listas(); });
  }
  function cartaoNivel() {
    var n = P.nivel(), pct = n.ate > n.de ? Math.round((n.xp - n.de) / (n.ate - n.de) * 100) : 100, d = P.dados();
    $('#vt-meu').innerHTML = '<span class="vt-nivel">' + n.n + '</span><span class="vt-meu-txt"><b>' + esc(T('Nível {n}: {t}', { n: n.n, t: T(n.nome) })) + '</b>' +
      '<span class="vt-barra-xp"><i style="width:' + pct + '%"></i></span><small>⭐ ' + P.totalEstrelas() + ' · 🏅 ' + d.conquistas.length + '/' + CONQUISTAS.filter(function (c) { return c[4]; }).length + ' · 🛂 ' + d.lugares.length + ' · ' + esc(T('Meu progresso')) + ' →</small></span>';
  }
  function listas() {
    var caixa = $('#vt-listas'), q = tira(estado.busca.trim()), html = '';
    var todas = CATALOGO.filter(function (j) { return estado.todas || indicada(j); }), fora = CATALOGO.length - todas.length;
    var nota = fora ? '<p class="vt-nota">' + esc(T('Mostrando as atividades indicadas para a idade escolhida.')) + ' <button class="link-bt" type="button" id="vt-todas">' + esc(T('Ver todas as atividades (+{n})', { n: fora })) + '</button></p>' : '';
    if (q || estado.cat) {
      var lista = (q ? CATALOGO : todas).filter(function (j) {
        if (estado.cat === 'fav' && !P.eFavorito(j.id)) return false;
        if (estado.cat && estado.cat !== 'fav' && j.cat !== estado.cat) return false;
        return !q || tira(T(j.nome) + ' ' + T(j.desc) + ' ' + T(corCat[j.cat][1]) + ' ' + j.nome).indexOf(q) >= 0;
      });
      html = lista.length ? bloco(estado.cat === 'fav' ? 'Favoritas' : q ? 'Resultados' : corCat[estado.cat][1], lista, q ? '' : nota)
        : '<p class="vt-vazio">' + esc(T(estado.cat === 'fav' && !q ? 'Toque na estrela ☆ de uma atividade para guardá-la aqui.' : 'Nenhuma atividade encontrada.')) + '</p>';
    } else {
      var rec = P.recentes(4).map(function (id) { return porId[id]; }).filter(Boolean);
      var fav = CATALOGO.filter(function (j) { return P.eFavorito(j.id); });
      var dest = CATALOGO.filter(function (j) { return j.destaque || recente(j); });
      html = nota + bloco('Continue jogando', rec) + bloco('Favoritas', fav) + bloco('Destaques e novidades', dest) +
        CATEGORIAS.map(function (c) { return bloco(c[1], todas.filter(function (j) { return j.cat === c[0]; })); }).join('');
    }
    caixa.innerHTML = html;
    cartaoNivel();
  }
  raiz.parentNode.addEventListener('click', function (e) {
    var c = e.target.closest('[data-cat]');
    if (c) { estado.cat = c.dataset.cat; raiz.querySelectorAll('[data-cat]').forEach(function (b) { b.setAttribute('aria-pressed', b === c); }); listas(); return; }
    if (e.target.closest('#vt-todas')) { estado.todas = true; listas(); return; }
  });
  /* favoritos (na vitrine e na barra do jogo) */
  document.addEventListener('click', function (e) {
    var f = e.target.closest('[data-fav]'); if (!f) return;
    var on = P.favorito(f.dataset.fav);
    document.querySelectorAll('[data-fav="' + f.dataset.fav + '"]').forEach(function (b) { b.setAttribute('aria-pressed', on); b.firstChild.nodeValue = (on ? '★' : '☆') + (b.classList.contains('vt-fav') ? '' : ' ' + T('Favorita')); });
    if (topo.hidden) return;
    /* redesenha as listas (o bloco Favoritas muda) sem a tela pular: a capa tocada fica no mesmo lugar */
    var bl = f.closest('.vt-bloco'), h = bl && bl.querySelector('h2'), nome = h && h.textContent, y = f.getBoundingClientRect().top;
    listas();
    var mesmo = [].filter.call(document.querySelectorAll('#vt-listas .vt-bloco'), function (b) { var t = b.querySelector('h2'); return t && t.textContent === nome; })[0];
    var novo = mesmo && mesmo.querySelector('[data-fav="' + f.dataset.fav + '"]');
    if (novo) { window.scrollBy(0, novo.getBoundingClientRect().top - y); novo.focus({ preventScroll: true }); }
  });

  /* ---------- abrir um jogo: mostra a seção e carrega os arquivos dele (uma vez) ---------- */
  var prontos = {};
  function barra(j, sec) {
    if (sec.querySelector('.vt-barra-jogo')) return;
    var fav = P.eFavorito(j.id);
    sec.querySelector('.in').insertAdjacentHTML('afterbegin', '<div class="vt-barra-jogo"><a class="btn clara" href="#">← ' + esc(T('Todas as atividades')) + '</a>' +
      '<button class="chip" type="button" data-fav="' + j.id + '" aria-pressed="' + fav + '">' + (fav ? '★' : '☆') + ' ' + esc(T('Favorita')) + '</button></div>' +
      (j.carregar.every(function (f) { return prontos[f]; }) ? '' : '<p class="vt-carregando" role="status">' + esc(T('Carregando...')) + '</p>'));
  }
  function abrir(j) {
    var sec = $('#' + j.id); if (!sec) return;
    barra(j, sec);
    P.abriu(j.id);
    var aviso = sec.querySelector('.vt-carregando');
    var fila = j.carregar.slice(), dados = false;
    (function proximo() {
      if (!fila.length) {
        if (aviso) aviso.remove();
        if (location.hash.slice(1) === j.id) window.dispatchEvent(new CustomEvent('abaAtividade', { detail: j.id }));
        return;
      }
      var f = fila.shift();
      if (!dados && !/historia|livros|dados/.test(f)) { dados = true; if (window.I18N) I18N.dados(); }
      BD.script(f).then(function () { prontos[f] = 1; proximo(); }, function () {
        if (aviso) aviso.innerHTML = esc(T('Não deu para abrir esta atividade. Confira a internet e tente de novo.')) + ' <button class="chip" type="button" id="vt-de-novo">' + esc(T('Tentar de novo')) + '</button>';
        var b = $('#vt-de-novo'); if (b) b.onclick = function () { aviso.textContent = T('Carregando...'); fila.unshift(f); proximo(); };
      });
    })();
  }

  /* ---------- rotas: atividades (vitrine), atividades#id (jogo), atividades#meu-progresso ---------- */
  var antes = null;
  function rota() {
    var h = decodeURIComponent(location.hash.slice(1)), j = porId[h], noMeu = h === 'meu-progresso';
    var agora = j ? j.id : noMeu ? h : '';
    topo.hidden = !!agora;
    meu.hidden = !noMeu;
    CATALOGO.forEach(function (x) { var s = $('#' + x.id); if (s) s.hidden = x !== j; });
    if (window.Interacao) Interacao.parar();
    if (j) abrir(j);
    else { P.abriu(null); if (noMeu) paginaMeu(); else listas(); }
    if (antes !== null && antes !== agora) window.scrollTo(0, agora ? 0 : (topo.offsetTop || 0));
    antes = agora;
  }
  window.addEventListener('hashchange', rota);
  window.addEventListener('progresso', function () { if (!meu.hidden) paginaMeu(); else if (!topo.hidden) cartaoNivel(); });

  /* ---------- Meu progresso ---------- */
  function figura(c) {
    return '<svg viewBox="-21 -60 42 62" aria-hidden="true">' + (c.jesus ? D.J(0, 0, {}) : D.P(0, 0, c.p)) + '</svg>';
  }
  function paginaMeu() {
    var d = P.dados(), n = P.nivel(), pct = n.ate > n.de ? Math.round((n.xp - n.de) / (n.ate - n.de) * 100) : 100;
    var feitas = CATALOGO.filter(function (j) { return P.jogo(j.id) && P.jogo(j.id).vezes; }).length;
    var data = function (t) { return new Date(t).toLocaleDateString(window.I18N ? I18N.html() : 'pt-BR', { day: 'numeric', month: 'short' }); };
    var ok = function (v) { return '<span class="mp-ok" aria-hidden="true">' + (v ? '✓' : '') + '</span>'; };
    $('#mp-app').innerHTML =
      '<div class="vt-barra-jogo"><a class="btn clara" href="#">← ' + esc(T('Todas as atividades')) + '</a></div>' +
      '<h2>' + esc(T('Meu progresso')) + '</h2>' +
      (P.funciona ? '' : '<p class="mp-alerta">' + esc(T('Este navegador não deixa guardar o progresso (por exemplo, numa aba anônima). Os jogos funcionam, mas nada fica salvo.')) + '</p>') +
      '<div class="mp-nivel"><span class="vt-nivel grande">' + n.n + '</span><div><b>' + esc(T('Nível {n}: {t}', { n: n.n, t: T(n.nome) })) + '</b><span class="vt-barra-xp"><i style="width:' + pct + '%"></i></span>' +
      '<small>' + esc(T('{x} pontos de experiência', { x: n.xp })) + (n.ate > n.de ? ' · ' + esc(T('faltam {f} para o próximo nível', { f: n.ate - n.xp })) : '') + '</small></div>' +
      '<ul class="mp-numeros"><li><b>' + feitas + '/' + CATALOGO.length + '</b>' + esc(T('atividades feitas')) + '</li><li><b>⭐ ' + P.totalEstrelas() + '</b>' + esc(T('estrelas')) + '</li><li><b>🏅 ' + d.conquistas.length + '</b>' + esc(T('conquistas')) + '</li><li><b>🛂 ' + d.lugares.length + '</b>' + esc(T('lugares')) + '</li></ul></div>' +

      '<h3>' + esc(T('Conquistas')) + '</h3><ul class="mp-conq">' + CONQUISTAS.map(function (c) {
        var tem = d.conquistas.indexOf(c[0]) >= 0;
        return '<li class="' + (tem ? 'tem' : c[4] ? '' : 'breve') + '"><span class="mp-ico" aria-hidden="true">' + c[3] + '</span><b>' + esc(T(c[1])) + '</b><small>' + esc(T(c[2])) + '</small>' + ok(tem) + '</li>';
      }).join('') + '</ul>' +

      '<h3>' + esc(T('Passaporte bíblico')) + '</h3><p class="pequeno">' + esc(T('Cada lugar visitado nas aventuras ganha um carimbo.')) + '</p><ul class="mp-pass">' + LUGARES.map(function (l) {
        var tem = d.lugares.indexOf(l[0]) >= 0;
        return '<li class="' + (tem ? 'tem' : l[2] ? 'breve' : '') + '"><b>' + esc(T(l[0])) + '</b><small>' + (tem ? esc(window.I18N ? I18N.ref(l[1]) : l[1]) : esc(T(l[2] ? 'em breve' : 'ainda não visitado'))) + '</small></li>';
      }).join('') + '</ul>' +

      '<h3>' + esc(T('Álbum de personagens')) + '</h3><p class="pequeno">' + esc(T('Os personagens entram no álbum quando você os encontra nas aventuras.')) + '</p><ul class="mp-album">' + ALBUM.map(function (c) {
        if (d.album.indexOf(c.id) < 0) return '<li class="falta"><span class="mp-fig">?</span><b>???</b></li>';
        return '<li><details><summary><span class="mp-fig">' + figura(c) + '</span><b>' + esc(T(c.nome)) + '</b></summary><div class="mp-ficha"><p>' + esc(T(c.resumo)) + '</p><ul>' +
          c.fatos.map(function (f) { return '<li>' + esc(T(f)) + '</li>'; }).join('') + '</ul><p class="pequeno">' + esc(window.I18N ? I18N.ref(c.refs) : c.refs) + '</p><p class="mp-ensino">💡 ' + esc(T(c.ensino)) + '</p></div></details></li>';
      }).join('') + '</ul>' +

      (d.historico.length ? '<h3>' + esc(T('Atividades recentes')) + '</h3><ol class="mp-hist">' + d.historico.slice(0, 8).map(function (h) {
        var j = porId[h[0]]; return j ? '<li><a href="#' + j.id + '">' + esc(T(j.nome)) + '</a><span>' + estrelas(h[2]) + ' · ' + esc(data(h[1])) + '</span></li>' : '';
      }).join('') + '</ol>' : '') +

      '<h3>' + esc(T('Ajustes')) + '</h3><div class="mp-ajustes">' +
      '<label><input type="checkbox" id="mp-sons"' + (Interacao.sons() ? ' checked' : '') + '> ' + esc(T('Efeitos sonoros dos jogos')) + '</label>' +
      '<label><input type="checkbox" id="mp-calmo"' + (BD.guarda.ler('calmo', false) ? ' checked' : '') + '> ' + esc(T('Reduzir animações (sem confete nem movimentos)')) + '</label>' +
      '<p class="pequeno">' + esc(T('A música dos louvores tem o próprio controle, na barrinha embaixo da tela.')) + '</p></div>' +

      '<h3>' + esc(T('Usar sem internet')) + '</h3><p class="pequeno">' + esc(T('As atividades que você já abriu funcionam sem internet. Para guardar todas de uma vez:')) + '</p>' +
      '<div class="btns"><button class="btn azul" type="button" id="mp-baixar">' + esc(T('Baixar todas as atividades')) + '</button></div><p class="pequeno" id="mp-baixar-msg" role="status"></p>' +

      '<h3>' + esc(T('Meus dados')) + '</h3><p class="pequeno">' + esc(T('Tudo fica só neste aparelho: não há conta nem cadastro. Você pode guardar uma cópia, trazer de outro aparelho ou apagar.')) + '</p>' +
      '<div class="btns"><button class="btn clara" type="button" id="mp-exportar">' + esc(T('Guardar uma cópia')) + '</button>' +
      '<label class="btn clara" for="mp-importar">' + esc(T('Trazer uma cópia')) + '</label><input type="file" id="mp-importar" accept="application/json,.json" hidden>' +
      '<button class="btn" type="button" id="mp-apagar">' + esc(T('Apagar meu progresso')) + '</button></div><p class="pequeno" id="mp-dados-msg" role="status"></p>';
  }
  meu.addEventListener('change', function (e) {
    if (e.target.id === 'mp-sons') Interacao.definirSons(e.target.checked);
    if (e.target.id === 'mp-calmo') Interacao.definirCalmo(e.target.checked);
    if (e.target.id === 'mp-importar' && e.target.files[0]) {
      var r = new FileReader();
      r.onload = function () { var ok = P.importar(String(r.result)); $('#mp-dados-msg').textContent = T(ok ? 'Cópia trazida! Recarregando...' : 'Este arquivo não é uma cópia válida do progresso.'); if (ok) setTimeout(function () { location.reload(); }, 900); };
      r.readAsText(e.target.files[0]);
    }
  });
  meu.addEventListener('click', function (e) {
    if (e.target.closest('#mp-exportar')) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([P.exportar()], { type: 'application/json' }));
      a.download = 'biblia-em-desenhos-progresso.json'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    }
    if (e.target.closest('#mp-apagar') && confirm(T('Apagar todo o progresso dos jogos neste aparelho? Isso não pode ser desfeito.'))) { P.apagar(); paginaMeu(); $('#mp-dados-msg').textContent = T('Progresso apagado.'); }
    if (e.target.closest('#mp-baixar')) {
      var msg = $('#mp-baixar-msg'), arqs = {}; CATALOGO.forEach(function (j) { j.carregar.forEach(function (f) { arqs[f] = 1; }); });
      var lista = Object.keys(arqs), feitos = 0; msg.textContent = T('Baixando...');
      Promise.all(lista.map(function (f) { return fetch(f + (BD.V ? '?v=' + BD.V : '')).then(function (r) { if (r.ok) feitos++; }).catch(function () { }); }))
        .then(function () { msg.textContent = feitos === lista.length ? T('Pronto! Todas as atividades funcionam sem internet neste aparelho.') : T('Não deu para baixar tudo. Confira a internet e tente de novo.'); });
    }
  });

  montar();
  rota();
})();
