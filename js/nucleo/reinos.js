/* Desenhos de época das aventuras de Abraão, Jericó, Rute, Daniel, Ester e Neemias (Fase 15) e de Jacó, Gideão, Sansão, Samuel, Salomão e Elias (Fase 16), de Isaque, Jó, Débora, Davi e Naamã (Fase 17), e do tempo de Jesus (Fases 16, 18 e 19).
   Quadro de 320 × 200; x, y = pés ou base. Precisa do js/nucleo/epoca.js. O que cada peça segue:
   Canaã: muralha de tijolo de barro sobre uma base de pedra, em cima de um monte; altares de pedra bruta (Êxodo 20:25).
   Babilônia: a porta azul de tijolos esmaltados com touros e leões, o zigurate em degraus, o rei de chapéu alto em ponta.
   Pérsia: colunas com capitel de dois touros, cortinas brancas e azuis (Ester 1:6), rei de coroa canelada e barba comprida.
   Judá: muralha de pedra calcária; roupas com barra e franjas (Números 15:38); o templo de Salomão com as duas colunas de bronze (1 Reis 7:21). */
var REINOS = (function () {
  var D = window.D, E = window.EPOCA, g = E.g, L = '#22303c', n = 0;
  var K = 'stroke="' + L + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  var F = 'stroke="' + L + '" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  var f1 = function (v) { return +v.toFixed(1); };

  /* ---------- roupas e pessoas ---------- */
  /* põe um enfeite dentro da pessoa (D.P), para ele respirar junto com ela */
  function veste(fig, extra) { return fig.slice(0, -8) + extra + '</g></g>'; }
  /* barra bordada com franjas na borda da túnica */
  function barra(c, d) {
    return '<path d="M-11.7 -10 H11.7 L12.5 -4 H-12.500Z" fill="' + c + '" ' + F + ' stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="' + d + '" stroke-width="1.2" fill="none"/><path d="M-11.5 -3.2 v2.4 M-8.2 -3.2 v2 M-1.6 -3.2 v2.6 M1.6 -3.2 v2.6 M8.2 -3.2 v2 M11.5 -3.2 v2.4" stroke="' + c + '" stroke-width="1.5"/>';
  }
  /* xale listrado sobre os ombros */
  function xale(c, d) { return '<path d="M-9 -37.5 Q0 -30.5 9 -37.5 L10.5 -31.5 Q0 -23.5 -10.5 -31.500Z" fill="' + c + '" ' + F + ' stroke-width="1.2"/><path d="M-9.6 -34.5 Q0 -27.2 9.6 -34.5" stroke="' + d + '" stroke-width="1.5" fill="none"/>'; }
  var LISTRAS = '<path d="M-6.5 -21 L-8.3 -11 M6.5 -21 L8.3 -11 M-2.6 -21 L-3.3 -11 M2.6 -21 L3.3 -11" stroke="#fff" stroke-width="1.3" opacity=".38"/>';
  function bebe() {
    return '<path d="M-12 -24 Q-12 -32 0 -32 Q12 -33 13 -27 Q12 -19 -2 -19 Q-11 -19 -12 -24Z" fill="#f6efdf" ' + F + '/><path d="M-9 -28 Q-4 -23 -5 -19.5 M-3 -31 Q2 -25 1 -19.5" stroke="#c9b48a" stroke-width="1.3" fill="none"/><circle cx="7.5" cy="-27.5" r="4.2" fill="#d9a47c" ' + F + '/><path d="M5.3 -27.5 q1 1 2 0 M8.3 -27.5 q1 1 2 0" stroke="' + L + '" stroke-width=".9" fill="none"/><path d="M3.4 -28 Q4 -33 8 -32.5 Q12 -32 11.5 -28 Q8 -31 3.4 -28Z" fill="#3a2418"/>' +
      '<circle cx="-9" cy="-22" r="3.4" fill="#c68a5c" ' + F + '/><circle cx="3" cy="-19.5" r="3.4" fill="#c68a5c" ' + F + '/>';
  }
  /* sentado num trono, de frente: assento 16 acima da base */
  function noTrono(x, y, s, cor, fig) {
    var id = 'rn' + (++n);
    return g(x, y, s, '<clipPath id="' + id + '"><rect x="-70" y="-130" width="140" height="112"/></clipPath>' + g(0, -7, 1, '<g clip-path="url(#' + id + ')">' + fig + '</g>') +
      '<path d="M-10 -14 L-11 -1 H11 L10 -14Z" fill="' + cor + '" ' + K + '/><path d="M0 -13 V-2" stroke="' + L + '" stroke-width="1.3" opacity=".4"/><path d="M-13 -25 Q0 -29 13 -25 L14.5 -15 Q14 -11.5 10 -11.5 H-10 Q-14 -11.5 -14.5 -15Z" fill="' + cor + '" ' + K + '/><path d="M-10 -14.5 Q-5 -17.5 -1.5 -14.5 M10 -14.5 Q5 -17.5 1.5 -14.5" stroke="' + L + '" stroke-width="1.2" fill="none" opacity=".5"/><path d="M-9 0 q0 -3 4 -3 q3 0 3 3Z M2 0 q0 -3 3 -3 q4 0 4 3Z" fill="#7a4a24" ' + F + '/>');
  }
  /* barba comprida e quadrada, em cachos, dos reis do oriente */
  var BARBA = '<path d="M-8.6 -45 L-6.6 -28 Q0 -25.5 6.6 -28 L8.6 -45 Q5 -40 2.5 -41 Q0 -39.5 -2.5 -41 Q-5 -40 -8.6 -45Z" fill="#241712" ' + F + '/><path d="M-6 -37 q2 1.5 4 0 q2 1.5 4 0 q2 1.5 4 0 M-6 -33 q2 1.5 4 0 q2 1.5 4 0 q2 1.5 4 0" stroke="#6b5140" stroke-width="1" fill="none"/>';
  function reiPersa(a, f) {
    return veste(D.P(0, 0, { c: '#6f2f8c', b: '#e3b23c', k: 1, h: '#241712', d: true, a: a || 'baixo', f: f }), LISTRAS + barra('#e3b23c', '#6f2f8c') + BARBA +
      '<path d="M-10.3 -52 L-12 -67 H12 L10.3 -52 Q0 -55.5 -10.3 -52Z" fill="#f2cf5b" ' + F + '/><path d="M-7.3 -53.5 L-8.4 -66 M-3.7 -54.3 L-4.2 -66 M0 -54.5 V-66 M3.7 -54.3 L4.2 -66 M7.3 -53.5 L8.4 -66" stroke="#b5852a" stroke-width="1.3"/><path d="M-10.5 -52.5 Q0 -56 10.5 -52.5" stroke="#c94f4f" stroke-width="2.2" fill="none"/>');
  }
  function reiBabilonia(a, f, cor) {
    return veste(D.P(0, 0, { c: cor || '#8b2a3a', b: '#e3b23c', k: 1, h: '#241712', d: true, a: a || 'baixo', f: f }), barra('#e3b23c', '#8b2a3a') + BARBA +
      '<path d="M-10.3 -51 Q-11 -61 -5 -65 L-1.2 -76 H1.2 L5 -65 Q11 -61 10.3 -51 Q0 -55 -10.3 -51Z" fill="#f1e6c8" ' + F + '/><path d="M-10.3 -53 Q0 -57 10.3 -53" stroke="#e3b23c" stroke-width="3" fill="none"/><circle cy="-57.5" r="1.7" fill="#2f6fb0" ' + F + ' stroke-width=".9"/>');
  }
  /* a rainha: diadema de ouro sobre o véu bordado */
  function rainha(a, f) {
    return veste(D.P(0, 0, { c: '#8e44a8', b: '#f2cf5b', k: 1, h: 1, m: 1, v: '#f1dcec', a: a || 'baixo', f: f }), barra('#f2cf5b', '#8e44a8') +
      '<path d="M-10 -52 Q0 -59.5 10 -52 L10.5 -57 L6.5 -58.5 L5 -63 L2 -60 L0 -65 L-2 -60 L-5 -63 L-6.5 -58.5 L-10.5 -57Z" fill="#f2cf5b" ' + F + ' stroke-width="1.3"/><circle cy="-58" r="1.5" fill="#c8402f"/><path d="M-5.5 -36.5 Q0 -31.5 5.5 -36.5" stroke="#f2cf5b" stroke-width="1.8" fill="none"/>');
  }
  /* guarda do palácio persa: lança com maçã de prata na base e túnica bordada */
  function guarda(cor, f) {
    return veste(D.P(0, 0, { c: cor || '#d99a3a', b: '#7a2f2a', k: 2, h: '#241712', d: true, a: 'segura', f: f }), LISTRAS + barra('#7a2f2a', '#f2cf5b') +
      '<path d="M-10 -52.5 Q0 -57 10 -52.5" stroke="#f2cf5b" stroke-width="3" fill="none"/><path d="M11 -70 V0" stroke="' + L + '" stroke-width="4.6"/><path d="M11 -70 V0" stroke="#8a5a32" stroke-width="2.4"/><path d="M11 -82 l3.6 11 h-7.200Z" fill="#c3ccd3" ' + F + '/><circle cx="11" cy="-1" r="2.6" fill="#dfe5ea" ' + F + ' stroke-width="1"/><circle cx="10" cy="-24" r="3.6" fill="#a06b45" ' + F + '/>');
  }
  /* ceifeiro curvado com a foice curta e um punhado de hastes */
  function ceifeiro(x, y, s, f, cor) {
    return g(x, y, f ? [-s, s] : s, '<ellipse cx="4" cy="1" rx="20" ry="3" opacity=".16"/><g class="an-resp"><path d="M-7 0 V-9 M5 0 V-9" stroke="' + L + '" stroke-width="7" stroke-linecap="round"/><path d="M-7 0 V-9 M5 0 V-9" stroke="#a06b45" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M-13 -6 Q-15 -27 -4 -34 Q8 -39 17 -31 L13 -20 L11 -6Z" fill="' + (cor || '#b08a5c') + '" ' + K + '/><path d="M-13 -18 L12 -19" stroke="#6b4423" stroke-width="3"/><path d="M-6 -30 Q-10 -20 -9 -8" stroke="#fff" stroke-width="1.7" opacity=".35" fill="none"/>' +
      '<path d="M14 -28 L24 -14" stroke="' + L + '" stroke-width="7.5" stroke-linecap="round"/><path d="M14 -28 L24 -14" stroke="' + (cor || '#b08a5c') + '" stroke-width="4" stroke-linecap="round"/><path d="M25 -13 l5 -3 q12 -2 12 9 q-5 -7 -12 -5" fill="#c3ccd3" ' + F + '/><circle cx="25" cy="-13" r="3.4" fill="#a06b45" ' + F + '/>' +
      '<circle cx="22" cy="-37" r="8.6" fill="#a06b45" ' + K + '/><circle cx="25.5" cy="-37" r="1.3" fill="' + L + '"/><path d="M13 -34 Q10 -47 22 -47 Q32 -46 31 -39 Q24 -43 17 -38 L14 -27 Q11 -29 13 -34Z" fill="#efe3c8" ' + F + '/></g>');
  }

  /* ---------- casa e campo ---------- */
  function carvalho(x, y, s) {
    return g(x, y, s, '<ellipse cy="1" rx="22" ry="3.5" opacity=".16"/><path d="M-11 1 Q-5 -8 -6 -24 L-20 -42 L-14 -45 L-2 -33 L0 -50 H5 L4 -33 L16 -46 L21 -42 L7 -24 Q6 -8 12 1Z" fill="#7d5a3a" ' + K + '/><path d="M-3 -4 Q-1 -14 -3 -24 M3 -6 Q2 -14 4 -22" stroke="#5a3e26" stroke-width="1.5" fill="none"/>' +
      '<g class="an-vento"><path d="M-38 -44 Q-46 -56 -34 -62 Q-34 -76 -19 -75 Q-11 -87 2 -80 Q17 -88 24 -75 Q39 -75 38 -61 Q47 -53 38 -44 Q32 -36 22 -40 Q12 -33 2 -39 Q-9 -33 -19 -40 Q-31 -36 -38 -44Z" fill="#5f8a3c" ' + K + '/><path d="M-30 -58 Q-28 -70 -16 -69 Q-8 -79 4 -73 Q14 -78 20 -70" fill="none" stroke="#8fb85a" stroke-width="5" stroke-linecap="round"/><path d="M-26 -46 q4 4 8 0 M-6 -48 q4 4 8 0 M14 -49 q4 4 8 0 M-14 -58 q4 4 8 0 M6 -61 q4 4 8 0 M26 -58 q3 3 6 0" stroke="#3f6328" stroke-width="1.8" fill="none"/></g>');
  }
  /* altar de pedras brutas, com lenha */
  function altar(x, y, s, fogo) {
    var p = '';
    [[-18, -5, 8, 6], [-4, -5, 8, 6.5], [11, -5, 8.5, 6], [22, -4, 5, 4.5], [-12, -14, 8, 5.5], [3, -15, 8.5, 5.5], [16, -14, 6.5, 5], [-5, -23, 8, 5], [9, -23, 7.5, 4.8]].forEach(function (a, i) { p += '<ellipse cx="' + a[0] + '" cy="' + a[1] + '" rx="' + a[2] + '" ry="' + a[3] + '" fill="' + ['#b3a993', '#a0957f', '#c2b9a4'][i % 3] + '" ' + F + '/>'; });
    return g(x, y, s, '<ellipse cx="2" cy="1" rx="30" ry="3.5" opacity=".16"/>' + p + '<path d="M-12 -29 L16 -31 M-10 -32 L14 -27" stroke="' + L + '" stroke-width="5" stroke-linecap="round"/><path d="M-12 -29 L16 -31 M-10 -32 L14 -27" stroke="#8a5a32" stroke-width="2.8" stroke-linecap="round"/>' + (fogo ? D.fogo(2, -31, .62) : ''));
  }
  function carneiro(x, y, s) {
    return D.ovelha(x, y, s) + g(x, y, s, '<path d="M11 -21 Q3 -27 6 -31 Q11 -33 13 -27 Q13 -23 10 -25 M19 -21 Q27 -27 24 -31 Q19 -33 17 -27 Q17 -23 20 -25" stroke="' + L + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M11 -21 Q3 -27 6 -31 Q11 -33 13 -27 Q13 -23 10 -25 M19 -21 Q27 -27 24 -31 Q19 -33 17 -27 Q17 -23 20 -25" stroke="#c9a672" stroke-width="2.6" fill="none" stroke-linecap="round"/>');
  }
  /* jumento com manta; quem monta vai em `cavaleiro` */
  function jumento(x, y, s, f, manta) {
    return g(x, y, f ? [-s, s] : s, '<ellipse cx="2" cy="1" rx="28" ry="3.6" opacity=".16"/><path d="M-19 0 V-20 M-11 0 V-20 M11 0 V-20 M18 0 V-20" stroke="' + L + '" stroke-width="6.6" stroke-linecap="round"/><path d="M-19 0 V-20 M-11 0 V-20 M11 0 V-20 M18 0 V-20" stroke="#8d8279" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M-25 -30 Q-32 -24 -29 -12" stroke="' + L + '" stroke-width="2.2" fill="none"/><path d="M-30 -13 l2 6 3 -6Z" fill="#4a3f38" ' + F + '/><path d="M-26 -20 Q-28 -35 -14 -36 Q0 -33 14 -37 L25 -52 Q29 -56 34 -52 L43 -43 Q44 -37 38 -37 L31 -39 Q28 -24 20 -17 Q-2 -11 -26 -20Z" fill="#a1968c" ' + K + '/><path d="M38 -47 L44 -42 Q44 -37 38 -37 L34 -38Z" fill="#e6ddd0"/><path d="M27 -53 Q20 -64 25 -68 Q31 -64 31 -54 M32 -53 Q32 -64 37 -66 Q39 -60 35 -51" fill="#a1968c" ' + F + '/><circle cx="34" cy="-47" r="1.5" fill="' + L + '"/><path d="M13 -36 L24 -51" stroke="#4a3f38" stroke-width="3"/>' +
      (manta === false ? '' : '<path d="M-17 -37 Q-3 -32 11 -37 L12 -22 Q-3 -17 -18 -22Z" fill="' + (manta || '#a8483a') + '" ' + F + '/><path d="M-17.5 -26 Q-3 -21 11.7 -26" stroke="#f2cf5b" stroke-width="1.8" fill="none"/>'));
  }
  function montado(x, y, s, cor, fig, f) {
    var id = 'rn' + (++n);
    return jumento(x, y, s, f) + g(x, y, f ? [-s, s] : s, '<clipPath id="' + id + '"><rect x="-70" y="-130" width="140" height="113"/></clipPath>' + g(-3, -19, 1, '<g clip-path="url(#' + id + ')">' + fig + '</g>') + '<path d="M-14 -37 Q-2 -42 9 -37 Q12 -24 7 -13 H-5 Q-6 -24 -14 -31Z" fill="' + cor + '" ' + K + '/><path d="M-4 -12 q0 -3 4 -3 h5 q3 1 2 4Z" fill="#7a4a24" ' + F + '/>');
  }
  /* campo de cevada madura: hastes com espigas caídas e barbas compridas */
  function cevada(y, alt, cor) {
    var s = '', a = alt || 24;
    for (var i = 0; i < 16; i++) {
      var h = '', x0 = i * 21 - 4;
      for (var j = 0; j < 3; j++) { var x = x0 + j * 7, t = a - (i * 5 + j * 3) % 6; h += '<path d="M' + x + ' ' + y + ' Q' + x + ' ' + (y - t + 4) + ' ' + (x + 3) + ' ' + (y - t) + '" stroke="#b8923c" stroke-width="1.5" fill="none"/><path d="M' + (x + 2) + ' ' + (y - t) + ' q6 -2 7 6 q-5 1 -7 -6Z" fill="' + (cor || '#e9c45c') + '" stroke="#8a6a24" stroke-width=".9"/><path d="M' + (x + 8) + ' ' + (y - t + 4) + ' l4 5 M' + (x + 7) + ' ' + (y - t + 5) + ' l1 6" stroke="#d9b24a" stroke-width="1"/>'; }
      s += '<g class="an-vento" style="animation-delay:-' + (i * .37 % 3).toFixed(2) + 's">' + h + '</g>';
    }
    return s;
  }
  var FEIXE = '<path d="M-9 12 L-3 0 L-9 -13 H9 L3 0 L9 12Z" fill="#dcb551" ' + F + '/><path d="M-6 11 L-1.5 0 L-5 -12 M0 12 V-12 M6 11 L1.5 0 L5 -12" stroke="#a97f2c" stroke-width="1.2" fill="none"/><path d="M-10 -13 q-5 -7 1 -9 q4 4 2 9Z M-4 -14 q-4 -8 1 -10 q4 5 2 10Z M3 -14 q-2 -8 2 -10 q4 5 1 10Z M8 -13 q0 -8 4 -8 q3 5 -1 8Z" fill="#eccb66" ' + F + ' stroke-width="1"/><path d="M-4.5 0 H4.5" stroke="#8a5a32" stroke-width="3.4" stroke-linecap="round"/>';

  /* ---------- muralhas ---------- */
  /* parede de pedra em fiadas desencontradas */
  function muro(x, base, w, h, cor, ameia) {
    var id = 'rn' + (++n), s = '', escuro = '#a88f5e', alt = Math.max(7, h / Math.round(h / 11)), r = 0;
    for (var y = 0; y < h - .5; y += alt, r++) {
      s += '<path d="M0 ' + f1(-y) + ' H' + w + '" stroke="' + escuro + '" stroke-width="1.4"/>';
      for (var v = (r % 2) * 10 + 6 + r * 3 % 5; v < w; v += 19 + (r * 7 + v) % 5) {
        s += '<path d="M' + f1(v) + ' ' + f1(-y) + ' v' + f1(-alt) + '" stroke="' + escuro + '" stroke-width="1.3"/>';
        if ((Math.round(v) + r) % 3 === 0) s += '<rect x="' + f1(v) + '" y="' + f1(-y - alt) + '" width="17" height="' + f1(alt) + '" opacity=".07"/>';
      }
    }
    var am = '';
    if (ameia) for (var i = 0; i + 9 <= w + .1; i += w / Math.max(1, Math.round(w / 17))) am += '<path d="M' + f1(i) + ' ' + (-h) + ' v-8 h9 v8" fill="' + cor + '" ' + K + ' stroke-width="1.9"/>';
    return g(x, base, 1, am + '<rect y="' + (-h) + '" width="' + w + '" height="' + h + '" fill="' + cor + '"/><clipPath id="' + id + '"><rect y="' + (-h) + '" width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#' + id + ')">' + s + '</g><rect y="' + (-h) + '" width="' + w + '" height="' + h + '" fill="none" ' + K + '/>');
  }
  /* Jericó em cima do monte: base de pedra, muralha de tijolo de barro, torres e a casa de Raabe na muralha */
  function jerico(y, cordao) {
    var casas = E.casa(92, y - 50, 26, 20, '#d9bd88') + E.casa(120, y - 54, 24, 30, '#e6cd9c') + E.casa(146, y - 52, 30, 24, '#d3b47c') + E.casa(176, y - 56, 24, 34, '#e0c590') + E.casa(200, y - 50, 22, 22, '#d9bd88');
    var torre = function (x) { return muro(x, y - 16, 24, 48, '#cda566', true); };
    return '<path d="M34 ' + (y + 8) + ' Q60 ' + (y - 12) + ' 84 ' + (y - 14) + ' H238 Q262 ' + (y - 12) + ' 288 ' + (y + 8) + 'Z" fill="#c4a869" ' + K + '/>' + casas + muro(74, y - 16, 174, 34, '#d8b478', true) +
      '<path d="M70 ' + (y + 2) + ' L74 ' + (y - 17) + ' H248 L252 ' + (y + 2) + 'Z" fill="#b5a78a" ' + K + '/><path d="M72 ' + (y - 8) + ' H250 M88 ' + (y - 17) + ' v9 M106 ' + (y - 17) + ' v9 M126 ' + (y - 17) + ' v9 M150 ' + (y - 17) + ' v9 M190 ' + (y - 17) + ' v9 M96 ' + (y - 8) + ' v10 M118 ' + (y - 8) + ' v10 M142 ' + (y - 8) + ' v10 M196 ' + (y - 8) + ' v10 M240 ' + (y - 8) + ' v10" stroke="#8c7f64" stroke-width="1.5"/>' +
      torre(66) + torre(148) + '<path d="M152 ' + (y - 16) + ' v-18 a8 8 0 0 1 16 0 v18Z" fill="#5a3c22" ' + F + '/><path d="M160 ' + (y - 41) + ' v25 M152 ' + (y - 28) + ' h16" stroke="#3a2614" stroke-width="1.5"/>' + raabe(212, y - 16, cordao) +
      D.palmeira(30, y + 16, .7) + D.palmeira(292, y + 14, .62) + D.palmeira(52, y + 18, .5);
  }
  function raabe(x, y, cordao) {
    return g(x, y, 1, '<rect y="-50" width="38" height="50" fill="#e2c48c" ' + K + '/><path d="M-3 -50 v-6 H41 v6Z" fill="#c9a66a" ' + F + '/><path d="M3 -56 q2 -7 5 0 q2 -9 6 0 q3 -8 6 0 q3 -9 6 0 q3 -7 6 0 q2 -6 4 0Z" fill="#d9c05a" ' + F + ' stroke-width="1.2"/>' +
      '<rect x="13" y="-39" width="12" height="13" fill="#3e2c1e" ' + F + '/><path d="M12 -26 H26" stroke="' + L + '" stroke-width="3"/>' + (cordao ? '<g class="an-balanca" style="transform-origin:50% 0"><path d="M19 -26 Q16 -12 20 2 Q23 9 19 15" stroke="' + L + '" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M19 -26 Q16 -12 20 2 Q23 9 19 15" stroke="#d62f2f" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>' : ''));
  }
  /* a muralha no chão; só a casa de Raabe continua de pé (Josué 6:22) */
  function jericoCaida(y) {
    var s = '';
    for (var i = 0; i < 34; i++) { var x = 58 + (i * 37) % 150, k = (i * 53) % 24, t = 9 + i % 4 * 2; s += '<path d="M0 0 h' + (t + 4) + ' l2 ' + (-t * .6).toFixed(1) + ' h' + (-t - 5) + 'Z" transform="translate(' + x + ' ' + (y + 6 - k * .9).toFixed(1) + ') rotate(' + ((i * 41) % 60 - 30) + ')" fill="' + ['#d8b478', '#c9a05e', '#b5a78a', '#e2c48c'][i % 4] + '" ' + F + '/>'; }
    var poeira = [[80, -8], [120, -16], [160, -12], [200, -9]].map(function (p) { return '<ellipse class="an-fumaca" cx="' + p[0] + '" cy="' + (y + p[1]) + '" rx="26" ry="9" fill="#efe0bd" opacity=".55"/>'; }).join('');
    return '<path d="M34 ' + (y + 8) + ' Q60 ' + (y - 12) + ' 84 ' + (y - 14) + ' H238 Q262 ' + (y - 12) + ' 288 ' + (y + 8) + 'Z" fill="#c4a869" ' + K + '/>' + muro(74, y - 12, 26, 14, '#d8b478') + muro(168, y - 12, 40, 12, '#d8b478') + raabe(212, y - 12, true) + poeira + s + D.palmeira(30, y + 16, .7) + D.palmeira(292, y + 14, .62);
  }

  /* ---------- Babilônia ---------- */
  function bicho(x, y, s, touro, f) {
    return g(x, y, f ? [-s, s] : s, '<path d="M-15 0 L-14 -9 Q-20 -14 -15 -18 Q-2 -20 6 -18 L9 -23 Q15 -26 18 -21 L22 -17 L18 -14 L14 -10 L16 0 H12 L9 -8 H-6 L-10 0Z" fill="' + (touro ? '#f4ead0' : '#f0c04e') + '" stroke="#1d3c6a" stroke-width="1.4" stroke-linejoin="round"/>' +
      (touro ? '<path d="M14 -24 q1 -5 5 -5" stroke="#f4ead0" stroke-width="2" fill="none"/>' : '<path d="M6 -19 Q10 -13 14 -11" stroke="#b5741e" stroke-width="2.2" fill="none"/>') + '<path d="M-15 -16 q-6 1 -6 7" stroke="' + (touro ? '#f4ead0' : '#f0c04e') + '" stroke-width="2" fill="none"/>');
  }
  function azul(x, y, w, h, bichos) {
    var s = '<rect y="' + (-h) + '" width="' + w + '" height="' + h + '" fill="#2b62a8" ' + K + '/>', i;
    for (i = 8; i < h; i += 8) s += '<path d="M1 ' + (-i) + ' H' + (w - 1) + '" stroke="#214f8c" stroke-width="1"/>';
    for (i = 0; i + 8 <= w; i += w / Math.max(1, Math.round(w / 14))) s = '<path d="M' + f1(i) + ' ' + (-h) + ' v-4 h2 v-4 h5 v4 h2 v4Z" fill="#2b62a8" ' + F + '/>' + s;
    s += '<path d="M1 ' + (-h + 5) + ' H' + (w - 1) + ' M1 -5 H' + (w - 1) + '" stroke="#f0c04e" stroke-width="2.2"/>';
    for (i = 6; i < w - 2; i += 10) s += '<circle cx="' + i + '" cy="' + (-h + 10) + '" r="2" fill="#f4ead0"/><circle cx="' + i + '" cy="' + (-h + 10) + '" r=".8" fill="#f0c04e"/>';
    (bichos || []).forEach(function (b) { s += bicho(b[0], b[1], b[2] || .8, b[3], b[4]); });
    return g(x, y, 1, s);
  }
  function zigurate(x, y, s) {
    var t = '';
    [[62, 0, '#c9a066'], [52, -11, '#d6b078'], [42, -22, '#c39a60'], [32, -33, '#dcb981'], [22, -44, '#cba56c']].forEach(function (p) { t += '<path d="M' + (-p[0]) + ' ' + p[1] + ' l3 -11 H' + (p[0] - 3) + ' l3 11Z" fill="' + p[2] + '" ' + F + '/>'; for (var i = -p[0] + 8; i < p[0] - 4; i += 9) t += '<path d="M' + i + ' ' + (p[1] - 2) + ' v-7" stroke="#9c7844" stroke-width="1.2"/>'; });
    return g(x, y, s, t + '<rect x="-12" y="-68" width="24" height="13" fill="#2b62a8" ' + F + '/><path d="M-3 -55 v-7 h6 v7Z" fill="#f0c04e"/><path d="M-7 0 L-3 -55 H3 L7 0Z" fill="#ead2a0" ' + F + '/><path d="M-6 -8 H6 M-5.5 -16 H5.5 M-5 -24 H5 M-4.5 -32 H4.5 M-4 -40 H4 M-3.5 -48 H3.5" stroke="#9c7844" stroke-width="1.1"/>');
  }
  /* a porta azul, a muralha, o zigurate ao longe e o Eufrates na frente */
  function babilonia(y) {
    return zigurate(272, y - 4, .95) + E.casa(214, y, 24, 20, '#d9bd88') + E.casa(300, y, 26, 24, '#e6cd9c') + azul(-6, y, 66, 46, [[22, -12, .85, 0], [50, -12, .85, 0]]) + azul(158, y, 54, 46, [[20, -12, .85, 0, true], [44, -12, .85, 0, true]]) +
      azul(90, y, 40, 62) + '<path d="M96 ' + y + ' V' + (y - 28) + ' a14 14 0 0 1 28 0 V' + y + 'Z" fill="#f0c04e" ' + F + '/><path d="M99 ' + y + ' V' + (y - 27) + ' a11 11 0 0 1 22 0 V' + y + 'Z" fill="#4e3423" ' + F + '/><path d="M110 ' + (y - 38) + ' V' + y + ' M99 ' + (y - 14) + ' H121" stroke="#2c1c10" stroke-width="1.6"/>' +
      azul(58, y, 34, 80, [[16, -12, .85, 1], [16, -34, .85, 0]]) + azul(128, y, 34, 80, [[17, -12, .85, 1, true], [17, -34, .85, 0, true]]) + D.palmeira(222, y + 8, .66) + D.palmeira(306, y + 8, .6);
  }
  function eufrates(y) { return '<path d="M0 ' + y + ' Q160 ' + (y - 8) + ' 320 ' + (y + 2) + ' V' + (y + 13) + ' Q160 ' + (y + 5) + ' 0 ' + (y + 12) + 'Z" fill="#4a97cc" ' + F + '/><g class="jg-onda"><path d="M30 ' + (y + 5) + ' q8 -3 16 0 M130 ' + (y + 2) + ' q8 -3 16 0 M250 ' + (y + 5) + ' q8 -3 16 0" stroke="#d8eefa" stroke-width="1.5" fill="none"/></g>'; }
  /* sala do palácio da Babilônia: parede esmaltada com palmeiras de ouro e leões */
  function salaBabilonia(noite) {
    var s = '<rect width="320" height="200" fill="#2b62a8"/>', x;
    for (var i = 10; i < 146; i += 9) s += '<path d="M0 ' + i + ' H320" stroke="#255796" stroke-width="1"/>';
    s += '<rect width="320" height="8" fill="#f0c04e"/><path d="M0 8 H320" ' + F + '/>';
    for (x = 8; x < 320; x += 16) s += '<circle cx="' + x + '" cy="17" r="4.2" fill="#f4ead0"/><circle cx="' + x + '" cy="17" r="1.7" fill="#f0c04e"/>';
    [40, 120, 200, 280].forEach(function (c) { s += '<path d="M' + (c - 4) + ' 112 V52 H' + (c + 4) + ' V112Z" fill="#e8d28a" ' + F + '/><path d="M' + c + ' 52 q-18 2 -18 -11 q8 -4 13 3 q-6 -11 5 -14 q11 3 5 14 q5 -7 13 -3 q0 13 -18 11Z" fill="#f0c04e" ' + F + '/><path d="M' + (c - 4) + ' 66 h8 M' + (c - 4) + ' 80 h8 M' + (c - 4) + ' 94 h8" stroke="#2b62a8" stroke-width="2"/>'; });
    s += '<path d="M0 114 H320 M0 144 H320" stroke="#f0c04e" stroke-width="3"/>';
    for (x = 24; x < 320; x += 45) s += bicho(x, 140, 1, 0, x > 160);
    s += '<rect y="150" width="320" height="50" fill="#c79f62"/><path d="M0 150 H320" ' + K + '/><path d="M0 166 H320 M0 183 H320 M40 150 L24 200 M100 150 L92 200 M160 150 V200 M220 150 L228 200 M280 150 L296 200" stroke="#a37e46" stroke-width="1.5"/>';
    return s + (noite ? '<rect width="320" height="200" fill="#141a3c" opacity=".45"/>' : '');
  }
  /* cama com o rei deitado; persa muda a barba e as cores da manta */
  function cama(x, y, s, manta, acordado) {
    return g(x, y, s, '<path d="M-52 0 v-14 M46 0 v-14" stroke="' + L + '" stroke-width="9" stroke-linecap="round"/><path d="M-52 0 v-14 M46 0 v-14" stroke="#e3b23c" stroke-width="5" stroke-linecap="round"/><path d="M-58 -12 V-40 Q-52 -46 -47 -40 V-24 H52 V-12Z" fill="#a8703c" ' + K + '/><path d="M-46 -23 H52 V-31 Q0 -34 -46 -31Z" fill="#f4ecd8" ' + F + '/><path d="M-46 -30 Q-46 -41 -34 -41 Q-22 -41 -21 -31Z" fill="#f6e9c4" ' + F + '/>' +
      '<g class="an-resp"><circle cx="-28" cy="-43" r="9.5" fill="#c98d62" ' + K + '/><path d="M-37.5 -43 Q-38 -54 -28 -54 Q-23 -54 -20 -50 Q-30 -50 -31 -40Z" fill="#241712" ' + F + '/><path d="M-29 -37 Q-20 -39 -18.5 -43 L-10 -36 Q-16 -30 -26 -33Z" fill="#241712" ' + F + '/>' + (acordado ? '<circle cx="-25" cy="-46" r="1.5" fill="' + L + '"/><path d="M-27 -50 l4 1" stroke="' + L + '" stroke-width="1.2"/>' : '<path d="M-27 -45 q2 1.5 4 0" stroke="' + L + '" stroke-width="1.4" fill="none"/>') +
      '<path d="M-18 -25 Q-18 -41 -4 -42 Q20 -44 38 -38 Q46 -42 50 -34 L52 -20 Q18 -16 -18 -21Z" fill="' + manta + '" ' + K + '/><path d="M-10 -40 L-9 -21 M6 -43 L7 -19 M22 -42 L23 -19 M38 -38 L39 -20" stroke="#f2cf5b" stroke-width="2" fill="none"/></g>');
  }

  /* leão da Mesopotâmia: em pé ou deitado, com olhos tranquilos */
  var CARA_LEAO = '<path d="M-17 -8 Q-21 -20 -12 -24 Q-6 -34 4 -30 Q16 -31 18 -20 Q26 -12 20 -2 Q20 10 9 12 Q0 20 -8 13 Q-19 11 -17 -8Z" fill="#8a4f22" ' + K + '/><path d="M-12 -10 Q-8 -20 2 -22 M10 -20 Q17 -14 15 -4 M-10 6 Q-6 13 2 13" stroke="#c07a38" stroke-width="2" fill="none"/><circle cx="-8" cy="-17" r="4" fill="#dfa14e" ' + F + '/><circle cx="11" cy="-18" r="4" fill="#dfa14e" ' + F + '/><path d="M-9 -7 Q-8 -17 2 -17 Q13 -17 13 -6 Q12 0 10 4 Q6 9 2 9 Q-3 9 -6 4 Q-9 0 -9 -7Z" fill="#e4a852" ' + F + '/><path d="M-3 1 Q2 -3 8 1 Q8 7 2.5 8 Q-3 7 -3 1Z" fill="#f6dfae"/><path d="M-1 -1 H6 L2.5 3Z" fill="#5a2f1a"/><path d="M2.5 3 v2 M-1 6 Q1 7.5 2.5 5 Q4 7.5 6 6" stroke="' + L + '" stroke-width="1.2" fill="none"/>';
  function leao(x, y, s, f, deitado) {
    var olho = deitado ? '<path d="M-5 -6 q2 1.8 4 0 M6 -6 q2 1.8 4 0" stroke="' + L + '" stroke-width="1.5" fill="none"/>' : '<ellipse cx="-3" cy="-6" rx="1.5" ry="1.8" fill="' + L + '"/><ellipse cx="8" cy="-6" rx="1.5" ry="1.8" fill="' + L + '"/>';
    var corpo = deitado
      ? '<ellipse cx="2" cy="1" rx="46" ry="4" opacity=".2"/><path d="M-36 -5 Q-54 -4 -53 -17" stroke="' + L + '" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M-36 -5 Q-54 -4 -53 -17" stroke="#d99a45" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M-56 -16 q-3 -8 4 -10 q5 5 1 11Z" fill="#8a4f22" ' + F + '/><path d="M-38 0 Q-44 -20 -24 -26 Q-4 -30 16 -26 L22 -9 L44 -8 Q49 -4 45 0Z" fill="#dfa14e" ' + K + '/><path d="M-37 -1 Q-38 -19 -23 -19 Q-9 -17 -12 -4 L-2 -4 Q2 -1 -1 0" fill="#d4943f" ' + F + '/><path d="M40 -6 v4 M44 -5 v3" stroke="' + L + '" stroke-width="1.2"/>'
      : '<ellipse cy="1" rx="38" ry="4" opacity=".2"/><path d="M-32 -30 Q-48 -30 -47 -12" stroke="' + L + '" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M-32 -30 Q-48 -30 -47 -12" stroke="#d99a45" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M-50 -13 q-2 8 4 10 q5 -5 1 -11Z" fill="#8a4f22" ' + F + '/><path d="M-21 -14 L-18 0 H-9 L-11 -16 M10 -16 L9 0 H18 L18 -18" fill="#c58938" ' + F + '/><path d="M-34 -22 Q-34 -38 -14 -37 Q6 -40 22 -34 L25 -14 L29 -3 Q29 0 25 0 H19 L14 -13 Q0 -9 -16 -14 L-24 -8 L-20 -3 Q-20 0 -24 0 H-31 L-35 -8Z" fill="#dfa14e" ' + K + '/>';
    return g(x, y, f ? [-s, s] : s, '<g class="an-resp">' + corpo + g(24, deitado ? -27 : -38, 1, CARA_LEAO + olho) + '</g>');
  }

  /* ---------- Pérsia ---------- */
  function touros(l) { return '<path d="M' + (-l - 3) + ' 18 V8 Q' + (-l - 12) + ' 10 ' + (-l - 15) + ' 14 L' + (-l - 19) + ' 11 Q' + (-l - 18) + ' 1 ' + (-l - 9) + ' 0 L' + (-l - 10) + ' -6 L' + (-l - 4) + ' 0 H' + (l + 4) + ' L' + (l + 10) + ' -6 L' + (l + 9) + ' 0 Q' + (l + 18) + ' 1 ' + (l + 19) + ' 11 L' + (l + 15) + ' 14 Q' + (l + 12) + ' 10 ' + (l + 3) + ' 8 V18Z" fill="#e0c78e" ' + F + '/><circle cx="' + (-l - 11) + '" cy="5" r="1.2" fill="' + L + '"/><circle cx="' + (l + 11) + '" cy="5" r="1.2" fill="' + L + '"/>'; }
  function coluna(x, topo, base, l) {
    var h = base - topo, s = '<rect x="' + (-l) + '" y="16" width="' + 2 * l + '" height="' + (h - 24) + '" fill="#f3e6c6" ' + K + '/>';
    for (var i = -l + 3; i < l; i += 3.6) s += '<path d="M' + f1(i) + ' 26 V' + (h - 10) + '" stroke="#cbb68a" stroke-width="1.2"/>';
    return g(x, topo, 1, s + '<path d="M' + (-l - 1) + ' 26 q-5 -3 0 -8 h' + (2 * l + 2) + ' q5 5 0 8Z" fill="#e3b23c" ' + F + '/>' + touros(l) + '<path d="M' + (-l) + ' ' + (h - 12) + ' Q' + (-l - 7) + ' ' + (h - 8) + ' ' + (-l - 8) + ' ' + h + ' H' + (l + 8) + ' Q' + (l + 7) + ' ' + (h - 8) + ' ' + l + ' ' + (h - 12) + 'Z" fill="#d8c08a" ' + F + '/>');
  }
  /* salão de Susã: friso esmaltado, cortinas brancas e azuis presas por cordões roxos e piso de mosaico (Ester 1:6) */
  function salaPersa() {
    var s = '<rect width="320" height="200" fill="#ecdcb6"/><rect width="320" height="16" fill="#2f8f94"/>', x, i;
    for (x = 8; x < 320; x += 16) s += '<path d="M' + x + ' 4 l5 4 -5 4 -5 -4Z" fill="#f2cf5b"/><circle cx="' + (x + 8) + '" cy="8" r="1.6" fill="#fff"/>';
    s += '<path d="M0 16 H320" ' + F + '/>';
    [84, 236].forEach(function (c, k) { var d = k ? 1 : -1; s += g(c, 18, [d, 1], '<path d="M-26 0 H27 V132 H6 Q12 100 8 80 Q-20 52 -26 0Z" fill="#f7f2e4" ' + F + '/><path d="M-10 0 Q-4 46 14 78 L15 132 M8 0 Q12 46 20 78 V132" stroke="#3a6fb5" stroke-width="5" fill="none"/><path d="M5 82 Q16 87 27 80" stroke="#7a3a9a" stroke-width="3.6" fill="none"/>'); });
    s += '<rect y="150" width="320" height="50" fill="#d9c39a"/>';
    for (i = 0; i < 5; i++) for (x = -20 + (i % 2) * 18; x < 330; x += 36) s += '<path d="M' + x + ' ' + (155 + i * 10) + ' l9 -4 9 4 -9 4Z" fill="' + ['#8a3a3a', '#f4ecd8', '#3a4a5a'][(i + Math.round(x / 36)) % 3 < 0 ? 0 : (i + Math.round(x / 36)) % 3] + '" opacity=".8"/>';
    return s + '<path d="M0 150 H320" ' + K + '/>' + coluna(24, 20, 152, 9) + coluna(296, 20, 152, 9);
  }
  /* trono persa de encosto alto, debaixo do dossel com franjas; assento a y - 23 (7 do degrau + 16) */
  function trono(x, y) {
    return g(x, y, 1, '<path d="M-40 -7 V-114 M40 -7 V-114" stroke="' + L + '" stroke-width="5.5"/><path d="M-40 -7 V-114 M40 -7 V-114" stroke="#e3b23c" stroke-width="3"/><path d="M-46 -128 H46 V-112 H-46Z" fill="#8a2f3a" ' + K + '/><path d="M-46 -120 H46" stroke="#f2cf5b" stroke-width="2.4"/><path d="M-44 -112 v5 M-36 -112 v5 M-28 -112 v5 M-20 -112 v5 M-12 -112 v5 M-4 -112 v5 M4 -112 v5 M12 -112 v5 M20 -112 v5 M28 -112 v5 M36 -112 v5 M44 -112 v5" stroke="#f2cf5b" stroke-width="2.2"/>' +
      '<path d="M-50 0 H50 V-7 H-50Z" fill="#e6d3a2" ' + K + '/><path d="M-18 -7 V-74 Q0 -82 18 -74 V-7Z" fill="#e3b23c" ' + K + '/><path d="M-13 -24 V-70 Q0 -76 13 -70 V-24Z" fill="#7a3a9a" ' + F + '/><path d="M-22 -7 V-40 H-16 V-7Z M22 -7 V-40 H16 V-7Z" fill="#c99a2e" ' + F + '/><path d="M-24 -40 h9 M24 -40 h-9" stroke="' + L + '" stroke-width="4.5" stroke-linecap="round"/>');
  }
  function cetro(x, y, rot, s) { return g(x, y, s, '<g transform="rotate(' + (rot || 0) + ')"><path d="M0 14 V-40" stroke="' + L + '" stroke-width="5" stroke-linecap="round"/><path d="M0 14 V-40" stroke="#f2cf5b" stroke-width="2.8" stroke-linecap="round"/><path d="M0 -40 q-7 -4 0 -13 q7 9 0 13Z" fill="#f2cf5b" ' + F + '/><circle cy="-40" r="2.6" fill="#c8402f" ' + F + ' stroke-width="1"/></g>'); }
  function taca(x, y, s) { return g(x, y, s, '<path d="M-7 -16 H7 Q7 -6 1.5 -4 L2 0 H6 V3 H-6 V0 H-2 L-1.5 -4 Q-7 -6 -7 -16Z" fill="#f2cf5b" ' + F + '/><path d="M-6 -13 H6" stroke="#7a2f2a" stroke-width="2"/>'); }
  function lampada(x, y, s) { return g(x, y, s, '<g class="an-pulsa"><circle cx="8" cy="-10" r="24" fill="#ffe08a" fill-opacity=".14"/><circle cx="12" cy="-10" r="14" fill="#fff0b8" fill-opacity=".22"/></g><path d="M-10 -2 Q-10 5 0 5 Q9 5 10 0 L16 -4 L12 -6 Q0 -4 -10 -2Z" fill="#c9774a" ' + F + '/>' + D.fogo(15, -5, .26)); }
  function raposa(x, y, s) { return g(x, y, s, '<g class="an-resp"><path d="M-14 -8 Q-34 -14 -38 -2 Q-28 5 -13 -3Z" fill="#d9732a" ' + F + '/><path d="M-38 -2 Q-36 -8 -31 -9 Q-32 -3 -30 1 Q-35 1 -38 -2Z" fill="#fff" ' + F + '/><path d="M-13 0 V-8 M-7 0 V-8 M9 0 V-8 M14 0 V-8" stroke="' + L + '" stroke-width="4"/><path d="M-16 -5 Q-17 -15 -4 -15 H9 L15 -21 L17 -26 L20 -22 L23 -26 L25 -20 Q32 -16 35 -12 Q28 -9 23 -10 Q18 -4 14 -4Z" fill="#d9732a" ' + F + '/><path d="M35 -12 Q28 -9 23 -10 L26 -14Z" fill="#fff"/><circle cx="24" cy="-17" r="1.3" fill="' + L + '"/><circle cx="35" cy="-12" r="1.4" fill="' + L + '"/></g>'); }
  /* deitado de lado, coberto com o manto. o: cor (manta), pele, cab (cor do turbante ou do cabelo), barba (cor), apoio: 'pedra' ou 'esteira' */
  function dorme(x, y, s, o) {
    var pele = o.pele || '#c98d62';
    return g(x, y, s, '<ellipse cx="8" cy="1" rx="52" ry="4.500" opacity=".2"/>' + (o.apoio === 'pedra' ? '<path d="M-45 1 Q-47 -9 -36 -10 Q-22 -11 -17 -5 L-16 1Z" fill="#aaa08c" ' + F + '/><path d="M-41 -4 q7 -3 12 -1" stroke="#fff" stroke-width="1.500" opacity=".5" fill="none"/>' : '<path d="M-48 3 L-42 -5 H60 L64 3Z" fill="#c9a064" ' + F + '/><path d="M-38 -5 L-42 3 M-22 -5 L-25 3 M36 -5 L38 3 M50 -5 L53 3" stroke="#8b6a3a" stroke-width="1.300"/><path d="M-42 -5 Q-42 -13 -30 -13 Q-18 -13 -17 -5Z" fill="#f1e2bd" ' + F + '/>') +
      '<g class="an-resp"><circle cx="-28" cy="-17" r="9.500" fill="' + pele + '" ' + K + '/><path d="M-30.500 -17 q2 1.600 4 0 M-24 -17.500 q1.600 1.400 3 .2 M-26 -13 q2 1.200 3.600 0" stroke="' + L + '" stroke-width="1.300" fill="none"/>' + (o.barba ? '<path d="M-30 -11 Q-20 -13 -18.500 -18 L-10 -11 Q-15 -4 -26 -6Z" fill="' + o.barba + '" ' + F + '/>' : '') +
      '<path d="M-37.500 -14 Q-41 -29 -28 -29 Q-20 -29 -18.500 -21 Q-28 -25 -32 -13Z" fill="' + (o.cab || '#2a1a10') + '" ' + F + '/><path d="M54 -8 q8 -1 8 4 q0 4 -8 3Z" fill="' + pele + '" ' + F + '/>' +
      '<path d="M-18 0 Q-21 -17 -5 -19 Q16 -23 34 -16 Q48 -18 54 -10 L56 0Z" fill="' + o.cor + '" ' + K + '/><path d="M-9 -17 Q-12 -8 -9 -1 M10 -20 Q8 -10 11 -1 M31 -16 Q28 -8 31 -1" stroke="' + (o.lista || '#fff') + '" stroke-width="2" opacity=".5" fill="none"/></g>');
  }
  /* braço a mais, por cima da roupa (dentro da pessoa): d = caminho a partir do ombro, com a mão no fim */
  function braco(d, cor, pele) { var p = d.split(' L').pop().split(' '); return '<path d="' + d + '" fill="none" stroke="' + L + '" stroke-width="7.500" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + cor + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.600" fill="' + (pele || '#c98d62') + '" ' + F + '/>'; }
  /* a pessoa na posição "baixo" sem o braço direito, para receber um R.braco */
  function semBraco(fig) { return fig.replace(/<path d="M6 -34 L10 -16"[^>]*>/g, '').replace(/<circle cx="10" cy="-16"[^>]*>/, ''); }
  /* dois que se abraçam: a (olhando para a direita) e b (olhando para a esquerda), cada um uma pessoa em D.P(0,0) sem escala */
  function abraco(x, y, s, a, b, corA, corB, pA, pB) {
    return g(x, y, s, g(10, 0, [-1, 1], semBraco(b)) + g(-10, 0, 1, semBraco(a)) + g(-10, 0, 1, braco('M6 -33 L17 -28 L27 -31', corA, pA)) + g(10, 0, [-1, 1], braco('M6 -29 L17 -22 L27 -24', corB, pB)));
  }
  /* faz quem anda balançar de leve, cada um no seu passo */
  function anda(s, i) { return '<g class="an-anda" style="animation-delay:-' + ((i || 0) * .17 % .8).toFixed(2) + 's">' + s + '</g>'; }

  /* ---------- Judá e Israel no tempo dos reis (Fase 16) ---------- */
  /* o templo de Salomão: alto, de pedra clara, com as colunas de bronze Jaquim e Boaz e o pátio */
  var COL_BRONZE = function (x) { return '<path d="M' + (x - 5) + ' 118 V56 H' + (x + 5) + ' V118Z" fill="#b5793a" ' + F + '/><path d="M' + (x - 8) + ' 56 q0 -11 8 -12 q8 1 8 12Z" fill="#d99a4e" ' + F + '/><path d="M' + (x - 7) + ' 51 h14" stroke="#7a4a24" stroke-width="1.300"/>'; };
  function templo(ceu) { return D.ceu(ceu || 'day') + '<path d="M-4 126 V92 H324 V126Z" fill="#e0cb9a" ' + K + '/><path d="M0 103 H320 M0 114 H320 M22 92 V103 M62 92 V103 M44 103 V114 M84 103 V114 M20 114 V126 M66 114 V126 M250 92 V103 M292 92 V103 M236 103 V114 M272 103 V114 M252 114 V126 M296 114 V126" stroke="#bfa470" stroke-width="1.300"/>' +
    '<path d="M104 122 V34 H216 V122Z" fill="#f3e6c8" ' + K + '/><path d="M98 34 v-10 H222 v10Z" fill="#e8b23a" ' + K + '/><path d="M104 52 H128 M192 52 H216 M104 70 H126 M194 70 H216 M104 88 H126 M194 88 H216 M104 104 H126 M194 104 H216" stroke="#d3c096" stroke-width="1.400"/><path d="M142 122 V54 H178 V122Z" fill="#c9962e" ' + K + '/><path d="M160 54 V122 M146 62 h10 v22 h-10Z M164 62 h10 v22 h-10Z M146 90 h10 v26 h-10Z M164 90 h10 v26 h-10Z" fill="none" stroke="#8a5f1a" stroke-width="1.600"/>' + COL_BRONZE(130) + COL_BRONZE(190) +
    '<path d="M0 126 H320 V200 H0Z" fill="#dcc79a"/><path d="M0 126 H320" ' + K + '/><path d="M94 128 v-6 H226 v6Z M86 135 v-7 H234 v7Z" fill="#efe0bc" ' + K + '/><path d="M0 150 H320 M0 170 H320 M56 126 L36 150 M264 126 L284 150 M70 150 L52 170 M160 150 V170 M250 150 L268 170" stroke="#c0a872" stroke-width="1.400"/>'; }
  /* cavalo de lado, olhando para a direita */
  function cavalo(x, y, s, cor, crina) {
    return g(x, y, s, '<path d="M-20 -22 L-22 0 M-13 -20 L-12 0 M12 -20 L11 0 M19 -22 L22 0" stroke="' + L + '" stroke-width="7.5" stroke-linecap="round"/><path d="M-20 -22 L-22 -1 M-13 -20 L-12 -1 M12 -20 L11 -1 M19 -22 L22 -1" stroke="' + cor + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M-25 -34 Q-38 -30 -34 -10" fill="none" stroke="' + (crina || '#2f2018') + '" stroke-width="5" stroke-linecap="round"/><path d="M-26 -30 Q-26 -42 -10 -41 H8 Q16 -44 22 -58 L28 -66 L31 -60 Q44 -52 46 -46 Q44 -40 36 -42 Q32 -44 30 -40 Q28 -20 18 -18 H-16 Q-26 -20 -26 -30Z" fill="' + cor + '" ' + K + '/>' +
      '<path d="M27 -65 Q14 -58 10 -42 Q20 -46 24 -56Z" fill="' + (crina || '#2f2018') + '"/><circle cx="34" cy="-54" r="1.7" fill="' + L + '"/><path d="M41 -42 L38 -56" stroke="#5a4a3a" stroke-width="2.4"/>');
  }
  /* carro de duas rodas puxado por um cavalo; de fogo, é todo de chamas (2 Reis 6:17) */
  function carro(x, y, s, fogo, f) {
    var a = fogo ? '#ff9a2e' : '#8a5a32', b = fogo ? '#ffd54a' : '#7d8790', l = fogo ? '#b5441a' : L;
    var raios = [0, 45, 90, 135].map(function (r) { return '<path d="M-15 -12 H7" stroke="' + l + '" stroke-width="2" transform="rotate(' + r + ' -4 -12)"/>'; }).join('');
    var p = '<path d="M0 -20 L58 -32" stroke="' + l + '" stroke-width="5"/><path d="M0 -20 L58 -32" stroke="' + a + '" stroke-width="2.6"/>' + cavalo(62, 0, 1, fogo ? '#ffb23e' : '#7a4a30', fogo ? '#ff6a1f' : 0) +
      '<path d="M-24 -40 Q-6 -36 14 -46 L16 -12 H-22Z" fill="' + b + '" ' + K + '/><path d="M-20 -31 Q-4 -28 14 -35 M-20 -21 H15" stroke="' + l + '" stroke-width="1.8" opacity=".6" fill="none"/><circle cx="-4" cy="-12" r="12" fill="none" stroke="' + l + '" stroke-width="6"/><circle cx="-4" cy="-12" r="12" fill="none" stroke="' + a + '" stroke-width="2.8"/>' + raios;
    if (fogo) p = '<g class="an-pulsa"><ellipse cx="32" cy="-28" rx="74" ry="42" fill="#ffd54a" opacity=".22"/><ellipse cx="32" cy="-26" rx="58" ry="32" fill="#fff1b0" opacity=".3"/></g>' + D.fogo(-16, -34, .62) + D.fogo(4, -38, .7) + D.fogo(50, -36, .55) + D.fogo(-30, -14, .5) + p.split(L).join('#b5441a') + D.fogo(76, -62, .32) + D.fogo(28, -8, .35);
    return g(x, y, f ? [-s, s] : s, p);
  }
  /* soldado sírio (arameu): capacete de bronze em ponta, túnica curta, escudo redondo e lança em pé */
  function sirio(cor, f, sem) {
    var h = D.P(0, 0, { c: cor || '#8a4a3a', b: '#5a3a24', k: 1, h: 0, d: true, a: sem ? 'baixo' : 'segura', f: f });
    return veste(h, barra('#5a3a24', '#e0b860') + '<path d="M-10.8 -50 Q-10 -60 0 -70 Q10 -60 10.8 -50 Q0 -55 -10.800 -50Z" fill="#c9a24a" ' + F + '/><path d="M-10.500 -51 Q0 -56 10.500 -51" stroke="#8a6a24" stroke-width="2" fill="none"/>' +
      (sem ? '' : '<path d="M13 -74 V0" stroke="' + L + '" stroke-width="4.400"/><path d="M13 -74 V0" stroke="#8a5a32" stroke-width="2.200"/><path d="M13 -86 l3.800 12 h-7.600Z" fill="#c3ccd3" ' + F + '/><circle cx="-8" cy="-22" r="9.500" fill="#a8702f" ' + F + '/><circle cx="-8" cy="-22" r="5.500" fill="none" stroke="#e0b860" stroke-width="1.500"/><circle cx="-8" cy="-22" r="2" fill="#e0b860"/>'));
  }

  /* ---------- Judeia e Galileia no tempo de Jesus (Fase 16) ---------- */
  /* coluna alta do pátio do templo: x no meio, do topo até a base, l = meia largura */
  var colunata = function (x, y0, y1, l) { return '<path d="M' + (x - l) + ' ' + y1 + ' V' + y0 + ' H' + (x + l) + ' V' + y1 + 'Z" fill="#fffaf0" ' + F + '/><path d="M' + (x + l * .3) + ' ' + y0 + ' V' + y1 + '" stroke="#d9c9a4" stroke-width="' + (l * .7) + '"/><path d="M' + (x - l - 3) + ' ' + y0 + ' v-7 h' + (l * 2 + 6) + ' v7Z" fill="#e8b23a" ' + F + '/><path d="M' + (x - l - 3) + ' ' + y1 + ' v-6 h' + (l * 2 + 6) + ' v6Z" fill="#efe0bc" ' + F + '/>' ; };
  /* o pórtico de Salomão: colunas altas, teto de cedro, o pátio ao fundo */
  var portico = function (ceu) { return D.ceu(ceu || 'day') + '<path d="M96 130 V74 H224 V130Z" fill="#fbf4e2" ' + K + '/><path d="M90 74 v-9 H230 v9Z" fill="#e8b23a" ' + K + '/><path d="M146 128 V88 H174 V128Z" fill="#7a3f6a" ' + F + '/><path d="M112 128 V80 M130 128 V80 M190 128 V80 M208 128 V80" stroke="#d9c9a4" stroke-width="6"/><path d="M0 130 H320 V200 H0Z" fill="#dccba4"/><path d="M0 130 H320" ' + K + '/><path d="M0 0 H320 V24 H0Z" fill="#8a5a32"/><path d="M0 24 H320" ' + K + '/><path d="M20 0 V24 M60 0 V24 M100 0 V24 M140 0 V24 M180 0 V24 M220 0 V24 M260 0 V24 M300 0 V24" stroke="#5e3b1d" stroke-width="3"/>' + colunata(26, 34, 142, 10) + colunata(88, 34, 142, 10) + colunata(232, 34, 142, 10) + colunata(294, 34, 142, 10) +
  '<path d="M0 162 H320 M0 182 H320 M50 142 L36 162 M130 130 L124 162 M200 130 L206 162 M276 142 L290 162 M80 162 L68 182 M164 162 V182 M250 162 L262 182" stroke="#bfa97a" stroke-width="1.600" fill="none"/>'; };
  /* romano de rosto barbeado, com couraça e capacete; chefe = centurião (crista atravessada, capa) */
  function romano(o) {
    o = o || {}; var ch = o.chefe, c = o.c || (ch ? '#b8362e' : '#a8583a');
    return veste(D.P(0, 0, { c: c, b: '#6b4423', k: o.k || 0, h: o.h || 1, a: o.a || 'baixo', s: o.s, f: o.f }),
      '<path d="M-11.600 -12 H11.600 L12.300 -4 H-12.300Z" fill="#8a5a32" stroke="' + L + '" stroke-width="1.100"/><path d="M-8 -12 L-8.500 -4 M-4 -12 V-4 M0 -12 V-4 M4 -12 V-4 M8 -12 L8.500 -4" stroke="#e8c88a" stroke-width="1.300"/>' +
      '<path d="M-6.600 -37.600 Q0 -33 6.600 -37.600 L7.600 -20 Q0 -17.500 -7.600 -20Z" fill="' + (ch ? '#cfa04a' : '#aab4bd') + '" ' + F + '/><path d="M-6.800 -32 Q0 -29 6.800 -32 M-7.100 -27.500 Q0 -24.500 7.100 -27.500 M-7.400 -23.500 Q0 -20.500 7.400 -23.500" stroke="' + (ch ? '#8a5f1a' : '#6d7882') + '" stroke-width="1.200" fill="none"/>' +
      (ch ? '<circle cx="-3.400" cy="-29.500" r="1.700" fill="#f6e3a0" stroke="' + L + '" stroke-width=".800"/><circle cx="3.400" cy="-29.500" r="1.700" fill="#f6e3a0" stroke="' + L + '" stroke-width=".800"/>' : '') +
      (o.semElmo ? '' : (ch ? '<path d="M-15 -58 Q-14 -75 0 -75 Q14 -75 15 -58 Q8 -65 0 -65 Q-8 -65 -15 -58Z" fill="#c8402f" ' + F + '/><path d="M-11 -62 L-12.500 -68 M-6 -65 L-7 -72.500 M0 -65.500 V-74 M6 -65 L7 -72.500 M11 -62 L12.500 -68" stroke="#7a2018" stroke-width="1.200"/>' : '') +
        '<path d="M-10.800 -47 Q-12 -63 0 -63 Q12 -63 10.800 -47 L8.400 -41 L8 -50.500 Q4 -53 0 -53 Q-4 -53 -8 -50.500 L-8.400 -41Z" fill="' + (ch ? '#d9b45a' : '#b9c2ca') + '" ' + F + '/><path d="M-9.800 -54.500 Q0 -58 9.800 -54.500" stroke="' + (ch ? '#8a5f1a' : '#6d7882') + '" stroke-width="1.500" fill="none"/>'));
  }
  /* mulher em luto ou idosa, homem comum da Galileia: cores e tecidos da época; i = variação */
  function galileu(i, s, a, f, o) {
    var c = [['#6b8a5a', '#3f5535'], ['#8a6a9a', '#5a4068'], ['#c9974a', '#8a5f1f'], ['#4f8a8a', '#2c5656'], ['#a8683a', '#6a3d1c'], ['#a8486a', '#6a2840'], ['#7a86a0', '#4a546e']][i % 7];
    var m = i % 2 === 1;
    return veste(D.P(0, 0, Object.assign({ c: c[0], b: '#5a3a1c', m: m, v: m ? ['#e9d8b4', '#f1e6cf', '#d9c4a0'][i % 3] : 0, k: (i + 1) % 3, h: i % 4, d: !m && i % 4 !== 2, u: !m && i % 3 === 0 ? '#efe3c8' : 0, a: a || 'baixo', s: s, f: f }, o || {})), barra(c[1], '#e8d3a0'));
  }

  /* oliveira: tronco grosso e torcido, copa verde-prateada */
  function oliveira(x, y, s) {
    return g(x, y, s, '<ellipse cx="3" cy="1" rx="24" ry="3.600" opacity=".16"/><g class="an-vento"><path d="M-9 0 Q-3 -9 -8 -19 Q-11 -26 -17 -30 L-12 -33 Q-5 -28 -2 -23 Q1 -31 9 -36 L14 -32 Q6 -26 5 -17 Q4 -8 10 0Z" fill="#8a7458" ' + K + '/><path d="M-3 -2 Q1 -10 -2 -19 M3 -3 Q1 -9 3 -15" stroke="#5f4d38" stroke-width="1.500" fill="none"/>' +
      '<path d="M-28 -32 Q-36 -44 -23 -50 Q-19 -63 -4 -59 Q10 -67 20 -55 Q34 -52 28 -39 Q27 -29 14 -31 Q4 -26 -6 -31 Q-19 -25 -28 -32Z" fill="#8a9f6c" ' + K + '/><path d="M-21 -42 l6 -3 M-12 -52 l6 -2 M-3 -42 l6 -3 M7 -53 l6 -1 M14 -43 l6 -2 M-14 -35 l6 -2 M5 -35 l6 -2" stroke="#c3d0a8" stroke-width="2" stroke-linecap="round"/><path d="M-8 -46 l5 2 M3 -48 l5 2 M18 -49 l4 2" stroke="#5f7548" stroke-width="1.800" stroke-linecap="round"/></g>'); }
  /* janela alta e pequena da época: só a abertura na parede, com uma folha de madeira (não havia vidro nas casas) */
  function janela(x, y, w, h, fundo, dentro) {
    return '<path d="M' + x + ' ' + (y + h) + ' V' + (y + w / 2) + ' a' + (w / 2) + ' ' + (w / 2) + ' 0 0 1 ' + w + ' 0 V' + (y + h) + 'Z" fill="' + (fundo || '#a9dcf2') + '" ' + K + '/>' + (dentro || '') + '<path d="M' + (x + w) + ' ' + (y + w * .42) + ' l' + (w * .42) + ' -5 v' + (h - w * .42 + 9) + ' l' + (-w * .42) + ' -4Z" fill="#8a5a32" ' + F + '/><path d="M' + (x + w * 1.21) + ' ' + (y + w * .42 - 1) + ' v' + (h - w * .42 + 1) + '" stroke="#5e3b1d" stroke-width="1.400"/><path d="M' + (x - 5) + ' ' + (y + h) + ' h' + (w + 10) + ' v5 h' + (-w - 10) + 'Z" fill="#c9a66a" ' + F + '/>'; }

  /* ---------- Jerusalém no tempo de Jesus e dos apóstolos (Fase 19) ---------- */
  /* o templo no alto, visto da cidade */
  function temploAlto(x, y, s) {
    return g(x, y, s, '<path d="M-58 0 V-20 H58 V0Z" fill="#ead9ae" ' + K + '/><path d="M-48 -2 V-14 M-36 -2 V-14 M-24 -2 V-14 M24 -2 V-14 M36 -2 V-14 M48 -2 V-14" stroke="#c4ab78" stroke-width="3"/><path d="M-21 -14 V-52 H21 V-14Z" fill="#fdf7e6" ' + K + '/><path d="M8 -51 H20 V-15 H8Z" opacity=".07"/><path d="M-24 -52 V-58 H24 V-52Z" fill="#e8b23a" ' + F + '/><path d="M-7 -14 V-40 H7 V-14Z" fill="#b5793a" ' + F + '/><path d="M-15 -14 V-48 M15 -14 V-48" stroke="#e0cfa4" stroke-width="4"/>');
  }
  /* rua de Jerusalém: o templo ao fundo, casas de pedra com terraço e o chão de lajes. noite escurece tudo menos as pessoas */
  function jerusalem(ceu, noite) {
    var luzes = noite ? '<rect width="320" height="200" fill="#0c1430" opacity=".5"/>' + [[37.5, 111], [95.2, 123], [248.6, 120], [311, 109.5]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="13" fill="#ffcf6a" opacity=".25"/><rect x="' + (p[0] - 3.5) + '" y="' + (p[1] - 5) + '" width="7" height="10" rx="3" fill="#ffd98a" ' + F + '/>'; }).join('') : '';
    return D.ceu(ceu || 'day') + '<path d="M0 112 Q70 88 160 92 T320 104 V150 H0Z" fill="#cfc08c" ' + K + '/>' + temploAlto(166, 104, .92) + oliveira(92, 112, .42) + oliveira(236, 110, .44) + muro(0, 136, 320, 24, '#e2cfa0', true) +
      E.casa(-10, 152, 64, 66, '#ead5a6', '#a8584a') + E.casa(56, 150, 52, 46, '#dcc08c') + E.casa(212, 150, 48, 50, '#e6cd9c', '#5a7a8a') + E.casa(262, 152, 66, 68, '#efe0bc') +
      '<path d="M0 150 Q160 144 320 150 V200 H0Z" fill="#d9c79c"/><path d="M0 150 Q160 144 320 150" fill="none" ' + K + ' stroke-width="1.800"/><path d="M0 164 Q160 158 320 164 M0 181 Q160 176 320 181 M46 150 L30 164 M108 148 L100 161 M168 147 V160 M228 148 L236 161 M284 149 L298 164 M70 162 L58 179 M136 160 L130 177 M200 160 L206 177 M262 162 L274 179 M24 181 L12 200 M98 178 L88 200 M168 177 V200 M238 178 L248 200 M304 180 L318 200" stroke="#b9a577" stroke-width="1.500" fill="none"/>' + luzes;
  }
  /* a sala de cima: paredes de pedra rebocada, vigas de madeira, janelas estreitas e chão com esteiras */
  function sala(noite, luz) {
    var f = noite ? '#2c3562' : '#a9dcf2', est = noite ? '<circle cx="52" cy="62" r="1.400" fill="#fff"/><circle cx="60" cy="72" r="1.100" fill="#fff"/>' : '';
    var est2 = noite ? '<circle cx="262" cy="66" r="1.400" fill="#fff"/><circle cx="270" cy="56" r="1.100" fill="#fff"/>' : '';
    return '<rect width="320" height="200" fill="' + (luz ? '#f3dfae' : noite ? '#c4a274' : '#e6d1a2') + '"/><path d="M0 46 H320 M0 74 H320 M0 102 H320 M0 128 H320 M30 26 V46 M104 26 V46 M190 26 V46 M286 26 V46 M84 46 V74 M150 46 V74 M226 46 V74 M20 74 V102 M118 74 V102 M202 74 V102 M300 74 V102 M76 102 V128 M160 102 V128 M240 102 V128" stroke="' + (noite ? '#a98a5c' : '#cdb581') + '" stroke-width="1.500"/>' +
      janela(42, 44, 26, 42, f, est) + janela(252, 44, 26, 42, f, est2) +
      '<path d="M0 13 H320" stroke="' + L + '" stroke-width="15"/><path d="M0 13 H320" stroke="#7a5230" stroke-width="10.500"/>' + [20, 76, 132, 188, 244, 300].map(function (x) { return '<circle cx="' + x + '" cy="25" r="6" fill="#8a6640" ' + K + ' stroke-width="1.800"/>'; }).join('') +
      '<rect y="146" width="320" height="54" fill="' + (noite ? '#8f6f48' : '#b58d5c') + '"/><path d="M0 146 H320" ' + K + '/><path d="M0 164 H320 M0 183 H320 M58 146 L46 164 M146 146 L142 164 M236 146 L244 164 M96 164 L86 183 M194 164 L198 183 M286 164 L300 183" stroke="' + (noite ? '#765835' : '#94703f') + '" stroke-width="1.500"/>';
  }
  /* anjo: veste branca com barra dourada e luz */
  function anjo(s, a, f) { return veste(D.P(0, 0, { c: '#fffaf0', b: '#e8b23a', k: 0, h: 2, l: 1, w: 1, a: a || 'baixo', s: s || 1, f: f }), barra('#f3e0a4', '#c99a2e')); }
  /* Pedro: túnica azul de barra escura, cabelo e barba grisalhos */
  function pedro(s, a, f, o) { return veste(D.P(0, 0, Object.assign({ c: '#6c8fb3', b: '#a0703f', k: 1, h: 3, d: true, a: a || 'baixo', s: s || 1, f: f }, o || {})), barra('#3f5f86', '#efe0bc')); }
  /* túmulo cavado na rocha (x = meio da porta, y = chão); px = quanto a pedra redonda já rolou: 0 fechado, 58 aberto */
  function tumulo(x, y, px, luz) {
    return g(x, y, 1, '<path d="M-98 0 C-106 -66 -64 -112 6 -114 C78 -114 122 -82 118 0Z" fill="#c4b595" ' + K + '/><path d="M-58 -70 Q-32 -94 -2 -96 M48 -90 Q78 -78 88 -52 M-76 -28 q8 -10 6 -22" stroke="#8f8064" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M-90 -18 q22 -7 40 -2 M-84 -44 q18 -10 32 -6 M-58 -82 q12 -4 22 2 M46 -60 q22 -8 42 0 M54 -30 q26 -8 56 0 M28 -100 q12 0 20 8" stroke="#a89873" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M-66 -78 q-4 -10 2 -13 q3 5 0 13 M78 -92 q-2 -11 5 -12 q2 6 -2 12 M-48 -90 q-1 -8 5 -9 q1 5 -3 9" fill="#7f9a5a" ' + F + '/><path d="M-34 0 V-44 Q-30 -72 0 -72 Q30 -72 34 -44 V0Z" fill="#b3a37f" ' + F + '/><path d="M-26 0 V-38 Q-24 -64 0 -64 Q24 -64 26 -38 V0Z" fill="#241c16" ' + K + '/>' +
      (luz ? '<g class="an-pulsa"><path d="M-21 0 V-36 Q-18 -59 0 -59 Q18 -59 21 -36 V0Z" fill="#ffe9a8" opacity=".6"/></g>' : '') + (px >= 40 ? '<path d="M-20 -8 H20 V0 H-20Z" fill="#8f8064" ' + F + '/><path d="M-13 -9 q8 -5 15 -1 q7 -3 9 2Z" fill="#fbf7ea" ' + F + '/>' : '') +
      '<path d="M-40 1 H104" stroke="#7d705a" stroke-width="5" stroke-linecap="round"/><g transform="translate(' + px + ' -29) rotate(' + (px * 2) + ')"><circle r="29" fill="#a89a80" ' + K + '/><path d="M-16 -12 q6 -7 14 -6 M9 12 q7 -2 9 -9 M-9 13 l7 5 M6 -16 l6 5" stroke="#6d6250" stroke-width="2.400" fill="none" stroke-linecap="round"/></g>');
  }

  return { g: g, veste: veste, barra: barra, xale: xale, LISTRAS: LISTRAS, bebe: bebe, noTrono: noTrono, reiPersa: reiPersa, reiBabilonia: reiBabilonia, rainha: rainha, guarda: guarda, ceifeiro: ceifeiro,
    carvalho: carvalho, altar: altar, carneiro: carneiro, jumento: jumento, montado: montado, cevada: cevada, FEIXE: FEIXE, muro: muro, jerico: jerico, raabe: raabe, jericoCaida: jericoCaida, babilonia: babilonia, eufrates: eufrates, zigurate: zigurate,
    salaBabilonia: salaBabilonia, cama: cama, leao: leao, coluna: coluna, salaPersa: salaPersa, trono: trono, cetro: cetro, taca: taca, lampada: lampada, raposa: raposa, anda: anda, dorme: dorme, braco: braco, semBraco: semBraco, abraco: abraco,
    templo: templo, cavalo: cavalo, carro: carro, sirio: sirio, colunata: colunata, portico: portico, romano: romano, galileu: galileu, oliveira: oliveira, janela: janela,
    temploAlto: temploAlto, jerusalem: jerusalem, sala: sala, anjo: anjo, pedro: pedro, tumulo: tumulo };
})();
