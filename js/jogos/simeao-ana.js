/* Simeão e Ana no templo (Lucas 2:21-40). Aventura em etapas:
   1. A viagem a Jerusalém (2:22-23). 2. As coisas da viagem, com Painel.tocar (a Bíblia não conta o que levaram; o texto diz isso).
   3. A oferta de quem tinha pouco (2:24; Levítico 12:8). 4. A promessa feita a Simeão (2:25-26). 5. Como ele soube (2:27).
   6. A oração de Simeão (2:28-32), com Painel.montar. 7. Luz para todos os povos (2:32). 8. A bênção (2:33-35).
   9. Ana no templo (2:36-37). 10. Ana conta a notícia (2:38), com Painel.tocar. 11. Quem foi quem, com Painel.ligar.
   Época: o templo que Herodes reformava, de pedra clara e ouro, com pátios e colunas. De Belém a Jerusalém são uns 9 km.
   A lei pedia um cordeiro; quem não podia comprar levava duas rolinhas ou dois pombinhos. */
Jogos.registrar('simeao-ana', (() => {
  const D = window.D, E = window.EPOCA, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  const BEBE = (x, y, s) => g(x, y, s, '<path d="M-13 1 Q-14 -8 -5 -8 H7 Q17 -7 16 0 Q15 8 5 8 H-5 Q-12 8 -13 1Z" fill="#fbf6e6" ' + K + '/><path d="M-1 -7 L4 8 M7 -8 L11 6" stroke="#c9b98a" stroke-width="1.500"/><circle cx="-9" cy="-1" r="6" fill="#d9a27a" ' + F + '/><path d="M-12 -1 q1.300 1.200 2.600 0 M-8 -1 q1.300 1.200 2.600 0 M-10 2 q1.200 1 2.400 0" stroke="#22303c" stroke-width="1" fill="none"/><path d="M-14 -4 Q-9 -10 -4 -4" stroke="#3a2418" stroke-width="2.200" fill="none"/>');
  const com = (fig, b) => fig + (b ? BEBE(0, -25, .95) : '');
  const MARIA = (s, a, f, b) => g(0, 0, f ? [-s, s] : s, com(D.P(0, 0, { c: '#4a7ab0', b: '#d9c7a0', m: 1, v: '#e9f0f7', k: 1, h: 0, a: b ? 'segura' : a || 'baixo' }), b));
  const JOSE = (s, a, f) => D.P(0, 0, { c: '#8a6a3a', b: '#e6d3a4', d: true, k: 1, h: 0, a: a || 'baixo', s, f });
  const SIMEAO = (s, a, f, b) => g(0, 0, f ? [-s, s] : s, com(D.P(0, 0, { c: '#5b6fa0', b: '#d9b56a', d: '#ece8de', k: 1, h: 3, u: '#efe6cc', a: b ? 'segura' : a || 'baixo' }), b));
  const ANA = (s, a, f) => D.P(0, 0, { c: '#7d5a86', b: '#d9c7a0', m: 1, v: '#ddd3e4', k: 1, h: 3, a: a || 'baixo', s, f });
  const POVO = (i, s, a, f) => D.P(0, 0, { c: ['#a8683a', '#4f7a9a', '#6b8a5a', '#a04a4a', '#c9a24a'][i % 5], b: '#5a3a1c', m: i % 2, v: i % 2 ? '#e9d8b4' : 0, k: (i + 1) % 3, h: i % 3, d: i % 2 === 0, u: i === 2 ? '#e0c48a' : 0, a: a || 'baixo', s, f });
  /* o pátio do templo */
  const TEMPLO = (ceu) => { let col = '', lado = ''; [118, 138, 182, 202].forEach((x) => { col += '<path d="M' + (x - 5) + ' 118 V52 H' + (x + 5) + ' V118Z" fill="#fffaf0" ' + F + '/><path d="M' + (x - 7) + ' 52 v-5 h14 v5Z" fill="#e8b23a" ' + F + '/>'; });
    [8, 34, 60, 260, 286, 312].forEach((x) => { lado += '<path d="M' + (x - 5) + ' 128 V84 H' + (x + 5) + ' V128Z" fill="#f6edd8" ' + F + '/>'; });
    return D.ceu(ceu || 'day') + '<path d="M-4 128 V72 H78 V128Z M242 128 V72 H324 V128Z" fill="#d9c49a" ' + K + '/>' + lado + '<path d="M-6 84 V70 H82 V84Z M238 84 V70 H326 V84Z" fill="#efe0bc" ' + K + '/><path d="M96 128 V34 H224 V128Z" fill="#f7efdc" ' + K + '/><path d="M90 34 V24 H230 V34Z" fill="#e8b23a" ' + K + '/><path d="M96 24 l5 -8 5 8 M116 24 l5 -8 5 8 M136 24 l5 -8 5 8 M157 24 l5 -8 5 8 M178 24 l5 -8 5 8 M198 24 l5 -8 5 8 M214 24 l5 -8 5 8" fill="#e8b23a" ' + F + '/>' + col +
      '<path d="M147 122 V58 H173 V122Z" fill="#7a3f6a" ' + K + '/><path d="M153 60 V120 M160 60 V120 M167 60 V120" stroke="#a8659a" stroke-width="2"/><path d="M144 58 H176" stroke="#e8b23a" stroke-width="5"/><path d="M84 128 V121 H236 V128Z M72 136 V128 H248 V136Z M60 144 V136 H260 V144Z" fill="#e6d8b6" ' + K + '/><path d="M0 144 H320 V200 H0Z" fill="#dccba4"/><path d="M0 144 H320" ' + K + '/><path d="M0 160 H320 M0 180 H320 M50 144 L36 160 M130 144 L124 160 M200 144 L206 160 M276 144 L290 160 M80 160 L68 180 M164 160 V180 M250 160 L262 180 M30 180 L14 200 M118 180 L110 200 M212 180 L220 200 M306 180 L322 200" stroke="#bfa97a" stroke-width="1.600" fill="none"/>'; };
  /* a estrada de Belém, com Jerusalém ao longe */
  const ESTRADA = (ceu) => D.ceu(ceu || 'dawn') + D.morros(110, '#d6cf9c', '#b9c07a') + D.muralha(196, 104, 98, 16, '#e0cb98') + D.casa(206, 88, 20, 14, '#ead3a2') + D.casa(268, 88, 20, 14, '#ead3a2') + '<path d="M234 88 V62 H260 V88Z" fill="#fbf3e0" ' + K + '/><path d="M231 62 v-6 H263 v6Z" fill="#e8b23a" ' + K + '/><path d="M0 140 Q160 124 320 138 V200 H0Z" fill="#c9c27a" ' + K + '/><path d="M0 200 Q120 176 196 150 Q232 136 240 128 L254 128 Q250 146 216 162 Q160 188 150 200Z" fill="#e7cf98" ' + F + '/>' + D.arvore(26, 142, .9) + D.arvore(300, 146, 1);
  const ROLA = (x, y, s, f) => g(x, y, f ? [-s, s] : s, '<path d="M-20 4 L-34 9 L-31 1 Q-14 -13 4 -9 Q8 -17 15 -14 Q21 -11 18 -3 Q14 10 -4 11 Q-14 11 -20 4Z" fill="#cdb6a4" ' + K + '/><path d="M-24 3 Q-8 -9 4 0 Q-6 9 -18 6Z" fill="#a88f7c" ' + F + '/><path d="M20 -9 l6 2 l-6 2" fill="#5a4a40" ' + F + '/><circle cx="14" cy="-9" r="1.500" fill="#22303c"/><path d="M7 -5 l4 4 M9 -7 l4 4" stroke="#22303c" stroke-width="1.300"/><path d="M-3 11 v5 M3 11 v5" stroke="#c0604a" stroke-width="2"/>');
  const GAIOLA = (x, y, s) => g(x, y, s, ROLA(-13, -9, .56, true) + ROLA(14, -9, .56) + '<path d="M-32 0 H32 M-32 0 Q-36 -44 0 -46 Q36 -44 32 0 M-20 0 Q-22 -40 0 -46 M20 0 Q22 -40 0 -46 M0 0 V-46 M-34 -16 H34" stroke="#22303c" stroke-width="3.600" fill="none" stroke-linecap="round"/><path d="M-32 0 H32 M-32 0 Q-36 -44 0 -46 Q36 -44 32 0 M-20 0 Q-22 -40 0 -46 M20 0 Q22 -40 0 -46 M0 0 V-46 M-34 -16 H34" stroke="#c9a064" stroke-width="1.800" fill="none"/>');
  const COISAS = [
    ['A manta do menino', [104, 146, 58, 46], g(133, 186, 1.3, '<path d="M-18 0 V-9 Q-18 -14 -12 -14 H12 Q18 -14 18 -9 V0Z" fill="#fbf6e6" ' + K + '/><path d="M-18 -5 H18 M-18 -9.500 H18" stroke="#7fa6cf" stroke-width="2"/>')],
    ['As duas rolinhas', [170, 132, 72, 60], GAIOLA(206, 188, .95)],
    ['O odre de água', [254, 138, 48, 54], g(278, 180, 1.1, '<path d="M-14 4 Q-22 -8 -10 -18 Q-2 -23 3 -29 L9 -25 Q6 -18 13 -10 Q18 4 8 8 Q-4 12 -14 4Z" fill="#8a5a32" ' + K + '/><path d="M2 -27 l7 4" stroke="#e6d3a4" stroke-width="3"/>')],
    ['O pão', [108, 98, 52, 40], g(134, 130, 1.15, '<ellipse cx="-9" cy="0" rx="12" ry="7" fill="#d9a560" ' + F + '/><ellipse cx="9" cy="0" rx="12" ry="7" fill="#d9a560" ' + F + '/><ellipse cy="-8" rx="12" ry="7" fill="#e3b26c" ' + F + '/>')],
    ['As sandálias', [252, 100, 52, 34], E.sandalias(276, 120, 1.7)]];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: ESTRADA() + D.sol(60, 40, 15) + D.jumento(196, 190, 1.25) + g(70, 194, 1, JOSE(1.6, 'cajado')) + g(134, 195, 1, MARIA(1.55, '', false, true)),
        titulo: T('Simeão e Ana no templo'), fala: T('Jesus tinha umas seis semanas de vida. José e Maria o levaram de Belém até o templo, em Jerusalém, para apresentar o menino a Deus, como mandava a lei de Moisés.'), ref: 'Lucas 2:22-23', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('O dia da viagem'), ref: 'Lucas 2:22-24', titulo: T('Prepare a caminhada'), total: NC,
        texto: T('A Bíblia só conta que eles levaram uma oferta: duas aves. As outras coisas eram comuns naquele tempo. Toque em cada uma para levar.'),
        fim: { titulo: T('Tudo pronto!'), texto: T('De Belém até Jerusalém são uns nove quilômetros, mais ou menos duas horas a pé.') },
        desenho: (n, feitos) => ({
          fundo: n >= NC ? ESTRADA() + GAIOLA(150, 192, .7) + g(60, 194, 1, JOSE(1.5, 'aponta')) + g(106, 195, 1, MARIA(1.45, '', false, true)) + D.jumento(232, 190, 1.25)
            : '<rect width="320" height="200" fill="#e6d0a0"/><path d="M0 14 H320" stroke="#22303c" stroke-width="14"/><path d="M0 14 H320" stroke="#8a5a32" stroke-width="10"/><path d="M190 92 V56 Q206 40 222 56 V92Z" fill="#aee0f5" ' + K + '/><path d="M96 142 H320 V136 H96Z" fill="#a87444" ' + K + '/><path d="M0 150 H320 V200 H0Z" fill="#b98f5a"/><path d="M0 150 H320" ' + K + '/><path d="M100 136 V142 M0 176 H320" stroke="#96703e" stroke-width="1.600"/>' + g(48, 195, 1, MARIA(1.7, '', false, true)),
          alvos: COISAS.slice(0, NC).map((l, i) => ({ i, nome: T(l[0]), area: l[1], svg: l[2] })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TEMPLO() + g(92, 194, 1, JOSE(1.55, 'segura')) + GAIOLA(150, 194, .9) + g(214, 195, 1, MARIA(1.55, '', true, true)),
        sub: T('A oferta'), pergunta: T('A lei pedia um cordeiro. Por que José e Maria levaram duas aves?'),
        opcoes: [T('Porque quem tinha pouco dinheiro podia levar aves'), T('Porque não gostavam de cordeiros'), T('Porque as aves cantavam bem')], certa: 0, ref: 'Levítico 12:8',
        explica: T('A família de Jesus era simples. Deus olha o coração, e não o tamanho da oferta.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: TEMPLO('dawn') + E.luz(160, .3) + g(160, 195, 1, SIMEAO(1.8, 'ora')) + g(48, 186, 1, POVO(0, 1.15)) + g(276, 186, 1, POVO(3, 1.15, 'baixo', true)),
        sub: T('Um homem que esperava'), titulo: T('Simeão'), fala: T('Em Jerusalém morava Simeão, um homem justo que amava a Deus. O Espírito Santo tinha prometido que ele não morreria antes de ver o Salvador. Simeão esperava por esse dia.'), ref: 'Lucas 2:25-26', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TEMPLO() + g(38, 176, 1, POVO(4, 1)) + g(286, 178, 1, POVO(1, 1, 'baixo', true)) + g(252, 172, 1, POVO(2, .95, 'baixo', true)) + g(82, 195, 1, SIMEAO(1.55, 'abertos')) + g(174, 195, 1, MARIA(1.45, '', true, true)) + g(222, 194, 1, JOSE(1.5, 'baixo', true)),
        sub: T('No pátio do templo'), pergunta: T('O templo vivia cheio de gente. Como Simeão chegou na hora certa para encontrar Jesus?'),
        opcoes: [T('O Espírito Santo o levou até lá'), T('Ele viu um cartaz'), T('Um soldado contou para ele')], certa: 0, ref: 'Lucas 2:27',
        explica: T('Para os outros, era só mais um bebê. Mas Deus mostrou a Simeão que aquele menino era o Salvador.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: TEMPLO('gold') + E.luz(116, .3) + g(116, 195, 1, SIMEAO(1.8, '', false, true)) + g(206, 195, 1, MARIA(1.45, 'ora', true)) + g(256, 194, 1, JOSE(1.5, 'segura', true)),
        sub: T('Simeão pegou o menino nos braços'), titulo: T('Monte a oração de Simeão'), texto: T('Muito feliz, ele louvou a Deus. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Agora, Senhor,'), T('posso partir em paz,'), T('pois eu vi a tua salvação!')] : [T('Agora, Senhor,'), T('posso partir em paz,'), T('pois os meus olhos viram a tua salvação:'), T('luz para todas as nações'), T('e glória do teu povo Israel.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('dawn') + D.raios(160, 96, '#fff', .4) + '<path d="M0 150 Q160 132 320 150 V200 H0Z" fill="#a9c97a" ' + K + '/><g class="an-pulsa"><circle cx="160" cy="98" r="44" fill="#fff3b0" opacity=".6"/></g>' + g(160, 184, 1, MARIA(1.75, '', false, true)) + [[28, 0], [68, 1], [110, 2], [212, 3], [252, 4], [292, 1]].map(([x, i], k) => g(x, 195 - (k % 2) * 6, 1, POVO(i, 1.2, 'cima', x > 160))).join(''),
        sub: T('Uma luz'), pergunta: T('Simeão disse que Jesus era luz. Para quem?'),
        opcoes: [T('Para todos os povos'), T('Só para quem morava em Jerusalém'), T('Só para os reis')], certa: 0, ref: 'Lucas 2:31-32',
        explica: T('Jesus veio para gente de todos os lugares, de todas as línguas e de todas as idades. Para você também!') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: TEMPLO() + g(98, 195, 1, SIMEAO(1.7, 'aponta')) + g(178, 195, 1, MARIA(1.55, '', true, true)) + g(236, 194, 1, JOSE(1.6, 'baixo', true)),
        sub: T('A bênção'), titulo: T('Alegria e dor'), fala: T('José e Maria ficaram admirados. Simeão abençoou a família e disse a Maria que muitos seguiriam Jesus, mas outros ficariam contra ele, e que um dia ela sentiria uma dor muito grande. Isso aconteceu quando Jesus morreu na cruz.'), ref: 'Lucas 2:33-35', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: TEMPLO('dusk') + '<path d="M0 0 H320 V200 H0Z" fill="#22304a" opacity=".18"/><g class="an-pulsa"><circle cx="226" cy="150" r="30" fill="#ffd98a" opacity=".35"/></g>' + g(226, 194, 1, '<path d="M0 0 V-34 M-8 0 H8" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M0 0 V-34 M-8 0 H8" stroke="#c9a24a" stroke-width="3" stroke-linecap="round"/><path d="M-11 -35 H11 Q8 -28 0 -28 Q-8 -28 -11 -35Z" fill="#c9774a" ' + F + '/><path d="M0 -37 q-5 -6 0 -13 q5 7 0 13Z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.400"/>') + E.ajoelhado(150, 194, 1.8, '#7d5a86', ANA(1, 'ora')),
        sub: T('Uma senhora de oração'), titulo: T('A profetisa Ana'), fala: T('Ana era viúva e já bem idosa. A Bíblia fala em oitenta e quatro anos! Ela estava sempre no templo e servia a Deus de dia e de noite, orando e jejuando.'), ref: 'Lucas 2:36-37', botao: T('Continuar') });
      if (!c.vivo()) return;
      const NP = [3, 4, 5][nv], PP = [[34, 178, 0], [298, 180, 1], [84, 190, 2], [226, 192, 3], [262, 164, 4]];
      await Painel.tocar(el, { sub: T('Na mesma hora'), ref: 'Lucas 2:38', titulo: T('Espalhe a notícia com Ana'), total: NP,
        texto: T('Ana chegou bem naquela hora, deu graças a Deus e falou do menino a todos os que esperavam o Salvador. Toque em cada pessoa para ela ouvir a notícia.'),
        fim: { titulo: T('Que alegria!'), texto: T('Ana foi uma das primeiras pessoas a contar que o Salvador tinha chegado.') },
        desenho: (n, feitos) => ({
          fundo: TEMPLO(n >= NP ? 'gold' : 'day') + (n >= NP ? D.raios(160, 70, '#fff', .25) : '') + PP.map(([x, y, i], k) => ({ x, y, i, k })).filter((p) => p.k >= NP ? n >= NP : feitos.includes(p.k)).sort((a, b) => a.y - b.y).map((p) => g(p.x, p.y, 1, POVO(p.i, .9 + (p.y - 160) / 90, 'cima', p.x > 160))).join('') + g(160, 195, 1, ANA(1.75, n >= NP ? 'cima' : 'abertos')),
          alvos: PP.slice(0, NP).map(([x, y, i], k) => { const s = .9 + (y - 160) / 90; return { i: k, nome: T('Pessoa {n}', { n: k + 1 }), area: [x - 24, y - 62 * s, 48, 66 * s], svg: '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="24" ry="5" fill="#ffd54a" opacity=".7"/>' + g(x, y, 1, POVO(i, s, 'baixo', x > 160)) }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const pares = [
        [T('Simeão'), T('Esperou até ver o Salvador'), T('Deus cumpriu o que tinha prometido a ele.'), 'Lucas 2:26'],
        [T('A profetisa Ana'), T('Orava no templo de dia e de noite'), T('Ela agradeceu a Deus e contou a notícia a todos.'), 'Lucas 2:37'],
        [T('Maria e José'), T('Levaram o menino para apresentar a Deus'), T('Eles obedeceram à lei do Senhor em tudo.'), 'Lucas 2:39'],
        [T('Jesus'), T('Luz para todos os povos'), T('Depois ele cresceu forte e cheio de sabedoria em Nazaré.'), 'Lucas 2:40']];
      erros += await Painel.ligar(el, { arte: TEMPLO() + g(52, 194, 1, SIMEAO(1.5, 'abertos')) + g(124, 195, 1, MARIA(1.45, '', false, true)) + g(190, 194, 1, JOSE(1.5, 'baixo', true)) + g(262, 194, 1, ANA(1.5, 'ora', true)),
        sub: T('Encontro no templo'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('simeao'); Progresso.personagem('ana-profetisa'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: TEMPLO('gold') + D.raios(160, 80, '#fff', .3) + g(112, 195, 1, SIMEAO(1.8, '', false, true)) + g(206, 195, 1, ANA(1.75, 'cima', true)) + ROLA(50, 60, .9) + ROLA(276, 52, .9, true),
        titulo: T('Vale a pena esperar em Deus!'), texto: T('Simeão e Ana esperaram a vida inteira e viram a promessa de Deus se cumprir. Deus nunca se esquece do que promete, e quem é bem idoso também tem muito para ensinar.'),
        verso: T('Os meus olhos viram a tua salvação.'), ref: 'Lucas 2:30', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
