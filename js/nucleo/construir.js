/* Núcleo: motor "construir". Arrastar (ou tocar e depois tocar no lugar) cada peça até onde ela encaixa.
   Construir.criar(el, {
     cena,                                desenho de fundo (SVG 320×200)
     pecas: [{ id, nome, svg, x, y, r }],  svg: a peça já na posição final; x, y, r: onde ela encaixa
     emOrdem,                             só aceita a próxima peça da lista
     pedido(i),                           texto do que pôr agora (quando emOrdem)
     dica, titulo, aoEncaixar(peca, estado) (pode devolver um texto para mostrar), aoFim(estado)
   }) → { parar(), estado }     estado: postas, erros */
var Construir = (function () {
  var T = BD.T, esc = BD.esc;
  var VOZ = window.Interacao;
  function som(n) { try { if (VOZ && VOZ.som[n]) VOZ.som[n](); } catch (e) { } }

  function criar(el, o) {
    var est = { postas: 0, erros: 0, total: o.pecas.length };
    var feita = o.pecas.map(function () { return false; });
    function icone(p) {
      var r = (p.r || 24) * 1.25;
      return '<svg viewBox="' + (p.x - r) + ' ' + (p.y - r) + ' ' + (2 * r) + ' ' + (2 * r) + '" aria-hidden="true">' + p.svg + '</svg>';
    }
    el.innerHTML = '<div class="cs">' +
      '<div class="contador cs-hud"><span>' + esc(T('Peças')) + ' <b class="cs-n">0/' + est.total + '</b></span></div>' +
      '<p class="cs-pedido" aria-live="polite"></p>' +
      '<div class="cs-area"><svg class="cs-svg" viewBox="0 0 320 200" ' + (o.titulo ? 'role="img" aria-label="' + esc(o.titulo) + '"' : 'aria-hidden="true"') + '>' + (o.cena || '') +
      '<g class="cs-alvos">' + o.pecas.map(function (p, i) { return '<circle class="cs-alvo" data-i="' + i + '" cx="' + p.x + '" cy="' + p.y + '" r="' + (p.r || 24) + '"/>'; }).join('') + '</g>' +
      '<g class="cs-postas"></g></svg></div>' +
      '<p class="cs-msg" aria-live="polite" hidden></p>' +
      '<div class="cs-bandeja">' + BD.embaralhar(o.pecas.map(function (p, i) { return i; })).map(function (i) {
        var p = o.pecas[i];
        return '<button class="cs-peca" type="button" data-i="' + i + '">' + icone(p) + '<span>' + esc(p.nome) + '</span></button>';
      }).join('') + '</div>' +
      (o.dica ? '<p class="cs-dica">' + esc(o.dica) + '</p>' : '') + '</div>';
    var svg = el.querySelector('.cs-svg'), postas = el.querySelector('.cs-postas'), pedido = el.querySelector('.cs-pedido'), hN = el.querySelector('.cs-n');
    var escolhida = -1, vivo = true;

    function proxima() { return feita.indexOf(false); }
    function atualizar() {
      hN.textContent = est.postas + '/' + est.total;
      var i = proxima();
      pedido.textContent = i < 0 ? '' : o.emOrdem && o.pedido ? o.pedido(i) : (escolhida >= 0 ? T('Agora toque no lugar certo do desenho.') : T('Arraste uma peça até o lugar dela, ou toque na peça e depois no desenho.'));
      el.querySelectorAll('.cs-alvo').forEach(function (c) { c.classList.toggle('mostra', escolhida >= 0 && !feita[+c.dataset.i]); });
    }
    function selecionar(i) {
      escolhida = i;
      el.querySelectorAll('.cs-peca').forEach(function (b) { b.classList.toggle('sel', +b.dataset.i === i); });
      atualizar();
    }
    function ponto(e) {
      var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
      var m = svg.getScreenCTM(); return m ? p.matrixTransform(m.inverse()) : null;
    }
    /* tenta encaixar a peça i no ponto q (coordenadas do desenho) */
    function soltar(i, q) {
      if (i < 0 || feita[i] || !q) return false;
      var p = o.pecas[i];
      if (q.x < -10 || q.x > 330 || q.y < -10 || q.y > 210) return false;
      var certo = Math.hypot(q.x - p.x, q.y - p.y) < (p.r || 24) + 14 && (!o.emOrdem || i === proxima());
      if (!certo) {
        est.erros++; som('erro');
        var b = el.querySelector('.cs-peca[data-i="' + i + '"]'); if (b) { b.classList.add('errado'); setTimeout(function () { b.classList.remove('errado'); }, 450); }
        if (o.emOrdem && i !== proxima() && o.pedido) { pedido.classList.add('pisca'); setTimeout(function () { pedido.classList.remove('pisca'); }, 600); }
        return true;
      }
      feita[i] = true; est.postas++;
      postas.insertAdjacentHTML('beforeend', '<g class="cs-entra">' + p.svg + '</g>');
      var bt = el.querySelector('.cs-peca[data-i="' + i + '"]'); if (bt) bt.remove();
      som('acerto'); selecionar(-1);
      var txt = o.aoEncaixar && o.aoEncaixar(p, est), msg = el.querySelector('.cs-msg');
      if (txt) { msg.textContent = txt; msg.hidden = false; msg.classList.remove('entra'); void msg.offsetWidth; msg.classList.add('entra'); }
      if (est.postas === est.total) setTimeout(function () { if (vivo && o.aoFim) o.aoFim(est); }, 700);
      return true;
    }

    /* arrastar uma peça da bandeja (com um fantasma seguindo o dedo) */
    var arr = null;
    el.querySelector('.cs-bandeja').addEventListener('pointerdown', function (e) {
      var b = e.target.closest('.cs-peca'); if (!b) return;
      arr = { i: +b.dataset.i, x0: e.clientX, y0: e.clientY, b: b, fant: null, id: e.pointerId };
      try { b.setPointerCapture(e.pointerId); } catch (er) { }
    });
    el.addEventListener('pointermove', function (e) {
      if (!arr || e.pointerId !== arr.id) return;
      if (!arr.fant && Math.hypot(e.clientX - arr.x0, e.clientY - arr.y0) > 8) {
        arr.fant = arr.b.cloneNode(true); arr.fant.classList.add('cs-fantasma'); document.body.appendChild(arr.fant);
        arr.b.classList.add('arrastando');
      }
      if (arr.fant) { arr.fant.style.left = e.clientX + 'px'; arr.fant.style.top = e.clientY + 'px'; e.preventDefault(); }
    });
    function fimArraste(e) {
      if (!arr || e.pointerId !== arr.id) return;
      var a = arr; arr = null;
      if (a.fant) {
        a.fant.remove(); a.b.classList.remove('arrastando');
        var r = svg.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) soltar(a.i, ponto(e));
      } else selecionar(escolhida === a.i ? -1 : a.i);
    }
    el.addEventListener('pointerup', fimArraste);
    el.addEventListener('pointercancel', function (e) { if (arr && arr.fant) { arr.fant.remove(); arr.b.classList.remove('arrastando'); } arr = null; });
    /* tocar na peça e depois no desenho */
    svg.addEventListener('click', function (e) { if (escolhida >= 0) soltar(escolhida, ponto(e)); });
    /* teclado: Enter na peça e depois Enter num lugar (os lugares viram botões) */
    el.querySelector('.cs-bandeja').addEventListener('keydown', function (e) {
      var b = e.target.closest('.cs-peca'); if (!b || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault(); var i = +b.dataset.i; soltar(i, { x: o.pecas[i].x, y: o.pecas[i].y });
    });
    atualizar();
    return { estado: est, parar: function () { vivo = false; el.querySelectorAll('.cs-fantasma').forEach(function (f) { f.remove(); }); document.querySelectorAll('.cs-fantasma').forEach(function (f) { f.remove(); }); } };
  }
  return { criar: criar };
})();
