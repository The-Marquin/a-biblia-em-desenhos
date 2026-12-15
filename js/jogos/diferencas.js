/* Encontre as diferenças: duas cenas bíblicas quase iguais. Toque nas diferenças, em qualquer uma das duas.
   Usa o motor cena-busca (js/nucleo/cena-busca.js) no modo diferenças. */
Jogos.registrar('diferencas', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2" stroke-linejoin="round"';
  const pessoa = (x, y, o) => D.P(x, y, o);
  const rede = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-22 -8 Q0 -16 22 -8 L18 8 Q0 2 -18 8Z" fill="#d8c8a0" opacity=".55" stroke="#8a7a5a" stroke-width="1.5"/>' +
    [-14, -6, 2, 10].map((a) => '<path d="M' + a + ' -12 L' + (a + 6) + ' 6" stroke="#8a7a5a" stroke-width="1"/>').join('') + '<path d="M-20 -2 Q0 -8 20 -2" stroke="#8a7a5a" stroke-width="1" fill="none"/></g>';
  const flor = (x, y, c) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 0 V-12" stroke="#4f8a3a" stroke-width="2"/>' + [0, 72, 144, 216, 288].map((a) => '<circle cx="' + (Math.cos(a * Math.PI / 180) * 4).toFixed(1) + '" cy="' + (-14 + Math.sin(a * Math.PI / 180) * 4).toFixed(1) + '" r="3.2" fill="' + c + '" stroke="#22303c" stroke-width="1"/>').join('') + '<circle cy="-14" r="2.2" fill="#ffc83a"/></g>';
  const lamparina = (x, y, acesa) => '<g transform="translate(' + x + ' ' + y + ')">' + (acesa ? '<circle cy="-6" r="12" fill="#ffd86a" opacity=".35"/><path d="M0 -12 Q4 -7 0 -3 Q-4 -7 0 -12Z" fill="#ffb020"/>' : '') + '<path d="M-8 -2 Q0 4 8 -2 L10 -4 L-6 -4Z" fill="#b5703a" ' + K + ' stroke-width="1.5"/></g>';
  const estrela = (x, y, c) => '<g transform="translate(' + x + ' ' + y + ')"><circle r="15" fill="#fff6c8" opacity=".25"/><path d="M0 -13 L3.5 -4 L13 -4 L5.5 2 L8.5 11 L0 5.5 L-8.5 11 L-5.5 2 L-13 -4 L-3.5 -4Z" fill="' + c + '" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round"/></g>';
  /* cada cena: nome, referência, desenho comum e as diferenças [x, y, r, como está na 1ª, como está na 2ª] */
  const CENAS = [
    { nome: 'Jesus ensina do barco', ref: 'Lucas 5:3', comum: () => D.ceu('day') + D.morros(96, '#a9d692', '#86bb6c') + D.mar(112, '#2f86c6') +
        '<path d="M214 200 Q230 150 320 140 V200Z" fill="#e2c58c" ' + K + '/>' +
        [236, 258, 280, 302].map((x, i) => pessoa(x, 176 - i * 6 + (i % 2) * 4, { c: ['#8b5aa8', '#d9a441', '#c57b8f', '#6c8fb3'][i], s: .55, k: i % 4, v: i % 2 ? '#efe3c8' : undefined })).join('') +
        D.barco(106, 140, 1.1, true) + D.J(92, 128, { s: .55, a: 'abertos' }) + pessoa(126, 128, { c: '#6c8fb3', b: '#5a3a1a', s: .5 }),
      dif: [
        [276, 30, 18, () => D.sol(276, 30, 15), () => ''],
        [48, 36, 22, () => D.nuvem(48, 36, .7), () => ''],
        [190, 56, 16, () => D.pomba(190, 56, .5), () => ''],
        [64, 178, 16, () => D.peixe(64, 178, .8, '#a9b6bf'), () => D.peixe(64, 178, .8, '#f08a3a')],
        [168, 180, 18, () => rede(168, 180), () => '']
      ] },
    { nome: 'A noite em Belém', ref: 'Lucas 2:7', comum: () => D.ceu('night') + D.estrelas(16, 4, 70) + D.morros(118, '#3b5a3a', '#2f4a30') +
        D.casa(10, 128, 34, 26, '#8a7a5a') + D.casa(270, 124, 40, 30, '#8a7a5a') + '<path d="M0 150 H320 V200 H0Z" fill="#4a5f3a"/>' +
        '<path d="M88 196 V140 Q160 86 232 140 V196Z" fill="#5a4636" ' + K + '/><path d="M100 196 V144 Q160 100 220 144 V196Z" fill="#3a2c22"/>' +
        '<ellipse cx="160" cy="194" rx="72" ry="6" fill="#c9a24a" opacity=".5"/><circle cx="160" cy="170" r="26" fill="#ffd86a" opacity=".18"/>' +
        '<path d="M140 168 H180 L176 186 H144Z" fill="#8a5a32" ' + K + '/><path d="M138 168 q6 -5 12 0 q6 -6 12 0 q6 -5 12 0 q6 -5 8 0" fill="#e8c66a" stroke="#b08a3a" stroke-width="1.2"/>' +
        '<ellipse cx="160" cy="164" rx="10" ry="5" fill="#f4efe2" ' + K + ' stroke-width="1.5"/><circle cx="168" cy="163" r="3.5" fill="#e9b48a" stroke="#22303c" stroke-width="1.2"/>' +
        pessoa(124, 194, { c: '#3a6fb0', v: '#cfe0f2', s: .62 }),
      dif: [
        [160, 22, 16, () => estrela(160, 22, '#ffd54a'), () => estrela(160, 22, '#ffffff')],
        [288, 34, 15, () => D.lua(288, 34), () => ''],
        [262, 184, 18, () => D.ovelha(262, 188, .75), () => ''],
        [198, 168, 16, () => pessoa(198, 196, { c: '#8a6a4a', b: '#5a3a1a', a: 'cajado', s: .62 }), () => pessoa(198, 196, { c: '#3f8a5a', b: '#5a3a1a', a: 'cajado', s: .62 })],
        [112, 150, 14, () => lamparina(112, 156, true), () => lamparina(112, 156, false)]
      ] },
    { nome: 'O jardim do Éden', ref: 'Gênesis 2:10', comum: () => D.ceu('day') + D.morros(104, '#a9d692', '#86bb6c') + D.chao(140, '#8cc56b') +
        '<path d="M120 140 Q100 160 130 172 Q170 186 140 200 H172 Q200 186 162 172 Q132 160 150 140Z" fill="#5bb4e8" ' + K + '/><path d="M136 160 q8 -3 14 1 M150 186 q8 -3 12 1" stroke="#fff" stroke-width="1.5" fill="none" opacity=".7"/>' +
        D.arvore(60, 156, 1.1, '#e8503a') + D.palmeira(290, 150, .8) + D.arvore(230, 138, .7, '#f2a33a') + D.ovelha(214, 190, .7) + flor(30, 192, '#f6b6c8') + flor(98, 196, '#fff') ,
      dif: [
        [176, 112, 18, () => D.arvore(178, 140, .8, '#7b4b7a'), () => D.arvore(178, 140, .8)],
        [268, 178, 20, () => D.leao(268, 190, .45, true), () => ''],
        [280, 34, 16, () => D.sol(280, 34, 14), () => ''],
        [110, 52, 16, () => D.pomba(110, 52, .5), () => ''],
        [44, 178, 12, () => flor(44, 194, '#ffc83a'), () => '']
      ] }
  ];
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel(), qtd = nv === 0 ? 3 : 5;
    let i = 0, falhas = 0;
    function cena() {
      if (!c.vivo()) return;
      if (i >= CENAS.length) {
        c.final({ estrelas: falhas <= 2 ? 3 : falhas <= 7 ? 2 : 1, titulo: T('Olhos de águia!'),
          texto: T('Você encontrou todas as diferenças. Na Bíblia, cada detalhe da história tem algo a nos ensinar.'),
          verso: T('Abre os meus olhos, para que eu veja as maravilhas da tua lei.'), ref: 'Salmos 119:18', deNovo: () => iniciar(el, c) });
        return;
      }
      const S = CENAS[i], difs = S.dif.slice(0, qtd);
      el.innerHTML = '<p class="jg-sub">' + c.esc(T('Cena {n} de {t}', { n: i + 1, t: CENAS.length }) + ' · ' + T(S.nome)) + ' · ' + c.biblia(S.ref) + '</p>';
      const caixa = document.createElement('div'); el.appendChild(caixa);
      const base = S.comum();
      atual = Busca.criar(caixa, {
        titulo: T(S.nome), cena: base, cena2: base, lista: false,
        alvos: difs.map((d) => ({ x: d[0], y: d[1], r: d[2] })),
        alvos1: difs.map((d) => ({ svg: d[3]() })), alvos2: difs.map((d) => ({ svg: d[4]() })),
        dica: T('Toque nas {n} diferenças entre as duas figuras.', { n: qtd }), ajuda: 25,
        aoFim: (e) => { falhas += e.erros + e.ajudas * 2; i++; setTimeout(cena, 300); }
      });
    }
    cena();
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
