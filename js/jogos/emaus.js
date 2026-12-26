/* O caminho de Emaús (Lucas 24:13-35). Aventura em etapas:
   1. Dois discípulos tristes saem de Jerusalém no domingo da ressurreição (24:13-14). 2. Por que estavam tristes (24:17-21).
   3. A caminhada com o viajante (24:15-16), com Painel.tocar. 4. O que as Escrituras diziam do Cristo (24:25-27), com Painel.ligar.
   5. "Fique conosco" (24:28-29), com Painel.montar. 6. A mesa e o pão partido (24:30-31), com Painel.tocar. 7. De volta a Jerusalém (24:32-35).
   Época: século 1. Sessenta estádios são uns 11 km, cerca de três horas a pé. Só um dos dois tem nome no texto: Cléopas.
   As profecias escolhidas são as que o próprio Novo Testamento aplica a Jesus. */
Jogos.registrar('emaus', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { s: s || 1, a: a || 'baixo', f });
  const CLEOPAS = (s, a, f) => R.veste(D.P(0, 0, { c: '#6b8a5a', b: '#6b4a2c', g: '#8a5a32', k: 1, h: 0, d: true, a: a || 'baixo', s: s || 1, f }), R.barra('#42583a', '#efe0bc'));
  const AMIGO = (s, a, f) => R.veste(D.P(0, 0, { c: '#a8683a', b: '#e0c48a', k: 2, h: 1, d: true, u: '#efe3c8', a: a || 'baixo', s: s || 1, f }), R.barra('#6a3d1c', '#f2e3b8'));
  const ONZE = (i, s, a) => R.veste(D.P(0, 0, { c: ['#5a6a7a', '#8a6a9a', '#a08a5a', '#4a8a8a'][i], b: '#6b4a2c', k: i % 3, h: i, d: i !== 1, a: a || 'baixo', s: s || .9 }), R.barra(['#36424e', '#54406a', '#6a5832', '#2c5656'][i], '#efe0bc'));
  /* Jerusalém ao longe: a muralha com torres, as casas e o templo claro no alto */
  const JERUSALEM = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + E.casa(4, -18, 18, 14, '#dcc08c') + E.casa(64, -18, 20, 16, '#e6cd9c') + '<path d="M28 -18 V-34 H60 V-18Z" fill="#efe0bc" ' + F + '/><path d="M35 -30 V-52 H53 V-30Z" fill="#fbf4e2" ' + K + ' stroke-width="1.900"/><path d="M33 -52 V-57 H55 V-52Z" fill="#e8b23a" ' + F + '/><path d="M41 -30 V-44 H47 V-30Z" fill="#b5793a" ' + F + ' stroke-width="1"/>' + R.muro(0, 0, 88, 22, '#e2cfa0', true) + '<path d="M36 0 V-9 a8 8 0 0 1 16 0 V0Z" fill="#5a4630" ' + F + '/></g>';
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + D.morros(112, '#d0cf9c', '#b4bd7e') + '<path d="M20 134 q26 -6 54 -3 M196 130 q22 -5 44 -2 M96 124 q22 -5 40 0" stroke="#8f9a62" stroke-width="2.400" fill="none" stroke-dasharray="6 3"/>' + R.oliveira(116, 122, .48) + R.oliveira(212, 126, .5) + D.chao(150, '#d8c184');
  /* paradas no meio da estrada, do começo (perto) até a aldeia (longe) */
  const MEIO = [[56, 193], [110, 181], [162, 167], [214, 149], [258, 127]];
  const PONTOS = (N) => Array.from({ length: N + 1 }, (_, i) => { const t = i / N * 4, k = Math.min(3, Math.floor(t)), r = t - k, a = MEIO[k], b = MEIO[k + 1]; return [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r, .8 - .085 * t]; });
  const ESTRADA = '<path d="M-6 200 C60 196 90 172 150 162 C206 152 232 138 270 118 L282 121 C250 146 216 164 170 174 C122 186 96 200 70 202Z" fill="#ecdcae" stroke="#b39a66" stroke-width="2"/>';
  const TRIO = (s) => g(-25 * s / .78, 0, R.anda(CLEOPAS(s, 'cajado'), 0)) + g(25 * s / .78, 1, R.anda(AMIGO(s * .97, 'segura'), 1)) + g(0, -1, R.anda(JESUS(s * 1.04, 'aponta'), 2));
  const PAO = (x, y, partido) => partido ? '<path d="M' + (x - 22) + ' ' + (y - 2) + ' q0 -9 11 -9 l5 3 l-3 4 l3 5 h-14 q-2 0 -2 -3z M' + (x + 22) + ' ' + (y - 2) + ' q0 -9 -11 -9 l-4 4 l2 4 l-3 4 h14 q2 0 2 -3z" fill="#e0ae6a" ' + K + ' stroke-width="2"/><path d="M' + (x - 6) + ' ' + (y - 8) + ' l-3 4 l3 5 M' + (x + 7) + ' ' + (y - 7) + ' l2 4 l-3 4" stroke="#fff3d6" stroke-width="2.4" fill="none"/>' : '<ellipse cx="' + x + '" cy="' + (y - 5) + '" rx="17" ry="8" fill="#d9a35a" ' + K + ' stroke-width="2"/><path d="M' + (x - 8) + ' ' + (y - 8) + ' l4 5 M' + (x - 1) + ' ' + (y - 9) + ' l4 6 M' + (x + 6) + ' ' + (y - 8) + ' l4 5" stroke="#a8742e" stroke-width="1.7"/>';
  const COPO = (x, y) => '<path d="M' + (x - 7) + ' ' + (y - 16) + ' h14 l-2 15 q-5 3 -10 0z" fill="#b5673a" ' + K + ' stroke-width="2"/><ellipse cx="' + x + '" cy="' + (y - 16) + '" rx="7" ry="2.4" fill="#5a1f2d" stroke="#22303c" stroke-width="1.6"/>';
  const LAMPARINA = (x, y) => g(x, y, '<path d="M-15 -3 q-2 -10 10 -10 q12 0 18 4 q-1 7 -9 8 h-14 q-4 0 -5 -2z" fill="#c98a52" ' + K + ' stroke-width="2"/><path d="M12 -11 q-5 -8 0 -15 q6 7 0 15z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.4"/><circle cx="12" cy="-18" r="14" fill="#ffe9a8" opacity=".28"/>');
  const JARRA = (x, y) => '<path d="M' + (x - 8) + ' ' + y + ' q-7 -11 -2 -19 l3 -8 h13 l-1 8 q6 8 -1 19z" fill="#a8573a" ' + K + ' stroke-width="2"/><path d="M' + (x + 6) + ' ' + (y - 22) + ' q10 2 4 12" fill="none" stroke="#22303c" stroke-width="3"/><ellipse cx="' + x + '" cy="' + (y - 27) + '" rx="6" ry="2.2" fill="#6fb7e0" stroke="#22303c" stroke-width="1.6"/>';
  /* a sala da casa em Emaús, ao cair da noite */
  const SALA = '<rect width="320" height="200" fill="#c9a877"/><path d="M0 44 H320 M0 70 H320 M0 96 H320 M0 122 H320 M40 24 V44 M120 24 V44 M210 24 V44 M80 44 V70 M176 44 V70 M300 44 V70 M30 70 V96 M130 70 V96 M226 70 V96 M94 96 V122 M190 96 V122 M284 96 V122 M44 122 V152 M150 122 V152 M246 122 V152" stroke="#b08e5c" stroke-width="1.500"/><rect y="152" width="320" height="48" fill="#8f6f48"/><path d="M0 152 H320" ' + K + '/><path d="M0 170 H320 M60 152 L48 170 M150 152 V170 M250 152 L262 170" stroke="#765835" stroke-width="1.500"/><path d="M0 14 H320" stroke="#22303c" stroke-width="15"/><path d="M0 14 H320" stroke="#7a5230" stroke-width="10.500"/>' + [40, 110, 180, 250, 306].map((x) => '<circle cx="' + x + '" cy="26" r="6" fill="#8a6640" ' + K + ' stroke-width="1.8"/>').join('') + R.janela(250, 40, 28, 38, '#3d3a72', '<circle cx="259" cy="58" r="1.400" fill="#fff"/><circle cx="270" cy="64" r="1.200" fill="#fff"/><circle cx="266" cy="50" r="1" fill="#fff"/>') + '<path d="M30 62 H80" stroke="#22303c" stroke-width="7"/><path d="M30 62 H80" stroke="#8a5f38" stroke-width="3.600"/>' + JARRA(46, 59) + COPO(66, 59);
  const MESA = '<path d="M54 140 H266 L278 154 H42Z" fill="#a8743c" ' + K + '/><path d="M60 154 V178 M260 154 V178" stroke="#22303c" stroke-width="8"/><path d="M60 154 V177 M260 154 V177" stroke="#7a4f2a" stroke-width="4.4"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMPO() + JERUSALEM(10, 134, 1.05) + ESTRADA + g(150, 192, CLEOPAS(1.12, 'segura')) + g(202, 193, AMIGO(1.08, 'baixo', true)),
        titulo: T('Dois amigos tristes'), fala: T('Era domingo, o terceiro dia depois da cruz. Cléopas e outro discípulo saíram de Jerusalém para a aldeia de Emaús, a uns onze quilômetros dali. Pelo caminho, falavam de tudo o que tinha acontecido com Jesus.'), ref: 'Lucas 24:13-14', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO() + ESTRADA + D.arbusto(292, 158, .9) + g(94, 192, JESUS(1.14, 'aponta')) + g(168, 193, CLEOPAS(1.08, 'abertos', true)) + g(220, 193, AMIGO(1.04, 'baixo', true)),
        sub: T('Um viajante se aproxima'), pergunta: T('Jesus chegou perto e foi andando com eles, mas os dois não o reconheceram. Ele perguntou: "Sobre o que vocês estão conversando?" Por que estavam tão tristes?'),
        opcoes: [T('Achavam que Jesus ainda estava morto'), T('Tinham perdido o caminho'), T('Estavam com fome')], certa: 0, ref: 'Lucas 24:15-21',
        explica: T('Eles esperavam que Jesus salvasse Israel. Já tinham ouvido as mulheres dizerem que o túmulo estava vazio, mas não conseguiam acreditar.') });
      if (!c.vivo()) return;
      const NC = [4, 5, 6][nv], PT = PONTOS(NC), CEUS = ['day', 'day', 'gold', 'gold', 'sunset', 'sunset', 'dusk'];
      await Painel.tocar(el, { sub: T('Onze quilômetros a pé'), ref: 'Lucas 24:15-16', titulo: T('Ande com eles até Emaús'), total: NC,
        texto: T('Toque na próxima pedra do caminho para os três avançarem. Veja como o dia vai passando.'),
        fim: { titulo: T('A aldeia de Emaús'), texto: T('A viagem passou depressa, porque o viajante explicava as Escrituras de um jeito que aquecia o coração.') },
        desenho: (n) => ({
          fundo: CAMPO(CEUS[Math.round(n * 6 / NC)]) + E.casa(264, 118, 26, 22, '#ead3a2') + E.casa(292, 116, 26, 26, '#dcc08c') + E.casa(278, 104, 20, 16, '#e6cd9c') + ESTRADA + R.oliveira(22, 154, .84) + D.arbusto(286, 176, 1) + PT.slice(n + 2).map((p) => D.pedra(p[0], p[1] + 2, 5 * p[2] / .6)).join('') + g(PT[n][0], PT[n][1], TRIO(PT[n][2])),
          alvos: n >= NC ? [] : [{ i: n, nome: T('Pedra {n} do caminho', { n: n + 1 }), area: [PT[n + 1][0] - 20, PT[n + 1][1] - 26, 44, 44], svg: '<circle cx="' + PT[n + 1][0] + '" cy="' + (PT[n + 1][1] - 2) + '" r="15" fill="#ffc83a" opacity=".55"/>' + D.pedra(PT[n + 1][0], PT[n + 1][1] + 2, 8) }] }) });
      if (!c.vivo()) return;
      const pares = [
        [T('Nasceria em Belém'), T('Jesus nasceu em Belém da Judeia'), T('O profeta Miqueias escreveu isso uns setecentos anos antes.'), 'Miqueias 5:2'],
        [T('O rei viria num jumentinho'), T('Jesus entrou assim em Jerusalém'), T('O profeta Zacarias anunciou um rei humilde, montado num jumentinho.'), 'Zacarias 9:9'],
        [T('Seria ferido por nossos pecados'), T('Jesus morreu na cruz por nós'), T('O profeta Isaías escreveu: "Ele foi ferido por causa das nossas transgressões."'), 'Isaías 53:5'],
        [T('Deus não o deixaria na morte'), T('Jesus ressuscitou no terceiro dia'), T('Pedro explicou que Davi falava, neste salmo, da ressurreição de Cristo.'), 'Salmos 16:10'],
        [T('Abriria os olhos dos cegos'), T('Jesus curou Bartimeu, que era cego'), T('Isaías anunciou o que aconteceria quando Deus viesse salvar o seu povo.'), 'Isaías 35:5']];
      erros += await Painel.ligar(el, { arte: CAMPO('gold') + ESTRADA + g(110, 193, CLEOPAS(1.08, 'segura')) + g(162, 192, JESUS(1.18, 'cima')) + g(214, 193, AMIGO(1.05, 'segura', true)) + E.balao(262, 86, 36, 26, '<rect x="-40" y="-30" width="80" height="60" fill="#fff3d6"/>' + D.rolo(0, 0, .8), 178, 128),
        sub: T('Jesus explica as Escrituras'), titulo: T('Ligue o que foi escrito ao que aconteceu'), texto: T('Jesus mostrou o que Moisés e os profetas tinham escrito sobre o Cristo, muito tempo antes.'), pares: pares.slice(0, [3, 4, 5][nv]) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CAMPO('sunset') + E.casa(222, 158, 88, 74, '#e6cd9c', '#8a5a3a') + R.oliveira(28, 158, .9) + g(152, 193, CLEOPAS(1.12, 'aponta')) + g(196, 194, AMIGO(1.08, 'abertos', true)) + g(82, 193, JESUS(1.18, 'baixo')),
        sub: T('Já é quase noite'), titulo: T('Monte o convite dos dois amigos'), texto: T('Jesus ia seguir viagem, mas eles insistiram. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Fique conosco,'), T('porque já é tarde.')] : [T('Fique conosco,'), T('porque já é tarde,'), T('e o dia'), T('está acabando.')] });
      if (!c.vivo()) return;
      /* pôr a mesa e, por fim, partir o pão */
      const COISAS = [[T('A lamparina'), (x, y) => LAMPARINA(x, y)], [T('O pão'), (x, y) => PAO(x, y)], [T('A jarra de água'), JARRA], [T('O copo'), COPO]].slice(0, nv === 0 ? 3 : 4), NM = COISAS.length;
      const NAMESA = [[104, 146], [160, 152], [222, 150], [192, 150]];
      await Painel.tocar(el, { sub: T('À mesa'), ref: 'Lucas 24:30-31', titulo: T('Ponha a mesa e parta o pão'), total: NM + 1,
        texto: T('Toque em cada coisa para pôr a mesa. Por último, toque no pão, e Jesus vai abençoá-lo e parti-lo.'),
        fim: { titulo: T('Era Jesus!'), texto: T('Quando ele partiu o pão, os olhos deles se abriram, e os dois o reconheceram. Então Jesus desapareceu da vista deles.') },
        desenho: (n, feitos) => {
          const fim = n > NM, noPao = n === NM;
          return { fundo: SALA + (fim ? '<circle cx="160" cy="96" r="74" fill="#fff3b8" opacity=".55"/>' + D.raios(160, 100, '#fff6d0', .35) : g(160, 153, JESUS(1.5, noPao ? 'segura' : 'baixo'))) + g(86, 153, CLEOPAS(1.34, fim ? 'cima' : 'baixo')) + g(236, 153, AMIGO(1.3, fim ? 'cima' : 'baixo', true)) + MESA +
              COISAS.map((a, i) => i === 1 && (noPao || fim) ? (fim ? PAO(NAMESA[1][0], NAMESA[1][1], true) : '') : feitos.includes(i) ? a[1](NAMESA[i][0], NAMESA[i][1]) : '').join(''),
            alvos: noPao ? [{ i: NM, nome: T('Partir o pão'), area: [128, 122, 64, 40], svg: '<ellipse cx="160" cy="147" rx="27" ry="13" fill="#ffc83a" opacity=".5"/>' + PAO(160, 152) }] : COISAS.map(([nome, f], i) => { const x = 160 + (i - (NM - 1) / 2) * 52; return { i, nome, area: [x - 24, 162, 48, 38], svg: f(x, 194) }; }).filter((a) => !feitos.includes(a.i)) };
        } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('night') + D.estrelas(26, 5, 100) + D.lua(60, 38) + D.morros(118, '#4a5a5a', '#3f5048') + '<rect y="150" width="320" height="50" fill="#6a6046"/>' + JERUSALEM(220, 142, 1.06) + g(108, 193, R.anda(CLEOPAS(1.18, 'cajado'), 0)) + g(170, 194, R.anda(AMIGO(1.14, 'aponta'), 1)),
        sub: T('O coração ardendo'), pergunta: T('Eles disseram: "O nosso coração não ardia quando ele falava conosco no caminho?" Já era noite. O que fizeram então?'),
        opcoes: [T('Voltaram na mesma hora para Jerusalém'), T('Foram dormir'), T('Guardaram segredo')], certa: 0, ref: 'Lucas 24:32-33',
        explica: T('Mesmo cansados, andaram os onze quilômetros de volta. Uma notícia tão boa não podia esperar!') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('cleopas'); Progresso.lugar('Emaús'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: SALA + g(134, 192, CLEOPAS(1.18, 'cima')) + g(186, 193, AMIGO(1.14, 'cima')) + g(42, 192, ONZE(0, 1.02, 'cima')) + g(86, 192, ONZE(1, .98, 'abertos')) + g(236, 192, ONZE(2, 1, 'abertos')) + g(282, 192, ONZE(3, 1.02, 'cima')),
        titulo: T('Jesus está vivo!'), texto: T('Os dois contaram tudo aos onze, que também tinham uma notícia: o Senhor tinha aparecido a Simão. Jesus caminha conosco, mesmo quando não percebemos.'),
        verso: T('É verdade! O Senhor ressuscitou!'), ref: 'Lucas 24:34', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
