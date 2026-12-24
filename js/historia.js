/* A história completa da Bíblia, em 9 partes e 93 cenas.
   Cada cena: t título, r referência, x texto, v versículo, vr referência do versículo, s desenho.
   a (cena posta depois): a partir de que semana ela pode virar aula de domingo. Ver CENA_DA_SEMANA, abaixo. */
var PARTES = (function () {
  var d = D;
  var deitado = function (x, y, o) { return '<g transform="rotate(-90 ' + x + ' ' + y + ')">' + d.P(x, y, o) + '</g>'; };
  var altar = function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')">' + d.pedra(-10, -6, 10) + d.pedra(10, -6, 10) + d.pedra(0, -18, 11, '#b8ad9a') + '</g>'; };

  /* ---------- peças das cenas que vieram dos jogos (mesmos personagens e lugares) ---------- */
  var K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  var g = function (x, y, s) { return '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>'; };
  var UVAS = function (x, y, s) { var u = ''; [5, 6, 5, 5, 4, 3, 2, 1].forEach(function (n, l) { for (var i = 0; i < n; i++) u += '<circle cx="' + ((i - (n - 1) / 2) * 7.4).toFixed(1) + '" cy="' + (7 + l * 6.4).toFixed(1) + '" r="4.6" fill="' + ['#7a3f9a', '#8d4fb0', '#6a3388'][(i + l) % 3] + '" stroke="#3a1f52" stroke-width="1.2"/>'; });
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + u + '<path d="M-2 4 q-20 4 -28 -10 q12 0 13 -8 q11 3 15 18Z M3 4 q18 7 28 -5 q-10 -3 -10 -10 q-13 0 -18 15Z" fill="#6aa84f" ' + K + ' stroke-width="1.8"/></g>'; };
  var KF = 'stroke="#22303c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  /* o pátio do templo e o menino Jesus nas mantas (Simeão e Ana) */
  var PATIO = function (ceu) { var col = '', lado = ''; [118, 138, 182, 202].forEach(function (x) { col += '<path d="M' + (x - 5) + ' 118 V52 H' + (x + 5) + ' V118Z" fill="#fffaf0" ' + KF + '/><path d="M' + (x - 7) + ' 52 v-5 h14 v5Z" fill="#e8b23a" ' + KF + '/>'; });
    [8, 34, 60, 260, 286, 312].forEach(function (x) { lado += '<path d="M' + (x - 5) + ' 128 V84 H' + (x + 5) + ' V128Z" fill="#f6edd8" ' + KF + '/>'; });
    return d.ceu(ceu || 'day') + '<path d="M-4 128 V72 H78 V128Z M242 128 V72 H324 V128Z" fill="#d9c49a" ' + K + '/>' + lado + '<path d="M-6 84 V70 H82 V84Z M238 84 V70 H326 V84Z" fill="#efe0bc" ' + K + '/><path d="M96 128 V34 H224 V128Z" fill="#f7efdc" ' + K + '/><path d="M90 34 V24 H230 V34Z" fill="#e8b23a" ' + K + '/><path d="M96 24 l5 -8 5 8 M116 24 l5 -8 5 8 M136 24 l5 -8 5 8 M157 24 l5 -8 5 8 M178 24 l5 -8 5 8 M198 24 l5 -8 5 8 M214 24 l5 -8 5 8" fill="#e8b23a" ' + KF + '/>' + col +
      '<path d="M147 122 V58 H173 V122Z" fill="#7a3f6a" ' + K + '/><path d="M153 60 V120 M160 60 V120 M167 60 V120" stroke="#a8659a" stroke-width="2"/><path d="M144 58 H176" stroke="#e8b23a" stroke-width="5"/><path d="M84 128 V121 H236 V128Z M72 136 V128 H248 V136Z M60 144 V136 H260 V144Z" fill="#e6d8b6" ' + K + '/><path d="M0 144 H320 V200 H0Z" fill="#dccba4"/><path d="M0 144 H320" ' + K + '/><path d="M0 160 H320 M0 180 H320 M50 144 L36 160 M130 144 L124 160 M200 144 L206 160 M276 144 L290 160 M80 160 L68 180 M164 160 V180 M250 160 L262 180 M30 180 L14 200 M118 180 L110 200 M212 180 L220 200 M306 180 L322 200" stroke="#bfa97a" stroke-width="1.600" fill="none"/>'; };
  var MENINO = function (x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + '<path d="M-13 1 Q-14 -8 -5 -8 H7 Q17 -7 16 0 Q15 8 5 8 H-5 Q-12 8 -13 1Z" fill="#fbf6e6" ' + K + '/><path d="M-1 -7 L4 8 M7 -8 L11 6" stroke="#c9b98a" stroke-width="1.500"/><circle cx="-9" cy="-1" r="6" fill="#d9a27a" ' + KF + '/><path d="M-12 -1 q1.300 1.200 2.600 0 M-8 -1 q1.300 1.200 2.600 0 M-10 2 q1.200 1 2.400 0" stroke="#22303c" stroke-width="1" fill="none"/><path d="M-14 -4 Q-9 -10 -4 -4" stroke="#3a2418" stroke-width="2.200" fill="none"/>' + '</g>'; };
  /* a pessoa de joelhos */
  var JOELHO = function (x, y, s, cor, o) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + -s + ' ' + s + ')"><path d="M-27 0 Q-27 -11 -10 -13 L10 -12 Q14 -4 12 0Z" fill="' + cor + '" ' + K + '/><clipPath id="cena-joelho"><rect x="-60" y="-120" width="120" height="101"/></clipPath><g transform="translate(0 12)"><g clip-path="url(#cena-joelho)">' + d.P(0, 0, o) + '</g></g></g>'; };
  /* a barra bordada da roupa, o poço, a giesta, o templo de Salomão, a lira e a harpa (Agar, a sunamita e Josafá) */
  var BAR = function (c, d) { return '<path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="' + c + '" stroke="#22303c" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="' + d + '" stroke-width="1.2" fill="none"/>'; };
  var ROUPA = function (x, y, s, o, mais) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (o.f ? -s : s) + ' ' + s + ')">' + d.P(0, 0, Object.assign({}, o, { f: 0 })).slice(0, -8) + mais + '</g></g></g>'; };
  var PECA = function (x, y, s, p) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + p + '</g>'; };
  var POCO = '<g transform="translate(0 0)"><ellipse cy="4" rx="34" ry="8" opacity=".16"/><ellipse cy="-9" rx="28" ry="9" fill="#b8a884" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><ellipse cy="-9" rx="20" ry="6" fill="#4a97cc" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><g class="jg-onda"><path d="M-11 -9 q5 -2 10 0 M2 -7 q4 -2 8 0" stroke="#e2f3fc" stroke-width="1.5" fill="none"/></g><path d="M-27 0.1 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#cbbd9c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-19.2 2.1 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#b8a884" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-11.4 3.5 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#d6caac" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-3.6000000000000014 4 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#cbbd9c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M4.199999999999999 3.5 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#b8a884" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M12 2.1 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#d6caac" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M19.799999999999997 0.1 v-9 q4 -3 7.6 0 v9 q-4 3 -7.6 0Z" fill="#cbbd9c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></g>';
  var GIESTA = '<g transform="translate(0 0)"><ellipse cx="4" cy="1" rx="36" ry="5" opacity=".16"/><g class="an-vento"><path d="M0 0 Q-7.8 -12 -26 -20" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M-26 -20 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#7a9150" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q-5.4 -20.4 -18 -34" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M-18 -34 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#8fa35a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q-2.4 -26.4 -8 -44" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M-8 -44 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#7a9150" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q1.2 -27.6 4 -46" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M4 -46 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#8fa35a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q4.2 -24 14 -40" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M14 -40 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#7a9150" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q6.6 -18 22 -30" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M22 -30 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#8fa35a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q8.4 -10.8 28 -18" stroke="#5e6b3a" stroke-width="2.4" fill="none"/><path d="M28 -18 q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="#7a9150" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></g></g>';
  var ODRE = '<g transform="translate(0 0)"><g transform="rotate(0)"><path d="M-14 4 Q-22 -8 -10 -18 Q-2 -23 3 -29 L9 -25 Q6 -18 13 -10 Q18 4 8 8 Q-4 12 -14 4Z" fill="#8a5a32" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M2 -27 l7 4" stroke="#e6d3a4" stroke-width="3"/><path d="M-10 -4 q4 -8 12 -10" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/></g></g>';
  var CAMA_M = '<g transform="translate(0 0)"><path d="M-50 0 v-14 M46 0 v-14" stroke="#22303c" stroke-width="8.5" stroke-linecap="round"/><path d="M-50 0 v-14 M46 0 v-14" stroke="#8a5a32" stroke-width="4.6" stroke-linecap="round"/><path d="M-56 -12 V-34 Q-51 -39 -46 -34 V-22 H52 V-12Z" fill="#a8703c" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-46 -21 H52 V-29 Q0 -32 -46 -29Z" fill="#f4ecd8" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-46 -28 Q-46 -38 -34 -38 Q-22 -38 -21 -29Z" fill="#f6e9c4" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-28" cy="-40" r="8.5" fill="#c98d62" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-36.5 -40 Q-37 -50 -28 -50 Q-20 -50 -19.5 -42 Q-28 -47 -31 -38Z" fill="#2e1d14" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-29 -41 q1.8 1.4 3.6 0 M-23.5 -41 q1.2 1.2 2.6 .2" stroke="#22303c" stroke-width="1.3" fill="none"/><path d="M-18 -24 Q-18 -38 -4 -38 Q18 -40 34 -34 Q44 -36 47 -29 L48 -19 Q18 -15 -18 -20Z" fill="#5a8ab0" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-10 -36 L-9 -21 M8 -38 L9 -19 M26 -36 L27 -19" stroke="#dcebf5" stroke-width="1.6"/></g>';
  var LIRA = '<path d="M-8 -14 Q-12 -28 -9 -36 M8 -14 Q14 -28 11 -38 M-11 -36 L13 -39" stroke="#22303c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-8 -14 Q-12 -28 -9 -36 M8 -14 Q14 -28 11 -38 M-11 -36 L13 -39" stroke="#a8703c" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-9 -16 H9 V-9 Q0 -5 -9 -9Z" fill="#c98f4e" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-5 -15 L-5 -36 M-1.5 -15 L-1 -37 M2 -15 L3 -37 M5.5 -15 L7 -38" stroke="#f4ecd8" stroke-width="1.1"/><circle cx="-9" cy="-24" r="3.4" fill="#c68a5c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="10" cy="-23" r="3.4" fill="#c68a5c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>';
  var HARPA = '<path d="M-9 -8 Q-15 -26 -8 -40 Q4 -40 14 -30 L-6 -8Z" fill="#fff" fill-opacity=".25" stroke="#22303c" stroke-width="5" stroke-linejoin="round"/><path d="M-9 -8 Q-15 -26 -8 -40 Q4 -40 14 -30 L-6 -8Z" fill="none" stroke="#c98f4e" stroke-width="2.6" stroke-linejoin="round"/><path d="M-8 -34 L6 -21 M-10 -28 L2 -17 M-10 -21 L-2 -13 M-4 -38 L10 -26" stroke="#7a5a3a" stroke-width="1"/><circle cx="-9" cy="-20" r="3.4" fill="#c68a5c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="6" cy="-22" r="3.4" fill="#c68a5c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>';
  var FORMAS = {
    jarro: ['M-11 0 Q-19 -14 -12 -26 Q-7 -31 -7 -37 H7 Q7 -31 12 -26 Q19 -14 11 0Z', 7, -37],
    pote: ['M-13 0 Q-24 -14 -15 -27 H15 Q24 -14 13 0Z', 15, -27],
    bilha: ['M-9 0 Q-16 -10 -10 -20 Q-5 -25 -5 -31 H5 Q5 -25 10 -20 Q16 -10 9 0Z', 5, -31],
    tigela: ['M-9 0 Q-20 -5 -20 -15 H20 Q20 -5 9 0Z', 20, -15]
  };
  var VASO = (x, y, s, forma, cor, cheia, asas) => { const f = FORMAS[forma]; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + (asas ? '<path d="M-9 -34 Q-23 -32 -15 -18 M9 -34 Q23 -32 15 -18" fill="none" stroke="#22303c" stroke-width="5.4"/><path d="M-9 -34 Q-23 -32 -15 -18 M9 -34 Q23 -32 15 -18" fill="none" stroke="' + cor + '" stroke-width="2.6"/>' : '') +
    '<path d="' + f[0] + '" fill="' + cor + '" ' + K + '/><path d="M-9 -14 Q0 -10 9 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/><ellipse cy="' + f[2] + '" rx="' + f[1] + '" ry="' + (f[1] > 12 ? 4.4 : 3) + '" fill="' + (cheia ? '#e8b92a' : '#4a2f1c') + '" ' + K + ' stroke-width="2"/>' + (cheia ? '<path d="M-' + (f[1] * .5) + ' ' + (f[2] - .6) + ' h' + (f[1] * .6) + '" stroke="#fff6c8" stroke-width="1.8" stroke-linecap="round"/>' : '') + '</g>'; };
  var CAVALO = (x, y, s, cor) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-20 -22 L-22 0 M-13 -20 L-12 0 M12 -20 L11 0 M19 -22 L22 0" stroke="#22303c" stroke-width="7.5" stroke-linecap="round"/><path d="M-20 -22 L-22 -1 M-13 -20 L-12 -1 M12 -20 L11 -1 M19 -22 L22 -1" stroke="' + cor + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M-25 -34 Q-38 -30 -34 -10" fill="none" stroke="#2f2018" stroke-width="5" stroke-linecap="round"/><path d="M-26 -30 Q-26 -42 -10 -41 H8 Q16 -44 22 -58 L28 -66 L31 -60 Q44 -52 46 -46 Q44 -40 36 -42 Q32 -44 30 -40 Q28 -20 18 -18 H-16 Q-26 -20 -26 -30Z" fill="' + cor + '" ' + K + '/>' +
    '<path d="M27 -65 Q14 -58 10 -42 Q20 -46 24 -56Z" fill="#2f2018"/><circle cx="34" cy="-54" r="1.7" fill="#22303c"/><path d="M41 -42 L38 -56 M36 -42 L30 -36" stroke="#a8322a" stroke-width="2.4"/></g>';
  var RODA = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#d9b98a" ' + K + ' stroke-width="4"/>' + [0, 45, 90, 135].map((a) => '<path d="M' + (x - r) + ' ' + y + ' H' + (x + r) + '" stroke="#6b4a2c" stroke-width="2.6" transform="rotate(' + a + ' ' + x + ' ' + y + ')"/>').join('') + '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#d9a62b" ' + K + ' stroke-width="1.8"/>';
  var CARRUAGEM = (x, y, dentro) => g(x, y, '<path d="M-40 -78 Q0 -94 40 -78 L36 -72 H-36Z" fill="#a8322a" ' + K + '/><path d="M-34 -72 V-40 M34 -72 V-40" stroke="#22303c" stroke-width="5"/><path d="M-34 -72 V-40 M34 -72 V-40" stroke="#d9a62b" stroke-width="2.4"/>' + (dentro || '') +
    '<path d="M-42 -42 H42 L36 -14 H-36Z" fill="#8a4a2a" ' + K + '/><path d="M-38 -34 H38" stroke="#d9a62b" stroke-width="3"/><path d="M42 -20 H64" stroke="#6b4a2c" stroke-width="4"/>' + RODA(-20, -14, 14) + RODA(22, -14, 14));
  var PEDRAS = (x, y, w, h, c1, c2) => { let s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c1 + '"/>'; for (let l = 0; l * 18 < h; l++) for (let q = l % 2 ? -14 : 0; q < w; q += 30) { const a = Math.max(0, q), b = Math.min(w, q + 27); if (b - a > 5) s += '<rect x="' + (x + a) + '" y="' + (y + l * 18 + 1) + '" width="' + (b - a) + '" height="' + Math.min(15, h - l * 18 - 1) + '" rx="4" fill="' + c2 + '"/>'; } return s; };

  return [
  {
    id: 'parte-1', n: 'No princípio', livros: 'Gênesis 1–11', cor: '#3aa6dd',
    resumo: 'Deus cria um mundo bom e faz o ser humano à sua imagem. O pecado entra no mundo, mas Deus já promete um Salvador.',
    cenas: [
      { t: 'Deus cria o mundo', r: 'Gênesis 1–2',
        x: 'Antes de tudo existia só Deus. Com sua palavra, Ele fez a luz, separou o céu e o mar, cobriu a terra de plantas e acendeu o sol, a lua e as estrelas. Depois encheu o mundo de peixes, aves e animais. Por último, criou o homem e a mulher à sua imagem. Deus viu tudo o que tinha feito, e era muito bom.',
        v: 'No princípio, criou Deus os céus e a terra.', vr: 'Gênesis 1:1',
        s: d.ceu('night') + d.estrelas(26, 3, 120) + '<rect x="160" width="160" height="200" fill="url(#g-day)"/>' + d.lua(70, 48) + d.sol(252, 46, 20) + d.nuvem(190, 80, .8) +
          d.morros(150, '#b7dfa0', '#7cc36b') + d.mar(168, '#2f86c6') + d.peixe(60, 186, .8, '#f59b3a') + d.peixe(110, 190, .6, '#e8503a', true) +
          d.arvore(232, 158, 1, '#e8503a') + d.arvore(290, 150, .7) + d.ovelha(176, 156) + d.pomba(120, 96, .7) + d.pomba(150, 80, .5, true) },
      { t: 'O jardim e a desobediência', r: 'Gênesis 2–3',
        x: 'Deus colocou Adão e Eva no jardim do Éden, onde tudo era paz. Só pediu uma coisa: não comer do fruto da árvore do conhecimento do bem e do mal. A serpente enganou Eva, ela comeu e deu a Adão. O pecado entrou no mundo e eles saíram do jardim. Mas Deus fez uma promessa: um descendente da mulher venceria a serpente.',
        v: 'Porei inimizade entre ti e a mulher... este te ferirá a cabeça.', vr: 'Gênesis 3:15',
        s: d.ceu('day') + d.sol(40, 36, 16) + d.nuvem(220, 40, .9) + d.morros(140, '#b7dfa0', '#6fbf5f') + d.arvore(30, 160, .9, '#f59b3a') + d.arvore(290, 156, .8) +
          d.arvore(160, 150, 1.5, '#e8503a') + d.serpente(176, 104, .8, '#6aa84f') + d.arbusto(70, 188, 1.2) + d.arbusto(250, 190, 1.1, '#4f9a45') +
          d.P(118, 186, { c: '#6fbf5f', k: 1, a: 'segura' }) + d.P(206, 186, { c: '#7cc36b', m: 1, h: 2, a: 'aponta', f: 1 }) },
      { t: 'Caim e Abel', r: 'Gênesis 4',
        x: 'Os filhos de Adão e Eva levaram ofertas a Deus. Abel, que era pastor, ofereceu o melhor do seu rebanho de coração sincero. Caim, agricultor, ficou com inveja quando Deus se agradou de Abel, e o matou. Deus confrontou Caim, mas mesmo assim o protegeu. O pecado começava a se espalhar.',
        v: 'O pecado jaz à porta... mas sobre ele tu deves dominar.', vr: 'Gênesis 4:7',
        s: d.ceu('sunset') + d.raios(90, 20, '#fff', .18) + d.morros(150, '#e9b98a', '#b7a36a') + altar(90, 170) + d.fogo(90, 150, .8) + d.an('an-fumaca', '<path d="M90 120 q-10 -20 6 -40 q14 -18 0 -40" fill="none" stroke="#fff" stroke-width="6" opacity=".6" stroke-linecap="round"/>') +
          altar(232, 172) + d.fogo(232, 152, .6) + '<path d="M232 128 q14 -6 24 4" fill="none" stroke="#6b6b6b" stroke-width="6" opacity=".5" stroke-linecap="round"/>' +
          d.P(50, 190, { c: '#3aa6dd', a: 'cajado', k: 1 }) + d.ovelha(18, 194) + d.P(274, 190, { c: '#a0652a', h: 1, d: true, f: 1 }) + d.cesto(300, 196, .7, true) },
      { t: 'A arca de Noé', r: 'Gênesis 6–9',
        x: 'A maldade cresceu tanto que Deus decidiu purificar a terra com um dilúvio. Noé era justo e obedeceu: construiu uma grande arca e entrou nela com a família e casais de todos os animais. Choveu quarenta dias. Quando as águas baixaram, uma pomba voltou com um ramo de oliveira. Deus pôs o arco-íris nas nuvens como sinal de que nunca mais destruiria a terra com água.',
        v: 'O meu arco tenho posto nas nuvens; este será por sinal da aliança.', vr: 'Gênesis 9:13',
        s: d.ceu('day') + d.arcoiris(160, 150, 140) + d.nuvem(20, 40, 1) + d.nuvem(250, 30, .8) +
          d.an('an-balanca', '<path d="M60 140 L260 140 L236 176 L84 176Z" fill="#a66a3a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/><path d="M70 152 H250 M78 164 H242" stroke="#7a4a24" stroke-width="2"/>' +
          '<rect x="104" y="108" width="112" height="32" fill="#c98a52" stroke="#22303c" stroke-width="2.5"/><path d="M96 108 L160 84 L224 108Z" fill="#8b4f2a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/>' +
          '<rect x="150" y="114" width="20" height="26" fill="#5a3518" stroke="#22303c" stroke-width="2.5"/>' + d.girafa(120, 112, .9) + d.elefante(194, 110, .7) + d.P(160, 112, { c: '#3aa6dd', d: '#ddd', h: 3, a: 'abertos', s: .55 })) +
          d.mar(172, '#2f86c6') + d.pomba(280, 80, .8, true) + '<path d="M300 80 q8 -2 10 4" stroke="#4f9a45" stroke-width="3" fill="none"/>' },
      { t: 'A torre de Babel', r: 'Gênesis 11',
        x: 'Depois do dilúvio, todos falavam uma só língua. Orgulhosos, resolveram construir uma torre até o céu para fazer um nome para si mesmos. Deus confundiu a língua deles, e eles não se entenderam mais. Então se espalharam pela terra, formando os povos e as nações.',
        v: 'Por isso se chamou o seu nome Babel, porque ali confundiu o Senhor a língua de toda a terra.', vr: 'Gênesis 11:9',
        s: d.ceu('desert') + d.sol(270, 40, 16) + d.deserto(160) +
          '<g stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"><rect x="90" y="150" width="140" height="26" fill="#d9a066"/><rect x="104" y="124" width="112" height="26" fill="#e0ad74"/><rect x="118" y="98" width="84" height="26" fill="#d9a066"/><rect x="132" y="72" width="56" height="26" fill="#e0ad74"/><rect x="146" y="50" width="28" height="22" fill="#d9a066"/></g>' +
          '<path d="M100 176 L230 150 M112 150 L216 124" stroke="#b07a44" stroke-width="3"/>' + d.an('an-sobe', d.P(160, 50, { c: '#e8503a', s: .4, a: 'cima' })) +
          d.P(40, 192, { c: '#3aa6dd', a: 'abertos' }) + d.P(78, 190, { c: '#7cc36b', k: 2, a: 'aponta', f: 1 }) + d.P(270, 192, { c: '#f59b3a', k: 1, m: 1, a: 'abertos', f: 1 }) +
          d.an('an-pisca', '<g font-family="Baloo 2,sans-serif" font-size="16" font-weight="800" fill="#22303c"><text x="22" y="118">?</text><text x="88" y="114">!</text><text x="282" y="118">?</text></g>') }
    ]
  },
  {
    id: 'parte-2', n: 'Os patriarcas', livros: 'Gênesis 12–50, Jó', cor: '#e39a3b',
    resumo: 'Deus escolhe Abraão e promete abençoar todas as famílias da terra por meio da sua descendência. A promessa passa a Isaque, Jacó e José.',
    cenas: [
      { t: 'A promessa a Abraão', r: 'Gênesis 12–15',
        x: 'Deus chamou Abrão para deixar sua terra e ir para um lugar que Ele mostraria. Abrão obedeceu sem saber para onde ia. Numa noite, Deus o levou para fora da tenda e disse: conte as estrelas, se puder. Assim seria a sua descendência. Abrão creu, e Deus lhe trocou o nome para Abraão, pai de muitas nações.',
        v: 'Em ti serão benditas todas as famílias da terra.', vr: 'Gênesis 12:3',
        s: d.ceu('night') + d.estrelas(70, 11, 150) + d.lua(270, 36) + d.deserto(170) + d.tenda(250, 180, 1.2, '#c98a52') + d.camelo(60, 186, 1) + d.palmeira(300, 182, .8) +
          d.P(150, 190, { c: '#8b5aa8', d: '#ddd', h: 3, a: 'aponta' }) },
      { t: 'Deus provê o cordeiro', r: 'Gênesis 21–22',
        x: 'Já velhos, Abraão e Sara receberam o filho prometido, Isaque. Para provar a fé de Abraão, Deus pediu que ele oferecesse Isaque no monte Moriá. Abraão obedeceu, crendo que Deus proveria. No último instante, um anjo o deteve, e ali estava um carneiro preso nos arbustos. Deus mesmo providenciou o sacrifício.',
        v: 'Deus proverá para si o cordeiro.', vr: 'Gênesis 22:8',
        s: d.ceu('dawn') + d.sol(60, 70, 18) + '<path d="M0 200 L0 150 L140 80 L320 150 L320 200Z" fill="#c9a77a" stroke="#22303c" stroke-width="2.5"/>' +
          altar(170, 140) + '<path d="M150 124 h40 M154 118 h32" stroke="#8a5a33" stroke-width="4" stroke-linecap="round"/>' +
          d.P(120, 158, { c: '#8b5aa8', d: '#ddd', h: 3, a: 'cima', f: 1 }) + d.P(210, 154, { c: '#f4c66a', s: .7, k: 0 }) + d.arbusto(266, 150, 1.3) + d.ovelha(262, 140, 1, true) +
          d.P(60, 140, { c: '#fff', w: 1, l: 1, a: 'aponta', s: .8 }) },
      { t: 'Agar no deserto', a: 52, r: 'Gênesis 16 · 21',
        x: 'Agar, a serva egípcia de Sarai, fugiu para o deserto quando esperava um filho de Abrão. O anjo do Senhor a achou junto a uma fonte e a chamou pelo nome. Ela disse: Tu és o Deus que me vê! Anos depois, Agar e o seu filho Ismael ficaram sem água no deserto. Deus ouviu a voz do rapaz, abriu os olhos dela, e ela viu um poço. Deus estava com o menino, e ele cresceu.',
        v: 'Então abriu Deus os olhos dela, e ela viu uma fonte de água.', vr: 'Gênesis 21:19',
        s: d.ceu('day') + d.sol(272, 34, 15) + d.morros(118, '#d3ac84', '#c79c74') + '<path d="M0 134 Q90 116 190 130 T320 126 V200 H0Z" fill="#e6cb92" stroke="#22303c" stroke-width="2.4"/><path d="M24 160 q24 -6 48 0 M232 170 q26 -5 52 0" stroke="#c9a768" stroke-width="2" fill="none"/>' + d.nuvem(60, 30, .8) + PECA(74, 172, 1.35, GIESTA) + PECA(256, 184, 1.25, POCO) + ROUPA(80, 194, 1.3, { c: '#6b8a5a', b: '#5a3a1c', k: 2, h: 0, a: 'segura' }, BAR('#3f5a34', '#e6d3a4') + PECA(4, -26, .55, ODRE)) + ROUPA(160, 195, 1.65, { c: '#b5533c', b: '#e3b23c', m: 1, v: '#f1ead6', k: 2, h: 0, a: 'cima' }, BAR('#7a2f24', '#f2cf5b')) },
      { t: 'Isaque e Rebeca', a: 52, r: 'Gênesis 24',
        x: 'Abraão mandou o seu servo mais antigo buscar uma esposa para Isaque na terra da sua família. Junto a um poço, o servo orou: a moça que der água a mim e também aos camelos será a escolhida. Antes de ele terminar, chegou Rebeca com o cântaro no ombro e fez exatamente isso! A família perguntou se ela queria ir, e ela disse sim. Isaque amou Rebeca e foi consolado.',
        v: 'Bebe, e também a teus camelos darei a beber.', vr: 'Gênesis 24:46',
        s: d.ceu('gold') + d.sol(48, 44, 17) + d.morros(110, '#e0c58c', '#cfae72') + d.casa(216, 118, 26, 24, '#ead3a2') + d.casa(240, 118, 24, 34, '#f1dcae') + d.casa(284, 118, 28, 28, '#e3c894') + d.palmeira(18, 144, .9) + d.chao(134, '#dcbd80') +
          d.camelo(52, 168, 1.35) + d.camelo(112, 172, 1.5) + '<path d="M84 176 H176 L170 193 H90Z" fill="#a39a8a" ' + K + '/><path d="M90 176 H170 V182 H92Z" fill="#4f97c8"/><path d="M102 179 h12 M136 179 h12" stroke="#dff1fa" stroke-width="1.8"/>' +
          d.P(34, 194, { c: '#5a7a6a', b: '#c9a46a', d: '#bdb6aa', h: 3, k: 2, u: '#e9dcc0', a: 'ora', s: 1.12 }) +
          g(276, 176, '<path d="M-30 0 V-22 H30 V0Z" fill="#a39a8a" ' + K + '/><path d="M-30 -11 H30 M-14 -22 V-11 M10 -22 V-11 M-22 -11 V0 M0 -11 V0 M20 -11 V0" stroke="#7a7264" stroke-width="1.6"/><ellipse cy="-22" rx="30" ry="8" fill="#bdb4a4" ' + K + '/><ellipse cy="-22" rx="22" ry="5.4" fill="#3f86b4" ' + K + '/>') +
          d.P(212, 194, { c: '#b5485a', b: '#f0d9a4', m: 1, v: '#f2e6cc', k: 1, h: 0, a: 'aponta', s: 1.2, f: 1 }) + '<path d="M176 142 Q170 150 168 174" fill="none" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M176 142 Q170 150 168 174" fill="none" stroke="#6fb7e0" stroke-width="3.2" stroke-linecap="round"/><g transform="translate(198 134) rotate(-112)">' + VASO(0, 0, .62, 'jarro', '#c27c4a', false) + '</g>' },
      { t: 'A escada de Jacó', r: 'Gênesis 25–33',
        x: 'Isaque teve gêmeos, Esaú e Jacó. Jacó enganou o irmão e fugiu. No caminho, dormiu com a cabeça sobre uma pedra e sonhou com uma escada que ia da terra ao céu, com anjos subindo e descendo. Deus lhe renovou a promessa feita a Abraão. Anos depois, Deus mudou o nome de Jacó para Israel, e seus doze filhos deram origem às doze tribos.',
        v: 'Eis que estou contigo, e te guardarei por onde quer que fores.', vr: 'Gênesis 28:15',
        s: d.ceu('night') + d.estrelas(40, 5, 130) + d.raios(250, 0, '#fff3b0', .2) +
          '<path d="M160 170 L250 -10 M190 170 L280 -10" stroke="#ffe9a6" stroke-width="5"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<path d="M' + (165 + i * 11) + ' ' + (160 - i * 22) + ' h30" stroke="#ffe9a6" stroke-width="4"/>'; }).join('') +
          d.an('an-sobe', d.P(214, 110, { c: '#fff', w: 1, s: .5, l: 1 })) + d.an('an-desce', d.P(250, 50, { c: '#fff', w: 1, s: .45, l: 1 })) +
          d.deserto(172) + d.pedra(64, 182, 12) + deitado(74, 186, { c: '#3aa6dd', o: 1, d: true, k: 1, s: .9 }) },
      { t: 'José e a túnica colorida', r: 'Gênesis 37',
        x: 'Jacó amava muito José e lhe deu uma túnica colorida. José sonhou que seus irmãos se curvariam diante dele, e os irmãos ficaram com tanta inveja que o jogaram num poço e o venderam como escravo para mercadores que iam ao Egito. Disseram ao pai que um animal o tinha matado.',
        v: 'Vós intentastes o mal contra mim; porém Deus o tornou em bem.', vr: 'Gênesis 50:20',
        s: d.ceu('day') + d.nuvem(40, 40) + d.sol(270, 40, 16) + d.morros(150, '#c8e2a0', '#9ccc6a') + d.ovelha(250, 180) + d.ovelha(280, 186, 1, true) +
          d.P(150, 186, { c: 'url(#p-tunica)', k: 1, a: 'abertos' }) + d.P(70, 188, { c: '#8a6a4a', h: 1, d: true, a: 'aponta' }) + d.P(36, 190, { c: '#6b7f5a', k: 2, d: true }) + d.P(214, 190, { c: '#7a5a8a', d: true, f: 1, a: 'segura' }) },
      { t: 'José governa o Egito', r: 'Gênesis 39–50',
        x: 'No Egito, José foi escravo e até ficou preso injustamente, mas Deus estava com ele. Ele interpretou os sonhos do faraó: viriam sete anos de fartura e sete de fome. O faraó o pôs como governador, e José guardou comida. Na fome, seus irmãos vieram comprar trigo e se curvaram diante dele. José os perdoou, e toda a família de Jacó foi morar no Egito.',
        v: 'Deus me enviou adiante de vós, para conservar vossa vida.', vr: 'Gênesis 45:5',
        s: d.ceu('desert') + d.sol(60, 40, 18) + '<path d="M180 150 L236 70 L292 150Z" fill="#e8c27a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/><path d="M236 70 L292 150 L250 150Z" fill="#000" opacity=".1"/><path d="M110 150 L144 104 L178 150Z" fill="#f0cf8f" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/>' +
          d.deserto(156) + d.cesto(290, 192, .9, true) + d.cesto(260, 196, .7, true) +
          d.P(210, 190, { c: '#fffaf0', b: '#3aa6dd', k: 1, r: 1, a: 'abertos', f: 1 }) +
          '<g transform="translate(90 190) rotate(-18)">' + d.P(0, 0, { c: '#8a6a4a', d: true, a: 'ora' }) + '</g>' + '<g transform="translate(50 194) rotate(-18)">' + d.P(0, 0, { c: '#6b7f5a', k: 2, d: true, a: 'ora' }) + '</g>' },
      { t: 'Jó confia em Deus', a: 52, r: 'Jó 1–2 · 38–42',
        x: 'Na terra de Uz morava Jó, um homem honesto que amava a Deus. Num só dia, ele perdeu os rebanhos e os filhos, e depois ficou muito doente. Jó chorou, mas não deixou de falar com Deus. Três amigos vieram ficar com ele, mas erraram ao dizer que a culpa era dele. Do meio de um redemoinho, Deus mostrou a Jó como cuida do mundo inteiro. Jó confiou, orou pelos amigos, e Deus o consolou e o abençoou outra vez.',
        v: 'Pois eu sei que meu Redentor vive, e ao fim se levantará sobre a terra.', vr: 'Jó 19:25',
        s: d.ceu('storm') + d.nuvemEscura(8, 28, 1.1) + d.nuvemEscura(214, 22, 1.2) + d.raios(160, 34, '#fff3b0', .22) + d.an('an-pulsa', [0, 1, 2, 3].map(function (i) { return '<path d="M' + (60 + i * 18) + ' ' + (22 + i * 20) + ' Q160 ' + (4 + i * 21) + ' ' + (260 - i * 18) + ' ' + (24 + i * 20) + ' Q160 ' + (46 + i * 20) + ' ' + (72 + i * 19) + ' ' + (32 + i * 20) + '" fill="none" stroke="#fff3d0" stroke-width="' + (8 - i) + '" opacity=".5" stroke-linecap="round"/>'; }).join('')) +
          d.morros(130, '#8f9384', '#7f8568') + '<rect y="150" width="320" height="50" fill="#928b72"/><path d="M0 150 H320" stroke="#6b6650" stroke-width="2"/><ellipse cx="160" cy="190" rx="58" ry="10" fill="#b9b4aa" ' + K + '/>' + d.P(160, 190, { c: '#8a7f70', d: '#d5d0c6', h: 3, k: 1, a: 'cima', s: 1.3 }) +
          d.P(46, 190, { c: '#7a5a8a', b: '#e0c48a', d: '#bdb6aa', h: 3, k: 1, u: '#e9dcc0', a: 'ora', s: 1.02 }) + d.P(238, 188, { c: '#5a7a5a', b: '#e0c48a', d: true, h: 1, k: 2, u: '#c9b48a', a: 'abertos', s: 1 }) + d.P(286, 192, { c: '#a8683a', b: '#e0c48a', d: true, h: 0, k: 1, u: '#efe6d0', a: 'ora', s: 1.02, f: 1 }) }
    ]
  },
  {
    id: 'parte-3', n: 'Libertos do Egito', livros: 'Êxodo, Levítico, Números, Deuteronômio', cor: '#d9553f',
    resumo: 'Deus ouve o clamor do seu povo escravizado, liberta-o com mão poderosa, dá a sua lei no monte Sinai e o conduz pelo deserto por quarenta anos.',
    cenas: [
      { t: 'O bebê no cesto', r: 'Êxodo 1–2',
        x: 'Séculos depois, os israelitas eram escravos no Egito, e o faraó mandou matar os meninos hebreus. Uma mãe escondeu seu bebê num cesto entre os juncos do rio Nilo. A filha do faraó o encontrou, teve compaixão e o criou como filho. Ela lhe deu o nome de Moisés, que quer dizer tirado das águas.',
        v: 'Porque das águas o tenho tirado.', vr: 'Êxodo 2:10',
        s: d.ceu('day') + d.sol(280, 36, 16) + d.palmeira(30, 120, 1) + d.palmeira(70, 124, .8) + '<rect y="120" width="320" height="80" fill="#2f86c6"/>' + d.mar(126, '#3a95d0') +
          [20, 34, 48, 260, 274, 288, 302].map(function (x) { return d.an('an-vento', '<path d="M' + x + ' 200 Q' + (x - 4) + ' 150 ' + (x + 2) + ' 120" stroke="#4f9a45" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="' + (x + 2) + '" cy="120" rx="4" ry="9" fill="#8a5a33"/>'); }).join('') +
          d.an('an-balanca', '<ellipse cx="160" cy="160" rx="36" ry="12" fill="#c98a52" stroke="#22303c" stroke-width="2.5"/><path d="M128 156 H192" stroke="#8b4f2a" stroke-width="2"/><circle cx="160" cy="148" r="8" fill="#e8b48a" stroke="#22303c" stroke-width="2"/><path d="M146 152 Q160 140 176 152" fill="#fff" stroke="#22303c" stroke-width="2"/>') +
          d.P(240, 140, { c: '#fffaf0', b: '#f4c66a', m: 1, h: 1, k: 1, r: 1, a: 'abertos', f: 1, s: .9 }) },
      { t: 'A sarça que ardia', r: 'Êxodo 3–4',
        x: 'Adulto, Moisés fugiu para o deserto e virou pastor. Um dia viu uma sarça que pegava fogo, mas não se queimava. Deus falou com ele do meio da chama: tire as sandálias, este lugar é santo. Deus disse que tinha visto o sofrimento do seu povo e enviaria Moisés ao faraó para libertá-lo. Revelou seu nome: EU SOU O QUE SOU.',
        v: 'EU SOU O QUE SOU.', vr: 'Êxodo 3:14',
        s: d.ceu('dawn') + '<path d="M0 150 L80 70 L150 130 L210 60 L320 150Z" fill="#c69a6e" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/>' + d.deserto(160) +
          d.raios(200, 140, '#fff3b0', .3) + d.arbusto(200, 168, 2.2, '#6a8a3a') + d.fogo(190, 140, 1) + d.fogo(212, 146, .8) + d.fogo(200, 128, .7) +
          d.P(100, 184, { c: '#7a6a55', b: '#3aa6dd', d: true, k: 1, a: 'cajado' }) + d.ovelha(40, 188) + d.ovelha(270, 186, 1, true) },
      { t: 'As dez pragas', r: 'Êxodo 5–11',
        x: 'Moisés e seu irmão Arão foram ao faraó: Deixa o meu povo ir! O faraó endureceu o coração. Então Deus enviou dez pragas: água em sangue, rãs, piolhos, moscas, peste no gado, úlceras, granizo, gafanhotos, trevas e, por fim, a morte dos primogênitos. Cada praga mostrava que só o Senhor é Deus.',
        v: 'Deixa ir o meu povo, para que me sirva.', vr: 'Êxodo 8:1',
        s: d.ceu('storm') + d.nuvemEscura(20, 40, 1.2) + d.nuvemEscura(200, 30, 1.3) + d.an('an-raio', '<path d="M250 50 L238 86 L252 86 L236 124" fill="none" stroke="#ffd54a" stroke-width="5" stroke-linejoin="round"/>') +
          d.chao(150, '#d9b77a') + '<rect x="200" y="96" width="14" height="60" fill="#f3e6c8" stroke="#22303c" stroke-width="2.5"/><rect x="290" y="96" width="14" height="60" fill="#f3e6c8" stroke="#22303c" stroke-width="2.5"/><rect x="194" y="88" width="116" height="10" fill="#e8b23a" stroke="#22303c" stroke-width="2.5"/>' +
          d.P(254, 180, { c: '#fffaf0', b: '#3aa6dd', k: 2, r: 1, a: 'abertos', f: 1 }) + d.P(90, 182, { c: '#7a6a55', b: '#3aa6dd', d: '#ddd', k: 1, a: 'aponta' }) + d.P(50, 184, { c: '#4f7a9a', d: '#ddd', k: 1 }) +
          [[140, 190], [170, 186], [120, 196], [200, 196]].map(function (p) { return d.an('an-pula', '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="8" ry="5" fill="#6aa84f" stroke="#22303c" stroke-width="2"/><circle cx="' + (p[0] + 3) + '" cy="' + (p[1] - 5) + '" r="2.5" fill="#fff" stroke="#22303c" stroke-width="1.5"/>'); }).join('') },
      { t: 'A Páscoa', r: 'Êxodo 12',
        x: 'Antes da última praga, Deus mandou cada família sacrificar um cordeiro sem defeito e passar o sangue nos batentes da porta. Naquela noite, onde havia sangue, a morte passou por cima. Essa foi a primeira Páscoa. O faraó finalmente deixou o povo sair, e mais de seiscentos mil homens, com mulheres e crianças, partiram do Egito.',
        v: 'Vendo eu sangue, passarei por cima de vós.', vr: 'Êxodo 12:13',
        s: d.ceu('night') + d.estrelas(30, 9, 90) + d.lua(60, 40) + d.chao(160, '#b08f5a') + d.casa(60, 170, 90, 70, '#d9b77a') +
          '<path d="M86 170 V130 H112 V170" fill="none" stroke="#c0392b" stroke-width="5"/>' + d.an('an-pulsa', '<rect x="106" y="110" width="20" height="14" fill="#ffd54a"/>') + d.casa(170, 168, 60, 54, '#cfae72') +
          '<path d="M184 168 V140 H202 V168" fill="none" stroke="#c0392b" stroke-width="4"/>' + d.ovelha(270, 182) + d.P(250, 190, { c: '#3aa6dd', a: 'cajado', d: true, k: 1, f: 1, s: .9 }) },
      { t: 'O mar se abre', r: 'Êxodo 14–15',
        x: 'O faraó se arrependeu e perseguiu o povo com seus carros de guerra. Encurralados diante do Mar Vermelho, os israelitas ficaram com medo. Moisés estendeu a vara, Deus fez soprar um vento forte e as águas se abriram. O povo atravessou em terra seca. Quando o exército egípcio tentou passar, as águas voltaram. Do outro lado, Miriã e o povo cantaram louvores.',
        v: 'O Senhor pelejará por vós, e vós vos calareis.', vr: 'Êxodo 14:14',
        s: d.ceu('desert') + d.chao(140, '#e7c27a') +
          d.an('an-onda-lado', '<path d="M0 30 C40 20 80 40 118 34 L104 200 L0 200Z" fill="#2f86c6" stroke="#22303c" stroke-width="2.5"/><path d="M10 60 C40 52 70 66 108 60 M10 100 C40 92 70 106 106 100" fill="none" stroke="#9fdcf5" stroke-width="3"/>') +
          d.an('an-onda-lado2', '<path d="M320 30 C280 20 240 40 202 34 L216 200 L320 200Z" fill="#2f86c6" stroke="#22303c" stroke-width="2.5"/><path d="M310 62 C280 54 250 68 212 62 M310 104 C280 96 250 108 214 104" fill="none" stroke="#9fdcf5" stroke-width="3"/>') +
          '<path d="M118 200 L132 70 L188 70 L202 200Z" fill="#f4d79a"/>' +
          d.P(160, 120, { c: '#7a6a55', b: '#3aa6dd', d: '#ddd', k: 1, a: 'cajado', s: .9 }) + d.P(140, 170, { c: '#e8503a', s: .8, k: 2 }) + d.P(178, 176, { c: '#7cc36b', m: 1, s: .8, k: 1 }) + d.P(158, 196, { c: '#f4c66a', s: .7 }) },
      { t: 'Pão do céu', r: 'Êxodo 16–17',
        x: 'No deserto não havia comida, e o povo reclamou. Deus fez cair do céu, todas as manhãs, um pão chamado maná, e à tarde mandou codornizes. Quando faltou água, Moisés bateu na rocha e dela saiu água. De dia uma coluna de nuvem guiava o povo; de noite, uma coluna de fogo.',
        v: 'Eis que vos farei chover pão dos céus.', vr: 'Êxodo 16:4',
        s: d.ceu('dawn') + d.an('an-coluna', '<path d="M250 0 Q230 60 256 120 Q270 150 250 170 L290 170 Q300 120 290 60 Q286 20 300 0Z" fill="#fff" opacity=".85" stroke="#22303c" stroke-width="2"/>') + d.deserto(160) +
          [30, 70, 110, 150, 190, 60, 130, 170, 210, 90].map(function (x, i) { return '<circle class="an-cai" style="animation-delay:-' + (i * .4) + 's" cx="' + x + '" cy="' + (20 + (i * 17) % 60) + '" r="3" fill="#fff" stroke="#c9b48a"/>'; }).join('') +
          d.P(60, 190, { c: '#e8503a', m: 1, k: 1, a: 'segura' }) + d.cesto(60, 196, .6) + d.P(140, 190, { c: '#3aa6dd', a: 'cima', k: 2 }) + d.P(200, 192, { c: '#f4c66a', s: .7, a: 'cima' }) + d.tenda(290, 196, .9) },
      { t: 'Os Dez Mandamentos', r: 'Êxodo 19–20',
        x: 'No monte Sinai, Deus desceu com trovões, fogo e nuvem. Ele fez uma aliança com Israel e deu os Dez Mandamentos, escritos em duas tábuas de pedra: amar a Deus acima de tudo, não ter ídolos, honrar o seu nome, guardar o dia de descanso, honrar pai e mãe, não matar, não adulterar, não furtar, não mentir e não cobiçar.',
        v: 'Eu sou o Senhor teu Deus... Não terás outros deuses diante de mim.', vr: 'Êxodo 20:2-3',
        s: d.ceu('storm') + d.nuvemEscura(110, 20, 1.6) + d.an('an-raio', '<path d="M120 40 L108 70 L122 70 L106 100" fill="none" stroke="#ffd54a" stroke-width="4" stroke-linejoin="round"/>') +
          '<path d="M30 200 L160 50 L290 200Z" fill="#9a8a70" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/><path d="M160 50 L290 200 L200 200Z" fill="#000" opacity=".12"/>' + d.fogo(160, 58, .8) +
          d.raios(160, 120, '#fff3b0', .18) + d.P(160, 176, { c: '#7a6a55', b: '#3aa6dd', d: '#ddd', k: 1, a: 'segura', s: 1.1 }) + d.tabuas(160, 158, .8) },
      { t: 'A tenda do encontro', r: 'Êxodo 25–40 · Levítico',
        x: 'Deus quis morar no meio do seu povo. Mandou fazer o tabernáculo, uma tenda santa que podia ser desmontada e levada pelo caminho. Lá dentro ficava a arca da aliança. Os sacerdotes ofereciam sacrifícios para o perdão dos pecados, mostrando que a santidade de Deus é séria e que o pecado tem um preço. Tudo apontava para um sacrifício maior que viria.',
        v: 'E me farão um santuário, e habitarei no meio deles.', vr: 'Êxodo 25:8',
        s: d.ceu('desert') + d.an('an-coluna', '<path d="M150 0 Q138 40 154 76 L170 76 Q184 40 172 0Z" fill="#fff" opacity=".85"/>') + d.deserto(150) +
          '<rect x="60" y="110" width="200" height="66" fill="#fbf4e2" stroke="#22303c" stroke-width="2.5"/>' + [70, 100, 130, 160, 190, 220, 250].map(function (x) { return '<path d="M' + x + ' 110 V176" stroke="#c9b48a" stroke-width="2"/>'; }).join('') +
          '<path d="M130 120 L160 90 L190 120 V176 H130Z" fill="#7a3a8a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/><rect x="150" y="140" width="20" height="36" fill="#3aa6dd" stroke="#22303c" stroke-width="2"/>' +
          altar(96, 176) + d.fogo(96, 156, .5) + d.tenda(20, 190, .7, '#a07a4a') + d.tenda(300, 192, .7, '#b08a5a') },
      { t: 'Os doze espias', a: 52, r: 'Números 13–14',
        x: 'Deus mandou Moisés enviar doze homens para conhecer Canaã. Eles andaram pela terra durante quarenta dias e trouxeram romãs, figos e um cacho de uvas tão grande que dois homens o carregavam numa vara. Dez deles disseram: a terra é boa, mas o povo é forte demais para nós. Josué e Calebe responderam: não tenham medo, o Senhor está conosco! O povo, porém, preferiu acreditar no medo.',
        v: 'E o SENHOR está conosco; não os temais.', vr: 'Números 14:9',
        s: d.ceu('day') + d.sol(78, 40, 14) + d.nuvem(150, 26, .8) + '<path d="M0 116 Q50 78 108 100 T220 92 T320 100 V160 H0Z" fill="#a9c97a" ' + K + '/><path d="M20 108 q40 -14 80 -2 M150 106 q40 -12 70 0 M12 118 q50 -12 96 0" stroke="#8aad5c" stroke-width="2.2" fill="none"/>' + d.muralha(226, 104, 80, 22, '#cfa868') + d.casa(242, 82, 22, 16, '#e6cd9c') + d.casa(268, 82, 22, 22, '#f1dcae') + '<path d="M0 142 Q90 126 180 140 T320 136 V200 H0Z" fill="#8cbf62" ' + K + '/>' +
          '<g transform="translate(-4 15.5) scale(.92)">' + d.P(70, 194, { c: '#a8683a', b: '#5a3a1c', k: 1, h: 1, d: true, a: 'abertos', s: 1.4 }) + d.P(196, 194, { c: '#4f7a9a', b: '#5a3a1c', k: 2, h: 0, d: true, u: '#efe3c8', a: 'abertos', s: 1.4 }) + UVAS(133, 146, .85) + '<path d="M22 143.600 H244" stroke="#22303c" stroke-width="8" stroke-linecap="round"/><path d="M22 143.600 H244" stroke="#a87444" stroke-width="4.600" stroke-linecap="round"/><circle cx="39" cy="143.6" r="4.8" fill="#c68a5c" ' + K + '/><circle cx="101" cy="143.6" r="4.8" fill="#c68a5c" ' + K + '/><circle cx="165" cy="143.6" r="4.8" fill="#8f5a34" ' + K + '/><circle cx="227" cy="143.6" r="4.8" fill="#8f5a34" ' + K + '/</g>' +
          d.P(258, 192, { c: '#6a7a5a', b: '#c94f4f', k: 1, h: 1, d: true, a: 'cima', s: 1.15 }) + d.P(297, 195, { c: '#3f7a6a', b: '#e6d3a4', k: 2, h: 0, d: true, u: '#e0c48a', a: 'segura', s: 1.2, f: 1 }) },
      { t: 'Quarenta anos no deserto', r: 'Números · Deuteronômio',
        x: 'Na fronteira da terra prometida, o povo teve medo e não confiou em Deus. Por isso peregrinou quarenta anos no deserto. Quando foram picados por serpentes, Deus mandou Moisés erguer uma serpente de bronze: quem olhasse para ela vivia. Antes de morrer, Moisés lembrou ao povo toda a lei e o chamou a amar a Deus de todo o coração. Josué assumiu a liderança.',
        v: 'Amarás, pois, o Senhor teu Deus de todo o teu coração.', vr: 'Deuteronômio 6:5',
        s: d.ceu('desert') + d.sol(60, 40, 18) + d.deserto(150) + '<path d="M160 60 V180" stroke="#8a5a33" stroke-width="6"/>' +
          '<g transform="translate(160 76)"><path d="M-22 0 C-22 -16 22 -16 22 0 C22 14 -10 12 -10 26 C-10 36 14 36 14 46" fill="none" stroke="#22303c" stroke-width="9" stroke-linecap="round"/><path d="M-22 0 C-22 -16 22 -16 22 0 C22 14 -10 12 -10 26 C-10 36 14 36 14 46" fill="none" stroke="#c98a3a" stroke-width="5" stroke-linecap="round"/></g>' +
          d.P(110, 190, { c: '#7a6a55', b: '#3aa6dd', d: '#ddd', k: 1, a: 'cima' }) + d.P(214, 190, { c: '#e8503a', m: 1, k: 2, a: 'aponta', f: 1 }) + d.P(256, 192, { c: '#3aa6dd', s: .8, a: 'cima', f: 1 }) + d.P(54, 192, { c: '#7cc36b', d: true, k: 1 }) }
    ]
  },
  {
    id: 'parte-4', n: 'A terra prometida', livros: 'Josué, Juízes, Rute', cor: '#6fae4f',
    resumo: 'Israel entra na terra que Deus prometeu. Sempre que o povo se afasta de Deus sofre, e sempre que clama, Deus levanta libertadores.',
    cenas: [
      { t: 'As muralhas de Jericó', r: 'Josué 1–6',
        x: 'Deus disse a Josué: seja forte e corajoso, eu estarei com você. O povo atravessou o rio Jordão a pé enxuto. A primeira cidade era Jericó, cercada de muralhas enormes. Por seis dias o povo marchou ao redor uma vez por dia, em silêncio. No sétimo dia, deu sete voltas; os sacerdotes tocaram as trombetas, o povo gritou e as muralhas caíram.',
        v: 'Sê forte e corajoso... o Senhor teu Deus é contigo por onde quer que andares.', vr: 'Josué 1:9',
        s: d.ceu('day') + d.sol(50, 40, 16) + d.morros(150, '#cfe0a0', '#b5c97a') +
          d.an('an-treme', d.muralha(150, 160, 150, 70, '#d9b77a') + d.casa(190, 90, 30, 26, '#f1dcae') + d.casa(240, 90, 36, 34, '#e9cf9e')) +
          d.pedra(160, 176, 10) + d.pedra(180, 184, 8) + d.pedra(300, 180, 12) +
          d.P(60, 190, { c: '#fffaf0', b: '#3aa6dd', d: true, k: 1, a: 'aponta' }) + '<path d="M80 148 L100 138 L104 146Z" fill="#e8b23a" stroke="#22303c" stroke-width="2"/>' +
          d.P(110, 194, { c: '#fffaf0', b: '#e8503a', d: true, a: 'aponta' }) + '<path d="M130 152 L150 142 L154 150Z" fill="#e8b23a" stroke="#22303c" stroke-width="2"/>' + d.P(22, 194, { c: '#7cc36b', a: 'cima', k: 2 }) },
      { t: 'Débora, a juíza', r: 'Juízes 4–5',
        x: 'Depois de Josué, o povo de Israel se esqueceu de Deus e foi oprimido por Jabim, rei de Canaã, e por Sísera, o seu general, que tinha novecentos carros de ferro. Débora era profetisa e juíza, e atendia o povo debaixo de uma palmeira. Deus a usou para chamar Baraque: Levanta-te, o Senhor vai à tua frente! Israel venceu, e Débora cantou um cântico de louvor a Deus.',
        v: 'Os que o amam sejam como o sol quando nasce em sua força.', vr: 'Juízes 5:31',
        s: d.ceu('day') + d.sol(272, 40, 16) + d.nuvem(30, 36) + d.nuvem(180, 52, .7) + d.morros(150, '#c8e2a0', '#8ccc6a') + d.palmeira(80, 188, 1.5) + d.P(122, 190, { m: 1, v: '#7a3a8a', c: '#c94f7c', b: '#f4c66a', k: 1, a: 'aponta' }) + d.P(196, 190, { c: '#9aa4ad', b: '#6b4a2c', d: true, h: 1, k: 1, a: 'cajado', f: 1 }) + d.P(250, 184, { c: '#c98a52', d: true, h: 2, k: 2, s: .72, a: 'cima', f: 1 }) + d.P(284, 186, { c: '#4f7a9a', d: true, h: 0, s: .72, a: 'abertos', f: 1 }) },
      { t: 'Gideão e os trezentos', r: 'Juízes 6–8',
        x: 'Depois de Josué, o povo esquecia de Deus e sofria nas mãos de inimigos. Quando clamava, Deus levantava juízes. Gideão era o menor de sua família, mas Deus o chamou de valente. Com apenas trezentos homens, tochas escondidas em jarros e trombetas, ele derrotou o enorme exército midianita numa noite. A vitória vinha de Deus, não da força.',
        v: 'Vai nesta tua força... porventura não te enviei eu?', vr: 'Juízes 6:14',
        s: d.ceu('night') + d.estrelas(30, 21, 100) + d.lua(270, 34) + d.morros(140, '#3a4a6a', '#2e3a55') +
          [40, 100, 160, 220, 280].map(function (x, i) { return d.P(x, 186 - (i % 2) * 6, { c: ['#7a6a55', '#4f7a9a', '#8a5a3a'][i % 3], d: true, k: i % 3, a: 'cima', s: .85 }) + d.fogo(x - 13, 140 - (i % 2) * 6, .4) + '<path d="M' + (x + 9) + ' ' + (142 - (i % 2) * 6) + ' l10 -8 l2 6Z" fill="#e8b23a" stroke="#22303c" stroke-width="1.5"/>'; }).join('') },
      { t: 'Sansão', r: 'Juízes 13–16',
        x: 'Sansão foi separado para Deus desde o nascimento, e seu cabelo nunca era cortado. Deus lhe deu força extraordinária contra os filisteus. Mas ele brincou com o pecado, Dalila descobriu seu segredo e ele foi capturado. Preso e cego, Sansão clamou a Deus uma última vez, empurrou as colunas do templo pagão e derrotou os inimigos.',
        v: 'Senhor Deus, peço-te que te lembres de mim e me esforces agora só esta vez.', vr: 'Juízes 16:28',
        s: d.ceu('sunset') + d.chao(170, '#b08f5a') + '<rect x="20" y="40" width="280" height="16" fill="#d9b77a" stroke="#22303c" stroke-width="2.5"/>' +
          d.an('an-treme', '<rect x="100" y="56" width="22" height="116" fill="#f3e6c8" stroke="#22303c" stroke-width="2.5"/><rect x="198" y="56" width="22" height="116" fill="#f3e6c8" stroke="#22303c" stroke-width="2.5"/>') +
          d.P(160, 190, { c: '#a0652a', b: '#f4c66a', m: 1, h: 1, d: true, k: 1, a: 'abertos', s: 1.3 }) + d.pedra(60, 186, 10) + d.pedra(260, 188, 12) + d.pedra(240, 70, 8) },
      { t: 'Rute, a estrangeira fiel', r: 'Rute 1–4',
        x: 'Noemi perdeu o marido e os filhos em terra estrangeira. Sua nora moabita, Rute, se recusou a deixá-la: o teu Deus será o meu Deus. Em Belém, Rute colheu espigas no campo de Boaz, que a tratou com bondade e se casou com ela. Rute se tornou bisavó do rei Davi, e da família dela nasceria Jesus.',
        v: 'O teu povo é o meu povo, o teu Deus é o meu Deus.', vr: 'Rute 1:16',
        s: d.ceu('dawn') + d.sol(260, 80, 22) + d.morros(140, '#f0d48a', '#e8bd5a') +
          Array.from({ length: 22 }, function (_, i) { var x = 8 + i * 14.5; return d.an('an-vento', '<path d="M' + x + ' 200 Q' + (x - 3) + ' 168 ' + x + ' 150" stroke="#c99a2a" stroke-width="3" fill="none"/><ellipse cx="' + x + '" cy="148" rx="3.5" ry="8" fill="#f4c66a" stroke="#22303c" stroke-width="1.5"/>'); }).join('') +
          d.P(110, 184, { c: '#7a3a8a', v: '#c9a0d8', m: 1, k: 1, a: 'segura' }) + d.P(150, 186, { c: '#4f7a9a', v: '#ddd', m: 1, h: 3, k: 0 }) + d.P(230, 186, { c: '#a0652a', b: '#3aa6dd', d: true, k: 1, a: 'abertos', f: 1 }) }
    ]
  },
  {
    id: 'parte-5', n: 'Os reis de Israel', livros: '1 e 2 Samuel, 1 e 2 Reis, 1 e 2 Crônicas, Salmos, Provérbios', cor: '#c9962c',
    resumo: 'Israel pede um rei. Deus escolhe Davi, um homem segundo o seu coração, e promete que da família dele virá um Rei eterno.',
    cenas: [
      { t: 'O menino Samuel', r: '1 Samuel 1–3',
        x: 'Ana não podia ter filhos e orou chorando no templo. Deus a ouviu, e ela entregou o menino Samuel para servir a Deus com o sacerdote Eli. Certa noite, Samuel ouviu uma voz chamando seu nome três vezes. Eli entendeu que era Deus e ensinou o menino a responder. Samuel se tornou profeta e juiz de Israel.',
        v: 'Fala, porque o teu servo ouve.', vr: '1 Samuel 3:10',
        s: '<rect width="320" height="200" fill="#2e2a4a"/>' + '<rect x="0" y="150" width="320" height="50" fill="#5a4a3a"/>' + d.raios(240, 60, '#fff3b0', .12) +
          '<rect x="180" y="30" width="16" height="130" fill="#d9b77a" stroke="#22303c" stroke-width="2.5"/><rect x="290" y="30" width="16" height="130" fill="#d9b77a" stroke="#22303c" stroke-width="2.5"/>' +
          '<path d="M232 110 h16 l-4 10 h-8Z" fill="#c9a24a" stroke="#22303c" stroke-width="2"/>' + d.fogo(240, 112, .35) + d.an('an-pulsa', '<circle cx="240" cy="100" r="30" fill="#ffd54a" opacity=".18"/>') +
          '<rect x="40" y="150" width="90" height="16" rx="6" fill="#8a6a4a" stroke="#22303c" stroke-width="2.5"/>' + d.P(90, 168, { c: '#fffaf0', b: '#3aa6dd', a: 'ora', s: .8 }) },
      { t: 'Davi é escolhido', r: '1 Samuel 16',
        x: 'O povo quis um rei como as outras nações, e Saul foi coroado. Mas Saul desobedeceu a Deus. Então Deus enviou Samuel a Belém, à casa de Jessé. Nenhum dos filhos mais velhos foi escolhido. Faltava o caçula, que cuidava das ovelhas: Davi. Samuel derramou azeite sobre a cabeça dele, e o Espírito do Senhor veio sobre Davi.',
        v: 'O homem vê o que está diante dos olhos, porém o Senhor olha para o coração.', vr: '1 Samuel 16:7',
        s: d.ceu('day') + d.nuvem(40, 36) + d.nuvem(220, 50, .8) + d.morros(140, '#c8e2a0', '#8ccc6a') + d.ovelha(250, 180) + d.ovelha(286, 186, 1, true) + d.ovelha(220, 192) +
          d.P(150, 188, { c: '#f4c66a', k: 1, h: 2, a: 'ora', s: .9 }) + d.P(104, 190, { c: '#fffaf0', b: '#7a3a8a', d: '#ddd', h: 3, a: 'aponta' }) +
          '<path d="M126 132 l10 -4 l4 8 l-8 6Z" fill="#c9a24a" stroke="#22303c" stroke-width="2"/>' + d.an('an-cai', '<circle cx="146" cy="138" r="3" fill="#f4d03f"/>') },
      { t: 'Davi e Golias', r: '1 Samuel 17',
        x: 'O gigante filisteu Golias desafiava o exército de Israel todos os dias, e ninguém tinha coragem de enfrentá-lo. O jovem Davi ficou indignado: quem é ele para afrontar o Deus vivo? Sem armadura, só com uma funda e cinco pedras lisas, Davi enfrentou o gigante. Uma pedra acertou a testa de Golias, e ele caiu.',
        v: 'Tu vens a mim com espada... eu, porém, vou a ti em nome do Senhor.', vr: '1 Samuel 17:45',
        s: d.ceu('day') + d.nuvem(30, 40) + d.morros(150, '#c8e2a0', '#a9db8d') +
          '<g transform="translate(232 190) scale(1.9)">' + d.P(0, 0, { c: '#9aa4ad', b: '#6b4a2c', d: true, h: 1, k: 1, a: 'abertos', f: 1 }) + '</g>' +
          '<path d="M276 40 L268 192" stroke="#5a4a3a" stroke-width="5"/><path d="M270 32 l8 -12 l6 14Z" fill="#9aa4ad" stroke="#22303c" stroke-width="2"/>' +
          d.P(70, 192, { c: '#f4c66a', k: 1, h: 2, a: 'aponta' }) + '<path d="M92 144 Q100 130 108 136" fill="none" stroke="#7a4a24" stroke-width="2"/>' +
          d.an('an-pedra', '<circle cx="110" cy="132" r="4" fill="#9a8a70" stroke="#22303c" stroke-width="1.5"/>') },
      { t: 'Davi e Jônatas', r: '1 Samuel 18–20',
        x: 'Depois da vitória sobre Golias, Jônatas, filho do rei Saul, ficou muito amigo de Davi. Ele deu a Davi a sua capa, a sua espada e o seu arco, e os dois fizeram uma aliança de amizade. Quando Saul, com inveja, quis matar Davi, Jônatas o avisou com um sinal combinado: flechas atiradas no campo. Os dois se despediram chorando, fiéis um ao outro diante de Deus.',
        v: 'O amigo ama em todo tempo.', vr: 'Provérbios 17:17',
        s: d.ceu('dawn') + d.sol(60, 62, 18) + d.raios(60, 62, '#fff', .18) + d.morros(150, '#e0d0a0', '#a9c97a') + d.arvore(276, 186, 1.2) + d.P(138, 190, { c: '#f4c66a', k: 1, h: 2, a: 'abertos' }) + d.P(180, 190, { c: '#3a6fb0', b: '#f4c66a', k: 0, h: 1, d: '#4a2c17', a: 'abertos', f: 1 }) + d.an('an-flutua', '<path d="M159 118 c-4 -6 -12 -2 -8 4 l8 7 l8 -7 c4 -6 -4 -10 -8 -4Z" fill="#e8503a" ' + d.K + ' stroke-width="1.5"/>') + d.an('an-cai', '<path d="M222 150 L246 142 M246 142 l-6 -1.6 l2 5Z" stroke="#22303c" stroke-width="2" fill="#22303c"/><path d="M232 168 L256 162 M256 162 l-6 -1.4 l2 5Z" stroke="#22303c" stroke-width="2" fill="#22303c"/>') },
      { t: 'Abigail traz a paz', a: 52, r: '1 Samuel 25',
        x: 'Davi e os seus homens tinham protegido os pastores de Nabal, um homem muito rico. Mas, quando pediram um pouco de comida, Nabal os tratou com grosseria. Furioso, Davi foi se vingar. Abigail, a esposa de Nabal, carregou jumentos com pães, passas e figos, correu ao encontro de Davi e falou com humildade e sabedoria. Davi ouviu, agradeceu a Deus e desistiu da vingança.',
        v: 'Bendito seja o SENHOR Deus de Israel, que te enviou para que hoje me encontrasses.', vr: '1 Samuel 25:32',
        s: d.ceu('day') + d.nuvem(40, 28, .8) + '<path d="M0 112 Q60 74 128 100 T250 88 T320 104 V160 H0Z" fill="#d2c38a" ' + K + '/><path d="M30 104 q30 -14 60 -2 M150 104 q30 -14 60 -4" stroke="#b5a56a" stroke-width="2.2" fill="none"/>' + d.arbusto(150, 124, .7, '#8aa05a') + '<path d="M0 138 Q90 124 180 136 T320 132 V200 H0Z" fill="#dcc48a" ' + K + '/>' +
          [[44, 158, 1.15], [34, 194, 1.4]].map(function (p) { return '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] + ')">' + d.jumento(0, 0, 1) + '<path d="M-16 -29 Q-2 -34 12 -29 L14 -16 H-18Z" fill="#a8483a" ' + K + ' stroke-width="1.6"/><path d="M-17 -20 H13" stroke="#f2cf5b" stroke-width="1.6"/><path d="M-19 -27 Q-23 -42 -11 -42 Q0 -42 -3 -27Z" fill="#d9c08a" ' + K + ' stroke-width="1.6"/><path d="M-3 -27 Q-5 -43 6 -43 Q17 -42 14 -27Z" fill="#c9a064" ' + K + ' stroke-width="1.6"/><path d="M-15 -38 q4 3 8 0 M2 -39 q4 3 8 0" stroke="#7a5a34" stroke-width="1.6" fill="none"/></g>'; }).join('') +
          '<g transform="translate(140 194) scale(1.55)"><path d="M-27 0 Q-27 -11 -10 -13 L10 -12 Q14 -4 12 0Z" fill="#2f7f8a" ' + K + '/><clipPath id="cena-abi"><rect x="-60" y="-120" width="120" height="101"/></clipPath><g transform="translate(0 12)"><g clip-path="url(#cena-abi)">' + d.P(0, 0, { c: '#2f7f8a', b: '#f0d9a4', m: 1, v: '#f4ead2', k: 1, h: 0, a: 'abertos' }) + '</g></g></g>' +
          d.P(262, 172, { c: '#5a6a7a', b: '#3a2a1c', k: 1, h: 2, d: true, s: 1.1, f: 1 }) + d.P(298, 182, { c: '#7a5a4a', b: '#3a2a1c', k: 2, h: 1, s: 1.15, f: 1 }) + d.P(228, 195, { c: '#d9b56a', b: '#8a5a32', h: '#b5562a', d: '#a04a24', k: 1, a: 'segura', s: 1.55, f: 1 }) },
      { t: 'O rei Davi', r: '2 Samuel · Salmos',
        x: 'Davi se tornou rei, conquistou Jerusalém e levou para lá a arca de Deus dançando de alegria. Ele também errou gravemente, mas se arrependeu de coração. Davi escreveu muitos salmos, cânticos de louvor e oração que cantamos até hoje. Deus lhe prometeu que o seu trono duraria para sempre: o Messias viria da família dele.',
        v: 'O Senhor é o meu pastor; nada me faltará.', vr: 'Salmos 23:1',
        s: d.ceu('dawn') + d.sol(250, 70, 22) + d.raios(250, 70, '#fff', .2) + d.morros(150, '#e0d0a0', '#c9b27a') + d.cidade(156, '#e9cf9e') +
          d.P(150, 192, { c: '#7a3a8a', b: '#f4c66a', d: true, h: 2, k: 1, r: 1, a: 'segura', s: 1.2 }) +
          d.an('an-resp', '<path d="M162 148 Q186 126 178 104 L168 106 Q170 130 154 140Z" fill="#c98a3a" stroke="#22303c" stroke-width="2.5"/><path d="M164 112 L160 140 M170 110 L164 140 M175 112 L168 138" stroke="#fff" stroke-width="1"/>') +
          d.an('an-nota', '<g fill="#22303c"><circle cx="200" cy="110" r="4"/><path d="M204 110 V92 l8 3" stroke="#22303c" stroke-width="2" fill="none"/><circle cx="220" cy="96" r="4"/><path d="M224 96 V78" stroke="#22303c" stroke-width="2"/></g>') },
      { t: 'Salomão e o templo', r: '1 Reis 3–10',
        x: 'Salomão, filho de Davi, pediu a Deus sabedoria em vez de riqueza. Deus lhe deu sabedoria e muito mais. Ele construiu em Jerusalém um templo magnífico, e a glória de Deus encheu a casa. Salomão escreveu muitos provérbios. Mas, no fim da vida, se desviou atrás dos deuses de suas muitas esposas.',
        v: 'O temor do Senhor é o princípio da sabedoria.', vr: 'Provérbios 9:10',
        s: d.ceu('day') + d.raios(160, 70, '#fff3b0', .25) + d.nuvem(20, 30) + d.nuvem(250, 40, .9) + d.chao(160, '#e7d3a6') + d.templo(160, 160, 1.4) +
          d.an('an-pulsa', '<ellipse cx="160" cy="64" rx="70" ry="16" fill="#fff" opacity=".5"/>') +
          d.P(60, 192, { c: '#3a5aa8', b: '#f4c66a', d: true, k: 1, r: 1, a: 'abertos' }) + d.P(270, 194, { c: '#e8503a', k: 2, a: 'cima', f: 1, s: .9 }) },
      { t: 'O reino se divide', r: '1 Reis 11–22 · 2 Reis',
        x: 'Depois de Salomão, o reino se dividiu em dois: Israel, ao norte, com dez tribos, e Judá, ao sul, com Jerusalém. Muitos reis adoraram ídolos e levaram o povo ao pecado. Alguns, como Ezequias e Josias, voltaram para Deus. Mesmo assim, Deus não desistiu do seu povo e enviou profetas para chamá-lo ao arrependimento.',
        v: 'Se o meu povo... se humilhar, e orar... eu ouvirei dos céus.', vr: '2 Crônicas 7:14',
        s: d.ceu('storm') + d.nuvemEscura(130, 20, 1.2) + d.morros(140, '#9aa58a', '#7d8a6a') +
          '<path d="M160 100 L150 130 L166 150 L152 200" fill="none" stroke="#22303c" stroke-width="5"/>' +
          d.casa(30, 150, 40, 36) + d.casa(70, 150, 30, 44, '#f1dcae') + d.casa(230, 150, 44, 34) + d.casa(274, 150, 34, 46, '#f1dcae') +
          d.P(100, 192, { c: '#a83a3a', b: '#f4c66a', d: true, k: 1, r: 1, a: 'aponta', f: 1 }) + d.P(220, 192, { c: '#3a5aa8', b: '#f4c66a', d: true, h: 1, r: 1, a: 'aponta' }) +
          '<g font-family="Baloo 2,sans-serif" font-weight="800" font-size="14" fill="#fff" stroke="#22303c" stroke-width="3" paint-order="stroke"><text x="44" y="90">Israel</text><text x="236" y="90">Judá</text></g>' }
    ]
  },
  {
    id: 'parte-6', n: 'Os profetas', livros: 'Isaías a Malaquias (e 1 e 2 Reis)', cor: '#7a5ab8',
    resumo: 'Deus envia mensageiros para alertar o povo, chamar ao arrependimento e anunciar a chegada de um Salvador.',
    cenas: [
      { t: 'Elias e o fogo do céu', r: '1 Reis 17–18',
        x: 'O rei Acabe e a rainha Jezabel levaram Israel a adorar Baal. O profeta Elias desafiou os 450 profetas de Baal no monte Carmelo: o Deus que responder com fogo, esse é Deus. Eles gritaram o dia todo e nada aconteceu. Elias encharcou seu altar com água e orou. Fogo caiu do céu e consumiu tudo. O povo gritou: o Senhor é Deus!',
        v: 'Só o Senhor é Deus! Só o Senhor é Deus!', vr: '1 Reis 18:39',
        s: d.ceu('sunset') + d.an('an-fogoceu', '<path d="M150 0 L120 120 L200 120 L170 0Z" fill="#ffd54a" opacity=".55"/>') + '<path d="M0 200 L0 150 Q160 100 320 150 L320 200Z" fill="#a08a5a" stroke="#22303c" stroke-width="2.5"/>' +
          altar(160, 160) + d.fogo(160, 138, 1.3) + d.P(84, 176, { c: '#7a5a3a', b: '#3aa6dd', d: true, h: 1, k: 1, a: 'cima' }) +
          d.P(250, 178, { c: '#a83a3a', d: true, k: 2, f: 1, a: 'abertos', s: .85 }) + d.P(286, 182, { c: '#8a4a7a', d: true, k: 0, f: 1, s: .8 }) },
      { t: 'O rei Josafá e o coral', a: 52, r: '2 Crônicas 20',
        x: 'Três povos se juntaram para atacar Judá, e o rei Josafá teve medo. Ele chamou todas as famílias a Jerusalém para orar: não sabemos o que fazer, mas os nossos olhos estão em ti. Deus respondeu que a batalha era dele. No dia seguinte, o rei pôs cantores na frente do exército. Quando começaram a louvar, Deus confundiu os inimigos, e Judá nem precisou lutar.',
        v: 'Dai graças ao SENHOR, porque sua misericórdia é para sempre.', vr: '2 Crônicas 20:21',
        s: d.ceu('dawn') + d.sol(160, 92, 17) + d.morros(116, '#c79c88', '#d9bd86') + d.chao(138, '#e3ca92') + [d.P(60, 146, { c: '#7a5a4a', b: '#5a3a1c', u: '#e3b23c', d: true, k: 2, s: .62 }), d.P(110, 146, { c: '#7a5a4a', b: '#5a3a1c', u: '#e3b23c', d: true, k: 2, s: .62 }), d.P(210, 146, { c: '#7a5a4a', b: '#5a3a1c', u: '#e3b23c', d: true, k: 2, s: .62 }), d.P(262, 146, { c: '#7a5a4a', b: '#5a3a1c', u: '#e3b23c', d: true, k: 2, s: .62 })].join('') + ROUPA(44, 190, 1.4, { c: '#f7f3e8', b: '#8a3f7a', k: 1, h: 1, d: true, u: '#fbf8ef', a: 'segura' }, BAR('#8a3f7a', '#f2cf5b') + HARPA) + ROUPA(108, 194, 1.5, { c: '#f7f3e8', b: '#3a6aa0', k: 1, h: 1, d: true, u: '#fbf8ef', a: 'segura' }, BAR('#3a6aa0', '#f2cf5b') + LIRA) + ROUPA(170, 195, 1.5, { c: '#f7f3e8', b: '#3f8a6a', k: 1, h: 1, d: true, u: '#fbf8ef', a: 'cima' }, BAR('#3f8a6a', '#f2cf5b')) + ROUPA(248, 195, 1.65, { c: '#5a4a9a', b: '#e3b23c', k: 1, h: 0, d: true, r: 1, a: 'abertos' }, BAR('#2f2560', '#f2cf5b')) + '<g transform="translate(76 88) scale(1.2)"><g class="an-sobe"><path d="M-3 0 V-17 L9 -20 V-4" stroke="#22303c" stroke-width="2.6" fill="none"/><ellipse cx="-6" rx="4.6" ry="3.4" fill="#c94f4f" stroke="#22303c" stroke-width="1.5"/><ellipse cx="6" cy="-4" rx="4.6" ry="3.4" fill="#c94f4f" stroke="#22303c" stroke-width="1.5"/></g></g>' + '<g transform="translate(140 84) scale(1.2)"><g class="an-sobe"><path d="M-3 0 V-17 L9 -20 V-4" stroke="#22303c" stroke-width="2.6" fill="none"/><ellipse cx="-6" rx="4.6" ry="3.4" fill="#4a97cc" stroke="#22303c" stroke-width="1.5"/><ellipse cx="6" cy="-4" rx="4.6" ry="3.4" fill="#4a97cc" stroke="#22303c" stroke-width="1.5"/></g></g>' },
      { t: 'O carro de fogo', r: '2 Reis 2',
        x: 'Elias tinha um discípulo fiel, Eliseu. Quando chegou a hora, um carro de fogo com cavalos de fogo separou os dois, e Elias subiu ao céu num redemoinho. Eliseu pegou o manto de Elias e recebeu porção dobrada do seu espírito. Por meio de Eliseu, Deus fez muitos milagres.',
        v: 'Meu pai, meu pai, carros de Israel e seus cavaleiros!', vr: '2 Reis 2:12',
        s: d.ceu('dusk') + d.estrelas(20, 13, 80) + d.an('an-gira', '<g style="transform-origin:200px 60px"><path d="M200 60 m-50 0 a50 20 0 1 0 100 0 a50 20 0 1 0 -100 0" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/></g>') +
          d.an('an-sobe', '<path d="M170 80 L240 80 L230 100 L178 100Z" fill="#f59b3a" stroke="#22303c" stroke-width="2.5"/><circle cx="190" cy="104" r="11" fill="#e8503a" stroke="#22303c" stroke-width="2.5"/>' + d.fogo(216, 82, .9) + d.fogo(250, 90, .8) +
          '<path d="M246 80 Q270 60 290 72 L280 90 L256 92Z" fill="#f59b3a" stroke="#22303c" stroke-width="2.5"/>' + d.P(200, 80, { c: '#7a5a3a', d: true, h: 1, k: 1, a: 'cima', s: .7 })) +
          d.morros(160, '#6a6a8a', '#5a5a7a') + d.P(90, 192, { c: '#4f7a9a', d: true, k: 0, a: 'cima' }) + '<path d="M140 150 q10 -20 24 -8 q-4 20 -24 8Z" fill="#a07a4a" stroke="#22303c" stroke-width="2"/>' },
      { t: 'O azeite da viúva', a: 52, r: '2 Reis 4',
        x: 'Uma viúva tinha uma dívida que não podia pagar, e o credor queria levar os seus dois filhos como escravos. Em casa só restava uma botija de azeite. Eliseu mandou pedir vasilhas vazias emprestadas a todos os vizinhos, fechar a porta e despejar. O azeite não parou de sair até encher a última vasilha! Ela vendeu o azeite, pagou a dívida e viveu do resto com os filhos.',
        v: 'Vai, e vende o azeite, e paga a teus credores; e tu e teus filhos vivei do que restar.', vr: '2 Reis 4:7',
        s: '<rect width="320" height="200" fill="#dcc197"/>' + d.chao(150, '#a9875a') + '<path d="M0 14 H320" stroke="#7a5a38" stroke-width="9"/>' + [30, 90, 150, 210, 270].map(function (x) { return '<circle cx="' + x + '" cy="14" r="6" fill="#8a6640" ' + K + '/>'; }).join('') +
          '<rect x="34" y="44" width="32" height="26" fill="#bfe3f7" ' + K + '/><path d="M50 44 V70 M34 57 H66" stroke="#7a5a38" stroke-width="3"/><rect x="258" y="62" width="46" height="88" fill="#8a5a32" ' + K + '/><path d="M273 62 V150 M289 62 V150" stroke="#6b4424" stroke-width="2"/><rect x="254" y="102" width="54" height="7" rx="2" fill="#6b4424" ' + K + '/>' +
          VASO(24, 168, .9, 'jarro', '#b5673a', true, true) + VASO(56, 164, .8, 'pote', '#c98a52', true) + VASO(238, 164, .8, 'bilha', '#a8573a', true) +
          d.P(112, 184, { c: '#5a5f72', b: '#8a7a5a', m: 1, v: '#cfc4ac', k: 1, h: 1, a: 'aponta', s: 1.15 }) +
          '<path d="M159 130 Q165 136 165 160" fill="none" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M159 130 Q165 136 165 160" fill="none" stroke="#e8b92a" stroke-width="3.4" stroke-linecap="round"/><g transform="translate(136 119) rotate(112)">' + VASO(0, 0, .62, 'jarro', '#b5673a', false) + '</g>' +
          VASO(166, 190, 1.05, 'pote', '#c27c4a', true) + d.P(214, 188, { c: '#b9774a', b: '#8a5a32', k: 1, h: 0, a: 'cima', s: .82 }) + d.P(272, 190, { c: '#6b8a5a', b: '#8a5a32', k: 1, h: 1, a: 'segura', s: .68, f: 1 }) + VASO(272, 180, .42, 'tigela', '#c98a52', false) + VASO(52, 192, .75, 'tigela', '#c27c4a', true) },
      { t: 'Eliseu e a sunamita', a: 52, r: '2 Reis 4',
        x: 'Em Suném, uma mulher bondosa preparou um quarto no terraço para o profeta Eliseu descansar. Deus deu a ela um filho, que ela tanto queria. Um dia o menino passou mal no campo e morreu. A mãe correu até o monte Carmelo para buscar Eliseu. Ele entrou no quarto, fechou a porta e orou ao Senhor. O menino espirrou sete vezes, abriu os olhos, e a mãe o recebeu vivo.',
        v: 'E o jovem espirrou sete vezes, e abriu seus olhos.', vr: '2 Reis 4:35',
        s: '<rect width="320" height="200" fill="#efe0bc"/><path d="M0 16 H320" stroke="#22303c" stroke-width="13"/><path d="M0 16 H320" stroke="#8a5a32" stroke-width="9"/><circle cx="28" cy="16" r="5.5" fill="#7a4a24" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="92" cy="16" r="5.5" fill="#7a4a24" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="156" cy="16" r="5.5" fill="#7a4a24" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="220" cy="16" r="5.5" fill="#7a4a24" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="284" cy="16" r="5.5" fill="#7a4a24" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M134 104 V62 Q160 42 186 62 V104Z" fill="#aee0f5" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M136 90 Q160 78 184 88 V103 H136Z" fill="#a9c97a"/><path d="M128 108 h64 v-6 h-64Z" fill="#d9c08a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><rect y="150" width="320" height="50" fill="#c49a64"/><path d="M0 150 H320" stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 166 H320 M0 184 H320 M54 150 V166 M154 150 V166 M254 150 V166 M104 166 V184 M206 166 V184" stroke="#a07a46" stroke-width="1.5"/>' + PECA(226, 176, 1.3, CAMA_M) + d.raios(200, 60, '#fff', .25) + ROUPA(92, 195, 1.75, { c: '#7a6a4a', b: '#4a3a2a', k: 1, h: 3, d: true, a: 'ora' }, BAR('#4a3a2a', '#d9c8a0')) },
      { t: 'Naamã no rio Jordão', a: 52, r: '2 Reis 5',
        x: 'Naamã era comandante do exército da Síria, mas tinha lepra. Uma menina de Israel, que servia na casa dele, disse que o profeta podia curá-lo. Naamã foi até Eliseu, que mandou dizer: Lave-se sete vezes no Jordão. Ele achou simples demais e se irritou, mas os seus servos o convenceram a obedecer. No sétimo mergulho, a pele ficou limpa como a de um menino, e Naamã reconheceu o Deus de Israel.',
        v: 'Então ele desceu e mergulhou sete vezes no Jordão, conforme à palavra do homem de Deus.', vr: '2 Reis 5:14',
        s: d.ceu('day') + d.sol(44, 34, 16) + d.nuvem(210, 34, .9) + d.morros(112, '#c9d49a', '#9ab86a') + d.palmeira(24, 134, .8) + d.palmeira(300, 130, .7) + CAVALO(232, 134, .72, '#8a5a3a') + CAVALO(268, 138, .72, '#b98a5a') +
          d.P(66, 140, { c: '#9a8a70', k: 2, h: 0, a: 'cima', s: .72 }) + d.P(98, 138, { c: '#6b8a5a', k: 1, h: 1, a: 'abertos', s: .7 }) +
          d.raios(166, 132, '#fff', .16) + d.P(166, 180, { c: '#8a3a2a', b: '#d9b13b', k: 2, h: 0, d: true, a: 'cima', s: 1.2 }) +
          '<path d="M0 148 Q80 138 160 146 T320 144 V200 H0Z" fill="#4f97c8" opacity=".9"/><path d="M0 148 Q80 138 160 146 T320 144" fill="none" stroke="#dff1fa" stroke-width="3"/>' +
          d.an('an-onda', '<g fill="none" stroke="#dff1fa" stroke-width="2.6" stroke-linecap="round"><ellipse cx="166" cy="158" rx="34" ry="6"/><ellipse cx="166" cy="160" rx="54" ry="10" opacity=".6"/><path d="M30 172 q12 -5 24 0 M250 168 q12 -5 24 0 M78 188 q12 -5 24 0 M228 188 q12 -5 24 0"/></g>') +
          d.an('an-pisca', '<g fill="#fff" stroke="#22303c" stroke-width="1.2"><path d="M128 126 q-5 8 0 10 q5 -2 0 -10Z M206 122 q-5 8 0 10 q5 -2 0 -10Z M118 108 q-4 6 0 8 q4 -2 0 -8Z M216 104 q-4 6 0 8 q4 -2 0 -8Z"/></g>') + d.arbusto(18, 158, .8, '#6a9a3a') + d.arbusto(306, 154, .8, '#6a9a3a') },
      { t: 'Jonas e o grande peixe', r: 'Jonas 1–4',
        x: 'Deus mandou Jonas pregar em Nínive, a cidade inimiga. Jonas fugiu de navio para o lado oposto. Veio uma tempestade, ele foi lançado ao mar e um grande peixe o engoliu. Lá dentro, três dias e três noites, Jonas orou. O peixe o devolveu à praia. Jonas pregou, Nínive se arrependeu e Deus a perdoou, mostrando que ama todos os povos.',
        v: 'Do Senhor vem a salvação.', vr: 'Jonas 2:9',
        s: '<rect width="320" height="200" fill="url(#g-sea)"/><rect width="320" height="44" fill="#8fd3f3"/>' + d.nuvem(220, 20, .8) + d.barco(70, 44, .55) +
          d.mar(44, '#3a95d0') + d.baleia(150, 120, 1) + d.an('an-bolha', '<g fill="#fff" opacity=".7"><circle cx="70" cy="96" r="4"/><circle cx="78" cy="84" r="3"/><circle cx="72" cy="72" r="2"/></g>') +
          d.P(108, 128, { c: '#f4c66a', d: true, k: 1, a: 'ora', s: .55 }) + d.peixe(270, 170, .8) + d.peixe(40, 180, .6, '#e8503a', true) },
      { t: 'Isaías anuncia o Messias', r: 'Isaías · Miqueias · Jeremias',
        x: 'Os profetas falavam de juízo, mas também de esperança. Isaías anunciou que uma virgem daria à luz um filho chamado Emanuel, Deus conosco, e que um servo sofreria pelos pecados do povo. Miqueias disse que ele nasceria em Belém. Jeremias falou de uma nova aliança escrita no coração. Tudo apontava para Jesus.',
        v: 'Porque um menino nos nasceu, um filho se nos deu.', vr: 'Isaías 9:6',
        s: d.ceu('dusk') + d.estrelas(40, 31, 110) + d.estrela(250, 46, 18) + d.raios(250, 46, '#fff3b0', .15) + d.morros(150, '#8a7aa8', '#6a5a8a') + d.cidade(162, '#cfb88a') +
          d.P(110, 192, { c: '#7a3a8a', b: '#f4c66a', d: '#ddd', h: 3, k: 1, a: 'aponta', s: 1.1 }) + d.rolo(60, 172, .9) },
      { t: 'Josias e o livro perdido', a: 52, r: '2 Reis 22–23',
        x: 'Josias virou rei aos oito anos. O povo tinha se esquecido de Deus e adorava ídolos, mas ele quis fazer o que era certo. Quando mandou consertar o templo, o sacerdote Hilquias achou ali o livro da Lei. O escrivão Safã leu tudo para o rei, que chorou ao ver como o povo estava longe de Deus. Josias tirou os ídolos, leu o livro para todos, e o povo prometeu voltar para Deus e celebrou uma grande Páscoa.',
        v: 'Achei o livro da lei na casa do SENHOR.', vr: '2 Reis 22:8',
        s: d.ceu('day') + d.sol(36, 32, 15) + d.nuvem(236, 30, .8) + '<path d="M0 146 V100 H320 V146Z" fill="#d3b67c" ' + K + '/><path d="M0 115 H320 M0 130 H320 M40 100 V115 M76 115 V130 M30 130 V145 M250 100 V115 M292 115 V130 M262 130 V145" stroke="#b08f55" stroke-width="1.6"/>' + d.templo(160, 144, 1.42) + d.chao(144, '#dcc68e') +
          d.raios(150, 156, '#fff3b0', .2) + d.P(196, 192, { c: '#3a5aa8', b: '#f4c66a', h: 1, k: 1, d: true, r: 1, a: 'abertos', s: 1.24, f: 1 }) + d.P(104, 192, { c: '#fbf6e8', b: '#3a6aa0', d: '#d5d0c6', h: 3, k: 1, u: '#f2ead6', a: 'segura', s: 1.2 }) + d.rolo(104, 162, .82) +
          d.P(52, 190, { c: '#7a5a4a', b: '#e0c48a', d: true, h: 0, k: 2, u: '#c9b48a', a: 'aponta', s: 1.06 }) + d.P(252, 192, { c: '#8a5a7a', b: '#5a3a1c', m: 1, v: '#e9d8b4', k: 1, h: 0, a: 'ora', s: 1.02, f: 1 }) + d.P(292, 194, { c: '#6b8a5a', b: '#5a3a1c', k: 2, h: 1, a: 'cima', s: .84, f: 1 }) }
    ]
  },
  {
    id: 'parte-7', n: 'Exílio e volta', livros: 'Daniel, Ester, Esdras, Neemias, Lamentações, Ezequiel, Malaquias', cor: '#4a7ab0',
    resumo: 'Por causa da idolatria, o povo é levado para a Babilônia. Mesmo longe de casa, Deus guarda os fiéis e depois traz o povo de volta.',
    cenas: [
      { t: 'Jerusalém cai', r: '2 Reis 25 · Lamentações',
        x: 'O reino do norte já tinha sido levado pela Assíria. Judá também não ouviu os profetas. Em 586 a.C., o rei Nabucodonosor destruiu Jerusalém e o templo, e levou o povo para a Babilônia. Jeremias chorou pela cidade, mas lembrou que as misericórdias de Deus se renovam a cada manhã. Deus prometeu trazê-los de volta depois de setenta anos.',
        v: 'As suas misericórdias não têm fim; renovam-se cada manhã.', vr: 'Lamentações 3:22-23',
        s: d.ceu('storm') + d.an('an-fumaca', '<path d="M100 120 q-14 -30 6 -60 q16 -24 -4 -56" fill="none" stroke="#5a5a5a" stroke-width="14" opacity=".5" stroke-linecap="round"/>') +
          d.chao(150, '#a08a6a') + d.muralha(30, 160, 140, 50, '#bfa06a') + '<path d="M70 110 L84 124 L98 112 L112 126" fill="none" stroke="#22303c" stroke-width="3"/>' + d.fogo(70, 108, .8) + d.fogo(130, 108, .7) +
          d.P(210, 190, { c: '#7a6a55', d: true, h: 3, a: 'ora', o: 1 }) + d.P(250, 192, { c: '#4f7a9a', m: 1, v: '#cfc5b4', k: 1, a: 'ora', o: 1, s: .9 }) + d.P(284, 194, { c: '#e8503a', s: .7, k: 1, o: 1 }) },
      { t: 'Ezequiel e o vale dos ossos', a: 52, r: 'Ezequiel 36–37',
        x: 'Longe da sua terra, o povo dizia: a nossa esperança acabou. Então Deus mostrou uma visão ao profeta Ezequiel: um vale cheio de ossos secos. Quando Ezequiel falou a palavra de Deus, os ossos se juntaram, e o Espírito soprou dos quatro ventos. Eles viveram e ficaram em pé, uma multidão enorme! Deus estava dizendo que daria vida nova ao seu povo e o levaria de volta para casa.',
        v: 'E porei meu espírito em vós, e vivereis.', vr: 'Ezequiel 37:14',
        s: d.ceu('dawn') + d.raios(160, 70, '#fff', .3) + '<path d="M0 116 Q40 60 96 92 Q132 112 160 114 Q196 112 230 88 Q280 54 320 104 V200 H0Z" fill="#a58c72" ' + K + '/><path d="M0 128 Q160 112 320 128 V200 H0Z" fill="#cbb488" ' + K + '/>' +
          d.an('an-nuvem', [[60, 36, 1.1], [236, 30, 1.2], [160, 60, .9]].map(function (p) { return '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] + ')" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"><path d="M-30 -4 H12 q12 0 12 -9 q0 -8 -8 -8 q-7 0 -7 6 M-22 5 H24 q9 0 9 8 q0 7 -7 7 q-6 0 -6 -5 M-34 14 H4"/></g>'; }).join('')) +
          [[150, 146, '#4f7a9a', 0, .8], [184, 142, '#a8683a', 1, .78], [218, 146, '#6b8a5a', 0, .8], [254, 142, '#8a5a7a', 1, .78], [290, 148, '#c9a24a', 0, .82], [168, 174, '#7f6bb0', 1, 1.05], [212, 178, '#5a7a8a', 0, 1.08], [258, 176, '#b5562a', 1, 1.05], [298, 184, '#6b8a5a', 0, 1.1]].map(function (p, i) { return d.P(p[0], p[1], { c: p[2], b: '#5a3a1c', m: p[3], v: p[3] ? '#e9d8b4' : 0, k: i % 3, h: i % 3, a: i % 2 ? 'cima' : 'abertos', s: p[4] }); }).join('') +
          [[130, 186, 14], [24, 186, -18], [20, 150, 30]].map(function (p) { return '<g transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ') scale(.8)"><path d="M-10 -2 Q-15 -7 -16 -2 Q-20 0 -16 3 Q-14 7 -10 3 H10 Q14 7 16 3 Q20 0 16 -2 Q15 -7 10 -2Z" fill="#f4eedd" stroke="#6b5f4c" stroke-width="1.8"/></g>'; }).join('') +
          d.P(76, 194, { c: '#f1ead6', b: '#7a4a8a', d: '#8d867c', h: 3, k: 1, u: '#d9c9a8', a: 'abertos', s: 1.6 }) },
      { t: 'A fornalha ardente', r: 'Daniel 3',
        x: 'Na Babilônia, Nabucodonosor fez uma estátua de ouro e mandou todos se ajoelharem diante dela. Sadraque, Mesaque e Abede-Nego se recusaram: nosso Deus pode nos livrar, e se não livrar, mesmo assim não adoraremos. Foram jogados numa fornalha superaquecida. O rei olhou e viu quatro homens andando no fogo, sem se queimar. Deus estava com eles.',
        v: 'O nosso Deus, a quem nós servimos, é que nos pode livrar.', vr: 'Daniel 3:17',
        s: '<rect width="320" height="200" fill="#3a2a2a"/>' + '<path d="M40 200 L40 60 Q160 10 280 60 L280 200Z" fill="#8a4a2a" stroke="#22303c" stroke-width="3"/>' +
          '<path d="M70 200 L70 80 Q160 40 250 80 L250 200Z" fill="#f59b3a"/>' + d.an('an-chama', '<path d="M70 200 Q90 140 110 170 Q130 110 160 160 Q190 100 210 170 Q230 130 250 200Z" fill="#ffd54a"/>') +
          d.P(100, 190, { c: '#3aa6dd', k: 1, a: 'cima', s: .9 }) + d.P(140, 188, { c: '#7cc36b', k: 2, a: 'ora', s: .9 }) + d.P(220, 190, { c: '#e8503a', k: 0, a: 'cima', s: .9 }) +
          d.P(180, 186, { c: '#fff', l: 1, k: 1, s: .95 }) },
      { t: 'Daniel na cova dos leões', r: 'Daniel 1–6',
        x: 'Daniel foi levado jovem para a Babilônia e serviu a vários reis com sabedoria, sem deixar de ser fiel a Deus. Seus inimigos convenceram o rei Dario a proibir orações a qualquer deus. Daniel continuou orando três vezes por dia, com a janela aberta. Foi jogado na cova dos leões, mas Deus enviou seu anjo e fechou a boca dos leões.',
        v: 'O meu Deus enviou o seu anjo e fechou a boca dos leões.', vr: 'Daniel 6:22',
        s: '<rect width="320" height="200" fill="#4a3a2e"/>' + d.raios(160, -10, '#fff3b0', .2) + '<ellipse cx="160" cy="0" rx="50" ry="22" fill="#8fd3f3" stroke="#22303c" stroke-width="3"/>' +
          '<path d="M0 200 L0 60 Q60 40 110 20 L210 20 Q260 40 320 60 L320 200Z" fill="#7a6248" stroke="#22303c" stroke-width="2.5" fill-rule="evenodd"/><path d="M20 200 L20 80 Q160 20 300 80 L300 200Z" fill="#9a7d5c"/>' +
          d.P(160, 186, { c: '#3a5aa8', b: '#f4c66a', d: true, k: 1, a: 'ora' }) + d.leao(70, 192, 1) + d.leao(254, 192, 1, true) + d.P(160, 110, { c: '#fff', w: 1, l: 1, s: .8, a: 'abertos' }) },
      { t: 'A rainha Ester', r: 'Ester 1–10',
        x: 'Ester, uma jovem judia órfã, se tornou rainha da Pérsia. Hamã, um homem poderoso, tramou exterminar todos os judeus. Seu primo Mardoqueu lhe disse: quem sabe se não foi para um momento como este que você chegou ao reino? Ester jejuou e se apresentou ao rei arriscando a vida. O rei estendeu o cetro, e o povo foi salvo.',
        v: 'Quem sabe se para tal tempo como este chegaste a este reino?', vr: 'Ester 4:14',
        s: '<rect width="320" height="200" fill="#5a2a4a"/>' + '<rect y="160" width="320" height="40" fill="#c9a24a"/>' + [30, 110, 210, 290].map(function (x) { return '<rect x="' + (x - 8) + '" y="20" width="16" height="142" fill="#e8d4a6" stroke="#22303c" stroke-width="2.5"/>'; }).join('') +
          '<path d="M0 10 Q80 40 160 10 Q240 40 320 10 V0 H0Z" fill="#a83a5a"/>' + '<rect x="210" y="120" width="70" height="44" fill="#ffc83a" stroke="#22303c" stroke-width="2.5"/>' +
          d.P(246, 170, { c: '#3a5aa8', b: '#ffc83a', d: true, k: 1, r: 1, a: 'aponta', f: 1, s: 1.1 }) + '<path d="M214 110 L196 132" stroke="#c9a24a" stroke-width="4" stroke-linecap="round"/><circle cx="196" cy="132" r="4" fill="#ffc83a" stroke="#22303c" stroke-width="1.5"/>' +
          d.P(130, 190, { c: '#a83a5a', b: '#ffc83a', m: 1, h: 1, k: 1, r: 1, a: 'ora', s: 1.1 }) },
      { t: 'A volta e os muros', r: 'Esdras · Neemias · Malaquias',
        x: 'O rei persa Ciro deixou os judeus voltarem para casa, como Deus tinha prometido. Eles reconstruíram o templo. Esdras ensinou a lei ao povo, e Neemias liderou a reconstrução dos muros de Jerusalém em apenas 52 dias. O último profeta, Malaquias, anunciou um mensageiro que prepararia o caminho. Depois, foram cerca de 400 anos de espera.',
        v: 'A alegria do Senhor é a vossa força.', vr: 'Neemias 8:10',
        s: d.ceu('dawn') + d.sol(70, 70, 20) + d.morros(150, '#e0c89a', '#cbb07a') + d.muralha(110, 170, 210, 60, '#e2c48a') + d.templo(220, 110, .6) +
          '<rect x="60" y="120" width="44" height="50" fill="none" stroke="#8a5a33" stroke-width="3"/><path d="M60 140 H104 M60 160 H104 M82 120 V170" stroke="#8a5a33" stroke-width="3"/>' +
          d.P(50, 192, { c: '#3a5aa8', d: true, k: 1, a: 'segura' }) + d.an('an-sobe', d.pedra(50, 160, 7)) + d.P(150, 196, { c: '#e8503a', d: true, k: 2, a: 'cima', s: .9 }) + d.rolo(260, 186, .8) }
    ]
  },
  {
    id: 'parte-8', n: 'Jesus, o Salvador', livros: 'Mateus, Marcos, Lucas, João', cor: '#d23f2f',
    resumo: 'O Filho de Deus se faz homem. Jesus ensina, cura, perdoa, morre na cruz pelos nossos pecados e ressuscita ao terceiro dia.',
    cenas: [
      { t: 'O anjo visita Maria', r: 'Lucas 1',
        x: 'Na cidade de Nazaré, o anjo Gabriel apareceu a Maria, uma jovem noiva de José. Ele disse: você vai ter um filho, e o chamará Jesus. Ele será chamado Filho do Altíssimo e o seu reino não terá fim. Maria perguntou como isso seria possível, e o anjo respondeu que o Espírito Santo viria sobre ela. Maria respondeu com fé.',
        v: 'Eis aqui a serva do Senhor; cumpra-se em mim segundo a tua palavra.', vr: 'Lucas 1:38',
        s: '<rect width="320" height="200" fill="#e9d3a6"/>' + '<rect x="200" y="30" width="80" height="70" fill="url(#g-day)" stroke="#22303c" stroke-width="3"/><path d="M240 30 V100 M200 65 H280" stroke="#22303c" stroke-width="3"/>' +
          '<rect y="160" width="320" height="40" fill="#c9a26a"/>' + d.raios(90, 80, '#fff', .3) +
          d.an('an-flutua', d.P(90, 150, { c: '#fff', w: 1, l: 1, a: 'abertos', s: 1.1 })) + d.P(220, 186, { c: '#3a6ab0', v: '#9ac4ec', m: 1, k: 1, a: 'ora', s: 1.1 }) },
      { t: 'Nasce Jesus', r: 'Lucas 2',
        x: 'O imperador ordenou um recenseamento, e José e Maria viajaram até Belém. Não havia lugar na hospedaria, e Jesus nasceu num estábulo, deitado numa manjedoura. Naquela noite, anjos apareceram a pastores no campo cantando glória a Deus. Os pastores correram para ver o menino e contaram a todos o que tinham ouvido.',
        v: 'Hoje vos nasceu o Salvador, que é Cristo, o Senhor.', vr: 'Lucas 2:11',
        s: d.ceu('night') + d.estrelas(40, 17, 100) + d.estrela(160, 26, 14) + d.an('an-pulsa', '<path d="M160 40 L140 100 L180 100Z" fill="#fff3b0" opacity=".35"/>') + d.chao(170, '#4a3a2a') +
          '<path d="M60 90 L160 52 L260 90 L260 176 L60 176Z" fill="#a66a3a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/><rect x="84" y="92" width="152" height="84" fill="#5a3518" stroke="#22303c" stroke-width="2.5"/>' +
          '<path d="M134 160 L186 160 L178 176 L142 176Z" fill="#c98a52" stroke="#22303c" stroke-width="2.5"/><path d="M138 154 Q160 144 182 154 L178 160 H142Z" fill="#f4c66a" stroke="#22303c" stroke-width="2"/>' +
          '<circle cx="160" cy="150" r="14" fill="#fff3b0" opacity=".6"/><circle cx="160" cy="150" r="7" fill="#e8b48a" stroke="#22303c" stroke-width="2"/>' +
          d.P(118, 176, { c: '#3a6ab0', v: '#9ac4ec', m: 1, k: 1, a: 'ora', s: .9 }) + d.P(206, 176, { c: '#8a6a3a', b: '#3aa6dd', d: true, k: 1, a: 'cajado', f: 1, s: .9 }) +
          d.ovelha(40, 186) + d.P(290, 190, { c: '#7a6a55', d: '#ddd', k: 2, a: 'cajado', f: 1, s: .8 }) },
      { t: 'Simeão e Ana no templo', a: 52, r: 'Lucas 2',
        x: 'Quando Jesus tinha umas seis semanas, José e Maria o levaram ao templo, em Jerusalém. Ali estava Simeão, que esperava ver o Salvador antes de morrer. Ele tomou o menino nos braços e louvou a Deus. A profetisa Ana, uma viúva bem idosa que vivia orando no templo, chegou na mesma hora, agradeceu a Deus e falou do menino a todos os que esperavam a salvação.',
        v: 'Pois os meus olhos viram tua salvação.', vr: 'Lucas 2:30',
        s: PATIO('gold') + d.P(136, 195, { c: '#5b6fa0', b: '#d9b56a', d: '#ece8de', k: 1, h: 3, u: '#efe6cc', a: 'segura', s: 1.65 }) + MENINO(136, 154, 1.55) + d.P(66, 194, { c: '#7d5a86', b: '#d9c7a0', m: 1, v: '#ddd3e4', k: 1, h: 3, a: 'cima', s: 1.5 }) + d.P(210, 195, { c: '#4a7ab0', b: '#d9c7a0', m: 1, v: '#e9f0f7', k: 1, a: 'ora', s: 1.4, f: 1 }) + d.P(262, 194, { c: '#8a6a3a', b: '#e6d3a4', d: true, k: 1, a: 'segura', s: 1.5, f: 1 }) },
      { t: 'Os magos e a estrela', r: 'Mateus 2',
        x: 'Magos do Oriente viram uma estrela especial e viajaram para adorar o Rei dos judeus. A estrela os guiou até onde estava o menino. Eles se ajoelharam e ofereceram ouro, incenso e mirra. Avisados em sonho, voltaram por outro caminho, e José levou a família para o Egito para proteger Jesus do rei Herodes.',
        v: 'Vimos a sua estrela no Oriente e viemos adorá-lo.', vr: 'Mateus 2:2',
        s: d.ceu('dusk') + d.estrelas(30, 41, 90) + d.estrela(260, 34, 16) + d.deserto(150) + d.camelo(80, 176, 1.2) + d.camelo(170, 180, 1, false) +
          d.P(60, 196, { c: '#7a3a8a', b: '#f4c66a', d: true, k: 2, r: 1, s: .85, a: 'segura' }) + d.P(140, 196, { c: '#3a8a6a', b: '#f4c66a', d: '#ddd', k: 0, r: 1, s: .85 }) + d.P(230, 194, { c: '#a83a3a', b: '#f4c66a', d: true, k: 1, r: 1, s: .85, a: 'aponta' }) +
          '<rect x="62" y="166" width="14" height="10" fill="#ffc83a" stroke="#22303c" stroke-width="1.5"/>' },
      { t: 'Jesus no templo aos doze anos', r: 'Lucas 2',
        x: 'Quando Jesus tinha doze anos, foi com Maria e José a Jerusalém para a festa da Páscoa. Na volta, os pais andaram um dia inteiro sem perceber que o menino tinha ficado. Depois de três dias de procura, o acharam no templo, sentado no meio dos mestres, ouvindo e fazendo perguntas. Todos se admiravam da sua sabedoria. Jesus disse: Eu devia estar nas coisas de meu Pai. Depois voltou com eles para Nazaré e lhes era obediente.',
        v: 'E Jesus crescia em sabedoria, em estatura, e em graça para com Deus e as pessoas.', vr: 'Lucas 2:52',
        s: d.ceu('gold') + d.raios(160, 60, '#fff', .2) + d.templo(160, 150, 1.6) + d.chao(150, '#e9d9b4') + d.P(96, 190, { c: '#fffaf0', b: '#3a6fb0', d: '#ddd', h: 3, a: 'segura' }) + d.rolo(96, 158, .5) + d.J(160, 192, { s: .68, a: 'abertos' }) + d.P(222, 190, { c: '#7a3a8a', b: '#f4c66a', d: '#ccc', h: 3, a: 'aponta', f: 1 }) + d.P(266, 192, { c: '#3a6fb0', d: true, h: 1, k: 2, a: 'ora', f: 1, s: .92 }) },
      { t: 'O batismo no Jordão', r: 'Mateus 3 · Marcos 1',
        x: 'João Batista pregava no deserto: arrependam-se, o reino dos céus está perto! Ele batizava no rio Jordão. Jesus, já adulto, veio ser batizado. Quando saiu da água, o céu se abriu, o Espírito Santo desceu como uma pomba e uma voz disse: Este é o meu Filho amado. Depois Jesus venceu as tentações no deserto e começou seu ministério.',
        v: 'Este é o meu Filho amado, em quem me comprazo.', vr: 'Mateus 3:17',
        s: d.ceu('day') + d.raios(160, -10, '#fff3b0', .35) + d.nuvem(30, 30) + d.nuvem(240, 24, .9) + d.an('an-desce', d.pomba(160, 50, .8)) +
          d.morros(130, '#b7dfa0', '#8ccc6a') + '<path d="M0 150 Q160 130 320 150 V200 H0Z" fill="#3a95d0" stroke="#22303c" stroke-width="2.5"/>' + d.an('an-onda', '<path d="M30 170 q12 -5 24 0 M250 176 q12 -5 24 0 M120 188 q12 -5 24 0" stroke="#9fdcf5" stroke-width="2.5" fill="none"/>') +
          '<g clip-path="url(#c-agua)">' + d.J(160, 190, { a: 'ora', l: 1 }) + d.P(220, 192, { c: '#a0652a', b: '#7a4a24', d: true, h: 1, k: 1, a: 'aponta', f: 1 }) + '</g>' },
      { t: 'Venham, sigam-me', r: 'Lucas 5 · Mateus 4',
        x: 'Às margens do mar da Galileia, Jesus encontrou pescadores que tinham trabalhado a noite toda sem pegar nada. Ele mandou jogar as redes de novo, e elas quase arrebentaram de tantos peixes. Pedro caiu aos pés dele. Jesus chamou Pedro, André, Tiago e João: sigam-me, e eu os farei pescadores de homens. Ao todo, ele escolheu doze discípulos.',
        v: 'Vinde após mim, e eu vos farei pescadores de homens.', vr: 'Mateus 4:19',
        s: d.ceu('dawn') + d.sol(260, 90, 22) + d.morros(110, '#d9c8a6', '#c4b088') + '<rect y="110" width="320" height="90" fill="url(#g-sea)"/>' + d.barco(170, 150, 1.1) +
          '<path d="M120 156 Q150 196 210 190 L228 152" fill="none" stroke="#c9b48a" stroke-width="2" stroke-dasharray="3 3"/>' + d.peixe(150, 178, .6) + d.peixe(180, 184, .6, '#e8503a') + d.peixe(200, 172, .5, '#f4c66a', true) +
          d.P(150, 134, { c: '#4f7a9a', d: true, h: 1, k: 1, a: 'abertos', s: .7 }) + d.P(190, 134, { c: '#a0652a', d: true, k: 2, s: .7, a: 'cima' }) +
          '<path d="M0 180 Q40 170 80 186 V200 H0Z" fill="#e7c27a" stroke="#22303c" stroke-width="2.5"/>' + d.J(46, 190, { a: 'abertos' }) },
      { t: 'A água vira vinho', r: 'João 2',
        x: 'Jesus, sua mãe e os discípulos foram convidados para um casamento em Caná da Galileia. No meio da festa, o vinho acabou. Maria disse aos empregados: Façam tudo o que ele mandar. Jesus pediu que enchessem de água seis grandes talhas de pedra e levassem um pouco ao mestre da festa. A água tinha virado o melhor vinho! Foi o primeiro sinal de Jesus, e os discípulos creram nele.',
        v: 'Fazei tudo quanto ele vos disser.', vr: 'João 2:5',
        s: d.ceu('sunset') + '<path d="M0 40 Q80 62 160 44 T320 42" fill="none" stroke="#22303c" stroke-width="1.5"/>' + d.an('an-vento', '<g stroke="#22303c" stroke-width="1.2"><path d="M24 46 l6 12 l6 -10Z" fill="#ffc83a"/><path d="M64 54 l6 12 l6 -10Z" fill="#3aa6dd"/><path d="M104 56 l6 12 l6 -11Z" fill="#e8503a"/><path d="M184 50 l6 12 l6 -10Z" fill="#7cc36b"/><path d="M224 44 l6 12 l6 -10Z" fill="#ffc83a"/><path d="M264 44 l6 12 l6 -10Z" fill="#e8503a"/></g>') + d.casa(16, 150, 70, 52, '#f1dcae') + d.chao(150, '#e9cf9e') + d.P(76, 190, { m: 1, v: '#3a6fb0', c: '#9fc7e0', k: 1, a: 'segura' }) + d.J(124, 190, { a: 'abertos' }) + '<g transform="translate(196 190) scale(1)">' + '<path d="M-10 0 Q-14 -18 -8 -30 L-9 -34 H9 L8 -30 Q14 -18 10 0Z" fill="#c9a27a" ' + d.K + '/><path d="M-6 -26 Q-9 -14 -6 -4" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/><ellipse cx="0" cy="-34" rx="9" ry="2.6" fill="#8a1f3d" ' + d.K + ' stroke-width="1.5"/>' + '</g>' + '<g transform="translate(226 190) scale(1)">' + '<path d="M-10 0 Q-14 -18 -8 -30 L-9 -34 H9 L8 -30 Q14 -18 10 0Z" fill="#c9a27a" ' + d.K + '/><path d="M-6 -26 Q-9 -14 -6 -4" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/><ellipse cx="0" cy="-34" rx="9" ry="2.6" fill="#8a1f3d" ' + d.K + ' stroke-width="1.5"/>' + '</g>' + '<g transform="translate(256 190) scale(1)">' + '<path d="M-10 0 Q-14 -18 -8 -30 L-9 -34 H9 L8 -30 Q14 -18 10 0Z" fill="#c9a27a" ' + d.K + '/><path d="M-6 -26 Q-9 -14 -6 -4" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/><ellipse cx="0" cy="-34" rx="9" ry="2.6" fill="#8a1f3d" ' + d.K + ' stroke-width="1.5"/>' + '</g>' + d.P(294, 190, { c: '#c98a52', h: 2, k: 2, a: 'segura', f: 1, s: .9 }) },
      { t: 'Nicodemos visita Jesus à noite', r: 'João 3',
        x: 'Nicodemos era um mestre dos judeus e foi falar com Jesus de noite. Jesus lhe disse que, para ver o Reino de Deus, é preciso nascer de novo, nascer do Espírito. Nicodemos não entendeu: como alguém pode nascer de novo? Então Jesus falou do maior amor de todos: Deus amou tanto o mundo que deu o seu único Filho, para que todo aquele que nele crê tenha a vida eterna.',
        v: 'Porque Deus amou o mundo de tal maneira, que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.', vr: 'João 3:16',
        s: d.ceu('night') + d.estrelas(30, 5, 100) + d.lua(262, 40) + d.cidade(158, '#4a4f7a') + d.chao(156, '#3a3f66') + d.an('an-pulsa', '<circle cx="160" cy="156" r="34" fill="#ffb547" opacity=".38"/>') + '<path d="M150 160 Q160 168 172 160 L176 156 H146Z" fill="#c98a3a" ' + d.K + ' stroke-width="2"/>' + d.fogo(168, 156, .22) + d.J(122, 190, { a: 'abertos' }) + d.P(204, 190, { c: '#5a3a8a', b: '#f4c66a', d: '#bbb', h: 3, a: 'segura', f: 1 }) },
      { t: 'A mulher junto ao poço', r: 'João 4',
        x: 'Cansado da viagem, Jesus sentou junto a um poço em Samaria, ao meio-dia. Uma mulher veio buscar água, e Jesus lhe pediu de beber. Ela se espantou, porque judeus e samaritanos não se falavam. Jesus lhe ofereceu a água viva, que mata a sede para sempre, e mostrou que conhecia toda a sua vida. Ela correu para a cidade: Venham ver um homem que me disse tudo o que eu fiz! Não seria ele o Cristo?',
        v: 'Aquele que beber da água que eu lhe der nunca mais terá sede.', vr: 'João 4:14',
        s: d.ceu('desert') + d.sol(160, 34, 18) + d.deserto(150) + d.palmeira(36, 186, 1.2) + d.palmeira(292, 184, 1) + '<g transform="translate(160 188)"><path d="M-22 -24 V-60 M22 -24 V-60" stroke="#7a4a24" stroke-width="4" stroke-linecap="round"/><path d="M-28 -60 H28" stroke="#7a4a24" stroke-width="5" stroke-linecap="round"/><path d="M0 -60 V-44" stroke="#22303c" stroke-width="1.5"/><path d="M-6 -44 H6 L4 -34 H-4Z" fill="#a0703f" ' + d.K + ' stroke-width="1.5"/><ellipse cx="0" cy="-24" rx="27" ry="7" fill="#3a7ab8" ' + d.K + '/><path d="M-27 -24 V-2 Q0 6 27 -2 V-24 Q0 -16 -27 -24Z" fill="#b8ad9a" ' + d.K + '/><path d="M-18 -14 h12 M4 -12 h14 M-10 -5 h10" stroke="#22303c" stroke-width="1.4" opacity=".4"/></g>' + d.J(108, 190, { a: 'abertos' }) + d.P(214, 190, { m: 1, v: '#e8503a', c: '#f4c66a', k: 2, a: 'segura', f: 1 }) + '<g transform="translate(244 190) scale(0.7)">' + '<path d="M-10 0 Q-14 -18 -8 -30 L-9 -34 H9 L8 -30 Q14 -18 10 0Z" fill="#c9a27a" ' + d.K + '/><path d="M-6 -26 Q-9 -14 -6 -4" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/><ellipse cx="0" cy="-34" rx="9" ry="2.6" fill="#8a1f3d" ' + d.K + ' stroke-width="1.5"/>' + '</g>' },
      { t: 'O Sermão do Monte', r: 'Mateus 5–7',
        x: 'Jesus subiu a um monte e ensinou a multidão. Disse que são felizes os humildes, os que choram, os mansos e os que buscam a justiça. Ensinou a amar até os inimigos, a perdoar, a não viver ansioso e a orar o Pai Nosso. Terminou dizendo que quem ouve suas palavras e as pratica é como quem constrói a casa sobre a rocha.',
        v: 'Buscai primeiro o reino de Deus, e a sua justiça.', vr: 'Mateus 6:33',
        s: d.ceu('day') + d.sol(50, 36, 16) + d.nuvem(240, 30) + '<path d="M0 200 L0 150 Q120 60 200 100 Q260 120 320 110 L320 200Z" fill="#8ccc6a" stroke="#22303c" stroke-width="2.5"/>' +
          d.J(140, 98, { a: 'abertos' }) + d.arvore(250, 120, .7) +
          [[60, 160, '#e8503a', 1], [100, 170, '#3aa6dd', 2], [150, 176, '#f4c66a', 0], [200, 168, '#7cc36b', 1], [250, 176, '#8b5aa8', 3], [40, 190, '#f59b3a', 0], [130, 196, '#4f7a9a', 1], [210, 196, '#e8503a', 2], [280, 194, '#3a8a6a', 1]].map(function (p, i) { return d.P(p[0], p[1], { c: p[2], k: p[3], m: i % 3 === 0, h: i % 4, s: .7 }); }).join('') },
      { t: 'O semeador', r: 'Mateus 13',
        x: 'Jesus ensinava com parábolas, histórias do dia a dia. Um semeador saiu a semear. Parte das sementes caiu à beira do caminho, e as aves comeram. Outra parte caiu entre pedras e secou; outra caiu entre espinhos e foi sufocada. Mas uma parte caiu em boa terra e deu muito fruto. A semente é a palavra de Deus, e a boa terra é o coração que ouve, entende e obedece.',
        v: 'O que foi semeado em boa terra, este é o que ouve e entende a palavra, e dá fruto.', vr: 'Mateus 13:23',
        s: d.ceu('day') + d.sol(274, 40, 16) + d.nuvem(150, 34, .8) + d.morros(146, '#e0d0a0', '#b98a52') + '<path d="M0 168 Q160 158 320 166 M0 182 Q160 172 320 180 M0 196 Q160 186 320 194" fill="none" stroke="#22303c" stroke-width="1.5" opacity=".3"/>' + d.pomba(52, 62, .5) + d.pomba(96, 80, .4, true) + d.pedra(140, 176, 8) + d.pedra(152, 182, 6, '#b8ad9a') + d.an('an-vento', '<g stroke="#4f9a45" stroke-width="2.2" stroke-linecap="round" fill="#7cc36b"><path d="M206 184 V156 M226 186 V150 M246 184 V154 M266 186 V148 M286 184 V156 M306 186 V152" fill="none"/><ellipse cx="206" cy="152" rx="3" ry="7" fill="#f4c66a"/><ellipse cx="226" cy="146" rx="3" ry="7" fill="#f4c66a"/><ellipse cx="246" cy="150" rx="3" ry="7" fill="#f4c66a"/><ellipse cx="266" cy="144" rx="3" ry="7" fill="#f4c66a"/><ellipse cx="286" cy="152" rx="3" ry="7" fill="#f4c66a"/><ellipse cx="306" cy="148" rx="3" ry="7" fill="#f4c66a"/></g>') + d.P(90, 188, { c: '#c98a52', b: '#7a4a24', d: true, h: 0, k: 1, a: 'aponta' }) + '<path d="M80 168 q-8 10 2 16 q10 2 12 -8Z" fill="#e7d6b0" ' + d.K + ' stroke-width="1.8"/>' + d.an('an-cai', '<g fill="#7a4a24"><circle cx="114" cy="150" r="1.6"/><circle cx="120" cy="158" r="1.6"/><circle cx="110" cy="162" r="1.6"/></g>') },
      { t: 'Jesus acalma a tempestade', r: 'Marcos 4',
        x: 'Certa noite, Jesus e os discípulos atravessavam o mar num barco. Veio uma tempestade tão forte que as ondas enchiam o barco, e Jesus dormia. Apavorados, eles o acordaram: Mestre, não te importa que pereçamos? Jesus repreendeu o vento e disse ao mar: Cala-te, aquieta-te. E houve grande calmaria. Eles perguntaram: quem é este, que até o vento e o mar lhe obedecem?',
        v: 'Por que sois tão tímidos? Ainda não tendes fé?', vr: 'Marcos 4:40',
        s: d.ceu('storm') + d.nuvemEscura(10, 30, 1.3) + d.nuvemEscura(190, 20, 1.4) + d.an('an-raio', '<path d="M260 50 L250 80 L262 80 L248 112" fill="none" stroke="#ffd54a" stroke-width="4" stroke-linejoin="round"/>') +
          [20, 70, 120, 170, 220, 270].map(function (x, i) { return '<line class="an-chuva" style="animation-delay:-' + (i * .2) + 's" x1="' + x + '" y1="60" x2="' + (x - 10) + '" y2="84" stroke="#cfe6f5" stroke-width="2"/>'; }).join('') +
          d.barco(160, 140, 1.4) + d.J(160, 120, { a: 'abertos', s: .85 }) + d.P(110, 122, { c: '#4f7a9a', d: true, h: 1, s: .7, a: 'cima' }) + d.P(210, 122, { c: '#a0652a', d: true, k: 2, s: .7, a: 'ora', f: 1 }) +
          d.an('an-balanca', '<path d="M0 150 q20 -24 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V200 H0Z" fill="#2a5a8a" stroke="#22303c" stroke-width="2.5"/>') },
      { t: 'A filha de Jairo', a: 52, r: 'Marcos 5',
        x: 'Jairo, um dos chefes da sinagoga, ajoelhou-se aos pés de Jesus: sua única filha, de doze anos, estava muito doente. No caminho, chegou a notícia de que a menina tinha morrido. Jesus disse: Não tenha medo, apenas creia. Em casa, ele entrou no quarto com os pais e três discípulos, pegou a mão dela e disse: Talita cumi, menina, levante-se! Ela se levantou e andou, e Jesus mandou que lhe dessem de comer.',
        v: 'Não temas; crê somente.', vr: 'Marcos 5:36',
        s: '<rect width="320" height="200" fill="#dcc7a0"/><path d="M0 34 H320 M0 62 H320 M0 90 H320 M0 118 H320 M90 34 V62 M190 34 V62 M280 34 V62 M130 62 V90 M240 62 V90 M36 90 V118 M170 90 V118 M290 90 V118" stroke="#c4ab80" stroke-width="1.6"/><path d="M0 12 H320" stroke="#22303c" stroke-width="15"/><path d="M0 12 H320" stroke="#7a4f2c" stroke-width="11"/><rect x="30" y="38" width="42" height="40" fill="#aee0f5" ' + K + '/><path d="M51 38 V78 M30 58 H72" stroke="#7a4f2c" stroke-width="3"/>' + d.raios(150, 110, '#fff', .3) + '<rect y="146" width="320" height="54" fill="#b08a5c"/><path d="M0 146 H320" ' + K + '/>' +
          g(206, 172, '<path d="M-52 0 V-12 M52 0 V-12" stroke="#22303c" stroke-width="8"/><path d="M-52 0 V-12 M52 0 V-12" stroke="#7a4f2c" stroke-width="4"/><rect x="-60" y="-18" width="120" height="9" rx="2" fill="#8a5a32" ' + K + '/><path d="M-58 -18 Q-58 -26 -50 -26 H50 Q58 -26 58 -18Z" fill="#efe3c8" ' + K + '/><path d="M-6 -26 Q8 -34 30 -31 Q54 -31 57 -22 L55 -12 H-20Z" fill="#c9705a" ' + K + '/><path d="M8 -14 V-29 M32 -13 V-31" stroke="#f4d9a0" stroke-width="2.4"/>') +
          d.J(92, 192, { s: 1.28, a: 'aponta' }) + d.P(146, 192, { c: '#e0a03a', b: '#a8432f', m: 1, k: 1, h: 0, a: 'cima', s: 1.02 }) + d.P(208, 196, { c: '#a8586a', b: '#e0c48a', m: 1, v: '#f0e2c8', k: 1, h: 0, a: 'cima', s: 1.16, f: 1 }) + d.P(268, 194, { c: '#3f6a8a', b: '#e0c48a', d: true, h: 1, k: 1, u: '#f2ead6', a: 'cima', s: 1.2, f: 1 }) + d.P(40, 188, { c: '#6c8fb3', b: '#a0703f', k: 1, h: 3, d: true, a: 'abertos', s: 1.08 }) },
      { t: 'Pães e peixes para todos', r: 'João 6',
        x: 'Uma multidão seguiu Jesus até um lugar deserto e ficou com fome. Os discípulos só encontraram um menino com cinco pães e dois peixes. Jesus agradeceu a Deus, partiu os pães e mandou distribuir. Cerca de cinco mil homens, além de mulheres e crianças, comeram à vontade, e ainda sobraram doze cestos. Jesus disse: Eu sou o pão da vida.',
        v: 'Eu sou o pão da vida; aquele que vem a mim não terá fome.', vr: 'João 6:35',
        s: d.ceu('day') + d.nuvem(30, 30) + d.nuvem(230, 40, .8) + d.morros(130, '#c8e2a0', '#a9db8d') + d.J(150, 170, { a: 'cima' }) +
          d.P(200, 180, { c: '#f4c66a', s: .6, k: 1 }) + d.cesto(204, 186, .6, true) + d.cesto(70, 196, 1, true) + d.cesto(110, 196, .9, true) + d.cesto(250, 196, 1, true) +
          d.peixe(144, 116, .6) + d.peixe(162, 112, .6, '#f59b3a', true) + d.P(30, 170, { c: '#e8503a', k: 2, s: .6 }) + d.P(290, 168, { c: '#3aa6dd', s: .6, m: 1, h: 1, f: 1 }) },
      { t: 'Jesus anda sobre as águas', r: 'Mateus 14',
        x: 'Depois de alimentar a multidão, Jesus mandou os discípulos atravessarem o mar de barco e subiu ao monte para orar. De madrugada, com o vento contra, eles viram Jesus andando sobre as águas e gritaram de medo. Jesus disse: Tenham coragem, sou eu, não tenham medo! Pedro pediu para ir até ele e andou sobre a água, mas, ao reparar no vento, começou a afundar. Jesus estendeu a mão e o segurou.',
        v: 'Tende bom ânimo! Sou eu, não tenhais medo.', vr: 'Mateus 14:27',
        s: d.ceu('night') + d.estrelas(20, 9, 80) + d.lua(48, 38) + d.nuvemEscura(190, 26, 1) + d.barco(258, 150, 1.05) + d.P(248, 130, { c: '#4f7a9a', d: true, h: 1, s: .6, a: 'cima' }) + d.P(272, 130, { c: '#7a3a8a', d: true, h: 2, k: 2, s: .6, a: 'ora', f: 1 }) + d.J(118, 160, { a: 'abertos', l: 1 }) + d.P(176, 176, { c: '#a0652a', d: true, k: 2, h: 1, a: 'cima', s: .9, f: 1 }) + d.an('an-balanca', '<path d="M0 160 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V200 H0Z" fill="#1f4a7a" stroke="#22303c" stroke-width="2.5"/><path d="M30 178 q10 -5 20 0 M150 186 q10 -5 20 0 M250 180 q10 -5 20 0" stroke="#9fdcf5" stroke-width="2" fill="none" stroke-linecap="round"/>') },
      { t: 'Jesus cura os doentes', r: 'Marcos 2 · 10 · Lucas 8',
        x: 'Por onde passava, Jesus curava: cegos voltavam a ver, surdos a ouvir, paralíticos a andar. Bartimeu, um cego, gritou: Jesus, Filho de Davi, tem misericórdia de mim! Jesus parou e o curou. Ele até ressuscitou a filha de Jairo. Os milagres mostravam quem Jesus é e o seu amor por quem sofre.',
        v: 'A tua fé te salvou.', vr: 'Marcos 10:52',
        s: d.ceu('day') + d.sol(270, 40, 16) + d.chao(150, '#e7c27a') + d.cidade(150, '#e9cf9e') + d.raios(170, 140, '#fff3b0', .25) +
          d.J(140, 190, { a: 'aponta' }) + d.P(196, 192, { c: '#8a7a6a', d: true, k: 2, a: 'cima', f: 1 }) +
          d.an('an-pisca', '<g fill="#ffd54a" stroke="#22303c" stroke-width="1.5"><path d="M180 120 l3 7 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1Z"/><path d="M214 112 l2 5 l5 1 l-4 3 l1 5 l-4 -2 l-4 2 l1 -5 l-4 -3 l5 -1Z"/></g>') +
          d.P(60, 194, { c: '#e8503a', s: .8, m: 1, k: 1 }) + d.P(270, 196, { c: '#3aa6dd', s: .8, k: 0, f: 1, a: 'cima' }) },
      { t: 'Os quatro amigos e o telhado', a: 52, r: 'Marcos 2',
        x: 'Em Cafarnaum, a casa onde Jesus ensinava estava tão cheia que ninguém passava pela porta. Quatro homens trouxeram um amigo paralítico numa maca. Sem desistir, subiram ao telhado, abriram um buraco e o desceram até Jesus. Vendo a fé deles, Jesus perdoou os pecados do homem e disse: Levante-se, pegue a sua maca e vá para casa. Ele se levantou diante de todos, e o povo deu glória a Deus.',
        v: 'A ti eu digo: levanta-te, toma teu leito, e vai para tua casa.', vr: 'Marcos 2:11',
        s: d.ceu('day') + d.nuvem(20, 24, .6) + PEDRAS(0, 74, 320, 92, '#7d7468', '#9a9082') + '<rect y="162" width="320" height="38" fill="#b8955f"/><path d="M0 162 H320" ' + K + '/>' +
          '<path d="M112 76 H208 L232 200 H88Z" fill="#fff6c8" opacity=".4"/>' +
          d.P(84, 68, { c: '#c9774a', b: '#5a3a1c', k: 1, h: 1, d: true, a: 'segura', s: .8 }) + d.P(48, 68, { c: '#5a8a7a', b: '#5a3a1c', k: 2, h: 0, d: true, a: 'segura', s: .8 }) + d.P(236, 68, { c: '#5a7ab0', b: '#5a3a1c', k: 0, h: 2, a: 'segura', s: .8, f: 1 }) + d.P(272, 68, { c: '#a88a3a', b: '#5a3a1c', k: 1, h: 1, d: true, a: 'segura', s: .8, f: 1 }) +
          '<rect x="-4" y="64" width="116" height="14" fill="#c9a877" ' + K + '/><rect x="208" y="64" width="116" height="14" fill="#c9a877" ' + K + '/>' + [14, 44, 74, 100, 220, 246, 276, 306].map(function (x) { return '<circle cx="' + x + '" cy="80" r="4.6" fill="#8a5f38" ' + K + '/>'; }).join('') +
          d.P(24, 188, { c: '#b5562a', k: 0, h: 1, d: true, a: 'cima', s: .86 }) + d.P(56, 182, { c: '#6b8a5a', k: 1, h: 0, m: 1, v: '#efe3c8', a: 'ora', s: .84 }) + d.P(272, 184, { c: '#3f4a6a', b: '#e9dfc6', k: 1, h: 3, d: true, s: .88, f: 1 }) + d.P(302, 190, { c: '#8a6a9a', k: 2, h: 1, m: 1, v: '#d9e6ee', a: 'cima', s: .86, f: 1 }) +
          d.J(226, 194, { a: 'abertos', s: 1.12, f: 1 }) +
          d.an('an-balanca', '<g fill="none"><path d="M92 50 L112 128 M56 50 L112 128 M228 50 L200 128 M264 50 L200 128" stroke="#22303c" stroke-width="4.4" stroke-linecap="round"/><path d="M92 50 L112 128 M56 50 L112 128 M228 50 L200 128 M264 50 L200 128" stroke="#d9b97a" stroke-width="2.2" stroke-linecap="round"/></g>' +
            '<path d="M106 132 H206" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M106 132 H206" stroke="#8a5a32" stroke-width="3.6" stroke-linecap="round"/><path d="M110 127 Q108 114 122 113 L140 115 V131 H112Z" fill="#efe3c8" ' + K + '/><g transform="translate(180 121) rotate(-90)">' + d.P(0, 0, { c: '#d9c08a', b: '#8a5a32', k: 1, h: 0, d: true, s: 1.08 }) + '</g><path d="M137 104 Q162 101 190 110 L194 132 H138 Q133 118 137 104Z" fill="#b5654a" ' + K + '/><path d="M147 104 V131 M162 104 V131 M177 107 V131" stroke="#e3b08a" stroke-width="2.4"/>') },
      { t: 'O filho que voltou', r: 'Lucas 15',
        x: 'Jesus contou a parábola de um filho que pediu a herança, foi para longe e gastou tudo. Passando fome, cuidando de porcos, ele caiu em si e resolveu voltar para pedir trabalho ao pai. Mas o pai o viu de longe, correu, abraçou e beijou o filho, e preparou uma festa. Assim Deus recebe quem se arrepende.',
        v: 'Este meu filho estava morto, e reviveu; tinha-se perdido, e foi achado.', vr: 'Lucas 15:24',
        s: d.ceu('sunset') + d.sol(250, 110, 22) + d.morros(140, '#e9b98a', '#c9a06a') + d.casa(230, 160, 70, 52, '#e9cf9e') +
          '<path d="M0 200 Q100 150 220 166" fill="none" stroke="#f2d49a" stroke-width="16"/>' +
          d.P(150, 186, { c: '#7a3a8a', b: '#f4c66a', d: '#ddd', h: 3, k: 1, a: 'abertos', f: 1 }) + d.P(120, 190, { c: '#8a7a6a', k: 1, h: 2, a: 'abertos' }) +
          d.an('an-pulsa', '<path d="M136 120 a5 5 0 0 1 9 -3 a5 5 0 0 1 9 3 q0 6 -9 12 q-9 -6 -9 -12Z" fill="#e8503a" stroke="#22303c" stroke-width="1.5"/>') },
      { t: 'O bom samaritano', r: 'Lucas 10',
        x: 'Um mestre da lei perguntou: quem é o meu próximo? Jesus contou de um homem assaltado e deixado ferido na estrada. Um sacerdote e um levita passaram de largo. Mas um samaritano, de um povo desprezado, parou, cuidou das feridas, o levou num jumento até uma hospedaria e pagou tudo. Jesus disse: vá e faça o mesmo.',
        v: 'Amarás o teu próximo como a ti mesmo.', vr: 'Lucas 10:27',
        s: d.ceu('desert') + d.sol(60, 36, 16) + '<path d="M0 120 L80 80 L160 110 L240 70 L320 110 L320 200 L0 200Z" fill="#d9b77a" stroke="#22303c" stroke-width="2.5"/>' +
          '<path d="M0 180 Q160 150 320 176" fill="none" stroke="#f2d49a" stroke-width="22"/>' + d.jumento(240, 184, 1.1, true) +
          d.P(170, 188, { c: '#3a8a6a', b: '#f4c66a', d: true, k: 2, a: 'segura' }) + '<g transform="rotate(-70 130 186)">' + d.P(130, 186, { c: '#cfc5b4', k: 0, o: 1, s: .9 }) + '</g>' +
          '<path d="M118 152 h12" stroke="#fff" stroke-width="4"/>' + d.P(40, 150, { c: '#fffaf0', b: '#3aa6dd', d: true, s: .55, f: 1 }) },
      { t: 'Marta e Maria', a: 52, r: 'Lucas 10',
        x: 'Marta recebeu Jesus em sua casa. Enquanto ela corria para preparar tudo, sua irmã Maria se sentou aos pés de Jesus para ouvir a sua palavra. Marta reclamou: Senhor, diga a ela que me ajude! Jesus respondeu com carinho: Marta, Marta, você está preocupada com muitas coisas, mas uma só é necessária. Servir é bom, e ouvir Jesus vem primeiro.',
        v: 'E Maria escolheu a boa parte, que não lhe será tirada.', vr: 'Lucas 10:42',
        s: '<rect width="320" height="200" fill="#e3cb9e"/><path d="M0 40 q80 6 160 0 t160 0 M0 92 q80 6 160 0 t160 0" stroke="#d3b884" stroke-width="2" fill="none"/><path d="M0 12 H320" stroke="#22303c" stroke-width="15"/><path d="M0 12 H320" stroke="#8a5a32" stroke-width="11"/><rect x="138" y="36" width="44" height="40" fill="#aee0f5" ' + K + '/><path d="M160 36 V76" stroke="#8a5a32" stroke-width="3"/><rect x="28" y="70" width="52" height="7" fill="#8a5a32" ' + K + '/><path d="M36 70 q-4 -12 10 -12 q12 0 18 5 q-2 7 -7 7z" fill="#b5673a" ' + K + '/><path d="M66 60 q-5 -8 0 -15 q6 7 0 15z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.6"/><rect y="140" width="320" height="60" fill="#b8905e"/><path d="M0 140 H320" ' + K + '/>' +
          g(284, 144, '<path d="M-32 0 V-22 Q-30 -50 0 -52 Q30 -50 32 -22 V0Z" fill="#b5673a" ' + K + '/><path d="M-16 0 V-15 Q-14 -28 0 -28 Q14 -28 16 -15 V0Z" fill="#2f2018" ' + K + '/><g transform="scale(.58)">' + d.fogo(0, 0, 1) + '</g>') +
          '<path d="M30 176 H196 L210 196 H16Z" fill="#a8432f" ' + K + '/><path d="M25 182 H201 M20 189 H206" stroke="#f4c66a" stroke-width="2"/><clipPath id="hs-mm"><rect x="-60" y="-120" width="120" height="103"/></clipPath>' +
          [[72, 1.42, d.J(0, 0, { a: 'aponta' }), '#fbfbf5'], [158, 1.32, d.P(0, 0, { c: '#8b5aa8', b: '#d9c08a', m: 1, v: '#e0c8ec', k: 1, h: 0, a: 'ora', f: 1 }), '#8b5aa8']].map(function (p) { return '<g transform="translate(' + p[0] + ' 190) scale(' + p[1] + ')"><g transform="translate(0 7)"><g clip-path="url(#hs-mm)">' + p[2] + '</g></g><path d="M-23 -1 Q-25 -11 -11 -13 H11 Q25 -11 23 -1 Q0 5 -23 -1Z" fill="' + p[3] + '" ' + K + '/><path d="M-13 -5 Q0 -11 13 -5" fill="none" stroke="#22303c" stroke-width="1.6" opacity=".5"/></g>'; }).join('') +
          d.P(246, 194, { c: '#5a8a7a', b: '#8a5a32', m: 1, v: '#efe0bc', k: 1, h: 1, a: 'segura', s: 1.34, f: 1 }) + d.cesto(246, 172, .74, true) },
      { t: 'O bom pastor', r: 'Lucas 15 · João 10',
        x: 'Jesus contou de um pastor que tinha cem ovelhas e perdeu uma. Ele deixou as noventa e nove e procurou a perdida até encontrar. Voltou alegre, com ela nos ombros. Jesus disse: Eu sou o bom pastor; o bom pastor dá a vida pelas ovelhas. Há alegria no céu por um pecador que se arrepende.',
        v: 'Eu sou o bom pastor; o bom pastor dá a sua vida pelas ovelhas.', vr: 'João 10:11',
        s: d.ceu('day') + d.nuvem(30, 40) + d.sol(270, 40, 16) + d.morros(140, '#c8e2a0', '#8ccc6a') + d.pedra(60, 186, 18) + d.arbusto(30, 194, 1.3) +
          '<g transform="translate(150 126) scale(1.1)"><path d="M-14 -10 a6 6 0 0 1 4 -10 a7 7 0 0 1 12 -2 a6 6 0 0 1 10 6 a6 6 0 0 1 -2 10 H-10 a5 5 0 0 1 -4 -4Z" fill="#fff" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="-16" cy="-12" rx="5" ry="6" fill="#4a3c33" stroke="#22303c" stroke-width="2"/></g>' +
          '<g transform="translate(200 126) scale(1.1)"><path d="M-14 -10 a6 6 0 0 1 4 -10 a7 7 0 0 1 12 -2 a6 6 0 0 1 10 6 a6 6 0 0 1 -2 10 H-10 a5 5 0 0 1 -4 -4Z" fill="#fff" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/></g>' +
          d.J(170, 192, { a: 'segura', s: 1.1 }) + d.ovelha(250, 186) + d.ovelha(280, 192, 1, true) + d.ovelha(260, 168, .8, true) },
      { t: 'Os dez leprosos', a: 52, r: 'Lucas 17',
        x: 'Na entrada de uma aldeia, dez homens com lepra pararam de longe e gritaram: Jesus, Mestre, tem misericórdia de nós! Jesus mandou que fossem se mostrar aos sacerdotes, e no caminho eles ficaram curados. Só um voltou, louvando a Deus em voz alta, e se ajoelhou aos pés de Jesus para agradecer. Ele era samaritano. Jesus perguntou: onde estão os outros nove?',
        v: 'Levanta-te, e vá; tua fé te salvou.', vr: 'Lucas 17:19',
        s: d.ceu('day') + d.sol(52, 40, 15) + d.morros(108, '#cfd49a', '#b4c07c') + d.casa(262, 132, 38, 30, '#ead3a2') + d.casa(228, 128, 32, 24, '#f1dcae') + '<path d="M0 138 Q150 122 320 136 V200 H0Z" fill="#dcc88e" ' + K + '/>' + d.arbusto(26, 144, .9, '#8fa36a') +
          [[170, 148, '#4f7a9a'], [190, 144, '#6b8a5a'], [210, 149, '#8a5a7a'], [230, 145, '#c9a24a'], [250, 150, '#5a7a8a'], [270, 146, '#a8483a'], [290, 151, '#7a6a4a'], [200, 158, '#7f6bb0'], [240, 160, '#3f7a6a']].map(function (p, i) { return d.P(p[0], p[1] + 6, { c: p[2], b: '#5a3a1c', k: 1 + i % 2, h: i % 3, d: i % 3 !== 1, a: i % 2 ? 'cima' : 'baixo', s: .72 }); }).join('') +
          d.J(76, 194, { a: 'abertos', s: 1.65 }) + JOELHO(158, 195, 1.6, '#b06a4a', { c: '#b06a4a', b: '#5a3a1c', k: 1, h: 0, d: true, a: 'ora' }) + d.P(26, 188, { c: '#5b7a4a', b: '#5a3a1c', k: 1, h: 0, d: true, s: 1.2 }) },
      { t: 'O cego Bartimeu', a: 52, r: 'Marcos 10 · Lucas 18',
        x: 'Perto de Jericó, o cego Bartimeu pedia ajuda sentado à beira do caminho. Quando ouviu que Jesus passava, gritou: Filho de Davi, tem misericórdia de mim! Muitos mandaram que ele se calasse, mas ele gritava ainda mais. Jesus parou e o chamou. Bartimeu jogou a capa, levantou-se e foi até ele. Na mesma hora voltou a ver e seguiu Jesus pelo caminho.',
        v: 'Vai; tua fé te salvou.', vr: 'Marcos 10:52',
        s: d.ceu('day') + d.nuvem(60, 30, .8) + d.morros(112, '#d9c69a', '#b9bf72') + d.muralha(20, 120, 82, 18, '#dcc08a') + d.casa(34, 102, 22, 16, '#ead3a2') + d.casa(62, 102, 26, 22, '#f1dcae') + d.palmeira(124, 130, .9) + d.palmeira(292, 130, 1.05) + '<path d="M0 142 Q160 130 320 140 V200 H0Z" fill="#e3c890" ' + K + '/>' +
          d.P(268, 176, { c: '#4f7a9a', b: '#5a3a1c', k: 1, h: 0, d: true, s: 1.1, f: 1 }) + d.P(300, 184, { c: '#a8683a', m: 1, v: '#e9d8b4', k: 2, s: 1.15, f: 1 }) + d.J(222, 195, { a: 'abertos', s: 1.65, f: 1 }) + d.P(126, 194, { c: '#b08a5a', b: '#6b4423', k: 2, h: 1, d: true, a: 'abertos', s: 1.6, o: 1 }) +
          '<g transform="translate(52 188) scale(1.05)"><path d="M-34 0 Q-38 -10 -22 -12 Q-12 -20 2 -13 Q18 -18 26 -9 Q38 -7 34 1 Q16 6 0 3 Q-18 7 -34 0Z" fill="#7a4f3a" ' + K + '/><path d="M-30 -4 Q-14 2 4 -2 T32 -3" stroke="#c9a064" stroke-width="2" fill="none"/></g>' },
      { t: 'Zaqueu na árvore', r: 'Lucas 19',
        x: 'Zaqueu era chefe dos cobradores de impostos em Jericó, rico e odiado. Ele queria ver Jesus, mas era baixinho, então subiu numa árvore. Jesus parou, olhou para cima e disse: Zaqueu, desça depressa, hoje preciso ficar em sua casa. Zaqueu ficou tão transformado que devolveu quatro vezes o que tinha roubado.',
        v: 'O Filho do homem veio buscar e salvar o que se havia perdido.', vr: 'Lucas 19:10',
        s: d.ceu('day') + d.nuvem(200, 30) + d.chao(160, '#e7c27a') + d.casa(10, 164, 50, 44) + d.arvore(210, 170, 2.2) +
          d.P(220, 104, { c: '#3a5aa8', b: '#f4c66a', d: true, k: 1, a: 'abertos', s: .7 }) + d.J(110, 192, { a: 'aponta' }) + d.P(60, 194, { c: '#e8503a', s: .8, k: 2 }) + d.P(290, 196, { c: '#7cc36b', s: .8, m: 1, f: 1 }) },
      { t: 'Deixem vir as crianças', r: 'Marcos 10',
        x: 'Algumas pessoas traziam crianças para Jesus abençoar, e os discípulos tentaram impedir. Jesus ficou indignado e disse: deixem vir a mim as crianças, não as impeçam, porque o reino de Deus pertence aos que são como elas. Ele as tomou nos braços e as abençoou.',
        v: 'Deixai vir os pequeninos a mim, e não os impeçais.', vr: 'Marcos 10:14',
        s: d.ceu('day') + d.sol(40, 36, 16) + d.nuvem(220, 36, .8) + d.morros(140, '#c8e2a0', '#a9db8d') + d.arvore(280, 160, 1) +
          d.J(150, 186, { a: 'abertos' }) + d.P(104, 190, { c: '#e8503a', s: .55, m: 1, k: 1, a: 'cima' }) + d.P(194, 190, { c: '#3aa6dd', s: .55, k: 2, a: 'cima', f: 1 }) +
          d.P(126, 196, { c: '#f4c66a', s: .5, k: 0 }) + d.P(176, 196, { c: '#7cc36b', s: .5, m: 1, h: 2, k: 1 }) + d.P(60, 192, { c: '#8b5aa8', v: '#e0c8ec', m: 1, k: 1, s: .85 }) },
      { t: 'Lázaro, sai para fora', r: 'João 11',
        x: 'Lázaro, amigo de Jesus, ficou doente e morreu. Quando Jesus chegou, ele já estava no túmulo havia quatro dias. Jesus chorou com Marta e Maria. Depois disse: Eu sou a ressurreição e a vida. Mandou tirar a pedra e chamou em alta voz: Lázaro, sai para fora! E Lázaro saiu, ainda enrolado nas faixas.',
        v: 'Eu sou a ressurreição e a vida; quem crê em mim, ainda que esteja morto, viverá.', vr: 'João 11:25',
        s: d.ceu('day') + d.raios(110, 150, '#fff3b0', .2) + d.morros(140, '#d9c8a6', '#c4b088') + d.tumulo(110, 190, 1.4, true) +
          d.an('an-sai', '<g transform="translate(90 186)"><path d="M-10 0 L-8 -40 Q0 -46 8 -40 L10 0Z" fill="#f4efe0" stroke="#22303c" stroke-width="2.5"/><path d="M-9 -10 H9 M-9 -20 H9 M-8 -30 H8" stroke="#c9bfa6" stroke-width="2"/><circle cx="0" cy="-48" r="9" fill="#f4efe0" stroke="#22303c" stroke-width="2.5"/></g>') +
          d.J(220, 192, { a: 'aponta', f: 1 }) + d.P(270, 194, { c: '#8b5aa8', v: '#e0c8ec', m: 1, k: 1, a: 'cima', f: 1, s: .9 }) },
      { t: 'A entrada em Jerusalém', r: 'Mateus 21 · João 12',
        x: 'Perto da Páscoa, Jesus entrou em Jerusalém montado num jumentinho, como o profeta Zacarias tinha anunciado. A multidão estendeu mantos e ramos de palmeira no caminho e gritava: Hosana ao Filho de Davi! Bendito o que vem em nome do Senhor! Poucos entendiam que ele era um rei diferente, que vinha trazer paz.',
        v: 'Hosana ao Filho de Davi! Bendito o que vem em nome do Senhor!', vr: 'Mateus 21:9',
        s: d.ceu('day') + d.sol(280, 34, 16) + d.chao(150, '#e7c27a') + d.muralha(0, 150, 320, 40, '#e2c48a') + d.palmeira(30, 160, .8) + d.palmeira(296, 160, .8) +
          '<path d="M60 196 L260 196" stroke="#a83a3a" stroke-width="8"/>' + d.jumento(160, 196, 1.3) + d.J(160, 170, { a: 'abertos', s: .8 }) +
          d.P(60, 192, { c: '#e8503a', k: 2, a: 'cima' }) + d.P(250, 192, { c: '#3aa6dd', m: 1, h: 1, a: 'cima', f: 1 }) +
          d.an('an-vento', '<path d="M44 140 q-6 -20 6 -34 M266 140 q6 -20 -6 -34" stroke="#4f9a45" stroke-width="5" fill="none" stroke-linecap="round"/>') },
      { t: 'A última ceia', r: 'Lucas 22 · João 13',
        x: 'Na noite da Páscoa, Jesus jantou com os doze. Lavou os pés deles, ensinando a servir. Depois tomou o pão e disse: isto é o meu corpo, dado por vocês. Tomou o cálice: este é o sangue da nova aliança, derramado por muitos. Anunciou que seria traído. Naquela noite, orou no jardim do Getsêmani e foi preso.',
        v: 'Fazei isto em memória de mim.', vr: 'Lucas 22:19',
        s: '<rect width="320" height="200" fill="#4a3a5a"/>' + '<rect x="20" y="20" width="80" height="60" fill="url(#g-night)" stroke="#22303c" stroke-width="3"/>' + d.lua(60, 46) +
          d.fogo(260, 50, .4) + d.an('an-pulsa', '<circle cx="260" cy="44" r="40" fill="#ffd54a" opacity=".12"/>') +
          [70, 110, 210, 250].map(function (x, i) { return d.P(x, 160, { c: ['#4f7a9a', '#a0652a', '#3a8a6a', '#8b5aa8'][i], d: true, k: i % 3, h: i % 3, s: .85, f: x > 160 }); }).join('') + d.J(160, 160, { a: 'segura' }) +
          '<rect x="30" y="150" width="260" height="14" fill="#a66a3a" stroke="#22303c" stroke-width="2.5"/><rect x="40" y="164" width="240" height="36" fill="#8a5a33" stroke="#22303c" stroke-width="2.5"/>' +
          '<path d="M150 150 l4 -12 h8 l4 12Z" fill="#c9a24a" stroke="#22303c" stroke-width="2"/><ellipse cx="120" cy="148" rx="12" ry="5" fill="#f4c66a" stroke="#22303c" stroke-width="2"/>' },
      { t: 'A cruz', r: 'Mateus 27 · João 19',
        x: 'Jesus foi julgado injustamente, açoitado e coroado com espinhos. Carregou a cruz até o Calvário e foi crucificado entre dois ladrões. Mesmo ali, pediu: Pai, perdoa-lhes. Ao meio-dia, o céu escureceu. Jesus disse: Está consumado. Ele, que nunca pecou, levou sobre si o castigo dos nossos pecados. Foi sepultado num túmulo novo.',
        v: 'Deus prova o seu amor para conosco em que Cristo morreu por nós, sendo nós ainda pecadores.', vr: 'Romanos 5:8',
        s: d.ceu('storm') + d.nuvemEscura(20, 40, 1.4) + d.nuvemEscura(200, 30, 1.5) + d.raios(160, 40, '#fff3b0', .08) +
          '<path d="M0 200 L0 170 Q160 100 320 170 L320 200Z" fill="#6a5a4a" stroke="#22303c" stroke-width="2.5"/>' + d.cruz(90, 160, .8, '#6a4a2a') + d.cruz(230, 160, .8, '#6a4a2a') + d.cruz(160, 128, 1.3, '#8a5a33') +
          '<path d="M146 78 Q160 62 174 78" stroke="#a83a3a" stroke-width="5" fill="none"/>' + d.an('an-pulsa', '<path d="M136 58 a6 6 0 0 1 11 -4 a6 6 0 0 1 11 4 q0 8 -11 15 q-11 -7 -11 -15Z" fill="#d23f2f" stroke="#22303c" stroke-width="1.5" transform="translate(13 -36)"/>') },
      { t: 'Ele ressuscitou!', r: 'Mateus 28 · Lucas 24 · João 20',
        x: 'No domingo bem cedo, as mulheres foram ao túmulo e encontraram a pedra removida. Um anjo disse: Por que buscam entre os mortos aquele que vive? Ele não está aqui, ressuscitou! Jesus apareceu a Maria Madalena, aos discípulos e a mais de quinhentas pessoas. A morte foi vencida, e todo aquele que nele crê tem vida eterna.',
        v: 'Ele não está aqui, porque já ressuscitou, como havia dito.', vr: 'Mateus 28:6',
        s: d.ceu('dawn') + d.sol(250, 90, 26) + d.raios(250, 90, '#fff', .3) + d.morros(140, '#b7dfa0', '#7cc36b') + d.tumulo(110, 186, 1.3, true) +
          d.an('an-flutua', d.P(150, 118, { c: '#fff', w: 1, l: 1, a: 'abertos', s: .8 })) + d.P(220, 190, { c: '#8b5aa8', v: '#e0c8ec', m: 1, k: 1, a: 'cima', f: 1 }) + d.P(262, 192, { c: '#3a6ab0', v: '#9ac4ec', m: 1, k: 2, a: 'ora', f: 1, s: .9 }) +
          d.arbusto(300, 196, 1.2) + '<g fill="#f4efe0" stroke="#22303c" stroke-width="2"><rect x="74" y="170" width="20" height="8" rx="3"/></g>' },
      { t: 'O caminho de Emaús', a: 52, r: 'Lucas 24',
        x: 'No dia da ressurreição, Cleopas e outro discípulo iam tristes para a aldeia de Emaús. Jesus se aproximou e caminhou com eles, mas eles não o reconheceram. Pelo caminho, explicou o que as Escrituras diziam sobre o Cristo. Ao anoitecer, eles o convidaram para ficar. À mesa, quando Jesus partiu o pão, os olhos deles se abriram! Jesus desapareceu, e eles voltaram na mesma hora a Jerusalém para contar a novidade.',
        v: 'Acaso não estava o nosso coração ardendo em nós, quando ele nos falava pelo caminho?', vr: 'Lucas 24:32',
        s: d.ceu('sunset') + d.sol(236, 92, 20) + d.morros(118, '#e3b98a', '#b7a566') + d.casa(256, 124, 34, 26, '#e9cf9e') + d.casa(288, 128, 30, 32, '#f1dcae') + d.palmeira(248, 126, .5) +
          '<path d="M-6 204 C70 196 110 176 176 160 C226 148 250 138 272 122 L286 124 C266 148 236 164 208 176 C184 186 172 194 168 206Z" fill="#f0d9a4" stroke="#b39a66" stroke-width="2"/>' + d.arvore(30, 148, 1) + d.arbusto(288, 180, 1) + d.pedra(26, 184, 9) + d.pedra(236, 192, 7) +
          d.P(76, 192, { c: '#6b8a5a', b: '#6b4a2c', k: 1, h: 0, d: true, a: 'cajado', s: 1.05, f: 1 }) + d.P(170, 190, { c: '#a8683a', b: '#e0c48a', k: 2, h: 1, d: true, a: 'ora', s: 1.02, g: '#8a5a32' }) + d.J(122, 190, { a: 'aponta', s: 1.14, l: 1 }) },
      { t: 'Jesus sobe ao céu', r: 'Mateus 28 · Atos 1',
        x: 'Durante quarenta dias, Jesus ressuscitado ensinou os discípulos. Antes de subir ao céu, deu a eles uma missão: ide e fazei discípulos de todas as nações. Prometeu que estaria com eles todos os dias e que o Espírito Santo viria. Enquanto o abençoava, foi elevado numa nuvem. Anjos disseram que ele voltará do mesmo jeito.',
        v: 'Eis que estou convosco todos os dias, até a consumação dos séculos.', vr: 'Mateus 28:20',
        s: d.ceu('day') + d.raios(160, 40, '#fff', .35) + d.an('an-sobe', d.nuvem(126, 86, 1.2) + d.J(160, 84, { a: 'cima', l: 1, s: .9 })) + d.nuvem(20, 40, .8) + d.nuvem(250, 30, .8) +
          d.morros(150, '#b7dfa0', '#8ccc6a') +
          [60, 100, 220, 260].map(function (x, i) { return d.P(x, 192 - (i % 2) * 4, { c: ['#4f7a9a', '#a0652a', '#3a8a6a', '#8b5aa8'][i], d: i !== 3, m: i === 3, k: i % 3, h: i % 3, a: i % 2 ? 'cima' : 'aponta', f: x > 160 }); }).join('') }
    ]
  },
  {
    id: 'parte-9', n: 'A igreja e a esperança', livros: 'Atos, Cartas, Apocalipse', cor: '#2f9a8a',
    resumo: 'Com o poder do Espírito Santo, a boa notícia de Jesus se espalha pelo mundo. A Bíblia termina com a promessa da volta de Jesus e de um novo céu e uma nova terra.',
    cenas: [
      { t: 'Pentecostes', r: 'Atos 2',
        x: 'Os discípulos estavam reunidos em Jerusalém quando veio do céu um som como de vento forte, e línguas como de fogo pousaram sobre cada um. Cheios do Espírito Santo, começaram a falar em outras línguas. Pedro pregou à multidão sobre Jesus, e cerca de três mil pessoas creram e foram batizadas. Nascia a igreja.',
        v: 'Arrependei-vos, e cada um de vós seja batizado em nome de Jesus Cristo.', vr: 'Atos 2:38',
        s: d.ceu('day') + d.raios(160, -10, '#fff3b0', .3) + d.an('an-vento', '<path d="M20 40 q40 -16 80 0 t80 0 t80 0" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>') + d.chao(150, '#e7d3a6') + d.cidade(150, '#e9cf9e') +
          [50, 100, 150, 200, 250].map(function (x, i) { return d.P(x, 190 - (i % 2) * 4, { c: ['#4f7a9a', '#a0652a', '#e8503a', '#3a8a6a', '#8b5aa8'][i], d: i !== 4, m: i === 4, k: i % 3, h: i % 3, a: 'cima', s: .9 }) + d.fogo(x, 126 - (i % 2) * 4, .35); }).join('') },
      { t: 'Filipe e o etíope', a: 52, r: 'Atos 8',
        x: 'Um anjo mandou Filipe ir à estrada deserta de Gaza. Por ali passava, na sua carruagem, um alto oficial da rainha da Etiópia, lendo o livro de Isaías. Filipe correu e perguntou: O senhor entende o que está lendo? O oficial o convidou a subir, e Filipe falou de Jesus a partir daquele texto. Ao verem água, o etíope pediu para ser batizado, e seguiu viagem cheio de alegria.',
        v: 'Eis aqui água; o que me impede de ser batizado?', vr: 'Atos 8:36',
        s: d.ceu('desert') + d.sol(40, 36, 17) + d.deserto(126) + '<path d="M0 158 Q90 146 170 154 T320 150 V190 Q200 182 100 192 T0 194Z" fill="#dcc08a"/><path d="M0 172 Q90 160 170 168 T320 165" stroke="#b9965a" stroke-width="2" fill="none" opacity=".7"/>' + d.palmeira(296, 140, .8) + d.palmeira(16, 146, .7) +
          CARRUAGEM(148, 186, g(-2, -20, d.P(0, 0, { c: '#f2ead6', b: '#d9a62b', k: '#6f4528', h: '#1c1410', u: '#c0532b', a: 'segura', s: .78 })) + d.rolo(-2, -45, .42)) + '<path d="M208 166 H262" stroke="#22303c" stroke-width="6.4"/><path d="M208 166 H262" stroke="#6b4a2c" stroke-width="3.4"/>' + CAVALO(246, 186, .95, '#8a5a3a') + CAVALO(270, 191, .95, '#b98a5a') +
          d.P(62, 194, { c: '#3a7a8a', b: '#c9a46a', k: 1, h: 0, d: true, a: 'aponta', s: 1.1 }) },
      { t: 'Saulo encontra Jesus', r: 'Atos 9',
        x: 'Saulo perseguia os cristãos com fúria. No caminho para Damasco, uma luz do céu o derrubou, e ele ouviu: Saulo, Saulo, por que me persegues? Era Jesus. Saulo ficou cego por três dias até que Ananias orou por ele. Ele foi batizado e se tornou o apóstolo Paulo, o maior missionário da igreja.',
        v: 'Se alguém está em Cristo, nova criatura é.', vr: '2 Coríntios 5:17',
        s: d.ceu('desert') + d.raios(250, 20, '#fff', .55) + d.an('an-pulsa', '<circle cx="250" cy="20" r="40" fill="#fff" opacity=".7"/>') + d.deserto(150) + '<path d="M0 190 Q160 150 320 170" fill="none" stroke="#f2d49a" stroke-width="20"/>' +
          '<g transform="rotate(-60 140 186)">' + d.P(140, 186, { c: '#a83a3a', b: '#f4c66a', d: true, k: 1, a: 'cima', o: 1 }) + '</g>' + d.jumento(70, 186, 1) + d.P(230, 190, { c: '#7a6a55', d: true, s: .7, a: 'abertos', f: 1 }) },
      { t: 'Dorcas e Cornélio', a: 52, r: 'Atos 9–10',
        x: 'Em Jope, Dorcas costurava roupas para as viúvas pobres. Quando ela adoeceu e morreu, Pedro orou e disse: Tabita, levante-se! E Deus lhe deu vida outra vez. Pouco depois, um anjo mandou o centurião Cornélio, de Cesareia, chamar Pedro. Numa visão, Deus mostrou a Pedro que não devia chamar ninguém de impuro. Pedro entrou na casa de Cornélio e falou de Jesus, e todos ali receberam o Espírito Santo e foram batizados.',
        v: 'Reconheço em verdade que Deus não faz acepção de pessoas.', vr: 'Atos 10:34',
        s: d.ceu('gold') + d.sol(160, 58, 16) + '<rect y="108" width="320" height="42" fill="#3f8fc0"/><path d="M0 108 H320" stroke="#22303c" stroke-width="2"/><path d="M96 120 q10 -4 20 0 M196 128 q10 -4 20 0" stroke="#bfe4f5" stroke-width="2.2" fill="none"/>' + d.barco(122, 124, .55) + d.casa(-6, 150, 62, 70, '#ead3a2') + '<rect x="262" y="66" width="64" height="84" fill="#f4ecd8" ' + K + '/><path d="M254 66 L294 44 L334 66Z" fill="#c8705a" ' + K + '/><path d="M274 70 V148 M290 70 V148 M306 70 V148" stroke="#cfc6b0" stroke-width="5"/>' + '<rect y="148" width="320" height="52" fill="#dcc08a" ' + K + '/><path d="M0 170 H320 M70 150 V170 M180 150 V170 M270 150 V170 M30 170 V200 M130 170 V200 M230 170 V200" stroke="#bfa066" stroke-width="1.6"/>' +
          d.P(34, 190, { c: '#7a5a5a', b: '#c9b48a', m: 1, v: '#d9cdb8', k: 2, h: 0, a: 'cima', s: 1.1 }) + d.P(88, 194, { c: '#3a8a8a', b: '#f0d9a4', m: 1, v: '#fbe9d0', k: 1, h: 1, a: 'segura', s: 1.26 }) + g(88, 168, '<g transform="scale(.66)"><path d="M-8 -30 Q0 -26 8 -30 L24 -28 L24 -13 L12 -14 L15 20 H-15 L-12 -14 L-24 -13 L-24 -28Z" fill="#d9705a" ' + K + '/><path d="M-7 -29 L-8 19 M7 -29 L8 19" stroke="#fff4d8" stroke-width="2.6"/></g>') + d.P(158, 194, { c: '#6c8fb3', b: '#a0703f', k: 1, h: 3, d: true, a: 'abertos', s: 1.3 }) +
          g(232, 194, '<g transform="scale(-1.28 1.28)"><path d="M-9 -37 Q-20 -18 -18 -3 H18 Q20 -18 9 -37Z" fill="#a8322a" ' + K + '/>' + d.P(0, 0, { c: '#f4ecd8', k: 0, h: 1, a: 'segura' }) + '<path d="M-7 -36 Q0 -31 7 -36 L9 -19 H-9Z" fill="#8a5a32" ' + K + '/><path d="M-8 -26 H8" stroke="#d9b13b" stroke-width="2"/><path d="M-9 -19 L-10 -10 M-4.5 -19 V-9 M0 -19 V-9 M4.5 -19 V-9 M9 -19 L10 -10" stroke="#a8743f" stroke-width="2.6"/></g>') + d.P(284, 192, { c: '#d98a7a', b: '#f4d9a0', m: 1, k: 0, h: 2, a: 'cima', s: 1.12, f: 1 }) },
      { t: 'Pedro e o anjo na prisão', a: 52, r: 'Atos 12',
        x: 'O rei Herodes prendeu Pedro e o pôs entre dois soldados, preso com correntes. A igreja orava por ele sem parar. De noite, um anjo do Senhor apareceu, uma luz brilhou na cela e as correntes caíram. Os dois passaram pelos guardas, e o portão de ferro se abriu sozinho. Pedro foi até a casa onde oravam, e a jovem Rode ficou tão feliz ao ouvir a voz dele que correu para contar e esqueceu de abrir a porta!',
        v: 'Levanta-te depressa! E as correntes caíram de suas mãos.', vr: 'Atos 12:7',
        s: PEDRAS(0, 0, 320, 160, '#4b4658', '#6a6478') + d.chao(156, '#6a5c4c') + '<rect x="24" y="22" width="44" height="34" rx="3" fill="#1a2448" ' + K + '/><circle cx="36" cy="32" r="1.6" fill="#fff"/><circle cx="55" cy="40" r="1.4" fill="#fff"/><path d="M35 22 V56 M46 22 V56 M57 22 V56" stroke="#22303c" stroke-width="3"/>' +
          d.an('an-pulsa', [96, 78, 60, 42].map(function (r) { return '<circle cx="206" cy="126" r="' + r + '" fill="#fff6c8" opacity=".13"/>'; }).join('')) + d.raios(206, 126, '#fff6c8', .1) +
          '<g transform="translate(26 188) rotate(-8)">' + d.P(0, 0, { c: '#a8322a', b: '#5a3a22', k: 1, h: 0, u: '#9aa4ac', o: 1, s: .92 }) + '</g><g transform="translate(290 190) rotate(8)">' + d.P(0, 0, { c: '#a8322a', b: '#5a3a22', k: 2, h: 0, u: '#9aa4ac', o: 1, s: .92, f: 1 }) + '</g>' +
          d.P(208, 184, { c: '#fffaf0', k: 0, l: 1, w: 1, a: 'aponta', s: 1.2, f: 1 }) + d.P(128, 190, { c: '#6c8fb3', b: '#a0703f', k: 1, h: 3, d: true, a: 'cima', s: 1.1 }) +
          '<g fill="none" stroke="#22303c" stroke-width="4.4">' + [[84, 184], [93, 187], [102, 184], [148, 192], [157, 189], [166, 192]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="3"/>'; }).join('') + '</g><g fill="none" stroke="#b9c2ca" stroke-width="2">' + [[84, 184], [93, 187], [102, 184], [148, 192], [157, 189], [166, 192]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="3"/>'; }).join('') + '</g>' },
      { t: 'Paulo leva o evangelho', r: 'Atos 13–28 · Cartas',
        x: 'Paulo fez viagens missionárias pela Ásia Menor e pela Grécia, fundando igrejas. Foi preso, apedrejado e sobreviveu a naufrágios, mas não desistiu. Escreveu cartas às igrejas que hoje estão na Bíblia: Romanos, Coríntios, Gálatas, Efésios e outras. Pedro, Tiago, João e Judas também escreveram cartas, ensinando a viver a fé.',
        v: 'Pela graça sois salvos, por meio da fé; e isto não vem de vós, é dom de Deus.', vr: 'Efésios 2:8',
        s: d.ceu('day') + d.nuvem(40, 30) + d.nuvem(220, 24, .8) + '<rect y="100" width="320" height="100" fill="url(#g-sea)"/>' + d.barco(220, 130, 1.1) + d.mar(130, '#3a95d0') +
          '<path d="M0 160 Q60 140 130 160 V200 H0Z" fill="#e7c27a" stroke="#22303c" stroke-width="2.5"/>' + d.P(70, 190, { c: '#a83a3a', b: '#f4c66a', d: true, k: 1, a: 'segura' }) + d.rolo(70, 160, .7) },
      { t: 'Paulo e Silas na prisão', r: 'Atos 16',
        x: 'Em Filipos, Paulo e Silas foram espancados e jogados na prisão, com os pés presos no tronco. Por volta da meia-noite, em vez de reclamar, eles oravam e cantavam hinos a Deus, e os outros presos ouviam. De repente, um terremoto abriu todas as portas e soltou as correntes. O carcereiro, assustado, perguntou: O que devo fazer para ser salvo? Eles responderam: Crê no Senhor Jesus, e serás salvo, tu e a tua casa.',
        v: 'Crê no Senhor Jesus Cristo, e serás salvo, tu e a tua casa.', vr: 'Atos 16:31',
        s: d.an('an-treme', '<rect width="320" height="200" fill="#4a4560"/><g stroke="#22303c" stroke-width="1.2" opacity=".45"><path d="M0 30 H320 M0 62 H320 M0 94 H320 M0 126 H320 M40 0 V30 M120 0 V30 M200 0 V30 M280 0 V30 M80 30 V62 M240 30 V62 M20 62 V94 M300 62 V94 M60 94 V126 M260 94 V126"/></g><rect x="136" y="28" width="48" height="40" rx="4" fill="#1a2448" stroke="#22303c" stroke-width="2.5"/>') + d.lua(166, 50) + '<path d="M148 28 V68 M160 28 V68 M172 28 V68" stroke="#22303c" stroke-width="3"/>' + d.an('an-pulsa', '<path d="M136 68 L100 160 H220 L184 68Z" fill="#fff4c2" opacity=".14"/>') + d.chao(160, '#3a3550') + d.P(122, 190, { c: '#8a6a4a', d: true, h: 1, k: 1, a: 'cima' }) + d.P(196, 190, { c: '#4f7a9a', d: true, h: 0, k: 2, a: 'ora', f: 1 }) + '<path d="M96 186 q6 -8 12 0 q6 -8 12 0 M222 186 q6 -8 12 0 q6 -8 12 0" fill="none" stroke="#9aa4ad" stroke-width="2.5"/>' + d.an('an-nota', '<g fill="#ffc83a" stroke="#22303c" stroke-width="1"><circle cx="150" cy="116" r="4"/><path d="M154 116 V98 l8 3" fill="none" stroke="#ffc83a" stroke-width="2"/><circle cx="172" cy="104" r="4"/><path d="M176 104 V86" fill="none" stroke="#ffc83a" stroke-width="2"/></g>') },
      { t: 'Jesus vai voltar', r: 'João 14 · Atos 1 · 1 Tessalonicenses 4',
        x: 'Jesus prometeu: vou preparar um lugar para vocês e voltarei para buscá-los. Ninguém sabe o dia nem a hora, por isso a Bíblia pede que estejamos sempre prontos. Ele não virá escondido: virá com as nuvens, com grande poder e glória, e todo olho o verá. Ao som da trombeta, os que morreram em Cristo ressuscitarão, e os que estiverem vivos serão arrebatados para encontrá-lo nos ares. E assim estaremos para sempre com o Senhor.',
        v: 'Eis que vem com as nuvens, e todo olho o verá.', vr: 'Apocalipse 1:7',
        s: '<rect width="320" height="200" fill="url(#g-dawn)"/>' + d.raios(160, 50, '#fff', .45) + d.an('an-pulsa', '<circle cx="160" cy="52" r="46" fill="#fff" opacity=".45"/>') +
          d.an('an-flutua', d.nuvem(98, 96, 1.6) + d.nuvem(150, 90, 1.5) + d.J(160, 92, { a: 'abertos', l: 1, s: 1.05 })) +
          d.an('an-flutua', d.P(60, 74, { c: '#fff', w: 1, l: 1, a: 'aponta', s: .7 }) + '<path d="M74 42 L98 30 L100 40Z" fill="#ffc83a" stroke="#22303c" stroke-width="2"/>') +
          d.an('an-flutua', d.P(262, 70, { c: '#fff', w: 1, l: 1, a: 'cima', s: .65, f: 1 })) +
          d.morros(160, '#e9c8a0', '#c9a06a') + d.cidade(166, '#e9cf9e') +
          [40, 100, 220, 280].map(function (x, i) { return d.P(x, 196, { c: ['#e8503a', '#3aa6dd', '#7cc36b', '#8b5aa8'][i], k: i % 3, m: i % 2 === 1, h: i % 4, a: 'cima', s: .75, f: x > 160 }); }).join('') },
      { t: 'Tudo se fará novo', r: 'Apocalipse 1 · 21–22',
        x: 'Já idoso, o apóstolo João estava preso na ilha de Patmos quando teve uma visão de Jesus glorificado. Ele viu que o mal será vencido de vez e que Jesus voltará como Rei. No fim, Deus fará um novo céu e uma nova terra. A cidade santa brilha com a glória de Deus, o rio da vida corre, e não haverá mais morte, nem choro, nem dor.',
        v: 'E Deus limpará de seus olhos toda a lágrima.', vr: 'Apocalipse 21:4',
        s: '<rect width="320" height="200" fill="url(#g-gold)"/>' + d.raios(160, 70, '#fff', .45) + d.nuvem(10, 40) + d.nuvem(250, 30) +
          '<g stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"><rect x="60" y="80" width="200" height="80" fill="#fff6d6"/><rect x="60" y="66" width="22" height="94" fill="#ffe08a"/><rect x="238" y="66" width="22" height="94" fill="#ffe08a"/><rect x="149" y="56" width="22" height="104" fill="#ffe08a"/>' +
          '<path d="M140 160 V126 a20 20 0 0 1 40 0 V160Z" fill="#fff" /><path d="M80 130 V112 a10 10 0 0 1 20 0 V130Z M220 130 V112 a10 10 0 0 1 20 0 V130Z" fill="#9fdcf5"/></g>' +
          d.an('an-pulsa', '<circle cx="160" cy="130" r="20" fill="#fff" opacity=".6"/>') + '<path d="M140 160 Q160 180 130 200 H190 Q164 180 180 160Z" fill="#6ac7f0" stroke="#22303c" stroke-width="2.5"/>' +
          d.arvore(60, 196, 1, '#e8503a') + d.arvore(260, 196, 1, '#e8503a') + d.pomba(250, 60, .6, true) }
    ]
  }
  ];
})();

/* A cena da aula de cada domingo (semana 0 = 4 de janeiro de 2026): segue a história do começo ao fim e recomeça.
   As aulas que já saíram nunca mudam: uma cena com `a` só entra na conta a partir daquela semana. Por isso,
   toda cena nova leva `a` com o número da primeira semana que ainda não apareceu para ninguém. */
var CENA_DA_SEMANA = function (semana) {
  var c = [], i = 0, s;
  PARTES.forEach(function (p) { p.cenas.forEach(function (x) { c.push(x.a || 0); }); });
  for (s = 1; s <= semana; s++) do { i = (i + 1) % c.length; } while (c[i] > s);
  return i;
};

/* Cada cena da história e o jogo dela (v101). Usado na página inicial ("Jogar esta história"), nas aulas dos
   professores e no fim das aventuras ("Ler a história"). A chave é o título em português.
   Só o id: o jogo conta aquela mesma história. Com ~ na frente: não há jogo próprio, e este combina com o tema
   (vale só para as aulas). Jogo novo de uma cena: trocar aqui, e pôr o nome em NOMES (igual ao catalogo.js). */
var JOGO_DA_HISTORIA = (function () {
  var CENAS = {
    'Deus cria o mundo': 'sete-dias', 'O jardim e a desobediência': 'eden', 'Caim e Abel': 'babel', 'A arca de Noé': 'missao-noe', 'A torre de Babel': 'babel',
    'A promessa a Abraão': 'abraao', 'Deus provê o cordeiro': 'abraao', 'Isaque e Rebeca': 'isaque-rebeca', 'A escada de Jacó': 'jaco', 'José e a túnica colorida': 'jose', 'José governa o Egito': 'jose', 'Jó confia em Deus': 'jo',
    'O bebê no cesto': 'moises', 'A sarça que ardia': 'moises', 'As dez pragas': 'moises', 'A Páscoa': 'moises', 'O mar se abre': 'moises', 'Pão do céu': 'moises', 'Os Dez Mandamentos': 'moises',
    'A tenda do encontro': 'tabernaculo', 'Os doze espias': 'doze-espias', 'Agar no deserto': 'agar-ismael', 'Eliseu e a sunamita': 'sunamita', 'O rei Josafá e o coral': 'josafa', 'Simeão e Ana no templo': 'simeao-ana', 'Os dez leprosos': 'dez-leprosos', 'O cego Bartimeu': 'bartimeu', 'Quarenta anos no deserto': 'corrida-deserto',
    'As muralhas de Jericó': 'jerico', 'Débora, a juíza': 'debora', 'Gideão e os trezentos': 'gideao', 'Sansão': 'sansao', 'Rute, a estrangeira fiel': 'rute',
    'O menino Samuel': 'samuel', 'Davi é escolhido': 'davi', 'Davi e Golias': 'davi', 'Davi e Jônatas': 'davi-jonatas', 'Abigail traz a paz': 'abigail', 'O rei Davi': 'rei-davi', 'Salomão e o templo': 'salomao', 'O reino se divide': 'dois-reinos',
    'Elias e o fogo do céu': 'elias', 'O carro de fogo': 'elias', 'O azeite da viúva': 'azeite', 'Naamã no rio Jordão': 'naama', 'Jonas e o grande peixe': 'jonas', 'Isaías anuncia o Messias': 'isaias', 'Josias e o livro perdido': 'josias', 'Jerusalém cai': 'jeremias',
    'Ezequiel e o vale dos ossos': 'ezequiel', 'A fornalha ardente': 'daniel', 'Daniel na cova dos leões': 'daniel', 'A rainha Ester': 'ester', 'A volta e os muros': 'neemias',
    'O anjo visita Maria': 'maria-gabriel', 'Nasce Jesus': 'aventura', 'Os magos e a estrela': 'aventura', 'Jesus no templo aos doze anos': 'aventura', 'O batismo no Jordão': 'aventura',
    'Venham, sigam-me': 'pesca', 'A água vira vinho': 'cana', 'Nicodemos visita Jesus à noite': 'nicodemos', 'A mulher junto ao poço': 'samaritana', 'O Sermão do Monte': 'sermao-monte',
    'O semeador': 'parabolas', 'Jesus acalma a tempestade': 'acalma-mar', 'A filha de Jairo': 'filha-jairo', 'Pães e peixes para todos': 'paes-peixes', 'Jesus anda sobre as águas': 'sobre-aguas', 'Jesus cura os doentes': 'milagres', 'Os quatro amigos e o telhado': 'quatro-amigos',
    'O filho que voltou': 'filho-prodigo', 'O bom samaritano': 'parabolas', 'Marta e Maria': 'marta-maria', 'O bom pastor': 'bom-pastor', 'Zaqueu na árvore': 'zaqueu', 'Deixem vir as crianças': 'criancas-jesus', 'Lázaro, sai para fora': 'lazaro',
    'A entrada em Jerusalém': 'ressurreicao', 'A última ceia': 'ressurreicao', 'A cruz': 'ressurreicao', 'Ele ressuscitou!': 'ressurreicao', 'O caminho de Emaús': 'emaus',
    'Jesus sobe ao céu': 'jesus-voltara', 'Pentecostes': 'pentecostes', 'Filipe e o etíope': 'filipe', 'Dorcas e Cornélio': 'dorcas-cornelio', 'Saulo encontra Jesus': 'paulo', 'Pedro e o anjo na prisão': 'pedro-anjo', 'Paulo leva o evangelho': 'paulo', 'Paulo e Silas na prisão': 'filipos', 'Jesus vai voltar': 'jesus-voltara', 'Tudo se fará novo': 'jesus-voltara'
  };
  /* jogos que contam parte de uma cena cujo botão leva a outro jogo: só para o "Ler a história" no fim */
  var TAMBEM = {};
  var NOMES = {
    'simeao-ana': 'Simeão e Ana no templo', 'dez-leprosos': 'Os dez leprosos', 'bartimeu': 'O cego Bartimeu',
    'agar-ismael': 'Agar e Ismael', 'sunamita': 'Eliseu e a sunamita', 'josafa': 'O rei Josafá e o coral',
    'doze-espias': 'Os doze espias', 'abigail': 'Abigail, a pacificadora', 'ezequiel': 'Ezequiel e o vale dos ossos',
    'filha-jairo': 'A filha de Jairo', 'marta-maria': 'Marta e Maria', 'dorcas-cornelio': 'Dorcas e Cornélio',
    'isaque-rebeca': 'Isaque e Rebeca', 'jo': 'Jó, confiar na tristeza', 'josias': 'Josias e o livro perdido',
    'azeite': 'O azeite da viúva', 'naama': 'Naamã e Eliseu', 'quatro-amigos': 'Os quatro amigos e o telhado', 'emaus': 'O caminho de Emaús', 'filipe': 'Filipe e o etíope', 'pedro-anjo': 'Pedro e o anjo',
    'cana': 'O casamento em Caná', 'filipos': 'Paulo e Silas: louvor na prisão',
    'babel': 'Caim, Abel e a torre de Babel', 'sansao': 'Sansão, força que vem de Deus', 'isaias': 'Isaías e a promessa do Messias',
    'rei-davi': 'O rei Davi e a arca', 'dois-reinos': 'Um povo, dois reinos', 'jeremias': 'Jeremias e a esperança',
    'maria-gabriel': 'Maria e o anjo Gabriel', 'nicodemos': 'Nicodemos, a visita à noite', 'sermao-monte': 'O Sermão do Monte',
    'sobre-aguas': 'Jesus anda sobre as águas', 'criancas-jesus': 'Deixem vir as crianças', 'jesus-voltara': 'Jesus vai voltar',
    'sete-dias': 'Sete dias da criação', 'eden': 'Encontre no Éden', 'missao-noe': 'A missão de Noé', 'abraao': 'A jornada de Abraão',
    'jaco': 'Jacó e a escada de Betel', 'jose': 'José do Egito', 'moises': 'A jornada de Moisés', 'tabernaculo': 'Monte o tabernáculo', 'corrida-deserto': 'Corrida pelo deserto', 'jerico': 'As muralhas de Jericó',
    'debora': 'Débora, a juíza', 'gideao': 'Gideão e os trezentos', 'rute': 'A história de Rute', 'samuel': 'Samuel, o menino que ouviu Deus', 'davi': 'Davi e o gigante',
    'davi-jonatas': 'Davi e Jônatas', 'instrumento': 'Toque um instrumento', 'salomao': 'A sabedoria de Salomão', 'linha-tempo': 'Linha do tempo bíblica', 'elias': 'Elias e o fogo do céu', 'jonas': 'A aventura de Jonas',
    'neemias': 'A reconstrução de Jerusalém', 'daniel': 'Daniel na Babilônia', 'ester': 'Ester e o reino', 'aventura': 'Aventura no tempo de Jesus', 'pesca': 'Pesca milagrosa',
    'milagres': 'Milagres de Jesus', 'versiculo': 'Complete o versículo', 'samaritana': 'A mulher samaritana', 'ensinamentos': 'Parábolas e ensinamentos', 'parabolas': 'As parábolas de Jesus', 'acalma-mar': 'Jesus acalma a tempestade',
    'paes-peixes': 'Cinco pães e dois peixes', 'filho-prodigo': 'O filho pródigo', 'bom-pastor': 'O bom pastor', 'zaqueu': 'Zaqueu encontra Jesus', 'ovelha-perdida': 'Encontre a ovelha perdida', 'lazaro': 'Lázaro, venha para fora!',
    'ressurreicao': 'A cruz e a ressurreição', 'pentecostes': 'O dia de Pentecostes', 'paulo': 'As viagens de Paulo', 'memoria-versiculos': 'Memória de versículos', 'jornada': 'A Grande Jornada Bíblica'
  };
  var titulo = function (c) { return c.tPt || c.t; };
  return {
    /* cena → { id, nome, proprio } */
    jogo: function (c) { var v = CENAS[titulo(c)]; if (!v) return null; var id = v.replace('~', ''); return { id: id, nome: NOMES[id], proprio: v.charAt(0) !== '~' }; },
    /* jogo → { n, t }: a primeira cena que ele conta (n é o número da cena na página inicial) */
    cena: function (id) { var n = 0, achou = null; PARTES.forEach(function (p) { p.cenas.forEach(function (c) { n++; if (!achou && (CENAS[titulo(c)] === id || TAMBEM[id] === titulo(c))) achou = { n: n, t: c.t }; }); }); return achou; }
  };
})();
