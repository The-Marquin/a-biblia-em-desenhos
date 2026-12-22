/* Davi e Jônatas (1 Samuel 18–20; 2 Samuel 1 e 9). Aventura em etapas:
   1. A aliança dos dois amigos (18:1-3). 2. Jônatas dá a Davi o manto, a espada, o arco e o cinto (18:4), com Painel.tocar.
   3. Jônatas defende Davi diante de Saul (19:1-7). 4. O sinal das flechas (20:18-22). 5. As três flechas (20:35-39), com Painel.tocar.
   6. A despedida e a promessa (20:41-42), com Painel.montar. 7. Davi, já rei, procura alguém da família de Jônatas (2 Samuel 9:1-5).
   8. Mefibosete à mesa do rei (9:6-13).
   Época: reinado de Saul, por volta de 1000 a.C. O arco e a espada de Jônatas eram armas de príncipe; dá-las a Davi foi uma grande honra. */
Jogos.registrar('davi-jonatas', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const DAVI = (s, a, f) => D.P(0, 0, { c: '#d9b56a', b: '#8a5a32', h: '#b5562a', k: 1, a: a || 'baixo', s: s || .9, f });
  const REI = (s, a, f) => D.P(0, 0, { c: '#7a2f5a', b: '#d9b13b', h: '#8a4526', k: 1, d: true, r: 1, a: a || 'baixo', s: s || .9, f });
  const JONATAS = (s, a, f, sem) => D.P(0, 0, { c: sem ? '#e6dcc4' : '#3f6b57', b: sem ? 0 : '#d9b13b', k: 1, h: 0, d: true, a: a || 'baixo', s: s || .94, f });
  const SAUL = (s, a, f) => D.P(0, 0, { c: '#8a3a2a', b: '#d9b13b', k: 1, h: 1, d: true, r: 1, a: a || 'baixo', s: s || .94, f });
  const MEFI = (s, a, f) => D.P(0, 0, { c: '#6a8a9a', b: '#a08a5a', k: 1, h: 0, d: true, a: a || 'baixo', s: s || .8, f });
  const MANTO = (x, y) => g(x, y, '<path d="M-8 -24 Q0 -18 8 -24 L17 10 Q0 16 -17 10Z" fill="#3f6b57" ' + K + '/><path d="M-3 -21 L-7 12 M4 -21 L8 12" stroke="#d9b13b" stroke-width="2"/>');
  const ESPADA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-2.6 -26 L0 -31 L2.6 -26 V4 H-2.6Z" fill="#cfd8de" ' + K + ' stroke-width="1.8"/><path d="M-8 5 H8" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M-8 5 H8" stroke="#d9b13b" stroke-width="3" stroke-linecap="round"/><path d="M0 7 V14" stroke="#6b4a2c" stroke-width="4.6" stroke-linecap="round"/></g>';
  const ARCO = (x, y, s, corda) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-5 -26 Q16 0 -5 26" fill="none" stroke="#22303c" stroke-width="6.4" stroke-linecap="round"/><path d="M-5 -26 Q16 0 -5 26" fill="none" stroke="#a0662f" stroke-width="3.4" stroke-linecap="round"/><path d="M-5 -26 L' + (corda ? -15 : -5) + ' 0 L-5 26" fill="none" stroke="#efe3c8" stroke-width="1.6"/></g>';
  const CINTO = (x, y) => g(x, y, '<path d="M-17 -6 Q0 6 17 -6 L15 4 Q0 14 -15 4Z" fill="#a0662f" ' + K + '/><rect x="-6" y="0" width="12" height="11" rx="2" fill="#ffc83a" ' + K + ' stroke-width="1.8"/>');
  /* flecha deitada, com a ponta para a direita (rot em graus) */
  const FLECHA = (x, y, rot, s) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + (s || 1) + ')"><path d="M-20 0 H14" stroke="#22303c" stroke-width="4.4" stroke-linecap="round"/><path d="M-20 0 H14" stroke="#c99a5a" stroke-width="2.2"/><path d="M12 -5 L23 0 L12 5Z" fill="#cfd8de" ' + K + ' stroke-width="1.6"/><path d="M-20 0 l-6 -5 h7 l6 5 l-6 5 h-7z" fill="#c94f4f" ' + K + ' stroke-width="1.4"/></g>';
  const PALACIO = '<rect width="320" height="200" fill="#e6d3ab"/>' + [36, 72, 108].map((y, r) => '<path d="M0 ' + y + ' H320 ' + [0, 1, 2, 3, 4, 5].map((i) => 'M' + (i * 64 + (r % 2 ? 32 : 6)) + ' ' + (y - 36) + ' V' + y).join(' ') + '" stroke="#c7ad7a" stroke-width="2" fill="none"/>').join('') + '<rect y="150" width="320" height="50" fill="#b08f60"/><rect y="150" width="320" height="3" fill="#fff" opacity=".2"/>' +
    [26, 294].map((x) => '<rect x="' + (x - 11) + '" y="16" width="22" height="136" fill="#d3bb8a" ' + K + '/><rect x="' + (x - 15) + '" y="10" width="30" height="10" fill="#c1a673" ' + K + '/>').join('') + D.fogo(70, 62, .5) + '<path d="M62 62 H78 L74 72 H66Z" fill="#7a5a34" ' + K + '/>';
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + D.morros(120, '#c9d49a', '#a8bf74') + D.chao(152, '#c7bd7c') + D.arbusto(306, 158, .9);
  /* a pedra de Ezel, com Davi escondido atrás */
  const EZEL = (x, davi) => (davi ? g(x + 6, 158, DAVI(.8, 'baixo')) : '') + g(x, 166, '<path d="M-34 2 Q-38 -26 -18 -32 Q0 -42 18 -32 Q38 -24 34 2Z" fill="#a39a8a" ' + K + '/><path d="M-20 -8 Q-10 -18 2 -12 M10 -22 L18 -10" stroke="#7d7566" stroke-width="2" fill="none"/>');
  const MENINO = (x, y, a, f) => g(x, y, D.P(0, 0, { c: '#c9774a', b: '#8a5a32', k: 2, h: 1, a: a || 'baixo', s: .56, f }));
  const MESA = '<path d="M84 158 H250 L260 170 H74Z" fill="#a8743c" ' + K + '/><path d="M92 170 V194 M242 170 V194" stroke="#22303c" stroke-width="8"/><path d="M92 170 V193 M242 170 V193" stroke="#8a5a32" stroke-width="4.4"/>' + D.cesto(164, 162, .72, true) + [112, 216].map((x) => '<ellipse cx="' + x + '" cy="161" rx="13" ry="3.6" fill="#efe3c8" ' + K + ' stroke-width="1.8"/><path d="M' + (x - 8) + ' 160 q8 -9 16 0z" fill="#c98a52" ' + K + ' stroke-width="1.6"/>').join('') + '<path d="M188 160 v-10 q-3 -4 4 -5 q7 1 4 5 v10z" fill="#b5673a" ' + K + ' stroke-width="1.8"/>';
  const MULETA = (x, y, rot) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><path d="M0 0 V-42 M-7 -42 H7" stroke="#22303c" stroke-width="5.6" stroke-linecap="round"/><path d="M0 0 V-42 M-7 -42 H7" stroke="#a0703f" stroke-width="2.8" stroke-linecap="round"/></g>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMPO() + D.arvore(48, 160, 1.3) + g(134, 194, JONATAS(1.12, 'aponta')) + g(196, 194, DAVI(1.02, 'abertos', true)),
        titulo: T('Dois grandes amigos'), fala: T('Depois que Davi venceu Golias, foi morar na casa do rei Saul. Jônatas, filho do rei, passou a amar Davi como a si mesmo, e os dois fizeram uma aliança de amizade.'), ref: '1 Samuel 18:1-3', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const TUDO = [[T('O manto'), MANTO], [T('A espada'), (x, y) => ESPADA(x, y + 4)], [T('O arco'), (x, y) => ARCO(x - 2, y, .85)], [T('O cinto'), CINTO]], NP = TUDO.length;
      await Painel.tocar(el, { sub: T('Presentes de príncipe'), ref: '1 Samuel 18:4', titulo: T('Tudo o que era dele'), total: NP,
        texto: T('Jônatas era o príncipe, mas quis honrar o amigo. Toque em cada presente para entregá-lo a Davi.'),
        fim: { titulo: T('Um presente de coração'), texto: T('Jônatas poderia ter inveja, porque o povo gostava muito de Davi. Em vez disso, deu ao amigo o que tinha de melhor.') },
        desenho: (n, feitos) => ({
          fundo: CAMPO() + (n >= NP ? '' : '<ellipse cx="160" cy="190" rx="76" ry="9" fill="#000" opacity=".12"/>') + g(44, 192, JONATAS(1.08, 'abertos', false, true)) +
            g(274, 192, (feitos.includes(0) ? '<path d="M-11 -42 Q0 -48 11 -42 L20 -2 Q0 5 -20 -2Z" fill="#3f6b57" ' + K + '/>' : '') + DAVI(1.08, n >= NP ? 'cima' : 'baixo', true) + (feitos.includes(3) ? '<path d="M-11.5 -25 Q0 -21 11.5 -25" stroke="#22303c" stroke-width="7.4" fill="none"/><path d="M-11.5 -25 Q0 -21 11.5 -25" stroke="#a0662f" stroke-width="4.4" fill="none"/><rect x="-3.6" y="-26" width="7.2" height="6.4" rx="1" fill="#ffc83a" stroke="#22303c" stroke-width="1.3"/>' : '') +
              (feitos.includes(1) ? '<g transform="rotate(16 12 -14)">' + ESPADA(13, -14, .62).replace('scale(0.62)', 'scale(.62 -.62)') + '</g>' : '') + (feitos.includes(2) ? '<g transform="rotate(180 -22 -24)">' + ARCO(-22, -24, .72) + '</g>' : '')),
          alvos: TUDO.map(([nome, f], i) => ({ i, nome, area: [82 + i * 40, 134, 38, 60], svg: f(101 + i * 40, 168) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PALACIO + g(218, 192, SAUL(1.16, 'aponta', true)) + g(112, 194, JONATAS(1.08, 'abertos')),
        sub: T('O ciúme do rei'), pergunta: T('Saul ficou com ciúme e queria matar Davi. O que Jônatas fez?'),
        opcoes: [T('Avisou Davi e falou bem dele ao pai'), T('Fingiu que não sabia de nada'), T('Contou a Saul onde Davi estava')], certa: 0, ref: '1 Samuel 19:1-7',
        explica: T('Jônatas lembrou ao pai todo o bem que Davi tinha feito. Um amigo de verdade defende o outro, mesmo quando é difícil.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO('dusk') + EZEL(236) + g(108, 194, JONATAS(1.1, 'aponta')) + g(164, 194, DAVI(1, 'segura', true)) + ARCO(82, 166, .8),
        sub: T('O sinal das flechas'), pergunta: T('Saul voltou a ficar furioso. Os amigos combinaram um sinal: Davi ficaria escondido perto da pedra de Ezel, e Jônatas atiraria flechas. Se ele gritasse ao menino "As flechas estão mais para lá!", o que Davi deveria fazer?'),
        opcoes: [T('Ir embora, porque havia perigo'), T('Voltar para o palácio'), T('Ajudar a procurar as flechas')], certa: 0, ref: '1 Samuel 20:18-22',
        explica: T('Se as flechas estivessem "mais para cá", tudo estaria bem. "Mais para lá" queria dizer: vá embora, o Senhor o envia.') });
      if (!c.vivo()) return;
      const POUSO = [[212, 184, 58], [240, 190, 64], [268, 183, 56]];
      await Painel.tocar(el, { sub: T('Na manhã seguinte'), ref: '1 Samuel 20:35-39', titulo: T('As três flechas'), total: 3,
        texto: T('Davi está escondido, e o menino corre na frente. Toque em Jônatas para atirar as flechas para além do menino.'),
        fim: { titulo: T('"As flechas estão mais para lá!"'), texto: T('Jônatas gritou, e o menino juntou as flechas sem saber de nada. Só Davi entendeu o sinal: ele precisava fugir.') },
        desenho: (n) => {
          const ultima = n ? POUSO[n - 1] : null, fim = n >= 3;
          const jon = g(44, 192, JONATAS(1.08, 'aponta')) + ARCO(70, 140, .72, !fim) + (fim ? '' : FLECHA(70, 140, -18, .8));
          return { fundo: CAMPO('dawn') + EZEL(282, true) + MENINO(156, 192, fim ? 'cima' : 'abertos') + POUSO.slice(0, n).map((p, i) => i === n - 1 ? '<g><animateTransform attributeName="transform" type="translate" from="' + (70 - p[0]) + ' ' + (140 - p[1]) + '" to="0 0" dur=".4s"/>' + FLECHA(p[0], p[1] - 6, p[2], .8) + '</g>' : FLECHA(p[0], p[1] - 6, p[2], .8)).join('') + (fim && ultima ? jon : ''),
            alvos: [{ i: n, nome: T('Jônatas'), area: [18, 122, 78, 74], svg: jon }] };
        } });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CAMPO('dawn') + EZEL(264) + g(132, 194, JONATAS(1.12, 'abertos')) + g(170, 194, DAVI(1.04, 'abertos', true)),
        sub: T('A despedida'), titulo: T('Monte a promessa dos amigos'), texto: T('Quando o menino foi embora, Davi saiu de trás da pedra. Os dois se abraçaram e choraram. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('O Senhor'), T('esteja entre mim e você'), T('para sempre.')] : [T('O Senhor esteja'), T('entre mim e você,'), T('entre os meus filhos'), T('e os seus filhos,'), T('para sempre.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: PALACIO + g(172, 192, REI(1.16, 'abertos')) + g(90, 194, D.P(0, 0, { c: '#8a7a5a', b: '#5a4a3a', k: 2, h: 3, d: true, a: 'segura', s: .92 })),
        titulo: T('Anos depois'), quem: T('Davi'), fala: T('Jônatas morreu numa batalha, e Davi chorou muito por ele. Quando já era rei, Davi perguntou: "Ficou alguém da família de Saul? Quero ser bondoso com ele por causa de Jônatas."'), ref: '2 Samuel 9:1', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PALACIO + g(214, 192, REI(1.14, 'abertos', true)) + MULETA(122, 194, 10) + g(98, 194, MEFI(.92, 'ora')),
        sub: T('O filho de Jônatas'), pergunta: T('Jônatas tinha um filho, Mefibosete, que não podia andar direito porque se machucou quando era pequeno. Ele chegou com medo diante do rei. O que Davi fez?'),
        opcoes: [T('Devolveu as terras da família e o convidou para comer sempre à sua mesa'), T('Mandou que ele trabalhasse no palácio'), T('Deu a ele um pouco de pão e se despediu')], certa: 0, ref: '2 Samuel 9:6-7',
        explica: T('Davi disse: "Não tenha medo." Ele cumpriu a promessa feita ao amigo, e Mefibosete foi tratado como um dos filhos do rei.') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('jonatas'); Progresso.personagem('davi'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: PALACIO + g(208, 184, REI(1.1, 'abertos', true)) + g(128, 184, MEFI(1, 'abertos')) + MULETA(74, 190, -14) + MESA,
        titulo: T('Um amigo que cumpre a promessa'), texto: T('Jônatas amou Davi sem inveja, e Davi não se esqueceu dele. Podemos ser amigos assim: leais, sinceros e prontos para ajudar.'),
        verso: T('Em todo tempo ama o amigo, e na hora da dificuldade nasce o irmão.'), ref: 'Provérbios 17:17', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
