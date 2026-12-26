/* Isaque e Rebeca (Gênesis 24). Aventura em etapas:
   1. O pedido de Abraão (24:1-9). 2. Preparar os camelos (24:10, 53), com Painel.tocar.
   3. A oração junto ao poço (24:12-14), com Painel.montar. 4. O sinal (24:15-19).
   5. Água para os camelos (24:20), com Painel.tocar. 6. O servo adora a Deus (24:26-27).
   7. "Você quer ir?" (24:57-58). 8. O encontro no campo (24:62-67). 9. O que aprendemos, com Painel.ligar.
   Época: uns 2000 anos antes de Cristo. Tendas de pelo de cabra, odres de couro, cântaro de barro no ombro
   e bebedouro de pedra. A Bíblia não diz, aqui, o nome do servo. O poço fica fora da cidade de Naor, na região de Harã. */
Jogos.registrar('isaque-rebeca', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const CINTO = (c) => '<path d="M-3 -21 L-4 -9 M1 -22 L2 -10" stroke="' + c + '" stroke-width="2.6" stroke-linecap="round"/>';
  const ABRAAO = (s, a, f) => R.veste(D.P(0, 0, { c: '#8a5a3a', b: '#e0c48a', d: '#e6e6e6', u: '#f1e6cf', h: 3, k: 1, a: a || 'baixo', s: s || 1, f }), R.LISTRAS + R.barra('#5a3420', '#f2cf5b') + CINTO('#e0c48a'));
  const SERVO = (s, a, f) => R.veste(D.P(0, 0, { c: '#5a7a6a', b: '#c9a46a', d: '#bdb6aa', h: 3, k: 2, u: '#e9dcc0', a: a || 'baixo', s: s || 1, f }), R.barra('#36503f', '#e8d3a0') + CINTO('#c9a46a'));
  const O_REB = { c: '#b5485a', b: '#f0d9a4', m: 1, v: '#f2e6cc', k: 1, h: 0 };
  const REBECA = (s, a, f) => R.veste(D.P(0, 0, Object.assign({}, O_REB, { a: a || 'baixo', s: s || 1, f })), R.barra('#6f2434', '#f2cf5b') + CINTO('#f0d9a4'));
  const ISAQUE = (s, a, f) => R.veste(D.P(0, 0, { c: '#4a78a0', b: '#e0c48a', d: true, h: 0, k: 1, a: a || 'baixo', s: s || 1, f }), R.LISTRAS + R.barra('#2c4f70', '#f2cf5b') + CINTO('#e0c48a'));
  const LABAO = (s, a, f) => R.veste(D.P(0, 0, { c: '#7a5a8a', b: '#d9b13b', d: true, h: 1, k: 1, a: a || 'baixo', s: s || 1, f }), R.LISTRAS + R.barra('#4c3458', '#f2cf5b') + CINTO('#d9b13b'));
  const MAE = (s, a, f) => R.veste(D.P(0, 0, { c: '#7a6a4a', b: '#c9a46a', m: 1, v: '#d9c7a8', k: 1, h: 3, a: a || 'baixo', s: s || 1, f }), R.barra('#4c402a', '#eadbb0'));
  const JARRO = (x, y, s, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + s + ')"><path d="M-10 0 Q-20 -14 -12 -26 Q-6 -31 -6 -38 H6 Q6 -31 12 -26 Q20 -14 10 0Z" fill="#c27c4a" ' + K + '/><path d="M6 -34 Q18 -34 13 -22" fill="none" stroke="#22303c" stroke-width="3"/><path d="M-14 -18 Q0 -13 14 -18 M-13 -22 Q0 -17 13 -22" stroke="#8a5230" stroke-width="1.8" fill="none"/><path d="M-11 -10 Q-13 -17 -9 -23" stroke="#fff" stroke-width="2" opacity=".3" fill="none"/><ellipse cy="-38" rx="6.4" ry="2.6" fill="#4a2f1c" ' + K + ' stroke-width="1.8"/></g>';
  /* Rebeca com o cântaro apoiado no ombro e uma das mãos segurando a base (24:15) */
  const COMJARRO = (s, f) => R.veste(R.semBraco(D.P(0, 0, Object.assign({}, O_REB, { s, f }))), R.barra('#6f2434', '#f2cf5b') + CINTO('#f0d9a4') + JARRO(19, -35, .6, 6) + R.braco('M6 -33 L17 -25 L22 -35', '#b5485a', '#d99a6c'));
  /* tenda grande de pelo de cabra, com a entrada aberta */
  const TENDA = (x, y, s) => E.tenda(x, y, s * 1.65);
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + D.nuvem(200, 32, .8) + D.morros(118, '#d8cf98', '#bdb878') + '<rect y="146" width="320" height="54" fill="#d2ba82"/><path d="M0 146 H320" stroke="#a8925c" stroke-width="2"/><path d="M14 176 q9 -3 18 0 M120 160 q8 -3 16 0 M206 184 q9 -3 18 0 M284 166 q8 -3 16 0" stroke="#b39a62" stroke-width="2" fill="none"/>';
  /* o poço fora da cidade murada de tijolo de barro */
  const POCO = (ceu) => D.ceu(ceu || 'gold') + D.sol(52, 46, 18) + D.morros(110, '#e0c58c', '#cfae72') + E.casa(204, 116, 28, 26, '#e0c590') + E.casa(230, 116, 28, 36, '#ead3a2') + E.casa(256, 116, 24, 24, '#d3b47c') + E.casa(282, 116, 32, 32, '#e6cd9c') + R.muro(194, 126, 130, 20, '#d3b67c', true) + D.chao(130, '#dcbd80') + D.palmeira(18, 142, .9);
  /* poço de pedras brutas, com a água lá no fundo da borda */
  const FONTE = (x, y, s) => { let p = ''; for (let l = 0; l < 2; l++) for (let i = 0; i < 5 + l; i++) { const a = -28 + i * 14 - l * 7 + 0, c = 8 * (1 - (a / 36) * (a / 36)); p += '<path d="M' + (a - 6) + ' ' + (c - 1 - l * 9) + ' v-5 q6 -3.500 12.500 0 v5 q-6 3.500 -12.500 0Z" fill="' + ['#b8ad98', '#a59a84', '#c5bba6'][(i + l) % 3] + '" ' + F + '/>'; }
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><ellipse cy="4" rx="42" ry="8" opacity=".16"/><path d="M-36 -20 V-3 Q0 13 36 -3 V-20Z" fill="#8f846f" ' + K + '/>' + p + '<ellipse cy="-20" rx="36" ry="10" fill="#c5bba6" ' + K + '/><ellipse cy="-20" rx="26" ry="6.500" fill="#3f86b4" ' + F + '/><g class="jg-onda"><path d="M-12 -21 q5 -2.4 10 0 M4 -18 q4 -2 8 0" stroke="#dff1fa" stroke-width="1.6" fill="none"/></g></g>'; };
  /* bebedouro cavado na pedra */
  const COCHO = (x, y, w, agua) => '<path d="M' + (x - w) + ' ' + (y - 17) + ' Q' + x + ' ' + (y - 19) + ' ' + (x + w) + ' ' + (y - 17) + ' L' + (x + w - 7) + ' ' + y + ' H' + (x - w + 7) + 'Z" fill="#aba08c" ' + K + '/><path d="M' + (x - w + 5) + ' ' + (y - 16) + ' H' + (x + w - 5) + ' V' + (y - 12) + ' H' + (x - w + 6) + 'Z" fill="' + (agua ? '#4f97c8' : '#5d564c') + '"/><path d="M' + (x - w * .7) + ' ' + (y - 7) + ' l7 3 M' + (x - w * .25) + ' ' + (y - 8) + ' l8 2 M' + (x + w * .2) + ' ' + (y - 6) + ' l7 -2 M' + (x + w * .62) + ' ' + (y - 8) + ' l8 3" stroke="#7a705e" stroke-width="1.6"/>' + (agua ? '<g class="jg-onda"><path d="M' + (x - w + 14) + ' ' + (y - 14) + ' h12 M' + x + ' ' + (y - 14) + ' h12" stroke="#dff1fa" stroke-width="1.8"/></g>' : '');
  const CAMELO = (s, f, pano) => E.camelo(0, 0, s * .72, f, pano || '#a8432f');
  const PANOS = ['#a8432f', '#3a7a8a', '#7a5a8a', '#b5903a', '#5a7a4a', '#8a4a6a'];
  /* cargas: desenho em (0,0), apoiado embaixo */
  const CARGA = [
    ['Odres de água', '<path d="M-14 0 Q-20 -14 -9 -22 L-6 -28 H2 L4 -22 Q16 -16 12 0Z" fill="#8a5a32" ' + K + '/><path d="M-6 -23 H4" stroke="#e0c48a" stroke-width="2.4"/><path d="M-9 -8 q3 -8 9 -9" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/>'],
    ['Pão e tâmaras', D.cesto(0, 0, .95, true)],
    ['Roupas de presente', '<path d="M-17 0 V-8 H17 V0Z" fill="#7a3a8a" ' + K + '/><path d="M-16 -8 V-16 H16 V-8Z" fill="#e8b23a" ' + K + '/><path d="M-15 -16 V-23 H15 V-16Z" fill="#3a7a8a" ' + K + '/><path d="M-4 -23 V0 M4 -23 V0" stroke="#fff4d8" stroke-width="2"/>'],
    ['Joias de ouro e de prata', '<path d="M-18 0 V-15 H18 V0Z" fill="#8a5a32" ' + K + '/><path d="M-18 -15 Q-16 -27 0 -27 Q16 -27 18 -15Z" fill="#6b4424" ' + K + '/><path d="M-13 -15 q4 -7 9 -1 q5 -8 9 0 q4 -6 8 1Z" fill="#ffd54a" ' + K + ' stroke-width="1.6"/><circle cx="-6" cy="-7" r="4" fill="none" stroke="#ffd54a" stroke-width="2.4"/><circle cx="7" cy="-7" r="4" fill="none" stroke="#dfe6ea" stroke-width="2.4"/>']];
  /* a casa de Betuel: tijolo de barro, teto de troncos e esteira, lamparina no nicho, potes e tapete */
  const SALA = '<rect width="320" height="200" fill="#dcc197"/><path d="M18 60 h16 M70 44 h16 M120 70 h16 M176 48 h16 M214 84 h16 M296 100 h14 M30 112 h16 M104 108 h16 M190 116 h16" stroke="#b8976a" stroke-width="2"/><path d="M0 0 H320 V22 H0Z" fill="#8a6640" ' + K + '/><path d="M0 7 H320 M0 14 H320" stroke="#6b4a2c" stroke-width="1.6"/>' + [22, 76, 130, 184, 238, 292].map((x) => '<circle cx="' + x + '" cy="25" r="7" fill="#a87c4c" ' + F + '/><circle cx="' + x + '" cy="25" r="3" fill="none" stroke="#6b4a2c" stroke-width="1.3"/>').join('') +
    '<path d="M22 92 V62 Q38 48 54 62 V92Z" fill="#f7c48a" ' + K + '/><path d="M33 54 V92 M44 54 V92 M22 76 H54" stroke="#7a5a38" stroke-width="2.6"/><path d="M256 84 V60 Q274 44 292 60 V84Z" fill="#a8845a" ' + K + '/>' + R.lampada(272, 79, 1) +
    '<rect y="150" width="320" height="50" fill="#a9875a"/><path d="M0 150 H320" ' + K + '/><path d="M84 160 H236 L252 188 H68Z" fill="#a8432f" ' + K + '/><path d="M91 165 H229 M74 181 H246" stroke="#f4c66a" stroke-width="2.6"/><path d="M96 173 l7 -4 7 4 -7 4Z M124 173 l7 -4 7 4 -7 4Z M182 173 l7 -4 7 4 -7 4Z M210 173 l7 -4 7 4 -7 4Z" fill="#f4c66a"/>' + E.jarro(16, 158, 1) + E.jarro(306, 156, .9, '#b5673a');
  const BRACELETE = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="6" fill="none" stroke="#22303c" stroke-width="5"/><circle cx="' + x + '" cy="' + y + '" r="6" fill="none" stroke="#ffd54a" stroke-width="2.6"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMPO('day') + R.carvalho(280, 150, 1.05) + TENDA(196, 152, 1.05) + D.ovelha(286, 188, 1, true) + g(74, 194, ABRAAO(1.6, 'aponta')) + g(140, 194, SERVO(1.5, 'segura', true)),
        titulo: T('Um pedido muito importante'), fala: T('Abraão já era bem velho, e o seu filho Isaque ainda não tinha se casado. Abraão chamou o servo em quem mais confiava e pediu: "Vá até a minha terra, onde vive a minha família, e procure uma esposa para Isaque. Deus enviará o seu anjo à sua frente."'), ref: 'Gênesis 24:1-7', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const cx = (i) => 22 + i * 44;
      await Painel.tocar(el, { sub: T('Uma longa viagem'), ref: 'Gênesis 24:10', titulo: T('Prepare os camelos'), total: 4,
        texto: T('O servo levou dez camelos. A viagem era de centenas de quilômetros, de Canaã até perto de Harã. Toque em cada carga para pôr na caravana.'),
        fim: { titulo: T('Pé na estrada!'), texto: T('Água, comida e presentes para a família da noiva: tudo pronto. Foram muitos dias de caminho.') },
        desenho: (n, feitos) => ({
          fundo: CAMPO(n >= 4 ? 'gold' : 'day') + (n >= 4 ? g(40, 166, R.anda(CAMELO(1.2, false, PANOS[2]), 1)) + g(118, 172, R.anda(CAMELO(1.3, false, PANOS[1]), 3)) : TENDA(66, 140, .72)) + g(n >= 4 ? 214 : 232, 190, (n >= 4 ? (s) => R.anda(s, 0) : (s) => s)(CAMELO(2.05, false, PANOS[0]) +
            feitos.map((i) => g([-24, -5, 14, -4][i], [-44, -70, -44, -34][i], '<g transform="scale(.74)">' + CARGA[i][1] + '</g>')).join(''))) + g(n >= 4 ? 299 : 190, 193, n >= 4 ? R.anda(SERVO(1.3, 'cajado'), 2) : SERVO(1.25, 'segura', true)),
          alvos: CARGA.map((x, i) => ({ i, nome: T(x[0]), area: [cx(i) - 22, 152, 44, 46], svg: g(cx(i), 192, '<ellipse cy="1" rx="17" ry="3.4" opacity=".18"/><g transform="scale(.9)">' + x[1] + '</g>') })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: POCO() + FONTE(222, 180, 1.2) + g(60, 170, CAMELO(1.4, false, PANOS[1])) + g(30, 192, CAMELO(1.6, false, PANOS[0])) + E.ajoelhado(138, 194, 1.6, '#5a7a6a', SERVO(1, 'ora')),
        sub: T('Junto ao poço'), titulo: T('Monte a oração do servo'), texto: T('Era de tarde, a hora em que as moças vinham buscar água. O servo não sabia quem escolher. Então ele orou. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Senhor, ajuda-me hoje.'), T('Vou pedir água a uma moça.'), T('Se ela der água também aos camelos, é ela!')] : [T('Senhor, ajuda-me hoje.'), T('Estou aqui, junto ao poço.'), T('Vou pedir água a uma moça.'), T('Se ela der água também aos camelos,'), T('saberei que é a esposa para Isaque.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: POCO() + FONTE(166, 172, 1) + g(240, 194, COMJARRO(1.6, true)) + g(92, 194, SERVO(1.55, 'abertos')) + g(18, 184, CAMELO(1.25, false, PANOS[0])),
        sub: T('Antes do amém'), pergunta: T('Ele ainda estava orando quando chegou Rebeca, com o cântaro no ombro. O servo pediu um pouco de água. O que ela respondeu?'),
        opcoes: [T('"Beba, e vou dar água também aos seus camelos"'), T('"Agora não, estou com pressa"'), T('"Só se você me pagar"')], certa: 0, ref: 'Gênesis 24:15-19',
        explica: T('Era exatamente o sinal que ele tinha pedido a Deus! E Rebeca nem sabia da oração: ela foi bondosa porque era o seu jeito de ser.') });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv], kx = (i) => 34 + i * (NC > 4 ? 50 : NC > 3 ? 62 : 82), ks = NC > 4 ? .92 : NC > 3 ? 1.1 : 1.3;
      await Painel.tocar(el, { sub: T('Um coração generoso'), ref: 'Gênesis 24:20', titulo: T('Dê água aos camelos'), total: NC,
        texto: T('Rebeca correu várias vezes até o poço para encher o bebedouro. Um camelo com sede bebe dezenas de litros! Toque em cada camelo para dar água.'),
        fim: { titulo: T('Todos beberam!'), texto: T('Eram dez camelos. Foi muito trabalho para ajudar um desconhecido, e Rebeca fez tudo com alegria. O servo olhava em silêncio.') },
        desenho: (n, feitos) => ({
          fundo: POCO() + FONTE(286, 156, .75) + COCHO(144, 196, 136, n > 0) + feitos.map((i) => g(kx(i), 176, CAMELO(ks, false, PANOS[i])) + g(kx(i) + 27 * ks, 176 - 60 * ks, D.an('an-pulsa', '<path d="M0 6 Q-9 -2 -5 -7 Q-2 -9 0 -5 Q2 -9 5 -7 Q9 -2 0 6Z" fill="#e8503a" ' + K + ' stroke-width="1.6"/>'))).join('') + g(302, 196, COMJARRO(1.25, true)),
          frente: COCHO(144, 196, 136, n > 0),
          alvos: Array.from({ length: NC }, (_, i) => ({ i, nome: T('Camelo {n}', { n: i + 1 }), area: [kx(i) - 26 * ks, 176 - 48 * ks, 62 * ks, 50 * ks], svg: '<g opacity=".8">' + g(kx(i), 176, CAMELO(ks, false, PANOS[i])) + '</g>' + g(kx(i) + 27 * ks, 172 - 58 * ks, '<path d="M0 -9 Q-7 0 -7 4 A7 7 0 0 0 7 4 Q7 0 0 -9Z" fill="#6fb7e0" ' + K + ' stroke-width="1.8"/>') })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: POCO('sunset') + FONTE(170, 168, .9) + g(236, 194, REBECA(1.6, 'segura', true)) + JARRO(286, 194, 1.05) + BRACELETE(222, 156) + BRACELETE(250, 156) + E.ajoelhado(108, 194, 1.6, '#5a7a6a', SERVO(1, 'ora')) + g(18, 182, CAMELO(1.25, false, PANOS[1])),
        sub: T('Que alegria!'), pergunta: T('O servo deu a Rebeca pulseiras de ouro e perguntou quem era a família dela. Era a família de Abraão! O que ele fez na mesma hora?'),
        opcoes: [T('Inclinou-se e agradeceu a Deus'), T('Foi embora sem dizer nada'), T('Disse que tinha achado tudo sozinho')], certa: 0, ref: 'Gênesis 24:26-27',
        explica: T('Ele tinha orado para pedir e orou também para agradecer. Quando Deus responde, é bom lembrar de dizer obrigado.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA + g(154, 192, REBECA(1.62, 'abertos')) + g(62, 194, MAE(1.5, 'segura')) + g(232, 194, LABAO(1.55, 'aponta', true)) + g(290, 196, SERVO(1.45, 'baixo', true)),
        sub: T('A escolha de Rebeca'), pergunta: T('O servo contou tudo à família, e eles viram que aquilo vinha de Deus. Então chamaram Rebeca e perguntaram: "Você quer ir com este homem?" O que ela disse?'),
        opcoes: [T('"Sim, eu vou"'), T('"Nunca vou sair daqui"'), T('"Mandem outra pessoa"')], certa: 0, ref: 'Gênesis 24:57-58',
        explica: T('A família quis ouvir a resposta dela. Rebeca foi corajosa: deixou a sua terra, como Abraão tinha feito, confiando em Deus.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CAMPO('sunset') + D.sol(54, 106, 20) + D.morros(132, '#d9b070', '#bfa660') + '<rect y="152" width="320" height="48" fill="#cfb070"/>' + D.arbusto(22, 160, .8, '#8a9a4a') + g(74, 194, ISAQUE(1.6, 'abertos')) + g(262, 193, CAMELO(1.9, true, PANOS[0])) + g(166, 194, REBECA(1.55, 'segura', true)) + R.cevada(204, 20),
        titulo: T('O encontro no campo'), fala: T('Ao cair da tarde, Isaque orava no campo. Ele levantou os olhos e viu os camelos chegando. Rebeca desceu do camelo e cobriu o rosto com o véu, como era costume. O servo contou tudo, e os dois se casaram. Isaque amou Rebeca e foi consolado da saudade de Sara, sua mãe.'), ref: 'Gênesis 24:62-67' });
      if (!c.vivo()) return;
      const pares = [
        [T('O servo orou antes de escolher'), T('Posso pedir a direção de Deus'), T('Ele contou a Deus o que precisava, com palavras simples.'), 'Gênesis 24:12'],
        [T('Rebeca deu água aos camelos'), T('Posso ajudar mais do que pediram'), T('A bondade apareceu nas coisas pequenas, e Deus estava vendo.'), 'Gênesis 24:19'],
        [T('O servo agradeceu a Deus'), T('Posso dizer obrigado quando Deus responde'), T('Ele agradeceu ali mesmo, junto ao poço.'), 'Gênesis 24:27'],
        [T('Isaque estava com saudade da mãe'), T('Deus consola quem está triste'), T('O amor de Rebeca ajudou Isaque a sorrir de novo.'), 'Gênesis 24:67']];
      erros += await Painel.ligar(el, { arte: CAMPO('dawn') + TENDA(236, 150, .95) + g(56, 194, SERVO(1.5, 'ora')) + g(122, 194, COMJARRO(1.5)) + D.ovelha(196, 188, 1) + D.ovelha(284, 192, 1.1, true),
        sub: T('Para guardar no coração'), titulo: T('Ligue a história à nossa vida'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('rebeca'); Progresso.lugar('Harã'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CAMPO('gold') + D.raios(160, 80, '#fff', .3) + TENDA(240, 150, 1.05) + R.carvalho(36, 152, .95) + g(100, 194, ISAQUE(1.7, 'abertos')) + g(178, 194, REBECA(1.65, 'cima')) + D.ovelha(264, 192, 1.2, true),
        titulo: T('Deus guia no caminho'), texto: T('Deus cuidou de cada detalhe: da oração do servo, da bondade de Rebeca e da saudade de Isaque. Ele também cuida das suas escolhas. Fale com ele antes de decidir.'),
        verso: T('Bendito seja o Senhor, que me guiou no caminho.'), ref: 'Gênesis 24:27', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
