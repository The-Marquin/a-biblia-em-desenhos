/* Raabe e os espias (Josué 2; 6:22-25; Hebreus 11:31; Mateus 1:5). Aventura em etapas:
   1. Dois espias saem de Sitim (2:1). 2. A casa na muralha (2:15). 3. Debaixo dos talos de linho (2:6), com Painel.tocar.
   4. Os guardas do rei (2:3, 7). 5. O que Raabe ouviu (2:9-10). 6. A fé de Raabe (2:11), com Painel.montar.
   7. Pela corda (2:15), com Painel.tocar. 8. O cordão vermelho (2:18). 9. Três dias nos montes (2:16, 22-24).
   10. A família reunida (2:18; 6:23), com Painel.tocar. 11. A promessa cumprida (6:22-25). 12. Para pensar. 13. Quem foi quem.
   Época: Jericó tinha casas encostadas na muralha de tijolo de barro. O linho era colhido na primavera, pouco antes da
   cevada, e os talos compridos secavam nos terraços, antes de virar fio e tecido.
   Cuidado com as crianças: não se fala do trabalho de Raabe, e a mentira aos guardas não é apresentada como exemplo. */
Jogos.registrar('raabe', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const RAABE = (s, a, f) => R.veste(D.P(0, 0, { c: '#b5562a', m: 1, v: '#e9d8b4', k: 1, h: 1, a: a || 'baixo', s, f }), R.barra('#7a2f1a', '#f2cf5b'));
  const JOSUE = (s, a, f) => R.veste(D.P(0, 0, { c: '#6a7a5a', b: '#7a3a24', k: 1, h: 1, d: true, u: '#d9c8a0', a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#8a3a2a', '#f2cf5b'));
  const ESPIA = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#8a7a5a', '#5f7a86'][i], b: '#5a3a24', u: ['#6f6248', '#e0d0a8'][i], d: true, k: 2 - i, h: 1, a: a || 'baixo', s, f }), R.LISTRAS + R.barra(['#5a4a30', '#3a525c'][i], '#e8dcc0'));
  const PARENTE = (i, s, a, f) => R.veste(D.P(0, 0, [{ c: '#8a6a4a', b: '#4f3a22', h: 3, d: true, k: 1 }, { c: '#7a86a0', m: 1, v: '#f1e6cf', h: 3, k: 1 }, { c: '#5f8f6a', b: '#4f3a22', h: 1, d: true, k: 1 }, { c: '#c57b8f', m: 1, v: '#e9d8b4', h: 0, k: 1 }, { c: '#d9a441', b: '#7a4a24', h: 1, k: 1 }].map((o) => Object.assign(o, { a: a || 'baixo', s: s * (o.c === '#d9a441' ? .74 : 1), f }))[i]), R.barra(['#5a4028', '#4a546e', '#3a5f45', '#8a4a5e', '#8f6418'][i], '#f0dfae'));
  /* guarda cananeu: capacete de couro, lança e escudo */
  const GUARDA = (s, f) => R.veste(D.P(0, 0, { c: '#7a3f3a', b: '#d9a441', k: 1, h: 1, d: true, a: 'segura', s, f }), R.barra('#4a2420', '#e0b860') + '<path d="M-10.800 -49 Q-10 -62 0 -62 Q10 -62 10.800 -49 Q0 -54 -10.800 -49Z" fill="#8a5a32" ' + F + '/><path d="M12 -76 V0" stroke="#22303c" stroke-width="4.400"/><path d="M12 -76 V0" stroke="#a8703c" stroke-width="2.200"/><path d="M12 -88 l3.800 12 h-7.600Z" fill="#d99a4e" ' + F + '/><path d="M-17 -33 H-2 V-14 Q-9.500 -7 -17 -14Z" fill="#a8703c" ' + F + '/><circle cx="-9.500" cy="-22" r="3" fill="#e0b860" ' + F + '/>');
  const TOCHA = (x, y, s) => g(x, y, s, '<path d="M0 0 V-26" stroke="#22303c" stroke-width="5.500" stroke-linecap="round"/><path d="M0 0 V-26" stroke="#8a5a32" stroke-width="3" stroke-linecap="round"/><g opacity=".3"><circle class="an-pulsa" cy="-34" r="18" fill="#ffe08a"/></g>' + D.fogo(0, -25, .48));
  /* feixe comprido de talos de linho, com as cápsulas das sementes numa ponta */
  const LINHO = (x, y, s) => g(x, y, s, '<path d="M-33 6 Q-36 -1 -33 -8 H20 Q26 -1 20 7Z" fill="#cdb45e" ' + F + '/><path d="M-32 -4.500 H22 M-33 -1 H24 M-32 2.500 H22" stroke="#9c8234" stroke-width="1.300"/><path d="M20 -7 L31 -11 M22 -3 L35 -5 M23 0 H36 M22 4 L34 6 M19 7 L29 11" stroke="#9c8234" stroke-width="1.500"/>' + [[32, -11], [36, -5], [37, 0], [35, 6], [30, 11]].map((p) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.600" fill="#a8703c" stroke="#22303c" stroke-width="1"/>').join('') + '<path d="M-18 -8.500 V6.500 M8 -8.500 V7" stroke="#7a4a24" stroke-width="2.600"/>');
  const PEDRAS = '<path d="M-4 200 V170 H326 V200Z" fill="#b5a78a" ' + K + '/><path d="M-4 184 H326 M30 170 v14 M80 170 v14 M130 170 v14 M185 170 v14 M240 170 v14 M290 170 v14 M54 184 v16 M106 184 v16 M158 184 v16 M212 184 v16 M266 184 v16" stroke="#8c7f64" stroke-width="1.600"/>';
  /* a casa vista de fora da cidade, na muralha; dentro = quem aparece na janela */
  let nj = 0;
  const JANELA = (x, y, w, h, dentro) => { const id = 'ra-j' + (++nj); return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#3e2c1e" ' + K + '/><clipPath id="' + id + '"><rect x="' + x + '" y="' + (y - 8) + '" width="' + w + '" height="' + (h + 7) + '"/></clipPath><g clip-path="url(#' + id + ')">' + (dentro || '') + '</g><path d="M' + (x - 4) + ' ' + (y + h) + ' h' + (w + 8) + '" stroke="#22303c" stroke-width="7"/><path d="M' + (x - 4) + ' ' + (y + h) + ' h' + (w + 8) + '" stroke="#8a5a32" stroke-width="4"/>'; };
  const DE_FORA = (dentro, frente) => {
    let talos = '';
    for (let i = 0; i < 15; i++) talos += '<path d="M' + (108 + i * 8) + ' 46 q' + (i % 3 - 1) * 3 + ' -12 ' + (i % 2 ? 4 : -2) + ' -' + (15 + i % 4 * 3) + '" stroke="#b89a4a" stroke-width="3" fill="none"/>';
    return R.muro(-4, 186, 330, 86, '#d8b478', true) + PEDRAS + talos + '<rect x="104" y="52" width="124" height="118" fill="#e2c48c" ' + K + '/><path d="M96 46 H236 V56 H96Z" fill="#c9a66a" ' + K + '/><path d="M110 80 q8 3 16 0 M202 74 q8 3 16 0 M114 140 q8 3 16 0 M198 150 q8 3 16 0" stroke="#b8965c" stroke-width="1.800" fill="none"/>' + JANELA(140, 76, 50, 46, dentro) + (frente || '');
  };
  const CORDAO = '<path d="M150 122 H180" stroke="#d62f2f" stroke-width="4.500"/><g class="an-vento"><path d="M165 122 Q158 142 167 158 Q172 168 163 180" stroke="#22303c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M165 122 Q158 142 167 158 Q172 168 163 180" stroke="#d62f2f" stroke-width="4.500" fill="none" stroke-linecap="round"/></g>';
  /* o terraço de perto, com a cidade e os montes ao fundo */
  const TERRACO = (ceu) => D.ceu(ceu) + (ceu === 'night' ? D.lua(276, 30, 12) + D.estrelas(12) : '') + E.montanhas(80, ceu === 'night' ? '#4a4a6a' : '#b98a6a') + E.casa(6, 92, 40, 30, '#d9bd88') + E.casa(56, 92, 30, 22, '#e6cd9c') + E.casa(216, 92, 36, 26, '#d3b47c') + E.casa(262, 92, 44, 34, '#e0c590') + D.palmeira(110, 92, .62) + D.palmeira(196, 92, .5) +
    '<path d="M0 92 H320 V112 H0Z" fill="#c9a66a" ' + K + '/><path d="M0 99 H320 M24 92 v7 M66 99 v13 M112 92 v7 M158 99 v13 M204 92 v7 M250 99 v13 M296 92 v7" stroke="#a5834a" stroke-width="1.400"/><rect y="112" width="320" height="88" fill="#e2c890"/><path d="M20 126 q14 3 28 0 M232 122 q12 3 24 0 M120 192 q16 3 32 0 M16 176 q10 3 20 0 M282 184 q12 3 24 0" stroke="#c2a263" stroke-width="1.800" fill="none"/>';
  const NOITE = (s) => '<g>' + s + '<rect width="320" height="200" fill="#1d2550" opacity=".22"/></g>';
  /* a rua, dentro da cidade: a casa com porta, janelas e terraço */
  const RUA = (ceu, dentro) => { dentro = dentro || []; const no = (i) => dentro.includes(i);
    let talos = ''; for (let i = 0; i < 12; i++) talos += '<path d="M' + (94 + i * 8) + ' 70 q' + (i % 3 - 1) * 2 + ' -7 ' + (i % 2 ? 3 : -2) + ' -' + (9 + i % 4 * 2) + '" stroke="#b89a4a" stroke-width="2.600" fill="none"/>';
    return D.ceu(ceu) + (ceu === 'night' ? D.lua(40, 28, 11) + D.estrelas(10) : D.nuvem(48, 28, .7)) + R.muro(-4, 158, 330, 72, '#d8b478', true) + E.casa(-14, 162, 52, 48, '#d9bd88', '#5a86ad') + E.casa(214, 162, 46, 44, '#e0c590') + E.casa(270, 162, 60, 56, '#d3b47c', '#7a8f4a') + '<rect y="160" width="320" height="40" fill="#d2b57c"/><path d="M0 160 H320" ' + K + '/><path d="M20 176 q14 3 28 0 M232 172 q14 3 28 0 M196 192 q12 3 24 0" stroke="#b3935a" stroke-width="1.800" fill="none"/>' +
      (no(0) || no(1) ? '' : talos) + (no(0) ? g(116, 84, 1, PARENTE(0, .82, 'cima')) : '') + (no(1) ? g(166, 84, 1, PARENTE(1, .82, 'abertos')) : '') + '<rect x="88" y="76" width="106" height="92" fill="#e9cf9a" ' + K + '/><path d="M82 70 H200 V80 H82Z" fill="#c9a66a" ' + K + '/>' + [98, 122, 146, 170, 186].map((x) => '<circle cx="' + x + '" cy="85" r="2" fill="#7a4a24" stroke="#22303c" stroke-width="1"/>').join('') + '<path d="M94 146 q7 3 14 0 M176 152 q6 3 12 0 M132 96 q8 3 16 0" stroke="#b8965c" stroke-width="1.600" fill="none"/>' +
      JANELA(95, 98, 26, 24, no(2) ? g(108, 146, 1, PARENTE(2, .86)) : '') + JANELA(161, 98, 26, 24, no(3) ? g(174, 146, 1, PARENTE(3, .86)) : '') + '<path d="M124 168 V132 Q124 118 141 118 Q158 118 158 132 V168Z" fill="' + (ceu === 'night' ? '#e8a94a' : '#4e3423') + '" ' + K + '/>'; };
  /* fora da cidade: a muralha alta de um lado e o campo do outro; a corda desce da janela */
  const CORDA = (n, total, fim) => { const y = 92 + n * 100 / total;
    return D.ceu('night') + D.lua(284, 28, 12) + D.estrelas(12) + E.montanhas(128, '#4a4a6a') + '<rect y="146" width="320" height="54" fill="#8f8a5a"/><path d="M0 146 H320" ' + K + '/>' + D.palmeira(290, 152, .8) + D.arbusto(246, 158, .7, '#5f7a4a') + R.muro(-4, 178, 176, 150, '#c9a56a', true) + '<path d="M-4 200 V164 H176 L182 200Z" fill="#a5987c" ' + K + '/><path d="M-4 182 H178 M30 164 v18 M76 164 v18 M124 164 v18 M54 182 v18 M100 182 v18 M148 182 v18" stroke="#7d7158" stroke-width="1.600"/>' + JANELA(82, 38, 42, 40, g(103, 104, 1, RAABE(1.05, 'segura'))) +
      '<path d="M103 74 V194" stroke="#22303c" stroke-width="5"/><path d="M103 74 V194" stroke="#d9b878" stroke-width="2.800" stroke-dasharray="4 1.500"/>' + g(210, 192, 1, ESPIA(0, 1.25, n >= total ? 'baixo' : 'cima', true)) + (n >= total ? g(146, 194, 1, ESPIA(1, 1.25, 'cima')) : g(103, y + 36, 1, ESPIA(1, 1.0, 'ora'))) + (fim || ''); };
  const CAVERNA = D.ceu('dusk') + E.montanhas(112, '#a87a5c') + '<path d="M-4 200 V92 Q30 54 84 62 Q120 40 172 58 Q230 44 262 82 Q300 92 326 130 V200Z" fill="#b98f66" ' + K + '/><path d="M20 96 Q44 78 70 80 M206 72 Q232 74 246 94 M280 118 L300 140 M30 140 L20 164" stroke="#94694a" stroke-width="2.200" fill="none"/><path d="M58 190 Q58 92 150 90 Q240 92 246 190Z" fill="#3f2c22" ' + K + '/><path d="M0 184 Q80 176 160 186 T320 182 V200 H0Z" fill="#cda878" ' + K + '/>' + D.arbusto(284, 186, .9, '#7f8f4c') + D.pedra(36, 190, 8);
  const CAMPO = D.ceu('day') + D.sol(280, 30, 13) + D.nuvem(60, 34, .8) + D.morros(110, '#c9b98a', '#b3a06e') + D.chao(140, '#d9c08a') + [[34, 150, .8], [100, 146, .7], [236, 146, .72], [292, 151, .8]].map((p, i) => E.tenda(p[0], p[1], p[2], ['#5e4434', '#7a5a42', '#4e3a30'][i % 3])).join('');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMPO + g(96, 196, 1, JOSUE(1.75, 'aponta')) + g(184, 196, 1, ESPIA(0, 1.6, 'baixo', true)) + g(240, 195, 1, ESPIA(1, 1.6, 'segura', true)),
        titulo: T('Raabe e os espias'), quem: T('Josué'), fala: T('Vão em segredo, conheçam a terra e a cidade de Jericó.'), ref: 'Josué 2:1', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('dusk') + E.montanhas(96, '#a87a6a') + D.chao(130, '#c9ad74') + R.jerico(134) + g(92, 197, 1, ESPIA(0, 1.25, 'aponta')) + g(134, 198, 1, ESPIA(1, 1.25)),
        sub: T('A cidade das palmeiras'), pergunta: T('Em Jericó, os dois espias ficaram na casa de uma mulher chamada Raabe. Onde ficava a casa dela?'),
        opcoes: [T('Na muralha da cidade'), T('No meio do rio'), T('Numa ilha')], certa: 0, ref: 'Josué 2:15',
        explica: T('A casa ficava encostada na muralha, com uma janela virada para fora. Guarde bem esse detalhe: a janela vai ser importante!') });
      if (!c.vivo()) return;
      const NL = [3, 4, 5][nv], LG = [1.5, 1.3, 1.2][nv], LUGAR = [[82, 128], [200, 134], [140, 130], [110, 118], [222, 124]];
      await Painel.tocar(el, { sub: T('No terraço'), ref: 'Josué 2:6', titulo: T('Esconda os espias no linho'), total: NL,
        texto: T('Raabe levou os dois para o terraço, onde os talos de linho estavam secando. Toque em cada feixe para cobrir os espias.'),
        fim: { titulo: T('Ninguém os vê!'), texto: T('O linho é uma planta de talos compridos. Depois de secos, eles viravam fio, tecido e até corda.') },
        desenho: (n, feitos) => ({ fundo: NOITE(TERRACO('dusk')) + (n >= NL ? '' : '<ellipse cx="160" cy="186" rx="150" ry="12" fill="#000" opacity=".08"/>') + R.dorme(92, 138, 1.1, { cor: '#8a7a5a', pele: '#a8703f', cab: '#6f6248', barba: '#3a2a1c', lista: '#e8dcc0' }) + R.dorme(206, 146, 1.1, { cor: '#5f7a86', pele: '#d99a6c', cab: '#e0d0a8', barba: '#4a3320', lista: '#e8dcc0' }) +
            feitos.map((i, k) => LINHO(LUGAR[k][0] + 8, LUGAR[k][1], LG)).join('') + (n >= NL ? LINHO(96, 126, 1.4) + LINHO(214, 132, 1.4) + LINHO(154, 142, 1.4) : ''), frente: g(296, 166, 1, RAABE(1.35, n >= NL ? 'ora' : 'aponta', true)),
          alvos: Array.from({ length: NL }, (_, i) => { const x = 160 + (i - (NL - 1) / 2) * 63; return { i, nome: T('Feixe de linho {n}', { n: i + 1 }), area: [x - 30, 152, 60, 48], svg: '<ellipse class="an-pulsa" cx="' + x + '" cy="184" rx="29" ry="13" fill="#ffd54a" opacity=".6"/>' + LINHO(x - 1, 184, .78) }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: NOITE(RUA('night')) + g(141, 190, 1, RAABE(1.45, 'abertos')) + g(218, 196, 1, GUARDA(1.45, true)) + g(272, 195, 1, GUARDA(1.4, true)) + TOCHA(186, 176, 1),
        sub: T('Batidas na porta'), pergunta: T('O rei de Jericó soube que havia visitantes e mandou os guardas à casa de Raabe. O que os guardas fizeram depois?'),
        opcoes: [T('Foram procurar os espias longe, no caminho do rio Jordão'), T('Dormiram na casa'), T('Acharam os espias no terraço')], certa: 0, ref: 'Josué 2:7',
        explica: T('Os guardas correram para longe, e o portão da cidade foi fechado. Os espias ficaram em silêncio, bem escondidos no terraço.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: NOITE(TERRACO('night')) + LINHO(64, 186, 1.1) + LINHO(268, 190, 1.1) + E.sentado(206, 184, 1.4, '#8a7a5a', ESPIA(0, 1, 'segura'), true) + E.sentado(264, 176, 1.4, '#5f7a86', ESPIA(1, 1, 'segura'), true) + g(110, 188, 1, RAABE(1.7, 'abertos')) + R.lampada(152, 186, .9),
        sub: T('Uma conversa à noite'), titulo: T('O que Raabe tinha ouvido'), quem: T('Raabe'), fala: T('Eu sei que o Senhor deu esta terra a vocês. Nós ouvimos como ele secou as águas do mar Vermelho quando vocês saíram do Egito.'), ref: 'Josué 2:9-10' });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: NOITE(TERRACO('night')) + E.luz(150, .24) + g(150, 194, 1, RAABE(1.95, 'cima')) + LINHO(48, 188, 1.1) + LINHO(262, 188, 1.1),
        sub: T('A fé de Raabe'), titulo: T('Monte as palavras de Raabe'), texto: T('Em Jericó, o povo adorava muitos deuses. Mas Raabe descobriu quem é o Deus verdadeiro. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('O Senhor é Deus'), T('em cima, no céu,'), T('e embaixo, na terra.')] : [T('O Senhor,'), T('o Deus de vocês,'), T('é Deus'), T('em cima, no céu,'), T('e embaixo, na terra.')] });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('A fuga'), ref: 'Josué 2:15', titulo: T('Desça pela corda'), total: NC,
        texto: T('O portão estava fechado, mas a janela dava para fora da cidade! Toque na corda para o segundo espia descer com cuidado.'),
        fim: { titulo: T('Os dois estão no chão!'), texto: T('Raabe avisou: "Fujam para os montes e fiquem escondidos lá três dias."') },
        desenho: (n) => { const y = 92 + n * 100 / NC + 36, a = Math.min(y + 4, 156); return { fundo: CORDA(n, NC), alvos: n >= NC ? [] : [{ i: n, nome: T('A corda'), area: [79, a, 48, 44], svg: '<circle class="an-pulsa" cx="103" cy="' + (a + 22) + '" r="16" fill="#ffd54a" opacity=".55"/><path d="M103 ' + (a + 5) + ' v24 m-9 -8 l9 11 9 -11" stroke="#22303c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M103 ' + (a + 5) + ' v24 m-9 -8 l9 11 9 -11" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('dawn') + DE_FORA(g(165, 152, 1, RAABE(1.15)), CORDAO) + g(48, 196, 1, ESPIA(0, 1.4, 'aponta')) + g(278, 196, 1, ESPIA(1, 1.4, 'cima', true)),
        sub: T('O sinal combinado'), pergunta: T('Raabe pediu que a sua família fosse salva, e os espias prometeram. Que sinal ela devia pôr na janela?'),
        opcoes: [T('Um cordão vermelho'), T('Uma bandeira azul'), T('Uma lamparina acesa')], certa: 0, ref: 'Josué 2:18',
        explica: T('Quando o povo de Israel visse o cordão vermelho, saberia que aquela casa devia ser protegida. Raabe amarrou o cordão na janela logo depois.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAVERNA + E.sentado(116, 184, 1.5, '#8a7a5a', ESPIA(0, 1, 'segura')) + E.sentado(190, 184, 1.5, '#5f7a86', ESPIA(1, 1, 'abertos'), true) + D.fogo(153, 186, .5),
        sub: T('Escondidos nos montes'), pergunta: T('Depois de três dias nos montes, os espias voltaram. O que eles disseram a Josué?'),
        opcoes: [T('"O Senhor nos deu toda esta terra!"'), T('"Vamos voltar para o Egito."'), T('"Não achamos a cidade."')], certa: 0, ref: 'Josué 2:22-24',
        explica: T('Anos antes, dez espias tinham voltado com medo. Estes dois voltaram com confiança em Deus!') });
      if (!c.vivo()) return;
      const NF = [3, 4, 5][nv], NOMES = [T('O pai'), T('A mãe'), T('O irmão'), T('A irmã'), T('O menino da família')], ONDE = [[30, 190], [76, 194], [220, 194], [260, 190], [298, 194]];
      await Painel.tocar(el, { sub: T('Todos em casa'), ref: 'Josué 2:18', titulo: T('Chame a família'), total: NF,
        texto: T('Os espias disseram: "Traga para a sua casa o seu pai, a sua mãe, os seus irmãos e todos os parentes." Toque em cada um para ele entrar.'),
        fim: { titulo: T('Todos juntos e seguros!'), texto: T('Raabe não guardou a boa notícia só para si. Ela quis que toda a família fosse salva.') },
        desenho: (n, feitos) => ({ fundo: RUA('day', feitos), frente: g(141, 192, 1, RAABE(1.4, n >= NF ? 'segura' : 'abertos')) + (feitos.includes(4) ? g(184, 194, 1, PARENTE(4, 1.35, 'cima')) : ''),
          alvos: Array.from({ length: NF }, (_, i) => ({ i, nome: NOMES[i], area: [ONDE[i][0] - 22, ONDE[i][1] - 78, 44, 82], svg: '<ellipse class="an-pulsa" cx="' + ONDE[i][0] + '" cy="' + ONDE[i][1] + '" rx="21" ry="6" fill="#ffd54a" opacity=".85"/>' + g(ONDE[i][0], ONDE[i][1], 1, PARENTE(i, 1.25, i % 2 ? 'baixo' : 'segura', i > 1)) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('gold') + D.chao(150, '#d9c08a') + R.jericoCaida(132) + g(56, 196, 1, PARENTE(1, 1.3)) + g(92, 196, 1, PARENTE(0, 1.35)) + g(140, 197, 1, RAABE(1.6, 'cima')) + g(184, 196, 1, PARENTE(4, 1.4, 'abertos')) + g(236, 196, 1, ESPIA(0, 1.45, 'abertos', true)) + g(284, 195, 1, ESPIA(1, 1.45, 'baixo', true)),
        sub: T('A promessa cumprida'), titulo: T('A família foi salva'), fala: T('Quando as muralhas caíram, os dois espias foram buscar Raabe, o pai, a mãe, os irmãos e todos os parentes. Ela passou a viver no meio do povo de Israel.'), ref: 'Josué 6:22-25' });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(116, '#c9d8a0', '#a8c47c') + D.sol(276, 34, 14) + D.arvore(40, 152, 1.4) + g(100, 196, 1, R.veste(D.P(0, 0, { c: '#5a86ad', b: '#c9b06a', k: 2, h: 0, a: 'abertos', s: 1.4 }), R.barra('#3a5f80', '#f0e2b8'))) + g(160, 196, 1, R.veste(D.P(0, 0, { c: '#6b9a5a', b: '#4a3524', k: 1, h: 1, a: 'baixo', s: 1.4 }), R.barra('#3f6434', '#f0e2b8'))) + g(246, 196, 1, R.veste(D.P(0, 0, { c: '#c0703f', b: '#7a4a24', k: 0, h: 2, m: 1, a: 'segura', s: 1.4, f: true }), R.barra('#7f4522', '#f0d9a4'))),
        sub: T('Para pensar'), pergunta: T('Uma menina nova veio de outro país. Ela nunca ouviu falar de Jesus e quer saber mais. O que combina com esta história?'),
        opcoes: [T('Receber a menina com carinho e contar quem é Jesus'), T('Dizer que ela não pode participar'), T('Rir do jeito dela falar')], certa: 0, ref: 'Hebreus 11:31',
        explica: T('Raabe era de outro povo, mas creu em Deus e foi recebida. Deus abre a porta para todos os que confiam nele.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Raabe'), T('Recebeu os espias em paz'), T('Ela confiou no Deus de Israel, e a sua família foi salva.'), 'Josué 2:9-13'],
        [T('Os dois espias'), T('Prometeram e cumpriram'), T('Eles voltaram para buscar a família, como tinham combinado.'), 'Josué 2:14'],
        [T('O cordão vermelho'), T('Marcou a casa na muralha'), T('Era o sinal de que todos ali dentro deviam ser salvos.'), 'Josué 2:18'],
        [T('Boaz'), T('Foi filho de Raabe'), T('Boaz se casou com Rute. Raabe está na família do rei Davi e de Jesus!'), 'Mateus 1:5']];
      erros += await Painel.ligar(el, { arte: D.ceu('day') + DE_FORA(g(165, 152, 1, RAABE(1.15, 'cima')), CORDAO) + g(48, 196, 1, ESPIA(0, 1.4)) + g(278, 196, 1, ESPIA(1, 1.4, 'baixo', true)),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('raabe'); Progresso.lugar('Jericó'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('gold') + D.raios(165, 90, '#fff', .3) + DE_FORA(g(165, 152, 1, RAABE(1.15, 'cima')), CORDAO) + g(48, 196, 1, PARENTE(0, 1.35, 'cima')) + g(278, 196, 1, PARENTE(1, 1.35, 'abertos', true)),
        titulo: T('Deus recebe quem confia nele'), texto: T('Raabe morava longe do povo de Deus, mas creu nele de todo o coração. Deus salvou a família dela e lhe deu um lugar na família de Jesus. Há lugar para você também!'),
        verso: T('O Senhor, o Deus de vocês, é Deus em cima, no céu, e embaixo, na terra.'), ref: 'Josué 2:11', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
