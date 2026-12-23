/* Deixem vir as crianças (Marcos 10:13-16; Mateus 19:13-15; Lucas 18:15-17). Aventura calma, pensada para os pequenos:
   1. As famílias trazem as crianças (10:13). 2. Chamar as famílias, com Painel.tocar. 3. Os discípulos repreendem (10:13).
   4. "Deixem vir a mim as crianças" (10:14), com Painel.montar. 5. Cada criança chega perto de Jesus, com Painel.tocar.
   6. Receber o Reino como criança (10:15). 7. Ele as abençoou (10:16). 8. Crianças na Bíblia, com Painel.ligar. 9. Jesus chama você.
   Lugar: o pátio de uma casa (Marcos 10:10 fala da casa). Lucas 18:15 diz que havia bebês. A Bíblia não dá o nome das crianças. */
Jogos.registrar('criancas-jesus', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const CR = (i, s, a, f, o) => D.P(0, 0, { c: ['#e0703a', '#4f9ac0', '#e8b83a', '#6aa85a', '#b06a9a', '#d9584a'][i % 6], b: '#7a4f2c', m: i % 2, k: [1, 2, 0, 1, 3, 2][i % 6], h: [0, 1, 2, 1, 0, 2][i % 6], a: a || 'baixo', s: s || .72, f, o });
  const MAE = (i, s, a, f) => D.P(0, 0, { c: ['#8a5a7a', '#4a7ab0', '#a8683a'][i % 3], b: '#e9d8b4', m: 1, v: ['#e9d8b4', '#d9e4ea', '#e6c9b4'][i % 3], k: (i + 1) % 3, h: i % 3, a: a || 'baixo', s: s || 1.1, f });
  const PAI = (i, s, a, f) => D.P(0, 0, { c: ['#5a7a8a', '#6b8a5a'][i % 2], b: '#5a3a1c', d: true, k: (i + 1) % 3, h: i % 3, a: a || 'baixo', s: s || 1.15, f });
  const DISC = (i, s, a, f) => D.P(0, 0, { c: ['#4f7a9a', '#8a6a4a'][i % 2], b: '#c9a46a', d: true, k: i % 2 + 1, h: [2, 1][i % 2], a: a || 'baixo', s: s || 1.2, f });
  /* bebê enrolado em panos, no colo */
  const BEBE = (s) => '<g transform="scale(' + s + ')"><path d="M-12 -23 Q-8 -34 5 -31 Q15 -29 12 -21 Q6 -13 -5 -15 Q-13 -17 -12 -23Z" fill="#f6eedc" ' + K + ' stroke-width="1.9"/><path d="M-6 -30 L0 -15 M1 -31 L6 -17" stroke="#cbbd9c" stroke-width="1.500"/><circle cx="-10" cy="-27" r="5.200" fill="#e8b48a" ' + K + ' stroke-width="1.700"/><path d="M-12.500 -27 q1 1 2 0 M-9.500 -27 q1 1 2 0" stroke="#22303c" stroke-width="1" fill="none"/></g>';
  const COM_BEBE = (s, f) => MAE(0, s, 'segura', f) + BEBE(s);
  const SENTADO = (s, a) => '<g transform="scale(' + (s || 1) + ')"><path d="M-25 4 Q-28 -16 -16 -22 H14 Q28 -18 25 4Z" fill="#b3a68e" ' + K + '/>' + g(0, 1, D.J(0, 0, { a: a || 'abertos' })) + '<path d="M-14 -17 Q0 -22 15 -17 L20 2 H-18Z" fill="#fbfbf5" ' + K + '/><path d="M-6 -14 L-8 0 M6 -14 L9 0" stroke="#22303c" stroke-width="1.400" opacity=".4"/><path d="M-12 2 q0 -4 5 -4 q4 0 4 4Z M5 2 q0 -4 5 -4 q4 0 4 4Z" fill="#7a4a24" ' + K + ' stroke-width="1.500"/></g>';
  const VASO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-6 -30 H6 L5 -25 Q15 -18 11 -5 Q8 0 0 0 Q-8 0 -11 -5 Q-15 -18 -5 -25Z" fill="#c9774a" ' + K + '/><path d="M-11 -14 Q0 -10 11 -14" stroke="#8a4a2a" stroke-width="1.800" fill="none"/></g>';
  /* pátio: muro de pedra, porta da casa à direita, figueira, chão de terra */
  const PATIO = (ceu) => D.ceu(ceu || 'day') + D.nuvem(96, 26, .8) + D.morros(98, '#cfdca8', '#aecb84') + '<rect y="118" width="236" height="28" fill="#d8c49a" ' + K + '/><path d="M0 132 H236 M30 118 V132 M84 118 V132 M140 118 V132 M196 118 V132 M56 132 V146 M112 132 V146 M170 132 V146" stroke="#b39c6c" stroke-width="1.800"/><rect x="232" y="50" width="100" height="98" fill="#ecd7a8" ' + K + '/><rect x="226" y="43" width="108" height="9" fill="#c9a66a" ' + K + '/><path d="M262 148 V98 Q262 84 278 84 Q294 84 294 98 V148Z" fill="#6b4a2c" ' + K + '/><path d="M278 86 V148" stroke="#4a3018" stroke-width="1.800"/><path d="M304 66 h12 v14 h-12Z" fill="#4a3826" ' + K + ' stroke-width="1.800"/><rect y="146" width="320" height="56" fill="#dcbd86"/><path d="M0 146 H320" ' + K + '/><path d="M30 160 h.1 M88 192 h.1 M144 158 h.1 M208 190 h.1 M262 160 h.1 M302 186 h.1" stroke="#b8955c" stroke-width="4" stroke-linecap="round"/>';
  const ARV = (x, y, s) => D.arvore(x, y, s);
  const BENCAO = (x, y, s) => D.an('an-pulsa', '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 8 C-14 -2 -9 -13 0 -6 C9 -13 14 -2 0 8Z" fill="#e8605a" ' + K + ' stroke-width="1.800"/></g>');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: PATIO() + ARV(28, 152, 1.15) + g(80, 190, COM_BEBE(1.35)) + g(120, 194, CR(0, .85, 'cima')) + g(166, 190, PAI(0, 1.4, 'baixo')) + g(204, 194, CR(1, .8, 'baixo')) + VASO(304, 190, 1),
        titulo: T('Um dia especial'), fala: T('As pessoas vinham pelo caminho trazendo crianças. Havia até bebês no colo! Elas queriam que Jesus tocasse nas crianças e as abençoasse.'), ref: 'Marcos 10:13', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NF = [3, 4, 5][nv];
      const LUG = [[52, 170], [282, 172], [98, 152], [224, 152], [304, 196]];
      const FAM = [(s) => COM_BEBE(s), (s) => CR(1, s * .78, 'cima'), (s) => CR(2, s * .72, 'baixo'), (s) => CR(3, s * .74, 'abertos'), (s) => CR(4, s * .7, 'cima')];
      await Painel.tocar(el, { sub: T('Vamos juntos!'), ref: 'Lucas 18:15', titulo: T('Chame todo mundo'), total: NF,
        texto: T('Jesus está perto! Toque em cada pessoa para ela se juntar ao grupo.'),
        fim: { titulo: T('Todos prontos!'), texto: T('Que alegria! Agora o grupo vai até Jesus.') },
        desenho: (n, feitos) => ({
          fundo: PATIO() + ARV(28, 152, 1.15) + VASO(254, 160, .8) + (n >= NF ? '' : '<ellipse cx="170" cy="192" rx="66" ry="9" fill="#fff3c4" opacity=".55"/>') + g(170, 194, PAI(1, 1.2, n >= NF ? 'cima' : 'aponta')) + feitos.map((i, k) => g([134, 204, 112, 228, 152][k], [194, 196, 196, 194, 200][k], FAM[i](1.12))).join(''),
          alvos: LUG.slice(0, NF).map((p, i) => ({ i, nome: i ? T('Criança {n}', { n: i }) : T('Mãe com o bebê'), area: [p[0] - 24, p[1] - 66, 48, 72], svg: g(p[0], p[1], FAM[i](1.02)) + BENCAO(p[0], p[1] - (i ? 56 : 72), .8) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PATIO() + ARV(28, 152, 1.15) + g(56, 194, COM_BEBE(1.25)) + g(92, 196, CR(0, .85, 'ora')) + g(118, 198, CR(1, .75, 'baixo')) + g(162, 192, DISC(0, 1.45, 'abertos', true)) + g(206, 188, DISC(1, 1.4, 'baixo', true)) + g(276, 182, SENTADO(1.3, 'baixo')),
        sub: T('Uma surpresa triste'), pergunta: T('O que os discípulos fizeram quando viram as famílias chegando com as crianças?'),
        opcoes: [T('Repreenderam as pessoas'), T('Fizeram uma festa'), T('Foram buscar mais crianças')], certa: 0, ref: 'Marcos 10:13',
        explica: T('Eles não deixaram as famílias chegar perto. A Bíblia não conta por quê. Mas Jesus viu tudo, e não gostou.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: PATIO() + ARV(28, 152, 1.15) + g(74, 196, CR(0, .9, 'baixo')) + g(104, 198, CR(1, .82, 'baixo')) + g(166, 192, D.J(0, 0, { s: 1.65, a: 'abertos', f: true })) + g(236, 190, DISC(0, 1.4, 'baixo', true)) + g(280, 190, DISC(1, 1.4, 'baixo', true)),
        sub: T('Jesus falou'), titulo: T('Monte o que Jesus disse'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Deixem vir a mim'), T('as crianças!')] : nv === 1 ? [T('Deixem vir a mim as crianças'), T('e não as impeçam,'), T('porque delas é o Reino de Deus.')] : [T('Deixem vir a mim'), T('as crianças'), T('e não as impeçam,'), T('porque delas é'), T('o Reino de Deus.')] });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv];
      const DE = [[34, 194], [286, 194], [76, 186], [246, 184], [306, 170]], PARA = [[116, 196], [206, 196], [96, 178], [228, 178], [136, 200]];
      await Painel.tocar(el, { sub: T('Pode vir!'), ref: 'Marcos 10:14', titulo: T('Leve as crianças até Jesus'), total: NC,
        texto: T('O caminho está livre. Toque em cada criança para ela correr até Jesus.'),
        fim: { titulo: T('Todas têm lugar'), texto: T('Ninguém ficou de fora. Jesus tinha tempo e carinho para cada uma.') },
        desenho: (n, feitos) => ({
          fundo: PATIO() + ARV(28, 146, 1.1) + g(162, 184, SENTADO(1.6, 'abertos')) + feitos.map((i) => g(PARA[i][0], PARA[i][1], CR(i, .92, 'cima', PARA[i][0] > 160))).join(''),
          alvos: DE.slice(0, NC).map((p, i) => ({ i, nome: T('Criança {n}', { n: i + 1 }), area: [p[0] - 21, p[1] - 58, 42, 64], svg: g(p[0], p[1], CR(i, .85, 'baixo', p[0] > 160)) + BENCAO(p[0], p[1] - 62, .75) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PATIO() + g(76, 192, PAI(0, 1.55, 'segura')) + g(76, 192, g(25, -20, CR(4, .72, 'baixo'))) + ARV(150, 154, 1.2) + g(214, 194, MAE(1, 1.45, 'baixo')) + g(180, 196, CR(2, .95, 'baixo')),
        sub: T('Como uma criança'), pergunta: T('Jesus disse que devemos receber o Reino de Deus como uma criança. Como é isso?'),
        opcoes: [T('Confiar em Deus de todo o coração'), T('Nunca mais crescer'), T('Ganhar todas as brincadeiras')], certa: 0, ref: 'Marcos 10:15',
        explica: T('Uma criança pequena não consegue fazer tudo sozinha. Ela confia em quem cuida dela. Deus quer que confiemos nele assim, em qualquer idade.') });
      if (!c.vivo()) return;
      const ABRACO = g(160, 186, SENTADO(1.75, 'baixo') + '<path d="M-11 -58 Q-34 -58 -36 -36 M11 -58 Q34 -58 36 -36" stroke="#22303c" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-11 -58 Q-34 -58 -36 -36 M11 -58 Q34 -58 36 -36" stroke="#fbfbf5" stroke-width="7.500" fill="none" stroke-linecap="round"/>' + g(-21, -12, CR(1, .78, 'baixo')) + g(21, -12, CR(2, .78, 'baixo', true)) + '<circle cx="-33" cy="-33" r="5.500" fill="#c98d62" ' + K + ' stroke-width="1.900"/><circle cx="33" cy="-33" r="5.500" fill="#c98d62" ' + K + ' stroke-width="1.900"/>');
      erros += await Painel.escolha(el, { arte: PATIO() + ARV(28, 146, 1.1) + ABRACO + g(74, 194, COM_BEBE(1.25)) + g(252, 194, CR(3, .95, 'cima', true)),
        sub: T('Um abraço de Jesus'), pergunta: T('O que Jesus fez com as crianças?'),
        opcoes: [T('Pegou-as no colo e as abençoou'), T('Mandou que voltassem outro dia'), T('Pediu que ficassem bem longe')], certa: 0, ref: 'Marcos 10:16',
        explica: T('Jesus abraçou as crianças, pôs as mãos sobre elas e pediu o bem de Deus para a vida delas. Isso é abençoar.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Um menino com cinco pães'), T('Tinha o lanche que Jesus repartiu'), T('Com cinco pães e dois peixinhos, Jesus alimentou uma multidão.'), 'João 6:9'],
        [T('O menino Samuel'), T('Ouviu Deus chamar o seu nome'), T('Samuel respondeu: "Fala, que o teu servo está ouvindo."'), '1 Samuel 3:10'],
        [T('As crianças no templo'), T('Cantaram "Hosana!" para Jesus'), T('Jesus ficou do lado delas: o louvor das crianças é precioso para Deus.'), 'Mateus 21:15-16'],
        [T('A menina da casa de Naamã'), T('Contou que o profeta podia ajudar'), T('Ela estava longe de casa e mesmo assim quis o bem de Naamã.'), '2 Reis 5:2-3'],
        [T('Timóteo'), T('Aprendeu a Palavra desde pequeno'), T('Paulo lembrou que Timóteo conhecia as Escrituras desde a infância.'), '2 Timóteo 3:15']];
      erros += await Painel.ligar(el, { arte: PATIO('gold') + ARV(28, 146, 1.1) + [0, 1, 2, 3, 4].map((i) => g(70 + i * 44, 192 + (i % 2) * 4, CR(i, 1.15, ['cima', 'abertos', 'cima', 'baixo', 'cima'][i]))).join(''),
        sub: T('Crianças na Bíblia'), titulo: T('Ligue cada criança ao que ela fez'), pares: pares.slice(0, [3, 4, 5][nv]) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PATIO() + ARV(290, 160, 1.1) + g(150, 192, D.J(0, 0, { s: 1.75, a: 'abertos' })) + g(74, 196, CR(5, 1.15, 'cima')) + g(228, 196, CR(0, 1.1, 'cima', true)),
        sub: T('E você?'), pergunta: T('Como você pode chegar perto de Jesus hoje?'),
        opcoes: [T('Falando com ele em oração'), T('Só quando for adulto'), T('Só se nunca errar')], certa: 0, ref: 'Marcos 10:14',
        explica: T('Você pode conversar com Jesus agora mesmo, do seu jeito. Ele ouve crianças, jovens e adultos.') });
      if (!c.vivo()) return;
      if (window.Progresso) Progresso.personagem('jesus');
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: PATIO('gold') + ARV(28, 146, 1.1) + ABRACO + g(84, 196, CR(5, 1, 'cima')) + g(238, 196, CR(3, 1, 'cima', true)) + g(284, 192, COM_BEBE(1.25)),
        titulo: T('Jesus tem tempo para você'), texto: T('As crianças não atrapalham Jesus. Ele gosta de recebê-las! Que tal contar essa história para alguém da sua família?'),
        verso: T('Deixai vir os pequeninos a mim, e não os impeçais.'), ref: 'Marcos 10:14', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
