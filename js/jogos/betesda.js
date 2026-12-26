/* O homem do tanque de Betesda (João 5:1-15). Aventura em etapas:
   1. O tanque perto da porta das ovelhas (5:1-2). 2. As cinco entradas cobertas (5:2), com Painel.tocar. 3. Trinta e oito anos (5:5).
   4. A pergunta de Jesus (5:6). 5. "Não tenho ninguém" (5:7). 6. A ordem de Jesus (5:8), com Painel.montar.
   7. Enrolar a esteira (5:9), com Painel.tocar. 8. Os primeiros passos (5:9), com Painel.tocar. 9. Era sábado (5:10-13).
   10. Jesus o encontrou (5:14). 11. A boa notícia (5:15). 12. Para pensar. 13. Quem foi quem, com Painel.ligar.
   Época: as ruínas de Betesda mostram dois tanques grandes, lado a lado, com corredores cobertos nos quatro lados e um no meio:
   cinco ao todo, como João contou. O "leito" era uma esteira que se enrolava e carregava no ombro.
   Cuidado com as crianças: a doença nunca aparece como castigo (João 9:3). */
Jogos.registrar('betesda', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const JESUS = (s, a, f) => D.J(0, 0, { a: a || 'baixo', s, f });
  const POVO = R.galileu;
  const COR = '#8f7a5a';
  const HOMEM = (s, a, f, extra) => R.veste(D.P(0, 0, { c: COR, b: '#4f3a22', k: 1, h: 3, d: true, a: a || 'baixo', s, f }), R.barra('#5e4a2c', '#ecdcb0') + (extra || ''));
  const LIDER = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#3f5f86', '#6a4f7f'][i % 2], b: '#e3c884', k: i % 2, h: 3, d: true, u: '#fbf6ea', a: a || 'baixo', s, f }), R.barra('#27405e', '#f2e3b8') + R.LISTRAS);
  /* esteira: estendida (l = comprimento que ainda falta enrolar) e enrolada */
  const ESTEIRA = (x, y, s) => g(x, y, s, '<path d="M-40 4 L-32 -7 H38 L46 4Z" fill="#d9b06a" ' + F + '/><path d="M-32 -3 H40 M-36 1 H43 M-20 -7 L-26 4 M0 -7 V4 M20 -7 L25 4" stroke="#a07a3c" stroke-width="1.300"/>');
  const ROLO = (x, y, s, rot) => g(x, y, s, '<g transform="rotate(' + (rot || 0) + ')"><path d="M-22 -7 H20 V7 H-22Z" fill="#d9b06a" ' + F + '/><path d="M-16 -7 V7 M-6 -7 V7 M6 -7 V7 M15 -7 V7" stroke="#a07a3c" stroke-width="1.300"/><ellipse cx="20" rx="4.500" ry="7" fill="#c49a54" ' + F + '/><path d="M20 -4 q2.500 4 0 7 q-2 -2 -.5 -4.500" stroke="#7a5a28" stroke-width="1.200" fill="none"/><path d="M-11 -7 V7 M10 -7 V7" stroke="#8a3f2a" stroke-width="2.200"/></g>');
  const COM_ROLO = (s, a, f) => HOMEM(s, a || 'baixo', f, ROLO(-10, -37, .82, -72) + R.braco('M-6 -33 L-14 -28 L-11 -38', COR, '#d99a6c'));
  const SENTADO = (x, y, s, a, f) => ESTEIRA(x, y + 1, s * .95) + E.sentado(x, y, s, COR, HOMEM(1, a || 'segura'), f);
  /* o tanque: água, borda de pedra e o corredor coberto, com colunas e telhado */
  const TANQUE = (ceu, onda) => D.ceu(ceu || 'day') + E.casa(10, 44, 34, 24, '#e6cd9c') + E.casa(270, 44, 40, 28, '#d9bd88') + E.casa(226, 42, 30, 18, '#ecd8ac') + '<path d="M0 112 V52 H320 V112Z" fill="#cdb58a"/><path d="M0 66 H320 M0 82 H320 M0 98 H320 M20 52 V66 M70 52 V66 M120 52 V66 M176 52 V66 M228 52 V66 M284 52 V66 M44 66 V82 M96 66 V82 M150 66 V82 M202 66 V82 M256 66 V82 M300 66 V82 M20 82 V98 M70 82 V98 M124 82 V98 M178 82 V98 M230 82 V98 M282 82 V98" stroke="#b39a6a" stroke-width="1.300"/>' +
    '<path d="M-4 54 L8 36 H312 L324 54Z" fill="#c4704a" ' + K + '/><path d="M20 37 L12 53 M44 37 L38 53 M68 37 L63 53 M92 37 L88 53 M116 37 L113 53 M140 37 L138 53 M164 37 V53 M188 37 L190 53 M212 37 L215 53 M236 37 L240 53 M260 37 L265 53 M284 37 L290 53 M304 37 L312 53" stroke="#8f4a2c" stroke-width="1.400"/>' +
    [14, 62, 110, 160, 210, 258, 306].map((x) => R.colunata(x, 61, 116, 5)).join('') + '<path d="M0 112 H320 V122 H0Z" fill="#efe0bc" ' + F + '/><path d="M0 122 H320 V156 H0Z" fill="#5aa5c8"/><path d="M0 122 H320 V128 H0Z" fill="#3f86a8" opacity=".5"/><g class="jg-onda"><path d="M18 136 q9 -3 18 0 M84 146 q9 -3 18 0 M150 134 q9 -3 18 0 M214 146 q9 -3 18 0 M276 136 q9 -3 18 0" stroke="#dff2fa" stroke-width="1.900" fill="none"/></g>' +
    (onda ? '<g class="an-pulsa"><ellipse cx="274" cy="139" rx="34" ry="8" fill="none" stroke="#fff" stroke-width="2"/><ellipse cx="274" cy="139" rx="18" ry="4" fill="none" stroke="#fff" stroke-width="2"/></g>' : '') +
    '<path d="M0 156 H320 V200 H0Z" fill="#dccba4"/><path d="M0 156 H320 V163 H0Z" fill="#efe0bc" ' + K + '/><path d="M0 181 H320 M40 163 L30 181 M100 163 L94 181 M160 163 V181 M220 163 L226 181 M280 163 L290 181 M70 181 L60 200 M130 181 L126 200 M192 181 L196 200 M254 181 L264 200" stroke="#bfa97a" stroke-width="1.500"/>';
  /* pessoas que esperavam, ao longe, no corredor */
  const ESPERA = (n) => [[38, 0], [86, 1], [184, 2], [282, 5]].slice(0, n).map(([x, i], k) => g(x, 112, 1, k % 2 ? POVO(i, .7, 'segura') : E.sentado(0, 0, .75, ['#6b8a5a', '#8a6a9a', '#c9974a', '#a8486a'][k], POVO(i, 1, 'segura')))).join('');
  /* rua de Jerusalém, com o templo no alto */
  const RUA = (ceu) => D.ceu(ceu || 'day') + '<path d="M96 92 V46 H176 V92Z" fill="#fbf4e2" ' + K + '/><path d="M91 46 v-7 H181 v7Z" fill="#e8b23a" ' + F + '/><path d="M126 90 V58 H146 V90Z" fill="#7a3f6a" ' + F + '/><path d="M108 90 V52 M118 90 V52 M154 90 V52 M165 90 V52" stroke="#d9c9a4" stroke-width="4"/>' + R.muro(-4, 116, 328, 28, '#e6d3a4', true) + E.casa(-6, 146, 54, 62, '#dcc08c', '#5a86ad') + E.casa(262, 146, 60, 66, '#e6cd9c', '#b5653a') +
    '<path d="M0 146 H48 V116 H262 V146 H320 V200 H0Z" fill="#cdbb90"/><path d="M0 146 H48 L112 116 H200 L262 146 H320 V200 H0Z" fill="#dccba4"/><path d="M48 146 L112 116 M200 116 L262 146" stroke="#bfa97a" stroke-width="2"/><path d="M0 164 H320 M0 184 H320 M90 128 H222 M130 116 L112 164 M176 116 L190 164 M60 146 L36 200 M244 146 L278 200 M112 164 L100 200 M190 164 L200 200" stroke="#c4af80" stroke-width="1.500" fill="none"/>';
  const NUM = (x, y, n, s) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="' + (s || 24) + '" fill="#b5303a" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round">' + n + '</text>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: TANQUE() + ESPERA(4) + SENTADO(92, 194, 1.5) + D.ovelha(284, 192, .9, true),
        titulo: T('O homem do tanque de Betesda'), fala: T('Era dia de festa, e Jesus subiu a Jerusalém. Perto da porta das ovelhas havia um tanque chamado Betesda. Muitas pessoas doentes ficavam ali, esperando a água se mexer. Elas achavam que o primeiro a entrar ficaria bom.'), ref: 'João 5:1-4', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      /* vista de cima: dois tanques e cinco corredores cobertos */
      const TELHA = (x, y, w, h, on) => { let s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="' + (on ? '#c4704a' : '#eadcb8') + '" ' + K + '/>'; const deitado = w > h; for (let p = 12; p < (deitado ? w : h); p += 14) s += deitado ? '<path d="M' + (x + p) + ' ' + (y + 2) + ' v' + (h - 4) + '" stroke="' + (on ? '#8f4a2c' : '#c9b27e') + '" stroke-width="1.500"/>' : '<path d="M' + (x + 2) + ' ' + (y + p) + ' h' + (w - 4) + '" stroke="' + (on ? '#8f4a2c' : '#c9b27e') + '" stroke-width="1.500"/>'; return s; };
      const COR5 = [[62, 18, 196, 20, 62, 6, 196, 44], [282, 40, 20, 120, 270, 52, 44, 96], [62, 162, 196, 20, 62, 150, 196, 44], [18, 40, 20, 120, 6, 52, 44, 96], [62, 90, 196, 20, 62, 78, 196, 44]];
      const AGUA = (y) => '<rect x="50" y="' + y + '" width="220" height="42" rx="3" fill="#5aa5c8" ' + K + '/><path d="M66 ' + (y + 14) + ' q8 -3 16 0 M120 ' + (y + 28) + ' q8 -3 16 0 M176 ' + (y + 14) + ' q8 -3 16 0 M226 ' + (y + 27) + ' q8 -3 16 0" stroke="#dff2fa" stroke-width="1.800" fill="none"/>';
      await Painel.tocar(el, { sub: T('Visto de cima'), ref: 'João 5:2', titulo: T('Conte as cinco entradas cobertas'), total: 5,
        texto: T('João contou que o tanque tinha cinco corredores cobertos. Toque em cada um para pôr o telhado.'),
        fim: { titulo: T('Cinco, como João contou!'), texto: T('Os arqueólogos cavaram em Jerusalém e acharam dois tanques grandes: quatro corredores em volta e um no meio.') },
        desenho: (n, feitos) => ({ fundo: '<rect width="320" height="200" fill="#d8c492"/><path d="M6 14 h20 M290 24 h20 M300 176 h14 M8 186 h16" stroke="#bfa873" stroke-width="2" stroke-linecap="round"/><rect x="40" y="36" width="240" height="128" fill="#efe0bc" ' + F + '/>' + AGUA(42) + AGUA(116) + feitos.map((i) => { const p = COR5[i]; return TELHA(p[0], p[1], p[2], p[3], true); }).join('') + feitos.map((i, k) => { const p = COR5[i]; return NUM(p[0] + p[2] / 2, p[1] + p[3] / 2 + 8, k + 1); }).join(''),
          alvos: COR5.map((p, i) => ({ i, nome: T('Corredor {n}', { n: i + 1 }), area: p.slice(4), svg: '<g class="an-pulsa">' + TELHA(p[0], p[1], p[2], p[3]) + '</g>' })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TANQUE('dawn') + ESPERA(3) + ESTEIRA(150, 192, 1.5) + R.dorme(150, 190, 1.35, { cor: '#8f7a5a', pele: '#d99a6c', cab: '#8a8478', barba: '#8a8478', lista: '#ecdcb0' }),
        sub: T('Muito tempo de espera'), pergunta: T('Entre os doentes havia um homem que não conseguia andar. Há quanto tempo ele estava assim?'),
        opcoes: [T('38 anos'), T('3 dias'), T('8 semanas')], certa: 0, ref: 'João 5:5',
        explica: T('Trinta e oito anos é muito tempo! Muita gente passava por ali, mas Jesus parou bem ao lado dele.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TANQUE() + ESPERA(4) + SENTADO(108, 194, 1.6, 'segura') + g(212, 196, 1, JESUS(1.8, 'aponta', true)),
        sub: T('Uma pergunta'), pergunta: T('Jesus já sabia de tudo. Mesmo assim, fez uma pergunta ao homem. Qual foi?'),
        opcoes: [T('"Você quer ficar bom?"'), T('"Quanto dinheiro você tem?"'), T('"Por que está no meu caminho?"')], certa: 0, ref: 'João 5:6',
        explica: T('Jesus quis ouvir a voz dele. Você também pode contar a Jesus o que sente e o que deseja.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: TANQUE('day', true) + g(274, 146, 1, POVO(4, 1.05, 'cima')) + '<path d="M248 134 H300 V152 H248Z" fill="#5aa5c8"/><path d="M256 135 q9 -4 18 0 t18 0" stroke="#fff" stroke-width="2" fill="none"/>' + SENTADO(92, 194, 1.65, 'abertos') + g(186, 196, 1, JESUS(1.75, 'baixo', true)),
        sub: T('Sozinho'), titulo: T('Ninguém para ajudar'), quem: T('O homem'), fala: T('Senhor, não tenho ninguém que me ponha no tanque quando a água se mexe. Quando tento ir, outro sempre chega antes de mim.'), ref: 'João 5:7' });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: TANQUE('gold') + E.luz(200, .2) + SENTADO(104, 194, 1.6, 'segura') + g(208, 196, 1, JESUS(1.85, 'aponta', true)),
        sub: T('A palavra que cura'), titulo: T('Monte as palavras de Jesus'), texto: T('Ele não precisou da água do tanque. Precisou só da palavra de Jesus! Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Levante-se,'), T('pegue a sua esteira'), T('e ande!')] : [T('Levante-se,'), T('pegue'), T('a sua esteira'), T('e ande!')] });
      if (!c.vivo()) return;
      const NR = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('Na mesma hora'), ref: 'João 5:9', titulo: T('Enrole a esteira com ele'), total: NR,
        texto: T('Ele ficou de pé! As pernas estavam fortes. Agora ele não precisa mais da esteira para se deitar ali. Toque no rolo até enrolar tudo.'),
        fim: { titulo: T('Pronta para carregar!'), texto: T('Antes, a esteira carregava o homem. Agora é o homem que carrega a esteira!') },
        desenho: (n) => { const x = 262 - n * 128 / NR, r = 9 + n * 8 / NR, girar = g(x, 184 - r, 1, '<circle r="' + r + '" fill="#d9b06a" ' + K + '/><path d="M0 ' + (-r * .62) + ' a' + (r * .62) + ' ' + (r * .62) + ' 0 1 1 ' + (-r * .6) + ' ' + (r * .5) + ' M0 ' + (-r * .28) + ' a' + (r * .28) + ' ' + (r * .28) + ' 0 1 1 ' + (-r * .26) + ' ' + (r * .2) + '" stroke="#8a642c" stroke-width="1.800" fill="none"/>');
          return n >= NR ? { fundo: TANQUE('gold') + D.raios(150, 110, '#fff', .3) + ESPERA(4) + g(150, 197, 1, COM_ROLO(1.9)) + g(232, 196, 1, JESUS(1.75, 'abertos', true)), alvos: [] } :
            { fundo: TANQUE() + ESPERA(4) + '<path d="M96 192 L108 178 H' + x + ' L' + x + ' 192Z" fill="#d9b06a" ' + F + '/><path d="M104 183 H' + x + ' M100 188 H' + x + '" stroke="#a07a3c" stroke-width="1.400"/>', frente: g(64, 196, 1, HOMEM(1.7, n ? 'abertos' : 'cima')),
              alvos: [{ i: n, nome: T('O rolo da esteira'), area: [x - 30, 184 - r - 32, 60, 60], svg: '<circle class="an-pulsa" cx="' + x + '" cy="' + (184 - r) + '" r="' + (r + 11) + '" fill="#ffd54a" opacity=".7"/>' + girar }] }; } });
      if (!c.vivo()) return;
      const NP = [3, 4, 5][nv], CAM = Array.from({ length: NP }, (_, i) => { const t = (i + 1) / NP; return [Math.round(58 + t * 92 + Math.sin(i * 2) * 5), Math.round(196 - t * 66)]; });
      await Painel.tocar(el, { sub: T('Pela cidade'), ref: 'João 5:9', titulo: T('Os primeiros passos'), total: NP,
        texto: T('Um passo, depois outro! Fazia trinta e oito anos que ele não andava. Toque nas pegadas para subir a rua até o templo.'),
        fim: { titulo: T('Ele consegue andar!'), texto: T('Imagine a alegria dele, sentindo o chão debaixo dos pés e vendo a cidade de perto.') },
        desenho: (n) => { const p = n ? CAM[n - 1] : [40, 197], s = 1.55 - n * .75 / NP;
          return { fundo: RUA(n >= NP ? 'gold' : 'day') + CAM.slice(0, n).map(([x, y]) => '<ellipse cx="' + (x - 4) + '" cy="' + y + '" rx="4" ry="2" fill="#a8925c"/><ellipse cx="' + (x + 5) + '" cy="' + (y - 3) + '" rx="4" ry="2" fill="#a8925c"/>').join('') + g(294, 194, 1, POVO(1, 1.35, 'abertos', true)) + g(236, 186, 1, POVO(4, 1.2, 'cima', true)), frente: g(p[0], p[1] + 1, 1, COM_ROLO(s)),
            alvos: n >= NP ? [] : [{ i: n, nome: T('Pegadas {n}', { n: n + 1 }), area: [CAM[n][0] - 26, CAM[n][1] - 26, 52, 46], svg: '<ellipse class="an-pulsa" cx="' + CAM[n][0] + '" cy="' + (CAM[n][1] - 2) + '" rx="22" ry="10" fill="#ffd54a" opacity=".9"/><ellipse cx="' + (CAM[n][0] - 6) + '" cy="' + CAM[n][1] + '" rx="6" ry="3" fill="#7a5a34"/><ellipse cx="' + (CAM[n][0] + 7) + '" cy="' + (CAM[n][1] - 5) + '" rx="6" ry="3" fill="#7a5a34"/>' }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: RUA() + g(98, 196, 1, COM_ROLO(1.7)) + g(196, 195, 1, LIDER(0, 1.6, 'aponta', true)) + g(256, 194, 1, LIDER(1, 1.55, 'abertos', true)),
        sub: T('Era sábado'), pergunta: T('Alguns líderes reclamaram: "Hoje é sábado! Você não pode carregar a esteira." O que ele respondeu?'),
        opcoes: [T('"Quem me curou mandou eu pegar a esteira e andar."'), T('"Achei esta esteira na rua."'), T('"Vou voltar a me deitar."')], certa: 0, ref: 'João 5:10-13',
        explica: T('Sábado era o dia de descansar e lembrar de Deus. Jesus mostrou que fazer o bem combina com o dia do Senhor. O homem ainda nem sabia o nome de quem o curou, porque Jesus tinha saído no meio da multidão.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: R.portico('day') + g(120, 195, 1, HOMEM(1.75, 'abertos')) + g(204, 196, 1, JESUS(1.85, 'baixo', true)) + g(292, 184, 1, POVO(3, 1.15, 'baixo', true)),
        sub: T('Um novo encontro'), pergunta: T('Mais tarde, Jesus foi procurar aquele homem. Onde o encontrou?'),
        opcoes: [T('No templo'), T('Num barco'), T('No deserto')], certa: 0, ref: 'João 5:14',
        explica: T('Jesus disse: "Você está curado. Não peque mais." Ele cuidou das pernas e também do coração: queria que o homem vivesse perto de Deus.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: R.portico('gold') + D.raios(160, 90, '#fff', .3) + g(92, 196, 1, HOMEM(1.75, 'aponta')) + g(192, 195, 1, LIDER(0, 1.5, 'baixo', true)) + g(240, 194, 1, LIDER(1, 1.45, 'baixo', true)) + g(290, 190, 1, POVO(4, 1.3, 'abertos', true)),
        sub: T('Agora ele sabia'), titulo: T('Foi Jesus!'), quem: T('O homem'), fala: T('Quem me curou foi Jesus!'), ref: 'João 5:15' });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(116, '#c9d8a0', '#a8c47c') + D.sol(276, 34, 14) + D.arvore(40, 152, 1.4) + g(112, 196, 1, R.veste(D.P(0, 0, { c: '#5a86ad', b: '#c9b06a', k: 2, h: 0, a: 'segura', s: 1.4 }), R.barra('#3a5f80', '#f0e2b8'))) + g(212, 196, 1, R.veste(D.P(0, 0, { c: '#c0703f', b: '#7a4a24', k: 0, h: 2, m: 1, a: 'abertos', s: 1.45, f: true }), R.barra('#7f4522', '#f0d9a4'))) + g(262, 196, 1, R.veste(D.P(0, 0, { c: '#6b9a5a', b: '#4a3524', k: 1, h: 1, a: 'aponta', s: 1.4, f: true }), R.barra('#3f6434', '#f0e2b8'))),
        sub: T('Para pensar'), pergunta: T('No recreio, um colega fica sempre sozinho, porque ninguém o chama. O que combina com esta história?'),
        opcoes: [T('Ir até ele, perguntar o nome e chamar para brincar'), T('Pensar que alguém vai cuidar disso'), T('Dizer que ele é chato')], certa: 0, ref: 'João 5:6-7',
        explica: T('Aquele homem dizia: "Não tenho ninguém." Jesus viu, chegou perto e conversou. Você pode ser o amigo que chega perto!') });
      if (!c.vivo()) return;
      const pares = [
        [T('O homem do tanque'), T('Esperou trinta e oito anos'), T('Jesus o curou, e ele saiu andando com a esteira.'), 'João 5:5-9'],
        [T('Jesus'), T('Parou, perguntou e curou'), T('Ele viu quem ninguém ajudava.'), 'João 5:6-8'],
        [T('Os líderes'), T('Reclamaram do sábado'), T('Eles olharam para a esteira e não se alegraram com a cura.'), 'João 5:10'],
        [T('Betesda'), T('Tinha cinco corredores cobertos'), T('As ruínas do tanque existem até hoje em Jerusalém.'), 'João 5:2']];
      erros += await Painel.ligar(el, { arte: TANQUE() + g(66, 196, 1, COM_ROLO(1.6)) + g(150, 196, 1, JESUS(1.7, 'abertos')) + g(228, 195, 1, LIDER(0, 1.5, 'aponta', true)) + g(284, 194, 1, LIDER(1, 1.45, 'baixo', true)),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('homem-betesda'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: TANQUE('gold') + D.raios(160, 100, '#fff', .3) + ESPERA(4) + g(110, 196, 1, COM_ROLO(1.85)) + g(206, 196, 1, JESUS(1.85, 'abertos', true)),
        titulo: T('Jesus vê você'), texto: T('Muita gente passou por aquele homem durante anos. Jesus parou, ouviu e ajudou. Você nunca está sozinho: Jesus conhece o seu nome e se importa com você.'),
        verso: T('Levante-se, pegue a sua esteira e ande.'), ref: 'João 5:8', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
