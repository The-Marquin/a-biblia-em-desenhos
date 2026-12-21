/* Complete a imagem: cada cena de uma história bíblica está sem uma parte (o círculo tracejado).
   A pessoa escolhe a peça que falta entre desenhos; ao acertar, a cena aparece completa e a Bíblia conta o porquê.
   Usa Painel.escolha com opções desenhadas. */
Jogos.registrar('completar', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  /* peças: (x, y, s) com x, y no centro da peça */
  const PECA = {
    arco: (x, y, s) => D.arcoiris(x, y + 40 * s, 70 * s),
    funda: (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-22 -22 Q-14 4 -6 8 M22 -22 Q14 4 6 8" fill="none" stroke="#8a5a33" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-8 6 Q0 16 8 6 Q0 10 -8 6Z" fill="#a66a3a" ' + K + '/><circle cx="0" cy="6" r="6" fill="#a39a8a" ' + K + '/><circle cx="-2" cy="4" r="1.6" fill="#fff" opacity=".5"/></g>',
    tabuas: (x, y, s) => D.tabuas(x - 3 * s, y + 18 * s, s * 1.1),
    peixe: (x, y, s) => D.baleia(x - 14 * s, y, s * .55),
    estrela: (x, y, s) => D.estrela(x, y, 16 * s, '#ffe680'),
    pomba: (x, y, s) => D.pomba(x, y, .9 * s),
    fogo: (x, y, s) => D.fogo(x, y + 18 * s, 1.3 * s),
    leao: (x, y, s) => D.leao(x + 26 * s, y + 20 * s, .6 * s, true) + D.leao(x - 14 * s, y + 24 * s, .75 * s),
    cesto: (x, y, s) => D.cesto(x, y + 8 * s, .8 * s) + '<g transform="translate(' + x + ' ' + (y - 4 * s) + ') scale(' + s + ')"><circle cx="0" cy="-2" r="5" fill="#f3c9a0" stroke="#22303c" stroke-width="1.6"/></g>',
    manjedoura: (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-26 14 L-18 -4 H18 L26 14" fill="none" stroke="#7a4a24" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M-20 -4 H20 L16 8 H-16Z" fill="#a66a3a" ' + K + '/><path d="M-22 -4 q6 -6 10 -2 q4 -6 10 -1 q5 -6 10 -1 q5 -5 14 2" fill="#f4d03f" stroke="#c9a24a" stroke-width="1.4"/>' +
      '<ellipse cx="0" cy="-8" rx="12" ry="6" fill="#fbf6ea" ' + K + ' stroke-width="1.8"/><circle cx="-9" cy="-10" r="5" fill="#f3c9a0" stroke="#22303c" stroke-width="1.6"/></g>'
  };
  /* [peça, nome da peça, onde fica na cena (x, y, escala, raio do buraco), cena sem a peça, pergunta, explicação, referência] */
  const ITENS = [
    ['arco', 'O arco-íris', [160, 44, 1.3, 40], () => D.ceu('day') + D.nuvem(40, 40, .8) + D.morros(120, '#9c8a70', '#7f6e56') + D.chao(160, '#8cc56b') + D.barco(110, 120, 1.1, false) +
      '<path d="M70 106 H150 V86 H70Z" fill="#a66a3a" stroke="#22303c" stroke-width="2.4"/>' + D.P(210, 186, { c: '#a0784a', k: 1, h: 3, d: '#e8e2d6', a: 'cima', s: .7 }) + D.pomba(250, 110, .5, true) + D.ovelha(260, 188, .7) + D.elefante(286, 186, .55),
      'O que Deus pôs nas nuvens como sinal da sua aliança com Noé?', 'Deus prometeu que nunca mais haveria um dilúvio para destruir a terra. O arco-íris lembra essa promessa.', 'Gênesis 9:13'],
    ['funda', 'A funda e a pedra', [110, 164, 1, 26], () => D.ceu('day') + D.morros(110, '#c9b98a', '#b5a47a') + D.chao(150, '#c9b27a') +
      D.P(90, 186, { c: '#c96f4a', k: 1, h: 1, a: 'aponta', s: .85 }) + D.ovelha(40, 190, .6) +
      D.P(240, 190, { c: '#7a7a7a', b: '#c9a24a', k: 2, h: 3, d: true, a: 'cajado', s: 1.55, f: true }),
      'O que Davi usou para vencer o gigante Golias?', 'Davi não confiou na armadura do rei Saul. Ele foi em nome do Senhor, com uma funda e uma pedra lisa do riacho.', '1 Samuel 17:45-50'],
    ['tabuas', 'As tábuas da Lei', [160, 162, .9, 28], () => D.ceu('storm') + '<path d="M0 200 L110 60 L160 30 L210 60 L320 200Z" fill="#8a7a66" stroke="#22303c" stroke-width="2.4"/>' + D.nuvemEscura(160, 34, 1.2) +
      D.P(160, 196, { c: '#c98a52', b: '#7a4a24', k: 1, h: 3, d: '#e8e2d6', a: 'segura', s: 1 }),
      'O que Moisés trouxe do monte Sinai?', 'Deus escreveu os Dez Mandamentos em duas tábuas de pedra e as entregou a Moisés no monte.', 'Êxodo 31:18'],
    ['peixe', 'O grande peixe', [170, 156, 1, 40], () => D.ceu('storm') + D.mar(110, '#2c5f8f') + D.barco(240, 108, .7) + D.P(150, 124, { c: '#7a9a5a', k: 1, h: 1, d: true, a: 'cima', s: .55 }),
      'O que Deus mandou para engolir Jonas no mar?', 'Jonas ficou três dias e três noites dentro do peixe. Lá dentro ele orou, e Deus o salvou.', 'Jonas 1:17'],
    ['estrela', 'A estrela', [170, 40, 1, 24], () => D.ceu('night') + D.estrelas(20, 2, 80) + D.morros(130, '#3c4f72', '#2c3c5a') + D.chao(160, '#4a5a3e') + D.casa(130, 170, 70, 50, '#d9c08a') +
      D.camelo(60, 186, .8) + D.P(250, 190, { c: '#6a5acd', r: true, k: 2, h: 0, d: true, a: 'segura', s: .7, f: true }) + D.P(282, 192, { c: '#c94f4f', u: '#ffc83a', k: 3, h: 3, d: true, s: .7, f: true }),
      'O que guiou os magos até a casa onde estava o menino Jesus?', 'A estrela foi adiante deles até parar sobre o lugar onde estava o menino. Eles se alegraram muito.', 'Mateus 2:9-10'],
    ['pomba', 'A pomba', [160, 50, 1, 24], () => D.ceu('day') + D.raios(160, 0, '#fff7c2', .3) + D.morros(110, '#a9c27c', '#8aab62') + D.mar(150, '#4aa3d8') +
      D.J(160, 186, { a: 'ora', s: .8 }) + D.P(214, 186, { c: '#8a6a3a', k: 1, h: 3, d: true, a: 'abertos', s: .8, f: true }),
      'Quando Jesus foi batizado, o Espírito de Deus desceu sobre ele como o quê?', 'Os céus se abriram e uma voz disse: "Este é o meu Filho amado, de quem eu me agrado."', 'Mateus 3:16-17'],
    ['fogo', 'O fogo do céu', [160, 120, 1, 28], () => D.ceu('day') + D.raios(160, -20, '#ffe08a', .3) + D.morros(120, '#a9c27c', '#8aab62') + D.chao(160, '#b5a47a') +
      [-36, -18, 0, 18, 36].map((dx, k) => D.pedra(160 + dx, 166 - (k % 2) * 4, 11, '#a39a8a')).join('') + '<path d="M128 150 H192 M132 144 H188" stroke="#7a4a24" stroke-width="5" stroke-linecap="round"/>' +
      D.P(70, 192, { c: '#8a6a4a', b: '#5e4a3c', k: 1, h: 3, d: true, a: 'cima', s: .8 }) + D.P(262, 194, { c: '#c94f4f', k: 2, h: 0, s: .6, a: 'cima' }) + D.P(290, 194, { c: '#5a7a9a', k: 0, h: 1, s: .6, a: 'cima', f: true }),
      'O que desceu do céu quando Elias orou no monte Carmelo?', 'Elias orou, e o fogo do Senhor caiu e queimou o sacrifício. O povo disse: "O Senhor é Deus!"', '1 Reis 18:38-39'],
    ['leao', 'Os leões', [220, 150, 1, 34], () => '<rect width="320" height="200" fill="#5a4a3a"/><path d="M0 0 H320 V60 Q160 20 0 60Z" fill="#3a2e24"/><circle cx="160" cy="18" r="16" fill="#9ec9ea" stroke="#22303c" stroke-width="2.4"/>' +
      D.chao(170, '#7a6a55') + D.P(110, 186, { c: '#3a6aa0', b: '#c9a24a', k: 2, h: 0, d: true, a: 'ora', s: .9 }) + D.P(160, 150, { c: '#fff', w: true, k: 0, h: 0, a: 'abertos', s: .6 }),
      'Que animais Deus impediu de fazer mal a Daniel?', 'Deus mandou o seu anjo fechar a boca dos leões, e Daniel saiu da cova sem nenhum ferimento.', 'Daniel 6:22'],
    ['cesto', 'O cestinho', [170, 158, 1, 26], () => D.ceu('day') + D.morros(110, '#d9c08a', '#c9b27a') + D.mar(140, '#4aa3d8') +
      [30, 46, 62, 250, 266, 282, 298].map((x) => '<path d="M' + x + ' 160 Q' + (x - 4) + ' 120 ' + (x + 2) + ' 100" stroke="#6f9a4a" stroke-width="3" fill="none"/><ellipse cx="' + (x + 2) + '" cy="100" rx="3" ry="8" fill="#a0703f"/>').join('') +
      D.P(96, 130, { c: '#c96f4a', m: true, k: 1, h: 2, a: 'segura', s: .6 }),
      'Onde a mãe de Moisés colocou o bebê, no rio Nilo?', 'Ela fez um cestinho de junco, passou betume para não entrar água e o pôs entre os juncos. A filha do faraó o encontrou.', 'Êxodo 2:3'],
    ['manjedoura', 'A manjedoura', [160, 170, 1, 28], () => '<rect width="320" height="200" fill="#c9a06a"/><path d="M0 40 L160 10 L320 40" fill="none" stroke="#7a4a24" stroke-width="8"/>' +
      '<rect y="150" width="320" height="50" fill="#a87a4a"/>' +
      D.P(110, 186, { c: '#5a8acb', v: '#3a6aa0', m: true, k: 1, a: 'ora', s: .85 }) + D.P(214, 188, { c: '#a0784a', b: '#5e4a3c', k: 1, h: 1, d: true, a: 'cajado', s: .9, f: true }) + D.ovelha(270, 192, .7, true) + D.jumento(40, 192, .7),
      'Onde Maria deitou o menino Jesus quando ele nasceu?', 'Não havia lugar para eles na hospedaria. Maria envolveu o bebê em panos e o deitou numa manjedoura, onde os animais comiam.', 'Lucas 2:7']
  ];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    const lista = c.sortear(ITENS, [6, 8, 10][nv]);
    let erros = 0;
    const buraco = (o) => '<g><circle cx="' + o[0] + '" cy="' + o[1] + '" r="' + o[3] + '" fill="#fffaf0" opacity=".85" stroke="#22303c" stroke-width="2.6" stroke-dasharray="7 5"/>' +
      '<text x="' + o[0] + '" y="' + (o[1] + Math.min(o[3] * .45, 14)) + '" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="' + Math.min(o[3], 34) + '" fill="#22303c">?</text></g>';
    const ESC = { arco: 1.5, funda: 2.9, tabuas: 3.2, peixe: 2, estrela: 4, pomba: 3.4, fogo: 3, leao: 2.8, cesto: 4.2, manjedoura: 3.4 };
    const opcao = (k) => '<rect width="320" height="200" fill="#fbf6ea"/>' + PECA[k](160, 100, ESC[k]);
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(150, '#c9b27a') + D.rolo(160, 110, 1.6) + buraco([250, 70, 0, 26]),
        titulo: T('Complete a imagem'), fala: T('Em cada desenho de uma história da Bíblia está faltando uma parte. Descubra qual é e toque na peça certa.'), botao: T('Começar') });
      for (let n = 0; n < lista.length; n++) {
        if (!c.vivo()) return;
        const [k, nome, onde, cena, perg, expl, ref] = lista[n];
        const outros = c.sortear(ITENS.filter((x) => x[0] !== k), nv === 0 ? 2 : 3);
        const opcoes = [{ t: T(nome), svg: opcao(k) }].concat(outros.map((x) => ({ t: T(x[1]), svg: opcao(x[0]) })));
        const completa = () => D.cena(cena() + PECA[k](onde[0], onde[1], onde[2]), T(nome));
        erros += await Painel.escolha(el, {
          topo: Painel.placar([[T('Imagem'), (n + 1) + '/' + lista.length]]),
          arte: cena() + buraco(onde), pergunta: T(perg), opcoes, certa: 0, explica: T(expl), ref,
          seguir: n < lista.length - 1 ? T('Próxima imagem') : T('Continuar'),
          aoAcertar: () => { const a = el.querySelector('.jg-arte'); if (a) { a.innerHTML = completa(); a.classList.add('completa'); } }
        });
      }
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, pontos: Math.max(0, lista.length * 10 - erros * 3),
        arte: ITENS[9][3]() + PECA.manjedoura(160, 170, 1),
        titulo: T('Olhos atentos'), texto: T('Você completou {n} imagens da Bíblia. Cada detalhe conta uma parte da história de Deus com o seu povo.', { n: lista.length }),
        verso: T('Desvenda os meus olhos, para que eu veja as maravilhas da tua lei.'), ref: 'Salmos 119:18', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
