/* Lázaro (João 11:1-45). Aventura em etapas:
   1. O recado de Marta e Maria (11:1-3). 2. Jesus espera dois dias (11:4-7). 3. "Eu sou a ressurreição e a vida" (11:20-27), com Painel.montar.
   4. Jesus chora (11:32-36). 5. "Tirem a pedra" (11:38-41), com Painel.tocar. 6. A oração e o chamado (11:41-43).
   7. As faixas (11:44), com Painel.tocar. 8. O que cada um fez (11:19-45), com Painel.ligar.
   Época: Betânia, uns 3 km de Jerusalém, século 1. O túmulo era uma caverna fechada com uma pedra; o corpo era envolto em faixas de linho, com um lenço no rosto. */
Jogos.registrar('lazaro', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { s: s || 1, a: a || 'baixo', f });
  const MARTA = (s, a, f) => D.P(0, 0, { c: '#5a8a7a', b: '#8a5a32', m: 1, v: '#efe0bc', k: 1, h: 1, a: a || 'baixo', s: s || 1, f });
  const MARIA = (s, a, f) => D.P(0, 0, { c: '#8b5aa8', b: '#d9c08a', m: 1, v: '#e0c8ec', k: 1, h: 0, a: a || 'baixo', s: s || .96, f });
  const LAZARO = (s, a, f) => D.P(0, 0, { c: '#e9dfc6', b: 0, k: 1, h: 0, d: true, a: a || 'baixo', s: s || 1, f });
  const AMIGO = (i, s, a, f) => D.P(0, 0, { c: ['#a08a5a', '#5a6a7a', '#b9774a'][i], b: '#6b4a2c', k: i, h: i, d: true, a: a || 'baixo', s: s || .9, f });
  const BETANIA = (ceu) => D.ceu(ceu || 'day') + D.morros(112, '#cfd3a0', '#aebf7c') + D.casa(206, 150, 66, 56, '#ead3a2') + D.casa(280, 146, 50, 46, '#e3c894') + D.chao(148, '#d3bd86') + D.arvore(24, 158, 1.1);
  const PEDRA = (x, y, rot) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')"><circle r="29" fill="#a89a80" ' + K + '/><path d="M-16 -12 q6 -7 14 -6 M9 12 q7 -2 9 -9 M-9 13 l7 5 M6 -16 l6 5" stroke="#6d6250" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle r="22" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/></g>';
  /* o túmulo na rocha: px é quanto a pedra já rolou para o lado (0 fechado, 58 aberto) */
  const TUMULO = (px, luz) => '<path d="M112 156 C104 92 146 44 214 42 C286 42 330 74 326 156Z" fill="#c4b595" ' + K + '/><path d="M150 86 Q176 62 206 60 M256 66 Q286 78 296 104 M132 128 q8 -10 6 -22" stroke="#8f8064" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M182 156 V118 Q184 92 208 92 Q232 92 234 118 V156Z" fill="#241c16" ' + K + '/>' + (luz ? '<path d="M187 156 V120 Q190 97 208 97 Q226 97 229 120 V156Z" fill="#ffe9a8" opacity=".5"/>' : '') + '<path d="M168 157 H312" stroke="#7d705a" stroke-width="5" stroke-linecap="round"/>' + (px === null ? '' : PEDRA(208 + px, 127, px * 2));
  const LUGAR = (px, luz, ceu) => D.ceu(ceu || 'day') + D.morros(120, '#cfd3a0', '#aebf7c') + D.chao(154, '#d3bd86') + TUMULO(px, luz) + D.arbusto(300, 160, .7);
  const MENSAGEIRO = (s, f) => D.P(0, 0, { c: '#c9774a', b: '#5a3a1c', k: 2, h: 1, a: 'aponta', s: s || 1, f });

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: BETANIA() + g(104, 194, MARTA(1.12, 'abertos')) + g(160, 194, MARIA(1.08, 'ora')) + g(62, 192, MENSAGEIRO(.92, true)),
        titulo: T('Uma notícia triste'), fala: T('Em Betânia, perto de Jerusalém, moravam três irmãos que Jesus amava: Marta, Maria e Lázaro. Lázaro ficou muito doente. As irmãs mandaram dizer a Jesus: "Senhor, aquele que você ama está doente."'), ref: 'João 11:1-3', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(118, '#c9d49a', '#a8bf74') + D.chao(152, '#d3bd86') + D.palmeira(40, 160, 1.3) + g(124, 194, JESUS(1.16, 'abertos')) + g(196, 194, MENSAGEIRO(1.02, true)) + g(246, 194, AMIGO(0, 1)) + g(284, 192, AMIGO(1, .94, 'baixo', true)),
        sub: T('Jesus recebe o recado'), pergunta: T('Jesus amava os três irmãos. O que ele fez quando soube que Lázaro estava doente?'),
        opcoes: [T('Esperou dois dias e depois foi a Betânia'), T('Mandou um remédio'), T('Disse que não podia ir')], certa: 0, ref: 'João 11:4-7',
        explica: T('Não foi por falta de amor. Jesus sabia o que ia fazer, e disse que aquilo mostraria a glória de Deus. Quando ele chegou, Lázaro tinha morrido havia quatro dias.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: BETANIA() + g(110, 194, JESUS(1.18, 'abertos')) + g(178, 194, MARTA(1.1, 'ora', true)),
        sub: T('Marta vai ao encontro de Jesus'), titulo: T('Monte o que Jesus disse a Marta'), texto: T('Marta disse: "Senhor, se você estivesse aqui, meu irmão não teria morrido." Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Eu sou a ressurreição'), T('e a vida.'), T('Quem crê em mim viverá.')] : [T('Eu sou a ressurreição'), T('e a vida.'), T('Quem crê em mim,'), T('ainda que morra,'), T('viverá.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: BETANIA('dawn') + g(196, 192, AMIGO(1, .9, 'baixo', true)) + g(232, 190, AMIGO(2, .86, 'ora', true)) + g(94, 194, JESUS(1.18, 'baixo')) + '<path d="M91 146 q-3 5 0 7 q3 -2 0 -7z" fill="#6fb7e0" stroke="#22303c" stroke-width=".8"/>' + g(148, 194, MARIA(1.06, 'ora', true)),
        sub: T('Maria chora'), pergunta: T('Maria caiu aos pés de Jesus, chorando, e os amigos dela também choravam. O que Jesus fez?'),
        opcoes: [T('Jesus chorou'), T('Jesus foi embora'), T('Jesus mandou que parassem de chorar')], certa: 0, ref: 'João 11:32-36',
        explica: T('Os amigos disseram: "Vejam como ele o amava!" Jesus entende a nossa tristeza e fica perto de quem chora.') });
      if (!c.vivo()) return;
      const NP = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('Diante do túmulo'), ref: 'João 11:38-41', titulo: T('"Tirem a pedra!"'), total: NP,
        texto: T('O túmulo era uma caverna fechada com uma pedra pesada. Toque na pedra para ajudar os homens a rolá-la.'),
        fim: { titulo: T('O túmulo está aberto'), texto: T('Marta ficou preocupada, porque já fazia quatro dias. Jesus respondeu: "Eu não disse que, se você crer, verá a glória de Deus?"') },
        desenho: (n) => { const px = 62 * n / NP; return {
          fundo: LUGAR(null) + (n >= NP ? PEDRA(208 + px, 127, px * 2) : '') + g(152 + px * .55, 164, AMIGO(0, .92, 'aponta')) + g(130 + px * .55, 172, AMIGO(2, .96, 'aponta')) + g(36, 194, JESUS(1.12, 'aponta')) + g(82, 194, MARTA(1, 'ora')),
          alvos: [{ i: n, nome: T('A pedra'), area: [176 + px, 94, 66, 68], svg: PEDRA(208 + px, 127, px * 2) }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: LUGAR(62, true) + g(86, 194, JESUS(1.2, 'cima')) + g(134, 194, MARTA(.98, 'ora')) + g(36, 192, MARIA(.94, 'ora')),
        sub: T('Jesus ora ao Pai'), pergunta: T('Jesus olhou para o céu e agradeceu: "Pai, obrigado porque me ouviste." Depois, o que ele disse em voz alta?'),
        opcoes: [T('"Lázaro, venha para fora!"'), T('"Fechem o túmulo!"'), T('"Voltem amanhã!"')], certa: 0, ref: 'João 11:41-43',
        explica: T('Jesus tem poder sobre a morte. Bastou uma palavra dele, e Lázaro viveu outra vez!') });
      if (!c.vivo()) return;
      /* as faixas: o lenço do rosto e as voltas de linho no corpo */
      const NF = [4, 5, 6][nv], TOPO = 101, ALT = (186 - TOPO) / (NF - 1);
      const larg = (y) => 25 + (y - TOPO) * .17;
      const FAIXA = (i) => {
        if (!i) return '<ellipse cx="160" cy="87" rx="25" ry="23" fill="#f4efe0" ' + K + '/><path d="M137 80 Q160 90 183 78 M136 92 Q160 102 184 90 M148 67 Q160 72 174 67" stroke="#c9bfa6" stroke-width="2.2" fill="none"/>';
        const a = TOPO + (i - 1) * ALT, b = a + ALT + 1, la = larg(a), lb = larg(b), m = (a + b) / 2;
        return '<path d="M' + (160 - la) + ' ' + a + ' Q160 ' + (a + 5) + ' ' + (160 + la) + ' ' + a + ' L' + (160 + lb) + ' ' + b + ' Q160 ' + (b + 5) + ' ' + (160 - lb) + ' ' + b + 'Z" fill="#f4efe0" ' + K + '/><path d="M' + (163 - la) + ' ' + (m + 1) + ' Q160 ' + (m + 7) + ' ' + (157 + la) + ' ' + (m - 2) + '" stroke="#c9bfa6" stroke-width="2.2" fill="none"/>';
      };
      const VOLTA = (x, y, r) => '<path d="M' + x + ' ' + y + ' q8 -7 16 0 t14 1" stroke="#22303c" stroke-width="7.5" fill="none" stroke-linecap="round" transform="rotate(' + r + ' ' + x + ' ' + y + ')"/><path d="M' + x + ' ' + y + ' q8 -7 16 0 t14 1" stroke="#f4efe0" stroke-width="4.4" fill="none" stroke-linecap="round" transform="rotate(' + r + ' ' + x + ' ' + y + ')"/>';
      await Painel.tocar(el, { sub: T('Lázaro está vivo!'), ref: 'João 11:44', titulo: T('Tire as faixas'), total: NF,
        texto: T('Lázaro saiu com as mãos e os pés presos em faixas e um lenço no rosto. Jesus disse: "Soltem-no e deixem-no ir." Toque em cada faixa para soltá-la.'),
        fim: { titulo: T('Que alegria!'), texto: T('Marta e Maria abraçaram o irmão. A casa que estava triste ficou cheia de alegria.') },
        desenho: (n, feitos) => ({
          fundo: D.ceu('day') + D.chao(150, '#d3bd86') + '<path d="M58 160 C46 70 96 22 160 22 C224 22 274 70 262 160Z" fill="#c4b595" ' + K + '/><path d="M112 160 V84 Q116 44 160 44 Q204 44 208 84 V160Z" fill="#241c16" ' + K + '/><path d="M120 160 V88 Q124 52 160 52 Q196 52 200 88 V160Z" fill="#ffe9a8" opacity=".35"/>' +
            g(56, 194, MARTA(1.2, n >= NF ? 'cima' : 'abertos')) + g(264, 194, MARIA(1.16, n >= NF ? 'cima' : 'abertos', true)) + g(160, 190, LAZARO(2.05, n >= NF ? 'abertos' : 'baixo')) + feitos.map((i, k) => VOLTA([92, 206, 100, 214, 84, 222][k], [190, 192, 180, 180, 170, 168][k], k * 23 % 30 - 12)).join(''),
          alvos: Array.from({ length: NF }, (_, i) => ({ i, nome: i ? T('Faixa {n}', { n: i }) : T('O lenço do rosto'), area: i ? [112, TOPO + (i - 1) * ALT, 96, ALT] : [130, 62, 60, 38], svg: FAIXA(i) })).filter((a) => !feitos.includes(a.i)).reverse() }) });
      if (!c.vivo()) return;
      const pares = [
        [T('Marta'), T('Saiu ao encontro de Jesus e disse que cria nele'), T('Marta disse: "Sim, Senhor, eu creio que você é o Cristo, o Filho de Deus."'), 'João 11:20-27'],
        [T('Maria'), T('Caiu aos pés de Jesus, chorando'), T('Maria levou a sua tristeza a Jesus, e ele chorou com ela.'), 'João 11:32-35'],
        [T('Os amigos'), T('Vieram consolar as duas irmãs'), T('Quando alguém está triste, a nossa companhia já ajuda muito.'), 'João 11:19'],
        [T('Muitos que viram'), T('Creram em Jesus'), T('Quem viu o que Jesus fez passou a crer nele.'), 'João 11:45']];
      erros += await Painel.ligar(el, { arte: BETANIA('gold') + g(100, 194, MARTA(1.08, 'cima')) + g(144, 194, LAZARO(1.12, 'abertos')) + g(188, 194, MARIA(1.04, 'cima')) + g(246, 192, AMIGO(1, .92, 'cima')) + g(284, 192, AMIGO(2, .9, 'cima')),
        sub: T('Naquele dia em Betânia'), titulo: T('Ligue cada um ao que fez'), pares: pares.slice(0, nv === 0 ? 3 : 4) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('lazaro'); Progresso.lugar('Betânia'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: BETANIA('gold') + D.sol(126, 40, 18) + g(118, 194, JESUS(1.22, 'abertos')) + g(174, 194, LAZARO(1.14, 'cima')) + g(66, 194, MARTA(1.04, 'cima')) + g(224, 194, MARIA(1, 'cima')),
        titulo: T('Jesus é a vida'), texto: T('Tempos depois, o próprio Jesus venceu a morte e ressuscitou. Por isso, quem confia nele tem esperança, mesmo nos dias mais tristes.'),
        verso: T('Eu sou a ressurreição e a vida; quem crê em mim, ainda que esteja morto, viverá.'), ref: 'João 11:25', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
