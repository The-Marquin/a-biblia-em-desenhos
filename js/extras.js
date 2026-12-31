/* Devocional de hoje (segue o tema do versículo do dia) e filmes e séries cristãos (página inicial) */
(function () {
  var T = window.I18N ? I18N.t : function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (m, n) { return v[n]; }) : s; };
  var R = function (r) { return window.I18N && I18N.ref ? I18N.ref(r) : r; };
  var L = window.I18N ? I18N.lingua() : 'pt';
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (s) { return document.querySelector(s); };
  var SITE = 'https://abibliaemdesenhos.com.br';

  /* número "aleatório" que é o mesmo o dia inteiro e muda no dia seguinte */
  var hoje = new Date();
  var dia = Math.floor((hoje.getTime() - hoje.getTimezoneOffset() * 60000) / 864e5);
  function sorteio(semente, n) {
    var x = (semente * 2654435761) >>> 0;
    x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0; x ^= x >>> 13;
    return (x >>> 0) % n;
  }

  /* ---------- devocional ---------- */
  var dv = $('#devocional-app');
  var MUSICAS = (window.GOSPEL || []).map(function (m) { return [m, 'gospel']; });
  var PARA_VER = (window.FILMES || []).filter(function (f) { return f[3] !== 'c'; });
  var extra = 0;
  function devocional() {
    if (!dv || !window.DEVOCIONAL) return;
    var s = dia * 3 + extra * 101;
    /* hoje: o mesmo versículo do dia lá de cima, com o devocional do mesmo tema; "Sortear outro" traz outro devocional inteiro */
    var nDia = Math.floor((Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) - Date.UTC(2026, 0, 1)) / 864e5);
    var tema = window.DEVOCIONAL_TEMA ? DEVOCIONAL_TEMA[((nDia % DEVOCIONAL_TEMA.length) + DEVOCIONAL_TEMA.length) % DEVOCIONAL_TEMA.length] : null;
    var deHoje = !extra && tema;
    var d = deHoje ? DEVOCIONAL[tema[1]] : DEVOCIONAL[sorteio(s, DEVOCIONAL.length)];
    var i = DEVOCIONAL.indexOf(d), mais = window.DEVOCIONAL_MAIS ? DEVOCIONAL_MAIS[i] : null;
    var ref = deHoje ? tema[0] : d[1];
    var cap = deHoje ? ref.replace(/:.*$/, '') : d[2];
    var sobre = (window.VERSICULO_SOBRE && VERSICULO_SOBRE[ref]) || (function () { for (var k = 0; k < DEVOCIONAL.length; k++) if (DEVOCIONAL[k][1] === ref && DEVOCIONAL_MAIS) return DEVOCIONAL_MAIS[k][0]; return ''; })();
    var yt = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(T('pregação') + ' ' + R(ref));
    var m = MUSICAS.length ? MUSICAS[sorteio(s + 7, MUSICAS.length)] : null;
    var f = PARA_VER.length ? PARA_VER[sorteio(Math.floor(dia / 7) + extra, PARA_VER.length)] : null;
    var verso = window.BD_VERSO ? BD_VERSO(R(ref)) : '';
    var data = hoje.toLocaleDateString(window.I18N ? I18N.html() : 'pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    dv.innerHTML = '<article class="dev-cartao">' +
      '<p class="dev-data">' + esc(extra ? T('Outro devocional') : data) + '</p>' +
      '<h3>' + esc(T(d[0])) + '</h3>' +
      '<blockquote class="dev-verso"><p id="dev-verso-txt">' + (verso ? '“' + esc(verso) + '”' : esc(T('Carregando o versículo...'))) + '</p><cite>' + esc(R(ref)) + '</cite></blockquote>' +
      '<ol class="dev-passos">' +
      '<li><b>' + esc(T('Leia')) + '</b><div><span>' + esc(T('Leia o capítulo inteiro com calma.')) + '</span><button class="chip" type="button" data-ref="' + esc(R(cap)) + '">' + esc(R(cap)) + '</button></div></li>' +
      (sobre ? '<li><b>' + esc(T('Entenda')) + '</b><div><span><strong class="dev-sobre">' + esc(T('Sobre a palavra')) + ':</strong> ' + esc(T(sobre)) + '</span></div></li>' : '') +
      '<li><b>' + esc(T('Pense')) + '</b><div><span>' + esc(T(d[3])) + '</span></div></li>' +
      (m ? '<li><b>' + esc(T('Ouça')) + '</b><div><span>' + esc(T('Um louvor para ouvir hoje:')) + '</span><button class="chip" type="button" data-louvor="' + esc(m[0][0]) + '" data-lista="' + m[1] + '" data-nome="' + esc(m[0][1]) + '">♪ ' + esc(m[0][1]) + ' · ' + esc(m[0][2]) + '</button></div></li>' : '') +
      (mais ? '<li><b>' + esc(T('Jogue')) + '</b><div><span>' + esc(T('Um jogo sobre este tema:')) + '</span><a class="chip" href="atividades#' + mais[1] + '">🎮 ' + esc(T(mais[2])) + '</a></div></li>' : '') +
      '<li><b>' + esc(T('Ore')) + '</b><div><span class="dev-oracao">' + esc(T(d[4])) + '</span></div></li>' +
      '<li><b>' + esc(T('Assista')) + '</b><div><span>' + esc(T('Uma pregação sobre este texto, ou o filme da semana:')) + '</span><a class="chip" href="' + yt + '" target="_blank" rel="noopener">▶ ' + esc(T('Pregações sobre {r} no YouTube', { r: R(ref) })) + '</a>' +
        (f ? '<a class="chip" href="#filmes" data-filme="' + esc(f[1]) + '">🎬 ' + esc(titulo(f)) + '</a>' : '') + '</div></li>' +
      '</ol>' +
      '<div class="btns"><button class="btn sol mini" type="button" id="dev-ouvir">' + esc(T('Ouvir o devocional')) + '</button>' +
      '<button class="btn whats mini" type="button" id="dev-whats">' + (window.BD_CONTATO ? BD_CONTATO.ICO_WHATS : '') + esc(T('Mandar no WhatsApp')) + '</button>' +
      '<button class="btn mini" type="button" id="dev-video">🎬 ' + esc(T('Criar vídeo')) + '</button>' +
      '<button class="btn clara mini" type="button" id="dev-outro">' + esc(T('Sortear outro')) + '</button></div>' +
      '</article>';
    dv.dataset.verso = R(ref);
    dv.dataset.i = i;
    dv.dataset.cap = R(cap);
    dv.dataset.sobre = sobre;
    dv.dataset.refPt = ref;
  }
  /* o criador de vídeo só é carregado quando a pessoa pede */
  function carregar(src) {
    return new Promise(function (ok, no) {
      if (document.querySelector('script[src^="' + src + '"]')) return ok();
      var s = document.createElement('script'); s.src = src + '?v=' + (window.I18N ? I18N.versao : ''); s.onload = function () { ok(); }; s.onerror = function () { s.remove(); no(); }; document.body.appendChild(s);
    });
  }
  function video(bt) {
    var d = DEVOCIONAL[+dv.dataset.i], v = window.BD_VERSO ? BD_VERSO(dv.dataset.verso) : '';
    if (!v) { bt.setAttribute('aria-busy', 'true'); bt.disabled = true; var n = 0, e = setInterval(function () { v = window.BD_VERSO ? BD_VERSO(dv.dataset.verso) : ''; if (v || ++n > 60) { clearInterval(e); bt.disabled = false; bt.removeAttribute('aria-busy'); if (v) video(bt); } }, 200); return; }
    bt.disabled = true;
    carregar('js/devocional-midia.js').then(function () { return carregar('js/devocional-video.js'); }).then(function () {
      VideoDevocional.abrir({ i: +dv.dataset.i, ref: dv.dataset.refPt, refTela: dv.dataset.verso, verso: v, titulo: T(d[0]), sobre: dv.dataset.sobre ? T(dv.dataset.sobre) : '', pense: T(d[3]), ore: T(d[4]) });
    }).catch(function () { alert(T('Não deu para abrir o criador de vídeo. Confira a internet e tente de novo.')); }).then(function () { bt.disabled = false; });
  }
  function textoDevocional() {
    var d = DEVOCIONAL[+dv.dataset.i];
    var v = $('#dev-verso-txt').textContent;
    var sobre = dv.dataset.sobre;
    return [T(d[0]), v + ' (' + dv.dataset.verso + ')', T('Leia') + ': ' + dv.dataset.cap, (sobre ? T(sobre) + ' ' : '') + T(d[3]), T(d[4])];
  }
  if (dv) {
    devocional();
    window.addEventListener('bd-biblia', function () {
      var p = $('#dev-verso-txt'), t = window.BD_VERSO && BD_VERSO(dv.dataset.verso);
      if (p && t) p.textContent = '“' + t + '”';
    });
    dv.addEventListener('click', function (e) {
      if (e.target.closest('#dev-outro')) { extra++; Interacao.parar(); devocional(); return; }
      var bv = e.target.closest('#dev-video'); if (bv) { video(bv); return; }
      if (e.target.closest('#dev-ouvir')) {
        if (Interacao.falando()) { Interacao.parar(); return; }
        Interacao.narrar(textoDevocional());
        return;
      }
      if (e.target.closest('#dev-whats')) {
        var x = textoDevocional();
        window.BD_CONTATO && BD_CONTATO.whats('*' + T('Devocional de hoje') + ': ' + x[0] + '*\n\n' + x[1] + '\n\n' + x[2] + '\n' + x[3] + '\n🙏 ' + x[4] + '\n\n' + SITE + '/#devocional');
        return;
      }
      var fl = e.target.closest('[data-filme]');
      if (fl) setTimeout(function () { var c = document.querySelector('.filme[data-orig="' + fl.dataset.filme + '"]'); if (c) { c.classList.add('realce'); setTimeout(function () { c.classList.remove('realce'); }, 2500); } }, 500);
    });
  }

  /* ---------- filmes e séries ---------- */
  function titulo(f) { return L === 'pt' ? f[0] : f[1]; }
  var BUSCA = { pt: 'br/busca', en: 'us/search', es: 'es/buscar', fr: 'fr/recherche' };
  var PARA = { c: 'Crianças', j: 'Jovens', f: 'Família' };
  var fl = $('#filmes-lista'), filtro = 'todos';
  function filmes() {
    if (!fl || !window.FILMES) return;
    fl.innerHTML = FILMES.filter(function (f) { return filtro === 'todos' || f[3] === filtro; }).map(function (f) {
      var link = f[5], bt;
      if (link.charAt(0) === '#') bt = '<a class="btn mini" href="' + link + '">' + esc(T('Assistir aqui no site')) + '</a>';
      else if (link) bt = '<a class="btn mini verde" href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(T('Assistir de graça')) + '</a>';
      else bt = '<a class="btn mini clara" href="https://www.justwatch.com/' + BUSCA[L] + '?q=' + encodeURIComponent(L === 'pt' ? f[0] : f[1]) + '" target="_blank" rel="noopener">' + esc(T('Onde assistir')) + '</a>';
      return '<article class="filme" data-orig="' + esc(f[1]) + '" style="--c:' + ({ c: '#ffc83a', j: '#c9a3e6', f: '#3aa6dd' }[f[3]]) + '">' +
        '<div class="filme-ico" aria-hidden="true">' + (f[6] ? '📺' : '🎬') + '</div>' +
        '<div class="filme-txt"><h3>' + esc(titulo(f)) + '</h3>' +
        '<p class="filme-info"><span class="filme-para">' + esc(T(PARA[f[3]])) + '</span> ' + esc(T(f[6] ? 'Série' : 'Filme')) + ' · ' + f[2] + (L === 'pt' && f[1] !== f[0] ? ' · <i>' + esc(f[1]) + '</i>' : '') + '</p>' +
        '<p>' + esc(T(f[4])) + '</p>' + bt + '</div></article>';
    }).join('');
  }
  var ff = $('#filmes-filtro');
  if (ff) {
    ff.innerHTML = [['todos', 'Todos'], ['c', 'Crianças'], ['j', 'Jovens'], ['f', 'Família']].map(function (x) { return '<button class="chip" type="button" data-ff="' + x[0] + '" aria-pressed="' + (x[0] === filtro) + '">' + esc(T(x[1])) + '</button>'; }).join('');
    ff.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ff]'); if (!b) return;
      filtro = b.dataset.ff;
      ff.querySelectorAll('[data-ff]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      filmes();
    });
  }
  filmes();
})();
