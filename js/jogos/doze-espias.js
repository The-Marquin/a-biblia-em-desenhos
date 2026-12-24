/* Os doze espias (Números 13–14). Aventura em etapas:
   1. Doze homens (13:1-16). 2. O que observar (13:17-20). 3. Quarenta dias pela terra (13:21-22), com Painel.tocar.
   4. O vale de Escol (13:23-24), com Painel.tocar. 5. O relato (13:25-31). 6. Como gafanhotos (13:33). 7. O povo chora (14:1-4).
   8. Josué e Calebe (14:6-9), com Painel.montar. 9. Quarenta anos (14:13-34). 10. Quem foi quem, com Painel.ligar.
   Época: o povo acampava em Cades, no deserto de Parã, em tendas de pelo de cabra. Era o tempo das primeiras uvas (julho).
   Canaã tinha colinas com videiras, romãzeiras e figueiras, e cidades com muralhas altas. */
Jogos.registrar('doze-espias', (() => {
  const D = window.D, E = window.EPOCA, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  const MOISES = (s, a, f) => D.P(0, 0, { c: '#8a6a4a', b: '#c94f4f', k: 1, h: 3, d: true, a: a || 'cajado', s, f });
  const ARAO = (s, a, f) => D.P(0, 0, { c: '#5e6e86', b: '#c9a46a', k: 1, h: 3, d: true, a: a || 'baixo', s, f });
  const JOSUE = (s, a, f) => D.P(0, 0, { c: '#6a7a5a', b: '#c94f4f', k: 1, h: 1, d: true, a: a || 'baixo', s, f });
  const CALEBE = (s, a, f) => D.P(0, 0, { c: '#3f7a6a', b: '#e6d3a4', k: 2, h: 0, d: true, u: '#e0c48a', a: a || 'baixo', s, f });
  const ESPIA = (i, s, a, f) => D.P(0, 0, { c: ['#7f6bb0', '#a8683a', '#4f7a9a', '#8a7a4a', '#8a4a5a'][i % 5], b: '#5a3a1c', k: 1 + i % 2, h: i % 3, d: i % 3 !== 2, u: i % 2 ? '#efe3c8' : 0, a: a || 'baixo', s, f });
  const POVO = (i, s, a, f, o) => D.P(0, 0, { c: ['#4f7a9a', '#a0702c', '#7a2f2a', '#6b8a5a', '#c9a46a'][i % 5], b: '#5a3a1c', k: 1 + i % 2, m: i % 2, v: i % 2 ? '#d9c9a8' : 0, d: i % 2 === 0, h: i % 3, a: a || 'baixo', s, f, o });
  /* o cacho de uvas, com folhas */
  const CACHO = (x, y, s, c) => { let u = ''; [5, 6, 5, 5, 4, 3, 2, 1].forEach((n, l) => { for (let i = 0; i < n; i++) u += '<circle cx="' + ((i - (n - 1) / 2) * 7.4).toFixed(1) + '" cy="' + (7 + l * 6.4).toFixed(1) + '" r="4.600" fill="' + (c || ['#7a3f9a', '#8d4fb0', '#6a3388'][(i + l) % 3]) + '" stroke="#3a1f52" stroke-width="1.200"/><circle cx="' + ((i - (n - 1) / 2) * 7.4 - 1.4).toFixed(1) + '" cy="' + (5.4 + l * 6.4).toFixed(1) + '" r="1.200" fill="#fff" opacity=".55"/>'; }); return g(x, y, s, '<path d="M0 6 V-8" stroke="#6b4a2c" stroke-width="3.400"/>' + u + '<path d="M-2 2 q-16 4 -22 -8 q9 0 10 -6 q9 2 12 14Z M3 2 q14 6 22 -4 q-8 -2 -8 -8 q-10 0 -14 12Z" fill="#6aa84f" ' + F + '/>'); };
  const ROMA = (x, y, s) => g(x, y, s, '<circle r="8" fill="#c8402f" ' + F + '/><path d="M-3 -7 l-2 -5 3 2 2 -4 2 4 3 -2 -2 5Z" fill="#d9664a" ' + F + '/><circle cx="-3" cy="-2" r="1.800" fill="#fff" opacity=".45"/>');
  const FIGO = (x, y, s) => g(x, y, s, '<path d="M0 -10 Q3 -5 7 0 Q8 9 0 9 Q-8 9 -7 0 Q-3 -5 0 -10Z" fill="#6a4a7a" ' + F + '/><path d="M-3 1 q-1 4 1 6 M3 1 q1 4 -1 6" stroke="#8d6aa0" stroke-width="1.200" fill="none"/>');
  const ARVORE = (x, y, s, fruto) => g(x, y, s, '<path d="M-5 0 Q-2 -18 -9 -32 M4 0 Q2 -18 10 -34 M0 -14 V-40" stroke="#22303c" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-5 0 Q-2 -18 -9 -32 M4 0 Q2 -18 10 -34 M0 -14 V-40" stroke="#8a6238" stroke-width="4.600" fill="none" stroke-linecap="round"/><path d="M-34 -36 a15 15 0 0 1 12 -24 a20 18 0 0 1 36 -4 a16 16 0 0 1 20 26 a12 12 0 0 1 -20 9 a18 14 0 0 1 -30 0 a12 11 0 0 1 -18 -7Z" fill="#6aa04a" ' + K + '/><path d="M-22 -50 a9 8 0 0 1 12 -6 M4 -62 a9 8 0 0 1 12 4" stroke="#a5cf7c" stroke-width="3" fill="none" stroke-linecap="round"/>' + (fruto ? [[-22, -42], [-6, -48], [10, -42], [22, -50], [0, -34]].map(([a, b]) => fruto(a, b, .62)).join('') : ''));
  /* cidade cananeia em cima do monte, com muralha e torres */
  const CIDADE = (x, y, s) => g(x, y, s, '<path d="M-30 -26 h16 v-14 h20 v14 h22 v-9 h14 v12 H-30Z" fill="#e6cd9c" ' + K + '/><path d="M-24 -34 h1 M-6 -32 h5 M14 -20 h5 M30 -28 h4" stroke="#5a4226" stroke-width="4"/><path d="M-50 0 V-26 h7 v5 h7 v-5 h7 v5 h7 v-5 h7 v5 h7 v-5 h7 v5 h7 v-5 h7 v5 h7 v-5 h7 v5 h7 v-5 h7 v5 h9 V0Z" fill="#cfa868" ' + K + '/><path d="M-50 -9 H50 M-40 -15 h12 M-12 -15 h12 M22 -15 h12" stroke="#a8864c" stroke-width="1.500"/>' +
    [-52, 40].map((a) => '<path d="M' + a + ' 2 V-38 h3 v-5 h4 v5 h4 v-5 h4 v5 h3 V2Z" fill="#dcb87a" ' + K + '/>').join('') + '<path d="M-9 0 V-10 Q0 -20 9 -10 V0Z" fill="#4e3423" ' + K + '/>');
  const VINHA = (x, y, s) => g(x, y, s, '<path d="M-26 0 V-26 M0 0 V-30 M26 0 V-26 M-34 -25 Q0 -34 34 -25" stroke="#22303c" stroke-width="5.400" fill="none"/><path d="M-26 0 V-26 M0 0 V-30 M26 0 V-26 M-34 -25 Q0 -34 34 -25" stroke="#8a6238" stroke-width="2.800" fill="none"/>' + [-26, -12, 2, 16, 30].map((a, i) => '<path d="M' + a + ' -28 q-10 -3 -9 5 q0 8 9 7 q9 1 8 -6 q0 -8 -8 -6Z" fill="' + (i % 2 ? '#7ab35a' : '#5d9a48') + '" ' + F + '/>').join('') + [-19, 9, 24].map((a) => '<path d="M' + (a - 4) + ' -20 h8 l-4 11Z" fill="#7a3f9a" ' + F + '/>').join(''));
  const CADES = (ceu) => D.ceu(ceu || 'desert') + E.montanhas(108, '#c08a64') + D.deserto(120) + E.tenda(30, 140, .62) + E.tenda(292, 138, .62, '#6e5442') + E.tenda(236, 132, .42, '#7a5a42') + E.tenda(88, 132, .42);
  const CANAA = D.ceu('day') + D.sol(36, 32, 14) + D.nuvem(120, 26, .8) + '<path d="M0 116 Q50 78 108 100 T220 92 T320 100 V160 H0Z" fill="#a9c97a" ' + K + '/><path d="M20 108 q40 -14 80 -2 M150 106 q40 -12 70 0 M12 118 q50 -12 96 0 M150 118 q50 -10 90 2" stroke="#8aad5c" stroke-width="2.200" fill="none"/><path d="M0 142 Q90 126 180 140 T320 136 V200 H0Z" fill="#8cbf62" ' + K + '/>';
  /* dois homens levando o cacho numa vara (13:23) */
  const VARA = (x, y, s) => g(x, y, s, D.P(-52, 0, { c: '#a8683a', b: '#5a3a1c', k: 1, h: 1, d: true, a: 'abertos' }) + D.P(52, 0, { c: '#4f7a9a', b: '#5a3a1c', k: 2, h: 0, d: true, u: '#efe3c8', a: 'abertos' }) + CACHO(0, -28, .56) + '<path d="M-86 -36 H86" stroke="#22303c" stroke-width="6.400" stroke-linecap="round"/><path d="M-86 -36 H86" stroke="#a87444" stroke-width="3.600" stroke-linecap="round"/><circle cx="-74" cy="-36" r="3.4" fill="#c68a5c" ' + F + '/><circle cx="-30" cy="-36" r="3.4" fill="#c68a5c" ' + F + '/><circle cx="30" cy="-36" r="3.4" fill="#8f5a34" ' + F + '/><circle cx="74" cy="-36" r="3.4" fill="#8f5a34" ' + F + '/>');
  const FRUTOS = (x, y, s) => g(x, y, s, D.cesto(0, 0, 1.3) + ROMA(-10, -24, .9) + FIGO(4, -25, .9) + ROMA(14, -22, .8));
  const VISTO = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#2b8044" stroke="#fff" stroke-width="2.400"/><path d="M' + (x - 4) + ' ' + y + ' l3 4 l5.500 -8" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CADES() + [0, 1, 2, 3, 4].map((i) => g(150 + i * 36, 172 - (i % 2) * 5, 1, ESPIA(i, 1.05, 'baixo', true))).join('') + g(204, 195, 1, JOSUE(1.35, 'baixo', true)) + g(262, 196, 1, CALEBE(1.35, 'baixo', true)) + g(74, 196, 1, MOISES(1.55)),
        titulo: T('Os doze espias'), fala: T('O povo de Israel chegou à beira da terra que Deus prometeu. Deus mandou Moisés escolher doze homens, um de cada tribo, para conhecer a terra. Entre eles estavam Josué e Calebe.'), ref: 'Números 13:1-16', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CADES('dawn') + g(98, 195, 1, MOISES(1.6, 'aponta')) + g(188, 194, 1, JOSUE(1.4, 'segura', true)) + g(232, 188, 1, CALEBE(1.35, 'baixo', true)) + g(278, 194, 1, ESPIA(1, 1.35, 'baixo', true)),
        sub: T('A missão'), pergunta: T('O que Moisés pediu para os doze observarem?'),
        opcoes: [T('Como eram a terra, o povo, as cidades e as frutas'), T('Onde havia ouro escondido'), T('Quantas estrelas havia no céu')], certa: 0, ref: 'Números 13:17-20',
        explica: T('Moisés disse: vejam se a terra é boa, se as cidades têm muralhas e se há árvores. Tenham coragem e tragam frutas de lá!') });
      if (!c.vivo()) return;
      const NT = [3, 4, 5][nv];
      const LUGARES = [
        ['A cidade com muralhas', [180, 40, 112, 60], CIDADE(236, 96, .95), [236, 40]],
        ['A plantação de uvas', [58, 130, 92, 46], VINHA(104, 172, 1.1), [104, 128]],
        ['As árvores com frutas', [222, 104, 78, 80], ARVORE(262, 180, 1, ROMA), [262, 104]],
        ['O campo de trigo', [148, 102, 66, 44], [0, 1, 2, 3, 4, 5].map((i) => '<path d="M' + (156 + i * 10) + ' 142 v-24 m-4 2 l4 7 l4 -7 m-8 7 l4 7 l4 -7" stroke="#c98f1e" stroke-width="2.600" fill="none" stroke-linecap="round"/>').join(''), [181, 106]],
        ['O rebanho no monte', [30, 78, 84, 38], D.ovelha(52, 108, .62) + D.ovelha(78, 104, .62, true) + D.ovelha(98, 112, .62), [76, 82]]];
      await Painel.tocar(el, { sub: T('Quarenta dias de caminhada'), ref: 'Números 13:21-22', titulo: T('Observe a terra'), total: NT,
        texto: T('Os doze andaram pela terra inteira, do deserto até o norte. Toque em cada coisa que eles precisam contar a Moisés.'),
        fim: { titulo: T('Que terra bonita!'), texto: T('Havia colinas verdes, plantações e cidades grandes com muralhas altas. Agora eles já sabiam o que contar.') },
        desenho: (n, feitos) => ({
          fundo: CANAA + LUGARES.map((l, i) => i >= NT || feitos.includes(i) ? l[2] : '').join('') + g(30, 197, 1, CALEBE(1, n >= NT ? 'cima' : 'aponta')) + g(196, 198, 1, JOSUE(.95, n >= NT ? 'cima' : 'segura', true)) + (n >= NT ? '' : feitos.map((i) => VISTO(...LUGARES[i][3])).join('')),
          alvos: LUGARES.slice(0, NT).map((l, i) => ({ i, nome: T(l[0]), area: l[1], svg: l[2] })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const NF = [3, 4, 5][nv];
      const COLHER = [['O cacho de uvas', [128, 40, 64, 88], CACHO(160, 60, 1.1)], ['A romã', [240, 48, 38, 38], ROMA(259, 68, 1.5)], ['O figo', [40, 48, 38, 40], FIGO(59, 70, 1.5)], ['Mais uma romã', [272, 78, 38, 38], ROMA(291, 98, 1.5)], ['Mais um figo', [14, 84, 38, 38], FIGO(33, 104, 1.5)]];
      const ESCOL = D.ceu('day') + '<path d="M0 126 Q80 104 160 120 T320 112 V200 H0Z" fill="#a9c97a" ' + K + '/><path d="M0 150 Q160 138 320 150 V200 H0Z" fill="#8cbf62"/><path d="M0 164 Q160 152 320 166 V176 Q160 162 0 174Z" fill="#6fb7e0" ' + K + ' stroke-width="1.800"/>' +
        '<path d="M104 160 V44 M216 160 V44 M84 50 Q160 34 236 50" stroke="#22303c" stroke-width="9" fill="none"/><path d="M104 160 V44 M216 160 V44 M84 50 Q160 34 236 50" stroke="#8a6238" stroke-width="5.400" fill="none"/>' + [92, 112, 134, 186, 208, 228].map((x, i) => '<path d="M' + x + ' 42 q-13 -4 -12 7 q0 10 12 9 q12 1 11 -8 q0 -10 -11 -8Z" fill="' + (i % 2 ? '#7ab35a' : '#5d9a48') + '" ' + F + '/>').join('') +
        ARVORE(272, 158, 1.45) + ARVORE(44, 158, 1.45);
      await Painel.tocar(el, { sub: T('O vale de Escol'), ref: 'Números 13:23-24', titulo: T('Colha as frutas'), total: NF,
        texto: T('Num vale perto de Hebrom, havia frutas deliciosas. Era o tempo das primeiras uvas. Toque nas frutas para levar uma amostra.'),
        fim: { titulo: T('Que cacho pesado!'), texto: T('O cacho de uvas era tão grande que dois homens o levaram pendurado numa vara. O lugar ganhou o nome de Escol, que quer dizer cacho.') },
        desenho: (n, feitos) => n >= NF ? { fundo: CANAA + VINHA(270, 158, .9) + VARA(172, 190, 1.55) + FRUTOS(34, 194, .95), alvos: [] } : ({
          fundo: ESCOL + g(80, 197, 1, ESPIA(1, 1.1, 'cima')) + g(238, 197, 1, CALEBE(1.1, 'cima', true)) + D.cesto(160, 196, 1.4) + (feitos.includes(0) ? CACHO(160, 150, .5) : '') + feitos.filter((i) => i).map((i, k) => (i % 2 ? ROMA : FIGO)(142 + k * 12, 172, .9)).join(''),
          alvos: COLHER.slice(0, NF).map((l, i) => ({ i, nome: T(l[0]), area: l[1], svg: l[2] })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CADES() + g(40, 194, 1, MOISES(1.45)) + g(84, 184, 1, ARAO(1.25)) + VARA(206, 190, 1.2),
        sub: T('Eles voltaram!'), titulo: T('Boa notícia, mas...'), quem: T('Dez espias'), fala: T('A terra é ótima, dela correm leite e mel! Mas o povo de lá é forte, e as cidades têm muralhas enormes. Não vamos conseguir!'), ref: 'Números 13:25-31', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('dusk') + E.montanhas(120, '#8a6a7a') + D.deserto(132) + g(64, 194, 1, ESPIA(0, 1.35, 'abertos')) + g(118, 190, 1, ESPIA(3, 1.3, 'aponta')) + E.balao(226, 72, 82, 56, '<rect x="-90" y="-60" width="180" height="120" fill="#f6dfb0"/><path d="M-90 40 H90 V60 H-90Z" fill="#c9a06a"/>' + g(18, 46, 1.45, D.P(0, 0, { c: '#7a4a3a', b: '#c9a24a', k: 2, d: true, h: 1 })) + g(-36, 44, .9, '<path d="M-14 0 l5 -9 4 5 M10 0 l-3 -6" stroke="#22303c" stroke-width="2.200" fill="none"/><path d="M-16 -4 Q-4 -13 12 -8 Q18 -6 16 -1 Q4 2 -12 0Z" fill="#7ab35a" ' + F + '/><circle cx="13" cy="-5" r="1.400" fill="#22303c"/><path d="M15 -8 q6 -6 9 -5" stroke="#22303c" stroke-width="1.400" fill="none"/>'), 142, 140),
        sub: T('O medo cresceu'), pergunta: T('Os dez viram homens muito altos naquela terra. Como eles disseram que se sentiam perto deles?'),
        opcoes: [T('Pequenos como gafanhotos'), T('Fortes como leões'), T('Rápidos como águias')], certa: 0, ref: 'Números 13:33',
        explica: T('Eles olharam só para o tamanho do problema e se esqueceram do tamanho de Deus, que tinha aberto o mar para eles.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('night') + D.estrelas(26, 4, 90) + D.lua(276, 36) + '<path d="M0 134 Q160 120 320 134 V200 H0Z" fill="#7a6248" ' + K + '/>' + E.tenda(44, 148, .9, '#4a3a30') + E.tenda(270, 150, .95, '#4a3a30') + '<ellipse cx="160" cy="180" rx="96" ry="18" fill="#ffd98a" opacity=".2"/>' + D.fogo(160, 182, .8) + [[66, 190, 0], [106, 186, 1], [216, 186, 3], [258, 192, 4]].map(([x, y, i], k) => g(x, y, 1, POVO(i, 1.25, k % 2 ? 'ora' : 'baixo', k > 1, 1))).join('') + '<path d="M61 134 q-3 6 0 8 q3 -2 0 -8Z M222 130 q-3 6 0 8 q3 -2 0 -8Z" fill="#8fd0f0" ' + F + ' stroke-width="1"/>',
        sub: T('Uma noite triste'), pergunta: T('O povo acreditou nos dez espias. O que eles fizeram?'),
        opcoes: [T('Choraram a noite toda e quiseram voltar para o Egito'), T('Cantaram e entraram na terra'), T('Construíram barcos')], certa: 0, ref: 'Números 14:1-4',
        explica: T('Eles tinham sido escravos no Egito! O medo fez o povo esquecer tudo o que Deus já tinha feito.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CADES('dawn') + g(112, 194, 1, JOSUE(1.6, 'abertos')) + g(172, 195, 1, CALEBE(1.6, 'aponta')) + g(246, 194, 1, POVO(1, 1.2, 'baixo', true)) + g(284, 196, 1, POVO(0, 1.25, 'baixo', true)) + g(42, 194, 1, MOISES(1.25)),
        sub: T('Dois homens de coragem'), titulo: T('Monte a fala de Josué e Calebe'), texto: T('Josué e Calebe viram a mesma terra e os mesmos homens altos, mas confiaram em Deus. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('A terra é muito boa!'), T('O Senhor está conosco.'), T('Não tenham medo!')] : [T('A terra é muito boa!'), T('Se o Senhor se agradar de nós,'), T('ele nos dará essa terra.'), T('O Senhor está conosco.'), T('Não tenham medo!')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CADES('gold') + E.luz(160, .3) + E.ajoelhado(150, 194, 1.6, '#8a6a4a', MOISES(1, 'ora')) + g(252, 194, 1, POVO(3, 1, 'baixo', true)) + g(280, 196, 1, POVO(4, .8, 'baixo', true)) + g(50, 194, 1, POVO(1, 1.1)),
        titulo: T('Moisés orou pelo povo'), fala: T('Moisés pediu perdão pelo povo, e Deus perdoou. Mas aqueles adultos não quiseram confiar, e por isso andaram quarenta anos no deserto, um ano para cada dia da viagem. Os filhos deles entrariam na terra, junto com Josué e Calebe.'), ref: 'Números 14:19-34', botao: T('Continuar') });
      if (!c.vivo()) return;
      const pares = [
        [T('Calebe'), T('Falou primeiro: vamos subir e conquistar a terra!'), T('Deus disse que Calebe tinha outro espírito e o seguia de todo o coração.'), 'Números 14:24'],
        [T('Os dez espias'), T('Encheram o povo de medo'), T('Eles contaram só as dificuldades e deixaram Deus de fora.'), 'Números 13:32'],
        [T('Moisés'), T('Orou para Deus perdoar o povo'), T('Moisés lembrou que Deus demora a ficar irado e é cheio de amor.'), 'Números 14:18-19'],
        [T('Josué'), T('Mais tarde levou o povo para a terra'), T('Depois de Moisés, Deus escolheu Josué para atravessar o Jordão com o povo.'), 'Josué 1:1-2']];
      erros += await Painel.ligar(el, { arte: CADES() + g(56, 194, 1, MOISES(1.45)) + g(124, 194, 1, JOSUE(1.45, 'abertos')) + g(194, 194, 1, CALEBE(1.45, 'cima')) + g(262, 194, 1, ESPIA(3, 1.4, 'ora', true)),
        sub: T('Cada um fez uma escolha'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('josue'); Progresso.personagem('calebe'); Progresso.lugar('Hebrom'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CANAA + D.raios(160, 80, '#fff', .3) + CIDADE(250, 98, .7) + VINHA(262, 176, 1.1) + g(116, 194, 1, JOSUE(1.7, 'cima')) + g(182, 195, 1, CALEBE(1.7, 'cima')) + FRUTOS(50, 192, 1.1),
        titulo: T('Deus é maior que o gigante'), texto: T('Doze homens viram a mesma terra. Dez olharam para o medo, e dois olharam para Deus. Quando algo parecer grande demais para você, lembre: o Senhor está com você!'),
        verso: T('O Senhor está conosco. Não tenham medo deles.'), ref: 'Números 14:9', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
