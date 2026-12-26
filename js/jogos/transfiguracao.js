/* A transfiguração (Mateus 17:1-9; Marcos 9:2-10; Lucas 9:28-36; 2 Pedro 1:16-18). Aventura em etapas:
   1. O convite (Mt 17:1). 2. Os três amigos. 3. A subida, com Painel.tocar. 4. Para que subiram (Lc 9:28).
   5. Os amigos com sono (Lc 9:32), com Painel.tocar. 6. O rosto como o sol (Mt 17:2), com Painel.montar. 7. Quem apareceu (17:3).
   8. Lembranças de Moisés e de Elias, com Painel.tocar. 9. A ideia de Pedro (17:4). 10. A voz da nuvem (17:5), com Painel.montar.
   11. "Não tenham medo" (17:6-7). 12. Só Jesus (17:8-9). 13. Para pensar. 14. Cada um na história.
   A Bíblia não diz o nome do monte, só que era alto. Deus não é desenhado: aparece a nuvem brilhante e a luz. */
Jogos.registrar('transfiguracao', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const JESUS = (s, a, f) => D.J(0, 0, { a: a || 'baixo', s, f });
  const PEDRO = (s, a, f, o) => R.veste(D.P(0, 0, { c: '#6c8fb3', b: '#a0703f', k: 1, h: 3, d: true, a: a || 'baixo', s, f, o }), R.barra('#41607f', '#e8d8b0'));
  const TIAGO = (s, a, f, o) => R.veste(D.P(0, 0, { c: '#8a6a4a', b: '#d9b97a', k: 2, h: 0, d: true, a: a || 'baixo', s, f, o }), R.barra('#5a4028', '#e8c878'));
  const JOAO = (s, a, f, o) => R.veste(D.P(0, 0, { c: '#5a8a5a', b: '#d9b97a', k: 1, h: 1, a: a || 'baixo', s, f, o }), R.barra('#38603a', '#e8d8b0'));
  const TRES = [PEDRO, TIAGO, JOAO], COR = ['#6c8fb3', '#8a6a4a', '#5a8a5a'], CAB = ['#b9b4aa', '#2a1a10', '#5a3a1c'];
  /* as roupas brancas como a luz, com o clarão em volta */
  const BRILHO = (x, y, s) => g(x, y, s, '<g class="an-pulsa"><circle cy="-32" r="66" fill="#fff3b0" fill-opacity=".34"/><circle cy="-34" r="48" fill="#fffbe0" fill-opacity=".55"/></g><circle cy="-42" r="30" fill="#ffffff" fill-opacity=".8"/>' +
    [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => '<path d="M-2.200 -34 L0 -52 L2.200 -34Z" fill="#ffe88a" opacity=".9" transform="translate(0 -42) rotate(' + a + ')"/>').join(''));
  const GLORIA = (x, y, s, a) => BRILHO(x, y, s) + g(x, y, s, R.veste(D.P(0, 0, { c: '#ffffff', b: '#ffe9a0', d: true, h: 0, k: 1, a: a || 'abertos' }), '<path d="M-8.500 -20 L-11 -2 M-3 -20 L-4 -2 M3 -20 L4 -2 M8.500 -20 L11 -2" stroke="#ffeeb4" stroke-width="1.500"/>'));
  const MOISES = (s, a, f) => R.veste(D.P(0, 0, { c: '#b89a72', b: '#c94f4f', k: 1, h: '#dcd6ca', d: true, u: '#f6efdc', a: a || 'segura', s, f }), R.LISTRAS + R.barra('#7a5c38', '#f4dc9a') + (a ? '' : '<path d="M-9 -20 V-33 Q-4.500 -37 0 -33 Q4.500 -37 9 -33 V-20Z" fill="#c9c3b6" ' + F + '/><path d="M0 -33 V-20 M-7 -30 h4 M-7 -26 h4 M3 -30 h4 M3 -26 h4" stroke="#6d675c" stroke-width="1.200"/>'));
  const MANTO = '<path d="M-10 -38 Q0 -31 10 -38 L12 -27 L9 -29 L7 -24 L4 -28 L0 -23 L-4 -28 L-7 -24 L-9 -29 L-12 -27Z" fill="#b8966a" ' + F + '/><path d="M-7 -34 l1 3 M-2 -32 v3 M3 -32 v3 M7 -34 l-1 3 M-6 -16 l-1 4 M-1 -17 v4 M4 -16 l1 4 M-9 -9 l-1 4 M-3 -8 v4 M3 -8 v4 M9 -9 l1 4" stroke="#5e4228" stroke-width="1.200"/>';
  const ELIAS = (s, a, f) => R.veste(D.P(0, 0, { c: '#94704a', b: '#3e2714', k: 1, h: '#5a4632', d: true, a: a || 'baixo', s, f }), MANTO);
  const PEDRAO = (x, y, s, f) => g(x, y, f ? [-s, s] : s, '<path d="M-26 2 L-22 -14 L-8 -24 L8 -20 L20 -10 L26 2Z" fill="#b3a68c" ' + K + '/><path d="M-8 -24 L-3 -10 L-12 2 M-3 -10 L12 -6 L20 -10" stroke="#7d725c" stroke-width="1.600" fill="none"/><path d="M-22 -14 L-8 -24 L8 -20" stroke="#e4dac2" stroke-width="2.200" fill="none" transform="translate(1 3)"/>');
  const CAPIM = (x, y, s) => g(x, y, s || 1, '<path d="M0 0 q-2 -7 -7 -9 M0 0 q0 -8 -1 -13 M0 0 q2 -7 6 -10" stroke="#7a8a4a" stroke-width="2" fill="none" stroke-linecap="round"/>');
  /* o alto do monte: lá embaixo, os vales e o lago da Galileia */
  const CUME = (ceu) => D.ceu(ceu || 'day') + '<path d="M0 118 Q40 96 84 108 T170 100 T250 106 T320 96 V150 H0Z" fill="' + (ceu === 'night' ? '#4f5f86' : '#a9bcae') + '"/><path d="M0 128 Q60 112 120 122 T230 118 T320 122 V160 H0Z" fill="' + (ceu === 'night' ? '#43537a' : '#93ab86') + '"/><path d="M118 134 Q150 122 188 128 Q214 132 200 140 Q160 148 126 142 Q112 138 118 134Z" fill="' + (ceu === 'night' ? '#6d86b8' : '#7dbbd6') + '" stroke="#22303c" stroke-width="1" opacity=".9"/>' +
    '<path d="M-4 204 V160 L18 150 L46 153 L70 146 Q160 140 252 147 L280 154 L304 149 L324 158 V204Z" fill="' + (ceu === 'night' ? '#8f8a86' : '#cdbd98') + '" ' + K + '/><path d="M18 150 L26 164 L14 178 M280 154 L272 168 L292 182 M70 146 L62 158 M252 147 L258 160" stroke="' + (ceu === 'night' ? '#5e5a5c' : '#a08e68') + '" stroke-width="1.800" fill="none"/><path d="M92 164 q18 -4 36 0 M186 160 q20 -4 40 0 M134 188 q22 -4 44 0 M40 186 q12 -3 24 0" stroke="' + (ceu === 'night' ? '#6f6a6c' : '#b09e78') + '" stroke-width="2" fill="none"/>' + PEDRAO(20, 168, .7) + PEDRAO(302, 170, .75, true) + CAPIM(62, 166) + CAPIM(252, 166) + CAPIM(286, 192, .9);
  const NUVEM = (y, op) => '<g class="an-pulsa"><g opacity="' + (op || 1) + '"><g fill="#e3cf8c">' + [[40, 6, 36], [90, -2, 42], [146, -8, 46], [204, -4, 44], [258, 2, 40], [300, 8, 32]].map((c) => '<circle cx="' + c[0] + '" cy="' + (y + c[1]) + '" r="' + (c[2] + 1.800) + '"/>').join('') + '</g><g fill="#fffdf2">' + [[40, 6, 36], [90, -2, 42], [146, -8, 46], [204, -4, 44], [258, 2, 40], [300, 8, 32]].map((c) => '<circle cx="' + c[0] + '" cy="' + (y + c[1]) + '" r="' + c[2] + '"/>').join('') + '</g><path d="M10 ' + (y + 24) + ' q24 16 52 2 q22 20 56 4 q28 18 60 2 q30 16 58 2 q28 14 58 -4" stroke="#f2dc94" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>';
  const DORME = (i, x, y, s) => g(x, y, s, E.sentado(0, 0, 1, COR[i], TRES[i](1, 'segura', false, true)) + '<text x="16" y="-52" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="13" fill="#dfe8ff" stroke="#22303c" stroke-width=".6">z</text><text x="25" y="-62" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="10" fill="#dfe8ff" stroke="#22303c" stroke-width=".5">z</text>');
  const VISAO = (a) => CUME('gold') + GLORIA(160, 160, 1.5, a) + g(76, 160, 1, MOISES(1.35)) + g(246, 160, 1, ELIAS(1.35, 'abertos', true));

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.sol(40, 34, 13) + D.nuvem(110, 34, .7) + '<path d="M96 150 L150 70 L176 48 Q190 38 204 50 L238 92 L300 150Z" fill="#9fb087" ' + K + '/><path d="M176 48 Q190 38 204 50 L212 62 L198 58 L190 68 L180 58 L168 62Z" fill="#e8e2cc" ' + F + '/><path d="M150 70 L160 92 L146 118 M238 92 L224 110 L236 132 M190 68 L196 96" stroke="#74875c" stroke-width="2" fill="none"/>' + D.chao(144, '#cdbd84') + D.arvore(20, 150, .8) + D.arbusto(300, 152, .9) + g(74, 196, 1, JESUS(1.85, 'aponta')) + g(158, 194, 1, PEDRO(1.6, 'baixo', true)) + g(210, 195, 1, TIAGO(1.6, 'baixo', true)) + g(260, 194, 1, JOAO(1.55, 'segura', true)),
        titulo: T('A transfiguração'), fala: T('Um dia, Jesus chamou só três dos seus discípulos e os levou para um monte bem alto. Eles nem imaginavam o que iam ver lá em cima!'), ref: 'Mateus 17:1', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CUME() + g(96, 192, 1, PEDRO(1.75, 'cima')) + g(160, 194, 1, TIAGO(1.75, 'abertos')) + g(224, 192, 1, JOAO(1.7, 'cima')),
        sub: T('Os três amigos'), pergunta: T('Quem eram os três discípulos que subiram com Jesus?'),
        opcoes: [T('Pedro, Tiago e João'), T('Tomé, Mateus e Filipe'), T('Paulo, Silas e Timóteo')], certa: 0, ref: 'Mateus 17:1',
        explica: T('Tiago e João eram irmãos. Os três eram pescadores quando Jesus os chamou.') });
      if (!c.vivo()) return;
      const NV = [3, 4, 5][nv], ROTA = [[72, 158], [128, 134], [196, 118], [140, 88], [186, 60]], IDX = [[0, 2, 4], [0, 1, 2, 4], [0, 1, 2, 3, 4]][nv];
      const MONTE = D.ceu('day') + D.sol(286, 30, 13) + D.nuvem(52, 38, .8) + D.nuvem(262, 74, .6) + '<path d="M0 132 Q50 112 100 124 T320 118 V200 H0Z" fill="#b9c99a"/><path d="M14 202 L74 136 L110 92 L146 60 L176 34 Q188 26 200 36 L232 78 L262 116 L312 202Z" fill="#c4b28a" ' + K + '/><path d="M188 30 L200 36 L232 78 L262 116 L312 202 H236 L226 140 L206 90Z" opacity=".1"/><path d="M110 92 L122 104 L112 120 M232 78 L220 92 M146 60 L156 72 M92 168 l14 -8 M238 156 l-14 -10 M170 158 q12 -6 26 0" stroke="#94825a" stroke-width="2" fill="none"/>' +
        '<path d="M28 196 Q44 168 72 158 T128 134 Q170 128 196 118 Q214 104 140 88 Q132 76 186 60" fill="none" stroke="#efe0b4" stroke-width="9" stroke-linecap="round"/><path d="M28 196 Q44 168 72 158 T128 134 Q170 128 196 118 Q214 104 140 88 Q132 76 186 60" fill="none" stroke="#8a6a3c" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round"/>' + D.arbusto(52, 192, .7) + D.arbusto(222, 176, .8) + D.arbusto(262, 172, .6) + D.arbusto(98, 180, .6) + PEDRAO(160, 176, .5) + PEDRAO(284, 190, .5, true);
      await Painel.tocar(el, { sub: T('A subida'), ref: 'Marcos 9:2', titulo: T('Suba o monte com eles'), total: NV,
        texto: T('O caminho é comprido e cheio de pedras. Toque em cada parada para subir mais um pouco.'),
        fim: { titulo: T('Chegaram lá no alto!'), texto: T('Os quatro estavam sozinhos, longe da multidão. Dava para ver os vales lá embaixo.') },
        desenho: (n) => { const p = n ? ROTA[IDX[n - 1]] : [30, 194], q = ROTA[IDX[n]], d = n >= NV ? 0 : 1; return { fundo: MONTE,
          frente: [[-30, 4, JOAO], [-18, 1, TIAGO], [-6, 3, PEDRO], [8, 0, JESUS]].map(([a, b, f], i) => g(p[0] + a + (n ? -14 * d : 8), p[1] + b + 3, 1, R.anda(f(.5, i === 3 ? 'aponta' : 'baixo'), i))).join(''),
          alvos: n >= NV ? [] : [{ i: n, nome: T('Parada {n}', { n: n + 1 }), area: [q[0] - 25, q[1] - 25, 50, 50], svg: '<circle class="an-pulsa" cx="' + q[0] + '" cy="' + q[1] + '" r="20" fill="#ffd54a" opacity=".8"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="11" fill="#b5463a" ' + K + '/><text x="' + q[0] + '" y="' + (q[1] + 5) + '" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="14" fill="#fff">' + (n + 1) + '</text>' }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CUME('dusk') + E.ajoelhado(160, 180, 1.7, '#fbfbf5', JESUS(1, 'ora')) + E.sentado(56, 194, 1.05, COR[0], PEDRO(1, 'ora')) + E.sentado(270, 194, 1.05, COR[1], TIAGO(1, 'ora'), true) + E.sentado(224, 196, 1, COR[2], JOAO(1, 'segura'), true),
        sub: T('No alto do monte'), pergunta: T('Lucas conta por que Jesus subiu o monte. O que ele foi fazer ali?'),
        opcoes: [T('Orar'), T('Procurar ovelhas'), T('Construir uma casa')], certa: 0, ref: 'Lucas 9:28',
        explica: T('Jesus gostava de ir a lugares calmos para conversar com o Pai.') });
      if (!c.vivo()) return;
      const DX = [44, 112, 276];
      await Painel.tocar(el, { sub: T('Que sono!'), ref: 'Lucas 9:32', titulo: T('Acorde os três amigos'), total: 3,
        texto: T('Enquanto Jesus orava, os três ficaram com muito sono. Mas alguma coisa começou a brilhar! Toque em cada um para ele abrir os olhos.'),
        fim: { titulo: T('Agora estão bem acordados!'), texto: T('Os três olharam para Jesus e quase não acreditaram no que viram.') },
        desenho: (n, feitos) => ({ fundo: CUME('night') + (n ? BRILHO(194, 138, .5 + n * .22) : '') + (n >= 3 ? g(194, 148, 1.1, D.P(0, 0, { c: '#ffffff', b: '#ffe9a0', d: true, h: 0, k: 1, a: 'abertos' })) : '<g opacity="' + (.75 + n * .1) + '">' + E.ajoelhado(194, 150, 1, '#fbfbf5', JESUS(1, 'ora')) + '</g>') + feitos.map((i) => E.sentado(DX[i], 194, 1.2, COR[i], TRES[i](1, 'abertos'), i === 2)).join(''),
          alvos: [T('Pedro'), T('Tiago'), T('João')].map((nome, i) => ({ i, nome, area: [DX[i] - 32, 122, 64, 74], svg: DORME(i, DX[i], 194, 1.2) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CUME('gold') + GLORIA(160, 180, 2, 'abertos') + g(44, 197, 1, PEDRO(1.25, 'cima')) + g(268, 197, 1, TIAGO(1.25, 'cima', true)) + g(300, 194, 1, JOAO(1.2, 'cima', true)),
        sub: T('Brilhante como a luz'), titulo: T('Monte o que eles viram'), texto: T('Transfigurar quer dizer mudar de aparência. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('O rosto de Jesus'), T('brilhou como o sol,'), T('e as roupas ficaram brancas.')] : [T('O rosto de Jesus'), T('brilhou como o sol,'), T('e as suas roupas ficaram'), T('brancas como a luz.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: VISAO('abertos'),
        sub: T('Duas visitas'), pergunta: T('De repente, dois homens de Deus que tinham vivido muito tempo antes apareceram conversando com Jesus. Quem eram eles?'),
        opcoes: [T('Moisés e Elias'), T('Davi e Salomão'), T('Noé e Jonas')], certa: 0, ref: 'Mateus 17:3',
        explica: T('Eles falavam do que Jesus faria em Jerusalém: ele ia dar a vida por nós e ressuscitar.') });
      if (!c.vivo()) return;
      /* as lembranças de cada um, em cima de pedras */
      const LEMB = [
        [T('Moisés: as tábuas da lei'), '<path d="M-17 0 V-24 Q-8.500 -33 0 -24 Q8.500 -33 17 -24 V0Z" fill="#cfc9bb" ' + K + '/><path d="M0 -24 V0 M-13 -19 h9 M-13 -13 h9 M-13 -7 h9 M4 -19 h9 M4 -13 h9 M4 -7 h9" stroke="#6d675c" stroke-width="1.800"/>'],
        [T('Elias: o corvo com o pão'), '<path d="M-20 -7 L-6 -13 Q-4 -24 6 -25 Q15 -25 16 -18 L10 -14 Q10 -3 -4 -3 L-22 -2Z" fill="#3a4250" ' + K + '/><path d="M-8 -12 Q0 -14 5 -8 Q-2 -4 -12 -5Z" fill="#59657a"/><circle cx="9" cy="-20" r="1.500" fill="#fff"/><path d="M-3 -3 V1 M3 -3 V1" stroke="#22303c" stroke-width="2"/><path d="M13 -19 q9 -5 13 1 q1 6 -6 6 q-6 0 -7 -7Z" fill="#d9a560" ' + F + '/>'],
        [T('Moisés: o mar se abriu'), '<path d="M-22 0 V-26 Q-14 -32 -10 -22 Q-5 -10 -7 0Z M22 0 V-26 Q14 -32 10 -22 Q5 -10 7 0Z" fill="#4a97cc" ' + K + '/><path d="M-7 0 Q-5 -8 0 -8 Q5 -8 7 0Z" fill="#e8d3a0" ' + F + '/><path d="M-18 -20 q3 -4 5 0 M-18 -10 q4 -4 7 0 M18 -20 q-3 -4 -5 0 M18 -10 q-4 -4 -7 0" stroke="#dff2fa" stroke-width="1.800" fill="none"/>'],
        [T('Elias: o fogo no altar'), '<path d="M-17 0 V-9 H17 V0Z M-14 -9 V-15 H14 V-9Z" fill="#a89c84" ' + F + '/><path d="M-6 -9 V0 M6 -9 V0 M0 -15 V-9" stroke="#6d675c" stroke-width="1.500"/>' + D.fogo(0, -14, .62)],
        [T('Moisés: o maná do céu'), '<path d="M-16 -13 H16 L12 0 H-12Z" fill="#c9974a" ' + K + '/><path d="M-14 -8 H14 M-12 -3.500 H12" stroke="#8a5f1f" stroke-width="1.500"/>' + [[-11, -15], [-4, -18], [4, -18], [11, -15], [0, -14], [-7, -22], [7, -22], [0, -25]].map((p) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#fffdf2" stroke="#8a7a5a" stroke-width="1.200"/>').join('')]];
      const NL = [3, 4, 5][nv], LX = (i) => 160 + (i - (NL - 1) / 2) * 61;
      const LEMBRA = (i, ok) => '<g opacity=".97">' + g(LX(i), 188, 1, '<ellipse cy="1" rx="27" ry="6" fill="' + (ok ? '#ffe27a' : '#a3967c') + '" ' + F + '/>') + '</g>' + g(LX(i), 185, 1.05, LEMB[i][1]) + (ok ? '<path d="M' + (LX(i) - 25) + ' 150 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z M' + (LX(i) + 25) + ' 156 l1.600 4 4 1.600 -4 1.600 -1.600 4 -1.600 -4 -4 -1.600 4 -1.600Z" fill="#fff6c4" ' + F + ' stroke-width="1"/>' : '');
      await Painel.tocar(el, { sub: T('Quem eram eles?'), ref: 'Malaquias 4:4-5', titulo: T('Lembre a história de cada um'), total: NL,
        texto: T('Moisés recebeu a lei de Deus, e Elias foi um grande profeta. Toque em cada lembrança.'),
        fim: { titulo: T('A lei e os profetas!'), texto: T('Toda a história antiga apontava para Jesus. Por isso, Moisés e Elias estavam ali, ao lado dele.') },
        desenho: (n, feitos) => ({ fundo: '<g transform="translate(0 -18)">' + VISAO('abertos') + '</g><path d="M0 142 Q160 134 320 142 V200 H0Z" fill="#cdbd98"/><path d="M0 142 Q160 134 320 142" stroke="#a08e68" stroke-width="2" fill="none"/>' + feitos.map((i) => LEMBRA(i, true)).join(''),
          alvos: LEMB.slice(0, NL).map((p, i) => ({ i, nome: p[0], area: [LX(i) - 28, 144, 56, 52], svg: '<ellipse class="an-pulsa" cx="' + LX(i) + '" cy="189" rx="30" ry="9" fill="#ffd54a" opacity=".85"/>' + LEMBRA(i, false) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const CABANA = (x) => g(x, 24, .9, '<path d="M-17 0 V-22 M17 0 V-22 M-20 -22 H20" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M-17 0 V-22 M17 0 V-22 M-20 -22 H20" stroke="#8a5a32" stroke-width="2.600" stroke-linecap="round"/><path d="M-24 -20 Q-18 -34 -8 -29 Q0 -38 9 -29 Q19 -33 24 -20 Q12 -25 0 -21 Q-12 -25 -24 -20Z" fill="#6f9a4a" ' + F + '/><path d="M-14 -25 l5 -4 M-2 -25 l4 -5 M10 -25 l5 -3" stroke="#b5d08a" stroke-width="1.500"/><path d="M-14 -20 Q-10 -8 -15 0 H-17 V-20Z M14 -20 Q10 -8 15 0 H17 V-20Z" fill="#a8c47c" ' + F + '/>');
      erros += await Painel.escolha(el, { arte: CUME('gold') + E.balao(206, 60, 96, 46, '<rect x="-100" y="-50" width="200" height="100" fill="#dff0f8"/><path d="M-100 22 H100 V60 H-100Z" fill="#dccb9c"/>' + CABANA(-56) + CABANA(0) + CABANA(56), 96, 104) + g(74, 196, 1, PEDRO(1.8, 'aponta')) + g(160, 196, 1, TIAGO(1.35, 'baixo', true)) + g(202, 196, 1, JOAO(1.3, 'baixo', true)),
        sub: T('A ideia de Pedro'), pergunta: T('Pedro gostou tanto que quis ficar ali. O que ele queria fazer?'),
        opcoes: [T('Três tendas: para Jesus, Moisés e Elias'), T('Uma fogueira para assar peixe'), T('Um barco no alto do monte')], certa: 0, ref: 'Mateus 17:4',
        explica: T('Pedro estava tão espantado que nem sabia direito o que dizia. E, enquanto ele ainda falava, aconteceu outra coisa!') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CUME('gold') + E.luz(160, .3) + GLORIA(160, 174, 1.6, 'baixo') + NUVEM(34) + E.curvado(48, 196, 1.25, COR[0], CAB[0]) + E.curvado(272, 196, 1.25, COR[1], CAB[1], true) + E.curvado(222, 199, 1.1, COR[2], CAB[2], true),
        sub: T('A nuvem brilhante'), titulo: T('Monte o que a voz disse'), texto: T('Uma nuvem cheia de luz cobriu todos, e a voz de Deus Pai falou. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Este é o meu Filho amado,'), T('que me dá alegria.'), T('Escutem o que ele diz!')] : [T('Este é'), T('o meu Filho amado,'), T('que me dá alegria.'), T('Escutem o que ele diz!')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CUME() + g(118, 194, 1, JESUS(1.85, 'aponta')) + E.ajoelhado(196, 194, 1.4, COR[0], PEDRO(1, 'segura'), true) + E.curvado(262, 188, 1.2, COR[1], CAB[1], true) + E.curvado(42, 194, 1.2, COR[2], CAB[2]),
        sub: T('No chão, com medo'), pergunta: T('Os três caíram com o rosto no chão, cheios de medo. O que Jesus fez?'),
        opcoes: [T('Tocou neles e disse: "Não tenham medo"'), T('Foi embora sem falar nada'), T('Ficou bravo com eles')], certa: 0, ref: 'Mateus 17:6-7',
        explica: T('O mesmo Jesus que brilhou como o sol chegou bem perto deles, com carinho.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CUME() + g(196, 194, 1, JESUS(1.85, 'abertos', true)) + g(56, 195, 1, PEDRO(1.6, 'abertos')) + g(102, 192, 1, TIAGO(1.5, 'baixo')) + g(276, 192, 1, JOAO(1.5, 'baixo', true)),
        sub: T('Só Jesus'), titulo: T('Uma lembrança para sempre'), fala: T('Quando levantaram os olhos, viram só Jesus. Na descida, ele pediu que não contassem nada até ele ressuscitar. Muitos anos depois, Pedro escreveu que tinha visto a grandeza de Jesus com os próprios olhos.'), ref: 'Mateus 17:8-9' });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: '<rect width="320" height="200" fill="#f3e2c0"/><path d="M0 146 H320 V200 H0Z" fill="#b98656"/><path d="M0 146 H320" ' + K + '/><path d="M24 22 H104 V96 H24Z" fill="#9fd6f0" ' + K + '/><path d="M64 22 V96 M24 59 H104" ' + F + '/><path d="M18 100 H110 V94 H18Z" fill="#fffaf0" ' + F + '/><path d="M206 28 H304 V112 H206Z" fill="#a8683c" ' + K + '/><path d="M206 56 H304 M206 84 H304" ' + F + '/>' + ['#c94f4f', '#5a86ad', '#6aa84f', '#e0a03a', '#7a5a9a', '#c0703f'].map((k, i) => '<path d="M' + (212 + i * 14) + ' 55 V' + (35 + i % 3 * 3) + ' h11 V55Z M' + (214 + i * 14) + ' 83 V' + (64 + i % 2 * 4) + ' h11 V83Z" fill="' + k + '" ' + F + ' stroke-width="1"/>').join('') + '<ellipse cx="160" cy="188" rx="112" ry="13" fill="#5f8f8a" ' + F + '/>' +
          E.sentado(112, 188, 1.55, '#4f7a9a', D.P(0, 0, { c: '#e0a03a', b: '#e0a03a', k: 2, h: 0, a: 'segura' })) + E.sentado(206, 188, 1.55, '#7a5a9a', D.P(0, 0, { c: '#d9708a', b: '#d9708a', k: 0, h: 2, m: 1, a: 'segura' }), true) + g(159, 176, 1, '<path d="M-26 0 Q-13 -9 0 -2 Q13 -9 26 0 V-19 Q13 -27 0 -20 Q-13 -27 -26 -19Z" fill="#fffdf4" ' + K + '/><path d="M0 -20 V-2 M-21 -16 q9 -5 16 -1 M-21 -10 q9 -5 16 -1 M21 -16 q-9 -5 -16 -1 M21 -10 q-9 -5 -16 -1" stroke="#8a7a5a" stroke-width="1.500" fill="none"/>'),
        sub: T('Para pensar'), pergunta: T('Deus disse: "Escutem o que ele diz!" Como podemos escutar Jesus hoje?'),
        opcoes: [T('Lendo a Bíblia, orando e fazendo o que ele ensinou'), T('Esperando uma nuvem aparecer'), T('Só quem sobe um monte consegue')], certa: 0, ref: 'João 10:27',
        explica: T('Você pode começar com uma história de Jesus por dia. Que tal escolher uma para ler hoje?') });
      if (!c.vivo()) return;
      const pares = [
        [T('Pedro'), T('Quis fazer três tendas'), T('Depois, ele escreveu sobre o que viu no monte.'), 'Mateus 17:4'],
        [T('Moisés'), T('Recebeu a lei de Deus'), T('Ele apareceu ao lado de Jesus.'), 'Mateus 17:3'],
        [T('Elias'), T('Foi um grande profeta'), T('Ele foi levado ao céu num redemoinho.'), '2 Reis 2:11'],
        [T('Jesus'), T('O seu rosto brilhou como o sol'), T('Ele é o Filho amado de Deus.'), 'Mateus 17:2']];
      erros += await Painel.ligar(el, { arte: VISAO('baixo') + g(28, 197, 1, PEDRO(1.2, 'cima')) + g(298, 197, 1, TIAGO(1.2, 'cima', true)),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('pedro'); Progresso.personagem('moises'); Progresso.personagem('elias'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: VISAO('cima') + g(28, 197, 1, PEDRO(1.2, 'cima')) + g(266, 199, 1, JOAO(1.1, 'cima', true)) + g(298, 197, 1, TIAGO(1.2, 'cima', true)),
        titulo: T('Jesus é o Filho amado de Deus'), texto: T('Por um momento, os três amigos viram a glória de Jesus. Ele é o Filho de Deus, e quer ficar bem perto de nós. Quando você sentir medo, lembre-se da voz dele.'),
        verso: T('Levantem-se e não tenham medo.'), ref: 'Mateus 17:7', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
