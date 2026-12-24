/* O cego Bartimeu (Marcos 10:46-52; Lucas 18:35-43). Aventura em etapas:
   1. À beira do caminho (Mc 10:46). 2. O que ele ouvia (Lc 18:36), com Painel.tocar. 3. Quem estava passando (Lc 18:37).
   4. O grito (Mc 10:47), com Painel.montar. 5. "Fique quieto!" (10:48). 6. Jesus parou (10:49). 7. A capa (10:50).
   8. A pergunta de Jesus (10:51). 9. Bartimeu vê (10:52), com Painel.tocar. 10. Pelo caminho (Lc 18:43).
   11. Para pensar (Levítico 19:14). 12. O que cada coisa quer dizer, com Painel.ligar.
   Época: Jericó, a cidade das palmeiras, na estrada que subia para Jerusalém, perto da Páscoa. A capa de lã servia de cobertor
   e, estendida no chão, recebia as esmolas. "Bartimeu" quer dizer "filho de Timeu". */
Jogos.registrar('bartimeu', (() => {
  const D = window.D, E = window.EPOCA, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  /* v = já vê (olhos abertos) */
  const BART = (s, a, f, v) => D.P(0, 0, { c: '#b08a5a', b: '#6b4423', k: 2, h: 1, d: true, a: a || 'baixo', s, f, o: v ? 0 : 1 });
  const SENTADO = (x, y, s, a, f) => E.sentado(x, y, s, '#7a4f3a', BART(1, a || 'segura'), f);
  const JESUS = (s, a, f) => D.J(0, 0, { a: a || 'baixo', s, f });
  const GENTE = (i, s, a, f) => D.P(0, 0, { c: ['#4f7a9a', '#a8683a', '#6b8a5a', '#8a5a7a', '#c9a24a', '#5a6a7a'][i % 6], b: '#5a3a1c', m: i % 3 === 1, v: i % 3 === 1 ? '#e9d8b4' : 0, k: (i + 1) % 3, h: i % 3, d: i % 3 !== 1, u: i === 3 ? '#e0c48a' : 0, a: a || 'baixo', s, f });
  const CAPA = (x, y, s) => g(x, y, s, '<path d="M-34 0 Q-38 -10 -22 -12 Q-12 -20 2 -13 Q18 -18 26 -9 Q38 -7 34 1 Q16 6 0 3 Q-18 7 -34 0Z" fill="#7a4f3a" ' + K + '/><path d="M-22 -10 Q-12 -4 -14 2 M2 -12 Q8 -4 4 2 M20 -9 Q16 -3 22 1" stroke="#22303c" stroke-width="1.400" fill="none" opacity=".5"/><path d="M-30 -4 Q-14 2 4 -2 T32 -3" stroke="#c9a064" stroke-width="2" fill="none"/>');
  const TIGELA = (x, y, s) => g(x, y, s, '<path d="M-12 -8 Q-9 1 0 1 Q9 1 12 -8Z" fill="#b5703f" ' + K + '/><ellipse cy="-8" rx="12" ry="3.200" fill="#7a4524" ' + F + '/><circle cx="-3" cy="-8" r="2.400" fill="#c9a24a" ' + F + ' stroke-width="1"/><circle cx="4" cy="-7.500" r="2.400" fill="#c9a24a" stroke="#22303c" stroke-width="1"/>');
  const JERICO = (ceu) => D.ceu(ceu || 'day') + E.montanhas(104, '#d0a878') + '<path d="M0 116 Q160 100 320 116 V200 H0Z" fill="#b9bf72" ' + K + '/>' + D.muralha(10, 118, 98, 20, '#dcc08a') + D.casa(22, 98, 24, 18, '#ead3a2') + D.casa(56, 98, 30, 24, '#f1dcae') + D.palmeira(124, 126, .95) + D.palmeira(150, 120, .75) + D.palmeira(290, 126, 1.05) + D.palmeira(254, 120, .7) +
    '<path d="M0 146 Q160 132 320 144 V200 H0Z" fill="#e3c890" ' + K + '/><path d="M20 160 q24 -5 48 0 M140 154 q24 -5 50 0 M240 166 q24 -5 46 0 M90 190 q24 -4 48 0" stroke="#c4a56c" stroke-width="2" fill="none"/>';
  const SOM = (x, y, s, dentro) => g(x, y, s, '<circle r="21" fill="#fffaf0" ' + K + '/>' + dentro);
  const ONDA = (x, y) => g(x, y, 1, '<path d="M0 -8 q7 8 0 16 M7 -13 q11 13 0 26" stroke="#22303c" stroke-width="2.600" fill="none" stroke-linecap="round"/>');

  const VISTO = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#2b8044" stroke="#fff" stroke-width="2.400"/><path d="M' + (x - 4) + ' ' + y + ' l3 4 l5.500 -8" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: JERICO() + D.sol(280, 34, 14) + SENTADO(196, 192, 1.8) + TIGELA(256, 194, 1.2) + g(48, 186, 1, GENTE(1, 1.15)) + g(90, 180, 1, GENTE(0, 1.05)),
        titulo: T('O cego Bartimeu'), fala: T('Perto de Jericó, a cidade das palmeiras, um homem cego ficava sentado à beira do caminho e pedia ajuda a quem passava. O nome dele era Bartimeu, que quer dizer "filho de Timeu".'), ref: 'Marcos 10:46', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NS = [3, 4, 5][nv];
      const PE = '<path d="M-9 8 q-5 -9 1 -14 q7 0 6 8 q-1 7 -7 6Z M4 2 q-4 -9 2 -13 q7 1 5 8 q-1 6 -7 5Z" fill="#a8703c" ' + F + '/>';
      const SONS = [
        ['Muitos passos', [16, 26, 54, 54], [42, 52], PE],
        ['Vozes de gente', [92, 10, 54, 54], [118, 36], '<path d="M-13 -9 H9 Q13 -9 13 -5 V3 Q13 7 9 7 H-2 L-9 13 V7 H-10 Q-13 7 -13 3Z" fill="#9ac4ec" ' + F + '/><path d="M-7 -4 H7 M-7 1 H4" stroke="#22303c" stroke-width="1.800" stroke-linecap="round"/>'],
        ['Um jumento', [176, 10, 54, 54], [202, 36], g(-3, 16, .72, D.jumento(0, 0, 1))],
        ['Um passarinho', [252, 26, 54, 54], [278, 52], '<path d="M-14 3 L-6 -3 Q0 -11 7 -7 L13 -5 L8 -2 Q7 7 -3 7 Q-8 7 -14 3Z" fill="#7fb0d8" ' + F + '/><circle cx="5" cy="-4" r="1.400" fill="#22303c"/>'],
        ['O vento nas palmeiras', [66, 76, 54, 54], [92, 102], '<path d="M-13 -4 H5 q6 0 6 -5 q0 -4 -4 -4 M-12 2 H9 q6 0 6 5 q0 4 -4 4 M-13 8 H0" stroke="#5a8aa8" stroke-width="2.600" fill="none" stroke-linecap="round"/>']];
      await Painel.tocar(el, { sub: T('Ouça com atenção'), ref: 'Lucas 18:36', titulo: T('O que Bartimeu ouvia?'), total: NS,
        texto: T('Bartimeu não via, mas ouvia muito bem. Feche os olhos um pouquinho e imagine a estrada. Depois toque em cada som.'),
        fim: { titulo: T('Quanta gente!'), texto: T('Pelo barulho, Bartimeu percebeu que uma multidão estava passando e perguntou o que era aquilo.') },
        desenho: (n, feitos) => ({
          fundo: JERICO('dawn') + '<rect width="320" height="200" fill="#22304a" opacity="' + (n >= NS ? 0 : .2) + '"/>' + (n >= NS ? [[36, 0], [74, 1], [112, 2], [262, 3], [298, 4]].map(([x, i], k) => g(x, 178 + (k % 2) * 8, 1, GENTE(i, 1.1, 'baixo', x > 160))).join('') : '') + SENTADO(172, 195, 1.7, n >= NS ? 'abertos' : 'segura') + (n >= NS ? '' : ONDA(208, 116)) + SONS.filter((x, i) => n < NS && feitos.includes(i)).map((l) => g(l[2][0], l[2][1], 1, '<circle r="24" fill="#ffd54a" opacity=".8"/>') + SOM(l[2][0], l[2][1], 1, l[3])).join(''),
          alvos: SONS.slice(0, NS).map((l, i) => ({ i, nome: T(l[0]), area: l[1], svg: SOM(l[2][0], l[2][1], 1, l[3]) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: JERICO() + SENTADO(92, 193, 1.75, 'abertos') + g(178, 192, 1, GENTE(2, 1.45, 'aponta')) + g(232, 188, 1, GENTE(1, 1.35, 'baixo', true)) + g(282, 192, 1, GENTE(5, 1.4, 'baixo', true)),
        sub: T('A resposta'), pergunta: T('Disseram a Bartimeu quem estava passando. Quem era?'),
        opcoes: [T('Jesus de Nazaré'), T('O imperador de Roma'), T('Um vendedor de tapetes')], certa: 0, ref: 'Lucas 18:37',
        explica: T('Bartimeu já devia ter ouvido falar de Jesus. O coração dele se encheu de esperança!') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: JERICO() + g(38, 178, 1, GENTE(0, 1.1)) + g(288, 180, 1, GENTE(3, 1.15, 'baixo', true)) + SENTADO(160, 194, 1.95, 'cima') + ONDA(214, 108) + g(106, 108, [-1, 1], '<path d="M0 -8 q7 8 0 16 M7 -13 q11 13 0 26" stroke="#22303c" stroke-width="2.600" fill="none" stroke-linecap="round"/>'),
        sub: T('Bem alto!'), titulo: T('Monte o grito de Bartimeu'), texto: T('"Filho de Davi" era um jeito de dizer: tu és o Rei que Deus prometeu! Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Jesus,'), T('Filho de Davi,'), T('tem misericórdia de mim!')] : [T('Jesus,'), T('Filho de Davi,'), T('tem misericórdia'), T('de mim!')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: JERICO() + SENTADO(160, 194, 1.8, 'cima') + g(62, 192, 1, GENTE(5, 1.45, 'aponta')) + g(258, 192, 1, GENTE(0, 1.45, 'aponta', true)) + g(296, 180, 1, GENTE(4, 1.1, 'baixo', true)) + g(24, 180, 1, GENTE(1, 1.1)),
        sub: T('"Fique quieto!"'), pergunta: T('Muitas pessoas mandaram Bartimeu se calar. O que ele fez?'),
        opcoes: [T('Gritou ainda mais alto'), T('Ficou quieto e desistiu'), T('Foi embora para casa')], certa: 0, ref: 'Marcos 10:48',
        explica: T('Ele não desistiu! Você também pode falar com Jesus sempre, mesmo quando alguém acha que não adianta.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: JERICO() + g(212, 178, 1, GENTE(3, 1.05, 'baixo', true)) + g(302, 180, 1, GENTE(0, 1.1, 'baixo', true)) + g(262, 195, 1, JESUS(1.65, 'aponta', true)) + SENTADO(74, 194, 1.7, 'abertos') + g(142, 192, 1, GENTE(2, 1.45, 'abertos', true)),
        sub: T('Jesus parou'), titulo: T('No meio da multidão, Jesus ouviu'), quem: T('O povo'), fala: T('Tenha bom ânimo! Levante-se, ele está chamando você.'), ref: 'Marcos 10:49', botao: T('Levantar com Bartimeu') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: JERICO() + g(270, 194, 1, JESUS(1.65, 'abertos', true)) + g(142, 194, 1, BART(1.7, 'cima')) + '<g transform="rotate(-14 62 150)">' + CAPA(62, 152, 1.25) + '</g><path d="M96 130 q10 -8 20 -10 M100 146 q8 -4 16 -4" stroke="#22303c" stroke-width="2.200" fill="none" stroke-linecap="round" opacity=".6"/>' + TIGELA(48, 194, 1),
        sub: T('Depressa!'), pergunta: T('O que Bartimeu fez quando soube que Jesus o chamava?'),
        opcoes: [T('Jogou a capa para o lado, levantou-se e foi até Jesus'), T('Dobrou a capa bem devagar'), T('Pediu para Jesus esperar')], certa: 0, ref: 'Marcos 10:50',
        explica: T('A capa era o cobertor dele e talvez a coisa mais valiosa que tinha. Mas nada era mais importante do que chegar perto de Jesus.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: JERICO() + g(30, 178, 1, GENTE(1, 1.05)) + g(292, 178, 1, GENTE(5, 1.1, 'baixo', true)) + g(112, 195, 1, BART(1.75, 'abertos')) + g(208, 195, 1, JESUS(1.8, 'abertos', true)),
        sub: T('Frente a frente'), pergunta: T('Jesus perguntou: "O que você quer que eu faça?" O que Bartimeu pediu?'),
        opcoes: [T('"Mestre, eu quero ver!"'), T('"Quero muito dinheiro"'), T('"Quero uma capa nova"')], certa: 0, ref: 'Marcos 10:51',
        explica: T('Jesus já sabia, mas gosta de ouvir o nosso pedido. Orar é contar a ele o que está no coração.') });
      if (!c.vivo()) return;
      const NV = [3, 4, 5][nv];
      const VER = [
        ['O rosto de Jesus', [180, 72, 66, 124], g(212, 195, 1, JESUS(1.8, 'abertos', true)), [258, 108]],
        ['As palmeiras', [252, 46, 66, 100], D.palmeira(284, 140, 1.4), [292, 50]],
        ['As flores', [20, 154, 62, 42], [0, 1, 2, 3].map((i) => g(32 + i * 13, 192 - (i % 2) * 6, 1, '<path d="M0 0 V-15" stroke="#4f9a45" stroke-width="2.600"/><g fill="' + ['#e8503a', '#ffc83a'][i % 2] + '" stroke="#22303c" stroke-width="1.300"><circle cx="-4" cy="-18" r="4"/><circle cx="4" cy="-18" r="4"/><circle cy="-23" r="4"/><circle cy="-14" r="4"/></g><circle cy="-18" r="2.600" fill="#7a4524"/>')).join(''), [52, 158]],
        ['O sol', [14, 12, 56, 56], D.sol(42, 40, 17), [66, 62]],
        ['As aves do céu', [92, 12, 150, 58], D.pomba(120, 44, .85) + D.pomba(168, 28, .75) + D.pomba(214, 50, .85), [168, 60]]];
      await Painel.tocar(el, { sub: T('"Vá, a sua fé salvou você"'), ref: 'Marcos 10:52', titulo: T('Agora ele vê!'), total: NV,
        texto: T('Jesus curou Bartimeu na mesma hora! Imagine ver tudo isso de novo. Toque em cada coisa que ele pode ver.'),
        fim: { titulo: T('Que mundo lindo!'), texto: T('E ele viu Jesus bem na sua frente. Que alegria!') },
        desenho: (n, feitos) => ({
          fundo: D.ceu('day') + E.montanhas(104, '#d0a878') + '<path d="M0 116 Q160 100 320 116 V200 H0Z" fill="#b9bf72" ' + K + '/><path d="M0 146 Q160 132 320 144 V200 H0Z" fill="#e3c890" ' + K + '/>' + VER.map((l, i) => (feitos.includes(i) || i >= NV) && (i < 4 || n >= NV && i < NV) ? l[2] + (feitos.includes(i) && n < NV ? VISTO(l[3][0], l[3][1]) : '') : '').join('') + g(118, 195, 1, BART(1.75, n ? 'cima' : 'abertos', false, true)),
          alvos: VER.slice(0, NV).map((l, i) => ({ i, nome: T(l[0]), area: l[1], svg: l[2] })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: JERICO('gold') + g(26, 180, 1, GENTE(4, 1.1, 'cima')) + g(294, 180, 1, GENTE(2, 1.1, 'cima', true)) + g(258, 186, 1, GENTE(1, 1.2, 'cima', true)) + g(194, 194, 1, JESUS(1.7, 'baixo')) + g(118, 195, 1, BART(1.7, 'cima', false, true)) + g(66, 188, 1, GENTE(0, 1.2, 'cima')),
        titulo: T('Pelo mesmo caminho'), fala: T('Jesus disse que ele podia ir, e Bartimeu escolheu ir atrás de Jesus! Ele seguiu pelo caminho louvando a Deus, e todo o povo, vendo aquilo, louvou também.'), ref: 'Lucas 18:43', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.nuvem(50, 34, .8) + D.sol(276, 38, 15) + D.morros(120, '#c8e2a0', '#a9db8d') + D.chao(150, '#cfe0a0') + g(126, 194, 1, D.P(0, 0, { c: '#4f8ac0', k: 2, h: 0, a: 'aponta', s: 1.6, o: 1 })) + '<path d="M162 118 L182 194" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M162 118 L182 194" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M178 178 L182 194" stroke="#e8503a" stroke-width="3" stroke-linecap="round"/>' + g(80, 194, 1, D.P(0, 0, { c: '#e8a03a', k: 1, h: 1, m: 1, s: 1.5, a: 'baixo' })) + g(246, 194, 1, D.P(0, 0, { c: '#7cb36b', k: 0, h: 2, s: 1.5, a: 'cima', f: true })),
        sub: T('Para pensar'), pergunta: T('Um colega da sua escola não enxerga. O que você pode fazer?'),
        opcoes: [T('Chamar para brincar e perguntar como ajudar'), T('Mandar ficar quieto, como a multidão fez'), T('Fingir que não viu')], certa: 0, ref: 'Levítico 19:14',
        explica: T('Jesus parou, ouviu e perguntou. Nem toda pessoa cega ou doente é curada nesta vida, mas Deus ama cada uma do jeitinho que ela é.') });
      if (!c.vivo()) return;
      const pares = [
        [T('A multidão'), T('Mandou Bartimeu se calar'), T('Depois, as pessoas disseram: "Ele está chamando você!"'), 'Marcos 10:48'],
        [T('Bartimeu'), T('Não desistiu de chamar Jesus'), T('Ele chamou, foi curado e seguiu Jesus.'), 'Marcos 10:52'],
        [T('Jesus'), T('Parou para ouvir quem precisava'), T('Jesus estava a caminho de Jerusalém, mas parou por uma pessoa só.'), 'Marcos 10:49'],
        [T('A capa'), T('Ficou para trás'), T('Bartimeu largou tudo para ir depressa.'), 'Marcos 10:50']];
      erros += await Painel.ligar(el, { arte: JERICO() + g(40, 190, 1, GENTE(5, 1.3)) + g(80, 192, 1, GENTE(1, 1.3)) + CAPA(134, 192, .95) + g(194, 195, 1, BART(1.6, 'cima', false, true)) + g(264, 195, 1, JESUS(1.6, 'abertos', true)),
        sub: T('Na estrada de Jericó'), titulo: T('O que cada um fez?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('bartimeu'); Progresso.lugar('Jericó'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: JERICO('gold') + D.raios(160, 70, '#fff', .3) + g(116, 195, 1, BART(1.85, 'cima', false, true)) + g(210, 195, 1, JESUS(1.85, 'abertos', true)),
        titulo: T('Jesus ouve você!'), texto: T('Muita gente disse para Bartimeu ficar quieto, mas Jesus parou para ouvir. Chame por Jesus com confiança: ele nunca está ocupado demais para você.'),
        verso: T('Vá, a sua fé salvou você.'), ref: 'Marcos 10:52', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
