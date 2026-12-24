/* Eliseu e os carros de fogo (2 Reis 6:8-23), sem luta: ninguém é ferido. Aventura em etapas:
   1. O plano secreto (6:8). 2. O aviso (6:9-10). 3. Os caminhos seguros (6:10), com Painel.tocar. 4. Quem contou? (6:11-12).
   5. A cidade cercada (6:13-14). 6. "Não tenha medo" (6:15-16). 7. A oração (6:17), com Painel.montar.
   8. O monte cheio de carros de fogo (6:17), com Painel.tocar. 9. Até Samaria (6:18-19). 10. O que fazer com eles? (6:20-22).
   11. A mesa cheia (6:23), com Painel.tocar. 12. Para pensar (Romanos 12:21). 13. Quem foi quem, com Painel.ligar.
   Época: por volta de 850 a.C., no reino do norte. Dotã ficava num monte, a uns 18 km de Samaria, no caminho das caravanas
   (é onde José achou os irmãos, Gênesis 37:17). A Bíblia não diz o nome do rei de Israel nem o do ajudante. */
Jogos.registrar('carros-fogo', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const ELISEU = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#7a6a4a', b: '#4a3a2a', k: 1, h: 3, d: true, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#4a3a2a', '#d9c8a0') + (mais || ''));
  const MOCO = (s, a, f) => R.veste(D.P(0, 0, { c: '#4f8a72', b: '#c9a46a', k: 2, h: 0, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#2f5a48', '#f0d9a4'));
  const REI_I = (s, a, f) => R.veste(D.P(0, 0, { c: '#8a3f6a', b: '#e3b23c', k: 1, h: 1, d: true, r: 1, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#5a2444', '#f2cf5b') + R.xale('#f1e4c4', '#8a3f6a'));
  const REI_S = (s, a, f) => R.veste(D.P(0, 0, { c: '#2f6f6a', b: '#e3b23c', k: 1, h: '#241712', d: true, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#e3b23c', '#1f4a46') + '<path d="M-10.300 -51 Q-10 -62 0 -64 Q10 -62 10.300 -51 Q0 -55 -10.300 -51Z" fill="#e8dcc0" ' + F + '/><path d="M-10.500 -52 Q0 -56.500 10.500 -52" stroke="#e3b23c" stroke-width="3.200" fill="none"/><circle cy="-55" r="1.800" fill="#c8402f"/>');
  const S1 = '#8a4a3a', S2 = '#7a5a3a', S3 = '#94603a';
  const SOL = (x, y, s, i, f, sem) => g(x, y, s, R.sirio([S1, S2, S3][i % 3], f, sem));
  /* a tenda do rei da Síria por dentro */
  const TENDA = '<rect width="320" height="200" fill="#8f5a3e"/><path d="M0 0 H320 V26 Q240 58 160 30 Q80 58 0 26Z" fill="#6f3f2c" ' + K + '/><path d="M40 40 V150 M90 46 V150 M230 46 V150 M280 40 V150" stroke="#6f3f2c" stroke-width="2.400"/><path d="M118 150 Q122 70 160 48 Q198 70 202 150Z" fill="#26304e" ' + K + '/>' + g(160, 74, .8, '<circle cx="-12" cy="4" r="1.500" fill="#fff"/><circle cx="8" cy="-4" r="1.500" fill="#fff"/><circle cx="18" cy="18" r="1.300" fill="#fff"/><circle cx="-20" cy="26" r="1.300" fill="#fff"/>') + '<path d="M124 150 Q140 128 160 134 T198 142 V150Z" fill="#3f4f4a"/>' + E.tenda(160, 150, .5) + '<rect y="150" width="320" height="50" fill="#a87a4e"/><path d="M0 150 H320" ' + K + '/><path d="M20 192 H300 L280 162 H40Z" fill="#a8323a" ' + K + '/><path d="M32 186 H288 M44 168 H276" stroke="#f2cf5b" stroke-width="2" stroke-dasharray="7 5"/>';
  /* o mapa de couro com os caminhos riscados */
  const MESA_MAPA = g(160, 186, 1, '<path d="M-40 0 V-22 M40 0 V-22" stroke="#22303c" stroke-width="7"/><path d="M-40 0 V-22 M40 0 V-22" stroke="#7a4a24" stroke-width="3.600"/><path d="M-52 -22 L-42 -36 H42 L52 -22Z" fill="#a8703c" ' + K + '/><path d="M-36 -25 L-30 -34 H30 L38 -25 Q0 -21 -36 -25Z" fill="#e6cd9c" ' + F + '/><path d="M-24 -27 Q-8 -34 4 -28 T26 -31" stroke="#a8323a" stroke-width="1.800" fill="none" stroke-dasharray="3 2"/>');
  /* Dotã em cima do monte, com a muralha e as casas; o vale embaixo */
  const DOTA = (ceu, semCeu) => (semCeu ? '' : D.ceu(ceu) + (ceu === 'night' ? D.estrelas(34, 9, 80) + D.lua(48, 32) : '')) + '<path d="M0 118 Q34 84 84 96 Q120 70 160 84 Q206 66 246 92 Q290 80 320 108 V200 H0Z" fill="' + (ceu === 'night' ? '#33465a' : '#a9b882') + '" ' + K + '/><path d="M84 164 Q104 112 132 104 H196 Q224 112 244 164Z" fill="' + (ceu === 'night' ? '#4f5a4c' : '#c3b67a') + '" ' + K + '/>' +
    E.casa(134, 88, 22, 22, '#e6cd9c') + E.casa(156, 86, 24, 28, '#d9bd88') + E.casa(178, 88, 20, 20, '#f1dcae') + R.muro(126, 108, 78, 22, '#d6bd8a', true) + '<path d="M158 108 V96 a7 7 0 0 1 14 0 V108Z" fill="#5a3a22" ' + F + '/>' + (ceu === 'night' ? '<path d="M144 78 h4 v5 h-4Z M166 72 h4 v5 h-4Z" fill="#ffd54a"/>' : '') +
    '<path d="M0 160 Q160 146 320 160 V200 H0Z" fill="' + (ceu === 'night' ? '#44503f' : '#cdbf82') + '" ' + K + '/>';
  /* o terraço da casa de Eliseu: a muralha perto e os montes em volta */
  const TERRACO = (ceu) => D.ceu(ceu || 'dawn') + '<path d="M0 104 Q40 46 96 66 Q130 34 172 50 Q214 30 250 60 Q296 44 320 82 V150 H0Z" fill="#b3a56e" ' + K + '/><path d="M20 92 Q56 66 92 78 M130 66 Q162 48 194 62 M226 74 Q262 58 300 80" stroke="#8f8350" stroke-width="2" fill="none"/><path d="M0 124 Q80 104 160 118 T320 112 V160 H0Z" fill="#c9bd7e" ' + K + '/>';
  const PARAPEITO = R.muro(-4, 164, 330, 18, '#dcc594', true) + '<rect y="164" width="320" height="36" fill="#c9a872"/><path d="M0 164 H320" ' + K + '/><path d="M0 181 H320 M50 164 V181 M130 164 V181 M210 164 V181 M290 164 V181 M90 181 V200 M170 181 V200 M250 181 V200" stroke="#a5834e" stroke-width="1.400"/>';
  const EXERCITO = (y, s) => [16, 48, 80, 236, 268, 300].map((x, i) => SOL(x, y + (i % 2) * 3, s, i, x > 160)).join('');
  /* o portão de Samaria, por dentro da cidade */
  const SAMARIA = D.ceu('day') + D.nuvem(60, 24, .6) + E.casa(6, 150, 64, 74, '#e6cd9c', '#3f6fa0') + E.casa(250, 150, 66, 78, '#dcc08c', '#a8483a') + R.muro(70, 150, 180, 92, '#e6d6ae', true) + '<path d="M132 150 V104 a28 28 0 0 1 56 0 V150Z" fill="#8fae6a" ' + K + '/><path d="M134 128 Q160 116 186 128 V150 H134Z" fill="#cdbf82"/><path d="M128 150 V104 a32 32 0 0 1 64 0 V150" fill="none" stroke="#c9ad74" stroke-width="5"/><rect y="150" width="320" height="50" fill="#d6bd88"/><path d="M0 150 H320" ' + K + '/><path d="M0 167 H320 M0 185 H320 M60 150 L46 200 M130 150 L124 200 M200 150 L206 200 M270 150 L284 200" stroke="#b0935c" stroke-width="1.400"/>';
  /* comida da mesa: cada prato com o centro embaixo em 0,0 */
  const PRATOS = [
    ['O pão', '<ellipse cy="-4" rx="17" ry="5" fill="#b5793a" ' + F + '/><path d="M-13 -5 Q-12 -14 0 -14 Q12 -14 13 -5Z" fill="#dba85c" ' + F + '/><path d="M-6 -12 l2 4 M0 -13 v4 M6 -12 l-2 4" stroke="#a8743a" stroke-width="1.400"/>'],
    ['A água', '<path d="M-6 -30 H6 V-25 Q14 -18 11 -6 Q9 0 4 0 H-4 Q-9 0 -11 -6 Q-14 -18 -6 -25Z" fill="#c9774a" ' + F + '/><ellipse cy="-30" rx="6" ry="2" fill="#6fb8e8" ' + F + '/><path d="M-11 -13 Q0 -9 11 -13" stroke="#8a4526" stroke-width="1.500" fill="none"/>'],
    ['As uvas', '<path d="M-16 -4 H16 L11 1 H-11Z" fill="#d9bd88" ' + F + '/>' + [[-8, -7], [0, -7], [8, -7], [-4, -13], [4, -13], [0, -18]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="4.600" fill="#7a3f8f" ' + F + '/>').join('') + '<path d="M0 -22 q2 -5 7 -5" stroke="#5a7a34" stroke-width="2" fill="none"/>'],
    ['As lentilhas', '<path d="M-15 -11 H15 Q14 0 5 1 H-5 Q-14 0 -15 -11Z" fill="#a8603a" ' + F + '/><ellipse cy="-11" rx="15" ry="4" fill="#c9702f" ' + F + '/><path d="M-6 -20 q3 -4 0 -8 M4 -19 q3 -4 0 -8" class="an-fumaca" stroke="#fff" stroke-width="2" opacity=".7" fill="none"/>'],
    ['O queijo', '<ellipse cy="-3" rx="16" ry="4" fill="#b5793a" ' + F + '/><path d="M-11 -4 V-11 Q0 -17 11 -11 V-4 Q0 0 -11 -4Z" fill="#fbf0cc" ' + F + '/><path d="M-11 -11 Q0 -6 11 -11" stroke="#d6c48e" stroke-width="1.400" fill="none"/>'],
    ['As azeitonas', '<path d="M-14 -9 H14 Q12 1 4 1 H-4 Q-12 1 -14 -9Z" fill="#cba66a" ' + F + '/>' + [[-7, -11], [0, -12], [7, -11], [-3, -16], [4, -16]].map(([x, y]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="4" ry="3.200" fill="#6f7f34" ' + F + '/>').join('')]];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: TENDA + R.lampada(262, 118, .9) + '<path d="M246 120 h32 v5 h-32Z M262 125 V160" fill="#8a5a32" ' + F + '/>' + g(96, 194, 1, REI_S(1.6, 'aponta')) + MESA_MAPA + SOL(232, 195, 1.45, 0, true) + SOL(288, 192, 1.35, 1, true),
        titulo: T('Eliseu e os carros de fogo'), fala: T('O rei da Síria queria atacar o povo de Israel. Dentro da tenda, em segredo, ele disse aos seus oficiais: "Vamos nos esconder neste lugar aqui e pegar o rei de Israel de surpresa." Ele achava que ninguém mais sabia do plano.'), ref: '2 Reis 6:8', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const SALA = '<rect width="320" height="200" fill="#e9d8ae"/>' + R.muro(0, 150, 320, 150, '#e9d8ae') + '<path d="M36 0 H60 V110 Q48 118 36 110Z M260 0 H284 V110 Q272 118 260 110Z" fill="#8a3f6a" ' + K + '/><path d="M42 0 V108 M266 0 V108" stroke="#f2cf5b" stroke-width="2"/><rect y="150" width="320" height="50" fill="#b98f5a"/><path d="M0 150 H320" ' + K + '/><path d="M30 194 H170 L156 164 H44Z" fill="#6a4a8a" ' + K + '/><path d="M42 187 H158 M50 171 H150" stroke="#f2cf5b" stroke-width="2"/>';
      erros += await Painel.escolha(el, { arte: SALA + E.trono(100, 178) + g(100, 174, 1, REI_I(1.5, 'segura')) + g(196, 195, 1, MOCO(1.55, 'aponta', true)) + g(262, 193, 1, D.P(0, 0, { c: '#6f7a8a', b: '#3a4450', k: 2, h: 0, d: true, u: '#c9b48a', a: 'baixo', s: 1.4, f: 1 })),
        sub: T('O recado do profeta'), pergunta: T('Mas Deus sabia, e contou ao profeta Eliseu. O que Eliseu fez?'),
        opcoes: [T('Mandou avisar o rei de Israel: "Não passe por ali!"'), T('Guardou o segredo só para ele'), T('Foi morar em outro país')], certa: 0, ref: '2 Reis 6:9-10',
        explica: T('O rei acreditou no aviso e escapou. E isso não aconteceu uma vez só: foram várias vezes!') });
      if (!c.vivo()) return;
      /* lugares do mapa onde os sírios se escondiam; o aviso é uma bandeirinha */
      const LUG = [['O poço', 74, 78], ['O bosque', 226, 72], ['O vale estreito', 150, 118], ['O olival', 262, 146], ['A curva da estrada', 66, 158]].slice(0, [3, 4, 5][nv]);
      const COISA = [
        (x, y) => g(x, y, .7, '<ellipse cy="2" rx="18" ry="5" fill="#a88f5e"/><path d="M-16 0 V-14 H16 V0Z" fill="#c9b48a" ' + F + '/><ellipse cy="-14" rx="16" ry="5" fill="#4a97cc" ' + F + '/>'),
        (x, y) => R.carvalho(x - 9, y, .26) + R.carvalho(x + 9, y + 3, .3),
        (x, y) => g(x, y, 1, '<path d="M-24 4 Q-18 -20 -6 -16 L-3 4Z M24 4 Q18 -22 7 -16 L3 4Z" fill="#b08a5c" ' + F + '/>'),
        (x, y) => D.arbusto(x - 10, y + 2, .5, '#8a9a62') + D.arbusto(x + 9, y + 4, .55, '#7a8a52'),
        (x, y) => g(x, y, 1, '<path d="M-22 4 Q-4 -14 22 -8" stroke="#22303c" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-22 4 Q-4 -14 22 -8" stroke="#e6d3a0" stroke-width="5" fill="none" stroke-linecap="round"/>') + D.pedra(x + 6, y + 8, 6)];
      const PERIGO = (x, y) => g(x, y, 1, '<circle cy="-6" r="24" fill="#c8402f" opacity=".2"/>') + SOL(x - 15, y + 12, .42, 0) + SOL(x + 15, y + 12, .42, 1, true);
      const AVISO = (x, y) => g(x, y, 1, '<path d="M0 12 V-30" stroke="#22303c" stroke-width="4.400" stroke-linecap="round"/><path d="M0 12 V-30" stroke="#8a5a32" stroke-width="2.200" stroke-linecap="round"/><path d="M1 -30 L24 -23 L1 -15Z" fill="#3f8a5a" ' + F + '/><path d="M6 -23 l3 3 l6 -5" stroke="#fff" stroke-width="2" fill="none"/>');
      await Painel.tocar(el, { sub: T('Os avisos de Eliseu'), ref: '2 Reis 6:10', titulo: T('Avise o rei a tempo'), total: LUG.length,
        texto: T('Os soldados se escondiam cada vez num lugar diferente. Toque em cada esconderijo para pôr uma bandeira de aviso. (A Bíblia não conta quais eram os lugares.)'),
        fim: { titulo: T('Ninguém caiu na armadilha!'), texto: T('A cada aviso de Eliseu, o rei de Israel mudava de caminho.') },
        desenho: (n, feitos) => ({ fundo: '<rect width="320" height="200" fill="#d9c08a"/><path d="M8 10 Q160 2 312 10 Q318 100 311 190 Q160 197 9 190 Q3 100 8 10Z" fill="#ecdcae" ' + K + '/><path d="M24 40 q10 -14 20 0 M280 96 q9 -13 18 0 M112 38 q10 -14 20 0 M196 170 q9 -13 18 0 M20 116 q9 -13 18 0" stroke="#c0a468" stroke-width="2.400" fill="none"/><path d="M160 190 Q120 150 150 118 T120 60 Q150 30 200 24 M150 118 Q200 96 226 72 M150 118 Q210 140 262 146 M150 118 Q100 130 66 158 M150 118 Q110 90 74 78" stroke="#c49a58" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="1 9"/>' +
          LUG.map((l, i) => COISA[i](l[1], l[2]) + (feitos.includes(i) ? AVISO(l[1], l[2]) : '')).join('') + g(172, 196, 1, REI_I(.72, n >= LUG.length ? 'cima' : 'baixo')) + g(200, 196, 1, MOCO(.66, 'aponta', true)),
          alvos: LUG.map((l, i) => ({ i, nome: T(l[0]), area: [l[1] - 30, l[2] - 32, 60, 48], svg: PERIGO(l[1], l[2]) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TENDA + g(110, 195, 1, REI_S(1.7, 'cima')) + SOL(206, 195, 1.5, 0, true, true) + SOL(268, 193, 1.4, 1, true, true),
        sub: T('Quem contou?'), pergunta: T('O rei da Síria ficou furioso: "Qual de vocês está contando os meus planos?" O que um oficial respondeu?'),
        opcoes: [T('"Ninguém de nós, ó rei! É o profeta Eliseu."'), T('"Fui eu, me perdoe."'), T('"Foi o vento que levou."')], certa: 0, ref: '2 Reis 6:11-12',
        explica: T('O oficial disse que Eliseu sabia até o que o rei falava dentro do quarto. Para Deus não existe segredo.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: DOTA('night') + R.carro(26, 182, .62) + R.carro(294, 182, .62, false, true) + [104, 128, 152, 176, 200, 224].map((x, i) => SOL(x, 180 + (i % 2) * 4, .72, i, x > 164)).join('') + [66, 140, 188, 250].map((x) => D.fogo(x, 194, .3)).join(''),
        titulo: T('A cidade cercada'), fala: T('Eliseu morava na cidade de Dotã, no alto de um monte. O rei da Síria mandou cavalos, carros e um grande exército só para prender o profeta. Eles chegaram de noite, quietinhos, e fecharam todos os caminhos em volta da cidade.'), ref: '2 Reis 6:13-14', botao: T('Continuar') });
      if (!c.vivo()) return;
      const CERCO = [22, 60, 98, 222, 260, 298].map((x, i) => SOL(x, 146 + (i % 2) * 3, .6, i, x > 160)).join('');
      erros += await Painel.escolha(el, { arte: TERRACO() + CERCO + PARAPEITO + g(112, 196, 1, MOCO(1.55, 'cima')) + g(196, 196, 1, ELISEU(1.7, 'abertos', true)),
        sub: T('De manhã bem cedo'), pergunta: T('O ajudante de Eliseu acordou, olhou para fora e tomou um susto: "Ai, meu senhor! O que vamos fazer?" O que Eliseu respondeu?'),
        opcoes: [T('"Não tenha medo. Os que estão conosco são mais do que os que estão com eles."'), T('"Corra e se esconda!"'), T('"Agora não tem mais jeito."')], certa: 0, ref: '2 Reis 6:15-16',
        explica: T('O ajudante contou: eram só os dois! Ele ainda não conseguia ver quem estava do lado deles.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: TERRACO() + E.luz(196, .3) + CERCO + PARAPEITO + g(112, 196, 1, MOCO(1.5, 'segura')) + g(196, 196, 1, ELISEU(1.7, 'ora')),
        sub: T('Eliseu orou'), titulo: T('Monte a oração de Eliseu'), texto: T('Ele não pediu soldados nem espadas. Pediu uma coisa para o seu ajudante. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Senhor,'), T('abre os olhos dele'), T('para que ele veja.')] : [T('Eu te peço,'), T('ó Senhor:'), T('abre os olhos dele'), T('para que ele veja.')] });
      if (!c.vivo()) return;
      const CF = [[56, 94, .44], [246, 92, .44, 1], [142, 70, .4], [18, 132, .5], [290, 130, .5, 1], [92, 132, .46]].slice(0, [4, 5, 6][nv]);
      await Painel.tocar(el, { sub: T('Deus abriu os olhos dele'), ref: '2 Reis 6:17', titulo: T('O que há no monte?'), total: CF.length,
        texto: T('Deus deixou o ajudante ver o que ninguém via. Toque nos brilhos do monte.'),
        fim: { titulo: T('Cavalos e carros de fogo!'), texto: T('O monte estava cheio deles, em volta de Eliseu. O exército de Deus estava ali o tempo todo, cuidando dos dois.') },
        desenho: (n, feitos) => ({ fundo: TERRACO(n >= CF.length ? 'gold' : 'dawn') + CF.map((p, i) => feitos.includes(i) ? R.carro(p[0], p[1], p[2], true, p[3]) : '').join(''),
          frente: PARAPEITO + g(168, 198, 1, MOCO(1.3, n ? 'cima' : 'segura')) + g(216, 198, 1, ELISEU(1.4, 'aponta', true)),
          alvos: CF.map((p, i) => { const x = p[0] + (p[3] ? -14 : 14), y = p[1] - 12; return { i, nome: T('Um brilho no monte'), area: [x - 26, y - 23, 52, 46], svg: '<g class="an-pulsa"><circle cx="' + x + '" cy="' + y + '" r="15" fill="#ffd54a" opacity=".55"/><path d="M' + x + ' ' + (y - 14) + ' l3.500 10.500 10.500 3.500 -10.500 3.500 -3.500 10.500 -3.500 -10.500 -10.500 -3.500 10.500 -3.500Z" fill="#fff6c8" stroke="#d98a1f" stroke-width="1.500"/></g>' }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.sol(46, 34, 14) + D.morros(108, '#c3cf92', '#a9bd74') + D.chao(134, '#cdbf82') + g(262, 112, .8, R.muro(-40, 0, 80, 24, '#e6d6ae', true) + '<path d="M-7 0 V-10 a7 7 0 0 1 14 0 V0Z" fill="#5a3a22" ' + F + '/>') + '<path d="M0 190 Q140 180 240 116 L272 114 Q220 186 60 200 H0Z" fill="#e6d6a4" opacity=".85"/>' + [40, 82, 124].map((x, i) => R.anda(SOL(x, 195 - i * 3, 1.35 - i * .05, i, false, true), i)).join('') + g(196, 192, 1, ELISEU(1.5, 'aponta')),
        titulo: T('Uma viagem diferente'), fala: T('Eliseu orou de novo, e Deus tirou a visão dos soldados por um tempo. Então o profeta foi até eles e disse: "Não é este o caminho. Venham comigo!" E levou o exército inteiro, bem devagar, até Samaria, a cidade do rei de Israel.'), ref: '2 Reis 6:18-19', botao: T('Entrar em Samaria') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SAMARIA + SOL(40, 192, 1.3, 0, false, true) + SOL(84, 195, 1.35, 1, false, true) + SOL(128, 191, 1.3, 2, false, true) + g(206, 196, 1, ELISEU(1.6, 'abertos')) + g(272, 196, 1, REI_I(1.55, 'aponta', true)),
        sub: T('Olhos abertos em Samaria'), pergunta: T('Deus abriu os olhos dos soldados, e eles viram que estavam no meio da cidade. O rei perguntou: "Devo atacá-los?" O que Eliseu respondeu?'),
        opcoes: [T('"Não! Dê pão e água para eles, e deixe-os voltar para casa."'), T('"Sim, agora mesmo."'), T('"Prenda todos para sempre."')], certa: 0, ref: '2 Reis 6:20-22',
        explica: T('Eles tinham vindo prender Eliseu, e Eliseu mandou servir o almoço! É assim que Deus ensina a tratar quem nos quer mal.') });
      if (!c.vivo()) return;
      const NP = [4, 5, 6][nv], PX = [40, 88, 136, 184, 232, 280];
      const lugar = (i) => 160 + (i - (NP - 1) / 2) * 44;
      await Painel.tocar(el, { sub: T('Um grande banquete'), ref: '2 Reis 6:23', titulo: T('Ponha a mesa'), total: NP,
        texto: T('O rei mandou preparar muita comida. Toque em cada prato para levar à mesa.'),
        fim: { titulo: T('Todos comeram e beberam!'), texto: T('Depois, os soldados voltaram para o seu rei. E as tropas da Síria pararam de invadir a terra de Israel.') },
        desenho: (n, feitos) => ({ fundo: SAMARIA + SOL(74, 146, 1.05, 0, false, true) + SOL(118, 146, 1.05, 1, false, true) + SOL(206, 146, 1.05, 2, true, true) + SOL(250, 146, 1.05, 0, true, true) + g(24, 150, 1, ELISEU(1.05, n >= NP ? 'cima' : 'aponta')) + g(298, 150, 1, REI_I(1.05, 'baixo', true)) +
          '<path d="M48 158 V134 M272 158 V134" stroke="#22303c" stroke-width="8"/><path d="M48 158 V134 M272 158 V134" stroke="#7a4a24" stroke-width="4.400"/><path d="M30 142 L42 122 H278 L290 142Z" fill="#a8703c" ' + K + '/><path d="M30 142 H290 V149 H30Z" fill="#8a5a32" ' + K + '/>' +
          feitos.map((i) => g(lugar(i), 137, 1, PRATOS[i][1])).join('') + '<path d="M0 160 H320 V200 H0Z" fill="#c9a86e"/><path d="M0 160 H320" ' + F + '/>',
          alvos: PRATOS.slice(0, NP).map((p, i) => ({ i, nome: T(p[0]), area: [PX[i] - 24, 154, 48, 46], svg: '<ellipse cx="' + PX[i] + '" cy="194" rx="21" ry="5" fill="#ffd54a" opacity=".6"/>' + g(PX[i], 195, 1, p[1]) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('gold') + D.morros(112, '#c3cf92', '#a9bd74') + D.chao(140, '#cdbf82') + R.carvalho(50, 158, .8) + g(136, 196, 1, MOCO(1.6, 'abertos')) + SOL(206, 196, 1.6, 0, true, true) + g(171, 164, 1, PRATOS[0][1]),
        sub: T('Para pensar'), pergunta: T('Um colega foi chato com você ontem. Hoje ele esqueceu o lanche. O que combina com esta história?'),
        opcoes: [T('Repartir o meu lanche com ele'), T('Rir dele na frente de todos'), T('Esconder a mochila dele')], certa: 0, ref: 'Romanos 12:20-21',
        explica: T('Vencer o mal com o bem é coisa de gente corajosa. E, se alguém machuca você ou não para de incomodar, conte logo a um adulto de confiança.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Eliseu'), T('Orou pelos outros'), T('Ele pediu a Deus pelo ajudante e ainda cuidou dos inimigos.'), '2 Reis 6:17'],
        [T('O ajudante'), T('Viu os carros de fogo'), T('Ele estava com medo, e Deus abriu os seus olhos.'), '2 Reis 6:17'],
        [T('O rei da Síria'), T('Fazia planos em segredo'), T('Mas nada fica escondido de Deus.'), '2 Reis 6:12'],
        [T('O rei de Israel'), T('Serviu um banquete'), T('Ele ouviu o conselho do profeta e deu de comer aos soldados.'), '2 Reis 6:23']];
      erros += await Painel.ligar(el, { arte: D.ceu('day') + D.morros(112, '#c3cf92', '#a9bd74') + D.chao(140, '#cdbf82') + g(44, 195, 1, REI_S(1.45)) + g(122, 195, 1, ELISEU(1.55, 'abertos')) + g(196, 195, 1, MOCO(1.45, 'cima')) + g(272, 195, 1, REI_I(1.45, 'segura', true)),
        sub: T('Cada um na história'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('eliseu'); Progresso.personagem('ajudante-eliseu'); Progresso.lugar('Dotã'); Progresso.lugar('Samaria'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: TERRACO('gold') + R.carro(46, 96, .44, true) + R.carro(262, 94, .44, true, true) + R.carro(142, 72, .4, true) + PARAPEITO + g(124, 196, 1, MOCO(1.6, 'cima')) + g(196, 196, 1, ELISEU(1.75, 'cima', true)),
        titulo: T('Deus está por perto'), texto: T('O ajudante só enxergava o perigo, mas Deus já tinha mandado ajuda. Mesmo quando a gente não vê, Deus está cuidando. E com ele a gente aprende a fazer o bem até para quem nos quer mal.'),
        verso: T('Não tenha medo: os que estão conosco são mais do que os que estão com eles.'), ref: '2 Reis 6:16', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
