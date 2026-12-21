/* Núcleo: instrumentos sintetizados (sem gravações, tudo gerado pelo navegador).
   Musica.nota(instrumento, nota, quando, duração, volume): nota = 'C4', 'G#3'... ou frequência em Hz; quando = segundos a partir de agora.
   Instrumentos: harpa (corda dedilhada, Karplus-Strong), lira (corda mais brilhante), teclado, flauta, shofar,
   tamborim, cimbalos e campainhas (as campainhas de ouro da veste do sacerdote).
   Respeita o ajuste de sons do site (Interacao.sons()); Musica.ligar() liga de novo.
   Musica.tocando() diz se algo tocou há pouco: o site abaixa o louvor enquanto isso. */
var Musica = (function () {
  var ctx = null, saida = null, eco = null, ultimo = 0, fontes = [], cacheCorda = {};
  var SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function freq(n) {
    if (typeof n === 'number') return n;
    var m = /^([A-G])(#|b)?(\d)$/.exec(n); if (!m) return 440;
    var s = SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12;
    return 440 * Math.pow(2, (s - 69) / 12);
  }
  var NOMES = {
    pt: ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si'], es: ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'],
    fr: ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'], en: ['C', 'D', 'E', 'F', 'G', 'A', 'B']
  };
  /* nome da nota para mostrar (Dó, Ré... ou C, D... em inglês) */
  function nome(n) {
    var l = window.I18N && I18N.lingua ? I18N.lingua() : 'pt';
    return (NOMES[l] || NOMES.pt)['CDEFGAB'.indexOf(n[0])] + (n[1] === '#' ? '♯' : '');
  }
  function escapar(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ligado() { return !window.Interacao || Interacao.sons(); }
  function ligar() { if (window.Interacao) Interacao.definirSons(true); }
  function preparar() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      ctx = new AC();
      var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(ctx.destination);
      saida = ctx.createGain(); saida.gain.value = .8; saida.connect(comp);
      /* eco de sala, feito com ruído que se apaga */
      var sr = ctx.sampleRate, len = Math.floor(sr * 1.6), ir = ctx.createBuffer(2, len, sr);
      for (var c = 0; c < 2; c++) { var d = ir.getChannelData(c); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
      var conv = ctx.createConvolver(); conv.buffer = ir;
      eco = ctx.createGain(); eco.gain.value = .22; eco.connect(conv); conv.connect(comp);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function liga(no, comEco) { no.connect(saida); if (comEco) no.connect(eco); }
  function guarda(s) { fontes.push(s); s.onended = function () { var i = fontes.indexOf(s); if (i >= 0) fontes.splice(i, 1); }; }
  function ruido(seg) {
    var sr = ctx.sampleRate, b = ctx.createBuffer(1, Math.floor(sr * seg), sr), d = b.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  /* corda dedilhada (Karplus-Strong): o som é calculado uma vez para cada nota e guardado */
  function corda(f, perda, suave) {
    var k = Math.round(f) + ':' + perda + ':' + suave;
    if (cacheCorda[k]) return cacheCorda[k];
    var sr = ctx.sampleRate, n = Math.max(2, Math.round(sr / f)), len = Math.floor(sr * 2.4), b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0), ant = 0;
    for (var i = 0; i < n; i++) { var r = Math.random() * 2 - 1; ant = suave ? ant * .5 + r * .5 : r; d[i] = ant; }
    for (i = n; i < len; i++) d[i] = (d[i - n] + d[i - n - 1 < 0 ? 0 : i - n - 1]) * .5 * perda;
    cacheCorda[k] = b; return b;
  }
  function env(g, t, ataque, pico, fim) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(pico, t + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, fim);
  }
  var INSTR = {
    harpa: function (f, t, dur, v) {
      var s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = corda(f, .9965, true);
      g.gain.setValueAtTime(v * 1.1, t); g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(1.2, dur + 1));
      s.connect(g); liga(g, true); s.start(t); s.stop(t + 2.4); guarda(s);
    },
    lira: function (f, t, dur, v) {
      var s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = corda(f, .994, false);
      g.gain.setValueAtTime(v * .8, t); g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(.9, dur + .7));
      s.connect(g); liga(g, true); s.start(t); s.stop(t + 2.4); guarda(s);
    },
    teclado: function (f, t, dur, v) {
      [[1, 'triangle', .8], [2, 'sine', .18], [.5, 'sine', .25]].forEach(function (p) {
        var o = ctx.createOscillator(), g = ctx.createGain(); o.type = p[1]; o.frequency.value = f * p[0];
        env(g, t, .006, v * p[2], t + Math.max(.8, dur + .6)); o.connect(g); liga(g, true); o.start(t); o.stop(t + dur + .7); guarda(o);
      });
    },
    flauta: function (f, t, dur, v) {
      var fim = t + dur + .12, o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f; o2.type = 'sine'; o2.frequency.value = f * 2; g2.gain.value = .12;
      lfo.frequency.value = 5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .006, t + .35); lfo.connect(lg); lg.connect(o.frequency);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v * .7, t + .07); g.gain.setValueAtTime(v * .62, t + Math.max(.08, dur - .02)); g.gain.exponentialRampToValueAtTime(0.0001, fim);
      o.connect(g); o2.connect(g2); g2.connect(g); liga(g, true);
      var s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), gs = ctx.createGain(); s.buffer = ruido(.25); bp.type = 'bandpass'; bp.frequency.value = f * 2; bp.Q.value = 2;
      env(gs, t, .02, v * .12, t + .22); s.connect(bp); bp.connect(gs); liga(gs, false); s.start(t);
      [o, o2, lfo].forEach(function (x) { x.start(t); x.stop(fim + .05); guarda(x); });
    },
    shofar: function (f, t, dur, v) {
      var fim = t + dur + .15, lp = ctx.createBiquadFilter(), g = ctx.createGain();
      lp.type = 'lowpass'; lp.frequency.setValueAtTime(700, t); lp.frequency.linearRampToValueAtTime(1600, t + .15); lp.Q.value = 3;
      [1, 1.006].forEach(function (d) {
        var o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * .9 * d, t); o.frequency.exponentialRampToValueAtTime(f * d, t + .12);
        o.connect(lp); o.start(t); o.stop(fim + .05); guarda(o);
      });
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v * .55, t + .06); g.gain.setValueAtTime(v * .5, t + Math.max(.07, dur - .05)); g.gain.exponentialRampToValueAtTime(0.0001, fim);
      lp.connect(g); liga(g, true);
    },
    tamborim: function (f, t, dur, v) {
      var s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = ruido(.4);
      bp.type = 'bandpass'; bp.frequency.value = 190; bp.Q.value = 1.4; env(g, t, .004, v * 2.6, t + .22);
      s.connect(bp); bp.connect(g); liga(g, false); s.start(t); guarda(s);
      var o = ctx.createOscillator(), go = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(90, t + .15);
      env(go, t, .004, v * .9, t + .2); o.connect(go); liga(go, false); o.start(t); o.stop(t + .25); guarda(o);
      var j = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), gj = ctx.createGain(); j.buffer = ruido(.4);
      hp.type = 'highpass'; hp.frequency.value = 6500; env(gj, t + .01, .01, v * .5, t + .3); j.connect(hp); hp.connect(gj); liga(gj, true); j.start(t); guarda(j);
    },
    cimbalos: function (f, t, dur, v) {
      var s = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = ruido(1.8);
      hp.type = 'highpass'; hp.frequency.value = 4200; env(g, t, .004, v * .6, t + 1.6); s.connect(hp); hp.connect(g); liga(g, true); s.start(t); guarda(s);
      [587, 845, 1253, 1710, 2380].forEach(function (p) {
        var o = ctx.createOscillator(), go = ctx.createGain(); o.type = 'square'; o.frequency.value = p;
        var h = ctx.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = 2500;
        env(go, t, .004, v * .05, t + 1.2); o.connect(h); h.connect(go); liga(go, true); o.start(t); o.stop(t + 1.25); guarda(o);
      });
    },
    campainhas: function (f, t, dur, v) {
      [[1, 1, 1], [2.76, .32, .5], [5.4, .1, .3]].forEach(function (p) {
        var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = f * p[0];
        env(g, t, .004, v * .7 * p[1], t + 1.3 * p[2] + .2); o.connect(g); liga(g, true); o.start(t); o.stop(t + 1.6); guarda(o);
      });
    }
  };
  function nota(instr, n, quando, dur, vol) {
    if (!ligado() || !preparar() || !INSTR[instr]) return;
    try {
      var t = ctx.currentTime + .01 + (quando || 0);
      INSTR[instr](freq(n), t, dur || .4, vol || .5);
      ultimo = Math.max(ultimo, Date.now() + ((quando || 0) + (dur || .4)) * 1000);
    } catch (e) { }
  }
  function parar() {
    fontes.slice().forEach(function (s) { try { s.stop(); } catch (e) { } });
    fontes = []; ultimo = 0;
  }
  /* toca uma melodia: notas = [[nota, batidas], ...]; aCada(i, segundos) avisa quando cada nota começa */
  function melodia(instr, notas, bpm, aCada) {
    var bat = 60 / (bpm || 100), t = 0, timers = [];
    notas.forEach(function (n, i) {
      if (n[0]) nota(instr, n[0], t, n[1] * bat * .95);
      if (aCada) timers.push(setTimeout(function () { aCada(i); }, t * 1000 + 10));
      t += n[1] * bat;
    });
    if (aCada) timers.push(setTimeout(function () { aCada(-1); }, t * 1000 + 200));
    return { duracao: t, parar: function () { timers.forEach(clearTimeout); parar(); } };
  }
  /* teclas, cordas ou furos para tocar: Musica.teclas(caixa, { pele: 'harpa' | 'flauta' | 'teclado', notas: ['C4', ...], instr, aoTocar(i) })
     → { acender(i, classe), apagar(), parar() }. Toque, arraste o dedo (glissando na harpa) ou use as teclas 1 a 0 do teclado. */
  function teclas(caixa, o) {
    var esc = escapar;
    var n = o.notas.length;
    caixa.innerHTML = '<div class="mus-inst pele-' + o.pele + '" style="--n:' + n + '">' + o.notas.map(function (x, i) {
      return '<button type="button" class="mus-n" data-i="' + i + '" style="--k:' + (n > 1 ? i / (n - 1) : 0) + '" aria-label="' + esc(nome(x)) + '"><span>' + esc(nome(x)) + '</span></button>';
    }).join('') + '</div>';
    var area = caixa.firstChild, apertado = false, ultimaI = -1, vivo = true;
    function tocar(i) {
      if (i < 0 || i >= n) return;
      nota(o.instr, o.notas[i], 0, o.dur || .45);
      var b = area.children[i]; b.classList.remove('toca'); void b.offsetWidth; b.classList.add('toca');
      if (o.aoTocar) o.aoTocar(i);
    }
    function idx(e) { var b = document.elementFromPoint(e.clientX, e.clientY); b = b && b.closest && b.closest('.mus-n'); return b && area.contains(b) ? +b.dataset.i : -1; }
    area.addEventListener('pointerdown', function (e) { var i = idx(e); if (i < 0) return; e.preventDefault(); apertado = true; ultimaI = i; tocar(i); });
    area.addEventListener('pointermove', function (e) { if (!apertado || o.pele !== 'harpa') return; var i = idx(e); if (i >= 0 && i !== ultimaI) { ultimaI = i; tocar(i); } });
    var soltar = function () { apertado = false; ultimaI = -1; };
    window.addEventListener('pointerup', soltar); window.addEventListener('pointercancel', soltar);
    area.addEventListener('keydown', function (e) { var b = e.target.closest('.mus-n'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tocar(+b.dataset.i); } });
    var TECLAS = '1234567890';
    function tecla(e) {
      if (!vivo || !caixa.isConnected || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      var i = TECLAS.indexOf(e.key); if (i >= 0 && i < n) { e.preventDefault(); tocar(i); }
    }
    document.addEventListener('keydown', tecla);
    return {
      tocar: tocar,
      acender: function (i, cl) { area.querySelectorAll('.mus-n.' + (cl || 'luz')).forEach(function (b) { b.classList.remove(cl || 'luz'); }); if (i >= 0 && area.children[i]) area.children[i].classList.add(cl || 'luz'); },
      apagar: function () { area.querySelectorAll('.mus-n').forEach(function (b) { b.classList.remove('luz', 'certa'); }); },
      parar: function () { vivo = false; document.removeEventListener('keydown', tecla); window.removeEventListener('pointerup', soltar); window.removeEventListener('pointercancel', soltar); }
    };
  }
  /* aviso quando os sons do site estão desligados */
  function aviso(caixa, T) {
    if (ligado()) return;
    var esc = escapar;
    var d = document.createElement('div'); d.className = 'mus-aviso';
    d.innerHTML = '<p>' + esc(T('Os sons do site estão desligados. Para ouvir os instrumentos, ligue os sons.')) + '</p><button class="btn sol" type="button">' + esc(T('Ligar os sons')) + '</button>';
    d.querySelector('button').onclick = function () { ligar(); preparar(); d.remove(); };
    caixa.prepend(d);
  }
  /* desenhos dos instrumentos, em volta de (160, 100) num quadro de 320 × 200 */
  var K = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var DESENHOS = {
    harpa: '<path d="M110 176 Q96 110 118 40 Q128 24 142 34 L150 46" fill="none" stroke="#8a5a33" stroke-width="12" stroke-linecap="round"/><path d="M110 176 Q96 110 118 40 Q128 24 142 34 L150 46" fill="none" stroke="#22303c" stroke-width="3" opacity=".25"/>' +
      '<path d="M210 176 Q226 110 204 40 Q194 24 180 34 L172 46" fill="none" stroke="#8a5a33" stroke-width="12" stroke-linecap="round"/><path d="M136 46 H186" stroke="#6b4426" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M100 150 Q160 196 220 150 L216 182 Q160 200 104 182Z" fill="#a0703f" ' + K + '/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var x = 128 + i * 7.3; return '<path d="M' + x.toFixed(1) + ' 50 L' + (x + (i - 4.5) * 1.2).toFixed(1) + ' 168" stroke="#f2cf5b" stroke-width="1.6"/>'; }).join(''),
    flauta: '<g transform="rotate(-18 160 100)"><rect x="40" y="88" width="240" height="22" rx="11" fill="#d9a560" ' + K + '/><path d="M40 92 h28 M40 106 h28" stroke="#a0703f" stroke-width="2"/>' +
      [120, 146, 172, 198, 224, 250].map(function (x) { return '<circle cx="' + x + '" cy="99" r="5" fill="#3b2a20"/>'; }).join('') + '<ellipse cx="52" cy="99" rx="5" ry="7" fill="#3b2a20"/></g>',
    teclado: '<rect x="40" y="70" width="240" height="80" rx="10" fill="#3b3150" ' + K + '/><rect x="52" y="96" width="216" height="46" fill="#fffaf0" ' + K + '/>' +
      [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<path d="M' + (52 + i * 27) + ' 96 V142" stroke="#22303c" stroke-width="2"/>'; }).join('') + [0, 1, 3, 4, 5].map(function (i) { return '<rect x="' + (71 + i * 27) + '" y="96" width="14" height="26" fill="#22303c"/>'; }).join('') +
      '<circle cx="70" cy="83" r="5" fill="#ffc83a"/><rect x="200" y="78" width="60" height="10" rx="4" fill="#5a5070"/>',
    shofar: '<path d="M60 130 Q120 150 190 110 Q236 80 250 36 L270 46 Q258 96 210 132 Q140 176 58 148Z" fill="#e8d2a6" ' + K + '/><path d="M58 130 V148" stroke="#22303c" stroke-width="3"/>' +
      '<path d="M100 140 q6 10 0 18 M150 126 q8 10 4 20 M204 108 q10 8 8 18" fill="none" stroke="#c9a87a" stroke-width="3"/>',
    tamborim: '<ellipse cx="160" cy="112" rx="72" ry="22" fill="#a0703f" ' + K + '/><path d="M88 112 V94 Q160 70 232 94 V112" fill="#a0703f" ' + K + '/><ellipse cx="160" cy="94" rx="72" ry="22" fill="#f3e3c3" ' + K + '/>' +
      '<path d="M130 92 q30 -10 60 0" stroke="#d9c49a" stroke-width="3" fill="none"/>',
    cimbalos: '<g transform="rotate(-14 110 110)"><ellipse cx="110" cy="110" rx="52" ry="16" fill="#d99a4a" ' + K + '/><ellipse cx="110" cy="104" rx="12" ry="5" fill="#b87333" ' + K + '/></g>' +
      '<g transform="rotate(14 210 110)"><ellipse cx="210" cy="110" rx="52" ry="16" fill="#d99a4a" ' + K + '/><ellipse cx="210" cy="104" rx="12" ry="5" fill="#b87333" ' + K + '/></g>' +
      '<path d="M160 60 v18 M146 66 l6 12 M174 66 l-6 12" stroke="#ffc83a" stroke-width="4" stroke-linecap="round"/>',
    campainhas: '<path d="M40 70 Q160 96 280 70 L284 150 Q160 176 36 150Z" fill="#3a5fb0" ' + K + '/>' +
      [70, 130, 190, 250].map(function (x, i) { var y = 156 + (i === 1 || i === 2 ? 6 : 0); return '<path d="M' + (x - 9) + ' ' + y + ' q9 -20 18 0 l3 8 h-24Z" fill="#ffc83a" ' + K + '/><circle cx="' + x + '" cy="' + (y + 11) + '" r="3" fill="#b8862e"/>' +
        '<circle cx="' + (x + 30) + '" cy="' + (y + 4) + '" r="9" fill="#b5352a" ' + K + '/><path d="M' + (x + 27) + ' ' + (y - 5) + ' l3 -4 l3 4" fill="none" stroke="#22303c" stroke-width="2"/>'; }).join('')
  };
  return {
    teclas: teclas, aviso: aviso, DESENHOS: DESENHOS,
    nota: nota, melodia: melodia, parar: parar, freq: freq, nome: nome, ligado: ligado, ligar: ligar,
    tocando: function () { return Date.now() < ultimo + 1200; },
    INSTRUMENTOS: Object.keys(INSTR)
  };
})();
