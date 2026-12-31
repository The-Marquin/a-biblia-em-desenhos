/* A mulher samaritana (João 4:1-42). Aventura em etapas:
   1. Jesus, cansado, senta junto ao poço de Jacó, perto de Sicar, ao meio-dia (4:5-6). 2. A mulher puxa a água do poço fundo (4:7,11), com Painel.tocar.
   3. Por que ela se espantou (4:9). 4. A água viva (4:13-14), com Painel.montar. 5. O que Jesus ensinou (4:13-28), com Painel.ligar.
   6. O vaso deixado no poço (4:28-29). 7. A cidade vem até Jesus (4:30), com Painel.tocar. Fim: "o Salvador do mundo" (4:39-42).
   Época: século 1. O poço de Jacó tem dezenas de metros; tirava-se a água com corda e balde de couro, sem roldana. A hora sexta é o meio-dia. */
Jogos.registrar('samaritana', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { s: s || 1.2, a: a || 'baixo', f });
  const MULHER = (s, a, f) => R.veste(D.P(0, 0, { c: '#d98a3a', b: '#8a3a4a', m: 1, v: '#b5483a', k: 2, h: 1, a: a || 'baixo', s: s || 1.2, f }), R.barra('#8a4a1c', '#ffe3a8'));
  /* o povo de Sicar: pastor de manto de lã, vizinha, oleiro, avó, menino e padeira */
  const GENTE = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#6b8a5a', '#c9974a', '#5a6a7a', '#8a6a9a', '#b9774a', '#4a8a8a'][i], b: '#6b4a2c', m: i % 2, v: i % 2 ? ['', '#e9d8b4', '', '#d8c8e0', '', '#efe0bc'][i] : 0, u: i === 0 ? '#efe3c8' : 0, k: i % 3, h: i === 3 ? 3 : i % 3, d: !(i % 2) && i !== 4, a: a || 'baixo', s: (s || 1) * (i === 4 ? .8 : 1), f }), (i === 0 ? R.xale('#e6d7b4', '#a8906a') : i === 3 ? R.xale('#c9b0d8', '#6a4a80') : '') + R.barra(['#42583a', '#8a5f1f', '#36424e', '#5a4068', '#7a482a', '#2c5656'][i], '#efe0bc'));
  /* Jesus sentado na beirada de pedra */
  const SENTADO = (x, y, s) => g(x, y, '<g transform="scale(' + (s || 1) + ')"><path d="M-27 5 V-13 H27 V5Z" fill="#c2b59a" ' + K + '/><path d="M-27 -4 H27 M-10 -13 V-4 M14 -13 V-4 M-19 -4 V5 M20 -4 V5" stroke="#8a7c62" stroke-width="1.500"/><path d="M-30 -13 H30 V-18 H-30Z" fill="#d6cab0" ' + F + '/></g>') + R.noTrono(x, y + 3, s || 1, '#fbfbf5', D.J(0, 0, { a: 'baixo' }));
  const VASO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cy="1" rx="16" ry="3" opacity=".16"/><path d="M-9 -34 Q-23 -32 -15 -18 M9 -34 Q23 -32 15 -18" fill="none" stroke="#22303c" stroke-width="5.4"/><path d="M-9 -34 Q-23 -32 -15 -18 M9 -34 Q23 -32 15 -18" fill="none" stroke="#c98a52" stroke-width="2.6"/><path d="M-11 0 Q-19 -14 -12 -26 Q-7 -31 -7 -37 H7 Q7 -31 12 -26 Q19 -14 11 0Z" fill="#c98a52" ' + K + '/><path d="M6 -2 Q14 -14 8 -26" stroke="#000" stroke-width="3" opacity=".12" fill="none"/><path d="M-14.500 -18 Q0 -13 14.500 -18 M-14.500 -13 Q0 -8 14.500 -13" stroke="#8a3a2a" stroke-width="1.700" fill="none"/><path d="M-11 -15.500 l4 3 l4 -2 l4 2.500 l4 -2.500 l4 1.500" stroke="#f0d9a8" stroke-width="1.200" fill="none"/><ellipse cy="-37" rx="7" ry="3" fill="#4a2f1c" ' + K + ' stroke-width="2"/></g>';
  /* o poço de Jacó: beirada baixa e redonda de pedras gastas pelas cordas */
  const POCO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cy="4" rx="40" ry="7" opacity=".16"/><path d="M-34 -20 V0 Q0 12 34 0 V-20Z" fill="#c2b59a" ' + K + '/><path d="M-34 -10 Q0 1 34 -10 M-20 -15 V-5 M-2 -12 V-1 M17 -14 V-4 M-28 -8 V2 M-10 -3 V7 M9 -3 V7 M27 -9 V2" stroke="#8a7c62" stroke-width="1.500" fill="none"/><path d="M-19 -13.500 h16 v9 h-16Z M18 -7 h8 v8 h-8Z" opacity=".08"/><ellipse cy="-20" rx="34" ry="9.500" fill="#d9cdb4" ' + K + '/><ellipse cy="-20" rx="24" ry="5.800" fill="#1f2a35" ' + F + '/><path d="M-30 -20 l5 -1 M30 -20 l-5 -1 M-14 -27.500 l2 3 M14 -27.500 l-2 3 M-12 -12 l1 -3 M13 -12 l-2 -3" stroke="#8a7c62" stroke-width="1.500"/><path d="M12 -23 Q24 -28 32 -20 Q36 -8 28 4" stroke="#22303c" stroke-width="4" fill="none"/><path d="M12 -23 Q24 -28 32 -20 Q36 -8 28 4" stroke="#c9a064" stroke-width="2" fill="none"/></g>';
  /* o vale entre os montes Gerizim e Ebal, com o trigo e as oliveiras de Samaria */
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + D.sol(160, 28, 15) + '<path d="M0 60 Q42 42 82 66 Q120 92 160 118 Q206 82 240 64 Q282 44 320 66 V150 H0Z" fill="#b7b47e" ' + K + '/><path d="M42 54 Q58 74 52 100 M100 80 Q104 96 96 112 M268 54 Q256 78 264 100 M222 76 Q220 94 228 110" stroke="#8d8d58" stroke-width="2" fill="none"/><path d="M16 78 q10 -4 20 0 M74 92 q10 -4 20 0 M246 84 q10 -4 20 0 M286 78 q10 -4 20 0" stroke="#7f8a4e" stroke-width="2.400" fill="none" stroke-dasharray="5 3"/>' +
    '<path d="M0 124 Q90 106 170 120 T320 114 V156 H0Z" fill="#d9c36c" ' + K + '/><path d="M8 130 q3 -6 6 0 M28 126 q3 -6 6 0 M50 128 q3 -6 6 0 M72 122 q3 -6 6 0 M104 124 q3 -6 6 0 M190 126 q3 -6 6 0 M222 130 q3 -6 6 0 M250 124 q3 -6 6 0 M280 126 q3 -6 6 0" stroke="#a88c34" stroke-width="2" fill="none"/>' + E.vila(118, 122, .42) + R.oliveira(24, 144, .85) + R.oliveira(298, 146, .9) + '<path d="M0 148 Q160 140 320 148 V200 H0Z" fill="#dcc690" ' + K + '/><path d="M28 166 q16 -4 32 0 M136 158 q16 -4 32 0 M250 170 q16 -4 32 0 M70 190 q16 -4 32 0 M196 193 q16 -4 32 0" stroke="#bfa468" stroke-width="2" fill="none"/>';
  const BALDE = (x, y, cheio) => g(x, y, '<path d="M-10 0 Q0 -15 10 0" fill="none" stroke="#22303c" stroke-width="3.600"/><path d="M-10 0 Q0 -15 10 0" fill="none" stroke="#c9a064" stroke-width="1.600"/><path d="M-12 0 H12 L9 17 Q0 22 -9 17Z" fill="#8a5a32" ' + K + '/><path d="M-10.500 6 Q0 10 10.500 6" stroke="#5e3b1d" stroke-width="1.500" stroke-dasharray="2.500 2" fill="none"/><ellipse rx="12" ry="3.200" fill="' + (cheio ? '#6fb7e0' : '#3a2616') + '" ' + F + '/>' + (cheio ? '<path d="M-6 -.5 h6" stroke="#fff" stroke-width="1.300"/>' : ''));
  /* o poço em corte: a corda sai das mãos da mulher e desce até a água, lá no fundo */
  const CORTE = D.ceu('day') + D.sol(290, 20, 11) + '<path d="M0 62 Q50 36 104 70 Q140 88 160 84 Q214 40 320 66 V96 H0Z" fill="#b7b47e" ' + F + '/>' + R.oliveira(24, 86, .55) + '<path d="M0 88 Q70 84 160 88 T320 87 V200 H0Z" fill="#cfae74" ' + K + '/><path d="M0 116 Q80 108 160 116 T320 114 V200 H0Z" fill="#b08a55"/><path d="M0 154 Q80 146 160 154 T320 152 V200 H0Z" fill="#8f6a44"/>' + [[30, 132, 9], [84, 104, 6], [96, 172, 11], [226, 134, 8], [282, 106, 7], [262, 178, 12], [48, 184, 7], [230, 104, 5], [300, 146, 9]].map(([x, y, r]) => '<path d="M' + (x - r) + ' ' + (y + r * .4) + ' l' + (r * .4) + ' ' + (-r * .9) + ' l' + r + ' ' + (-r * .3) + ' l' + (r * .6) + ' ' + (r * 1.200).toFixed(1) + 'Z" fill="#a89a80" ' + F + ' opacity=".7"/>').join('') +
    '<rect x="140" y="76" width="44" height="126" fill="#2c2620" ' + K + '/><path d="M142 78 h12 v104 h-12Z" fill="#fff" opacity=".05"/><rect x="141" y="182" width="42" height="20" fill="#3a7ab8"/><path d="M144 186 q6 -3 12 0 t12 0 t12 0" stroke="#bfe3f7" stroke-width="1.8" fill="none"/>' +
    [0, 1, 2, 3, 4, 5, 6].map((i) => '<path d="M126 ' + (90 + i * 16) + ' h14 v16 h-14z M184 ' + (90 + i * 16) + ' h14 v16 h-14z" fill="' + (i % 2 ? '#b8ad9a' : '#c6bba6') + '" ' + F + '/>').join('') + '<path d="M120 72 H142 V91 H120Z M182 72 H204 V91 H182Z" fill="#d6cab0" ' + K + '/><path d="M120 81 H142 M182 81 H204" stroke="#8a7c62" stroke-width="1.500"/>';
  /* a cidade de Sicar */
  const RUA = D.ceu('day') + '<path d="M0 64 Q50 40 104 70 Q150 96 180 96 Q234 48 320 70 V140 H0Z" fill="#b7b47e" ' + K + '/><path d="M52 60 Q62 78 56 98 M262 68 Q252 82 258 100" stroke="#8d8d58" stroke-width="2" fill="none"/>' + R.oliveira(216, 112, .6) + R.oliveira(290, 116, .75) + E.casa(-8, 134, 62, 62, '#ead5a6', '#a8584a') + E.casa(58, 130, 46, 44, '#dcc08c') + E.casa(108, 134, 60, 64, '#e6cd9c', '#5a7a8a') + E.casa(172, 130, 38, 38, '#d9bd88') + '<path d="M0 132 Q160 126 320 132 V200 H0Z" fill="#dcc690" ' + K + '/><path d="M40 162 q16 -4 32 0 M136 160 q16 -4 32 0 M206 186 q16 -4 32 0" stroke="#bfa468" stroke-width="2" fill="none"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMPO() + POCO(206, 188, 1.3) + SENTADO(110, 192, 1.4),
        titulo: T('Junto ao poço de Jacó'), fala: T('Jesus viajava da Judeia para a Galileia e passou por Samaria. Perto da cidade de Sicar ficava o poço de Jacó. Era meio-dia, fazia calor, e Jesus, cansado da viagem, sentou-se ali. Os discípulos foram comprar comida.'), ref: 'João 4:3-8', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NB = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('O poço é fundo'), ref: 'João 4:7', titulo: T('Tire água do poço'), total: NB,
        texto: T('Uma mulher de Samaria veio buscar água. Toque na corda para ajudá-la a puxar o balde.'),
        fim: { titulo: T('"Você me dá água para beber?"'), texto: T('Foi Jesus quem pediu. A mulher parou, muito admirada: ninguém esperava que ele falasse com ela.') },
        desenho: (n) => {
          const y = 168 - (168 - 58) * n / NB, fim = n >= NB;
          const corda = '<path d="M' + 114 + ' ' + 65 + ' Q146 48 162 ' + (fim ? 50 : 66) + ' V' + (y - 6) + '" fill="none" stroke="#22303c" stroke-width="4.4"/><path d="M' + 114 + ' ' + 65 + ' Q146 48 162 ' + (fim ? 50 : 66) + ' V' + (y - 6) + '" fill="none" stroke="#d9b98a" stroke-width="2.2"/>';
          const puxa = g(104, 91, MULHER(1.1, 'segura')) + corda + BALDE(162, y, true);
          return { fundo: CORTE + VASO(62, 91, .78) + SENTADO(242, 90, 1) + (fim ? puxa : ''), alvos: [{ i: n, nome: T('A corda'), area: [84, 24, 104, 172], svg: puxa }] };
        } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO() + POCO(160, 184, 1.1) + SENTADO(74, 193, 1.3) + g(238, 196, MULHER(1.34, 'abertos', true)) + VASO(292, 196, 1),
        sub: T('Uma conversa inesperada'), pergunta: T('Por que a mulher se admirou quando Jesus lhe pediu água?'),
        opcoes: [T('Porque judeus e samaritanos não se davam'), T('Porque o poço estava seco'), T('Porque Jesus tinha um balde')], certa: 0, ref: 'João 4:9',
        explica: T('Havia uma briga antiga entre os dois povos. Mas Jesus não desprezava ninguém: ele quis conversar com ela.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CAMPO() + POCO(164, 184, 1.1) + g(84, 196, JESUS(1.38, 'aponta')) + g(240, 196, MULHER(1.32, 'segura', true)) + VASO(286, 196, .9),
        sub: T('A água viva'), titulo: T('Monte o que Jesus disse'), texto: T('Jesus falou de uma água diferente da água do poço. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Quem beber da água'), T('que eu der'), T('nunca mais terá sede.')] : [T('Quem beber da água'), T('que eu der'), T('nunca mais terá sede.'), T('Ela será uma fonte'), T('que jorra para a vida eterna.')] });
      if (!c.vivo()) return;
      const pares = [
        [T('A água do poço'), T('Mata a sede só por um tempo'), T('Jesus disse: "Quem beber desta água voltará a ter sede."'), 'João 4:13'],
        [T('A água viva'), T('A vida que Jesus dá para sempre'), T('Jesus dá uma vida nova, que ninguém pode comprar. É presente de Deus.'), 'João 4:10,14'],
        [T('O lugar de adorar'), T('Deus ouve em qualquer lugar'), T('Jesus ensinou que Deus procura quem o adore de coração, em espírito e em verdade.'), 'João 4:21-24'],
        [T('O Messias que ia chegar'), T('Era Jesus, que falava com ela'), T('A mulher disse: "Eu sei que o Messias vem." Jesus respondeu: "Sou eu, que estou falando com você."'), 'João 4:25-26']];
      erros += await Painel.ligar(el, { arte: CAMPO() + POCO(160, 186, 1.6) + VASO(68, 194, 1.5) + '<g transform="translate(256 164) scale(1.4)">' + BALDE(0, 0, true) + '</g>',
        sub: T('O que Jesus ensinou'), titulo: T('Ligue cada coisa ao que ela quer dizer'), texto: T('Jesus conhecia toda a vida daquela mulher, e mesmo assim falou com ela com amor.'), pares: pares.slice(0, nv === 0 ? 3 : 4) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO() + POCO(206, 182, .95) + VASO(156, 192, 1.1) + g(76, 196, R.anda(MULHER(1.36, 'cima', true), 1)) + SENTADO(276, 192, 1.18),
        sub: T('O vaso ficou para trás'), pergunta: T('A mulher deixou o vaso de água no poço. Para onde ela foi com tanta pressa?'),
        opcoes: [T('À cidade, contar a todos sobre Jesus'), T('Para casa, dormir'), T('Ao mercado, vender água')], certa: 0, ref: 'João 4:28-29',
        explica: T('Ela disse ao povo: "Venham ver um homem que me contou tudo o que eu fiz! Não será ele o Cristo?"') });
      if (!c.vivo()) return;
      const NOMES = [T('O pastor'), T('A vizinha'), T('O oleiro'), T('A avó'), T('O menino'), T('A padeira')].slice(0, [4, 5, 6][nv]), NG = NOMES.length;
      await Painel.tocar(el, { sub: T('A cidade de Sicar'), ref: 'João 4:30', titulo: T('Venham ver!'), total: NG,
        texto: T('Toque em cada pessoa para convidá-la a conhecer Jesus.'),
        fim: { titulo: T('Todos foram até Jesus'), texto: T('O povo pediu que Jesus ficasse com eles, e ele ficou dois dias. Muita gente creu nele.') },
        desenho: (n, feitos) => ({
          fundo: RUA + POCO(252, 160, .72) + g(286, 196, JESUS(1.24, 'abertos', true)) + g(24, 199, MULHER(.94, 'cima')) + feitos.map((i, k) => g(242 - (k + .5) * 184 / NG, 197, GENTE(i, .86, k % 2 ? 'abertos' : 'baixo'))).join(''),
          alvos: NOMES.map((nome, i) => { const x = 14 + (i + .5) * 186 / NG; return { i, nome, area: [x - 93 / NG, 84, 186 / NG, 60], svg: g(x, 139, GENTE(i, .84)) }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('samaritana'); Progresso.lugar('Sicar'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CAMPO('gold') + g(62, 180, GENTE(5, 1, 'segura')) + g(238, 180, GENTE(2, 1.04, 'cima')) + g(160, 196, JESUS(1.46, 'abertos')) + g(98, 196, MULHER(1.26, 'cima')) + g(30, 196, GENTE(0, 1.16, 'cima')) + g(212, 197, GENTE(4, 1.16, 'cima')) + g(292, 196, GENTE(1, 1.14, 'segura', true)) + g(264, 198, GENTE(3, 1.1, 'baixo', true)),
        titulo: T('O Salvador do mundo'), texto: T('Uma mulher que ninguém valorizava foi ouvida e amada por Jesus, e levou a boa notícia a uma cidade inteira. Nós também podemos convidar alguém para conhecer Jesus.'),
        verso: T('Aquele que beber da água que eu lhe der nunca mais terá sede.'), ref: 'João 4:14', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
