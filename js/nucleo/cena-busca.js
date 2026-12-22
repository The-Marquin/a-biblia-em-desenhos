/* Núcleo: motor "encontre na cena". Uma ilustração SVG (320×200) com coisas escondidas para tocar.
   Busca.criar(el, {
     cena,                         desenho do cenário, por baixo
     alvos: [{ x, y, r, svg, nome }],   o que achar (o svg do alvo já vai desenhado na cena, se houver)
     frente,                       desenho por cima dos alvos (arbustos, pedras: ajuda a esconder)
     cena2, alvos2 (modo diferenças): a segunda figura; cada alvo vale nos dois lados
     titulo, dica, ajuda (segundos até a lupa poder ajudar), aoAchar(alvo, estado), aoFim(estado)
   }) → { parar(), estado }    estado: achados, erros, ajudas */
var Busca = (function () {
  var T = BD.T, esc = BD.esc;
  var VOZ = window.Interacao;
  function som(n) { try { if (VOZ && VOZ.som[n]) VOZ.som[n](); } catch (e) { } }

  function criar(el, o) {
    var est = { achados: 0, erros: 0, ajudas: 0, total: o.alvos.length };
    var dif = !!o.cena2;
    function figura(cena, alvos, frente, lado) {
      return '<svg class="bs-svg" data-lado="' + lado + '" viewBox="0 0 320 200" tabindex="0" role="img" aria-label="' + esc((o.titulo ? o.titulo + '. ' : '') + T('No teclado: as setas movem a lupa e Enter procura.')) + '">' + cena +
        (alvos || []).map(function (a) { return a.svg || ''; }).join('') + (frente || '') +
        '<g class="bs-marcas"></g><g class="bs-mira" transform="translate(160 100)"><circle r="13"/><path d="M-4 0h8M0-4v8"/></g></svg>';
    }
    el.innerHTML = '<div class="bs' + (dif ? ' bs-dif' : '') + '">' +
      '<div class="contador bs-hud"><span>' + esc(T('Encontrados')) + ' <b class="bs-n">0/' + est.total + '</b></span>' +
      '<button class="chip bs-lupa" type="button" disabled>🔍 ' + esc(T('Ajuda')) + '</button></div>' +
      (o.dica ? '<p class="bs-dica">' + esc(o.dica) + '</p>' : '') +
      '<div class="bs-figuras">' + figura(o.cena, dif ? o.alvos1 : o.alvos, o.frente, 1) + (dif ? figura(o.cena2, o.alvos2, o.frente2, 2) : '') + '</div>' +
      (o.lista !== false && !dif ? '<ul class="bs-lista">' + o.alvos.map(function (a, i) { return '<li data-i="' + i + '">' + esc(a.nome || '?') + '</li>'; }).join('') + '</ul>' : '') + '</div>';
    /* numa aventura, a busca vem depois de outra tela: mostra desde o começo, com a explicação que fica em cima */
    if (window.Painel && el.parentElement) Painel.subir(el.parentElement);
    var achado = o.alvos.map(function () { return false; });
    var lupa = el.querySelector('.bs-lupa'), hN = el.querySelector('.bs-n'), vivo = true;
    var espera = (o.ajuda || 20) * 1000, timer = 0;
    function liberaLupa() { clearTimeout(timer); lupa.disabled = true; timer = setTimeout(function () { if (vivo) lupa.disabled = false; }, espera); }
    liberaLupa();

    function marca(i, classe) {
      var a = o.alvos[i];
      el.querySelectorAll('.bs-marcas').forEach(function (g) {
        g.insertAdjacentHTML('beforeend', '<circle class="' + classe + '" cx="' + a.x + '" cy="' + a.y + '" r="' + (a.r + 4) + '"/>');
      });
    }
    function ponto(svg, e) {
      var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
      var m = svg.getScreenCTM(); if (!m) return null;
      return p.matrixTransform(m.inverse());
    }
    el.querySelector('.bs-figuras').addEventListener('click', function (e) {
      var svg = e.target.closest('.bs-svg'); if (!svg) return;
      procurar(svg, ponto(svg, e));
    });
    /* teclado: a lupa anda com as setas (Shift anda mais) e Enter ou espaço procura onde ela está */
    var mira = { x: 160, y: 100 };
    el.querySelector('.bs-figuras').addEventListener('keydown', function (e) {
      var svg = e.target.closest('.bs-svg'); if (!svg) return;
      var passo = e.shiftKey ? 30 : 10, d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (d) {
        e.preventDefault();
        mira.x = Math.max(6, Math.min(314, mira.x + d[0] * passo)); mira.y = Math.max(6, Math.min(194, mira.y + d[1] * passo));
        el.querySelectorAll('.bs-mira').forEach(function (g) { g.setAttribute('transform', 'translate(' + mira.x + ' ' + mira.y + ')'); });
      } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); procurar(svg, { x: mira.x, y: mira.y }); }
    });
    function procurar(svg, p) {
      if (!p || est.achados === est.total) return;
      var melhor = -1, dist = 1e9;
      o.alvos.forEach(function (a, i) {
        if (achado[i]) return;
        var d = Math.hypot(p.x - a.x, p.y - a.y);
        if (d < (a.r + 8) && d < dist) { melhor = i; dist = d; }
      });
      if (melhor >= 0) {
        achado[melhor] = true; est.achados++;
        marca(melhor, 'bs-ok'); som('acerto');
        var li = el.querySelector('.bs-lista [data-i="' + melhor + '"]'); if (li) li.classList.add('ok');
        hN.textContent = est.achados + '/' + est.total;
        if (o.aoAchar) o.aoAchar(o.alvos[melhor], est);
        if (est.achados === est.total) { clearTimeout(timer); lupa.disabled = true; setTimeout(function () { if (vivo && o.aoFim) o.aoFim(est); }, 900); }
        else liberaLupa();
      } else {
        est.erros++; som('erro');
        svg.querySelector('.bs-marcas').insertAdjacentHTML('beforeend', '<text class="bs-x" x="' + p.x.toFixed(0) + '" y="' + (p.y + 6).toFixed(0) + '" text-anchor="middle">✗</text>');
        var x = svg.querySelector('.bs-marcas .bs-x:last-child');
        setTimeout(function () { if (x) x.remove(); }, 600);
      }
    }
    lupa.onclick = function () {
      var i = achado.indexOf(false); if (i < 0) return;
      est.ajudas++; som('brilho'); marca(i, 'bs-pista');
      setTimeout(function () { el.querySelectorAll('.bs-pista').forEach(function (c) { c.remove(); }); }, 2200);
      liberaLupa();
    };
    return { estado: est, parar: function () { vivo = false; clearTimeout(timer); } };
  }
  return { criar: criar };
})();
