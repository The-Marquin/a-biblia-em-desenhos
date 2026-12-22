/* O azeite da viúva (2 Reis 4:1-7). Aventura em etapas:
   1. A viúva pede ajuda a Eliseu (4:1). 2. O que ela tinha em casa (4:2). 3. Pedir vasilhas aos vizinhos (4:3), com o motor cena-busca.
   4. De porta fechada, ela enche as vasilhas (4:4-5), com Painel.tocar. 5. Quando o azeite parou (4:6).
   6. Vender, pagar e viver (4:7), com Painel.montar. 7. Para que servia o azeite nos tempos bíblicos, com Painel.ligar.
   Época: reino de Israel, século 9 a.C. Quem não pagava uma dívida podia perder os filhos como servos do credor. As vasilhas eram de barro. */
Jogos.registrar('azeite', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const VIUVA = (s, a, f) => D.P(0, 0, { c: '#5a5f72', b: '#8a7a5a', m: 1, v: '#cfc4ac', k: 1, h: 1, a: a || 'baixo', s: s || .92, f });
  const ELISEU = (s, a, f) => D.P(0, 0, { c: '#7a6a4a', b: '#4a3a2a', k: 1, h: 3, d: true, a: a || 'baixo', s: s || 1, f });
  const FILHO = (i, s, a, f) => D.P(0, 0, { c: ['#b9774a', '#6b8a5a'][i], b: '#8a5a32', k: 1, h: i, a: a || 'baixo', s: s || [.7, .58][i], f });
  const VIZINHA = (s, a, f) => D.P(0, 0, { c: '#a8432f', b: '#d9b13b', m: 1, v: '#e9d8b4', k: 2, h: 1, a: a || 'baixo', s: s || .8, f });
  /* vasilhas de barro; base em (0,0). cheia: mostra o azeite na boca */
  const FORMAS = {
    jarro: ['M-11 0 Q-19 -14 -12 -26 Q-7 -31 -7 -37 H7 Q7 -31 12 -26 Q19 -14 11 0Z', 7, -37],
    pote: ['M-13 0 Q-24 -14 -15 -27 H15 Q24 -14 13 0Z', 15, -27],
    bilha: ['M-9 0 Q-16 -10 -10 -20 Q-5 -25 -5 -31 H5 Q5 -25 10 -20 Q16 -10 9 0Z', 5, -31],
    tigela: ['M-9 0 Q-20 -5 -20 -15 H20 Q20 -5 9 0Z', 20, -15]
  };
  const VASO = (x, y, s, forma, cor, cheia, asas) => { const f = FORMAS[forma]; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + (asas ? '<path d="M-9 -34 Q-23 -32 -15 -18 M9 -34 Q23 -32 15 -18" fill="none" stroke="#22303c" stroke-width="5.4"/><path d="M-9 -34 Q-23 -32 -15 -18 M9 -34 Q23 -32 15 -18" fill="none" stroke="' + cor + '" stroke-width="2.6"/>' : '') +
    '<path d="' + f[0] + '" fill="' + cor + '" ' + K + '/><path d="M-9 -14 Q0 -10 9 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/><ellipse cy="' + f[2] + '" rx="' + f[1] + '" ry="' + (f[1] > 12 ? 4.4 : 3) + '" fill="' + (cheia ? '#e8b92a' : '#4a2f1c') + '" ' + K + ' stroke-width="2"/>' + (cheia ? '<path d="M-' + (f[1] * .5) + ' ' + (f[2] - .6) + ' h' + (f[1] * .6) + '" stroke="#fff6c8" stroke-width="1.8" stroke-linecap="round"/>' : '') + '</g>'; };
  /* dentro da casa: parede de barro, janela pequena, porta de madeira e lamparina */
  const CASA = (porta) => '<rect width="320" height="200" fill="#dcc197"/><rect y="150" width="320" height="50" fill="#a9875a"/><rect y="150" width="320" height="3" fill="#fff" opacity=".18"/><path d="M0 18 H320" stroke="#7a5a38" stroke-width="9"/>' + [30, 90, 150, 210, 270].map((x) => '<circle cx="' + x + '" cy="18" r="6" fill="#8a6640" ' + K + ' stroke-width="1.8"/>').join('') +
    '<rect x="34" y="52" width="30" height="24" fill="#bfe3f7" ' + K + '/><path d="M49 52 V76 M34 64 H64" stroke="#7a5a38" stroke-width="3"/>' + (porta ? '<rect x="262" y="66" width="44" height="86" fill="#8a5a32" ' + K + '/><path d="M276 66 V152 M291 66 V152" stroke="#6b4424" stroke-width="2"/><rect x="258" y="104" width="52" height="7" rx="2" fill="#6b4424" ' + K + ' stroke-width="1.8"/>' : '<rect x="262" y="66" width="44" height="86" fill="#cfe6f2" ' + K + '/><rect x="262" y="128" width="44" height="24" fill="#cbb67e"/>') +
    '<rect x="196" y="74" width="34" height="5" fill="#7a5a38" ' + K + ' stroke-width="1.6"/><path d="M203 74 q-2 -8 9 -8 q9 0 13 3 q-1 5 -6 5z" fill="#b5673a" ' + K + ' stroke-width="1.8"/><path d="M225 68 q-4 -6 0 -11 q4 5 0 11z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.2"/>';
  /* cesto de azeitonas com um ramo de oliveira */
  const AZEITONAS = (x, y) => g(x, y, '<g transform="scale(1.5)">' + [[-13, -17], [-5, -19], [4, -18], [12, -17], [-9, -23], [0, -25], [8, -23]].map(([a, b], i) => '<ellipse cx="' + a + '" cy="' + b + '" rx="4.6" ry="3.8" fill="' + ['#5c6b2c', '#3f3a3f', '#74813a'][i % 3] + '" stroke="#22303c" stroke-width="1.4"/>').join('') + D.cesto(0, 0, 1) + '<path d="M22 -6 Q36 -16 44 -34" fill="none" stroke="#6b4a2c" stroke-width="2.4"/>' + [[28, -12, 30], [33, -20, -70], [38, -22, 25], [41, -32, -75], [45, -36, -20]].map(([a, b, r]) => '<ellipse cx="' + a + '" cy="' + b + '" rx="7" ry="2.6" fill="#8a9a5a" stroke="#22303c" stroke-width="1.2" transform="rotate(' + r + ' ' + a + ' ' + b + ')"/>').join('') + '</g>');
  const RUA = D.ceu('day') + D.morros(96, '#c9d49a', '#a8bf74') + D.casa(4, 140, 76, 62, '#ead3a2') + D.casa(98, 134, 58, 50, '#f1dcae') + D.casa(176, 138, 66, 66, '#e3c894') + D.casa(258, 134, 58, 48, '#ead3a2') + '<rect y="134" width="320" height="66" fill="#d2ba86"/><path d="M0 136 H320" stroke="#b39a66" stroke-width="2"/><path d="M0 172 Q90 158 170 168 T320 162" stroke="#b9a06c" stroke-width="2" fill="none" opacity=".7"/>';
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.morros(120, '#c9d49a', '#a8bf74') + D.chao(152, '#cbb67e') + D.casa(228, 154, 78, 60, '#e3c894') + g(176, 194, ELISEU(1.12, 'segura', true)) + g(114, 194, VIUVA(1.04, 'abertos')) + g(72, 194, FILHO(0, .8)) + g(42, 194, FILHO(1, .66)),
        titulo: T('Uma família em apuros'), quem: T('A viúva'), fala: T('"Eliseu, meu marido morreu, e você sabe que ele amava a Deus. Agora o homem a quem devemos dinheiro quer levar os meus dois filhos para serem servos dele!"'), ref: '2 Reis 4:1', botao: T('Ajudar a viúva') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CASA(false) + g(196, 194, ELISEU(1.14, 'aponta', true)) + g(118, 194, VIUVA(1.06, 'segura')) + VASO(64, 190, .9, 'bilha', '#b5673a'),
        sub: T('O profeta pergunta'), pergunta: T('Eliseu perguntou: "O que você tem em casa?" O que ela respondeu?'),
        opcoes: [T('Só uma vasilha com um pouco de azeite'), T('Um saco cheio de moedas'), T('Muitas vasilhas de vinho')], certa: 0, ref: '2 Reis 4:2',
        explica: T('Era muito pouco. Mas Deus pode usar o pouco que temos.') });
      if (!c.vivo()) return;
      await vizinhos();
      if (!c.vivo()) return;
      /* encher as vasilhas, uma por uma, com a porta fechada */
      const CORES = ['#b5673a', '#c98a52', '#a8573a', '#c9774a'], TIPOS = ['jarro', 'pote', 'bilha', 'tigela'];
      const NV = [4, 6, 8][nv], POS = Array.from({ length: NV }, (_, i) => { const cols = NV / 2, l = Math.floor(i / cols), k = i % cols; return [140 + (k + .5 + (l ? .12 : -.12)) * (172 / cols), l ? 194 : 164]; });
      await Painel.tocar(el, { sub: T('De porta fechada'), ref: '2 Reis 4:4-5', titulo: T('Encha as vasilhas'), total: NV,
        texto: T('Ela fechou a porta e ficou só com os filhos. Eles traziam as vasilhas, e ela derramava o azeite. Toque em cada vasilha vazia para enchê-la.'),
        fim: { titulo: T('Todas cheias!'), texto: T('Daquela vasilha pequena saiu azeite para encher todas as outras. Deus fez um milagre dentro daquela casa.') },
        desenho: (n, feitos) => ({
          fundo: CASA(true) + g(86, 192, VIUVA(1.1, 'segura')) + '<g transform="translate(103 162) rotate(' + (n && n < NV ? 64 : 0) + ')">' + VASO(0, 8, .56, 'bilha', '#8a4a2a') + '</g>' + g(26, 192, FILHO(0, .8, n >= NV ? 'cima' : 'segura')) + g(52, 196, FILHO(1, .64, n >= NV ? 'cima' : 'baixo')) +
            POS.map((p, i) => feitos.includes(i) ? VASO(p[0], p[1], .86, TIPOS[i % 4], CORES[(i * 3) % 4], true) : '').join(''),
          alvos: POS.map((p, i) => ({ i, nome: T('Vasilha {n}', { n: i + 1 }), area: [p[0] - 86 / NV - 9, p[1] - 34, 172 / NV + 18, 38], svg: VASO(p[0], p[1], .86, TIPOS[i % 4], CORES[(i * 3) % 4]) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const CHEIAS = [[150, 176, 'jarro'], [184, 178, 'pote'], [220, 176, 'bilha'], [160, 196, 'tigela'], [204, 197, 'jarro'], [240, 196, 'pote']].map(([x, y, f], i) => VASO(x, y, .84, f, CORES[i % 4], true)).join('');
      erros += await Painel.escolha(el, { arte: CASA(true) + g(80, 194, VIUVA(1.1, 'abertos')) + g(36, 194, FILHO(0, .8, 'abertos')) + CHEIAS,
        sub: T('A última vasilha'), pergunta: T('A mãe pediu: "Traga mais uma vasilha." O filho disse: "Não há mais nenhuma." O que aconteceu então?'),
        opcoes: [T('O azeite parou de correr'), T('O azeite se espalhou pelo chão'), T('As vasilhas ficaram vazias de novo')], certa: 0, ref: '2 Reis 4:6',
        explica: T('O azeite só parou quando não havia mais onde pôr. Nada faltou e nada foi desperdiçado.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: RUA + g(214, 194, ELISEU(1.1, 'aponta', true)) + g(136, 194, VIUVA(1.02, 'segura')) + VASO(100, 194, .86, 'jarro', '#b5673a', true) + VASO(66, 195, .8, 'pote', '#c98a52', true),
        sub: T('O conselho de Eliseu'), titulo: T('Monte o que Eliseu mandou fazer'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Venda o azeite,'), T('pague a dívida'), T('e viva do que sobrar.')] : [T('Vá, venda o azeite'), T('e pague a sua dívida.'), T('Você e os seus filhos'), T('podem viver'), T('do que sobrar.')] });
      if (!c.vivo()) return;
      const pares = [
        [T('Acender as lamparinas'), T('A luz da casa e da tenda de Deus'), T('O candelabro da tenda de Deus queimava azeite puro de oliveira.'), 'Êxodo 27:20'],
        [T('Fazer pão'), T('A comida de cada dia'), T('A viúva de Sarepta fez pão para Elias com farinha e azeite.'), '1 Reis 17:12-16'],
        [T('Cuidar de feridas'), T('O bom samaritano fez isso na estrada'), T('Ele pôs azeite e vinho nas feridas do homem machucado.'), 'Lucas 10:34'],
        [T('Ungir um rei'), T('Samuel derramou azeite na cabeça de Davi'), T('Ungir mostrava que Deus tinha escolhido aquela pessoa.'), '1 Samuel 16:13'],
        [T('Orar pelos doentes'), T('Os presbíteros ungem e oram'), T('Tiago ensina a igreja a orar por quem está doente, ungindo com azeite em nome do Senhor.'), 'Tiago 5:14']];
      erros += await Painel.ligar(el, { arte: CASA(true) + VASO(90, 192, 1.5, 'jarro', '#b5673a', true, true) + VASO(150, 194, 1.2, 'tigela', '#c98a52', true) + AZEITONAS(232, 192),
        sub: T('Por que o azeite valia tanto?'), titulo: T('Ligue o uso do azeite ao exemplo'), texto: T('O azeite era feito de azeitonas amassadas e servia para muitas coisas.'), pares: pares.slice(0, [3, 4, 5][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) Progresso.personagem('eliseu');
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CASA(true) + g(160, 178, VIUVA(1.1, 'cima')) + g(112, 186, FILHO(0, .84, 'cima')) + g(206, 186, FILHO(1, .7, 'cima')) + VASO(42, 194, 1, 'jarro', '#b5673a', true, true) + VASO(80, 196, .8, 'pote', '#c98a52', true) + VASO(244, 196, .8, 'bilha', '#a8573a', true) + VASO(284, 195, .9, 'pote', '#c9774a', true),
        titulo: T('A família ficou junta'), texto: T('A dívida foi paga, e os filhos ficaram com a mãe. Deus vê as nossas necessidades e cuida de quem confia nele.'),
        verso: T('O meu Deus suprirá todas as necessidades de vocês.'), ref: 'Filipenses 4:19', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- as vasilhas dos vizinhos ---------- */
    function vizinhos() {
      return new Promise((pronto) => {
        const alvos = [
          { nome: T('O jarro de duas asas'), x: 40, y: 146, r: 15, svg: VASO(40, 162, .84, 'jarro', '#b5673a', false, true) },
          { nome: T('O pote largo'), x: 168, y: 140, r: 14, svg: VASO(168, 151, .74, 'pote', '#c98a52') },
          { nome: T('A tigela'), x: 118, y: 188, r: 14, svg: VASO(118, 193, .82, 'tigela', '#a8573a') },
          { nome: T('A bilha'), x: 252, y: 138, r: 13, svg: VASO(252, 150, .76, 'bilha', '#c9774a') },
          { nome: T('O jarro escuro'), x: 300, y: 174, r: 15, svg: VASO(300, 190, .8, 'jarro', '#7a4630') },
          { nome: T('O pote claro'), x: 74, y: 182, r: 14, svg: VASO(74, 193, .72, 'pote', '#d9b083') }
        ].slice(0, [4, 5, 6][nv]);
        el.innerHTML = '<p class="jg-sub">' + esc(T('Eliseu disse: "Peça vasilhas vazias emprestadas a todos os vizinhos. Não peça poucas!" Encontre as vasilhas na rua.')) + ' ' + c.biblia('2 Reis 4:3') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, {
          titulo: T('As vasilhas dos vizinhos'), cena: RUA + D.arbusto(88, 142, .6) + g(214, 188, VIZINHA(.86, 'abertos', true)) + g(152, 194, FILHO(1, .62, 'cima')) + D.pedra(20, 184, 8) + alvos.map((a) => a.svg).join(''), alvos,
          dica: T('Toque em cada coisa da lista quando a encontrar.'), ajuda: nv === 0 ? 10 : 20,
          aoFim: (e) => { erros += Math.min(3, e.erros || 0); setTimeout(() => pronto(0), 700); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
