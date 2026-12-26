/* O cego de nascença (João 9). Aventura em etapas:
   1. Um homem que nunca tinha visto (9:1). 2. "De quem é a culpa?" (9:2-3). 3. A luz do mundo (9:5), com Painel.montar.
   4. Acenda as luzes, com Painel.tocar. 5. O barro (9:6). 6. O caminho até Siloé (9:7), com Painel.tocar. 7. Lavar os olhos (9:7),
   com Painel.tocar. 8. Pela primeira vez, com Painel.tocar. 9. "Sou eu!" (9:8-9). 10. Muitas perguntas (9:13-25), com Painel.montar.
   11. Jesus foi procurá-lo (9:34-35). 12. "Eu creio, Senhor!" (9:36-38). 13. Para pensar. 14. Quem foi quem, com Painel.ligar.
   Época: o tanque de Siloé, achado em 2004, tinha lances de degraus de pedra que desciam até a água. A água vinha da fonte de Giom
   pelo túnel do rei Ezequias. O homem pedia ajuda na rua porque quase ninguém dava trabalho a quem não via.
   Cuidado com as crianças: não ver não é castigo nem culpa de ninguém (9:3), e quem não vê vale tanto quanto quem vê. */
Jogos.registrar('cego-nascenca', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const JESUS = (s, a, f) => D.J(0, 0, { a: a || 'baixo', s, f });
  const POVO = R.galileu;
  const COR = '#5f8f8a';
  const BARRO = '<path d="M-6.900 -48.600 Q-6.200 -51.200 -3.800 -50.400 Q-1.500 -50.600 -1.400 -48.400 Q-.6 -46.800 -2 -45.600 Q-2.400 -43.400 -3.400 -45 Q-5.200 -43.600 -5.800 -45.800 Q-7.600 -46.600 -6.900 -48.600Z M1.500 -48.800 Q2.600 -51 4.400 -50.300 Q7 -50.600 6.800 -48.200 Q7.700 -46.400 5.900 -45.500 Q5 -42.800 4 -45.100 Q1.900 -44.600 1.900 -46.600 Q.9 -47.600 1.500 -48.800Z" fill="#8a5c34"/><path d="M-5.200 -48.800 q1 -.8 2 -.3 M3.200 -48.900 q1 -.7 2 -.2" stroke="#b58455" stroke-width=".9" fill="none" stroke-linecap="round"/>';
  const BENGALA = '<path d="M12 -30 L22 0" stroke="#22303c" stroke-width="4.400" stroke-linecap="round"/><path d="M12 -30 L22 0" stroke="#a8703c" stroke-width="2.200" stroke-linecap="round"/>';
  /* v = já vê; extra = barro nos olhos, bengala */
  const HOMEM = (s, a, f, v, extra) => R.veste(D.P(0, 0, { c: COR, b: '#5a3a1c', k: 2, h: 0, a: a || 'baixo', s, f, o: v ? 0 : 1 }), R.barra('#356360', '#ecdcb0') + (extra || ''));
  const LIDER = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#3f5f86', '#6a4f7f', '#7a4a3a'][i % 3], b: '#e3c884', k: i % 3, h: 3, d: true, u: '#fbf6ea', a: a || 'baixo', s, f }), R.barra('#27405e', '#f2e3b8') + R.LISTRAS);
  const MAE = (s, a, f) => R.veste(D.P(0, 0, { c: '#b5704a', b: '#6b4423', m: 1, v: '#f1e2c0', k: 2, h: 3, a: a || 'baixo', s, f }), R.barra('#7a4426', '#f2dfae'));
  const PAI = (s, a, f) => R.veste(D.P(0, 0, { c: '#7a7fa8', b: '#4a3524', k: 2, h: 3, d: true, a: a || 'baixo', s, f }), R.barra('#4c5078', '#ecdcb0'));
  const TIGELA = (x, y, s) => g(x, y, s, '<path d="M-12 -9 H12 Q10 1 0 1 Q-10 1 -12 -9Z" fill="#c9774a" ' + F + '/><ellipse cy="-9" rx="12" ry="3.200" fill="#8a4a2a" ' + F + '/>');
  const SENTADO = (x, y, s, a, f, v, extra) => g(x, y + 1, s, '<path d="M-32 3 L-25 -8 H27 L34 3Z" fill="#8a6a9a" ' + F + '/><path d="M-28 -2 H31" stroke="#e3cf9a" stroke-width="1.700"/>') + E.sentado(x, y, s, COR, HOMEM(1, a || 'segura', false, v, extra), f);
  /* rua de Jerusalém: casas de pedra, arco e calçamento; noite = janelas para acender */
  const RUA = (ceu) => { const n = ceu === 'night'; const a = n ? '#5f6480' : '#e6d3a4', b = n ? '#565b78' : '#dcc08c', p = n ? '#4a4e68' : '#dccba4', t = n ? '#3c4058' : '#c4af80';
    return D.ceu(ceu || 'day') + E.casa(-8, 150, 84, 92, b) + E.casa(244, 150, 84, 98, a) + E.casa(70, 138, 44, 70, a) + E.casa(206, 138, 44, 64, b) + '<path d="M112 138 V70 H208 V138Z" fill="' + b + '" ' + K + '/><path d="M106 70 v-8 H214 v8Z" fill="' + a + '" ' + K + '/><path d="M132 138 V108 Q132 84 160 84 Q188 84 188 108 V138Z" fill="url(#g-' + (ceu || 'day') + ')" ' + K + '/><path d="M133 138 V124 Q160 112 187 124 V138Z" fill="' + (n ? '#3c4a50' : '#a8b47a') + '"/>' +
      '<path d="M0 136 H320 V200 H0Z" fill="' + p + '"/><path d="M0 150 H76 L112 138 M208 138 L246 150 H320" ' + K + ' fill="none"/><path d="M0 168 H320 M0 186 H320 M130 138 L112 168 M190 138 L206 168 M112 168 L100 200 M206 168 L218 200 M50 168 L36 200 M266 168 L284 200" stroke="' + t + '" stroke-width="1.500" fill="none"/>'; };
  /* o tanque de Siloé: lances de degraus até a água */
  const SILOE = (ceu, raios) => D.ceu(ceu || 'day') + (raios ? D.raios(160, 60, '#fff', .45) : '') + '<path d="M0 62 Q80 40 160 54 T320 50 V84 H0Z" fill="#b9bf8a" ' + K + '/>' + R.muro(-4, 82, 328, 20, '#e6d3a4', true) + E.casa(20, 82, 36, 34, '#dcc08c') + E.casa(262, 82, 40, 38, '#e6cd9c') + '<path d="M0 82 H320 V140 H0Z" fill="#efe0bc"/>' +
    [82, 90, 98, 110, 118, 126].map((y, i) => '<path d="M0 ' + y + ' H320" stroke="#22303c" stroke-width="' + (i % 3 ? 1.3 : 2) + '"/><path d="M0 ' + (y + 1) + ' H320 V' + (y + 5) + ' H0Z" fill="#cdb98a"/>').join('') + '<path d="M0 136 H320 V200 H0Z" fill="#5aa5c8"/><path d="M0 136 H320" ' + K + '/><path d="M0 137 H320 V144 H0Z" fill="#3f86a8" opacity=".5"/><g class="jg-onda"><path d="M16 156 q10 -3 20 0 M80 170 q10 -3 20 0 M210 158 q10 -3 20 0 M270 174 q10 -3 20 0 M140 190 q10 -3 20 0" stroke="#dff2fa" stroke-width="2" fill="none"/></g>';
  /* dentro da água até o joelho */
  const NA_AGUA = (x, y, fig) => g(x, y, 1, fig) + '<path d="M' + (x - 46) + ' ' + (y - 14) + ' H' + (x + 46) + ' V' + (y + 10) + ' H' + (x - 46) + 'Z" fill="#5aa5c8"/><path d="M' + (x - 34) + ' ' + (y - 14) + ' q8.500 -4 17 0 t17 0 t17 0 t17 0" stroke="#fff" stroke-width="2.200" fill="none"/>';
  const GOTAS = (x, y) => '<path d="M' + (x - 14) + ' ' + y + ' q-5 7 0 9 q5 -2 0 -9Z M' + (x + 14) + ' ' + (y + 3) + ' q-5 7 0 9 q5 -2 0 -9Z M' + (x - 8) + ' ' + (y + 15) + ' q-4 6 0 8 q4 -2 0 -8Z M' + (x + 9) + ' ' + (y + 17) + ' q-4 6 0 8 q4 -2 0 -8Z" fill="#8fd0ee" ' + F + ' stroke-width="1.200"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: RUA() + D.sol(160, 32, 12) + SENTADO(102, 194, 1.65) + TIGELA(152, 197, 1) + g(224, 192, 1, JESUS(1.55, 'baixo', true)) + g(268, 188, 1, POVO(4, 1.35, 'baixo', true)) + g(300, 182, 1, POVO(0, 1.25, 'baixo', true)),
        titulo: T('O cego de nascença'), fala: T('Jesus andava por Jerusalém quando viu um homem que era cego desde que nasceu. Ele nunca tinha visto o céu, uma flor nem o rosto da mãe. Todos os dias ele se sentava na rua e pedia ajuda.'), ref: 'João 9:1, 8', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: RUA() + SENTADO(74, 194, 1.5) + g(160, 196, 1, JESUS(1.75, 'abertos')) + g(240, 194, 1, POVO(4, 1.5, 'aponta', true)) + g(294, 190, 1, POVO(2, 1.4, 'baixo', true)),
        sub: T('De quem é a culpa?'), pergunta: T('Os discípulos perguntaram: "Mestre, ele nasceu cego por causa do pecado de quem?" O que Jesus respondeu?'),
        opcoes: [T('"Nem dele, nem dos pais dele."'), T('"A culpa é dos pais."'), T('"A culpa é dele."')], certa: 0, ref: 'João 9:2-3',
        explica: T('Doença e deficiência não são castigo. Jesus não procurou um culpado: ele quis ajudar e mostrar o amor de Deus.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: RUA('gold') + D.raios(160, 110, '#fff', .35) + g(160, 196, 1, JESUS(1.95, 'abertos')) + g(62, 192, 1, POVO(4, 1.4)) + g(260, 192, 1, POVO(3, 1.4, 'baixo', true)),
        sub: T('Uma frase muito importante'), titulo: T('Monte o que Jesus disse'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Eu sou'), T('a luz'), T('do mundo.')] : [T('Enquanto estou no mundo,'), T('eu sou'), T('a luz'), T('do mundo.')] });
      if (!c.vivo()) return;
      const NL = [4, 5, 6][nv], LUZES = [[46, 90], [270, 90], [98, 84], [218, 84], [28, 128], [292, 128]].slice(0, NL);
      const PRAT = (x, y) => '<path d="M' + (x - 15) + ' ' + (y + 1) + ' h34 v4 h-34Z M' + (x - 5) + ' ' + (y + 5) + ' h14 l-4 6 h-6Z" fill="#7a5030" ' + F + '/>';
      const ACESA = (x, y) => PRAT(x, y) + '<g class="an-pulsa"><circle cx="' + (x + 4) + '" cy="' + (y - 6) + '" r="34" fill="#ffd97a" opacity=".22"/><circle cx="' + (x + 4) + '" cy="' + (y - 6) + '" r="20" fill="#ffe9a8" opacity=".35"/></g>' + R.lampada(x, y, 1);
      const APAGADA = (x, y) => PRAT(x, y) + '<g class="an-pulsa"><circle cx="' + x + '" cy="' + (y - 5) + '" r="19" fill="#ffd54a" opacity=".5"/></g>' + g(x, y, 1, '<path d="M-14 -6 Q-12 1 0 1 Q10 1 12 -4 L19 -7 L13 -10 Q4 -12 -8 -10 Q-14 -10 -14 -6Z" fill="#8a7a78" ' + F + '/>');
      await Painel.tocar(el, { sub: T('Luz na escuridão'), ref: 'João 9:5', titulo: T('Acenda as luzes da rua'), total: NL,
        texto: T('Quando está escuro, uma luz mostra o caminho. Jesus faz isso com a nossa vida. Toque em cada lamparina para acender.'),
        fim: { titulo: T('Agora dá para ver o caminho!'), texto: T('Jesus é a luz do mundo. Quem anda com ele não fica perdido no escuro.') },
        desenho: (n, feitos) => ({ fundo: RUA('night') + D.lua(160, 34) + '<rect width="320" height="200" fill="#0f1530" opacity="' + (.5 - n * .5 / NL).toFixed(2) + '"/>' + feitos.map((i) => ACESA(LUZES[i][0], LUZES[i][1])).join('') + g(128, 194, 1, JESUS(1.5, 'aponta')) + g(196, 194, 1, POVO(4, 1.35, n >= NL ? 'cima' : 'baixo', true)),
          alvos: LUZES.map((p, i) => ({ i, nome: T('Lamparina {n}', { n: i + 1 }), area: [p[0] - 24, p[1] - 29, 48, 46], svg: APAGADA(p[0], p[1]) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: RUA() + SENTADO(112, 194, 1.75, 'segura', false, false, BARRO) + g(206, 196, 1, JESUS(1.8, 'aponta', true)) + g(284, 190, 1, POVO(2, 1.4, 'baixo', true)),
        sub: T('Barro nos olhos'), pergunta: T('Jesus fez barro com saliva e terra e pôs nos olhos do homem. Depois mandou ele fazer uma coisa. O quê?'),
        opcoes: [T('Lavar-se no tanque de Siloé'), T('Dormir até o dia seguinte'), T('Comprar um remédio')], certa: 0, ref: 'João 9:6-7',
        explica: T('Siloé quer dizer "Enviado". O homem ainda não via nada, mas confiou em Jesus e foi.') });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv], CAM = Array.from({ length: NC }, (_, i) => { const t = (i + 1) / NC; return [Math.round(40 + t * 216), Math.round(192 - Math.sin(t * Math.PI) * 14)]; });
      await Painel.tocar(el, { sub: T('A caminho'), ref: 'João 9:7', titulo: T('Vá com ele até Siloé'), total: NC,
        texto: T('Ele conhecia o caminho com os pés, os ouvidos e a bengala. Toque nos lugares marcados para ele dar cada passo.'),
        fim: { titulo: T('Já dá para ouvir a água!'), texto: T('Ele desceu com cuidado os degraus de pedra do tanque.') },
        desenho: (n) => { const p = n ? CAM[n - 1] : [34, 194];
          return { fundo: RUA() + E.jarro(300, 192, .9) + g(150, 154, 1, POVO(1, .85)) + CAM.slice(0, n).map(([x, y]) => '<circle cx="' + x + '" cy="' + (y + 2) + '" r="3" fill="#a8925c"/>').join(''), frente: g(p[0], p[1] + 3, 1, HOMEM(1.55, 'segura', false, false, BARRO + BENGALA)),
            alvos: n >= NC ? [] : [{ i: n, nome: T('Passo {n}', { n: n + 1 }), area: [CAM[n][0] - 28, CAM[n][1] - 36, 56, 48], svg: '<ellipse class="an-pulsa" cx="' + CAM[n][0] + '" cy="' + CAM[n][1] + '" rx="25" ry="9" fill="#ffd54a" opacity=".9"/><ellipse cx="' + (CAM[n][0] - 7) + '" cy="' + (CAM[n][1] + 2) + '" rx="6" ry="3" fill="#7a5a34"/><ellipse cx="' + (CAM[n][0] + 7) + '" cy="' + (CAM[n][1] - 3) + '" rx="6" ry="3" fill="#7a5a34"/>' }] }; } });
      if (!c.vivo()) return;
      const NA = 3;
      await Painel.tocar(el, { sub: T('No tanque de Siloé'), ref: 'João 9:7', titulo: T('Lave os olhos dele'), total: NA,
        texto: T('Toque na água três vezes para tirar todo o barro.'),
        fim: { titulo: T('Ele abriu os olhos!'), texto: T('E, pela primeira vez na vida, viu a luz do dia. "Ele foi, lavou-se e voltou vendo!"') },
        desenho: (n) => ({ fundo: SILOE(n >= NA ? 'gold' : 'day', n >= NA) + NA_AGUA(160, 190, HOMEM(2.1, n >= NA ? 'cima' : 'ora', false, n >= NA, n >= NA ? '' : '<g opacity="' + (1 - n * .34).toFixed(2) + '">' + BARRO + '</g>')) + (n && n < NA ? GOTAS(160, 88) : ''),
          alvos: n >= NA ? [] : [{ i: n, nome: T('A água'), area: [n % 2 ? 56 : 208, 138, 62, 56], svg: '<g class="an-pulsa"><ellipse cx="' + (n % 2 ? 87 : 239) + '" cy="168" rx="28" ry="13" fill="#ffd54a" opacity=".75"/></g>' + GOTAS(n % 2 ? 87 : 239, 150) }] }) });
      if (!c.vivo()) return;
      /* tudo em cinza; cada coisa ganha cor quando ele olha para ela */
      const z = (on, cor, cinza) => on ? cor : cinza;
      const VER = [
        [T('O sol'), [30, 8, 56, 56], (on) => (on ? '<circle cx="58" cy="36" r="27" fill="#ffe08a" opacity=".5"/>' : '') + '<circle cx="58" cy="36" r="17" fill="' + z(on, '#ffc83a', '#b9bcc2') + '" ' + K + '/><path d="M58 10 v-5 M84 36 h6 M32 36 h-6 M76 18 l4 -4 M40 18 l-4 -4" stroke="' + z(on, '#f59b3a', '#a2a6ad') + '" stroke-width="3" stroke-linecap="round"/>'],
        [T('Um pássaro'), [142, 26, 56, 46], (on) => g(170, 50, 1.25, '<path d="M-16 2 L-7 -3 Q0 -12 8 -8 L15 -5 L9 -2 Q8 8 -3 8 Q-9 8 -16 2Z" fill="' + z(on, '#3f8fd0', '#a9adb5') + '" ' + F + '/><path d="M-6 0 Q0 -5 6 1 Q0 6 -6 0Z" fill="' + z(on, '#f0a03a', '#8f949c') + '" ' + F + ' stroke-width="1.100"/><circle cx="6" cy="-4.500" r="1.400" fill="#22303c"/>')],
        [T('Uma flor'), [30, 144, 54, 54], (on) => g(56, 196, 1.15, '<path d="M0 0 V-22 M0 -8 q-10 -2 -11 -9 q9 0 11 7 M0 -11 q9 -3 11 -9 q-9 -1 -11 7" stroke="' + z(on, '#3f7a36', '#7d828a') + '" stroke-width="2.600" fill="' + z(on, '#5aa64b', '#a2a6ad') + '"/>' + [0, 72, 144, 216, 288].map((a) => '<ellipse cx="0" cy="-37" rx="5.500" ry="8" transform="rotate(' + a + ' 0 -29)" fill="' + z(on, '#e0405a', '#b4b8be') + '" ' + F + '/>').join('') + '<circle cy="-29" r="5" fill="' + z(on, '#ffc83a', '#90959c') + '" ' + F + '/>')],
        [T('A árvore'), [232, 60, 74, 88], (on) => g(268, 150, 1.5, '<path d="M-4 0 L-3 -24 H3 L4 0Z" fill="' + z(on, '#8a5a33', '#7d828a') + '" ' + F + '/><path d="M-14 -22 a12 12 0 0 1 -2 -20 a16 16 0 0 1 28 -6 a12 12 0 0 1 4 22 a14 14 0 0 1 -30 4Z" fill="' + z(on, '#5aa64b', '#a2a6ad') + '" ' + F + '/>' + [[-9, -34], [8, -40], [2, -27]].map((p) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.200" fill="' + z(on, '#e8503a', '#7d828a') + '" ' + F + ' stroke-width="1.100"/>').join(''))],
        [T('O rosto da mãe'), [176, 104, 56, 94], (on) => g(204, 196, 1, on ? MAE(1.45, 'abertos', true) : D.P(0, 0, { c: '#a2a6ad', b: '#7d828a', m: 1, v: '#c4c8cd', k: '#b4b8be', h: '#7d828a', s: 1.45, f: true }))]];
      const NV = [4, 5, 5][nv], USA = NV === 4 ? [0, 2, 3, 4] : [0, 1, 2, 3, 4];
      await Painel.tocar(el, { sub: T('Tudo é novo'), ref: 'João 9:7', titulo: T('O que ele viu pela primeira vez?'), total: NV,
        texto: T('Imagine descobrir as cores num dia só! Toque em cada coisa para ela ganhar cor.'),
        fim: { titulo: T('Quanta coisa bonita!'), texto: T('Deus fez um mundo cheio de cores. Você já agradeceu a ele hoje?') },
        desenho: (n, feitos) => { const t = n >= NV; return { fundo: (t ? D.ceu('day') + D.morros(112, '#c9d8a0', '#a8c47c') : '<rect width="320" height="200" fill="#d3d6da"/><path d="M0 104 C60 72 120 78 170 94 S270 68 320 96 V200 H0Z" fill="#c2c6cb"/><path d="M0 122 C70 98 150 106 200 116 S290 100 320 114 V200 H0Z" fill="#b2b6bc" ' + K + '/>') + USA.filter((i) => feitos.includes(i)).map((i) => VER[i][2](true)).join(''),
          frente: g(120, 197, 1, HOMEM(1.7, t ? 'cima' : 'abertos', false, true)),
          alvos: USA.map((i) => ({ i, nome: VER[i][0], area: VER[i][1], svg: '<g class="an-pulsa"><circle cx="' + (VER[i][1][0] + VER[i][1][2] / 2) + '" cy="' + (VER[i][1][1] + VER[i][1][3] / 2) + '" r="27" fill="#fff" opacity=".5"/></g>' + VER[i][2](false) })).filter((a) => !feitos.includes(a.i)) }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: RUA() + g(160, 196, 1, HOMEM(1.8, 'abertos', false, true)) + g(38, 194, 1, POVO(0, 1.45, 'aponta')) + g(88, 190, 1, POVO(1, 1.35, 'baixo')) + g(236, 192, 1, POVO(5, 1.4, 'abertos', true)) + g(284, 194, 1, POVO(2, 1.45, 'aponta', true)),
        sub: T('Os vizinhos'), pergunta: T('Os vizinhos se perguntavam: "É ele mesmo ou alguém parecido?" O que o homem disse?'),
        opcoes: [T('"Sou eu!"'), T('"Não conheço vocês."'), T('"É o meu irmão."')], certa: 0, ref: 'João 9:8-9',
        explica: T('Ele contou tudo direitinho: "O homem chamado Jesus pôs barro nos meus olhos, eu me lavei e agora vejo."') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: R.portico() + g(110, 196, 1, HOMEM(1.8, 'aponta', false, true)) + g(196, 195, 1, LIDER(0, 1.55, 'abertos', true)) + g(246, 192, 1, LIDER(1, 1.5, 'baixo', true)) + g(292, 194, 1, LIDER(2, 1.45, 'aponta', true)),
        sub: T('Muitas perguntas'), titulo: T('Monte a resposta corajosa'), texto: T('Era sábado, e alguns líderes não gostaram da cura. Perguntaram a ele, chamaram os pais dele e perguntaram de novo. O que ele respondeu? Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Uma coisa eu sei:'), T('eu era cego'), T('e agora vejo!')] : [T('Uma coisa'), T('eu sei:'), T('eu era cego'), T('e agora'), T('vejo!')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: RUA('sunset') + g(112, 196, 1, HOMEM(1.7, 'segura', false, true)) + g(222, 196, 1, JESUS(1.75, 'abertos', true)),
        sub: T('Mandado embora'), pergunta: T('Os líderes ficaram bravos e mandaram o homem embora. Quem foi procurar por ele?'),
        opcoes: [T('Jesus'), T('Os líderes'), T('Ninguém')], certa: 0, ref: 'João 9:34-35',
        explica: T('Quando Jesus soube que ele tinha sido expulso, foi atrás dele. Jesus não abandona ninguém.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: RUA('gold') + E.luz(160, .28) + E.ajoelhado(120, 195, 1.75, COR, HOMEM(1, 'ora', false, true)) + g(212, 196, 1, JESUS(1.85, 'abertos', true)),
        sub: T('Agora ele viu Jesus'), titulo: T('Uma visão ainda melhor'), fala: T('Jesus perguntou: "Você crê no Filho de Deus?" Ele quis saber: "Quem é ele, Senhor?" Jesus respondeu: "Você já o viu. É quem está falando com você." O homem disse: "Eu creio, Senhor!" E adorou Jesus.'), ref: 'João 9:35-38' });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(116, '#c9d8a0', '#a8c47c') + D.nuvem(70, 40, 1) + D.arvore(286, 152, 1.4) + g(96, 196, 1, R.veste(D.P(0, 0, { c: '#5a86ad', b: '#c9b06a', k: 1, h: 0, a: 'segura', s: 1.45 }), R.barra('#3a5f80', '#f0e2b8'))) + g(166, 196, 1, R.veste(D.P(0, 0, { c: '#c0703f', b: '#7a4a24', k: 2, h: 2, m: 1, a: 'abertos', s: 1.45, f: true }), R.barra('#7f4522', '#f0d9a4'))) + g(234, 196, 1, R.veste(D.P(0, 0, { c: '#6b9a5a', b: '#4a3524', k: 0, h: 1, a: 'aponta', s: 1.4, f: true }), R.barra('#3f6434', '#f0e2b8'))),
        sub: T('Para pensar'), pergunta: T('Um colega ficou doente, e alguém disse: "Isso é castigo!" O que combina com o que Jesus ensinou?'),
        opcoes: [T('Dizer que não é castigo e perguntar como ajudar'), T('Repetir isso para todo mundo'), T('Ficar longe do colega')], certa: 0, ref: 'João 9:3',
        explica: T('Jesus não culpou ninguém. E lembre: quem não vê, não ouve ou não anda é amado por Deus do jeito que é, com ou sem cura.') });
      if (!c.vivo()) return;
      const pares = [
        [T('O homem que era cego'), T('Lavou-se e voltou vendo'), T('Depois contou a todos o que Jesus fez.'), 'João 9:7'],
        [T('Jesus'), T('É a luz do mundo'), T('Ele abriu os olhos e o coração daquele homem.'), 'João 9:5'],
        [T('Os pais'), T('Disseram: "É o nosso filho"'), T('Eles confirmaram que ele tinha nascido cego.'), 'João 9:20'],
        [T('Os líderes'), T('Não quiseram acreditar'), T('Eles viam com os olhos, mas não enxergavam quem era Jesus.'), 'João 9:18, 41']];
      erros += await Painel.ligar(el, { arte: RUA() + g(54, 195, 1, HOMEM(1.6, 'cima', false, true)) + g(122, 196, 1, JESUS(1.65, 'abertos')) + g(182, 194, 1, PAI(1.45)) + g(222, 194, 1, MAE(1.4)) + g(284, 194, 1, LIDER(0, 1.5, 'aponta', true)),
        sub: T('Cada um na história'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('cego-nascenca'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: SILOE('gold', true) + NA_AGUA(112, 192, HOMEM(1.8, 'cima', false, true)) + NA_AGUA(210, 192, JESUS(1.8, 'abertos', true)),
        titulo: T('Eu era cego e agora vejo!'), texto: T('Jesus abriu os olhos daquele homem e também o coração dele. Peça a Jesus, a luz do mundo, que ilumine o seu caminho todos os dias.'),
        verso: T('Eu sou a luz do mundo.'), ref: 'João 9:5', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
