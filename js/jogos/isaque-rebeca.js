/* Isaque e Rebeca (Gênesis 24). Aventura em etapas:
   1. O pedido de Abraão (24:1-9). 2. Preparar os camelos (24:10, 53), com Painel.tocar.
   3. A oração junto ao poço (24:12-14), com Painel.montar. 4. O sinal (24:15-19).
   5. Água para os camelos (24:20), com Painel.tocar. 6. O servo adora a Deus (24:26-27).
   7. "Você quer ir?" (24:57-58). 8. O encontro no campo (24:62-67). 9. O que aprendemos, com Painel.ligar.
   Época: uns 2000 anos antes de Cristo. Tendas de pelo de cabra, odres de couro, cântaro de barro no ombro
   e bebedouro de pedra. A Bíblia não diz, aqui, o nome do servo. O poço fica fora da cidade de Naor, na região de Harã. */
Jogos.registrar('isaque-rebeca', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const ABRAAO = (s, a, f) => D.P(0, 0, { c: '#8a5a3a', b: '#e0c48a', d: '#e6e6e6', h: 3, k: 1, a: a || 'baixo', s: s || 1, f });
  const SERVO = (s, a, f) => D.P(0, 0, { c: '#5a7a6a', b: '#c9a46a', d: '#bdb6aa', h: 3, k: 2, u: '#e9dcc0', a: a || 'baixo', s: s || 1, f });
  const REBECA = (s, a, f) => D.P(0, 0, { c: '#b5485a', b: '#f0d9a4', m: 1, v: '#f2e6cc', k: 1, h: 0, a: a || 'baixo', s: s || 1, f });
  const ISAQUE = (s, a, f) => D.P(0, 0, { c: '#4a78a0', b: '#e0c48a', d: true, h: 0, k: 1, a: a || 'baixo', s: s || 1, f });
  const LABAO = (s, a, f) => D.P(0, 0, { c: '#7a5a8a', b: '#d9b13b', d: true, h: 1, k: 1, a: a || 'baixo', s: s || 1, f });
  const MAE = (s, a, f) => D.P(0, 0, { c: '#7a6a4a', b: '#c9a46a', m: 1, v: '#d9c7a8', k: 1, h: 3, a: a || 'baixo', s: s || 1, f });
  const JARRO = (x, y, s, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + s + ')"><path d="M-10 0 Q-20 -14 -12 -26 Q-6 -31 -6 -38 H6 Q6 -31 12 -26 Q20 -14 10 0Z" fill="#c27c4a" ' + K + '/><path d="M6 -30 Q18 -34 13 -20" fill="none" stroke="#22303c" stroke-width="3"/><path d="M-14 -18 Q0 -13 14 -18" stroke="#8a5230" stroke-width="2" fill="none"/><ellipse cy="-38" rx="6.4" ry="2.6" fill="#4a2f1c" ' + K + ' stroke-width="1.8"/></g>';
  /* Rebeca com o cântaro no ombro */
  const COMJARRO = (s, f) => REBECA(s, 'cima', f) + '<g transform="scale(' + (f ? -s : s) + ' ' + s + ')">' + JARRO(17, -50, .62, 14) + '</g>';
  /* tenda grande de pelo de cabra, com a entrada aberta */
  const TENDA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-74 0 L-62 -44 Q-30 -46 -22 -66 Q8 -50 30 -64 Q42 -46 64 -44 L76 0Z" fill="#5a4636" ' + K + '/><path d="M-66 -30 Q0 -44 68 -30 M-70 -14 L-30 -20 M34 -20 L72 -14" stroke="#7d6550" stroke-width="3" fill="none"/><path d="M-26 0 L-14 -42 Q2 -46 16 -42 L28 0Z" fill="#2f241c" ' + K + '/><path d="M-26 0 L-14 -42 L-4 -44 Q-10 -18 -20 0Z" fill="#a8704a" ' + K + '/><path d="M-62 -44 L-92 0 M64 -44 L94 0" stroke="#22303c" stroke-width="1.8"/></g>';
  const CARVALHO = (x, y, s) => D.arvore(x, y, s);
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + D.nuvem(200, 32, .8) + D.morros(118, '#d8cf98', '#bdb878') + '<rect y="146" width="320" height="54" fill="#d2ba82"/><path d="M0 146 H320" stroke="#a8925c" stroke-width="2"/>';
  /* o poço fora da cidade: degraus até a fonte e bebedouro de pedra */
  const POCO = (ceu) => D.ceu(ceu || 'gold') + D.sol(52, 46, 18) + D.morros(110, '#e0c58c', '#cfae72') + D.casa(206, 116, 26, 24, '#ead3a2') + D.casa(228, 116, 24, 32, '#f1dcae') + D.casa(272, 116, 26, 28, '#e3c894') + D.muralha(196, 122, 122, 16, '#cda86c') + D.chao(130, '#dcbd80') + D.palmeira(18, 142, .9);
  const FONTE = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-34 0 V-24 H34 V0Z" fill="#a39a8a" ' + K + '/><path d="M-34 -12 H34 M-18 -24 V-12 M4 -24 V-12 M20 -24 V-12 M-26 -12 V0 M-6 -12 V0 M14 -12 V0" stroke="#7a7264" stroke-width="1.6"/><ellipse cy="-24" rx="34" ry="9" fill="#bdb4a4" ' + K + '/><ellipse cy="-24" rx="25" ry="6" fill="#3f86b4" ' + K + ' stroke-width="1.8"/><path d="M-12 -25 q5 -2.4 10 0 M4 -22 q4 -2 8 0" stroke="#dff1fa" stroke-width="1.6" fill="none"/></g>';
  const COCHO = (x, y, w, agua) => '<path d="M' + (x - w) + ' ' + (y - 17) + ' H' + (x + w) + ' L' + (x + w - 7) + ' ' + y + ' H' + (x - w + 7) + 'Z" fill="#a39a8a" ' + K + '/><path d="M' + (x - w + 5) + ' ' + (y - 17) + ' H' + (x + w - 5) + ' V' + (y - 13) + ' H' + (x - w + 6) + 'Z" fill="' + (agua ? '#4f97c8' : '#5d564c') + '"/>' + (agua ? '<path d="M' + (x - w + 14) + ' ' + (y - 15) + ' h12 M' + x + ' ' + (y - 15) + ' h12" stroke="#dff1fa" stroke-width="1.8"/>' : '');
  /* camelo com sela e pano (o do desenho base, maior e com arreio) */
  const CAMELO = (s, f, pano) => '<g transform="scale(' + (f ? -1 : 1) + ' 1)">' + D.camelo(0, 0, s) + '<g transform="scale(' + s + ')"><path d="M-15 -31 Q-4 -40 9 -33 L10 -19 Q-3 -15 -16 -19Z" fill="' + (pano || '#a8432f') + '" ' + K + ' stroke-width="1.8"/><path d="M-15 -23 Q-3 -19 10 -23" stroke="#f4c66a" stroke-width="1.8" fill="none"/><path d="M27 -44 Q30 -40 34 -39" stroke="#a8322a" stroke-width="1.6" fill="none"/></g></g>';
  const PANOS = ['#a8432f', '#3a7a8a', '#7a5a8a', '#b5903a', '#5a7a4a', '#8a4a6a'];
  /* cargas: desenho em (0,0), apoiado embaixo */
  const CARGA = [
    ['Odres de água', '<path d="M-14 0 Q-20 -14 -9 -22 L-6 -28 H2 L4 -22 Q16 -16 12 0Z" fill="#8a5a32" ' + K + '/><path d="M-6 -23 H4" stroke="#e0c48a" stroke-width="2.4"/><path d="M-9 -8 q3 -8 9 -9" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/>'],
    ['Pão e tâmaras', D.cesto(0, 0, .95, true)],
    ['Roupas de presente', '<path d="M-17 0 V-8 H17 V0Z" fill="#7a3a8a" ' + K + '/><path d="M-16 -8 V-16 H16 V-8Z" fill="#e8b23a" ' + K + '/><path d="M-15 -16 V-23 H15 V-16Z" fill="#3a7a8a" ' + K + '/><path d="M-4 -23 V0 M4 -23 V0" stroke="#fff4d8" stroke-width="2"/>'],
    ['Joias de ouro e de prata', '<path d="M-18 0 V-15 H18 V0Z" fill="#8a5a32" ' + K + '/><path d="M-18 -15 Q-16 -27 0 -27 Q16 -27 18 -15Z" fill="#6b4424" ' + K + '/><path d="M-13 -15 q4 -7 9 -1 q5 -8 9 0 q4 -6 8 1Z" fill="#ffd54a" ' + K + ' stroke-width="1.6"/><circle cx="-6" cy="-7" r="4" fill="none" stroke="#ffd54a" stroke-width="2.4"/><circle cx="7" cy="-7" r="4" fill="none" stroke="#dfe6ea" stroke-width="2.4"/>']];
  const SALA = '<rect width="320" height="200" fill="#dcc197"/><path d="M0 16 H320" stroke="#7a5a38" stroke-width="9"/>' + [30, 90, 150, 210, 270].map((x) => '<circle cx="' + x + '" cy="16" r="6" fill="#8a6640" ' + K + ' stroke-width="1.8"/>').join('') + '<rect y="150" width="320" height="50" fill="#a9875a"/><path d="M0 150 H320" ' + K + '/><rect x="26" y="50" width="34" height="28" fill="#f7b98a" ' + K + '/><path d="M43 50 V78" stroke="#7a5a38" stroke-width="3"/><path d="M84 160 H236 L250 182 H70Z" fill="#a8432f" ' + K + '/><path d="M90 166 H230 M78 176 H242" stroke="#f4c66a" stroke-width="2.4"/><rect x="236" y="58" width="50" height="6" fill="#7a5a38" ' + K + ' stroke-width="1.8"/><path d="M252 58 q-3 -10 9 -10 q10 0 15 4 q-1 6 -7 6z" fill="#b5673a" ' + K + ' stroke-width="1.8"/><path d="M277 50 q-4 -7 0 -12 q5 6 0 12z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.2"/>';
  const BRACELETE = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="6" fill="none" stroke="#22303c" stroke-width="5"/><circle cx="' + x + '" cy="' + y + '" r="6" fill="none" stroke="#ffd54a" stroke-width="2.6"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMPO('day') + CARVALHO(286, 148, 1.5) + TENDA(196, 152, 1.05) + g(74, 194, ABRAAO(1.6, 'aponta')) + g(136, 194, SERVO(1.5, 'segura', true)),
        titulo: T('Um pedido muito importante'), fala: T('Abraão já era bem velho, e o seu filho Isaque ainda não tinha se casado. Abraão chamou o servo em quem mais confiava e pediu: "Vá até a minha terra, onde vive a minha família, e procure uma esposa para Isaque. Deus enviará o seu anjo à sua frente."'), ref: 'Gênesis 24:1-7', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const cx = (i) => 24 + i * 36;
      await Painel.tocar(el, { sub: T('Uma longa viagem'), ref: 'Gênesis 24:10', titulo: T('Prepare os camelos'), total: 4,
        texto: T('O servo levou dez camelos. A viagem era de centenas de quilômetros, de Canaã até perto de Harã. Toque em cada carga para pôr na caravana.'),
        fim: { titulo: T('Pé na estrada!'), texto: T('Água, comida e presentes para a família da noiva: tudo pronto. Foram muitos dias de caminho.') },
        desenho: (n, feitos) => ({
          fundo: CAMPO(n >= 4 ? 'gold' : 'day') + (n >= 4 ? g(56, 168, CAMELO(1.15, false, PANOS[2])) + g(140, 172, CAMELO(1.25, false, PANOS[1])) : TENDA(66, 140, .72)) + g(232, 190, CAMELO(2.05, false, PANOS[0])) + g(n >= 4 ? 300 : 170, 192, SERVO(1.2, n >= 4 ? 'aponta' : 'segura', n < 4)) +
            feitos.map((i) => g([206, 226, 246, 226][i], [140, 126, 140, 146][i], '<g transform="scale(.74)">' + CARGA[i][1] + '</g>')).join(''),
          alvos: CARGA.map((x, i) => ({ i, nome: T(x[0]), area: [cx(i) - 18, 152, 36, 46], svg: g(cx(i), 192, '<ellipse cy="1" rx="17" ry="3.4" opacity=".18"/><g transform="scale(.9)">' + x[1] + '</g>') })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: POCO() + FONTE(214, 178, 1.15) + g(60, 172, CAMELO(1.4, false, PANOS[1])) + g(30, 192, CAMELO(1.6, false, PANOS[0])) + g(128, 194, SERVO(1.6, 'ora')),
        sub: T('Junto ao poço'), titulo: T('Monte a oração do servo'), texto: T('Era de tarde, a hora em que as moças vinham buscar água. O servo não sabia quem escolher. Então ele orou. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Senhor, ajuda-me hoje.'), T('Vou pedir água a uma moça.'), T('Se ela der água também aos camelos, é ela!')] : [T('Senhor, ajuda-me hoje.'), T('Estou aqui, junto ao poço.'), T('Vou pedir água a uma moça.'), T('Se ela der água também aos camelos,'), T('saberei que é a esposa para Isaque.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: POCO() + FONTE(166, 172, 1) + g(238, 194, COMJARRO(1.6, true)) + g(92, 194, SERVO(1.55, 'aponta')) + g(24, 184, CAMELO(1.3, false, PANOS[0])),
        sub: T('Antes do amém'), pergunta: T('Ele ainda estava orando quando chegou Rebeca, com o cântaro no ombro. O servo pediu um pouco de água. O que ela respondeu?'),
        opcoes: [T('"Beba, e vou dar água também aos seus camelos"'), T('"Agora não, estou com pressa"'), T('"Só se você me pagar"')], certa: 0, ref: 'Gênesis 24:15-19',
        explica: T('Era exatamente o sinal que ele tinha pedido a Deus! E Rebeca nem sabia da oração: ela foi bondosa porque era o seu jeito de ser.') });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv], kx = (i) => 34 + i * (NC > 4 ? 50 : NC > 3 ? 62 : 82), ks = NC > 4 ? .92 : NC > 3 ? 1.1 : 1.3;
      await Painel.tocar(el, { sub: T('Um coração generoso'), ref: 'Gênesis 24:20', titulo: T('Dê água aos camelos'), total: NC,
        texto: T('Rebeca correu várias vezes até o poço para encher o bebedouro. Um camelo com sede bebe dezenas de litros! Toque em cada camelo para dar água.'),
        fim: { titulo: T('Todos beberam!'), texto: T('Eram dez camelos. Foi muito trabalho para ajudar um desconhecido, e Rebeca fez tudo com alegria. O servo olhava em silêncio.') },
        desenho: (n, feitos) => ({
          fundo: POCO() + FONTE(284, 158, .8) + COCHO(144, 196, 136, n > 0) + feitos.map((i) => g(kx(i), 176, CAMELO(ks, false, PANOS[i])) + g(kx(i) + 27 * ks, 176 - 60 * ks, D.an('an-pulsa', '<path d="M0 6 Q-9 -2 -5 -7 Q-2 -9 0 -5 Q2 -9 5 -7 Q9 -2 0 6Z" fill="#e8503a" ' + K + ' stroke-width="1.6"/>'))).join('') + g(292, 196, COMJARRO(1.25, true)),
          frente: COCHO(144, 196, 136, n > 0),
          alvos: Array.from({ length: NC }, (_, i) => ({ i, nome: T('Camelo {n}', { n: i + 1 }), area: [kx(i) - 26 * ks, 176 - 48 * ks, 62 * ks, 50 * ks], svg: '<g opacity=".8">' + g(kx(i), 176, CAMELO(ks, false, PANOS[i])) + '</g>' + g(kx(i) + 27 * ks, 172 - 58 * ks, '<path d="M0 -9 Q-7 0 -7 4 A7 7 0 0 0 7 4 Q7 0 0 -9Z" fill="#6fb7e0" ' + K + ' stroke-width="1.8"/>') })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: POCO('sunset') + FONTE(166, 170, .9) + g(236, 194, REBECA(1.6, 'segura', true)) + JARRO(278, 194, 1.05) + BRACELETE(224, 154) + BRACELETE(247, 154) + g(96, 194, SERVO(1.6, 'ora')) + g(26, 184, CAMELO(1.3, false, PANOS[1])),
        sub: T('Que alegria!'), pergunta: T('O servo deu a Rebeca pulseiras de ouro e perguntou quem era a família dela. Era a família de Abraão! O que ele fez na mesma hora?'),
        opcoes: [T('Inclinou-se e agradeceu a Deus'), T('Foi embora sem dizer nada'), T('Disse que tinha achado tudo sozinho')], certa: 0, ref: 'Gênesis 24:26-27',
        explica: T('Ele tinha orado para pedir e orou também para agradecer. Quando Deus responde, é bom lembrar de dizer obrigado.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA + g(154, 192, REBECA(1.62, 'cima')) + g(66, 194, MAE(1.45, 'segura')) + g(240, 194, LABAO(1.5, 'aponta', true)) + g(292, 196, SERVO(1.35, 'baixo', true)),
        sub: T('A escolha de Rebeca'), pergunta: T('O servo contou tudo à família, e eles viram que aquilo vinha de Deus. Então chamaram Rebeca e perguntaram: "Você quer ir com este homem?" O que ela disse?'),
        opcoes: [T('"Sim, eu vou"'), T('"Nunca vou sair daqui"'), T('"Mandem outra pessoa"')], certa: 0, ref: 'Gênesis 24:57-58',
        explica: T('A família quis ouvir a resposta dela. Rebeca foi corajosa: deixou a sua terra, como Abraão tinha feito, confiando em Deus.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CAMPO('sunset') + D.sol(54, 106, 20) + D.morros(132, '#d9b070', '#bfa660') + '<rect y="152" width="320" height="48" fill="#cfb070"/>' + D.arbusto(22, 160, .8, '#8a9a4a') + g(74, 194, ISAQUE(1.6, 'abertos')) + g(176, 194, REBECA(1.55, 'segura', true)) + g(256, 192, CAMELO(1.75, true, PANOS[0])) + g(300, 176, CAMELO(1.1, true, PANOS[1])),
        titulo: T('O encontro no campo'), fala: T('Ao cair da tarde, Isaque orava no campo. Ele levantou os olhos e viu os camelos chegando. Rebeca desceu do camelo e cobriu o rosto com o véu, como era costume. O servo contou tudo, e os dois se casaram. Isaque amou Rebeca e foi consolado da saudade de Sara, sua mãe.'), ref: 'Gênesis 24:62-67' });
      if (!c.vivo()) return;
      const pares = [
        [T('O servo orou antes de escolher'), T('Posso pedir a direção de Deus'), T('Ele contou a Deus o que precisava, com palavras simples.'), 'Gênesis 24:12'],
        [T('Rebeca deu água aos camelos'), T('Posso ajudar mais do que pediram'), T('A bondade apareceu nas coisas pequenas, e Deus estava vendo.'), 'Gênesis 24:19'],
        [T('O servo agradeceu a Deus'), T('Posso dizer obrigado quando Deus responde'), T('Ele agradeceu ali mesmo, junto ao poço.'), 'Gênesis 24:27'],
        [T('Isaque estava com saudade da mãe'), T('Deus consola quem está triste'), T('O amor de Rebeca ajudou Isaque a sorrir de novo.'), 'Gênesis 24:67']];
      erros += await Painel.ligar(el, { arte: CAMPO('dawn') + TENDA(236, 150, .95) + g(60, 194, SERVO(1.4, 'ora')) + g(120, 194, COMJARRO(1.4)) + D.ovelha(188, 188, 1) + D.ovelha(284, 192, 1.1, true),
        sub: T('Para guardar no coração'), titulo: T('Ligue a história à nossa vida'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('rebeca'); Progresso.lugar('Harã'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CAMPO('gold') + D.raios(160, 80, '#fff', .3) + TENDA(236, 150, 1.05) + CARVALHO(34, 150, 1.3) + g(92, 194, ISAQUE(1.7, 'abertos')) + g(172, 194, REBECA(1.65, 'cima')) + D.ovelha(264, 192, 1.2, true),
        titulo: T('Deus guia no caminho'), texto: T('Deus cuidou de cada detalhe: da oração do servo, da bondade de Rebeca e da saudade de Isaque. Ele também cuida das suas escolhas. Fale com ele antes de decidir.'),
        verso: T('Bendito seja o Senhor, que me guiou no caminho.'), ref: 'Gênesis 24:27', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
