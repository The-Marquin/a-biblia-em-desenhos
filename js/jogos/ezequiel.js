/* Ezequiel e o vale dos ossos (Ezequiel 1; 36–37). Aventura em etapas:
   1. Longe de casa (1:1-3). 2. Sem esperança (37:11). 3. A visão do vale (37:1-3). 4. A resposta de Ezequiel (37:3).
   5. Os ossos se juntam (37:4-8), com Painel.tocar. 6. O chamado ao Espírito (37:9), com Painel.montar.
   7. Os quatro ventos (37:9-10), com Painel.tocar. 8. O que a visão queria dizer (37:11-14). 9. Coração novo (36:26).
   10. A volta para casa (Esdras 1:1-3). 11. O que quer dizer, com Painel.ligar.
   Desenho sóbrio: poucos ossos, claros e simples, sem crânios; as pessoas aparecem deitadas, como quem dorme. Era uma visão.
   Época: 593 a 571 a.C., entre os judeus levados para a Babilônia, junto ao canal Quebar: casas de tijolo de barro, tamareiras,
   canais e, ao longe, o zigurate. Na mesma língua, "espírito", "vento" e "fôlego" são uma palavra só (ruach). */
Jogos.registrar('ezequiel', (() => {
  const D = window.D, E = window.EPOCA, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  const O_EZ = { c: '#f1ead6', b: '#7a4a8a', d: '#8d867c', h: 3, k: 1, u: '#d9c9a8' };
  const EZEQUIEL = (s, a, f) => D.P(0, 0, Object.assign({}, O_EZ, { a: a || 'baixo', s, f }));
  const COR = ['#4f7a9a', '#a8683a', '#6b8a5a', '#8a5a7a', '#c9a24a', '#7f6bb0'];
  const POVO = (i, s, a, f, o) => D.P(0, 0, { c: COR[i % 6], b: '#5a3a1c', m: i % 2, v: i % 2 ? '#e9d8b4' : 0, k: (i + 1) % 3, h: i % 3, d: i % 4 === 0, a: a || 'baixo', s, f, o });
  /* o canal Quebar, na planície da Babilônia */
  const QUEBAR = (ceu) => D.ceu(ceu || 'day') + g(262, 106, .8, '<path d="M-60 0 V-16 H60 V0Z M-46 -16 V-32 H46 V-16Z M-32 -32 V-47 H32 V-32Z" fill="#cfa868" ' + K + '/><path d="M-16 -47 V-62 H16 V-47Z" fill="#4a7fb0" ' + K + '/><path d="M-9 0 L-5 -47 H5 L9 0Z" fill="#e7cc90" ' + F + '/>') + '<path d="M0 104 H320 V200 H0Z" fill="#a9b86a"/><path d="M0 104 H320" ' + K + '/>' +
    E.casa(20, 124, 44, 30, '#d3b076') + E.casa(70, 121, 32, 24, '#e0c48a') + E.casa(126, 122, 36, 28, '#c9a266') + D.palmeira(12, 128, .8) + D.palmeira(112, 128, .9) + D.palmeira(182, 126, .75) + D.palmeira(306, 128, .85) +
    '<path d="M0 126 Q160 118 320 128 V150 Q160 140 0 150Z" fill="#5b9fc4" ' + K + '/><path d="M40 136 q9 -3 18 0 M140 134 q9 -3 18 0 M236 138 q9 -3 18 0" stroke="#dff1fa" stroke-width="1.800" fill="none"/>' + E.falua(212, 140, .5) + '<path d="M0 150 Q160 140 320 150 V200 H0Z" fill="#d8c088" ' + K + '/>' + E.papiro(8, 156, .7) + E.papiro(314, 156, .7);
  const VALE = (ceu) => D.ceu(ceu || 'dusk') + '<path d="M0 116 Q40 60 96 92 Q132 112 160 114 Q196 112 230 88 Q280 54 320 104 V200 H0Z" fill="#a58c72" ' + K + '/><path d="M20 104 q30 -22 60 -4 M246 98 q30 -20 56 2" stroke="#8a7058" stroke-width="2.200" fill="none"/><path d="M0 128 Q160 112 320 128 V200 H0Z" fill="#cbb488" ' + K + '/><path d="M30 148 q20 -4 40 0 M196 142 q22 -4 44 0 M100 186 q24 -4 48 0" stroke="#af976a" stroke-width="2" fill="none"/>';
  const OSSO = (x, y, s, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ')"><path d="M-10 -2 Q-15 -7 -16 -2 Q-20 0 -16 3 Q-14 7 -10 3 H10 Q14 7 16 3 Q20 0 16 -2 Q15 -7 10 -2Z" fill="#f4eedd" stroke="#6b5f4c" stroke-width="1.800" stroke-linejoin="round"/></g>';
  const OSSOS = (x, y, s) => g(x, y, s, '<ellipse cy="5" rx="34" ry="7" opacity=".12"/>' + OSSO(-12, -2, .95, -24) + OSSO(12, 1, .95, 15) + OSSO(-3, 7, .9, 3) + OSSO(29, 7, .5, -38) + OSSO(-29, 7, .5, 24));
  /* a pessoa deitada, de olhos fechados, como quem dorme */
  const DORME = (i, x, y, s) => '<ellipse cx="' + (x - 26 * s) + '" cy="' + (y + 11 * s) + '" rx="' + 36 * s + '" ry="' + 5 * s + '" opacity=".16"/><g transform="translate(' + x + ' ' + y + ') rotate(-90)">' + POVO(i, s, 'segura', false, 1) + '</g>';
  const VENTO = (x, y, s, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + s + ')">' + [['#22303c', 6.4], ['#f4fbff', 3.4]].map(([a, b]) => '<path d="M-30 -4 H12 q12 0 12 -9 q0 -8 -8 -8 q-7 0 -7 6 M-22 5 H24 q9 0 9 8 q0 7 -7 7 q-6 0 -6 -5 M-34 14 H4" fill="none" stroke="' + a + '" stroke-width="' + b + '" stroke-linecap="round"/>').join('') + '</g>';
  const CORACAO = (x, y, s, c1, c2) => g(x, y, s, '<path d="M0 26 C-34 4 -30 -24 -12 -24 Q-3 -24 0 -14 Q3 -24 12 -24 C30 -24 34 4 0 26Z" fill="' + c1 + '" ' + K + '/>' + c2);
  const PEDRA = (x, y, s) => CORACAO(x, y, s, '#9a948a', '<path d="M-14 -12 l7 8 l-5 9 M10 -14 l-4 10 l8 6 M-2 6 l6 8" stroke="#6b665e" stroke-width="2.200" fill="none"/>');
  const VIVO = (x, y, s) => '<g class="an-pulsa"><circle cx="' + x + '" cy="' + y + '" r="' + 40 * s + '" fill="#fff3b0" opacity=".45"/></g>' + CORACAO(x, y, s, '#e0503f', '<path d="M-16 -10 q3 -8 10 -7" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: QUEBAR() + g(140, 195, 1, EZEQUIEL(1.7, 'segura')) + D.rolo(140, 148, .8) + g(56, 194, 1, POVO(0, 1.3, 'ora', false, 1)) + g(216, 194, 1, POVO(1, 1.3, 'ora', true, 1)) + g(266, 196, 1, POVO(2, 1.25, 'baixo', true, 1)),
        titulo: T('Ezequiel e o vale dos ossos'), fala: T('Ezequiel era sacerdote e morava longe de casa. O rei da Babilônia tinha levado muita gente de Judá para a terra dele. Ali, perto do rio Quebar, Deus chamou Ezequiel para ser profeta e falar ao povo.'), ref: 'Ezequiel 1:1-3', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: QUEBAR('dusk') + g(50, 194, 1, POVO(4, 1.4, 'ora', false, 1)) + g(112, 195, 1, POVO(3, 1.4, 'baixo', false, 1)) + g(174, 194, 1, POVO(5, 1.35, 'ora', false, 1)) + g(262, 195, 1, EZEQUIEL(1.55, 'baixo', true)),
        sub: T('Um povo triste'), pergunta: T('Jerusalém foi destruída, e o povo chorava longe da sua terra. O que eles diziam?'),
        opcoes: [T('"A nossa esperança acabou"'), T('"Aqui é muito melhor"'), T('"Vamos fazer uma festa"')], certa: 0, ref: 'Ezequiel 37:11',
        explica: T('Eles se sentiam secos por dentro, sem força e sem alegria. Mas Deus ouviu e tinha uma mensagem de esperança.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VALE('dusk') + E.luz(84, .28) + OSSOS(176, 144, .8) + OSSOS(256, 148, .85) + OSSOS(206, 176, 1) + OSSOS(284, 182, 1) + OSSOS(26, 154, .8) + g(92, 195, 1, EZEQUIEL(1.65, 'segura')),
        sub: T('Uma visão'), titulo: T('Um vale cheio de ossos secos'), quem: T('Deus'), fala: T('Filho do homem, estes ossos podem voltar a viver?'), ref: 'Ezequiel 37:1-3', botao: T('O que será que Ezequiel disse?') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: VALE('dusk') + E.luz(160, .3) + OSSOS(56, 152, .85) + OSSOS(268, 154, .9) + OSSOS(252, 186, 1) + OSSOS(58, 188, 1) + g(160, 196, 1, EZEQUIEL(1.8, 'abertos')),
        sub: T('Uma visão'), pergunta: T('Uma visão é como um sonho que Deus mostra para ensinar algo. O que Ezequiel respondeu a Deus?'),
        opcoes: [T('"Senhor Deus, só tu sabes"'), T('"Impossível, nem Deus consegue"'), T('"Não quero olhar"')], certa: 0, ref: 'Ezequiel 37:3',
        explica: T('Ezequiel não entendia como, mas sabia que para Deus nada é difícil demais.') });
      if (!c.vivo()) return;
      const NO = [3, 4, 5][nv], PO = [[118, 150], [218, 146], [258, 180], [156, 184], [286, 150]];
      await Painel.tocar(el, { sub: T('Fale a palavra de Deus'), ref: 'Ezequiel 37:4-8', titulo: T('"Ossos secos, ouçam!"'), total: NO,
        texto: T('Deus mandou Ezequiel falar aos ossos. Toque em cada monte de ossos para ver o que a palavra de Deus faz.'),
        fim: { titulo: T('Cada osso no seu lugar'), texto: T('Houve um barulho e um tremor, e os ossos se juntaram. Agora pareciam pessoas dormindo, mas ainda não respiravam.') },
        desenho: (n, feitos) => ({
          fundo: VALE(n >= NO ? 'dawn' : 'dusk') + PO.slice(0, NO).map(([x, y], i) => feitos.includes(i) ? DORME(i, x + 22, y, .82) : '').join('') + g(44, 196, 1, EZEQUIEL(1.55, n >= NO ? 'abertos' : 'aponta')),
          alvos: PO.slice(0, NO).map(([x, y], i) => ({ i, nome: T('Monte de ossos {n}', { n: i + 1 }), area: [x - 30, y - 18, 60, 34], svg: OSSOS(x, y, .85) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: VALE('dawn') + E.luz(70, .26) + PO.map(([x, y], i) => DORME(i, x + 22, y, .82)).join('') + g(44, 196, 1, EZEQUIEL(1.6, 'cima')),
        sub: T('Faltava o sopro da vida'), titulo: T('Monte o que Ezequiel falou'), texto: T('Deus mandou chamar o Espírito, que dá vida. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Vem dos quatro ventos,'), T('ó Espírito,'), T('para que eles vivam!')] : [T('Assim diz o Senhor Deus:'), T('Vem dos quatro ventos,'), T('ó Espírito,'), T('e sopra sobre eles,'), T('para que eles vivam!')] });
      if (!c.vivo()) return;
      const VT = [['O vento do norte', [116, 6, 88, 50], VENTO(160, 32, 1.05)], ['O vento do sul', [218, 154, 92, 46], VENTO(264, 177, 1.05)], ['O vento do leste', [234, 46, 84, 48], VENTO(276, 70, 1, 180)], ['O vento do oeste', [2, 46, 84, 48], VENTO(44, 70, 1)]];
      const GENTE = [[130, 140], [204, 156], [106, 172], [172, 140], [158, 156], [120, 187], [214, 140], [112, 156], [198, 172], [256, 140], [152, 172], [170, 187]];
      await Painel.tocar(el, { sub: T('O sopro de Deus'), ref: 'Ezequiel 37:9-10', titulo: T('Chame os quatro ventos'), total: 4,
        texto: T('Na língua de Ezequiel, a mesma palavra quer dizer vento, fôlego e espírito. Toque em cada vento e veja as pessoas se levantarem.'),
        fim: { titulo: T('Todos vivos!'), texto: T('O Espírito entrou neles, e eles viveram e ficaram em pé. Eram tantos que pareciam um exército enorme!') },
        desenho: (n, feitos) => ({
          fundo: VALE(n >= 4 ? 'gold' : 'dawn') + (n >= 4 ? D.raios(160, 70, '#fff', .3) : '') + GENTE.map(([x, y], i) => ({ x, y, i })).sort((a, b) => a.y - b.y).map(({ x, y, i }) => { const s = .5 + (y - 136) / 130; return i < n * 3 ? g(x, y + 6, 1, POVO(i, n >= 4 ? s * 1.15 : s, i % 3 ? 'cima' : 'abertos')) : DORME(i, x + 16, y, s * .82); }).join('') + (n >= 4 ? [[210, 192, 1], [250, 180, 2], [290, 190, 3]].map(([x, y, i]) => g(x, y + 4, 1, POVO(i, 1, 'cima', true))).join('') : '') + g(42, 197, 1, EZEQUIEL(1.5, 'cima')),
          alvos: VT.map((l, i) => ({ i, nome: T(l[0]), area: l[1], svg: l[2] })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: QUEBAR('dawn') + g(70, 195, 1, EZEQUIEL(1.7, 'aponta')) + g(156, 194, 1, POVO(1, 1.3, 'baixo', true)) + g(206, 196, 1, POVO(0, 1.35, 'segura', true)) + g(258, 194, 1, POVO(2, 1.25, 'cima', true)),
        sub: T('Deus explicou'), pergunta: T('O que a visão dos ossos queria dizer?'),
        opcoes: [T('Deus daria vida nova ao seu povo e o levaria de volta para casa'), T('O povo ia virar um exército para atacar a Babilônia'), T('Ezequiel devia procurar ossos')], certa: 0, ref: 'Ezequiel 37:11-14',
        explica: T('Os ossos secos eram o povo sem esperança. Deus prometeu: "Porei o meu Espírito em vocês, e vocês viverão."') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('dawn') + D.raios(236, 96, '#fff', .35) + '<path d="M0 156 Q160 142 320 156 V200 H0Z" fill="#a9c97a" ' + K + '/>' + PEDRA(84, 88, 1.7) + '<path d="M136 90 H176 M164 78 L178 90 L164 102" stroke="#22303c" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M136 90 H176 M164 78 L178 90 L164 102" stroke="#ffc83a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + VIVO(236, 88, 1.7) + g(160, 198, 1, EZEQUIEL(1.25, 'abertos')),
        sub: T('Outra promessa'), pergunta: T('Deus também prometeu tirar o coração de pedra. O que ele daria no lugar?'),
        opcoes: [T('Um coração novo, que ama a Deus'), T('Um coração de ouro'), T('Uma pedra maior')], certa: 0, ref: 'Ezequiel 36:26',
        explica: T('Coração de pedra é o que não quer ouvir a Deus. Só Deus pode mudar a gente por dentro.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('gold') + D.sol(60, 44, 18) + D.morros(112, '#d6cf9c', '#b9c47a') + D.muralha(196, 122, 112, 22, '#d9c08a') + D.casa(214, 100, 26, 22, '#ead3a2') + D.casa(246, 100, 30, 28, '#f1dcae') + '<path d="M0 134 Q160 120 320 134 V200 H0Z" fill="#dcc48a" ' + K + '/>' + g(48, 194, 1, POVO(0, 1.35, 'segura')) + g(94, 196, 1, POVO(1, 1.3, 'segura')) + g(134, 197, 1, POVO(3, .85, 'cima')) + D.jumento(198, 186, 1.35) + '<path d="M178 148 h30 l4 14 h-38Z" fill="#c9a064" ' + F + '/>' + g(268, 194, 1, POVO(4, 1.35, 'cima')),
        titulo: T('Deus cumpriu!'), fala: T('Anos depois, o rei Ciro deixou o povo voltar para a sua terra. Eles reconstruíram as casas, o templo e os muros. Deus fez o que tinha prometido.'), ref: 'Esdras 1:1-3', botao: T('Continuar') });
      if (!c.vivo()) return;
      const pares = [
        [T('Os ossos secos'), T('O povo sem esperança'), T('Eles diziam: "Os nossos ossos se secaram."'), 'Ezequiel 37:11'],
        [T('O vento que soprou'), T('O Espírito de Deus, que dá vida'), T('Foi o Espírito que fez as pessoas da visão viverem.'), 'Ezequiel 37:14'],
        [T('As pessoas em pé'), T('O povo vivo e forte outra vez'), T('Deus ia levantar o seu povo.'), 'Ezequiel 37:10'],
        [T('O coração de pedra'), T('Quem não quer ouvir a Deus'), T('Deus promete trocar esse coração por um novo.'), 'Ezequiel 36:26']];
      erros += await Painel.ligar(el, { arte: VALE('gold') + OSSOS(56, 168, 1.2) + VENTO(140, 60, 1.2) + g(200, 192, 1, POVO(4, 1.5, 'cima')) + PEDRA(276, 150, 1) + g(128, 195, 1, EZEQUIEL(1.55, 'abertos')),
        sub: T('Uma visão cheia de sentido'), titulo: T('O que cada coisa quer dizer?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('ezequiel'); Progresso.lugar('Babilônia'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: VALE('gold') + D.raios(160, 70, '#fff', .35) + g(160, 195, 1, EZEQUIEL(1.85, 'cima')) + g(56, 194, 1, POVO(1, 1.4, 'cima')) + g(104, 186, 1, POVO(2, 1.2, 'cima')) + g(218, 186, 1, POVO(0, 1.2, 'cima', true)) + g(266, 194, 1, POVO(3, 1.4, 'cima', true)),
        titulo: T('Para Deus há esperança!'), texto: T('Quando tudo parece seco e sem jeito, Deus pode dar vida nova. Se você estiver triste, fale com ele: o Espírito de Deus traz força e esperança.'),
        verso: T('Darei a vocês um coração novo e porei em vocês um espírito novo.'), ref: 'Ezequiel 36:26', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
