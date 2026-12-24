/* Desenhos de época, usados pelas aventuras de Noé, Davi, Jonas, José e Moisés (Fase 14, parte 1).
   Quadro de 320 × 200; x, y = pés ou base. Cada peça segue o que se conhece do lugar e do tempo:
   tendas largas de pelo de cabra (Cantares 1:5), casas de tijolo de barro com terraço, colunas egípcias em
   forma de papiro, o faraó com o nemes (lenço listrado), o colar largo e a barba postiça.
   EPOCA.tenda, casa, vila, camelo, ajoelhado, curvado, sentado, farao, egipcio, palacio, trono, nilo, piramide, papiro,
   sarca, coluna, sandalias, jarro, saco, balao, montanhas, luz */
var EPOCA = (function () {
  var D = window.D, L = '#22303c';
  var K = 'stroke="' + L + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  var F = 'stroke="' + L + '" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  var g = function (x, y, s, dentro) { return '<g transform="translate(' + x + ' ' + y + ')' + (s && s !== 1 ? ' scale(' + (Array.isArray(s) ? s.join(' ') : s) + ')' : '') + '">' + dentro + '</g>'; };
  var n = 0;

  /* tenda de pelo de cabra: larga e baixa, com varas, cordas e a entrada aberta */
  function tenda(x, y, s, c) {
    return g(x, y, s, '<path d="M-52 0 L-37 -21 M52 0 L37 -21 M-58 0 h8 M50 0 h8" stroke="#7a5a3a" stroke-width="1.6" fill="none"/>' +
      '<path d="M-44 0 L-37 -21 Q-26 -26 -18 -38 Q-9 -31 0 -40 Q9 -31 18 -38 Q26 -26 37 -21 L44 0Z" fill="' + (c || '#5e4434') + '" ' + K + '/>' +
      '<path d="M-38 -14 Q-24 -20 -13 -30 M38 -14 Q24 -20 13 -30 M-41 -6 Q-28 -12 -14 -18 M41 -6 Q28 -12 14 -18" stroke="#fff" stroke-width="2.2" opacity=".22" fill="none"/>' +
      '<path d="M-13 0 Q-11 -20 0 -27 Q11 -20 13 0Z" fill="#2c1f18" ' + F + '/><path d="M-13 0 Q-11 -20 0 -27 Q-3 -12 -7 0Z" fill="#8a6a4c" ' + F + '/>' +
      '<path d="M-18 -38 v-5 M0 -40 v-6 M18 -38 v-5" stroke="#7a4a24" stroke-width="2.6" stroke-linecap="round"/>');
  }

  /* casa de tijolo de barro, com terraço, vigas aparecendo e toldo opcional */
  function casa(x, y, w, h, c, toldo) {
    var s = '<rect y="' + (-h) + '" width="' + w + '" height="' + h + '" fill="' + (c || '#dcc08c') + '" ' + K + '/>' +
      '<rect x="' + (w * .7).toFixed(1) + '" y="' + (-h) + '" width="' + (w * .3).toFixed(1) + '" height="' + h + '" fill="#000" opacity=".1"/>';
    for (var i = 0; i < 5; i++) s += '<path d="M' + (w * (.08 + (i * 37 % 60) / 100)).toFixed(1) + ' ' + (-h * (.2 + i * .15)).toFixed(1) + ' h' + (w * .13).toFixed(1) + '" stroke="#9c7a48" stroke-width="1.3" opacity=".7"/>';
    s += '<path d="M-2 ' + (-h) + ' v-6 h' + (w + 4) + ' v6Z" fill="#c9a66a" ' + K + ' stroke-width="2"/>';
    for (var v = w * .14; v < w; v += w * .24) s += '<circle cx="' + v.toFixed(1) + '" cy="' + (-h + 5) + '" r="1.7" fill="#7a4a24" stroke="' + L + '" stroke-width=".9"/>';
    var p = Math.min(16, w * .32), a = Math.min(26, h * .58), px = w * .2;
    s += '<path d="M' + px.toFixed(1) + ' 0 V' + (-a + p / 2).toFixed(1) + ' a' + (p / 2) + ' ' + (p / 2) + ' 0 0 1 ' + p + ' 0 V0Z" fill="#4e3423" ' + F + '/>';
    s += '<rect x="' + (w * .68).toFixed(1) + '" y="' + (-h * .7).toFixed(1) + '" width="' + Math.min(8, w * .17).toFixed(1) + '" height="' + Math.min(10, h * .22).toFixed(1) + '" fill="#3e2c1e" ' + F + '/>';
    if (toldo) s += '<path d="M' + (px - 5).toFixed(1) + ' ' + (-a - 4) + ' h' + (p + 12) + ' l5 9 h' + (-p - 22) + 'Z" fill="' + toldo + '" ' + F + '/>';
    return g(x, y, 1, s);
  }
  /* aldeia ao fundo, na encosta */
  function vila(x, y, s) {
    return g(x, y, s, casa(0, 0, 34, 24, '#d9bd88') + casa(30, -8, 28, 34, '#e6cd9c') + casa(66, 2, 38, 26, '#d3b47c') + casa(56, -16, 26, 26, '#e0c590') + casa(100, -2, 30, 34, '#e6cd9c'));
  }

  /* camelo com corda, manta e carga (caravana) */
  function camelo(x, y, s, f, carga) {
    return g(x, y, f ? [-s, s] : s, '<ellipse cx="2" cy="1" rx="30" ry="4" opacity=".16"/>' +
      '<path d="M-19 0 V-25 M-9 0 V-25 M12 0 V-25 M20 0 V-25" stroke="' + L + '" stroke-width="7" stroke-linecap="round"/><path d="M-19 0 V-25 M-9 0 V-25 M12 0 V-25 M20 0 V-25" stroke="#c4914f" stroke-width="3.6" stroke-linecap="round"/>' +
      '<path d="M-27 -26 Q-33 -20 -31 -9" stroke="' + L + '" stroke-width="2.4" fill="none"/><path d="M-32 -9 l2 6 3 -6Z" fill="#7a4a24" ' + F + '/>' +
      '<path d="M-27 -20 Q-30 -40 -14 -43 Q-6 -60 5 -44 Q20 -44 24 -34 Q33 -36 34 -58 Q35 -66 44 -65 L53 -61 Q55 -56 49 -54 L43 -53 Q43 -26 25 -19 Q0 -13 -27 -20Z" fill="#d1a15f" ' + K + '/>' +
      '<path d="M40 -64 l-1 -6 5 4" fill="#d1a15f" ' + F + '/><circle cx="44" cy="-60" r="1.5" fill="' + L + '"/><path d="M49 -56 l3 -1 M46 -65 L45 -54 M53 -58 Q46 -52 38 -50" stroke="#a8323a" stroke-width="1.6" fill="none"/>' +
      (carga === false ? '' : '<path d="M-19 -44 Q-5 -58 11 -45 L14 -24 Q-3 -19 -21 -25Z" fill="' + (carga || '#a8483a') + '" ' + F + '/><path d="M-20 -31 Q-3 -26 13 -31 M-20 -37 Q-3 -32 12 -37" stroke="#f2cf5b" stroke-width="2" fill="none"/>' +
        '<path d="M-17 -30 q-6 14 5 16 q11 -1 7 -15Z" fill="#c9b07a" ' + F + '/><path d="M-13 -30 q3 4 7 1" stroke="#7a5a2a" stroke-width="1.6" fill="none"/>'));
  }

  /* a mesma pessoa (D.P na origem), de joelhos: a parte de baixo dá lugar às pernas dobradas */
  function meia(fig, corte) { var id = 'ep' + (++n); return '<clipPath id="' + id + '"><rect x="-60" y="-120" width="120" height="' + (120 - corte) + '"/></clipPath><g clip-path="url(#' + id + ')">' + fig + '</g>'; }
  function ajoelhado(x, y, s, cor, fig, f) {
    return g(x, y, f ? [-s, s] : s, '<ellipse cx="-3" cy="1" rx="24" ry="3.6" opacity=".18"/><path d="M-27 0 Q-27 -11 -10 -13 L10 -12 Q14 -4 12 0Z" fill="' + cor + '" ' + K + '/><path d="M-27 0 q-5 -1 -5 -4 q3 -3 8 -2" fill="#7a4a24" ' + F + '/><path d="M-16 -4 Q-4 -9 6 -7" stroke="' + L + '" stroke-width="1.4" fill="none" opacity=".45"/>' + g(0, 12, 1, meia(fig, 19)));
  }
  function sentado(x, y, s, cor, fig, f) {
    return g(x, y, f ? [-s, s] : s, '<ellipse cy="1" rx="25" ry="4" opacity=".18"/>' + g(0, 7, 1, meia(fig, 17)) + '<path d="M-23 -1 Q-25 -11 -11 -13 H11 Q25 -11 23 -1 Q0 5 -23 -1Z" fill="' + cor + '" ' + K + '/><path d="M-13 -5 Q0 -11 13 -5" fill="none" stroke="' + L + '" stroke-width="1.4" opacity=".45"/>');
  }
  /* curvado até o chão, com o rosto em terra (Gênesis 42:6) */
  function curvado(x, y, s, cor, cab, f) {
    return g(x, y, f ? [-s, s] : s, '<ellipse cx="4" cy="1" rx="32" ry="3.6" opacity=".18"/><path d="M-27 0 q-5 -1 -4 -5 q5 -2 9 1" fill="#7a4a24" ' + F + '/>' +
      '<path d="M-25 0 Q-27 -20 -9 -23 Q9 -23 19 -12 L22 0Z" fill="' + cor + '" ' + K + '/><path d="M-13 -21 Q-9 -10 -15 -1 M2 -21 Q5 -12 1 -2" stroke="' + L + '" stroke-width="1.4" fill="none" opacity=".4"/>' +
      '<circle cx="24" cy="-8" r="9" fill="#c68a5c" ' + K + '/><path d="M15 -7 Q13 -19 25 -18 Q35 -16 33 -9 Q26 -14 15 -7Z" fill="' + (cab || '#3a2418') + '" ' + F + '/>' +
      '<path d="M13 -9 Q20 2 38 -2" stroke="' + L + '" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M13 -9 Q20 2 38 -2" stroke="' + cor + '" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="39" cy="-2" r="3.4" fill="#c68a5c" ' + F + '/>');
  }

  /* ---------- Egito ---------- */
  var COLAR = '<path d="M-9.4 -36.5 Q0 -26 9.4 -36.5 L7 -39.4 Q0 -33.5 -7 -39.4Z" fill="#e3b23c" ' + F + ' stroke-width="1.2"/><path d="M-8 -36.6 Q0 -28.6 8 -36.6" stroke="#2f6fb0" stroke-width="1.7" fill="none"/><path d="M-7.2 -38.2 Q0 -31.6 7.2 -38.2" stroke="#c8402f" stroke-width="1.1" fill="none"/>';
  /* o faraó: linho branco, nemes listrado com a serpente de ouro, colar largo e barba postiça */
  function farao(a, f) {
    return D.P(0, 0, { c: '#f8f4e8', b: '#e3b23c', k: 2, h: '#1c1410', a: a || 'baixo', f: f }) +
      '<path d="M-3.5 -21 L-2.6 -4 H2.6 L3.5 -21Z" fill="#2f6fb0" ' + F + '/><path d="M-3.2 -16 H3.2 M-3 -11 H3" stroke="#e3b23c" stroke-width="1.8"/>' + COLAR +
      '<path d="M-10.4 -47 Q-12 -62 0 -62 Q12 -62 10.4 -47 L16 -31 L8 -30 L9 -47 Q6 -53.500 0 -53.500 Q-6 -53.500 -9 -47 L-8 -30 L-16 -31Z" fill="#e3b23c" ' + F + '/>' +
      '<path d="M-11 -44 l1.800 .6 M-12.300 -39.500 l3.200 .8 M-13.800 -35 l4.600 .8 M11 -44 l-1.800 .6 M12.300 -39.500 l-3.200 .8 M13.800 -35 l-4.600 .8 M-9 -56 L-5.500 -53.300 M9 -56 L5.500 -53.300 M-4 -61 L-2.600 -54 M4 -61 L2.600 -54" stroke="#2f6fb0" stroke-width="1.8" fill="none"/>' +
      '<path d="M0 -55 q-3 -4 0 -7 q3 3 0 7Z" fill="#fff0b0" ' + F + ' stroke-width="1"/><path d="M-1.600 -38.500 h3.200 l-.5 7.500 h-2.200Z" fill="#2a4f8a" ' + F + ' stroke-width="1"/>';
  }
  /* egípcio de linho branco, rosto barbeado; k muda a pele, enf = colar de contas */
  function egipcio(o) { o = o || {}; return D.P(0, 0, { c: o.c || '#f1ead6', b: o.b || '#c9a24a', k: o.k === undefined ? 2 : o.k, h: '#1c1410', m: o.m, a: o.a || 'baixo', f: o.f }) + (o.colar === false ? '' : COLAR); }

  function coluna(x, topo, base, l) {
    var h = base - topo;
    return g(x, topo, 1, '<rect x="' + (-l) + '" y="14" width="' + (2 * l) + '" height="' + (h - 14) + '" fill="#f0dfb6" ' + K + '/><rect x="' + (l * .3) + '" y="14" width="' + (l * .7) + '" height="' + (h - 14) + '" opacity=".1"/>' +
      '<rect x="' + (-l) + '" y="24" width="' + (2 * l) + '" height="5" fill="#2f6fb0"/><rect x="' + (-l) + '" y="29" width="' + (2 * l) + '" height="4" fill="#c8402f"/><rect x="' + (-l) + '" y="33" width="' + (2 * l) + '" height="4" fill="#e3b23c"/>' +
      '<rect x="' + (-l) + '" y="' + (h - 34) + '" width="' + (2 * l) + '" height="4" fill="#e3b23c"/><rect x="' + (-l) + '" y="' + (h - 30) + '" width="' + (2 * l) + '" height="5" fill="#3f8a5a"/>' +
      '<path d="M' + (-l) + ' 22 Q' + (-l - 2) + ' 8 ' + (-l - 9) + ' 0 H' + (l + 9) + ' Q' + (l + 2) + ' 8 ' + l + ' 22Z" fill="#4f9a6a" ' + K + '/><path d="M0 0 V21 M' + (-l * .7) + ' 1 Q' + (-l * .5) + ' 10 ' + (-l * .45) + ' 21 M' + (l * .7) + ' 1 Q' + (l * .5) + ' 10 ' + (l * .45) + ' 21" stroke="#f0dfb6" stroke-width="1.8" fill="none"/>' +
      '<path d="M' + (-l - 5) + ' ' + h + ' v-7 h' + (2 * l + 10) + ' v7Z" fill="#cdb27c" ' + K + '/>');
  }
  /* sala do palácio: parede pintada, colunas de papiro e piso de lajes */
  function palacio() {
    var s = '<rect width="320" height="200" fill="#ecd9a8"/><rect y="0" width="320" height="10" fill="#c8a45e"/>';
    for (var x = 0; x < 320; x += 20) s += '<rect x="' + x + '" y="10" width="20" height="13" fill="' + ['#2f6fb0', '#e3b23c', '#c8402f', '#3f8a5a'][x / 20 % 4] + '"/><path d="M' + (x + 10) + ' 21 v-6 m-5 5 q0 -6 5 -8 q5 2 5 8" stroke="#fbf3dc" stroke-width="1.6" fill="none"/>';
    s += '<path d="M0 10 H320 M0 23 H320" stroke="' + L + '" stroke-width="1.8"/><path d="M0 128 H320 M0 134 H320" stroke="#c8402f" stroke-width="2.4"/><path d="M0 131 H320" stroke="#2f6fb0" stroke-width="2.4"/>' +
      '<rect y="152" width="320" height="48" fill="#c79f62"/><path d="M0 152 H320" ' + K + '/><path d="M0 168 H320 M0 184 H320 M44 152 L30 200 M104 152 L96 200 M160 152 V200 M216 152 L224 200 M276 152 L290 200" stroke="#a37e46" stroke-width="1.5"/>';
    return s + coluna(76, 24, 152, 8) + coluna(244, 24, 152, 8) + coluna(22, 16, 162, 12) + coluna(298, 16, 162, 12);
  }
  /* trono de ouro sobre dois degraus (o assento fica a y - 14) */
  function trono(x, y) {
    return g(x, y, 1, '<path d="M-48 0 H48 V-7 H-48Z M-38 -7 H38 V-14 H-38Z" fill="#e6cf98" ' + K + '/><path d="M-20 -14 V-70 Q0 -78 20 -70 V-14Z" fill="#e3b23c" ' + K + '/><path d="M-14 -18 V-65 Q0 -71 14 -65 V-18Z" fill="#2f6fb0" ' + F + '/><circle cy="-58" r="4" fill="#f2cf5b" ' + F + '/>' +
      '<path d="M-26 -14 V-36 H-18 V-14Z M26 -14 V-36 H18 V-14Z" fill="#c99a2e" ' + K + '/>');
  }
  function piramide(x, y, s) { return g(x, y, s, '<path d="M-62 0 L0 -58 L62 0Z" fill="#f0dcae" ' + K + '/><path d="M0 -58 L62 0 H16Z" fill="#cfae76"/><path d="M-40 -20 H8 M-52 -9 H12 M-26 -34 H5" stroke="#d6ba84" stroke-width="1.6"/><path d="M-62 0 L0 -58 L62 0Z" fill="none" ' + K + '/>'); }
  function papiro(x, y, s) {
    var u = '';
    [[0, -40, 0], [-9, -32, -5], [9, -34, 5], [-15, -22, -8]].forEach(function (p) {
      u += '<path d="M' + (p[2] * .5) + ' 0 Q' + p[2] + ' ' + (p[1] / 2) + ' ' + p[0] + ' ' + p[1] + '" stroke="#4f7d34" stroke-width="2.4" fill="none"/>';
      for (var i = -3; i <= 3; i++) u += '<path d="M' + p[0] + ' ' + p[1] + ' q' + (i * 1.6) + ' -6 ' + (i * 3) + ' ' + (-9 + Math.abs(i) * 1.8) + '" stroke="#7aa84f" stroke-width="1.6" fill="none"/>';
    });
    return g(x, y, s, '<g class="an-vento">' + u + '</g>');
  }
  function falua(x, y, s) { return g(x, y, s, '<path d="M4 -4 V-46" stroke="#7a4a24" stroke-width="2.6"/><path d="M6 -46 Q30 -26 26 -8 L6 -10Z" fill="#f6ead0" ' + F + '/><path d="M-32 -8 Q-28 6 0 6 Q26 6 34 -10 Q18 -2 0 -2 Q-18 -2 -32 -8Z" fill="#b5853f" ' + K + '/>'); }
  /* o Nilo com as duas margens: longe, as pirâmides e as casas; perto, o chão onde as pessoas ficam (y >= 150) */
  function nilo(ceu, semSol) {
    return D.ceu(ceu || 'day') + (semSol ? '' : D.sol(276, 32, 13)) + piramide(196, 104, .62) + piramide(246, 104, .44) + '<path d="M0 100 Q160 92 320 102 V124 H0Z" fill="#dcc083"/><path d="M0 108 q30 -5 60 0 t60 0 t60 0 t60 0 t80 0 V120 H0Z" fill="#8fae5a"/>' +
      casa(98, 110, 20, 13, '#d9bd88') + casa(120, 111, 15, 17, '#e6cd9c') + D.palmeira(82, 114, .55) + D.palmeira(148, 113, .45) + D.palmeira(300, 114, .6) +
      '<path d="M0 116 Q160 108 320 118 V152 H0Z" fill="#4a97cc"/><path d="M0 116 Q160 108 320 118" ' + K + ' fill="none"/><g class="jg-onda"><path d="M30 126 q9 -3 18 0 M120 134 q9 -3 18 0 M228 128 q9 -3 18 0 M282 138 q9 -3 18 0" stroke="#d8eefa" stroke-width="1.6" fill="none"/></g>' + falua(204, 132, .55) +
      '<path d="M0 148 Q80 140 170 147 T320 145 V200 H0Z" fill="#e2c78c" ' + K + '/><path d="M0 160 q40 -5 80 0 M180 158 q50 -6 100 0 M110 188 q40 -4 80 0" stroke="#cdaf70" stroke-width="2" fill="none"/>' + papiro(12, 156, .9) + papiro(306, 154, .8);
  }

  /* ---------- deserto e sinais ---------- */
  function montanhas(y, c) {
    return '<path d="M0 ' + y + ' L34 ' + (y - 38) + ' L56 ' + (y - 22) + ' L92 ' + (y - 60) + ' L126 ' + (y - 24) + ' L158 ' + (y - 44) + ' L196 ' + (y - 14) + ' L238 ' + (y - 52) + ' L272 ' + (y - 20) + ' L320 ' + (y - 46) + ' V' + (y + 20) + ' H0Z" fill="' + (c || '#b98a6a') + '" ' + K + '/>' +
      '<path d="M92 ' + (y - 60) + ' L126 ' + (y - 24) + ' L108 ' + y + ' L98 ' + (y - 30) + 'Z M238 ' + (y - 52) + ' L272 ' + (y - 20) + ' L250 ' + y + ' L242 ' + (y - 24) + 'Z M34 ' + (y - 38) + ' L56 ' + (y - 22) + ' L46 ' + y + 'Z" opacity=".14"/>';
  }
  /* a sarça ardia, e os galhos continuavam verdes (Êxodo 3:2) */
  function sarca(x, y, s) {
    var folhas = '';
    [[-22, -30], [-11, -44], [4, -50], [18, -40], [25, -26], [-26, -16], [10, -28], [-7, -26], [22, -13], [-14, -11]].forEach(function (p, i) { folhas += '<path d="M' + p[0] + ' ' + p[1] + ' q5 -8 11 -3 q1 7 -6 8 q-6 1 -5 -5Z M' + p[0] + ' ' + p[1] + ' q-8 -3 -9 4 q2 6 7 3Z" fill="' + (i % 2 ? '#5d9a48' : '#7ab35a') + '" ' + F + ' stroke-width="1.2"/>'; });
    var chama = function (a, b, k) { return g(a, b, k, D.fogo(0, 0, 1)); };
    return g(x, y, s, '<g class="an-pulsa"><circle cy="-30" r="58" fill="#ffe08a" opacity=".28"/><circle cy="-30" r="42" fill="#fff0b8" opacity=".35"/></g>' + chama(-15, -8, .95) + chama(16, -6, .95) + chama(0, -16, 1.35) +
      '<path d="M0 0 Q-2 -20 -11 -40 M0 -8 Q8 -26 5 -48 M-2 -10 Q-16 -18 -24 -30 M2 -6 Q16 -16 24 -30 M0 -4 Q-14 -8 -25 -14 M2 -3 Q14 -6 23 -12" stroke="' + L + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 0 Q-2 -20 -11 -40 M0 -8 Q8 -26 5 -48 M-2 -10 Q-16 -18 -24 -30 M2 -6 Q16 -16 24 -30 M0 -4 Q-14 -8 -25 -14 M2 -3 Q14 -6 23 -12" stroke="#8a5a32" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + folhas + chama(-6, 2, .62) + chama(12, 0, .5) + chama(2, -30, .6));
  }
  /* coluna de nuvem (de dia) ou de fogo (de noite), Êxodo 13:21 */
  function colunaNuvem(x, y, s, fogo) {
    var b = '', c = '', luz = '';
    for (var i = 0; i < 9; i++) {
      var cx = [-6, 6, -4, 7, -7, 3, -5, 6, 0][i], cy = -8 - i * 13, r = 17 - i * .7;
      b += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 1.4).toFixed(1) + '"/>'; c += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r.toFixed(1) + '"/>'; luz += '<circle cx="' + (cx - 5) + '" cy="' + (cy - 4) + '" r="' + (r * .5).toFixed(1) + '"/>';
    }
    return g(x, y, s, '<g class="an-pulsa"><g fill="' + (fogo ? '#a8481a' : '#7f93a6') + '">' + b + '</g><g fill="' + (fogo ? '#f59b3a' : '#eef4f9') + '">' + c + '</g><g fill="' + (fogo ? '#ffe08a' : '#ffffff') + '">' + luz + '</g></g>');
  }
  function sandalias(x, y, s) { return g(x, y, s, '<path d="M-10 0 q-1 -5 5 -5 h9 q4 2 1 5Z M2 7 q-1 -5 5 -5 h9 q4 2 1 5Z" fill="#a8703c" ' + F + '/><path d="M-3 -5 q3 -4 6 0 M9 2 q3 -4 6 0" stroke="#5e3b1d" stroke-width="1.8" fill="none"/>'); }
  function jarro(x, y, s, c) { return g(x, y, s, '<path d="M-5 -26 H5 V-22 Q13 -17 11 -7 Q9 0 5 0 H-5 Q-9 0 -11 -7 Q-13 -17 -5 -22Z" fill="' + (c || '#c9774a') + '" ' + K + ' stroke-width="2"/><path d="M-6 -23 q-7 0 -6 8 M6 -23 q7 0 6 8" stroke="' + L + '" stroke-width="1.8" fill="none"/><path d="M-9 -13 Q0 -10 9 -13" stroke="#fff" stroke-width="1.4" opacity=".35" fill="none"/>'); }
  function saco(x, y, s, aberto) { return g(x, y, s, '<path d="M-12 0 Q-16 -16 -7 -22 H7 Q16 -16 12 0Z" fill="#cdb588" ' + K + ' stroke-width="2"/>' + (aberto ? '<ellipse cy="-22" rx="8.500" ry="3.600" fill="#e8b84a" ' + F + '/><path d="M-4 -23 h1 M0 -22 h1 M3 -23.500 h1" stroke="#8a5a1a" stroke-width="1.4"/>' : '<path d="M-6 -22 L-9 -29 Q0 -25 9 -29 L6 -22Z" fill="#cdb588" ' + F + '/><path d="M-7 -22 H7" stroke="#7a4a24" stroke-width="2.4"/>') + '<path d="M-7 -8 q4 3 8 0" stroke="#a08a5c" stroke-width="1.4" fill="none"/>'); }
  /* balão de sonho ou lembrança: o desenho de dentro usa 0,0 como centro; bolinhas vão até px, py */
  function balao(x, y, w, h, dentro, px, py) {
    var id = 'ep' + (++n), b = '';
    if (px !== undefined) for (var i = 1; i < 4; i++) b += '<circle cx="' + (x + (px - x) * (.45 + i * .16)).toFixed(1) + '" cy="' + (y + (py - y) * (.45 + i * .16)).toFixed(1) + '" r="' + (6.4 - i * 1.4) + '" fill="#fff" ' + F + '/>';
    return b + '<clipPath id="' + id + '"><ellipse rx="' + w + '" ry="' + h + '"/></clipPath>' + g(x, y, 1, '<ellipse rx="' + (w + 2) + '" ry="' + (h + 2) + '" fill="#fff" ' + K + '/><g clip-path="url(#' + id + ')">' + dentro + '</g><ellipse rx="' + w + '" ry="' + h + '" fill="none" stroke="#fff" stroke-width="3"/>');
  }
  /* luz do céu: Deus fala, mas nunca é desenhado */
  function luz(x, op) { return '<g class="an-pulsa"><path d="M' + (x - 14) + ' 0 L' + (x - 74) + ' 200 H' + (x + 74) + ' L' + (x + 14) + ' 0Z" fill="#fff6c8" opacity="' + (op || .3) + '"/><path d="M' + (x - 6) + ' 0 L' + (x - 36) + ' 200 H' + (x + 36) + ' L' + (x + 6) + ' 0Z" fill="#fffbe6" opacity="' + (op || .3) + '"/></g>'; }

  return { g: g, tenda: tenda, casa: casa, vila: vila, camelo: camelo, ajoelhado: ajoelhado, sentado: sentado, curvado: curvado, farao: farao, egipcio: egipcio, COLAR: COLAR, palacio: palacio, trono: trono,
    piramide: piramide, papiro: papiro, falua: falua, nilo: nilo, montanhas: montanhas, sarca: sarca, coluna: colunaNuvem, sandalias: sandalias, jarro: jarro, saco: saco, balao: balao, luz: luz };
})();
