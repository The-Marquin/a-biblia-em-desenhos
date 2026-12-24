/* Jacó (Gênesis 25–33). Aventura em etapas:
   1. Os gêmeos de Isaque e Rebeca: Esaú, caçador, e Jacó, homem tranquilo que vivia nas tendas (25:24-27).
   2. O prato de lentilhas: Esaú troca o direito de filho mais velho por um ensopado (25:29-34).
   3. Jacó engana o pai e foge da raiva de Esaú para Harã, a casa de Labão (27:41-43; 28:10).
   4. Betel (toques próprios em SVG `.jc-palco`): o sonho da escada, com os anjos subindo e descendo (28:12), e a promessa
      de Deus: "Estou com você e o guardarei por onde for" (28:15).
   5. Os anos em Harã: sete anos por Raquel, que pareceram poucos dias (29:20); a família de Jacó (Painel.ligar).
   6. A volta: Jacó ora com medo (32:9-12), e Esaú corre ao seu encontro e o abraça (33:4).
   Época: tempo dos patriarcas; pastores que moravam em tendas, com ovelhas, cabras e camelos. */
Jogos.registrar('jaco', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const O_JACO = { c: '#5f8250', b: '#c9a46a', k: 1, h: 1, d: true, u: '#e8dcc0' }, O_ESAU = { c: '#a84e2a', b: '#4e3018', k: 1, h: '#8a3f1c', d: true };
  const VERDE = R.LISTRAS + R.barra('#38502f', '#e8dcc0'), PELES = '<path d="M-9 -37.500 Q0 -30 9 -37.500 L11 -28 L7 -30 L4 -24 L0 -29 L-4 -24 L-7 -30 L-11 -28Z" fill="#8a5f38" ' + F + '/><path d="M-6 -33 l1 3 M-1 -31 l0 3 M5 -33 l-1 3" stroke="#5a3a1e" stroke-width="1.300"/>' + R.barra('#5e2c16', '#e0b070');
  const JACO = (s, a, f, mais) => R.veste(D.P(0, 0, Object.assign({}, O_JACO, { a: a || 'baixo', s, f })), VERDE + (mais || ''));
  /* Esaú: ruivo e peludo (25:25), caçador, com pele de animal nos ombros */
  const ESAU = (s, a, f, mais) => R.veste(D.P(0, 0, Object.assign({}, O_ESAU, { a: a || 'baixo', s, f })), PELES + (mais || ''));
  const ISAQUE = (s, a, f) => R.veste(D.P(0, 0, { c: '#e3d3ac', b: '#8a6a4a', k: 1, h: 3, d: true, u: '#f6efdf', o: 1, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#8a6a4a', '#f2dfae') + R.xale('#a8683a', '#f0d9a4'));
  const REBECA = (s, a, f) => R.veste(D.P(0, 0, { c: '#3a6aa0', b: '#d9b45a', m: 1, v: '#efe0bc', k: 1, h: 0, a: a || 'baixo', s, f }), R.barra('#23466e', '#f2cf5b'));
  const RAQUEL = (s, a, f) => R.veste(D.P(0, 0, { c: '#c0506a', b: '#f0d9a4', m: 1, v: '#f6ead0', k: 1, h: 0, a: a || 'baixo', s, f }), R.barra('#7a2a40', '#f2cf5b'));
  const ANJO = (s, a, f) => D.P(0, 0, { c: '#fffaf0', b: '#f2cf5b', k: 0, l: 1, w: 1, a: a || 'abertos', s: s || .4, f });
  const ARCO = '<path d="M13 -46 Q27 -28 13 -6" stroke="#22303c" stroke-width="4.600" fill="none" stroke-linecap="round"/><path d="M13 -46 Q27 -28 13 -6" stroke="#8a5a32" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M13 -46 V-6" stroke="#f1e6cf" stroke-width="1.200"/>';
  const CARVALHOS = R.carvalho(24, 150, .62);
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + D.nuvem(40, 40, .7) + D.nuvem(214, 28, .55) + D.morros(112, '#cbd39a', '#aebf74') + D.chao(146, '#c9bf7e');
  const OVELHAS = (xs, y) => xs.map((x, i) => i % 3 === 2 ? R.carneiro(x, y + (i % 2) * 5, .72) : D.ovelha(x, y + (i % 2) * 5, .76, i % 2 === 1)).join('');
  /* panela de barro sobre três pedras, com o ensopado vermelho (25:30) */
  const PANELA = (x, y, s) => g(x, y, s, '<ellipse cy="2" rx="30" ry="5" opacity=".18"/>' + D.fogo(-8, 0, .62) + D.fogo(9, 0, .56) + '<path d="M-28 2 q-1 -11 9 -11 q8 1 8 11Z M12 2 q0 -11 8 -11 q9 1 9 11Z" fill="#a39a88" ' + F + '/><path d="M-19 -36 Q-26 -14 0 -11 Q26 -14 19 -36Z" fill="#a8623a" ' + K + '/><path d="M-19 -27 Q0 -21 19 -27" stroke="#6e3a1e" stroke-width="1.600" fill="none"/><ellipse cy="-36" rx="20" ry="6" fill="#c9774a" ' + K + '/><ellipse cy="-36" rx="15.500" ry="3.900" fill="#b8341f"/><path d="M-9 -36 h2 M-3 -34.500 h2 M4 -36.500 h2 M9 -35 h2 M0 -38 h2" stroke="#f0a060" stroke-width="1.700" stroke-linecap="round"/><g class="an-fumaca"><path d="M-7 -44 q-5 -7 0 -13 q4 -6 0 -12 M6 -45 q-5 -6 0 -12 q4 -6 1 -11" stroke="#fff" stroke-width="2.200" fill="none" opacity=".7" stroke-linecap="round"/></g>');
  /* a escada de Betel: degraus largos de luz, da terra até a porta do céu (28:12, 17) */
  const DEG = [...Array(13)].map((_, i) => { const t = i / 12; return [172 + 26 * t, 168 - 150 * Math.pow(t, .9), 50 - 33 * t, 13 - 6 * t]; });
  const CEU_BETEL = () => D.ceu('night') + D.estrelas(34, 5, 120) + D.raios(200, 8, '#ffe9a8', .13) + '<g class="an-pulsa"><circle cx="200" cy="2" r="66" fill="#ffe9a8" opacity=".16"/><circle cx="200" cy="2" r="44" fill="#fff3b0" opacity=".3"/><circle cx="200" cy="0" r="25" fill="#fffbe6" opacity=".75"/></g>' + '<path d="M0 150 Q60 120 120 140 T240 138 T320 132 V200 H0Z" fill="#2c3a52"/><path d="M0 164 Q90 150 180 162 T320 158 V200 H0Z" fill="#49583c" ' + K + '/>' +
    '<path d="M' + (DEG[0][0] - DEG[0][2] - 9) + ' 172 L' + (DEG[12][0] - 20) + ' 12 H' + (DEG[12][0] + 20) + ' L' + (DEG[0][0] + DEG[0][2] + 9) + ' 172Z" fill="#fff3b0" opacity=".2"/>' + DEG.map(([x, y, w, h], i) => '<path d="M' + (x - w) + ' ' + (y + h) + ' V' + y + ' H' + (x + w) + ' V' + (y + h) + 'Z" fill="' + (i % 2 ? '#ffe9a8' : '#fbdc86') + '" stroke="#b98f3c" stroke-width="' + (1.8 - i * .07) + '"/><path d="M' + (x - w + 2) + ' ' + (y + 1.500) + ' H' + (x + w - 2) + '" stroke="#fffdf0" stroke-width="1.800"/>').join('') + D.nuvem(120, 34, .7) + D.nuvem(222, 40, .62) + '<ellipse cx="172" cy="184" rx="66" ry="7" fill="#ffe9a8" opacity=".2"/>';
  const DORME = () => R.dorme(62, 190, 1, { cor: '#5f8250', cab: '#e8dcc0', barba: '#2a1a10', apoio: 'pedra', lista: '#dfe8cf' });
  const POCO = (x, y, s) => g(x, y, s, '<ellipse cy="3" rx="36" ry="7" opacity=".16"/><path d="M-28 -18 V-3 Q0 9 28 -3 V-18Z" fill="#b8a884" ' + K + '/><ellipse cy="-18" rx="28" ry="9" fill="#c9ba96" ' + K + '/><ellipse cy="-18" rx="19" ry="5.500" fill="#3f86b8" ' + F + '/><path d="M-27 -9 Q0 3 27 -9 M-16 -11 v9 M-3 -8 v9 M12 -9 v9 M22 -12 v9" stroke="#857857" stroke-width="1.400" fill="none"/><ellipse cx="39" cy="-7" rx="13" ry="11" fill="#a89a7c" ' + K + '/><path d="M32 -12 q5 -4 10 -3" stroke="#fff" stroke-width="2" opacity=".5" fill="none"/>');
  const PILAR = (x, y) => g(x, y, 1, '<ellipse cx="2" cy="1" rx="22" ry="4" opacity=".2"/><path d="M-15 0 Q-18 -34 -11 -58 Q-2 -69 9 -60 Q17 -36 15 0Z" fill="#b3a68e" ' + K + '/><path d="M6 -58 Q12 -32 10 -2" stroke="#000" stroke-width="5" opacity=".1" fill="none"/><path d="M-10 -58 Q-1 -65 8 -59 L6 -41 q-2 6 -4 0 l-1 -7 l-3 16 q-2 6 -4 0 l-1 -13Z" fill="#e8b23a" opacity=".9"/><path d="M-9 -20 l5 -3 M2 -14 l6 -2" stroke="#7d725c" stroke-width="1.500"/>');
  /* quem vem com Esaú, longe, no caminho (33:1) */
  const HOMENS = (xs, y, s) => xs.map((x, i) => g(x, y + i % 2 * 3, 1, R.anda(D.P(0, 0, { c: ['#8a6a4a', '#7a7a5a', '#a07a4a', '#6a5a4a'][i % 4], b: '#4a3020', k: 1 + i % 2, h: i % 2, d: true, u: i % 3 ? '#e2d3ae' : 0, s, a: 'cajado', f: 1 }), i))).join('');
  const ABRACO = (x, y, s) => R.abraco(x, y, s, R.veste(D.P(0, 0, Object.assign({}, O_JACO, { o: 1 })), VERDE), R.veste(D.P(0, 0, Object.assign({}, O_ESAU, { o: 1 })), PELES), O_JACO.c, O_ESAU.c);
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMPO() + CARVALHOS + E.tenda(236, 150, 1.45) + E.tenda(130, 144, .85, '#7a5a44') + OVELHAS([276, 300], 168) + g(52, 196, 1, ESAU(1.5, 'baixo', false, ARCO)) + g(122, 194, 1, ISAQUE(1.4)) + g(180, 195, 1, REBECA(1.38, 'segura', true)) + g(246, 196, 1, JACO(1.45, 'baixo', true)),
        titulo: T('Jacó'), fala: T('Isaque e Rebeca tiveram gêmeos. Esaú nasceu primeiro e cresceu caçador, homem do campo. Jacó era tranquilo e gostava de ficar nas tendas.'), ref: 'Gênesis 25:24-27', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('sunset') + D.morros(112, '#d9b98a', '#b8a468') + D.chao(146, '#c2a86a') + E.tenda(254, 152, 1.6) + g(76, 196, 1, ESAU(1.6, 'abertos')) + PANELA(158, 192, 1) + E.ajoelhado(228, 195, 1.5, '#5f8250', JACO(1, 'segura'), true),
        sub: T('O prato de lentilhas'), pergunta: T('Esaú voltou do campo cansado e com fome, e Jacó estava cozinhando um ensopado de lentilhas. O que Esaú deu a Jacó em troca do prato?'),
        opcoes: [T('O direito de filho mais velho'), T('O seu arco e as flechas'), T('Dez ovelhas do rebanho')], certa: 0, ref: 'Gênesis 25:29-34',
        explica: T('Esaú trocou o direito de filho mais velho por um prato de comida. Ele não deu valor à bênção que Deus tinha prometido à família.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dusk') + D.estrelas(12, 4, 60) + D.morros(112, '#8a7a90', '#75684f') + D.chao(146, '#a08a5c') + E.tenda(66, 152, 1.55) + R.lampada(28, 148, .8) + '<path d="M150 200 Q200 170 320 160" stroke="#c9b27a" stroke-width="16" fill="none" opacity=".5"/>' + g(108, 195, 1, REBECA(1.4, 'aponta')) + g(224, 196, 1, R.anda(R.veste(D.P(0, 0, Object.assign({}, O_JACO, { a: 'cajado', s: 1.5, g: '#a8703c' })), R.barra('#38502f', '#e8dcc0')), 1)),
        titulo: T('Jacó foge para Harã'), fala: T('Mais tarde, Jacó enganou o pai, que já não enxergava bem, e recebeu a bênção que Isaque queria dar a Esaú. Esaú ficou furioso, e Rebeca mandou Jacó fugir para Harã, para a casa do seu irmão Labão.'), ref: 'Gênesis 27:41-43', botao: T('Continuar') });
      if (!c.vivo()) return;
      await betel();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dawn') + D.sol(262, 74, 16) + D.morros(112, '#d9c49a', '#b9b078') + D.chao(146, '#cdb980') + R.carvalho(38, 152, .9) + PILAR(206, 190) + E.jarro(246, 194, .8) + E.ajoelhado(128, 194, 1.6, '#5f8250', JACO(1, 'ora')),
        titulo: T('A casa de Deus'), quem: T('Jacó'), fala: T('Jacó acordou e disse: "O Senhor está neste lugar, e eu não sabia!" De manhã, pôs de pé a pedra em que tinha dormido, como lembrança, e chamou aquele lugar de Betel, que quer dizer casa de Deus.'), ref: 'Gênesis 28:16-19', botao: T('Continuar a viagem') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO() + E.vila(178, 142, .7) + D.palmeira(168, 146, .6) + OVELHAS([28, 58, 286, 306], 176) + POCO(158, 190, 1.1) + g(94, 196, 1, JACO(1.5, 'aponta')) + g(248, 196, 1, RAQUEL(1.42, 'cajado', true)),
        sub: T('Em Harã'), pergunta: T('Em Harã, Jacó se apaixonou por Raquel, filha de Labão, que cuidava das ovelhas do pai. Quantos anos ele trabalhou por ela no começo?'),
        opcoes: [T('Sete anos'), T('Um ano'), T('Quarenta anos')], certa: 0, ref: 'Gênesis 29:18-20',
        explica: T('Jacó trabalhou sete anos por Raquel, e eles pareceram poucos dias, de tanto que ele a amava. Labão o enganou, e Jacó trabalhou mais sete anos.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Isaque'), T('O pai de Jacó'), T('Isaque era filho de Abraão e pai de Esaú e Jacó.'), 'Gênesis 25:26'],
        [T('Esaú'), T('O irmão gêmeo'), T('Esaú nasceu primeiro, e Jacó nasceu segurando o calcanhar dele.'), 'Gênesis 25:25-26'],
        [T('Raquel'), T('A esposa que ele amava'), T('Jacó amava Raquel, a filha mais nova de Labão.'), 'Gênesis 29:18'],
        [T('Rebeca'), T('A mãe de Jacó'), T('Rebeca era a esposa de Isaque e mãe dos gêmeos.'), 'Gênesis 25:21'],
        [T('Labão'), T('O tio, irmão de Rebeca'), T('Labão era irmão de Rebeca e morava em Harã.'), 'Gênesis 29:10'],
        [T('Abraão'), T('O avô de Jacó'), T('Deus fez a Jacó a mesma promessa que tinha feito ao avô dele, Abraão.'), 'Gênesis 28:13']];
      erros += await Painel.ligar(el, { arte: CAMPO() + E.tenda(66, 150, 1.3) + E.tenda(252, 148, 1.1, '#7a5a44') + E.camelo(272, 190, .95, true) + OVELHAS([34, 66, 98], 184) + g(168, 196, 1, JACO(1.6, 'abertos')),
        sub: T('A família de Jacó'), titulo: T('Quem é quem?'), texto: T('Ligue cada pessoa ao que ela era de Jacó.'), pares: pares.slice(0, [3, 5, 6][nv]) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(30, 4, 90) + D.lua(270, 34) + D.morros(116, '#3b4a66', '#33423a') + E.tenda(40, 136, .55) + E.tenda(84, 132, .5) + D.fogo(63, 137, .26) + '<path d="M0 148 Q160 132 320 150 V172 Q160 156 0 170Z" fill="#33699a" ' + K + '/><g class="jg-onda"><path d="M40 154 q9 -3 18 0 M150 148 q9 -3 18 0 M246 156 q9 -3 18 0" stroke="#a9d3ee" stroke-width="1.600" fill="none"/></g><path d="M0 170 Q160 156 320 172 V200 H0Z" fill="#54644a" ' + K + '/>' + E.ajoelhado(160, 194, 1.65, '#5f8250', JACO(1, 'ora')),
        titulo: T('A volta para casa'), quem: T('Jacó'), fala: T('Depois de vinte anos, Deus mandou Jacó voltar para a sua terra. Ele soube que Esaú vinha ao seu encontro com quatrocentos homens e teve muito medo. Então orou: "Livra-me da mão do meu irmão, Senhor, porque tenho medo dele."'), ref: 'Gênesis 32:6-11', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO() + '<path d="M320 150 Q230 152 170 200 H270 Q290 170 320 164Z" fill="#dcc88e"/>' + HOMENS([244, 264, 284, 304], 156, .62) + E.camelo(36, 158, .72, false, '#5f6fa0') + E.tenda(100, 144, .7) + E.curvado(92, 194, 1.5, '#5f8250', '#e8dcc0') + g(216, 196, 1, R.anda(ESAU(1.6, 'baixo', true), 1)),
        sub: T('O encontro'), pergunta: T('Jacó se curvou até o chão sete vezes enquanto se aproximava do irmão. O que Esaú fez?'),
        opcoes: [T('Correu ao encontro de Jacó e o abraçou'), T('Mandou os homens prenderem Jacó'), T('Virou as costas e foi embora')], certa: 0, ref: 'Gênesis 33:3-4',
        explica: T('Esaú correu ao encontro de Jacó, abraçou-o, beijou-o, e os dois choraram. Deus tinha mudado o coração dos irmãos.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CEU_BETEL() + E.ajoelhado(64, 194, 1.3, '#5f8250', JACO(1, 'ora')),
        sub: T('A promessa de Deus em Betel'), titulo: T('Monte o que Deus prometeu a Jacó'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Estou com você'), T('e o guardarei'), T('por onde você for.')] : [T('Estou com você'), T('e o guardarei'), T('por onde você for'), T('e não o abandonarei.')] });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('jaco'); Progresso.lugar('Harã'); Progresso.lugar('Betel'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CAMPO('gold') + E.tenda(268, 150, 1.05) + E.camelo(44, 172, .9) + OVELHAS([250, 286], 182) + ABRACO(160, 196, 1.75),
        titulo: T('Deus esteve com Jacó'), texto: T('Jacó errou e precisou fugir, mas Deus não o abandonou. Cuidou dele em Harã, trouxe-o de volta e fez os irmãos fazerem as pazes. Deus é fiel às suas promessas.'),
        verso: T('Estou com você e o guardarei por onde você for.'), ref: 'Gênesis 28:15', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- Betel: a escada com os anjos subindo e descendo ---------- */
    function betel() {
      return new Promise((pronto) => {
        const N = [3, 4, 5][nv];
        const POS = [[152, 150, .8], [206, 126, .7], [168, 98, .62], [210, 74, .54], [186, 50, .46]].slice(0, N);
        const vistos = new Set();
        const desenhar = () => {
          const fim = vistos.size >= N;
          const arte = CEU_BETEL() + DORME() +
            POS.map(([x, y, s], i) => '<g class="jc-anjo' + (vistos.has(i) ? ' feito' : '') + '" data-i="' + i + '" tabindex="' + (vistos.has(i) || fim ? -1 : 0) + '" role="button" aria-label="' + esc(T('Anjo {n}', { n: i + 1 })) + '">' +
              '<rect x="' + (x - 20) + '" y="' + (y - 60 * s) + '" width="40" height="' + (60 * s + 3) + '" rx="8" fill="transparent"/>' + g(x, vistos.has(i) ? y + (i % 2 ? 9 : -9) * s : y, 1, '<g' + (vistos.has(i) ? '' : ' opacity=".6"') + '>' + ANJO(s, i % 2 ? 'baixo' : 'abertos') + '</g>') + '</g>').join('');
          el.innerHTML = '<div class="painel-jogo"><p class="jg-sub">' + esc(T('Em Betel')) + ' ' + c.biblia('Gênesis 28:11-12') + '</p><h3>' + esc(fim ? T('Uma escada até o céu') : T('O sonho de Jacó')) + '</h3>' +
            '<p class="jg-fala">' + esc(fim ? T('No alto da escada estava o Senhor, que disse: "Eu sou o Senhor, o Deus de Abraão e de Isaque. Estou com você e o guardarei por onde você for."') : T('Jacó dormiu ao ar livre, com uma pedra como travesseiro, e sonhou com uma escada que ia da terra até o céu. Toque nos anjos que subiam e desciam por ela.')) + '</p>' +
            '<div class="jg-arte"><svg class="cena jc-palco" viewBox="0 0 320 200" aria-label="' + esc(T('O sonho de Jacó')) + '">' + arte + '</svg></div>' +
            (fim ? '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T('Continuar')) + '</button></div>' : '<p class="pequeno">' + esc(T('{n} de {t}', { n: vistos.size, t: N })) + '</p>') + '</div>';
          el.querySelectorAll('.jc-anjo:not(.feito)').forEach((g) => {
            const ir = () => { if (!c.vivo() || vistos.size >= N) return; vistos.add(+g.dataset.i); c.som(vistos.size >= N ? 'brilho' : 'toque'); desenhar(); };
            g.addEventListener('click', ir);
            g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } });
          });
          const prox = el.querySelector('.jc-anjo[tabindex="0"]'); if (prox && vistos.size) prox.focus({ preventScroll: true });
          const ok = el.querySelector('[data-ok]'); if (ok) { ok.focus({ preventScroll: true }); ok.onclick = () => pronto(0); }
        };
        desenhar();
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
