/* Josias e o livro perdido (2 Reis 22–23; 2 Crônicas 34–35). Aventura em etapas:
   1. Rei aos oito anos (22:1-2). 2. Josias busca a Deus (2 Crônicas 34:3).
   3. A reforma do templo (22:3-7), com Painel.tocar. 4. O livro achado (22:8), com Painel.tocar.
   5. O rei ouve e se humilha (22:10-13). 6. A profetisa Hulda (22:14-20). 7. Fora com os ídolos (23:4-6), com Painel.tocar.
   8. A aliança (23:3), com Painel.montar. 9. A Páscoa (23:21-23). 10. Quem foi quem, com Painel.ligar.
   Época: Judá, de uns 640 a 609 a.C. O templo de Salomão já tinha mais de trezentos anos. O livro era um rolo de couro ou papiro. */
Jogos.registrar('josias', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const REIZINHO = (s, a, f) => D.P(0, 0, { c: '#3a5aa8', b: '#f4c66a', h: 1, k: 1, r: 1, a: a || 'baixo', s: s || 1, f });
  const REI = (s, a, f) => D.P(0, 0, { c: '#3a5aa8', b: '#f4c66a', d: true, h: 1, k: 1, r: 1, a: a || 'baixo', s: s || 1, f });
  const HILQUIAS = (s, a, f) => D.P(0, 0, { c: '#fbf6e8', b: '#3a6aa0', d: '#d5d0c6', h: 3, k: 1, u: '#f2ead6', a: a || 'baixo', s: s || 1, f });
  const SAFA = (s, a, f) => D.P(0, 0, { c: '#7a5a4a', b: '#e0c48a', d: true, h: 0, k: 2, u: '#c9b48a', a: a || 'baixo', s: s || 1, f });
  const HULDA = (s, a, f) => D.P(0, 0, { c: '#7a3a6a', b: '#d9b13b', m: 1, v: '#f0e2c8', k: 1, h: 3, a: a || 'baixo', s: s || 1, f });
  const OBREIRO = (i, s, a, f) => D.P(0, 0, { c: ['#a8683a', '#5a7a5a', '#8a7a4a'][i % 3], b: '#5a3a1c', d: i % 2 === 0, h: i % 3, k: 1 + i % 2, a: a || 'baixo', s: s || 1, f });
  const POVO = (i, s, a, f) => D.P(0, 0, { c: ['#5a7a8a', '#a8683a', '#6b8a5a', '#8a5a7a', '#b5903a'][i % 5], b: '#5a3a1c', m: i % 2, v: i % 2 ? '#e9d8b4' : 0, k: (i + 1) % 3, h: i % 3, d: i % 2 === 0, a: a || 'baixo', s: s || .9, f });
  const ROLO = (x, y, s) => D.rolo(x, y, s || .6);
  /* sala do trono: colunas de cedro, degraus e o trono de madeira e ouro */
  const TRONO = '<rect width="320" height="200" fill="#c9a878"/><path d="M0 36 H320 M0 72 H320 M0 108 H320 M60 0 V36 M250 0 V36 M20 36 V72 M296 36 V72 M50 72 V108 M270 72 V108" stroke="#b08f60" stroke-width="1.8"/>' + [40, 280].map((x) => '<rect x="' + (x - 12) + '" y="16" width="24" height="132" fill="#8a4a2a" ' + K + '/><rect x="' + (x - 18) + '" y="8" width="36" height="12" fill="#e8b23a" ' + K + '/><rect x="' + (x - 17) + '" y="140" width="34" height="10" fill="#e8b23a" ' + K + '/><path d="M' + (x - 4) + ' 24 V138" stroke="#fff" stroke-width="2.4" opacity=".25"/>').join('') +
    '<path d="M116 26 H204 V132 H116Z" fill="#7a2f4a" ' + K + '/><path d="M116 40 H204 M116 118 H204" stroke="#f4c66a" stroke-width="3"/><rect y="148" width="320" height="52" fill="#a07a4c"/><path d="M0 148 H320" ' + K + '/><path d="M106 148 H214 L226 164 H94Z" fill="#c69a5e" ' + K + '/><path d="M132 148 V78 Q160 58 188 78 V148Z" fill="#8a5a32" ' + K + '/><path d="M140 142 V84 Q160 70 180 84 V142Z" fill="#e8b23a" ' + K + ' stroke-width="1.8"/><rect x="124" y="112" width="12" height="36" fill="#8a5a32" ' + K + '/><rect x="184" y="112" width="12" height="36" fill="#8a5a32" ' + K + '/>';
  const PATIO = (ceu) => D.ceu(ceu || 'day') + D.nuvem(26, 30, .8) + D.nuvem(244, 26, .7) + '<path d="M0 144 V96 H320 V144Z" fill="#d3b67c" ' + K + '/><path d="M0 112 H320 M0 128 H320 M30 96 V112 M66 112 V128 M24 128 V143 M256 96 V112 M290 112 V128 M264 128 V143" stroke="#b08f55" stroke-width="1.6"/>' + D.templo(160, 142, 1.4) + D.chao(142, '#dcc68e');
  /* dentro do templo, em obras: parede de cedro, piso de tábuas */
  const DENTRO = '<rect width="320" height="200" fill="#a8683a"/>' + [0, 40, 80, 120, 160, 200, 240, 280].map((x) => '<path d="M' + x + ' 0 V150" stroke="#7d4a26" stroke-width="2"/>').join('') + [20, 100, 220, 300].map((x) => '<path d="M' + x + ' 24 q-9 -14 0 -20 q9 6 0 20Z M' + x + ' 24 v96 M' + x + ' 60 q-14 -4 -12 -16 M' + x + ' 60 q14 -4 12 -16 M' + x + ' 92 q-14 -4 -12 -16 M' + x + ' 92 q14 -4 12 -16" fill="none" stroke="#e8b23a" stroke-width="2.4" opacity=".75"/>').join('') + '<rect y="148" width="320" height="52" fill="#c08a52"/><path d="M0 148 H320" ' + K + '/><path d="M0 166 H320 M0 184 H320 M70 148 V166 M200 148 V166 M130 166 V184 M270 166 V184 M40 184 V200 M180 184 V200" stroke="#8f6236" stroke-width="1.6"/>';
  /* o que precisa de conserto: [nome, estragado, pronto] */
  const OBRA = [
    ['A parede rachada', '<rect x="22" y="40" width="58" height="62" fill="#8a7a66" ' + K + '/><path d="M44 40 L52 58 L42 72 L56 86 L48 102 M52 58 L66 64" stroke="#22303c" stroke-width="3" fill="none"/>', '<rect x="22" y="40" width="58" height="62" fill="#d9c49a" ' + K + '/><path d="M22 60 H80 M22 82 H80 M50 40 V60 M36 60 V82 M64 60 V82 M50 82 V102" stroke="#a8925c" stroke-width="2"/>'],
    ['A viga quebrada', '<path d="M98 14 H150 L146 24 H98Z M222 14 H166 L172 24 H222Z" fill="#6b4424" ' + K + '/><path d="M150 14 l4 14 M166 14 l-4 16" stroke="#22303c" stroke-width="2.6"/>', '<rect x="96" y="11" width="128" height="15" fill="#c98a4a" ' + K + '/><path d="M102 18 H218" stroke="#8a5a2a" stroke-width="1.8"/><path d="M118 11 V26 M202 11 V26" stroke="#d9b13b" stroke-width="4"/>'],
    ['A porta caída', '<rect x="132" y="50" width="56" height="98" fill="#3a2a20" ' + K + '/><g transform="rotate(17 188 148)"><rect x="146" y="58" width="42" height="90" fill="#8a5a32" ' + K + '/><path d="M160 58 V148 M174 58 V148" stroke="#5a3a1c" stroke-width="2"/></g>', '<rect x="132" y="50" width="56" height="98" fill="#c98a4a" ' + K + '/><path d="M160 50 V148" stroke="#22303c" stroke-width="2.4"/><rect x="138" y="58" width="16" height="36" fill="none" stroke="#e8b23a" stroke-width="2.4"/><rect x="166" y="58" width="16" height="36" fill="none" stroke="#e8b23a" stroke-width="2.4"/><circle cx="155" cy="106" r="2.6" fill="#ffd54a" ' + K + ' stroke-width="1.4"/><circle cx="165" cy="106" r="2.6" fill="#ffd54a" ' + K + ' stroke-width="1.4"/>'],
    ['O piso solto', '<path d="M206 176 L228 162 L240 170 L216 186Z M244 188 L262 170 L274 178 L256 194Z" fill="#7d5a34" ' + K + '/><path d="M214 190 H262" stroke="#4a3018" stroke-width="7"/>', '<path d="M206 166 H278 V184 H206Z" fill="#dca868" ' + K + '/><path d="M206 175 H278 M242 166 V175 M226 175 V184 M260 175 V184" stroke="#a8743c" stroke-width="1.8"/>'],
    ['O candelabro caído', '<g transform="translate(262 146) rotate(74)"><path d="M0 0 V-52 M-16 -52 Q-16 -30 0 -28 Q16 -30 16 -52" fill="none" stroke="#22303c" stroke-width="7"/><path d="M0 0 V-52 M-16 -52 Q-16 -30 0 -28 Q16 -30 16 -52" fill="none" stroke="#b9983a" stroke-width="3.6"/></g>', '<g transform="translate(262 148)"><path d="M-14 0 H14 M0 0 V-62 M-10 -62 Q-10 -36 0 -34 Q10 -36 10 -62 M-20 -62 Q-20 -28 0 -24 Q20 -28 20 -62 M-30 -62 Q-30 -20 0 -14 Q30 -20 30 -62" fill="none" stroke="#22303c" stroke-width="6.4"/><path d="M-14 0 H14 M0 0 V-62 M-10 -62 Q-10 -36 0 -34 Q10 -36 10 -62 M-20 -62 Q-20 -28 0 -24 Q20 -28 20 -62 M-30 -62 Q-30 -20 0 -14 Q30 -20 30 -62" fill="none" stroke="#ffd54a" stroke-width="3.2"/>' + [-30, -20, -10, 0, 10, 20, 30].map((x) => '<path d="M' + x + ' -64 q-4 -6 0 -11 q4 5 0 11Z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.2"/>').join('') + '</g>']];
  const AREA = [[22, 40, 58, 62], [96, 8, 128, 26], [130, 48, 72, 100], [204, 158, 76, 40], [212, 74, 100, 72]];
  /* depósito do templo: baús, potes e cestos, tudo com pó */
  const DEPOSITO = '<rect width="320" height="200" fill="#7a6450"/><path d="M0 34 H320 M0 68 H320 M0 102 H320 M0 136 H320 M50 0 V34 M170 0 V34 M290 0 V34 M110 34 V68 M230 34 V68 M40 68 V102 M280 68 V102 M100 102 V136 M220 102 V136" stroke="#655140" stroke-width="1.8"/><path d="M136 0 H184 L250 200 H70Z" fill="#fff3c8" opacity=".16"/><rect y="150" width="320" height="50" fill="#5a4636"/><path d="M0 150 H320" ' + K + '/><path d="M8 18 q10 8 26 2 M8 18 q2 16 -4 28 M8 18 q16 10 20 24" stroke="#d9d4c8" stroke-width="1.4" fill="none" opacity=".6"/>';
  const GUARDADO = [
    ['Baú', (a) => '<path d="M-22 0 V-22 H22 V0Z" fill="#8a5a32" ' + K + '/>' + (a ? '<path d="M-22 -22 L-26 -44 H18 L22 -22Z" fill="#6b4424" ' + K + '/><path d="M-19 -22 H19" stroke="#2f2018" stroke-width="6"/>' : '<path d="M-23 -22 Q-20 -36 0 -36 Q20 -36 23 -22Z" fill="#6b4424" ' + K + '/><rect x="-4" y="-27" width="8" height="10" fill="#d9b13b" ' + K + ' stroke-width="1.6"/>')],
    ['Pote', (a) => '<path d="M-13 0 Q-22 -14 -17 -34 Q-14 -42 -9 -44 H9 Q14 -42 17 -34 Q22 -14 13 0Z" fill="#c27c4a" ' + K + '/><path d="M-18 -28 H18" stroke="#8a5230" stroke-width="2"/>' + (a ? '<ellipse cy="-44" rx="10" ry="3.6" fill="#2f2018" ' + K + '/>' : '<path d="M-12 -44 Q0 -54 12 -44Z" fill="#a8683a" ' + K + '/>')],
    ['Cesto', (a) => D.cesto(0, 0, 1.1) + (a ? '' : '<path d="M-23 -18 Q0 -36 23 -18Z" fill="#b08550" ' + K + '/>')],
    ['Caixa de madeira', (a) => '<rect x="-20" y="-26" width="40" height="26" fill="#a8743c" ' + K + '/><path d="M-20 -13 H20" stroke="#7a5026" stroke-width="2"/>' + (a ? '<path d="M-20 -26 H20" stroke="#2f2018" stroke-width="6"/><path d="M20 -26 L34 -40" stroke="#22303c" stroke-width="7"/><path d="M20 -26 L34 -40" stroke="#a8743c" stroke-width="3.4"/>' : '<rect x="-23" y="-33" width="46" height="8" fill="#8a5a2a" ' + K + '/>')],
    ['Fardo de pano', (a) => a ? '<path d="M-28 0 Q-20 -12 0 -9 Q20 -12 28 0Z" fill="#a89a80" ' + K + '/>' : '<path d="M-20 0 Q-26 -20 -8 -27 L-12 -38 L0 -32 L12 -38 L8 -27 Q26 -20 20 0Z" fill="#b5a88c" ' + K + '/><path d="M-9 -27 H9" stroke="#7a5026" stroke-width="3.4"/>']];
  /* ídolos: bonecos de barro, pedra e madeira que não falam nem ouvem (Salmos 115:4-7) */
  const IDOLO = (i) => ['<path d="M-13 0 V-10 H13 V0Z" fill="#8a7a66" ' + K + '/><path d="M-9 -10 Q-13 -28 -7 -34 H7 Q13 -28 9 -10Z" fill="#b5673a" ' + K + '/><circle cy="-42" r="9" fill="#b5673a" ' + K + '/><path d="M-5 -43 h4 M1 -43 h4 M-3 -37 h6" stroke="#22303c" stroke-width="1.8"/>',
    '<path d="M-14 0 V-8 H14 V0Z" fill="#6b4424" ' + K + '/><path d="M-6 -8 V-50 L0 -58 L6 -50 V-8Z" fill="#9a6a3a" ' + K + '/><path d="M-6 -22 H6 M-6 -36 H6" stroke="#5a3a1c" stroke-width="2"/><path d="M-3 -46 h2 M1 -46 h2" stroke="#22303c" stroke-width="1.8"/>',
    '<path d="M-22 0 V-6 H22 V0Z" fill="#8a7a66" ' + K + '/><path d="M-14 -6 V-18 M-7 -6 V-16 M8 -6 V-16 M14 -6 V-18" stroke="#22303c" stroke-width="4.4"/><path d="M-19 -26 Q-12 -32 6 -29 L14 -36 L22 -30 L20 -20 Q10 -14 -14 -16 Q-20 -18 -19 -26Z" fill="#d9b13b" ' + K + '/><path d="M12 -36 l-3 -7 M19 -34 l4 -6" stroke="#22303c" stroke-width="2.6"/>'][i % 3];
  const COLUNA = (x) => '<rect x="' + (x - 13) + '" y="26" width="26" height="126" fill="#c98a3a" ' + K + '/><path d="M' + (x - 5) + ' 30 V148 M' + (x + 5) + ' 30 V148" stroke="#8f5a20" stroke-width="1.8"/><path d="M' + (x - 19) + ' 26 Q' + (x - 22) + ' 6 ' + x + ' 6 Q' + (x + 22) + ' 6 ' + (x + 19) + ' 26Z" fill="#e8b23a" ' + K + '/><rect x="' + (x - 18) + '" y="146" width="36" height="9" fill="#a8743c" ' + K + '/>';
  const PASCOA = '<path d="M46 166 H274 L292 188 H28Z" fill="#e9dcc0" ' + K + '/><path d="M36 182 H284" stroke="#a8432f" stroke-width="2.6"/>' + [[78, 176], [160, 178], [238, 176]].map(([x, y]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="5" fill="#e0ae6a" ' + K + ' stroke-width="1.8"/><path d="M' + (x - 9) + ' ' + (y - 1) + ' h3 M' + (x - 2) + ' ' + (y + 1) + ' h3 M' + (x + 6) + ' ' + (y - 1) + ' h3" stroke="#9a6a34" stroke-width="1.6"/>').join('') + [[116, 176], [200, 176]].map(([x, y]) => '<path d="M' + (x - 7) + ' ' + (y - 14) + ' h14 l-2 14 q-5 3 -10 0Z" fill="#b5673a" ' + K + ' stroke-width="1.8"/>').join('') + '<path d="M134 178 q4 -8 8 0 q4 -8 7 0Z M216 178 q4 -8 8 0Z" fill="#6cb04e" ' + K + ' stroke-width="1.4"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: TRONO + g(160, 154, REIZINHO(1.02, 'segura')) + g(84, 194, SAFA(1.5, 'aponta')) + g(244, 194, HULDA(1.4, 'segura', true)),
        titulo: T('Um rei de oito anos'), fala: T('Josias tinha só oito anos quando virou rei em Jerusalém. O avô dele e o pai dele tinham enchido a terra de ídolos, e quase ninguém se lembrava mais da Lei de Deus. Mas Josias quis fazer o que era certo.'), ref: '2 Reis 22:1-2', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('dawn') + D.sol(52, 60, 17) + D.raios(52, 60, '#fff', .25) + D.morros(118, '#d6cf9c', '#b9b878') + D.templo(228, 134, .95) + D.muralha(150, 146, 168, 14, '#d3b67c') + D.chao(144, '#dcc68e') + g(108, 194, REIZINHO(1.75, 'ora')),
        sub: T('Ainda jovem'), pergunta: T('Quando tinha uns dezesseis anos, Josias tomou a decisão mais importante da sua vida. Qual foi?'),
        opcoes: [T('Buscar o Deus de Davi'), T('Construir um palácio maior'), T('Fugir de Jerusalém')], certa: 0, ref: '2 Crônicas 34:3',
        explica: T('Ninguém é novo demais para buscar a Deus. Josias escolheu um caminho diferente do que tinha visto em casa.') });
      if (!c.vivo()) return;
      const NO = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('A casa de Deus em obras'), ref: '2 Reis 22:3-7', titulo: T('Conserte o templo'), total: NO,
        texto: T('O templo que Salomão construiu estava velho e estragado. Josias mandou chamar carpinteiros, construtores e pedreiros. Toque em cada estrago para consertar.'),
        fim: { titulo: T('Como novo!'), texto: T('Os trabalhadores eram tão honestos que ninguém precisava conferir o dinheiro deles.') },
        desenho: (n, feitos) => ({
          fundo: DENTRO + OBRA.map((o, i) => (i >= NO || feitos.includes(i)) ? (i >= NO && i === 4 ? '' : o[2]) : '').join('') + g(38, 196, OBREIRO(0, 1.24, n >= NO ? 'cima' : 'aponta')) + g(108, 196, OBREIRO(1, 1.2, n >= NO ? 'cima' : 'segura')) + (n >= NO ? g(302, 197, OBREIRO(2, 1.1, 'cima', true)) : ''),
          alvos: OBRA.slice(0, NO).map((o, i) => ({ i, nome: T(o[0]), area: AREA[i], svg: o[1] })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const NB = [3, 4, 5][nv], bx = (i) => NB === 3 ? [70, 150, 230][i] : NB === 4 ? [44, 112, 178, 244][i] : [34, 88, 144, 200, 256][i];
      await Painel.tocar(el, { sub: T('O que será que tem aqui?'), ref: '2 Reis 22:8', titulo: T('Procure no depósito'), total: NB,
        texto: T('Durante a obra, o sumo sacerdote Hilquias mexeu nas coisas guardadas havia muitos anos. Toque em cada uma para abrir. Uma delas esconde um tesouro!'),
        fim: { titulo: T('"Achei o livro da Lei!"'), texto: T('Era um rolo antigo, com as palavras que Deus deu a Moisés. A palavra de Deus tinha ficado esquecida dentro da própria casa de Deus!') },
        desenho: (n, feitos) => ({
          fundo: DEPOSITO + feitos.map((i) => g(bx(i), 188, GUARDADO[i][1](true)) + (n >= NB && i === feitos[NB - 1] ? '' : D.an('an-pisca', '<g fill="#e9e2d0" opacity=".7"><circle cx="' + (bx(i) - 8) + '" cy="138" r="2.4"/><circle cx="' + (bx(i) + 6) + '" cy="130" r="3"/><circle cx="' + (bx(i) + 12) + '" cy="142" r="2"/></g>'))).join('') + (n >= NB ? '' : g(298, 194, HILQUIAS(1.36, 'aponta', true))) +
            (n >= NB ? '<circle cx="160" cy="72" r="62" fill="#fff3b0" opacity=".22"/>' + D.raios(160, 72, '#fff3b0', .22) + ROLO(160, 72, 2) + g(298, 194, HILQUIAS(1.36, 'cima', true)) : ''),
          alvos: Array.from({ length: NB }, (_, i) => ({ i, nome: T(GUARDADO[i][0]), area: [bx(i) - 26, 136, 52, 54], svg: g(bx(i), 188, GUARDADO[i][1](false)) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TRONO + g(76, 194, SAFA(1.6, 'segura')) + ROLO(76, 154, .8) + g(196, 192, REI(1.6, 'abertos', true)) + '<path d="M190 128 L196 144 L191 156 L199 172" stroke="#fbe6c8" stroke-width="4" fill="none"/><path d="M190 128 L196 144 L191 156 L199 172" stroke="#22303c" stroke-width="1.4" fill="none"/>',
        sub: T('O rei escuta'), pergunta: T('O escrivão Safã leu o livro para o rei. Josias rasgou a própria roupa. Por quê?'),
        opcoes: [T('Porque ficou triste: o povo não obedecia a Deus havia muito tempo'), T('Porque a roupa era velha'), T('Porque não gostou do livro')], certa: 0, ref: '2 Reis 22:10-13',
        explica: T('Rasgar a roupa era um jeito de mostrar muita tristeza. O rei poderia ter mandado guardar o livro de novo, mas quis saber como voltar para Deus.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.casa(0, 150, 70, 70, '#e3c894') + D.casa(74, 150, 56, 54, '#f1dcae') + '<rect x="196" y="44" width="124" height="106" fill="#ead3a2" ' + K + '/><rect x="190" y="38" width="136" height="9" fill="#c9a66a" ' + K + '/><path d="M226 150 V92 Q244 74 262 92 V150Z" fill="#6b4a2c" ' + K + '/><rect x="282" y="72" width="20" height="18" fill="#4a3826" ' + K + '/>' + D.chao(148, '#d8c28c') + g(232, 194, HULDA(1.65, 'aponta', true)) + g(60, 194, HILQUIAS(1.5, 'segura')) + g(120, 194, SAFA(1.5, 'segura')) + ROLO(120, 157, .72),
        sub: T('A mensagem de Deus'), pergunta: T('Josias mandou perguntar a Deus o que fazer. Quem deu a resposta de Deus ao sacerdote e ao escrivão?'),
        opcoes: [T('A profetisa Hulda'), T('O rei do Egito'), T('Um adivinho dos ídolos')], certa: 0, ref: '2 Reis 22:14-20',
        explica: T('Hulda morava em Jerusalém e falava com coragem o que Deus mandava. Ela disse que a desobediência teria consequências, mas que Deus tinha ouvido Josias, porque o coração dele era humilde.') });
      if (!c.vivo()) return;
      const NI = [3, 4, 5][nv], ix = (i) => NI === 3 ? [64, 160, 256][i] : NI === 4 ? [46, 118, 202, 274][i] : [36, 98, 160, 222, 284][i];
      await Painel.tocar(el, { sub: T('Só Deus é Deus'), ref: '2 Reis 23:4-6', titulo: T('Tire os ídolos'), total: NI,
        texto: T('Havia ídolos até dentro do templo: bonecos de barro, madeira e metal, que não ouvem nem falam. O rei mandou tirar todos. Toque em cada um.'),
        fim: { titulo: T('O templo está limpo'), texto: T('Josias tirou os ídolos do templo, da cidade e de toda a terra. O lugar do coração é só de Deus.') },
        desenho: (n, feitos) => ({
          fundo: PATIO(n >= NI ? 'gold' : 'day') + (n >= NI ? [] : feitos).map((i) => D.an('an-pisca', '<path d="M' + ix(i) + ' 156 l4 9 l10 1 l-8 6 l3 9 l-9 -5 l-9 5 l3 -9 l-8 -6 l10 -1Z" fill="#ffd54a" ' + K + ' stroke-width="1.6"/>')).join('') + (n >= NI ? g(160, 195, REI(1.36, 'cima')) + g(70, 196, POVO(0, 1.2, 'cima')) + g(250, 196, POVO(1, 1.2, 'cima', true)) : ''),
          alvos: Array.from({ length: NI }, (_, i) => ({ i, nome: T('Ídolo {n}', { n: i + 1 }), area: [ix(i) - 26, 122, 52, 72], svg: g(ix(i), 190, '<g transform="scale(1.12)">' + IDOLO(i) + '</g>') })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: PATIO('day') + COLUNA(56) + g(110, 194, REI(1.6, 'segura')) + ROLO(110, 154, .9) + [0, 1, 2, 3].map((i) => g(188 + i * 36, 196 - i % 2 * 5, POVO(i, 1.2, i % 2 ? 'ora' : 'baixo', true))).join(''),
        sub: T('Todos juntos, do menor ao maior'), titulo: T('Monte a promessa do povo'), texto: T('Em pé, junto à coluna do templo, o rei leu o livro para todo o povo. Depois fizeram uma aliança com Deus. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Vamos seguir o Senhor'), T('com todo o coração'), T('e com toda a alma.')] : [T('Vamos seguir o Senhor'), T('e guardar os seus mandamentos'), T('com todo o coração'), T('e com toda a alma,'), T('como está escrito neste livro.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dusk') + D.lua(270, 40) + D.estrelas(18, 9, 70) + D.casa(4, 140, 70, 60, '#b8a07a') + D.casa(246, 140, 70, 54, '#b8a07a') + D.templo(160, 132, .8) + '<rect y="138" width="320" height="62" fill="#9a8460"/><circle cx="160" cy="150" r="120" fill="#ffd98a" opacity=".14"/>' + g(58, 172, POVO(2, 1.2, 'segura')) + g(106, 170, POVO(1, 1.16, 'segura')) + g(160, 170, REI(1.34, 'abertos')) + g(214, 170, POVO(3, 1.16, 'segura', true)) + g(262, 172, POVO(4, 1.2, 'segura', true)) + PASCOA,
        titulo: T('A festa que estava esquecida'), fala: T('No livro estava escrito como celebrar a Páscoa, para lembrar o dia em que Deus tirou o povo do Egito. Josias chamou todos para a festa. Desde o tempo dos juízes não se via uma Páscoa como aquela!'), ref: '2 Reis 23:21-23' });
      if (!c.vivo()) return;
      const pares = [
        [T('Josias'), T('O rei que buscou a Deus ainda jovem'), T('A Bíblia diz que nenhum outro rei se voltou para Deus como ele, de todo o coração.'), '2 Reis 23:25'],
        [T('Hilquias'), T('O sacerdote que achou o livro'), T('Ele encontrou o rolo da Lei no templo.'), '2 Reis 22:8'],
        [T('Hulda'), T('A profetisa que deu a mensagem de Deus'), T('O sumo sacerdote e os homens do rei foram até a casa dela para ouvir.'), '2 Reis 22:14'],
        [T('Safã'), T('O escrivão que leu o livro para o rei'), T('Sem a leitura de Safã, o rei não teria ouvido a palavra de Deus.'), '2 Reis 22:10']];
      erros += await Painel.ligar(el, { arte: PATIO('day') + g(50, 194, HILQUIAS(1.4, 'segura')) + ROLO(50, 159, .74) + g(122, 194, REI(1.5, 'aponta')) + g(198, 194, HULDA(1.4, 'segura', true)) + g(268, 194, SAFA(1.45, 'baixo', true)),
        sub: T('Cada um fez a sua parte'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('josias'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: PATIO('gold') + D.raios(160, 70, '#fff', .3) + g(160, 194, REI(1.8, 'segura')) + ROLO(160, 149, 1) + g(80, 194, POVO(1, 1.4, 'cima')) + g(240, 194, POVO(0, 1.4, 'cima', true)),
        titulo: T('Um livro para abrir todo dia'), texto: T('Josias achou a palavra de Deus, ouviu e obedeceu. Você tem uma Bíblia em casa? Não a deixe esquecida: abra, leia um pouco e pergunte a Deus o que fazer.'),
        verso: T('A tua palavra é lâmpada para os meus pés e luz para o meu caminho.'), ref: 'Salmos 119:105', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
