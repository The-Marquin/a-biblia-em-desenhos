/* Abigail, a pacificadora (1 Samuel 25). Aventura em etapas:
   1. Os pastores de Nabal (25:2-7). 2. Um muro de dia e de noite (25:15-16), com Painel.tocar. 3. A resposta de Nabal (25:8-11).
   4. Davi com raiva, e o aviso do jovem (25:12-17). 5. Os jumentos carregados (25:18-19), com Painel.tocar.
   6. O encontro (25:20-24). 7. O que Abigail disse (25:24-31), com Painel.montar. 8. Davi agradece (25:32-35).
   9. Para pensar (Provérbios 15:1). 10. Deus fez justiça (25:36-42). 11. Quem foi quem, com Painel.ligar.
   Época: por volta de 1010 a.C., no Carmelo de Judá, ao sul de Hebrom (não é o monte Carmelo). Terra seca, de ovelhas e cabras.
   A tosquia era dia de festa, com muita comida. O vinho era guardado em odres de couro. */
Jogos.registrar('abigail', (() => {
  const D = window.D, E = window.EPOCA, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  const O_ABI = { c: '#2f7f8a', b: '#f0d9a4', m: 1, v: '#f4ead2', k: 1, h: 0 };
  const ABIGAIL = (s, a, f) => D.P(0, 0, Object.assign({}, O_ABI, { a: a || 'baixo', s, f }));
  const DAVI = (s, a, f) => D.P(0, 0, { c: '#d9b56a', b: '#8a5a32', h: '#b5562a', d: '#a04a24', k: 1, a: a || 'baixo', s, f });
  const NABAL = (s, a, f) => D.P(0, 0, { c: '#7a2f5a', b: '#f4c66a', h: 1, d: true, k: 1, u: '#d9b56a', a: a || 'baixo', s, f });
  const HOMEM = (i, s, a, f, o) => D.P(0, 0, { c: ['#6b6a4a', '#7a5a4a', '#5a6a7a', '#8a6a3a'][i % 4], b: '#3a2a1c', k: 1 + i % 2, h: i % 3, d: i % 2 === 0, a: a || 'baixo', s, f, o });
  const JOVEM = (s, a, f) => D.P(0, 0, { c: '#a8683a', b: '#e6d3a4', k: 2, h: 0, a: a || 'baixo', s, f });
  const ESPADA = (x, y, s, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + s + ')"><path d="M-2.600 0 L-2.600 -26 L0 -32 L2.600 -26 V0Z" fill="#c7ced6" ' + F + '/><path d="M-7 0 H7" stroke="#22303c" stroke-width="5"/><path d="M-6 0 H6" stroke="#c9a24a" stroke-width="2.600"/><path d="M0 1 V9" stroke="#6b4423" stroke-width="4"/></g>';
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + '<path d="M0 112 Q60 74 128 100 T250 88 T320 104 V160 H0Z" fill="#d2c38a" ' + K + '/><path d="M30 104 q30 -14 60 -2 M150 104 q30 -14 60 -4 M236 100 q24 -8 50 2" stroke="#b5a56a" stroke-width="2.200" fill="none"/>' + D.arbusto(40, 128, .7, '#8aa05a') + D.arbusto(280, 126, .8, '#8aa05a') + '<path d="M0 138 Q90 124 180 136 T320 132 V200 H0Z" fill="#dcc48a" ' + K + '/><path d="M30 156 q20 -4 40 0 M210 152 q24 -5 50 0 M120 186 q24 -5 50 0" stroke="#bfa468" stroke-width="2" fill="none"/>';
  /* a casa rica de Nabal, na festa da tosquia */
  const SALA = '<rect width="320" height="200" fill="#e0c594"/><path d="M0 30 H320" stroke="#22303c" stroke-width="14"/><path d="M0 30 H320" stroke="#8a5a32" stroke-width="10"/><path d="M30 46 q26 22 52 0 M94 46 q26 22 52 0 M178 46 q26 22 52 0 M242 46 q26 22 52 0" stroke="#a8432f" stroke-width="7" fill="none"/><path d="M30 46 q26 22 52 0 M94 46 q26 22 52 0 M178 46 q26 22 52 0 M242 46 q26 22 52 0" stroke="#e8b23a" stroke-width="1.800" fill="none"/><path d="M36 150 V92 Q58 70 80 92 V150Z" fill="#aee0f5" ' + K + '/><path d="M36 128 Q58 116 80 128 V150 H36Z" fill="#d2c38a"/><rect y="150" width="320" height="50" fill="#b98f5a"/><path d="M0 150 H320" ' + K + '/><path d="M0 168 H320 M0 186 H320 M60 150 V168 M170 150 V168 M270 150 V168 M110 168 V186 M220 168 V186" stroke="#96703e" stroke-width="1.600"/>';
  const MESA = '<path d="M150 168 H314 V176 H150Z" fill="#8a5a32" ' + K + '/><path d="M164 176 V196 M300 176 V196" stroke="#22303c" stroke-width="7"/><path d="M164 176 V196 M300 176 V196" stroke="#8a5a32" stroke-width="3.600"/><ellipse cx="184" cy="164" rx="20" ry="6" fill="#d9c9a8" ' + F + '/><path d="M168 162 q16 -20 32 0Z" fill="#a8683a" ' + F + '/><ellipse cx="232" cy="163" rx="13" ry="6" fill="#d9a560" ' + F + '/><ellipse cx="246" cy="160" rx="12" ry="6" fill="#c98f4e" ' + F + '/>' + E.jarro(284, 168, .9);
  const PAO = (x, y, s) => g(x, y, s, [[-9, 0], [9, 0], [0, -8]].map(([a, b]) => '<ellipse cx="' + a + '" cy="' + b + '" rx="11" ry="6.500" fill="#d9a560" ' + F + '/><path d="M' + (a - 4) + ' ' + (b - 2) + ' q4 -2 8 0" stroke="#a8743c" stroke-width="1.300" fill="none"/>').join(''));
  const ODRE = (x, y, s) => g(x, y, s, '<path d="M-14 4 Q-22 -8 -10 -18 Q-2 -23 3 -29 L9 -25 Q6 -18 13 -10 Q18 4 8 8 Q-4 12 -14 4Z" fill="#8a5a32" ' + K + '/><path d="M2 -27 l7 4" stroke="#e6d3a4" stroke-width="3"/><path d="M-10 -4 q4 -8 12 -10" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>');
  const PASSAS = (x, y, s) => g(x, y, s, '<path d="M-16 4 Q-16 -10 0 -12 Q16 -10 16 4Z" fill="#5a2f5a" ' + K + '/>' + [[-9, -2], [-3, -7], [4, -6], [10, -1], [0, 0]].map(([a, b]) => '<ellipse cx="' + a + '" cy="' + b + '" rx="3" ry="2.200" fill="#7d4a7d" stroke="#2f1830" stroke-width="1"/>').join(''));
  const FIGOS = (x, y, s) => g(x, y, s, [[-9, 2], [9, 2], [0, -3]].map(([a, b]) => '<ellipse cx="' + a + '" cy="' + b + '" rx="10" ry="6" fill="#8a6238" ' + F + '/><path d="M' + (a - 5) + ' ' + b + ' q5 -4 10 0" stroke="#c79a5e" stroke-width="1.300" fill="none"/>').join(''));
  /* jumento com dois cestos; carga = o que já foi posto */
  const JUMENTO = (x, y, s, f, carga) => g(x, y, f ? [-s, s] : s, D.jumento(0, 0, 1) + '<path d="M-16 -29 Q-2 -34 12 -29 L14 -16 H-18Z" fill="#a8483a" ' + F + '/><path d="M-17 -20 H13" stroke="#f2cf5b" stroke-width="1.600"/>' + (carga ? '<path d="M-19 -27 Q-23 -42 -11 -42 Q0 -42 -3 -27Z" fill="#d9c08a" ' + F + '/><path d="M-3 -27 Q-5 -43 6 -43 Q17 -42 14 -27Z" fill="#c9a064" ' + F + '/><path d="M-15 -38 q4 3 8 0 M2 -39 q4 3 8 0" stroke="#7a5a34" stroke-width="1.600" fill="none"/>' : ''));
  const NOITE = D.ceu('night') + D.estrelas(30, 6, 90) + D.lua(270, 36) + '<path d="M0 112 Q60 78 128 100 T250 90 T320 104 V200 H0Z" fill="#5f6a5a" ' + K + '/><path d="M0 138 Q160 124 320 138 V200 H0Z" fill="#7d7a5a" ' + K + '/>';
  const TOCHA = (x, y, s) => g(x, y, s, '<circle cy="-28" r="26" fill="#ffd98a" opacity=".24"/><path d="M0 0 V-20" stroke="#22303c" stroke-width="5"/><path d="M0 0 V-20" stroke="#8a5a32" stroke-width="2.800"/>' + D.fogo(0, -17, .42));

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMPO() + D.sol(282, 32, 14) + D.ovelha(176, 164, .95) + D.ovelha(218, 172, 1.05, true) + D.ovelha(258, 162, .9) + D.ovelha(284, 190, 1.2, true) + g(140, 180, 1, JOVEM(1.15, 'segura')) + g(44, 188, 1, HOMEM(1, 1.2, 'baixo')) + g(88, 196, 1, DAVI(1.6, 'abertos')),
        titulo: T('Abigail, a pacificadora'), fala: T('Davi ainda não era rei e morava no deserto com seiscentos homens. Ali perto, os pastores de Nabal, um homem muito rico, cuidavam de três mil ovelhas. Davi e os seus homens foram bons com eles e protegeram o rebanho.'), ref: '1 Samuel 25:2-7', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NG = [3, 4, 5][nv], POS = [[40, 182], [280, 184], [96, 150], [226, 148], [160, 142]];
      await Painel.tocar(el, { sub: T('Um muro de dia e de noite'), ref: '1 Samuel 25:15-16', titulo: T('Proteja o rebanho'), total: NG,
        texto: T('De noite podiam aparecer ladrões e animais selvagens. Toque em cada homem de Davi para acender a tocha e ficar de guarda.'),
        fim: { titulo: T('Todos seguros'), texto: T('Os pastores contaram depois: "Aqueles homens foram como um muro em volta de nós, de dia e de noite."') },
        desenho: (n, feitos) => ({
          fundo: NOITE + D.ovelha(130, 178, .85) + D.ovelha(168, 170, .8, true) + D.ovelha(198, 182, .9) + D.ovelha(152, 194, .95, true) + feitos.map((i) => { const [x, y] = POS[i], s = y > 170 ? 1.3 : 1.05; return TOCHA(x + (x > 200 ? -22 : 22) * s, y - 40 * s, s) + g(x, y, 1, HOMEM(i, s, 'aponta', x > 200)); }).join(''),
          alvos: POS.slice(0, NG).map(([x, y], i) => { const s = y > 170 ? 1.3 : 1.05; return { i, nome: T('Homem {n}', { n: i + 1 }), area: [x - 28, y - 62 * s, 56, 66 * s], svg: '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="26" ry="6" fill="#ffd54a" opacity=".5"/>' + g(x, y, 1, HOMEM(i, s, 'baixo', x > 200)) }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA + g(240, 172, 1, NABAL(1.75, 'aponta', true)) + MESA + g(66, 194, 1, HOMEM(0, 1.4, 'ora')) + g(110, 196, 1, HOMEM(1, 1.4, 'segura')),
        sub: T('O dia da tosquia'), pergunta: T('Era dia de festa, com muita comida. Davi mandou dez jovens pedir, com educação, um pouco do que sobrasse. O que Nabal respondeu?'),
        opcoes: [T('"Quem é Davi? Não vou dar nada!"'), T('"Entrem e comam à vontade!"'), T('"Voltem amanhã, por favor."')], certa: 0, ref: '1 Samuel 25:8-11',
        explica: T('Nabal foi grosseiro e ingrato. O nome dele quer dizer "tolo".') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CAMPO('dusk') + g(34, 184, 1, HOMEM(0, 1.15)) + ESPADA(46, 164, .9, 14) + g(74, 178, 1, HOMEM(3, 1.1)) + g(116, 195, 1, DAVI(1.6, 'aponta')) + ESPADA(98, 176, 1.1, -160) + '<path d="M196 200 V20" stroke="#22303c" stroke-width="3"/><path d="M197 0 H320 V200 H197Z" fill="#e6cd9c"/><path d="M197 150 H320 V200 H197Z" fill="#b98f5a" ' + K + '/><path d="M222 96 V60 Q236 46 250 60 V96Z" fill="#f59b5a" ' + K + '/>' + g(232, 194, 1, JOVEM(1.35, 'aponta')) + g(286, 195, 1, ABIGAIL(1.5, 'abertos', true)),
        titulo: T('Davi ficou com muita raiva'), fala: T('Davi pegou a espada e saiu com quatrocentos homens para se vingar. Um jovem correu para avisar Abigail, a esposa de Nabal, que era inteligente e bondosa: "Pense logo no que fazer, porque o perigo está chegando!"'), ref: '1 Samuel 25:12-17', botao: T('Ajudar Abigail') });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv];
      const CARGA = [['Os pães', [12, 138, 60, 44], PAO(42, 166, 1.35)], ['Os odres de vinho', [76, 132, 50, 54], ODRE(100, 168, 1.15)], ['As passas', [128, 142, 54, 40], PASSAS(154, 170, 1.3)], ['O grão tostado', [64, 88, 44, 50], E.saco(86, 134, 1.15, true)], ['Os figos', [122, 100, 52, 36], FIGOS(148, 124, 1.3)]];
      await Painel.tocar(el, { sub: T('Depressa, em segredo'), ref: '1 Samuel 25:18-19', titulo: T('Carregue os jumentos'), total: NC,
        texto: T('Abigail não perdeu tempo. Toque em cada alimento para pôr no lombo dos jumentos.'),
        fim: { titulo: T('Tudo pronto!'), texto: T('Duzentos pães, dois odres de vinho, cinco ovelhas preparadas, grão tostado, cem cachos de passas e duzentos bolos de figos. Comida para muita gente!') },
        desenho: (n, feitos) => ({
          fundo: CAMPO('dawn') + '<path d="M0 118 V24 H60 V118Z" fill="#e0c594" ' + K + '/><path d="M-4 24 v-9 H66 v9Z" fill="#c9a66a" ' + K + '/><path d="M16 118 V72 Q30 58 44 72 V118Z" fill="#4e3423" ' + K + '/>' +
            (n >= NC ? JUMENTO(58, 190, 1.5, false, true) + JUMENTO(276, 190, 1.5, true, true) + JUMENTO(128, 164, 1.1, false, true) + g(190, 196, 1, ABIGAIL(1.65, 'aponta')) : JUMENTO(284, 150, 1.25, true, n > 0) + JUMENTO(282, 194, 1.45, true, n > 1) + g(204, 194, 1, ABIGAIL(1.4, 'segura', true))),
          alvos: CARGA.slice(0, NC).map((l, i) => ({ i, nome: T(l[0]), area: l[1], svg: l[2] })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const ENCONTRO = (davi, resto) => CAMPO() + JUMENTO(36, 160, 1.15, false, true) + JUMENTO(26, 194, 1.35, false, true) + g(262, 176, 1, HOMEM(2, 1.15, 'baixo', true)) + g(296, 184, 1, HOMEM(0, 1.2, 'baixo', true)) + davi + resto;
      erros += await Painel.escolha(el, { arte: ENCONTRO(g(222, 195, 1, DAVI(1.6, 'segura', true)) + ESPADA(206, 168, 1.1, -14), g(108, 194, 1, ABIGAIL(1.5, 'baixo'))),
        sub: T('O encontro no caminho'), pergunta: T('Abigail desceu a encosta montada num jumento e viu Davi chegando com os seus homens. O que ela fez?'),
        opcoes: [T('Desceu depressa, curvou-se até o chão e pediu perdão'), T('Gritou com Davi'), T('Voltou correndo e se escondeu')], certa: 0, ref: '1 Samuel 25:20-24',
        explica: T('Abigail não tinha feito nada de errado, mas foi humilde e corajosa para impedir uma briga terrível.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: ENCONTRO(g(232, 195, 1, DAVI(1.6, 'baixo', true)), E.ajoelhado(126, 194, 1.6, O_ABI.c, ABIGAIL(1, 'abertos'))),
        sub: T('Palavras que acalmam'), titulo: T('Monte o que Abigail disse'), texto: T('Ela falou com calma e lembrou Davi de quem Deus queria que ele fosse. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Por favor, me escute.'), T('Não se vingue.'), T('Deus vai cuidar de você.')] : [T('Por favor, me escute.'), T('Receba este presente.'), T('Não se vingue com as próprias mãos.'), T('Deus vai cuidar de você'), T('e fazer de você o líder de Israel.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: ENCONTRO(g(216, 195, 1, DAVI(1.6, 'abertos', true)) + ESPADA(168, 192, 1, 84), g(134, 195, 1, ABIGAIL(1.55, 'segura'))),
        titulo: T('A raiva foi embora'), quem: T('Davi'), fala: T('Bendito seja o Senhor, que mandou você ao meu encontro hoje! E bendita seja você, que me impediu de me vingar. Volte em paz para a sua casa.'), ref: '1 Samuel 25:32-35', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('gold') + D.sol(160, 92, 24) + D.raios(160, 92, '#fff', .3) + D.morros(124, '#d6cf9c', '#b9c47a') + D.chao(148, '#a9c97a') + g(112, 194, 1, ABIGAIL(1.7, 'abertos')) + g(208, 194, 1, DAVI(1.7, 'abertos', true)) + D.pomba(62, 56, 1),
        sub: T('Para pensar'), pergunta: T('Alguém foi grosseiro com você. O que ajuda a trazer a paz?'),
        opcoes: [T('Respirar fundo, orar e responder com calma'), T('Gritar mais alto'), T('Planejar uma vingança')], certa: 0, ref: 'Provérbios 15:1',
        explica: T('A Bíblia diz que a resposta calma desvia a raiva. E, se alguém machuca você, conte a um adulto de confiança: pedir ajuda também é coragem.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CAMPO('dawn') + E.tenda(256, 158, 1.05) + JUMENTO(74, 192, 1.5, false) + g(140, 195, 1, ABIGAIL(1.6, 'segura')) + g(204, 195, 1, DAVI(1.6, 'aponta', true)) + g(288, 190, 1, HOMEM(3, 1.15, 'cima', true)),
        titulo: T('Deus cuidou de tudo'), fala: T('Uns dez dias depois, Nabal morreu. Davi viu que não precisava ter se vingado: Deus é quem faz justiça. Ele se lembrou de Abigail, tão sábia, e a pediu em casamento. Ela aceitou.'), ref: '1 Samuel 25:36-42', botao: T('Continuar') });
      if (!c.vivo()) return;
      const pares = [
        [T('Abigail'), T('Trouxe a paz com sabedoria'), T('Ela pensou rápido, foi generosa e falou com humildade.'), '1 Samuel 25:3'],
        [T('Nabal'), T('Era rico, mas não quis repartir'), T('Ele tinha comida para uma festa de rei, mas não agradeceu a quem o ajudou.'), '1 Samuel 25:36'],
        [T('Davi'), T('Ouviu um bom conselho e mudou de ideia'), T('Escutar quem nos corrige com amor é sinal de sabedoria.'), '1 Samuel 25:33'],
        [T('O jovem'), T('Avisou Abigail do perigo'), T('Ele contou a verdade na hora certa.'), '1 Samuel 25:14']];
      erros += await Painel.ligar(el, { arte: CAMPO() + g(52, 194, 1, JOVEM(1.4, 'aponta')) + g(122, 194, 1, ABIGAIL(1.5, 'segura')) + g(194, 194, 1, DAVI(1.5)) + g(264, 194, 1, NABAL(1.5, 'segura', true)),
        sub: T('Cada um fez uma escolha'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('abigail'); Progresso.personagem('davi'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('gold') + D.raios(160, 80, '#fff', .3) + D.morros(124, '#d6cf9c', '#b9c47a') + D.chao(148, '#a9c97a') + JUMENTO(62, 188, 1.45, false, true) + g(160, 195, 1, ABIGAIL(1.85, 'cima')) + D.ovelha(238, 188, 1.2, true) + D.ovelha(284, 180, 1, true) + D.pomba(236, 62, 1.1),
        titulo: T('Quem faz a paz é feliz!'), texto: T('Abigail usou palavras calmas, um presente e muita coragem para parar uma guerra. Você também pode levar a paz de Deus para casa, para a escola e para os amigos.'),
        verso: T('Bem-aventurados os pacificadores, porque eles serão chamados filhos de Deus.'), ref: 'Mateus 5:9', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
