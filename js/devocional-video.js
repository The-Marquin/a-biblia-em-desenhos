/* Vídeo do devocional (cerca de 1 minuto): animação desenhada num canvas e gravada pelo próprio navegador
   (MediaRecorder), sem enviar nada para fora. Música original de harpa, feita aqui (OfflineAudioContext).
   Narração e Libras: arquivos prontos em midia/devocional (só em português; js/devocional-midia.js traz as durações
   e a conta de cada texto: se o texto mudar, a fala ou o sinal antigo não entra no vídeo).
   VideoDevocional.abrir({ i, ref, verso, titulo, sobre, pense, ore }) abre a janela. */
var VideoDevocional = (function () {
  var T = window.I18N ? I18N.t : function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (m, n) { return v[n]; }) : s; };
  var PT = !window.I18N || I18N.lingua() === 'pt';
  var W = 720, H = 1280, L = '#22303c', TOTAL = 60;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var FONTE = '"Baloo 2", "Segoe UI", system-ui, sans-serif', TEXTO = 'Nunito, "Segoe UI", system-ui, sans-serif';
  /* o desenho da história que combina com cada tema (na ordem do DEVOCIONAL) */
  var CENA = ['Nicodemos visita Jesus à noite', 'Jesus acalma a tempestade', 'Jó confia em Deus', 'As mãos erguidas de Moisés', 'O filho que voltou', 'Os dez leprosos', 'O bom pastor',
    'Daniel na cova dos leões', 'Jesus anda sobre as águas', 'Marta e Maria', 'Zaqueu na árvore', 'A promessa a Abraão', 'A última ceia', 'Josias e o livro perdido', 'Nasce Jesus',
    'O bom samaritano', 'O Sermão do Monte', 'Saulo encontra Jesus', 'Deixem vir as crianças', 'Salomão e o templo', 'Timóteo, a mãe e a avó', 'O cego de nascença', 'José governa o Egito',
    'A cruz', 'Ele ressuscitou!', 'O semeador', 'A arca de Noé', 'A oferta da viúva', 'Jesus vai voltar', 'O rei Davi'];

  /* cenas em que o principal está no alto do desenho: onde cortar (0 = topo, 1 = base) */
  var ALTO = { 1: .3, 3: .66, 7: .72, 10: .62, 16: .3, 23: .12, 24: .68, 28: .1, 29: .8 };

  var slug = function (r) { return r.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  var conta = function (t) { var h = 7; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return h; };
  var limite = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var suave = function (x) { x = limite(x, 0, 1); return 1 - Math.pow(1 - x, 3); };
  var mola = function (x) { x = limite(x, 0, 1); return x === 1 ? 1 : 1 - Math.pow(2, -9 * x) * Math.cos(x * 9); };

  function tipoDeVideo() {
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return '';
    return ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4;codecs=avc1.4D401F,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].filter(function (x) { return MediaRecorder.isTypeSupported(x); })[0] || '';
  }

  /* ---------- imagens ---------- */
  function imagem(svg) {
    return new Promise(function (ok) {
      var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { ok(null); };
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }
  var xml = function (html) { var d = document.createElement('div'); d.innerHTML = html; return new XMLSerializer().serializeToString(d.firstElementChild); };
  function telaDe(im, w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; if (im) c.getContext('2d').drawImage(im, 0, 0, w, h); return c; }
  function desenhoDaHistoria(i) {
    if (!window.PARTES) return Promise.resolve(null);
    var c = null; PARTES.forEach(function (p) { p.cenas.forEach(function (x) { if ((x.tPt || x.t) === CENA[i]) c = x; }); });
    if (!c) return Promise.resolve(null);
    var defs = ''; document.querySelectorAll('svg > defs').forEach(function (d) { if (d.querySelector('#g-day,#d-luz')) defs = d.outerHTML; });
    return imagem(xml('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="1280" height="800">' + defs + c.s + '<rect width="320" height="200" fill="url(#d-luz)"/></svg>')).then(function (im) { return im && telaDe(im, 1280, 800); });
  }
  /* a criança do site, quadro a quadro (o canvas não anima SVG sozinho): 6 s de movimento, 10 por segundo */
  function criancaAnimada(periodo, aviso) {
    if (!window.CEU) return Promise.resolve([]);
    var css = (document.getElementById('cr-css') || {}).textContent || '';
    css = css.replace(/@media[^{]*\{[^}]*\}[^}]*\}/g, '').replace(/animation-delay:(-?[\d.]+s)/g, '--a:$1');
    var svg = CEU.crianca(periodo).replace(/animation-delay:(-?[\d.]+s)/g, '--a:$1').replace(/<svg viewBox="[^"]*"/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 0 360 236" width="720" height="472" class="cr"');
    var quadros = [], N = 60;
    function um(k) {
      if (k >= N) return quadros;
      var est = '<style>' + css + '.cr{overflow:hidden}.cr *{animation-play-state:paused!important;animation-delay:calc(var(--a, 0s) - ' + (k / 10 + 8).toFixed(1) + 's)!important}</style>';
      return imagem(xml(svg.replace('>', '>' + est))).then(function (im) { if (im) quadros.push(telaDe(im, 720, 472)); if (aviso) aviso(k / N); return um(k + 1); });
    }
    return Promise.resolve(um(0));
  }

  /* ---------- som ---------- */
  function baixar(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r; }); }
  function corda(ctx, f) {
    var sr = ctx.sampleRate, n = Math.max(2, Math.round(sr / f)), len = Math.floor(sr * 3), b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0), ant = 0, i;
    for (i = 0; i < n; i++) { ant = ant * .55 + (Math.random() * 2 - 1) * .45; d[i] = ant; }
    for (i = n; i < len; i++) d[i] = (d[i - n] + (i - n - 1 < 0 ? 0 : d[i - n - 1])) * .4985;
    return b;
  }
  /* música suave em Sol maior, composta para o site: harpa em arpejo, um fundo macio e poucas notas de melodia */
  function musica(ctx, saida, dur) {
    var hz = function (m) { return 440 * Math.pow(2, (m - 69) / 12); }, cache = {};
    var ACORDES = [[43, 59, 62, 67], [50, 57, 62, 66], [40, 59, 64, 67], [48, 60, 64, 67], [43, 59, 62, 67], [47, 59, 62, 66], [48, 60, 64, 67], [50, 57, 62, 66]], CANTO = [74, 0, 71, 72, 74, 0, 76, 0, 74, 0, 71, 0, 72, 71, 69, 0];
    var toca = function (m, t, v) {
      var s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = cache[m] || (cache[m] = corda(ctx, hz(m)));
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + 2.9); s.connect(g); g.connect(saida); s.start(t);
    };
    var comp = 3.2, k = 0;
    for (var t = .1; t < dur - 1.5; t += comp, k++) {
      var a = ACORDES[k % 8], fim = t + comp >= dur - 1.5;
      if (fim) a = ACORDES[0];
      [0, 1, 2, 3, 2, 1, 2, 3].forEach(function (n, j) { if (!fim || j < 4) toca(a[n] + (j > 4 ? 12 : 0), t + j * comp / 8, j ? .34 : .5); });
      if (k > 0 && !fim) [0, 1].forEach(function (h) { var m = CANTO[(k * 2 + h) % 16]; if (m) toca(m, t + h * comp / 2, .42); });
      a.slice(1).forEach(function (m) {
        var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = hz(m - 12);
        g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.045, t + 1.2); g.gain.linearRampToValueAtTime(.0001, t + comp + .6);
        o.connect(g); g.connect(saida); o.start(t); o.stop(t + comp + .7);
      });
    }
  }
  function trilhaSonora(partes, dur, comMusica) {
    var OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, sr = 44100, ctx = new OC(1, Math.ceil(sr * dur), sr);
    var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -10; comp.ratio.value = 4; var geral = ctx.createGain(); geral.gain.value = .86; comp.connect(geral); geral.connect(ctx.destination);
    var fala = partes.some(function (p) { return p.som; });
    if (comMusica) {
      var m = ctx.createGain(), cheio = .5, baixo = fala ? .16 : cheio; m.connect(comp); m.gain.setValueAtTime(cheio, 0);
      partes.forEach(function (p) { if (!p.som) return; var a = p.t0 + p.atraso; m.gain.setTargetAtTime(baixo, Math.max(0, a - .35), .16); m.gain.setTargetAtTime(cheio, a + p.som.duration + .1, .4); });
      m.gain.setTargetAtTime(.0001, dur - 1.6, .45); musica(ctx, m, dur);
    }
    partes.forEach(function (p) { if (!p.som) return; var s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = 1; s.buffer = p.som; s.connect(g); g.connect(comp); s.start(p.t0 + p.atraso); });
    return ctx.startRendering();
  }

  /* ---------- roteiro ---------- */
  function roteiro(d, op) {
    var M = window.DEVOCIONAL_MIDIA || { A: {}, L: {} }, s = slug(d.ref);
    var tem = function (mapa, id, tx) { var x = mapa[id]; return x && x[1] === conta(tx) ? x[0] : 0; };
    var P = [
      { tipo: 'titulo', rot: T('Devocional de hoje'), tx: d.titulo, a: 't-' + d.i, base: 4, peso: 1 },
      { tipo: 'verso', rot: T('Versículo do dia'), tx: '“' + d.verso + '”', ref: d.refTela, puro: d.verso, a: 'v-' + s, l: 'v-' + s, base: 0, peso: 2 },
      { tipo: 'sobre', rot: T('Entenda'), tx: d.sobre, a: 's-' + s, base: 0, peso: 1 },
      { tipo: 'pense', rot: T('Pense'), tx: d.pense, a: 'p-' + d.i, l: 'p-' + d.i, base: 0, peso: 4 },
      { tipo: 'ore', rot: T('Ore'), tx: d.ore, a: 'o-' + d.i, l: 'o-' + d.i, base: 0, peso: 3 },
      { tipo: 'fim', rot: '', tx: 'A Bíblia em Desenhos. Livre e gratuito.', a: 'fim', base: 4.5, peso: 1 }
    ].filter(function (p) { return p.tx; });
    P.forEach(function (p) {
      var tx = p.puro || p.tx;
      p.atraso = .7; p.fala = op.voz ? tem(M.A, p.a, tx) : 0; p.sinal = op.libras && p.l ? tem(M.L, p.l, tx) : 0;
      p.leitura = p.tx.split(/\s+/).length * .36 + 1.6;
    });
    /* com Libras, entra só o que tem sinal: a pessoa surda recebe o mesmo conteúdo do resto do vídeo */
    if (op.libras) P = P.filter(function (p) { return p.tipo !== 'sobre'; });
    var ritmo = 1;
    if (op.libras) {
      var fixo = 0, sinais = 0; P.forEach(function (p) { if (p.sinal) { sinais += p.sinal; fixo += 1; } else fixo += p.base; });
      ritmo = limite(sinais / Math.max(1, TOTAL - fixo), 1, 1.5);
    }
    P.forEach(function (p) { p.dur = Math.max(p.base, p.fala ? p.fala + p.atraso + .7 : (op.voz && p.tipo !== 'titulo' && p.tipo !== 'fim' ? p.leitura : p.base || p.leitura), p.sinal ? p.sinal / ritmo + 1 : 0); });
    var soma = P.reduce(function (a, p) { return a + p.dur; }, 0), peso = P.reduce(function (a, p) { return a + p.peso; }, 0), sobra = TOTAL - soma;
    P.forEach(function (p) { if (sobra > 0) p.dur += sobra * p.peso / peso; });
    if (sobra < 0 && !op.voz && !op.libras) P.forEach(function (p) { p.dur *= TOTAL / soma; });
    var t = 0; P.forEach(function (p) { p.t0 = t; t += p.dur; });
    return { partes: P, dur: t, ritmo: ritmo };
  }

  /* ---------- desenho de cada quadro ---------- */
  function caixa(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function linhas(g, tx, larg) {
    var r = [], l = []; tx.replace(/\s+/g, ' ').replace(/ ([?!;:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').split(' ').forEach(function (p) { if (l.length && g.measureText(l.concat(p).join(' ')).width > larg) { r.push(l); l = []; } l.push(p); });
    if (l.length) r.push(l); return r;
  }
  /* maior letra que cabe na área */
  function ajustar(g, tx, larg, alt, max, min, peso, fonte) {
    for (var t = max; ; t -= 2) {
      g.font = peso + ' ' + t + 'px ' + fonte; var ls = linhas(g, tx, larg);
      var cabe = ls.length * t * 1.28 <= alt && ls.every(function (l) { return g.measureText(l.join(' ')).width <= larg; });
      if (cabe || t <= min) return { t: t, ls: ls, font: g.font, alt: ls.length * t * 1.28 };
    }
  }
  var acaso = function (i, n) { var x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
  function nuvem(g, x, y, e, op) {
    g.save(); g.translate(x, y); g.scale(e, e); g.globalAlpha = op; g.fillStyle = '#fff'; g.beginPath();
    [[0, 0, 34], [40, -18, 42], [86, -4, 34], [44, 8, 40]].forEach(function (c) { g.moveTo(c[0] + c[2], c[1]); g.arc(c[0], c[1], c[2], 0, 7); }); g.fill(); g.restore();
  }
  var CORES = { dia: ['#2f9be0', '#8fd3f3', '#ffe3a6'], tarde: ['#5a6fc8', '#f6a26a', '#ffd38a'], noite: ['#0f1a3c', '#2b3a78', '#4a4f96'], amanhecer: ['#4b5fa8', '#e98fa0', '#ffd59a'] };
  function fundo(g, t, per) {
    var c = CORES[per], gr = g.createLinearGradient(0, 0, 0, H), noite = per === 'noite', i; gr.addColorStop(0, c[0]); gr.addColorStop(.7, c[1]); gr.addColorStop(1, c[2]); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    var sx = 644, sy = 128;
    if (noite) {
      for (i = 0; i < 90; i++) { g.globalAlpha = .35 + .65 * Math.abs(Math.sin(t * .9 + i)); g.fillStyle = '#fff'; g.beginPath(); g.arc(acaso(i, 1) * W, acaso(i, 2) * 950, 1 + acaso(i, 3) * 2.2, 0, 7); g.fill(); }
      g.globalAlpha = 1; g.fillStyle = '#fff4c2'; g.beginPath(); g.arc(sx, sy, 40, 0, 7); g.fill(); g.fillStyle = '#17234d'; g.beginPath(); g.arc(sx + 18, sy - 10, 35, 0, 7); g.fill();
    } else {
      g.save(); g.translate(sx, sy); g.rotate(t * .06); g.fillStyle = 'rgba(255,255,255,.2)';
      for (i = 0; i < 12; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1500, i * Math.PI / 6, i * Math.PI / 6 + .2); g.closePath(); g.fill(); }
      g.restore(); var r = 42 + Math.sin(t * 1.6) * 3; g.fillStyle = 'rgba(255,243,176,.5)'; g.beginPath(); g.arc(sx, sy, r * 1.5, 0, 7); g.fill();
      g.fillStyle = '#ffd54a'; g.strokeStyle = L; g.lineWidth = 5; g.beginPath(); g.arc(sx, sy, r, 0, 7); g.fill(); g.stroke();
    }
    [[0, 90, 1, 13], [260, 250, .7, 9], [520, 850, 1.1, 16], [120, 960, .8, 11]].forEach(function (n) { nuvem(g, (n[0] + t * n[3]) % (W + 260) - 170, n[1], n[2], noite ? .16 : .85); });
    /* morros */
    [[noite ? '#24305e' : '#b7dfa0', 1040, 34, .006, 0], [noite ? '#1a2448' : '#7cc36b', 1120, 24, .008, 2]].forEach(function (m) {
      g.fillStyle = m[0]; g.strokeStyle = L; g.lineWidth = 5; g.beginPath(); g.moveTo(-10, H + 10); for (var x = -10; x <= W + 10; x += 10) g.lineTo(x, m[1] + Math.sin(x * m[3] + m[4]) * m[2]); g.lineTo(W + 10, H + 10); g.closePath(); g.fill(); g.stroke();
    });
    if (!noite) { /* pomba */
      var px = (t * 46) % (W + 500) - 150, py = 858 + Math.sin(t * .8) * 14, asa = Math.sin(t * 11);
      g.save(); g.translate(px, py); g.scale(1.6, 1.6); g.fillStyle = '#fff'; g.strokeStyle = L; g.lineWidth = 2; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(10, -8, 24, -6, 30, 0); g.lineTo(40, -4); g.lineTo(36, 4); g.bezierCurveTo(26, 10, 8, 8, 0, 0); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(12, -2); g.lineTo(20, -2 - 16 * asa); g.lineTo(26, -2); g.closePath(); g.fill(); g.stroke(); g.restore();
    }
    for (i = 0; i < 22; i++) { var fy = H - ((t * (16 + acaso(i, 5) * 22) + acaso(i, 6) * H) % H); g.globalAlpha = .55 * Math.abs(Math.sin(t + i)); g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(acaso(i, 7) * W + Math.sin(t * .7 + i) * 18, fy, 2.5 + acaso(i, 8) * 3, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  }
  function cartao(g, x, y, w, h) { g.fillStyle = 'rgba(20,30,40,.35)'; caixa(g, x, y + 12, w, h, 34); g.fill(); g.fillStyle = '#fffaf0'; caixa(g, x, y, w, h, 34); g.fill(); g.strokeStyle = L; g.lineWidth = 6; g.stroke(); }
  function rotulo(g, tx, y) {
    g.font = '800 34px ' + FONTE; var w = Math.min(560, g.measureText(tx).width + 64); g.fillStyle = L; caixa(g, W / 2 - w / 2, y + 6, w, 62, 31); g.fill(); g.fillStyle = '#ffc83a'; caixa(g, W / 2 - w / 2, y, w, 62, 31); g.fill(); g.strokeStyle = L; g.lineWidth = 5; g.stroke();
    g.fillStyle = L; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(tx, W / 2, y + 34, w - 40);
  }
  function marca(g, y, tam) {
    g.font = '800 ' + tam + 'px ' + FONTE; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = tam / 4; g.strokeStyle = L; g.strokeText('A Bíblia em Desenhos', W / 2, y); g.fillStyle = '#fff'; g.fillText('A Bíblia em Desenhos', W / 2, y);
  }
  function cenaMexendo(g, E, x, y, w, h, t, dur) {
    if (!E.cena) return; var k = t / dur, z = 1.06 + .12 * k, sw = 1280 / z, sh = sw * h / w; if (sh > 800) { sh = 800 / z; sw = sh * w / h; }
    var sx = (1280 - sw) * (.35 + .3 * k), sy = (800 - sh) * (E.alto != null ? E.alto : h / w < .55 ? .97 : .8); g.save(); caixa(g, x, y, w, h, 26); g.clip(); g.drawImage(E.cena, sx, sy, sw, sh, x, y, w, h); g.restore(); g.strokeStyle = L; g.lineWidth = 5; caixa(g, x, y, w, h, 26); g.stroke();
  }
  /* palavras aparecendo uma a uma, no ritmo da fala */
  function palavras(g, aj, cy, t, ini, dura, cor) {
    var n = 0, tot = 0; aj.ls.forEach(function (l) { l.forEach(function (p) { tot += p.length + 2; }); });
    g.font = aj.font; g.textAlign = 'left'; g.textBaseline = 'middle'; var esp = g.measureText(' ').width, y = cy - aj.alt / 2 + aj.t * .64;
    aj.ls.forEach(function (l) {
      var x = W / 2 - g.measureText(l.join(' ')).width / 2;
      l.forEach(function (p) { var q = suave((t - ini - dura * n / tot) / .4); n += p.length + 2; if (q > 0) { g.globalAlpha = q; g.fillStyle = cor; g.fillText(p, x, y + (1 - q) * 18); g.globalAlpha = 1; } x += g.measureText(p).width + esp; });
      y += aj.t * 1.28;
    });
  }
  function quadro(g, E, t) {
    var R = E.rot, P = R.partes, k = P.length - 1; while (k > 0 && t < P[k].t0) k--;
    var p = P[k], u = t - p.t0, sai = suave((p.t0 + p.dur - t) / .35), ent = mola(u / .9), libras = E.op.libras;
    fundo(g, t, E.per);
    /* a criança lendo e a janela de Libras ficam embaixo */
    var q = E.crianca.length ? E.crianca[Math.floor(t * 10) % E.crianca.length] : null;
    if (q) { if (libras) g.drawImage(q, -64, 906, 465, 305); else g.drawImage(q, W / 2 - 255, 890, 510, 334); }
    if (libras) {
      var lx = 338, ly = 874, lw = 346, lh = Math.round(lw * 272 / 288); g.fillStyle = 'rgba(20,30,40,.35)'; caixa(g, lx, ly + 10, lw, lh, 26); g.fill(); g.save(); caixa(g, lx, ly, lw, lh, 26); g.fillStyle = '#f7f7f7'; g.fill(); g.clip();
      var v = p.video && u >= .5 && p.video.readyState >= 2 ? p.video : null; if (v) E.ultimo = v; var mostra = v || E.ultimo || E.primeiro;
      if (mostra) try { g.drawImage(mostra, lx, ly, lw, lh); } catch (e) { /* quadro ainda não chegou */ }
      g.restore(); g.strokeStyle = L; g.lineWidth = 6; caixa(g, lx, ly, lw, lh, 26); g.stroke();
      g.font = '700 19px ' + TEXTO; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeText('Libras: personagem do VLibras', lx + lw / 2, ly + lh + 30, lw + 10); g.fillStyle = '#fff'; g.fillText('Libras: personagem do VLibras', lx + lw / 2, ly + lh + 30, lw + 10);
    }
    g.save(); g.globalAlpha = k === P.length - 1 ? 1 : sai;
    if (p.tipo === 'titulo') {
      var y0 = 200 + (1 - ent) * -60; cartao(g, 40, y0, 640, 590); cenaMexendo(g, E, 64, y0 + 24, 592, 350, u, p.dur);
      rotulo(g, p.rot, y0 - 34); g.globalAlpha *= suave((u - .5) / .5); g.font = '700 27px ' + TEXTO; g.fillStyle = '#56636e'; g.textAlign = 'center'; g.fillText(E.data, W / 2, y0 + 412, 580);
      var a1 = ajustar(g, p.tx, 580, 130, 78, 30, 800, FONTE); g.fillStyle = L; g.font = a1.font; a1.ls.forEach(function (l, i) { g.fillText(l.join(' '), W / 2, y0 + 502 - a1.alt / 2 + a1.t * .64 + i * a1.t * 1.28); });
    } else if (p.tipo === 'fim') {
      var y1 = 210 + (1 - ent) * -60; cartao(g, 40, y1, 640, 560); cenaMexendo(g, E, 64, y1 + 24, 592, 270, u, p.dur); g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = L; g.font = '800 50px ' + FONTE; g.fillText('A Bíblia em Desenhos', W / 2, y1 + 344, 580); g.fillStyle = '#c23a25'; g.font = '800 37px ' + FONTE; g.fillText('abibliaemdesenhos.com.br', W / 2, y1 + 404, 580);
      g.fillStyle = L; g.font = '700 27px ' + TEXTO; g.fillText(T('Livre e gratuito. É proibida a venda.'), W / 2, y1 + 460, 580); g.fillStyle = '#56636e'; g.font = '700 21px ' + TEXTO; g.fillText(T('Texto bíblico: Bíblia Livre') + (PT ? ' (2018), CC BY 3.0 BR' : ''), W / 2, y1 + 508, 580);
    } else {
      var topo = 190 + (1 - ent) * -50, comCena = p.tipo === 'pense' || p.tipo === 'ore', alt = 610; cartao(g, 40, topo, 640, alt); var ini = topo + 50, area = alt - 80;
      if (comCena) { cenaMexendo(g, E, 64, topo + 48, 592, 240, u, p.dur); ini += 246; area -= 246; }
      if (p.ref) area -= 70;
      rotulo(g, p.rot, topo - 32);
      var a = ajustar(g, p.tx, 570, area, 60, 24, p.tipo === 'sobre' ? 700 : 800, p.tipo === 'sobre' ? TEXTO : FONTE);
      palavras(g, a, ini + area / 2, u, p.atraso - .1, p.fala ? p.fala * (p.ref ? .72 : .92) : Math.min(p.dur * .6, p.leitura * .7), p.tipo === 'ore' ? '#5a2f7a' : L);
      if (p.ref) { g.globalAlpha *= suave((u - 1) / .6); g.fillStyle = '#c23a25'; g.font = '800 36px ' + FONTE; g.textAlign = 'center'; g.fillText(p.ref, W / 2, topo + alt - 50, 570); }
    }
    g.restore();
    if (k < P.length - 1) marca(g, 66, 38);
    g.fillStyle = 'rgba(20,30,40,.45)'; g.fillRect(0, H - 14, W, 14); g.fillStyle = '#ffc83a'; g.fillRect(0, H - 14, W * limite(t / R.dur, 0, 1), 14);
  }

  /* ---------- preparar e gravar ---------- */
  function preparar(d, op, aviso) {
    var R = roteiro(d, op), AC = window.AudioContext || window.webkitAudioContext, ac = op.ac || new AC(), E = { rot: R, op: op, ac: ac, per: window.CEU ? CEU.periodo() : 'dia', faltou: 0 };
    E.data = new Date().toLocaleDateString(window.I18N ? I18N.html() : 'pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    var feito = 0, passos = R.partes.length * 2 + 1, anda = function () { aviso && aviso(.4 * ++feito / passos); };
    var sons = R.partes.map(function (p) {
      if (!p.fala) { anda(); return null; }
      return baixar('midia/devocional/voz/' + p.a + '.mp3').then(function (r) { return r.arrayBuffer(); }).then(function (b) { return new Promise(function (ok, no) { ac.decodeAudioData(b, ok, no); }); }).then(function (s) { p.som = s; anda(); }).catch(function () { E.faltou++; anda(); });
    });
    var sinais = R.partes.map(function (p) {
      if (!p.sinal) { anda(); return null; }
      return baixar('midia/devocional/libras/' + p.l + '.mp4').then(function (r) { return r.blob(); }).then(function (b) {
        return new Promise(function (ok, no) {
          var v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = URL.createObjectURL(b); v.onloadeddata = function () { v.playbackRate = R.ritmo; v.width = 288; v.height = 272; p.video = v; if (!E.primeiro || p.tipo === 'verso') E.primeiro = v; ok(); }; v.onerror = no; v.load(); setTimeout(no, 15000);
        });
      }).then(anda).catch(function () { E.faltou++; anda(); });
    });
    return Promise.all(sons.concat(sinais, [document.fonts ? Promise.race([Promise.all([document.fonts.load('800 40px "Baloo 2"'), document.fonts.load('700 30px Nunito')]), new Promise(function (r) { setTimeout(r, 2500); })]).catch(function () {}) : null, desenhoDaHistoria(d.i).then(function (c) { E.cena = c; E.alto = ALTO[d.i]; anda(); })]))
      .then(function () { return criancaAnimada(E.per, function (x) { aviso && aviso(.4 + .4 * x); }); })
      .then(function (c) { E.crianca = c; return trilhaSonora(R.partes, R.dur, op.musica); })
      .then(function (b) { E.trilha = b; aviso && aviso(1); return E; });
  }
  function soltar(E) { if (!E) return; E.rot.partes.forEach(function (p) { if (p.video) { p.video.pause(); URL.revokeObjectURL(p.video.src); p.video = null; } }); if (E.ac && E.ac.state !== 'closed') E.ac.close(); }
  /* grava em tempo real; se a pessoa sair da página, espera ela voltar */
  function gravar(E, cv, anda) {
    var g = cv.getContext('2d'), ac = E.ac, tipo = tipoDeVideo(), dest = ac.createMediaStreamDestination(), src = ac.createBufferSource(), pronto, parou = false, rel;
    src.buffer = E.trilha; src.connect(dest); src.connect(ac.destination);
    var fluxo = cv.captureStream(30); dest.stream.getAudioTracks().forEach(function (x) { fluxo.addTrack(x); });
    var rec = new MediaRecorder(fluxo, { mimeType: tipo, videoBitsPerSecond: 3500000, audioBitsPerSecond: 128000 }), pedacos = [], ini;
    rec.ondataavailable = function (e) { if (e.data && e.data.size) pedacos.push(e.data); };
    function visivel() {
      if (rec.state === 'inactive') return;
      if (document.hidden) { rec.pause(); ac.suspend(); E.rot.partes.forEach(function (p) { p.video && p.video.pause(); }); } else ac.resume().then(function () { if (rec.state === 'paused') rec.resume(); });
    }
    function fim(ok) { if (parou) return; parou = true; cancelAnimationFrame(rel); document.removeEventListener('visibilitychange', visivel); try { src.stop(); } catch (e) { /* já parou */ } rec.onstop = function () { fluxo.getTracks().forEach(function (x) { x.stop(); }); pronto(ok ? new Blob(pedacos, { type: tipo.split(';')[0] }) : null); }; if (rec.state !== 'inactive') rec.stop(); else pronto(null); }
    var promessa = new Promise(function (r) { pronto = r; });
    ac.resume().then(function () {
      if (parou) return;
      quadro(g, E, 0); rec.start(1000); ini = ac.currentTime + .05; src.start(ini); document.addEventListener('visibilitychange', visivel);
      (function passo() {
        if (parou) return; var t = Math.max(0, ac.currentTime - ini);
        E.rot.partes.forEach(function (p) { var v = p.video; if (!v) return; var dentro = t >= p.t0 + .5 && t < p.t0 + p.dur; if (dentro && v.paused && !v.ended && !document.hidden) v.play().catch(function () {}); else if (!dentro && !v.paused) v.pause(); });
        quadro(g, E, Math.min(t, E.rot.dur - .01)); anda && anda(Math.min(1, t / E.rot.dur), t);
        if (t >= E.rot.dur) fim(true); else rel = requestAnimationFrame(passo);
      })();
    });
    return { pronto: promessa, cancelar: function () { fim(false); } };
  }

  /* ---------- janela ---------- */
  var dlg = null, atual = null, vez = 0, urlPronta = '';
  function limpar() { vez++; if (atual) { if (atual.grav) atual.grav.cancelar(); var E = atual.E; atual = null; setTimeout(function () { soltar(E); }, 300); } if (urlPronta) { URL.revokeObjectURL(urlPronta); urlPronta = ''; } }
  function abrir(d) {
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.className = 'dv-video'; dlg.setAttribute('aria-labelledby', 'dvv-t'); document.body.appendChild(dlg);
      dlg.addEventListener('close', limpar); dlg.addEventListener('click', function (e) { if (e.target.closest('[data-fechar]')) dlg.close(); });
    }
    escolha(d); if (!dlg.open) dlg.showModal();
  }
  function topo() { return '<div class="dvv-topo"><h3 id="dvv-t">' + esc(T('Vídeo do devocional')) + '</h3><button class="fechar" type="button" data-fechar aria-label="' + esc(T('Fechar')) + '">×</button></div>'; }
  function escolha(d) {
    limpar(); var pode = !!tipoDeVideo() && !!(window.AudioContext || window.webkitAudioContext);
    /* só com os três sinais do dia já revisados: versículo, pergunta e oração */
    var temLibras = !!window.DEVOCIONAL_MIDIA && ['v-' + slug(d.ref), 'p-' + d.i, 'o-' + d.i].every(function (k) { return DEVOCIONAL_MIDIA.L[k]; });
    var op = function (id, tx, sub, on) { return '<label class="dvv-op"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><span><b>' + esc(T(tx)) + '</b>' + (sub ? '<small>' + esc(T(sub)) + '</small>' : '') + '</span></label>'; };
    dlg.innerHTML = topo() + '<div class="dvv-corpo">' + (pode ? '<p>' + esc(T('Um vídeo animado de cerca de 1 minuto, em pé, bom para mandar no WhatsApp ou postar. Ele é feito aqui no seu aparelho.')) + '</p>' +
      (PT ? op('dvv-voz', 'Narração', 'Voz de computador, em português.', true) + (temLibras ? op('dvv-lib', 'Libras', 'Com o personagem do VLibras, do governo federal.', false) : '') : '') + op('dvv-mus', 'Música suave', '', true) +
      '<button class="btn" type="button" id="dvv-criar">' + esc(T('Criar o vídeo')) + '</button><p class="pequeno">' + esc(T('Leva cerca de 1 minuto. Deixe esta página aberta até terminar.')) + '</p>'
      : '<p>' + esc(T('Este navegador não consegue gravar vídeo. Tente pelo Chrome, Edge ou Safari atualizados.')) + '</p>') + '</div>';
    if (pode) dlg.querySelector('#dvv-criar').onclick = function () {
      var m = function (id) { var x = dlg.querySelector('#' + id); return !!(x && x.checked); };
      criar(d, { voz: m('dvv-voz'), libras: m('dvv-lib'), musica: m('dvv-mus'), ac: new (window.AudioContext || window.webkitAudioContext)() });
    };
  }
  function criar(d, op) {
    var eu = ++vez, eventos = { grav: null, E: null }; atual = eventos; op.ac.resume();
    if (window.Interacao) Interacao.parar(); if (window.BD_PAUSAR_LOUVOR) BD_PAUSAR_LOUVOR();
    dlg.innerHTML = topo() + '<div class="dvv-corpo dvv-meio"><canvas width="' + W + '" height="' + H + '" aria-hidden="true"></canvas><p id="dvv-msg" role="status">' + esc(T('Preparando os desenhos...')) + '</p><progress max="1" value="0" aria-labelledby="dvv-msg"></progress><button class="btn clara mini" type="button" id="dvv-parar">' + esc(T('Cancelar')) + '</button></div>';
    var cv = dlg.querySelector('canvas'), msg = dlg.querySelector('#dvv-msg'), bar = dlg.querySelector('progress'); dlg.querySelector('#dvv-parar').onclick = function () { escolha(d); };
    preparar(d, op, function (x) { if (eu === vez) bar.value = x; }).then(function (E) {
      if (eu !== vez) { soltar(E); return; }
      eventos.E = E; msg.textContent = T('Gravando o vídeo. Não feche esta página.'); bar.value = 0;
      eventos.grav = gravar(E, cv, function (x) { bar.value = x; });
      return eventos.grav.pronto.then(function (b) { if (eu !== vez || !b) return; atual = null; soltar(E); mostrar(d, b, E.faltou); });
    }).catch(function () { if (eu === vez) { escolha(d); dlg.querySelector('.dvv-corpo').insertAdjacentHTML('afterbegin', '<p class="dvv-erro" role="alert">' + esc(T('Não deu para criar o vídeo agora. Tente de novo.')) + '</p>'); } });
  }
  function mostrar(d, b, faltou) {
    var ext = /mp4/.test(b.type) ? 'mp4' : 'webm', dia = new Date(), nome = 'devocional-' + dia.getFullYear() + '-' + ('0' + (dia.getMonth() + 1)).slice(-2) + '-' + ('0' + dia.getDate()).slice(-2) + '.' + ext, arq = null;
    try { arq = new File([b], nome, { type: b.type }); } catch (e) { /* navegador antigo */ }
    var da = arq && navigator.canShare && navigator.canShare({ files: [arq] }); urlPronta = URL.createObjectURL(b); window.VideoDevocional.ultimo = b;
    dlg.innerHTML = topo() + '<div class="dvv-corpo dvv-meio"><video controls playsinline src="' + urlPronta + '"></video><p role="status">' + esc(T('Pronto! Seu vídeo ficou pronto.')) + '</p>' + (faltou ? '<p class="pequeno">' + esc(T('Uma parte da voz ou dos sinais não carregou. Confira a internet e crie de novo.')) + '</p>' : '') +
      (ext === 'webm' ? '<p class="pequeno">' + esc(T('Este navegador grava em WebM. Para mandar no WhatsApp, prefira criar pelo Chrome, Edge ou Safari, que gravam em MP4.')) + '</p>' : '') +
      '<div class="btns"><a class="btn mini" href="' + urlPronta + '" download="' + nome + '">' + esc(T('Baixar o vídeo')) + '</a>' + (da ? '<button class="btn whats mini" type="button" id="dvv-env">' + esc(T('Compartilhar')) + '</button>' : '') + '<button class="btn clara mini" type="button" id="dvv-novo">' + esc(T('Criar outro')) + '</button></div></div>';
    if (da) dlg.querySelector('#dvv-env').onclick = function () { navigator.share({ files: [arq], title: T('Devocional de hoje') + ': ' + d.titulo, text: 'https://abibliaemdesenhos.com.br/#devocional' }).catch(function () {}); };
    dlg.querySelector('#dvv-novo').onclick = function () { escolha(d); };
  }
  return { abrir: abrir, roteiro: roteiro, preparar: preparar, quadro: quadro, conta: conta, tipo: tipoDeVideo, cena: desenhoDaHistoria, mexer: cenaMexendo, ALTO: ALTO };
})();
