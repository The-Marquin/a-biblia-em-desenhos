/* Núcleo: motor de arcade (pegar o que cai ou passa). Palco em SVG 320×200, com os desenhos de desenhos.js.
   Arcade.criar(el, {
     fundo,                       desenho do cenário (SVG)
     jogador: { svg, y, larg, alt,      o que a pessoa move (toque, arrastar, setas ou W A S D)
       cima, baixo,                 faixa em que pode subir e descer (sem isso, só anda para os lados)
       topo, corda },               topo: desenho que só anda para os lados (o barco); corda: y de onde sai a corda até o jogador
     nasce(t),                    devolve um item novo { svg, x, y, vx, vy, r, bom, pontos, rotulo, gira (graus por segundo) } ou null
     intervalo,                   segundos entre um item e outro (pode ser função do tempo)
     tempo,                       duração em segundos (0 = sem tempo)
     vidas,                       quantos itens ruins podem ser pegos (0 = sem vidas)
     aoPegar(item, estado), aoFim(estado)
   }) → { parar(), estado }
   O estado tem pontos, pegos, errados, restante. */
var Arcade = (function () {
  var T = BD.T, esc = BD.esc;
  var NS = 'http://www.w3.org/2000/svg';
  var VOZ = window.Interacao;
  function som(n) { try { if (VOZ && VOZ.som[n]) VOZ.som[n](); } catch (e) { } }

  function criar(el, o) {
    var est = { pontos: 0, pegos: 0, errados: 0, vidas: o.vidas || 0, restante: o.tempo || 0, acabou: false, pausa: false };
    var jg = o.jogador, W = 320, H = 200, vert = jg.cima != null && jg.baixo != null;
    el.innerHTML = '<div class="ar">' +
      '<div class="contador ar-hud"><span>' + esc(T('Pontos')) + ' <b class="ar-pts">0</b></span>' +
      (o.tempo ? '<span>⏱ <b class="ar-tempo">' + o.tempo + '</b></span>' : '') +
      (o.vidas ? '<span class="ar-vidas" aria-label="' + esc(T('Vidas')) + '"></span>' : '') +
      '<button class="chip ar-pausa" type="button" aria-pressed="false">⏸ ' + esc(T('Pausa')) + '</button></div>' +
      '<div class="ar-palco"><svg class="ar-svg" viewBox="0 0 320 200" ' + (o.rotulo ? 'role="img" aria-label="' + esc(o.rotulo) + '"' : 'aria-hidden="true"') + '>' + (o.fundo || '') +
      '<g class="ar-itens"></g>' + (jg.topo ? '<g class="ar-topo">' + jg.topo + '</g>' : '') + (jg.corda != null ? '<line class="ar-corda" stroke="#7a4a24" stroke-width="2"/>' : '') + '<g class="ar-jog">' + jg.svg + '</g><g class="ar-fx"></g></svg>' +
      '<div class="ar-aviso" hidden></div></div>' +
      '<div class="ar-bts"><button class="btn clara ar-esq" type="button" aria-label="' + esc(T('Para a esquerda')) + '">◀</button>' +
      (vert ? '<button class="btn clara ar-sobe" type="button" aria-label="' + esc(T('Para cima')) + '">▲</button><button class="btn clara ar-desce" type="button" aria-label="' + esc(T('Para baixo')) + '">▼</button>' : '') +
      '<button class="btn clara ar-dir" type="button" aria-label="' + esc(T('Para a direita')) + '">▶</button></div>' +
      (o.dica ? '<p class="ar-dica">' + esc(o.dica) + '</p>' : '') + '</div>';
    var svg = el.querySelector('.ar-svg'), gItens = el.querySelector('.ar-itens'), gJog = el.querySelector('.ar-jog'), gFx = el.querySelector('.ar-fx');
    var hPts = el.querySelector('.ar-pts'), hTempo = el.querySelector('.ar-tempo'), hVidas = el.querySelector('.ar-vidas');
    var aviso = el.querySelector('.ar-aviso'), btPausa = el.querySelector('.ar-pausa');
    var px = W / 2, alvo = null, alvoY = null, teclas = { e: 0, d: 0, c: 0, b: 0 }, itens = [], proximo = .6, t = 0, ultimo = 0, raf = 0, vivo = true;
    var larg = jg.larg || 40, alt = jg.alt || 24, py = jg.y || 170, qy = py, inclina = 0;
    var gTopo = el.querySelector('.ar-topo'), corda = el.querySelector('.ar-corda');
    function vidas() { if (hVidas) hVidas.textContent = '❤'.repeat(Math.max(0, est.vidas)) + '♡'.repeat(Math.max(0, (o.vidas || 0) - est.vidas)); }
    vidas();

    /* controles: tocar/arrastar no palco, botões ◀ ▲ ▼ ▶ e setas do teclado (ou W A S D) */
    function paraX(e) { var r = svg.getBoundingClientRect(); return (e.clientX - r.left) / r.width * W; }
    function paraY(e) { var r = svg.getBoundingClientRect(); return (e.clientY - r.top) / r.height * H; }
    var segura = false;
    svg.addEventListener('pointerdown', function (e) { segura = true; alvo = paraX(e); alvoY = vert ? paraY(e) : null; try { svg.setPointerCapture(e.pointerId); } catch (er) { } e.preventDefault(); });
    svg.addEventListener('pointermove', function (e) { if (segura || e.pointerType === 'mouse') { alvo = paraX(e); if (vert) alvoY = paraY(e); } });
    svg.addEventListener('pointerup', function () { segura = false; });
    svg.addEventListener('pointercancel', function () { segura = false; });
    function botao(sel, k) {
      var b = el.querySelector(sel);
      b.addEventListener('pointerdown', function (e) { teclas[k] = 1; alvo = null; alvoY = null; e.preventDefault(); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { teclas[k] = 0; }); });
    }
    botao('.ar-esq', 'e'); botao('.ar-dir', 'd');
    if (vert) { botao('.ar-sobe', 'c'); botao('.ar-desce', 'b'); }
    function tecla(e, v) {
      var k = { ArrowLeft: 'e', ArrowRight: 'd', a: 'e', d: 'd', A: 'e', D: 'd', ArrowUp: 'c', ArrowDown: 'b', w: 'c', s: 'b', W: 'c', S: 'b' }[e.key];
      if ((k === 'c' || k === 'b') && !vert) return;
      if (!k || el.closest('section').hidden) return;
      teclas[k] = v; alvo = null; alvoY = null; if (v) e.preventDefault();
    }
    var baixa = function (e) { tecla(e, 1); }, sobe = function (e) { tecla(e, 0); };
    addEventListener('keydown', baixa); addEventListener('keyup', sobe);
    btPausa.onclick = function () { est.pausa = !est.pausa; btPausa.setAttribute('aria-pressed', est.pausa); btPausa.innerHTML = (est.pausa ? '▶ ' + esc(T('Continuar')) : '⏸ ' + esc(T('Pausa'))); };
    var aoEsconder = function () { if (document.hidden && !est.pausa && !est.acabou) btPausa.onclick(); };
    document.addEventListener('visibilitychange', aoEsconder);

    function texto(x, y, s, cor) {
      var g = document.createElementNS(NS, 'text');
      g.setAttribute('x', x); g.setAttribute('y', y); g.setAttribute('text-anchor', 'middle'); g.setAttribute('class', 'ar-voa');
      g.setAttribute('fill', cor); g.textContent = s; gFx.appendChild(g);
      setTimeout(function () { g.remove(); }, 700);
    }
    function mostrar(msg) { aviso.textContent = msg; aviso.hidden = false; clearTimeout(mostrar.t); mostrar.t = setTimeout(function () { aviso.hidden = true; }, 1400); }

    function passo(agora) {
      if (!vivo) return;
      var dt = Math.min(.05, (agora - (ultimo || agora)) / 1000); ultimo = agora;
      var visivel = !el.closest('section').hidden;
      if (visivel && !est.pausa && !est.acabou) {
        t += dt;
        /* jogador */
        var v = 0, vy = 0;
        if (teclas.e || teclas.d) v = (teclas.d - teclas.e) * 190 * dt;
        else if (alvo != null) { var dx = alvo - px; v = Math.sign(dx) * Math.min(Math.abs(dx), 260 * dt); }
        if (vert) {
          if (teclas.c || teclas.b) vy = (teclas.b - teclas.c) * 150 * dt;
          else if (alvoY != null) { var dy = alvoY - qy; vy = Math.sign(dy) * Math.min(Math.abs(dy), 220 * dt); }
          qy = Math.max(jg.cima, Math.min(jg.baixo, qy + vy));
        }
        var px0 = px; px = Math.max(larg / 2, Math.min(W - larg / 2, px + v));
        /* o que a pessoa move inclina um pouco para o lado em que anda, como um cesto balançando */
        inclina += (Math.max(-9, Math.min(9, (px - px0) / (dt || 1) / 22)) - inclina) * Math.min(1, dt * 10);
        gJog.setAttribute('transform', 'translate(' + (px - W / 2).toFixed(1) + ' ' + (qy - py).toFixed(1) + ') rotate(' + inclina.toFixed(1) + ' ' + W / 2 + ' ' + py + ')');
        if (gTopo) gTopo.setAttribute('transform', 'translate(' + (px - W / 2).toFixed(1) + ' 0)');
        if (corda) { corda.setAttribute('x1', px.toFixed(1)); corda.setAttribute('x2', px.toFixed(1)); corda.setAttribute('y1', jg.corda); corda.setAttribute('y2', (qy - alt / 2).toFixed(1)); }
        /* itens novos */
        proximo -= dt;
        if (proximo <= 0) {
          var n = o.nasce(t, est);
          proximo = typeof o.intervalo === 'function' ? o.intervalo(t) : (o.intervalo || 1);
          if (n) {
            n.g = document.createElementNS(NS, 'g');
            n.g.innerHTML = n.svg + (n.rotulo ? '<text class="ar-rotulo" y="' + ((n.r || 12) + 12) + '" text-anchor="middle">' + esc(n.rotulo) + '</text>' : '');
            gItens.appendChild(n.g); itens.push(n);
          }
        }
        /* mover e pegar */
        for (var i = itens.length - 1; i >= 0; i--) {
          var it = itens[i];
          it.x += (it.vx || 0) * dt; it.y += (it.vy || 0) * dt;
          if (it.onda) it.y += Math.sin(t * 3 + it.x / 30) * it.onda * dt;
          if (it.gira) it.ang = (it.ang || 0) + it.gira * dt;
          it.g.setAttribute('transform', 'translate(' + it.x.toFixed(1) + ' ' + it.y.toFixed(1) + ')' + (it.gira ? ' rotate(' + it.ang.toFixed(0) + ')' : ''));
          var r = it.r || 12;
          if (Math.abs(it.x - px) < larg / 2 + r * .6 && Math.abs(it.y - qy) < alt / 2 + r * .6) {
            it.g.remove(); itens.splice(i, 1);
            if (it.bom !== false) { est.pontos += it.pontos || 1; est.pegos++; som('brilho'); texto(it.x, it.y - 6, '+' + (it.pontos || 1), '#2f7d32'); }
            else {
              est.errados++; som('erro'); texto(it.x, it.y - 6, '✗', '#d23f2f');
              if (o.vidas) { est.vidas--; vidas(); if (est.vidas <= 0) fim(); }
              if (it.aviso) mostrar(it.aviso);
            }
            hPts.textContent = est.pontos;
            if (o.aoPegar) o.aoPegar(it, est);
          } else if (it.y > H + 30 || it.y < -40 || it.x < -50 || it.x > W + 50) { it.g.remove(); itens.splice(i, 1); }
        }
        if (o.tempo) {
          var rest = Math.max(0, Math.ceil(o.tempo - t));
          if (rest !== est.restante) { est.restante = rest; hTempo.textContent = rest; if (rest <= 5 && rest > 0) som('toque'); }
          if (t >= o.tempo) fim();
        }
        if (o.acabou && o.acabou(est, t)) fim();
      }
      raf = requestAnimationFrame(passo);
    }
    function fim() {
      if (est.acabou) return;
      est.acabou = true;
      setTimeout(function () { if (vivo && o.aoFim) { parar(); o.aoFim(est); } }, 500);
    }
    function parar() {
      vivo = false; cancelAnimationFrame(raf);
      removeEventListener('keydown', baixa); removeEventListener('keyup', sobe);
      document.removeEventListener('visibilitychange', aoEsconder);
    }
    raf = requestAnimationFrame(passo);
    return { parar: parar, estado: est, mostrar: mostrar };
  }
  return { criar: criar };
})();
