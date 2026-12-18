/* A jornada de Moisés (Êxodo 2–40). Grande aventura em etapas:
   1. O cesto no Nilo (2:3-10). 2. A sarça ardente (3:2-10). 3. "Deixe o meu povo ir" e a saída do Egito (5:1, 12:31).
   4. O mar se abre (14:21-22). 5. Caminhos do deserto (motor mundo, labirinto): a coluna de nuvem guia o povo até Mara,
   Elim e o monte Sinai (13:21, 15:23-27, 19:1-2). 6. O maná (motor arcade, 16:13-31). 7. Os dez mandamentos (montar, 20:1-17).
   8. O tabernáculo (motor construir, 25–27 e 40:17-33). Detalhes: cesto de junco calafetado com betume (2:3), maná branco como
   semente de coentro e com gosto de bolo de mel (16:31), o que sobrava para o outro dia dava bichos (16:20), Elim com doze fontes e
   setenta palmeiras (15:27), a arca com os dois querubins de ouro (25:18-20), o candelabro de sete lâmpadas (25:31-37), a mesa
   com os pães da Presença (25:30), o altar do incenso diante do véu (30:6), a bacia e o altar de bronze no pátio (40:29-30). */
Jogos.registrar('moises', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const k1 = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const OURO = '#e3b23c', BRONZE = '#b87333';
  /* Moisés: tinha 80 anos quando falou com o faraó (7:7); cajado na mão (4:2) */
  const MOISES = (s, a, f) => D.P(0, 0, { c: '#8a6a4a', b: '#c94f4f', k: 1, h: 3, d: true, a: a || 'cajado', s: s || .6, f });
  const POVO = (i, s, a) => D.P(0, 0, { c: ['#4f7a9a', '#a0702c', '#7a2f2a', '#6b8a5a', '#c9a46a', '#7f6bb0'][i % 6], b: ['#efe3c8', '#5e3b1d'][i % 2], k: i % 3, h: i % 2, m: i % 3 === 1, v: i % 3 === 1 ? '#d9c9a8' : undefined, d: i % 3 === 0, a: a || 'baixo', s: s || .5 });
  const PAPIRO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M0 0 V-30 M-5 0 Q-6 -16 -9 -26 M5 0 Q6 -16 9 -24" stroke="#5c8a3a" stroke-width="1.8" fill="none"/>' +
    [[0, -30], [-9, -26], [9, -24]].map(([a, b]) => '<path d="M' + a + ' ' + b + ' l-6 -6 M' + a + ' ' + b + ' l0 -8 M' + a + ' ' + b + ' l6 -6 M' + a + ' ' + b + ' l-3 -8 M' + a + ' ' + b + ' l3 -8" stroke="#7aa84f" stroke-width="1.4"/>').join('') + '</g>';
  /* cesto de junco calafetado (2:3), com o bebê */
  const CESTINHO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-22 -8 Q-24 6 0 8 Q24 6 22 -8Z" fill="#b08a4a" ' + K + '/>' +
    '<path d="M-20 -2 Q0 4 20 -2 M-16 3 Q0 8 16 3" stroke="#7d5a2a" stroke-width="1.4" fill="none"/><path d="M-22 -8 Q0 -14 22 -8" fill="none" stroke="#3a2a1e" stroke-width="3"/>' +
    '<circle cx="-6" cy="-12" r="6" fill="#e8b48a" ' + k1 + '/><path d="M-9 -12 q1.5 1 3 0" stroke="#22303c" stroke-width="1" fill="none"/><path d="M-2 -10 Q8 -14 16 -9" fill="#efe3c8" ' + k1 + '/></g>';
  /* a sarça que ardia e não se consumia (3:2) */
  const SARCA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + D.arbusto(0, 0, 1.2) + D.fogo(0, -14, .9) + '<circle cx="0" cy="-20" r="34" fill="#ffd54a" opacity=".18"/></g>';
  /* coluna de nuvem (de dia) ou de fogo (de noite), 13:21 */
  const COLUNA = (x, y, s, fogo) => {
    let g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="an-pulsa">';
    for (let i = 0; i < 6; i++) g += '<ellipse cx="' + (i % 2 ? 4 : -4) + '" cy="' + (-10 - i * 18) + '" rx="' + (16 - i) + '" ry="12" fill="' + (fogo ? ['#ffb23a', '#ff8a3a'][i % 2] : ['#ffffff', '#eef3f8'][i % 2]) + '" ' + k1 + ' opacity=".92"/>';
    return g + '</g></g>';
  };
  /* o maná, miúdo e redondo como semente de coentro (16:14, 31) */
  const MANA = '<g><circle cx="-4" cy="1" r="4.2" fill="#fbf7ea" ' + k1 + '/><circle cx="4" cy="-1" r="4.6" fill="#fffdf4" ' + k1 + '/><circle cx="0" cy="-6" r="3.8" fill="#f5efdc" ' + k1 + '/><circle cx="2.6" cy="-2.4" r="1.1" fill="#fff"/></g>';
  const CODORNIZ = '<g><ellipse cx="0" cy="0" rx="10" ry="6.5" fill="#a07a4a" ' + k1 + '/><circle cx="8" cy="-5" r="4" fill="#a07a4a" ' + k1 + '/><path d="M12 -5 l3 1 -3 1" fill="#e3b23c" stroke="#22303c" stroke-width="1"/><circle cx="9" cy="-6" r=".9" fill="#22303c"/>' +
    '<path d="M-4 -2 q4 -5 9 -1" stroke="#6b4a2c" stroke-width="1.4" fill="none"/><path d="M-10 0 l-5 -3 1 5Z" fill="#8a6a42" ' + k1 + '/></g>';
  const BICHADO = '<g><ellipse cx="0" cy="0" rx="9" ry="6" fill="#b4a57e" ' + k1 + '/><path d="M-5 -1 q2 -3 4 0 t4 0 M-2 3 q2 -2 4 0" stroke="#f2ece0" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
    '<path d="M-4 -9 q-2 -3 0 -6 M2 -9 q2 -3 0 -6" stroke="#7a8a3a" stroke-width="1.4" fill="none"/></g>';
  /* peças do tabernáculo */
  const ARCA = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-22 -4 H22" stroke="#8a5a32" stroke-width="3"/><rect x="-15" y="-15" width="30" height="15" fill="' + OURO + '" ' + k1 + '/><rect x="-16" y="-18" width="32" height="4" fill="#f2cf5b" ' + k1 + '/>' +
    '<path d="M-14 -18 Q-16 -28 -6 -30 Q-10 -24 -3 -20Z M14 -18 Q16 -28 6 -30 Q10 -24 3 -20Z" fill="#f2cf5b" ' + k1 + '/><path d="M-12 -8 H12" stroke="#b8862e" stroke-width="1"/></g>';
  const CANDELABRO = (x, y) => {
    let g = '<g transform="translate(' + x + ' ' + y + ')"><path d="M-6 0 H6 L3 -4 H-3Z" fill="' + OURO + '" ' + k1 + '/><path d="M0 -4 V-30" stroke="' + OURO + '" stroke-width="3"/>';
    [6, 11, 16].forEach((w) => { g += '<path d="M-' + w + ' -30 Q-' + w + ' -' + (30 - w * .9).toFixed(1) + ' 0 -' + (30 - w * .9 - 2).toFixed(1) + ' Q' + w + ' -' + (30 - w * .9).toFixed(1) + ' ' + w + ' -30" fill="none" stroke="' + OURO + '" stroke-width="2.4"/>'; });
    [-16, -11, -6, 0, 6, 11, 16].forEach((px) => { g += '<path d="M' + (px - 2) + ' -30 h4 l-1 2 h-2Z" fill="' + OURO + '" stroke="#22303c" stroke-width=".8"/><path d="M' + px + ' -31 q-2 -3 0 -6 q2 3 0 6Z" fill="#ffb23a" stroke="#c9561a" stroke-width=".6"/>'; });
    return g + '</g>';
  };
  const MESA = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-13 0 V-14 M13 0 V-14" stroke="' + OURO + '" stroke-width="3"/><rect x="-16" y="-17" width="32" height="4" fill="' + OURO + '" ' + k1 + '/>' +
    [-8, 8].map((px) => [0, 1, 2].map((i) => '<ellipse cx="' + px + '" cy="' + (-19.5 - i * 3.4) + '" rx="6" ry="2.2" fill="#e3a857" stroke="#22303c" stroke-width=".9"/>').join('')).join('') + '</g>';
  const INCENSO = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-7" y="-20" width="14" height="20" fill="' + OURO + '" ' + k1 + '/><path d="M-8 -20 v-3 h3 v3 M5 -20 v-3 h3 v3" fill="' + OURO + '" ' + k1 + '/>' +
    '<path d="M0 -22 q-4 -6 0 -10 q4 -5 0 -10" stroke="#c9c4d6" stroke-width="2" fill="none" opacity=".9"/></g>';
  const BACIA = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-6 0 H6 L3 -10 H-3Z" fill="' + BRONZE + '" ' + k1 + '/><path d="M-14 -12 Q0 -2 14 -12Z" fill="' + BRONZE + '" ' + k1 + '/><ellipse cx="0" cy="-12" rx="14" ry="3" fill="#7cc6f2" ' + k1 + '/></g>';
  const ALTAR = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-15" y="-18" width="30" height="18" fill="' + BRONZE + '" ' + k1 + '/><path d="M-16 -18 v-4 h4 v4 M12 -18 v-4 h4 v4" fill="' + BRONZE + '" ' + k1 + '/>' +
    '<path d="M-15 -9 H15 M-5 -18 V0 M5 -18 V0" stroke="#7d4a1f" stroke-width="1"/>' + D.fogo(0, -18, .45) + '</g>';
  let atual = null, maze = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const NILO = D.ceu('day') + D.sol(40, 34, 14) + '<path d="M0 104 H320 V200 H0Z" fill="#e4c98c"/><path d="M0 128 Q160 118 320 130 V200 H0Z" fill="#4f9bd0" ' + K + ' stroke-width="1.5"/>' +
      [30, 60, 250, 280, 300].map((x, i) => PAPIRO(x, 140 + (i % 2) * 6, .9)).join('') + '<path d="M60 150 q10 -3 20 0 M210 166 q10 -3 20 0" stroke="#d8eefa" stroke-width="1.5" fill="none"/>';
    const DESERTO = D.ceu('desert') + D.deserto(128) + D.morros(132, '#d9b77a', '#c9a066');
    (async () => {
      await Painel.conversa(el, { arte: NILO + CESTINHO(150, 158, 1.1) + '<g transform="translate(232 128)">' + D.P(0, 0, { c: '#f4f1e6', b: '#d9b13b', k: 2, m: 1, h: 1, s: .75, a: 'abertos' }) + '</g>' +
          '<g transform="translate(70 124)">' + D.P(0, 0, { c: '#a0702c', k: 1, m: 1, v: '#d9c9a8', s: .5 }) + '</g>',
        titulo: T('A jornada de Moisés'), fala: T('A mãe de Moisés escondeu o bebê num cesto de junco no rio Nilo. A filha do faraó o encontrou e o criou como filho, com o nome de Moisés.'), ref: 'Êxodo 2:3-10', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: DESERTO + D.ovelha(40, 178, .5) + D.ovelha(64, 184, .45, true) + SARCA(216, 178, 1) + '<g transform="translate(130 188)">' + MOISES(.9, 'abertos') + '</g>' +
          '<path d="M150 192 l8 -3 4 3 -9 2Z M160 194 l8 -3 4 3 -9 2Z" fill="#8a5a32" stroke="#22303c" stroke-width="1"/>',
        titulo: T('A sarça ardente'), quem: T('Deus'), fala: T('Tire as sandálias dos pés, pois o lugar em que você está é terra santa. Vá, eu o envio para tirar o meu povo do Egito.'), ref: 'Êxodo 3:5-10', botao: T('Continuar') });
      if (!c.vivo()) return;
      const PALACIO = '<rect width="320" height="200" fill="#e9d6a8"/>' + [30, 100, 220, 290].map((x) => '<rect x="' + (x - 9) + '" y="20" width="18" height="150" fill="#f3e6c8" ' + K + '/><path d="M' + (x - 14) + ' 20 Q' + x + ' 6 ' + (x + 14) + ' 20Z" fill="#7aa84f" ' + K + ' stroke-width="2"/>').join('') + '<path d="M0 170 H320 V200 H0Z" fill="#c9a66a"/>';
      await Painel.conversa(el, { arte: PALACIO + '<g transform="translate(226 190)">' + D.P(0, 0, { c: '#f4f1e6', b: '#3a6fb0', k: 2, v: '#e6c25a', s: .85, f: true }) + '<g transform="scale(.85)"><path d="M-12 -45 L-13 -33 M12 -45 L13 -33" stroke="#3a6fb0" stroke-width="2"/><path d="M-7.5 -38 Q0 -31 7.5 -38" stroke="#d9b13b" stroke-width="3.2" fill="none"/></g></g><g transform="translate(110 192)">' + MOISES(.85, 'aponta') + '</g><g transform="translate(76 192)">' + D.P(0, 0, { c: '#5e6e86', b: '#c9a46a', k: 1, h: 3, d: true, s: .78 }) + '</g>',
        titulo: T('Deixe o meu povo ir'), quem: T('Moisés'), fala: T('Assim diz o Senhor, o Deus de Israel: Deixe o meu povo ir!'), ref: 'Êxodo 5:1', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(30, 3, 100) + '<path d="M0 140 H320 V200 H0Z" fill="#7a6a52"/>' + D.casa(30, 150, 60, 40, '#c9a46a') +
          '<path d="M44 112 V150 M76 112 V150 M44 112 H76" stroke="#b5352a" stroke-width="4"/>' + [0, 1, 2, 3, 4].map((i) => '<g transform="translate(' + (140 + i * 30) + ' ' + (184 - (i % 2) * 4) + ')">' + POVO(i, .6, i === 2 ? 'segura' : 'baixo') + '</g>').join(''),
        titulo: T('A noite da Páscoa'), fala: T('O faraó não quis ouvir, e Deus mandou dez pragas sobre o Egito. Na noite da Páscoa, o povo marcou as portas com o sangue do cordeiro e saiu livre do Egito.'), ref: 'Êxodo 12:21-31', botao: T('Continuar') });
      if (!c.vivo()) return;
      const MAR = D.ceu('day') + '<path d="M0 60 H100 Q118 130 104 200 H0Z" fill="#2f86c6" ' + K + '/><path d="M320 60 H220 Q202 130 216 200 H320Z" fill="#2f86c6" ' + K + '/>' +
        '<path d="M100 60 Q160 52 220 60 Q206 130 216 200 H104 Q118 130 100 60Z" fill="#e7c98a"/>' + [80, 110, 140].map((y) => '<path d="M10 ' + y + ' q20 -8 40 0 t40 0 M230 ' + y + ' q20 -8 40 0 t40 0" stroke="#bfe0f5" stroke-width="2" fill="none"/>').join('') +
        COLUNA(160, 70, .7) + [0, 1, 2, 3].map((i) => '<g transform="translate(' + (146 + (i % 2) * 26) + ' ' + (120 + i * 22) + ')">' + POVO(i + 1, .45 + i * .06) + '</g>').join('') + '<g transform="translate(160 198)">' + MOISES(.85, 'cima') + '</g>';
      await Painel.conversa(el, { arte: MAR, titulo: T('O mar se abriu'), fala: T('Moisés estendeu a mão sobre o mar, e o Senhor abriu um caminho. O povo passou em terra seca, com uma parede de água de cada lado.'), ref: 'Êxodo 14:21-22', botao: T('Seguir pelo deserto') });
      if (!c.vivo()) return;
      await deserto();
      if (!c.vivo()) return;
      await mana();
      if (!c.vivo()) return;
      const SINAI = D.ceu('storm') + '<path d="M10 200 L62 122 L88 134 L124 76 L160 40 L182 66 L204 54 L246 126 L268 118 L314 200Z" fill="#9a6a52" ' + K + '/><path d="M160 40 L182 66 L204 54 L246 126 L268 118 L314 200 H190 L176 110Z" fill="#7d5442"/><path d="M70 160 l16 -14 l10 8 M120 120 l12 -16 l8 10 M220 150 l14 -10" stroke="#5e3b2a" stroke-width="2" fill="none"/>' + '<ellipse cx="160" cy="54" rx="70" ry="22" fill="#5a5870" opacity=".85"/>' + D.fogo(160, 56, .8) +
        '<path d="M100 24 l-10 18 h8 l-6 14" stroke="#ffd54a" stroke-width="3" fill="none"/>' + D.tabuas(160, 112, .9);
      await Painel.conversa(el, { arte: SINAI + '<g transform="translate(160 196)">' + MOISES(.8, 'cima') + '</g>' + [0, 1, 2].map((i) => '<g transform="translate(' + (40 + i * 22) + ' ' + (196 - i * 2) + ')">' + POVO(i, .5) + '</g>').join(''),
        titulo: T('No monte Sinai'), fala: T('O Senhor desceu sobre o monte Sinai no fogo, com trovões e som de trombeta. Ele deu a Moisés duas tábuas de pedra com a sua lei.'), ref: 'Êxodo 19:18-20', botao: T('Continuar') });
      if (!c.vivo()) return;
      const LEIS = [T('Não ter outros deuses'), T('Não fazer ídolos'), T('Não usar o nome de Deus em vão'), T('Guardar o dia de descanso'), T('Honrar pai e mãe'),
        T('Não matar'), T('Não adulterar'), T('Não roubar'), T('Não mentir contra o próximo'), T('Não cobiçar')];
      erros += await Painel.montar(el, { arte: D.ceu('day') + '<path d="M0 150 H320 V200 H0Z" fill="#c9a066"/>' + D.tabuas(160, 170, 2.6), sub: T('As duas tábuas da lei'),
        titulo: nv === 0 ? T('Monte o primeiro mandamento') : T('Os dez mandamentos'),
        texto: nv === 0 ? T('Toque nas partes na ordem certa.') : T('Toque nos mandamentos na ordem em que Deus os deu.'),
        partes: nv === 0 ? [T('Não tenha'), T('outros deuses'), T('além de mim.')] : nv === 1 ? LEIS.slice(0, 5) : LEIS });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.deserto(130) + D.tenda(60, 160, .8, '#7a5a3a') + D.tenda(270, 162, .7, '#8a6a4a') + '<g transform="translate(150 190)">' + MOISES(.85, 'abertos') + '</g>' + '<path d="M196 190 h40 l-6 -14 h-28Z" fill="#c9a24a" ' + K + ' stroke-width="1.8"/>' + '<path d="M240 190 l20 -26 l20 26Z" fill="#7f6bb0" ' + K + ' stroke-width="1.8"/>',
        titulo: T('O tabernáculo'), quem: T('Deus'), fala: T('Façam para mim um santuário, e eu habitarei no meio deles.'), ref: 'Êxodo 25:8-9', botao: T('Montar o tabernáculo') });
      if (!c.vivo()) return;
      await tabernaculo();
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('moises'); Progresso.lugar('Monte Sinai'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: DESERTO + COLUNA(232, 120, .6) + D.tenda(232, 168, 1.1, '#efe3c8') + '<g transform="translate(130 192)">' + MOISES(.85, 'cima') + '</g>' + [0, 1].map((i) => '<g transform="translate(' + (70 + i * 26) + ' 194)">' + POVO(i + 2, .55, 'cima') + '</g>').join(''),
        titulo: T('Deus guiou o seu povo!'), texto: T('Deus libertou o seu povo do Egito, abriu o mar, deu comida no deserto e ensinou os seus mandamentos. Ele cuida de nós em cada passo.'),
        verso: T('O Senhor é a minha força e a minha canção; ele é a minha salvação.'), ref: 'Êxodo 15:2', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- caminhos do deserto (labirinto) ---------- */
    function deserto() {
      return new Promise((pronto) => {
        /* # pedra, . areia. Células de 60. Mara (1,7), Elim (14,3), Sinai (14,8): caminho conferido. */
        const M = [
          '################',
          '#...#......#...#',
          '#.#.#.####.#.#.#',
          '#.#...#..#...#.#',
          '#.#####.##.###.#',
          '#...#...#..#...#',
          '###.#.###.##.###',
          '#...#...#....#.#',
          '#.#####.#.##...#',
          '################'];
        const C = 60, W = M[0].length * C, H = M.length * C;
        const pedra = (cx, cy) => (M[cy] && M[cy][cx]) === '#';
        const centro = (cx, cy) => ({ x: cx * C + C / 2, y: cy * C + C / 2 + 12 });
        const r = rnd(41);
        let base = '', topo = '', luz = '', areia = '';
        M.forEach((linha, cy) => [...linha].forEach((ch, cx) => {
          const x = cx * C, y = cy * C;
          if (ch === '#') {
            base += '<rect x="' + (x - 3) + '" y="' + (y - 3) + '" width="' + (C + 6) + '" height="' + (C + 6) + '" rx="18" fill="#22303c"/>';
            topo += '<rect x="' + x + '" y="' + y + '" width="' + C + '" height="' + C + '" rx="16" fill="#b98f5a"/>';
            luz += '<path d="M' + (x + 10 + r() * 14).toFixed(0) + ' ' + (y + 14 + r() * 10).toFixed(0) + ' q10 -6 22 -2" stroke="#d9b47c" stroke-width="5" fill="none" stroke-linecap="round"/>' +
              '<path d="M' + (x + 14 + r() * 20).toFixed(0) + ' ' + (y + 40 + r() * 8).toFixed(0) + ' l8 4 l6 -3" stroke="#8a6a42" stroke-width="2" fill="none"/>';
          } else {
            for (let i = 0; i < 3; i++) areia += '<circle cx="' + (x + r() * C).toFixed(0) + '" cy="' + (y + r() * C).toFixed(0) + '" r="' + (1 + r() * 1.6).toFixed(1) + '" fill="#c9a876"/>';
            if (r() < .25) areia += '<path d="M' + (x + 8) + ' ' + (y + 30 + r() * 20).toFixed(0) + ' q22 -8 44 0" stroke="#e2c48c" stroke-width="2" fill="none"/>';
          }
        }));
        const MARA = centro(1, 7), ELIM = centro(14, 3), SINAI = centro(14, 8);
        const elim = [...Array(5)].map((_, i) => D.palmeira(ELIM.x - 26 + i * 13, ELIM.y - 14 + (i % 2) * 8, .42)).join('') +
          [...Array(4)].map((_, i) => '<ellipse cx="' + (ELIM.x - 18 + i * 12) + '" cy="' + (ELIM.y + 8) + '" rx="5" ry="2.6" fill="#5bb4e8" ' + k1 + '/>').join('');
        const mara = '<ellipse cx="' + MARA.x + '" cy="' + (MARA.y - 6) + '" rx="22" ry="10" fill="#7fa98a" ' + k1 + '/>';
        /* o monte Sinai: granito avermelhado, com vários picos */
        const sx = SINAI.x, sy = SINAI.y;
        const monte = '<path d="M' + (sx - 78) + ' ' + H + ' L' + (sx - 52) + ' ' + (sy - 20) + ' L' + (sx - 36) + ' ' + (sy - 34) + ' L' + (sx - 18) + ' ' + (sy - 30) + ' L' + (sx + 6) + ' ' + (sy - 74) + ' L' + (sx + 20) + ' ' + (sy - 58) + ' L' + (sx + 34) + ' ' + (sy - 66) + ' L' + (sx + 56) + ' ' + (sy - 26) + ' L' + (sx + 84) + ' ' + H + 'Z" fill="#9a6a52" ' + K + '/>' +
          '<path d="M' + (sx + 6) + ' ' + (sy - 74) + ' L' + (sx + 20) + ' ' + (sy - 58) + ' L' + (sx + 34) + ' ' + (sy - 66) + ' L' + (sx + 56) + ' ' + (sy - 26) + ' L' + (sx + 84) + ' ' + H + ' H' + (sx + 20) + ' L' + (sx + 12) + ' ' + (sy - 20) + 'Z" fill="#7d5442"/>' +
          '<path d="M' + (sx - 40) + ' ' + (sy + 10) + ' l14 -12 l10 8 M' + (sx - 6) + ' ' + (sy - 30) + ' l10 -14 l8 10 M' + (sx + 30) + ' ' + (sy + 20) + ' l12 -10" stroke="#5e3b2a" stroke-width="2" fill="none"/>';
        const fundo = '<rect width="' + W + '" height="' + H + '" fill="#ecd29a"/>' + areia + base + topo + luz + monte + mara + elim;
        const PARADAS = [
          { id: 'mara', ...MARA, fala: T('Em Mara, a água era amarga. Moisés clamou ao Senhor, jogou na água um pedaço de madeira, e a água ficou doce.'), ref: 'Êxodo 15:23-25' },
          { id: 'elim', ...ELIM, fala: T('Em Elim havia doze fontes de água e setenta palmeiras. O povo acampou ali, junto das águas.'), ref: 'Êxodo 15:27' },
          { id: 'sinai', ...SINAI, fala: T('O povo chegou ao deserto do Sinai e acampou diante do monte.'), ref: 'Êxodo 19:1-2' }
        ];
        let etapa = 0, fim = false;
        const hud = document.createElement('div'); hud.className = 'contador mu-hud';
        const atualizar = () => { hud.innerHTML = '<span>⛺ ' + c.esc(T('Paradas')) + ' <b>' + etapa + '/3</b></span>'; };
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('De dia, uma coluna de nuvem ia na frente do povo para mostrar o caminho. Siga a nuvem pelo deserto até o monte Sinai!')) + ' ' + c.biblia('Êxodo 13:21') + '</p>';
        el.appendChild(hud); atualizar();
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const marca = (p) => ({ id: 'nuvem', x: p.x, y: p.y - 8, raio: -1, svg: COLUNA(0, 0, .55) });
        const parada = (p) => ({ id: p.id, x: p.x, y: p.y, raio: 30, svg: '' });
        const bloq = (x, y) => pedra(Math.floor((x - 9) / C), Math.floor(y / C)) || pedra(Math.floor((x + 9) / C), Math.floor(y / C)) || pedra(Math.floor(x / C), Math.floor((y - 10) / C)) || pedra(Math.floor(x / C), Math.floor((y + 3) / C));
        const ini = centro(1, 1);
        maze = atual = Mundo.criar(caixa, {
          largura: W, altura: H, fundo, rotulo: T('O deserto, a caminho do Sinai'),
          jogador: { x: ini.x, y: ini.y, svg: MOISES() },
          objetos: [marca(PARADAS[0]), parada(PARADAS[0])],
          bloqueado: bloq,
          alvo: () => fim ? null : PARADAS[etapa],
          perto: (ob) => {
            if (fim || ob.id !== PARADAS[etapa].id) return;
            const p = PARADAS[etapa];
            etapa++; atualizar(); c.som('acerto');
            atual.tirar(p.id); atual.tirar('nuvem');
            if (etapa < PARADAS.length) { atual.por(marca(PARADAS[etapa])); atual.por(parada(PARADAS[etapa])); }
            else fim = true;
            atual.painel((cx) => Painel.conversa(cx, { fala: p.fala, ref: p.ref, botao: T('Continuar') })).then(() => { if (fim) { atual.parar(); pronto(); } });
          }
        });
        [0, 1, 2].forEach((i) => atual.seguir(POVO(i, .5)));
      });
    }

    /* ---------- o maná ---------- */
    function mana() {
      return new Promise((pronto) => {
        const META = [12, 18, 24][nv];
        el.innerHTML = '';
        const tendas = [20, 64, 108, 212, 256, 300].map((x, i) => D.tenda(x, 120 + (i % 2) * 4, .55, ['#7a5a3a', '#8a6a4a', '#a0702c'][i % 3])).join('');
        const fundo = D.ceu('dawn') + D.morros(112, '#d9b77a', '#c9a066') + tendas + '<path d="M0 124 Q160 116 320 126 V200 H0Z" fill="#ecd29a"/>' +
          ((r) => [...Array(30)].map(() => '<circle cx="' + (r() * 320).toFixed(0) + '" cy="' + (132 + r() * 66).toFixed(0) + '" r="' + (1 + r() * 1.2).toFixed(1) + '" fill="#fffdf4" opacity=".9"/>').join(''))(rnd(53));
        const cesto = D.cesto(160, 188, .9, false);
        atual = Arcade.criar(el, {
          rotulo: T('O acampamento no deserto, de manhã'), fundo,
          jogador: { svg: cesto, y: 174, larg: 46, alt: 24 },
          tempo: nv === 0 ? 0 : 40, vidas: nv === 0 ? 0 : 3,
          acabou: nv === 0 ? (e) => e.pontos >= META : null,
          dica: T('Mova o cesto (arraste, toque ou use as setas) e recolha o maná. Não pegue o maná guardado do dia anterior!'),
          intervalo: (t) => Math.max(.4, .9 - t / 70),
          nasce: () => {
            const x = 16 + Math.random() * 288, vy = (40 + Math.random() * 30) * [.8, 1, 1.2][nv];
            if (nv > 0 && Math.random() < .18) return { svg: BICHADO, x, y: -12, vy, r: 10, bom: false, aviso: T('Este maná foi guardado para o outro dia: deu bichos e cheirou mal!') };
            if (Math.random() < .1) { const esq = Math.random() < .5; return { svg: CODORNIZ, x: esq ? -14 : 334, y: 70 + Math.random() * 50, vx: (esq ? 1 : -1) * 60, vy: 18, r: 12, pontos: 2, rotulo: T('Codorniz') }; }
            return { svg: MANA, x, y: -12, vy, vx: (Math.random() - .5) * 10, r: 10, pontos: 1, gira: (Math.random() - .5) * 120 };
          },
          aoPegar: (it, e) => { if (e.pontos >= META && !e.avisou) { e.avisou = 1; atual.mostrar(T('Cada um recolheu o quanto precisava. Deus deu pão do céu!')); } },
          aoFim: (e) => { erros += e.errados; setTimeout(pronto, 400); }
        });
      });
    }

    /* ---------- o tabernáculo ---------- */
    function tabernaculo() {
      return new Promise((pronto) => {
        const cerca = '<path d="M4 120 H136" stroke="#fffaf0" stroke-width="30"/>' + [4, 26, 48, 70, 92, 114, 136].map((x) => '<path d="M' + x + ' 104 V150" stroke="#8a6a42" stroke-width="3"/><circle cx="' + x + '" cy="104" r="2.4" fill="#c7ced6" stroke="#22303c" stroke-width="1"/>').join('') +
          '<path d="M4 105 H136 M4 135 H136" stroke="#22303c" stroke-width="1.4"/>';
        const tenda = '<path d="M144 76 L230 50 L316 76 V150 H144Z" fill="#6e4a3a" ' + K + '/><rect x="150" y="80" width="160" height="70" fill="#3b3150"/>' +
          [158, 182, 206, 230, 254].map((x) => '<path d="M' + x + ' 80 V150" stroke="#c9a24a" stroke-width="2" opacity=".5"/>').join('') +
          '<rect x="264" y="80" width="5" height="70" fill="#3a5fb0"/><rect x="269" y="80" width="5" height="70" fill="#7f3f9a"/><rect x="274" y="80" width="4" height="70" fill="#b5352a"/>' +
          '<path d="M144 76 L230 50 L316 76" fill="none" stroke="#a0806a" stroke-width="4"/>';
        const cena = D.ceu('day') + COLUNA(230, 46, .35) + D.deserto(150) + cerca + tenda + '<path d="M0 150 H320" stroke="#22303c" stroke-width="2"/>';
        const PECAS = [
          { id: 'arca', nome: T('A arca da aliança'), svg: ARCA(292, 148), x: 292, y: 136, r: 18, txt: T('A arca ficou no Lugar Santíssimo, atrás do véu, com as tábuas da lei dentro dela.') },
          { id: 'mesa', nome: T('A mesa dos pães'), svg: MESA(170, 148), x: 170, y: 134, r: 18, txt: T('Sobre a mesa ficavam os pães da Presença, sempre diante do Senhor.') },
          { id: 'candelabro', nome: T('O candelabro de ouro'), svg: CANDELABRO(208, 148), x: 208, y: 128, r: 18, txt: T('O candelabro tinha sete lâmpadas para iluminar o Lugar Santo.') },
          { id: 'incenso', nome: T('O altar do incenso'), svg: INCENSO(246, 148), x: 246, y: 134, r: 18, txt: T('No altar de ouro, diante do véu, queimava-se incenso de manhã e à tarde.') },
          { id: 'altar', nome: T('O altar de bronze'), svg: ALTAR(40, 186), x: 40, y: 172, r: 18, txt: T('No pátio ficava o altar de bronze, para as ofertas.') },
          { id: 'bacia', nome: T('A bacia de bronze'), svg: BACIA(100, 186), x: 100, y: 176, r: 18, txt: T('Os sacerdotes lavavam as mãos e os pés na bacia antes de servir.') }
        ];
        const pecas = nv === 0 ? PECAS.filter((p) => p.id !== 'incenso' && p.id !== 'bacia') : PECAS;
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Coloque cada peça no seu lugar, como Deus mostrou a Moisés.')) + ' ' + c.biblia('Êxodo 40:17-33') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Construir.criar(caixa, {
          titulo: T('O tabernáculo'), cena, pecas, emOrdem: nv > 0,
          pedido: (i) => T('Agora: {p}', { p: pecas[i].nome }),
          dica: T('Dentro da tenda ficam a arca, a mesa, o candelabro e o altar do incenso. No pátio, o altar e a bacia de bronze.'),
          aoEncaixar: (p) => p.txt,
          aoFim: (e) => {
            erros += Math.min(3, e.erros);
            setTimeout(() => Painel.conversa(el, { arte: cena + pecas.map((p) => p.svg).join('') + COLUNA(230, 70, .6), fala: T('Então a nuvem cobriu a tenda, e a glória do Senhor encheu o tabernáculo.'), ref: 'Êxodo 40:34', botao: T('Continuar') }).then(pronto), 600);
          }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); if (maze && maze !== atual) maze.parar(); } };
})());
