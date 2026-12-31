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
  /* as capas (js/nucleo/capas.js) chegam logo depois da vitrine: até lá, a cor da categoria */
  var capas = {};
  function desenho(id) { var f = window.CAPAS && CAPAS[id]; return f ? (capas[id] || (capas[id] = f())) : ''; }
  function capa(j) { return '<svg class="vt-svg" data-capa="' + j.id + '" viewBox="0 0 320 200" aria-hidden="true">' + desenho(j.id) + '</svg>'; }
  /* depois da vitrine: os desenhos, as capas e as conquistas (fora do carregamento inicial, para abrir mais rápido) */
  function pintarCapas() {
    if (!window.CAPAS) {
      BD.script('js/desenhos.js').then(function () { return P.dados().explorador ? BD.script('js/nucleo/explorador.js') : null; }).then(function () { if (!topo.hidden) cartaoNivel(); return BD.script('js/nucleo/capas.js'); }).then(pintarCapas, function () { });
      BD.script('js/nucleo/conquistas.js').then(function () { if (!topo.hidden) cartaoNivel(); }, function () { });
      return;
    }
    [].forEach.call(document.querySelectorAll('.vt-svg[data-capa]'), function (s) { if (!s.firstChild) s.innerHTML = desenho(s.dataset.capa); });
  }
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
      '<a class="vt-meu" href="#meu-progresso" id="vt-meu"></a><div id="vt-ex"></div>' +
      '<div class="filtro-idade"><span class="idade-tit">' + esc(T('Para quem?')) + '</span><div class="idade-chips">' + Interacao.chipsIdade() + '</div></div>' +
      '<div class="vt-busca"><label class="vt-lupa"><span class="sr">' + esc(T('Buscar atividade')) + '</span><input type="search" id="vt-q" placeholder="' + esc(T('Buscar atividade')) + '" autocomplete="off"></label></div>' +
      '<div class="vt-cats" role="group" aria-label="' + esc(T('Categorias')) + '"><button class="chip" type="button" data-cat="" aria-pressed="true">' + esc(T('Todas')) + '</button><button class="chip" type="button" data-cat="fav" aria-pressed="false">★ ' + esc(T('Favoritas')) + '</button>' +
      CATEGORIAS.map(function (c) { return '<button class="chip" type="button" data-cat="' + c[0] + '" aria-pressed="false" style="--cc:' + c[2] + '">' + esc(T(c[1])) + '</button>'; }).join('') + '</div>';
    raiz.insertAdjacentHTML('afterend', '<div id="vt-listas" aria-live="polite"></div>');
    $('#vt-q').addEventListener('input', function (e) { estado.busca = e.target.value; listas(); });
  }
  /* trilha da época (js/jogos/trilhas.js): Natal de 1/12 a 6/1; Páscoa nas 6 semanas antes e na semana depois */
  window.epocaTrilha = function (d) {
    d = d || new Date();
    var m = d.getMonth(), y = d.getFullYear();
    if (m === 11 || (m === 0 && d.getDate() <= 6)) return 'natal';
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - Math.floor(b / 4) - g + 15) % 30, l = (32 + 2 * e + 2 * Math.floor(c / 4) - h - c % 4) % 7, k = Math.floor((a + 11 * h + 22 * l) / 451),
      pascoa = new Date(y, Math.floor((h + l - 7 * k + 114) / 31) - 1, (h + l - 7 * k + 114) % 31 + 1), dif = (new Date(y, m, d.getDate()) - pascoa) / 864e5;
    return dif >= -42 && dif <= 7 ? 'pascoa' : dif >= 39 && dif <= 56 ? 'pentecostes' : '';
  };
  function entradaTrilha() {
    var ep = epocaTrilha(); if (!ep) return '';
    var tr = { natal: ['🎄', 'Trilha de Natal', 'Atividades para celebrar o nascimento de Jesus.'], pascoa: ['✝️', 'Trilha da Páscoa', 'Atividades sobre a cruz e o túmulo vazio.'], pentecostes: ['🕊️', 'Trilha de Pentecostes', 'Atividades sobre o Espírito Santo e o começo da igreja.'] }[ep];
    var pr = ((BD.guarda.ler('trilhas', {}) || {}).p || {})[ep];
    return '<a class="ex-convite jn-entrada tr-entrada" href="#trilhas" data-trilha="' + ep + '"><span aria-hidden="true">' + tr[0] + '</span><span><b>' + esc(T(tr[1])) + '</b><small>' +
      esc(pr && pr[0] >= pr[1] ? T('Trilha completa!') : pr ? T('{n} de {t} atividades', { n: pr[0], t: pr[1] }) : T(tr[2])) + '</small></span><span class="jn-seta" aria-hidden="true">→</span></a>';
  }
  function cartaoNivel() {
    var n = P.nivel(), pct = n.ate > n.de ? Math.round((n.xp - n.de) / (n.ate - n.de) * 100) : 100, d = P.dados();
    var tem = !!d.explorador, ex = tem && window.Explorador && window.D;
    /* entrada da Grande Jornada Bíblica, no topo (o capítulo atual vem do que a Jornada guardou) */
    var jn = BD.guarda.ler('jornada', {}) || {};
    $('#vt-ex').innerHTML = '<a class="ex-convite jn-entrada" href="#jornada"><span aria-hidden="true">🧭</span><span><b>' + esc(T('A Grande Jornada Bíblica')) + '</b><small>' +
      esc(!tem ? T('Crie o seu explorador e viaje pela Bíblia, de Gênesis a Apocalipse.') : jn.fim ? T('Jornada completa!') : jn.n ? T('Capítulo {n} de {t}', { n: jn.n, t: jn.de }) + ' · ' + T('Continue a viagem') : T('Viaje pela Bíblia, de Gênesis a Apocalipse, um capítulo de cada vez.')) + '</small></span><span class="jn-seta" aria-hidden="true">→</span></a>' + entradaTrilha();
    $('#vt-meu').innerHTML = (ex ? '<span class="vt-ex">' + Explorador.svg(null, { fundo: false }) + '</span>' : '') + '<span class="vt-nivel">' + n.n + '</span><span class="vt-meu-txt"><b>' + esc(T('Nível {n}: {t}', { n: n.n, t: T(n.nome) })) + '</b>' +
      '<span class="vt-barra-xp"><i style="width:' + pct + '%"></i></span><small>⭐ ' + P.totalEstrelas() + ' · 🏅 ' + d.conquistas.length + (window.CONQUISTAS ? '/' + CONQUISTAS.filter(function (c) { return c[4]; }).length : '') + ' · 🛂 ' + d.lugares.length + ' · ' + esc(T('Meu progresso')) + ' →</small></span>';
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
    pintarCapas();
    cartaoNivel();
  }
  raiz.parentNode.addEventListener('click', function (e) {
    var c = e.target.closest('[data-cat]');
    if (c) { estado.cat = c.dataset.cat; raiz.querySelectorAll('[data-cat]').forEach(function (b) { b.setAttribute('aria-pressed', b === c); }); listas(); return; }
    if (e.target.closest('#vt-todas')) { estado.todas = true; listas(); return; }
    var tr = e.target.closest('[data-trilha]'); if (tr) try { sessionStorage.setItem('bd-trilha-abrir', tr.dataset.trilha); } catch (x) { }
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
      '<button class="chip" type="button" data-fav="' + j.id + '" aria-pressed="' + fav + '">' + (fav ? '★' : '☆') + ' ' + esc(T('Favorita')) + '</button>' +
      '<button class="chip" type="button" data-apresentar>📺 ' + esc(T('Modo apresentação')) + '</button>' + (document.getElementById('libras-abrir') ? '<button class="chip" type="button" data-libras>👐 ' + esc(T('Libras')) + '</button>' : '') + '</div>' +
      (j.carregar.every(function (f) { return prontos[f]; }) ? '' : '<p class="vt-carregando" role="status">' + esc(T('Carregando...')) + '</p>'));
  }
  /* os jogos novos (js/jogos/<id>.js) não têm seção no HTML: ela é criada aqui */
  function secao(j) {
    var sec = $('#' + j.id);
    if (sec || !j.arquivo) return sec;
    sec = document.createElement('section');
    sec.className = 'band jg-sec'; sec.id = j.id; sec.hidden = true;
    sec.innerHTML = '<div class="in"><h2>' + esc(T(j.nome)) + '</h2><div class="jg-app" id="' + j.id + '-app"></div></div>';
    meu.parentNode.insertBefore(sec, meu);
    return sec;
  }
  function adiantar(f) {
    if (prontos[f] || /\.css$/.test(f) || document.querySelector('[href^="' + f + '"], script[src^="' + f + '"]')) return;
    var l = document.createElement('link'); l.rel = 'preload'; l.as = 'script'; l.href = f + (BD.V ? '?v=' + BD.V : ''); document.head.appendChild(l);
  }
  function abrir(j) {
    var sec = secao(j); if (!sec) return;
    sec.hidden = false;
    barra(j, sec);
    P.abriu(j.id);
    /* jogo aberto a partir da Jornada: botão para voltar a ela */
    var cap = ''; try { cap = sessionStorage.getItem('bd-jornada') || ''; } catch (e) { }
    var volta = sec.querySelector('.vt-volta-jornada'), daJornada = j.id !== 'jornada' && cap.split(',').indexOf(j.id) >= 0;
    if (daJornada && !volta) sec.querySelector('.vt-barra-jogo').insertAdjacentHTML('afterbegin', '<a class="btn azul vt-volta-jornada" href="#jornada">🧭 ' + esc(T('Voltar à Jornada')) + '</a>');
    if (!daJornada && volta) volta.remove();
    /* jogo aberto a partir de uma trilha: botão para voltar a ela */
    var tr = ''; try { tr = sessionStorage.getItem('bd-trilha') || ''; } catch (e) { }
    var vt = sec.querySelector('.vt-volta-trilha'), daTrilha = j.id !== 'trilhas' && tr.split(':')[1] === j.id;
    if (daTrilha && !vt) sec.querySelector('.vt-barra-jogo').insertAdjacentHTML('afterbegin', '<a class="btn azul vt-volta-jornada vt-volta-trilha" href="#trilhas">🧩 ' + esc(T('Voltar à trilha')) + '</a>');
    if (!daTrilha && vt) vt.remove();
    var aviso = sec.querySelector('.vt-carregando');
    var fila = j.carregar.slice();
    /* traduz os dados (livros, histórias, perguntas) antes dos scripts dos jogos; cada parte só uma vez, quando o arquivo dela já chegou */
    var traduzir = function () { if (window.I18N && I18N.dados) I18N.dados(); };
    /* pede tudo de uma vez e roda na ordem: sem esperar um arquivo chegar para pedir o próximo */
    fila.forEach(adiantar);
    (function proximo() {
      if (!fila.length) {
        if (aviso) aviso.remove();
        traduzir();
        if (location.hash.slice(1) !== j.id) return;
        if (j.arquivo && window.Jogos) Jogos.abrir(j.id, sec.querySelector('.jg-app'));
        else window.dispatchEvent(new CustomEvent('abaAtividade', { detail: j.id }));
        return;
      }
      var f = fila.shift();
      if (!/historia|livros|dados|\.css$/.test(f)) traduzir();
      BD.script(f).then(function () { prontos[f] = 1; proximo(); }, function () {
        if (aviso) aviso.innerHTML = esc(T('Não deu para abrir esta atividade. Confira a internet e tente de novo.')) + ' <button class="chip" type="button" id="vt-de-novo">' + esc(T('Tentar de novo')) + '</button>';
        var b = $('#vt-de-novo'); if (b) b.onclick = function () { aviso.textContent = T('Carregando...'); fila.unshift(f); proximo(); };
      });
    })();
  }

  /* ---------- modo apresentação (todos os jogos): tela cheia, letras e desenhos maiores, sem o topo da página ---------- */
  var ZOOM = [1, 1.25, 1.5, 1.75, 2], cheia = false;
  var raizDoc = document.documentElement;
  function zoom(passo) {
    var z = BD.guarda.ler('ap-zoom', window.innerWidth >= 1000 ? 1.25 : 1), k = ZOOM.indexOf(z);
    if (k < 0) k = 1;
    if (passo) { k = Math.max(0, Math.min(ZOOM.length - 1, k + passo)); BD.guarda.por('ap-zoom', ZOOM[k]); }
    raizDoc.style.setProperty('--ap-zoom', ZOOM[k]);
    var t = $('#ap-tam'); if (t) t.textContent = Math.round(ZOOM[k] * 100) + '%';
  }
  function apresentar() {
    if (raizDoc.classList.contains('apresentando')) return;
    raizDoc.classList.add('apresentando');
    document.body.insertAdjacentHTML('beforeend', '<div class="ap-barra" id="ap-barra" role="toolbar" aria-label="' + esc(T('Modo apresentação')) + '">' +
      '<button class="chip" type="button" data-ap="-1" aria-label="' + esc(T('Diminuir')) + '">A−</button><span id="ap-tam"></span>' +
      '<button class="chip" type="button" data-ap="1" aria-label="' + esc(T('Aumentar')) + '">A+</button>' +
      '<button class="chip" type="button" data-ap="sair">✕ ' + esc(T('Sair da apresentação')) + '</button></div>');
    zoom(0);
    cheia = false;
    if (raizDoc.requestFullscreen && !document.fullscreenElement) raizDoc.requestFullscreen().then(function () { cheia = true; }, function () { });
    window.scrollTo(0, 0);
  }
  function sairApresentacao() {
    if (!raizDoc.classList.contains('apresentando')) return;
    raizDoc.classList.remove('apresentando');
    var b = $('#ap-barra'); if (b) b.remove();
    if (cheia && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () { });
    cheia = false;
  }
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && cheia) { cheia = false; sairApresentacao(); } });
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-apresentar]')) { apresentar(); return; }
    var a = e.target.closest('[data-ap]'); if (!a) return;
    if (a.dataset.ap === 'sair') sairApresentacao(); else zoom(+a.dataset.ap);
  });

  /* ---------- rotas: atividades (vitrine), atividades#id (jogo), atividades#meu-progresso ---------- */
  var antes = null;
  function rota() {
    var h = decodeURIComponent(location.hash.slice(1)), j = porId[h], noMeu = h === 'meu-progresso' || h === 'explorador' || h === 'mapa' || h === 'album';
    var agora = j ? j.id : noMeu ? h : '';
    if (!j) sairApresentacao();
    /* voltou para a vitrine: o jogo que abrir depois já não veio da Jornada */
    if (!agora) try { sessionStorage.removeItem('bd-jornada'); sessionStorage.removeItem('bd-trilha'); } catch (e) { }
    topo.hidden = !!agora;
    meu.hidden = !noMeu;
    CATALOGO.forEach(function (x) { var s = $('#' + x.id); if (s) s.hidden = x !== j; });
    if (window.Interacao) Interacao.parar();
    if (window.Jogos) Jogos.parar();
    if (j) abrir(j);
    else { P.abriu(null); if (noMeu) paginaMeu(); else listas(); }
    if (antes !== null && antes !== agora) window.scrollTo(0, agora ? 0 : (topo.offsetTop || 0));
    antes = agora;
  }
  window.addEventListener('hashchange', rota);
  window.addEventListener('progresso', function () { if (!meu.hidden) paginaMeu(); else if (!topo.hidden) cartaoNivel(); });

  /* ---------- Meu progresso: carregado só quando a página é aberta (js/nucleo/meu-progresso.js) ---------- */
  function paginaMeu() {
    var el = $('#mp-app');
    if (window.MeuProgresso) { MeuProgresso.desenhar(el, { porId: porId, estrelas: estrelas }); return; }
    el.innerHTML = '<p class="vt-carregando" role="status">' + esc(T('Carregando...')) + '</p>';
    /* livros.js: os nomes dos livros nas referências, no idioma da pessoa */
    (window.I18N ? I18N.dosJogos().slice(0, 1) : []).concat(['css/jogos.css', 'js/livros.js', 'js/desenhos.js', 'js/nucleo/explorador.js', 'js/nucleo/conquistas.js', 'js/nucleo/meu-progresso.js']).reduce(function (a, f) { return a.then(function () { return BD.script(f); }); }, Promise.resolve()).then(function () { if (window.I18N && I18N.dados) I18N.dados(); if (!meu.hidden) paginaMeu(); }, function () {
      el.innerHTML = '<p class="vt-carregando">' + esc(T('Não deu para abrir esta atividade. Confira a internet e tente de novo.')) + '</p>';
    });
  }

  montar();
  rota();
})();
