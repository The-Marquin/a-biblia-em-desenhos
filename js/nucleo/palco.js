/* Núcleo: palco de montar cenas (usado por "Monte seu cenário" e pelo "Estúdio de quadrinhos").
   Uma cena é { f: id do fundo, p: [peças] }; cada peça é { i: id, x, y, s: tamanho, f: 1 se virada }
   e, nos balões, também { k: 'fala' | 'pensa' | 'narra', t: texto }. As peças vêm da biblioteca
   js/desenhos.js (window.D); x,y é o pé da peça. Tudo em viewBox 0 0 320 200.
   Palco.editor(caixa, opções) põe o palco na página: tocar numa peça seleciona, arrastar move. */
var Palco = (function () {
  var NS = 'http://www.w3.org/2000/svg', L = '#22303c';
  var K = 'stroke="' + L + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  var T = function (t, v) { return BD.T(t, v); }, esc = BD.esc;
  var DEFS = '<defs>' + [['dia', '#5cb8ec', '#d4f0fb'], ['noite', '#0f1a40', '#2e4180'], ['deserto', '#f6b86e', '#fff0cf'], ['aurora', '#ff9a7a', '#ffe6ae'],
    ['por', '#e3664a', '#ffcd84'], ['tempestade', '#36435a', '#7f8ea0'], ['parede', '#ecd9b4', '#d9bf8f']].map(function (g) {
      return '<linearGradient id="pl-' + g[0] + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + g[1] + '"/><stop offset="1" stop-color="' + g[2] + '"/></linearGradient>';
    }).join('') + '</defs>';
  var ceu = function (t) { return '<rect width="320" height="200" fill="url(#pl-' + t + ')"/>'; };
  var longe = function (y, c) { return '<path d="M0 ' + y + ' C50 ' + (y - 26) + ' 110 ' + (y - 20) + ' 160 ' + (y - 8) + ' S260 ' + (y - 30) + ' 320 ' + (y - 6) + ' V200 H0Z" fill="' + c + '"/>'; };

  /* ---------- fundos ---------- */
  var FUNDOS = [
    ['campo', 'Campo', function (D) { return ceu('dia') + D.sol(272, 38, 15) + D.nuvem(30, 42, .9) + D.nuvem(160, 26, .7) + D.morros(128); }],
    ['deserto', 'Deserto', function (D) { return ceu('deserto') + D.sol(60, 44, 18) + longe(126, '#e9c48a') + D.deserto(138); }],
    ['mar', 'Mar da Galileia', function (D) {
      return ceu('dia') + D.nuvem(200, 30, .8) + longe(104, '#9cc48a') + D.mar(110) +
        '<path d="M0 178 Q80 168 160 174 T320 170 V200 H0Z" fill="#e7c98f" ' + K + '/>';
    }],
    ['noite', 'Campos de Belém à noite', function (D) { return ceu('noite') + D.estrelas(46, 5, 120) + D.lua(268, 38) + D.morros(134, '#2c4a52', '#3d6a48'); }],
    ['cidade', 'Jerusalém', function (D) {
      return ceu('dia') + D.nuvem(40, 30, .8) + longe(112, '#b7d3a0') + D.templo(236, 108, .62) + D.cidade(118) +
        D.muralha(0, 150, 320, 34) + D.chao(150, '#e3c283');
    }],
    ['jardim', 'Jardim', function (D) {
      return ceu('aurora') + D.sol(250, 70, 20) + D.morros(132, '#c8e6a8', '#86c96f') +
        '<path d="M0 160 Q90 146 170 158 T320 150 V166 Q240 170 170 172 T0 176Z" fill="#5fb4e0" ' + K + ' stroke-width="2"/>' +
        D.arvore(22, 136, .9, true) + D.arvore(300, 134, .8);
    }],
    ['monte', 'Monte', function (D) {
      return ceu('por') + D.nuvem(30, 40, .9) + '<path d="M40 170 L150 40 Q160 30 172 42 L290 170Z" fill="#a8835a" ' + K + '/>' +
        '<path d="M150 40 Q160 30 172 42 L196 70 Q180 62 168 72 Q156 60 138 66Z" fill="#e8dcc8"/>' + D.chao(164, '#d9b77a');
    }],
    ['tempestade', 'Tempestade', function (D) {
      return ceu('tempestade') + D.nuvemEscura(20, 34, 1.1) + D.nuvemEscura(150, 22, 1.2) + D.nuvemEscura(250, 40, .9) +
        '<path d="M206 48 L194 76 H204 L192 104" fill="none" stroke="#ffe066" stroke-width="3.5" stroke-linejoin="round"/>' + D.mar(118, '#2a5f8a');
    }],
    ['casa', 'Dentro de casa', function () {
      var pedras = '';
      for (var r = 0; r < 6; r++) for (var c = 0; c < 9; c++) pedras += '<rect x="' + (c * 38 - (r % 2) * 19) + '" y="' + (r * 25) + '" width="36" height="23" rx="4"/>';
      return ceu('parede') + '<g fill="#000" opacity=".05">' + pedras + '</g>' +
        '<rect x="128" y="30" width="64" height="48" rx="4" fill="#5cb8ec" ' + K + '/><path d="M160 30 V78 M128 54 H192" stroke="#8a5a33" stroke-width="4"/>' +
        '<rect x="0" y="150" width="320" height="50" fill="#b98a5a"/><path d="M0 150 H320" stroke="' + L + '" stroke-width="2.5"/><path d="M0 172 H320 M0 190 H320" stroke="#000" stroke-width="1" opacity=".12"/>' +
        '<rect x="240" y="96" width="60" height="6" fill="#8a5a33" ' + K + ' stroke-width="2"/>';
    }],
    ['rio', 'Rio Jordão', function (D) {
      return ceu('dia') + D.sol(46, 36, 14) + longe(118, '#a9cf8f') +
        '<rect y="118" width="320" height="82" fill="#7cc36b"/><path d="M0 140 Q160 128 320 142 V172 Q160 162 0 176Z" fill="#4aa3d8" ' + K + ' stroke-width="2"/>' +
        '<path d="M40 154 q10 -4 20 0 M150 150 q10 -4 20 0 M250 156 q10 -4 20 0" fill="none" stroke="#bfe6f8" stroke-width="2" stroke-linecap="round"/>' + D.palmeira(290, 132, .7) + D.arbusto(30, 132, .9);
    }],
    ['liso', 'Fundo liso', function () { return '<rect width="320" height="200" fill="#fdf8ee"/><rect y="160" width="320" height="40" fill="#efe2c6"/>'; }]
  ];

  /* ---------- peças ---------- */
  var flor = function (x, y, c) {
    return '<path d="M' + x + ' ' + y + ' V' + (y - 12) + '" stroke="#4f8a3a" stroke-width="2"/>' + [0, 72, 144, 216, 288].map(function (a) {
      return '<circle cx="' + (x + 3.4 * Math.cos(a * Math.PI / 180)).toFixed(1) + '" cy="' + (y - 14 + 3.4 * Math.sin(a * Math.PI / 180)).toFixed(1) + '" r="2.8" fill="' + c + '" stroke="' + L + '" stroke-width="1"/>';
    }).join('') + '<circle cx="' + x + '" cy="' + (y - 14) + '" r="2" fill="#ffc83a"/>';
  };
  var pessoa = function (o) { return function (D) { return D.P(0, 0, o); }; };
  /* [id, nome, grupo, desenho] */
  var PECAS = [
    ['jesus', 'Jesus', 'pessoas', function (D) { return D.J(0, 0, {}); }],
    ['jesus-abre', 'Jesus abençoando', 'pessoas', function (D) { return D.J(0, 0, { a: 'abertos' }); }],
    ['maria', 'Maria', 'pessoas', pessoa({ m: 1, v: '#3a6fc6', c: '#ece6d6', k: 0 })],
    ['jose', 'José', 'pessoas', pessoa({ c: '#a0673a', b: '#e9cf9e', d: true, h: 0, a: 'cajado', k: 1 })],
    ['pastor', 'Pastor', 'pessoas', pessoa({ c: '#c9a26a', b: '#7a4a24', d: true, h: 1, a: 'cajado', v: '#e9dcc0', k: 2 })],
    ['pescador', 'Pescador', 'pessoas', pessoa({ c: '#3aa6dd', b: '#1f4e8c', d: true, h: 2, k: 1 })],
    ['discipulo', 'Discípulo', 'pessoas', pessoa({ c: '#7cc36b', b: '#3a6a2a', d: true, h: 0, a: 'aponta', k: 0 })],
    ['homem', 'Homem', 'pessoas', pessoa({ c: '#d9a03a', b: '#8a4a2a', d: true, h: 1, k: 2 })],
    ['mulher', 'Mulher', 'pessoas', pessoa({ m: 1, c: '#e86a9a', v: '#f4d0a0', k: 2 })],
    ['mulher2', 'Mulher com véu', 'pessoas', pessoa({ m: 1, c: '#8b5aa8', v: '#e0d4ee', k: 1, a: 'segura' })],
    ['menino', 'Menino', 'pessoas', pessoa({ s: .72, c: '#f4a03a', h: 0, k: 1 })],
    ['menina', 'Menina', 'pessoas', pessoa({ s: .72, m: 1, c: '#7cc36b', h: 2, k: 3 })],
    ['rei', 'Rei', 'pessoas', pessoa({ c: '#8b2a3a', b: '#ffc83a', r: 1, d: true, h: 2, k: 0 })],
    ['profeta', 'Profeta', 'pessoas', pessoa({ c: '#8a6a4a', b: '#c9a26a', d: '#dcdcdc', h: 3, a: 'cajado', k: 0 })],
    ['ora', 'Pessoa orando', 'pessoas', pessoa({ c: '#5b8fd6', b: '#2a4a8a', d: true, a: 'ora', h: 0, k: 2, o: 1 })],
    ['louva', 'Pessoa louvando', 'pessoas', pessoa({ m: 1, c: '#f4a03a', v: '#fff2d0', a: 'cima', k: 1 })],
    ['anjo', 'Anjo', 'pessoas', pessoa({ c: '#fbfbf5', b: '#ffc83a', w: 1, l: 1, a: 'abertos', h: 2, k: 3 })],
    ['ovelha', 'Ovelha', 'animais', function (D) { return D.ovelha(0, 0, 1); }],
    ['cordeiro', 'Cordeirinho', 'animais', function (D) { return D.ovelha(0, 0, .7); }],
    ['jumento', 'Jumento', 'animais', function (D) { return D.jumento(0, 0, 1); }],
    ['camelo', 'Camelo', 'animais', function (D) { return D.camelo(0, 0, 1); }],
    ['leao', 'Leão', 'animais', function (D) { return D.leao(0, 0, 1); }],
    ['elefante', 'Elefante', 'animais', function (D) { return D.elefante(0, 0, 1); }],
    ['girafa', 'Girafa', 'animais', function (D) { return D.girafa(0, 0, 1); }],
    ['peixe', 'Peixe', 'animais', function (D) { return D.peixe(0, -6, 1, '#f4a03a'); }],
    ['pomba', 'Pomba', 'animais', function () {
      return '<g transform="translate(0 -12) scale(.62)" stroke="#22303c" stroke-width="2.6" stroke-linejoin="round"><path d="M-32 6 L-42 -1 L-40 11Z" fill="#fff"/><path d="M-32 6 Q-16 -6 2 -2 Q12 6 4 13 Q-12 18 -32 6Z" fill="#fff"/><circle cx="8" cy="-6" r="7.5" fill="#fff"/><path d="M15 -8 l8 2 -7 3Z" fill="#f4a03a"/><circle cx="10" cy="-8" r="1.4" fill="#22303c" stroke="none"/><path d="M-12 2 Q-8 -24 10 -26 Q6 -10 -2 6Z" fill="#eef4fa"/><path d="M21 -3 q5 5 2 12" fill="none" stroke="#4f7a3a"/><ellipse cx="24" cy="5" rx="3.4" ry="1.8" fill="#7cc36b" stroke-width="1.4"/><ellipse cx="20" cy="10" rx="3.2" ry="1.7" fill="#7cc36b" stroke-width="1.4"/></g>';
    }],
    ['serpente', 'Serpente', 'animais', function (D) { return D.serpente(0, -4, .9); }],
    ['baleia', 'Grande peixe', 'animais', function (D) { return D.baleia(0, -20, .6); }],
    ['arvore', 'Árvore', 'natureza', function (D) { return D.arvore(0, 0, 1.2); }],
    ['arvore-frutos', 'Árvore com frutos', 'natureza', function (D) { return D.arvore(0, 0, 1.2, true); }],
    ['palmeira', 'Palmeira', 'natureza', function (D) { return D.palmeira(0, 0, 1); }],
    ['arbusto', 'Arbusto', 'natureza', function (D) { return D.arbusto(0, 0, 1.1); }],
    ['flores', 'Flores', 'natureza', function () { return flor(-9, 0, '#e86a9a') + flor(0, -2, '#ffffff') + flor(9, 0, '#8b5aa8'); }],
    ['pedra', 'Pedra', 'natureza', function (D) { return D.pedra(0, -6, 10); }],
    ['fogo', 'Fogueira', 'natureza', function (D) { return '<path d="M-16 0 L14 -6 M-14 -6 L16 0" stroke="#7a4a24" stroke-width="4" stroke-linecap="round"/>' + D.fogo(0, -2, .8); }],
    ['sol', 'Sol', 'ceu', function (D) { return D.sol(0, 0, 16); }],
    ['lua', 'Lua', 'ceu', function (D) { return D.lua(0, 0); }],
    ['estrela', 'Estrela', 'ceu', function (D) { return D.estrela(0, 0, 11); }],
    ['nuvem', 'Nuvem', 'ceu', function () { return '<path d="M-30 6 a12 12 0 0 1 20 -10 a16 16 0 0 1 30 4 a10 10 0 0 1 8 16 H-34 a8 8 0 0 1 4 -10Z" fill="#fff" stroke="#9fb3c4" stroke-width="2" stroke-linejoin="round"/>'; }],
    ['arcoiris', 'Arco-íris', 'ceu', function (D) { return D.arcoiris(0, 0, 70); }],
    ['casa', 'Casa', 'coisas', function (D) { return D.casa(-24, 0, 48, 40); }],
    ['tenda', 'Tenda', 'coisas', function (D) { return D.tenda(0, 0, 1.2); }],
    ['templo', 'Templo', 'coisas', function (D) { return D.templo(0, 0, .8); }],
    ['muralha', 'Muralha', 'coisas', function (D) { return D.muralha(-40, 0, 80, 40); }],
    ['barco', 'Barco', 'coisas', function (D) { return D.barco(0, -6, 1.1); }],
    ['arca', 'Arca de Noé', 'coisas', function () {
      return '<path d="M-74 -26 H74 L58 0 H-58Z" fill="#a66a3a" ' + K + '/><path d="M-66 -16 H66 M-62 -8 H62" stroke="#7a4a24" stroke-width="2"/>' +
        '<rect x="-46" y="-54" width="92" height="28" fill="#c98a52" ' + K + '/><path d="M-54 -54 L0 -74 L54 -54Z" fill="#8a5a33" ' + K + '/>' +
        '<rect x="-34" y="-46" width="12" height="10" fill="#4a3826" ' + K + ' stroke-width="2"/><rect x="22" y="-46" width="12" height="10" fill="#4a3826" ' + K + ' stroke-width="2"/>' +
        '<rect x="-8" y="-50" width="16" height="24" fill="#6b4a2c" ' + K + ' stroke-width="2"/>';
    }],
    ['manjedoura', 'Manjedoura', 'coisas', function () {
      return '<path d="M-24 0 L-12 -20 M-12 0 L-24 -20 M12 0 L24 -20 M24 0 L12 -20" stroke="#7a4a24" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M-26 -30 Q-20 -36 -10 -32 Q0 -38 10 -32 Q20 -36 26 -30Z" fill="#f2c94c" ' + K + ' stroke-width="1.8"/>' +
        '<ellipse cx="-2" cy="-32" rx="12" ry="5.5" fill="#fbfbf5" ' + K + ' stroke-width="1.8"/><circle cx="11" cy="-33" r="5" fill="#e8b48a" ' + K + ' stroke-width="1.6"/>' +
        '<circle cx="11" cy="-33" r="8.5" fill="none" stroke="#ffd54a" stroke-width="1.6" opacity=".8"/>' +
        '<path d="M-28 -30 H28 L22 -16 H-22Z" fill="#a66a3a" ' + K + '/>';
    }],
    ['poco', 'Poço', 'coisas', function () {
      return '<path d="M-20 -40 V-6 M20 -40 V-6" stroke="#7a4a24" stroke-width="4"/><path d="M-26 -42 H26" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M2 -42 V-30" stroke="' + L + '" stroke-width="1.5"/><path d="M-3 -30 H7 L5 -22 H-1Z" fill="#a66a3a" ' + K + ' stroke-width="1.8"/>' +
        '<path d="M-24 -16 V0 H24 V-16Z" fill="#b5a48a" ' + K + '/><ellipse cx="0" cy="-16" rx="24" ry="6" fill="#8f826d" ' + K + '/>' +
        '<path d="M-24 -8 H24 M-12 -16 V-8 M10 -16 V-8 M0 -8 V0" stroke="#7d705c" stroke-width="1.5"/>';
    }],
    ['cruz', 'Cruz', 'coisas', function (D) { return D.cruz(0, 0, 1); }],
    ['tumulo', 'Túmulo vazio', 'coisas', function (D) { return D.tumulo(0, 0, .75, true); }],
    ['cesto', 'Cesto de pães', 'coisas', function (D) { return D.cesto(0, 0, .8, true); }],
    ['jarro', 'Jarro de barro', 'coisas', function () { return '<path d="M-6 -30 H6 V-26 Q16 -20 14 -8 Q12 0 0 0 Q-12 0 -14 -8 Q-16 -20 -6 -26Z" fill="#c46a3a" ' + K + ' stroke-width="2"/><path d="M-10 -14 H10" stroke="#8a4424" stroke-width="2"/>'; }],
    ['lamparina', 'Lamparina', 'coisas', function () { return '<path d="M-14 -4 Q-14 -10 0 -10 Q12 -10 16 -8 L20 -10 L18 -4 Q10 0 0 0 Q-14 0 -14 -4Z" fill="#c9884a" ' + K + ' stroke-width="2"/><path d="M19 -11 Q15 -17 19 -22 Q24 -16 19 -11Z" fill="#ffb53a" stroke="#e8803a" stroke-width="1"/>'; }],
    ['rolo', 'Rolo das Escrituras', 'coisas', function (D) { return D.rolo(0, -16, .8); }],
    ['tabuas', 'Tábuas da Lei', 'coisas', function (D) { return D.tabuas(0, 0, 1); }]
  ];
  var GRUPOS = [['pessoas', '🧑', 'Pessoas'], ['animais', '🐑', 'Animais'], ['natureza', '🌳', 'Natureza'], ['ceu', '⭐', 'Céu'], ['coisas', '🏠', 'Casas e coisas']];
  var BALOES = [['fala', '💬', 'Fala'], ['pensa', '💭', 'Pensamento'], ['narra', '📜', 'Narração']];
  var POR_ID = {};
  PECAS.forEach(function (p) { POR_ID[p[0]] = p; });
  var CEU = { sol: 1, lua: 1, estrela: 1, nuvem: 1, arcoiris: 1, pomba: 1 };

  /* ---------- balões ---------- */
  function linhas(t, max) {
    var ws = String(t).replace(/ ([!?:;»])/g, ' $1').split(/[ \t\n]+/), out = [], l = '';
    ws.forEach(function (w) { if ((l + ' ' + w).trim().length > max && l) { out.push(l); l = w; } else l = (l + ' ' + w).trim(); });
    if (l) out.push(l);
    return out;
  }
  function balaoDim(p) {
    var fs = 8.5, vazio = !String(p.t || '').trim(), ls = linhas(vazio ? '…' : p.t, p.k === 'narra' ? 34 : 24).slice(0, 7);
    var lw = Math.max.apply(null, ls.map(function (l) { return l.length; })) * fs * .54;
    return { fs: fs, ls: ls, w: Math.max(34, Math.min(p.k === 'narra' ? 200 : 140, lw + 16)), h: ls.length * fs * 1.22 + 10, vazio: vazio };
  }
  function balao(p) {
    var d = balaoDim(p), w = d.w, h = d.h, x = -w / 2, y = -h / 2, b = h / 2, f = p.f ? -1 : 1, s = '';
    if (p.k === 'narra') s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="#fff3c4" stroke="' + L + '" stroke-width="1.8"/>';
    else if (p.k === 'pensa') {
      s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(h / 2, 14) + '" fill="#fff" stroke="' + L + '" stroke-width="1.8"/>' +
        '<circle cx="' + (f * -w / 5) + '" cy="' + (b + 6) + '" r="3.6" fill="#fff" stroke="' + L + '" stroke-width="1.5"/><circle cx="' + (f * (-w / 5 - 7)) + '" cy="' + (b + 13) + '" r="2.2" fill="#fff" stroke="' + L + '" stroke-width="1.4"/>';
    } else {
      var a = f * -w / 8, c = f * (-w / 8 - 12), e = f * (-w / 8 + 9);
      s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="#fff" stroke="' + L + '" stroke-width="1.8"/>' +
        '<path d="M' + a + ' ' + (b - 1) + ' L' + c + ' ' + (b + 14) + ' L' + e + ' ' + (b - 1) + '" fill="#fff" stroke="' + L + '" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M' + (a + f * 1.6) + ' ' + (b - .9) + ' L' + (e - f * 1.6) + ' ' + (b - .9) + '" stroke="#fff" stroke-width="2.4"/>';
    }
    var y0 = y + 5 + d.fs * .86, lh = d.fs * 1.22;
    s += '<text x="0" y="' + y0.toFixed(1) + '" font-family="Nunito, Arial, sans-serif" font-size="' + d.fs + '" font-weight="' + (p.k === 'narra' ? 700 : 800) + '" fill="' + (d.vazio ? '#9aa3ab' : L) + '" text-anchor="middle"' + (p.k === 'narra' ? ' font-style="italic"' : '') + '>' +
      d.ls.map(function (l, i) { return '<tspan x="0" dy="' + (i ? lh : 0).toFixed(1) + '">' + esc(l) + '</tspan>'; }).join('') + '</text>';
    return s;
  }

  /* ---------- desenho ---------- */
  function peca(p) {
    if (p.i === 'balao') return '<g class="pl-p" transform="translate(' + r1(p.x) + ' ' + r1(p.y) + ') scale(' + (p.s || 1) + ')">' + balao(p) + '</g>';
    var d = POR_ID[p.i]; if (!d) return '';
    var s = p.s || 1;
    return '<g class="pl-p" transform="translate(' + r1(p.x) + ' ' + r1(p.y) + ') scale(' + (p.f ? -s : s) + ' ' + s + ')">' + d[3](window.D) + '</g>';
  }
  function r1(v) { return Math.round(v * 10) / 10; }
  function fundo(id) { var f = FUNDOS.find(function (x) { return x[0] === id; }) || FUNDOS[0]; return f[2](window.D); }
  function interior(cena) { return fundo(cena.f) + '<g class="pl-pecas">' + (cena.p || []).map(peca).join('') + '</g>'; }
  /* svg completo de uma cena (para miniaturas e para salvar) */
  function svg(cena, o) {
    o = o || {};
    return '<svg xmlns="' + NS + '" viewBox="0 0 320 200"' + (o.w ? ' width="' + o.w + '" height="' + o.h + '"' : '') + (o.cls ? ' class="' + o.cls + '"' : '') + ' aria-hidden="true">' + DEFS + interior(cena) + '</svg>';
  }

  /* tamanho de cada peça (medido uma vez numa área escondida) */
  var caixas = {}, medidor = null;
  function caixa(id) {
    if (caixas[id]) return caixas[id];
    var d = POR_ID[id]; if (!d || !window.D) return [-25, -60, 50, 62];
    if (!medidor) {
      medidor = document.createElementNS(NS, 'svg');
      medidor.setAttribute('style', 'position:absolute;left:-9999px;top:0;width:320px;height:200px;visibility:hidden');
      document.body.appendChild(medidor);
    }
    medidor.innerHTML = '<g>' + d[3](window.D) + '</g>';
    var b; try { b = medidor.firstChild.getBBox(); } catch (e) { b = null; }
    if (!b || !b.width) return [-25, -60, 50, 62];
    caixas[id] = [b.x - 2, b.y - 2, b.width + 4, b.height + 4];
    return caixas[id];
  }
  function miniatura(id) {
    var b = caixa(id), lado = Math.max(b[2], b[3]), cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2;
    return '<svg viewBox="' + r1(cx - lado / 2) + ' ' + r1(cy - lado / 2) + ' ' + r1(lado) + ' ' + r1(lado) + '" aria-hidden="true">' + POR_ID[id][3](window.D) + '</svg>';
  }
  function miniBalao(k) { var p = { i: 'balao', k: k, t: '' }, d = balaoDim(p); return '<svg viewBox="' + (-d.w / 2 - 4) + ' ' + (-d.h / 2 - 4) + ' ' + (d.w + 8) + ' ' + (d.h + 22) + '" aria-hidden="true">' + balao(p) + '</svg>'; }
  /* retângulo da peça na cena */
  function retangulo(p) {
    var s = p.s || 1, b;
    if (p.i === 'balao') { var d = balaoDim(p); b = [-d.w / 2 - 2, -d.h / 2 - 2, d.w + 4, d.h + (p.k === 'narra' ? 4 : 20)]; }
    else { b = caixa(p.i); if (p.f) b = [-b[0] - b[2], b[1], b[2], b[3]]; }
    return [p.x + b[0] * s, p.y + b[1] * s, b[2] * s, b[3] * s];
  }

  /* ---------- salvar e imprimir ---------- */
  /* o desenho na tela passa pelo leitor de HTML, que tolera atributo repetido; a imagem precisa de XML válido */
  function xml(svgTexto) {
    var d = document.createElement('div'); d.innerHTML = svgTexto;
    return new XMLSerializer().serializeToString(d.firstElementChild);
  }
  function png(svgTexto, w, h, nome) {
    var img = new Image();
    svgTexto = xml(svgTexto);
    img.onload = function () {
      var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      var g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h);
      cv.toBlob(function (b) {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(b); a.download = nome;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }, 'image/png');
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgTexto);
  }
  function imprimir(svgTexto, titulo, deitado) {
    var w = window.open('', '_blank');
    if (!w) { alert(T('O navegador bloqueou a janela de impressão. Permita janelas deste site e tente de novo.')); return false; }
    w.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + esc(titulo) + '</title><style>@page{size:' + (deitado ? 'landscape' : 'portrait') + ';margin:10mm}body{margin:0}svg{width:100%;height:auto;max-height:92vh;display:block;margin:0 auto}</style></head><body>' +
      svgTexto + '<script>onload=function(){setTimeout(function(){print()},300)}<\/script></body></html>');
    w.document.close();
    return true;
  }

  /* ---------- editor ---------- */
  /* o: { cena, mudou(cena), selecao(peça ou null), rotulo } */
  function editor(el, o) {
    var cena = o.cena, sel = -1, pilha = [], arrasto = null;
    el.innerHTML = '<svg class="pl-svg" viewBox="0 0 320 200" tabindex="0" role="application" aria-label="' + esc(o.rotulo || T('Cena')) + '">' + DEFS +
      '<g class="pl-fundo"></g><g class="pl-pecas"></g><g class="pl-marca" pointer-events="none"></g></svg>';
    var sv = el.firstChild, gF = sv.querySelector('.pl-fundo'), gP = sv.querySelector('.pl-pecas'), gM = sv.querySelector('.pl-marca');
    function guardarDesfazer() { pilha.push(JSON.stringify(cena)); if (pilha.length > 40) pilha.shift(); }
    function marca() {
      var p = cena.p[sel];
      if (!p) { gM.innerHTML = ''; return; }
      var r = retangulo(p);
      gM.innerHTML = '<rect x="' + r1(r[0]) + '" y="' + r1(r[1]) + '" width="' + r1(r[2]) + '" height="' + r1(r[3]) + '" rx="4" fill="none" stroke="#fff" stroke-width="3"/>' +
        '<rect x="' + r1(r[0]) + '" y="' + r1(r[1]) + '" width="' + r1(r[2]) + '" height="' + r1(r[3]) + '" rx="4" fill="none" stroke="#e8503a" stroke-width="1.6" stroke-dasharray="5 3"/>';
    }
    function desenhar(soPecas) {
      if (!soPecas) gF.innerHTML = fundo(cena.f);
      gP.innerHTML = cena.p.map(peca).join('');
      marca();
    }
    function avisar() { if (o.mudou) o.mudou(cena); }
    function escolher(i) { sel = i; marca(); if (o.selecao) o.selecao(cena.p[sel] || null); }
    function ponto(e) {
      var pt = sv.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      var m = sv.getScreenCTM(); return m ? pt.matrixTransform(m.inverse()) : { x: 160, y: 100 };
    }
    var limitar = function (p) { p.x = Math.max(4, Math.min(316, p.x)); p.y = Math.max(4, Math.min(200 + 10 * (p.s || 1), p.y)); };
    sv.addEventListener('pointerdown', function (e) {
      var g = e.target.closest('.pl-p');
      if (!g) { escolher(-1); return; }
      var i = Array.prototype.indexOf.call(gP.children, g), p = cena.p[i], q = ponto(e);
      escolher(i);
      arrasto = { g: g, dx: p.x - q.x, dy: p.y - q.y, antes: JSON.stringify(cena), moveu: false };
      try { sv.setPointerCapture(e.pointerId); } catch (er) { }
      e.preventDefault();
    });
    sv.addEventListener('pointermove', function (e) {
      if (!arrasto) return;
      var p = cena.p[sel], q = ponto(e); if (!p) return;
      p.x = q.x + arrasto.dx; p.y = q.y + arrasto.dy; limitar(p); arrasto.moveu = true;
      var s = p.s || 1;
      arrasto.g.setAttribute('transform', 'translate(' + r1(p.x) + ' ' + r1(p.y) + ') scale(' + (p.i !== 'balao' && p.f ? -s : s) + ' ' + s + ')');
      marca();
    });
    var soltar = function () {
      if (!arrasto) return;
      if (arrasto.moveu) { pilha.push(arrasto.antes); if (pilha.length > 40) pilha.shift(); avisar(); }
      arrasto = null;
    };
    sv.addEventListener('pointerup', soltar);
    sv.addEventListener('pointercancel', soltar);
    sv.addEventListener('keydown', function (e) {
      var p = cena.p[sel]; if (!p) return;
      var d = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key];
      if (d) { guardarDesfazer(); p.x += d[0]; p.y += d[1]; limitar(p); desenhar(true); avisar(); e.preventDefault(); }
      else if (e.key === 'Delete' || e.key === 'Backspace') { api.acao('apagar'); e.preventDefault(); }
      else if (e.key === '+' || e.key === '=') api.acao('maior');
      else if (e.key === '-') api.acao('menor');
    });
    var api = {
      get cena() { return cena; },
      trocar: function (c) { cena = c; pilha = []; sel = -1; desenhar(); if (o.selecao) o.selecao(null); },
      fundo: function (f) { guardarDesfazer(); cena.f = f; desenhar(); avisar(); },
      por: function (id, extra) {
        guardarDesfazer();
        var n = cena.p.length, p = Object.assign({ i: id, x: 130 + (n * 23) % 70, y: id === 'balao' ? 40 + (n * 17) % 40 : CEU[id] ? 46 : 150 + (n * 11) % 30, s: 1, f: 0 }, extra || {});
        if (id === 'balao' && p.k === 'narra') { p.x = 160; p.y = 20; }
        cena.p.push(p); desenhar(true); escolher(cena.p.length - 1); avisar();
        return p;
      },
      texto: function (t) { var p = cena.p[sel]; if (!p || p.i !== 'balao') return; p.t = t; desenhar(true); avisar(); },
      tipo: function (k) { var p = cena.p[sel]; if (!p || p.i !== 'balao') return; guardarDesfazer(); p.k = k; desenhar(true); avisar(); },
      acao: function (n) {
        if (n === 'desfazer') { if (!pilha.length) return false; var v = JSON.parse(pilha.pop()); cena.p = v.p; cena.f = v.f; sel = -1; desenhar(); avisar(); if (o.selecao) o.selecao(null); return true; }
        if (n === 'limpar') { guardarDesfazer(); cena.p = []; escolher(-1); desenhar(true); avisar(); return true; }
        var p = cena.p[sel]; if (!p) return false;
        guardarDesfazer();
        if (n === 'maior') p.s = Math.min(3, Math.round((p.s || 1) * 1.2 * 100) / 100);
        else if (n === 'menor') p.s = Math.max(.35, Math.round((p.s || 1) / 1.2 * 100) / 100);
        else if (n === 'virar') p.f = p.f ? 0 : 1;
        else if (n === 'frente' && sel < cena.p.length - 1) { cena.p.splice(sel, 1); cena.p.push(p); sel = cena.p.length - 1; }
        else if (n === 'tras' && sel > 0) { cena.p.splice(sel, 1); cena.p.unshift(p); sel = 0; }
        else if (n === 'copiar') { var c = Object.assign({}, p, { x: Math.min(310, p.x + 16), y: Math.min(196, p.y + 4) }); cena.p.push(c); sel = cena.p.length - 1; }
        else if (n === 'apagar') { cena.p.splice(sel, 1); sel = -1; if (o.selecao) o.selecao(null); }
        desenhar(true); avisar(); if (sel >= 0 && o.selecao) o.selecao(cena.p[sel]);
        return true;
      },
      soltarSelecao: function () { escolher(-1); },
      podeDesfazer: function () { return pilha.length > 0; },
      svg: sv
    };
    desenhar();
    return api;
  }

  /* barra comum: o que fazer com a peça selecionada */
  function barraSelecao() {
    return [['maior', '➕', 'Maior'], ['menor', '➖', 'Menor'], ['virar', '↔️', 'Virar'], ['frente', '⏫', 'Para a frente'], ['tras', '⏬', 'Para trás'], ['copiar', '📄', 'Copiar'], ['apagar', '🗑️', 'Apagar']]
      .map(function (b) { return '<button type="button" class="chip" data-acao="' + b[0] + '" title="' + esc(T(b[2])) + '">' + b[1] + ' <span>' + esc(T(b[2])) + '</span></button>'; }).join('');
  }
  /* paleta: abas e botões das peças */
  function paleta(grupo, comBaloes) {
    var abas = (comBaloes ? [['baloes', '💬', 'Balões']] : []).concat(GRUPOS);
    var h = '<div class="pl-abas" role="tablist">' + abas.map(function (g) { return '<button type="button" class="chip" role="tab" data-grupo="' + g[0] + '" aria-selected="' + (g[0] === grupo) + '">' + g[1] + ' ' + esc(T(g[2])) + '</button>'; }).join('') + '</div><div class="pl-pecas-lista">';
    if (grupo === 'baloes') h += BALOES.map(function (b) { return '<button type="button" class="pl-peca" data-balao="' + b[0] + '" title="' + esc(T(b[2])) + '">' + miniBalao(b[0]) + '<span>' + esc(T(b[2])) + '</span></button>'; }).join('');
    else h += PECAS.filter(function (p) { return p[2] === grupo; }).map(function (p) { return '<button type="button" class="pl-peca" data-peca="' + p[0] + '" title="' + esc(T(p[1])) + '">' + miniatura(p[0]) + '<span>' + esc(T(p[1])) + '</span></button>'; }).join('');
    return h + '</div>';
  }
  function fundos(atual) {
    return FUNDOS.map(function (f) { return '<button type="button" class="pl-fundo-b" data-fundo="' + f[0] + '" aria-pressed="' + (f[0] === atual) + '" title="' + esc(T(f[1])) + '">' + svg({ f: f[0], p: [] }) + '<span>' + esc(T(f[1])) + '</span></button>'; }).join('');
  }

  return {
    FUNDOS: FUNDOS, PECAS: PECAS, GRUPOS: GRUPOS, BALOES: BALOES, DEFS: DEFS, POR_ID: POR_ID,
    svg: svg, xml: xml, interior: interior, miniatura: miniatura, editor: editor, png: png, imprimir: imprimir,
    barraSelecao: barraSelecao, paleta: paleta, fundos: fundos, nome: function (id) { return POR_ID[id] ? T(POR_ID[id][1]) : id; }
  };
})();
