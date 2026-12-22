/* Biblioteca de desenhos: peças reutilizáveis para montar as cenas.
   Todas as cenas usam viewBox 0 0 320 200. Luz vem da esquerda. */
var D = (function () {
  var L = '#22303c';
  var K = 'stroke="' + L + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  var PELE = ['#e8b48a', '#c98d62', '#a06b45', '#f2c9a2'];
  var CAB = ['#4a2c17', '#2a1a10', '#7a4a24', '#b9b9b9'];

  function n(v) { return Math.round(v * 10) / 10; }
  var cont = 0;
  /* envolve em um grupo animado; atraso variado para nada se mover em sincronia */
  function an(cl, s) { cont++; return '<g class="' + cl + '" style="animation-delay:-' + ((cont * 0.73) % 4).toFixed(2) + 's">' + s + '</g>'; }

  /* ---------- fundo ---------- */
  function ceu(t) { return '<rect width="320" height="200" fill="url(#g-' + t + ')"/>'; }

  function sol(x, y, r) {
    r = r || 18;
    return an('an-pulsa', '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.8) + '" fill="#fff3b0" opacity=".35"/>') +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffd54a" ' + K + '/>' +
      '<path d="M' + n(x - r * .55) + ' ' + n(y - r * .2) + ' a' + n(r * .6) + ' ' + n(r * .6) + ' 0 0 1 ' + n(r * .5) + ' ' + n(-r * .4) + '" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>';
  }

  function lua(x, y) {
    return '<path d="M' + x + ' ' + (y - 14) + ' a14 14 0 1 0 12 20 a11 11 0 1 1 -12 -20Z" fill="#fff4c2" ' + K + '/>';
  }

  function estrelas(q, seed, alt) {
    var s = '', a = seed || 7; alt = alt || 110;
    for (var i = 0; i < q; i++) {
      a = (a * 9301 + 49297) % 233280;
      var x = (a / 233280) * 320;
      a = (a * 9301 + 49297) % 233280;
      var y = (a / 233280) * alt;
      s += '<circle class="an-pisca" style="animation-delay:-' + (i * 0.37 % 3).toFixed(2) + 's" cx="' + n(x) + '" cy="' + n(y) + '" r="' + (i % 3 ? 1.2 : 2) + '" fill="#fff"/>';
    }
    return s;
  }

  function nuvem(x, y, s) {
    s = s || 1;
    return an('an-nuvem', '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 a12 12 0 0 1 20 -10 a16 16 0 0 1 30 4 a10 10 0 0 1 8 16 H-4 a8 8 0 0 1 4 -10Z" fill="#fff" opacity=".92"/></g>');
  }

  function nuvemEscura(x, y, s) {
    s = s || 1;
    return an('an-nuvem', '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 a12 12 0 0 1 20 -10 a16 16 0 0 1 30 4 a10 10 0 0 1 8 16 H-4 a8 8 0 0 1 4 -10Z" fill="#5d6b7c" ' + K + '/></g>');
  }

  function morros(y, longe, perto) {
    longe = longe || '#b7dfa0'; perto = perto || '#7cc36b';
    return '<path d="M0 ' + (y - 6) + ' C60 ' + (y - 40) + ' 120 ' + (y - 34) + ' 170 ' + (y - 18) + ' S270 ' + (y - 44) + ' 320 ' + (y - 16) + ' V200 H0Z" fill="' + longe + '"/>' +
      '<path d="M0 ' + (y - 6) + ' C60 ' + (y - 40) + ' 120 ' + (y - 34) + ' 170 ' + (y - 18) + ' S270 ' + (y - 44) + ' 320 ' + (y - 16) + '" fill="none" stroke="#fff" stroke-width="3" opacity=".22"/>' +
      '<path d="M0 ' + (y + 10) + ' C70 ' + (y - 14) + ' 150 ' + (y - 6) + ' 200 ' + (y + 4) + ' S290 ' + (y - 12) + ' 320 ' + (y + 2) + ' V200 H0Z" fill="' + perto + '" ' + K + '/>' + tufos(y + 20, '#000', .13);
  }

  function deserto(y) {
    return '<path d="M0 ' + (y - 4) + ' C80 ' + (y - 30) + ' 150 ' + (y - 24) + ' 210 ' + (y - 10) + ' S300 ' + (y - 26) + ' 320 ' + (y - 14) + ' V200 H0Z" fill="#f2d49a"/>' +
      '<path d="M0 ' + (y + 12) + ' C90 ' + (y - 6) + ' 170 ' + y + ' 320 ' + (y + 8) + ' V200 H0Z" fill="#e7bd72" ' + K + '/>' + pedrinhas(y + 22);
  }

  /* detalhes do chão (posições fixas, para o desenho ser sempre igual) */
  function tufos(y, c, op) {
    var s = '';
    [[22, 0], [64, 12], [118, 4], [170, 16], [226, 6], [274, 14], [304, 2]].forEach(function (p) {
      var yy = y + p[1]; if (yy > 196) return;
      s += 'M' + p[0] + ' ' + yy + ' q-1 -4 -4 -5 M' + p[0] + ' ' + yy + ' q0 -5 1 -7 M' + p[0] + ' ' + yy + ' q1 -4 4 -4 ';
    });
    return '<path d="' + s + '" fill="none" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round" opacity="' + op + '"/>';
  }
  function pedrinhas(y) {
    var s = '';
    [[30, 4], [90, 14], [150, 2], [205, 12], [262, 6], [300, 16]].forEach(function (p) {
      var yy = y + p[1]; if (yy > 197) return;
      s += '<ellipse cx="' + p[0] + '" cy="' + yy + '" rx="2.6" ry="1.4"/><ellipse cx="' + (p[0] + 7) + '" cy="' + (yy + 3) + '" rx="1.4" ry=".9"/>';
    });
    return '<g fill="#000" opacity=".12">' + s + '</g>';
  }

  function chao(y, c) { return '<rect y="' + y + '" width="320" height="' + (200 - y) + '" fill="' + (c || '#e7c27a') + '"/><rect y="' + y + '" width="320" height="3" fill="#fff" opacity=".18"/>' + pedrinhas(y + 10); }

  function mar(y, c) {
    c = c || '#2f86c6';
    var w = 'M0 ' + y;
    for (var i = 0; i < 11; i++) w += ' q15 -8 30 0';
    return '<path d="' + w + ' V200 H0Z" fill="' + c + '" ' + K + '/>' +
      an('an-onda', '<path d="M20 ' + (y + 16) + ' q12 -5 24 0 M120 ' + (y + 26) + ' q12 -5 24 0 M230 ' + (y + 14) + ' q12 -5 24 0" fill="none" stroke="#9fdcf5" stroke-width="2.5" stroke-linecap="round"/>');
  }

  function raios(x, y, c, op) {
    var s = '';
    for (var i = 0; i < 12; i++) {
      var a1 = i * 30 * Math.PI / 180, a2 = (i * 30 + 12) * Math.PI / 180;
      s += '<path d="M' + x + ' ' + y + ' L' + n(x + Math.cos(a1) * 260) + ' ' + n(y + Math.sin(a1) * 260) + ' L' + n(x + Math.cos(a2) * 260) + ' ' + n(y + Math.sin(a2) * 260) + 'Z"/>';
    }
    return '<g fill="' + (c || '#fff') + '" opacity="' + (op || .25) + '"><g class="an-gira" style="transform-origin:' + x + 'px ' + y + 'px">' + s + '</g></g>';
  }

  function arcoiris(cx, cy, r) {
    var cs = ['#e8503a', '#f59b3a', '#f4d03f', '#7cc36b', '#3aa6dd', '#6a5acd'], s = '';
    for (var i = 0; i < cs.length; i++) {
      var rr = r - i * 6;
      s += '<path d="M' + (cx - rr) + ' ' + cy + ' A' + rr + ' ' + rr + ' 0 0 1 ' + (cx + rr) + ' ' + cy + '" fill="none" stroke="' + cs[i] + '" stroke-width="6.5"/>';
    }
    return '<g opacity=".9">' + s + '</g>';
  }

  /* ---------- pessoas ---------- */
  function braco(d, c) {
    return '<path d="' + d + '" fill="none" stroke="' + L + '" stroke-width="7.5" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>';
  }
  function mao(x, y, k) { return '<circle cx="' + x + '" cy="' + y + '" r="3.6" fill="' + k + '" ' + K + ' stroke-width="1.8"/>'; }

  /* P(x, y, opções): x,y = pés.
     c roupa, b faixa, k pele (0-3), h cabelo (0-3), s escala, f espelhar,
     a pose: baixo | cima | abertos | cajado | ora | aponta | segura
     m mulher, v véu (cor), d barba, l auréola de luz, r coroa, w asas, o olhos fechados,
     u turbante (cor), g bolsa de viagem a tiracolo (cor) */
  function P(x, y, o) {
    o = o || {};
    var s = o.s || 1, c = o.c || '#3aa6dd';
    var k = typeof o.k === 'string' ? o.k : PELE[o.k || 0];
    var h = typeof o.h === 'string' ? o.h : CAB[o.h || 0];
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + (o.f ? -s : s) + ' ' + s + ')">';
    g += '<g class="' + (o.a === 'cima' || o.a === 'abertos' ? 'an-louva' : 'an-resp') + '" style="animation-delay:-' + ((++cont * 0.61) % 3).toFixed(2) + 's">';
    g += '<ellipse cx="2" cy="0" rx="15" ry="3.2" fill="#000" opacity=".16"/>';
    if (o.w) {
      g += '<path d="M-6 -36 C-30 -52 -38 -30 -30 -14 C-22 -22 -14 -26 -6 -26Z" fill="#fff" ' + K + '/>' +
        '<path d="M6 -36 C30 -52 38 -30 30 -14 C22 -22 14 -26 6 -26Z" fill="#f0f6fb" ' + K + '/>';
    }
    if (o.l) g += '<circle cx="0" cy="-47" r="15" fill="#fff3b0" stroke="#ffd54a" stroke-width="2.5" opacity=".9"/>';
    if (o.v) g += '<path d="M-11 -46 Q-12 -60 0 -60 Q12 -60 11 -46 L13 -30 L-13 -30Z" fill="' + o.v + '" ' + K + '/>';
    else if (o.m) g += '<path d="M-10 -46 Q-11 -59 0 -58 Q11 -59 10 -46 L11 -33 L-11 -33Z" fill="' + h + '" ' + K + '/>';
    var a = o.a || 'baixo', ae, ad;
    if (a === 'cima') { ae = 'M-6 -34 L-15 -55'; ad = 'M6 -34 L15 -55'; }
    else if (a === 'abertos') { ae = 'M-6 -34 L-22 -36'; ad = 'M6 -34 L22 -36'; }
    else if (a === 'ora') { ae = 'M-6 -34 L-2 -27'; ad = 'M6 -34 L2 -27'; }
    else if (a === 'aponta') { ae = 'M-6 -34 L-10 -16'; ad = 'M6 -34 L22 -48'; }
    else if (a === 'cajado') { ae = 'M-6 -34 L-10 -16'; ad = 'M6 -34 L15 -27'; }
    else if (a === 'segura') { ae = 'M-6 -34 L-9 -24'; ad = 'M6 -34 L9 -24'; }
    else { ae = 'M-6 -34 L-10 -16'; ad = 'M6 -34 L10 -16'; }
    g += '<path d="M-8 -37 Q0 -41 8 -37 L13 0 L-13 0Z" fill="' + c + '" ' + K + '/>';
    g += '<path d="M4 -38 L13 0 L5 0Z" fill="#000" opacity=".13"/>';
    g += '<path d="M-12.4 -4.5 L12.4 -4.5" stroke="#fff" stroke-width="1.8" opacity=".3"/>';
    g += '<path d="M-4.5 -38.6 L0 -33.5 L4.5 -38.6" fill="none" stroke="' + L + '" stroke-width="1.3" stroke-linejoin="round" opacity=".75"/>';
    g += '<path d="M-9.5 0.2 q0 -3.2 4.2 -3 q2.4 .2 2.4 3Z M2.9 0.2 q0 -3.2 4.2 -3 q2.6 .2 2.6 3Z" fill="#7a4a24" ' + K + ' stroke-width="1.4"/>';
    g += '<path d="M-6 -36 L-9 -6" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>';
    if (o.b) g += '<path d="M-10 -22 L10 -24" stroke="' + o.b + '" stroke-width="4" stroke-linecap="round"/>';
    if (o.g) g += '<path d="M-6 -37 L9 -15" stroke="' + L + '" stroke-width="4.5" stroke-linecap="round"/><path d="M-6 -37 L9 -15" stroke="#8a5a32" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M4 -17 H16 Q17 -17 17 -15 V-8 Q17 -6 15 -6 H5 Q3 -6 3 -8 V-15 Q3 -17 4 -17Z" fill="' + o.g + '" ' + K + ' stroke-width="2"/><path d="M3.5 -14 H16.5" stroke="' + L + '" stroke-width="1.4" opacity=".6"/>';
    g += braco(ae, c) + braco(ad, c);
    var pe = function (d) { var p = d.split(' L')[1].split(' '); return mao(+p[0], +p[1], k); };
    g += pe(ae) + pe(ad);
    if (a === 'cajado') g += '<path d="M17 -62 Q22 -68 18 -72 M17 -62 L17 0" fill="none" stroke="#7a4a24" stroke-width="3.5" stroke-linecap="round"/>' + mao(15, -27, k);
    g += '<circle cx="0" cy="-47" r="9.5" fill="' + k + '" ' + K + '/>';
    if (o.o) g += '<path d="M-5 -47 q2 1.5 4 0 M1 -47 q2 1.5 4 0" stroke="' + L + '" stroke-width="1.4" fill="none"/>';
    else g += '<circle cx="-3.2" cy="-47.5" r="1.5" fill="' + L + '"/><circle cx="3.2" cy="-47.5" r="1.5" fill="' + L + '"/>' +
      '<circle cx="-2.7" cy="-48" r=".5" fill="#fff"/><circle cx="3.7" cy="-48" r=".5" fill="#fff"/>' +
      '<path d="M-5.2 -50.6 q2 -1.3 3.8 0 M1.4 -50.6 q2 -1.3 3.8 0" stroke="' + L + '" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".7"/>';
    g += '<path d="M.2 -46.4 q1.3 1.4 -.3 2.2" stroke="' + L + '" stroke-width="1" fill="none" stroke-linecap="round" opacity=".55"/>';
    g += '<path d="M3 -53 a9.5 9.5 0 0 1 5.6 7" stroke="#000" stroke-width="2.4" fill="none" opacity=".1"/>';
    g += '<path d="M-2.5 -42.5 q2.5 2 5 0" stroke="' + L + '" stroke-width="1.3" fill="none"/>';
    g += '<circle cx="-5.5" cy="-44" r="1.8" fill="#ff8a7a" opacity=".45"/><circle cx="5.5" cy="-44" r="1.8" fill="#ff8a7a" opacity=".45"/>';
    if (o.v) g += '<path d="M-10.5 -48 Q0 -62 10.5 -48 Q8 -56 0 -56 Q-8 -56 -10.5 -48Z" fill="' + o.v + '" ' + K + ' stroke-width="1.8"/>';
    else if (o.u) g += '<path d="M-10.8 -48 Q-13 -63 0 -63 Q13 -63 10.8 -48 Q6 -52.5 0 -52.5 Q-6 -52.5 -10.8 -48Z" fill="' + o.u + '" ' + K + ' stroke-width="1.8"/>' +
      '<path d="M-10 -53 Q0 -60 10 -55 M-9 -57.5 Q1 -63 9 -58.5" stroke="' + L + '" stroke-width="1.2" fill="none" opacity=".45"/>';
    else if (o.m) g += '<path d="M-9.5 -48 Q-6 -58 0 -57 Q6 -58 9.5 -48 Q5 -53 0 -53 Q-5 -53 -9.5 -48Z" fill="' + h + '"/>';
    else g += '<path d="M-9.5 -48 Q-8 -58 0 -57.5 Q8 -58 9.5 -48 Q6 -52 0 -52 Q-6 -52 -9.5 -48Z" fill="' + h + '" ' + K + ' stroke-width="1.6"/>' +
      '<path d="M-5 -55 q4 -2.2 8 -.6" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".3"/>';
    if (o.d) g += '<path d="M-8.5 -45 Q-7 -33 0 -32 Q7 -33 8.5 -45 Q5 -40 2.5 -41 Q0 -39 -2.5 -41 Q-5 -40 -8.5 -45Z" fill="' + (o.d === true ? h : o.d) + '" ' + K + ' stroke-width="1.5"/>';
    if (o.r) g += '<path d="M-7 -55 L-7 -63 L-3.5 -59 L0 -65 L3.5 -59 L7 -63 L7 -55Z" fill="#ffc83a" ' + K + ' stroke-width="1.6"/>';
    return g + '</g></g>';
  }

  /* Jesus: sempre túnica branca com manto vermelho e luz suave */
  function J(x, y, o) {
    o = o || {};
    var t = { c: '#fbfbf5', b: '#d23f2f', d: true, h: 0, k: 1, a: o.a || 'baixo', s: o.s || 1, f: o.f, l: o.l };
    return P(x, y, t);
  }

  /* ---------- natureza ---------- */
  function arvore(x, y, s, fruta) {
    s = s || 1;
    var f = '';
    if (fruta === true) fruta = '#e8503a';
    if (fruta) f = '<circle cx="-10" cy="-34" r="3.5" fill="' + fruta + '" ' + K + ' stroke-width="1.5"/><circle cx="9" cy="-40" r="3.5" fill="' + fruta + '" ' + K + ' stroke-width="1.5"/><circle cx="2" cy="-26" r="3.5" fill="' + fruta + '" ' + K + ' stroke-width="1.5"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="an-vento" style="animation-delay:-' + ((++cont * 0.53) % 4).toFixed(2) + 's"><ellipse cx="4" cy="0" rx="18" ry="3" fill="#000" opacity=".15"/>' +
      '<path d="M-4 0 L-3 -22 L3 -22 L4 0Z" fill="#8a5a33" ' + K + '/>' +
      '<path d="M-1 -18 L-8 -26 M1 -20 L8 -28" stroke="#8a5a33" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M-14 -22 a12 12 0 0 1 -2 -20 a16 16 0 0 1 28 -6 a12 12 0 0 1 4 22 a14 14 0 0 1 -30 4Z" fill="#5aa64b" ' + K + '/>' +
      '<path d="M16 -42 a12 12 0 0 1 2 18 a14 14 0 0 1 -18 6 a18 18 0 0 0 16 -24Z" fill="#000" opacity=".13"/>' +
      '<circle cx="-7" cy="-42" r="6" fill="#8fd47a" opacity=".7"/><circle cx="6" cy="-48" r="3" fill="#8fd47a" opacity=".6"/>' + f + '</g></g>';
  }

  function palmeira(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="an-vento">' +
      '<path d="M-3 0 Q-6 -30 2 -56 L6 -55 Q0 -30 4 0Z" fill="#a0703f" ' + K + '/>' +
      '<g fill="#4f9a45" ' + K + '><path d="M4 -56 Q-18 -66 -32 -50 Q-14 -58 4 -54Z"/><path d="M4 -56 Q26 -68 38 -50 Q20 -58 4 -54Z"/><path d="M4 -56 Q-4 -76 -22 -76 Q-6 -68 4 -56Z"/><path d="M4 -56 Q14 -78 30 -74 Q14 -68 4 -56Z"/></g></g></g>';
  }

  function arbusto(x, y, s, c) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-16 0 a9 9 0 0 1 6 -14 a10 10 0 0 1 18 -2 a8 8 0 0 1 8 16Z" fill="' + (c || '#5aa64b') + '" ' + K + '/></g>';
  }

  function pedra(x, y, r, c) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r * .7) + '" fill="' + (c || '#a39a8a') + '" ' + K + '/>';
  }

  function fogo(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="an-chama"><path d="M-14 0 C-18 -14 -6 -18 -8 -32 C2 -24 4 -18 4 -14 C8 -20 10 -28 8 -36 C20 -24 18 -10 14 0Z" fill="#f59b3a" ' + K + '/>' +
      '<path d="M-6 0 C-8 -8 -2 -10 -2 -18 C4 -12 6 -8 6 0Z" fill="#ffd54a"/></g></g>';
  }

  /* ---------- construções ---------- */
  function casa(x, y, w, h, c) {
    c = c || '#e9cf9e';
    return '<g transform="translate(' + x + ' ' + y + ')"><rect x="0" y="' + (-h) + '" width="' + w + '" height="' + h + '" fill="' + c + '" ' + K + '/>' +
      '<rect x="' + (w * .62) + '" y="' + (-h) + '" width="' + (w * .38) + '" height="' + h + '" fill="#000" opacity=".1"/>' +
      '<rect x="-2" y="' + (-h - 4) + '" width="' + (w + 4) + '" height="5" fill="#c9a66a" ' + K + ' stroke-width="2"/>' +
      '<path d="M' + (w * .3) + ' 0 V' + (-h * .45) + ' a' + (w * .1) + ' ' + (w * .1) + ' 0 0 1 ' + (w * .2) + ' 0 V0Z" fill="#6b4a2c" ' + K + ' stroke-width="2"/>' +
      '<rect x="' + (w * .65) + '" y="' + (-h * .78) + '" width="' + (w * .16) + '" height="' + (h * .2) + '" fill="#4a3826" ' + K + ' stroke-width="2"/></g>';
  }

  function cidade(y, c) {
    return casa(10, y, 42, 34, c) + casa(48, y, 30, 48, '#f1dcae') + casa(82, y, 46, 30, c) + casa(196, y, 38, 44, '#f1dcae') + casa(236, y, 48, 32, c) + casa(280, y, 34, 50, '#f1dcae');
  }

  function muralha(x, y, w, h, c) {
    c = c || '#d9b77a';
    var am = '';
    for (var i = 0; i < w; i += 16) am += '<rect x="' + i + '" y="' + (-h - 8) + '" width="9" height="9" fill="' + c + '" ' + K + ' stroke-width="2"/>';
    var tij = '';
    for (var r = 1; r < h / 12; r++) tij += '<path d="M0 ' + (-r * 12) + ' H' + w + '" stroke="#b08f55" stroke-width="1.5"/>';
    return '<g transform="translate(' + x + ' ' + y + ')">' + am + '<rect x="0" y="' + (-h) + '" width="' + w + '" height="' + h + '" fill="' + c + '" ' + K + '/>' + tij + '</g>';
  }

  function templo(x, y, s) {
    s = s || 1;
    var col = '';
    for (var i = 0; i < 5; i++) col += '<rect x="' + (-44 + i * 20) + '" y="-46" width="8" height="46" fill="#fffaf0" ' + K + ' stroke-width="2"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-56" y="-4" width="112" height="8" fill="#e9dcc0" ' + K + '/>' +
      '<rect x="-52" y="-48" width="104" height="48" fill="#f3e6c8" ' + K + '/>' + col +
      '<rect x="-10" y="-30" width="20" height="30" fill="#c9a24a" ' + K + ' stroke-width="2"/>' +
      '<path d="M-60 -48 L0 -76 L60 -48Z" fill="#ffc83a" ' + K + '/><rect x="-60" y="-52" width="120" height="6" fill="#e8b23a" ' + K + ' stroke-width="2"/></g>';
  }

  function tenda(x, y, s, c) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-30 0 L0 -36 L30 0Z" fill="' + (c || '#c98a52') + '" ' + K + '/><path d="M0 -36 L30 0 L10 0Z" fill="#000" opacity=".12"/><path d="M-6 0 L0 -20 L6 0Z" fill="#4a3826"/></g>';
  }

  function barco(x, y, s, vela) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="an-balanca"><path d="M-46 -14 L46 -14 L34 6 L-34 6Z" fill="#a66a3a" ' + K + '/><path d="M-40 -6 H40" stroke="#7a4a24" stroke-width="2"/>' +
      (vela === false ? '' : '<path d="M0 -14 V-70" stroke="' + L + '" stroke-width="3"/><path d="M2 -66 Q30 -44 4 -20Z" fill="#fffaf0" ' + K + '/>') + '</g></g>';
  }

  function cruz(x, y, s, c) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-4" y="-62" width="8" height="62" fill="' + (c || '#8a5a33') + '" ' + K + '/><rect x="-22" y="-50" width="44" height="8" fill="' + (c || '#8a5a33') + '" ' + K + '/></g>';
  }

  function estrela(x, y, r, c) {
    var p = '';
    for (var i = 0; i < 10; i++) {
      var rr = i % 2 ? r * .45 : r, a = -Math.PI / 2 + i * Math.PI / 5;
      p += (i ? 'L' : 'M') + n(x + Math.cos(a) * rr) + ' ' + n(y + Math.sin(a) * rr);
    }
    return an('an-pulsa', '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.8) + '" fill="#fff3b0" opacity=".3"/>') + '<path d="' + p + 'Z" fill="' + (c || '#ffd54a') + '" ' + K + ' stroke-width="2"/>';
  }

  function tabuas(x, y, s) {
    s = s || 1;
    var l = '<path d="M-20 -30 h12 M-20 -24 h12 M-20 -18 h12 M-20 -12 h12 M6 -30 h12 M6 -24 h12 M6 -18 h12 M6 -12 h12" stroke="#7a6a55" stroke-width="2"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-24 0 V-34 a8 8 0 0 1 16 0 V0Z" fill="#cfc5b4" ' + K + '/><path d="M2 0 V-34 a8 8 0 0 1 16 0 V0Z" fill="#cfc5b4" ' + K + '/>' + l + '</g>';
  }

  function rolo(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-18" y="-12" width="36" height="24" fill="#fbf0d4" ' + K + '/><rect x="-24" y="-15" width="7" height="30" rx="3" fill="#a66a3a" ' + K + '/><rect x="17" y="-15" width="7" height="30" rx="3" fill="#a66a3a" ' + K + '/><path d="M-12 -5 h24 M-12 1 h24 M-12 7 h16" stroke="#b9a37a" stroke-width="2"/></g>';
  }

  function cesto(x, y, s, cheio) {
    s = s || 1;
    /* cesto trançado de vime, do tamanho de antes (40 de largura) */
    var c = cheio ? '<ellipse cx="-8" cy="-16" rx="10" ry="6" fill="#d9a560" ' + K + ' stroke-width="2"/><ellipse cx="8" cy="-17" rx="10" ry="6" fill="#c98f4e" ' + K + ' stroke-width="2"/><path d="M-11 -17 q3 -2 6 0 M5 -18 q3 -2 6 0" stroke="#a8743c" stroke-width="1.1" fill="none"/>' : '';
    var t = '<path d="M-20 -14 L-15 0 H15 L20 -14Z" fill="#c9a064" ' + K + '/>';
    for (var i = -2; i <= 2; i++) t += '<path d="M' + (i * 6.5) + ' -14 L' + (i * 5) + ' 0" stroke="#8b6a3a" stroke-width="1.2"/>';
    for (var j = 0; j < 3; j++) { var yy = -10.5 + j * 3.6; t += '<path d="M' + (-18.6 + j * 1.2) + ' ' + yy + ' Q0 ' + (yy + 2) + ' ' + (18.6 - j * 1.2) + ' ' + yy + '" fill="none" stroke="#a37f48" stroke-width="1.2"/>'; }
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + c + t + '<rect x="-21.5" y="-16.5" width="43" height="4" rx="2" fill="#b08550" ' + K + ' stroke-width="2"/></g>';
  }

  function tumulo(x, y, s, aberto) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-60 0 C-62 -70 40 -80 50 0Z" fill="#b5a48a" ' + K + '/>' +
      '<path d="M-30 0 C-30 -34 6 -34 6 0Z" fill="#2a2018" ' + K + '/>' +
      (aberto ? '<circle cx="30" cy="-16" r="20" fill="#9a8a70" ' + K + '/>' : '<circle cx="-12" cy="-16" r="20" fill="#9a8a70" ' + K + '/>') + '</g>';
  }

  /* ---------- animais ---------- */
  function ovelha(x, y, s, f) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><g class="an-pula" style="animation-delay:-' + ((++cont * 0.7) % 3).toFixed(2) + 's"><path d="M-8 0 V-6 M6 0 V-6" stroke="' + L + '" stroke-width="3"/>' +
      '<path d="M-14 -10 a6 6 0 0 1 4 -10 a7 7 0 0 1 12 -2 a6 6 0 0 1 10 6 a6 6 0 0 1 -2 10 H-10 a5 5 0 0 1 -4 -4Z" fill="#fff" ' + K + '/>' +
      '<ellipse cx="15" cy="-16" rx="5" ry="6" fill="#4a3c33" ' + K + ' stroke-width="2"/><circle cx="16.5" cy="-17" r="1" fill="#fff"/></g></g>';
  }

  function leao(x, y, s, f) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><g class="an-resp">' +
      '<path d="M-26 -14 Q-36 -20 -34 -30" fill="none" stroke="' + L + '" stroke-width="3"/><circle cx="-34" cy="-31" r="3" fill="#a0652a"/>' +
      '<path d="M-26 0 V-20 Q-24 -28 -10 -28 H10 Q16 -28 16 -20 V0 H10 V-10 H-18 V0Z" fill="#e8a64a" ' + K + '/>' +
      '<circle cx="18" cy="-30" r="15" fill="#a0652a" ' + K + '/><circle cx="20" cy="-29" r="10" fill="#e8a64a" ' + K + ' stroke-width="2"/>' +
      '<circle cx="17" cy="-31" r="1.4" fill="' + L + '"/><circle cx="24" cy="-31" r="1.4" fill="' + L + '"/><path d="M19 -25 q2 2 4 0" stroke="' + L + '" stroke-width="1.4" fill="none"/></g></g>';
  }

  function peixe(x, y, s, c, f) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><g class="an-nada" style="animation-delay:-' + ((++cont * 0.47) % 2).toFixed(2) + 's"><path d="M-14 0 C-6 -10 10 -10 16 0 C10 10 -6 10 -14 0Z M-14 0 L-22 -7 L-22 7Z" fill="' + (c || '#f59b3a') + '" ' + K + ' stroke-width="2"/><circle cx="9" cy="-2" r="1.5" fill="' + L + '"/></g></g>';
  }

  function pomba(x, y, s, f) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><g class="an-voa"><path d="M-20 4 C-8 -8 12 -8 20 2 L28 -2 L24 8 C14 18 -8 18 -20 4Z" fill="#fff" ' + K + '/>' +
      '<g class="an-asa"><path d="M-6 2 C-2 -20 14 -24 20 -22 C14 -10 8 -2 4 6Z" fill="#eef4f8" ' + K + '/></g><circle cx="20" cy="2" r="1.5" fill="' + L + '"/></g></g>';
  }

  function serpente(x, y, s, c) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="an-resp"><path d="M-30 0 C-20 -14 -6 8 6 -6 C14 -16 20 -20 26 -14" fill="none" stroke="' + L + '" stroke-width="9" stroke-linecap="round"/><path d="M-30 0 C-20 -14 -6 8 6 -6 C14 -16 20 -20 26 -14" fill="none" stroke="' + (c || '#6aa84f') + '" stroke-width="5" stroke-linecap="round"/><circle cx="27" cy="-15" r="5" fill="' + (c || '#6aa84f') + '" ' + K + ' stroke-width="2"/><circle cx="29" cy="-16" r="1.2" fill="' + L + '"/></g></g>';
  }

  function jumento(x, y, s, f) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M-18 0 V-14 M-10 0 V-14 M10 0 V-14 M16 0 V-14" stroke="' + L + '" stroke-width="3.5"/>' +
      '<rect x="-22" y="-28" width="42" height="18" rx="9" fill="#9a9087" ' + K + '/><path d="M14 -24 L24 -40 L34 -34 L26 -20Z" fill="#9a9087" ' + K + '/><path d="M24 -40 L22 -50 L27 -42 M28 -38 L30 -48 L31 -38" fill="#9a9087" ' + K + ' stroke-width="2"/><circle cx="28" cy="-34" r="1.4" fill="' + L + '"/></g>';
  }

  function camelo(x, y, s, f) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M-16 0 V-18 M-8 0 V-18 M10 0 V-18 M16 0 V-18" stroke="' + L + '" stroke-width="3.5"/>' +
      '<path d="M-22 -18 Q-22 -30 -12 -32 Q-6 -44 2 -32 Q8 -40 14 -32 Q20 -30 20 -18Z" fill="#d1a15f" ' + K + '/><path d="M18 -24 Q26 -30 26 -44 L34 -44 Q36 -40 30 -38 Q30 -26 22 -18Z" fill="#d1a15f" ' + K + '/><circle cx="30" cy="-42" r="1.2" fill="' + L + '"/></g>';
  }

  function girafa(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-4 0 L0 -44 L6 -44 L6 0Z" fill="#f4c66a" ' + K + '/><ellipse cx="6" cy="-46" rx="9" ry="5" fill="#f4c66a" ' + K + '/><circle cx="2" cy="-20" r="2" fill="#a0652a"/><circle cx="4" cy="-32" r="2" fill="#a0652a"/><circle cx="8" cy="-47" r="1.2" fill="' + L + '"/></g>';
  }

  function elefante(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-16 0 V-24 Q-16 -36 0 -36 Q14 -36 16 -24 Q24 -20 22 0 H16 V-10 H-10 V0Z" fill="#a8b0b8" ' + K + '/><path d="M18 -20 Q26 -10 22 0" fill="none" stroke="' + L + '" stroke-width="2.5"/><ellipse cx="6" cy="-26" rx="8" ry="9" fill="#97a0a8" ' + K + ' stroke-width="2"/><circle cx="14" cy="-28" r="1.3" fill="' + L + '"/></g>';
  }

  function baleia(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="an-balanca"><path d="M-70 0 C-60 -44 40 -48 70 -14 L100 -34 L92 0 L104 30 L70 12 C30 44 -60 40 -70 0Z" fill="#5b7fa6" ' + K + '/>' +
      '<path d="M-62 10 C-30 34 30 32 66 12" fill="#c7d8e8" ' + K + '/><path d="M-70 2 L-30 6" fill="none" ' + K + '/>' +
      '<circle cx="-36" cy="-12" r="5" fill="#fff" ' + K + ' stroke-width="2"/><circle cx="-35" cy="-12" r="2" fill="' + L + '"/></g></g>';
  }

  /* ---------- montagem ---------- */
  function cena(conteudo, rotulo) {
    return '<svg class="cena" viewBox="0 0 320 200" ' + (rotulo ? 'role="img" aria-label="' + rotulo + '"' : 'aria-hidden="true"') + '>' + conteudo +
      '<rect width="320" height="200" fill="url(#d-luz)" pointer-events="none"/><rect width="320" height="200" fill="url(#d-vinheta)" pointer-events="none"/></svg>';
  }

  return {
    an: an, K: K, L: L, ceu: ceu, sol: sol, lua: lua, estrelas: estrelas, nuvem: nuvem, nuvemEscura: nuvemEscura,
    morros: morros, deserto: deserto, chao: chao, mar: mar, raios: raios, arcoiris: arcoiris,
    P: P, J: J, arvore: arvore, palmeira: palmeira, arbusto: arbusto, pedra: pedra, fogo: fogo,
    casa: casa, cidade: cidade, muralha: muralha, templo: templo, tenda: tenda, barco: barco, cruz: cruz,
    estrela: estrela, tabuas: tabuas, rolo: rolo, cesto: cesto, tumulo: tumulo,
    ovelha: ovelha, leao: leao, peixe: peixe, pomba: pomba, serpente: serpente, jumento: jumento,
    camelo: camelo, girafa: girafa, elefante: elefante, baleia: baleia, cena: cena
  };
})();
