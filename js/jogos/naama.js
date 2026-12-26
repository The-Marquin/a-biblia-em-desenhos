/* Naamã e Eliseu (2 Reis 5:1-19). Aventura em etapas:
   1. Naamã, comandante do exército do rei da Síria, homem valente, mas doente de lepra (5:1).
   2. A menina de Israel que servia a mulher de Naamã fala do profeta de Samaria (5:2-3).
   3. A viagem com cavalos, carros e presentes; o rei de Israel rasga as roupas; Eliseu manda chamar Naamã (5:5-9).
   4. "Vá e lave-se sete vezes no Jordão" (5:10); a raiva de Naamã e o conselho dos servos (5:11-13).
   5. Os sete mergulhos no Jordão (toques próprios em SVG `.nm-palco`): a pele fica limpa como a de uma criança (5:14).
   6. "Agora sei que não há Deus em toda a terra, a não ser em Israel" (5:15); Eliseu não aceita presentes (5:16).
   Época: século 9 a.C.; a Síria (Arã), com capital em Damasco, guerreava com Israel. A doença aparece só como manchas claras. */
Jogos.registrar('naama', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const CINTO = (c) => '<path d="M-3 -21 L-4 -9 M1 -22 L2 -10" stroke="' + c + '" stroke-width="2.6" stroke-linecap="round"/>';

  /* manchas claras da doença, pequenas, no rosto e nas mãos */
  const MANCHAS = '<g fill="#f0dcc4" opacity=".85"><path d="M-6.600 -46 q1.800 -1.600 3 .2 q-.6 1.900 -2.600 1.200Z M3.800 -50.200 q2 -1 2.600 .8 q-1 1.500 -2.400 .6Z M5.200 -44.800 q1.500 -.8 1.800 .6 q-.8 1 -1.600 .4Z"/></g>';
  /* o comandante sírio: capacete de bronze em ponta, couraça de escamas e capa com barra bordada */
  const ELMO = '<path d="M-10.8 -50 Q-10 -60 0 -70 Q10 -60 10.8 -50 Q0 -55 -10.800 -50Z" fill="#d9b04e" ' + F + '/><path d="M-10.500 -51 Q0 -56 10.500 -51" stroke="#8a6a24" stroke-width="2" fill="none"/><path d="M0 -70 q-5 -6 0 -12 q5 6 0 12Z" fill="#c8402f" ' + F + '/>';
  const COURACA = '<path d="M-6.800 -31.500 Q0 -29 6.800 -31.500 L8.200 -22.500 Q0 -20.500 -8.200 -22.500Z" fill="#c99a3e" ' + F + '/><path d="M-6 -28.500 q1.500 1.800 3 0 q1.500 1.800 3 0 q1.500 1.800 3 0 q1.500 1.800 3 0 M-6.500 -25 q1.600 1.800 3.200 0 q1.600 1.800 3.300 0 q1.600 1.800 3.300 0 q1.600 1.800 3.200 0" stroke="#7a5a1a" stroke-width="1" fill="none"/>';
  const NAAMA = (s, a, f, doente) => R.veste(D.P(0, 0, { c: '#8a3a2a', k: 2, h: 0, d: true, a: a || 'baixo', s: s || 1.6, f }), (a === 'segura' || a === 'ora' ? '' : COURACA) + R.barra('#5a2018', '#f2cf5b') + CINTO('#d9b13b') + (doente ? MANCHAS : '') + ELMO);
  /* para entrar no rio: só a túnica simples de linho */
  const BANHO = (s, a, doente) => R.veste(D.P(0, 0, { c: '#efe3c8', b: '#a8854e', k: 2, h: 0, d: true, a: a || 'baixo', s }), '<path d="M-5 -30 L-6 -24 M5 -30 L6 -24" stroke="#c9b890" stroke-width="1.300"/>' + (doente ? MANCHAS : ''));
  const ELISEU = (s, a, f) => R.veste(D.P(0, 0, { c: '#7a6a4a', b: '#4a3a2a', k: 1, h: 3, d: true, a: a || 'baixo', s: s || 1.6, f }), R.LISTRAS + R.barra('#4a3a2a', '#d9c8a0'));
  const GEAZI = (s, a, f) => R.veste(D.P(0, 0, { c: '#4f7a8a', b: '#c9a46a', k: 2, h: 0, d: true, a: a || 'baixo', s, f }), R.barra('#2f5260', '#e8dcc0'));
  const MENINA = (s, a, f) => R.veste(D.P(0, 0, { c: '#d9a441', b: '#8a5a32', m: 1, v: '#efe3c8', k: 1, h: 1, a: a || 'baixo', s, f }), R.barra('#93661c', '#fbeec4'));
  const SENHORA = (s, a, f) => R.veste(D.P(0, 0, { c: '#7a2f8a', b: '#f2cf5b', m: 1, v: '#f2ead6', k: 2, h: 1, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#4a1a56', '#f2cf5b') + '<path d="M-7 -37 Q0 -29 7 -37" stroke="#f2cf5b" stroke-width="2.200" fill="none"/><circle cy="-32.500" r="1.700" fill="#c8402f" stroke="#22303c" stroke-width=".8"/>');
  const SERVO = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#9a8a70', '#6b8a5a', '#a08050'][i % 3], b: '#5a3a24', k: 2, h: i % 4, d: i % 3 === 1, u: i % 3 === 0 ? '#e0cfa8' : 0, a: a || 'baixo', s: s || 1.3, f }), R.barra(['#5c5140', '#3f5535', '#64502c'][i % 3], '#eadbb0'));
  /* os presentes: arca com barras de prata e peças de ouro, e a pilha de roupas de festa (5:5) */
  const TESOURO = (x, y, s) => E.g(x, y, s || 1, '<ellipse cx="6" cy="1" rx="38" ry="4" opacity=".16"/><path d="M-24 0 V-18 H14 V0Z" fill="#8a5a32" ' + K + '/><path d="M-24 -18 L-20 -32 H18 L14 -18Z" fill="#6b4424" ' + K + '/><path d="M-20 -18 l2 -6 h9 l2 6Z M-8 -18 l2 -6 h9 l2 6Z" fill="#dfe6ea" ' + F + '/><circle cx="8" cy="-20" r="3.600" fill="#ffd54a" ' + F + '/><circle cx="3" cy="-25" r="3.400" fill="#ffd54a" ' + F + '/><path d="M-24 -9 H14" stroke="#c99a3e" stroke-width="2.600"/><rect x="-8" y="-12" width="6" height="7" fill="#e3b23c" ' + F + '/><path d="M20 0 v-7 h24 v7Z" fill="#7a3a8a" ' + F + '/><path d="M21 -7 v-7 h22 v7Z" fill="#e8b23a" ' + F + '/><path d="M20 -14 v-6 h23 v6Z" fill="#3a7a8a" ' + F + '/><path d="M28 -20 V0 M36 -20 V0" stroke="#fff4d8" stroke-width="1.600"/>');
  /* Damasco: muralha, casas de terraço, palmeiras e as montanhas do Líbano com neve */
  const DAMASCO = (ceu) => D.ceu(ceu || 'day') + E.montanhas(118, '#a99f94') + '<path d="M92 58 l-12 20 l8 -2 l5 6 l6 -7 l10 5Z M238 66 l-10 16 l7 -2 l5 5 l5 -6 l9 4Z" fill="#fff" opacity=".85"/><rect y="117" width="320" height="30" fill="#b9c48a"/>' + E.casa(8, 142, 44, 40, '#e0c590') + E.casa(50, 142, 34, 54, '#ead3a2') + E.casa(84, 142, 40, 36, '#d3b47c') + E.casa(198, 142, 40, 42, '#e0c590') + E.casa(236, 142, 34, 58, '#ead3a2') + E.casa(270, 142, 46, 38, '#d9bd88') + D.palmeira(140, 148, .8) + D.palmeira(184, 146, .7) + '<rect y="142" width="320" height="58" fill="#cdb47c"/><path d="M0 142 H320" ' + K + '/><path d="M0 160 H320 M0 180 H320 M40 142 L30 160 M116 142 L110 160 M204 142 L210 160 M288 142 L298 160 M76 160 L66 180 M160 160 V180 M246 160 L256 180" stroke="#ab925c" stroke-width="1.500" fill="none"/>';
  /* a casa de Naamã: lajes de pedra escura esculpidas, janela de treliça, cortina, divã e lamparina de pé */
  const CASA_SIRIA = '<rect width="320" height="200" fill="#ead9b6"/><path d="M0 0 H320 V18 H0Z" fill="#8a5a32" ' + K + '/><path d="M0 9 H320" stroke="#c99a3e" stroke-width="3"/>' + [20, 73, 126, 179, 232, 285].map((x) => '<circle cx="' + x + '" cy="22" r="5.500" fill="#a87c4c" ' + F + '/>').join('') +
    '<path d="M34 92 V50 Q62 32 90 50 V92Z" fill="#8ec5ea" ' + K + '/><path d="M48 44 V92 M62 40 V92 M76 44 V92 M34 60 H90 M34 76 H90" stroke="#8a5a32" stroke-width="2.600"/><path d="M28 92 h68 v6 h-68Z" fill="#a87c4c" ' + F + '/>' +
    '<path d="M252 20 H318 V150 H262 Q274 90 252 20Z" fill="#8a2f4a" ' + K + '/><path d="M270 22 Q288 90 278 148 M286 22 Q300 90 294 148 M304 22 Q312 90 308 148" stroke="#5a1a2e" stroke-width="2" fill="none"/><path d="M262 140 H318" stroke="#f2cf5b" stroke-width="4"/>' +
    '<rect y="112" width="258" height="40" fill="#6f6a64" ' + K + '/><path d="M52 112 V152 M104 112 V152 M156 112 V152 M208 112 V152" ' + K + '/>' + [26, 78, 130, 182, 233].map((x, i) => g(x, 132, i % 2 ? '<path d="M0 14 V-4 M0 -4 q-9 -2 -9 -9 q8 0 9 9 q1 -9 9 -9 q0 7 -9 9 M0 4 q-8 -1 -9 -6 M0 4 q8 -1 9 -6" stroke="#a8a29a" stroke-width="2.200" fill="none"/>' : '<circle r="10" fill="none" stroke="#a8a29a" stroke-width="2.200"/><path d="M0 -9 V9 M-9 0 H9 M-6.400 -6.400 L6.400 6.400 M6.400 -6.400 L-6.400 6.400" stroke="#a8a29a" stroke-width="2"/>')).join('') +
    '<rect y="152" width="320" height="48" fill="#b99a6a"/><path d="M0 152 H320" ' + K + '/><path d="M54 166 H232 L250 194 H34Z" fill="#3a5a8a" ' + K + '/><path d="M60 171 H227 M41 188 H244" stroke="#f2cf5b" stroke-width="2.600"/>' + E.jarro(22, 164, 1.05, '#b5673a') + '<path d="M284 190 h20 M294 190 V128" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M284 190 h20 M294 190 V128" stroke="#c99a3e" stroke-width="3" stroke-linecap="round"/>' + R.lampada(292, 124, .9);
  /* Samaria: morros verdes, uma aldeia ao longe e a casa simples de Eliseu */
  const CASA_E = E.casa(220, 152, 76, 62, '#e6cd9c', '#5a7a8a') + E.jarro(302, 156, .6, '#b5673a');
  const SAMARIA = (ceu) => D.ceu(ceu || 'day') + D.nuvem(70, 32, .8) + D.morros(112, '#cdd69c', '#adbf78') + E.vila(20, 118, .5) + R.carvalho(196, 142, .6) + '<rect y="146" width="320" height="54" fill="#d2bb84"/><path d="M0 146 H320" stroke="#8f9a56" stroke-width="2"/>' + CASA_E + '<path d="M16 170 q9 -3 18 0 M120 160 q8 -3 16 0 M178 188 q9 -3 18 0 M296 178 q8 -3 16 0" stroke="#ab925c" stroke-width="2" fill="none"/>';
  /* o Jordão: água esverdeada, barranco de terra e juncos nas margens */
  const JUNCO = (x, y, s) => E.g(x, y, s, '<g class="an-vento"><path d="M-9 0 Q-11 -18 -15 -28 M-4 0 V-34 M1 0 Q2 -20 5 -38 M6 0 Q9 -16 14 -26" stroke="#22303c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-9 0 Q-11 -18 -15 -28 M-4 0 V-34 M1 0 Q2 -20 5 -38 M6 0 Q9 -16 14 -26" stroke="#7a9a4a" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-4 -34 v-9 M5 -38 v-9" stroke="#22303c" stroke-width="5.500" stroke-linecap="round"/><path d="M-4 -34 v-9 M5 -38 v-9" stroke="#8a5a32" stroke-width="3" stroke-linecap="round"/></g>');
  const AGUA = '#6aa69c';
  const RIO = (ceu) => D.ceu(ceu || 'day') + D.nuvem(40, 40, .7) + D.morros(100, '#c3cf92', '#a5b86c') + R.carvalho(24, 124, .62) + R.carvalho(300, 124, .7) + D.palmeira(212, 122, .55) + '<path d="M0 122 Q80 116 160 122 T320 120 V146 H0Z" fill="#c9ad74" ' + K + '/><path d="M0 141 Q40 146 80 141 T160 141 T240 141 T320 141 L324 141 V210 H-4 V141Z" fill="' + AGUA + '" ' + K + '/><g class="jg-onda"><path d="M12 156 q12 -5 24 0 t24 0 M250 158 q12 -5 24 0 t24 0 M18 184 q12 -5 24 0 t24 0 M244 186 q12 -5 24 0 t24 0 M96 150 q8 -4 16 0 M206 150 q8 -4 16 0" stroke="#d9efe8" stroke-width="2.600" fill="none" opacity=".85"/></g>' + JUNCO(96, 144, .7) + JUNCO(232, 144, .75) + JUNCO(8, 200, 1.1) + JUNCO(314, 200, 1);
  /* Naamã dentro do rio, com a água pela cintura */
  const NORIO = (a, doente) => '<g transform="translate(160 218)">' + BANHO(1.9, a, doente) + '</g><path d="M100 178 Q130 170 160 176 T220 178 V200 H100Z" fill="' + AGUA + '"/><g class="jg-onda"><path d="M112 181 Q136 172 160 178 T208 181 M126 191 q17 -6 34 0 t34 0" stroke="#d9efe8" stroke-width="3" fill="none"/></g>';

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: DAMASCO() + g(152, 194, NAAMA(1.7, 'baixo', false, true)) + g(52, 192, SERVO(0, 1.35)) + g(232, 192, SERVO(1, 1.35, 'baixo', true)) + g(280, 192, SERVO(2, 1.3, 'baixo', true)),
        titulo: T('Naamã e Eliseu'), fala: T('Naamã era o comandante do exército do rei da Síria. Era muito respeitado e corajoso, mas tinha uma doença de pele chamada lepra, que nenhum médico conseguia curar.'), ref: '2 Reis 5:1', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CASA_SIRIA + g(196, 192, SENHORA(1.65, 'abertos', true)) + g(112, 194, MENINA(1.15, 'aponta')),
        sub: T('Na casa de Naamã'), pergunta: T('Uma menina de Israel tinha sido levada como prisioneira e servia a mulher de Naamã. O que ela disse à sua senhora?'),
        opcoes: [T('Se o meu senhor fosse ao profeta de Samaria, ele o curaria'), T('Não há cura para o meu senhor'), T('Quero voltar para a minha casa')], certa: 0, ref: '2 Reis 5:2-3',
        explica: T('Mesmo longe de casa, a menina confiava no Deus de Israel e quis ajudar quem a tinha levado.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SAMARIA() + R.carro(26, 176, .82) + g(140, 192, SERVO(0, 1.3, 'segura')) + TESOURO(142, 196, .62) + g(192, 194, NAAMA(1.55, 'baixo', false, true)),
        titulo: T('A viagem até Eliseu'), fala: T('Naamã viajou até Israel com cavalos, carros, prata, ouro e roupas de presente. Foi até a casa do profeta Eliseu e parou na porta, esperando ser recebido.'), ref: '2 Reis 5:5-9', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SAMARIA() + R.carro(14, 172, .62) + g(124, 194, NAAMA(1.6, 'abertos', false, true)) + g(212, 194, GEAZI(1.45, 'aponta', true)),
        sub: T('A mensagem do profeta'), pergunta: T('Eliseu nem saiu para falar com ele. Mandou um mensageiro dizer: "Vá e lave-se sete vezes no rio Jordão." O que Naamã fez?'),
        opcoes: [T('Ficou com raiva e foi embora, mas os servos o convenceram'), T('Correu feliz para o rio'), T('Pagou o mensageiro e voltou para a Síria')], certa: 0, ref: '2 Reis 5:10-13',
        explica: T('Naamã esperava que o profeta fizesse algo grandioso. Os servos disseram: "Se ele mandasse fazer algo difícil, o senhor faria. Por que não fazer algo tão simples?"') });
      if (!c.vivo()) return;
      await mergulhos();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SAMARIA('gold') + g(112, 194, NAAMA(1.6, 'cima')) + g(194, 194, ELISEU(1.55, 'baixo', true)) + g(40, 190, SERVO(1, 1.3)),
        titulo: T('Agora eu sei'), quem: T('Naamã'), fala: T('Naamã voltou à casa de Eliseu e disse: "Agora sei que não há Deus em toda a terra, a não ser em Israel."'), ref: '2 Reis 5:15', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SAMARIA('gold') + g(62, 194, NAAMA(1.6, 'segura')) + TESOURO(122, 194, 1.05) + g(214, 194, ELISEU(1.6, 'abertos', true)),
        sub: T('Os presentes'), pergunta: T('Naamã quis dar a Eliseu os presentes que tinha trazido. O que Eliseu fez?'),
        opcoes: [T('Não aceitou nada'), T('Aceitou tudo'), T('Pediu ainda mais ouro')], certa: 0, ref: '2 Reis 5:16',
        explica: T('Eliseu disse: "Juro pelo Senhor, a quem sirvo, que não aceitarei nada." A cura vinha de Deus, de graça.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: RIO('gold') + g(58, 138, SERVO(0, 1, 'cima')) + g(266, 138, SERVO(2, 1, 'cima', true)) + NORIO('cima'),
        sub: T('O que Naamã aprendeu'), titulo: T('Monte o que Naamã disse'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Agora sei'), T('que não há Deus em toda a terra,'), T('a não ser em Israel.')] : [T('Agora sei'), T('que não há Deus'), T('em toda a terra,'), T('a não ser em Israel.')] });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('naama'); Progresso.lugar('Rio Jordão'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: RIO('dawn') + D.raios(160, 60, '#fff', .25) + g(58, 138, SERVO(0, 1, 'abertos')) + g(266, 138, SERVO(2, 1, 'cima', true)) + NORIO('cima'),
        titulo: T('Limpo como uma criança'), texto: T('Naamã era poderoso, mas precisou obedecer a uma ordem simples. Quando confiou e obedeceu, Deus o curou. O que Deus dá, ele dá de graça.'),
        verso: T('Ele mergulhou sete vezes no Jordão, como o homem de Deus tinha mandado, e a sua pele ficou limpa como a de uma criança.'), ref: '2 Reis 5:14', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- os sete mergulhos no Jordão ---------- */
    function mergulhos() {
      return new Promise((pronto) => {
        let n = 0;
        const desenhar = (embaixo) => {
          const fim = n >= 7;
          /* debaixo da água só se veem os círculos, as bolhas e os respingos */
          const corpo = embaixo ? '<ellipse cx="160" cy="180" rx="15" ry="7" fill="#22303c" opacity=".2"/><g fill="none" stroke="#e6f6f0"><ellipse cx="160" cy="178" rx="18" ry="5" stroke-width="3.400"/><ellipse cx="160" cy="178" rx="33" ry="10" stroke-width="2.600" opacity=".8"/><ellipse cx="160" cy="178" rx="47" ry="15" stroke-width="2" opacity=".55"/></g><g fill="#e6f6f0" ' + F + '><circle cx="152" cy="168" r="3.600"/><circle cx="164" cy="162" r="2.800"/><circle cx="171" cy="171" r="3.200"/><path d="M134 160 q-5 7 0 9 q5 -2 0 -9Z M186 158 q-5 7 0 9 q5 -2 0 -9Z M122 170 q-4 6 0 7 q4 -1 0 -7Z M200 168 q-4 6 0 7 q4 -1 0 -7Z"/></g>' : NORIO(fim ? 'cima' : 'baixo', !fim);
          const arte = RIO() + g(58, 138, SERVO(0, 1, fim ? 'cima' : 'baixo')) + g(266, 138, SERVO(2, 1, fim ? 'cima' : 'baixo', true)) +
            '<g class="nm-alvo" tabindex="' + (fim ? -1 : 0) + '" role="button" aria-label="' + esc(T('Mergulhar no rio')) + '"><rect x="110" y="100" width="100" height="100" fill="transparent"/>' + corpo + '</g>' +
            [...Array(7)].map((_, i) => '<circle cx="' + (112 + i * 16) + '" cy="18" r="6" fill="' + (i < n ? '#ffc83a' : '#ffffff') + '" ' + K + ' stroke-width="1.6"/>').join('');
          el.innerHTML = '<div class="painel-jogo"><p class="jg-sub">' + esc(T('No rio Jordão')) + ' ' + c.biblia('2 Reis 5:14') + '</p><h3>' + esc(fim ? T('A pele ficou limpa!') : T('Sete vezes no Jordão')) + '</h3>' +
            '<p class="jg-fala">' + esc(fim ? T('Na sétima vez, a pele de Naamã ficou limpa como a de uma criança. Ele estava curado!') : T('Naamã desceu ao Jordão. Toque nele para mergulhar, até completar as sete vezes que o profeta mandou.')) + '</p>' +
            '<div class="jg-arte"><svg class="cena nm-palco" viewBox="0 0 320 200" aria-label="' + esc(T('Sete vezes no Jordão')) + '">' + arte + '</svg></div>' +
            (fim ? '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T('Continuar')) + '</button></div>' : '<p class="pequeno">' + esc(T('{n} de {t}', { n, t: 7 })) + '</p>') + '</div>';
          const alvo = el.querySelector('.nm-alvo');
          let ocupado = false;
          const ir = () => {
            if (!c.vivo() || n >= 7 || ocupado) return; ocupado = true;
            desenhar(true); c.som('toque');
            setTimeout(() => { if (!c.vivo()) return; n++; if (n >= 7) c.som('brilho'); desenhar(false); }, 420);
          };
          if (!fim && !embaixo) { alvo.addEventListener('click', ir); alvo.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } }); if (n) alvo.focus({ preventScroll: true }); }
          const ok = el.querySelector('[data-ok]'); if (ok) { ok.focus({ preventScroll: true }); ok.onclick = () => pronto(0); }
        };
        desenhar(false);
      });
    }
  }
  return { iniciar, parar() { } };
})());
