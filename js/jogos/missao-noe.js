/* A missão de Noé (Gênesis 6–9): construa a arca (motor construir), depois ande pelo mapa (motor mundo)
   reunindo os animais, de dois em dois, e a comida. Os animais seguem Noé e entram pela porta da arca.
   A arca segue Gênesis 6:14-16: uma caixa comprida de madeira (300 × 50 × 30 côvados), com piche por dentro
   e por fora, três andares, uma porta do lado e uma abertura de luz embaixo do telhado. */
Jogos.registrar('missao-noe', (() => {
  const D = window.D, E = window.EPOCA, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  /* números quase aleatórios, sempre iguais (o desenho não muda a cada vez) */
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

  /* ---------- a arca, desenhada no quadro de 320 × 200, com a base no meio (160, 160) ---------- */
  const CASCO = 'M46 124 H274 Q286 124 284 134 L280 160 H40 L36 134 Q34 124 46 124Z';
  const tabuas = (cor, op) => {
    let s = '';
    for (let y = 130; y < 160; y += 6) s += '<path d="M' + (y < 134 ? 38 : 40) + ' ' + y + ' H' + (y < 134 ? 283 : 281) + '" stroke="' + cor + '" stroke-width="1.2" opacity="' + op + '"/>';
    for (let y = 124, n = 0; y < 158; y += 6, n++) for (let x = 60 + (n % 2) * 22; x < 270; x += 44) s += '<path d="M' + x + ' ' + y + ' v6" stroke="' + cor + '" stroke-width="1" opacity="' + op + '"/>';
    return s;
  };
  const PARTES = {
    casco: '<path d="' + CASCO + '" fill="#a87444" ' + K + '/>' + tabuas('#6e4524', .7) +
      '<path d="M40 154 H281 L280 160 H40Z" fill="#000" opacity=".12"/>',
    piche: '<path d="' + CASCO + '" fill="#2e2219" opacity=".9" ' + K + '/>' + tabuas('#6b5644', .55) +
      '<path d="M52 127 H268" stroke="#8a7560" stroke-width="2" stroke-linecap="round" opacity=".55"/>',
    andares: '<path d="M38 136 H283 M39 148 H282" stroke="#8a6440" stroke-width="3.2"/>' +
      [130, 142, 154].map((y) => [...Array(12)].map((_, i) => '<rect x="' + (52 + i * 19) + '" y="' + (y - 1.5) + '" width="3" height="3" fill="#b08458"/>').join('')).join(''),
    porta: '<rect x="198" y="128" width="21" height="28" fill="#8a5a32" ' + K + '/><path d="M205 129 V155 M212 129 V155" stroke="#5e3b1d" stroke-width="1.4"/><path d="M198 134 H219 M198 150 H219" stroke="#5e3b1d" stroke-width="2"/>',
    janela: '<path d="M44 115 H276 V124 H44Z" fill="#1b130d" ' + K + '/>' + [...Array(13)].map((_, i) => '<rect x="' + (46 + i * 18.5) + '" y="115" width="4" height="9" fill="#a87444"/>').join(''),
    telhado: '<path d="M34 117 Q160 96 286 117 L286 121 H34Z" fill="#7d5130" ' + K + '/>' +
      [...Array(16)].map((_, i) => '<path d="M' + (44 + i * 15) + ' ' + (116 - 10 * Math.sin(Math.PI * (i + .5) / 16)).toFixed(1) + ' v6" stroke="#5a3a1f" stroke-width="1.2"/>').join('')
  };
  const ORDEM = ['casco', 'piche', 'andares', 'porta', 'janela', 'telhado'];
  const arcaToda = () => ORDEM.map((k) => PARTES[k]).join('');
  const arca = (x, y, s, extra) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') translate(-160 -160)"' + (extra || '') + '>' + arcaToda() + '</g>';
  const PECAS = [
    { id: 'casco', nome: 'O casco de madeira', pedido: 'Faça uma arca de madeira de cipreste.', ref: 'Gênesis 6:14', x: 160, y: 146, r: 30 },
    { id: 'piche', nome: 'O piche', pedido: 'Cubra a arca com piche por dentro e por fora.', ref: 'Gênesis 6:14', x: 96, y: 142, r: 22 },
    { id: 'andares', nome: 'Os três andares', pedido: 'Faça a arca com três andares.', ref: 'Gênesis 6:16', x: 250, y: 142, r: 20 },
    { id: 'porta', nome: 'A porta', pedido: 'Ponha a porta do lado da arca.', ref: 'Gênesis 6:16', x: 208, y: 142, r: 13 },
    { id: 'janela', nome: 'A abertura de luz', pedido: 'Deixe uma abertura de um côvado embaixo do telhado.', ref: 'Gênesis 6:16', x: 120, y: 119, r: 12 },
    { id: 'telhado', nome: 'O telhado', pedido: 'Cubra a arca por cima.', ref: 'Gênesis 6:16', x: 200, y: 106, r: 14 }
  ].map((p) => Object.assign(p, { svg: PARTES[p.id] }));

  /* ---------- Noé (já idoso: tinha 600 anos no dilúvio, Gênesis 7:6) e a família ---------- */
  const barba = (s) => '<g transform="scale(' + s + ')"><path d="M-8.5 -45 Q-9 -32 0 -28 Q9 -32 8.5 -45 Q4 -41 0 -41.5 Q-4 -41 -8.5 -45Z" fill="#ecebe6" stroke="#22303c" stroke-width="1.5"/></g>';
  const NOE = (s, a) => D.P(0, 0, { c: '#8a6a4a', b: '#5a3a1a', m: 1, h: '#d9d4cc', k: 1, a: a || 'cajado', s: s || .55 }) + barba(s || .55);
  /* a mulher de Noé, os três filhos (Sem, Cam e Jafé) e as mulheres deles: oito pessoas (Gênesis 7:13; 1 Pedro 3:20) */
  const GENTE = [['#c57b8f', 1], ['#3f7cb3', 0], ['#d1a54a', 1], ['#6c9a4a', 0], ['#a0566a', 1], ['#7f6bb0', 0], ['#d9874a', 1]];
  const PARENTE = (i, s, a, f) => { const [c, m] = GENTE[i]; return D.P(0, 0, m ? { c, b: '#efe3c8', m: 1, v: ['#efe3c8', '#e6d0a8', '#f2dcc0'][i % 3], k: 1 + i % 2, h: i ? 0 : 3, a: a || 'baixo', s, f } : { c, b: '#5a3a1a', k: 1 + (i >> 1) % 2, h: (i >> 1) % 2, d: true, a: a || 'baixo', s, f }); };
  const CHUVA = (seed) => {
    const r = rnd(seed); let s = '<g class="jg-chuva" stroke="#cfe4f5" stroke-width="1.4" stroke-linecap="round" opacity=".75">';
    for (let i = 0; i < 70; i++) { const x = r() * 340 - 10, y = r() * 220 - 20; s += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' l-4 12"/>'; }
    return s + '</g>';
  };
  const ONDAS = (y, cor) => '<g class="jg-onda">' + [0, 1, 2].map((i) => '<path d="M-20 ' + (y + i * 18) + ' q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="' + cor + '" stroke-width="2.5" opacity=".6"/>').join('') + '</g>';
  const OLIVA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 q6 -2 12 1" stroke="#5c7a2e" stroke-width="1.5" fill="none"/><path d="M4 -1 q3 -6 8 -5 q-1 5 -8 5Z M8 0 q4 4 9 2 q-3 -4 -9 -2Z" fill="#7aa33a" stroke="#22303c" stroke-width="1"/></g>';
  /* casais de verdade: a leoa não tem juba; o carneiro tem chifres */
  const tr = (x, y, s, f) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')">';
  const leoa = (x, y, s, f) => tr(x, y, s, f) + '<g class="an-resp"><path d="M-26 -14 Q-36 -20 -34 -30" fill="none" stroke="#22303c" stroke-width="3"/><circle cx="-34" cy="-31" r="3" fill="#a0652a"/>' +
    '<path d="M-26 0 V-19 Q-24 -26 -10 -26 H8 Q14 -26 14 -19 V0 H8 V-9 H-18 V0Z" fill="#e2b062" ' + K + '/>' +
    '<circle cx="18" cy="-28" r="9.5" fill="#e2b062" ' + K + '/><circle cx="13" cy="-36" r="3" fill="#e2b062" ' + K + ' stroke-width="1.5"/><circle cx="16" cy="-29" r="1.3" fill="#22303c"/><circle cx="22" cy="-29" r="1.3" fill="#22303c"/><path d="M17 -24 q2 1.6 4 0" stroke="#22303c" stroke-width="1.3" fill="none"/></g></g>';
  const carneiro = (x, y, s, f) => D.ovelha(x, y, s, f) + tr(x, y, s, f) + '<path d="M12 -21 q-7 -3 -6 4 q1 4 5 2" fill="none" stroke="#b08a5a" stroke-width="3" stroke-linecap="round"/></g>';
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    /* animais: casal de cada espécie, onde estão no mapa */
    const BICHOS = [
      [(x, y, f, fem) => fem ? leoa(x, y, .55, f) : D.leao(x, y, .55, f), 160, 470],
      [(x, y, f, fem) => fem ? D.ovelha(x, y, .75, f) : carneiro(x, y, .75, f), 300, 120],
      [(x, y, f) => D.elefante(x, y, .55, f), 820, 180],
      [(x, y, f) => D.girafa(x, y, .5, f), 640, 500],
      [(x, y, f) => E.camelo(x, y, .46, f, false), 90, 230],
      [(x, y, f) => D.jumento(x, y, .62, f), 450, 520]
    ];
    const COMIDA = [[260, 330], [880, 360], [700, 90]];
    const bichos = BICHOS.slice(0, nv === 0 ? 4 : 6), comida = COMIDA.slice(0, nv === 0 ? 2 : 3);
    const CEU = D.ceu('day') + D.nuvem(60, 40, .8) + D.nuvem(250, 30, .7) + D.morros(120, '#a9d692', '#86bb6c') + D.chao(160, '#8cc56b') +
      '<g opacity=".9">' + [[20, 170], [292, 168], [300, 182]].map(([x, y]) => toras(x, y, .7)).join('') + '</g>';
    let erros = 0;

    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.nuvem(40, 36, .9) + D.nuvem(244, 28, .8) + D.morros(118, '#a9d692', '#86bb6c') + D.arvore(26, 150, 1.05) + D.arvore(296, 146, 1) + D.chao(150, '#8cc56b') + E.luz(128, .32) + g(214, 180, 1, PARENTE(0, 1.15)) + g(248, 176, 1, PARENTE(1, 1.15)) + g(282, 182, 1, PARENTE(2, 1.12)) +
          toras(40, 186, 1.5) + E.ajoelhado(128, 194, 1.6, '#8a6a4a', NOE(1, 'ora')), titulo: T('A missão de Noé'), quem: T('Deus'),
        fala: T('Faça uma arca de madeira. Entre nela com a sua família e leve um casal de cada animal.'), ref: 'Gênesis 6:14', botao: T('Construir a arca') });
      if (!c.vivo()) return;
      /* 1. construir a arca */
      el.innerHTML = ''; const caixa = document.createElement('div'); el.appendChild(caixa);
      erros = await new Promise((ok) => {
        atual = Construir.criar(caixa, {
          titulo: T('Construa a arca'), cena: CEU,
          pecas: PECAS.map((p) => Object.assign({}, p, { nome: T(p.nome) })), emOrdem: true,
          pedido: (i) => T(PECAS[i].pedido) + ' (' + c.ref(PECAS[i].ref) + ')',
          aoEncaixar: (p) => p.id === 'casco' ? T('A arca tinha 300 côvados de comprimento, 50 de largura e 30 de altura: uns 135 metros de comprido!') : '',
          aoFim: (e) => ok(e.erros)
        });
      });
      if (!c.vivo()) return;
      if (window.Progresso) Progresso.marcar('arca-construida');
      await Painel.conversa(el, { arte: CEU + arca(158, 158, 1.02) + g(196, 184, 1, PARENTE(1, 1.02, 'cima')) + g(228, 188, 1, PARENTE(2, 1.02)) + g(110, 184, 1, PARENTE(0, 1.05)) + g(262, 184, 1, PARENTE(3, 1.02, 'cima')) + g(292, 190, 1, PARENTE(4, 1.02)) + g(150, 196, 1, NOE(1.3)) + D.ovelha(56, 190, 1) + D.jumento(24, 172, .6), titulo: T('A arca está pronta!'),
        fala: T('Agora ande pelo mapa e leve para a arca um casal de cada animal e comida para todos.'), ref: 'Gênesis 6:19', botao: T('Buscar os animais') });
      if (!c.vivo()) return;
      mapa();
    })();

    function toras(x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + [[-9, 0], [9, 0], [0, -14]].map(([a, b]) =>
        '<circle cx="' + a + '" cy="' + b + '" r="8" fill="#c99a62" ' + K + ' stroke-width="2"/><circle cx="' + a + '" cy="' + b + '" r="4" fill="none" stroke="#9a6a3a" stroke-width="1"/>').join('') + '</g>';
    }

    function mapa() {
      const W = 960, H = 600, LAGO = { x: 860, y: 550, rx: 85, ry: 40 }, A = { x: 480, y: 200, s: 1.1 };
      const PORTA = { x: A.x + (208 - 160) * A.s, y: A.y - 4 };
      const r = rnd(7);
      let chao = '';
      for (let i = 0; i < 140; i++) { const x = r() * W, y = 60 + r() * (H - 60); chao += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' l-2 -5 M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' l1 -6 M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' l3 -4" stroke="#7fb35f" stroke-width="1.3" stroke-linecap="round"/>'; }
      for (let i = 0; i < 18; i++) { const x = r() * W, y = 70 + r() * (H - 80); chao += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="2" fill="' + ['#fff6a8', '#f6b6c8', '#ffffff'][i % 3] + '"/>'; }
      const cipreste = (x, y) => '<ellipse cx="' + x + '" cy="' + (y - 26) + '" rx="10" ry="28" fill="#3f7a46" ' + K + ' stroke-width="2"/><path d="M' + x + ' ' + (y - 50) + ' V' + y + '" stroke="#2f5f36" stroke-width="1.5" opacity=".5"/><rect x="' + (x - 2) + '" y="' + (y - 2) + '" width="4" height="6" fill="#7a4a24"/>';
      let plantas = '';
      [[60, 90], [200, 70], [380, 300], [560, 340], [640, 270], [900, 120], [120, 360], [340, 560], [720, 560], [580, 60], [30, 560], [940, 260]].forEach(([x, y], i) => {
        plantas += i % 3 === 0 ? cipreste(x, y) : i % 3 === 1 ? D.arvore(x, y, .7, i % 2 === 0 ? '#7b4b7a' : '') : D.arbusto(x, y, .9);
      });
      [[300, 410], [780, 300], [70, 300], [560, 460]].forEach(([x, y]) => { plantas += D.pedra(x, y, 9, '#b7ab98'); });
      const fundo = '<rect width="' + W + '" height="' + H + '" fill="#9fd080"/>' + chao +
        '<path d="M0 0 H960 V46 Q880 30 800 52 Q700 72 600 44 Q480 20 380 50 Q260 76 150 44 Q70 26 0 52Z" fill="#86bb6c" ' + K + ' stroke-width="1.5"/>' +
        '<ellipse cx="' + LAGO.x + '" cy="' + LAGO.y + '" rx="' + LAGO.rx + '" ry="' + LAGO.ry + '" fill="#5bb4e8" ' + K + '/><path d="M' + (LAGO.x - 40) + ' ' + (LAGO.y - 6) + ' q10 -4 20 0 M' + (LAGO.x + 10) + ' ' + (LAGO.y + 10) + ' q10 -4 20 0" stroke="#fff" stroke-width="1.5" fill="none" opacity=".7"/>' +
        '<path d="M160 470 Q300 400 400 330 T' + PORTA.x + ' 236 M' + PORTA.x + ' 236 Q640 300 820 200 M' + PORTA.x + ' 236 Q600 420 640 500 M' + PORTA.x + ' 236 Q380 200 300 120" stroke="#e2c58c" stroke-width="16" fill="none" stroke-linecap="round" opacity=".75"/>' +
        plantas + toras(400, 230, .9) + toras(570, 236, .8) +
        '<g transform="translate(590 214)"><path d="M-10 0 Q-12 -14 0 -14 Q12 -14 10 0Z" fill="#2a1f18" ' + K + ' stroke-width="2"/><path d="M-6 -14 q3 -6 0 -10 M3 -14 q3 -6 0 -10" stroke="#9aa4ad" stroke-width="1.5" fill="none" opacity=".7"/></g>' +
        arca(A.x, A.y, A.s) +
        '<path d="M' + (PORTA.x - 6) + ' ' + (A.y - 3) + ' L' + (PORTA.x - 9) + ' ' + (A.y + 26) + ' H' + (PORTA.x + 9) + ' L' + (PORTA.x + 6) + ' ' + (A.y - 3) + 'Z" fill="#a87444" ' + K + ' stroke-width="1.5"/>' +
        '<path d="M' + (PORTA.x - 8) + ' ' + (A.y + 6) + ' h16 M' + (PORTA.x - 8.5) + ' ' + (A.y + 14) + ' h17 M' + (PORTA.x - 9) + ' ' + (A.y + 22) + ' h18" stroke="#6e4524" stroke-width="1.2"/>';
      const objs = [];
      bichos.forEach((b, i) => objs.push({ id: 'b' + i, x: b[1], y: b[2], raio: 30, svg: b[0](-19, 0, false, false) + b[0](19, 3, true, true) }));
      comida.forEach((f, i) => objs.push({ id: 'c' + i, x: f[0], y: f[1], raio: 22, svg: '<circle r="20" fill="#fff" opacity=".3" class="mu-brilho"/>' + D.cesto(0, 6, .55, true) }));
      objs.push({ id: 'arca', x: PORTA.x, y: A.y + 30, raio: 26, svg: '' });
      const pegos = new Set();
      let fim = false, guardados = 0;
      const hud = document.createElement('div');
      hud.className = 'contador mu-hud';
      const falta = () => objs.filter((o) => o.id !== 'arca' && !pegos.has(o.id));
      const atualizar = () => {
        const nb = bichos.filter((b, i) => pegos.has('b' + i)).length, nc = comida.filter((f, i) => pegos.has('c' + i)).length;
        hud.innerHTML = '<span>🐾 ' + c.esc(T('Animais')) + ' <b>' + nb + '/' + bichos.length + '</b></span><span>🧺 ' + c.esc(T('Comida')) + ' <b>' + nc + '/' + comida.length + '</b></span>';
      };
      el.innerHTML = ''; el.appendChild(hud); atualizar();
      const caixa = document.createElement('div'); el.appendChild(caixa);
      const naArca = (x, y) => x > A.x - 124 * A.s && x < A.x + 124 * A.s && y > A.y - 64 * A.s && y < A.y - 2;
      atual = Mundo.criar(caixa, {
        largura: W, altura: H, fundo, rotulo: T('O mapa da missão de Noé'),
        jogador: { x: PORTA.x - 40, y: A.y + 70, svg: NOE() },
        objetos: objs,
        bloqueado: (x, y) => ((x - LAGO.x) / LAGO.rx) ** 2 + ((y - LAGO.y) / LAGO.ry) ** 2 < 1 || naArca(x, y),
        alvo: () => { const f = falta(); if (!f.length) return { x: PORTA.x, y: A.y + 30 }; const j = atual ? atual.jogador : { x: 0, y: 0 }; return f.reduce((a, b) => Math.hypot(a.x - j.x, a.y - j.y) < Math.hypot(b.x - j.x, b.y - j.y) ? a : b); },
        perto: (ob) => {
          if (fim) return;
          if (ob.id === 'arca') {
            if (falta().length) { atual.painel((cx) => Painel.conversa(cx, { quem: T('Noé'), fala: T('Ainda faltam {n} para levar. A seta amarela mostra o caminho.', { n: falta().length }), botao: T('Ok') })); return; }
            fim = true;
            /* os animais sobem a rampa e entram, de dois em dois (Gênesis 7:9) */
            atual.entrar(PORTA.x, A.y - 6).then(() => setTimeout(final, 500));
            return;
          }
          pegos.add(ob.id); atual.tirar(ob.id);
          if (ob.id[0] === 'b') { c.som('pessoa'); const b = bichos[+ob.id.slice(1)][0]; atual.seguir(b(-10, 0, false, false) + b(10, 2, false, true)); }
          else { c.som('brilho'); atual.por({ id: 'g' + guardados, x: PORTA.x + 22 + (guardados % 2) * 16, y: A.y + 14 + Math.floor(guardados / 2) * 10, raio: 0, svg: D.cesto(0, 0, .45, true) }); guardados++; }
          atualizar();
          if (!falta().length) atual.painel((cx) => Painel.conversa(cx, { quem: T('Noé'), fala: T('Todos reunidos! Agora volte para a porta da arca.'), botao: T('Ok') }));
        }
      });
    }

    async function final() {
      if (atual) atual.parar();
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.marcar('animais-na-arca'); Progresso.lugar('Monte Ararate'); Progresso.personagem('noe'); }
      await Painel.conversa(el, { arte: D.ceu('storm') + CHUVA(3) + D.mar(130, '#2c5f8f') + ONDAS(140, '#9cc3e0') + '<g class="jg-boia">' + arca(160, 158, 1) + '</g>' + D.nuvemEscura(16, 40, 1.5) + D.nuvemEscura(118, 28, 1.4) + D.nuvemEscura(222, 42, 1.6) + '<path d="M300 46 l-12 22 h10 l-9 24" stroke="#ffe08a" stroke-width="3.4" fill="none"/><path d="M-10 176 q24 -20 52 -4 t56 0 t56 0 t56 0 t56 0 t60 0 V200 H-10Z" fill="#24527e" ' + K + '/><path d="M10 176 q14 -10 28 -2 M122 174 q14 -10 28 -2 M234 174 q14 -10 28 -2" stroke="#d8eefa" stroke-width="3" fill="none" stroke-linecap="round"/>' + CHUVA(11),
        titulo: T('A chuva'), fala: T('O Senhor fechou a porta da arca. Choveu quarenta dias e quarenta noites, e a arca flutuou sobre as águas.'), ref: 'Gênesis 7:12', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.morros(132, '#8fae7a', '#6f9460') + D.mar(136, '#3a86c0') + ONDAS(148, '#bfe0f5') + '<g class="jg-boia">' + g(150, 120, 1, NOE(1.05, 'aponta')) + '<path d="M124 106 h52 v14 h-52Z" fill="#a87444" ' + K + '/>' + arca(150, 162, .95) + '</g>' + D.pomba(240, 52, 1.25) + OLIVA(240 + 26 * 1.25, 51, 1.5),
        titulo: T('A pomba'), fala: T('Noé soltou uma pomba. Ela voltou com uma folha nova de oliveira no bico: as águas estavam baixando!'), ref: 'Gênesis 8:11', botao: T('Continuar') });
      if (!c.vivo()) return;
      c.final({ estrelas: erros === 0 ? 3 : erros <= 3 ? 2 : 1,
        arte: D.ceu('day') + D.arcoiris(160, 200, 150) + '<path d="M-10 200 L70 110 L120 140 L170 92 L250 150 L330 120 V200Z" fill="#8f9c7a" ' + K + '/><path d="M150 108 L170 92 L190 108 Q170 104 150 108Z" fill="#fff" opacity=".8"/>' +
          arca(170, 112, .38) + D.chao(158, '#8cc56b') +
          /* o altar que Noé fez ao Senhor (8:20) */
          '<g transform="translate(262 172)"><path d="M-24 0 V-12 H-20 V-22 H20 V-12 H24 V0Z" fill="#a39885" ' + K + '/><path d="M-20 -12 H20 M-8 -22 V-12 M8 -12 V0 M-10 -12 V0" stroke="#22303c" stroke-width="1.5"/>' + D.fogo(0, -21, .7) + '<path d="M-2 -48 q-8 -10 0 -20 q8 -10 0 -20" stroke="#e8edf2" stroke-width="5" fill="none" opacity=".8" stroke-linecap="round"/></g>' +
          [[26, 176, 0], [58, 172, 1], [186, 172, 3], [218, 178, 4], [92, 178, 2], [152, 176, 5]].map(([x, y, i], n) => g(x, y, 1, PARENTE(i, 1.05, n % 2 ? 'cima' : 'baixo'))).join('') + g(182, 198, 1, PARENTE(6, 1.1)) + g(122, 198, 1, NOE(1.4, 'cima')) + D.ovelha(38, 196, .9) + D.leao(256, 197, .7) + D.pomba(290, 100, .7),
        titulo: T('Missão cumprida!'), texto: T('A arca parou nos montes de Ararate. Noé saiu com a família e os animais, e Deus pôs o arco-íris no céu como sinal da sua promessa.'),
        verso: T('Porei o meu arco nas nuvens, como sinal da aliança entre mim e a terra.'), ref: 'Gênesis 9:13', deNovo: () => iniciar(el, c) });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
