/* O homem na porta do templo (Atos 3:1-16; 4:4, 22). Aventura em etapas:
   1. Às três da tarde (3:1). 2. A porta Formosa (3:2). 3. Subir a escada com Pedro e João (3:1-3), com Painel.tocar.
   4. "Olhe para nós!" (3:4-5). 5. O que Pedro tinha (3:6), com Painel.montar. 6. A mão estendida (3:7). 7. Pulando de alegria (3:8),
   com Painel.tocar. 8. O povo admirado (3:9-11). 9. Foi Jesus (3:12-16). 10. A boa notícia cresce (3:19; 4:4), com Painel.tocar.
   11. Para pensar. 12. Quem foi quem, com Painel.ligar.
   Época: a "porta Formosa" costuma ser identificada com a grande porta de bronze do templo de Herodes. A hora nona era por volta
   das três da tarde, a hora da oração. O pórtico de Salomão era um corredor coberto, com colunas altas, no lado leste do pátio.
   O homem tinha mais de quarenta anos (4:22). A Bíblia não conta o nome dele. */
Jogos.registrar('porta-templo', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const veste = (o, b) => (s, a, f) => R.veste(D.P(0, 0, Object.assign({ d: true }, o, { a: a || 'baixo', s, f })), R.barra(b[0], b[1]));
  const PEDRO = veste({ c: '#4f7a9a', b: '#6b4423', k: 1, h: 3 }, ['#2f5470', '#e8dcc0']);
  const JOAO = veste({ c: '#b5534a', b: '#e0c48a', k: 0, h: 2, d: false }, ['#7a2f2a', '#f2dfae']);
  const HOMEM = veste({ c: '#a08a5a', b: '#6b4423', k: 2, h: 0 }, ['#6b5530', '#e8d9b0']);
  const POVO = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#6b8a5a', '#8a6a9a', '#c9974a', '#4f8a8a', '#a8683a', '#a8486a'][i % 6], b: '#5a3a1c', m: i % 2, v: i % 2 ? '#e9d8b4' : 0, k: (i + 1) % 3, h: i % 3, d: i % 2 === 0, u: i === 2 ? '#efe3c8' : 0, a: a || 'baixo', s, f }), R.barra('#4a3524', '#e8d3a0'));
  const TAPETE = (x, y, s) => g(x, y, s, '<path d="M-36 -2 L-28 -13 H30 L38 -2 L32 5 H-30Z" fill="#a8483a" ' + F + '/><path d="M-30 -5 H34 M-27 -10 H30" stroke="#f2cf5b" stroke-width="1.700"/><path d="M-34 0 l-5 2 M-32 3 l-4 3 M37 0 l5 2 M34 3 l4 3" stroke="#5e3b1d" stroke-width="1.600"/>');
  const TIGELA = (x, y, s) => g(x, y, s, '<path d="M-12 -9 H12 Q10 1 0 1 Q-10 1 -12 -9Z" fill="#c9774a" ' + F + '/><ellipse cy="-9" rx="12" ry="3.200" fill="#8a4a2a" ' + F + '/><circle cx="-3" cy="-9.500" r="2.300" fill="#c3ccd3" ' + F + ' stroke-width="1"/>');
  const SENTADO = (x, y, s, a, f) => TAPETE(x, y + 1, s * .95) + E.sentado(x, y, s, '#a08a5a', HOMEM(1, a || 'segura'), f);
  const COL = (x, y0, y1, l) => '<path d="M' + (x - l) + ' ' + y1 + ' V' + y0 + ' H' + (x + l) + ' V' + y1 + 'Z" fill="#fffaf0" ' + F + '/><path d="M' + (x + l * .3) + ' ' + y0 + ' V' + y1 + '" stroke="#d9c9a4" stroke-width="' + (l * .7) + '"/><path d="M' + (x - l - 3) + ' ' + y0 + ' v-7 h' + (l * 2 + 6) + ' v7Z" fill="#e8b23a" ' + F + '/><path d="M' + (x - l - 3) + ' ' + y1 + ' v-6 h' + (l * 2 + 6) + ' v6Z" fill="#efe0bc" ' + F + '/>';
  /* a porta: duas folhas de bronze trabalhado, abertas, com o santuário ao fundo */
  const FOLHA = (f) => g(160, 0, f ? [-1, 1] : 1, '<path d="M-40 126 V44 L-66 34 V136Z" fill="#c98a3a" ' + K + '/><path d="M-62 42 L-44 49 V80 L-62 78Z M-62 86 L-44 87 V120 L-62 126Z" fill="#e0a94e" ' + F + '/><path d="M-53 54 L-47 64 L-53 74 L-59 64Z M-53 94 L-47 106 L-53 118 L-59 106Z" fill="#f2cf5b" stroke="#8a5a20" stroke-width="1.400"/>');
  const PORTA = (ceu) => D.ceu(ceu || 'day') + '<path d="M0 138 V52 H320 V138Z" fill="#ead9b0"/><path d="M0 52 H320" ' + K + '/><path d="M0 72 H88 M0 94 H88 M0 116 H88 M232 72 H320 M232 94 H320 M232 116 H320 M30 52 V72 M66 72 V94 M24 94 V116 M58 116 V138 M262 52 V72 M296 72 V94 M254 94 V116 M290 116 V138" stroke="#c9b27e" stroke-width="1.700"/>' +
    [4, 28, 52, 76, 236, 260, 284, 308].map((x) => '<path d="M' + (x - 4) + ' 52 v-9 h13 v9Z" fill="#efe0bc" ' + F + '/>').join('') + '<path d="M84 138 V24 H236 V138Z" fill="#f7efdc" ' + K + '/><path d="M76 26 V14 H244 V26Z" fill="#e8b23a" ' + K + '/><path d="M112 138 V56 Q112 34 160 34 Q208 34 208 56 V138Z" fill="url(#g-' + (ceu || 'day') + ')" ' + K + '/>' +
    '<path d="M128 126 V68 H192 V126Z" fill="#fbf4e2" ' + K + '/><path d="M124 68 v-7 H196 v7Z" fill="#e8b23a" ' + F + '/><path d="M150 124 V80 H170 V124Z" fill="#7a3f6a" ' + F + '/><path d="M137 124 V74 M183 124 V74" stroke="#d9c9a4" stroke-width="5"/><path d="M113 126 H207 V138 H113Z" fill="#dccba4"/>' + FOLHA() + FOLHA(true) + COL(97, 44, 138, 7) + COL(223, 44, 138, 7);
  const ENTRADA = (ceu) => PORTA(ceu) + '<path d="M70 146 V138 H250 V146Z M56 155 V146 H264 V155Z M42 164 V155 H278 V164Z" fill="#efe0bc" ' + K + '/><path d="M0 164 H320 V200 H0Z" fill="#dccba4"/><path d="M0 164 H42 M278 164 H320 M0 164 V138 M320 164 V138" ' + K + '/><path d="M0 138 H70 V146 H56 V155 H42 V164 H0Z M320 138 H250 V146 H264 V155 H278 V164 H320Z" fill="#dccba4"/><path d="M0 138 H70 M250 138 H320" ' + K + '/><path d="M42 164 H278" ' + K + '/><path d="M0 182 H320 M60 164 L46 182 M150 164 L148 182 M240 164 L250 182 M100 182 L90 200 M200 182 L208 200 M294 182 L308 200" stroke="#bfa97a" stroke-width="1.600" fill="none"/>';
  /* o pórtico de Salomão: colunas altas, teto de cedro, o pátio ao fundo */
  const PORTICO = (ceu) => D.ceu(ceu || 'day') + '<path d="M96 130 V74 H224 V130Z" fill="#fbf4e2" ' + K + '/><path d="M90 74 v-9 H230 v9Z" fill="#e8b23a" ' + K + '/><path d="M146 128 V88 H174 V128Z" fill="#7a3f6a" ' + F + '/><path d="M112 128 V80 M130 128 V80 M190 128 V80 M208 128 V80" stroke="#d9c9a4" stroke-width="6"/><path d="M0 130 H320 V200 H0Z" fill="#dccba4"/><path d="M0 130 H320" ' + K + '/><path d="M0 0 H320 V24 H0Z" fill="#8a5a32"/><path d="M0 24 H320" ' + K + '/><path d="M20 0 V24 M60 0 V24 M100 0 V24 M140 0 V24 M180 0 V24 M220 0 V24 M260 0 V24 M300 0 V24" stroke="#5e3b1d" stroke-width="3"/>' + COL(26, 34, 142, 10) + COL(88, 34, 142, 10) + COL(232, 34, 142, 10) + COL(294, 34, 142, 10) +
    '<path d="M0 162 H320 M0 182 H320 M50 142 L36 162 M130 130 L124 162 M200 130 L206 162 M276 142 L290 162 M80 162 L68 182 M164 162 V182 M250 162 L262 182" stroke="#bfa97a" stroke-width="1.600" fill="none"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: ENTRADA() + D.sol(290, 26, 11) + SENTADO(66, 194, 1.45) + TIGELA(110, 197, .9) + g(212, 196, 1, PEDRO(1.55, 'baixo', true)) + g(262, 196, 1, JOAO(1.5, 'baixo', true)),
        titulo: T('O homem na porta do templo'), fala: T('Jesus já tinha subido ao céu, e o Espírito Santo tinha vindo sobre os discípulos. Um dia, às três da tarde, a hora da oração, Pedro e João foram ao templo de Jerusalém.'), ref: 'Atos 3:1', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ENTRADA() + g(34, 190, 1, POVO(0, 1.35)) + SENTADO(110, 194, 1.6) + TIGELA(156, 197, .95) + g(222, 192, 1, POVO(1, 1.4, 'baixo', true)) + g(276, 188, 1, POVO(2, 1.35, 'baixo', true)),
        sub: T('A porta Formosa'), pergunta: T('Um homem que não podia andar desde que nasceu ficava ali todos os dias. Como ele chegava até a porta?'),
        opcoes: [T('Outras pessoas o carregavam'), T('Vinha correndo'), T('Vinha montado num camelo')], certa: 0, ref: 'Atos 3:2',
        explica: T('Naquele tempo era muito difícil para ele trabalhar. Por isso pedia ajuda a quem entrava no templo.') });
      if (!c.vivo()) return;
      const NP = [3, 4, 4][nv], CAM = [[250, 192], [215, 180], [181, 167], [149, 154]].slice(0, NP), ESC = (i) => 1.2 - i * .09;
      await Painel.tocar(el, { sub: T('A hora da oração'), ref: 'Atos 3:1-3', titulo: T('Suba com Pedro e João'), total: NP,
        texto: T('Toque nas pegadas para levar os dois amigos até perto da porta.'),
        fim: { titulo: T('Alguém chamou!'), texto: T('O homem viu os dois entrando e pediu uma ajuda. Eles pararam.') },
        desenho: (n, feitos) => { const k = feitos.length ? Math.max(...feitos) : -1, [px, py] = CAM[k] || [290, 197];
          return { fundo: ENTRADA() + SENTADO(96, 190, 1.35, n >= NP ? 'abertos' : 'segura') + TIGELA(134, 194, .85), frente: g(px - 11, py - 1, 1, PEDRO(ESC(k), 'baixo', true)) + g(px + 13, py + 1, 1, JOAO(ESC(k), 'baixo', true)),
            alvos: CAM.map(([x, y], i) => ({ i, nome: T('Pegadas {n}', { n: i + 1 }), area: [x - 18, y - 14, 36, 24], svg: '<g class="an-pulsa"><ellipse cx="' + x + '" cy="' + (y - 1) + '" rx="17" ry="7" fill="#ffd54a" opacity=".85"/></g><path d="M' + (x - 8) + ' ' + (y - 3) + ' q5 -4 8 0 q-3 4 -8 0Z M' + (x + 1) + ' ' + (y + 2) + ' q5 -4 8 0 q-3 4 -8 0Z" fill="#7a5a34"/>' })).filter((a) => !feitos.includes(a.i)) }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ENTRADA() + SENTADO(92, 194, 1.65, 'abertos') + TIGELA(142, 198, .95) + g(206, 196, 1, PEDRO(1.6, 'aponta', true)) + g(262, 196, 1, JOAO(1.55, 'baixo', true)),
        sub: T('Olhos nos olhos'), pergunta: T('Pedro disse: "Olhe para nós!" O que o homem esperava receber?'),
        opcoes: [T('Algumas moedas'), T('Um milagre'), T('Uma bronca')], certa: 0, ref: 'Atos 3:4-5',
        explica: T('Ele esperava só uma moedinha. Deus tinha preparado algo muito maior!') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: ENTRADA() + SENTADO(92, 194, 1.65) + g(206, 196, 1, PEDRO(1.6, 'abertos', true)) + g(262, 196, 1, JOAO(1.55, 'ora', true)),
        sub: T('O melhor presente'), titulo: T('Monte as palavras de Pedro'), texto: T('Pedro não tinha dinheiro. Toque nas partes na ordem certa para descobrir o que ele tinha.'),
        partes: nv === 0 ? [T('Não tenho prata nem ouro.'), T('Em nome de Jesus Cristo,'), T('levante-se e ande!')] : [T('Não tenho prata nem ouro,'), T('mas o que tenho eu lhe dou:'), T('em nome de Jesus Cristo,'), T('o nazareno,'), T('levante-se e ande!')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ENTRADA('gold') + D.raios(130, 120, '#fff', .3) + TAPETE(84, 196, 1.4) + g(104, 194, 1, HOMEM(1.6, 'aponta')) + g(172, 196, 1, PEDRO(1.6, 'aponta', true)) + g(252, 196, 1, JOAO(1.55, 'cima', true)),
        sub: T('A mão estendida'), pergunta: T('Pedro pegou a mão direita dele e o ajudou a se levantar. O que aconteceu na mesma hora?'),
        opcoes: [T('Os pés e os tornozelos ficaram fortes'), T('Ele caiu no sono'), T('Ele continuou sentado')], certa: 0, ref: 'Atos 3:7',
        explica: T('Ele tinha mais de quarenta anos e nunca tinha dado um passo. O poder de Jesus o curou por completo!') });
      if (!c.vivo()) return;
      const NS = [3, 4, 5][nv], SAL = Array.from({ length: NS }, (_, i) => [90 + i * 160 / (NS - 1), i % 2 ? 168 : 178]);
      await Painel.tocar(el, { sub: T('Entrando no templo'), ref: 'Atos 3:8', titulo: T('Pule com ele!'), total: NS,
        texto: T('O homem deu um salto, ficou em pé e começou a andar. Entrou no templo pulando e louvando a Deus! Toque nele para cada pulo.'),
        fim: { titulo: T('Glória a Deus!'), texto: T('Pela primeira vez, ele entrou no templo com os próprios pés. E não parava de agradecer!') },
        desenho: (n) => { const [x, y] = SAL[Math.min(n, NS - 1)], alto = n > 0 && n < NS ? 14 : 0;
          const marcas = SAL.slice(0, Math.min(n, NS - 1)).map(([a, b]) => '<path d="M' + (a - 16) + ' ' + (b + 6) + ' q16 -30 32 -4" stroke="#e8703a" stroke-width="2.600" stroke-dasharray="4 5" fill="none" stroke-linecap="round"/>').join('');
          const fig = '<ellipse cx="' + x + '" cy="' + (y + 16) + '" rx="22" ry="4.500" opacity=".2"/>' + g(x, y + 14 - alto, 1, HOMEM(1.5, n ? 'cima' : 'abertos')) + (alto ? '<path d="M' + (x - 16) + ' ' + (y + 9) + ' q-5 2 -7 7 M' + (x + 16) + ' ' + (y + 9) + ' q5 2 7 7" stroke="#e8703a" stroke-width="2.600" fill="none" stroke-linecap="round"/>' : '');
          return { fundo: PORTICO(n >= NS ? 'gold' : 'day') + (n >= NS ? D.raios(230, 90, '#fff', .3) : '') + marcas + g(34, 194, 1, PEDRO(1.35, n >= NS ? 'cima' : 'baixo')) + g(294, 194, 1, JOAO(1.3, n >= NS ? 'cima' : 'baixo', true)) + (n >= NS ? fig : ''),
            alvos: n >= NS ? [] : [{ i: n, nome: T('Pulo {n}', { n: n + 1 }), area: [x - 30, y - 84, 60, 106], svg: '<ellipse cx="' + x + '" cy="' + (y + 16) + '" rx="27" ry="6" fill="#ffd54a" opacity=".85"/>' + fig }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PORTICO() + g(36, 186, 1, POVO(0, 1.2, 'abertos')) + g(78, 194, 1, POVO(1, 1.3, 'cima')) + g(132, 195, 1, JOAO(1.45)) + g(172, 195, 1, HOMEM(1.55, 'cima')) + g(214, 195, 1, PEDRO(1.5, 'baixo', true)) + g(262, 194, 1, POVO(2, 1.3, 'abertos', true)) + g(298, 186, 1, POVO(3, 1.2, 'baixo', true)),
        sub: T('No pórtico de Salomão'), pergunta: T('Todos reconheceram o homem que pedia esmola na porta e correram para ver. Pedro perguntou: "Por que vocês olham para nós?" Quem tinha curado o homem?'),
        opcoes: [T('Jesus, pela fé no nome dele'), T('Pedro, porque era muito forte'), T('João, com um remédio')], certa: 0, ref: 'Atos 3:12-16',
        explica: T('Pedro não quis ficar com os elogios. Ele contou a todos que foi Jesus, que morreu e ressuscitou.') });
      if (!c.vivo()) return;
      const NO = [3, 4, 5][nv], LO = [[38, 192, 0], [286, 192, 1], [82, 180, 2], [246, 180, 3], [120, 194, 4]];
      await Painel.tocar(el, { sub: T('A boa notícia'), ref: 'Atos 3:19; 4:4', titulo: T('Conte para mais gente'), total: NO,
        texto: T('Pedro convidou todos a mudar de vida e voltar para Deus, que perdoa os pecados. Toque em cada pessoa para ela ouvir.'),
        fim: { titulo: T('Muita gente creu!'), texto: T('O número de homens que creram chegou a uns cinco mil. A igreja não parava de crescer!') },
        desenho: (n, feitos) => ({
          fundo: PORTICO(n >= NO ? 'gold' : 'day') + LO.map(([x, y, i], k) => ({ x, y, i, k })).filter((p) => feitos.includes(p.k)).sort((a, b) => a.y - b.y).map((p) => g(p.x, p.y, 1, POVO(p.i, 1 + (p.y - 160) / 90, 'cima', p.x > 160))).join('') + g(172, 195, 1, PEDRO(1.65, 'abertos')) + g(216, 190, 1, HOMEM(1.3, 'cima')),
          alvos: LO.slice(0, NO).map(([x, y, i], k) => { const s = 1 + (y - 160) / 90; return { i: k, nome: T('Pessoa {n}', { n: k + 1 }), area: [x - 22, y - 62 * s, 44, 66 * s], svg: '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="24" ry="5" fill="#ffd54a" opacity=".85"/>' + g(x, y, 1, POVO(i, s, 'baixo', x > 160)) }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ENTRADA('sunset') + g(112, 196, 1, PEDRO(1.65, 'segura')) + g(170, 196, 1, HOMEM(1.65, 'abertos')) + g(230, 196, 1, JOAO(1.6, 'baixo', true)),
        sub: T('Para pensar'), pergunta: T('Um colega usa cadeira de rodas, ou enxerga ou ouve de outro jeito. Como ser um bom amigo?'),
        opcoes: [T('Conversar, brincar junto e perguntar se ele quer ajuda'), T('Fingir que ele não está ali'), T('Fazer tudo por ele sem perguntar')], certa: 0, ref: 'Atos 3:4',
        explica: T('Pedro parou e olhou para o homem com atenção. Deus ama cada pessoa do jeito que ela é, com ou sem cura, e todos têm lugar na casa dele.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Pedro'), T('Estendeu a mão direita'), T('Ele deu o que tinha de melhor: o nome de Jesus.'), 'Atos 3:6-7'],
        [T('O homem da porta'), T('Entrou no templo pulando e louvando'), T('Ele agradeceu a Deus na frente de todo mundo.'), 'Atos 3:8'],
        [T('João'), T('Foi orar no templo com Pedro'), T('Os dois amigos oravam e contavam de Jesus juntos.'), 'Atos 3:1'],
        [T('O povo'), T('Ficou admirado e quis ouvir'), T('Muitos creram em Jesus naquele dia.'), 'Atos 4:4']];
      erros += await Painel.ligar(el, { arte: PORTICO() + g(58, 195, 1, PEDRO(1.5, 'aponta')) + g(134, 194, 1, HOMEM(1.55, 'cima')) + g(200, 195, 1, JOAO(1.45, 'ora')) + g(264, 194, 1, POVO(1, 1.45, 'abertos', true)),
        sub: T('Um dia inesquecível'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('homem-da-porta'); Progresso.personagem('pedro'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: ENTRADA('gold') + D.raios(160, 100, '#fff', .3) + g(92, 196, 1, PEDRO(1.65, 'aponta')) + g(162, 190, 1, HOMEM(1.8, 'cima')) + g(232, 196, 1, JOAO(1.6, 'cima', true)),
        titulo: T('O melhor presente é Jesus!'), texto: T('Pedro e João não tinham dinheiro, mas tinham Jesus. Você também pode repartir o que tem: um abraço, uma oração, uma ajuda e a boa notícia de Jesus.'),
        verso: T('Não tenho prata nem ouro, mas o que tenho eu lhe dou.'), ref: 'Atos 3:6', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
