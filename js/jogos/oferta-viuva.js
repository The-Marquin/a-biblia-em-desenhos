/* A oferta da viúva (Marcos 12:38-44; Lucas 21:1-4). Aventura em etapas:
   1. Jesus sentado no pátio (12:41). 2. O pátio do templo, com Painel.tocar. 3. O que Jesus observava (12:41).
   4. Os ricos e o barulho das moedas (12:41), com Painel.tocar. 5. Quem veio depois (12:42). 6. As duas moedinhas, com Painel.tocar.
   7. Quanto valiam. 8. Jesus chama os discípulos (12:43), com Painel.montar. 9. Por que ela deu mais (12:44).
   10. O que Deus olha (1 Samuel 16:7). 11. Presentes que não custam dinheiro, com Painel.tocar. 12. Para pensar. 13. Cada um na história.
   Época: no pátio das mulheres do templo de Herodes havia caixas de ofertas com a boca em forma de trombeta (a Mishná conta treze),
   e uma escada em meia-lua, de quinze degraus, subia até uma grande porta de bronze. A moedinha de cobre (lepto) era a menor de todas.
   Cuidado: a história fala do coração. O jogo nunca pede dinheiro, não promete troca e diz que ninguém deve ser obrigado a dar. */
Jogos.registrar('oferta-viuva', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const JESUS = (s, a, f) => D.J(0, 0, { a: a || 'baixo', s, f });
  const VIUVA = (s, a, f) => R.veste(D.P(0, 0, { c: '#75808c', b: '#5a5348', m: 1, v: '#b5b1a6', k: 1, h: '#7a7068', a: a || 'segura', s, f }), '<path d="M-11 -9 l5 0 l1 5 l-6 0Z" fill="#94867a" ' + F + ' stroke-width="1"/><path d="M-10 -10.500 v2 M-7.500 -10.500 v2 M-4.500 -6 h2" stroke="#e8e0d0" stroke-width="1"/>');
  /* ricos: tecidos tingidos, com franjas compridas */
  const RICO = (i, s, a, f) => { const c = [['#7a3a8a', '#4a2056'], ['#2f6a8f', '#1c4058'], ['#a8432f', '#6a2418'], ['#3f7a5a', '#244a36'], ['#b5802f', '#6f4c14']][i % 5]; return R.veste(D.P(0, 0, { c: c[0], b: '#f2cf5b', k: 1 + i % 2, h: [0, 3, 1][i % 3], d: true, u: ['#f7efd9', '#e9d8a4', '#f1e2c8'][i % 3], a: a || 'segura', s, f }), R.xale(c[1], '#f2cf5b') + R.barra(c[1], '#f2cf5b')); };
  const PEDRO = (s, a, f) => R.veste(D.P(0, 0, { c: '#6c8fb3', b: '#a0703f', k: 1, h: 3, d: true, a: a || 'baixo', s, f }), R.barra('#41607f', '#e8d8b0'));
  const JOAO = (s, a, f) => R.veste(D.P(0, 0, { c: '#5a8a5a', b: '#d9b97a', k: 1, h: 1, a: a || 'baixo', s, f }), R.barra('#38603a', '#e8d8b0'));
  const TIAGO = (s, a, f) => R.veste(D.P(0, 0, { c: '#8a6a4a', b: '#d9b97a', k: 2, h: 0, d: true, a: a || 'baixo', s, f }), R.barra('#5a4028', '#e8c878'));
  /* caixa de ofertas: madeira com cintas de bronze e a boca de trombeta para cima */
  const CAIXA = (x, y, s) => g(x, y, s, '<ellipse cx="2" cy="1" rx="22" ry="4" opacity=".18"/><path d="M-17 0 V-22 H17 V0Z" fill="#a8683c" ' + K + '/><path d="M-17 -15 H17 M-17 -7 H17" stroke="#7f4a26" stroke-width="1.500"/><path d="M-12 -22 V0 M12 -22 V0" stroke="#22303c" stroke-width="4.600"/><path d="M-12 -21 V-1 M12 -21 V-1" stroke="#d99a4e" stroke-width="2.200"/><path d="M-19 -22 H19 V-26 H-19Z" fill="#c9834a" ' + F + '/><path d="M-3.500 -26 Q-4 -36 -13 -46 H13 Q4 -36 3.500 -26Z" fill="#e0a850" ' + K + '/><path d="M3 -28 Q4 -37 10 -44" stroke="#a8702a" stroke-width="2.400" fill="none"/><ellipse cy="-46" rx="13" ry="4" fill="#7a4a1e" ' + F + '/>');
  const PORTA = (x, y, s) => g(x, y, s, '<path d="M-24 0 V-52 Q0 -66 24 -52 V0Z" fill="#c9883a" ' + K + '/><path d="M0 -58 V0" ' + F + '/><path d="M-19 -47 H-5 V-30 H-19Z M5 -47 H19 V-30 H5Z M-19 -25 H-5 V-6 H-19Z M5 -25 H19 V-6 H5Z" fill="#e3b060" stroke="#7a4f1a" stroke-width="1.500"/><circle cx="-3.500" cy="-27" r="1.800" fill="#7a4f1a"/><circle cx="3.500" cy="-27" r="1.800" fill="#7a4f1a"/>');
  const ESCADA = (x, y, s) => g(x, y, s, [0, 1, 2, 3, 4].map((i) => '<path d="M' + (-30 - i * 7) + ' ' + (i * 5) + ' Q0 ' + (6 + i * 7) + ' ' + (30 + i * 7) + ' ' + (i * 5) + ' V' + (i * 5 - 5) + ' H' + (-30 - i * 7) + 'Z" fill="' + (i % 2 ? '#e4d2a8' : '#f1e4c4') + '" ' + F + '/>').reverse().join(''));
  /* o pátio: muro de pedra clara, colunas com ouro, a porta de bronze e, atrás, o santuário */
  const PATIO = (ceu) => D.ceu(ceu || 'day') + (ceu ? '' : D.nuvem(56, 26, .6)) + '<path d="M118 78 V22 H202 V78Z" fill="#fdf8ea" ' + K + '/><path d="M112 22 v-9 H208 v9Z" fill="#e8b23a" ' + K + '/><path d="M128 76 V28 M140 76 V28 M180 76 V28 M192 76 V28" stroke="#dccba0" stroke-width="4"/>' +
    '<path d="M-4 134 V72 H324 V134Z" fill="#ecdcb4" ' + K + '/><path d="M-4 72 v-8 H324 v8Z" fill="#d9bd7e" ' + K + '/><path d="M0 92 H124 M196 92 H320 M0 112 H124 M196 112 H320 M44 72 V92 M108 72 V92 M212 72 V92 M276 72 V92 M66 92 V112 M254 92 V112 M44 112 V134 M276 112 V134" stroke="#cdb684" stroke-width="1.500"/>' + PORTA(160, 124, 1) +
    [16, 66, 254, 304].map((x) => R.colunata(x, 58, 140, 7)).join('') + '<path d="M0 134 H320 V200 H0Z" fill="#dccba4"/><path d="M0 134 H122 M198 134 H320" ' + K + '/><path d="M0 154 H320 M0 176 H320 M40 134 L26 154 M96 134 L88 154 M224 134 L232 154 M280 134 L294 154 M68 154 L54 176 M160 156 V176 M252 154 L266 176 M112 176 L104 200 M208 176 L216 200" stroke="#bfa97a" stroke-width="1.500"/>' + ESCADA(160, 128, .8);
  const CAIXAS = CAIXA(92, 152, .8) + CAIXA(228, 152, .8);
  const BANCO = (x, y, s) => g(x, y, s, '<path d="M-30 0 V-12 H30 V0Z" fill="#efe0bc" ' + K + '/><path d="M-34 -12 v-6 H34 v6Z" fill="#fbf3dc" ' + K + '/>');
  const SENTADO = (x, y, s, a, f) => BANCO(x, y, s) + E.sentado(x, y - 15 * s, s, '#fbfbf5', JESUS(1, a || 'segura'), f);
  const MOEDA = (x, y, r, c) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (c || '#f2cf5b') + '" ' + F + '/><circle cx="' + x + '" cy="' + y + '" r="' + (r * .6).toFixed(1) + '" fill="none" stroke="#8a5f1a" stroke-width="1"/>';
  /* lepto: moedinha de cobre gasta, de borda torta, com a estrela de um lado e a âncora do outro */
  const LEPTO = (x, y, s, i) => g(x, y, s, '<path d="M-13 -3 Q-13 -13 -2 -13 Q11 -14 13 -2 Q14 10 3 13 Q-10 14 -13 -3Z" fill="#b8743c" ' + K + '/><path d="M-9 -3 Q-9 -9 -2 -9.500 Q8 -10 9 -1" stroke="#e3aa74" stroke-width="1.800" fill="none"/>' + (i ? '<path d="M0 -6 V7 M-4 -3 H4 M-6 2 Q-5 7 0 7 Q5 7 6 2" stroke="#6a3d18" stroke-width="1.800" fill="none"/>' : '<path d="M0 -6 V7 M-6 .5 H6 M-4.500 -4 L4.500 5 M4.500 -4 L-4.500 5" stroke="#6a3d18" stroke-width="1.600"/>'));
  const CORACAO = (x, y, s, c) => g(x, y, s, '<path d="M0 12 C-22 -3 -14 -17 -5 -15 Q-1 -14 0 -9 Q1 -14 5 -15 C14 -17 22 -3 0 12Z" fill="' + (c || '#d9483a') + '" ' + K + '/><path d="M-8 -9 q-3 4 0 8" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: PATIO() + CAIXA(206, 160, 1) + CAIXA(268, 160, 1) + SENTADO(76, 192, 1.45) + g(150, 194, 1, JOAO(1.3, 'baixo', true)),
        titulo: T('A oferta da viúva'), fala: T('Jesus estava no templo, em Jerusalém. Ele se sentou em frente às caixas de ofertas e ficou observando as pessoas que passavam.'), ref: 'Marcos 12:41', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const LUG = [
        [T('A caixa em forma de trombeta'), [58, 104, 62, 62], CAIXA(90, 162, 1.1), 90, 164, 26],
        [T('A grande porta de bronze'), [132, 62, 56, 58], '', 160, 122, 26],
        [T('A escada em meia-lua'), [124, 122, 72, 46], '', 160, 156, 48],
        [T('As colunas altas'), [226, 52, 54, 92], '', 254, 142, 20],
        [T('O santuário coberto de ouro'), [116, 6, 88, 54], '', 160, 60, 40]], NL = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('O pátio do templo'), ref: 'Marcos 12:41', titulo: T('Conheça o lugar'), total: NL,
        texto: T('Homens e mulheres podiam ficar neste pátio. Contam que havia treze caixas, com a boca parecida com uma trombeta. Toque em cada lugar que brilha.'),
        fim: { titulo: T('Que lugar bonito!'), texto: T('As moedas caíam pela boca da caixa e faziam barulho: tlim, tlim, tlim!') },
        desenho: (n, feitos) => ({ fundo: PATIO() + CAIXA(90, 162, 1.1) + CAIXA(226, 160, 1) + g(286, 192, 1, R.galileu(1, 1.25, 'baixo', true)) + g(34, 192, 1, R.galileu(0, 1.25, 'baixo')),
          alvos: LUG.slice(0, NL).map((p, i) => ({ i, nome: p[0], area: p[1], svg: '<rect class="an-pulsa" x="' + p[1][0] + '" y="' + p[1][1] + '" width="' + p[1][2] + '" height="' + p[1][3] + '" rx="12" fill="#ffd54a" fill-opacity=".38" stroke="#ffb400" stroke-width="3"/>' })).filter((a) => !feitos.includes(a.i)),
          frente: feitos.map((i) => { const a = LUG[i][1]; return '<path transform="translate(' + (a[0] + a[2] - 8) + ' ' + (a[1] + 10) + ')" d="M0 -9 l2.500 6.500 6.500 2.500 -6.500 2.500 -2.500 6.500 -2.500 -6.500 -6.500 -2.500 6.500 -2.500Z" fill="#fff6c4" ' + F + '/>'; }).join('') }) });
      if (!c.vivo()) return;
      const NR = [3, 4, 5][nv], RX = (i) => 160 + (i - (NR - 1) / 2) * 60;
      await Painel.tocar(el, { sub: T('Tlim, tlim, tlim!'), ref: 'Marcos 12:41', titulo: T('Os ricos dão as suas ofertas'), total: NR,
        texto: T('Muitas pessoas ricas chegaram e puseram bastante dinheiro nas caixas. Toque em cada uma.'),
        fim: { titulo: T('Quanto barulho!'), texto: T('Todos podiam ver e ouvir as ofertas grandes. Mas Jesus estava prestando atenção em outra coisa.') },
        desenho: (n, feitos) => ({ fundo: PATIO() + CAIXA(112, 138, .72) + CAIXA(208, 138, .72) + feitos.map((i) => g(RX(i), 196, 1, RICO(i, 1.12, 'baixo')) + MOEDA((i % 2 ? 208 : 112) - 6 + i * 2, 98 - i * 5, 4.500) + MOEDA((i % 2 ? 208 : 112) + 5 - i, 92 - i * 5, 5)).join(''),
          alvos: Array.from({ length: NR }, (_, i) => ({ i, nome: T('Pessoa rica {n}', { n: i + 1 }), area: [RX(i) - 27, 128, 54, 70], svg: '<ellipse class="an-pulsa" cx="' + RX(i) + '" cy="195" rx="25" ry="6" fill="#ffd54a" opacity=".9"/>' + g(RX(i), 196, 1, RICO(i, 1.12, 'segura') + g(0, -26, 1, '<path d="M-7 4 Q-10 -6 -3 -8 H3 Q10 -6 7 4 Q0 8 -7 4Z" fill="#c9974a" ' + F + '/><path d="M-4 -8 H4" stroke="#6a4420" stroke-width="2.400"/>')) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PATIO() + CAIXA(232, 164, 1.1) + SENTADO(56, 194, 1.25) + g(168, 195, 1, VIUVA(1.75, 'segura')) + g(292, 192, 1, RICO(1, 1.4, 'baixo')),
        sub: T('Bem devagarinho'), pergunta: T('Então chegou alguém que quase ninguém notou. Quem era?'),
        opcoes: [T('Uma viúva pobre'), T('Uma rainha de outro país'), T('Um soldado romano')], certa: 0, ref: 'Marcos 12:42',
        explica: T('Viúva é a mulher cujo marido morreu. Naquele tempo, muitas ficavam sem ninguém para ajudar, e Deus mandava o povo cuidar delas. Pouco antes, Jesus tinha repreendido quem tomava as casas das viúvas.') });
      if (!c.vivo()) return;
      await Painel.tocar(el, { sub: T('Duas moedinhas'), ref: 'Marcos 12:42', titulo: T('Tudo o que ela tinha'), total: 2,
        texto: T('A viúva abriu a mão. Nela havia só duas moedinhas de cobre. Toque em cada uma para ela pôr na caixa.'),
        fim: { titulo: T('Tlim... tlim...'), texto: T('Foi um barulhinho tão baixo! Mas Jesus viu e ouviu.') },
        desenho: (n, feitos) => ({ fundo: PATIO() + g(62, 197, 1, VIUVA(2.05, n >= 2 ? 'ora' : 'segura')) + CAIXA(252, 194, 1.75) + feitos.map((i) => LEPTO(238 + i * 28, 94 - i * 12, .8, i)).join('') + (feitos.length ? '<path d="M252 84 V108" stroke="#8a5f1a" stroke-width="2" stroke-dasharray="3 5"/>' : '') +
            (n >= 2 ? '' : '<path d="M112 178 Q108 158 124 156 H178 Q196 156 194 170 Q190 188 164 190 H132 Q116 190 112 178Z" fill="#c98d62" ' + K + '/><path d="M178 156 Q196 144 200 150 Q204 158 192 168 M124 172 Q150 182 184 172" ' + F + ' fill="#c98d62"/><path d="M104 172 L118 162 L122 190 L104 192Z" fill="#75808c" ' + K + '/>'),
          alvos: [0, 1].map((i) => ({ i, nome: T('Moedinha {n}', { n: i + 1 }), area: [122 + i * 36 - 11, 138, 47, 50], svg: '<circle class="an-pulsa" cx="' + (138 + i * 34) + '" cy="164" r="19" fill="#ffd54a" opacity=".7"/>' + LEPTO(138 + i * 34, 164, 1, i) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: '<rect width="320" height="200" fill="#f1e2bd"/><path d="M0 62 H320 V200 H0Z" fill="#b98656"/><path d="M0 62 H320" ' + K + '/><path d="M0 96 H320 M0 140 H320 M60 62 V96 M190 62 V96 M120 96 V140 M260 140 V200 M40 140 V200" stroke="#99683c" stroke-width="1.500"/><ellipse cx="84" cy="158" rx="42" ry="8" opacity=".15"/>' + LEPTO(66, 144, 1.150, 0) + LEPTO(102, 147, 1.150, 1) + '<g transform="translate(-126 -82) scale(1.420)"><ellipse cx="232" cy="176" rx="56" ry="9" opacity=".15"/>' + [[200, 168], [226, 172], [252, 168], [212, 154], [240, 154], [226, 140]].map((p) => MOEDA(p[0], p[1], 14)).join('') + '<path d="M262 170 Q254 138 270 130 H290 Q306 138 298 170 Q280 178 262 170Z" fill="#c9974a" ' + K + '/><path d="M268 130 Q280 122 292 130" stroke="#6a4420" stroke-width="4" fill="none"/></g>',
        sub: T('A menor de todas'), pergunta: T('Quanto valiam as duas moedinhas da viúva?'),
        opcoes: [T('Muito pouco: eram as menores moedas que existiam'), T('O bastante para comprar um palácio'), T('Mais do que o ouro dos ricos')], certa: 0, ref: 'Marcos 12:42',
        explica: T('Com as duas juntas, quase não dava para comprar nada. Mesmo assim, ela quis dar a Deus o que tinha.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: PATIO() + CAIXA(284, 150, .8) + g(244, 158, .8, VIUVA(1, 'baixo')) + g(92, 196, 1, JESUS(1.85, 'aponta')) + g(30, 194, 1, PEDRO(1.45, 'baixo')) + g(156, 197, 1, TIAGO(1.4, 'baixo', true)) + g(196, 197, 1, JOAO(1.35, 'abertos', true)),
        sub: T('Venham ver!'), titulo: T('Monte o que Jesus disse'), texto: T('Jesus chamou os discípulos para contar o que tinha visto. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Esta viúva pobre'), T('deu mais'), T('do que todos.')] : [T('Eu digo a verdade:'), T('esta viúva pobre'), T('deu mais'), T('do que todos.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PATIO('gold') + D.raios(96, 100, '#fff', .3) + g(96, 196, 1, VIUVA(1.9, 'ora')) + CORACAO(96, 70, 1.15) + g(214, 194, 1, RICO(0, 1.45, 'baixo')) + g(262, 192, 1, RICO(2, 1.4, 'baixo')) + g(302, 194, 1, RICO(3, 1.35, 'baixo')),
        sub: T('Uma conta diferente'), pergunta: T('Como duas moedinhas podiam ser mais do que tanto dinheiro?'),
        opcoes: [T('Os outros deram o que sobrava, e ela deu tudo o que tinha'), T('As moedinhas dela eram mágicas'), T('Jesus contou errado')], certa: 0, ref: 'Marcos 12:44',
        explica: T('Jesus não olhou o tamanho da oferta. Ele viu o amor e a confiança dela em Deus.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PATIO() + SENTADO(160, 192, 1.75, 'abertos') + g(58, 195, 1, VIUVA(1.45, 'baixo')) + g(262, 194, 1, RICO(4, 1.45, 'baixo', true)) + CORACAO(58, 98, .75) + CORACAO(262, 96, .75),
        sub: T('O que Deus vê'), pergunta: T('As pessoas veem a aparência. Para onde Deus olha?'),
        opcoes: [T('Para o coração'), T('Para o tamanho da casa'), T('Para as roupas')], certa: 0, ref: '1 Samuel 16:7',
        explica: T('Deus ama os ricos e os pobres. Ele não vende a sua bênção: o amor dele é de graça!') });
      if (!c.vivo()) return;
      /* presentes que não custam dinheiro */
      const DAR = [
        [T('Um abraço'), R.abraco(0, 0, .72, D.P(0, 0, { c: '#d9708a', b: '#a84a64', m: 1, k: 1, h: 1 }), D.P(0, 0, { c: '#5a86ad', b: '#3a5f80', k: 2, h: 0 }), '#d9708a', '#5a86ad', '#c98d62', '#8d5a3a')],
        [T('Ajuda em casa'), '<path d="M9 -2 L-6 -46" stroke="#22303c" stroke-width="5.600" stroke-linecap="round"/><path d="M9 -2 L-6 -46" stroke="#a8743f" stroke-width="3" stroke-linecap="round"/><path d="M2 -14 L15 -19 Q26 -6 24 0 H2Z" fill="#e8b84a" ' + K + '/><path d="M8 -2 L7 -12 M14 -2 L12 -14 M19 -2 L16 -14" stroke="#a87a24" stroke-width="1.500"/><circle cx="-14" cy="-3" r="2" fill="#8a7a5a"/><circle cx="-8" cy="-1" r="1.500" fill="#8a7a5a"/>'],
        [T('Uma oração'), g(0, 0, .8, D.P(0, 0, { c: '#e0a03a', b: '#a8701f', k: 2, h: 0, a: 'ora', o: 1 }))],
        [T('Um brinquedo emprestado'), '<path d="M-22 -8 H20 L16 -20 H4 V-34 H-12 V-20 H-20Z" fill="#d9483a" ' + K + '/><path d="M-8 -30 H0 V-21 H-8Z" fill="#bfe3f2" ' + F + '/><circle cx="-12" cy="-6" r="7" fill="#3a4250" ' + F + '/><circle cx="-12" cy="-6" r="2.600" fill="#f2cf5b"/><circle cx="10" cy="-6" r="7" fill="#3a4250" ' + F + '/><circle cx="10" cy="-6" r="2.600" fill="#f2cf5b"/>'],
        [T('Tempo para ouvir'), g(-10, 0, .66, D.P(0, 0, { c: '#7a6aa8', b: '#e0d8f0', m: 1, k: 0, h: '#c9c4bc', a: 'aponta' })) + g(12, 0, .52, D.P(0, 0, { c: '#5f9a4a', b: '#3f6434', k: 1, h: 1, a: 'segura' })) + '<path d="M-6 -44 h16 q4 0 4 -4 v-6 q0 -4 -4 -4 h-14 q-4 0 -4 4 v6 q0 4 2 4 l-2 5Z" fill="#fff" ' + F + '/><path d="M-4 -53 h11 M-4 -49 h8" stroke="#8a93a0" stroke-width="1.600"/>']];
      const ND = [3, 4, 5][nv], GX = (i) => 160 + (i - (ND - 1) / 2) * 61;
      const CARTAO = (i, ok) => '<path d="M' + (GX(i) - 27) + ' 92 h54 q3 0 3 3 v66 q0 3 -3 3 h-54 q-3 0 -3 -3 v-66 q0 -3 3 -3Z" fill="' + (ok ? '#fff3c4' : '#fffdf6') + '" ' + K + '/>' + g(GX(i), 156, 1, DAR[i][1]) + (ok ? CORACAO(GX(i) + 21, 96, .5) : '');
      await Painel.tocar(el, { sub: T('Presentes do coração'), ref: 'Atos 20:35', titulo: T('O que dá para dar sem dinheiro?'), total: ND,
        texto: T('Para ser generoso, ninguém precisa ter dinheiro. Toque em cada presente que você também pode dar.'),
        fim: { titulo: T('Quanta coisa boa!'), texto: T('Um gesto pequeno, feito com amor, é grande para Deus.') },
        desenho: (n, feitos) => ({ fundo: D.ceu('day') + D.sol(284, 32, 13) + D.nuvem(60, 36, .8) + D.morros(120, '#c9d8a0', '#a8c47c') + D.chao(158, '#a8c878') + D.arvore(20, 176, .9) + D.arvore(302, 176, .85) + (n >= ND ? D.raios(160, 60, '#fff', .3) + CORACAO(160, 58, 1.7) : '') + feitos.map((i) => CARTAO(i, true)).join(''),
          alvos: DAR.slice(0, ND).map((p, i) => ({ i, nome: p[0], area: [GX(i) - 30, 90, 60, 78], svg: '<rect class="an-pulsa" x="' + (GX(i) - 33) + '" y="86" width="66" height="84" rx="9" fill="#ffc83a" opacity=".8"/>' + CARTAO(i, false) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(116, '#c9d8a0', '#a8c47c') + D.sol(284, 34, 14) + D.casa(18, 146, 60, 48, '#f1dcae') + D.arvore(292, 154, 1.1) + g(112, 196, 1, D.P(0, 0, { c: '#5a86ad', b: '#3a5f80', k: 2, h: 0, a: 'segura', s: 1.6 })) + g(206, 196, 1, D.P(0, 0, { c: '#e0a03a', b: '#a8701f', m: 1, k: 0, h: 2, a: 'segura', s: 1.6, f: true })) + g(160, 176, 1, '<path d="M-20 6 H20 L15 -9 H-15Z" fill="#fff" ' + K + '/><path d="M-13 -9 Q-13 -20 0 -20 Q13 -20 13 -9Z" fill="#d9a560" ' + F + '/><path d="M-6 -16 l3 5 M1 -18 l3 6" stroke="#9a6a34" stroke-width="1.500"/>'),
        sub: T('Para pensar'), pergunta: T('Qual destas atitudes combina com o que Jesus ensinou?'),
        opcoes: [T('Repartir o lanche com alegria, porque eu quis'), T('Dar um presente só para todo mundo ver'), T('Obrigar os outros a dar')], certa: 0, ref: '2 Coríntios 9:7',
        explica: T('A Bíblia diz que Deus ama quem dá com alegria, sem ser forçado. Se alguém pedir as suas coisas de um jeito estranho, fale com os seus pais.') });
      if (!c.vivo()) return;
      const pares = [
        [T('A viúva pobre'), T('Deu duas moedinhas'), T('Era tudo o que ela tinha.'), 'Marcos 12:42'],
        [T('Os ricos'), T('Deram o que sobrava'), T('Eles puseram muito dinheiro nas caixas.'), 'Marcos 12:44'],
        [T('Jesus'), T('Viu o coração de cada um'), T('Ele estava sentado em frente às caixas.'), 'Marcos 12:41'],
        [T('Os discípulos'), T('Foram chamados para aprender'), T('Jesus explicou a eles o que tinha visto.'), 'Marcos 12:43']];
      erros += await Painel.ligar(el, { arte: PATIO() + SENTADO(58, 192, 1.35) + g(122, 195, 1, PEDRO(1.45, 'baixo')) + g(182, 196, 1, VIUVA(1.6, 'segura')) + CAIXA(236, 180, 1) + g(288, 194, 1, RICO(0, 1.45, 'baixo', true)),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('viuva-pobre'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: PATIO('gold') + D.raios(160, 60, '#fff', .3) + CAIXA(250, 176, 1.1) + g(172, 196, 1, VIUVA(1.85, 'cima')) + g(80, 196, 1, JESUS(1.9, 'abertos')) + CORACAO(172, 66, .9),
        titulo: T('Pequeno para nós, grande para Deus'), texto: T('Ninguém sabe o nome daquela viúva, mas Jesus a viu. Ele também vê você e cada gesto de amor que você faz, mesmo quando ninguém mais percebe.'),
        verso: T('Esta viúva pobre deu mais do que todos.'), ref: 'Marcos 12:43', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
