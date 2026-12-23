/* A filha de Jairo (Marcos 5:21-24, 35-43; Lucas 8:41-56). Aventura em etapas:
   1. Jairo à beira do mar (5:21-22). 2. O pedido de um pai (5:23). 3. A multidão no caminho (5:24), com Painel.tocar.
   4. "Não tenha medo" (5:35-36). 5. Quem entrou com Jesus (5:37-40; Lucas 8:51), com Painel.tocar.
   6. "Talita cumi" (5:41), com Painel.montar. 7. A menina se levanta (5:42). 8. Comida para a menina (5:43), com Painel.tocar.
   9. O que aprendemos, com Painel.ligar.
   Cuidado com as crianças: a menina aparece como quem dorme, e o fim não promete que toda doença sara agora.
   Época: casa de pedra escura da Galileia, esteira e cama baixa. A Bíblia não diz o nome da menina nem o que ela comeu;
   as comidas são as comuns daquele tempo. "Talita cumi" é aramaico, a língua que se falava em casa. */
Jogos.registrar('filha-jairo', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { a: a || 'baixo', s: s || 1, f });
  const JAIRO = (s, a, f, o) => D.P(0, 0, { c: '#3f6a8a', b: '#e0c48a', d: true, h: 1, k: 1, u: '#f2ead6', a: a || 'baixo', s: s || 1, f, o });
  const MAE = (s, a, f, o) => D.P(0, 0, { c: '#a8586a', b: '#e0c48a', m: 1, v: '#f0e2c8', k: 1, h: 0, a: a || 'baixo', s: s || 1, f, o });
  const MENINA = (s, a, f) => D.P(0, 0, { c: '#e0a03a', b: '#a8432f', m: 1, k: 1, h: 0, a: a || 'baixo', s: s || 1, f });
  const PEDRO = (s, a, f) => D.P(0, 0, { c: '#6c8fb3', b: '#a0703f', k: 1, h: 3, d: true, a: a || 'baixo', s: s || 1, f });
  const TIAGO = (s, a, f) => D.P(0, 0, { c: '#8a6a4a', b: '#d9b97a', k: 2, h: 0, d: true, a: a || 'baixo', s: s || 1, f });
  const JOAO = (s, a, f) => D.P(0, 0, { c: '#5a8a5a', b: '#d9b97a', k: 1, h: 1, a: a || 'baixo', s: s || 1, f });
  const POVO = (i, s, a, f, o) => D.P(0, 0, { c: ['#a8683a', '#7a6a9a', '#6b8a5a', '#b5803a', '#8a5a5a'][i % 5], b: '#5a3a1c', m: i % 2, v: i % 2 ? ['#e9d8b4', '#d9e4ea'][(i >> 1) % 2] : 0, k: (i + 1) % 3, h: i % 3, d: i % 2 === 0, a: a || 'baixo', s: s || 1, f, o });
  const RECADO = (s, a, f) => D.P(0, 0, { c: '#7a7060', b: '#c9a46a', k: 2, h: 0, a: a || 'baixo', s: s || 1, f });
  /* de joelhos: a parte de cima da pessoa sobre as pernas dobradas */
  const JOELHOS = (fig, cor, s) => '<clipPath id="fj-joe"><rect x="-60" y="-120" width="120" height="105"/></clipPath><g transform="scale(' + s + ')"><ellipse cy="1" rx="22" ry="3.6" opacity=".2"/><g transform="translate(0 8)"><g clip-path="url(#fj-joe)">' + fig + '</g></g><path d="M-13 -14 H13 L18 -4 Q18 2 9 2 Q1 2 0 -3 Q-1 2 -9 2 Q-18 2 -18 -4Z" fill="' + cor + '" ' + K + '/><path d="M0 -13 V-3" stroke="#22303c" stroke-width="1.6" opacity=".6"/></g>';
  /* praia do mar da Galileia */
  const PRAIA = (ceu) => D.ceu(ceu || 'day') + D.nuvem(60, 28, .8) + D.nuvem(226, 22, .7) + D.morros(104, '#b9cfa0', '#93b878') + '<rect y="106" width="320" height="50" fill="#4a9ac8"/><path d="M0 106 H320" stroke="#22303c" stroke-width="2"/><path d="M30 118 q10 -4 20 0 M120 124 q10 -4 20 0 M196 116 q10 -4 20 0 M280 126 q10 -4 20 0" stroke="#bfe4f5" stroke-width="2.2" fill="none"/>' + D.barco(268, 136, .74) + '<path d="M0 146 Q80 136 160 146 T320 144 V200 H0Z" fill="#e3c98e" ' + K + '/>';
  const BLOCOS = (y0, y1, cor) => { let s = ''; for (let l = 0, y = y0; y < y1; l++, y += 17) { s += 'M0 ' + y + ' H320 '; for (let x = l % 2 ? 26 : 6; x < 320; x += 44) s += 'M' + x + ' ' + y + ' V' + Math.min(y + 17, y1) + ' '; } return '<path d="' + s + '" stroke="' + cor + '" stroke-width="1.6" fill="none"/>'; };
  /* rua da cidade: casas de pedra escura */
  const RUA = (ceu) => D.ceu(ceu || 'day') + D.nuvem(150, 24, .8) + D.casa(-8, 146, 66, 74, '#b9ad98') + D.casa(62, 146, 48, 52, '#cbbfa8') + D.casa(214, 146, 50, 58, '#cbbfa8') + D.casa(266, 146, 66, 80, '#b9ad98') + D.palmeira(140, 146, .9) + D.chao(144, '#d5bf92');
  /* a frente da casa de Jairo, com porta larga */
  const FRENTE = D.ceu('day') + '<rect x="96" y="22" width="232" height="126" fill="#b9ad98" ' + K + '/><rect x="90" y="14" width="244" height="12" fill="#8a6640" ' + K + '/><g opacity=".6"><path d="M96 48 H320 M96 72 H320 M96 96 H320 M96 120 H320 M130 26 V48 M200 26 V48 M280 26 V48 M112 48 V72 M286 48 V72 M140 72 V96 M300 72 V96 M116 96 V120 M284 96 V120 M138 120 V146 M302 120 V146" stroke="#94876f" stroke-width="1.6"/></g><rect x="170" y="54" width="86" height="94" fill="#3a2c22" ' + K + '/><rect x="162" y="46" width="102" height="10" fill="#8a6640" ' + K + '/><path d="M170 54 L186 62 V148 H170Z M256 54 L240 62 V148 H256Z" fill="#8a5a32" ' + K + '/><rect x="112" y="58" width="26" height="20" fill="#4a3826" ' + K + '/><rect x="286" y="58" width="22" height="20" fill="#4a3826" ' + K + '/>' + D.chao(146, '#d5bf92');
  /* quarto da menina */
  const QUARTO = (claro) => '<rect width="320" height="200" fill="' + (claro ? '#dcc7a0' : '#a8967c') + '"/>' + BLOCOS(24, 146, claro ? '#c4ab80' : '#94836a') + '<path d="M0 14 H320" stroke="#22303c" stroke-width="15"/><path d="M0 14 H320" stroke="#7a4f2c" stroke-width="11"/><rect x="34" y="44" width="38" height="36" fill="' + (claro ? '#aee0f5' : '#8fb4c4') + '" ' + K + '/><path d="M53 44 V80 M34 62 H72" stroke="#7a4f2c" stroke-width="3"/>' + (claro ? '<path d="M34 80 L72 80 L170 200 H78Z" fill="#fff6d0" opacity=".28"/>' : '') + '<rect x="258" y="62" width="40" height="6" fill="#7a4f2c" ' + K + ' stroke-width="1.8"/><path d="M268 62 q-3 -9 8 -9 q9 0 14 4 q-1 5 -6 5z" fill="#b5673a" ' + K + ' stroke-width="1.8"/><path d="M291 54 q-4 -7 0 -12 q5 6 0 12z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.2"/><rect y="146" width="320" height="54" fill="' + (claro ? '#b08a5c' : '#8a7050') + '"/><path d="M0 146 H320" ' + K + '/>';
  /* cama baixa com a menina de olhos fechados, coberta até o peito */
  const CAMA = (x, y, s, dormindo) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-52 0 V-12 M52 0 V-12" stroke="#22303c" stroke-width="8"/><path d="M-52 0 V-12 M52 0 V-12" stroke="#7a4f2c" stroke-width="4"/><rect x="-60" y="-18" width="120" height="9" rx="2" fill="#8a5a32" ' + K + '/><path d="M-58 -18 Q-58 -26 -50 -26 H50 Q58 -26 58 -18Z" fill="#efe3c8" ' + K + '/><path d="M-54 -26 Q-58 -36 -46 -37 H-30 Q-22 -35 -24 -26Z" fill="#fbf6e8" ' + K + '/>' +
    (dormindo ? '<path d="M-50 -34 Q-54 -50 -38 -51 Q-24 -50 -24 -36 Q-24 -28 -34 -27 Q-46 -26 -50 -34Z" fill="#2a1c14" ' + K + '/><circle cx="-34" cy="-38" r="9.5" fill="#e0a878" ' + K + '/><path d="M-39 -38 q2 1.6 4 0 M-32.500 -38 q2 1.6 4 0 M-36 -33 q2 1.4 4 0" stroke="#22303c" stroke-width="1.4" fill="none"/><path d="M-43 -42 Q-36 -51 -25 -42 Q-34 -45 -43 -42Z" fill="#2a1c14"/>' : '') +
    '<path d="M' + (dormindo ? '-26 -26 Q-24 -39 -10 -39 Q18 -42 42 -36 Q56 -34 57 -22' : '-8 -26 Q8 -34 30 -31 Q54 -31 57 -22') + ' L55 -12 H-22Z" fill="#c9705a" ' + K + '/><path d="M-10 -14 V-' + (dormindo ? 38 : 27) + ' M14 -14 V-' + (dormindo ? 39 : 31) + ' M37 -13 V-' + (dormindo ? 36 : 30) + '" stroke="#f4d9a0" stroke-width="2.4" opacity=".85"/>' + (dormindo ? '<path d="M-20 -32 L9 -44" stroke="#22303c" stroke-width="8" stroke-linecap="round"/><path d="M-20 -32 L9 -44" stroke="#e0a03a" stroke-width="4.4" stroke-linecap="round"/><circle cx="11" cy="-45" r="3.6" fill="#e0a878" ' + K + ' stroke-width="1.8"/>' : '') + '</g>';
  /* comidas da época, apoiadas em (0,0) */
  const COMIDA = [
    ['Pão', '<path d="M-17 0 Q-19 -11 0 -13 Q19 -11 17 0Z" fill="#d9a560" ' + K + '/><path d="M-9 -7 l4 -3 M-1 -8 l4 -3 M7 -6 l4 -2" stroke="#9a6a34" stroke-width="1.8"/>'],
    ['Peixe assado', '<ellipse cy="-2" rx="20" ry="5" fill="#b5673a" ' + K + '/><path d="M-13 -7 Q-2 -17 10 -7 L17 -12 V-2 L10 -6 Q-2 2 -13 -7Z" fill="#c98f4e" ' + K + ' stroke-width="2"/><circle cx="-7" cy="-8" r="1.4" fill="#22303c"/><path d="M-1 -11 v7 M4 -10 v5" stroke="#8a5a2a" stroke-width="1.6"/>'],
    ['Figos', '<path d="M-18 -8 H18 Q15 2 0 2 Q-15 2 -18 -8Z" fill="#b5673a" ' + K + '/><path d="M-13 -8 q0 -8 5 -10 q6 3 5 10Z M-3 -8 q0 -9 5 -12 q6 4 5 12Z M6 -8 q0 -7 4 -9 q5 3 4 9Z" fill="#6a3f6a" ' + K + ' stroke-width="1.8"/>'],
    ['Água fresca', '<path d="M-9 0 Q-15 -10 -9 -20 Q-5 -24 -5 -30 H5 Q5 -24 9 -20 Q15 -10 9 0Z" fill="#c27c4a" ' + K + '/><path d="M8 -23 Q16 -24 12 -13" fill="none" stroke="#22303c" stroke-width="2.6"/><ellipse cy="-30" rx="5" ry="2" fill="#6fb7e0" ' + K + ' stroke-width="1.6"/>'],
    ['Queijo de cabra', '<ellipse cy="-1" rx="19" ry="4.6" fill="#c9a064" ' + K + '/><path d="M-13 -3 V-12 Q0 -17 13 -12 V-3 Q0 2 -13 -3Z" fill="#fbf3d8" ' + K + '/><path d="M-13 -12 Q0 -7 13 -12" stroke="#d9c99a" stroke-width="1.8" fill="none"/>']];
  const ESTEIRA = '<path d="M62 168 H258 L278 196 H42Z" fill="#a8763f" ' + K + '/><path d="M58 175 H262 M53 182 H267 M47 189 H273" stroke="#8a5a2a" stroke-width="1.6"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: PRAIA() + g(34, 186, POVO(0, 1.15)) + g(70, 180, POVO(1, 1.1, 'segura')) + g(290, 188, POVO(2, 1.15, 'baixo', true)) + g(128, 192, JESUS(1.6, 'abertos')) + g(208, 194, JOELHOS(JAIRO(1, 'ora'), '#3f6a8a', 1.5)),
        titulo: T('Um pai aflito'), fala: T('Jesus chegou de barco, e muita gente se juntou em volta dele na praia. Então veio Jairo, um dos chefes da sinagoga, a casa onde o povo se reunia para ouvir a palavra de Deus. Ele se ajoelhou aos pés de Jesus.'), ref: 'Marcos 5:21-22', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PRAIA() + g(112, 194, JESUS(1.7, 'segura')) + g(204, 194, JOELHOS(JAIRO(1, 'abertos'), '#3f6a8a', 1.6)) + g(286, 186, POVO(1, 1.1, 'baixo', true)),
        sub: T('O pedido de Jairo'), pergunta: T('Jairo tinha uma filha única, de uns doze anos, e ela estava muito doente. O que ele pediu a Jesus?'),
        opcoes: [T('"Venha e ponha as mãos sobre ela, para que ela viva"'), T('"Ensine-me a ser famoso"'), T('"Dê-me um barco novo"')], certa: 0, ref: 'Marcos 5:23',
        explica: T('Jairo era um homem importante, mas não teve vergonha de pedir ajuda. E Jesus foi com ele na mesma hora.') });
      if (!c.vivo()) return;
      const NG = [3, 4, 5][nv], px = (i) => NG === 3 ? [130, 190, 250][i] : NG === 4 ? [118, 168, 218, 268][i] : [112, 152, 192, 232, 272][i];
      await Painel.tocar(el, { sub: T('A caminho da casa'), ref: 'Marcos 5:24', titulo: T('Abra caminho na multidão'), total: NG,
        texto: T('Todo mundo queria ficar perto de Jesus, e a rua ficou apertada. Toque em cada pessoa para ela dar passagem.'),
        fim: { titulo: T('O caminho está livre'), texto: T('No meio da multidão, Jesus ainda parou para curar uma mulher que estava doente havia doze anos. Ninguém é pequeno demais para ele.') },
        desenho: (n, feitos) => ({
          fundo: RUA() + feitos.map((i) => g(px(i), 152, POVO(i, .82, 'baixo', i % 2 === 0))).join('') + g(n >= NG ? 200 : 66, 195, JESUS(1.45, n >= NG ? 'abertos' : 'baixo')) + g(n >= NG ? 262 : 28, 194, JAIRO(1.35, 'aponta', false)),
          alvos: Array.from({ length: NG }, (_, i) => ({ i, nome: T('Pessoa {n}', { n: i + 1 }), area: [px(i) - 20, 116, 40, 80], svg: g(px(i), 194, POVO(i, 1.28, i % 2 ? 'segura' : 'baixo', i % 2 === 0)) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: RUA('gold') + g(58, 194, RECADO(1.4, 'aponta')) + g(134, 194, JAIRO(1.5, 'ora', false, 1)) + g(208, 194, JESUS(1.65, 'segura', true)) + g(280, 192, PEDRO(1.35, 'baixo', true)),
        sub: T('A notícia mais triste'), pergunta: T('Vieram pessoas da casa de Jairo e disseram: "Sua filha morreu. Não incomode mais o Mestre." O que Jesus disse a Jairo?'),
        opcoes: [T('"Não tenha medo; apenas creia"'), T('"Agora é tarde demais"'), T('"Você devia ter vindo antes"')], certa: 0, ref: 'Marcos 5:35-36',
        explica: T('Jesus não deixou Jairo sozinho com o seu medo. Ele continuou andando ao lado dele até em casa.') });
      if (!c.vivo()) return;
      const ENTRA = [['Pedro', PEDRO], ['Tiago', TIAGO], ['João', JOAO], ['O pai', JAIRO], ['A mãe', MAE]], NE = [3, 5, 5][nv];
      const ex = (i) => [22, 60, 98, 272, 302][i];
      const dx = (i) => [187, 239, 213, 200, 226][i], dy = (i) => i < 3 ? 134 : 152;
      await Painel.tocar(el, { sub: T('Na casa de Jairo'), ref: 'Lucas 8:51-54', titulo: T('Quem entrou com Jesus?'), total: NE,
        texto: nv === 0 ? T('A casa estava cheia de gente chorando. Jesus disse: "A menina não está morta, ela dorme." Muitos riram dele. Jesus levou com ele três discípulos. Toque em cada um para entrar.') : T('A casa estava cheia de gente chorando. Jesus disse: "A menina não está morta, ela dorme." Muitos riram dele. Jesus só deixou entrar Pedro, Tiago, João, o pai e a mãe. Toque em cada um.'),
        fim: { titulo: T('A porta se fechou'), texto: T('Dentro do quarto ficaram só Jesus, os pais e os três discípulos. Ficou tudo em silêncio.') },
        desenho: (n, feitos) => ({
          fundo: FRENTE + feitos.slice().sort((a, b) => a - b).map((i) => g(dx(i), dy(i), ENTRA[i][1](.9, 'baixo', i % 2 === 1))).join('') + g(142, 195, JESUS(1.5, 'aponta')),
          alvos: ENTRA.slice(0, NE).map((e, i) => ({ i, nome: T(e[0]), area: [ex(i) - 19, 118, 38, 78], svg: g(ex(i), 194, e[1](1.22, 'baixo', ex(i) > 200)) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: QUARTO(false) + '<circle cx="146" cy="120" r="80" fill="#fff3b0" opacity=".16"/>' + g(40, 176, JAIRO(1.35, 'ora')) + g(284, 178, MAE(1.35, 'ora', true)) + g(196, 182, JESUS(1.62, 'ora')) + CAMA(182, 192, 1.25, true),
        sub: T('"Talita cumi"'), titulo: T('Monte o que Jesus disse'), texto: T('Jesus pegou a mão da menina e falou com ela em aramaico, a língua que se usava em casa. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Menina,'), T('eu lhe digo:'), T('levante-se!')] : [T('"Talita cumi!"'), T('Isso quer dizer:'), T('Menina,'), T('eu lhe digo:'), T('levante-se!')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: QUARTO(true) + D.raios(160, 96, '#fff', .28) + CAMA(254, 160, .86, false) + g(108, 194, JESUS(1.6, 'abertos')) + g(166, 194, MENINA(1.32, 'cima')) + g(226, 194, JAIRO(1.5, 'cima')) + g(282, 194, MAE(1.45, 'cima', true)) + g(40, 192, PEDRO(1.35, 'cima')),
        titulo: T('Ela se levantou!'), fala: T('Na mesma hora a menina se levantou e começou a andar! Os pais ficaram maravilhados. O quarto que estava triste se encheu de alegria.'), ref: 'Marcos 5:42' });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv], cx = (i) => NC === 3 ? [60, 160, 260][i] : NC === 4 ? [44, 122, 198, 276][i] : [34, 97, 160, 223, 286][i], mx = (i) => NC === 3 ? [100, 160, 220][i] : NC === 4 ? [88, 136, 184, 232][i] : [76, 120, 162, 204, 246][i];
      await Painel.tocar(el, { sub: T('Jesus pensa em tudo'), ref: 'Marcos 5:43', titulo: T('Prepare a comida da menina'), total: NC,
        texto: T('Jesus mandou que dessem de comer à menina. A Bíblia não conta o que ela comeu, mas estas eram comidas daquele tempo. Toque em cada uma para servir.'),
        fim: { titulo: T('Bom apetite!'), texto: T('Depois de um milagre tão grande, Jesus ainda se lembrou de que ela estava com fome. Ele cuida das coisas grandes e das pequenas.') },
        desenho: (n, feitos) => ({
          fundo: QUARTO(true) + g(74, 160, MAE(1.28, 'segura')) + g(160, 164, MENINA(1.16, n >= NC ? 'cima' : 'ora')) + g(238, 160, JAIRO(1.3, n >= NC ? 'abertos' : 'baixo', true)) + ESTEIRA + feitos.map((i) => g(mx(i), 188, COMIDA[i][1])).join('') ,
          alvos: Array.from({ length: NC }, (_, i) => ({ i, nome: T(COMIDA[i][0]), area: [cx(i) - 25, 26, 50, 50], svg: '<circle cx="' + cx(i) + '" cy="52" r="24" fill="#fff8e4" stroke="#22303c" stroke-width="2" stroke-dasharray="5 4"/>' + g(cx(i), 59, '<g transform="scale(.84)">' + COMIDA[i][1] + '</g>') })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const pares = [
        [T('Jairo pediu ajuda a Jesus'), T('Posso orar por quem está doente'), T('Jairo contou a Jesus o que mais doía no coração dele.'), 'Marcos 5:22-23'],
        [T('Jairo ouviu uma notícia triste'), T('Jesus anda comigo quando tenho medo'), T('Jesus disse: "Não tenha medo; apenas creia." E foi com ele até o fim.'), 'Marcos 5:36'],
        [T('Jesus pegou a mão da menina'), T('Jesus é forte e também carinhoso'), T('Ele falou com ela com ternura: "Menina, levante-se!"'), 'Marcos 5:41'],
        [T('Jesus mandou dar comida a ela'), T('Posso cuidar das pequenas necessidades dos outros'), T('Um prato de comida também é um jeito de amar.'), 'Marcos 5:43']];
      erros += await Painel.ligar(el, { arte: RUA('day') + g(76, 194, JAIRO(1.5, 'segura')) + g(128, 194, MENINA(1.22, 'cima')) + g(180, 194, MAE(1.45, 'segura')) + g(250, 194, JESUS(1.6, 'abertos', true)),
        sub: T('Para guardar no coração'), titulo: T('Ligue a história à nossa vida'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('jairo'); Progresso.lugar('Cafarnaum'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: PRAIA('gold') + D.raios(160, 70, '#fff', .3) + g(92, 194, JAIRO(1.6, 'cima')) + g(154, 194, MENINA(1.35, 'cima')) + g(222, 194, JESUS(1.75, 'abertos')),
        titulo: T('Jesus segura a nossa mão'), texto: T('Às vezes oramos, e a cura não vem logo. Mesmo assim, Jesus continua ao nosso lado. E ele prometeu vida para sempre com Deus a quem crê nele.'),
        verso: T('Não tenha medo; apenas creia.'), ref: 'Marcos 5:36', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
