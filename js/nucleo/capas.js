/* Capas desenhadas da vitrine (SVG 320×200), uma por jogo do catálogo. Carregado depois que a vitrine aparece,
   para a página de Atividades abrir mais leve. Jogo novo: pôr a capa aqui, com o mesmo id do catálogo. */
var CAPAS = (function () {
  var d = D;
  /* pedacinhos de desenho para as capas (viewBox 320×200) */
  /* pessoa com enfeites na roupa (barra bordada, coroa), que respiram junto com ela */
  var V = function (x, y, s, o, mais) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + d.P(0, 0, o).slice(0, -8) + mais + '</g></g></g>'; };
  /* muralha de pedra em fiadas desencontradas e campo de cevada madura */
  var MU = function (x, base, w, h, cor, ameia) {
    var s = '', r = 0, y, v;
    if (ameia) for (v = 0; v + 9 <= w; v += 17) s += '<path d="M' + v + ' ' + (-h) + ' v-8 h9 v8" fill="' + cor + '" stroke="#22303c" stroke-width="2"/>';
    s += '<rect y="' + (-h) + '" width="' + w + '" height="' + h + '" fill="' + cor + '" stroke="#22303c" stroke-width="2.4"/>';
    for (y = 0; y < h - 4; y += 11, r++) { s += '<path d="M1 ' + (-y) + ' H' + (w - 1); for (v = r % 2 * 10 + 8; v < w - 2; v += 20) s += ' M' + v + ' ' + (-y) + ' V' + Math.max(-y - 11, -h); s += '" stroke="#a88f5e" stroke-width="1.4"/>'; }
    return '<g transform="translate(' + x + ' ' + base + ')">' + s + '</g>';
  };
  var CV = function (y) {
    for (var s = '', i = 0; i < 46; i++) { var x = i * 7 + 2, t = 30 - i * 5 % 7; s += '<path d="M' + x + ' ' + y + ' Q' + x + ' ' + (y - t + 4) + ' ' + (x + 3) + ' ' + (y - t) + '" stroke="#b8923c" stroke-width="1.5" fill="none"/><path d="M' + (x + 2) + ' ' + (y - t) + ' q6 -2 7 6 q-5 1 -7 -6Z" fill="#e9c45c" stroke="#8a6a24" stroke-width=".9"/>'; }
    return s;
  };
  var R = function (x, y, w, h, c, r, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 6) + '" fill="' + c + '" stroke="#22303c" stroke-width="3"' + (extra || '') + '/>'; };
  var C = function (x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="#22303c" stroke-width="3"/>'; };
  var TX = function (x, y, t, s, c) { return '<text x="' + x + '" y="' + y + '" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="' + s + '" fill="' + (c || '#22303c') + '" text-anchor="middle">' + t + '</text>'; };
  var fundo = function (a, b) { return '<rect width="320" height="200" fill="' + a + '"/><circle cx="40" cy="30" r="70" fill="' + b + '" opacity=".5"/><circle cx="290" cy="190" r="90" fill="' + b + '" opacity=".45"/>'; };
  /* o pátio do templo e o menino Jesus nas mantas (Simeão e Ana) */
  var PATIO = function (d, k, f, ceu) { var col = '', lado = ''; [118, 138, 182, 202].forEach(function (x) { col += '<path d="M' + (x - 5) + ' 118 V52 H' + (x + 5) + ' V118Z" fill="#fffaf0" ' + f + '/><path d="M' + (x - 7) + ' 52 v-5 h14 v5Z" fill="#e8b23a" ' + f + '/>'; });
    [8, 34, 60, 260, 286, 312].forEach(function (x) { lado += '<path d="M' + (x - 5) + ' 128 V84 H' + (x + 5) + ' V128Z" fill="#f6edd8" ' + f + '/>'; });
    return d.ceu(ceu || 'day') + '<path d="M-4 128 V72 H78 V128Z M242 128 V72 H324 V128Z" fill="#d9c49a" ' + k + '/>' + lado + '<path d="M-6 84 V70 H82 V84Z M238 84 V70 H326 V84Z" fill="#efe0bc" ' + k + '/><path d="M96 128 V34 H224 V128Z" fill="#f7efdc" ' + k + '/><path d="M90 34 V24 H230 V34Z" fill="#e8b23a" ' + k + '/><path d="M96 24 l5 -8 5 8 M116 24 l5 -8 5 8 M136 24 l5 -8 5 8 M157 24 l5 -8 5 8 M178 24 l5 -8 5 8 M198 24 l5 -8 5 8 M214 24 l5 -8 5 8" fill="#e8b23a" ' + f + '/>' + col +
      '<path d="M147 122 V58 H173 V122Z" fill="#7a3f6a" ' + k + '/><path d="M153 60 V120 M160 60 V120 M167 60 V120" stroke="#a8659a" stroke-width="2"/><path d="M144 58 H176" stroke="#e8b23a" stroke-width="5"/><path d="M84 128 V121 H236 V128Z M72 136 V128 H248 V136Z M60 144 V136 H260 V144Z" fill="#e6d8b6" ' + k + '/><path d="M0 144 H320 V200 H0Z" fill="#dccba4"/><path d="M0 144 H320" ' + k + '/><path d="M0 160 H320 M0 180 H320 M50 144 L36 160 M130 144 L124 160 M200 144 L206 160 M276 144 L290 160 M80 160 L68 180 M164 160 V180 M250 160 L262 180 M30 180 L14 200 M118 180 L110 200 M212 180 L220 200 M306 180 L322 200" stroke="#bfa97a" stroke-width="1.600" fill="none"/>'; };
  var MENINO = function (k, f, x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + '<path d="M-13 1 Q-14 -8 -5 -8 H7 Q17 -7 16 0 Q15 8 5 8 H-5 Q-12 8 -13 1Z" fill="#fbf6e6" ' + k + '/><path d="M-1 -7 L4 8 M7 -8 L11 6" stroke="#c9b98a" stroke-width="1.500"/><circle cx="-9" cy="-1" r="6" fill="#d9a27a" ' + f + '/><path d="M-12 -1 q1.300 1.200 2.600 0 M-8 -1 q1.300 1.200 2.600 0 M-10 2 q1.200 1 2.400 0" stroke="#22303c" stroke-width="1" fill="none"/><path d="M-14 -4 Q-9 -10 -4 -4" stroke="#3a2418" stroke-width="2.200" fill="none"/>' + '</g>'; };
  /* a barra bordada da roupa, o poço, a giesta, o templo de Salomão, a lira e a harpa (Agar, a sunamita e Josafá) */
  var BAR = function (c, d) { return '<path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="' + c + '" stroke="#22303c" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="' + d + '" stroke-width="1.2" fill="none"/>'; };
  var ROUPA = function (x, y, s, o, mais) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (o.f ? -s : s) + ' ' + s + ')">' + d.P(0, 0, Object.assign({}, o, { f: 0 })).slice(0, -8) + mais + '</g></g></g>'; };
  var PECA = function (x, y, s, p) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + p + '</g>'; };
  var POCO = '<g transform="translate(0 0)"><ellipse cy="4" rx="34" ry="8" opacity=".16"/><ellipse cy="-9" rx="28" ry="9" fill="#b8a884" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><ellipse cy="-9" rx="20" ry="6" fill="#4a97cc" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><g class="jg-onda"><path d="M-11 -9 q5 -2 10 0 M2 -7 q4 -2 8 0" stroke="#e2f3fc" stroke-width="1.5" fill="none"/></g><path d="M-27 0.1 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#cbbd9c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-19.2 2.1 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#b8a884" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-11.4 3.5 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#d6caac" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-3.6000000000000014 4 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#cbbd9c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M4.199999999999999 3.5 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#b8a884" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M12 2.1 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#d6caac" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M19.799999999999997 0.1 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#cbbd9c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></g>';
  var GIESTA = '<g transform="translate(0 0)"><ellipse cx="4" cy="1" rx="36" ry="5" opacity=".16"/><g class="an-vento"><path d="M0 0 Q-7.8 -12 -26 -20" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M-26 -20 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#7a9150" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q-5.4 -20.4 -18 -34" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M-18 -34 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#8fa35a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q-2.4 -26.4 -8 -44" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M-8 -44 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#7a9150" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q1.2 -27.6 4 -46" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M4 -46 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#8fa35a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q4.2 -24 14 -40" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M14 -40 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#7a9150" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q6.6 -18 22 -30" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M22 -30 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#8fa35a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q8.4 -10.8 28 -18" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M28 -18 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#7a9150" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></g></g>';
  var ODRE = '<g transform="translate(0 0)"><g transform="rotate(0)"><path d="M-14 4 Q-22 -8 -10 -18 Q-2 -23 3 -29 L9 -25 Q6 -18 13 -10 Q18 4 8 8 Q-4 12 -14 4Z" fill="#8a5a32" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M2 -27 l7 4" stroke="#e6d3a4" stroke-width="3"/><path d="M-10 -4 q4 -8 12 -10" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/></g></g>';
  var TEMPLO_S = '<path d="M-4 126 V92 H324 V126Z" fill="#e0cb9a" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 103 H320 M0 114 H320 M22 92 V103 M62 92 V103 M44 103 V114 M84 103 V114 M20 114 V126 M66 114 V126 M250 92 V103 M292 92 V103 M236 103 V114 M272 103 V114 M252 114 V126 M296 114 V126" stroke="#bfa470" stroke-width="1.3"/><path d="M104 122 V34 H216 V122Z" fill="#f3e6c8" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M98 34 v-10 H222 v10Z" fill="#e8b23a" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M104 52 H128 M192 52 H216 M104 70 H126 M194 70 H216 M104 88 H126 M194 88 H216 M104 104 H126 M194 104 H216" stroke="#d3c096" stroke-width="1.4"/><path d="M142 122 V54 H178 V122Z" fill="#c9962e" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M160 54 V122 M146 62 h10 v22 h-10Z M164 62 h10 v22 h-10Z M146 90 h10 v26 h-10Z M164 90 h10 v26 h-10Z" fill="none" stroke="#8a5f1a" stroke-width="1.6"/><path d="M125 118 V56 H135 V118Z" fill="#b5793a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M122 56 q0 -11 8 -12 q8 1 8 12Z" fill="#d99a4e" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M123 51 h14" stroke="#7a4a24" stroke-width="1.3"/><path d="M185 118 V56 H195 V118Z" fill="#b5793a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M182 56 q0 -11 8 -12 q8 1 8 12Z" fill="#d99a4e" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M183 51 h14" stroke="#7a4a24" stroke-width="1.3"/><path d="M0 126 H320 V200 H0Z" fill="#dcc79a"/><path d="M0 126 H320" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M94 128 v-6 H226 v6Z M86 135 v-7 H234 v7Z" fill="#efe0bc" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 150 H320 M0 170 H320 M56 126 L36 150 M264 126 L284 150 M70 150 L52 170 M160 150 V170 M250 150 L268 170" stroke="#c0a872" stroke-width="1.4"/>';
  var LIRA = '<path d="M-8 -14 Q-12 -28 -9 -36 M8 -14 Q14 -28 11 -38 M-11 -36 L13 -39" stroke="#22303c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-8 -14 Q-12 -28 -9 -36 M8 -14 Q14 -28 11 -38 M-11 -36 L13 -39" stroke="#a8703c" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-9 -16 H9 V-9 Q0 -5 -9 -9Z" fill="#c98f4e" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-5 -15 L-5 -36 M-1.5 -15 L-1 -37 M2 -15 L3 -37 M5.5 -15 L7 -38" stroke="#f4ecd8" stroke-width="1.1"/><circle cx="-9" cy="-24" r="3.4" fill="#c68a5c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="10" cy="-23" r="3.4" fill="#c68a5c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>';
  var HARPA = '<path d="M-9 -8 Q-15 -26 -8 -40 Q4 -40 14 -30 L-6 -8Z" fill="#fff" fill-opacity=".25" stroke="#22303c" stroke-width="5" stroke-linejoin="round"/><path d="M-9 -8 Q-15 -26 -8 -40 Q4 -40 14 -30 L-6 -8Z" fill="none" stroke="#c98f4e" stroke-width="2.6" stroke-linejoin="round"/><path d="M-8 -34 L6 -21 M-10 -28 L2 -17 M-10 -21 L-2 -13 M-4 -38 L10 -26" stroke="#7a5a3a" stroke-width="1"/><circle cx="-9" cy="-20" r="3.4" fill="#c68a5c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="6" cy="-22" r="3.4" fill="#c68a5c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>';
  var estrelinha = function (x, y, r, c) { return d.estrela(x, y, r, c || '#ffc83a'); };

  return {
    'jornada': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
      var est = [[40, 150, '🌍', 1], [96, 108, '🚢', 1], [150, 140, '✨', 1], [206, 98, '🌊', 0], [262, 128, '⭐', 0]];
      return fundo('#fbefd2', '#f3dca8') + d.sol(282, 40, 16) + d.nuvem(70, 42, .8) +
        '<path d="M0 182 C60 160 120 176 170 168 S270 150 320 170 V200 H0Z" fill="#e3c58a"/>' +
        '<path d="M40 150 C70 150 70 108 96 108 S124 140 150 140 S180 98 206 98 S236 128 262 128" fill="none" stroke="#c9a46a" stroke-width="12" stroke-linecap="round"/>' +
        '<path d="M40 150 C70 150 70 108 96 108 S124 140 150 140 S180 98 206 98 S236 128 262 128" fill="none" stroke="#fbf3dc" stroke-width="3" stroke-dasharray="7 9" stroke-linecap="round"/>' +
        est.map(function (e) { return C(e[0], e[1], 17, e[3] ? '#ffc83a' : '#fffaf0') + '<text x="' + e[0] + '" y="' + (e[1] + 6) + '" text-anchor="middle" font-size="16">' + e[2] + '</text>'; }).join('') +
        '<g transform="translate(206 84)">' + d.P(0, 0, { c: '#6c8fb3', b: '#ffc83a', k: 2, a: 'cajado', g: '#a0703f', s: .8 }) + '</g>';
    },
    'cenario': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
      return fundo('#e4f2fb', '#cde6f6') + '<rect x="24" y="22" width="200" height="136" rx="12" fill="#5cb8ec" ' + k + '/>' +
        '<g transform="translate(24 22) scale(.625 .68)"><path d="M0 118 C60 84 120 90 170 106 S270 80 320 108 V200 H0Z" fill="#7cc36b"/></g>' +
        d.sol(190, 50, 12) + d.palmeira(58, 140, .8) + d.casa(150, 140, 40, 34) + d.ovelha(110, 146, .8) +
        '<rect x="24" y="22" width="200" height="136" rx="12" fill="none" ' + k + '/>' +
        '<rect x="236" y="22" width="64" height="156" rx="12" fill="#fff" ' + k + '/>' +
        '<g transform="translate(268 76) scale(.62)">' + d.P(0, 0, { c: '#c9a26a', b: '#7a4a24', d: true, h: 1, a: 'cajado', v: '#e9dcc0', k: 2 }) + '</g>' +
        d.arvore(268, 126, .62) + d.estrela(268, 158, 9) +
        '<g transform="translate(128 172) rotate(-8)">' + d.P(0, 0, { c: '#e86a9a', m: 1, v: '#f4d0a0', k: 2, s: .8 }) + '</g>' +
        '<path d="M150 150 l10 26 l5 -9 l10 -1Z" fill="#fff" ' + k + '/>';
    },
    'roleta': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"', cores = ['#7fb6ff', '#d6a6ff', '#ffd36b', '#ffb3d1', '#ff9f80', '#7fe0d6', '#9be07f', '#fff0a6'], g = '';
      var pt = function (r, a) { a = a * Math.PI / 180; return (160 + r * Math.sin(a)).toFixed(1) + ' ' + (104 - r * Math.cos(a)).toFixed(1); };
      for (var i = 0; i < 8; i++) g += '<path d="M160 104 L' + pt(78, i * 45 - 22.5 + 12) + ' A78 78 0 0 1 ' + pt(78, i * 45 + 22.5 + 12) + 'Z" fill="' + cores[i] + '" ' + k + '/>';
      return fundo('#e9e4ff', '#d6ccff') + '<circle cx="160" cy="104" r="86" fill="#2a2350" ' + k + '/>' + g + C(160, 104, 14, '#ffc83a') +
        '<path d="M160 34 L150 12 H170Z" fill="#e0574d" ' + k + '/>' + TX(66, 186, '❓', 26) + TX(254, 186, '🎭', 26) + estrelinha(44, 44, 12) + estrelinha(282, 50, 9);
    },
    'quiz-equipes': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
      var eq = function (x, c, n) { return R(x, 128, 76, 50, c, 14) + TX(x + 38, 164, n, 30, '#fff'); };
      return fundo('#e3f3fb', '#c6e6f6') + R(70, 18, 180, 96, '#fff', 16) + TX(160, 92, '?', 72, '#3aa6dd') +
        eq(26, '#3d7be0', '5') + eq(122, '#e0574d', '3') + eq(218, '#3aa457', '4') + estrelinha(256, 30, 11) + estrelinha(52, 40, 8);
    },
    'mimica': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
      return fundo('#fbe7f6', '#f4cdea') + '<g transform="translate(96 170) scale(1.15)">' + d.P(0, 0, { c: '#7a5cc8', b: '#ffc83a', k: 1, h: 2, a: 'cima' }) + '</g>' +
        '<g transform="rotate(8 228 96)">' + R(180, 40, 96, 112, '#fff', 12) + '<path d="M196 70 H260 M196 88 H252 M196 106 H260" stroke="#c9bfd8" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M206 124 l40 -40 l10 10 l-40 40 l-14 4Z" fill="#ffc83a" ' + k + '/></g>' + TX(40, 50, '🎭', 34) + C(262, 172, 16, '#fff') + TX(262, 180, '60', 18);
    },
    'bingo': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"', g = '', on = [0, 5, 10, 15, 2, 7];
      for (var i = 0; i < 16; i++) { var x = 40 + (i % 4) * 36, y = 30 + Math.floor(i / 4) * 36; g += R(x, y, 32, 32, on.indexOf(i) >= 0 ? '#9be07f' : '#fff', 6) + (on.indexOf(i) >= 0 ? TX(x + 16, y + 24, '✔', 20) : ''); }
      return fundo('#e6f6e3', '#c8eac2') + R(28, 18, 168, 168, '#3b8a3b', 16) + g + C(252, 82, 40, '#ffc83a') + C(252, 82, 26, '#fff') + TX(252, 92, '?', 30) +
        R(214, 140, 80, 36, '#fff', 12) + TX(254, 166, 'BINGO!', 18, '#e0574d');
    },
    'gincana': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"', xadrez = '';
      for (var i = 0; i < 6; i++) for (var j = 0; j < 3; j++) xadrez += '<rect x="' + (226 + i * 10) + '" y="' + (26 + j * 10) + '" width="10" height="10" fill="' + ((i + j) % 2 ? '#fff' : '#22303c') + '"/>';
      return fundo('#fff1d6', '#ffe0a8') + '<path d="M0 160 C80 140 240 140 320 160 V200 H0Z" fill="#7cc36b"/>' +
        '<path d="M224 160 V24" ' + k + ' fill="none"/>' + xadrez + '<rect x="226" y="26" width="60" height="30" fill="none" ' + k + '/>' +
        '<path d="M120 132 h40 v-24 h-40Z M128 108 c0 -34 24 -34 24 0" fill="#ffc83a" ' + k + '/><path d="M104 58 h72 c0 40 -16 52 -36 52 s-36 -12 -36 -52Z" fill="#ffc83a" ' + k + '/>' +
        '<path d="M104 66 c-20 0 -20 26 4 26 M176 66 c20 0 20 26 -4 26" fill="none" ' + k + '/>' + TX(140, 92, '1', 26) +
        C(46, 172, 12, '#3d7be0') + C(80, 176, 12, '#e0574d') + C(186, 176, 12, '#3aa457') + C(282, 172, 12, '#f0b81c') + estrelinha(54, 50, 12);
    },
    'quadrinhos': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
      var q = function (x, ceu, chao) { return '<rect x="' + x + '" y="40" width="92" height="120" rx="8" fill="' + ceu + '" ' + k + '/><path d="M' + (x + 1.5) + ' 128 H' + (x + 90.5) + ' V158.5 H' + (x + 1.5) + 'Z" fill="' + chao + '"/><rect x="' + x + '" y="40" width="92" height="120" rx="8" fill="none" ' + k + '/>'; };
      var bal = function (x, y, w) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="10" fill="#fff" ' + k + ' stroke-width="2.5"/><path d="M' + (x + 14) + ' ' + (y + 25) + ' l-4 12 l12 -12" fill="#fff" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/><path d="M' + (x + 8) + ' ' + (y + 10) + ' h' + (w - 16) + ' M' + (x + 8) + ' ' + (y + 17) + ' h' + (w - 28) + '" stroke="#b9c2cb" stroke-width="2.5" stroke-linecap="round"/>'; };
      return fundo('#fff3c4', '#ffe39a') + q(14, '#5cb8ec', '#7cc36b') + q(114, '#2e4180', '#3d6a48') + q(214, '#ecd9b4', '#b98a5a') +
        '<g transform="translate(50 154) scale(.75)">' + d.J(0, 0, {}) + '</g>' + d.ovelha(84, 156, .55) +
        d.estrela(178, 62, 7) + '<g transform="translate(148 154) scale(.75)">' + d.P(0, 0, { c: '#c9a26a', b: '#7a4a24', d: true, h: 1, a: 'cajado', v: '#e9dcc0', k: 2 }) + '</g>' +
        '<g transform="translate(242 154) scale(.7)">' + d.P(0, 0, { m: 1, v: '#3a6fc6', c: '#ece6d6' }) + '</g><g transform="translate(284 154) scale(.7)">' + d.P(0, 0, { c: '#a0673a', d: true, f: 1 }) + '</g>' +
        bal(22, 50, 70) + bal(122, 72, 46) + bal(226, 50, 64);
    },
    'cartoes': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
      return fundo('#fde7ef', '#ffd0df') +
        '<g transform="rotate(-8 120 110)"><rect x="40" y="46" width="170" height="118" rx="14" fill="#fff6e0" ' + k + '/><rect x="50" y="56" width="150" height="98" rx="9" fill="none" stroke="#e86a9a" stroke-width="2.5" stroke-dasharray="6 5"/>' +
        '<path d="M86 130 C58 112 62 88 78 88 C84 88 88 92 89 96 C90 92 94 88 100 88 C116 88 120 112 86 130Z" fill="#e8503a" ' + k + '/>' +
        '<path d="M120 86 H186 M120 102 H180 M120 118 H170" stroke="#b9a98a" stroke-width="4" stroke-linecap="round"/></g>' +
        '<rect x="226" y="30" width="56" height="150" rx="10" fill="#d8ecfa" ' + k + '/><circle cx="254" cy="48" r="6" fill="#fff" stroke="#22303c" stroke-width="2.5"/>' +
        '<path d="M254 42 Q246 22 262 14" fill="none" stroke="#e8503a" stroke-width="3.5" stroke-linecap="round"/>' +
        d.estrela(254, 92, 16) + '<path d="M238 124 H270 M238 138 H266 M238 152 H262" stroke="#7a9ab3" stroke-width="3.5" stroke-linecap="round"/>';
    },
    'paulo': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
      return d.ceu('day') + d.sol(50, 40, 16) + '<rect y="120" width="320" height="80" fill="#2f86c6"/><path d="M-20 128 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#bfe0f5" stroke-width="3"/>' +
        '<g transform="translate(196 150) scale(1.05)"><path d="M0 -104 V-14" stroke="#6b4423" stroke-width="4"/><path d="M-34 -96 H34" stroke="#6b4423" stroke-width="3"/><path d="M-32 -94 Q0 -86 32 -94 L30 -40 Q0 -34 -30 -40Z" fill="#efe3c8" ' + k + '/><path d="M-31 -78 Q0 -71 31 -78 M-30 -60 Q0 -53 30 -60" stroke="#c9a46a" stroke-width="3" fill="none"/>' +
        '<path d="M-74 -26 Q-60 4 0 6 Q60 4 72 -26 L80 -40 Q74 -28 60 -26 H-62 Q-76 -28 -84 -42Z" fill="#8a5a32" ' + k + '/></g>' +
        '<path d="M0 160 Q60 150 110 160 V200 H0Z" fill="#d9c08a" ' + k + '/><g transform="translate(62 192)">' + d.P(0, 0, { c: '#5e7a6a', b: '#c9a46a', k: 1, h: 0, d: true, a: 'abertos', s: 1.1 }) + '</g>' + d.rolo(282, 172, .9);
    },
    'parabolas': function () {
      var k = 'stroke="#22303c" stroke-width="2" stroke-linejoin="round"';
      var trigo = function (x, y) { return '<path d="M' + x + ' ' + y + ' V' + (y - 44) + '" stroke="#b08a3a" stroke-width="2.4"/><path d="M' + x + ' ' + (y - 44) + ' q-6 -9 0 -20 q6 11 0 20Z" fill="#e3b552" ' + k + '/>'; };
      var s = d.ceu('day') + d.morros(110, '#b7dfa0', '#9cc97f') + '<path d="M0 130 H320 V200 H0Z" fill="#a88a5a"/>';
      for (var i = 0; i < 9; i++) s += trigo(176 + i * 16, 196 - (i % 2) * 8);
      return s + '<g transform="translate(96 194)">' + d.P(0, 0, { c: '#fbfbf5', b: '#d23f2f', d: true, k: 1, a: 'abertos', s: 1.2 }) + '</g>' +
        '<g transform="translate(270 70)"><circle r="12" fill="#d8dde3" stroke="#22303c" stroke-width="3"/><circle r="6" fill="none" stroke="#9aa3ad" stroke-width="1.5"/></g>' + d.ovelha(214, 92, .7) + d.pomba(40, 50, .6);
    },
    'jose': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
      var silo = function (x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-22 0 V-30 Q-22 -58 0 -60 Q22 -58 22 -30 V0Z" fill="#d6b27a" ' + k + '/><path d="M-22 -18 Q0 -14 22 -18 M-21 -36 Q0 -32 21 -36" stroke="#b08a52" stroke-width="2" fill="none"/><path d="M-7 0 V-12 Q0 -18 7 -12 V0Z" fill="#5e3b1d" ' + k + '/></g>'; };
      var feixe = function (x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-9 0 L-3 -16 L-12 -34 Q0 -40 12 -34 L3 -16 L9 0Z" fill="#e3b552" ' + k + '/><path d="M-4.5 -17 H4.5" stroke="#8a5a32" stroke-width="3"/></g>'; };
      return d.ceu('desert') + '<path d="M150 112 L200 60 L250 112Z M220 112 L262 72 L304 112Z" fill="#f0dcae" ' + k + '/><path d="M200 60 L250 112 H214Z M262 72 L304 112 H272Z" fill="#cfae76"/><path d="M0 110 H320 V200 H0Z" fill="#e2c78c"/><path d="M0 118 Q160 110 320 120 V146 Q160 138 0 146Z" fill="#4a97cc" ' + k + '/>' +
        silo(238, 184, 1.25) + silo(294, 188, 1.05) + feixe(34, 190, 1.5) + feixe(70, 194, 1.3) +
        d.P(142, 195, { c: '#fbf8ec', b: '#e3b23c', k: 1, h: '#1c1410', a: 'abertos', s: 1.75 }) + '<g transform="translate(142 195) scale(1.75)"><path d="M-9.4 -36.5 Q0 -26 9.4 -36.5 L7 -39.4 Q0 -33.5 -7 -39.4Z" fill="#e3b23c" stroke="#22303c" stroke-width="1.200"/><path d="M-8 -36.6 Q0 -28.6 8 -36.6" stroke="#2f6fb0" stroke-width="1.7" fill="none"/></g>';
    },
    'moises': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
      var parede = '<path d="M-6 44 Q12 34 28 44 T62 44 T98 48 Q122 124 84 204 H-6Z" fill="#2f86c6" ' + k + '/><path d="M98 48 Q122 124 84 204 H66 Q102 124 82 47Z" fill="#7cc0ea" opacity=".75"/><path d="M-4 46 Q12 36 28 46 T62 46 T98 50" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M4 84 q16 -7 32 0 t32 0 M0 124 q16 -7 32 0 t32 0 t24 0 M4 166 q16 -7 32 0 t32 0" stroke="#bfe0f5" stroke-width="3" fill="none"/>';
      return d.ceu('dawn') + d.raios(160, 70, '#fff6c8', .4) + '<path d="M80 72 Q160 64 240 72 L262 204 H58Z" fill="#e7c98a"/>' + parede + '<g transform="translate(320 0) scale(-1 1)">' + parede + '</g>' + d.peixe(42, 104, .9) + d.peixe(280, 144, .9, '#ffd54a', true) +
        d.P(132, 124, { c: '#4f7a9a', b: '#efe3c8', d: true, k: 1, s: .75 }) + d.P(188, 126, { c: '#a0702c', m: 1, v: '#d9c9a8', k: 2, s: .75 }) + '<path d="M185 156 V70" stroke="#22303c" stroke-width="7.5" stroke-linecap="round"/><path d="M185 156 V70" stroke="#8a5a32" stroke-width="4.5" stroke-linecap="round"/>' + d.P(160, 196, { c: '#8a6a4a', b: '#c94f4f', k: 1, h: 3, d: true, a: 'cima', s: 1.75 });
    },
    'davi': function () { return d.ceu('day') + '<path d="M0 70 Q60 60 120 104 L0 110Z" fill="#a9c27c" stroke="#22303c" stroke-width="3"/><path d="M320 66 Q260 58 200 104 L320 110Z" fill="#b6b27a" stroke="#22303c" stroke-width="3"/><path d="M0 108 Q160 96 320 108 V200 H0Z" fill="#c9c48a"/>' +
      '<g transform="translate(240 194) scale(1.12)" stroke="#22303c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M-14 -40 h11 v36 h-11Z M3 -40 h11 v36 H3Z" fill="#c08a3a"/><path d="M-19 -1 H-2 M2 -1 H19" stroke-width="6"/><path d="M-20 -54 H20 L23 -36 H-23Z" fill="#7a2f2a"/><path d="M-22 -90 Q0 -96 22 -90 L21 -52 H-21Z" fill="#b0803a"/><path d="M-18 -82 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 M-18 -72 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 M-18 -62 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0" stroke="#7d5a22" stroke-width="1.400" fill="none"/>' +
      '<path d="M-22 -86 Q-36 -74 -34 -52" stroke-width="13" fill="none"/><path d="M-22 -86 Q-36 -74 -34 -52" stroke="#d9a47c" stroke-width="8" fill="none"/><path d="M22 -86 Q34 -72 30 -54" stroke-width="13" fill="none"/><path d="M22 -86 Q34 -72 30 -54" stroke="#d9a47c" stroke-width="8" fill="none"/><path d="M-36 -128 V2" stroke-width="8"/><path d="M-36 -128 V2" stroke="#7a4a24" stroke-width="4.5"/><path d="M-36 -148 l6 20 h-12Z" fill="#9aa4ad"/><circle cx="-35" cy="-51" r="5.500" fill="#d9a47c"/>' +
      '<circle cy="-101" r="12.500" fill="#d9a47c"/><path d="M-11 -98 Q-12 -80 0 -78 Q12 -80 11 -98 Q6 -92 0 -93 Q-6 -92 -11 -98Z" fill="#3a2418" stroke="none"/><circle cx="-5" cy="-101" r="1.300" fill="#22303c" stroke-width="1"/><circle cx="4" cy="-101" r="1.300" fill="#22303c" stroke-width="1"/><path d="M-13.500 -103 Q-14 -120 0 -120 Q14 -120 13.500 -103Z" fill="#c08a3a"/></g>' +
      d.P(84, 192, { c: '#d9b56a', b: '#8a5a32', h: '#b5562a', k: 1, a: 'aponta', s: 1.45 }) + '<path d="M116 122 Q134 96 146 106" stroke="#6b4423" stroke-width="3" fill="none"/><circle cx="147" cy="107" r="6" fill="#d6d0c4" stroke="#22303c" stroke-width="2"/>'; },
    'jerico': function () {
      var ent = '', i, t; for (i = 0; i < 30; i++) { t = 9 + i % 4 * 2; ent += '<path d="M0 0 h' + (t + 4) + ' l2 -6 h' + (-t - 5) + 'Z" transform="translate(' + (80 + (i * 37) % 146) + ' ' + (134 - (i * 53) % 24 * .9).toFixed(1) + ') rotate(' + ((i * 41) % 60 - 30) + ')" fill="' + ['#d8b478', '#c9a05e', '#b5a78a', '#e2c48c'][i % 4] + '" stroke="#22303c" stroke-width="1.5"/>'; }
      return d.ceu('day') + d.morros(100, '#c9b98a', '#b3a06e') + d.chao(146, '#d9c08a') + '<path d="M54 136 Q80 116 104 114 H258 Q282 116 308 136Z" fill="#c4a869" stroke="#22303c" stroke-width="2.4"/>' + MU(94, 116, 26, 14, '#d8b478') + '<g transform="translate(232 116)"><g transform="translate(0 0)"><rect y="-50" width="38" height="50" fill="#e2c48c" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-3 -50 v-6 H41 v6Z" fill="#c9a66a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M3 -56 q2 -7 5 0 q2 -9 6 0 q3 -8 6 0 q3 -9 6 0 q3 -7 6 0 q2 -6 4 0Z" fill="#d9c05a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.2"/><rect x="13" y="-39" width="12" height="13" fill="#3e2c1e" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M12 -26 H26" stroke="#22303c" stroke-width="3"/><g class="an-balanca" style="transform-origin:50% 0"><path d="M19 -26 Q16 -12 20 2 Q23 9 19 15" stroke="#22303c" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M19 -26 Q16 -12 20 2 Q23 9 19 15" stroke="#d62f2f" stroke-width="2.6" fill="none" stroke-linecap="round"/></g></g></g>' + ent + d.palmeira(50, 146, .7) + d.palmeira(312, 144, .62) +
        V(58, 196, 1.7, { c: '#f7f3e8', b: '#3a6aa0', k: 1, h: 1, d: true, a: 'aponta', u: '#fbf8ef' }, '<path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="#3a6aa0" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="#f2cf5b" stroke-width="1.2" fill="none"/><path d="M-11.5 -3.2 v2.4 M-8.2 -3.2 v2 M-1.6 -3.2 v2.6 M1.6 -3.2 v2.6 M8.2 -3.2 v2 M11.5 -3.2 v2.4" stroke="#3a6aa0" stroke-width="1.5"/><path d="M3 -43 Q14 -42 20 -48 Q26 -54 26 -64 L34 -62 Q33 -49 25 -43 Q15 -36 4 -39.5Z" fill="#e8d6a8" stroke="#22303c" stroke-width="1.6"/><path d="M33 -70 q5 -3 9 -1 M36 -64 q6 0 9 3" stroke="#ffc83a" stroke-width="2" fill="none" stroke-linecap="round"/>') +
        V(172, 196, 1.75, { c: '#6a7a5a', b: '#7a3a24', k: 1, h: 1, d: true, u: '#d9c8a0', a: 'cima' }, '<path d="M-6.5 -21 L-8.3 -11 M6.5 -21 L8.3 -11 M-2.6 -21 L-3.3 -11 M2.6 -21 L3.3 -11" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="#8a3a2a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="#f2cf5b" stroke-width="1.2" fill="none"/><path d="M-11.5 -3.2 v2.4 M-8.2 -3.2 v2 M-1.6 -3.2 v2.6 M1.6 -3.2 v2.6 M8.2 -3.2 v2 M11.5 -3.2 v2.4" stroke="#8a3a2a" stroke-width="1.5"/>');
    },
    'abraao': function () {
      return d.ceu('night') + d.estrelas(70, 13, 130) + d.lua(276, 34) + d.chao(156, '#6b5a3e') + '<g transform="translate(248 180) scale(1.4)"><path d="M-52 0 L-37 -21 M52 0 L37 -21 M-58 0 h8 M50 0 h8" stroke="#7a5a3a" stroke-width="1.6" fill="none"/><path d="M-44 0 L-37 -21 Q-26 -26 -18 -38 Q-9 -31 0 -40 Q9 -31 18 -38 Q26 -26 37 -21 L44 0Z" fill="#463328" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-38 -14 Q-24 -20 -13 -30 M38 -14 Q24 -20 13 -30 M-41 -6 Q-28 -12 -14 -18 M41 -6 Q28 -12 14 -18" stroke="#fff" stroke-width="2.2" opacity="0.2" fill="none"/><path d="M-13 0 Q-11 -20 0 -27 Q11 -20 13 0Z" fill="#2c1f18" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-13 0 Q-11 -20 0 -27 Q-3 -12 -7 0Z" fill="#8a6a4c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-18 -38 v-5 M0 -40 v-6 M18 -38 v-5" stroke="#7a4a24" stroke-width="2.6" stroke-linecap="round"/></g>' + d.ovelha(50, 190, 1.2) + d.ovelha(86, 178, .9, true) +
        V(150, 196, 1.85, { c: '#8a6a4a', b: '#5a3a24', k: 1, h: 3, d: true, u: '#e8dcc0', a: 'cima' }, '<path d="M-6.5 -21 L-8.3 -11 M6.5 -21 L8.3 -11 M-2.6 -21 L-3.3 -11 M2.6 -21 L3.3 -11" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="#5a3a24" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="#e8dcc0" stroke-width="1.2" fill="none"/><path d="M-11.5 -3.2 v2.4 M-8.2 -3.2 v2 M-1.6 -3.2 v2.6 M1.6 -3.2 v2.6 M8.2 -3.2 v2 M11.5 -3.2 v2.4" stroke="#5a3a24" stroke-width="1.5"/>');
    },
    'daniel': function () {
      var leao = function (x, y, s, f) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')">' + '<g transform="translate(0 0)"><g class="an-resp"><ellipse cx="2" cy="1" rx="46" ry="4" opacity=".2"/><path d="M-36 -5 Q-54 -4 -53 -17" stroke="#22303c" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M-36 -5 Q-54 -4 -53 -17" stroke="#d99a45" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M-56 -16 q-3 -8 4 -10 q5 5 1 11Z" fill="#8a4f22" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-38 0 Q-44 -20 -24 -26 Q-4 -30 16 -26 L22 -9 L44 -8 Q49 -4 45 0Z" fill="#dfa14e" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-37 -1 Q-38 -19 -23 -19 Q-9 -17 -12 -4 L-2 -4 Q2 -1 -1 0" fill="#d4943f" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M40 -6 v4 M44 -5 v3" stroke="#22303c" stroke-width="1.2"/><g transform="translate(24 -27)"><path d="M-17 -8 Q-21 -20 -12 -24 Q-6 -34 4 -30 Q16 -31 18 -20 Q26 -12 20 -2 Q20 10 9 12 Q0 20 -8 13 Q-19 11 -17 -8Z" fill="#8a4f22" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-12 -10 Q-8 -20 2 -22 M10 -20 Q17 -14 15 -4 M-10 6 Q-6 13 2 13" stroke="#c07a38" stroke-width="2" fill="none"/><circle cx="-8" cy="-17" r="4" fill="#dfa14e" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="11" cy="-18" r="4" fill="#dfa14e" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-9 -7 Q-8 -17 2 -17 Q13 -17 13 -6 Q12 0 10 4 Q6 9 2 9 Q-3 9 -6 4 Q-9 0 -9 -7Z" fill="#e4a852" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-3 1 Q2 -3 8 1 Q8 7 2.5 8 Q-3 7 -3 1Z" fill="#f6dfae"/><path d="M-1 -1 H6 L2.5 3Z" fill="#5a2f1a"/><path d="M2.5 3 v2 M-1 6 Q1 7.5 2.5 5 Q4 7.5 6 6" stroke="#22303c" stroke-width="1.2" fill="none"/><path d="M-5 -6 q2 1.8 4 0 M6 -6 q2 1.8 4 0" stroke="#22303c" stroke-width="1.5" fill="none"/></g></g></g>' + '</g>'; };
      return '<rect width="320" height="200" fill="#4a3d34"/><path d="M0 0 H320 V200 H290 Q306 150 288 110 Q300 70 262 46 H60 Q20 72 34 112 Q14 150 32 200 H0Z" fill="#6a5847" stroke="#22303c" stroke-width="2.4"/><ellipse cx="160" cy="18" rx="44" ry="13" fill="#bfe0f7" stroke="#22303c" stroke-width="2.4"/><path d="M120 22 L74 188 H246 L200 22 Q160 36 120 22Z" fill="#fff6c8" opacity=".18"/><path d="M32 178 Q160 160 288 178 V200 H32Z" fill="#8a7458"/>' +
        '<g transform="translate(200 182)">' + d.P(0, 0, { c: '#fffaf0', b: '#f2cf5b', k: 0, l: 1, w: 1, s: 1.5 }) + '</g>' + V(146, 195, 1.85, { c: '#3a6aa0', b: '#f2cf5b', k: 1, h: 0, a: 'ora' }, '<path d="M-6.5 -21 L-8.3 -11 M6.5 -21 L8.3 -11 M-2.6 -21 L-3.3 -11 M2.6 -21 L3.3 -11" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="#25497a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="#f2cf5b" stroke-width="1.2" fill="none"/><path d="M-11.5 -3.2 v2.4 M-8.2 -3.2 v2 M-1.6 -3.2 v2.6 M1.6 -3.2 v2.6 M8.2 -3.2 v2 M11.5 -3.2 v2.4" stroke="#25497a" stroke-width="1.5"/>') + leao(58, 196, 1.2) + leao(266, 196, 1.2, true);
    },
    'elias': function () {
      var pedras = ''; for (var f = 0; f < 3; f++) for (var i = 0; i < 4; i++) pedras += R(128 + i * 16 + (f % 2) * 4, 160 - f * 11, 16, 11, '#b0a690', 2);
      return d.ceu('dusk') + d.mar(150, '#3a8ac0') + '<path d="M0 150 L70 64 L130 96 L200 70 L320 150Z" fill="#7a8a5a" stroke="#22303c" stroke-width="2.5"/><rect y="150" width="320" height="50" fill="#a39a7a"/>' +
        pedras + d.raios(164, 60, '#ffd54a', .25) + d.fogo(164, 128, 1.8) +
        '<g transform="translate(250 196)">' + d.P(0, 0, { c: '#7a5a3a', b: '#4a3020', k: 1, h: 2, d: true, a: 'cima', s: 1 }) + '</g>';
    },
    'gideao': function () {
      var homem = function (x, i) {
        return '<g transform="translate(' + x + ' 150)">' + d.P(0, 0, { c: ['#9a7a4a', '#6b8a5a', '#8a5a3a', '#5a7a8a'][i], b: '#4a3020', k: i % 3, h: i % 4, d: i % 2 === 0, a: 'cima', s: .55 }) + '</g>' +
          '<g transform="translate(' + (x + 11) + ' 104)">' + d.fogo(0, 0, .55) + '<rect x="-2" y="0" width="4" height="14" fill="#8a5a32" stroke="#22303c" stroke-width="1.4"/></g>';
      };
      return d.ceu('night') + d.estrelas(50, 21, 100) + d.lua(272, 30) + d.morros(140, '#3b4a5a', '#2f3d4a') + '<rect y="150" width="320" height="50" fill="#4a4030"/>' +
        [70, 150, 230].map(function (x, i) { return d.tenda(x, 186 + (i % 2) * 4, .5, '#5a4030'); }).join('') + homem(30, 0) + homem(84, 1) + homem(236, 2) + homem(290, 3) +
        '<g transform="translate(160 160)">' + d.P(0, 0, { c: '#8a6a3a', b: '#c94f4f', k: 1, h: 3, d: true, a: 'cima', s: .85 }) + '</g>';
    },
    'jaco': function () {
      var deg = ''; for (var i = 0; i < 12; i++) { var t = i / 11; deg += '<path d="M' + (150 + t * 20) + ' ' + (166 - t * 150) + ' H' + (182 + t * 20) + '" stroke="#ffe9a8" stroke-width="3"/>'; }
      return '<rect width="320" height="200" fill="url(#g-night)"/>' + d.estrelas(36, 5, 140) + '<circle cx="188" cy="6" r="76" fill="#ffe9a8" opacity=".12"/><circle cx="188" cy="6" r="42" fill="#fff3b0" opacity=".25"/><rect y="160" width="320" height="40" fill="#4a5a3a"/>' +
        '<path d="M150 166 L170 16 M182 166 L202 16" stroke="#ffe9a8" stroke-width="4"/>' + deg +
        [[170, 120], [186, 70]].map(function (p) { return '<g transform="translate(' + p[0] + ' ' + p[1] + ')">' + d.P(0, 0, { c: '#fffaf0', k: 0, l: 1, w: 1, a: 'cima', s: .42 }) + '</g>'; }).join('') +
        '<ellipse cx="40" cy="186" rx="12" ry="7" fill="#9a8a70" stroke="#22303c" stroke-width="2"/><g transform="translate(94 186) rotate(-82)">' + d.P(0, 0, { c: '#6b8a5a', b: '#c9a46a', k: 1, h: 1, d: true, u: '#e8dcc0', o: 1, s: .8 }) + '</g>';
    },
    'samaritana': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return d.ceu('day') + d.sol(160, 40, 18) + d.morros(118, '#c9d49a', '#c2cf90') + d.chao(150, '#d8c184') +
        '<g transform="translate(82 194)">' + d.J(0, 0, { s: 1.36, a: 'aponta' }) + '</g><g transform="translate(238 194)">' + d.P(0, 0, { c: '#d98a3a', b: '#8a3a4a', m: 1, v: '#b5483a', k: 2, h: 1, a: 'segura', s: 1.3, f: true }) + '</g>' +
        '<g transform="translate(160 184) scale(1.25)"><path d="M-32 -20 V0 Q0 10 32 0 V-20Z" fill="#b8ad9a" ' + k + '/><path d="M-32 -10 Q0 0 32 -10 M-16 -15 V-5 M8 -13 V-3 M-6 -5 V5 M20 -8 V3" stroke="#22303c" stroke-width="1.4" fill="none" opacity=".4"/><ellipse cy="-20" rx="32" ry="8" fill="#cfc5b2" ' + k + '/><ellipse cy="-20" rx="23" ry="5" fill="#3a7ab8"/></g>';
    },
    'lazaro': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return d.ceu('day') + d.chao(152, '#d3bd86') + '<path d="M92 158 C80 70 140 22 210 22 C280 22 330 66 326 158Z" fill="#c4b595" ' + k + '/><path d="M164 158 V96 Q168 58 206 58 Q244 58 248 96 V158Z" fill="#241c16" ' + k + '/><path d="M172 158 V98 Q176 67 206 67 Q236 67 240 98 V158Z" fill="#ffe9a8" opacity=".5"/><circle cx="282" cy="122" r="36" fill="#a89a80" ' + k + '/><path d="M262 108 q8 -9 18 -8 M292 138 q9 -3 11 -12" stroke="#6d6250" stroke-width="2.6" fill="none"/>' +
        '<g transform="translate(206 168) scale(1.7)"><path d="M-11 0 L-9 -34 Q0 -40 9 -34 L11 0Z" fill="#f4efe0" ' + k + ' stroke-width="1.8"/><circle cy="-42" r="9" fill="#f4efe0" ' + k + ' stroke-width="1.8"/><path d="M-10 -8 Q0 -4 10 -9 M-10 -18 Q0 -14 10 -19 M-9 -27 Q0 -23 9 -28 M-8 -40 Q0 -37 8 -41" stroke="#c9bfa6" stroke-width="1.8" fill="none"/></g>' +
        '<g transform="translate(66 194)">' + d.J(0, 0, { s: 1.4, a: 'aponta' }) + '</g>';
    },
    'emaus': function () {
      return d.ceu('sunset') + d.morros(116, '#d0b98c', '#b4a56e') + d.casa(250, 124, 34, 26, '#ead3a2') + d.casa(288, 122, 30, 22, '#e3c894') + d.chao(150, '#d8b878') + '<path d="M20 202 C70 170 190 164 262 124 L280 126 C240 168 210 186 220 202Z" fill="#ecdcae" stroke="#b39a66" stroke-width="2"/>' +
        '<g transform="translate(96 194)">' + d.P(0, 0, { c: '#6b8a5a', b: '#6b4a2c', k: 1, h: 0, d: true, a: 'cajado', s: 1.18 }) + '</g><g transform="translate(152 193)">' + d.J(0, 0, { s: 1.28, a: 'aponta' }) + '</g><g transform="translate(206 194)">' + d.P(0, 0, { c: '#a8683a', b: '#e0c48a', k: 2, h: 1, d: true, a: 'baixo', s: 1.14, f: true }) + '</g>';
    },
    'cana': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      var t = function (x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-20 -58 L-17 -20 Q-15 -11 -7 -9 L-13 0 H13 L7 -9 Q15 -11 17 -20 L20 -58Z" fill="#e6dcc6" ' + k + '/><path d="M8 -56 H20 L17 -20 Q15 -11 7 -9Z" opacity=".1"/><path d="M-19 -46 H19 M-18.5 -41 H18.5 M-17 -20 H17" stroke="#a89a7c" stroke-width="1.7"/><ellipse cy="-58" rx="21.5" ry="6.5" fill="#f2ead8" ' + k + '/><ellipse cy="-58" rx="16.5" ry="4.2" fill="#5ab4e0" stroke="#22303c" stroke-width="1.5"/><path d="M-9 -58.5 q5 -2 10 0" stroke="#fff" stroke-width="1.5" fill="none"/></g>'; };
      return d.ceu('sunset') + '<path d="M-4 22 Q80 58 160 22 T324 22" fill="none" stroke="#4f8f45" stroke-width="5"/>' + [[20, 32], [52, 40], [84, 41], [116, 36], [150, 26], [186, 13], [222, 6], [262, 6], [298, 14]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + ['#e8503a', '#ffe27a', '#fff'][i % 3] + '" ' + k + ' stroke-width="1.5"/>'; }).join('') + d.chao(150, '#c79f68') +
        t(150, 160, .86) + t(206, 160, .86) + t(262, 160, .86) + t(178, 194, 1.12) + t(238, 194, 1.12) + t(296, 194, 1.12) + '<g transform="translate(86 194)">' + d.J(0, 0, { a: 'aponta', s: 2 }) + '</g>';
    },
    'quatro-amigos': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"', c = function (x, a) { return '<path d="M' + x + ' 34 L' + a + ' 122" stroke="#22303c" stroke-width="5"/><path d="M' + x + ' 34 L' + a + ' 122" stroke="#d9b97a" stroke-width="2.6" stroke-dasharray="4 2.4"/>'; };
      var am = function (x, i, f) { return '<g transform="translate(' + x + ' 56)">' + d.P(0, 0, { c: ['#c9774a', '#5a8a7a', '#5a7ab0', '#a88a3a'][i], b: '#5a3a1c', k: i % 3, h: i % 3, d: i !== 2, a: 'segura', s: .86, f: f }) + '</g>'; };
      return d.ceu('day') + '<rect y="66" width="320" height="100" fill="#8f8577"/><path d="M0 92 H320 M0 116 H320 M0 140 H320 M40 66 V92 M110 92 V116 M60 116 V140 M250 66 V92 M284 92 V116 M230 116 V140" stroke="#75695b" stroke-width="2"/><rect y="162" width="320" height="38" fill="#b8955f"/><path d="M0 162 H320" ' + k + '/><path d="M104 66 H216 L250 200 H70Z" fill="#fff6c8" opacity=".5"/><rect x="-4" y="54" width="108" height="14" fill="#c9a877" ' + k + '/><rect x="216" y="54" width="108" height="14" fill="#c9a877" ' + k + '/>' + am(52, 2) + am(84, 0) + am(268, 3, true) + am(236, 1, true) + c(92, 118) + c(228, 202) +
        '<path d="M110 126 H210" stroke="#22303c" stroke-width="8" stroke-linecap="round"/><path d="M110 126 H210" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/><g transform="translate(186 110) rotate(-90)">' + d.P(0, 0, { c: '#d9c08a', k: 1, h: 0, d: true, s: 1.2 }) + '</g><path d="M145 92 Q174 89 202 100 V126 H146 Q140 108 145 92Z" fill="#b5654a" ' + k + '/><path d="M158 92 V125 M174 92 V125 M190 96 V125" stroke="#e3b08a" stroke-width="2.4"/><g transform="translate(46 196)">' + d.J(0, 0, { a: 'aponta', s: 1.6 }) + '</g>';
    },
    'filipos': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"', p = '';
      for (var l = 0; l < 7; l++) for (var i = 0; i < 8; i++) p += '<rect x="' + (i * 46 - (l % 2) * 23) + '" y="' + (l * 24 + 1) + '" width="43" height="21" rx="4" fill="#4d4766"/>';
      var n = function (x, y, c) { return '<g transform="translate(' + x + ' ' + y + ') scale(1.7)"><path d="M-3 4 V-13 L9 -16 V1" fill="none" stroke="#22303c" stroke-width="5" stroke-linejoin="round"/><path d="M-3 4 V-13 L9 -16 V1" fill="none" stroke="' + c + '" stroke-width="2.4"/><ellipse cx="-6" cy="5" rx="4.6" ry="3.4" fill="' + c + '" stroke="#22303c" stroke-width="1.5"/><ellipse cx="6" cy="2" rx="4.6" ry="3.4" fill="' + c + '" stroke="#22303c" stroke-width="1.5"/></g>'; };
      var t = function (x) { return '<rect x="' + (x - 40) + '" y="170" width="80" height="26" rx="3" fill="#8a5f38" ' + k + '/><path d="M' + (x - 40) + ' 183 H' + (x + 40) + '" stroke="#22303c" stroke-width="2"/><ellipse cx="' + (x - 14) + '" cy="183" rx="9" ry="9.5" fill="#c98d62" ' + k + '/><ellipse cx="' + (x + 14) + '" cy="183" rx="9" ry="9.5" fill="#c98d62" ' + k + '/>'; };
      return '<rect width="320" height="200" fill="#3a3550"/>' + p + '<rect y="162" width="320" height="38" fill="#4a4038"/><circle cx="160" cy="110" r="120" fill="#ffd77a" opacity=".2"/><rect x="132" y="12" width="56" height="42" rx="3" fill="#141a38" ' + k + '/>' + d.lua(160, 32) + '<path d="M146 12 V54 M160 12 V54 M174 12 V54" stroke="#22303c" stroke-width="4"/>' +
        '<g transform="translate(96 190)">' + d.P(0, 0, { c: '#4f7f8f', b: '#d9b97a', k: 1, h: 1, d: true, a: 'cima', s: 2 }) + '</g><g transform="translate(222 190)">' + d.P(0, 0, { c: '#b07a3f', b: '#5a3a1c', k: 2, h: 0, d: true, a: 'cima', s: 1.95 }) + '</g>' + t(96) + t(222) + n(36, 60, '#ffd54a') + n(158, 104, '#8fd4f0') + n(286, 64, '#f4a3b8');
    },
    'babel': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"', t = '';
      for (var i = 0; i < 5; i++) { var w = 196 - i * 34, y = 164 - i * 25, x = 190 - w / 2, l = ''; for (var r = 0; r < 3; r++) { l += 'M' + x + ' ' + (y - r * 8) + ' h' + w + ' '; for (var q = r % 2 ? 9 : 18; q < w; q += 18) l += 'M' + (x + q) + ' ' + (y - r * 8) + ' v-8 '; }
        t += '<rect x="' + x + '" y="' + (y - 25) + '" width="' + w + '" height="25" fill="' + (i % 2 ? '#cd8a56' : '#c27c4a') + '" ' + k + '/><path d="' + l + '" stroke="#8a5230" stroke-width="1.1" fill="none" opacity=".55"/><rect x="' + (x + w * .72) + '" y="' + (y - 25) + '" width="' + w * .28 + '" height="25" opacity=".12"/><rect x="' + (x - 3) + '" y="' + (y - 29) + '" width="' + (w + 6) + '" height="5" fill="#3a2e28"/>'; }
      return d.ceu('desert') + d.sol(44, 38, 17) + d.deserto(150) + t + '<path d="M176 168 L184 88 H196 L204 168Z" fill="#dfa574" ' + k + '/><path d="M177.500 156 H202.500 M178.500 144 H201.500 M179.500 132 H200.500 M180.500 120 H199.500 M182 108 H198 M183 97 H197" stroke="#8a5230" stroke-width="1.6"/>' +
        '<g transform="translate(60 194)">' + d.P(0, 0, { c: '#5a7a9a', b: '#5a3a1c', k: 1, h: 1, d: true, a: 'aponta', s: 1.34 }) + '</g><g transform="translate(112 194)">' + d.P(0, 0, { c: '#a8683a', b: '#5a3a1c', k: 2, h: 1, a: 'cima', s: 1.12 }) + '</g>';
    },
    'sansao': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"', c = function (x) { return '<rect x="' + (x - 17) + '" y="26" width="34" height="150" fill="#8a5a32" ' + k + '/><path d="M' + (x - 7) + ' 34 V172 M' + (x + 6) + ' 34 V172" stroke="#5a3a1c" stroke-width="2" opacity=".6"/><rect x="' + (x - 24) + '" y="24" width="48" height="12" fill="#a8743f" ' + k + '/><ellipse cx="' + x + '" cy="180" rx="31" ry="9" fill="#b8ad9a" ' + k + '/>'; };
      var tr = [-10, -7, -4, 0, 4, 7, 10].map(function (x) { return 'M' + x * .8 + ' -52 Q' + x * 1.5 + ' -38 ' + x * 1.35 + ' -20'; }).join(' ');
      return d.ceu('sunset') + d.chao(158, '#c29a62') + '<rect x="-6" y="-4" width="332" height="30" fill="#a8743f" ' + k + '/><path d="M20 6 v16 M64 6 v16 M108 6 v16 M152 6 v16 M196 6 v16 M240 6 v16 M284 6 v16" stroke="#5a3a1c" stroke-width="8"/>' + c(92) + c(228) +
        '<g transform="translate(160 194) scale(2.35)"><path d="' + tr + '" stroke="#22303c" stroke-width="6.4" stroke-linecap="round" fill="none"/><path d="' + tr + '" stroke="#3a2416" stroke-width="3.8" stroke-linecap="round" fill="none"/><path d="' + tr + '" stroke="#8a5a34" stroke-width="1.6" stroke-dasharray="1.6 3" fill="none"/>' + d.P(0, 0, { c: '#b5652f', b: '#5a3a1c', k: 1, h: 1, d: true, a: 'abertos' }) + '</g>';
    },
    'isaias': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      var s = function (x, y, e) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')"><path d="M-5 -38 C-26 -70 -52 -62 -58 -40 C-46 -44 -42 -36 -36 -34 C-28 -36 -24 -28 -6 -28Z M5 -38 C26 -70 52 -62 58 -40 C46 -44 42 -36 36 -34 C28 -36 24 -28 6 -28Z" fill="#fff6dc" ' + k + '/><path d="M-9 -38 Q0 -43 9 -38 L12 -4 H-12Z" fill="#f7b34a" ' + k + '/><circle cy="-48" r="9.5" fill="#ffe2a0" ' + k + '/><path d="M-3 -34 C-20 -40 -18 -62 -3 -60 C2 -54 3 -42 -3 -34Z M-2 -24 C-20 -20 -20 0 -9 8 C-2 0 1 -12 -2 -24Z" fill="#fffaf0" ' + k + '/><path d="M3 -34 C20 -40 18 -62 3 -60 C-1 -54 -2 -42 3 -34Z M2 -24 C20 -20 20 0 9 8 C2 0 -1 -12 2 -24Z" fill="#fff0c8" ' + k + '/></g>'; };
      return '<rect width="320" height="200" fill="#7a6296"/>' + d.raios(160, 40, '#fff3b0', .45) + '<rect y="164" width="320" height="36" fill="#b59a6a"/><path d="M0 164 H320" ' + k + '/><circle cx="160" cy="52" r="46" fill="#fffbe6" opacity=".8"/><circle cx="160" cy="52" r="28" fill="#fff"/>' + s(66, 118, 1.14) + s(254, 118, 1.14) +
        '<g transform="translate(160 194)">' + d.P(0, 0, { c: '#7a5a9a', b: '#d9b13b', k: 1, h: 3, d: true, a: 'cima', s: 1.75 }) + '</g>';
    },
    'rei-davi': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"', lev = function (x, y) { return d.P(x, y, { c: '#fbf6e8', b: '#3a6aa0', u: '#f2ead6', d: true, k: 1, h: 1, a: 'baixo', s: 1.3 }); };
      var q = function (e) { return '<g transform="scale(' + e + ' 1)"><circle cx="-15" cy="-69" r="4" fill="#ffe08a" ' + k + '/><path d="M-21 -55 Q-21 -66 -16 -66 Q-11 -66 -11 -55Z" fill="#f2c64a" ' + k + '/><path d="M-15 -63 Q-8 -78 -1 -73 Q-5 -66 -13 -58Z" fill="#ffd54a" ' + k + '/></g>'; };
      return d.ceu('gold') + d.raios(206, 70, '#fff', .35) + d.morros(120, '#d6cf9c', '#b9b878') + d.chao(150, '#dcc68e') + '<g transform="translate(206 192)">' + lev(-66, 0) + lev(66, 0) + '<path d="M-86 -46 H86" stroke="#22303c" stroke-width="8" stroke-linecap="round"/><path d="M-86 -46 H86" stroke="#d9a53a" stroke-width="4" stroke-linecap="round"/><g transform="scale(1.5)"><rect x="-23" y="-50" width="46" height="26" rx="1.5" fill="#e8b23a" ' + k + '/><path d="M-18 -45 H18 V-29 H-18Z M-6 -45 V-29 M6 -45 V-29" fill="none" stroke="#b98420" stroke-width="1.6"/><rect x="-26" y="-55" width="52" height="6" fill="#ffd54a" ' + k + '/>' + q(1) + q(-1) + '</g></g>' +
        '<g transform="translate(56 194)">' + d.P(0, 0, { c: '#fbf6e8', b: '#d9b13b', d: true, h: 2, k: 1, a: 'cima', s: 1.75 }) + '</g>';
    },
    'dois-reinos': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return '<rect width="320" height="200" fill="#efdcaa"/><path d="M-4 -4 H112 L98 60 L86 120 L62 204 H-4Z" fill="#8fc8e8" ' + k + '/><path d="M112 14 L196 10 L218 60 L206 108 L160 112 L92 106 L98 60Z" fill="#dd7a64" ' + k + '/><path d="M90 122 L160 128 L196 126 L190 166 L166 192 L104 190 L76 160Z" fill="#6a94d4" ' + k + '/><path d="M188 12 L182 36 L180 108 M176 126 V136" fill="none" stroke="#3f86b4" stroke-width="4"/><ellipse cx="183" cy="38" rx="7" ry="10" fill="#8fc8e8" stroke="#3f86b4" stroke-width="2"/><path d="M171 134 q8 -4 10 6 q0 26 -7 34 q-8 -12 -3 -40Z" fill="#8fc8e8" stroke="#3f86b4" stroke-width="2"/>' +
        '<path d="M88 114 l12 -5 l10 7 l12 -6 l12 7 l12 -5 l12 7 l12 -6 l12 6 l14 -5 l12 4" fill="none" stroke="#fff8e4" stroke-width="5"/><g transform="translate(264 94)">' + d.P(0, 0, { c: '#a83a3a', b: '#d9b13b', d: true, h: 0, k: 2, r: 1, a: 'aponta', s: 1.22, f: true }) + '</g><g transform="translate(264 192)">' + d.P(0, 0, { c: '#3a5aa8', b: '#f4c66a', d: true, h: 1, k: 1, r: 1, a: 'aponta', s: 1.22, f: true }) + '</g>';
    },
    'jeremias': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return d.ceu('dawn') + d.sol(238, 66, 20) + d.raios(238, 66, '#fff', .35) + d.morros(124, '#d6cf9c', '#a9b56c') + d.muralha(196, 152, 130, 22, '#d3b67c') + d.chao(150, '#cfb67e') + '<g transform="translate(88 194)">' + d.P(0, 0, { c: '#7a6a55', b: '#c9a46a', d: true, h: 3, k: 0, a: 'segura', s: 1.85 }) + '<rect x="-24" y="-60" width="48" height="30" fill="#fbf0d4" ' + k + '/><rect x="-30" y="-64" width="8" height="38" rx="4" fill="#ead7ac" ' + k + '/><rect x="22" y="-64" width="8" height="38" rx="4" fill="#ead7ac" ' + k + '/><path d="M17 -53 h-13 M17 -46 h-11 M17 -39 h-13 M-3 -53 h-13 M-3 -46 h-14 M-3 -39 h-9" stroke="#4a3a28" stroke-width="2"/></g>' +
        '<g transform="translate(212 194) scale(1.35)"><path d="M-15 0 Q-20 -8 -19 -40 Q-18 -52 -11 -54 H11 Q18 -52 19 -40 Q20 -8 15 0Z" fill="#c27c4a" ' + k + '/><path d="M-19 -40 H19 M-19 -12 H19" stroke="#8a5230" stroke-width="1.8"/><path d="M-7 -52 L-10 -72 L-2 -74 L1 -53Z M2 -53 L6 -70 L13 -68 L8 -52Z" fill="#fbf0d4" ' + k + '/><ellipse cy="-54" rx="11" ry="3" fill="none" ' + k + '/></g>' + d.arbusto(284, 192, 1.2, '#6fa04a');
    },
    'isaque-rebeca': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return d.ceu('gold') + d.sol(44, 44, 18) + d.morros(116, '#e0c58c', '#cfae72') + d.casa(236, 122, 30, 30, '#ead3a2') + d.casa(268, 122, 34, 40, '#f1dcae') + d.chao(140, '#dcbd80') + '<g transform="translate(70 178)">' + d.camelo(0, 0, 1.9) + '<g transform="scale(1.9)"><path d="M-15 -31 Q-4 -40 9 -33 L10 -19 Q-3 -15 -16 -19Z" fill="#a8432f" ' + k + '/><path d="M-15 -23 Q-3 -19 10 -23" stroke="#f4c66a" stroke-width="1.8" fill="none"/></g></g>' +
        '<path d="M14 172 H146 L138 194 H22Z" fill="#a39a8a" ' + k + '/><path d="M21 172 H139 V178 H22Z" fill="#4f97c8"/><g transform="translate(212 194)">' + d.P(0, 0, { c: '#b5485a', b: '#f0d9a4', m: 1, v: '#f2e6cc', k: 1, h: 0, a: 'cima', s: 2.05 }) + '<g transform="translate(35 -104) rotate(14) scale(1.3)"><path d="M-10 0 Q-20 -14 -12 -26 Q-6 -31 -6 -38 H6 Q6 -31 12 -26 Q20 -14 10 0Z" fill="#c27c4a" ' + k + '/><path d="M-14 -18 Q0 -13 14 -18" stroke="#8a5230" stroke-width="2" fill="none"/><ellipse cy="-38" rx="6.4" ry="2.6" fill="#4a2f1c" ' + k + '/></g></g>';
    },
    'jo': function () {
      return d.ceu('dawn') + d.nuvemEscura(8, 30, 1.2) + d.nuvemEscura(66, 16, 1) + d.sol(246, 74, 20) + d.raios(246, 74, '#fff', .35) + d.morros(126, '#c9c58c', '#a5ab6c') + '<rect y="150" width="320" height="50" fill="#a89c74"/><ellipse cx="136" cy="190" rx="70" ry="12" fill="#b9b4aa" stroke="#22303c" stroke-width="2"/>' +
        d.P(136, 190, { c: '#8a7f70', d: '#d5d0c6', h: 3, k: 1, a: 'cima', s: 2.05 }) + d.arbusto(262, 184, 1.1, '#6fa04a') + d.ovelha(286, 192, .9, true);
    },
    'josias': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return d.ceu('gold') + d.raios(160, 60, '#fff', .35) + d.templo(160, 150, 1.75) + d.chao(148, '#dcc68e') + '<g transform="translate(112 194)">' + d.P(0, 0, { c: '#3a5aa8', b: '#f4c66a', h: 1, k: 1, r: 1, a: 'segura', s: 1.9 }) + '</g><circle cx="216" cy="138" r="46" fill="#fff3b0" opacity=".45"/>' + d.rolo(216, 142, 1.75) + '<path d="M112 146 h1" ' + k + '/>';
    },
    'simeao-ana': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"', f = 'stroke="#22303c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
      return PATIO(d, k, f, 'gold') + d.P(104, 195, { c: '#5b6fa0', b: '#d9b56a', d: '#ece8de', k: 1, h: 3, u: '#efe6cc', a: 'segura', s: 2 }) + MENINO(k, f, 104, 145, 1.9) + d.P(222, 195, { c: '#7d5a86', b: '#d9c7a0', m: 1, v: '#ddd3e4', k: 1, h: 3, a: 'cima', s: 1.95, f: 1 });
    },
    'dez-leprosos': function () {
      return d.ceu('gold') + d.raios(160, 70, '#fff', .35) + d.morros(108, '#cfd49a', '#b4c07c') + d.casa(262, 136, 40, 30, '#f1dcae') + d.chao(142, '#dcc88e') + [[150, 0], [172, 1], [194, 2]].map(function (p) { return d.P(p[0] - 10, 156, { c: ['#4f7a9a', '#8a5a7a', '#c9a24a'][p[1]], k: 1 + p[1] % 2, h: p[1], d: true, s: .75 }); }).join('') +
        d.P(94, 195, { c: '#b06a4a', b: '#5a3a1c', k: 1, h: 0, d: true, a: 'cima', s: 2.05 }) + d.J(226, 195, { a: 'abertos', s: 2.05, f: 1 });
    },
    'bartimeu': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"', f = 'stroke="#22303c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
      return d.ceu('day') + d.sol(44, 38, 16) + d.morros(112, '#d9c69a', '#b9bf72') + d.palmeira(160, 142, 1.1) + d.palmeira(296, 140, 1.2) + d.chao(144, '#e3c890') + d.P(98, 195, { c: '#b08a5a', b: '#6b4423', k: 2, h: 1, d: true, a: 'cima', s: 2.05 }) + d.J(214, 195, { a: 'abertos', s: 2.05, f: 1 }) +
        '<g transform="translate(34 192) scale(.9)"><path d="M-34 0 Q-38 -10 -22 -12 Q-12 -20 2 -13 Q18 -18 26 -9 Q38 -7 34 1 Q16 6 0 3 Q-18 7 -34 0Z" fill="#7a4f3a" ' + k + '/><path d="M-30 -4 Q-14 2 4 -2 T32 -3" stroke="#c9a064" stroke-width="2" fill="none"/></g>';
    },
    'agar-ismael': function () {
      return d.ceu('gold') + d.sol(272, 34, 15) + d.morros(118, '#d3ac84', '#c79c74') + '<path d="M0 134 Q90 116 190 130 T320 126 V200 H0Z" fill="#e6cb92" stroke="#22303c" stroke-width="2.4"/><path d="M24 160 q24 -6 48 0 M232 170 q26 -5 52 0" stroke="#c9a768" stroke-width="2" fill="none"/>' + d.raios(160, 60, '#fff', .28) + PECA(284, 156, .8, GIESTA) + PECA(160, 190, 1.35, POCO) + ROUPA(76, 195, 2.05, { c: '#b5533c', b: '#e3b23c', m: 1, v: '#f1ead6', k: 2, h: 0, a: 'cima' }, BAR('#7a2f24', '#f2cf5b')) + ROUPA(244, 195, 1.7, { c: '#6b8a5a', b: '#5a3a1c', k: 2, h: 0, a: 'segura' }, BAR('#3f5a34', '#e6d3a4') + PECA(4, -26, .55, ODRE));
    },
    'sunamita': function () {
      return d.ceu('day') + d.sol(280, 34, 15) + d.morros(112, '#c3cf92', '#a9bd74') + d.casa(74, 150, 112, 66, '#e6cd9c') + d.casa(92, 78, 54, 38, '#f1dcae') + d.chao(150, '#c9bd76') + ROUPA(150, 196, 2, { c: '#a8486a', b: '#f0d9a4', m: 1, v: '#f6ead0', k: 1, h: 0, a: 'abertos' }, BAR('#6b2a44', '#f2cf5b')) + ROUPA(202, 196, 1.45, { c: '#5a8ab0', b: '#c9a46a', k: 1, h: 0, a: 'cima' }, BAR('#34607f', '#f4e6bf')) + ROUPA(266, 196, 1.95, { c: '#7a6a4a', b: '#4a3a2a', k: 1, h: 3, d: true, a: 'aponta', f: 1 }, BAR('#4a3a2a', '#d9c8a0'));
    },
    'josafa': function () {
      return d.ceu('gold') + d.raios(160, 60, '#fff', .3) + TEMPLO_S + ROUPA(58, 195, 1.7, { c: '#f7f3e8', b: '#8a3f7a', k: 1, h: 1, d: true, u: '#fbf8ef', a: 'segura' }, BAR('#8a3f7a', '#f2cf5b') + HARPA) + ROUPA(264, 195, 1.7, { c: '#f7f3e8', b: '#3a6aa0', k: 1, h: 1, d: true, u: '#fbf8ef', a: 'segura', f: 1 }, BAR('#3a6aa0', '#f2cf5b') + LIRA) + ROUPA(160, 196, 2, { c: '#5a4a9a', b: '#e3b23c', k: 1, h: 0, d: true, r: 1, a: 'cima' }, BAR('#2f2560', '#f2cf5b')) + '<g transform="translate(106 70) scale(1.2)"><g class="an-sobe"><path d="M-3 0 V-17 L9 -20 V-4" stroke="#22303c" stroke-width="2.6" fill="none"/><ellipse cx="-6" rx="4.6" ry="3.4" fill="#c94f4f" stroke="#22303c" stroke-width="1.5"/><ellipse cx="6" cy="-4" rx="4.6" ry="3.4" fill="#c94f4f" stroke="#22303c" stroke-width="1.5"/></g></g>' + '<g transform="translate(222 74) scale(1.2)"><g class="an-sobe"><path d="M-3 0 V-17 L9 -20 V-4" stroke="#22303c" stroke-width="2.6" fill="none"/><ellipse cx="-6" rx="4.6" ry="3.4" fill="#4a97cc" stroke="#22303c" stroke-width="1.5"/><ellipse cx="6" cy="-4" rx="4.6" ry="3.4" fill="#4a97cc" stroke="#22303c" stroke-width="1.5"/></g></g>';
    },
    'doze-espias': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
      var uvas = ''; [5, 6, 5, 5, 4, 3, 2, 1].forEach(function (n, l) { for (var i = 0; i < n; i++) uvas += '<circle cx="' + ((i - (n - 1) / 2) * 7.4).toFixed(1) + '" cy="' + (7 + l * 6.4).toFixed(1) + '" r="4.6" fill="' + ['#7a3f9a', '#8d4fb0', '#6a3388'][(i + l) % 3] + '" stroke="#3a1f52" stroke-width="1.2"/>'; });
      return d.ceu('day') + d.sol(40, 36, 16) + d.morros(118, '#c3d596', '#a9c97a') + d.muralha(226, 116, 82, 26, '#cfa868') + d.chao(146, '#8cbf62') + d.P(66, 194, { c: '#6a7a5a', b: '#c94f4f', k: 1, h: 1, d: true, a: 'abertos', s: 1.9 }) + d.P(254, 194, { c: '#3f7a6a', b: '#e6d3a4', k: 2, h: 0, d: true, u: '#e0c48a', a: 'abertos', s: 1.9 }) +
        '<path d="M9 126 H311" stroke="#22303c" stroke-width="11" stroke-linecap="round"/><path d="M9 126 H311" stroke="#a87444" stroke-width="6.5" stroke-linecap="round"/><g transform="translate(160 122) scale(1.3)">' + uvas + '<path d="M-2 4 q-20 4 -28 -10 q12 0 13 -8 q11 3 15 18Z M3 4 q18 7 28 -5 q-10 -3 -10 -10 q-13 0 -18 15Z" fill="#6aa84f" ' + k + '/></g><circle cx="24" cy="126" r="6.4" fill="#c68a5c" ' + k + '/><circle cx="108" cy="126" r="6.4" fill="#c68a5c" ' + k + '/><circle cx="212" cy="126" r="6.4" fill="#8f5a34" ' + k + '/><circle cx="296" cy="126" r="6.4" fill="#8f5a34" ' + k + '/>';
    },
    'abigail': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
      return d.ceu('gold') + d.sol(268, 46, 18) + d.morros(118, '#e0d3a0', '#c9bd80') + d.chao(146, '#dcc48a') + '<g transform="translate(70 190) scale(2)">' + d.jumento(0, 0, 1) + '<path d="M-16 -29 Q-2 -34 12 -29 L14 -16 H-18Z" fill="#a8483a" ' + k + ' stroke-width="1.6"/><path d="M-17 -20 H13" stroke="#f2cf5b" stroke-width="1.6"/><path d="M-19 -27 Q-23 -42 -11 -42 Q0 -42 -3 -27Z" fill="#d9c08a" ' + k + ' stroke-width="1.6"/><path d="M-3 -27 Q-5 -43 6 -43 Q17 -42 14 -27Z" fill="#c9a064" ' + k + ' stroke-width="1.6"/><path d="M-15 -38 q4 3 8 0 M2 -39 q4 3 8 0" stroke="#7a5a34" stroke-width="1.6" fill="none"/></g>' +
        d.P(190, 194, { c: '#2f7f8a', b: '#f0d9a4', m: 1, v: '#f4ead2', k: 1, h: 0, a: 'abertos', s: 2.1 }) + d.pomba(262, 96, 1.2, true);
    },
    'ezequiel': function () {
      var vento = function (x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + [['#22303c', 6.4], ['#f4fbff', 3.4]].map(function (c) { return '<path d="M-30 -4 H12 q12 0 12 -9 q0 -8 -8 -8 q-7 0 -7 6 M-22 5 H24 q9 0 9 8 q0 7 -7 7 q-6 0 -6 -5 M-34 14 H4" fill="none" stroke="' + c[0] + '" stroke-width="' + c[1] + '" stroke-linecap="round"/>'; }).join('') + '</g>'; };
      return d.ceu('dawn') + d.raios(160, 80, '#fff', .35) + '<path d="M0 116 Q40 60 96 92 Q132 112 160 114 Q196 112 230 88 Q280 54 320 104 V200 H0Z" fill="#a58c72" stroke="#22303c" stroke-width="2.4"/><path d="M0 128 Q160 112 320 128 V200 H0Z" fill="#cbb488" stroke="#22303c" stroke-width="2.4"/>' + vento(52, 32, 1.05) + vento(244, 36, 1.3) +
        [[214, 152, '#4f7a9a', 0], [246, 148, '#a8683a', 1], [280, 154, '#6b8a5a', 0], [196, 176, '#8a5a7a', 1], [232, 180, '#c9a24a', 0], [272, 190, '#7f6bb0', 1]].map(function (p) { return d.P(p[0], p[1], { c: p[2], b: '#5a3a1c', m: p[3], v: p[3] ? '#e9d8b4' : 0, k: 1 + p[3], a: 'cima', s: 1 }); }).join('') +
        d.P(94, 195, { c: '#f1ead6', b: '#7a4a8a', d: '#8d867c', h: 3, k: 1, u: '#d9c9a8', a: 'abertos', s: 2.05 });
    },
    'filha-jairo': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return '<rect width="320" height="200" fill="#dcc7a0"/><path d="M0 34 H320 M0 62 H320 M0 90 H320 M0 118 H320 M40 34 V62 M120 34 V62 M230 34 V62 M80 62 V90 M180 62 V90 M280 62 V90 M30 90 V118 M250 90 V118" stroke="#c4ab80" stroke-width="1.8"/><path d="M0 14 H320" stroke="#22303c" stroke-width="17"/><path d="M0 14 H320" stroke="#7a4f2c" stroke-width="13"/><rect x="24" y="40" width="44" height="42" fill="#aee0f5" ' + k + '/><path d="M46 40 V82 M24 61 H68" stroke="#7a4f2c" stroke-width="3.4"/>' + d.raios(160, 90, '#fff', .3) + '<rect y="148" width="320" height="52" fill="#b08a5c"/><path d="M0 148 H320" ' + k + '/>' +
        d.J(100, 194, { s: 2, a: 'abertos' }) + d.P(172, 194, { c: '#e0a03a', b: '#a8432f', m: 1, k: 1, h: 0, a: 'cima', s: 1.6 }) + d.P(252, 194, { c: '#3f6a8a', b: '#e0c48a', d: true, h: 1, k: 1, u: '#f2ead6', a: 'cima', s: 1.9, f: 1 });
    },
    'marta-maria': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return '<rect width="320" height="200" fill="#e3cb9e"/><path d="M0 44 q80 6 160 0 t160 0 M0 96 q80 6 160 0 t160 0" stroke="#d3b884" stroke-width="2" fill="none"/><path d="M0 12 H320" stroke="#22303c" stroke-width="15"/><path d="M0 12 H320" stroke="#8a5a32" stroke-width="11"/><rect x="138" y="36" width="44" height="40" fill="#ffd9a0" ' + k + '/><path d="M160 36 V76" stroke="#8a5a32" stroke-width="3"/><rect y="142" width="320" height="58" fill="#b8905e"/><path d="M0 142 H320" ' + k + '/><path d="M40 178 H280 L298 197 H22Z" fill="#a8432f" ' + k + '/><path d="M34 184 H286 M28 191 H292" stroke="#f4c66a" stroke-width="2"/>' +
        d.P(56, 192, { c: '#8b5aa8', b: '#d9c08a', m: 1, v: '#e0c8ec', k: 1, h: 0, a: 'ora', s: 1.75 }) + d.J(160, 194, { s: 2, a: 'abertos' }) + d.P(264, 192, { c: '#5a8a7a', b: '#8a5a32', m: 1, v: '#efe0bc', k: 1, h: 1, a: 'segura', s: 1.75, f: 1 }) + '<g transform="translate(264 160)">' + d.cesto(0, 0, .95, true) + '</g>';
    },
    'dorcas-cornelio': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return d.ceu('gold') + '<rect y="108" width="320" height="44" fill="#3f8fc0"/><path d="M0 108 H320" stroke="#22303c" stroke-width="2"/><path d="M130 120 q10 -4 20 0 M176 130 q10 -4 20 0" stroke="#bfe4f5" stroke-width="2.2" fill="none"/>' + d.barco(160, 122, .7) + '<rect y="148" width="320" height="52" fill="#dcc08a" ' + k + '/>' +
        d.P(86, 194, { c: '#3a8a8a', b: '#f0d9a4', m: 1, v: '#fbe9d0', k: 1, h: 1, a: 'segura', s: 2 }) + '<g transform="translate(86 152) scale(1.05)"><path d="M-8 -30 Q0 -26 8 -30 L24 -28 L24 -13 L12 -14 L15 20 H-15 L-12 -14 L-24 -13 L-24 -28Z" fill="#d9705a" ' + k + '/><path d="M-7 -29 L-8 19 M7 -29 L8 19" stroke="#fff4d8" stroke-width="2.6"/></g>' +
        '<g transform="translate(236 194) scale(2)"><path d="M-9 -37 Q-20 -18 -18 -3 H18 Q20 -18 9 -37Z" fill="#a8322a" ' + k + '/>' + d.P(0, 0, { c: '#f4ecd8', k: 0, h: 1, a: 'abertos' }) + '<path d="M-7 -36 Q0 -31 7 -36 L9 -19 H-9Z" fill="#8a5a32" ' + k + '/><path d="M-8 -26 H8" stroke="#d9b13b" stroke-width="2"/><path d="M-9 -19 L-10 -10 M-4.5 -19 V-9 M0 -19 V-9 M4.5 -19 V-9 M9 -19 L10 -10" stroke="#a8743f" stroke-width="2.6"/></g>';
    },
    'maria-gabriel': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return '<radialGradient id="cp-mg"><stop offset="0" stop-color="#fffbe6"/><stop offset="1" stop-color="#fffbe6" stop-opacity="0"/></radialGradient><rect width="320" height="200" fill="#f3dfb4"/><path d="M0 14 H320" stroke="#22303c" stroke-width="17"/><path d="M0 14 H320" stroke="#7a4f2c" stroke-width="13"/><rect x="36" y="42" width="36" height="40" fill="#a9dcf5" ' + k + '/><path d="M48 42 V82 M60 42 V82" stroke="#7a4f2c" stroke-width="3.4"/><rect y="154" width="320" height="46" fill="#b08a5c"/><path d="M0 154 H320" ' + k + '/><circle cx="222" cy="104" r="150" fill="url(#cp-mg)"/>' +
        '<g transform="translate(222 190)">' + d.P(0, 0, { c: '#fffaf0', k: 0, l: 1, w: 1, a: 'aponta', s: 2, f: true }) + '</g><g transform="translate(94 194)">' + d.P(0, 0, { c: '#4a7ab0', b: '#d9c7a0', m: 1, v: '#e9f0f7', k: 1, h: 0, a: 'ora', s: 1.95 }) + '</g>';
    },
    'nicodemos': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return '<radialGradient id="cp-nc"><stop offset="0" stop-color="#ffd98a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient><rect width="320" height="200" fill="#26304e"/>' + d.estrelas(30, 9, 96) + d.lua(262, 40) + '<path d="M0 142 V104 H40 V90 H82 V112 H128 V96 H176 V114 H222 V92 H262 V106 H320 V142Z" fill="#46507c" ' + k + '/><path d="M54 104 h9 v11 h-9Z M144 108 h9 v11 h-9Z M236 104 h9 v11 h-9Z" fill="#ffd98a"/><rect y="142" width="320" height="58" fill="#8f7f78"/><path d="M0 142 H320" ' + k + '/><circle cx="162" cy="140" r="130" fill="url(#cp-nc)"/>' +
        '<g transform="translate(82 194)">' + d.P(0, 0, { c: '#5a3a8a', b: '#f4c66a', d: '#c4c4c4', h: 3, k: 1, u: '#efe6d0', a: 'segura', s: 1.9 }) + '</g>' + d.J(236, 194, { s: 1.95, a: 'aponta', f: true }) + '<path d="M138 192 V164 H182 V192" fill="none" stroke="#22303c" stroke-width="8"/><path d="M138 192 V164 H182 V192" fill="none" stroke="#a66a3a" stroke-width="4"/><g transform="translate(156 156) scale(1.4)"><path d="M-15 3 Q-17 -8 -2 -8 Q9 -8 18 -5 L15 0 Q8 4 -15 3Z" fill="#c9774a" ' + k + '/><path d="M15 -6 q-7 -9 0 -19 q8 10 0 19Z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.6"/></g>';
    },
    'sermao-monte': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"', f = function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 0 V-16" stroke="#22303c" stroke-width="2"/><g fill="#e0453a" stroke="#22303c" stroke-width="1.4">' + [0, 72, 144, 216, 288].map(function (r) { return '<ellipse cy="-23" rx="4.4" ry="6" transform="rotate(' + r + ' 0 -18)"/>'; }).join('') + '</g><circle cy="-18" r="3.2" fill="#2a2438"/></g>'; };
      var p = function (x, y, o) { o.s = 1.25; return d.P(x, y, o); };
      return d.ceu('day') + d.sol(40, 36, 15) + d.nuvem(250, 26, .8) + '<path d="M0 84 Q60 62 120 78 T250 70 T330 82 V112 H0Z" fill="#a9a8c4" ' + k + '/><rect y="94" width="320" height="26" fill="#6fb4dc"/><path d="M-6 206 V132 Q52 88 128 96 Q214 104 326 128 V206Z" fill="#9ccb6c" ' + k + '/><g transform="translate(160 158) scale(1.9)"><path d="M-25 4 Q-28 -16 -16 -22 H14 Q28 -18 25 4Z" fill="#b3a68e" ' + k + '/>' + d.J(0, 1, { a: 'abertos' }) + '<path d="M-14 -17 Q0 -22 15 -17 L20 2 H-18Z" fill="#fbfbf5" ' + k + '/></g>' +
        p(52, 196, { c: '#a8683a', b: '#5a3a1c', m: 1, v: '#d9e4ea', k: 1, a: 'segura' }) + p(96, 200, { c: '#5a7a8a', b: '#5a3a1c', d: true, k: 1, h: 0 }) + p(226, 200, { c: '#6b8a5a', b: '#5a3a1c', d: true, k: 0, h: 2, f: true }) + p(270, 196, { c: '#8a5a7a', b: '#5a3a1c', m: 1, v: '#e9d8b4', k: 1, a: 'segura', f: true }) + f(18, 190) + f(304, 188) + f(160, 196);
    },
    'sobre-aguas': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return '<radialGradient id="cp-sa"><stop offset="0" stop-color="#fff3c4" stop-opacity=".85"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>' + d.ceu('night') + d.estrelas(26, 9, 80) + d.lua(40, 34) + '<path d="M0 112 C44 88 92 96 140 104 S262 84 320 100 V126 H0Z" fill="#1f2d4a"/><path d="M-6 118 q18 -9 36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 V204 H-6Z" fill="#2a4f78" stroke="#7fa6c4" stroke-width="2"/>' + d.barco(262, 132, 1.05, false) + d.P(244, 124, { c: '#5a7a5a', b: '#c9a46a', d: true, k: 1, s: .66, a: 'cima' }) + d.P(276, 124, { c: '#a87a4a', b: '#c9a46a', d: true, h: 1, s: .66, a: 'aponta', f: true }) + '<path d="M218 118 H306 L297 138 H229Z" fill="#a66a3a" ' + k + '/><path d="M-6 150 q18 -8 36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 V204 H-6Z" fill="#214468" stroke="#8fb4d0" stroke-width="2"/>' +
        '<circle cx="102" cy="122" r="96" fill="url(#cp-sa)"/><ellipse cx="102" cy="188" rx="46" ry="8" fill="#3d6d98" stroke="#cfe6f6" stroke-width="2"/>' + d.J(102, 188, { s: 1.95, a: 'abertos' }) + '<ellipse cx="198" cy="190" rx="36" ry="7" fill="#3d6d98" stroke="#cfe6f6" stroke-width="2"/>' + d.P(198, 190, { c: '#4f7a9a', b: '#c9a46a', k: 1, h: 2, d: true, a: 'abertos', s: 1.6, f: true });
    },
    'criancas-jesus': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"', q = function (x, y, o) { return d.P(x, y, o); };
      return d.ceu('day') + d.sol(40, 34, 15) + d.nuvem(226, 24, .8) + d.morros(110, '#cfe0a4', '#a9cf80') + d.arvore(286, 150, 1.35) + '<rect y="152" width="320" height="50" fill="#dcbd86"/><path d="M0 152 H320" ' + k + '/><g transform="translate(160 186) scale(2)"><path d="M-25 4 Q-28 -16 -16 -22 H14 Q28 -18 25 4Z" fill="#b3a68e" ' + k + '/>' + d.J(0, 1, { a: 'abertos' }) + '<path d="M-14 -17 Q0 -22 15 -17 L20 2 H-18Z" fill="#fbfbf5" ' + k + '/></g>' +
        q(96, 196, { c: '#4f9ac0', m: 1, k: 1, h: 0, s: 1.25, a: 'cima' }) + q(226, 196, { c: '#e8b83a', k: 0, h: 2, s: 1.2, a: 'cima', f: true }) + q(48, 192, { c: '#e0703a', k: 2, h: 1, s: 1.1, a: 'abertos' }) + q(274, 194, { c: '#b06a9a', m: 1, k: 3, h: 0, s: 1.1, a: 'abertos', f: true });
    },
    'jesus-voltara': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"', nv = function (x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-46 8 a13 13 0 0 1 4 -24 a18 18 0 0 1 30 -10 a20 20 0 0 1 33 4 a14 14 0 0 1 21 14 a10 10 0 0 1 -2 18 Q0 18 -46 8Z" fill="#fff" stroke="#9fb6cc" stroke-width="2"/></g>'; };
      return '<radialGradient id="cp-jv"><stop offset="0" stop-color="#fffbe0"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></radialGradient>' + d.ceu('dawn') + '<circle cx="160" cy="62" r="150" fill="url(#cp-jv)"/>' + d.J(160, 112, { s: 1.6, a: 'abertos' }) + nv(112, 112, .8) + nv(212, 112, .8) + nv(160, 116, 1.15) + '<path d="M-6 206 V160 Q80 138 160 148 T326 152 V206Z" fill="#a3bd72" ' + k + '/>' +
        d.P(60, 196, { c: '#4f7a9a', b: '#c9a46a', d: true, k: 1, h: 0, s: 1.2, a: 'cima' }) + d.P(108, 200, { c: '#8a5a7a', b: '#e9d8b4', m: 1, v: '#e9d8b4', k: 2, s: 1.1, a: 'cima' }) + d.P(160, 200, { c: '#e0703a', k: 1, h: 1, s: .85, a: 'cima' }) + d.P(212, 200, { c: '#5a7a5a', b: '#c9a46a', k: 2, h: 1, d: true, s: 1.15, a: 'cima', f: true }) + d.P(262, 196, { c: '#6a6a9a', b: '#c9a46a', k: 0, h: 3, d: true, s: 1.2, a: 'cima', f: true });
    },
    'debora': function () {
      return d.ceu('day') + d.morros(124, '#c9d49a', '#a8bf74') + d.chao(156, '#cbb67e') + d.palmeira(160, 168, 2) +
        '<g transform="translate(160 192)">' + d.P(0, 0, { c: '#8a4a6a', b: '#d9b13b', m: 1, v: '#efe0bc', k: 1, h: 1, a: 'aponta', s: 1.3 }) + '</g>' +
        '<g transform="translate(74 192)">' + d.P(0, 0, { c: '#4a6a8a', b: '#8a5a32', k: 1, h: 0, d: true, a: 'cajado', s: 1.08 }) + '</g>' +
        '<g transform="translate(250 192)">' + d.P(0, 0, { c: '#6b8a5a', k: 2, h: 1, d: true, a: 'baixo', s: .92, f: true }) + '</g>';
    },
    'davi-jonatas': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return d.ceu('dawn') + d.morros(120, '#c9d49a', '#a8bf74') + d.chao(152, '#c7bd7c') + '<path d="M232 170 Q228 132 254 126 Q276 114 296 128 Q316 138 312 170Z" fill="#a39a8a" ' + k + '/>' +
        '<g transform="translate(124 194)">' + d.P(0, 0, { c: '#3f6b57', b: '#d9b13b', k: 1, h: 0, d: true, a: 'abertos', s: 1.34 }) + '</g><g transform="translate(186 194)">' + d.P(0, 0, { c: '#d9b56a', b: '#8a5a32', h: '#b5562a', k: 1, a: 'abertos', s: 1.22, f: true }) + '</g>' +
        '<g transform="translate(66 156)"><path d="M-5 -36 Q22 0 -5 36" fill="none" stroke="#22303c" stroke-width="8" stroke-linecap="round"/><path d="M-5 -36 Q22 0 -5 36" fill="none" stroke="#a0662f" stroke-width="4.4" stroke-linecap="round"/><path d="M-5 -36 V36" stroke="#efe3c8" stroke-width="2"/></g>';
    },
    'azeite': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      var v = function (x, y, s, c) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-11 0 Q-19 -14 -12 -26 Q-7 -31 -7 -37 H7 Q7 -31 12 -26 Q19 -14 11 0Z" fill="' + c + '" ' + k + '/><ellipse cy="-37" rx="7" ry="3" fill="#e8b92a" ' + k + ' stroke-width="2"/></g>'; };
      return '<rect width="320" height="200" fill="#dcc197"/><rect y="150" width="320" height="50" fill="#a9875a"/><path d="M0 18 H320" stroke="#7a5a38" stroke-width="9"/><rect x="30" y="50" width="34" height="28" fill="#bfe3f7" ' + k + '/>' +
        '<g transform="translate(112 194)">' + d.P(0, 0, { c: '#5a5f72', b: '#8a7a5a', m: 1, v: '#cfc4ac', k: 1, h: 1, a: 'segura', s: 1.5 }) + '</g><g transform="translate(50 194)">' + d.P(0, 0, { c: '#b9774a', b: '#8a5a32', k: 1, h: 0, a: 'cima', s: 1 }) + '</g>' +
        v(172, 172, 1.2, '#b5673a') + v(220, 170, 1.05, '#c98a52') + v(268, 172, 1.25, '#a8573a') + v(196, 196, 1.1, '#c9774a') + v(246, 197, 1.15, '#b5673a');
    },
    'naama': function () {
      return '<rect width="320" height="200" fill="url(#g-day)"/><path d="M0 110 C80 80 200 90 320 104 V130 H0Z" fill="#9ab86a"/><rect y="128" width="320" height="72" fill="#5a9ac8"/>' +
        '<path d="M0 136 Q80 128 160 136 T320 134" stroke="#cfe8f6" stroke-width="3" fill="none"/>' + d.palmeira(286, 128, .6) +
        '<g transform="translate(160 176)">' + d.P(0, 0, { c: '#8a3a2a', b: '#d9b13b', k: 2, h: 0, d: true, u: '#c9a24a', a: 'cima', s: 1 }) + '</g><rect x="96" y="156" width="128" height="44" fill="#5a9ac8" opacity=".85"/><path d="M96 158 Q160 148 224 158" stroke="#cfe8f6" stroke-width="3" fill="none"/>' +
        [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<circle cx="' + (112 + i * 16) + '" cy="20" r="6" fill="#ffc83a" stroke="#22303c" stroke-width="1.6"/>'; }).join('');
    },
    'salomao': function () {
      var trono = [0, 1, 2].map(function (i) { return '<rect x="' + (126 + i * 6) + '" y="' + (142 - i * 8) + '" width="' + (68 - i * 12) + '" height="8" fill="#f2ead6" stroke="#22303c" stroke-width="1.8"/>'; }).join('') +
        '<path d="M142 126 V72 q18 -12 36 0 V126z" fill="#f2ead6" stroke="#22303c" stroke-width="2.4"/><path d="M148 120 V80 q12 -8 24 0 V120z" fill="#d9b13b" stroke="#22303c" stroke-width="1.8"/>' + d.leao(126, 126, .36, true) + d.leao(194, 126, .36);
      return '<rect width="320" height="200" fill="#efe0c0"/><rect y="150" width="320" height="50" fill="#b99a6a"/><path d="M60 20 H260" stroke="#c9a46a" stroke-width="6"/>' +
        [30, 290].map(function (x) { return '<rect x="' + (x - 9) + '" y="24" width="18" height="126" fill="#efe3c8" stroke="#22303c" stroke-width="2"/>'; }).join('') + trono +
        '<g transform="translate(160 132)">' + d.P(0, 0, { c: '#3a4fa0', b: '#d9b13b', k: 1, h: 1, d: true, r: 1, a: 'abertos', s: .72 }) + '</g>' +
        '<g transform="translate(70 194)">' + d.P(0, 0, { c: '#c9774a', b: '#d9b13b', m: 1, k: 3, h: 1, r: 1, a: 'abertos', s: .75 }) + '</g>' +
        '<g transform="translate(250 190)">' + [[-10, 0], [0, 0], [10, 0], [-5, -7], [5, -7], [0, -14]].map(function (p) { return '<rect x="' + (p[0] - 5) + '" y="' + (p[1] - 6) + '" width="10" height="6" rx="1" fill="#ffd54a" stroke="#22303c" stroke-width="1.4"/>'; }).join('') + '</g>';
    },
    'filho-prodigo': function () {
      return d.ceu('gold') + d.morros(118, '#c9d49a', '#a8bf74') + d.chao(150, '#c9b27a') + d.casa(232, 152, 66, 52, '#e9d5a8') + d.arvore(306, 158, .8) +
        d.P(136, 196, { c: '#a89a7a', b: '#6b5a3a', k: 1, h: 0, a: 'abertos', s: 1.5 }) + d.P(196, 196, { c: '#3a6a8a', b: '#d9b13b', k: 1, h: 3, d: true, u: '#efe3c8', a: 'abertos', s: 1.62, f: true });
    },
    'acalma-mar': function () {
      return d.ceu('storm') + d.nuvemEscura(10, 30, 1.2) + d.nuvemEscura(226, 26, 1.3) + '<path d="M-10 116 q30 -26 64 -8 t70 -4 t70 4 t70 -6 t70 8 V204 H-10Z" fill="#3a6484" stroke="#8fb4c9" stroke-width="3"/>' +
        '<path d="M160 150 V20" stroke="#22303c" stroke-width="7"/><path d="M100 30 Q160 48 220 30 Q212 44 160 48 Q108 44 100 30Z" fill="#f4e8cf" stroke="#22303c" stroke-width="2.4"/>' +
        d.P(92, 158, { c: '#8a6a4a', k: 1, h: 0, d: true, a: 'ora', s: .95 }) + d.J(196, 160, { a: 'abertos', s: 1.4 }) +
        '<path d="M36 114 Q44 146 72 146 H252 Q280 142 288 106 Q296 154 262 182 H76 Q40 166 36 114Z" fill="#a66a3a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/><path d="M62 162 H270" stroke="#7a4a24" stroke-width="2.4"/>' +
        '<path d="M-10 182 q30 -22 62 -6 t70 -2 t70 2 t70 -4 t70 6 V204 H-10Z" fill="#2c5270" stroke="#a9cbdc" stroke-width="3"/>';
    },
    'filipe': function () {
      var roda = function (x) { return '<circle cx="' + x + '" cy="172" r="19" fill="#d9b98a" stroke="#22303c" stroke-width="4"/>' + [0, 45, 90, 135].map(function (a) { return '<path d="M' + (x - 19) + ' 172 H' + (x + 19) + '" stroke="#6b4a2c" stroke-width="3" transform="rotate(' + a + ' ' + x + ' 172)"/>'; }).join('') + '<circle cx="' + x + '" cy="172" r="5" fill="#d9a62b" stroke="#22303c" stroke-width="2"/>'; };
      return d.ceu('day') + d.deserto(128) + d.palmeira(30, 150, .9) + '<path d="M134 62 Q206 38 278 62 L270 74 H142Z" fill="#a8322a" stroke="#22303c" stroke-width="2.5"/><path d="M146 74 V134 M266 74 V134" stroke="#22303c" stroke-width="7"/><path d="M146 74 V134 M266 74 V134" stroke="#d9a62b" stroke-width="3.4"/>' +
        d.P(204, 160, { c: '#f2ead6', b: '#d9a62b', k: '#6f4528', h: '#1c1410', u: '#c0532b', a: 'segura', s: 1.25 }) + d.rolo(204, 122, .75) +
        '<path d="M132 130 H280 L270 166 H142Z" fill="#8a4a2a" stroke="#22303c" stroke-width="2.5"/><path d="M138 140 H275" stroke="#d9a62b" stroke-width="4"/>' + roda(170) + roda(242) +
        d.P(88, 194, { c: '#3a7a8a', b: '#c9a46a', k: 1, h: 0, d: true, a: 'aponta', s: 1.45 });
    },
    'samuel': function () {
      return '<rect width="320" height="200" fill="#2a2440"/><rect y="150" width="320" height="50" fill="#3b3170"/><rect x="200" y="30" width="120" height="120" fill="#3a2a5a" stroke="#22303c" stroke-width="2.5"/>' +
        '<path d="M224 30 V150 M252 30 V150 M280 30 V150 M306 30 V150" stroke="#2a1e44" stroke-width="3"/>' +
        '<circle cx="90" cy="96" r="46" fill="#ffd27a" opacity=".1"/><g transform="translate(90 104)"><path d="M0 34 V-4 M-16 -4 Q-16 12 0 12 Q16 12 16 -4 M-8 -4 Q-8 5 0 5 Q8 5 8 -4" stroke="#d9a72a" stroke-width="3.5" fill="none"/><path d="M-10 34 H10" stroke="#d9a72a" stroke-width="5"/>' +
        [-16, -8, 0, 8, 16].map(function (x) { return d.fogo(x, -6, .28); }).join('') + '</g>' +
        '<rect x="128" y="176" width="92" height="12" rx="5" fill="#8a6a4a" stroke="#22303c" stroke-width="2.5"/>' +
        '<text x="160" y="40" text-anchor="middle" font-size="22" font-weight="800" fill="#ffe9a8">“Samuel!”</text>' +
        '<g transform="translate(170 182)">' + d.P(0, 0, { c: '#f2ead6', b: '#3a6aa0', k: 1, h: 1, a: 'abertos', s: .85 }) + '</g>';
    },
    'zaqueu': function () {
      var copa = [[-30, -60, 26], [0, -76, 30], [30, -60, 26], [-10, -50, 22], [18, -48, 20]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="#5f9a4a" stroke="#22303c" stroke-width="2"/>'; }).join('');
      return d.ceu('day') + d.morros(110, '#d9c48a', '#c9b27a') + d.chao(160, '#d9c48a') + d.palmeira(36, 176, .7) +
        '<g transform="translate(230 196) scale(1.3)"><path d="M-14 0 Q-10 -28 0 -30 Q10 -28 14 0Z" fill="#7a5a3a" stroke="#22303c" stroke-width="2.4"/>' + copa + '</g>' +
        '<g transform="translate(232 118)">' + d.P(0, 0, { c: '#2f8a7a', b: '#d9b13b', k: 1, h: 0, d: true, u: '#e8dcc0', a: 'segura', s: .55 }) + '</g>' +
        '<g transform="translate(120 196)">' + d.P(0, 0, { c: '#fffaf0', b: '#c94f4f', k: 1, h: 1, d: true, a: 'aponta', s: .9, f: true }) + '</g>';
    },
    'pentecostes': function () {
      return '<rect width="320" height="200" fill="#e7d2a0"/><rect y="150" width="320" height="50" fill="#b98a5a"/><rect x="30" y="20" width="40" height="50" rx="18" fill="#ffe9a8" stroke="#22303c" stroke-width="2.5"/><rect x="250" y="20" width="40" height="50" rx="18" fill="#ffe9a8" stroke="#22303c" stroke-width="2.5"/>' +
        '<path d="M20 70 Q90 50 160 70 T300 64" stroke="#fff" stroke-width="5" fill="none" opacity=".75"/><path d="M30 104 Q100 88 170 104 T310 100" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/>' +
        [0, 1, 2, 3, 4].map(function (i) { var x = 40 + i * 60; return '<g transform="translate(' + x + ' 194)">' + d.P(0, 0, { c: ['#6c8fb3', '#8a6a3a', '#6b8a5a', '#b5562a', '#8a6a9a'][i], b: '#4a3020', k: i % 3, h: i % 4, d: i % 2 === 0, a: 'cima', s: .8 }) + '</g>' +
          '<path d="M' + x + ' 144 q-8 -10 0 -24 q3 8 7 2 q2 11 -7 22Z" fill="#ff8a2a" stroke="#c94f2a" stroke-width="1.2"/>'; }).join('');
    },
    'ressurreicao': function () {
      return '<rect width="320" height="200" fill="url(#g-dawn)"/><path d="M0 150 C60 112 120 120 170 134 S270 108 320 136 V200 H0Z" fill="#a9c98f"/><rect y="160" width="320" height="40" fill="#9cc27a"/>' +
        '<circle cx="150" cy="128" r="84" fill="#fff6c8" opacity=".4"/>' + d.raios(150, 118, '#fff6c8', .16) + d.arvore(34, 168, 1.1) + d.arvore(296, 170, .9) + d.tumulo(150, 168, 1.35, true) +
        d.cruz(268, 96, .5, '#8a5a33') + '<g transform="translate(212 194)">' + d.P(0, 0, { c: '#9fc7e0', m: 1, k: 2, h: 1, v: '#efe3c8', a: 'cima', s: .78, f: true }) + '</g>';
    },
    'pedro-anjo': function () {
      var elo = function (x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="5" ry="3.2" fill="none" stroke="#9aa4ac" stroke-width="2.4"/>'; };
      return '<rect width="320" height="200" fill="#4a4252"/>' + [0, 1, 2, 3, 4, 5].map(function (l) { return [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<rect x="' + (i * 48 - (l % 2) * 24) + '" y="' + (l * 26) + '" width="46" height="24" rx="3" fill="#5a5262"/>'; }).join(''); }).join('') +
        '<rect y="156" width="320" height="44" fill="#6a5a40"/><circle cx="220" cy="110" r="100" fill="#ffe9a0" opacity=".4"/><circle cx="220" cy="110" r="56" fill="#fff6c8" opacity=".45"/>' +
        elo(110, 188) + elo(119, 188) + elo(128, 188) + elo(180, 190) + elo(189, 190) +
        '<g transform="translate(140 194)">' + d.P(0, 0, { c: '#6c8fb3', b: '#a0703f', k: 1, h: 3, d: true, a: 'cima', s: .9 }) + '</g>' +
        '<g transform="translate(226 192)">' + d.P(0, 0, { c: '#fffaf0', k: 0, l: 1, w: 1, a: 'aponta', s: .9 }) + '</g>';
    },
    'ester': function () {
      var col = function (x) { return '<g transform="translate(' + x + ' 0)">' + '<g transform="translate(0 20)"><rect x="-9" y="16" width="18" height="108" fill="#f3e6c6" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-6 26 V122" stroke="#cbb68a" stroke-width="1.2"/><path d="M-2.4 26 V122" stroke="#cbb68a" stroke-width="1.2"/><path d="M1.2 26 V122" stroke="#cbb68a" stroke-width="1.2"/><path d="M4.8 26 V122" stroke="#cbb68a" stroke-width="1.2"/><path d="M8.4 26 V122" stroke="#cbb68a" stroke-width="1.2"/><path d="M-10 26 q-5 -3 0 -8 h20 q5 5 0 8Z" fill="#e3b23c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-12 18 V8 Q-21 10 -24 14 L-28 11 Q-27 1 -18 0 L-19 -6 L-13 0 H13 L19 -6 L18 0 Q27 1 28 11 L24 14 Q21 10 12 8 V18Z" fill="#e0c78e" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-20" cy="5" r="1.2" fill="#22303c"/><circle cx="20" cy="5" r="1.2" fill="#22303c"/><path d="M-9 120 Q-16 124 -17 132 H17 Q16 124 9 120Z" fill="#d8c08a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></g>' + '</g>'; };
      return '<rect width="320" height="200" fill="#ecdcb6"/><rect width="320" height="16" fill="#2f8f94"/><path d="M0 16 H320" stroke="#22303c" stroke-width="2"/>' + [8, 40, 72, 104, 136, 168, 200, 232, 264, 296].map(function (x) { return '<path d="M' + (x + 8) + ' 4 l5 4 -5 4 -5 -4Z" fill="#f2cf5b"/>'; }).join('') +
        '<rect y="150" width="320" height="50" fill="#c98f6a"/><path d="M0 150 H320" stroke="#22303c" stroke-width="2.4"/>' + col(24) + col(296) + '<g transform="translate(200 166)"><path d="M-40 -7 V-114 M40 -7 V-114" stroke="#22303c" stroke-width="5.5"/><path d="M-40 -7 V-114 M40 -7 V-114" stroke="#e3b23c" stroke-width="3"/><path d="M-46 -128 H46 V-112 H-46Z" fill="#8a2f3a" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-46 -120 H46" stroke="#f2cf5b" stroke-width="2.4"/><path d="M-44 -112 v5 M-36 -112 v5 M-28 -112 v5 M-20 -112 v5 M-12 -112 v5 M-4 -112 v5 M4 -112 v5 M12 -112 v5 M20 -112 v5 M28 -112 v5 M36 -112 v5 M44 -112 v5" stroke="#f2cf5b" stroke-width="2.2"/><path d="M-50 0 H50 V-7 H-50Z" fill="#e6d3a2" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-18 -7 V-74 Q0 -82 18 -74 V-7Z" fill="#e3b23c" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-13 -24 V-70 Q0 -76 13 -70 V-24Z" fill="#7a3a9a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-22 -7 V-40 H-16 V-7Z M22 -7 V-40 H16 V-7Z" fill="#c99a2e" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-24 -40 h9 M24 -40 h-9" stroke="#22303c" stroke-width="4.5" stroke-linecap="round"/></g>' +
        '<g transform="translate(200 158) scale(1.3)">' + d.P(0, 0, { c: '#6f2f8c', b: '#e3b23c', k: 1, h: '#241712', d: true, a: 'aponta', f: true }).slice(0, -8) + '<path d="M-6.5 -21 L-8.3 -11 M6.5 -21 L8.3 -11 M-2.6 -21 L-3.3 -11 M2.6 -21 L3.3 -11" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="#e3b23c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="#6f2f8c" stroke-width="1.2" fill="none"/><path d="M-11.5 -3.2 v2.4 M-8.2 -3.2 v2 M-1.6 -3.2 v2.6 M1.6 -3.2 v2.6 M8.2 -3.2 v2 M11.5 -3.2 v2.4" stroke="#e3b23c" stroke-width="1.5"/><path d="M-8.6 -45 L-6.6 -28 Q0 -25.5 6.6 -28 L8.6 -45 Q5 -40 2.5 -41 Q0 -39.5 -2.5 -41 Q-5 -40 -8.6 -45Z" fill="#241712" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-6 -37 q2 1.5 4 0 q2 1.5 4 0 q2 1.5 4 0 M-6 -33 q2 1.5 4 0 q2 1.5 4 0 q2 1.5 4 0" stroke="#6b5140" stroke-width="1" fill="none"/><path d="M-10.3 -52 L-12 -67 H12 L10.3 -52 Q0 -55.5 -10.3 -52Z" fill="#f2cf5b" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-7.3 -53.5 L-8.4 -66 M-3.7 -54.3 L-4.2 -66 M0 -54.5 V-66 M3.7 -54.3 L4.2 -66 M7.3 -53.5 L8.4 -66" stroke="#b5852a" stroke-width="1.3"/><path d="M-10.5 -52.5 Q0 -56 10.5 -52.5" stroke="#c94f4f" stroke-width="2.2" fill="none"/>' + '</g></g></g>' + '<g transform="translate(171 96) scale(0.8)"><g transform="rotate(-125)"><path d="M0 14 V-40" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M0 14 V-40" stroke="#f2cf5b" stroke-width="2.8" stroke-linecap="round"/><path d="M0 -40 q-7 -4 0 -13 q7 9 0 13Z" fill="#f2cf5b" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cy="-40" r="2.6" fill="#c8402f" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/></g></g>' +
        V(92, 197, 1.8, { c: '#8e44a8', b: '#f2cf5b', k: 1, h: 1, m: 1, v: '#f1dcec', a: 'aponta' }, '<path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="#f2cf5b" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="#8e44a8" stroke-width="1.2" fill="none"/><path d="M-11.5 -3.2 v2.4 M-8.2 -3.2 v2 M-1.6 -3.2 v2.6 M1.6 -3.2 v2.6 M8.2 -3.2 v2 M11.5 -3.2 v2.4" stroke="#f2cf5b" stroke-width="1.5"/><path d="M-10 -52 Q0 -59.5 10 -52 L10.5 -57 L6.5 -58.5 L5 -63 L2 -60 L0 -65 L-2 -60 L-5 -63 L-6.5 -58.5 L-10.5 -57Z" fill="#f2cf5b" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.3"/><circle cy="-58" r="1.5" fill="#c8402f"/><path d="M-5.5 -36.5 Q0 -31.5 5.5 -36.5" stroke="#f2cf5b" stroke-width="1.8" fill="none"/>');
    },
    'rute': function () {
      return d.ceu('sunset') + d.morros(104, '#c9b98a', '#b8a678') + '<rect y="116" width="320" height="84" fill="#dcc486"/>' + CV(134) + '<g transform="translate(30 184) scale(1.6)"><path d="M-9 12 L-3 0 L-9 -13 H9 L3 0 L9 12Z" fill="#dcb551" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-6 11 L-1.5 0 L-5 -12 M0 12 V-12 M6 11 L1.5 0 L5 -12" stroke="#a97f2c" stroke-width="1.2" fill="none"/><path d="M-10 -13 q-5 -7 1 -9 q4 4 2 9Z M-4 -14 q-4 -8 1 -10 q4 5 2 10Z M3 -14 q-2 -8 2 -10 q4 5 1 10Z M8 -13 q0 -8 4 -8 q3 5 -1 8Z" fill="#eccb66" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-4.5 0 H4.5" stroke="#8a5a32" stroke-width="3.4" stroke-linecap="round"/></g>' +
        V(118, 196, 1.85, { c: '#c9774a', b: '#7a3a24', m: 1, v: '#e9d8b4', k: 2, h: 1, a: 'segura' }, '<path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="#7a3a24" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="#f2cf5b" stroke-width="1.2" fill="none"/><path d="M-11.5 -3.2 v2.4 M-8.2 -3.2 v2 M-1.6 -3.2 v2.6 M1.6 -3.2 v2.6 M8.2 -3.2 v2 M11.5 -3.2 v2.4" stroke="#7a3a24" stroke-width="1.5"/><g transform="translate(0 -17) scale(0.8)"><path d="M-9 12 L-3 0 L-9 -13 H9 L3 0 L9 12Z" fill="#dcb551" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-6 11 L-1.5 0 L-5 -12 M0 12 V-12 M6 11 L1.5 0 L5 -12" stroke="#a97f2c" stroke-width="1.2" fill="none"/><path d="M-10 -13 q-5 -7 1 -9 q4 4 2 9Z M-4 -14 q-4 -8 1 -10 q4 5 2 10Z M3 -14 q-2 -8 2 -10 q4 5 1 10Z M8 -13 q0 -8 4 -8 q3 5 -1 8Z" fill="#eccb66" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-4.5 0 H4.5" stroke="#8a5a32" stroke-width="3.4" stroke-linecap="round"/></g><circle cx="-7" cy="-18" r="3.4" fill="#a06b45" stroke="#22303c" stroke-width="1.5"/><circle cx="7" cy="-18" r="3.4" fill="#a06b45" stroke="#22303c" stroke-width="1.5"/>') +
        V(236, 190, 1.6, { c: '#5a7a4a', b: '#c9a46a', k: 1, h: 1, d: true, u: '#efe3c8', a: 'aponta', f: true }, '<path d="M-6.5 -21 L-8.3 -11 M6.5 -21 L8.3 -11 M-2.6 -21 L-3.3 -11 M2.6 -21 L3.3 -11" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="#33502a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="#f2cf5b" stroke-width="1.2" fill="none"/><path d="M-11.5 -3.2 v2.4 M-8.2 -3.2 v2 M-1.6 -3.2 v2.6 M1.6 -3.2 v2.6 M8.2 -3.2 v2 M11.5 -3.2 v2.4" stroke="#33502a" stroke-width="1.5"/><path d="M-9 -37.5 Q0 -30.5 9 -37.5 L10.5 -31.5 Q0 -23.5 -10.5 -31.5Z" fill="#e8dcc0" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.2"/><path d="M-9.6 -34.5 Q0 -27.2 9.6 -34.5" stroke="#33502a" stroke-width="1.5" fill="none"/>');
    },
    'neemias': function () {
      return d.ceu('day') + d.sol(284, 28, 12) + d.morros(100, '#c9b98a', '#b8a678') + MU(-4, 158, 196, 66, '#e2d3ae', true) + MU(192, 158, 134, 34, '#e2d3ae') + '<rect y="158" width="320" height="42" fill="#c9b27a"/>' +
        '<g transform="translate(132 158) scale(1.4)"><path d="M-15 0 V-32 a15 15 0 0 1 30 0 V0Z" fill="#cdb98c" stroke="#22303c" stroke-width="2"/><path d="M-12 0 V-32 a12 12 0 0 1 24 0 V0Z" fill="#9a6536" stroke="#22303c" stroke-width="1.8"/><path d="M0 -43 V0 M-6 -41 V0 M6 -41 V0" stroke="#5e3c1e" stroke-width="1.4"/><path d="M-12 -28 H12 M-12 -10 H12" stroke="#6b7680" stroke-width="2.6"/></g>' +
        V(62, 196, 1.8, { c: '#2f6f6a', b: '#d9b13b', k: 1, h: 1, d: true, u: '#efe3c8', a: 'aponta' }, '<path d="M-6.5 -21 L-8.3 -11 M6.5 -21 L8.3 -11 M-2.6 -21 L-3.3 -11 M2.6 -21 L3.3 -11" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="#1d4a46" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="#f2cf5b" stroke-width="1.2" fill="none"/><path d="M-11.5 -3.2 v2.4 M-8.2 -3.2 v2 M-1.6 -3.2 v2.6 M1.6 -3.2 v2.6 M8.2 -3.2 v2 M11.5 -3.2 v2.4" stroke="#1d4a46" stroke-width="1.5"/>') +
        V(238, 196, 1.65, { c: '#a8623c', b: '#5e3b1d', k: 2, h: 1, d: true, u: '#e8dcc0', a: 'segura' }, '<path d="M-6.5 -21 L-8.3 -11 M6.5 -21 L8.3 -11 M-2.6 -21 L-3.3 -11 M2.6 -21 L3.3 -11" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="#5e3b1d" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="#f4e6bf" stroke-width="1.2" fill="none"/><path d="M-11.5 -3.2 v2.4 M-8.2 -3.2 v2 M-1.6 -3.2 v2.6 M1.6 -3.2 v2.6 M8.2 -3.2 v2 M11.5 -3.2 v2.4" stroke="#5e3b1d" stroke-width="1.5"/><path d="M-13 -31 H13 V-17 H-13Z" fill="#e2d3ae" stroke="#22303c" stroke-width="1.8"/><path d="M-10 -27 h8 M2 -22 h7" stroke="#c9b68a" stroke-width="1.5"/><circle cx="-12" cy="-22" r="3.4" fill="#a06b45" stroke="#22303c" stroke-width="1.4"/><circle cx="12" cy="-22" r="3.4" fill="#a06b45" stroke="#22303c" stroke-width="1.4"/>');
    },
    'jonas': function () { return d.ceu('storm') + '<rect y="96" width="320" height="104" fill="#2c5f8f"/><path d="M-20 104 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#9cc3e0" stroke-width="3"/>' +
      '<rect y="150" width="320" height="50" fill="#24527e"/><g transform="translate(138 146) scale(.98)" stroke="#22303c" stroke-width="3" stroke-linejoin="round"><path d="M-120 0 L-150 -34 L-146 0 L-150 34Z M-10 -44 Q10 -70 30 -46Z" fill="#4f6f80"/><path d="M-124 0 C-100 -50 40 -64 96 -18 Q110 -6 112 0 Q110 6 96 18 C40 64 -100 50 -124 0Z" fill="#5f8496"/><path d="M-104 12 C-60 40 40 44 90 20 Q50 34 -20 36 Q-80 30 -104 12Z" fill="#c7d6de" stroke="none"/><path d="M0 26 Q14 46 30 28Z" fill="#4f6f80"/><path d="M114 -10 Q92 -16 66 -6 Q60 4 70 14 Q92 20 108 12 Q96 2 114 -10Z" fill="#7a2f2a"/><path d="M42 -30 Q52 0 42 26 M-70 -22 q8 8 0 16 M-46 -26 q8 8 0 16 M-22 -28 q8 8 0 16 M2 -28 q8 8 0 16" fill="none" stroke="#46677a" stroke-width="2"/><circle cx="68" cy="-22" r="6.500" fill="#fff" stroke-width="2"/><circle cx="69.500" cy="-22" r="2.600" fill="#22303c" stroke-width="1"/></g>' +
      '<g transform="translate(276 150) rotate(-18)">' + d.P(0, 0, { c: '#6c8fb3', b: '#5a3a1a', d: true, h: 1, k: 1, a: 'cima', s: 1.25 }) + '</g><path d="M30 20 l-10 20 h9 l-8 20 M250 14 l-10 18 h9 l-8 18" stroke="#ffe08a" stroke-width="3.400" fill="none"/>'; },
    'aventura': function () { return d.ceu('day') + d.sol(272, 40, 18) + d.morros(112, '#a9d692', '#86bb6c') + d.chao(150, '#e7c27a') + d.casa(30, 166, 54, 44) + d.palmeira(262, 176, 1) + d.estrela(160, 34, 13) + '<path d="M60 200 Q150 150 200 172 T320 160" fill="none" stroke="#f3e2b4" stroke-width="16" stroke-linecap="round"/>' + d.P(150, 188, { c: '#e8503a' }) + d.P(196, 184, { c: '#4f7a9a', b: 1 }); },
    'tabuleiro': function () { var s = fundo('#7cc36b', '#9fd88a'), cores = ['#fffaf0', '#e8f4ff', '#c9f0b8', '#ffd9cf', '#fff1a8']; for (var i = 0; i < 6; i++) for (var j = 0; j < 3; j++) s += R(40 + i * 40, 40 + j * 40, 34, 34, cores[(i + j * 2) % 5], 7); return s + R(200, 120, 56, 56, '#fff', 12, ' transform="rotate(-12 228 148)"') + C(214, 136, 5, '#22303c') + C(240, 160, 5, '#22303c') + C(118, 70, 12, '#e8503a') + C(158, 110, 12, '#3aa6dd'); },
    'quiz': function () { return fundo('#3aa6dd', '#6cc1ef') + C(160, 100, 62, '#fff') + TX(160, 132, '?', 96, '#3aa6dd') + estrelinha(60, 50, 14) + estrelinha(262, 150, 18); },
    'quem': function () { return fundo('#8b5aa8', '#a97cc4') + d.P(160, 192, { c: '#f4c66a', b: 1, s: 1.5 }) + C(160, 48, 30, '#fff') + TX(160, 64, '?', 46, '#8b5aa8'); },
    'versiculo': function () { return fundo('#f4c66a', '#ffe09a') + d.rolo(160, 150, 2.2) + R(90, 60, 140, 22, '#fff', 8) + R(90, 92, 60, 22, '#fff', 8) + R(158, 92, 72, 22, '#ffc83a', 8); },
    'livros': function () { var s = fundo('#e8f4ff', '#bfe0f7'), c = ['#3aa6dd', '#e8503a', '#7cc36b', '#ffc83a', '#8b5aa8', '#f08a3a', '#3aa6dd', '#c94f7c']; for (var i = 0; i < 8; i++) s += R(56 + i * 27, 50 + (i % 3) * 10, 22, 120 - (i % 3) * 10, c[i], 4); return s + R(40, 170, 240, 12, '#a66a3a', 4); },
    'baloes': function () { var s = d.ceu('day') + d.nuvem(60, 50, .8) + d.nuvem(250, 40, .7), c = ['#e8503a', '#ffc83a', '#3aa6dd', '#7cc36b', '#8b5aa8']; for (var i = 0; i < 5; i++) { var x = 80 + i * 40, y = 70 + (i % 2) * 18; s += '<path d="M' + x + ' ' + (y + 26) + ' Q' + (x - 6) + ' ' + (y + 60) + ' 160 170" fill="none" stroke="#22303c" stroke-width="2"/><ellipse cx="' + x + '" cy="' + y + '" rx="19" ry="24" fill="' + c[i] + '" stroke="#22303c" stroke-width="3"/>'; } return s + d.chao(170, '#9fd08a'); },
    'vf': function () { return fundo('#ffe9c2', '#ffd58a') + R(54, 40, 96, 120, '#7cc36b', 16) + R(170, 40, 96, 120, '#e8503a', 16) + '<path d="M78 100l18 18 32-36" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M196 74l44 52M240 74l-44 52" stroke="#fff" stroke-width="12" stroke-linecap="round"/>'; },
    'pares': function () { return fundo('#fff3c4', '#ffe48a') + d.P(78, 180, { c: '#4f7a9a', b: 1, s: 1.35 }) + d.barco(236, 150, 1) + '<path d="M104 110 C150 60 180 150 212 110" fill="none" stroke="#e8503a" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round"/>' + C(104, 110, 8, '#ffc83a') + C(212, 110, 8, '#ffc83a'); },
    'quebra': function () { return d.ceu('day') + d.morros(110, '#a9d692', '#86bb6c') + d.arcoiris(160, 150, 90) + d.barco(160, 150, 1.2) + '<path d="M106 0v200M213 0v200M0 66h320M0 133h320" stroke="#fff" stroke-width="5" stroke-dasharray="40 10"/>' + R(220, 140, 64, 52, '#ffc83a', 8, ' transform="rotate(10 252 166)"'); },
    'cruzadinha': function () { var s = fundo('#e8f4ff', '#bfe0f7'), l = 'AMOR'; for (var i = 0; i < 4; i++) s += R(100 + i * 32, 70, 30, 30, '#fff', 4) + TX(115 + i * 32, 94, l[i], 22); var v = 'FE'; for (var k = 0; k < 2; k++) s += R(164, 102 + k * 32, 30, 30, '#fff', 4) + TX(179, 126 + k * 32, v[k], 22); return s + R(100, 38, 30, 30, '#ffc83a', 4); },
    'memoria': function () { var s = fundo('#ffc83a', '#ffe08a'); for (var i = 0; i < 4; i++) s += R(42 + i * 62, 50, 52, 100, i === 1 ? '#fff' : '#3aa6dd', 10, i === 2 ? ' transform="rotate(6 ' + (68 + i * 62) + ' 100)"' : ''); return s + estrelinha(130, 100, 22) + estrelinha(68, 100, 10, '#fff') + estrelinha(254, 100, 10, '#fff'); },
    'caca': function () { var s = fundo('#fffaf0', '#f3e6c8'), L = 'JESUSAPAZLUZFEDEUSVIDA'; for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++) s += TX(60 + i * 36, 56 + j * 34, L[(i + j * 5) % L.length], 26); return s + R(42, 32, 180, 32, 'none', 16, ' style="fill:#ffc83a;fill-opacity:.35"') + C(236, 132, 30, '#fff') + '<path d="M258 154l30 30" stroke="#22303c" stroke-width="12" stroke-linecap="round"/>'; },
    'ordem': function () { return fundo('#e7f6df', '#c9eab8') + '<path d="M30 130h260" stroke="#22303c" stroke-width="6" stroke-linecap="round"/>' + C(70, 130, 20, '#e8503a') + TX(70, 138, '1', 22, '#fff') + C(160, 130, 20, '#ffc83a') + TX(160, 138, '2', 22) + C(250, 130, 20, '#3aa6dd') + TX(250, 138, '3', 22, '#fff') + d.arvore(70, 100, .7) + d.barco(160, 98, .6) + d.estrela(250, 76, 14); },
    'colorir': function () { return fundo('#fff', '#ffe9c2') + '<path d="M160 30a74 74 0 1 0 0 148c12 0 16-8 13-16-4-11 3-20 14-20h24a26 26 0 0 0 26-26C237 70 204 30 160 30z" fill="#fff" stroke="#22303c" stroke-width="4"/>' + C(118, 80, 13, '#e8503a') + C(160, 62, 13, '#ffc83a') + C(202, 82, 13, '#3aa6dd') + C(112, 124, 13, '#7cc36b') + '<path d="M246 168l40-60" stroke="#a66a3a" stroke-width="12" stroke-linecap="round"/><path d="M240 178l8-12" stroke="#8b5aa8" stroke-width="14" stroke-linecap="round"/>'; },
    'montar': function () { return fundo('#3aa6dd', '#6cc1ef') + R(40, 50, 100, 34, '#fff', 12) + R(150, 50, 130, 34, '#ffc83a', 12) + R(70, 100, 120, 34, '#fff', 12) + R(120, 150, 110, 34, '#7cc36b', 12, ' transform="rotate(-6 175 167)"'); },
    'labirinto': function () { return fundo('#fff3a0', '#ffe060') + '<path d="M40 30h240v140H40zM80 30v100h60M200 170v-90h-60v40M240 30v60h40M120 70h40" fill="none" stroke="#22303c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' + d.ovelha(60, 62, .5) + d.casa(244, 160, 36, 30); },
    'relampago': function () { return fundo('#22303c', '#3b4f63') + '<path d="M180 16 L104 112 H152 L136 186 L220 80 H170Z" fill="#ffc83a" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>' + C(64, 60, 26, '#fff') + '<path d="M64 60V44M64 60l12 8" stroke="#22303c" stroke-width="4" stroke-linecap="round"/>'; },
    'leituras': function () { return fundo('#f3e6c8', '#e7d2a2') + '<path d="M40 60 Q100 44 160 70 Q220 44 280 60 V170 Q220 154 160 180 Q100 154 40 170Z" fill="#fff" stroke="#22303c" stroke-width="4" stroke-linejoin="round"/><path d="M160 70V180" stroke="#22303c" stroke-width="3"/><path d="M62 86h70M62 104h60M62 122h70M188 86h70M188 104h56M188 122h66" stroke="#9fc7e0" stroke-width="5" stroke-linecap="round"/>' + d.fogo(272, 44, .6); },
    'sete-dias': function () { return d.ceu('day') + '<rect width="106" height="200" fill="#1b2340"/><circle cx="53" cy="80" r="26" fill="#fff8dc" stroke="#ffc83a" stroke-width="5"/>' + d.mar(150, '#3a9bd8') + d.arvore(180, 150, .9, true) + d.pomba(250, 60, .7) + d.peixe(240, 178, 1, '#f08a3a') + TX(53, 160, '1–7', 34, '#fff'); },
    'detetive': function () { return fundo('#3b3170', '#4b3f8a') + R(60, 46, 130, 110, '#f3e6c8', 10) + R(78, 70, 80, 10, '#c9b48a', 5) + R(78, 92, 96, 10, '#c9b48a', 5) + R(78, 114, 60, 10, '#c9b48a', 5) + '<circle cx="210" cy="118" r="36" fill="#bfe6ff" fill-opacity=".8" stroke="#22303c" stroke-width="8"/><path d="M236 144 L272 180" stroke="#22303c" stroke-width="14" stroke-linecap="round"/>' + TX(210, 132, '?', 40, '#3b3170'); },
    'apostolos': function () {
      var g = ''; for (var i = 0; i < 12; i++) g += '<g transform="translate(' + (22 + i * 25 + (i > 5 ? 10 : 0)) + ' ' + (184 - (i % 2) * 8) + ')">' + d.P(0, 0, { c: ['#5a7a9a', '#a0784a', '#c94f4f', '#3a6aa0', '#7a9a5a', '#c9a24a', '#6a5a8a', '#8a6a4a', '#4f8a7a', '#b06a4a', '#7a7a7a', '#5e4a3c'][i], k: i % 4, h: i % 4, d: i % 3 !== 0, s: .62 }) + '</g>';
      return d.ceu('dawn') + d.mar(96, '#3a8ac0') + d.barco(80, 112, .8) + d.morros(118, '#9fcf7a', '#7cb85f') + d.chao(140, '#8fc46a') + d.J(160, 128, { a: 'abertos', s: .8 }) + g;
    },
    'milagres': function () {
      var t = ''; [70, 104, 138, 182, 216, 250].forEach(function (x) { t += '<g transform="translate(' + x + ' 182)"><path d="M-13 0 Q-17 -22 -11 -36 H11 Q17 -22 13 0Z" fill="#cfc4ae" stroke="#22303c" stroke-width="3"/><path d="M-11 -36 H11 V-41 H-11Z" fill="#8a2a4a" stroke="#22303c" stroke-width="2.5"/></g>'; });
      return '<rect width="320" height="200" fill="#efe1c2"/><rect y="170" width="320" height="30" fill="#c9a46a"/>' + t + d.J(160, 140, { a: 'abertos', s: 1 }) + estrelinha(110, 50, 9) + estrelinha(214, 40, 7) + estrelinha(240, 76, 5);
    },
    'ensinamentos': function () {
      return d.ceu('day') + d.chao(150, '#c9b27a') + '<path d="M150 150 Q210 128 270 150 L280 172 H140Z" fill="#9a8a70" stroke="#22303c" stroke-width="3"/>' + d.casa(176, 136, 70, 46, '#e7d2a0') +
        d.ovelha(84, 190, 1) + d.J(56, 196, { a: 'aponta', s: .9 }) + '<g transform="translate(120 70)"><circle r="26" fill="#fff" stroke="#22303c" stroke-width="3"/>' + TX(0, 11, '?', 34, '#e39a3b') + '</g>';
    },
    'trilhas': function () {
      var k = 'stroke="#22303c" stroke-width="3"';
      var pts = [[46, 150, '🎄'], [112, 104, '✝️'], [178, 140, '🌍'], [244, 96, '⭐']];
      return fundo('#e6f3d8', '#cfe8b6') + d.morros(130, '#b5dc94', '#9fcf7a') +
        '<path d="M20 172 C60 172 30 150 46 150 S90 104 112 104 S150 140 178 140 S220 96 244 96 S290 70 300 60" fill="none" stroke="#c9a46a" stroke-width="12" stroke-linecap="round"/>' +
        '<path d="M20 172 C60 172 30 150 46 150 S90 104 112 104 S150 140 178 140 S220 96 244 96 S290 70 300 60" fill="none" stroke="#fbf3dc" stroke-width="3" stroke-dasharray="7 9" stroke-linecap="round"/>' +
        pts.map(function (p, i) { return C(p[0], p[1], 18, i < 2 ? '#ffc83a' : '#fffaf0') + '<text x="' + p[0] + '" y="' + (p[1] + 6) + '" text-anchor="middle" font-size="17">' + p[2] + '</text>'; }).join('') +
        '<g transform="translate(296 56)"><path d="M0 0 V-30" ' + k + '/><path d="M0 -30 L20 -24 L0 -17Z" fill="#cf3f2b" ' + k + ' stroke-linejoin="round"/></g>';
    },
    'memoria-versiculos': function () {
      return fundo('#f3e3bd', '#ead29c') + '<path d="M44 46 Q102 32 160 46 Q218 32 276 46 V164 Q218 150 160 164 Q102 150 44 164Z" fill="#fffaf0" stroke="#22303c" stroke-width="4"/><path d="M160 46 V164" stroke="#22303c" stroke-width="3"/>' +
        [70, 88, 106, 124].map(function (y) { return '<path d="M62 ' + y + ' H144 M176 ' + y + ' H258" stroke="#c9b27a" stroke-width="5" stroke-linecap="round"/>'; }).join('') +
        '<path d="M144 88 C150 98 170 98 176 106" fill="none" stroke="#cf3f2b" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>' +
        '<g transform="translate(262 150)">' + C(0, 0, 22, '#ffc83a') + '<path d="M0 10 C-14 0 -14 -12 -6 -13 C-2 -13 0 -10 0 -8 C0 -10 2 -13 6 -13 C14 -12 14 0 0 10Z" fill="#cf3f2b" stroke="#22303c" stroke-width="2.5"/></g>';
    },
    'simbolos': function () {
      return fundo('#dff0fa', '#c4e2f4') + d.arcoiris(160, 176, 120) + d.pomba(96, 66, 1.1) +
        R(34, 120, 70, 52, '#fffaf0', 12) + TX(69, 156, '🐑', 30) + R(125, 120, 70, 52, '#fffaf0', 12) + TX(160, 156, '🍞', 30) + R(216, 120, 70, 52, '#fffaf0', 12) + TX(251, 156, '🍇', 30) +
        '<path d="M104 146 H125 M195 146 H216" stroke="#22303c" stroke-width="3" stroke-dasharray="4 4"/>';
    },
    'at-nt': function () {
      return fundo('#3a6aa0', '#5a8ac0') + R(26, 40, 126, 120, '#eaf5fc', 14) + R(168, 40, 126, 120, '#fdeceb', 14) + TX(89, 116, 'AT', 46, '#3a6aa0') + TX(231, 116, 'NT', 46, '#c94f4f') +
        '<g transform="translate(160 100) rotate(-8)">' + R(-28, -36, 56, 72, '#fffaf0', 8) + TX(0, 14, '?', 40, '#e39a3b') + '</g>';
    },
    'referencias': function () {
      return fundo('#2f9a8a', '#4fb8a8') + '<path d="M40 50 Q100 34 160 50 Q220 34 280 50 V170 Q220 154 160 170 Q100 154 40 170Z" fill="#fffaf0" stroke="#22303c" stroke-width="4"/><path d="M160 50 V170" stroke="#22303c" stroke-width="3"/>' +
        [72, 88, 104, 120, 136].map(function (y) { return '<path d="M58 ' + y + ' H140 M180 ' + y + ' H262" stroke="#c9b48a" stroke-width="4" stroke-linecap="round"/>'; }).join('') +
        '<g transform="translate(232 128)"><circle r="26" fill="#bfe6ff" fill-opacity=".55" stroke="#22303c" stroke-width="6"/><path d="M18 18 L38 38" stroke="#22303c" stroke-width="9" stroke-linecap="round"/></g>' + TX(100, 30, '3:16', 22, '#fff');
    },
    'eden': function () {
      return d.ceu('day') + d.sol(282, 36, 14) + d.morros(104, '#a9d692', '#86bb6c') + d.chao(126, '#8cc56b') +
        '<path d="M140 126 C160 140 130 160 160 172 C190 184 180 196 200 200 L236 200 C212 190 226 176 196 164 C168 154 190 138 164 126Z" fill="#4aa3d8" stroke="#22303c" stroke-width="2.4"/>' +
        d.arvore(70, 150, 1.5, '#e8503a') + d.palmeira(270, 150, .9) + d.leao(250, 188, .75, true) + d.girafa(214, 150, .8) + d.pomba(120, 56, .6) + d.ovelha(96, 186, .9) +
        '<circle cx="182" cy="96" r="26" fill="#bfe6ff" fill-opacity=".45" stroke="#22303c" stroke-width="6"/><path d="M200 114 L224 138" stroke="#22303c" stroke-width="10" stroke-linecap="round"/>';
    },
    'jerusalem': function () {
      return d.ceu('day') + d.morros(100, '#c9b98a', '#b5a47a') + d.muralha(0, 136, 320, 56) +
        '<g transform="translate(250 136)"><rect x="-26" y="-70" width="52" height="70" fill="#d9b77a" stroke="#22303c" stroke-width="2.4"/><path d="M-14 0 V-34 a14 14 0 0 1 28 0 V0Z" fill="#5a3e26"/></g>' +
        d.chao(136, '#d9c08a') + d.palmeira(30, 152, .9) + d.J(138, 176, { a: 'abertos', s: .7 }) + '<g transform="translate(140 190)">' + d.jumento(0, 0, 1) + '</g>' +
        '<path d="M70 192 q8 -8 22 -6 q14 -3 22 6 q-8 6 -22 4 q-14 4 -22 -4Z" fill="#c94f4f" stroke="#22303c" stroke-width="2"/>' +
        '<circle cx="236" cy="168" r="22" fill="#bfe6ff" fill-opacity=".45" stroke="#22303c" stroke-width="6"/><path d="M252 184 L272 200" stroke="#22303c" stroke-width="9" stroke-linecap="round"/>';
    },
    'completar': function () {
      return fundo('#e4f2fb', '#cde6f6') + R(30, 26, 180, 122, '#7fc4e8', 10) + '<g transform="translate(30 26) scale(.5625 .61)">' + d.mar(110, '#2c5f8f') + '</g>' +
        d.barco(80, 112, .75) + '<circle cx="164" cy="96" r="28" fill="#fffaf0" stroke="#22303c" stroke-width="3" stroke-dasharray="8 6"/>' + TX(164, 108, '?', 34) +
        R(226, 60, 76, 76, '#fffaf0', 12) + '<g transform="translate(264 104) scale(.5)">' + d.baleia(0, 0, 1) + '</g>' +
        '<path d="M222 100 C206 100 200 96 194 96" fill="none" stroke="#e8503a" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/>' + estrelinha(46, 172, 11) + estrelinha(286, 172, 9);
    },
    'arqueologo': function () {
      return '<rect width="320" height="200" fill="#e3cfa4"/>' + '<rect y="0" width="320" height="60" fill="#c9a77a"/><path d="M0 60 H320" stroke="#22303c" stroke-width="3"/>' +
        '<path d="M70 80 L230 76 L234 150 L66 154Z" fill="#e8e2d6" stroke="#22303c" stroke-width="3"/>' +
        ['TIVS PILATVS', 'ECTVS IVDAE'].map(function (t, i) { return '<text x="150" y="' + (110 + i * 22) + '" text-anchor="middle" font-family="Georgia, serif" font-size="17" letter-spacing="1" fill="#7a6a55">' + t + '</text>'; }).join('') +
        [[12, 70, 40, 24], [240, 150, 70, 40], [10, 160, 80, 40], [250, 70, 60, 34]].map(function (r) { return '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="6" fill="#9a7a54"/>'; }).join('') +
        '<g transform="translate(268 132) rotate(-35)"><rect x="-3" y="-34" width="6" height="34" fill="#8a5a33" stroke="#22303c" stroke-width="2"/><rect x="-8" y="-46" width="16" height="14" rx="3" fill="#e8dcc6" stroke="#22303c" stroke-width="2"/></g>' +
        R(16, 14, 160, 32, '#fffaf0', 16) + TX(96, 37, '✔ ' + BD.T('Achado real'), 14, '#2f7a3a');
    },
    'misterioso': function () {
      return fundo('#3b3170', '#4b3f8a') + '<g style="filter: brightness(0)" opacity=".85">' + d.P(110, 186, { c: '#888', k: 1, h: 3, d: true, a: 'cajado', s: 1.5 }) + '</g>' +
        TX(110, 84, '?', 40, '#ffc83a') + R(178, 36, 124, 128, '#f3e6c8', 12) +
        [0, 1, 2].map(function (i) { return C(198, 66 + i * 34, 9, i < 2 ? '#ffc83a' : '#fffaf0') + '<path d="M214 ' + (66 + i * 34) + ' h' + (70 - i * 16) + '" stroke="#7a6a55" stroke-width="5" stroke-linecap="round"/>'; }).join('');
    },
    'sudoku': function () {
      var K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      var ic = [
        '<path d="M6 20 Q16 8 28 16 L36 9 V31 L28 24 Q16 32 6 20Z" fill="#5aa9e6" ' + K + '/>',
        '<path d="M20 4 L24.4 14.4 L35.6 15.2 L27 22.4 L29.8 33.6 L20 27.4 L10.2 33.6 L13 22.4 L4.4 15.2 L15.6 14.4Z" fill="#ffd54a" ' + K + '/>',
        '<path d="M5 26 Q4 12 20 11 Q36 12 35 26 Q35 31 30 31 H10 Q5 31 5 26Z" fill="#e3a857" ' + K + '/>',
        '<path d="M6 24 Q12 14 22 18 L30 12 Q34 11 35 14 L31 17 Q32 28 20 30 Q10 31 6 24Z" fill="#fff" ' + K + '/>'];
      var g = [[0, 1, 2, 3], [2, 3, 0, 1], [1, -1, 3, 0], [3, 0, -1, 2]], t = '';
      for (var r = 0; r < 4; r++) for (var k = 0; k < 4; k++) {
        t += '<rect x="' + (90 + k * 36) + '" y="' + (28 + r * 36) + '" width="36" height="36" fill="' + ((Math.floor(r / 2) + Math.floor(k / 2)) % 2 ? '#fff3d6' : '#fffaf0') + '" stroke="#c9b08a" stroke-width="1.5"/>';
        if (g[r][k] >= 0) t += '<g transform="translate(' + (92 + k * 36) + ' ' + (30 + r * 36) + ') scale(.8)">' + ic[g[r][k]] + '</g>';
      }
      return fundo('#3aa6dd', '#6cc1ef') + t + '<rect x="90" y="28" width="144" height="144" fill="none" stroke="#22303c" stroke-width="4"/><path d="M162 28 V172 M90 100 H234" stroke="#22303c" stroke-width="3"/>' +
        '<rect x="162" y="100" width="36" height="36" fill="none" stroke="#ffc83a" stroke-width="5"/>';
    },
    'domino': function () {
      var peca = function (x, y, rot, a, b) {
        var p = function (cx, n) { var pos = { 1: [[0, 0]], 2: [[-8, -8], [8, 8]], 3: [[-8, -8], [0, 0], [8, 8]], 5: [[-8, -8], [8, -8], [0, 0], [-8, 8], [8, 8]], 6: [[-8, -9], [8, -9], [-8, 0], [8, 0], [-8, 9], [8, 9]] }[n]; return pos.map(function (q) { return C(cx + q[0], q[1], 4, '#22303c'); }).join(''); };
        return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><rect x="-56" y="-28" width="112" height="56" rx="10" fill="#fffaf0" stroke="#22303c" stroke-width="3.5"/><path d="M0 -20 V20" stroke="#22303c" stroke-width="2.4"/>' + p(-28, a) + p(28, b) + '</g>';
      };
      return fundo('#2f7a3a', '#3f9a4a') + peca(86, 70, -8, 2, 5) + peca(180, 98, 6, 5, 3) + peca(140, 150, -3, 3, 6) + '<circle cx="272" cy="52" r="20" fill="#ffc83a" stroke="#22303c" stroke-width="3"/>' + TX(272, 61, '?', 26, '#22303c');
    },
    'pontos': function () {
      var P = [[110, 156], [110, 66], [140, 100], [170, 46], [200, 100], [230, 66], [230, 156]];
      return fundo('#ffd54a', '#ffe48a') + R(40, 20, 240, 166, '#fffaf0', 18) +
        '<path d="M' + P.slice(0, 5).map(function (p) { return p.join(' '); }).join(' L') + '" fill="none" stroke="#22303c" stroke-width="4" stroke-linejoin="round"/>' +
        P.map(function (p, i) { return C(p[0], p[1], 7, i < 5 ? '#22303c' : '#e8503a') + TX(p[0] + (i === 0 || i === 6 ? 0 : 0), p[1] + (p[1] > 120 ? 24 : -12), String(i + 1), 16, '#22303c'); }).join('') +
        '<g transform="translate(252 150) rotate(30)"><rect x="-6" y="-48" width="12" height="44" fill="#ffc83a" stroke="#22303c" stroke-width="3"/><path d="M-6 -4 L0 8 L6 -4Z" fill="#e3a857" stroke="#22303c" stroke-width="3"/></g>';
    },
    'escape': function () {
      return fundo('#5e4a3c', '#7a5e4a') + '<rect x="110" y="30" width="100" height="160" rx="6" fill="#7a4a24" stroke="#22303c" stroke-width="4"/><path d="M136 36 V186 M160 36 V186 M184 36 V186" stroke="#5e3a1e" stroke-width="3"/>' +
        '<path d="M146 96 V80 Q160 62 174 80 V96" fill="none" stroke="#22303c" stroke-width="6"/><rect x="136" y="94" width="48" height="40" rx="6" fill="#ffc83a" stroke="#22303c" stroke-width="4"/>' +
        TX(160, 122, '5 3 7', 15, '#22303c') + d.rolo(60, 160, 1.2) + '<g transform="translate(262 168)"><path d="M-9 -44 H9 L6 -36 Q20 -26 20 -12 Q20 0 0 0 Q-20 0 -20 -12 Q-20 -26 -6 -36Z" fill="#c9774a" stroke="#22303c" stroke-width="3"/></g>';
    },
    'instrumento': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
      return fundo('#2a2350', '#3b3170') + '<path d="M100 176 Q86 110 108 40 Q118 24 132 34 L140 46" fill="none" stroke="#8a5a33" stroke-width="12" stroke-linecap="round"/><path d="M200 176 Q216 110 194 40 Q184 24 170 34 L162 46" fill="none" stroke="#8a5a33" stroke-width="12" stroke-linecap="round"/>' +
        '<path d="M126 46 H176" stroke="#6b4426" stroke-width="10" stroke-linecap="round"/><path d="M90 150 Q150 196 210 150 L206 182 Q150 200 94 182Z" fill="#a0703f" ' + k + '/>' +
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var x = 118 + i * 7.3; return '<path d="M' + x.toFixed(1) + ' 50 L' + (x + (i - 4.5) * 1.2).toFixed(1) + ' 168" stroke="#f2cf5b" stroke-width="1.8"/>'; }).join('') +
        '<text x="254" y="78" font-size="40" fill="#ffc83a">♪</text><text x="40" y="120" font-size="34" fill="#7cc6f2">♫</text><text x="246" y="150" font-size="30" fill="#ff9ab0">♩</text>';
    },
    'melodias': function () {
      var k = 'stroke="#22303c" stroke-width="2.4"';
      return fundo('#2a2350', '#3b3170') + '<rect x="30" y="112" width="260" height="70" rx="8" fill="#3b3150" ' + k + '/>' +
        [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<rect x="' + (38 + i * 31.5) + '" y="118" width="29" height="58" rx="4" fill="' + (i === 4 ? '#ffe7a0' : '#fffaf0') + '" ' + k + '/>'; }).join('') +
        '<path d="M50 70 Q90 30 130 64 T210 54 T290 70" fill="none" stroke="#ffc83a" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>' +
        [[60, 62], [110, 46], [160, 62], [210, 50], [262, 64]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="7" fill="#ffc83a" ' + k + '/><path d="M' + (p[0] + 8) + ' ' + p[1] + ' V' + (p[1] - 30) + '" ' + k + '/>'; }).join('');
    },
    'instrumentos': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
      return fundo('#fff3c4', '#ffe1a8') + '<path d="M30 120 Q80 136 140 104 Q176 80 186 46 L202 54 Q194 96 154 124 Q96 160 28 140Z" fill="#e8d2a6" ' + k + '/>' +
        '<ellipse cx="240" cy="150" rx="56" ry="17" fill="#a0703f" ' + k + '/><ellipse cx="240" cy="136" rx="56" ry="17" fill="#f3e3c3" ' + k + '/>' +
        '<path d="M222 40 H254 L268 22 V86 L254 68 H222Z" fill="#fffaf0" ' + k + '/>' + [0, 1].map(function (i) { return '<path d="M' + (278 + i * 14) + ' ' + (36 - i * 8) + ' q' + (10 + i * 4) + ' ' + (18 + i * 8) + ' 0 ' + (36 + i * 16) + '" fill="none" stroke="#e8503a" stroke-width="5" stroke-linecap="round"/>'; }).join('') +
        '<text x="90" y="186" font-size="34" fill="#22303c">?</text>';
    },
    'memoria-musical': function () {
      return fundo('#2a2350', '#3b3170') + [['#3aa6dd', 40, 26], ['#2fbf4a', 166, 26], ['#e8503a', 40, 108], ['#ffc83a', 166, 108]].map(function (p, i) {
        return '<rect x="' + p[1] + '" y="' + p[2] + '" width="114" height="70" rx="16" fill="' + p[0] + '" stroke="#22303c" stroke-width="3"' + (i === 3 ? ' style="filter:drop-shadow(0 0 10px #ffc83a)"' : ' opacity=".8"') + '/>';
      }).join('') + TX(97, 72, '♪', 36, '#fff') + TX(223, 72, '♫', 36, '#fff') + TX(97, 154, '♩', 36, '#fff') + TX(223, 154, '♬', 36, '#22303c');
    },
    'templo': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
      return d.ceu('day') + d.sol(40, 36, 14) + d.morros(160, '#c9d6a0', '#a8c27e') + '<path d="M0 180 Q160 166 320 180 V200 H0Z" fill="#d9c08a" ' + k + '/>' +
        R(70, 112, 180, 60, '#f1e6cc', 0) + '<rect x="70" y="112" width="180" height="60" fill="none" ' + k + '/>' + '<rect x="90" y="80" width="140" height="34" fill="#f1e6cc" ' + k + '/><rect x="86" y="72" width="148" height="10" fill="#8a5a33" ' + k + '/>' +
        '<rect x="132" y="50" width="56" height="122" fill="#f6eed8" ' + k + '/><rect x="128" y="44" width="64" height="8" fill="#8a5a33" ' + k + '/><path d="M146 172 V128 Q160 116 174 128 V172Z" fill="#e3b23c" ' + k + '/>' +
        [112, 208].map(function (x) { return '<rect x="' + (x - 7) + '" y="92" width="14" height="80" fill="#b87333" ' + k + '/><path d="M' + (x - 12) + ' 92 Q' + x + ' 70 ' + (x + 12) + ' 92Z" fill="#b87333" ' + k + '/>'; }).join('') +
        '<rect x="58" y="170" width="204" height="10" fill="#d8c8a2" ' + k + '/>';
    },
    'tabernaculo': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return '<rect width="320" height="200" fill="#ecd9a8"/><rect x="20" y="30" width="280" height="140" fill="#f3e6c4" stroke="#fffaf0" stroke-width="7"/>' +
        '<rect x="40" y="70" width="150" height="60" fill="#fbf3dd" stroke="#e3b23c" stroke-width="6"/><path d="M90 73 V127" stroke="#7f3f9a" stroke-width="6"/>' +
        '<rect x="294" y="74" width="10" height="52" fill="#3a5fb0"/><rect x="294" y="87" width="10" height="13" fill="#7f3f9a"/><rect x="294" y="100" width="10" height="13" fill="#b5352a"/>' +
        R(52, 92, 26, 16, '#e3b23c', 2) + '<path d="M54 92 q-2 -10 8 -12 M76 92 q2 -10 -8 -12" stroke="#22303c" stroke-width="2" fill="#f2cf5b"/>' +
        '<path d="M140 116 V90 M128 116 h24" stroke="#e3b23c" stroke-width="4"/>' + [126, 133, 140, 147, 154].map(function (x) { return '<circle cx="' + x + '" cy="88" r="3" fill="#ffb23a"/>'; }).join('') +
        '<ellipse cx="226" cy="100" rx="12" ry="5" fill="#7cc6f2" ' + k + '/>' + R(250, 86, 28, 28, '#b87333', 3) + d.fogo(264, 88, .5);
    },
    'cidade': function () {
      var k = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
      return d.ceu('day') + d.nuvem(60, 30, .8) + d.morros(160, '#c9d6a0', '#a8c27e') + '<path d="M0 196 Q50 190 80 150 L100 120 H240 L260 150 Q290 190 320 196 V200 H0Z" fill="#c9a86a" ' + k + '/>' +
        [[108, 72, 30, 30], [142, 64, 26, 38], [196, 70, 30, 32], [230, 78, 22, 24]].map(function (h) { return '<rect x="' + h[0] + '" y="' + h[1] + '" width="' + h[2] + '" height="' + h[3] + '" fill="#eadbb8" ' + k + '/><rect x="' + (h[0] + h[2] / 2 - 4) + '" y="' + (h[1] + 10) + '" width="8" height="9" fill="#3b2a20"/>'; }).join('') +
        '<rect x="96" y="100" width="152" height="22" fill="#d9c9a3" ' + k + '/><rect x="154" y="88" width="36" height="34" fill="#d9c9a3" ' + k + '/><path d="M164 122 V106 Q172 98 180 106 V122Z" fill="#3b2a20"/>' +
        '<path d="M8 188 V176 Q22 170 36 176 V188" fill="#b5a37a" ' + k + '/><ellipse cx="22" cy="176" rx="14" ry="4" fill="#3a5f80"/>' + '<path d="M286 190 V160 Q298 152 310 160 V190Z" fill="#d9c9a3" ' + k + '/>';
    },
    'linha-tempo': function () {
      var cores = ['#3aa6dd', '#2fbf4a', '#e8a33a', '#c9774a', '#8a5ab0', '#e8503a', '#3a8a7a', '#ffc83a', '#5a7acb'];
      return fundo('#2a2350', '#3b3170') + '<path d="M20 112 H300" stroke="#fffaf0" stroke-width="6" stroke-linecap="round"/>' +
        cores.map(function (c, i) { var x = 32 + i * 32; return C(x, 112, 11, c) + TX(x, 117, String(i + 1), 13, '#fff') + (i % 2 ? R(x - 18, 132, 36, 26, '#fffaf0', 6) : R(x - 18, 64, 36, 26, '#fffaf0', 6)) + '<path d="M' + x + ' ' + (i % 2 ? 123 : 101) + ' V' + (i % 2 ? 132 : 90) + '" stroke="#fffaf0" stroke-width="3"/>'; }).join('') +
        d.sol(64, 77, 7) + d.pomba(128, 78, .35) + d.cruz(224, 87, .32) + d.estrela(96, 145, 7) + d.peixe(160, 145, .7, '#7cc6f2') + d.cruz(288, 87, .32, '#ffc83a');
    },
    'animais': function () { return d.ceu('day') + d.morros(120, '#a9d692', '#86bb6c') + d.chao(150, '#8cc56b') + d.leao(70, 178, 1.2) + d.camelo(250, 180, 1.2) + d.ovelha(140, 186, 1.6) + d.jumento(196, 188, 1.1) + d.pomba(110, 60, 1) + '<circle cx="230" cy="64" r="24" fill="#fffaf0" stroke="#22303c" stroke-width="3" stroke-dasharray="7 5"/>' + TX(230, 75, '?', 30); },
    'profissoes': function () { return d.ceu('day') + d.mar(130, '#2f86c6') + d.chao(150, '#d9c08a') + d.barco(270, 138, .8) + d.ovelha(40, 176, 1.1) + d.P(90, 186, { c: '#c96f4a', k: 1, h: 1, a: 'cajado', s: 1.1 }) + d.P(160, 186, { c: '#3a8a7a', k: 1, h: 0, d: true, a: 'segura', s: 1.1 }) + d.P(230, 186, { c: '#5a7a9a', b: '#a0702c', k: 1, h: 2, d: true, a: 'segura', s: 1.1 }) + '<path d="M140 150 l14 -6 v6Z" fill="#c7ced6" stroke="#22303c" stroke-width="2"/>'; },
    'objetos': function () {
      return '<rect width="320" height="200" fill="#efe3c8"/>' + [60, 160, 260].map(function (x) { return '<path d="M' + (x - 40) + ' 168 H' + (x + 40) + ' L' + (x + 34) + ' 186 H' + (x - 34) + 'Z" fill="#b8a48a" stroke="#22303c" stroke-width="3"/>'; }).join('') +
        d.cesto(60, 166, 1.4) + '<g transform="translate(160 120)"><path d="M-14 -46 H14 V-38 Q34 -30 34 0 Q34 34 0 44 Q-34 34 -34 0 Q-34 -30 -14 -38Z" fill="#f3eee4" stroke="#22303c" stroke-width="3"/></g>' +
        '<g transform="translate(260 120)"><path d="M-40 40 L26 -26" stroke="#22303c" stroke-width="10"/><path d="M-40 40 L26 -26" stroke="#ffc83a" stroke-width="5"/><circle cx="30" cy="-30" r="12" fill="#ffc83a" stroke="#22303c" stroke-width="3"/></g>';
    },
    'quem-disse': function () { return fundo('#e8503a', '#f07a62') + '<path d="M50 40 H270 Q286 40 286 56 V120 Q286 136 270 136 H130 L96 166 L104 136 H50 Q34 136 34 120 V56 Q34 40 50 40Z" fill="#fff" stroke="#22303c" stroke-width="4"/>' + TX(160, 108, '“ ? ”', 52, '#e8503a'); },
    'ovelha-perdida': function () { return d.ceu('day') + d.morros(100, '#a9d692', '#86bb6c') + d.chao(130, '#8cc56b') + d.ovelha(200, 168, 1.3) + d.arbusto(232, 178, 1.3) + '<circle cx="110" cy="100" r="34" fill="#bfe6ff" fill-opacity=".5" stroke="#22303c" stroke-width="7"/><path d="M134 124 L166 156" stroke="#22303c" stroke-width="12" stroke-linecap="round"/>'; },
    'corrida-deserto': function () {
      var k = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
      return d.ceu('day') + d.sol(60, 36, 14) + d.deserto(120) +
        '<g transform="translate(240 70) scale(.62)"><path d="M-18 70 C-26 40 -14 20 -20 -6 C-26 -30 -6 -50 0 -64 C8 -48 24 -30 18 -6 C14 18 26 42 18 70Z" fill="#f4f6fa" ' + k + '/></g>' +
        '<path d="M20 150 h40 M34 168 h50 M10 184 h30" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>' +
        '<g transform="translate(120 186)">' + d.P(0, 0, { c: '#c98a4a', b: '#7a4a24', k: 1, h: 1, u: '#efe3c8', g: '#8a5a33', a: 'cajado', s: .75 }) + '</g>' +
        '<g transform="translate(200 150)"><circle cx="-4" cy="1" r="5" fill="#fbf7ea" ' + k + '/><circle cx="5" cy="-1" r="5.4" fill="#fffdf4" ' + k + '/><circle cx="0" cy="-7" r="4.6" fill="#f5efdc" ' + k + '/></g>' +
        '<g transform="translate(250 176) scale(.7)">' + d.serpente(0, 0, 1, '#c9a24a') + '</g>';
    },
    'bom-pastor': function () {
      return d.ceu('dawn') + d.morros(90, '#b9cf8a', '#9cc47a') + '<rect y="96" width="320" height="104" fill="#a9cf7f"/>' +
        '<ellipse cx="236" cy="150" rx="70" ry="30" fill="#7cc05a"/><path d="M320 160 Q280 170 262 182 Q270 196 320 192Z" fill="#7cc6f2" stroke="#22303c" stroke-width="2.5"/>' +
        [[40, 150], [70, 160], [56, 136]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="7" fill="#b7ab98" stroke="#22303c" stroke-width="2"/>'; }).join('') +
        d.ovelha(190, 156, .8) + d.ovelha(222, 168, .8, true) + d.ovelha(246, 146, .7) + d.ovelha(170, 178, .7) +
        '<g transform="translate(128 176)">' + d.P(0, 0, { c: '#8a6a4a', b: '#c9a46a', k: 1, h: 3, d: true, u: '#efe3c8', a: 'cajado', s: .8 }) + '</g>';
    },
    'diario': function () {
      var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
      return fundo('#f3d9b0', '#ffe9c4') + '<path d="M60 40 H156 Q160 40 160 44 V170 Q110 160 60 170Z" fill="#fffaf0" ' + k + '/><path d="M260 40 H164 Q160 40 160 44 V170 Q210 160 260 170Z" fill="#fffaf0" ' + k + '/>' +
        '<path d="M160 44 V170" stroke="#22303c" stroke-width="3"/>' + [64, 82, 100, 118, 136].map(function (y) { return '<path d="M74 ' + y + ' H146 M174 ' + y + ' H' + (y === 136 ? 214 : 246) + '" stroke="#c9b48a" stroke-width="3" stroke-linecap="round"/>'; }).join('') +
        '<path d="M222 150 l40 -60 l10 7 l-40 60 l-12 6Z" fill="#ffc83a" ' + k + '/><path d="M262 90 l10 7" stroke="#22303c" stroke-width="3"/>' +
        '<path d="M110 30 q-10 -14 0 -18 q10 4 0 18Z" fill="#e8503a" stroke="#22303c" stroke-width="2"/><text x="290" y="60" font-size="30">🙏</text>';
    },
    'pesca': function () { return d.ceu('day') + d.mar(90, '#2f86c6') + '<rect y="100" width="320" height="100" fill="#1f6fae" opacity=".35"/>' + d.barco(150, 96, 1.1, true) + '<path d="M120 140 Q160 190 200 140Z" fill="#fff" fill-opacity=".35" stroke="#f3e6c8" stroke-width="3"/>' + d.peixe(80, 160, 1.1, '#f08a3a') + d.peixe(240, 150, 1.2, '#ffd23a', true) + d.peixe(160, 176, 1, '#e8503a'); },
    'missao-noe': function () { var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"'; return d.ceu('day') + d.arcoiris(160, 150, 130) + d.mar(140, '#3a9bd8') + '<path d="M40 112 Q160 94 280 112 V118 H40Z" fill="#7d5130" ' + k + '/><rect x="46" y="116" width="228" height="8" fill="#1b130d" ' + k + '/><path d="M46 124 H274 Q286 124 284 134 L280 160 H40 L36 134 Q34 124 46 124Z" fill="#3a2a1e" ' + k + '/><path d="M38 136 H283 M39 148 H282" stroke="#8a6440" stroke-width="3"/><rect x="198" y="128" width="21" height="28" fill="#8a5a32" ' + k + '/>' + d.pomba(262, 50, .7, true); },
    'armadura': function () { return fundo('#3aa6dd', '#6cc1ef') + '<ellipse cx="120" cy="112" rx="44" ry="58" fill="#e8f4ff" stroke="#22303c" stroke-width="4"/><path d="M120 62 V162 M88 104 H152" stroke="#e8503a" stroke-width="10" stroke-linecap="round"/><path d="M196 166 L250 54" stroke="#c7ced6" stroke-width="12" stroke-linecap="round"/><path d="M196 166 L250 54" stroke="#22303c" stroke-width="2"/><path d="M182 150 L214 166" stroke="#a66a3a" stroke-width="9" stroke-linecap="round"/>'; },
    'paes-peixes': function () { return fundo('#f4c66a', '#ffe09a') + d.cesto(160, 176, 1.6, true) + '<ellipse cx="90" cy="70" rx="26" ry="15" fill="#e3a857" stroke="#22303c" stroke-width="3"/><ellipse cx="230" cy="60" rx="26" ry="15" fill="#e3a857" stroke="#22303c" stroke-width="3"/>' + d.peixe(160, 50, 1.4, '#7cc6f2') + d.peixe(120, 116, 1.1, '#7cc6f2', true); },
    'diferencas': function () { return '<rect width="320" height="200" fill="#8b5aa8"/>' + R(16, 30, 138, 140, '#bfe6ff', 12) + R(166, 30, 138, 140, '#bfe6ff', 12) + d.sol(60, 70, 16) + d.peixe(100, 140, 1, '#f08a3a') + d.peixe(250, 140, 1, '#7cc6f2') + '<circle cx="250" cy="140" r="22" fill="none" stroke="#2fbf4a" stroke-width="5"/>'; },
    'frutos': function () { return d.ceu('day') + d.chao(150, '#9fcf7a') + d.arvore(160, 196, 2.4, true) + d.cesto(70, 186, 1, true) + TX(250, 186, '9', 40, '#fff'); }
  };
})();
