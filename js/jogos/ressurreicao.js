/* A cruz e a ressurreição (Mateus 21–28, Lucas 22–24, João 13–20). Aventura em etapas:
   1. A entrada em Jerusalém: Jesus vem montado num jumentinho; o povo estende as capas e os ramos no caminho e grita
      "Hosana!" (toques próprios em SVG `.rs-palco`) (Mateus 21:6-9).
   2. A última ceia: ligar o pão, o cálice, a bacia e o cordeiro ao que querem dizer (Painel.ligar) (Lucas 22:19-20; João 13:14-15).
   3. O Getsêmani: Jesus ora, os discípulos dormem; Jesus é preso, e Pedro o nega três vezes (Mateus 26:36-46; Lucas 22:54-62).
   4. A cruz, contada com respeito (cruzes vazias no monte e o céu escuro): "Pai, perdoa-lhes" (Painel.montar), "Está consumado",
      o túmulo novo e a pedra (Lucas 23:33-46; João 19:30; Mateus 27:59-60).
   5. O domingo: as mulheres encontram a pedra removida e o túmulo vazio; o anjo anuncia "Ele ressuscitou"; Jesus chama
      Maria Madalena pelo nome (Lucas 24:1-3; Mateus 28:5-6; João 20:11-18).
   Fim: um convite simples a crer em Jesus (João 3:16).
   Época: Jerusalém, na semana da Páscoa, no governo de Pôncio Pilatos. */
Jogos.registrar('ressurreicao', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { s: s || 1.2, a: a || 'baixo', f });
  const PEDRO = (s, a, f) => R.pedro(s || 1.1, a, f);
  /* Maria Madalena */
  const MARIA = (s, a, f) => R.veste(D.P(0, 0, { c: '#9fc7e0', b: '#a8486a', m: 1, k: 2, h: 1, v: '#efe3c8', a: a || 'baixo', s: s || 1.1, f }), R.barra('#4f7d9c', '#fff6dc'));
  const ANJO = (s, a, f) => R.anjo(s || 1.1, a || 'abertos', f);
  const CORES = ['#9a8a70', '#b5562a', '#6b8a5a', '#8a6a9a', '#a08050', '#3a6aa0', '#c9774a'];
  const PESSOA = (i, s, a, f) => R.galileu(i, s || 1, a, f);
  const MONTADO = (x, y, s) => R.montado(x, y, s || 1, '#fbfbf5', D.J(0, 0, { a: 'segura' }));
  /* folha de palmeira cortada (João 12:13) */
  const RAMO = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')"><path d="M-20 0 Q0 -5 21 0" stroke="#22303c" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    [-14, -8, -2, 4, 10, 16].map((p) => '<path d="M' + p + ' -2 q5 -7 10 -7 q-3 6 -10 7Z M' + p + ' -1 q5 6 10 6 q-3 -6 -10 -6Z" fill="#5aa64b" stroke="#2f5f2c" stroke-width="1"/>').join('') + '<path d="M-20 0 Q0 -5 21 0" stroke="#8fc46c" stroke-width="1.800" fill="none" stroke-linecap="round"/></g>';
  /* capa estendida no chão, com dobras e barra */
  const CAPA = (x, y, c) => g(x, y, '<path d="M-22 3 Q-18 -6 -6 -6 Q6 -8 18 -5 Q24 0 21 5 Q8 9 -4 6 Q-14 9 -22 3Z" fill="' + c + '" ' + F + '/><path d="M-13 -3 Q-9 1 -13 5 M-1 -5 Q3 0 0 5 M11 -5 Q14 0 11 5" stroke="#22303c" stroke-width="1.200" fill="none" opacity=".5"/><path d="M-20 4 Q-12 7 -4 4.500 Q8 7 20 3.500" stroke="#f2e3b8" stroke-width="1.600" fill="none"/>');
  /* a porta de Jerusalém, com o templo atrás da muralha */
  const PORTA_CIDADE = R.temploAlto(262, 96, .74) + R.muro(204, 150, 124, 52, '#e2cfa0', true) + '<path d="M238 150 V88 H290 V150Z" fill="#ead9ae" ' + K + '/><path d="M234 88 v-7 h8 v4 h6 v-4 h8 v4 h6 v-4 h8 v4 h6 v-4 h8 v4 h6 v3Z" fill="#ead9ae" ' + F + '/><path d="M249 150 V118 a15 15 0 0 1 30 0 V150Z" fill="#5a4630" ' + K + '/><path d="M249 124 h-9 v26 h9 M279 124 h9 v26 h-9" fill="#8a5a32" ' + F + '/>';
  const ESTRADA = (ceu) => D.ceu(ceu || 'day') + '<path d="M0 128 Q60 84 130 98 Q210 74 320 104 V156 H0Z" fill="#cfcb94" ' + K + '/><path d="M14 124 q22 -6 44 -4 M80 112 q22 -6 42 -2 M140 126 q20 -5 40 -2" stroke="#98a066" stroke-width="2.200" fill="none" stroke-dasharray="6 3"/>' + PORTA_CIDADE + R.oliveira(30, 120, .55) + R.oliveira(96, 110, .5) + D.palmeira(188, 152, .95) + D.chao(150, '#dcc692') + '<path d="M0 178 Q150 160 264 151 L282 152 Q240 172 120 200 H0Z" fill="#ecdcae" stroke="#b39a66" stroke-width="1.800"/>';
  /* o Calvário, fora do muro da cidade: só as três cruzes, de longe, e o céu escuro (Lucas 23:44) */
  const CALVARIO = (escuro) => D.ceu(escuro ? 'storm' : 'dusk') + (escuro ? D.nuvemEscura(8, 34, 1.5) + D.nuvemEscura(96, 22, 1.2) + D.nuvemEscura(212, 30, 1.6) : '') + '<g opacity=".75">' + R.temploAlto(52, 136, .6) + R.muro(-4, 152, 130, 18, '#8f8672', true) + '</g>' +
    '<path d="M0 200 V168 Q44 152 74 150 Q104 122 146 116 Q190 110 226 134 Q270 146 320 160 V200Z" fill="#6f6152" ' + K + '/><path d="M96 142 q14 -12 30 -14 M196 126 q16 6 24 16 M60 172 q18 -8 38 -6 M140 150 q18 -6 36 0 M220 170 q20 -6 42 0 M120 184 q20 -6 44 -2" stroke="#4f4438" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M104 160 l8 -7 l10 3 l3 7Z M236 158 l7 -6 l9 3 l2 6Z M30 186 l9 -8 l12 4 l2 7Z" fill="#83756a" ' + F + '/>' +
    CRUZ(88, 156, .88) + CRUZ(238, 152, .88) + CRUZ(163, 130, 1.36, true) + '<path d="M0 200 V190 Q80 180 160 188 T320 184 V200Z" fill="#574b40"/>';
  /* cruz de madeira bruta com cunhas de pedra na base; a do meio com a tábua do aviso de Pilatos (João 19:19) */
  function CRUZ(x, y, s, aviso) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-4 0 V-66 H4 V0Z" fill="' + (aviso ? '#8a5a33' : '#6a4a2e') + '" ' + F + '/><path d="M-24 -46 V-54 H24 V-46Z" fill="' + (aviso ? '#94633a' : '#735134') + '" ' + F + '/><path d="M-1 -4 V-44 M-20 -51 H-7 M7 -49 H20" stroke="#4a3018" stroke-width="1.200"/><path d="M-5 -46 L5 -54 M-5 -54 L5 -46" stroke="#d9c08a" stroke-width="1.700"/>' + (aviso ? '<path d="M-9 -66 h18 v8 h-18Z" fill="#e6d6ae" ' + F + '/><path d="M-6 -63.500 h12 M-6 -60.500 h9" stroke="#6a5a3a" stroke-width="1"/>' : '') + '<path d="M-11 2 l3 -7 l6 2 l5 -3 l6 3 l3 5Z" fill="#857868" ' + F + '/></g>'; }
  /* o jardim do túmulo (João 19:41) */
  const JARDIM = (ceu, aberto, luz) => D.ceu(ceu) + (ceu === 'dawn' ? '<circle cx="286" cy="84" r="34" fill="#ffe9a8" opacity=".5"/><circle cx="286" cy="84" r="17" fill="#ffe08a"/>' : '') + '<path d="M0 118 Q70 84 150 102 T320 98 V166 H0Z" fill="#bfc98e" ' + K + '/>' + R.oliveira(292, 128, .7) + R.oliveira(258, 116, .46) + D.chao(160, '#b9c288') + '<path d="M112 166 Q150 172 190 200 H262 Q206 170 176 164Z" fill="#dccb98"/>' +
    (luz ? '<circle cx="122" cy="120" r="96" fill="#fff6c8" opacity=".3"/>' + D.raios(122, 116, '#fff6c8', .2) : '') + R.tumulo(122, 164, aberto ? 58 : 0, luz) + '<path d="M262 170 q-3 -8 0 -12 M268 171 q2 -8 0 -13 M20 184 q-3 -8 0 -12 M27 185 q3 -7 1 -12 M306 188 q-2 -8 1 -11" stroke="#4f8a3f" stroke-width="2" fill="none"/>' + [[262, 157, '#e8705a'], [268, 157, '#f6e08a'], [20, 171, '#e8705a'], [28, 172, '#f6f0ff'], [307, 176, '#e8705a']].map(([x, y, c]) => '<circle cx="' + x + '" cy="' + y + '" r="3.200" fill="' + c + '" stroke="#22303c" stroke-width="1"/>').join('');
  /* a sala da ceia: a mesa baixa com o pão, o cálice e o prato da Páscoa; a bacia e a toalha no chão */
  const PAO = (x, y) => '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="18" ry="6.500" fill="#e6bd7c" ' + F + '/><path d="M' + (x - 11) + ' ' + y + ' h.1 M' + (x - 5) + ' ' + (y + 3) + ' h.1 M' + (x - 3) + ' ' + (y - 2) + ' h.1 M' + (x + 3) + ' ' + (y + 2) + ' h.1 M' + (x + 8) + ' ' + (y - 1) + ' h.1 M' + (x + 12) + ' ' + (y + 2) + ' h.1" stroke="#a8742e" stroke-width="2.600" stroke-linecap="round"/>';
  const CALICE = (x, y) => g(x, y, '<path d="M-9 -20 H9 Q9 -8 2 -6 L2.500 -1 H7 V2 H-7 V-1 H-2.500 L-2 -6 Q-9 -8 -9 -20Z" fill="#c9774a" ' + F + '/><ellipse cy="-20" rx="9" ry="2.800" fill="#6a1f2d" ' + F + '/><path d="M-6 -14 H6" stroke="#f2cf9a" stroke-width="1.500"/>');
  const PRATO = (x, y) => g(x, y, '<path d="M-25 -3 Q0 -10 25 -3 Q18 6 0 6 Q-18 6 -25 -3Z" fill="#b5673a" ' + F + '/><ellipse cy="-3" rx="20" ry="4.500" fill="#d08a5a"/>' + [[-10, -5], [2, -7], [-3, -2], [9, -3]].map(([a, b]) => '<path d="M' + (a - 6) + ' ' + b + ' q0 -6 6 -6 q7 0 7 5 q-1 4 -7 4 q-6 0 -6 -3Z" fill="#8a4f2a" ' + F + ' stroke-width="1.200"/><ellipse cx="' + a + '" cy="' + (b - 2) + '" rx="3" ry="1.600" fill="#c98a5a"/>').join('') + '<path d="M-20 -4 q-4 -5 0 -8 q3 4 1 8 M17 -4 q0 -7 5 -7 q1 5 -2 8" fill="#6b9a4a" ' + F + ' stroke-width="1"/>');
  const BACIA = (x, y) => g(x, y, '<path d="M-34 0 Q-36 -14 -20 -15 L-2 -15 L0 -2 Q-16 4 -34 0Z" fill="#f6efdc" ' + F + '/><path d="M-30 -4 L-3 -5 M-30 -8 L-3 -9" stroke="#c98a6a" stroke-width="1.500"/><path d="M-4 -10 H42 Q40 4 19 5 Q-2 4 -4 -10Z" fill="#c9774a" ' + K + '/><ellipse cx="19" cy="-10" rx="23" ry="6" fill="#8fc6e0" ' + F + '/><path d="M6 -10 q5 -2 9 0 M20 -8 q6 -2 11 0" stroke="#fff" stroke-width="1.600" fill="none"/>');
  const SALA = (pessoas, itens) => R.sala(true) + R.lampada(152, 54, .8) + '<path d="M136 60 h38 v4 h-38Z" fill="#8a5f38" ' + F + '/>' + pessoas +
    '<path d="M22 152 H298 L308 166 H12Z" fill="#a8743c" ' + K + '/><path d="M12 166 H308 V171 H12Z" fill="#7a4f2a" ' + F + '/><path d="M30 171 V184 M290 171 V184" stroke="#22303c" stroke-width="8"/><path d="M30 171 V183 M290 171 V183" stroke="#7a4f2a" stroke-width="4.400"/>' + (itens === false ? '' : PAO(116, 158) + CALICE(160, 162) + PRATO(214, 160) + '<ellipse cx="54" cy="159" rx="12" ry="4.500" fill="#d9a35a" ' + F + '/><ellipse cx="272" cy="159" rx="12" ry="4.500" fill="#d9a35a" ' + F + '/>') + BACIA(54, 194);
  /* Jesus e os doze atrás da mesa: seis no fundo e seis na frente */
  const DOZE = (i, s, f) => i === 1 ? PEDRO(s, 'baixo', f) : R.galileu([0, 2, 4, 6][i % 4], s, i % 3 ? 'baixo' : 'segura', f, { h: [1, 0, 2, 1, 3][i % 5], k: i % 3 });
  const MESA_GENTE = (jesusA) => [22, 66, 108, 212, 254, 298].map((x, i) => g(x, 152, DOZE(i + 6, .96, x > 160))).join('') + [44, 88, 232, 276].map((x, i) => g(x, 168, DOZE(i, 1.06, x > 160))).join('') + g(126, 168, DOZE(4, 1.04)) + g(194, 168, DOZE(5, 1.04, true)) + g(160, 170, JESUS(1.24, jesusA || 'abertos'));
  /* o galo no alto do muro */
  const GALO = (x, y) => g(x, y, '<g transform="scale(1.5)"><path d="M-7 -4 Q-20 -8 -17 -20 Q-11 -20 -9 -13 Q-13 -24 -5 -24 Q-1 -18 -2 -10Z" fill="#2f5f4a" ' + F + '/><path d="M-9 -8 Q-8 -1 2 -1 Q12 -2 11 -14 L12 -21 Q10 -26 6 -22 Q4 -12 -9 -8Z" fill="#b5562a" ' + F + '/><path d="M-5 -7 q6 4 11 -2" stroke="#7a3517" stroke-width="1.600" fill="none"/><path d="M6 -23 q-1 -6 3 -4 q1 -4 4 -1 q4 0 1 5Z" fill="#d23f2f" ' + F + ' stroke-width="1"/><path d="M12.500 -21 l6 2 l-6 2Z" fill="#ffc83a" ' + F + ' stroke-width="1"/><path d="M12 -17 q3 3 0 5 q-2 -2 0 -5Z" fill="#d23f2f"/><circle cx="10.300" cy="-20.500" r="1.100" fill="#22303c"/><path d="M0 -1 V4 M4 -1 V4" stroke="#c98a2a" stroke-width="1.800"/></g>');
  const NOITE = (cena) => cena + '<rect width="320" height="200" fill="#0c1430" opacity=".42"/>';
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: ESTRADA() + MONTADO(122, 194, 1.24) + g(38, 194, PESSOA(2, 1.12, 'baixo')) + g(206, 196, PESSOA(1, 1.1, 'cima', true)) + g(252, 194, PESSOA(4, 1.08, 'cima', true)),
        titulo: T('A cruz e a ressurreição'), fala: T('Era a semana da Páscoa. Jesus estava chegando a Jerusalém. Ele mandou buscar um jumentinho e veio montado nele, como o profeta Zacarias tinha anunciado.'), ref: 'Mateus 21:1-5', botao: T('Continuar') });
      if (!c.vivo()) return;
      await entrada();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALA(MESA_GENTE('abertos')),
        titulo: T('A última ceia'), quem: T('Jesus'), fala: T('Na noite da Páscoa, Jesus jantou com os doze. Antes, lavou os pés deles para ensinar a servir. Depois tomou o pão, deu graças, partiu e disse: "Isto é o meu corpo, que é dado por vocês."'), ref: 'Lucas 22:19 · João 13:5', botao: T('Continuar') });
      if (!c.vivo()) return;
      const pares = [
        [T('O pão'), T('O corpo de Jesus, dado por nós'), T('Jesus partiu o pão e disse: "Isto é o meu corpo, que é dado por vocês."'), 'Lucas 22:19'],
        [T('O cálice'), T('O sangue de Jesus, da nova aliança'), T('Depois da ceia, Jesus tomou o cálice e disse: "Este cálice é a nova aliança no meu sangue."'), 'Lucas 22:20'],
        [T('A bacia e a toalha'), T('Servir uns aos outros'), T('Jesus lavou os pés dos discípulos e disse que eles também deviam lavar os pés uns dos outros.'), 'João 13:14-15'],
        [T('O cordeiro da Páscoa'), T('Jesus, o Cordeiro de Deus'), T('João Batista disse ao ver Jesus: "Vejam! É o Cordeiro de Deus, que tira o pecado do mundo!"'), 'João 1:29']];
      erros += await Painel.ligar(el, { arte: SALA(''),
        sub: T('A última ceia'), titulo: T('O que cada coisa quer dizer?'), texto: T('Ligue cada coisa da ceia ao que ela ensina.'), pares: nv === 0 ? pares.slice(0, 3) : pares });
      if (!c.vivo()) return;
      const OLIVAL = NOITE(D.ceu('night') + D.estrelas(24, 7, 84) + '<circle cx="268" cy="40" r="17" fill="#fff4c2" ' + F + '/><path d="M260 36 q4 -4 8 -1 M270 46 q5 1 6 -3" stroke="#e0cf94" stroke-width="2" fill="none"/>' + '<path d="M0 128 Q80 96 170 112 T320 108 V160 H0Z" fill="#7f8f62" ' + K + '/>' + R.oliveira(120, 126, .5) + R.oliveira(206, 122, .5) + '<path d="M0 148 Q160 140 320 148 V200 H0Z" fill="#6f7d52"/><path d="M0 148 Q160 140 320 148" fill="none" ' + F + '/>' + R.oliveira(36, 160, 1.5) + R.oliveira(292, 162, 1.4) + '<path d="M212 184 l6 -22 l16 -9 l20 5 l12 26Z" fill="#8f8a80" ' + K + '/><path d="M224 164 l12 -4 M232 176 l16 -3" stroke="#6a665c" stroke-width="2"/>');
      await Painel.conversa(el, { arte: OLIVAL + '<path d="M196 0 L120 200 H236 L214 0Z" fill="#fff6c8" opacity=".16"/>' + E.ajoelhado(178, 188, 1.42, '#fbfbf5', D.J(0, 0, { a: 'ora' })),
        titulo: T('No jardim do Getsêmani'), quem: T('Jesus'), fala: T('Depois da ceia, Jesus foi orar num jardim de oliveiras. Muito triste, ele disse: "Meu Pai, se for possível, afasta de mim este cálice. Mas não seja como eu quero, e sim como tu queres."'), ref: 'Mateus 26:36-39', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: OLIVAL + R.dorme(64, 172, .82, { cor: '#a8683a', barba: '#2a1a10', cab: '#efe3c8', apoio: 'pedra' }) + R.dorme(166, 178, .82, { cor: '#6b8a5a', barba: '#4a2c17', cab: '#4a2c17', apoio: 'pedra' }) + R.dorme(88, 196, .92, { cor: '#6c8fb3', barba: '#b9b9b9', cab: '#b9b9b9', apoio: 'pedra' }) + g(258, 194, JESUS(1.3, 'abertos', true)),
        sub: T('No jardim do Getsêmani'), pergunta: T('Jesus pediu que Pedro, Tiago e João vigiassem e orassem com ele. O que eles fizeram?'),
        opcoes: [T('Dormiram'), T('Foram buscar comida'), T('Voltaram para a Galileia')], certa: 0, ref: 'Mateus 26:40',
        explica: T('Quando Jesus voltou, encontrou os discípulos dormindo. "Vigiem e orem", ele disse.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: NOITE(D.ceu('night') + D.estrelas(18, 4, 44) + R.temploAlto(70, 72, .5) + R.muro(-4, 152, 330, 78, '#c9b48a', false) + '<path d="M134 152 V104 a24 24 0 0 1 48 0 V152Z" fill="#4a3826" ' + K + '/><path d="M-4 74 H324 V66 H-4Z" fill="#dcc79a" ' + F + '/><path d="M0 150 H320 V200 H0Z" fill="#a8916a"/><path d="M0 150 H320" ' + K + '/><path d="M0 168 H320 M0 186 H320 M60 150 L46 168 M150 150 V168 M250 150 L262 168 M96 168 L86 186 M210 168 L218 186" stroke="#857049" stroke-width="1.500"/>') +
          GALO(268, 61) + '<circle cx="122" cy="168" r="56" fill="#ffb347" opacity=".18"/><circle cx="122" cy="172" r="32" fill="#ffd98a" opacity=".22"/><path d="M106 192 L110 180 H134 L138 192Z" fill="#6a5a4a" ' + K + '/>' + D.fogo(122, 182, 1) + g(214, 196, PEDRO(1.34, 'ora')) + g(66, 194, PESSOA(1, 1.18, 'aponta')) + g(24, 192, R.romano({ s: 1.12, c: '#a8583a' })),
        titulo: T('Jesus é preso'), fala: T('Judas chegou com uma multidão armada, e Jesus foi preso. Os discípulos fugiram. Pedro seguiu de longe e, no pátio, disse três vezes que não conhecia Jesus. Então o galo cantou, e Pedro chorou.'), ref: 'Lucas 22:47-62', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CALVARIO(true),
        titulo: T('A cruz'), fala: T('Jesus foi julgado injustamente e condenado. Levaram-no para fora da cidade, a um lugar chamado Calvário, e ali o crucificaram entre dois ladrões. Ao meio-dia, o céu escureceu.'), ref: 'Lucas 23:33,44', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CALVARIO(true), sub: T('Mesmo na cruz'), titulo: T('Monte o que Jesus pediu ao Pai'), texto: T('Toque nas partes na ordem certa.'),
        partes: [T('Pai, perdoa-lhes,'), T('porque não sabem'), T('o que fazem.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CALVARIO(true),
        titulo: T('Está consumado'), quem: T('Jesus'), fala: T('Antes de morrer, Jesus disse: "Está consumado." Ele nunca pecou, mas levou sobre si o castigo dos nossos pecados. Morreu por amor a nós.'), ref: 'João 19:30 · Romanos 5:8', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: JARDIM('dusk', false) + g(262, 194, R.veste(D.P(0, 0, { c: '#5a4a7a', b: '#d9b13b', k: 1, h: 3, d: true, u: '#f1e6cf', a: 'ora', s: 1.26, f: true }), R.barra('#3a2e54', '#f2cf5b'))) + g(302, 192, MARIA(1.08, 'ora', true)),
        titulo: T('O túmulo novo'), fala: T('José de Arimateia, um discípulo de Jesus, pediu o corpo a Pilatos. Envolveu-o num lençol de linho e o pôs num túmulo novo, cavado na rocha. Depois rolou uma grande pedra na entrada.'), ref: 'Mateus 27:57-60', botao: T('Continuar') });
      if (!c.vivo()) return;
      const MULHERES = (a) => g(236, 194, MARIA(1.2, a || 'segura', true)) + g(289, 196, PESSOA(3, 1.14, a || 'segura', true)) + (a ? '' : E.jarro(208, 196, .7, '#efe3c8'));
      erros += await Painel.escolha(el, { arte: JARDIM('dawn', true) + MULHERES(),
        sub: T('No domingo bem cedo'), pergunta: T('No primeiro dia da semana, bem cedo, as mulheres foram ao túmulo levando perfumes. O que elas encontraram?'),
        opcoes: [T('A pedra removida e o túmulo vazio'), T('O túmulo fechado, como antes'), T('Uma multidão fazendo festa')], certa: 0, ref: 'Lucas 24:1-3',
        explica: T('A pedra tinha sido removida, e o corpo de Jesus não estava lá.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: JARDIM('dawn', true, true) + E.sentado(180, 111, .98, '#fffaf0', ANJO(1, 'cima')) + MULHERES('abertos'),
        titulo: T('Ele ressuscitou!'), quem: T('O anjo do Senhor'), fala: T('"Não tenham medo! Sei que vocês procuram Jesus, que foi crucificado. Ele não está aqui; ressuscitou, como tinha dito!"'), ref: 'Mateus 28:5-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: JARDIM('day', true) + g(254, 196, MARIA(1.24, 'abertos', true)) + g(74, 196, JESUS(1.34, 'abertos')),
        sub: T('Maria Madalena'), pergunta: T('Maria Madalena chorava perto do túmulo. Pensou que Jesus era o jardineiro. Então Jesus disse: "Maria!" O que ela fez?'),
        opcoes: [T('Reconheceu Jesus e disse: "Mestre!"'), T('Foi embora sem responder'), T('Continuou procurando o jardineiro')], certa: 0, ref: 'João 20:15-16',
        explica: T('Quando Jesus a chamou pelo nome, Maria o reconheceu e disse: "Rabôni!", que quer dizer Mestre.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: R.sala(false) + [2, 6, 0, 4].map((n, i) => g(148 + i * 44, 176, PESSOA(n, .98, 'baixo', true))).join('') + g(62, 196, MARIA(1.28, 'cima')) + g(150, 196, PEDRO(1.2, 'abertos', true)) + [4, 2, 6].map((n, i) => g(204 + i * 46, 196, PESSOA(n, 1.14, i % 2 ? 'cima' : 'segura', true))).join(''),
        titulo: T('Eu vi o Senhor!'), quem: T('Maria Madalena'), fala: T('Maria correu e anunciou aos discípulos: "Eu vi o Senhor!" Jesus está vivo! Depois ele apareceu aos discípulos e a muitas outras pessoas.'), ref: 'João 20:18 · 1 Coríntios 15:6', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('maria-madalena'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: JARDIM('day', true, true) + g(216, 196, JESUS(1.5, 'abertos')),
        titulo: T('Jesus está vivo!'), texto: T('Jesus morreu na cruz por amor e ressuscitou ao terceiro dia. Quem crê nele recebe o perdão dos pecados e a vida eterna. Você também pode falar com ele agora, numa oração simples, e entregar a sua vida a ele.'),
        verso: T('Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.'), ref: 'João 3:16', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- a entrada em Jerusalém: o povo estende capas e ramos ---------- */
    function entrada() {
      return new Promise((pronto) => {
        const N = [3, 4, 5][nv];
        const XS = [...Array(N)].map((_, i) => 86 + i * (136 / Math.max(1, N - 1)));
        const feito = new Set();
        const desenhar = () => {
          const fim = feito.size >= N;
          const jx = 30 + feito.size * (100 / N);
          const chao = [...feito].map((i) => i % 2 ? RAMO(XS[i] + 6, 171, -6) : CAPA(XS[i] + 6, 170, CORES[(i + 3) % 7])).join('');
          const povo = XS.map((x, i) => '<g class="rs-p' + (feito.has(i) ? ' feito' : '') + '" data-i="' + i + '" tabindex="' + (feito.has(i) || fim ? -1 : 0) + '" role="button" aria-label="' + esc(T('Pessoa {n}', { n: i + 1 })) + '">' +
            '<rect x="' + (x - 17) + '" y="84" width="34" height="74" rx="8" fill="transparent"/>' + g(x, 156, PESSOA(i, 1, feito.has(i) ? 'cima' : (i % 2 ? 'segura' : 'baixo'), i % 2 === 1)) +
            (feito.has(i) || fim ? '' : '<circle cx="' + x + '" cy="82" r="5" fill="#ffc83a" ' + K + ' stroke-width="1.6"/>') + '</g>').join('');
          const arte = ESTRADA() + '<path d="M0 162 Q160 156 320 158 V196 Q160 190 0 198Z" fill="#ecdcae" stroke="#b39a66" stroke-width="1.800"/>' + povo + chao + MONTADO(jx, 194, .92);
          el.innerHTML = '<div class="painel-jogo"><p class="jg-sub">' + esc(T('A entrada em Jerusalém')) + ' ' + c.biblia('Mateus 21:8-9') + '</p><h3>' + esc(fim ? T('Hosana!') : T('Preparem o caminho')) + '</h3>' +
            '<p class="jg-fala">' + esc(fim ? T('A multidão gritava: "Hosana ao Filho de Davi! Bendito o que vem em nome do Senhor!"') : T('Muita gente estendeu as capas no caminho, e outros cortaram ramos das árvores. Toque em cada pessoa para ela preparar o caminho de Jesus.')) + '</p>' +
            '<div class="jg-arte"><svg class="cena rs-palco" viewBox="0 0 320 200" aria-label="' + esc(T('A entrada em Jerusalém')) + '">' + arte + '</svg></div>' +
            (fim ? '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T('Continuar')) + '</button></div>' : '<p class="pequeno">' + esc(T('{n} de {t}', { n: feito.size, t: N })) + '</p>') + '</div>';
          el.querySelectorAll('.rs-p:not(.feito)').forEach((g) => {
            const ir = () => { if (!c.vivo() || feito.size >= N) return; feito.add(+g.dataset.i); c.som(feito.size >= N ? 'acerto' : 'toque'); desenhar(); };
            g.addEventListener('click', ir);
            g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } });
          });
          const prox = el.querySelector('.rs-p:not(.feito)[tabindex="0"]'); if (prox && feito.size) prox.focus({ preventScroll: true });
          const ok = el.querySelector('[data-ok]'); if (ok) { ok.focus({ preventScroll: true }); ok.onclick = () => pronto(0); }
        };
        desenhar();
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
