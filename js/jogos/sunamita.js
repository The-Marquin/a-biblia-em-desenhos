/* Eliseu e a sunamita (2 Reis 4:8-37; 8:1-6). Aventura em etapas:
   1. A mesa sempre pronta (4:8). 2. O quarto no terraço (4:9-11), com Painel.tocar. 3. Um coração contente (4:12-13).
   4. A promessa (4:14-17). 5. No campo (4:18-20). 6. A viagem ao Carmelo (4:21-25). 7. Aos pés de Eliseu (4:26-28).
   8. "Não o deixarei" (4:30), com Painel.montar. 9. A oração (4:31-33). 10. Os sete espirros (4:34-35), com Painel.tocar.
   11. O abraço (4:36-37). 12. Para pensar (Hebreus 13:2). 13. Quem foi quem, com Painel.ligar.
   Época: por volta de 850 a.C., em Suném, no vale de Jezreel, a uns 25 km do monte Carmelo. As casas tinham terraço,
   e um quarto em cima era um presente e tanto: cama, mesa, cadeira e lamparina. */
Jogos.registrar('sunamita', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const O_MAE = { c: '#a8486a', b: '#f0d9a4', m: 1, v: '#f6ead0', k: 1, h: 0 };
  const MAE = (s, a, f, mais) => R.veste(D.P(0, 0, Object.assign({}, O_MAE, { a: a || 'baixo', s, f })), R.barra('#6b2a44', '#f2cf5b') + (mais || ''));
  const ELISEU = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#7a6a4a', b: '#4a3a2a', k: 1, h: 3, d: true, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#4a3a2a', '#d9c8a0') + (mais || ''));
  const GEAZI = (s, a, f) => R.veste(D.P(0, 0, { c: '#4f7a8a', b: '#c9a46a', k: 2, h: 0, d: true, a: a || 'baixo', s, f }), R.barra('#2f5260', '#e8dcc0'));
  const PAI = (s, a, f) => R.veste(D.P(0, 0, { c: '#b98a4a', b: '#6b4423', k: 1, h: 3, d: true, u: '#efe3c8', a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#6b4423', '#f0d9a4'));
  const MENINO = (s, a, f) => R.veste(D.P(0, 0, { c: '#5a8ab0', b: '#c9a46a', k: 1, h: 0, a: a || 'baixo', s, f }), R.barra('#34607f', '#f4e6bf'));
  const SERVO = (s, a, f) => D.P(0, 0, { c: '#8f8a5a', b: '#5a3a1c', k: 2, h: 0, a: a || 'baixo', s, f });
  const CARMELO = '<path d="M0 118 Q40 96 92 84 Q140 52 190 58 Q236 66 262 92 Q292 106 320 112 V140 H0Z" fill="#8fae6a" ' + K + '/><path d="M96 96 q8 -10 16 0 M140 80 q9 -11 18 0 M186 82 q9 -11 18 0 M222 98 q8 -10 16 0 M64 108 q8 -10 16 0 M160 102 q8 -10 16 0" fill="#6d9150" stroke="#4f7038" stroke-width="1.600"/>';
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + D.morros(108, '#c3cf92', '#a9bd74') + D.chao(136, '#c9bd76');
  const CASA = (ceu) => CAMPO(ceu) + D.palmeira(300, 146, .95) + E.casa(26, 152, 128, 70, '#e6cd9c', '#a8483a') + E.casa(92, 76, 58, 38, '#f1dcae') + '<path d="M22 82 h70 M36 82 v-8 M52 82 v-8 M68 82 v-8 M84 82 v-8 M30 74 h60" ' + K + ' fill="none"/>' + '<path d="M154 152 h12 v-14 h12 v-14 h-24Z" fill="#c9a66a" ' + K + '/>';
  /* o quarto no terraço: paredes caiadas, janela para o vale */
  const QUARTO = (noite) => '<rect width="320" height="200" fill="' + (noite ? '#b9a98a' : '#efe0bc') + '"/><path d="M0 16 H320" stroke="#22303c" stroke-width="13"/><path d="M0 16 H320" stroke="#8a5a32" stroke-width="9"/>' + [28, 92, 156, 220, 284].map((x) => '<circle cx="' + x + '" cy="16" r="5.500" fill="#7a4a24" ' + F + '/>').join('') +
    '<path d="M134 104 V62 Q160 42 186 62 V104Z" fill="' + (noite ? '#3b4f7a' : '#aee0f5') + '" ' + K + '/><path d="M136 90 Q160 78 184 88 V103 H136Z" fill="' + (noite ? '#4f6050' : '#a9c97a') + '"/><path d="M128 108 h64 v-6 h-64Z" fill="#d9c08a" ' + F + '/><rect y="150" width="320" height="50" fill="#c49a64"/><path d="M0 150 H320" ' + K + '/><path d="M0 166 H320 M0 184 H320 M54 150 V166 M154 150 V166 M254 150 V166 M104 166 V184 M206 166 V184" stroke="#a07a46" stroke-width="1.500"/>';
  const CAMA = (x, y, s, dentro) => g(x, y, s, '<path d="M-50 0 v-14 M46 0 v-14" stroke="#22303c" stroke-width="8.500" stroke-linecap="round"/><path d="M-50 0 v-14 M46 0 v-14" stroke="#8a5a32" stroke-width="4.600" stroke-linecap="round"/><path d="M-56 -12 V-34 Q-51 -39 -46 -34 V-22 H52 V-12Z" fill="#a8703c" ' + K + '/><path d="M-46 -21 H52 V-29 Q0 -32 -46 -29Z" fill="#f4ecd8" ' + F + '/><path d="M-46 -28 Q-46 -38 -34 -38 Q-22 -38 -21 -29Z" fill="#f6e9c4" ' + F + '/>' + (dentro || '<path d="M4 -30 Q28 -33 52 -28 V-18 Q28 -14 4 -18Z" fill="#b5533c" ' + F + '/><path d="M16 -31 V-17 M28 -31 V-16 M40 -30 V-17" stroke="#f2cf5b" stroke-width="1.800"/>'));
  /* o menino deitado; acordado abre os olhos e se senta */
  const DEITADO = '<circle cx="-28" cy="-40" r="8.500" fill="#c98d62" ' + K + '/><path d="M-36.500 -40 Q-37 -50 -28 -50 Q-20 -50 -19.500 -42 Q-28 -47 -31 -38Z" fill="#2e1d14" ' + F + '/><path d="M-29 -41 q1.800 1.400 3.600 0 M-23.500 -41 q1.200 1.200 2.600 .2" stroke="#22303c" stroke-width="1.300" fill="none"/><path d="M-18 -24 Q-18 -38 -4 -38 Q18 -40 34 -34 Q44 -36 47 -29 L48 -19 Q18 -15 -18 -20Z" fill="#5a8ab0" ' + K + '/><path d="M-10 -36 L-9 -21 M8 -38 L9 -19 M26 -36 L27 -19" stroke="#dcebf5" stroke-width="1.600"/>';
  const MESA = (x, y, s) => g(x, y, s, '<path d="M-22 0 V-24 M22 0 V-24" stroke="#22303c" stroke-width="7"/><path d="M-22 0 V-24 M22 0 V-24" stroke="#8a5a32" stroke-width="3.600"/><path d="M-30 -31 H30 V-23 H-30Z" fill="#a8703c" ' + K + '/>');
  const CADEIRA = (x, y, s) => g(x, y, s, '<path d="M-11 0 V-46 M11 0 V-20" stroke="#22303c" stroke-width="6.500" stroke-linecap="round"/><path d="M-11 0 V-46 M11 0 V-20" stroke="#8a5a32" stroke-width="3.400" stroke-linecap="round"/><path d="M-14 -24 H14 V-17 H-14Z" fill="#c98f4e" ' + F + '/>');
  const LUZ = (x, y, s) => g(x, y, s, '<path d="M0 0 V-40 M-11 0 H11" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M0 0 V-40 M-11 0 H11" stroke="#b5863a" stroke-width="3" stroke-linecap="round"/>') + R.lampada(x, y - 40 * s, s * .8);
  const BASTAO = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M0 0 V-62 Q0 -70 7 -68" stroke="#22303c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M0 0 V-62 Q0 -70 7 -68" stroke="#8a5a32" stroke-width="3.400" fill="none" stroke-linecap="round"/></g>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CASA() + D.sol(266, 34, 14) + g(196, 195, 1, MAE(1.55, 'aponta')) + g(262, 195, 1, ELISEU(1.6, 'baixo', true)) + g(298, 190, 1, GEAZI(1.2, 'baixo', true)),
        titulo: T('Eliseu e a sunamita'), fala: T('O profeta Eliseu viajava muito, a pé, falando de Deus. Na cidade de Suném morava uma mulher rica e bondosa. Toda vez que ele passava por ali, ela o convidava para entrar e comer.'), ref: '2 Reis 4:8', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const br = (x, y, rx, ry) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#ffd54a" opacity=".5"/>';
      /* cada móvel fica no canto, no chão, e vai para o lugar quando a pessoa toca */
      const MOV = [
        ['A cama', [16, 160, 76, 38], () => br(54, 194, 38, 7) + CAMA(54, 194, .62), () => CAMA(76, 172, 1.05)],
        ['A mesa', [104, 160, 50, 38], () => br(128, 194, 26, 6) + MESA(128, 194, .7), () => MESA(232, 170, 1.1)],
        ['A cadeira', [168, 152, 40, 46], () => br(188, 194, 18, 6) + CADEIRA(188, 194, .8), () => CADEIRA(184, 172, 1.15)],
        ['A lamparina', [224, 144, 48, 54], () => br(246, 194, 18, 6) + LUZ(246, 194, .75), () => R.lampada(238, 136, .95)]];
      await Painel.tocar(el, { sub: T('Um quarto no terraço'), ref: '2 Reis 4:9-11', titulo: T('Arrume o quarto do profeta'), total: 4,
        texto: T('Ela disse ao marido: "Vamos fazer um quarto em cima da casa para ele descansar!" Toque em cada móvel para pôr no lugar.'),
        fim: { titulo: T('Que quarto acolhedor!'), texto: T('Cama, mesa, cadeira e lamparina: tudo de que o profeta precisava. Quem ama pensa nos detalhes.') },
        desenho: (n, feitos) => ({ fundo: QUARTO() + MOV.map((m, i) => feitos.includes(i) ? m[3]() : '').join('') + (n >= 4 ? g(292, 195, 1, MAE(1.35, 'segura', true)) : g(296, 194, 1, MAE(1.15, 'segura', true))),
          alvos: MOV.map((m, i) => ({ i, nome: T(m[0]), area: m[1], svg: feitos.includes(i) ? '' : m[2]() })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const MOBILIA = CAMA(76, 172, 1.05) + MESA(232, 168, .95) + R.lampada(236, 139, .8);
      erros += await Painel.escolha(el, { arte: QUARTO() + CAMA(60, 170, .95) + MESA(286, 168, .85) + g(122, 195, 1, ELISEU(1.6, 'aponta')) + g(232, 195, 1, MAE(1.55, 'segura', true)),
        sub: T('Um coração contente'), pergunta: T('Eliseu quis agradecer: "Você cuidou tão bem de nós! Quer que eu fale com o rei por você?" O que ela respondeu?'),
        opcoes: [T('Que não precisava: ela vivia bem entre o seu povo'), T('Que queria muito ouro'), T('Que queria morar no palácio')], certa: 0, ref: '2 Reis 4:12-13',
        explica: T('Ela não ajudou o profeta para ganhar alguma coisa. Ajudou por amor a Deus.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: QUARTO() + MOBILIA + g(130, 195, 1, ELISEU(1.55, 'abertos')) + g(196, 195, 1, MAE(1.5, 'segura', true)) + E.balao(272, 62, 40, 32, g(0, 38, 1.15, MAE(1, 'segura', false, R.bebe())), 214, 118),
        titulo: T('A promessa'), fala: T('Geazi, o ajudante de Eliseu, contou que ela não tinha filhos e que o marido já era idoso. Eliseu prometeu: "Daqui a um ano, você vai ter um filho nos braços." Ela quase não acreditou, mas aconteceu exatamente assim!'), ref: '2 Reis 4:14-17', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO() + D.sol(48, 32, 16) + R.cevada(150, 34) + R.ceifeiro(60, 168, 1, false) + R.ceifeiro(286, 166, .95, true, '#8f8a5a') + g(204, 196, 1, PAI(1.55, 'abertos', true)) + g(140, 196, 1, MENINO(1.15, 'cima')),
        sub: T('No campo da colheita'), pergunta: T('O menino cresceu. Um dia, no campo com o pai, ele gritou: "Minha cabeça! Minha cabeça!" O que o pai fez?'),
        opcoes: [T('Mandou um empregado levá-lo para a mãe'), T('Mandou que ele continuasse trabalhando'), T('Achou que era brincadeira')], certa: 0, ref: '2 Reis 4:18-20',
        explica: T('A mãe ficou com ele no colo até o meio-dia, mas o menino morreu. Foi o dia mais triste da vida dela.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('gold') + D.nuvem(60, 30, .8) + CARMELO + D.chao(134, '#d3c484') + '<path d="M0 176 Q120 148 214 140 L226 142 Q140 162 60 200 H0Z" fill="#e6d3a0" opacity=".8"/>' + g(196, 190, 1, SERVO(1.35, 'aponta')) + R.montado(112, 192, 1.45, O_MAE.c, MAE(1, 'segura')),
        titulo: T('Depressa, ao monte Carmelo'), fala: T('Ela deitou o filho na cama do profeta e fechou a porta. Depois subiu numa jumenta e disse ao empregado: "Vamos depressa, não pare!" Quando perguntavam, ela só respondia: "Vai ficar tudo bem." Ela sabia a quem pedir ajuda.'), ref: '2 Reis 4:21-25', botao: T('Procurar Eliseu') });
      if (!c.vivo()) return;
      const MONTE = D.ceu('gold') + D.nuvem(250, 28, .8) + '<path d="M0 96 Q160 84 320 98 V130 H0Z" fill="#5a9fcf"/><path d="M0 96 Q160 84 320 98" stroke="#d8eefa" stroke-width="2" fill="none"/><path d="M0 116 Q80 96 170 112 T320 108 V200 H0Z" fill="#8fae6a" ' + K + '/><path d="M0 146 Q100 130 200 142 T320 138 V200 H0Z" fill="#b5bd76" ' + K + '/>' + R.carvalho(36, 156, .85) + D.arbusto(296, 144, .8, '#7a9a52');
      erros += await Painel.escolha(el, { arte: MONTE + g(212, 195, 1, ELISEU(1.65, 'abertos', true)) + g(276, 195, 1, GEAZI(1.45, 'aponta', true)) + E.ajoelhado(136, 195, 1.55, O_MAE.c, MAE(1, 'ora')),
        sub: T('Aos pés do profeta'), pergunta: T('Ela chegou e se agarrou aos pés de Eliseu. Geazi quis afastá-la. O que Eliseu disse?'),
        opcoes: [T('"Deixe-a, ela está muito triste."'), T('"Mande-a voltar outro dia."'), T('"Agora estou ocupado."')], certa: 0, ref: '2 Reis 4:26-28',
        explica: T('Eliseu parou tudo para escutar. Quem está sofrendo precisa de alguém que escute com carinho.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: MONTE + g(84, 184, 1, GEAZI(1.15, 'baixo', true)) + BASTAO(66, 184, -8) + g(202, 195, 1, ELISEU(1.6, 'segura')) + g(256, 195, 1, MAE(1.5, 'segura', true)),
        sub: T('Uma mãe que não desiste'), titulo: T('Monte o que ela disse'), texto: T('Eliseu mandou Geazi correr na frente com o seu cajado. Mas a mãe queria que o profeta fosse junto. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Tão certo como vive o Senhor,'), T('eu não vou embora'), T('sem você.')] : [T('Tão certo como vive o Senhor,'), T('e como você vive,'), T('eu não vou embora'), T('sem você.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: QUARTO(true) + CAMA(236, 176, 1.15, DEITADO) + R.lampada(292, 120, .8) + '<path d="M276 122 h34 v5 h-34Z" fill="#a8703c" ' + F + '/>' + g(96, 195, 1, ELISEU(1.7, 'baixo')),
        sub: T('O quarto fechado'), pergunta: T('O cajado não adiantou nada. Eliseu chegou, entrou no quarto e fechou a porta. O que ele fez primeiro?'),
        opcoes: [T('Orou ao Senhor'), T('Foi embora'), T('Ficou bravo com Geazi')], certa: 0, ref: '2 Reis 4:31-33',
        explica: T('O poder não estava no cajado nem no profeta. Estava em Deus, e por isso Eliseu orou.') });
      if (!c.vivo()) return;
      await Painel.tocar(el, { sub: T('Deus respondeu'), ref: '2 Reis 4:34-35', titulo: T('Conte os espirros'), total: 7,
        texto: T('Eliseu se deitou junto do menino para aquecê-lo, andou pelo quarto e voltou. O corpo foi ficando quentinho... Toque no menino e conte os espirros!'),
        fim: { titulo: T('Sete espirros, e ele abriu os olhos!'), texto: T('Deus devolveu a vida ao menino. Que alegria!') },
        desenho: (n) => {
          const fim = n >= 7, cama = CAMA(214, 184, 1.5, fim ? ' ' : DEITADO);
          const pt = n && !fim ? '<g class="an-pulsa"><path d="M150 98 l-12 -10 M146 108 l-16 -3 M156 90 l-5 -14" stroke="#4a97cc" stroke-width="3" stroke-linecap="round"/><text x="116" y="92" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="34" fill="#a8323a" stroke="#fff" stroke-width="5" paint-order="stroke">' + n + '</text></g>' : '';
          return { fundo: QUARTO(!fim) + (fim ? E.luz(214, .3) : '') + g(56, 195, 1, ELISEU(1.6, fim ? 'cima' : 'ora')) + (fim ? cama + g(204, 166, 1, MENINO(1.35, 'cima')) + g(214, 184, 1.5, '<path d="M-20 -33 Q14 -39 52 -31 V-17 Q18 -13 -20 -18Z" fill="#5a8ab0" ' + F + '/><path d="M-4 -35 V-16 M14 -36 V-15 M32 -35 V-16" stroke="#dcebf5" stroke-width="1.600"/>') : pt),
            alvos: [{ i: 0, nome: T('O menino'), area: [126, 104, 170, 84], svg: '<ellipse cx="214" cy="164" rx="86" ry="30" fill="#ffd54a" opacity=".35"/>' + cama }] };
        } });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: QUARTO() + CAMA(60, 170, .95) + g(262, 195, 1, ELISEU(1.55, 'abertos', true)) + g(152, 195, 1, MAE(1.65, 'abertos')) + g(190, 195, 1, MENINO(1.2, 'cima')) + D.raios(160, 70, '#fff', .22),
        titulo: T('O abraço'), fala: T('Eliseu chamou a mãe: "Pegue o seu filho!" Ela se curvou agradecida e abraçou o menino. Anos depois, houve sete anos de fome, e Deus cuidou dela de novo: o rei ouviu esta história e devolveu a casa e as terras dela.'), ref: '2 Reis 4:36-37', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CASA('gold') + g(192, 195, 1, MAE(1.55, 'abertos')) + g(242, 195, 1, MENINO(1.15, 'aponta')) + g(290, 192, 1, D.P(0, 0, { c: '#6b8a5a', b: '#5a3a1c', k: 2, h: 0, d: true, g: '#a8703c', s: 1.4, f: 1 })),
        sub: T('Para pensar'), pergunta: T('Chegou um colega novo na escola ou na igreja. Como receber bem, do jeito da sunamita?'),
        opcoes: [T('Cumprimentar, chamar para perto e repartir'), T('Fingir que não vi'), T('Esperar que ele venha falar primeiro')], certa: 0, ref: 'Hebreus 13:2',
        explica: T('Receber bem as pessoas é uma forma de amar a Deus. E é bom sempre combinar com os pais antes de convidar alguém para casa.') });
      if (!c.vivo()) return;
      const pares = [
        [T('A sunamita'), T('Abriu a casa e o coração'), T('Ela percebeu o que o profeta precisava e fez mais do que ele esperava.'), '2 Reis 4:10'],
        [T('Eliseu'), T('Orou com a porta fechada'), T('Ele levou o problema para Deus.'), '2 Reis 4:33'],
        [T('O menino'), T('Espirrou sete vezes'), T('Foi o sinal de que Deus tinha devolvido a vida a ele.'), '2 Reis 4:35'],
        [T('Geazi'), T('Correu na frente com o cajado'), T('Ele fez o que Eliseu mandou, mas só Deus podia dar a vida.'), '2 Reis 4:31']];
      erros += await Painel.ligar(el, { arte: CAMPO() + D.sol(160, 34, 14) + g(46, 194, 1, GEAZI(1.45)) + g(120, 194, 1, MAE(1.5, 'segura')) + g(184, 194, 1, MENINO(1.15)) + g(258, 194, 1, ELISEU(1.55, 'aponta', true)),
        sub: T('Cada um na história'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('sunamita'); Progresso.personagem('eliseu'); Progresso.lugar('Suném'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CASA('gold') + D.raios(230, 70, '#fff', .28) + g(196, 195, 1, MAE(1.7, 'cima')) + g(238, 195, 1, MENINO(1.25, 'cima')) + g(286, 195, 1, ELISEU(1.55, 'abertos', true)),
        titulo: T('Uma casa de portas abertas'), texto: T('A sunamita repartiu o que tinha com o servo de Deus e, no dia mais difícil, correu para pedir ajuda. Deus viu a bondade dela e encheu aquela casa de vida.'),
        verso: T('Não se esqueçam de receber bem as pessoas em casa.'), ref: 'Hebreus 13:2', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
