/* Núcleo: motor "mundo". Um mapa maior que a tela, em SVG, com a câmera seguindo quem joga.
   Andar: tocar e segurar (ou arrastar) no mapa, ou setas / W A S D.
   Mundo.criar(el, {
     largura, altura,             tamanho do mapa (a tela mostra 320×200 dele)
     fundo,                       desenho do mapa inteiro
     jogador: { x, y, svg },      svg desenhado em volta de (0, 0)
     objetos: [{ id, x, y, svg, raio }],
     bloqueado(x, y),             true onde não dá para andar (água, por exemplo)
     alvo(),                      { x, y } para onde a seta aponta (ou null)
     perto(obj),                  quando chega perto de um objeto
     rotulo
   }) → { parar, tirar(id), por(obj), pausar(sim), painel(fn), seguir(svg), entrar(x, y), vestir(svg), jogador }
   vestir(svg): troca o desenho de quem joga (o samaritano que põe o ferido no jumento).
   seguir(svg): põe alguém andando atrás de quem joga, em fila (os animais atrás de Noé).
   entrar(x, y): a fila anda até (x, y), um por um, e some ali; devolve uma promessa.
   painel(fn): pausa o mapa, abre uma caixa por cima e chama fn(caixa); fecha quando a promessa de fn termina. */
var Mundo = (function () {
  var T = BD.T, esc = BD.esc;
  var NS = 'http://www.w3.org/2000/svg';

  function criar(el, o) {
    var W = o.largura, H = o.altura, VW = 320, VH = 200, vivo = true, pausa = false;
    el.innerHTML = '<div class="mu"><div class="mu-palco">' +
      '<svg class="mu-svg" viewBox="0 0 320 200" ' + (o.rotulo ? 'role="img" aria-label="' + esc(o.rotulo) + '"' : 'aria-hidden="true"') + '>' + o.fundo +
      '<g class="mu-objs"></g><g class="mu-jog"><g class="mu-seta"><path d="M0 -40 L9 -28 H3 V-20 H-3 V-28 H-9 Z" fill="#ffc83a" stroke="#22303c" stroke-width="2"/></g>' + '<g class="mu-eu"><g class="mu-pe">' + o.jogador.svg + '</g></g></g></svg>' +
      '<div class="mu-painel" hidden></div></div>' + '<div class="dpad" role="group" aria-label="' + esc(T('Andar')) + '">' + [['c', '▲', 'Para cima'], ['e', '◀', 'Para a esquerda'], ['d', '▶', 'Para a direita'], ['b', '▼', 'Para baixo']].map(function (b) { return '<button class="btn clara dpad-' + b[0] + '" type="button" data-k="' + b[0] + '" aria-label="' + esc(T(b[2])) + '">' + b[1] + '</button>'; }).join('') + '</div>' +
      '<p class="mu-dica">' + esc(T('Toque e segure no mapa, ou use os botões, para andar (no computador, setas ou W A S D).')) + '</p></div>';
    var svg = el.querySelector('.mu-svg'), gObjs = el.querySelector('.mu-objs'), gJog = el.querySelector('.mu-jog'), seta = el.querySelector('.mu-seta');
    var caixa = el.querySelector('.mu-painel'), eu = el.querySelector('.mu-eu');
    var trilha = [], fila = [], entrando = null;
    var jog = { x: o.jogador.x, y: o.jogador.y, dir: 1 };
    var cam = { x: 0, y: 0 }, alvoToque = null, segura = false, teclas = {}, perto = {}, objs = {};

    function por(ob) {
      var g = document.createElementNS(NS, 'g');
      g.setAttribute('transform', 'translate(' + ob.x + ' ' + ob.y + ')');
      g.innerHTML = ob.svg; gObjs.appendChild(g);
      objs[ob.id] = { ob: ob, g: g };
    }
    function seguir(svgFila) {
      var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'mu-seg');
      g.innerHTML = '<g><g class="mu-pe">' + svgFila + '</g></g>'; gObjs.appendChild(g);
      fila.push({ g: g, x: jog.x, y: jog.y, dir: jog.dir });
    }
    function entrar(x, y) {
      return new Promise(function (ok) { if (!fila.length) { ok(); return; } entrando = { x: x, y: y, t: 0, ok: ok }; });
    }
    function moverFila(dt, andou) {
      if (andou) {
        var u = trilha[0];
        if (!u || Math.hypot(u.x - jog.x, u.y - jog.y) > 2) { trilha.unshift({ x: jog.x, y: jog.y }); if (trilha.length > 600) trilha.pop(); }
      }
      if (entrando) entrando.t += dt;
      for (var i = fila.length - 1; i >= 0; i--) {
        var f = fila[i], alvo, vel;
        if (entrando && entrando.t > i * .45) { alvo = entrando; vel = 80 * dt; }
        else { alvo = trilha[Math.min(trilha.length - 1, (i + 1) * 11)] || f; vel = 130 * dt; }
        var dx = alvo.x - f.x, dy = alvo.y - f.y, d = Math.hypot(dx, dy), mexe = d > 1;
        if (entrando && alvo === entrando && d < 4) { f.g.remove(); fila.splice(i, 1); continue; }
        if (mexe) { var k = Math.min(1, vel / d); f.x += dx * k; f.y += dy * k; if (Math.abs(dx) > .5) f.dir = dx > 0 ? 1 : -1; }
        f.g.setAttribute('transform', 'translate(' + f.x.toFixed(1) + ' ' + f.y.toFixed(1) + ')');
        f.g.firstChild.setAttribute('transform', 'scale(' + f.dir + ' 1)');
        f.g.classList.toggle('anda', mexe);
      }
      if (entrando && !fila.length) { var e = entrando; entrando = null; e.ok(); }
    }
    function tirar(id) { if (objs[id]) { objs[id].g.remove(); delete objs[id]; } }
    (o.objetos || []).forEach(por);

    function paraMundo(e) {
      var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
      var m = svg.getScreenCTM(); if (!m) return null;
      var q = p.matrixTransform(m.inverse()); return { x: q.x, y: q.y };
    }
    svg.addEventListener('pointerdown', function (e) { if (pausa) return; segura = true; alvoToque = paraMundo(e); try { svg.setPointerCapture(e.pointerId); } catch (er) { } e.preventDefault(); });
    svg.addEventListener('pointermove', function (e) { if (segura && !pausa) alvoToque = paraMundo(e); });
    var solta = function () { segura = false; };
    svg.addEventListener('pointerup', solta); svg.addEventListener('pointercancel', solta);
    var MAPA = { ArrowLeft: 'e', ArrowRight: 'd', ArrowUp: 'c', ArrowDown: 'b', a: 'e', d: 'd', w: 'c', s: 'b', A: 'e', D: 'd', W: 'c', S: 'b' };
    /* botões em cruz na tela (aparecem só em telas de toque) */
    [].forEach.call(el.querySelectorAll('.dpad button'), function (b) {
      var k = b.dataset.k;
      b.addEventListener('pointerdown', function (e) { if (pausa) return; teclas[k] = 1; alvoToque = null; e.preventDefault(); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { teclas[k] = 0; }); });
    });
    var baixa = function (e) { var k = MAPA[e.key]; if (!k || pausa || el.closest('section').hidden) return; teclas[k] = 1; alvoToque = null; e.preventDefault(); };
    var sobe = function (e) { var k = MAPA[e.key]; if (k) teclas[k] = 0; };
    addEventListener('keydown', baixa); addEventListener('keyup', sobe);

    var ultimo = 0, raf = 0;
    function passo(agora) {
      if (!vivo) return;
      var dt = Math.min(.05, (agora - (ultimo || agora)) / 1000); ultimo = agora;
      if (!pausa && !el.closest('section').hidden) {
        if (entrando) teclas = {}, alvoToque = null;
        var vx = (teclas.d || 0) - (teclas.e || 0), vy = (teclas.b || 0) - (teclas.c || 0);
        if (alvoToque) { var dx = alvoToque.x - jog.x, dy = alvoToque.y - jog.y, d = Math.hypot(dx, dy); if (d > 3) { vx = dx / d; vy = dy / d; } else if (!segura) alvoToque = null; }
        var m = Math.hypot(vx, vy);
        if (m) {
          var v = 95 * dt / m, nx = Math.max(8, Math.min(W - 8, jog.x + vx * v)), ny = Math.max(12, Math.min(H - 4, jog.y + vy * v));
          var b = o.bloqueado || function () { return false; };
          if (!b(nx, ny)) { jog.x = nx; jog.y = ny; } else if (!b(nx, jog.y)) jog.x = nx; else if (!b(jog.x, ny)) jog.y = ny; else alvoToque = null;
          if (Math.abs(vx) > .2) jog.dir = vx > 0 ? 1 : -1;
        }
        gJog.setAttribute('transform', 'translate(' + jog.x.toFixed(1) + ' ' + jog.y.toFixed(1) + ')');
        gJog.classList.toggle('anda', !!m);
        eu.setAttribute('transform', 'scale(' + jog.dir + ' 1)');
        moverFila(dt, !!m);
        /* câmera */
        var cx = Math.max(0, Math.min(W - VW, jog.x - VW / 2)), cy = Math.max(0, Math.min(H - VH, jog.y - VH / 2));
        cam.x += (cx - cam.x) * Math.min(1, dt * 6); cam.y += (cy - cam.y) * Math.min(1, dt * 6);
        svg.setAttribute('viewBox', cam.x.toFixed(1) + ' ' + cam.y.toFixed(1) + ' ' + VW + ' ' + VH);
        /* seta para o objetivo (só quando ele está fora da tela) */
        var a = o.alvo && o.alvo();
        var fora = a && (a.x < cam.x + 10 || a.x > cam.x + VW - 10 || a.y < cam.y + 10 || a.y > cam.y + VH - 10);
        seta.style.display = fora ? '' : 'none';
        if (fora) seta.setAttribute('transform', 'rotate(' + (Math.atan2(a.y - jog.y, a.x - jog.x) * 180 / Math.PI + 90).toFixed(0) + ')');
        /* encontros */
        Object.keys(objs).forEach(function (id) {
          var ob = objs[id].ob, d = Math.hypot(jog.x - ob.x, jog.y - ob.y) < (ob.raio || 22);
          if (d && !perto[id]) { perto[id] = true; if (o.perto) o.perto(ob); }
          else if (!d) perto[id] = false;
        });
      }
      raf = requestAnimationFrame(passo);
    }
    raf = requestAnimationFrame(passo);

    function painel(fn) {
      pausa = true; alvoToque = null; teclas = {}; segura = false;
      caixa.hidden = false; caixa.innerHTML = '';
      var dentro = document.createElement('div'); caixa.appendChild(dentro);
      return Promise.resolve(fn(dentro)).then(function (r) { caixa.hidden = true; caixa.innerHTML = ''; pausa = false; ultimo = 0; return r; });
    }
    function parar() { vivo = false; cancelAnimationFrame(raf); removeEventListener('keydown', baixa); removeEventListener('keyup', sobe); }
    function vestir(svgNovo) { eu.querySelector('.mu-pe').innerHTML = svgNovo; }
    return { parar: parar, tirar: tirar, por: por, painel: painel, seguir: seguir, entrar: entrar, vestir: vestir, jogador: jog, pausar: function (s) { pausa = s; } };
  }
  return { criar: criar };
})();
