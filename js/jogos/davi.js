/* Davi e o gigante (1 Samuel 16–17). Grande aventura em etapas:
   1. Cuide do rebanho (motor mundo): junte as ovelhas no aprisco e livre-as do leão e do urso (17:34-35).
   2. Samuel unge Davi (16:13). 3. O desafio no vale de Elá (17:1-11). 4. Cinco pedras lisas do ribeiro (motor cena-busca, 17:40).
   5. A funda: solte a pedra na hora certa (17:49). 6. "Eu vou a você em nome do Senhor" (17:45).
   Golias: uns 2,9 m (seis côvados e um palmo, 17:4), capacete e couraça de escamas de bronze, caneleiras,
   dardo de bronze nas costas, lança como o eixo do tecelão e o escudeiro à frente (17:5-7). */
Jogos.registrar('davi', (() => {
  const D = window.D, E = window.EPOCA, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  /* Davi: jovem, ruivo e de belos olhos (16:12), com bolsa de pastor e cajado */
  const DAVI = (s, a) => D.P(0, 0, { c: '#d9b56a', b: '#8a5a32', h: '#b5562a', k: 1, a: a || 'cajado', s: s || .6 }) +
    '<g transform="scale(' + (s || .6) + ')"><path d="M-12 -30 Q-18 -22 -12 -16 L-4 -18 Z" fill="#a8743c" stroke="#22303c" stroke-width="1.5"/><path d="M-8 -37 L-11 -22" stroke="#7a4a24" stroke-width="1.5"/></g>';
  const URSO = (x, y, s, f) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M-26 0 V-14 Q-26 -30 -6 -30 H8 Q18 -30 18 -18 V0 H10 V-10 H-18 V0Z" fill="#6b4a2c" ' + K + '/>' +
    '<circle cx="20" cy="-24" r="10" fill="#6b4a2c" ' + K + '/><circle cx="15" cy="-33" r="3.5" fill="#6b4a2c" ' + K + ' stroke-width="1.5"/><circle cx="24" cy="-33" r="3.5" fill="#6b4a2c" ' + K + ' stroke-width="1.5"/>' +
    '<ellipse cx="27" cy="-21" rx="4.5" ry="3.5" fill="#a07a52" stroke="#22303c" stroke-width="1.3"/><circle cx="28" cy="-22" r="1.3" fill="#22303c"/><circle cx="20" cy="-26" r="1.4" fill="#22303c"/></g>';
  /* Golias, desenhado com a base em (0, 0), olhando para a esquerda */
  const GOLIAS = (x, y, s, caido) => {
    let g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')' + (caido ? ' rotate(-84 20 0)' : '') + '">';
    g += '<path d="M-6 -118 L-26 -40" stroke="#c9a24a" stroke-width="3.5" stroke-linecap="round"/>';
    g += '<rect x="-14" y="-40" width="11" height="38" rx="3" fill="#d9a47c" ' + K + '/><rect x="3" y="-40" width="11" height="38" rx="3" fill="#d9a47c" ' + K + '/>';
    g += '<rect x="-14.5" y="-30" width="12" height="24" rx="3" fill="#c08a3a" ' + K + ' stroke-width="1.8"/><rect x="2.5" y="-30" width="12" height="24" rx="3" fill="#c08a3a" ' + K + ' stroke-width="1.8"/>';
    g += '<path d="M-18 0 H-2 M2 0 H18" stroke="#5e3b1d" stroke-width="5" stroke-linecap="round"/>';
    g += '<path d="M-20 -54 H20 L23 -36 H-23Z" fill="#7a2f2a" ' + K + '/>';
    g += '<path d="M-22 -90 Q0 -96 22 -90 L21 -52 H-21Z" fill="#b0803a" ' + K + '/>';
    for (let r = 0; r < 6; r++) for (let c2 = 0; c2 < 7; c2++) g += '<path d="M' + (-19 + c2 * 6 + (r % 2) * 3) + ' ' + (-86 + r * 6) + ' q3 4 6 0" fill="none" stroke="#7d5a22" stroke-width="1.1"/>';
    g += '<path d="M-22 -88 Q-36 -74 -34 -50" fill="none" stroke="#22303c" stroke-width="12" stroke-linecap="round"/><path d="M-22 -88 Q-36 -74 -34 -50" fill="none" stroke="#d9a47c" stroke-width="8" stroke-linecap="round"/>';
    g += '<path d="M22 -88 Q34 -72 30 -54" fill="none" stroke="#22303c" stroke-width="12" stroke-linecap="round"/><path d="M22 -88 Q34 -72 30 -54" fill="none" stroke="#d9a47c" stroke-width="8" stroke-linecap="round"/>';
    g += '<path d="M-34 -132 V4" stroke="#6b4423" stroke-width="7" stroke-linecap="round"/><path d="M-34 -150 L-29 -132 H-39Z" fill="#7d8790" ' + K + ' stroke-width="1.8"/><circle cx="-34" cy="-50" r="5" fill="#d9a47c" ' + K + ' stroke-width="1.8"/>';
    g += '<circle cx="0" cy="-100" r="12" fill="#d9a47c" ' + K + '/><path d="M-11 -97 Q-12 -80 0 -78 Q12 -80 11 -97 Q6 -92 0 -93 Q-6 -92 -11 -97Z" fill="#3a2418"/>';
    g += '<circle cx="-5" cy="-101" r="1.6" fill="#22303c"/><circle cx="4" cy="-101" r="1.6" fill="#22303c"/><path d="M-8 -105 l5 1.5 M7 -105 l-5 1.5" stroke="#22303c" stroke-width="1.8" stroke-linecap="round"/>';
    g += '<path d="M-13 -102 Q-13 -118 0 -118 Q13 -118 13 -102Z" fill="#c08a3a" ' + K + '/><path d="M-14 -104 H14" stroke="#8a5f22" stroke-width="2.5"/><path d="M0 -104 V-96" stroke="#8a5f22" stroke-width="2.5"/>';
    return g + '</g>';
  };
  /* o escudeiro de Golias, com o escudo grande (17:7) */
  const ESCUDEIRO = (x, y, s) => g(x, y, s || .72, D.P(0, 0, { c: '#7a2f2a', b: '#5e3b1d', k: 2, d: true }) + '<path d="M-10 -48 Q-11 -61 0 -61 Q11 -61 10 -48Z" fill="#c08a3a" ' + K + ' stroke-width="1.8"/><path d="M0 -61 v-4" stroke="#7a2f2a" stroke-width="5"/>' +
    '<ellipse cx="-13" cy="-19" rx="13" ry="20" fill="#a0702c" ' + K + '/><ellipse cx="-13" cy="-19" rx="8" ry="14" fill="none" stroke="#7d5a22" stroke-width="2"/><circle cx="-13" cy="-19" r="3.4" fill="#e3b23c" stroke="#22303c" stroke-width="1.2"/>');
  /* Samuel, idoso, com o chifre de azeite (16:1, 13) */
  const SAMUEL = (s, a, f) => D.P(0, 0, { c: '#f1ead6', b: '#3a6aa0', k: 1, h: 3, d: '#dcd8d0', u: '#e6d9b8', a: a || 'aponta', s, f });
  const JESSE = (s) => D.P(0, 0, { c: '#7a5a8a', b: '#d9b13b', k: 1, h: 3, d: true, a: 'segura', s });
  const IRMAO = (i, s) => D.P(0, 0, { c: ['#4f7a9a', '#a8683a', '#6b8a5a'][i % 3], b: '#5a3a1c', k: 1 + i % 2, h: i % 2, d: i < 2, s });
  /* soldado de Israel: couro, lança e escudo redondo */
  const SOLDADO = (i, s, f) => g(0, 0, f ? [-s, s] : s, '<path d="M15 6 V-72" stroke="#22303c" stroke-width="5"/><path d="M15 6 V-72" stroke="#8a5a32" stroke-width="2.8"/><path d="M15 -84 l5 13 h-10Z" fill="#9aa4ad" ' + K + ' stroke-width="1.6"/>' + D.P(0, 0, { c: ['#4f7a9a', '#7f6bb0', '#6b8a5a'][i % 3], b: '#5a3a1c', k: 1 + i % 2, d: true, u: i % 2 ? '#c9b48a' : 0, a: 'cajado' }).replace(/<path d="M17 -62[^>]*>/, '') + '<circle cx="-10" cy="-18" r="11" fill="#9c6a3a" ' + K + ' stroke-width="2"/><circle cx="-10" cy="-18" r="3" fill="#c9a24a" stroke="#22303c" stroke-width="1.2"/>');
  /* Saul: era mais alto do que todo o povo (10:23) */
  const SAUL = (s, a, f) => D.P(0, 0, { c: '#7a2f4a', b: '#d9b13b', k: 1, h: 0, d: true, r: 1, a: a || 'baixo', s, f });
  const VALE = (seed) => {
    const r = rnd(seed); let tendas = '';
    for (let i = 0; i < 5; i++) { tendas += D.tenda(18 + i * 16, 86 + (i % 2) * 4, .35, '#c9a46a') + D.tenda(250 + i * 15, 84 + (i % 2) * 4, .35, '#9a6a4a'); }
    let pedras = ''; for (let i = 0; i < 10; i++) pedras += '<circle cx="' + (r() * 320).toFixed(0) + '" cy="' + (150 + r() * 46).toFixed(0) + '" r="' + (1.5 + r() * 2).toFixed(1) + '" fill="#b9ab90"/>';
    return D.ceu('day') + '<path d="M0 60 Q40 50 110 92 L0 100Z" fill="#a9c27c" ' + K + '/><path d="M320 58 Q280 48 210 92 L320 100Z" fill="#b6b27a" ' + K + '/>' + tendas +
      '<path d="M0 100 Q160 84 320 100 V200 H0Z" fill="#c9c48a"/><path d="M0 128 Q90 120 160 132 T320 126" stroke="#6fa8d8" stroke-width="6" fill="none"/>' + pedras;
  };
  let atual = null, laco = 0;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const BELEM = D.ceu('day') + D.nuvem(150, 30, .8) + D.nuvem(256, 40, .7) + D.morros(108, '#a9d692', '#86bb6c') + E.vila(10, 104, .95) + D.arvore(296, 146, .9, '#6d7f2e') + D.chao(142, '#9fcf7a');
    (async () => {
      await Painel.conversa(el, { arte: BELEM + D.ovelha(196, 164, .95) + D.ovelha(270, 170, 1, true) + D.ovelha(228, 188, 1.25) + D.ovelha(60, 182, 1.15) + g(140, 196, 1, DAVI(1.5)),
        titulo: T('Davi e o gigante'), quem: T('Jessé'), fala: T('Davi, o mais novo dos meus filhos, está cuidando das ovelhas.'), ref: '1 Samuel 16:11', botao: T('Cuidar do rebanho') });
      if (!c.vivo()) return;
      await rebanho();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: BELEM + g(34, 176, 1, IRMAO(0, 1.15)) + g(68, 172, 1, IRMAO(1, 1.12)) + g(280, 178, 1, IRMAO(2, 1.12)) + g(246, 184, 1, JESSE(1.25)) + E.ajoelhado(186, 195, 1.45, '#d9b56a', D.P(0, 0, { c: '#d9b56a', b: '#8a5a32', h: '#b5562a', k: 1, a: 'ora' })) + g(130, 196, 1, SAMUEL(1.5)) +
          '<path d="M150 118 Q168 104 184 116 L178 124 Q168 114 156 126Z" fill="#efe0ba" ' + K + '/><ellipse cx="181" cy="120" rx="3" ry="5" transform="rotate(-50 181 120)" fill="#7a5a2a" stroke="#22303c" stroke-width="1.4"/><path d="M183 122 q4 6 2 12" stroke="#f2c94c" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M178 140 q8 -8 15 0" stroke="#ffe08a" stroke-width="3" fill="none" stroke-linecap="round"/>',
        titulo: T('Samuel unge Davi'), fala: T('Samuel derramou o óleo sobre a cabeça de Davi, e daquele dia em diante o Espírito do Senhor veio sobre ele.'), ref: '1 Samuel 16:13', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VALE(3) + g(28, 178, 1, SOLDADO(0, 1.05)) + g(66, 186, 1, SOLDADO(1, 1.12)) + g(104, 180, 1, SOLDADO(2, 1.02)) + ESCUDEIRO(182, 184, 1.02) + GOLIAS(240, 190, 1.08),
        titulo: T('O vale de Elá'), quem: T('Golias'), fala: T('Escolham um homem para lutar comigo!'), ref: '1 Samuel 17:8', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VALE(5) + GOLIAS(278, 128, .42) + E.tenda(48, 158, 1.35, '#8a4a3a') + '<path d="M132 158 V76" stroke="#7a4a24" stroke-width="4"/><path d="M134 78 H164 L156 87 L164 96 H134Z" fill="#d9b13b" ' + K + ' stroke-width="2"/>' + g(28, 190, 1, SOLDADO(1, 1.1)) + g(92, 196, 1, SAUL(1.55, 'segura')) + g(176, 196, 1, DAVI(1.32, 'aponta')),
        titulo: T('Davi não teve medo'), quem: T('Davi'), fala: T('O Senhor, que me livrou do leão e do urso, me livrará das mãos deste filisteu.'), ref: '1 Samuel 17:37', botao: T('Escolher as pedras') });
      if (!c.vivo()) return;
      await pedras();
      if (!c.vivo()) return;
      await funda();
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('davi'); Progresso.lugar('Vale de Elá'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: VALE(9) + D.raios(110, 110, '#fff6c8', .3) + GOLIAS(226, 164, .8, true) + g(34, 176, 1, SOLDADO(0, .95)) + g(66, 172, 1, SOLDADO(2, .9)) + g(118, 194, 1, DAVI(1.35, 'cima')),
        titulo: T('Deus deu a vitória!'), texto: T('Davi venceu Golias com uma funda e uma pedra, confiando em Deus. A batalha é do Senhor!'),
        verso: T('Você vem contra mim com espada, lança e dardo, mas eu vou contra você em nome do Senhor dos Exércitos.'), ref: '1 Samuel 17:45', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- 1. o rebanho ---------- */
    function rebanho() {
      return new Promise((pronto) => {
        const W = 900, H = 560, AP = { x: 450, y: 290, r: 52 }, LAGO = { x: 740, y: 440, rx: 70, ry: 38 };
        const r = rnd(5);
        let chao = '';
        for (let i = 0; i < 130; i++) { const x = r() * W, y = 70 + r() * (H - 70); chao += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' l-2 -5 M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' l1 -6 M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' l3 -4" stroke="#86b862" stroke-width="1.3" stroke-linecap="round"/>'; }
        for (let i = 0; i < 16; i++) chao += '<circle cx="' + (r() * W).toFixed(0) + '" cy="' + (80 + r() * (H - 90)).toFixed(0) + '" r="2" fill="' + ['#fff6a8', '#f6b6c8', '#ffffff', '#c9b6f2'][i % 4] + '"/>';
        let muro = '';
        for (let a = 0; a < 360; a += 11) { if (a > 62 && a < 118) continue; const rad = a * Math.PI / 180; muro += '<ellipse cx="' + (AP.x + Math.cos(rad) * AP.r).toFixed(1) + '" cy="' + (AP.y + Math.sin(rad) * AP.r * .8).toFixed(1) + '" rx="7" ry="5.5" fill="' + (a % 22 ? '#b7ab98' : '#a39885') + '" stroke="#22303c" stroke-width="1.5"/>'; }
        let arvores = '';
        [[80, 120], [200, 210], [620, 150], [830, 260], [120, 470], [330, 520], [560, 500], [860, 130], [700, 300]].forEach(([x, y], i) => { arvores += i % 2 ? D.arvore(x, y, .75, '#6d7f2e') : D.arbusto(x, y, .9); });
        [[260, 400], [600, 380], [160, 300], [780, 520]].forEach(([x, y]) => { arvores += D.pedra(x, y, 10, '#b7ab98'); });
        const fundo = '<rect width="' + W + '" height="' + H + '" fill="#a9cf7f"/>' + chao +
          '<path d="M0 0 H900 V60 Q800 40 700 66 Q600 86 520 58 Q420 34 330 62 Q200 92 100 60 Q50 46 0 62Z" fill="#86bb6c" stroke="#22303c" stroke-width="1.5"/>' +
          D.casa(40, 46, 30, 22, '#d9c08a') + D.casa(74, 40, 24, 26, '#e7d2a0') + D.casa(104, 48, 34, 20, '#d9c08a') +
          '<ellipse cx="' + LAGO.x + '" cy="' + LAGO.y + '" rx="' + LAGO.rx + '" ry="' + LAGO.ry + '" fill="#5bb4e8" ' + K + '/><path d="M' + (LAGO.x - 30) + ' ' + (LAGO.y - 4) + ' q10 -4 20 0" stroke="#fff" stroke-width="1.5" fill="none" opacity=".7"/>' +
          '<ellipse cx="' + AP.x + '" cy="' + AP.y + '" rx="' + (AP.r - 6) + '" ry="' + ((AP.r - 6) * .8) + '" fill="#c9b98a" opacity=".55"/>' + muro + arvores;
        const LUGAR = [[180, 140], [760, 160], [820, 360], [140, 380], [520, 470], [300, 180], [620, 260], [420, 500]];
        const n = nv === 0 ? 5 : 8, lugares = LUGAR.slice(0, n);
        const feras = nv === 0 ? [] : nv === 1 ? [[3, 'leao']] : [[3, 'leao'], [4, 'urso']];
        const perigo = {}; feras.forEach(([i, f]) => { perigo[i] = f; });
        const objs = [];
        lugares.forEach(([x, y], i) => {
          if (perigo[i]) objs.push({ id: 'f' + i, x, y, raio: 34, svg: D.ovelha(10, 0, .55) + (perigo[i] === 'leao' ? D.leao(-22, 2, .42) : URSO(-22, 2, .42)) });
          else objs.push({ id: 'o' + i, x, y, raio: 26, svg: D.ovelha(0, 0, .6, i % 2 === 0) });
        });
        objs.push({ id: 'porta', x: AP.x, y: AP.y + AP.r * .8 + 8, raio: 24, svg: '' });
        let juntas = 0, fim = false;
        const hud = document.createElement('div'); hud.className = 'contador mu-hud';
        const atualizar = () => { hud.innerHTML = '<span>🐑 ' + c.esc(T('Ovelhas')) + ' <b>' + juntas + '/' + n + '</b></span>'; };
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Junte as ovelhas no aprisco de pedra. Se aparecer uma fera, corra para livrar a ovelha!')) + ' ' + c.biblia('1 Samuel 17:34') + '</p>';
        el.appendChild(hud); atualizar();
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const vivos = {}; objs.forEach((o) => { vivos[o.id] = 1; });
        const naoPega = () => objs.filter((o) => o.id !== 'porta' && vivos[o.id]);
        const muroBloq = (x, y) => {
          const dx = (x - AP.x) / AP.r, dy = (y - AP.y) / (AP.r * .8), d = Math.hypot(dx, dy);
          if (d < .82 || d > 1.18) return false;
          const a = Math.atan2(dy, dx) * 180 / Math.PI; return !(a > 62 && a < 118);
        };
        atual = Mundo.criar(caixa, {
          largura: W, altura: H, fundo, rotulo: T('Os campos de Belém'),
          jogador: { x: AP.x, y: AP.y + 90, svg: DAVI() },
          objetos: objs,
          bloqueado: (x, y) => ((x - LAGO.x) / LAGO.rx) ** 2 + ((y - LAGO.y) / LAGO.ry) ** 2 < 1 || muroBloq(x, y),
          alvo: () => { const f = naoPega(); const j = atual ? atual.jogador : { x: 0, y: 0 }; if (!f.length) return { x: AP.x, y: AP.y + AP.r }; return f.reduce((a, b) => Math.hypot(a.x - j.x, a.y - j.y) < Math.hypot(b.x - j.x, b.y - j.y) ? a : b); },
          perto: (ob) => {
            if (fim) return;
            if (ob.id === 'porta') {
              const f = naoPega().length;
              if (f) { atual.painel((cx) => Painel.conversa(cx, { quem: T('Davi'), fala: T('Ainda faltam {n} ovelhas.', { n: f }), botao: T('Ok') })); return; }
              fim = true; atual.entrar(AP.x, AP.y).then(() => setTimeout(() => { atual.parar(); pronto(); }, 400)); return;
            }
            if (ob.id[0] === 'f') {
              const leao = ob.svg.indexOf('#e8a64a') >= 0;
              c.som('erro');
              atual.painel((cx) => Painel.conversa(cx, { arte: D.ceu('day') + D.morros(116, '#a9d692', '#86bb6c') + D.pedra(290, 150, 16, '#a39885') + D.chao(148, '#9fcf7a') + D.arbusto(30, 156, 1.1) + (leao ? D.leao(232, 190, 1.55, true) : URSO(232, 190, 1.7, true)) + g(122, 195, 1, DAVI(1.5, 'aponta')) + D.ovelha(56, 194, 1.2, true),
                quem: T('Davi'), fala: leao ? T('Um leão pegou uma ovelha! Davi correu atrás dele e livrou a ovelha da boca do leão.') : T('Um urso pegou uma ovelha! Davi correu atrás dele e livrou a ovelha.'), ref: '1 Samuel 17:35', botao: T('Continuar') }))
                .then(() => { vivos[ob.id] = 0; atual.tirar(ob.id); juntas++; atualizar(); c.som('pessoa'); atual.seguir(D.ovelha(0, 0, .55)); });
              return;
            }
            vivos[ob.id] = 0; atual.tirar(ob.id); juntas++; atualizar(); c.som('pessoa'); atual.seguir(D.ovelha(0, 0, .55));
            if (!naoPega().length) atual.painel((cx) => Painel.conversa(cx, { quem: T('Davi'), fala: T('Todas aqui! Agora leve o rebanho para a entrada do aprisco.'), botao: T('Ok') }));
          }
        });
      });
    }

    /* ---------- 4. as cinco pedras lisas ---------- */
    function pedras() {
      return new Promise((pronto) => {
        const r = rnd(11);
        let brutas = '';
        for (let i = 0; i < 34; i++) {
          const x = 10 + r() * 300, y = 92 + r() * 100, s = 5 + r() * 6;
          const pts = [...Array(6)].map((_, k) => { const a = k * Math.PI / 3 + r() * .5, rr = s * (.7 + r() * .5); return (x + Math.cos(a) * rr).toFixed(1) + ',' + (y + Math.sin(a) * rr * .7).toFixed(1); }).join(' ');
          brutas += '<polygon points="' + pts + '" fill="' + ['#a39885', '#b7ab98', '#8f8676'][i % 3] + '" stroke="#22303c" stroke-width="1.5"/>';
        }
        const lisa = (x, y, s) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (7 * s) + '" ry="' + (5 * s) + '" fill="#c4bcad" stroke="#22303c" stroke-width="1.5"/><ellipse cx="' + (x - 2 * s) + '" cy="' + (y - 1.8 * s) + '" rx="' + (2.6 * s) + '" ry="' + (1.4 * s) + '" fill="#fff" opacity=".45"/>';
        const sz = nv === 0 ? 1.35 : nv === 1 ? 1.1 : .95;
        const POS = [[48, 120], [118, 170], [182, 112], [236, 180], [290, 132]];
        const cena = D.ceu('day') + '<path d="M0 0 H320 V86 H0Z" fill="#a9cf7f"/><path d="M0 70 Q160 60 320 72 V90 H0Z" fill="#86bb6c"/>' +
          '<path d="M0 86 H320 V200 H0Z" fill="#7cb8de"/><path d="M0 92 Q80 86 160 94 T320 90 M0 150 Q80 144 160 152 T320 148" stroke="#b8def5" stroke-width="2" fill="none"/>' + brutas;
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Davi escolheu cinco pedras lisas no ribeiro e as pôs na bolsa de pastor.')) + ' ' + c.biblia('1 Samuel 17:40') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, {
          titulo: T('O ribeiro do vale de Elá'), cena, ajuda: nv === 0 ? 8 : 18,
          alvos: POS.map(([x, y]) => ({ x, y, r: 10 * sz, svg: lisa(x, y, sz), nome: T('pedra lisa') })),
          frente: '<path d="M0 132 Q40 128 80 134" stroke="#b8def5" stroke-width="2" fill="none" opacity=".8"/>',
          dica: T('Toque nas 5 pedras lisas e redondas (as outras têm pontas).'),
          aoFim: (e) => { erros += Math.min(3, e.erros) + e.ajudas; setTimeout(pronto, 500); }
        });
      });
    }

    /* ---------- 5. a funda ---------- */
    function funda() {
      return new Promise((pronto) => {
        const ZONA = [70, 46, 32][nv], VEL = [190, 280, 360][nv], CENTRO = -40;
        el.innerHTML = '<div class="dv-funda"><p class="jg-sub">' + c.esc(T('Davi girou a funda. Solte a pedra quando ela passar pela faixa dourada!')) + ' ' + c.biblia('1 Samuel 17:49') + '</p>' +
          '<div class="ar-palco"><svg class="ar-svg dv-svg" viewBox="0 0 320 200" role="img" aria-label="' + c.esc(T('O vale de Elá')) + '">' + VALE(7) + ESCUDEIRO(214, 172) + '<g class="dv-gol">' + GOLIAS(258, 180, .82) + '</g>' +
          '<g transform="translate(78 178)">' + DAVI(.75, 'cima') + '</g>' +
          '<path class="dv-zona" fill="none" stroke="#ffc83a" stroke-width="7" stroke-linecap="round" opacity=".85"/>' +
          '<line class="dv-tira" stroke="#6b4423" stroke-width="2"/><circle class="dv-pedra" r="3.6" fill="#d6d0c4" stroke="#22303c" stroke-width="1.3"/></svg></div>' +
          '<div class="jg-acoes"><button class="btn dv-soltar" type="button">' + c.esc(T('Soltar a pedra')) + '</button></div>' +
          '<p class="ar-dica">' + c.esc(T('Toque no botão, no desenho ou aperte espaço.')) + '</p></div>';
        const svg = el.querySelector('.dv-svg'), zona = el.querySelector('.dv-zona'), tira = el.querySelector('.dv-tira'), pedra = el.querySelector('.dv-pedra');
        const CX = 92, CY = 110, R = 20;
        const p = (a) => [CX + Math.cos(a * Math.PI / 180) * R, CY + Math.sin(a * Math.PI / 180) * R];
        const [z1x, z1y] = p(CENTRO - ZONA / 2), [z2x, z2y] = p(CENTRO + ZONA / 2);
        zona.setAttribute('d', 'M' + z1x.toFixed(1) + ' ' + z1y.toFixed(1) + ' A' + R + ' ' + R + ' 0 0 1 ' + z2x.toFixed(1) + ' ' + z2y.toFixed(1));
        let ang = 90, ultimo = 0, voando = false, vivo = true;
        const mao = [89, 137];
        function passo(t) {
          if (!vivo) return;
          const dt = Math.min(.05, (t - (ultimo || t)) / 1000); ultimo = t;
          if (!voando && !el.closest('section').hidden) {
            ang = (ang + VEL * dt) % 360;
            const [x, y] = p(ang);
            pedra.setAttribute('cx', x.toFixed(1)); pedra.setAttribute('cy', y.toFixed(1));
            tira.setAttribute('x1', mao[0]); tira.setAttribute('y1', mao[1]); tira.setAttribute('x2', x.toFixed(1)); tira.setAttribute('y2', y.toFixed(1));
          }
          laco = requestAnimationFrame(passo);
        }
        laco = requestAnimationFrame(passo);
        function voar(acertou) {
          voando = true;
          const [x0, y0] = p(ang), alvo = acertou ? [258 - 2, 180 - 100 * .82] : [250 + Math.random() * 60, 10 + Math.random() * 30];
          const t0 = performance.now(), dur = 520;
          tira.setAttribute('x2', mao[0]); tira.setAttribute('y2', mao[1] - 10);
          (function anda(t) {
            if (!vivo) return;
            const k = Math.min(1, (t - t0) / dur), x = x0 + (alvo[0] - x0) * k, y = y0 + (alvo[1] - y0) * k - Math.sin(k * Math.PI) * 26;
            pedra.setAttribute('cx', x.toFixed(1)); pedra.setAttribute('cy', y.toFixed(1));
            if (k < 1) { requestAnimationFrame(anda); return; }
            if (acertou) {
              c.som('acerto');
              el.querySelector('.dv-gol').innerHTML = GOLIAS(258, 164, .82, true);
              setTimeout(() => { vivo = false; cancelAnimationFrame(laco); removeEventListener('keydown', tecla); pronto(); }, 1100);
            } else {
              c.som('erro'); erros++;
              setTimeout(() => { voando = false; }, 350);
            }
          })(t0);
        }
        function soltar() {
          if (voando) return;
          const dif = ((ang - CENTRO + 540) % 360) - 180;
          voar(Math.abs(dif) <= ZONA / 2);
        }
        const tecla = (e) => { if ((e.key === ' ' || e.key === 'Enter') && !el.closest('section').hidden && el.querySelector('.dv-soltar')) { e.preventDefault(); soltar(); } };
        addEventListener('keydown', tecla);
        el.querySelector('.dv-soltar').addEventListener('click', soltar);
        svg.addEventListener('pointerdown', (e) => { e.preventDefault(); soltar(); });
        atual = { parar() { vivo = false; cancelAnimationFrame(laco); removeEventListener('keydown', tecla); } };
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); cancelAnimationFrame(laco); } };
})());
