/* A mulher samaritana (João 4:1-42). Aventura em etapas:
   1. Jesus, cansado, senta junto ao poço de Jacó, perto de Sicar, ao meio-dia (4:5-6). 2. A mulher puxa a água do poço fundo (4:7,11), com Painel.tocar.
   3. Por que ela se espantou (4:9). 4. A água viva (4:13-14), com Painel.montar. 5. O que Jesus ensinou (4:13-28), com Painel.ligar.
   6. O vaso deixado no poço (4:28-29). 7. A cidade vem até Jesus (4:30), com Painel.tocar. Fim: "o Salvador do mundo" (4:39-42).
   Época: século 1. O poço de Jacó tem dezenas de metros; tirava-se a água com corda e balde de couro, sem roldana. A hora sexta é o meio-dia. */
Jogos.registrar('samaritana', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { s: s || 1, a: a || 'baixo', f });
  const MULHER = (s, a, f) => D.P(0, 0, { c: '#d98a3a', b: '#8a3a4a', m: 1, v: '#b5483a', k: 2, h: 1, a: a || 'baixo', s: s || 1, f });
  const GENTE = (i, s, a, f) => D.P(0, 0, { c: ['#6b8a5a', '#a08a5a', '#5a6a7a', '#8a6a9a', '#b9774a', '#4a8a8a'][i], b: '#6b4a2c', m: i % 2, v: i % 2 ? ['', '#e9d8b4', '', '#d8c8e0', '', '#efe0bc'][i] : 0, k: i % 3, h: i === 3 ? 3 : i % 3, d: !(i % 2) && i !== 4, a: a || 'baixo', s: (s || .6) * (i === 4 ? .8 : 1), f });
  /* Jesus sentado na beirada de pedra */
  const SENTADO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-22 4 V-18 H22 V4Z" fill="#b3a68e" ' + K + '/><path d="M-10 -18 V-8 M8 -8 V4 M-22 -8 H22" stroke="#22303c" stroke-width="1.3" opacity=".4"/>' + g(0, 0, JESUS(1, 'abertos')) + '<path d="M-14 -17 Q0 -22 14 -17 L19 3 H-17Z" fill="#fbfbf5" ' + K + '/><path d="M-5 -14 L-7 2 M6 -14 L9 2" stroke="#22303c" stroke-width="1.4" opacity=".35"/></g>';
  const VASO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-9 -34 Q-23 -32 -15 -18 M9 -34 Q23 -32 15 -18" fill="none" stroke="#22303c" stroke-width="5.4"/><path d="M-9 -34 Q-23 -32 -15 -18 M9 -34 Q23 -32 15 -18" fill="none" stroke="#c98a52" stroke-width="2.6"/><path d="M-11 0 Q-19 -14 -12 -26 Q-7 -31 -7 -37 H7 Q7 -31 12 -26 Q19 -14 11 0Z" fill="#c98a52" ' + K + '/><path d="M-13 -17 Q0 -12 13 -17" stroke="#8a3a2a" stroke-width="2" fill="none"/><ellipse cy="-37" rx="7" ry="3" fill="#4a2f1c" ' + K + ' stroke-width="2"/></g>';
  /* poço visto de fora: beirada redonda de pedra */
  const POCO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-32 -20 V0 Q0 10 32 0 V-20Z" fill="#b8ad9a" ' + K + '/><path d="M-32 -10 Q0 0 32 -10 M-16 -15 V-5 M8 -13 V-3 M-6 -5 V5 M20 -8 V3" stroke="#22303c" stroke-width="1.4" fill="none" opacity=".4"/><ellipse cy="-20" rx="32" ry="8" fill="#cfc5b2" ' + K + '/><ellipse cy="-20" rx="23" ry="5" fill="#22303c"/><path d="M14 -24 Q26 -26 30 -18 Q34 -6 26 2" stroke="#8a6a3a" stroke-width="2.6" fill="none"/></g>';
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + D.sol(160, 26, 15) + '<path d="M0 126 Q70 58 140 112 Q210 48 320 118 V200 H0Z" fill="#c2cf90"/><path d="M0 126 Q70 58 140 112 Q210 48 320 118" fill="none" stroke="#22303c" stroke-width="2" opacity=".5"/>' + D.chao(150, '#d8c184') + D.arbusto(300, 158, .8);
  const BALDE = (x, y, cheio) => g(x, y, '<path d="M-10 0 Q0 -14 10 0" fill="none" stroke="#22303c" stroke-width="2.4"/><path d="M-11 0 H11 L8 17 Q0 21 -8 17Z" fill="#8a5a32" ' + K + '/><ellipse rx="11" ry="3" fill="' + (cheio ? '#6fb7e0' : '#3a2616') + '" ' + K + ' stroke-width="1.8"/>');
  /* o poço em corte: a corda sai das mãos da mulher e desce até a água, lá no fundo */
  const CORTE = '<path d="M0 0 H320 V90 H0Z" fill="#bfe3f7"/>' + D.sol(268, 24, 14) + '<path d="M0 90 Q60 50 120 84 Q220 40 320 82 V96 H0Z" fill="#c2cf90"/><rect y="90" width="320" height="110" fill="#c9a46a"/><path d="M0 118 Q80 110 160 118 T320 116 V200 H0Z" fill="#a9804c"/><path d="M0 154 Q80 146 160 154 T320 152 V200 H0Z" fill="#8a6440"/>' + [[30, 132], [84, 108], [96, 172], [226, 134], [282, 106], [262, 178], [48, 184]].map(([x, y]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="7" ry="4" fill="#000" opacity=".13"/>').join('') +
    '<rect x="140" y="76" width="44" height="126" fill="#2c2620" ' + K + '/><rect x="141" y="184" width="42" height="18" fill="#3a7ab8"/><path d="M144 187 q6 -3 12 0 t12 0 t12 0" stroke="#bfe3f7" stroke-width="1.8" fill="none"/>' +
    [0, 1, 2, 3, 4, 5, 6].map((i) => '<path d="M128 ' + (90 + i * 16) + ' h12 v16 h-12z M184 ' + (90 + i * 16) + ' h12 v16 h-12z" fill="#b8ad9a" stroke="#22303c" stroke-width="1.4"/>').join('') + '<path d="M124 74 H141 V92 H124Z M183 74 H200 V92 H183Z" fill="#cfc5b2" ' + K + '/>';
  const RUA = D.ceu('day') + D.morros(92, '#c9d49a', '#a8bf74') + D.casa(4, 136, 62, 58, '#ead3a2') + D.casa(78, 130, 50, 46, '#f1dcae') + D.casa(140, 134, 54, 60, '#e3c894') + '<rect y="130" width="320" height="70" fill="#d8c184"/><path d="M0 131 H320" stroke="#b39a66" stroke-width="2"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMPO() + POCO(188, 180, 1.1) + SENTADO(118, 190, 1.08),
        titulo: T('Junto ao poço de Jacó'), fala: T('Jesus viajava da Judeia para a Galileia e passou por Samaria. Perto da cidade de Sicar ficava o poço de Jacó. Era meio-dia, fazia calor, e Jesus, cansado da viagem, sentou-se ali. Os discípulos foram comprar comida.'), ref: 'João 4:3-8', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NB = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('O poço é fundo'), ref: 'João 4:7', titulo: T('Tire água do poço'), total: NB,
        texto: T('Uma mulher de Samaria veio buscar água. Toque na corda para ajudá-la a puxar o balde.'),
        fim: { titulo: T('"Você me dá água para beber?"'), texto: T('Foi Jesus quem pediu. A mulher parou, muito admirada: ninguém esperava que ele falasse com ela.') },
        desenho: (n) => {
          const y = 168 - (168 - 58) * n / NB, fim = n >= NB;
          const corda = '<path d="M' + (fim ? 124 : 118) + ' ' + (fim ? 58 : 62) + ' Q146 48 162 ' + (fim ? 50 : 66) + ' V' + (y - 6) + '" fill="none" stroke="#22303c" stroke-width="4.4"/><path d="M' + (fim ? 124 : 118) + ' ' + (fim ? 58 : 62) + ' Q146 48 162 ' + (fim ? 50 : 66) + ' V' + (y - 6) + '" fill="none" stroke="#d9b98a" stroke-width="2.2"/>';
          const puxa = g(104, 91, MULHER(1, 'aponta')) + corda + BALDE(162, y, true);
          return { fundo: CORTE + VASO(66, 91, .72) + SENTADO(236, 88, .98) + (fim ? puxa : ''), alvos: [{ i: n, nome: T('A corda'), area: [84, 24, 104, 172], svg: puxa }] };
        } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO() + POCO(160, 182, 1.05) + SENTADO(92, 192, 1.06) + g(230, 194, MULHER(1.1, 'abertos', true)) + VASO(272, 194, .9),
        sub: T('Uma conversa inesperada'), pergunta: T('Por que a mulher se admirou quando Jesus lhe pediu água?'),
        opcoes: [T('Porque judeus e samaritanos não se davam'), T('Porque o poço estava seco'), T('Porque Jesus tinha um balde')], certa: 0, ref: 'João 4:9',
        explica: T('Havia uma briga antiga entre os dois povos. Mas Jesus não desprezava ninguém: ele quis conversar com ela.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CAMPO() + POCO(166, 182, 1.05) + g(98, 194, JESUS(1.16, 'aponta')) + g(232, 194, MULHER(1.1, 'segura', true)),
        sub: T('A água viva'), titulo: T('Monte o que Jesus disse'), texto: T('Jesus falou de uma água diferente da água do poço. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Quem beber da água'), T('que eu der'), T('nunca mais terá sede.')] : [T('Quem beber da água'), T('que eu der'), T('nunca mais terá sede.'), T('Ela será uma fonte'), T('que jorra para a vida eterna.')] });
      if (!c.vivo()) return;
      const pares = [
        [T('A água do poço'), T('Mata a sede só por um tempo'), T('Jesus disse: "Quem beber desta água voltará a ter sede."'), 'João 4:13'],
        [T('A água viva'), T('A vida que Jesus dá para sempre'), T('Jesus dá uma vida nova, que ninguém pode comprar. É presente de Deus.'), 'João 4:10,14'],
        [T('O lugar de adorar'), T('Deus ouve em qualquer lugar'), T('Jesus ensinou que Deus procura quem o adore de coração, em espírito e em verdade.'), 'João 4:21-24'],
        [T('O Messias que ia chegar'), T('Era Jesus, que falava com ela'), T('A mulher disse: "Eu sei que o Messias vem." Jesus respondeu: "Sou eu, que estou falando com você."'), 'João 4:25-26']];
      erros += await Painel.ligar(el, { arte: CAMPO() + POCO(160, 184, 1.5) + VASO(76, 192, 1.2) + BALDE(250, 170, true),
        sub: T('O que Jesus ensinou'), titulo: T('Ligue cada coisa ao que ela quer dizer'), texto: T('Jesus conhecia toda a vida daquela mulher, e mesmo assim falou com ela com amor.'), pares: pares.slice(0, nv === 0 ? 3 : 4) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO() + POCO(226, 178, .95) + VASO(178, 188, 1) + g(82, 194, MULHER(1.14, 'cima', true)) + SENTADO(284, 188, .92),
        sub: T('O vaso ficou para trás'), pergunta: T('A mulher deixou o vaso de água no poço. Para onde ela foi com tanta pressa?'),
        opcoes: [T('À cidade, contar a todos sobre Jesus'), T('Para casa, dormir'), T('Ao mercado, vender água')], certa: 0, ref: 'João 4:28-29',
        explica: T('Ela disse ao povo: "Venham ver um homem que me contou tudo o que eu fiz! Não será ele o Cristo?"') });
      if (!c.vivo()) return;
      const NOMES = [T('O pastor'), T('A vizinha'), T('O oleiro'), T('A avó'), T('O menino'), T('A padeira')].slice(0, [4, 5, 6][nv]), NG = NOMES.length;
      await Painel.tocar(el, { sub: T('A cidade de Sicar'), ref: 'João 4:30', titulo: T('Venham ver!'), total: NG,
        texto: T('Toque em cada pessoa para convidá-la a conhecer Jesus.'),
        fim: { titulo: T('Todos foram até Jesus'), texto: T('O povo pediu que Jesus ficasse com eles, e ele ficou dois dias. Muita gente creu nele.') },
        desenho: (n, feitos) => ({
          fundo: RUA + POCO(246, 168, .8) + g(294, 190, JESUS(1, 'abertos', true)) + g(26, 194, MULHER(.86, 'cima')) + feitos.map((i, k) => g(230 - (k + .5) * 170 / NG, 194, GENTE(i, .72, k % 2 ? 'abertos' : 'baixo'))).join(''),
          alvos: NOMES.map((nome, i) => { const x = 14 + (i + .5) * 186 / NG; return { i, nome, area: [x - 93 / NG, 106, 186 / NG, 50], svg: g(x, 150, GENTE(i, .66)) }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('samaritana'); Progresso.lugar('Sicar'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CAMPO('gold') + g(160, 192, JESUS(1.2, 'abertos')) + g(102, 194, MULHER(1.06, 'cima')) + g(56, 194, GENTE(0, .84, 'cima')) + g(20, 194, GENTE(1, .8)) + g(218, 194, GENTE(2, .84, 'cima')) + g(256, 194, GENTE(3, .8)) + g(290, 194, GENTE(4, .84, 'cima')),
        titulo: T('O Salvador do mundo'), texto: T('Uma mulher que ninguém valorizava foi ouvida e amada por Jesus, e levou a boa notícia a uma cidade inteira. Nós também podemos convidar alguém para conhecer Jesus.'),
        verso: T('Aquele que beber da água que eu lhe der nunca mais terá sede.'), ref: 'João 4:14', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
