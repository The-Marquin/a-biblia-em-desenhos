/* Nicodemos visita Jesus à noite (João 3:1-21; 7:50-51; 19:38-42). Aventura em etapas:
   1. Quem era Nicodemos (3:1-2). 2. As ruas à noite, com Painel.tocar. 3. Nascer de novo (3:3-4).
   4. O vento (3:8), com Painel.tocar. 5. Do Espírito (3:5-7). 6. A serpente de bronze (3:14-15; Números 21:8-9).
   7. João 3:16, com Painel.montar. 8. Nicodemos depois (João 7 e 19), com Painel.ligar.
   A Bíblia não diz em que lugar da casa os dois conversaram; o desenho usa o terraço, comum nas casas de Jerusalém.
   Lamparinas de barro com azeite; ruas estreitas de pedra; poste com a serpente de bronze. */
Jogos.registrar('nicodemos', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  /* luz suave, sem borda */
  const LUZ = (x, y, r, cor, op) => { const id = 'nc-' + Math.round(x) + '-' + Math.round(y) + '-' + Math.round(r); return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + cor + '" stop-opacity="' + op + '"/><stop offset=".55" stop-color="' + cor + '" stop-opacity="' + op * .55 + '"/><stop offset="1" stop-color="' + cor + '" stop-opacity="0"/></radialGradient><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + ')"/>'; };
  const NICO = (s, a, f) => D.P(0, 0, { c: '#5a3a8a', b: '#f4c66a', d: '#c4c4c4', h: 3, k: 1, u: '#efe6d0', a: a || 'baixo', s: s || 1, f });
  const CHAMA = (x, y, s) => D.an('an-pulsa', '<circle cx="' + x + '" cy="' + y + '" r="' + 26 * s + '" fill="#ffd98a" opacity=".3"/>') + '<path d="M' + x + ' ' + (y + 7 * s) + ' q' + -7 * s + ' ' + -8 * s + ' 0 ' + -17 * s + ' q' + 8 * s + ' ' + 9 * s + ' 0 ' + 17 * s + 'Z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.600"/>';
  const LAMP = (x, y, s, acesa) => (acesa ? CHAMA(x + 14 * s, y - 13 * s, s) : '') + '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-15 3 Q-17 -8 -2 -8 Q9 -8 18 -5 L15 0 Q8 4 -15 3Z" fill="#c9774a" ' + K + '/><ellipse cx="-2" cy="-7" rx="3.500" ry="1.400" fill="#5e3b1d"/></g>';
  const NOITE = '<rect width="320" height="200" fill="#26304e"/>' + D.estrelas(34, 11, 96) + D.lua(280, 34);
  /* rua de Jerusalém à noite: quanto mais lamparinas, mais clara */
  const RUA = (n, t) => { const luz = n / t; return NOITE + [[-8, 104, 60, '#4c5274'], [50, 90, 54, '#565c80'], [102, 110, 58, '#4c5274'], [158, 84, 56, '#5b6188'], [212, 102, 52, '#4f5578'], [262, 78, 70, '#62688f']].map((h) => '<rect x="' + h[0] + '" y="' + (158 - h[1]) + '" width="' + h[2] + '" height="' + h[1] + '" fill="' + h[3] + '" ' + K + '/><path d="M' + (h[0] - 3) + ' ' + (158 - h[1]) + ' h' + (h[2] + 6) + '" stroke="#22303c" stroke-width="6"/><rect x="' + (h[0] + h[2] / 2 - 6) + '" y="' + (167 - h[1]) + '" width="12" height="13" fill="#22283f" ' + K + ' stroke-width="1.800"/>').join('') + '<rect y="156" width="320" height="44" fill="#6a6c86"/><path d="M0 156 H320" ' + K + '/><path d="M0 170 H320 M0 185 H320 M36 156 V170 M92 156 V170 M150 156 V170 M212 156 V170 M272 156 V170 M14 170 V185 M66 170 V185 M124 170 V185 M184 170 V185 M242 170 V185 M298 170 V185 M44 185 V200 M104 185 V200 M164 185 V200 M224 185 V200 M282 185 V200" stroke="#50526c" stroke-width="1.800"/><rect width="320" height="200" fill="#ffb85a" opacity="' + (luz * .16).toFixed(2) + '"/>'; };
  const PORTA = (aberta) => '<path d="M278 158 V112 Q295 92 312 112 V158Z" fill="' + (aberta ? '#ffdf94' : '#4a3222') + '" ' + K + '/>' + (aberta ? '' : '<path d="M295 103 V158" stroke="#22303c" stroke-width="1.800"/><circle cx="301" cy="136" r="2.200" fill="#d9b13b"/>');
  /* o terraço da casa, com muretinha, sob as estrelas */
  const TERRACO = (claro) => NOITE + '<path d="M0 128 V112 H18 V104 H40 V116 H62 V98 H86 V110 H112 V120 H140 V106 H166 V114 H190 V100 H214 V112 H240 V104 H266 V116 H290 V108 H320 V128Z" fill="#3a4268" stroke="#22303c" stroke-width="2"/><path d="M26 108 h5 v5 h-5Z M72 104 h5 v5 h-5Z M150 111 h5 v5 h-5Z M200 106 h5 v5 h-5Z M252 110 h5 v5 h-5Z" fill="#ffd98a"/><rect y="124" width="320" height="26" fill="#8f7f78" ' + K + '/><path d="M0 137 H320 M30 124 V137 M84 124 V137 M140 124 V137 M196 124 V137 M252 124 V137 M306 124 V137 M56 137 V150 M112 137 V150 M168 137 V150 M224 137 V150 M280 137 V150" stroke="#6d605c" stroke-width="1.800"/><rect y="150" width="320" height="50" fill="#a58f7c"/><path d="M0 150 H320" ' + K + '/>' + (claro ? LUZ(164, 166, 130, '#ffd98a', .42) : '');
  const MESA = (x, y) => g(x, y, '<path d="M-22 0 V-22 H22 V0" fill="none" stroke="#22303c" stroke-width="8"/><path d="M-22 0 V-22 H22 V0" fill="none" stroke="#8a5a32" stroke-width="4"/><rect x="-30" y="-28" width="60" height="8" rx="2" fill="#a66a3a" ' + K + '/>') + LAMP(x - 4, y - 32, 1, true);
  /* o que o vento faz: parado e movido */
  const VENTO = [
    ['As roupas no varal', [2, 60, 74, 70], (m) => '<path d="M6 66 Q40 72 74 64" fill="none" stroke="#e9dcc0" stroke-width="2.200"/>' + (m ? '<path d="M14 67 L34 69 Q48 84 62 92 L46 108 Q28 96 14 67Z" fill="#c95a4a" ' + K + '/><path d="M44 69 L64 66 Q76 78 90 84 L78 100 Q58 90 44 69Z" fill="#5a9ac0" ' + K + '/>' : '<path d="M14 67 L34 69 V104 H14Z" fill="#c95a4a" ' + K + '/><path d="M44 69 L64 66 V98 H44Z" fill="#5a9ac0" ' + K + '/>')],
    ['A palmeira', [92, 34, 62, 92], (m) => m ? D.an('an-vento', '<g transform="rotate(13 122 124)">' + D.palmeira(122, 124, 1.050) + '</g>') : D.palmeira(122, 124, 1.050)],
    ['A chama da lamparina', [134, 140, 54, 54], (m) => '<g transform="translate(0 40)">' + g(160, 152, '<path d="M-16 0 V-14 H16 V0Z" fill="#a66a3a" ' + K + '/>') + LAMP(158, 134, 1, false) + D.an('an-pulsa', '<circle cx="172" cy="120" r="22" fill="#ffd98a" opacity=".3"/>') + (m ? '<path d="M170 128 q2 -11 19 -12 q-3 12 -19 12Z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.600"/>' : '<path d="M172 128 q-7 -8 0 -18 q8 9 0 18Z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.600"/>') + '</g>'],
    ['As folhas secas', [206, 152, 58, 44], (m) => (m ? [[216, 160, -30], [236, 146, 20], [252, 132, 50], [246, 166, 10], [272, 150, -10]] : [[214, 188, 0], [226, 191, 20], [238, 187, -15], [248, 191, 10], [232, 184, 40]]).map((p) => '<g transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')"><path d="M-7 0 Q0 -7 8 0 Q0 6 -7 0Z" fill="#c98a3a" ' + K + ' stroke-width="1.600"/><path d="M-6 0 H6" stroke="#7a4f1c" stroke-width="1"/></g>').join('')],
    ['As nuvens', [186, 40, 72, 44], (m) => '<g opacity=".8" transform="translate(' + (m ? 34 : 0) + ' 0)">' + D.nuvemEscura(194, 62, .72) + '</g>']];
  const SOPRO = '<g fill="none" stroke="#eaf6ff" stroke-width="2.400" stroke-linecap="round" opacity=".65"><path d="M8 44 H58 q12 0 11 -9 q-2 -8 -10 -5"/><path d="M92 142 H150 q12 0 11 -8 q-2 -7 -9 -4"/><path d="M196 122 H262 q13 0 12 -9 q-2 -8 -10 -5"/></g>';
  /* o deserto, com a serpente de bronze no poste (Números 21:8-9) */
  const POVO = (i, s, a, f) => D.P(0, 0, { c: ['#5a7a8a', '#a8683a', '#6b8a5a', '#8a5a7a'][i % 4], b: '#5a3a1c', m: i % 2, v: i % 2 ? '#e9d8b4' : 0, k: (i + 1) % 3, h: i % 3, d: i % 2 === 0, a: a || 'cima', s: s || .9, f });
  const BRONZE = D.ceu('gold') + D.deserto(120) + D.tenda(34, 134, .8) + D.tenda(290, 136, .9) + D.chao(140, '#dcb878') + g(196, 190, '<path d="M0 0 V-128" stroke="#22303c" stroke-width="9" stroke-linecap="round"/><path d="M0 0 V-128" stroke="#8a5a32" stroke-width="5" stroke-linecap="round"/><path d="M8 -52 C-18 -58 -18 -72 2 -76 C22 -80 20 -96 -2 -98 C-20 -100 -20 -118 -4 -124 L8 -128" fill="none" stroke="#22303c" stroke-width="10" stroke-linecap="round"/><path d="M8 -52 C-18 -58 -18 -72 2 -76 C22 -80 20 -96 -2 -98 C-20 -100 -20 -118 -4 -124 L8 -128" fill="none" stroke="#d98a3a" stroke-width="6" stroke-linecap="round"/><path d="M4 -132 Q12 -138 18 -130 Q14 -122 5 -124Z" fill="#d98a3a" ' + K + ' stroke-width="1.800"/><circle cx="12" cy="-130" r="1.300" fill="#22303c"/>');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: RUA(0, 1) + PORTA(false) + g(104, 194, NICO(1.7)),
        titulo: T('Um mestre com perguntas'), fala: T('Nicodemos era fariseu e um dos chefes dos judeus. Ele ensinava a Lei de Deus. Sabia dos sinais que Jesus fazia e quis conversar com ele. Foi de noite.'), ref: 'João 3:1-2', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NL = [3, 4, 5][nv], lx = (i) => 26 + i * (NL === 5 ? 56 : NL === 4 ? 72 : 100);
      await Painel.tocar(el, { sub: T('Pelas ruas'), ref: 'João 3:2', titulo: T('Acenda o caminho'), total: NL,
        texto: T('As ruas de Jerusalém eram escuras e estreitas. Toque nas lamparinas para Nicodemos encontrar a casa onde Jesus estava.'),
        fim: { titulo: T('A porta se abriu'), texto: T('Nicodemos disse: "Mestre, sabemos que o senhor veio da parte de Deus." Jesus o recebeu com atenção, mesmo sendo de noite.') },
        desenho: (n, feitos) => ({
          fundo: RUA(n, NL) + PORTA(n >= NL) + feitos.map((i) => LAMP(lx(i), 110, 1, true)).join('') + Array.from({ length: NL }, (_, i) => '<path d="M' + (lx(i) - 17) + ' 115 H' + (lx(i) + 19) + '" stroke="#22303c" stroke-width="5" stroke-linecap="round"/>').join('') + g(34 + n * (216 / NL), 197, NICO(1.14)),
          alvos: Array.from({ length: NL }, (_, i) => ({ i, nome: T('Lamparina {n}', { n: i + 1 }), area: [lx(i) - 24, 80, 50, 42], svg: LAMP(lx(i), 110, 1, false) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TERRACO(true) + MESA(162, 194) + g(82, 194, NICO(1.55, 'abertos')) + g(244, 194, D.J(0, 0, { s: 1.6, a: 'aponta', f: true })),
        sub: T('Uma resposta surpreendente'), pergunta: T('Jesus disse que, para ver o Reino de Deus, é preciso nascer de novo. Nicodemos estranhou. O que ele perguntou?'),
        opcoes: [T('"Como um homem velho pode nascer outra vez?"'), T('"Quanto custa entrar no Reino?"'), T('"Posso trazer os meus livros?"')], certa: 0, ref: 'João 3:3-4',
        explica: T('Nicodemos pensou em nascer como um bebê. Mas Jesus falava de outra coisa: uma vida nova que só Deus pode dar.') });
      if (!c.vivo()) return;
      const NV = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('Como o vento'), ref: 'João 3:8', titulo: T('Veja o que o vento faz'), total: NV,
        texto: T('Jesus usou o vento como exemplo. Ninguém vê o vento, mas dá para ver o que ele faz. Toque em cada coisa para o vento soprar.'),
        fim: { titulo: T('Assim é o Espírito'), texto: T('Não vemos o Espírito Santo, mas vemos o que ele faz: ele muda o coração de quem crê em Jesus.') },
        desenho: (n, feitos) => ({
          fundo: TERRACO(true) + (n >= NV ? SOPRO : '') + feitos.map((i) => VENTO[i][2](true)).join('') + g(294, 196, D.J(0, 0, { s: 1.2, a: 'baixo', f: true })),
          alvos: VENTO.slice(0, NV).map((k, i) => ({ i, nome: T(k[0]), area: k[1], svg: k[2](false) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TERRACO(true) + D.raios(160, 40, '#fff', .16) + MESA(162, 194) + g(82, 194, NICO(1.55, 'segura')) + g(244, 194, D.J(0, 0, { s: 1.6, a: 'abertos' })),
        sub: T('Nascer de novo'), pergunta: T('Então, o que é nascer de novo?'),
        opcoes: [T('Receber de Deus uma vida nova, pelo Espírito'), T('Decorar todas as leis'), T('Voltar a ser um bebê')], certa: 0, ref: 'João 3:5-7',
        explica: T('Não é um prêmio para quem sabe muito, nem para quem faz tudo certo. É um presente de Deus para quem confia em Jesus.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: BRONZE + g(76, 194, POVO(0, 1.2)) + g(124, 196, POVO(1, 1.15)) + g(252, 194, POVO(2, 1.2, 'cima', true)) + g(292, 196, POVO(3, 1.1, 'cima', true)),
        sub: T('Uma história antiga'), pergunta: T('Jesus lembrou uma história do deserto: Moisés levantou uma serpente de bronze num poste, e quem olhava para ela vivia. O que Jesus quis dizer?'),
        opcoes: [T('Que ele seria levantado na cruz para dar vida a quem crê'), T('Que devemos ter medo do deserto'), T('Que o bronze tinha poder para curar')], certa: 0, ref: 'João 3:14-15',
        explica: T('Quem curava era Deus, não o bronze. O povo só precisava olhar e confiar. Do mesmo jeito, quem confia em Jesus recebe a vida eterna.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: TERRACO(true) + D.estrela(160, 46, 13) + D.raios(160, 46, '#fff', .2) + g(102, 194, NICO(1.55, 'ora')) + g(218, 194, D.J(0, 0, { s: 1.7, a: 'abertos' })),
        sub: T('O maior amor'), titulo: T('Monte João 3:16'), texto: T('Este é um dos versículos mais conhecidos da Bíblia. Toque nas partes na ordem certa.'),
        partes: [T('Porque Deus amou o mundo de tal maneira'), T('que deu o seu Filho unigênito,'), T('para que todo aquele que nele crê')].concat(nv === 0 ? [T('não pereça, mas tenha a vida eterna.')] : [T('não pereça,'), T('mas tenha a vida eterna.')]) });
      if (!c.vivo()) return;
      const pares = [
        [T('De noite'), T('Foi conversar com Jesus'), T('Ele chegou com perguntas, e Jesus respondeu.'), 'João 3:1-2'],
        [T('Na reunião dos chefes'), T('Pediu que ouvissem Jesus antes de julgar'), T('Os outros queriam prender Jesus. Nicodemos teve coragem de falar.'), 'João 7:50-51'],
        [T('Depois da cruz'), T('Levou perfumes para o sepultamento'), T('Ele levou uns 33 quilos de mirra e aloés. Já não era em segredo.'), 'João 19:39-40'],
        [T('José de Arimateia'), T('Pediu a Pilatos o corpo de Jesus'), T('Ele seguia Jesus em segredo. Junto com Nicodemos, cuidou do corpo de Jesus.'), 'João 19:38']];
      erros += await Painel.ligar(el, { arte: D.ceu('sunset') + D.morros(116, '#b8a878', '#8f9a5c') + '<path d="M176 152 V92 Q236 44 300 92 V152Z" fill="#a89a84" ' + K + '/><path d="M212 152 V120 Q236 96 260 120 V152Z" fill="#33291f" ' + K + '/><circle cx="286" cy="134" r="20" fill="#c4b8a0" ' + K + '/>' + D.chao(150, '#b5a070') + g(74, 194, NICO(1.55, 'segura')) + g(74, 194, '<g transform="scale(1.55)"><path d="M-9 -14 Q-13 -24 -6 -28 V-31 H6 V-28 Q13 -24 9 -14Z" fill="#e6ddc8" ' + K + ' stroke-width="1.800"/><path d="M-9 -20 H9" stroke="#b08a4a" stroke-width="1.600"/></g>') + g(146, 194, D.P(0, 0, { c: '#3a6a5a', b: '#d9b13b', d: true, h: 1, k: 1, u: '#d9c9a0', a: 'segura', s: 1.5 })) + g(146, 194, '<g transform="scale(1.5)"><rect x="-13" y="-28" width="26" height="9" rx="3" fill="#fbf6e8" ' + K + ' stroke-width="1.800"/><path d="M-8 -24 H9" stroke="#cfc6ae" stroke-width="1.400"/></g>'),
        sub: T('O que aconteceu depois'), titulo: T('Ligue cada momento ao que aconteceu'), texto: T('Nicodemos aparece mais duas vezes no Evangelho de João.'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('nicodemos'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('dawn') + D.sol(236, 62, 18) + D.raios(236, 62, '#fff', .35) + D.cidade(152, '#d9bd88') + D.chao(150, '#cfb67e') + g(104, 194, NICO(1.75, 'cima')) + g(196, 194, D.J(0, 0, { s: 1.75, a: 'abertos' })),
        titulo: T('Da noite para a luz'), texto: T('Nicodemos chegou no escuro, com perguntas, e encontrou a luz do mundo. Você também pode levar as suas perguntas a Jesus. Ele escuta.'),
        verso: T('Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.'), ref: 'João 3:16', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
